import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
import {JOBS, JOB_TIMING, JOB_BATTERIES} from '../src/data/jobs.js';
import {CHASSIS, DRIVES} from '../src/data/scenario.js';
import {config, resistance} from '../src/model/physics.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';

const accessDistances = [1, 2, 3, 4];
const grades = [
 [0, .006, -.006, 0, 0, 0],
 [0, .004, .004, -.004, -.004, 0],
 [0, 0, .008, -.008, 0, 0]
];
const layouts = [[24,24,24], [48,24], [72]];
const districts = grades.map((profile, index) => {
 const id = ['west', 'north', 'east'][index];
 return {
  id, name: id,
  edges: profile.map((grade, leg) => ({
   id: `${id}-${leg+1}`,
   from: leg===0 ? 'junction' : `${id}-${leg}`,
   to: leg===profile.length-1 ? 'junction' : `${id}-${leg+1}`,
   km: 1, grade, limit: 21, loads: [4]
  }))
 };
});

function rollingAndDrag(r) {
 const {baseMass} = config(r.chassis,r.drive,r.battery,JOB_BATTERIES);
 const {cda} = CHASSIS[r.chassis];
 let massKm = 0, rollingJ = 0, dragJ = 0, riderJ = 0;
 for (const leg of r.segments) {
  const mass = baseMass+leg.payload;
  massKm += mass*leg.km;
  rollingJ += resistance(mass,0,0,0)*leg.km*1000;
  const speed = leg.speed/3.6;
  dragJ += resistance(0,0,cda,speed)*(leg.km*1000-leg.motion.accelerationMetres);
  const riderW = Math.max(0,resistance(mass,leg.gradient,cda,speed)*speed-leg.motorW);
  riderJ += riderW*leg.cruiseSeconds;
  for (const step of leg.motion.steps) {
   const endSpeed = step.speed+step.acceleration*step.duration;
   const distance = (step.speed+endSpeed)*step.duration/2;
   // With constant acceleration, speed squared is linear in distance.
   const equivalentSpeed = Math.sqrt((step.speed**2+endSpeed**2)/2);
   dragJ += resistance(0,0,cda,equivalentSpeed)*distance;
   // Recover the applied rider force from the integrator's force balance.
   const riderForce = mass*step.acceleration+resistance(mass,leg.gradient,cda,step.speed)-step.motorForce;
   riderJ += riderForce*distance;
  }
 }
 const representativeKg = baseMass+(r.massFull-baseMass)/2;
 const weightedKg = massKm/r.distanceKm;
 const representativeKj = resistance(representativeKg,0,0,0)*r.distanceKm;
 const weightedKj = resistance(weightedKg,0,0,0)*r.distanceKm;
 assert.ok(Math.abs(weightedKj-rollingJ/1000)<1e-8);
 // Symmetric stop positions make half the initial load exact on each outing.
 const massKmByOuting = r.trips.reduce((sum,trip)=>
  sum+(baseMass+trip.loadKg/2)*(trip.districts.length*6+2*JOBS[r.route].access.km),0);
 assert.ok(Math.abs(massKm-massKmByOuting)<1e-8);
 return {representativeKg,weightedKg,representativeKj,rollingKj:rollingJ/1000,dragKj:dragJ/1000,riderWh:riderJ/3600};
}

