import assert from 'node:assert/strict';
import { JOBS, JOB_BATTERIES } from '../src/data/jobs.js';
import { CHASSIS, DRIVES } from '../src/data/scenario.js';
import { simulateDeliveryJob } from '../src/model/delivery.js';

const catalogues = {
 Current: [150, 250, 400],
 A: [100, 200, 350],
 B: [125, 200, 350],
 C: [125, 250, 400]
};
const capacities = [...new Set(Object.values(catalogues).flat())].sort((a, b) => a-b);

function specification(wh) {
 if (Object.hasOwn(JOB_BATTERIES, wh)) return JOB_BATTERIES[wh];
 const low = JOB_BATTERIES[wh < 250 ? 150 : 250];
 const high = JOB_BATTERIES[wh < 250 ? 250 : 400];
 const interpolate = key => low[key] + (high[key] - low[key]) * (wh - low.wh) / (high.wh - low.wh);
 return {wh, kg: Math.round(interpolate('kg')*10)/10, cost: Math.round(interpolate('cost')/5)*5};
}

const packs = capacities.map(specification);
const routes = ['mk', 'a'];
const results = new Map();
for (const pack of packs) {
 const isTrial = !Object.hasOwn(JOB_BATTERIES, pack.wh);
 // The temporary entry is process-local. Each build uses the production solver.
 if (isTrial) JOB_BATTERIES[pack.wh] = pack;
 try {
  for (const route of routes) for (const chassis of Object.keys(CHASSIS)) for (const drive of Object.keys(DRIVES)) {
   const run = simulateDeliveryJob(route, chassis, drive, pack.wh);
   assert.equal(run.usableWh, pack.wh*.85);
   const key = `${route}:${pack.wh}`;
   if (!results.has(key)) results.set(key, []);
   results.get(key).push(run);
  }
 } finally {
  if (isTrial) delete JOB_BATTERIES[pack.wh];
 }
}

const objectives = ['price', 'minutes', 'energyWh'];
const dominates = (a,b) => objectives.every(key => a[key] <= b[key]) && objectives.some(key => a[key] < b[key]);
const label = r => `${CHASSIS[r.chassis].name} / ${DRIVES[r.drive].name}`;
const build = r => `${label(r)} / ${r.battery} Wh`;
const f = (n,d=1) => n.toFixed(d);
const range = (runs, value) => {
 const numbers = runs.map(value);
 return `${f(Math.min(...numbers))} to ${f(Math.max(...numbers))}`;
};

console.log('| Nominal Wh | Usable Wh | Mass (kg) | Price |');
console.log('|---:|---:|---:|---:|');
for (const {wh,kg,cost} of packs) console.log(`| ${wh} | ${f(.85*wh,2)} | ${f(kg)} | £${cost} |`);

for (const route of routes) {
 console.log(`\n### ${JOBS[route].city}\n`);
 console.log('| Nominal Wh | Catalogues | Finish / 9 | Demand (Wh) | Signed reserve (Wh) | Minimum signed reserve (%) | Exhausted builds |');
 console.log('|---:|---|---:|---:|---:|---:|---|');
 for (const wh of capacities) {
  const runs = results.get(`${route}:${wh}`);
  const failed = runs.filter(r => !r.checks.battery);
  const inCatalogues = Object.entries(catalogues).filter(([,sizes]) => sizes.includes(wh)).map(([name]) => name);
  console.log(`| ${wh} | ${inCatalogues.join(', ')} | ${runs.length-failed.length} | ${range(runs,r=>r.energyWh)} | ${range(runs,r=>r.reserveWh)} | ${f(Math.min(...runs.map(r=>100*r.reserveWh/r.usableWh)))} | ${failed.map(label).join(', ') || 'None'} |`);
 }
 console.log('\n| Catalogue | Finish / 27 | Non-dominated finishers (price, time, energy) |');
 console.log('|---|---:|---|');
 for (const [catalogue,sizes] of Object.entries(catalogues)) {
  const runs = sizes.flatMap(wh => results.get(`${route}:${wh}`));
  assert.equal(runs.length,27);
  const finished = runs.filter(r => r.checks.battery);
  const frontier = finished.filter(r => !finished.some(other => dominates(other,r)));
  console.log(`| ${catalogue} | ${finished.length} | ${frontier.map(build).join(', ')} |`);
 }
}

if (process.argv.includes('--details')) {
 for (const route of routes) for (const [catalogue,sizes] of Object.entries(catalogues)) {
  console.log(`\n### ${JOBS[route].city} — ${catalogue}\n`);
  console.log('| Chassis / drive | Wh | Price | Projected time (min) | Demand (Wh) | Reserve (Wh) | Finish |');
  console.log('|---|---:|---:|---:|---:|---:|---|');
  for (const wh of sizes) for (const r of results.get(`${route}:${wh}`)) {
   console.log(`| ${label(r)} | ${wh} | £${r.price} | ${f(r.minutes,2)} | ${f(r.energyWh,2)} | ${f(r.reserveWh,2)} | ${r.checks.battery ? 'Yes' : 'No'} |`);
  }
 }
}
