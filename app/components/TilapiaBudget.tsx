import { feedPriceUgxPerKg, minimumFeedOrderKg } from '../../lib/feed-offer';

const format = (value: number) => value.toLocaleString('en-UG');
const stocked = 1000;
const fingerlingPrice = 500;
const harvested = stocked * 0.9;
const harvestKg = harvested * 0.3;
const feedKg = 400;
const operating = 350000;
const equipment = 180000;
const fishCost = stocked * fingerlingPrice;
const feedCost = feedKg * feedPriceUgxPerKg;
const total = fishCost + feedCost + operating + equipment;
const costs = [
  ['Tilapia fingerlings', '1,000 at UGX 500 each', fishCost],
  ['Feed used', '400 kg across the cycle', feedCost],
  ['Running costs', 'UGX 150,000 for water and power, 150,000 for labour and 50,000 for transport', operating],
  ['Pond or tank and equipment', 'Share of setup cost allocated to this cycle', equipment],
] as const;

export default function TilapiaBudget() {
  return <section id="cost-of-1000-tilapia" aria-labelledby="tilapia-budget-heading">
    <h2 id="tilapia-budget-heading">How much does it cost to raise 1,000 tilapia in Uganda?</h2>
    <p>In this example, the cycle costs <strong>UGX {format(total)}</strong>. Harvesting {harvestKg} kg means you need <strong>UGX {format(total / harvestKg)} per kg</strong> to cover the costs below.</p>
    <p><strong>SANDS prices.</strong> The farm lists tilapia fingerlings at UGX {fingerlingPrice} each and feed at UGX {format(feedPriceUgxPerKg)} per kg for orders of at least one tonne.</p>
    <p><strong>Planning assumptions.</strong> Start with 1,000 fish. If 90% survive and reach 300 g each, you sell 900 fish weighing 270 kg. The feed quantity and operating costs below are illustrative. Use your own harvest weights and receipts when budgeting for a real batch.</p>
    <table className="budgetTable"><caption>Example cost for one grow-out cycle</caption>
      <thead><tr><th scope="col">Cost</th><th scope="col">Basis</th><th scope="col">UGX</th></tr></thead>
      <tbody>{costs.map(([label,basis,amount])=><tr key={label}><th scope="row">{label}</th><td>{basis}</td><td>{format(amount)}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row" colSpan={2}>Total cycle cost</th><td>{format(total)}</td></tr></tfoot>
    </table>
    <h3>How much cash do you need for feed?</h3>
    <p>The 400 kg used here costs UGX {format(feedCost)}. Buying the minimum {format(minimumFeedOrderKg)} kg from SANDS costs UGX {format(minimumFeedOrderKg * feedPriceUgxPerKg)} before delivery and leaves 600 kg for other fish or later use. Allow for storage life and the pellet sizes your fish will need.</p>
    <p>If only 800 fish reach 300 g, the same spending would have to be recovered from 240 kg. Your break-even price rises to UGX {format(total/240)} per kg. Replace the example inputs with your own feed log, saleable harvest weight, bills and equipment costs. Add any land rent, loan interest or tax that applies to your farm.</p>
    <p><a href="/finance">Explore the farm-budget calculator</a> or <a href="/enquire?topic=Training&amp;course=online">work through your own numbers in the live online class</a>.</p>
  </section>;
}
