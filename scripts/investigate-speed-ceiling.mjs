import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {JOBS, JOB_BATTERIES, JOB_TIMING} from '../src/data/jobs.js';
import {CHASSIS, DRIVES, SPEED_POLICY} from '../src/data/scenario.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';
import {resistance, steadyOperatingPoint, motorWheelWatts} from '../src/model/physics.js';

const cities = ['mk', 'a', 'b', 'c'];
const liveJobs = structuredClone(JOBS);
const originalJobs = structuredClone(JOBS);
originalJobs.a = JSON.parse(await readFile(new URL('../docs/archive/sheffield-v20-job.json',import.meta.url),'utf8'));
originalJobs.b = JSON.parse(await readFile(new URL('../docs/archive/greater-manchester-v20-job.json',import.meta.url),'utf8'));

const tolerance = 1e-8;
const close = (a, b) => assert.ok(Math.abs(a-b) < tolerance, `${a} != ${b}`);
const policies = ['current', 'proposed'];
const reference = async path => {
 const [header, ...lines] = (await readFile(new URL(path, import.meta.url), 'utf8')).trim().split(/\r?\n/);
 return lines.map(line => Object.fromEntries(line.split(',').map((v,i) => [header.split(',')[i],v])));
};
const specialist = await reference('../docs/all-runs-v20.csv');
const mk = await reference('../docs/experiments/milton-keynes-route-0-results-v19.csv');
const rows = [];
const teaching = [];
const g = 9.81, crr = 0.009, rho = 1.225;

