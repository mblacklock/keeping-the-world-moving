import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateFleet} from '../src/model/fleet.js';
import {fleetMarkup} from '../src/ui/fleet.js';
import {formatJobDuration} from '../src/ui/duration.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';
import {displayedBatteryPercent} from '../src/ui/comparison.js';
import {CHASSIS, DRIVES} from '../src/data/scenario.js';
import {JOB_BATTERIES} from '../src/data/jobs.js';
import {PLAYABLE_CITIES} from '../src/ui/cities.js';

const fleetCities=Object.keys(PLAYABLE_CITIES);
const approved=readFileSync(new URL('../docs/experiments/fleet-results-v22.md',import.meta.url),'utf8').replaceAll('\r\n','\n');
function approvedRows(heading){
 const section=approved.split(`\n## ${heading}\n`)[1].split('\n## ')[0];
 return section.split(/\r?\n/).filter(line=>/^\| F\d+ \|/.test(line)).map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim()));
}

test('all 108 mode results match the approved fleet investigation',()=>{
 const builds=approvedRows('All common specifications');
 const reference=['Milton Keynes','Sheffield','Greater Manchester','London'].map(approvedRows);
 assert.equal(builds.length,27);
 for(const city of reference)assert.equal(city.length,27);
 let checked=0,allComplete=0;
 for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const key of Object.keys(JOB_BATTERIES)){
  const battery=Number(key),fleet=evaluateFleet({chassis,drive,battery},fleetCities);
  const [id,design,pack,price,...summary]=builds[checked];
  assert.equal(design,`${CHASSIS[chassis].name} / ${DRIVES[drive].name}`);
  assert.equal(Number(pack),battery);
  assert.equal(Number(price.replace(/[^0-9]/g,'')),fleet.price);
  assert.equal(fleet.completed===4,summary.at(-1)==='Yes');
  assert.equal(Math.min(...fleet.jobs.map(job=>job.reserveWh)).toFixed(2),summary.at(-3));
  fleet.jobs.forEach((job,i)=>{
   const [refId,status,elapsed,used,reserve,outings,distance,cargo,,demand,margin]=reference[i][checked];
   assert.equal(refId,id);
   assert.equal(job.complete,status==='Complete',`${id} ${job.name}`);
   assert.equal(formatJobDuration(job.seconds),elapsed);
   assert.equal(job.energyWh.toFixed(2),used);
   assert.equal(job.reserveWh.toFixed(2),reserve);
   assert.equal(`${job.outings} / ${job.plannedOutings}`,outings);
   assert.equal(`${job.distanceKm.toFixed(2)} / ${job.plannedKm.toFixed(2)}`,distance);
   assert.equal(`${job.deliveredKg.toFixed(2)} / ${job.cargoKg.toFixed(0)}`,cargo);
   assert.equal(job.projectedDemandWh.toFixed(2),demand);
   assert.equal(job.projectedShortfallWh.toFixed(2),Math.max(0,-Number(margin)).toFixed(2));
   const experiment=runExperiment(chassis,drive,battery,job.city);
   const endpoint=sampleExperiment(experiment,experiment.end);
   assert.equal(displayedBatteryPercent(job.energyWh,job.energyWh+job.reserveWh),Math.round(endpoint.battery*100));
  });
  checked++;
  if(fleet.completed===4)allComplete++;
 }
 assert.equal(checked,27);
 assert.equal(allComplete,16);
});

