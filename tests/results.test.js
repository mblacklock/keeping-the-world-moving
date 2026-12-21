import test from 'node:test';
import assert from 'node:assert/strict';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {resultCardMarkup,comparisonResults,cityResultsMarkup} from '../src/ui/results.js';

function manchesterResult(chassis,drive,battery,number=1){
 const experiment=runExperiment(chassis,drive,battery,'b');
 const sample=sampleExperiment(experiment,experiment.end);
 return {...experiment.result,number,finished:sample.kind==='complete',
  observedSeconds:sample.seconds,observedEnergyWh:sample.energy,observedDistanceKm:sample.distance,
  observedTrip:sample.trip,deliveredKg:sample.deliveredKg};
}

const formatCargo=kg=>Number(kg.toFixed(0));
function manchesterCard(chassis,drive,battery){
 return resultCardMarkup(manchesterResult(chassis,drive,battery),true,formatCargo);
}

test('city result card shows the full build, price and four observed principal metrics',()=>{
 const card=manchesterCard('compact','economy',200);
 assert.match(card,/<h3>Compact · Economy · 200 Wh<\/h3>/);
 assert.match(card,/<strong>£1,755<\/strong><\/p>/);
 assert.doesNotMatch(card,/Purchase price/);
 assert.match(card,/Job complete/);
 assert.match(card,/82 min 37 sec<\/strong><span>Total job time/);
 assert.match(card,/12<small>%<\/small><\/strong><span>Battery remaining/);
 assert.match(card,/24\.0<small>km<\/small><\/strong><span>Distance travelled/);
 assert.match(card,/3<\/strong><span>Depot outings/);
 assert.match(card,/Energy consumed<\/span><span class="result-energy-value"><b>149 Wh<\/b>/);
 assert.doesNotMatch(card,/slowest|planned|Full-job demand/i);
});

test('city result cards show actual partial outcomes at battery exhaustion',()=>{
 const card=manchesterCard('compact','economy',125);
 assert.match(card,/Battery exhausted/);
 assert.match(card,/60 min 23 sec<\/strong><span>Time before stop/);
 assert.match(card,/0<small>%<\/small><\/strong><span>Battery remaining/);
 assert.match(card,/17\.0<small>km<\/small><\/strong><span>Distance travelled/);
 assert.match(card,/3<\/strong><span>Depot outings started/);
 assert.match(card,/Energy consumed<\/span><span class="result-energy-value"><b>106 Wh<\/b>/);
 assert.match(card,/48 \/ 72 kg delivered/);
 assert.doesNotMatch(card,/24\.0|Full-job demand|slowest/i);
 const returning=manchesterCard('large','balanced',200);
 assert.match(returning,/Battery exhausted/);
 assert.match(returning,/72 \/ 72 kg delivered/);
 assert.match(returning,/15\.7<small>km/);
});

test('comparison retains the reference, latest run and retrieved runs without duplicates',()=>{
 const history=[5,4,3,2,1].map(number=>({number}));
 const state={pinned:null,retrieved:[]};
 const shown=()=>comparisonResults(history,state).map(r=>r.number);
 assert.deepEqual(shown(),[5,4,3]);
 state.retrieved=[1,2];
 assert.deepEqual(shown(),[5,1,2]);
 state.pinned=1;
 assert.deepEqual(shown(),[1,5,2]);
 history.unshift({number:6});
 assert.deepEqual(shown(),[1,6,2]);
 state.pinned=3;
 assert.deepEqual(shown(),[3,6,1]);
 state.pinned=null;
 assert.deepEqual(shown(),[6,1,2]);
 assert.equal(history.length,6);
});

