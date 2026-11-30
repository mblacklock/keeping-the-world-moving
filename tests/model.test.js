import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { ROUTES, SPEED_POLICY, DRIVES } from '../src/data/scenario.js';

import { allResults, simulate, motorWheelWatts, sustainableSpeed } from '../src/model/physics.js';
import { allResults as historicalResults } from '../docs/archive/physics-before-cutoff-v11.mjs';
import { runExperiment } from '../src/model/playback.js';

function compareBaseline(path) {
  const [header,...rows] = readFileSync(new URL(path,import.meta.url),'utf8').trim().split(/\r?\n/).map(row=>row.split(','));
  const records = rows.map(row=>Object.fromEntries(header.map((key,i)=>[key,row[i]])));
  assert.equal(records.length,144);
  for (const result of historicalResults()) {
    const expected = records.find(r=>r.route===result.route && r.chassis===result.chassis && r.drive===result.drive && r.battery===String(result.battery));
    assert.ok(expected);
    for (const field of ['price','massFull','minutes','energyWh','usableWh','reserveWh','slowestKmh']) assert.ok(Math.abs(result[field]-Number(expected[field]))<1e-8, `${field}: ${JSON.stringify(result)}`);
    for (const [field,key] of [['payloadOK','payload'],['batteryOK','battery'],['deadlineOK','deadline'],['budgetOK','budget']]) assert.equal(result.checks[key],expected[field]==='True');
  }
}
test('archived physics reproduces all 144 archived v0.2 results with original route data',()=>{
  const sandbox={module:{exports:{}}};
  runInNewContext(readFileSync(new URL('../docs/archive/handover/prototype/model_v02.js',import.meta.url),'utf8'),sandbox);
  const current=ROUTES.a;
  try { ROUTES.a=sandbox.module.exports.ROUTES.a; compareBaseline('../docs/archive/handover/prototype/all_design_results_v02.csv'); }
  finally { ROUTES.a=current; }
});
test('legacy single-load routes match all 144 v0.5 baseline results',()=>compareBaseline('./fixtures/all_design_results_v05.csv'));
test('capacity, reserve and meaningful monotonic effects', () => {
  assert.equal(simulate('c','compact','balanced',300).checks.payload,false);
  assert.equal(simulate('c','utility','balanced',300).checks.payload,true);
  for (const r of allResults()) {
    assert.ok(r.energyWh>=0 && r.minutes>0);
    assert.ok(Math.abs(r.reserveWh-(r.usableWh-r.energyWh))<1e-9);
    assert.equal(r.checks.battery,r.reserveWh>=0);
  }
  assert.ok(simulate('a','compact','hill',300).slowestKmh > simulate('a','compact','economy',300).slowestKmh);
  assert.ok(simulate('a','compact','balanced',800).reserveWh > simulate('a','compact','balanced',300).reserveWh);
});
test('unknown inputs rejected before simulation', () => {
  for (const args of [['wrong','hill',300],['compact','wrong',300],['compact','hill',-1],['compact','hill',300,'wrong']]) assert.throws(()=>runExperiment(...args),RangeError);
});
test('operating ceiling, route caps and assistance cutoff are enforced separately',()=>{
  for(const result of allResults())for(const [i,segment] of result.segments.entries())assert.ok(segment.speed<=Math.min(SPEED_POLICY.maxKmh,ROUTES[result.route].segments[i].limit)+1e-8);
  assert.equal(motorWheelWatts(DRIVES.balanced,25/3.6),0);
  assert.equal(motorWheelWatts(DRIVES.balanced,30/3.6),0);
  assert.ok(motorWheelWatts(DRIVES.balanced,20/3.6)>0);
  assert.ok(Math.abs(sustainableSpeed(180,-.06,.93,DRIVES.balanced,40)*3.6-25)<1e-8);
  assert.ok(Math.abs(sustainableSpeed(180,-.06,.93,DRIVES.balanced,18)*3.6-18)<1e-8);
});





