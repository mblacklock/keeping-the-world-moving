import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {JOBS,JOB_BATTERIES,JOB_TIMING,londonDistrict} from '../src/data/jobs.js';
import {CHASSIS,DRIVES} from '../src/data/scenario.js';
import {config,resistance} from '../src/model/physics.js';
import {runExperiment,sampleExperiment} from '../src/model/playback.js';

const baseline={stops:32,cap:20,accessKm:.2,loopKm:8};
const alternatives=[
 ['stops',16,48],['cap',15,25],['accessKm',.1,.5],['loopKm',6,10]
];
const cases=[
 {id:'Baseline',...baseline},
 ...alternatives.flatMap(([key,...values])=>values.map(value=>({id:`${key} ${value}`,...baseline,[key]:value}))),
 {id:'Dense short route',...baseline,stops:48,accessKm:.1,loopKm:6},
 {id:'Dense short route at 25 km/h',...baseline,stops:48,accessKm:.1,loopKm:6,cap:25}
];
const revised=process.argv.includes('--revised');
const revisedCases=[12,14,16,18].flatMap(loopKm=>[48,60].map(stops=>({
 id:loopKm+' km · '+stops+' stops',loopKm,stops,cap:25,accessKm:.1,rolling:true
})));
const rollingGrades=[
 [.0015,.0025,0,-.001,-.003],
 [.002,-.0015,.003,-.0025,-.001]
];
const expectedLoads={compact:[20,20],utility:[40],large:[40]};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);

function measureAcceleration(result){
 const {baseMass}=config(result.chassis,result.drive,result.battery,JOB_BATTERIES);
 const cda=CHASSIS[result.chassis].cda,eff=DRIVES[result.drive].eff;
 const measures={launches:0,nearCap:0,distanceLimited:0,seconds:0,metres:0,cruiseSeconds:0,
  excessSeconds:0,capKj:0,kineticKj:0,rampMotorWh:0,rampRiderWh:0};
 const intervals=[];
 for(const leg of result.segments){
  const ramp=leg.motion,mass=baseMass+leg.payload;
  const target=leg.speed/3.6;
  measures.cruiseSeconds+=ramp.cruiseSeconds;
  const cap=leg.capKmh/3.6,first=ramp.steps[0],last=ramp.steps.at(-1);
  const rampEnd=last?last.speed+last.duration*last.acceleration:ramp.endSpeed;
  if(first?.speed===0){
   intervals.push({cap,target,peak:0});
   measures.capKj+=.5*mass*cap**2/1000;
  }
  // Passing the junction can split one launch across multiple moving events.
  const interval=intervals.at(-1);
  interval.peak=Math.max(interval.peak,rampEnd);
  interval.target=Math.max(interval.target,target);
  if(!first)continue;
  measures.seconds+=ramp.accelerationSeconds;
  measures.metres+=ramp.accelerationMetres;
  measures.excessSeconds+=ramp.accelerationSeconds-ramp.accelerationMetres/target;
  measures.kineticKj+=.5*mass*(rampEnd**2-first.speed**2)/1000;
  measures.rampMotorWh+=ramp.accelerationWh*eff;
  for(const step of ramp.steps){
   const dragAndRolling=resistance(mass,leg.gradient,cda,step.speed);
   const riderForce=mass*step.acceleration+dragAndRolling-step.motorForce;
   const distance=(step.speed+.5*step.acceleration*step.duration)*step.duration;
   measures.rampRiderWh+=riderForce*distance/3600;
  }
 }
 measures.launches=intervals.length;
 measures.nearCap=intervals.filter(i=>i.peak>=i.cap*.995).length;
 measures.distanceLimited=intervals.filter(i=>i.peak<i.target*.995).length;
 return measures;
}

