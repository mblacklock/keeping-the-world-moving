import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {JOBS, JOB_BATTERIES, SPECIALIST_JOB_IDS} from '../src/data/jobs.js';
import {CHASSIS, DRIVES} from '../src/data/scenario.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';
import {formatJobDuration} from '../src/ui/duration.js';

const cities=['mk', ...SPECIALIST_JOB_IDS];
const reportUrl=new URL('../docs/experiments/fleet-results-v22.md', import.meta.url);
const epsilon=1e-8;

async function readReference(path){
 const [header, ...rows]=(await readFile(new URL(path, import.meta.url), 'utf8')).trim().split(/\r?\n/);
 const keys=header.split(',');
 return rows.map(row=>Object.fromEntries(row.split(',').map((value, i)=>[keys[i], value])));
}

const [specialistReference, mkReference]=await Promise.all([
 readReference('../tests/fixtures/delivery_job_results_v22.csv'),
 readReference('../docs/experiments/milton-keynes-route-0-results-v19.csv')
]);

const specialistMetricKeys=['price','tripCount','distanceKm','minutes','energyWh','usableWh','reserveWh'];
const mkMetricKeys=['purchaseGBP','outings','distanceKm','totalJobMinutes','batteryEnergyWh','usableBatteryWh','remainingUsableWh'];

function evaluate(city, chassis, drive, battery){
 const experiment=runExperiment(chassis, drive, battery, city);
 const r=experiment.result;
 const end=sampleExperiment(experiment, experiment.end);
 const isMk=city==='mk';
 const reference=isMk
  ?mkReference.find(row=>row.chassis===CHASSIS[chassis].name&&row.drive===DRIVES[drive].name&&Number(row.batteryWh)===battery)
  :specialistReference.find(row=>row.route===city&&row.chassis===chassis&&row.drive===drive&&Number(row.battery)===battery);
 const label=[JOBS[city].city,chassis,drive,battery].join(' / ');
 assert.ok(reference, `Missing baseline for ${label}`);
 for(const [i, key] of specialistMetricKeys.entries()){
  const expected=Number(reference[isMk?mkMetricKeys[i]:key]);
  assert.ok(Math.abs(r[key]-expected)<epsilon, `${label}: ${key} changed from ${expected} to ${r[key]}`);
 }
 const expectedFinish=isMk?reference.completed==='true':Number(reference.reserveWh)>=0;
 const complete=end.kind==='complete';
 assert.equal(complete, expectedFinish, label);
 return {
  price:r.price, complete, reserveWh:r.reserveWh,
  seconds:r.minutes*60, energyWh:r.energyWh, outings:r.tripCount, distanceKm:r.distanceKm,
  elapsed:end.seconds, consumedWh:end.energy, actualReserveWh:Math.max(0,r.usableWh-end.energy),
  outingsStarted:end.trip, travelledKm:end.distance, deliveredKg:end.deliveredKg, jobKg:r.jobKg
 };
}

const builds=[];
for(const chassis of Object.keys(CHASSIS)){
 for(const drive of Object.keys(DRIVES)){
  for(const key of Object.keys(JOB_BATTERIES)){
   const battery=Number(key);
   const runs=Object.fromEntries(cities.map(city=>[city,evaluate(city,chassis,drive,battery)]));
   const values=Object.values(runs);
   assert.ok(values.every(run=>run.price===values[0].price));
   builds.push({
    id:`F${String(builds.length+1).padStart(2,'0')}`,
    name:`${CHASSIS[chassis].name} / ${DRIVES[drive].name}`, battery, price:values[0].price, runs,
    complete:values.every(run=>run.complete),
    minReserveWh:Math.min(...values.map(run=>run.actualReserveWh)),
    minMarginWh:Math.min(...values.map(run=>run.reserveWh))
   });
  }
 }
}

function frontier(candidates, objectives){
 const scores=candidates.map(build=>({build, measures:objectives(build)}));
 return scores.filter(({build, measures})=>!scores.some(other=>other.build!==build
  &&other.measures.every((value,i)=>value<=measures[i]+epsilon)
  &&other.measures.some((value,i)=>value<measures[i]-epsilon))).map(entry=>entry.build);
}

const feasible=builds.filter(build=>build.complete);
const fleetMeasures=build=>[build.price, ...cities.flatMap(city=>[build.runs[city].seconds,build.runs[city].energyWh])];
const fleetFrontier=frontier(feasible,fleetMeasures);
const reserveFrontier=frontier(feasible,build=>[...fleetMeasures(build),-build.minReserveWh]);
const localFrontiers=Object.fromEntries(cities.map(city=>{
 const local=builds.filter(build=>build.runs[city].complete);
 return [city,frontier(local,build=>[build.price,build.runs[city].seconds,build.runs[city].energyWh])];
}));

