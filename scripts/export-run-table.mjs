import {writeFile} from 'node:fs/promises';
import {allDeliveryResults} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {JOBS, SPECIALIST_JOB_IDS} from '../src/data/jobs.js';
import {CHASSIS,DRIVES} from '../src/data/scenario.js';
const results=allDeliveryResults(SPECIALIST_JOB_IDS);
const tables=SPECIALIST_JOB_IDS.map(route=>{
 const job=JOBS[route];
 const cityResults=results.filter(r=>r.route===route);
 const loads=job.districts.map(d=>d.edges.flatMap(e=>e.loads).reduce((sum,kg)=>sum+kg,0));
 const rows=cityResults.map(r=>`| ${CHASSIS[r.chassis].name} / ${DRIVES[r.drive].name} | ${r.battery} | £${r.price.toLocaleString('en-GB')} | ${r.minutes.toFixed(1)} | ${r.energyWh.toFixed(1)} | ${r.reserveWh.toFixed(1)} | ${r.slowestKmh.toFixed(1)} | ${r.checks.battery?'Yes':'No'} |`).join('\n');
 const distances=['compact','utility','large'].map(c=>{const r=results.find(r=>r.route===route&&r.chassis===c);return `${CHASSIS[c].name}: ${r.tripCount} outing${r.tripCount===1?"":"s"} / ${r.distanceKm.toFixed(1)} km`;}).join('; ');
 return `**${job.city} — ${Number.isFinite(job.deadline)?`${job.deadline}-minute target`:'journey time for discussion'}**\n\n${distances}.\n\n| Build | Battery Wh | Price | Time min | Energy Wh | Reserve Wh | Slowest km/h | Finishes? |\n|---|---:|---:|---:|---:|---:|---:|:---:|\n${rows}`;
}).join('\n\n');
const md=`# All current runs — v0.17\n\n81 modelled configurations: 27 in each city. Sheffield delivers 40 kg. Greater Manchester delivers 72 kg. The provisional London job delivers 68 kg. Time and energy below are full-job projections. Negative reserve means usable battery energy runs out and observed playback stops earlier. Slowest speed excludes stops and acceleration.\n\n${tables}\n`;
await writeFile(new URL('../docs/all-runs-v17.md',import.meta.url),md.replace('\n\n81 modelled','\n\n> Sheffield and Greater Manchester are approved and playable. London is provisional. Milton Keynes has a [separate reference](experiments/milton-keynes-route-0-v16.md).\n\n81 modelled'));
const keys=['city','chassis','drive','batteryWh','priceGBP','outings','distanceKm','jobTargetMin','projectedMinutes','projectedEnergyWh','projectedReserveWh','slowestCruiseKmh','finishes','observedMinutes','observedDistanceKm','observedEnergyWh','deliveredKg'];
const rows=results.map(r=>{const exp=runExperiment(r.chassis,r.drive,r.battery,r.route),s=sampleExperiment(exp,exp.end);return [JOBS[r.route].city,CHASSIS[r.chassis].name,DRIVES[r.drive].name,r.battery,r.price,r.tripCount,r.distanceKm,JOBS[r.route].deadline,r.minutes,r.energyWh,r.reserveWh,r.slowestKmh,r.checks.battery,s.seconds/60,s.distance,s.energy,s.deliveredKg].join(',');});
await writeFile(new URL('../docs/all-runs-v17.csv',import.meta.url),[keys.join(','),...rows].join('\r\n')+'\r\n');
console.log(tables);




