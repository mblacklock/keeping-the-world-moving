import { CHASSIS, DRIVES, BATTERIES, ROUTES, SPEED_POLICY } from '../data/scenario.js';
const G=9.81,RHO=1.225,CRR=.009,WHEEL=.34,RIDER_MASS=75,RIDER_WATTS=95,AUX=6,STOP_DELAY=3,DELIVERY_SEC=28;
export function config(chassis,drive,battery,batteries=BATTERIES){return {price:CHASSIS[chassis].cost+DRIVES[drive].cost+batteries[battery].cost,baseMass:CHASSIS[chassis].kg+batteries[battery].kg+RIDER_MASS};}
export function resistance(m,grade,cda,v){return m*G*(grade+CRR)+.5*RHO*cda*v*v;}
export function motorWheelWatts(d,v,policy=SPEED_POLICY){return v>=policy.assistCutoffKmh/3.6?0:Math.min(d.power,d.torque/WHEEL*Math.max(v,0));}
// Treat the abrupt cutoff as an open upper bound for assisted cruise.
export function steadyOperatingPoint(mass,grade,cda,drive,limit,policy=SPEED_POLICY){
 const cap=Math.min(limit,policy.maxKmh)/3.6;
 const cutoff=policy.assistCutoffKmh/3.6;
 const required=v=>resistance(mass,grade,cda,v)*v;
 const available=v=>motorWheelWatts(drive,v,policy);
 function fastestFeasible(low,high,feasible){
  while(true){
   const speed=(low+high)/2;
   if(speed===low||speed===high)return low;
   if(feasible(speed))low=speed;
   else high=speed;
  }
 }
 let speed=cap;
 if(required(cap)>RIDER_WATTS){
  if(cap>=cutoff&&required(cutoff)<=RIDER_WATTS){
   speed=fastestFeasible(cutoff,cap,v=>required(v)<=RIDER_WATTS);
  }else if(required(cap)>RIDER_WATTS+available(cap)){
   // Keep the existing low-speed floor. Starting and stalling are outside this solver.
   const minimum=Math.min(.2,cap,cutoff);
   speed=fastestFeasible(minimum,Math.min(cap,cutoff),v=>required(v)<=RIDER_WATTS+available(v));
  }
 }
 const requiredWheelW=required(speed);
 const availableMotorW=available(speed);
 const riderW=Math.min(RIDER_WATTS,Math.max(0,requiredWheelW));
 const motorW=Math.min(availableMotorW,Math.max(0,requiredWheelW-riderW));
 return {speed,requiredWheelW,availableMotorW,riderW,motorW,brakingW:Math.max(0,-requiredWheelW)};
}
export function sustainableSpeed(mass,grade,cda,drive,limit){
 return steadyOperatingPoint(mass,grade,cda,drive,limit).speed;
}
function accelerationMotorForce(drive,speed){
 if(speed>=SPEED_POLICY.assistCutoffKmh/3.6)return 0;
 return Math.min(drive.torque/WHEEL,drive.power/Math.max(.9,speed));
}
export function accelerationMotorWheelWatts(drive,speed){
 return accelerationMotorForce(drive,speed)*speed;
}
export function accelerate(m,grade,cda,d,target){let v=0,t=0,dist=0,wh=0,dt=.15;for(let j=0;j<800&&v<target;j++){const effective=Math.max(.9,v);const riderForce=RIDER_WATTS/effective;const motorForce=accelerationMotorForce(d,v);const force=Math.max(0,riderForce+motorForce-resistance(m,grade,cda,v));let acc=force/m;const vnext=Math.min(target,v+acc*dt);const actualDt=acc>0?(vnext-v)/acc:dt;const vmid=(v+vnext)/2;dist+=vmid*actualDt;t+=actualDt;wh+=(accelerationMotorWheelWatts(d,vmid)*actualDt/3600)/d.eff;v=vnext;if(acc<1e-5)break;}
return {extraSeconds:Math.max(0,t-dist/target)+STOP_DELAY,wh};}
export function simulate(route,chassis,drive,battery){const r=ROUTES[route],c=CHASSIS[chassis],d=DRIVES[drive],b=BATTERIES[battery],cfg=config(chassis,drive,battery);let cargo=r.payload,seconds=0,wh=0,slowest=100,segments=[];
for(const s of r.segments){const m=cfg.baseMass+cargo,{speed:v,motorW:motor}=steadyOperatingPoint(m,s.grade,c.cda,d,s.limit),travelSecs=s.km*1000/v;
const accel=accelerate(m,s.grade,c.cda,d,v);
const segmentWh=motor/d.eff*travelSecs/3600 + AUX*travelSecs/3600 + s.stops*accel.wh;
const segmentSeconds=travelSecs+s.stops*accel.extraSeconds+s.drop*DELIVERY_SEC;
seconds+=segmentSeconds;wh+=segmentWh;slowest=Math.min(slowest,v*3.6);
segments.push({km:s.km,gradient:s.grade,stops:s.stops,payload:cargo,speed:v*3.6,energy:segmentWh,minutes:segmentSeconds/60});cargo-=s.drop;
}
const usable=b.wh*.85;const checks={payload:r.payload<=c.capacity,battery:wh<=usable,deadline:seconds/60<=r.deadline,budget:cfg.price<=r.budget};
return {route,chassis,drive,battery,price:cfg.price,massFull:cfg.baseMass+r.payload,minutes:seconds/60,energyWh:wh,usableWh:usable,reserveWh:usable-wh,slowestKmh:slowest,checks,viable:Object.values(checks).every(Boolean),segments};}
export function allResults(){const out=[];for(const route of Object.keys(ROUTES))for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(BATTERIES))out.push(simulate(route,chassis,drive,battery));return out;}