const money=value=>`£${value.toLocaleString('en-GB')}`;
const status=run=>run.complete?'Complete':'Battery exhausted';
const energy=value=>value.toFixed(2);
const distance=value=>value.toFixed(2);
const ids=items=>items.map(item=>item.id).join(', ');
const headings=['Fleet build','Chassis / drive','Battery (Wh)','Price per bike',...cities.map(city=>JOBS[city].city),'Min. actual reserve (Wh)','Worst projected margin (Wh)','All four complete'];
function table(columns, rows){
 return [columns,columns.map(()=> '---'),...rows].map(row=>`| ${row.join(' | ')} |`).join('\n');
}

const summary=table(headings,builds.map(build=>[
 build.id,build.name,build.battery,money(build.price),...cities.map(city=>status(build.runs[city])),
 energy(build.minReserveWh),energy(build.minMarginWh),build.complete?'Yes':'No'
]));

const cityTables=cities.map(city=>{
 const columns=['Build','Outcome','Elapsed time','Consumed (Wh)','Reserve (Wh)','Outings started / planned','Travelled / planned (km)','Delivered / job (kg)','Projected job time','Projected demand (Wh)','Projected margin (Wh)'];
 return `## ${JOBS[city].city}\n\n`+table(columns,builds.map(build=>{
  const r=build.runs[city];
  return [build.id,status(r),formatJobDuration(r.elapsed),energy(r.consumedWh),energy(r.actualReserveWh),
   `${r.outingsStarted} / ${r.outings}`,`${distance(r.travelledKm)} / ${distance(r.distanceKm)}`,
   `${r.deliveredKg.toFixed(2)} / ${r.jobKg.toFixed(0)}`,formatJobDuration(r.seconds),energy(r.energyWh),energy(r.reserveWh)];
 }));
});

const frontierTable=table(['Scope','Finishers','Non-dominated builds','Of those, also fleet-feasible'],[
 ...cities.map(city=>[
  JOBS[city].city,builds.filter(build=>build.runs[city].complete).length,ids(localFrontiers[city]),
  ids(localFrontiers[city].filter(build=>build.complete))||'None'
 ]),
 ['Fleet',feasible.length,ids(fleetFrontier),ids(fleetFrontier)],
 ['Fleet including minimum reserve',feasible.length,ids(reserveFrontier),ids(reserveFrontier)]
]);

const gapTable=table(['Build','Price','Worst reserve (Wh)',...cities.map(city=>JOBS[city].city+' extra time / energy')],feasible.map(build=>[
 build.id,money(build.price),energy(build.minReserveWh),
 ...cities.map(city=>{
  const r=build.runs[city],local=localFrontiers[city];
  const bestTime=Math.min(...local.map(option=>option.runs[city].seconds));
  const bestEnergy=Math.min(...local.map(option=>option.runs[city].energyWh));
  return `${(r.seconds-bestTime).toFixed(1)} s / ${energy(r.energyWh-bestEnergy)} Wh`;
 })
]));

await writeFile(reportUrl,`# Common-bike numerical results — v0.22

Reproduce from the project root with \`node scripts/investigate-fleet.mjs\`. The script checks all 108 runs against the approved specialist fixtures and the unchanged Milton Keynes reference. Each city starts with the same selected specification and a fresh charge. Times are rounded to whole seconds for display. Energy and distance are rounded separately after the calculation.

**Actual** values are playback outcomes, ending on return to the depot or when the battery runs out. The **projected** values describe the full job even if it cannot be completed. Projected margin is usable battery capacity minus full-job energy demand. A negative margin is a shortfall. Actual reserve reaches zero in incomplete runs. An outing counts as started when loading for it begins.

## All common specifications

${summary}

## Non-dominated results

Among finishers, a build is dominated if another costs no more, is no slower and uses no more energy on every compared job, with at least one strict improvement. The fleet applies this comparison to each city's time and energy separately. The last row also prefers more minimum actual reserve.

${frontierTable}

### Fleet gaps from local benchmarks

Each cell compares with the fastest local finisher for time and the lowest-energy local finisher for energy. Those two benchmarks can be different builds.

${gapTable}

${cityTables.join('\n\n')}
`);
console.log(`Checked ${builds.length*cities.length} runs. ${feasible.length} of ${builds.length} builds finish in every city.`);
console.log(`Fleet frontier: ${ids(fleetFrontier)}. With minimum reserve: ${ids(reserveFrontier)}.`);
