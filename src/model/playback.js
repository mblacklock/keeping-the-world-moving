import { JOB_TIMING, jobEdges } from '../data/jobs.js';
import { DRIVES } from '../data/scenario.js';
import { simulateDeliveryJob } from './delivery.js';
function movementAt(event,x,efficiency){
 const motion=event.motion,auxiliaryWh=JOB_TIMING.auxWatts*x/3600;
 if(x>=motion.accelerationSeconds){
  const cruise=x-motion.accelerationSeconds;
  return {km:Math.min(event.km,(motion.accelerationMetres+event.speed/3.6*cruise)/1000),
   speed:event.speed,motorW:event.motorW,wh:motion.accelerationWh+event.motorW*cruise/(efficiency*3600)+auxiliaryWh};
 }
 const step=motion.steps.findLast(step=>step.seconds<=x);
 const dt=x-step.seconds, distance=(step.speed+.5*step.acceleration*dt)*dt;
 const speed=step.speed+step.acceleration*dt;
 return {km:(step.distance+distance)/1000,speed:speed*3.6,motorW:step.motorForce*speed,
  wh:step.wh+step.motorForce*distance/(efficiency*3600)+auxiliaryWh};
}
export function runExperiment(chassis,drive,battery,route='a'){
 const result=simulateDeliveryJob(route,chassis,drive,battery),events=result.events;
 const exp={result,events,duration:result.minutes*60,distance:result.distanceKm,route,edgeById:Object.fromEntries(jobEdges(route).map(e=>[e.id,e]))};
 const exhausted=events.find(e=>e.wh>0&&e.energy+e.wh>result.usableWh);
 exp.end=exp.duration;
 if(exhausted){
  let low=0,high=exhausted.duration;
  if(exhausted.kind==='moving'){
   for(let i=0;i<45;i++){
    const middle=(low+high)/2;
    if(exhausted.energy+movementAt(exhausted,middle,DRIVES[drive].eff).wh>result.usableWh)high=middle;
    else low=middle;
   }
   exp.end=exhausted.start+(low+high)/2;
  }else exp.end=exhausted.start+high*(result.usableWh-exhausted.energy)/exhausted.wh;
 }
 return exp;
}
export function sampleExperiment(exp,elapsed){
 const t=Math.max(0,Math.min(elapsed,exp.end)),done=t>=exp.end;
 const e=exp.events.find(event=>t<event.start+event.duration)||exp.events.at(-1);
 const fraction=Math.min(1,Math.max(0,(t-e.start)/e.duration)),x=fraction*e.duration;
 let km=0,speed=0,motorW=0,wh=fraction*e.wh,payload=e.payload,deliveredKg=e.deliveredKg;
 if(e.kind==='moving'){
  ({km,speed,motorW,wh}=movementAt(e,x,DRIVES[exp.result.drive].eff));
 }else if(e.kind==='loading')payload=e.loadKg*fraction;
 else if(e.kind==='delivery'){payload-=e.dropKg*fraction;deliveredKg+=e.dropKg*fraction;}
 const depleted=done&&!exp.result.checks.battery,complete=done&&!depleted;
 return {seconds:t,distance:e.distance+km,edgeId:e.edgeId,edgeFraction:(e.edgeOffsetKm+km)/exp.edgeById[e.edgeId].km,elevation:e.elevationStart+km*1000*e.gradient,
  energy:depleted?exp.result.usableWh:Math.min(exp.result.usableWh,e.energy+wh),battery:depleted?0:Math.max(0,1-(e.energy+wh)/exp.result.usableWh),
  speed:done?0:speed,motorW:done?0:motorW,
  gradient:e.gradient,capKmh:e.capKmh,phase:e.phase,districtName:e.districtName,trip:e.trip,payload:complete?0:payload,
  deliveredKg:complete?exp.result.jobKg:deliveredKg,
  completedStopIds:complete?exp.result.trips.flatMap(trip=>trip.stops.map(stop=>stop.id)):e.completedStopIds,
  kind:depleted?'depleted':complete?'complete':e.kind,done};
}