function evaluate(scenario){
 const {stops,cap,accessKm,loopKm}=scenario;
 const route=Symbol('exploratory-london');
 const districtStops=stops/2;
 JOBS[route]={
  city:'London exploration',version:'exploratory-london-40kg',deadline:null,budget:null,
  access:{id:'access',from:'depot',to:'junction',km:accessKm,grade:0,limit:cap,loads:[]},
  districts:['a','b'].map((id,i)=>scenario.rolling?londonDistrict(id,id.toUpperCase(),loopKm/2,districtStops,cap,rollingGrades[i]):({id,name:id.toUpperCase(),edges:[
   {id:`london-${id}`,from:'junction',to:'junction',km:loopKm/2,grade:0,limit:cap,loads:Array(districtStops).fill(20/districtStops)}
  ]}))
 };
 const rows=[];
 try{
  for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(JOB_BATTERIES)){
   const exp=runExperiment(chassis,drive,battery,route),r=exp.result;
   const observed=sampleExperiment(exp,exp.end),acc=measureAcceleration(r);
   const movingSeconds=r.segments.reduce((sum,e)=>sum+e.duration,0);
   const serviceSeconds=r.events.filter(e=>e.kind==='delivery').reduce((sum,e)=>sum+e.duration,0);
   const loadingSeconds=r.events.filter(e=>e.kind==='loading').reduce((sum,e)=>sum+e.duration,0);
   assert.equal(r.stopCount,stops);
   close(r.jobKg,40);
   assert.equal(r.tripCount,expectedLoads[chassis].length);
   for(const [i,load] of expectedLoads[chassis].entries())close(r.trips[i].loadKg,load);
   close(r.distanceKm,loopKm+2*accessKm*r.tripCount);
   close(r.minutes*60,movingSeconds+serviceSeconds+loadingSeconds);
   close(movingSeconds,acc.seconds+acc.cruiseSeconds);
   assert.equal(acc.launches,stops+r.tripCount);
   assert.equal(observed.kind==='complete',r.checks.battery);
   if(r.checks.battery)close(observed.deliveredKg,40);
   const auxWh=JOB_TIMING.auxWatts*r.minutes/60;
   rows.push({chassis,drive,battery,price:r.price,outings:r.tripCount,distance:r.distanceKm,minutes:r.minutes,
    finish:r.checks.battery,delivered:observed.deliveredKg,observedMinutes:observed.seconds/60,observedKm:observed.distance,
    movingSeconds,serviceSeconds,loadingSeconds,demand:r.energyWh,reserve:r.reserveWh,auxWh,
    motorWheelWh:(r.energyWh-auxWh)*DRIVES[drive].eff,...acc});
  }
 }finally{delete JOBS[route];}
 assert.equal(rows.length,27);
 return rows;
}