export function evaluate(accessKm) {
 // Keep the exploratory job local to this process. The inherited job keeps its key.
 const route = Symbol('exploratory-greater-manchester');
 JOBS[route] = {
  city: 'Greater Manchester exploration', version: 'exploratory-72kg', deadline: null, budget: null,
  access: {id:'access',from:'depot',to:'junction',km:accessKm,grade:0,limit:22,loads:[]},
  districts
 };
 const rows = [];
 try {
  for (const [i,chassis] of Object.keys(CHASSIS).entries()) {
   for (const drive of Object.keys(DRIVES)) for (const battery of Object.keys(JOB_BATTERIES)) {
    const exp = runExperiment(chassis,drive,battery,route), r = exp.result;
    const end = sampleExperiment(exp,exp.end);
    assert.deepEqual(r.trips.map(trip=>trip.loadKg),layouts[i]);
    assert.equal(r.jobKg,72);
    assert.equal(r.stopCount,18);
    assert.ok(Math.abs(r.distanceKm-(18+2*accessKm*layouts[i].length))<1e-8);
    assert.equal(end.kind==='complete',r.checks.battery);
    assert.ok(end.deliveredKg>=0&&end.deliveredKg<=72);
    if (r.checks.battery) assert.equal(end.deliveredKg,72);
    const auxiliaryWh = JOB_TIMING.auxWatts*r.minutes/60;
    rows.push({
     chassis,drive,battery,price:r.price,outings:r.tripCount,distance:r.distanceKm,
     finished:r.checks.battery,delivered:end.deliveredKg,
     minutes:r.minutes,demand:r.energyWh,reserve:r.reserveWh,
     observedMinutes:end.seconds/60,observedDistance:end.distance,observedWh:end.energy,
     mechanicalMotorWh:(r.energyWh-auxiliaryWh)*DRIVES[drive].eff,auxiliaryWh,
     ...rollingAndDrag(r)
    });
   }
  }
 } finally {
  delete JOBS[route];
 }
 assert.equal(rows.length,27);
 return rows;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
 const objectives = ['price','minutes','demand'];
 const dominates = (a,b) => objectives.every(key=>a[key]<=b[key]+1e-9)
  && objectives.some(key=>a[key]<b[key]-1e-9);
 const f = n=>n.toFixed(2);
 const title = r=>`${CHASSIS[r.chassis].name} / ${DRIVES[r.drive].name} / ${r.battery}`;
 const range = values=>`${f(Math.min(...values))}–${f(Math.max(...values))}`;
 const sections = accessDistances.map(accessKm=>{
  const runs = evaluate(accessKm);
  const finishers = runs.filter(r=>r.finished);
  const frontier = finishers.filter(r=>!finishers.some(other=>dominates(other,r)));
  const rows = runs.map(r=>`| ${title(r)} | £${r.price} | ${r.outings} | ${f(r.distance)} | ${r.finished?'Yes':'No'} | ${f(r.delivered)} | ${f(r.minutes)} | ${f(r.demand)} | ${f(r.reserve)} | ${f(r.observedDistance)} | ${f(r.observedMinutes)} | ${f(r.observedWh)} | ${frontier.includes(r)?'Yes':'—'} |`);
  const mechanics = runs.filter(r=>r.drive==='economy' && r.battery==='350').map(r=>
   `| ${CHASSIS[r.chassis].name} | ${f(r.representativeKg)} | ${f(r.weightedKg)} | ${f(r.representativeKj)} | ${f(r.rollingKj)} | ${f(r.dragKj)} | ${f(r.riderWh)} | ${f(r.mechanicalMotorWh)} | ${f(r.auxiliaryWh)} |`);
  const summary = Object.keys(CHASSIS).map(chassis=>{
   const same = runs.filter(r=>r.chassis===chassis);
   const counts = Object.keys(JOB_BATTERIES).map(battery=>same.filter(r=>r.battery===battery&&r.finished).length);
   return `${CHASSIS[chassis].name} ${counts.join('/')}, demand ${range(same.map(r=>r.demand))} Wh`;
  });
  console.log(`${accessKm} km: ${finishers.length}/27. ${summary.join(' | ')}. Frontier: ${frontier.map(title).join(', ')}`);
  return [
   `## ${accessKm} km access each way`, '',
   `Completed **${finishers.length}/27**. Non-dominated finishers: ${frontier.map(title).join(', ')}.`, '',
   '| Chassis / drive / pack Wh | Price | Planned outings | Planned km | Finish | Delivered kg | Projected min | Demand Wh | Signed reserve Wh | Observed km | Observed min | Observed Wh | Non-dominated |',
   '|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|:---:|', ...rows, '',
   '### Work comparison (Economy, 350 Wh)', '',
   '| Chassis | Half-peak mass kg | Distance-weighted mass kg | Half-peak rolling kJ | Leg-by-leg rolling kJ | Aerodynamic kJ | Rider wheel Wh | Motor wheel Wh | Electrical auxiliary Wh |',
   '|---|---:|---:|---:|---:|---:|---:|---:|---:|', ...mechanics
  ].join('\n');
 });

 const intro = [
  '# Greater Manchester exploratory results', '',
  'v0.16 components and v0.14 physics. Run `node scripts/investigate-greater-manchester.mjs` to regenerate these tables.',
  'Each case uses 72 kg, 18 drops and three 6 km loops. Only the length of the flat depot access varies.',
  'The projected columns describe the full planned job. The observed columns show where a run stops if the battery is exhausted. Delivered mass can include a partially unloaded stop.',
  'A negative signed reserve is the projected usable-energy shortfall. A finishing design is non-dominated when no other finisher for that access distance is at least as good on price, time and electrical demand and strictly better on at least one.',
  'See the [investigation and teaching calculation](greater-manchester-investigation.md) for assumptions and interpretation.'
 ].join('\n');

 await writeFile(new URL('../docs/experiments/greater-manchester-results.md',import.meta.url),
  [intro,...sections].join('\n\n')+'\n');
}
