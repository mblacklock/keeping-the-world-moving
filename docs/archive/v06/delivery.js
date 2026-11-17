import { JOBS, JOB_TIMING } from '../data/jobs.js';
import { CHASSIS, DRIVES, BATTERIES, SPEED_POLICY } from '../data/scenario.js';
import { config, sustainableSpeed, resistance, motorWheelWatts, accelerate } from './physics.js';

export function deliveryStops(route='a'){
 const job=JOBS[route];if(!job)throw new RangeError('Unknown delivery job');
 let offset=0,id=0;
 const stops=job.segments.flatMap((s,segment)=>{const entries=Array.from({length:s.stops},(_,i)=>({id:id++,km:offset+s.km*(i+1)/s.stops,segment}));offset+=s.km;return entries;}).map(s=>({...s,kg:job.loads[s.id]}));
 if(stops.length!==job.loads.length||stops.some(s=>!Number.isFinite(s.kg)||s.kg<=0))throw new RangeError('Invalid job deliveries');
 return stops;
}
export function planDeliveries(route,chassis){
 if(!Object.hasOwn(CHASSIS,chassis))throw new RangeError('Unknown chassis');
 const capacity=CHASSIS[chassis].capacity,trips=[];let trip={loadKg:0,stops:[]};
 for(const stop of deliveryStops(route)){
  if(stop.kg>capacity)throw new RangeError('An individual delivery exceeds chassis capacity');
  if(trip.loadKg+stop.kg>capacity){trips.push(trip);trip={loadKg:0,stops:[]};}
  trip.loadKg+=stop.kg;trip.stops.push(stop);
 }
 if(trip.stops.length)trips.push(trip);return trips;
}
export function simulateDeliveryJob(route,chassis,drive,battery){
 if(!Object.hasOwn(JOBS,route)||!Object.hasOwn(CHASSIS,chassis)||!Object.hasOwn(DRIVES,drive)||!Object.hasOwn(BATTERIES,battery))throw new RangeError('Unknown experiment configuration');
 const job=JOBS[route],trips=planDeliveries(route,chassis),stops=deliveryStops(route),c=CHASSIS[chassis],d=DRIVES[drive],b=BATTERIES[battery],cfg=config(chassis,drive,battery);
 const events=[],segments=[],completed=[];let seconds=0,energy=0,distance=0,deliveredKg=0,slowest=Infinity;
 const circuitKm=job.segments.reduce((n,s)=>n+s.km,0);
 function append(e){events.push({...e,start:seconds,energy,distance,deliveredKg,completedStopIds:[...completed]});seconds+=e.duration;energy+=e.wh;distance+=e.km||0;}
 for(const [tripIndex,trip] of trips.entries()){
  const tripNo=tripIndex+1,assigned=new Map(trip.stops.map(s=>[s.id,s]));
  const loadingSeconds=JOB_TIMING.loadSetupSeconds+trip.loadKg*JOB_TIMING.loadSecondsPerKg;
  append({kind:'loading',trip:tripNo,routeKm:0,payload:0,loadKg:trip.loadKg,segment:0,duration:loadingSeconds,wh:JOB_TIMING.auxWatts*loadingSeconds/3600});
  let payload=trip.loadKg,offset=0,fromRest=true;
  for(const [segment,s] of job.segments.entries()){
   const targets=stops.filter(stop=>stop.segment===segment&&assigned.has(stop.id));let position=offset;const end=offset+s.km;
   for(const target of [...targets,{km:end,id:null}]){
    const km=target.km-position;
    if(km>1e-9){
     const mass=cfg.baseMass+payload,v=sustainableSpeed(mass,s.grade,c.cda,d,s.limit),acceleration=fromRest?accelerate(mass,s.grade,c.cda,d,v):{extraSeconds:3,wh:0};
     const overhead=Math.max(0,acceleration.extraSeconds-3),duration=km*1000/v+overhead;
     const motorW=Math.min(motorWheelWatts(d,v),Math.max(0,resistance(mass,s.grade,c.cda,v)*v-95));
     const wh=motorW/d.eff*(km*1000/v)/3600+acceleration.wh+JOB_TIMING.auxWatts*duration/3600;
     append({kind:'moving',trip:tripNo,routeKm:position,payload,segment,km,duration,wh,ramp:2*overhead,speed:v*3.6,motorW,gradient:s.grade,capKmh:Math.min(s.limit,SPEED_POLICY.maxKmh)});
     segments.push({trip:tripNo,km,gradient:s.grade,payload,speed:v*3.6,energy:wh,minutes:duration/60});slowest=Math.min(slowest,v*3.6);fromRest=false;
    }
    position=target.km;
    if(target.id!==null){
     const duration=3+JOB_TIMING.deliverySetupSeconds+target.kg*JOB_TIMING.unloadSecondsPerKg;
     append({kind:'delivery',trip:tripNo,routeKm:position,payload,segment,stopId:target.id,dropKg:target.kg,duration,wh:JOB_TIMING.auxWatts*duration/3600});
     payload-=target.kg;deliveredKg+=target.kg;completed.push(target.id);fromRest=true;
    }
   }
   offset=end;
  }
  if(Math.abs(payload)>1e-8)throw new Error('Trip returned with undelivered cargo');
 }
 const usable=b.wh*.85,jobKg=stops.reduce((n,s)=>n+s.kg,0),checks={payload:trips.every(t=>t.loadKg<=c.capacity),battery:energy<=usable,deadline:seconds/60<=job.deadline,budget:cfg.price<=job.budget};
 return {route,chassis,drive,battery,routeVersion:job.version,price:cfg.price,massFull:cfg.baseMass+Math.max(...trips.map(t=>t.loadKg)),minutes:seconds/60,energyWh:energy,usableWh:usable,reserveWh:usable-energy,slowestKmh:slowest,checks,viable:Object.values(checks).every(Boolean),segments,events,trips,tripCount:trips.length,distanceKm:distance,circuitKm,jobKg,stopCount:stops.length,deadline:job.deadline,budget:job.budget};
}
export function allDeliveryResults(){const out=[];for(const route of Object.keys(JOBS))for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(BATTERIES))out.push(simulateDeliveryJob(route,chassis,drive,battery));return out;}