const objectives=['price','minutes','demand'];
const dominates=(a,b)=>objectives.every(k=>a[k]<=b[k]+1e-8)&&objectives.some(k=>a[k]<b[k]-1e-8);
const f=n=>n.toFixed(2);
const title=r=>`${CHASSIS[r.chassis].name} / ${DRIVES[r.drive].name} / ${r.battery}`;
const header=(columns)=>[
 `| ${columns.join(' | ')} |`,`| ${columns.map((_,i)=>i===0?'---':'---:').join(' | ')} |`
];
const summary=[];
const sections=(revised?revisedCases:cases).map(scenario=>{
 const rows=evaluate(scenario),finishers=rows.filter(r=>r.finish);
 const frontier=finishers.filter(r=>!finishers.some(other=>dominates(other,r)));
 const exemplar=rows.filter(r=>r.battery==='125');
 const finishesByPack=Object.keys(JOB_BATTERIES).map(b=>finishers.filter(r=>r.battery===b).length);
 summary.push({scenario,finish:finishers.length,frontier:frontier.map(title),exemplar,finishesByPack});
 const overview=rows.map(r=>`| ${title(r)} | £${r.price} | ${r.outings} | ${f(r.distance)} | ${r.finish?'Yes':'No'} | ${f(r.delivered)} | ${f(r.minutes)} | ${f(r.observedMinutes)} | ${revised?f(r.observedKm)+' | ':''}${f(r.movingSeconds/60)} | ${f((r.serviceSeconds+r.loadingSeconds)/60)} | ${f(r.demand)} | ${f(r.reserve)} | ${frontier.includes(r)?'Yes':'—'} |`);
 const economyOverheads=new Map(rows.filter(r=>r.drive==='economy').map(r=>[r.chassis+':'+r.battery,r.excessSeconds]));
 const acceleration=rows.map(r=>`| ${title(r)} | ${r.launches} | ${r.nearCap} | ${r.distanceLimited} | ${f(r.seconds)} | ${f(r.metres)} | ${f(r.excessSeconds)} | ${revised?f(economyOverheads.get(r.chassis+':'+r.battery)-r.excessSeconds)+' | ':''}${f(r.capKj)} | ${f(r.kineticKj)} | ${f(r.rampMotorWh)} | ${f(r.rampRiderWh)} | ${f(r.motorWheelWh)} | ${f(r.auxWh)} |`);
 return [
  `## ${scenario.id}`, '',
  `${scenario.stops} stops · ${scenario.cap} km/h · ${scenario.accessKm*1000} m access each way · ${scenario.loopKm} km of delivery loops. **${finishers.length}/27** finish.`, '',
  ...(revised?['Finishers by pack (125 / 200 / 350 Wh): '+finishesByPack.join(' / ')+'.','']:[]),
  `Non-dominated finishers: ${frontier.map(title).join(', ')}.`, '',
  ...header(['Chassis / Drive / Pack Wh','Price','Outings','Planned km','Finish','Delivered kg','Job min','Observed min',...(revised?['Observed km']:[]),'Moving min','Stationary min','Demand Wh','Reserve Wh','Non-dominated']),...overview,'',
  ...header(['Chassis / Drive / Pack Wh','Starts','Near cap',revised?'Target missed':'Distance limited','Ramp s','Ramp m','Excess s',...(revised?['Ramp overhead saved vs Economy (s)']:[]),'Cap KE kJ','Modelled KE kJ','Ramp motor Wh','Ramp rider Wh','Job motor Wh','Aux Wh']),...acceleration
 ].join('\n');
});
const introduction=[
 revised?'# London revised route results':'# London exploratory numerical results','',
 'v0.16 components and v0.14 physics. Regenerate with `node scripts/investigate-london.mjs'+(revised?' --revised':'')+'`.',
 revised?'Totals, ramp metrics and signed reserve are for the planned job. Observed time, distance and delivered cargo stop at completion or battery exhaustion. Acceleration savings use the same chassis and pack with Economy as the reference.':'Totals, ramp metrics and signed reserve are for the planned job. Observed minutes and delivered kilograms come from playback through completion or battery exhaustion.',
 revised?'Near cap counts departures reaching at least 99.5% of 25 km/h. Target missed counts departures staying below 99.5% of the highest steady target along the interval. Grade changes can also affect this measure.':'Near cap counts intervals from rest reaching at least 99.5% of the road cap. Distance limited counts intervals whose next stop or depot arrives before 99.5% of the steady target. Crossing the junction can split a departure into multiple model events.',
 'Excess time discounts the time needed to cover each ramp’s distance at the solved cruise speed. Cap KE is the mechanical estimate at the road cap. Modelled KE sums the integrated increases in kinetic energy. Motor and rider Wh in the acceleration tables are mechanical wheel work. Auxiliary Wh and demand are electrical.',
 'Non-dominance minimises purchase price, job time and electrical demand among finishers in each case. See the [investigation and recommendation](london-investigation.md) for interpretation.'
].join('\n');
await writeFile(new URL(revised?'../docs/experiments/london-revised-results.md':'../docs/experiments/london-results.md',import.meta.url),[introduction,...sections].join('\n\n')+'\n');
if(process.argv.includes('--json'))console.log(JSON.stringify(summary));
else for(const {scenario,finish} of summary)console.log(`${scenario.id}: ${finish}/27 finish`);
