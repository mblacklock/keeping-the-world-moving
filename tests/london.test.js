import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JOBS,jobEdges} from '../src/data/jobs.js';
import {deliveryStops} from '../src/model/delivery.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {londonMapMarkup,planPoint,elevationPoint} from '../src/ui/route.js';

const close=(actual,expected,key)=>assert.ok(Math.abs(actual-expected)<1e-8,`${key}: ${actual} != ${expected}`);

test('all 27 playable London builds reproduce the approved investigation',()=>{
 const [header,...lines]=readFileSync(new URL('./fixtures/london-approved-investigation.csv',import.meta.url),'utf8').trim().split(/\r?\n/);
 const keys=header.split(',');
 const rows=lines.map(line=>Object.fromEntries(line.split(',').map((value,i)=>[keys[i],value])));
 assert.equal(rows.length,27);
 assert.equal(new Set(rows.map(r=>`${r.chassis}/${r.drive}/${r.battery}`)).size,27);
 assert.equal(JOBS.c.budget,null);
 assert.equal(JOBS.c.deadline,null);
 const finishes={125:0,200:0,350:0};
 for(const reference of rows){
  const {chassis,drive,battery}=reference;
  const exp=runExperiment(chassis,drive,battery,'c'),r=exp.result;
  const end=sampleExperiment(exp,exp.end);
  const sum=(events,key)=>events.reduce((total,event)=>total+event[key],0);
  const metrics={
   price:r.price,outings:r.tripCount,distance:r.distanceKm,minutes:r.minutes,
   movingSeconds:sum(r.segments,'duration'),
   serviceSeconds:sum(r.events.filter(e=>e.kind==='delivery'),'duration'),
   loadingSeconds:sum(r.events.filter(e=>e.kind==='loading'),'duration'),
   seconds:sum(r.segments.map(e=>e.motion),'accelerationSeconds'),
   metres:sum(r.segments.map(e=>e.motion),'accelerationMetres'),
   demand:r.energyWh,reserve:r.reserveWh,delivered:end.deliveredKg,
   observedMinutes:end.seconds/60,observedKm:end.distance
  };
  for(const [key,value] of Object.entries(metrics))close(value,Number(reference[key]),key);
  assert.equal(end.kind==='complete',reference.finish==='true');
  if(end.kind==='complete')finishes[battery]++;
 }
 assert.deepEqual(finishes,{125:1,200:9,350:9});
});

test('all 48 London stops, the bike and elevation profile stay in sync',()=>{
 const exp=runExperiment('compact','economy',200,'c'),markup=londonMapMarkup();
 const stops=deliveryStops('c');
 assert.equal(stops.length,48);
 assert.equal((markup.match(/data-stop-id=/g)||[]).length,48);
 const edges=Object.fromEntries(jobEdges('c').map(e=>[e.id,e]));
 for(const stop of stops){
  const event=exp.events.find(e=>e.stopId===stop.id);
  const sample=sampleExperiment(exp,event.start+1);
  const marker=planPoint(stop.edgeId,stop.km/edges[stop.edgeId].km,'c');
  const position=planPoint(sample.edgeId,sample.edgeFraction,'c');
  close(position.x,marker.x,'map x');
  close(position.y,marker.y,'map y');
  close(sample.elevation,elevationPoint(sample.distance,exp.result).elevation,'elevation');
  assert.ok(markup.includes(`data-stop-id="${stop.id}" transform="translate(${marker.x} ${marker.y})"`));
 }
 close(elevationPoint(exp.result.distanceKm,exp.result).elevation,0,'depot elevation');
 assert.equal(elevationPoint(0,exp.result).max,160);
 const end=sampleExperiment(exp,exp.end);
 assert.equal(end.completedStopIds.length,48);
 const depot=planPoint('access',0,'c'),returned=planPoint(end.edgeId,end.edgeFraction,'c');
 close(returned.x,depot.x,'depot x');
 close(returned.y,depot.y,'depot y');
});
