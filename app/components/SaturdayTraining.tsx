'use client';

import {visitSource} from '../../lib/visit-source';
import { useEffect, useState } from 'react';

function upcomingSaturdays() {
  const now = new Date();
  const next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 7));
  next.setUTCDate(next.getUTCDate() + (6 - next.getUTCDay() + 7) % 7);
  if (next <= now) next.setUTCDate(next.getUTCDate() + 7);
  return Array.from({ length: 4 }, (_, week) => {
    const date = new Date(next.getTime() + week * 7 * 86400000);
    return { value: date.toISOString().slice(0, 10), label: date.toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric', timeZone:'Africa/Kampala' }) };
  });
}

export default function SaturdayTraining() {
  const [referral,setReferral]=useState('');
  useEffect(()=>{const visit=visitSource();setReferral('?'+new URLSearchParams({landing:visit.landing,channel:visit.channel}));},[]);
  const [dates, setDates] = useState<ReturnType<typeof upcomingSaturdays>>([]);
  useEffect(() => { const refresh = () => setDates(upcomingSaturdays()); refresh(); window.addEventListener('focus', refresh); return () => window.removeEventListener('focus', refresh); }, []);
  return <><section id="online-training"><h2>Live online fish-farming class</h2><p><strong>What will it cost to raise 1,000 fish?</strong> Work through the cost of fingerlings, feed and running your farm with a SANDS trainer. Bring your own figures for the live Q&amp;A and take home the budget worksheet.</p><p>UGX 50,000 per person · 90 minutes on Zoom · up to 10 people. Request any date from 26 December 2026. SANDS confirms your time before sending the AHAVA payment link.</p><a className="button primary" href="/enquire?topic=Training&amp;course=online">Request an online class</a></section><section id="saturday-training"><h2>Saturday practical at SANDS Fish Farm</h2>
    <p>Join us in Kanyanya every Saturday at 10:00 a.m. Kampala time. Each session has space for 20 people. One place costs UGX 100,000. A group of 4–10 costs UGX 350,000 in total.</p>
    <p>Choose a Saturday and pay for your individual ticket through AHAVA. For the group rate, request a booking directly with SANDS.</p>
    <ul style={{listStyle:"none",padding:0,display:"grid",gap:10}}>{dates.map(date => <li key={date.value}><a style={{display:'block',background:'#13553d',color:'#fff',fontWeight:750,padding:'12px 16px',borderRadius:8,textDecoration:'none'}} href={'https://ahava.ug/training/sands/' + date.value + referral}>Pay for {date.label} · UGX 100,000</a></li>)}</ul>
    <a href="/enquire?topic=Training">Request another date or group training</a>
  <p><a href={'https://ahava.ug/training/sands'+referral}>View all AHAVA training options</a></p></section></>;
}
