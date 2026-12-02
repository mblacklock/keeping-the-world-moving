import test from 'node:test';
import assert from 'node:assert/strict';
import {JOBS,jobEdges} from '../src/data/jobs.js';
import {deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {manchesterMapMarkup,planPoint,elevationPoint,sceneMarkup} from '../src/ui/route.js';
import {PLAYABLE_CITIES} from '../src/ui/cities.js';
import {evaluate} from '../scripts/investigate-greater-manchester.mjs';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('Manchester’s rolling terrain preserve capacity trade-offs from the original investigation',()=>{
 const study=evaluate(3);
 assert.equal(study.length,27);
 assert.equal(study.filter(row=>row.finished).length,15);
 assert.deepEqual(study.filter(row=>row.finished).reduce((counts,row)=>{
  counts[row.battery]=(counts[row.battery]??0)+1;
  return counts;
 },{}),{200:6,350:9});
 assert.equal(JOBS.b.access.km,3);
 close(JOBS.b.access.grade,.001);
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
  assert.equal(observed.kind==='complete',row.finished);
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

test('Manchester distributes elevation changes across the districts and returns to depot level',()=>{
 const result=runExperiment('large','economy',350,'b').result;
 close(elevationPoint(3,result).elevation,3);
 for(const [start,peak] of [[3,9],[9,11],[15,11]]){
  const elevations=Array.from({length:7},(_,i)=>elevationPoint(start+i,result).elevation);
  close(elevations[0],3);
  close(elevations.at(-1),3);
  close(Math.max(...elevations),peak);
  assert.ok(elevations.slice(1,-1).every((height,i)=>Math.abs(height-elevations[i])>1e-8));
 }
 close(elevationPoint(result.distanceKm,result).elevation,0);
});

test('all playable cities place the profile below terrain in the shared layout',()=>{
 for(const city of Object.values(PLAYABLE_CITIES)){
  const markup=sceneMarkup(city.map);
  assert.match(markup,/<div class="route-views">/);
  assert.match(markup,/<section class="terrain-view">[\s\S]*<div id="profile-panel"><\/div><\/section>/);
 }
});

test('approved city profiles share an elevation scale that highlights Sheffield',()=>{
 const results=['mk','a','b','c'].map(route=>runExperiment('compact','economy',350,route).result);
 const heights=results.map(result=>{
  const points=result.events.filter(e=>e.kind==='moving').map(e=>elevationPoint(e.distance+e.km,result));
  assert.equal(points[0].max,160);
  assert.ok(points.every(p=>p.elevation<=160));
  return elevationPoint(0,result).y-Math.min(...points.map(p=>p.y));
 });
 assert.ok(heights[1]>8*heights[0]&&heights[1]>10*heights[2]);
});
