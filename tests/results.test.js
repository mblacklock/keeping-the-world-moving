import test from 'node:test';
import assert from 'node:assert/strict';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {resultCardMarkup} from '../src/ui/results.js';

function manchesterCard(chassis,drive,battery){
 const experiment=runExperiment(chassis,drive,battery,'b');
 const sample=sampleExperiment(experiment,experiment.end);
 const result={...experiment.result,number:1,finished:sample.kind==='complete',
  observedSeconds:sample.seconds,observedEnergyWh:sample.energy,observedDistanceKm:sample.distance,
  observedTrip:sample.trip,deliveredKg:sample.deliveredKg};
 return resultCardMarkup(result,true,kg=>Number(kg.toFixed(0)));
}

test('city result card shows the full build, price and four observed principal metrics',()=>{
 const card=manchesterCard('compact','economy',200);
 assert.match(card,/<h3>Compact · Economy · 200 Wh<\/h3>/);
 assert.match(card,/<strong>£1,755<\/strong><span>Purchase price/);
 assert.match(card,/Job complete/);
 assert.match(card,/82 min 37 sec<\/strong><span>Total job time/);
 assert.match(card,/12<small>%<\/small><\/strong><span>Battery remaining/);
 assert.match(card,/24\.00<small>km<\/small><\/strong><span>Distance travelled/);
 assert.match(card,/3<\/strong><span>Depot outings/);
 assert.match(card,/Energy consumed <b>149 Wh<\/b>/);
 assert.doesNotMatch(card,/slowest|planned|Full-job demand/i);
});

test('city result cards show actual partial outcomes at battery exhaustion',()=>{
 const card=manchesterCard('compact','economy',125);
 assert.match(card,/Battery exhausted/);
 assert.match(card,/60 min 23 sec<\/strong><span>Time before stop/);
 assert.match(card,/0<small>%<\/small><\/strong><span>Battery remaining/);
 assert.match(card,/17\.00<small>km<\/small><\/strong><span>Distance travelled/);
 assert.match(card,/3<\/strong><span>Depot outings started/);
 assert.match(card,/Energy consumed <b>106 Wh<\/b>/);
 assert.match(card,/48 \/ 72 kg delivered/);
 assert.doesNotMatch(card,/24\.00|Full-job demand|slowest/i);
 const returning=manchesterCard('large','balanced',200);
 assert.match(returning,/Battery exhausted/);
 assert.match(returning,/72 \/ 72 kg delivered/);
 assert.match(returning,/15\.71<small>km/);
});
