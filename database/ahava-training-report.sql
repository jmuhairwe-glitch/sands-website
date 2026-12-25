create extension if not exists http with schema extensions;
create extension if not exists pg_cron;
create schema if not exists sands_reporting;
revoke all on schema sands_reporting from public, anon, authenticated;
grant usage on schema sands_reporting to service_role;

create table sands_reporting.paid_training_orders(
  reference text primary key, paid_at timestamptz not null, landing text not null,
  channel text not null, enquiry_id uuid
);
grant select on sands_reporting.paid_training_orders to service_role;

-- Poll a narrowly scoped export. Replace the prior snapshot only after reading every page.
create function sands_reporting.refresh_training_orders() returns integer
language plpgsql security invoker set search_path='' as $$
declare secret text; cursor_id text:=''; result extensions.http_response; payload jsonb; n integer;
begin
  if not pg_try_advisory_xact_lock(8352041) then return 0; end if;
  select decrypted_secret into strict secret from vault.decrypted_secrets where name='sands_training_report_token';
  create temporary table pending_sands_training (like sands_reporting.paid_training_orders including all) on commit drop;
  loop
    select * into result from extensions.http(('GET',
      'https://ahava.ug/api/reports/sands-training?after='||cursor_id,
      array[extensions.http_header('Authorization','Bearer '||secret)],null,null)::extensions.http_request);
    if result.status<>200 then raise exception 'Training export returned HTTP %',result.status; end if;
    payload:=result.content::jsonb->'rows';
    if jsonb_typeof(payload) is distinct from 'array' then raise exception 'Invalid training export'; end if;
    insert into pg_temp.pending_sands_training select x.order_number,x.paid_at,x.landing,x.channel,x.sands_enquiry
      from jsonb_to_recordset(payload) as x(order_number text,paid_at timestamptz,landing text,channel text,sands_enquiry uuid);
    exit when jsonb_array_length(payload)<250;
    cursor_id:=((payload->-1->>'id')::uuid)::text;
  end loop;
  delete from sands_reporting.paid_training_orders;
  insert into sands_reporting.paid_training_orders select * from pg_temp.pending_sands_training;
  get diagnostics n=row_count;
  return n;
end $$;
revoke all on function sands_reporting.refresh_training_orders() from public, anon, authenticated;

create or replace view public.website_conversion_report with (security_invoker=true) as
 WITH leads AS (
         SELECT customer_enquiries.id,
            customer_enquiries.created_at,
            COALESCE(customer_enquiries.details #>> '{visit,channel}'::text[], 'unattributed'::text) AS channel,
            COALESCE(customer_enquiries.details #>> '{visit,landing}'::text[], 'unattributed'::text) AS landing
           FROM customer_enquiries
          WHERE NOT customer_enquiries.is_test AND customer_enquiries.source = 'website'::text
        ), events AS (
         SELECT whatsapp_taps.created_at,
            whatsapp_taps.channel,
            whatsapp_taps.landing,
            'whatsapp_tap'::text AS event
           FROM whatsapp_taps
        UNION ALL
         SELECT leads.created_at,
            leads.channel,
            leads.landing,
            'submitted_enquiry'::text
           FROM leads
        UNION ALL
         SELECT o.confirmed_at,
            COALESCE(l.channel, w.channel) AS "coalesce",
            COALESCE(l.landing, w.landing) AS "coalesce",
            o.kind
           FROM enquiry_outcomes o
             LEFT JOIN leads l ON l.id = o.enquiry_id
             LEFT JOIN whatsapp_taps w ON w.id = o.whatsapp_id
          WHERE (l.id IS NOT NULL OR w.id IS NOT NULL)
             AND NOT (o.kind='training_booking' AND EXISTS (SELECT 1 FROM sands_reporting.paid_training_orders x WHERE upper(trim(o.reference))=upper(x.reference)))
        UNION ALL
         SELECT x.paid_at,coalesce(l.channel,x.channel),coalesce(l.landing,x.landing),'paid_training_booking'
           FROM sands_reporting.paid_training_orders x LEFT JOIN leads l ON l.id=x.enquiry_id
        )
 SELECT (created_at AT TIME ZONE 'Africa/Kampala'::text)::date AS day,
    channel,
    landing,
    event,
    count(*) AS total
   FROM events
  GROUP BY ((created_at AT TIME ZONE 'Africa/Kampala'::text)::date), channel, landing, event;
select cron.schedule('sands-paid-training','*/15 * * * *','select sands_reporting.refresh_training_orders()');