test('fleet review shows a comparison card for each city and both designs',()=>{
 const selection={chassis:'utility',drive:'hill',battery:350};
 const reference=evaluateFleet(selection,fleetCities);
 Object.assign(selection,{chassis:'large',drive:'balanced',battery:200});
 const current=evaluateFleet(selection,fleetCities);
 assert.deepEqual(reference.selection,{chassis:'utility',drive:'hill',battery:350});
 const single=fleetMarkup(current);
 assert.equal((single.match(/data-city=/g)||[]).length,4);
 assert.equal((single.match(/<td class="fleet-current-cell">/g)||[]).length,24);
 assert.doesNotMatch(single,/fleet-reference-cell/);
 assert.match(single,/No reference pinned/);
 assert.doesNotMatch(single,/fleet-delta|Time not comparable/);
 const comparison=fleetMarkup(current,reference);
 assert.deepEqual([...comparison.matchAll(/data-city="([^"]+)"/g)].map(match=>match[1]),fleetCities);
 assert.equal((comparison.match(/<td class="fleet-reference-cell">/g)||[]).length,24);
 assert.equal((comparison.match(/<td class="fleet-current-cell">/g)||[]).length,24);
 assert.ok(comparison.indexOf('Reference design')<comparison.indexOf('Current design'));
 assert.match(comparison,/Utility · Performance · 350 Wh/);
 assert.match(comparison,/Large · Balanced · 200 Wh/);
 assert.match(comparison,/£2,650<\/strong>/);
 assert.match(comparison,/£2,785<\/strong><span class="fleet-delta">\+£135/);
 assert.match(comparison,/3 \/ 4/);
 assert.match(comparison,/4 \/ 4/);
 assert.match(comparison,/class="fleet-reference-cell">Reference<\/th><th scope="col" class="fleet-current-cell">Current<\/th>/);
 const manchester=comparison.match(/data-city="b">([\s\S]+?)<\/article>/)[1];
 assert.match(manchester,/Battery exhausted/);
 assert.match(manchester,/72 \/ 72 kg delivered/);
 assert.match(manchester,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong><span class="tag">Complete<\/span>/);
 assert.match(manchester,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong>70 min 8 sec<\/strong>/);
 assert.match(manchester,/60 min 7 sec/);
 assert.match(manchester,/Job time<small>Time not comparable<\/small>/);
 assert.match(manchester,/60 min 7 sec<\/strong><\/div><small>Time before stop/);
 assert.doesNotMatch(manchester,/[+−]\d+ min/);
 assert.match(manchester,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong>43%<\/strong>/);
 assert.match(manchester,/<strong>0%<\/strong><span class="fleet-delta">\(−43\)/);
 assert.match(manchester,/<strong>170 Wh<\/strong>/);
 assert.match(manchester,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong>20\.0 km<\/strong>/);
 assert.match(manchester,/<strong>15\.7 km<\/strong><span class="fleet-delta">−4\.3 km/);
 assert.match(manchester,/<strong>1<\/strong><span class="fleet-delta">−1<\/span>/);
 assert.match(manchester,/Depot outings started/);
 assert.doesNotMatch(manchester,/Projected demand|Projected shortfall|0\.00 Wh/);
 const reverse=fleetMarkup(reference,current).match(/data-city="b">([\s\S]+?)<\/article>/)[1];
 assert.match(reverse,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong><span class="tag fleet-exhausted">Battery exhausted<\/span><\/strong><\/div><small>72 \/ 72 kg delivered<\/small>/);
 assert.match(reverse,/Time not comparable/);
 assert.match(reverse,/<strong>43%<\/strong><span class="fleet-delta">\(\+43\)/);
 const londonIncomplete=evaluateFleet({chassis:'compact',drive:'balanced',battery:125},fleetCities);
 const london=fleetMarkup(londonIncomplete).match(/data-city="c">([\s\S]+?)<\/article>/)[1];
 assert.match(london,/Battery exhausted/);
 assert.match(london,/40 \/ 40 kg delivered/);
 assert.match(london,/Time before stop/);
});

test('fleet review uses signed displayed differences and suppresses zero differences',()=>{
 const reference=evaluateFleet({chassis:'compact',drive:'economy',battery:200},fleetCities);
 const current=evaluateFleet({chassis:'compact',drive:'economy',battery:350},fleetCities);
 const manchester=fleetMarkup(current,reference).match(/data-city="b">([\s\S]+?)<\/article>/)[1];
 assert.match(manchester,/<td class="fleet-reference-cell"><div class="fleet-reading"><strong>82 min 37 sec<\/strong>/);
 assert.match(manchester,/<strong>82 min 39 sec<\/strong><span class="fleet-delta">\+2 sec/);
 assert.match(manchester,/<strong>50%<\/strong><span class="fleet-delta">\(\+38\)/);
 assert.match(manchester,/<strong>150 Wh<\/strong><span class="fleet-delta">\+1 Wh/);
 assert.match(manchester,/<strong>24\.0 km<\/strong><\/div>/);
 assert.match(manchester,/<strong>3<\/strong><\/div>/);
 assert.doesNotMatch(fleetMarkup(reference,reference),/class="fleet-delta"/);
});