test('history exposes every attempt and the reference card has no self-comparison',()=>{
 const history=[5,4,3,2,1].map(number=>manchesterResult('compact','economy',200,number));
 const markup=cityResultsMarkup(history,{pinned:1,retrieved:[3],historyOpen:true},formatCargo);
 assert.equal((markup.match(/class="result-card/g)||[]).length,3);
 assert.equal((markup.match(/<li>/g)||[]).length,5);
 assert.match(markup,/Differences vs run 01/);
 assert.match(markup,/<details class="result-history" open>/);
 assert.match(markup,/aria-label="Compare run 02"/);
 assert.match(markup,/aria-label="Compare run 04"/);
 const reference=markup.match(/<article class="result-card is-pinned"[\s\S]*?<\/article>/)[0];
 assert.match(reference,/RUN 01 \/ REFERENCE/);
 assert.match(reference,/aria-label="Unpin run 01"/);
 assert.doesNotMatch(reference,/result-delta/);
});

test('comparison differences are signed and based on the displayed observed values',()=>{
 const reference=manchesterResult('compact','economy',200,1);
 const incomplete=manchesterResult('compact','economy',125,2);
 const failed=resultCardMarkup(incomplete,true,formatCargo,reference);
 assert.match(failed,/−£45/);
 assert.match(failed,/<b>106 Wh<\/b> <span class="result-delta">−43 Wh<\/span>/);
 assert.match(failed,/0<small>%<\/small> <span class="result-delta">\(−12\)<\/span><\/strong><span>Battery remaining/);
 assert.match(failed,/−7\.0 km/);
 assert.match(failed,/Time not comparable/);
 assert.doesNotMatch(failed,/[+−]\d+ min \d+ sec/);
 const reverse=resultCardMarkup(reference,false,formatCargo,incomplete);
 assert.match(reverse,/\+£45/);
 assert.match(reverse,/<b>149 Wh<\/b> <span class="result-delta">\+43 Wh<\/span>/);
 assert.match(reverse,/12<small>%<\/small> <span class="result-delta">\(\+12\)<\/span><\/strong><span>Battery remaining/);
 assert.match(reverse,/\+7\.0 km/);
 assert.match(reverse,/Time not comparable/);
 const sameOutcome=resultCardMarkup({...reference,number:3,observedSeconds:reference.observedSeconds+61},true,formatCargo,reference);
 assert.match(sameOutcome,/\+1 min 1 sec/);
 assert.equal((sameOutcome.match(/class="result-delta"/g)||[]).length,1);
 const stoppedAgain=resultCardMarkup({...incomplete,number:4,observedSeconds:incomplete.observedSeconds-65},true,formatCargo,incomplete);
 assert.match(stoppedAgain,/−1 min 5 sec/);
 assert.match(stoppedAgain,/Time before stop/);
});
test('differences below the displayed precision are omitted and short durations use seconds',()=>{
 const reference=manchesterResult('compact','economy',200,1);
 const equivalent={...reference,number:2,price:reference.price+.1,
  observedSeconds:reference.observedSeconds+.1,observedEnergyWh:reference.observedEnergyWh+.01,
  observedDistanceKm:reference.observedDistanceKm+.04};
 assert.doesNotMatch(resultCardMarkup(equivalent,true,formatCargo,reference),/result-delta/);
 const later=resultCardMarkup({...reference,number:3,observedSeconds:reference.observedSeconds+1},true,formatCargo,reference);
 assert.match(later,/<span class="result-delta">\+1 sec<\/span>/);
 assert.doesNotMatch(later,/\+0 min/);
 const earlier=resultCardMarkup({...reference,number:4,observedSeconds:reference.observedSeconds-1},true,formatCargo,reference);
 assert.match(earlier,/<span class="result-delta">−1 sec<\/span>/);
 const charged={...reference,number:5,observedEnergyWh:reference.usableWh*.25};
 const baseline={...reference,observedEnergyWh:reference.usableWh*.39};
 assert.match(resultCardMarkup(charged,true,formatCargo,baseline),/75<small>%<\/small> <span class="result-delta">\(\+14\)<\/span>/);
});