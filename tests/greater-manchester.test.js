import test from 'node:test';
import assert from 'node:assert/strict';
import {JOBS,jobEdges} from '../src/data/jobs.js';
import {deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {manchesterMapMarkup,planPoint,elevationPoint} from '../src/ui/route.js';
import {evaluate} from '../scripts/investigate-greater-manchester.mjs';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('all 27 Manchester builds match the approved investigation at full precision',()=>{
 const study=evaluate(3);
 assert.equal(study.length,27);
 assert.equal(study.filter(row=>row.finished).length,15);
 assert.deepEqual(study.filter(row=>row.finished).reduce((counts,row)=>{
  counts[row.battery]=(counts[row.battery]??0)+1;
  return counts;
 },{}),{200:6,350:9});
 assert.equal(JOBS.b.access.km,3);
 assert.equal(JOBS.b.access.grade,0);
 assert.equal(JOBS.b.deadline,null);
 assert.equal(JOBS.b.budget,null);

 for(const row of study){
  const experiment=runExperiment(row.chassis,row.drive,row.battery,'b');
  const r=experiment.result,observed=sampleExperiment(experiment,experiment.end);
  assert.equal(r.price,row.price);
  assert.equal(r.tripCount,row.outings);
  assert.equal(r.checks.battery,row.finished);
  assert.equal(r.stopCount,18);
  assert.equal(r.jobKg,72);
  close(r.distanceKm,row.distance);
  close(r.minutes,row.minutes);
  close(r.energyWh,row.demand);
  close(r.reserveWh,row.reserve);
  close(observed.deliveredKg,row.delivered);
  close(observed.distance,row.observedDistance);
  close(observed.seconds/60,row.observedMinutes);
  close(observed.energy,row.observedWh);
 }
});

test('Manchester map and profile track six Compact access journeys and all 18 deliveries',()=>{
 const experiment=runExperiment('compact','economy',350,'b');
 const access=experiment.events.filter(e=>e.kind==='moving' && ['access','access-back'].includes(e.edgeId));
 assert.equal(access.length,6);
 assert.equal(access.reduce((sum,e)=>sum+e.km,0),18);
 const junction=planPoint('access',1,'b');
 for(const {edges} of JOBS.b.districts){
  for(const p of [planPoint(edges[0].id,0,'b'),planPoint(edges.at(-1).id,1,'b')]){
   close(p.x,junction.x);close(p.y,junction.y);
  }
 }
 for(const fraction of [0,.25,.5,.75,1]){
  const forward=planPoint('access',fraction,'b'),reverse=planPoint('access-back',1-fraction,'b');
  close(forward.x,reverse.x);close(forward.y,reverse.y);
 }
 const markup=manchesterMapMarkup();
 assert.equal((markup.match(/data-stop-id=/g)||[]).length,18);
 const edges=Object.fromEntries(jobEdges('b').map(edge=>[edge.id,edge]));
 for(const stop of deliveryStops('b')){
  const marker=planPoint(stop.edgeId,stop.km/edges[stop.edgeId].km,'b');
  const event=experiment.events.find(e=>e.stopId===stop.id);
  const sample=sampleExperiment(experiment,event.start+1);
  const position=planPoint(sample.edgeId,sample.edgeFraction,'b');
  close(position.x,marker.x);close(position.y,marker.y);
  close(sample.elevation,elevationPoint(sample.distance,experiment.result).elevation);
  assert.ok(markup.includes(`data-stop-id="${stop.id}" transform="translate(${marker.x} ${marker.y})"`));
 }
});
