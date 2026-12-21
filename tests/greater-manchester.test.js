import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CHASSIS,DRIVES} from '../src/data/scenario.js';
import {JOBS,jobEdges} from '../src/data/jobs.js';
import {allDeliveryResults,deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {manchesterMapMarkup,planPoint,elevationPoint,sceneMarkup} from '../src/ui/route.js';
import {PLAYABLE_CITIES} from '../src/ui/cities.js';
import {evaluate} from '../scripts/investigate-greater-manchester.mjs';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('Manchester capacity trade-offs under the uniform ceiling',()=>{
 const historicalStudy=evaluate(3);
 assert.equal(historicalStudy.filter(row=>row.finished).length,15);
 const study=allDeliveryResults(['b']);
 const [header,...rows]=readFileSync(new URL('../docs/experiments/manchester-access-25kmh-results.csv',import.meta.url),'utf8').trim().split(/\r?\n/);
 const columns=header.split(',');
 const approved=rows.map(row=>Object.fromEntries(row.split(',').map((value,i)=>[columns[i],value])))
  .filter(row=>row.accessKm==='2'&&row.districtKm==='4'&&row.terrain==='fixedGrades');
 assert.equal(approved.length,27);
 assert.equal(study.length,27);
 assert.equal(study.filter(row=>row.checks.battery).length,16);
 assert.deepEqual(study.filter(row=>row.checks.battery).reduce((counts,row)=>{
  counts[row.battery]=(counts[row.battery]??0)+1;
  return counts;
 },{}),{200:7,350:9});
 assert.equal(JOBS.b.access.km,2);
 close(JOBS.b.access.grade,.001);
 assert.equal(JOBS.b.deadline,null);
 assert.equal(JOBS.b.budget,null);

 for(const row of study){
  const experiment=runExperiment(row.chassis,row.drive,row.battery,'b');
  const r=experiment.result,observed=sampleExperiment(experiment,experiment.end);
  const historical=historicalStudy.find(build=>build.chassis===r.chassis&&build.drive===r.drive&&build.battery===r.battery);
  assert.ok(historical);
  assert.equal(r.price,historical.price);
  assert.equal(r.tripCount,historical.outings);
  assert.equal(r.checks.battery,row.checks.battery);
  assert.equal(r.stopCount,18);
  assert.equal(r.jobKg,72);
  close(r.distanceKm,historical.distance*2/3);
  assert.equal(observed.kind==='complete',row.checks.battery);
  const reference=approved.find(build=>build.chassis===CHASSIS[r.chassis].name&&build.drive===DRIVES[r.drive].name&&Number(build.batteryWh)===Number(r.battery));
  assert.ok(reference);
  close(r.minutes,Number(reference.projectedMinutes));
  close(r.energyWh,Number(reference.projectedWh));
  close(r.slowestKmh,Number(reference.slowestKmh));
  close(observed.distance,Number(reference.observedKm));
  close(observed.energy,Number(reference.observedWh));
  close(observed.seconds/60,Number(reference.observedMinutes));
  assert.equal(observed.kind==='complete',reference.complete==='true');
 }
});

test('rehearsal titles and Manchester district labels follow the existing route order',()=>{
 assert.deepEqual(Object.values(PLAYABLE_CITIES).map(city=>city.title),[
  'Your first delivery contract','Big hills. <em>Bigger decisions.</em>',
  'Three districts. <em>One delivery challenge.</em>','Big city. <em>Big pressure to deliver.</em>'
 ]);
 const names=['Old Trafford','Northern Quarter','Salford Quays'];
 assert.deepEqual(JOBS.b.districts.map(d=>d.name),names);
 const markup=manchesterMapMarkup();
 assert.match(markup,/aria-label="Delivery loops in Old Trafford, Northern Quarter and Salford Quays\./);
 assert.doesNotMatch(markup,/Ordsall|Trafford Wharfside/i);
 const deliveries=runExperiment('compact','economy',350,'b').events.filter(e=>e.kind==='delivery');
 assert.deepEqual(deliveries.map(e=>e.districtName),names.flatMap(name=>Array(6).fill(name)));
 names.forEach((name,i)=>{
  assert.ok(markup.includes(`>${name.toUpperCase()}<tspan`));
  assert.ok(markup.includes(`<title>${name} · Delivery ${i*6+1} · 4 kg</title>`));
  assert.ok(PLAYABLE_CITIES.b.description.includes(name));
 });
});

test('Manchester map and profile track six Compact access journeys and all 18 deliveries',()=>{
 const experiment=runExperiment('compact','economy',350,'b');
 const access=experiment.events.filter(e=>e.kind==='moving' && ['access','access-back'].includes(e.edgeId));
 assert.equal(access.length,6);
 assert.equal(access.reduce((sum,e)=>sum+e.km,0),12);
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
 close(elevationPoint(2,result).elevation,2);
 for(const [start,peak] of [[2,6],[6,22/3],[10,22/3]]){
  const elevations=Array.from({length:7},(_,i)=>elevationPoint(start+i*2/3,result).elevation);
  close(elevations[0],2);
  close(elevations.at(-1),2);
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
