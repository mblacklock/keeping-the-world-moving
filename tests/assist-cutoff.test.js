import test from 'node:test';
import assert from 'node:assert/strict';
import {DRIVES, SPEED_POLICY} from '../src/data/scenario.js';
import {JOB_TIMING} from '../src/data/jobs.js';
import {steadyOperatingPoint, motorWheelWatts, resistance, travelLeg} from '../src/model/physics.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';

const drive=DRIVES.economy;
const cutoff=SPEED_POLICY.assistCutoffKmh/3.6;
function close(actual,expected,tolerance=1e-8){
 assert.ok(Math.abs(actual-expected)<tolerance,`${actual} != ${expected}`);
}

test('assisted flat cruise balances power at the open cutoff boundary',()=>{
 const point=steadyOperatingPoint(134.6,0,.62,drive,25);
 assert.ok(point.speed<cutoff);
 close(point.speed,cutoff);
 close(point.requiredWheelW,209.70413164437588);
 close(point.riderW,95);
 close(point.motorW,114.70413164437588);
 assert.ok(point.motorW<point.availableMotorW);
 assert.equal(motorWheelWatts(drive,cutoff),0);
 assert.equal(motorWheelWatts(drive,cutoff+.1),0);
});

test('road limits, rider-only cruise, coasting and braking balance wheel power',()=>{
 const slowRoad=steadyOperatingPoint(134.6,0,.62,drive,18);
 close(slowRoad.speed,18/3.6);
 assert.ok(slowRoad.motorW>0&&slowRoad.motorW<slowRoad.availableMotorW);
 const riderOnly=steadyOperatingPoint(134.6,0,.62,drive,12);
 close(riderOnly.speed,12/3.6);
 assert.equal(riderOnly.motorW,0);
 assert.ok(riderOnly.riderW>0&&riderOnly.riderW<95);
 const policy={maxKmh:30,assistCutoffKmh:25};
 const aboveCutoff=steadyOperatingPoint(160,-.018,.62,drive,35,policy);
 assert.ok(aboveCutoff.speed>cutoff&&aboveCutoff.speed<30/3.6);
 close(aboveCutoff.riderW,95);
 assert.equal(aboveCutoff.motorW,0);
 const assistedWithHigherCeiling=steadyOperatingPoint(134.6,0,.62,drive,35,policy);
 assert.ok(assistedWithHigherCeiling.speed<cutoff);
 close(assistedWithHigherCeiling.speed,cutoff);
 const braking=steadyOperatingPoint(160,-.06,.62,drive,35,policy);
 close(braking.speed,30/3.6);
 assert.equal(braking.riderW+braking.motorW,0);
 assert.ok(braking.brakingW>0);
 const coasting=steadyOperatingPoint(160,-.009-(.5*1.225*.62*25**2/3.6**2)/(160*9.81),.62,drive,25);
 close(coasting.requiredWheelW,0);
 const climb=steadyOperatingPoint(160,.095,.62,drive,25);
 assert.ok(climb.speed<cutoff);
 close(climb.motorW,climb.availableMotorW);
 const torqueLimited=steadyOperatingPoint(220,.13,.62,drive,25);
 close(torqueLimited.motorW,drive.torque/.34*torqueLimited.speed);
 assert.ok(torqueLimited.motorW<drive.power);
 for(const p of [slowRoad,riderOnly,aboveCutoff,assistedWithHigherCeiling,braking,coasting,climb,torqueLimited]){
  close(p.riderW+p.motorW-p.brakingW,p.requiredWheelW);
  assert.ok(p.motorW<=drive.power&&p.motorW<=drive.torque/.34*p.speed);
 }
});

test('cruising playback shows the same mechanical power charged to the battery',()=>{
 const exp=runExperiment('compact','economy',350,'a');
 const leg=exp.events.find(e=>e.kind==='moving'&&e.km>0&&e.motorW>0&&e.motion.accelerationSeconds>0&&e.cruiseSeconds>1);
 const speed=leg.speed/3.6;
 const movingMass=exp.result.massFull-exp.result.trips.reduce((max,t)=>Math.max(max,t.loadKg),0)+leg.payload;
 close(leg.motorW+95,resistance(movingMass,leg.gradient,.62,speed)*speed);
 const cruiseSample=sampleExperiment(exp,leg.start+leg.motion.accelerationSeconds+leg.cruiseSeconds*.5);
 close(cruiseSample.motorW,leg.motorW);
 const electricalCruiseWh=leg.wh-leg.accelerationWh-JOB_TIMING.auxWatts*leg.duration/3600;
 close(electricalCruiseWh,cruiseSample.motorW/drive.eff*leg.cruiseSeconds/3600);
});

test('acceleration and cruise account for each metre and motor work once',()=>{
 const mass=137,grade=.095,cda=.62,point=steadyOperatingPoint(mass,grade,cda,drive,22);
 const leg=travelLeg(mass,grade,cda,drive,.9,point);
 close(leg.accelerationMetres+point.speed*leg.cruiseSeconds,900);
 close(leg.duration,leg.accelerationSeconds+leg.cruiseSeconds);
 close(leg.cruiseWh,point.motorW*leg.cruiseSeconds/(drive.eff*3600));
 const work=leg.steps.reduce((sum,step,i)=>sum+step.motorForce*
  ((leg.steps[i+1]?.distance??leg.accelerationMetres)-step.distance),0);
 close(leg.accelerationWh,work/(drive.eff*3600));
 const short=travelLeg(mass,grade,cda,drive,.001,point);
 close(short.accelerationMetres,1);
 assert.equal(short.cruiseSeconds,0);
 assert.equal(short.cruiseWh,0);
 assert.ok(short.endSpeed<point.speed);
});