function frontier(candidates, objectives) {
 return candidates.filter(candidate => !candidates.some(other => {
  if (candidate === other) return false;
  const values = objectives(candidate), comparison = objectives(other);
  return comparison.every((v,i) => v <= values[i]+tolerance) && comparison.some((v,i) => v < values[i]-tolerance);
 }));
}
function verifyBaseline(row) {
 const isMk = row.city === 'Milton Keynes';
 const saved = (isMk ? mk : specialist).find(r => (isMk || r.city === row.city) && r.chassis === row.chassis && r.drive === row.drive && Number(r.batteryWh) === row.batteryWh);
 assert.ok(saved);
 for (const [metric, key] of Object.entries(isMk ? {
  priceGBP:'purchaseGBP', plannedOutings:'outings', plannedKm:'distanceKm', projectedMinutes:'totalJobMinutes', projectedWh:'batteryEnergyWh', projectedMarginWh:'remainingUsableWh'
 } : {
  priceGBP:'priceGBP', plannedOutings:'outings', plannedKm:'distanceKm', projectedMinutes:'projectedMinutes', projectedWh:'projectedEnergyWh', projectedMarginWh:'projectedReserveWh', observedMinutes:'observedMinutes', observedKm:'observedDistanceKm', observedWh:'observedEnergyWh', deliveredKg:'deliveredKg', slowestKmh:'slowestCruiseKmh'
 })) close(row[metric], Number(saved[key]));
 assert.equal(row.complete, saved[isMk?'completed':'finishes'] === 'true');
}
function teachingDetails(result, chassis, policy) {
 const drive = DRIVES.economy, cda = CHASSIS[chassis].cda;
 const base = CHASSIS[chassis].kg + 75 + JOB_BATTERIES[350].kg;
 const segments = result.segments;
 const total = {rollingKJ:0, dragKJ:0, gradeKJ:0, riderKJ:0, motorKJ:0, brakeKJ:0, accelerationKJ:0, movingSeconds:0};
 let minCruise = Infinity, worstAt19_8 = null, worstAt20 = null, worstAt21 = null, nearCapKm = 0;
 for (const leg of segments) {
  const mass = base + leg.payload, metres = leg.km*1000;
  const point = steadyOperatingPoint(mass, leg.gradient, cda, drive, leg.capKmh);
  minCruise = Math.min(minCruise, leg.speed);
  if (leg.speed >= 24.999) nearCapKm += leg.motion.cruiseSeconds*leg.speed/3600;
  for (const kmh of [19.8,20,21]) {
   const v = kmh/3.6;
   const trial = {power:resistance(mass,leg.gradient,cda,v)*v, mass, grade:leg.gradient, edge:leg.edgeId, available:95+motorWheelWatts(drive,v)};
   if (kmh === 19.8 && (!worstAt19_8 || trial.power > worstAt19_8.power)) worstAt19_8 = trial;
   if (kmh === 20 && (!worstAt20 || trial.power > worstAt20.power)) worstAt20 = trial;
   if (kmh === 21 && (!worstAt21 || trial.power > worstAt21.power)) worstAt21 = trial;
  }
  total.rollingKJ += crr*mass*g*metres/1000;
  total.gradeKJ += mass*g*leg.gradient*metres/1000;
  total.movingSeconds += leg.duration;
  const motion = leg.motion, cruiseD = point.speed*motion.cruiseSeconds;
  // Reconstruct the force balance used by the integrator at each step, using its start-speed drag.
  total.dragKJ += 0.5*rho*cda*point.speed**2*cruiseD/1000;
  total.riderKJ += point.riderW*motion.cruiseSeconds/1000;
  total.motorKJ += point.motorW*motion.cruiseSeconds/1000;
  total.brakeKJ += point.brakingW*motion.cruiseSeconds/1000;
  for (const [i, step] of motion.steps.entries()) {
   const d = (motion.steps[i+1]?.distance ?? motion.accelerationMetres)-step.distance;
   total.dragKJ += 0.5*rho*cda*step.speed**2*d/1000;
   total.riderKJ += (mass*step.acceleration+resistance(mass,leg.gradient,cda,step.speed)-step.motorForce)*d/1000;
   total.motorKJ += step.motorForce*d/1000;
   total.accelerationKJ += mass*step.acceleration*d/1000;
  }
 }
 const auxiliaryWh = JOB_TIMING.auxWatts*result.minutes/60;
 close(total.motorKJ/3.6/drive.eff + auxiliaryWh, result.energyWh);
 close(total.riderKJ+total.motorKJ-total.brakeKJ, total.rollingKJ+total.dragKJ+total.gradeKJ+total.accelerationKJ);
 const serviceSeconds = result.minutes*60-total.movingSeconds;
 const estimates = [19.8,20,21,22,25].map(kmh => {
  const v = kmh/3.6, metres = result.distanceKm*1000, movingSeconds = metres/v;
  const dragN = .5*rho*cda*v*v, dragKJ = dragN*metres/1000;
  const workKJ = total.rollingKJ+dragKJ, riderKJ = 95*movingSeconds/1000;
  const motorKJ = workKJ-riderKJ;
  const auxiliaryWh = JOB_TIMING.auxWatts*(movingSeconds+serviceSeconds)/3600;
  return {kmh, rollingN:total.rollingKJ*1000/metres, dragN, dragKJ, workKJ, riderKJ, motorKJ, auxiliaryWh, batteryWh:motorKJ/3.6/drive.eff+auxiliaryWh, jobMinutes:(movingSeconds+serviceSeconds)/60, meanWheelW:workKJ*1000/movingSeconds};
 });
 return {policy,chassis,minCruise,worstAt19_8,worstAt20,worstAt21,nearCapKm,serviceSeconds,auxiliaryWh,simWh:result.energyWh,simMinutes:result.minutes,...total,estimates};
}

