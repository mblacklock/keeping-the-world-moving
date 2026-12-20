import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JOB_BATTERIES,JOBS,jobEdges,baseDistance,SPECIALIST_JOB_IDS} from '../src/data/jobs.js';
import {CHASSIS,SPEED_POLICY} from '../src/data/scenario.js';
import {allDeliveryResults,simulateDeliveryJob,planDeliveries,deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {planPoint,elevationPoint} from '../src/ui/route.js';
import {previousCatalogue, withBatteryCatalogue} from '../scripts/experiments/battery-catalogue.mjs';

const close=(a,b,message)=>assert.ok(Math.abs(a-b)<1e-7,message||`${a} != ${b}`);
test('whole district loads respect capacity, and deliveries are assigned exactly once',()=>{
 for(const route of SPECIALIST_JOB_IDS)for(const chassis of Object.keys(CHASSIS)){
  const trips=planDeliveries(route,chassis),stops=deliveryStops(route),assigned=trips.flatMap(t=>t.stops);
  const loads={
   a:{compact:[20,20],utility:[40],large:[40]},
   b:{compact:[24,24,24],utility:[48,24],large:[72]},
   c:{compact:[20,20],utility:[40],large:[40]}
  }[route];
  assert.deepEqual(trips.map(t=>t.loadKg),loads[chassis]);
  close(trips.reduce((n,t)=>n+t.loadKg,0),{a:40,b:72,c:40}[route]);assert.deepEqual(assigned.map(s=>s.id),stops.map(s=>s.id));
  assert.deepEqual(trips.flatMap(t=>t.districts),JOBS[route].districts.map(d=>d.id));
  for(const t of trips)assert.ok(t.loadKg<=CHASSIS[chassis].capacity);
 }
});
test('each district closes at the junction and every outing returns to the depot',()=>{
 for(const route of SPECIALIST_JOB_IDS){
  const job=JOBS[route];
  for(const district of job.districts){assert.equal(district.edges[0].from,'junction');assert.equal(district.edges.at(-1).to,'junction');close(district.edges.reduce((n,e)=>n+e.km*1000*e.grade,0),0);}
  const edges=Object.fromEntries(jobEdges(route).map(e=>[e.id,e]));
  for(const chassis of Object.keys(CHASSIS)){
   const r=simulateDeliveryJob(route,chassis,'balanced',350);
   for(let trip=1;trip<=r.tripCount;trip++){
    const movements=r.events.filter(e=>e.kind==='moving'&&e.trip===trip);let node='depot',lastEdge=null;
    for(const e of movements){if(e.edgeId!==lastEdge){assert.equal(edges[e.edgeId].from,node);node=edges[e.edgeId].to;lastEdge=e.edgeId;}}
    assert.equal(node,'depot');close(movements.at(-1).elevationStart+movements.at(-1).km*1000*movements.at(-1).gradient,0);
   }
  }
 }
});
test('capacity adds only real depot access travel; no delivery district is repeated',()=>{
 for(const r of allDeliveryResults(SPECIALIST_JOB_IDS)){
  const job=JOBS[r.route];close(r.distanceKm,baseDistance(r.route)+2*job.access.km*(r.tripCount-1));
  for(const district of job.districts)for(const edge of district.edges)close(r.events.filter(e=>e.kind==='moving'&&e.edgeId===edge.id).reduce((n,e)=>n+e.km,0),edge.km);
  close(r.events.filter(e=>e.kind==='moving'&&e.edgeId==='access').reduce((n,e)=>n+e.km,0),job.access.km*r.tripCount);
 }
 for(const chassis of Object.keys(CHASSIS))close(simulateDeliveryJob('a',chassis,'balanced',350).distanceKm,chassis==='compact'?10.3:9.9);
});
test('map endpoints and job elevation profile match the travelled graph',()=>{
 const d=planPoint('access',0),j=planPoint('access',1);
 close(d.x,planPoint('access-back',1).x);close(d.y,planPoint('access-back',1).y);
 for(const {edges} of JOBS.a.districts){
  for(const end of [planPoint(edges[0].id,0),planPoint(edges.at(-1).id,1)]){close(j.x,end.x);close(j.y,end.y);}
 }
 for(const c of Object.keys(CHASSIS)){
  const r=simulateDeliveryJob('a',c,'balanced',350);
  close(elevationPoint(0,r).elevation,0);close(elevationPoint(r.distanceKm,r).elevation,0);
  for(const e of r.events.filter(e=>e.kind==='moving'))close(elevationPoint(e.distance+e.km/2,r).elevation,e.elevationStart+e.km/2*1000*e.gradient);
 }
});
test('rounded district turns have continuous headings and the access route reverses exactly',()=>{
 for(const {edges} of JOBS.a.districts)for(let i=1;i<edges.length;i++){
  const incoming=planPoint(edges[i-1].id,1),outgoing=planPoint(edges[i].id,0);
  close(incoming.x,outgoing.x);close(incoming.y,outgoing.y);close(incoming.angle,outgoing.angle);
 }
 for(let i=0;i<=100;i++){
  const forward=planPoint('access',i/100),reverse=planPoint('access-back',1-i/100);
  close(forward.x,reverse.x);close(forward.y,reverse.y);
 }
});
test('all four playable jobs use the common operating ceiling',()=>{
 assert.deepEqual(SPEED_POLICY,{maxKmh:25,assistCutoffKmh:25});
 for(const route of Object.keys(JOBS))for(const edge of jobEdges(route))assert.equal(edge.limit,SPEED_POLICY.maxKmh);
});
test('time, cargo, distance and energy are conserved in all 81 branch jobs',()=>{
 for(const r of allDeliveryResults(SPECIALIST_JOB_IDS)){
  const exp=runExperiment(r.chassis,r.drive,r.battery,r.route),moves=exp.events.filter(e=>e.kind==='moving'),deliveries=exp.events.filter(e=>e.kind==='delivery');
  close(exp.events.reduce((n,e)=>n+e.duration,0),r.minutes*60);close(exp.events.reduce((n,e)=>n+e.wh,0),r.energyWh);close(moves.reduce((n,e)=>n+e.km,0),r.distanceKm);
  assert.equal(deliveries.length,r.stopCount);assert.equal(new Set(deliveries.map(e=>e.stopId)).size,r.stopCount);close(deliveries.reduce((n,e)=>n+e.dropKg,0),r.jobKg);
  for(const e of moves){assert.ok(e.payload>=-1e-8&&e.payload<=CHASSIS[r.chassis].capacity);assert.ok(e.speed<=e.capKmh+1e-8);}
  let distance=-1,energy=-1,delivered=-1;
  for(let t=0;t<=exp.end;t+=19){const s=sampleExperiment(exp,t);assert.ok(s.distance>=distance-1e-8);assert.ok(s.energy>=energy-1e-8);assert.ok(s.deliveredKg>=delivered-1e-8);assert.ok(s.battery>=0&&s.battery<=1);assert.ok(s.edgeFraction>=0&&s.edgeFraction<=1+1e-8);distance=s.distance;energy=s.energy;delivered=s.deliveredKg;}
  const end=sampleExperiment(exp,exp.end);assert.equal(end.done,true);close(r.reserveWh,r.usableWh-r.energyWh);
  if(r.checks.battery){assert.equal(end.kind,'complete');assert.equal(end.deliveredKg,r.jobKg);assert.equal(end.completedStopIds.length,r.stopCount);close(end.distance,r.distanceKm);close(end.elevation,0);}
  else{assert.equal(end.kind,'depleted');assert.equal(end.battery,0);}
 }
});
test('depot reload preserves distance, completed stops and battery; cargo changes after delivery',()=>{
 const exp=runExperiment('compact','balanced',350),loading=exp.events.find(e=>e.kind==='loading'&&e.trip===2);
 const before=sampleExperiment(exp,loading.start-.001),after=sampleExperiment(exp,loading.start+.001);
 close(after.distance,5.15);close(after.elevation,0);assert.equal(after.edgeId,'access');assert.equal(after.edgeFraction,0);assert.equal(after.trip,2);assert.equal(after.kind,'loading');
 assert.ok(after.energy>=before.energy);assert.ok(after.battery<1);assert.deepEqual(after.completedStopIds,before.completedStopIds);
 const delivery=exp.events.find(e=>e.kind==='delivery'),next=exp.events[exp.events.indexOf(delivery)+1];assert.equal(next.payload,delivery.payload-delivery.dropKg);
});
test('an insufficient battery stops the job, with no depot recharge',()=>{
 const exp=runExperiment('large','economy',125,'b');
 assert.equal(exp.result.checks.battery,false);assert.ok(exp.end<exp.duration);
 const s=sampleExperiment(exp,exp.end);assert.equal(s.kind,'depleted');assert.equal(s.battery,0);assert.equal(s.energy,exp.result.usableWh);assert.ok(s.distance<exp.result.distanceKm);
});
test('current and archived delivery jobs match their numerical baselines',()=>{
 const verify=(version,results)=>{
 const [header,...rows]=readFileSync(new URL(`./fixtures/delivery_job_results_v${version}.csv`,import.meta.url),'utf8').trim().split(/\r?\n/).map(r=>r.split(','));
 const records=rows.map(row=>Object.fromEntries(header.map((k,i)=>[k,row[i]])));assert.equal(records.length,81);
 for(const r of results){const expected=records.find(e=>e.route===r.route&&e.chassis===r.chassis&&e.drive===r.drive&&e.battery===String(r.battery));assert.ok(expected);for(const key of ['price','tripCount','distanceKm','extraAccessKm','jobKg','minutes','energyWh','reserveWh','slowestKmh'])close(r[key],Number(expected[key]),key);}
 };
 verify(22,allDeliveryResults(SPECIALIST_JOB_IDS));
 const {a:sheffield,b:manchester,c:london}=JOBS;
 try{
  JOBS.b=JSON.parse(readFileSync(new URL('../docs/archive/greater-manchester-v21-job.json',import.meta.url),'utf8'));
  verify(21,allDeliveryResults(SPECIALIST_JOB_IDS));
  JOBS.a=JSON.parse(readFileSync(new URL('../docs/archive/sheffield-v20-job.json',import.meta.url),'utf8'));
  JOBS.b=JSON.parse(readFileSync(new URL('../docs/archive/greater-manchester-v20-job.json',import.meta.url),'utf8'));
  verify(20,allDeliveryResults(SPECIALIST_JOB_IDS));
  JOBS.c=JSON.parse(readFileSync(new URL('../docs/archive/london-provisional-job.json',import.meta.url),'utf8'));
  verify(19,allDeliveryResults(SPECIALIST_JOB_IDS));
  JOBS.a=JSON.parse(readFileSync(new URL('../docs/archive/sheffield-rolling-v18-job.json',import.meta.url),'utf8'));
  verify(18,allDeliveryResults(SPECIALIST_JOB_IDS));
  JOBS.b=JSON.parse(readFileSync(new URL('../docs/archive/greater-manchester-v17-job.json',import.meta.url),'utf8'));
  verify(17,allDeliveryResults(SPECIALIST_JOB_IDS));
  JOBS.b=JSON.parse(readFileSync(new URL('../docs/archive/greater-manchester-provisional-job.json',import.meta.url),'utf8'));
  verify(16,allDeliveryResults(SPECIALIST_JOB_IDS));
  withBatteryCatalogue(previousCatalogue,()=>{
   verify(15,allDeliveryResults(SPECIALIST_JOB_IDS));
   JOBS.a=JSON.parse(readFileSync(new URL('../docs/archive/sheffield-68kg-job.json',import.meta.url),'utf8'));
   verify(14,allDeliveryResults(SPECIALIST_JOB_IDS));
  });
 }finally{Object.assign(JOBS,{a:sheffield,b:manchester,c:london});}
});
test('battery choices allow completing designs and observable capacity failures',()=>{
 assert.deepEqual(JOB_BATTERIES,{
  125:{wh:125,kg:1.4,cost:130},
  200:{wh:200,kg:2,cost:175},
  350:{wh:350,kg:3,cost:270}
 });
 const results=allDeliveryResults(SPECIALIST_JOB_IDS);
 const sheffield=results.filter(r=>r.route==='a');
 assert.deepEqual(Object.keys(JOB_BATTERIES).map(wh=>sheffield.filter(r=>r.battery===wh&&r.checks.battery).length),[3,9,9]);
 for(const r of results)close(r.usableWh,JOB_BATTERIES[r.battery].wh*.85);
 for(const route of SPECIALIST_JOB_IDS){
  const rs=results.filter(r=>r.route===route);

  assert.ok(rs.filter(r=>r.checks.battery).length>1);
  assert.ok(rs.filter(r=>Number(r.battery)===350).every(r=>r.checks.battery));
 }
 assert.ok(results.some(r=>!r.checks.battery));
 assert.ok(results.some(r=>r.route==='c'&&Number(r.battery)===125&&r.checks.battery));
 const tight=simulateDeliveryJob('a','large','balanced',200),larger=simulateDeliveryJob('a','large','balanced',350);
 assert.ok(tight.reserveWh>0);assert.ok(larger.reserveWh>tight.reserveWh);assert.ok(larger.price>tight.price);
});
test('Sheffield reports time and price without client verdicts; optional requirements do not alter physics',()=>{
 assert.equal(JOBS.a.deadline,null);
 assert.equal(JOBS.a.budget,null);
 const free=simulateDeliveryJob('a','compact','economy',200);
 assert.equal(Object.hasOwn(free.checks,'deadline'),false);
 assert.equal(Object.hasOwn(free.checks,'budget'),false);
 assert.ok(free.price>0);
 assert.ok(free.minutes>0&&free.slowestKmh>0);
 try{
  JOBS.a.deadline=1;
  JOBS.a.budget=1;
  const constrained=simulateDeliveryJob('a','compact','economy',200);
  assert.equal(constrained.checks.deadline,false);
  assert.equal(constrained.checks.budget,false);
  assert.equal(constrained.price,free.price);
  close(constrained.minutes,free.minutes);close(constrained.energyWh,free.energyWh);
 }finally{JOBS.a.deadline=null;JOBS.a.budget=null;}
});
test('district order changes a shared load, but independent Compact outings have the same totals',()=>{
 const original=JOBS.a.districts;
 const compact=simulateDeliveryJob('a','compact','balanced',200),large=simulateDeliveryJob('a','large','balanced',200);
 try{
  JOBS.a.districts=[...original].reverse();
  const movedCompact=simulateDeliveryJob('a','compact','balanced',200),movedLarge=simulateDeliveryJob('a','large','balanced',200);
  close(movedCompact.minutes,compact.minutes);close(movedCompact.energyWh,compact.energyWh);
  close(movedLarge.distanceKm,large.distanceKm);
  assert.ok(Math.abs(movedLarge.minutes-large.minutes)>.1);
  assert.ok(Math.abs(movedLarge.energyWh-large.energyWh)>.1);
  assert.equal(movedLarge.jobKg,large.jobKg);
 }finally{JOBS.a.districts=original;}
});





test('Sheffield has a sustained teaching climb at constant payload in every build',()=>{
 const climbs=JOBS.a.districts.flatMap(d=>d.edges).filter(e=>e.grade>0);
 close(climbs.reduce((sum,e)=>sum+e.km*1000*e.grade,0),229.25);
 for(const r of allDeliveryResults(['a'])){
  const climb=r.segments.filter(e=>e.edgeId==='b-rolling-3');
  assert.equal(climb.length,1);
  const [leg]=climb;
  close(leg.km,1.35);close(leg.gradient,.095);assert.equal(leg.payload,10);
  assert.ok(leg.motion.cruiseSeconds>450);
  assert.equal(r.events.filter(e=>e.edgeId===leg.edgeId&&e.kind==='delivery').length,0);
 }
});
