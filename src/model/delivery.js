import { JOBS, JOB_TIMING, JOB_BATTERIES, jobEdges, baseDistance } from '../data/jobs.js';
import { CHASSIS, DRIVES, SPEED_POLICY } from '../data/scenario.js';
import { config, steadyOperatingPoint, accelerate } from './physics.js';

export function deliveryStops(route='a'){
 const job=JOBS[route];if(!job)throw new RangeError('Unknown delivery job');
 let id=0;
 const stops=job.districts.flatMap(d=>d.edges.flatMap(edge=>edge.loads.map((kg,i)=>({
  id:id++,district:d.id,edgeId:edge.id,
  km:edge.deliveryAtEnd?edge.km:edge.km*(i+1)/(edge.loads.length+1),kg
 }))));
 if(stops.some(s=>!Number.isFinite(s.kg)||s.kg<=0))throw new RangeError('Invalid job deliveries');return stops;
}
export function planDeliveries(route,chassis){
 if(!Object.hasOwn(CHASSIS,chassis)||!Object.hasOwn(JOBS,route))throw new RangeError('Unknown delivery job or chassis');
 const job=JOBS[route],capacity=CHASSIS[chassis].capacity,trips=[],stops=deliveryStops(route);let trip={loadKg:0,stops:[],districts:[]};
 for(const district of job.districts){
  const deliveries=stops.filter(s=>s.district===district.id),loadKg=deliveries.reduce((n,s)=>n+s.kg,0);
  if(loadKg>capacity)throw new RangeError('A district load exceeds chassis capacity');
  if(trip.loadKg+loadKg>capacity){trips.push(trip);trip={loadKg:0,stops:[],districts:[]};}
  trip.loadKg+=loadKg;trip.stops.push(...deliveries);trip.districts.push(district.id);
 }
 if(trip.stops.length)trips.push(trip);return trips;
}
export function simulateDeliveryJob(route,chassis,drive,battery){
 if(!Object.hasOwn(JOBS,route)||!Object.hasOwn(CHASSIS,chassis)||!Object.hasOwn(DRIVES,drive)||!Object.hasOwn(JOB_BATTERIES,battery))throw new RangeError('Unknown experiment configuration');
 const job=JOBS[route],trips=planDeliveries(route,chassis),stops=deliveryStops(route),c=CHASSIS[chassis],d=DRIVES[drive],b=JOB_BATTERIES[battery],cfg=config(chassis,drive,battery,JOB_BATTERIES);
 const edges=jobEdges(route),events=[],segments=[],completed=[];let seconds=0,energy=0,distance=0,deliveredKg=0,slowest=Infinity;
 function append(e){events.push({...e,start:seconds,energy,distance,deliveredKg,completedStopIds:[...completed]});seconds+=e.duration;energy+=e.wh;distance+=e.km||0;}
 for(const [tripIndex,trip] of trips.entries()){
  const tripNo=tripIndex+1,loadingSeconds=JOB_TIMING.loadSetupSeconds+trip.loadKg*JOB_TIMING.loadSecondsPerKg;
  const districtEdges=trip.districts.flatMap(id=>job.districts.find(d=>d.id===id).edges);
  const itinerary=job.access?[job.access,...districtEdges,edges.at(-1)]:districtEdges;
  const firstEdge=itinerary[0];
  append({kind:'loading',trip:tripNo,edgeId:firstEdge.id,edgeOffsetKm:0,elevationStart:0,payload:0,loadKg:trip.loadKg,duration:loadingSeconds,wh:JOB_TIMING.auxWatts*loadingSeconds/3600,gradient:0,capKmh:firstEdge.limit});
  let payload=trip.loadKg,fromRest=true,elevation=0;
  for(const edge of itinerary){
   const targets=trip.stops.filter(stop=>stop.edgeId===edge.id);let position=0;
   const phase=edge.id==='access'?'depot access':edge.id==='access-back'?(tripNo<trips.length?'return to reload':'return to depot'):'delivery district';
   const district=job.districts.find(district=>district.edges.some(e=>e.id===edge.id));
   for(const target of [...targets,{km:edge.km,id:null}]){
    const km=target.km-position;
    if(km>1e-9){
     const mass=cfg.baseMass+payload,{speed:v,motorW}=steadyOperatingPoint(mass,edge.grade,c.cda,d,edge.limit);
     const acceleration=fromRest?accelerate(mass,edge.grade,c.cda,d,v):{extraSeconds:3,wh:0};
     const overhead=Math.max(0,acceleration.extraSeconds-3),duration=km*1000/v+overhead;
     const cruiseSeconds=km*1000/v;
     const wh=motorW/d.eff*cruiseSeconds/3600+acceleration.wh+JOB_TIMING.auxWatts*duration/3600;
     const movement={kind:'moving',trip:tripNo,edgeId:edge.id,edgeOffsetKm:position,elevationStart:elevation,payload,km,duration,wh,cruiseSeconds,accelerationWh:acceleration.wh,ramp:2*overhead,speed:v*3.6,motorW,gradient:edge.grade,capKmh:Math.min(edge.limit,SPEED_POLICY.maxKmh),phase:!job.access&&edge.to==='depot'&&target.id===null&&payload===0?'return to depot':phase,districtName:district?.name||'Depot access'};
     append(movement);segments.push({...movement,minutes:duration/60,energy:wh});slowest=Math.min(slowest,v*3.6);fromRest=false;elevation+=km*1000*edge.grade;
    }
    position=target.km;
    if(target.id!==null){
     const duration=3+JOB_TIMING.deliverySetupSeconds+target.kg*JOB_TIMING.unloadSecondsPerKg;
     append({kind:'delivery',trip:tripNo,edgeId:edge.id,edgeOffsetKm:position,elevationStart:elevation,payload,stopId:target.id,dropKg:target.kg,duration,wh:JOB_TIMING.auxWatts*duration/3600,gradient:edge.grade,capKmh:Math.min(edge.limit,SPEED_POLICY.maxKmh),districtName:district.name});
     payload-=target.kg;deliveredKg+=target.kg;completed.push(target.id);fromRest=true;
    }
   }
  }
  if(Math.abs(payload)>1e-8||Math.abs(elevation)>1e-7)throw new Error('Trip did not return empty to depot elevation');
 }
 const usable=b.wh*.85,jobKg=stops.reduce((n,s)=>n+s.kg,0),checks={payload:trips.every(t=>t.loadKg<=c.capacity),battery:energy<=usable};
 if(Number.isFinite(job.budget))checks.budget=cfg.price<=job.budget;
 if(Number.isFinite(job.deadline))checks.deadline=seconds/60<=job.deadline;
 return {route,chassis,drive,battery,routeVersion:job.version,price:cfg.price,massFull:cfg.baseMass+Math.max(...trips.map(t=>t.loadKg)),minutes:seconds/60,energyWh:energy,usableWh:usable,reserveWh:usable-energy,slowestKmh:slowest,checks,viable:Object.values(checks).every(Boolean),segments,events,trips,tripCount:trips.length,distanceKm:distance,baseDistanceKm:baseDistance(route),extraAccessKm:2*(job.access?.km??0)*(trips.length-1),jobKg,stopCount:stops.length,deadline:job.deadline,budget:job.budget};
}
export function allDeliveryResults(routes=Object.keys(JOBS)){const out=[];for(const route of routes)for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(JOB_BATTERIES))out.push(simulateDeliveryJob(route,chassis,drive,battery));return out;}

