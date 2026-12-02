import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CHASSIS,DRIVES} from '../src/data/scenario.js';
import {allDeliveryResults,deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {elevationPoint,planPoint,sceneMarkup} from '../src/ui/route.js';
import {PLAYABLE_CITIES} from '../src/ui/cities.js';
import {formatJobClock,formatJobDuration} from '../src/ui/duration.js';

const close=(actual,expected,label)=>assert.ok(Math.abs(actual-expected)<1e-8,
 `${label??'metric'}: ${actual} vs ${expected}`);

test('all 27 production Milton Keynes builds match the v0.19 numerical reference',()=>{
 const [header,...rows]=readFileSync(new URL('../docs/experiments/milton-keynes-route-0-results-v19.csv',import.meta.url),'utf8')
  .trim().split(/\r?\n/).map(row=>row.split(','));
 const reference=rows.map(row=>Object.fromEntries(header.map((key,i)=>[key,row[i]])));
 const results=allDeliveryResults(['mk']);
 assert.equal(reference.length,27);
 assert.equal(results.length,27);
 for(const r of results){
  const expected=reference.find(e=>e.chassis===CHASSIS[r.chassis].name&&e.drive===DRIVES[r.drive].name&&+e.batteryWh===+r.battery);
  assert.ok(expected);
  const moving=r.segments.reduce((sum,leg)=>sum+leg.duration,0)/60;
  for(const [actual,key] of [[r.price,'purchaseGBP'],[r.tripCount,'outings'],[r.distanceKm,'distanceKm'],
   [r.minutes,'totalJobMinutes'],[moving,'movingMinutes'],[r.distanceKm/moving*60,'averageMovingKmh'],
   [r.energyWh,'batteryEnergyWh'],[r.reserveWh,'remainingUsableWh'],
   [100*r.reserveWh/r.usableWh,'remainingUsablePercent']])close(actual,+expected[key],key);
  assert.equal(r.viable,expected.completed==='true');
  assert.ok(r.viable&&r.reserveWh>0);
  assert.deepEqual(Object.keys(r.checks).sort(),['battery','payload']);
  assert.equal(r.segments.length,7);
  assert.deepEqual(r.segments.map(e=>e.payload),[24,20,16,12,8,4,0]);
  assert.deepEqual(r.segments.map(e=>e.gradient),[.003,.02,.004,-.005,-.012,-.007,-.003]);
  for(const leg of r.segments){close(leg.km,5/7);assert.equal(leg.capKmh,25);}
 }
});

test('the approved cities have working maps and Milton Keynes playback closes the loop',()=>{
 assert.deepEqual(Object.keys(PLAYABLE_CITIES),['mk','a','b','c']);
 const exp=runExperiment('compact','economy',125,'mk');
 const start=sampleExperiment(exp,0),finish=sampleExperiment(exp,exp.end);
 const origin=planPoint(start.edgeId,start.edgeFraction),end=planPoint(finish.edgeId,finish.edgeFraction);
 close(origin.x,end.x);close(origin.y,end.y);close(origin.angle,end.angle);
 assert.equal(finish.kind,'complete');
 assert.equal(finish.deliveredKg,24);
 assert.equal(finish.payload,0);
 assert.equal(finish.completedStopIds.length,6);
 close(start.elevation,0);close(finish.elevation,0);
 const markup=sceneMarkup(PLAYABLE_CITIES.mk.map);
 assert.equal((markup.match(/data-stop-id=/g)||[]).length,6);
 for(const [i,stop] of deliveryStops('mk').entries()){
  const event=exp.events.find(e=>e.stopId===stop.id);
  const unloading=sampleExperiment(exp,event.start+event.duration/2);
  close(unloading.payload,22-i*4);close(unloading.deliveredKg,2+i*4);
  close(unloading.edgeFraction,1);
  close(unloading.distance,5*(i+1)/7);
  close(elevationPoint(unloading.distance,exp.result).elevation,[1.5,11.5,13.5,11,5,1.5][i]*10/7);
  const here=planPoint(stop.edgeId,1),next=planPoint(exp.result.segments[i+1].edgeId,0);
  close(here.x,next.x);close(here.y,next.y);close(here.angle,next.angle);
 }
 const [approach,climb,descent]=[exp.result.segments[0],exp.result.segments[1],exp.result.segments[4]];
 assert.ok(climb.speed<approach.speed&&climb.motorW>=approach.motorW-1e-8);
 assert.ok(descent.speed>climb.speed&&descent.motorW<climb.motorW);
 assert.equal(exp.events.at(-1).phase,'return to depot');
});

test('job durations round full-precision seconds and carry into the next minute',()=>{
 assert.equal(formatJobDuration(20.3*60),'20 min 18 sec');
 assert.equal(formatJobDuration(75.5*60),'75 min 30 sec');
 assert.equal(formatJobDuration(1259.49),'20 min 59 sec');
 assert.equal(formatJobDuration(1259.5),'21 min 0 sec');
 assert.equal(formatJobDuration(0),'0 min 0 sec');
 assert.equal(formatJobClock(1259.5,false),'20:59');
 assert.equal(formatJobClock(1259.5,true),'21:00');
 const experiment=runExperiment('compact','economy',200,'mk');
 const finish=sampleExperiment(experiment,experiment.end);
 assert.equal(formatJobClock(finish.seconds,finish.done),formatJobClock(Math.round(finish.seconds),false));
});
