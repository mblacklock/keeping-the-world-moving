import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateFleet} from '../src/model/fleet.js';
import {fleetMarkup} from '../src/ui/fleet.js';
import {formatJobDuration} from '../src/ui/duration.js';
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
  });
  checked++;
  if(fleet.completed===4)allComplete++;
 }
 assert.equal(checked,27);
 assert.equal(allComplete,16);
});

test('fleet comparison labels actual and projected outcomes even after all cargo is delivered',()=>{
 const selection={chassis:'utility',drive:'hill',battery:350};
 const saved=evaluateFleet(selection,fleetCities);
 Object.assign(selection,{chassis:'large',drive:'balanced',battery:200});
 const current=evaluateFleet(selection,fleetCities);
 assert.deepEqual(saved.selection,{chassis:'utility',drive:'hill',battery:350});
 const single=fleetMarkup(current);
 assert.equal((single.match(/data-city=/g)||[]).length,4);
 assert.doesNotMatch(single,/Saved build/);
 const comparison=fleetMarkup(current,saved);
 assert.equal((comparison.match(/data-city=/g)||[]).length,8);
 assert.match(comparison,/£2,785/);
 assert.match(comparison,/£2,650/);
 assert.match(comparison,/3 \/ 4/);
 assert.match(comparison,/4 \/ 4/);
 const manchester=comparison.match(/data-city="b">([\s\S]+?)<\/tbody>/)[1];
 const [failed,complete]=manchester.split('</tr>');
 assert.match(failed,/Battery exhausted/);
 assert.match(failed,/72 \/ 72 kg delivered/);
 assert.match(failed,/60 min 7 sec/);
 assert.match(failed,/Time before stop/);
 assert.match(failed,/170.00 Wh/);
 assert.match(failed,/0.00 Wh/);
 assert.match(failed,/15.71 \/ 16.00 km/);
 assert.match(failed,/Projected demand 172.62 Wh/);
 assert.match(failed,/Projected shortfall 2.62 Wh/);
 assert.match(complete,/Saved build/);
 assert.match(complete,/Job complete/);
 assert.doesNotMatch(complete,/Time before stop|Projected shortfall/);
 const londonIncomplete=evaluateFleet({chassis:'compact',drive:'balanced',battery:125},fleetCities);
 const london=fleetMarkup(londonIncomplete).match(/data-city="c">([\s\S]+?)<\/tbody>/)[1];
 assert.match(london,/Battery exhausted/);
 assert.match(london,/40 \/ 40 kg delivered/);
 assert.match(london,/Time before stop/);
});
