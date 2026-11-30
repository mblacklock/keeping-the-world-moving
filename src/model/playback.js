import { jobEdges } from '../data/jobs.js';
import { DRIVES } from '../data/scenario.js';
import { accelerationMotorWheelWatts } from './physics.js';
import { simulateDeliveryJob } from './delivery.js';
export function runExperiment(chassis,drive,battery,route='a'){
 const result=simulateDeliveryJob(route,chassis,drive,battery),events=result.events;
 const exp={result,events,duration:result.minutes*60,distance:result.distanceKm,route,edgeById:Object.fromEntries(jobEdges(route).map(e=>[e.id,e]))};
 const exhausted=events.find(e=>e.wh>0&&e.energy+e.wh>result.usableWh);
 exp.end=exhausted?exhausted.start+exhausted.duration*(result.usableWh-exhausted.energy)/exhausted.wh:exp.duration;
 return exp;
}
export function sampleExperiment(exp,elapsed){
 const t=Math.max(0,Math.min(elapsed,exp.end)),done=t>=exp.end;
 const e=exp.events.find(event=>t<event.start+event.duration)||exp.events.at(-1);
 const fraction=Math.min(1,Math.max(0,(t-e.start)/e.duration)),x=fraction*e.duration;
 let progress=fraction,speed=0,motorW=0,payload=e.payload,deliveredKg=e.deliveredKg;
 if(e.kind==='moving'){
  const ramp=Math.min(e.ramp,e.duration*.9);
  progress=(x<ramp?x*x/(2*ramp):x-ramp/2)/(e.duration-ramp/2);
  speed=e.speed*(ramp>0?Math.min(1,x/ramp):1);
  motorW=x<ramp?accelerationMotorWheelWatts(DRIVES[exp.result.drive],speed/3.6):e.motorW;
 }else if(e.kind==='loading')payload=e.loadKg*fraction;
 else if(e.kind==='delivery'){payload-=e.dropKg*fraction;deliveredKg+=e.dropKg*fraction;}
 const depleted=done&&!exp.result.checks.battery,complete=done&&!depleted;
 return {seconds:t,distance:e.distance+(e.km||0)*progress,edgeId:e.edgeId,edgeFraction:(e.edgeOffsetKm+(e.km||0)*progress)/exp.edgeById[e.edgeId].km,elevation:e.elevationStart+(e.km||0)*progress*1000*e.gradient,
  energy:depleted?exp.result.usableWh:Math.min(exp.result.usableWh,e.energy+fraction*e.wh),battery:depleted?0:Math.max(0,1-(e.energy+fraction*e.wh)/exp.result.usableWh),
  speed:done?0:speed,motorW:done?0:motorW,
  gradient:e.gradient,capKmh:e.capKmh,phase:e.phase,districtName:e.districtName,trip:e.trip,payload:complete?0:payload,
  deliveredKg:complete?exp.result.jobKg:deliveredKg,
  completedStopIds:complete?exp.result.trips.flatMap(trip=>trip.stops.map(stop=>stop.id)):e.completedStopIds,
  kind:depleted?'depleted':complete?'complete':e.kind,done};
}

