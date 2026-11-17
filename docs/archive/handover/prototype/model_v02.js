// Exploratory teaching physics, not calibrated vehicle performance or certification.
const CHASSIS={compact:{name:'Compact',kg:34,capacity:28,cost:1250,cda:.62},utility:{name:'Utility',kg:47,capacity:48,cost:1620,cda:.74},large:{name:'Large',kg:66,capacity:75,cost:2100,cda:.93}};
const DRIVES={economy:{name:'Economy',power:140,torque:43,cost:330,eff:.76},balanced:{name:'Balanced',power:200,torque:65,cost:510,eff:.79},hill:{name:'Hill-focused',power:250,torque:90,cost:760,eff:.82}};
const BATTERIES={300:{wh:300,kg:2.6,cost:230},450:{wh:450,kg:3.6,cost:340},600:{wh:600,kg:4.7,cost:475},800:{wh:800,kg:6.1,cost:640}};
// Each route is fictional; cities provide contexts, not measured road profiles.
const ROUTES={
 zero:{name:'0 · Startup',city:'Startup',payload:16,deadline:38,budget:3200,segments:[{km:2,grade:0,stops:3,limit:21,drop:4},{km:1,grade:.035,stops:2,limit:19,drop:4},{km:3,grade:0,stops:5,limit:21,drop:8}]},
 a:{name:'A · Sheffield',city:'Sheffield',payload:26,deadline:76,budget:3400,segments:[{km:3,grade:.01,stops:3,limit:22,drop:4},{km:2.0,grade:.095,stops:2,limit:22,drop:5},{km:3,grade:-.025,stops:5,limit:23,drop:8},{km:5,grade:.026,stops:6,limit:21,drop:9}]},
 b:{name:'B · Melbourne',city:'Melbourne',payload:24,deadline:255,budget:3400,segments:[{km:18,grade:0,stops:8,limit:23,drop:6},{km:20,grade:.004,stops:10,limit:23,drop:6},{km:18,grade:-.003,stops:8,limit:23,drop:6},{km:18,grade:0,stops:8,limit:23,drop:6}]},
 c:{name:'C · London',city:'London',payload:42,deadline:78,budget:3400,segments:[{km:4,grade:0,stops:19,limit:21,drop:10},{km:4,grade:.012,stops:22,limit:21,drop:12},{km:4,grade:0,stops:23,limit:20,drop:10},{km:4,grade:-.006,stops:19,limit:21,drop:10}]}
};
const G=9.81,RHO=1.225,CRR=.009,WHEEL=.34,RIDER_MASS=75,RIDER_WATTS=95,AUX=6,STOP_DELAY=3,DELIVERY_SEC=28;
function config(chassis,drive,battery){return {price:CHASSIS[chassis].cost+DRIVES[drive].cost+BATTERIES[battery].cost,baseMass:CHASSIS[chassis].kg+BATTERIES[battery].kg+RIDER_MASS};}
function resistance(m,grade,cda,v){return m*G*(grade+CRR)+.5*RHO*cda*v*v;}
function motorWheelWatts(d,v){return Math.min(d.power,d.torque/WHEEL*Math.max(v,0));}
function sustainableSpeed(m,grade,cda,d,limit){let lo=.2,hi=Math.min(limit/3.6,25/3.6);for(let i=0;i<65;i++){const v=(lo+hi)/2;const need=resistance(m,grade,cda,v)*v; if(need>RIDER_WATTS+motorWheelWatts(d,v))hi=v;else lo=v;}return (lo+hi)/2;}
function accelerate(m,grade,cda,d,target){let v=0,t=0,dist=0,wh=0,dt=.15;for(let j=0;j<800&&v<target;j++){const effective=Math.max(.9,v);const riderForce=RIDER_WATTS/effective;const motorForce=Math.min(d.torque/WHEEL,d.power/effective);const force=Math.max(0,riderForce+motorForce-resistance(m,grade,cda,v));let acc=force/m;const vnext=Math.min(target,v+acc*dt);const actualDt=acc>0?(vnext-v)/acc:dt;const vmid=(v+vnext)/2;dist+=vmid*actualDt;t+=actualDt;wh+=(Math.min(d.power,d.torque/WHEEL*vmid)*actualDt/3600)/d.eff;v=vnext;if(acc<1e-5)break;}
return {extraSeconds:Math.max(0,t-dist/target)+STOP_DELAY,wh};}
function simulate(route,chassis,drive,battery){const r=ROUTES[route],c=CHASSIS[chassis],d=DRIVES[drive],b=BATTERIES[battery],cfg=config(chassis,drive,battery);let cargo=r.payload,seconds=0,wh=0,slowest=100,segments=[];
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
function allResults(){const out=[];for(const route of Object.keys(ROUTES))for(const chassis of Object.keys(CHASSIS))for(const drive of Object.keys(DRIVES))for(const battery of Object.keys(BATTERIES))out.push(simulate(route,chassis,drive,battery));return out;}
if(typeof module!=='undefined')module.exports={CHASSIS,DRIVES,BATTERIES,ROUTES,config,resistance,simulate,allResults};