try {
 for (const policy of policies) {
  for (const city of cities) JOBS[city] = structuredClone(originalJobs[city]);
  if (policy === 'proposed') {
   for (const city of cities) {
    JOBS[city] = structuredClone(originalJobs[city]);
    const job = JOBS[city];
    if (job.access) job.access.limit = 25;
    for (const edge of job.districts.flatMap(district => district.edges)) edge.limit = 25;
   }
  }
  for (const city of cities) {
   let build = 0;
   for (const chassis of Object.keys(CHASSIS)) for (const drive of Object.keys(DRIVES)) for (const battery of Object.keys(JOB_BATTERIES)) {
    const experiment = runExperiment(chassis,drive,battery,city), result = experiment.result;
    const end = sampleExperiment(experiment,experiment.end);
    const row = {policy,city:JOBS[city].city,build:`F${String(++build).padStart(2,'0')}`,chassis:CHASSIS[chassis].name,drive:DRIVES[drive].name,batteryWh:Number(battery),priceGBP:result.price,usableWh:result.usableWh,complete:end.kind==='complete',plannedOutings:result.tripCount,plannedKm:result.distanceKm,projectedMinutes:result.minutes,projectedWh:result.energyWh,projectedMarginWh:result.reserveWh,observedMinutes:end.seconds/60,observedWh:end.energy,observedReserveWh:Math.max(0,result.usableWh-end.energy),observedKm:end.distance,observedOutings:end.trip,deliveredKg:end.deliveredKg,jobKg:result.jobKg,slowestKmh:result.slowestKmh};
    if (policy === 'current') verifyBaseline(row);
    else {
     const old = rows.find(r => r.city === row.city && r.build === row.build);
     for (const key of ['priceGBP','usableWh','plannedOutings','plannedKm','jobKg']) close(old[key],row[key]);
     if (city === 'mk' || city === 'c') for (const key of Object.keys(row).filter(key => key !== 'policy')) assert.equal(row[key], old[key]);
    }
    rows.push(row);
    if (city==='b' && drive==='economy' && battery==='350' && chassis!=='utility') teaching.push(teachingDetails(result,chassis,policy));
   }
  }
 }
} finally {
 for (const city of cities) JOBS[city] = liveJobs[city];
}
assert.deepEqual(JOBS,liveJobs);
assert.deepEqual(SPEED_POLICY,{maxKmh:25,assistCutoffKmh:25});
const stats = {};
for (const policy of policies) {
 const runs = rows.filter(row => row.policy === policy);
 stats[policy] = {};
 for (const city of cities.map(id => JOBS[id].city)) {
  const candidates = runs.filter(row => row.city === city && row.complete);
  const measures = row => [row.priceGBP,row.projectedMinutes,row.projectedWh];
  const front = frontier(candidates,measures);
  const reserveFront = frontier(candidates,row => [...measures(row),-row.observedReserveWh]);
  for (const row of runs.filter(row => row.city === city)) {
   row.localFront = front.includes(row);
   row.localFrontWithReserve = reserveFront.includes(row);
  }
  stats[policy][city] = {finish:candidates.length,byBattery:[125,200,350].map(b => candidates.filter(row => row.batteryWh===b).length),front:front.map(row=>row.build),reserveFront:reserveFront.map(row=>row.build),fastest:candidates.toSorted((a,b)=>a.projectedMinutes-b.projectedMinutes)[0],lowestEnergy:candidates.toSorted((a,b)=>a.projectedWh-b.projectedWh)[0]};
 }
 const builds = [...new Set(runs.map(row=>row.build))].map(id=>({id,runs:runs.filter(row=>row.build===id)}));
 const feasible = builds.filter(build=>build.runs.every(row=>row.complete));
 const measures = build=>[build.runs[0].priceGBP,...build.runs.flatMap(row=>[row.projectedMinutes,row.projectedWh])];
 const minReserve = build=>Math.min(...build.runs.map(row=>row.observedReserveWh));
 const front = frontier(feasible,measures), reserveFront = frontier(feasible,build=>[...measures(build),-minReserve(build)]);
 for (const build of builds) for (const row of build.runs) {
  row.fleetComplete=feasible.includes(build); row.fleetFront=front.includes(build); row.fleetFrontWithReserve=reserveFront.includes(build);
 }
 stats[policy].fleet = {feasible:feasible.map(build=>({id:build.id,minReserve:minReserve(build),binding:build.runs.find(row=>row.observedReserveWh===minReserve(build)).city})),front:front.map(build=>build.id),reserveFront:reserveFront.map(build=>build.id)};
}
assert.equal(rows.length,216);
const keys = Object.keys(rows[0]);
await writeFile(new URL('../docs/experiments/speed-ceiling-comparison.csv', import.meta.url),[keys.join(','),...rows.map(row=>keys.map(key=>row[key]).join(','))].join('\n')+'\n');
console.log(JSON.stringify({stats,teaching},null,2));
