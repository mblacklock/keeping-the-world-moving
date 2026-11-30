// Frozen v0.11 implementation for historical single-load regression checks.
import { CHASSIS, DRIVES as CURRENT_DRIVES, BATTERIES, ROUTES, SPEED_POLICY } from '../../src/data/scenario.js';
// Historical efficiencies are part of the v0.2 and v0.5 regression inputs.
const DRIVES={
 economy:{...CURRENT_DRIVES.economy,eff:.76},
 balanced:{...CURRENT_DRIVES.balanced,eff:.79},
 hill:{...CURRENT_DRIVES.hill,eff:.82}
};
const G=9.81,RHO=1.225,CRR=.009,WHEEL=.34,RIDER_MASS=75,RIDER_WATTS=95,AUX=6,STOP_DELAY=3,DELIVERY_SEC=28;
export function config(chassis,drive,battery,batteries=BATTERIES){return {price:CHASSIS[chassis].cost+DRIVES[drive].cost+batteries[battery].cost,baseMass:CHASSIS[chassis].kg+batteries[battery].kg+RIDER_MASS};}
export function resistance(m,grade,cda,v){return m*G*(grade+CRR)+.5*RHO*cda*v*v;}
export function motorWheelWatts(d,v){return v>=SPEED_POLICY.assistCutoffKmh/3.6?0:Math.min(d.power,d.torque/WHEEL*Math.max(v,0));}
export function sustainableSpeed(m,grade,cda,d,limit){let lo=.2,hi=Math.min(limit,SPEED_POLICY.maxKmh)/3.6;for(let i=0;i<65;i++){const v=(lo+hi)/2;const need=resistance(m,grade,cda,v)*v; if(need>RIDER_WATTS+motorWheelWatts(d,v))hi=v;else lo=v;}return (lo+hi)/2;}
export function accelerate(m,grade,cda,d,target){let v=0,t=0,dist=0,wh=0,dt=.15;for(let j=0;j<800&&v<target;j++){const effective=Math.max(.9,v);const riderForce=RIDER_WATTS/effective;const motorForce=v>=SPEED_POLICY.assistCutoffKmh/3.6?0:Math.min(d.torque/WHEEL,d.power/effective);const force=Math.max(0,riderForce+motorForce-resistance(m,grade,cda,v));let acc=force/m;const vnext=Math.min(target,v+acc*dt);const actualDt=acc>0?(vnext-v)/acc:dt;const vmid=(v+vnext)/2;dist+=vmid*actualDt;t+=actualDt;wh+=(motorWheelWatts(d,vmid)*actualDt/3600)/d.eff;v=vnext;if(acc<1e-5)break;}
return {extraSeconds:Math.max(0,t-dist/target)+STOP_DELAY,wh};}
export function simulate(route,chassis,drive,battery){const r=ROUTES[route],c=CHASSIS[chassis],d=DRIVES[drive],b=BATTERIES[battery],cfg=config(chassis,drive,battery);let cargo=r.payload,seconds=0,wh=0,slowest=100,segments=[];
for(const s of r.segments){const m=cfg.baseMass+cargo,v=sustainableSpeed(m,s.grade,c.cda,d,s.limit),travelSecs=s.km*1000/v;
const powerNeed=Math.max(0,resistance(m,s.grade,c.cda,v)*v-RIDER_WATTS);const motor=Math.min(motorWheelWatts(d,v),powerNeed);
const accel=accelerate(m,s.grade,c.cda,d,v);
const segmentWh=motor/d.eff*travelSecs/3600 + AUX*travelSecs/3600 + s.stops*accel.wh;
const segmentSeconds=travelSecs+s.stops*accel.extraSeconds+s.drop*DELIVERY_SEC;
seconds+=segmentSeconds;wh+=segmentWh;slowest=Math.min(slowest,v*3.6);
segments.push({km:s.km,gradient:s.grade,stops:s.stops,payload:cargo,speed:v*3.6,energy:segmentWh,minutes:segmentSeconds/60});cargo-=s.drop;
}
const usable=b.wh*.85;const checks={payload:r.payload<=c.capacity,battery:wh<=usable,deadline:seconds/60<=r.deadline,budget:cfg.price<=r.budget};
return {route,chassis,drive,battery,price:cfg.price,massFull:cfg.baseMass+r.payload,minutes:seconds/60,energyWh:wh,usableWh:usable,reserveWh:usable-wh,slowestKmh:slowest,checks,viable:Object.values(checks).every(Boolean),segments};}
export function allResults(){const out=[];for(const route of Object.keys(ROUTES))for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(BATTERIES))out.push(simulate(route,chassis,drive,battery));return out;}
