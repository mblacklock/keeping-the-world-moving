import { mkdir,writeFile } from 'node:fs/promises';
import { allDeliveryResults } from '../src/model/delivery.js';
import { JOBS,baseDistance , SPECIALIST_JOB_IDS} from '../src/data/jobs.js';
import { CHASSIS,DRIVES } from '../src/data/scenario.js';
const root=new URL('../',import.meta.url),results=allDeliveryResults(SPECIALIST_JOB_IDS);
const columns=['route','routeVersion','chassis','drive','battery','price','tripCount','distanceKm','baseDistanceKm','extraAccessKm','jobKg','massFull','minutes','energyWh','usableWh','reserveWh','slowestKmh'];
await mkdir(new URL('tests/fixtures/',root),{recursive:true});
await writeFile(new URL('tests/fixtures/delivery_job_results_v22.csv',root),[columns.join(','),...results.map(r=>columns.map(k=>r[k]).join(','))].join('\n')+'\n');
if (!process.argv.includes('--fixtures-only')) {
 await mkdir(new URL('learning/paper/',root),{recursive:true});
 const sections=['mk',...SPECIALIST_JOB_IDS].map(route=>{
  const job=JOBS[route];
  const cityResults=route==='mk'?allDeliveryResults(['mk']):results.filter(r=>r.route===route);
  const loads=job.districts.map(d=>d.edges.flatMap(e=>e.loads).reduce((sum,kg)=>sum+kg,0));
  const rows=cityResults.map(r=>`<tr><td>${CHASSIS[r.chassis].name}</td><td>${DRIVES[r.drive].name}</td><td>${r.battery}</td><td>£${r.price}</td><td>${r.tripCount}</td><td>${r.distanceKm.toFixed(1)}</td><td>${r.extraAccessKm.toFixed(1)}</td><td>${r.minutes.toFixed(2)}</td><td>${r.energyWh.toFixed(2)}</td><td>${r.reserveWh.toFixed(2)}</td><td>${r.slowestKmh.toFixed(2)}</td><td>${r.checks.battery?'Yes':'No'}</td></tr>`).join('\n');
  const routeDescription=job.access?` ${cityResults[0].stopCount} delivery stops · ${job.districts.length} delivery districts · ${baseDistance(route).toFixed(1)} km to visit all areas in one outing · ${job.access.km} km depot access each way · ${Number.isFinite(job.deadline)?`${job.deadline} min job target`:'journey time recorded for discussion'} · ${Number.isFinite(job.budget)?`£${job.budget} bike budget`:'purchase price recorded for discussion'}. Each district is served once, in the listed order. Complete district loads (${loads.join(', ')} kg) are grouped into outings within chassis capacity. Outings share the depot access road; no district is repeated to reload.`:'5 km loop with six 4 kg deliveries in one outing. The route rises through changing gradients to a 2% maximum climb, then descends gradually.';
  return `<section><h1>${job.city} · v0.22</h1><p>Fictional road network · ${cityResults[0].jobKg.toFixed(0)} kg total cargo · ${routeDescription} Loading: 120 s setup + 2 s/kg each trip; delivery: 3 s stop delay + 28 s setup + 4 s/kg. Usable battery capacity is 85% of nominal. Charge carries over; no charging or swapping. Negative reserve means full-job demand exceeds usable charge: job time and distance then describe a projection, not an observed finish.</p><table><thead><tr><th>Chassis</th><th>Drive</th><th>Battery Wh</th><th>Price</th><th>Outings</th><th>Job km</th><th>Extra depot km</th><th>Job min</th><th>Energy Wh</th><th>Reserve Wh</th><th>Slowest km/h</th><th>Finishes?</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}).join('\n');
await writeFile(new URL('learning/paper/delivery-job-results-v22.html',root),`<!doctype html><html lang="en"><meta charset="utf-8"><title>Delivery jobs v0.22 — paper results</title><style>body{font:12px system-ui;margin:30px;color:#241d30}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:6px;text-align:left}th{background:#eee}thead{display:table-header-group}tr{break-inside:avoid}section{break-before:page}section:first-child{break-before:auto}@media print{body{margin:0;font-size:10px}th,td{padding:4px}}</style>${sections}</html>`);
console.log('Generated 108 printable job results for v0.22.');
}
console.log('Generated 81 specialist-job baselines for v0.22.');
