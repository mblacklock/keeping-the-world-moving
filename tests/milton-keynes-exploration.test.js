import test from 'node:test';
import assert from 'node:assert/strict';
import {investigateAll} from '../scripts/experiments/milton-keynes-model.mjs';
import {JOBS} from '../src/data/jobs.js';
import {allDeliveryResults} from '../src/model/delivery.js';

test('isolated Milton Keynes investigation conserves its job and stationary time',()=>{
 const jobSnapshot=JSON.stringify(JOBS),before=allDeliveryResults(),rows=investigateAll();
 assert.equal(rows.length,27);
 assert.equal(new Set(rows.map(r=>`${r.chassis}/${r.drive}/${r.battery}`)).size,27);
 for(const r of rows){
  assert.equal(r.tripCount,1);assert.equal(r.legs.length,7);
  assert.ok(Math.abs(r.legs.reduce((n,l)=>n+l.km,0)-5)<1e-10);
  assert.deepEqual(r.legs.map(l=>l.payloadKg),[24,20,16,12,8,4,0]);
  assert.ok(Math.abs((r.totalMinutes-r.movingMinutes)*60-450)<1e-9);
  assert.ok(Math.abs(r.averageMovingKmh*r.movingMinutes/60-5)<1e-10);
  assert.ok(Math.abs(r.energyWh+r.remainingWh-r.usableWh)<1e-10);
  assert.ok(r.legs.every(l=>l.cruiseKmh<=25+1e-10&&l.powerShortfallW<1e-8));
  assert.equal(r.completed,r.remainingWh>=0);
 }
 assert.equal(JSON.stringify(JOBS),jobSnapshot);
 assert.deepEqual(allDeliveryResults(),before,'existing specialist results changed');
});
