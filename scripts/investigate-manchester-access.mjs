import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {JOBS, JOB_BATTERIES, JOB_TIMING, jobEdges} from '../src/data/jobs.js';
import {CHASSIS, DRIVES, SPEED_POLICY} from '../src/data/scenario.js';
import {config, resistance, steadyOperatingPoint, motorWheelWatts} from '../src/model/physics.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';

const accessDistances = [1, 1.5, 2, 2.5, 3];
const variants = [
 ...accessDistances.map(accessKm=>({accessKm,districtKm:6,terrain:'fixedGrades'})),
 ...[3.5,4,4.5,5].flatMap(districtKm=>[2,2.5,3].map(accessKm=>({accessKm,districtKm,terrain:'fixedGrades'}))),
 ...accessDistances.filter(accessKm=>accessKm!==3).map(accessKm=>({accessKm,districtKm:6,terrain:'fixedRises'})),
 {accessKm:2,districtKm:4,terrain:'fixedRises'}
];
const cities = ['mk', 'a', 'b', 'c'];
const original = structuredClone(JOBS);
const control = JSON.parse(await readFile(new URL('../docs/archive/greater-manchester-v21-job.json',import.meta.url),'utf8'));
const tolerance = 1e-8;
const close = (a,b) => assert.ok(Math.abs(a-b)<tolerance, `${a} != ${b}`);
const rows = [], teaching = [], summary = [];
const selection = [];
for (const chassis of Object.keys(CHASSIS)) for (const drive of Object.keys(DRIVES)) for (const battery of Object.keys(JOB_BATTERIES)) {
 selection.push({id:`F${String(selection.length+1).padStart(2,'0')}`,chassis,drive,battery});
}
function evaluate(route, build) {
 const exp = runExperiment(build.chassis,build.drive,build.battery,route);
 const r = exp.result, end = sampleExperiment(exp,exp.end);
 return {r,complete:end.kind==='complete',price:r.price,projectedMinutes:r.minutes,projectedWh:r.energyWh,projectedMarginWh:r.reserveWh,usableWh:r.usableWh,observedMinutes:end.seconds/60,observedWh:end.energy,observedReserveWh:Math.max(0,r.usableWh-end.energy),observedKm:end.distance,deliveredKg:end.deliveredKg,observedOutings:end.trip};
}
function frontier(candidates, objectives) {
 return candidates.filter(row=>!candidates.some(other=>row!==other && objectives(other).every((v,i)=>v<=objectives(row)[i]+tolerance) && objectives(other).some((v,i)=>v<objectives(row)[i]-tolerance)));
}
function workBalance(r) {
 const c = CHASSIS[r.chassis], d = DRIVES[r.drive];
 const {baseMass} = config(r.chassis,r.drive,r.battery,JOB_BATTERIES);
 const total = {rollingKJ:0,dragKJ:0,gradientKJ:0,kineticKJ:0,riderKJ:0,motorKJ:0,brakeKJ:0,movingSeconds:0};
 for (const leg of r.segments) {
  const m = baseMass+leg.payload, distance = leg.km*1000, point = steadyOperatingPoint(m,leg.gradient,c.cda,d,leg.capKmh), motion = leg.motion;
  total.rollingKJ += resistance(m,0,0,0)*distance/1000;
  total.gradientKJ += m*9.81*leg.gradient*distance/1000;
  total.movingSeconds += leg.duration;
  total.dragKJ += resistance(0,0,c.cda,point.speed)*point.speed*motion.cruiseSeconds/1000;
  total.motorKJ += point.motorW*motion.cruiseSeconds/1000;
  total.riderKJ += point.riderW*motion.cruiseSeconds/1000;
  total.brakeKJ += point.brakingW*motion.cruiseSeconds/1000;
  for (const [i,step] of motion.steps.entries()) {
   const ds = (motion.steps[i+1]?.distance??motion.accelerationMetres)-step.distance;
   total.dragKJ += resistance(0,0,c.cda,step.speed)*ds/1000;
   total.motorKJ += step.motorForce*ds/1000;
   total.riderKJ += (m*step.acceleration+resistance(m,leg.gradient,c.cda,step.speed)-step.motorForce)*ds/1000;
   total.kineticKJ += m*step.acceleration*ds/1000;
  }
 }
 const auxiliaryWh = JOB_TIMING.auxWatts*r.minutes/60;
 close(total.motorKJ/3.6/d.eff+auxiliaryWh,r.energyWh);
 close(total.riderKJ+total.motorKJ-total.brakeKJ,total.rollingKJ+total.dragKJ+total.gradientKJ+total.kineticKJ);
 return {...total,auxiliaryWh,serviceSeconds:r.minutes*60-total.movingSeconds,meanMovingKmh:r.distanceKm*3600/total.movingSeconds};
}
function referenceEstimate(r, actual, kmh) {
 const c = CHASSIS[r.chassis], d = DRIVES[r.drive], {baseMass} = config(r.chassis,r.drive,r.battery,JOB_BATTERIES);
 const mass = baseMass+r.trips[0].loadKg/2, v = kmh/3.6, metres = r.distanceKm*1000;
 const rollingN = resistance(mass,0,0,0), dragN = resistance(0,0,c.cda,v);
 const rollingKJ = rollingN*metres/1000, dragKJ = dragN*metres/1000;
 close(rollingKJ,actual.rollingKJ);
 const mechanicalKJ = rollingKJ+dragKJ, movingSeconds = metres/v;
 const riderKJ = 95*movingSeconds/1000, motorKJ = mechanicalKJ-riderKJ;
 const auxiliaryWh = JOB_TIMING.auxWatts*(movingSeconds+actual.serviceSeconds)/3600;
 const estimatedWh = motorKJ/3.6/d.eff+auxiliaryWh;
 // Steady power at representative flat payload and at each actual moving leg.
 const availableW = 95+motorWheelWatts(d,v);
 const maxRequiredW = Math.max(...r.segments.map(leg=>resistance(baseMass+leg.payload,leg.gradient,c.cda,v)*v));
 const flatRequiredW = resistance(mass,0,c.cda,v)*v;
 const loadedFlatW = resistance(r.massFull,0,c.cda,v)*v;
 return {kmh,v,mass,rollingN,dragN,rollingKJ,dragKJ,mechanicalKJ,movingSeconds,riderKJ,motorKJ,auxiliaryWh,estimatedWh,estimatedMinutes:(movingSeconds+actual.serviceSeconds)/60,availableW,flatRequiredW,loadedFlatW,maxRequiredW,errorWh:estimatedWh-r.energyWh};
}
assert.deepEqual(SPEED_POLICY,{maxKmh:25,assistCutoffKmh:25});
for (const city of cities) assert.ok(jobEdges(city).every(edge=>edge.limit===25));
const otherCities = new Map(selection.map(build=>[build.id,cities.filter(city=>city!=='b').map(city=>evaluate(city,build))]));
try {
 for (const {accessKm,districtKm,terrain} of variants) {
  JOBS.b = structuredClone(control);
  JOBS.b.access.km = accessKm;
  for (const edge of JOBS.b.districts.flatMap(district=>district.edges)) edge.km = districtKm/6;
  if (terrain==='fixedRises') {
   JOBS.b.access.grade *= control.access.km/accessKm;
   for (const edge of JOBS.b.districts.flatMap(district=>district.edges)) edge.grade *= 6/districtKm;
  }
  const runs = selection.map(build=>{
   const {r,...result} = evaluate('b',build);
   close(r.distanceKm,3*districtKm+2*accessKm*r.tripCount);
   close(r.jobKg,72);
   assert.equal(r.stopCount,18);
   assert.equal(r.tripCount,{compact:3,utility:2,large:1}[build.chassis]);
   assert.ok(result.complete===r.checks.battery);
   const reference = build.drive==='economy' && build.battery==='350' && build.chassis!=='utility';
   if (reference) {
    const actual = workBalance(r), c = CHASSIS[build.chassis], d = DRIVES[build.drive];
    const baseMass = config(build.chassis,build.drive,build.battery,JOB_BATTERIES).baseMass;
    // Representative, full-load flat and most restrictive per-leg power-balance speeds.
    const flatTarget = steadyOperatingPoint(baseMass+r.trips[0].loadKg/2,0,c.cda,d,25).speed*3.6;
    const fullFlatTarget = steadyOperatingPoint(r.massFull,0,c.cda,d,25).speed*3.6;
    const fullAccessTarget = steadyOperatingPoint(r.massFull,JOBS.b.access.grade,c.cda,d,25).speed*3.6;
    const estimateSpeeds = build.chassis==='compact'?[24,6.9*3.6]:[19.8,6.1*3.6];
    teaching.push({accessKm,districtKm,terrain,chassis:build.chassis,distanceKm:r.distanceKm,simMinutes:r.minutes,simWh:r.energyWh,minCruiseKmh:r.slowestKmh,flatTarget,fullFlatTarget,fullAccessTarget,actual,estimates:estimateSpeeds.map(v=>referenceEstimate(r,actual,v))});
   }
   const others = otherCities.get(build.id);
   const fleet = [...others,result];
   return {accessKm,districtKm,terrain,build:build.id,chassis:CHASSIS[build.chassis].name,drive:DRIVES[build.drive].name,batteryWh:Number(build.battery),plannedKm:r.distanceKm,plannedOutings:r.tripCount,slowestKmh:r.slowestKmh,...result,fleetComplete:fleet.every(job=>job.complete),fleetMinReserveWh:Math.min(...fleet.map(job=>job.observedReserveWh)),fleetBindingCity:cities.filter(city=>city!=='b').concat('b')[fleet.findIndex(job=>job.observedReserveWh===Math.min(...fleet.map(job=>job.observedReserveWh)))]};
  });
  const localCandidates = runs.filter(row=>row.complete), fleetCandidates = runs.filter(row=>row.fleetComplete);
  const localObjectives = row=>[row.price,row.projectedMinutes,row.projectedWh];
  const fleetObjectives = row=>[...localObjectives(row),...otherCities.get(row.build).flatMap(job=>[job.projectedMinutes,job.projectedWh])];
  const localFront = frontier(localCandidates,localObjectives), localReserveFront = frontier(localCandidates,row=>[...localObjectives(row),-row.observedReserveWh]);
  const fleetFront = frontier(fleetCandidates,fleetObjectives), fleetReserveFront = frontier(fleetCandidates,row=>[...fleetObjectives(row),-row.fleetMinReserveWh]);
  for (const row of runs) Object.assign(row,{localFront:localFront.includes(row),localFrontWithReserve:localReserveFront.includes(row),fleetFront:fleetFront.includes(row),fleetFrontWithReserve:fleetReserveFront.includes(row)});
  rows.push(...runs);
  summary.push({accessKm,districtKm,terrain,finishers:localCandidates.length,byBattery:[125,200,350].map(wh=>localCandidates.filter(row=>row.batteryWh===wh).length),localFront:localFront.map(row=>row.build),localReserveFront:localReserveFront.map(row=>row.build),fleetFinishers:fleetCandidates.map(row=>row.build),fleetFront:fleetFront.map(row=>row.build),fleetReserveFront:fleetReserveFront.map(row=>row.build)});
 }
} finally { JOBS.b = original.b; }
assert.deepEqual(JOBS,original);
assert.equal(rows.length,variants.length*27);
const columns = Object.keys(rows[0]);
await writeFile(new URL('../docs/experiments/manchester-access-25kmh-results.csv',import.meta.url),[columns.join(','),...rows.map(row=>columns.map(key=>row[key]).join(','))].join('\n')+'\n');
console.log(JSON.stringify({summary,teaching},null,2));
