import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {JOBS} from '../src/data/jobs.js';
import {previousCatalogue, withBatteryCatalogue} from './experiments/battery-catalogue.mjs';
import {CHASSIS, DRIVES} from '../src/data/scenario.js';
import {allDeliveryResults} from '../src/model/delivery.js';
import {runExperiment, sampleExperiment} from '../src/model/playback.js';

// Fictional 2 km climb and 2.75 km return per district. Stops are held constant
// as gradients and branch order change. Each of the eight drops is 5 kg.
const climbKm=[.65,.70,.65];
const descentKm=[.80,1.30,.65];
const dropAtEnd=[true,true,false,true,true,false];
const repeatGrade=grade=>[grade,grade,grade];
const mainHill=[.08,.13,(.190-.65*.08-.70*.13)/.65];
const scenarios=[
 {id:'rolling',grades:[repeatGrade(.045),repeatGrade(.07)]},
 {id:'sustained',grades:[repeatGrade(.06),repeatGrade(.095)]},
 {id:'steep-first',grades:[repeatGrade(.095),repeatGrade(.06)]},
 {id:'short-ramp',grades:[repeatGrade(.06),mainHill]},
 {id:'mixed',grades:[repeatGrade(.02),repeatGrade(.095)]},
];

function district(id,grades){
 const gainKm=climbKm.reduce((sum,km,i)=>sum+km*grades[i],0);
 const returnGrade=-gainKm/descentKm.reduce((sum,km)=>sum+km,0);
 const nodes=['junction',`${id}-1`,`${id}-2`,`${id}-peak`,`${id}-4`,`${id}-5`,'junction'];
 const edges=[...climbKm,...descentKm].map((km,i)=>({
  id:`${id}-${i+1}`,from:nodes[i],to:nodes[i+1],km,
  grade:i<3?grades[i]:returnGrade,limit:i<3?22:25,
  loads:dropAtEnd[i]?[5]:[],deliveryAtEnd:dropAtEnd[i]
 }));
 return {id,name:`District ${id.toUpperCase()}`,edges};
}

function experimentalJob(grades){
 return {
  version:'experimental-40kg',city:'Sheffield exploration',deadline:null,budget:null,
  access:{id:'access',from:'depot',to:'junction',km:.2,grade:0,limit:22,loads:[]},
  districts:grades.map((profile,i)=>district(i===0?'a':'b',profile))
 };
}

function investigate({id,grades,job=experimentalJob(grades)}){
 const route=Symbol(id);
 JOBS[route]=job;
 try{
  const results=allDeliveryResults([route]);
  assert.equal(results.length,27);
  return results.map(r=>{
   assert.equal(r.jobKg,40);
   assert.equal(r.stopCount,8);
   assert.deepEqual(r.trips.map(t=>t.loadKg),r.chassis==='compact'?[20,20]:[40]);
   assert.ok(Math.abs(r.distanceKm-(r.chassis==='compact'?10.3:9.9))<1e-8);
   const exp=runExperiment(r.chassis,r.drive,r.battery,route);
   const observed=sampleExperiment(exp,exp.end);
   assert.equal(observed.kind==='complete',r.checks.battery);
   const hills=r.segments.filter(e=>e.gradient>0);
   const steepest=Math.max(...hills.map(e=>e.gradient));
   const steepestSegments=hills.filter(e=>e.gradient===steepest);
   const slowestSteepest=steepestSegments.reduce((a,b)=>a.speed<=b.speed?a:b);
   return {
    scenario:id,chassis:CHASSIS[r.chassis].name,drive:DRIVES[r.drive].name,
    batteryWh:Number(r.battery),priceGBP:r.price,outings:r.tripCount,distanceKm:r.distanceKm,
    finishes:r.checks.battery,projectedJobMinutes:r.minutes,
    projectedCruiseMinutes:r.segments.reduce((sum,e)=>sum+e.cruiseSeconds,0)/60,
    projectedAccelerationMinutes:r.segments.reduce((sum,e)=>sum+e.duration-e.cruiseSeconds,0)/60,
    projectedAccelerationWh:r.segments.reduce((sum,e)=>sum+e.accelerationWh,0),
    projectedClimbMinutes:hills.reduce((sum,e)=>sum+e.minutes,0),
    steepestGradePercent:steepest*100,steepestMinKmh:slowestSteepest.speed,
    steepestMotorW:slowestSteepest.motorW,
    projectedEnergyWh:r.energyWh,usableWh:r.usableWh,projectedReserveWh:r.reserveWh,
    observedMinutes:observed.seconds/60,observedEnergyWh:observed.energy,observedDeliveredKg:observed.deliveredKg
   };
  });
 }finally{delete JOBS[route];}
}

const earlierJob=JSON.parse(await readFile(new URL('../docs/archive/sheffield-rolling-v18-job.json',import.meta.url),'utf8'));
const compared=[...scenarios,{id:'revised',job:earlierJob}];
const rows=withBatteryCatalogue(previousCatalogue,()=>compared.flatMap(investigate));
const columns=Object.keys(rows[0]);
await writeFile(new URL('../docs/experiments/sheffield-40kg-corrected-results.csv',import.meta.url),
 [columns.join(','),...rows.map(row=>columns.map(key=>row[key]).join(','))].join('\n')+'\n');
console.log(`Wrote ${rows.length} results across ${compared.length} Sheffield variants.`);
