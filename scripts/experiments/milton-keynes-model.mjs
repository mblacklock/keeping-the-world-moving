// Independent Route 0 numerical reference. The app uses the shared delivery model.
import {CHASSIS, DRIVES} from '../../src/data/scenario.js';
import {JOB_BATTERIES, JOB_TIMING} from '../../src/data/jobs.js';
import {config, steadyOperatingPoint, accelerate} from '../../src/model/physics.js';

export const PROPOSAL=Object.freeze({version:'1.1-milton-keynes',distanceKm:5,cargoKg:24,stops:6,dropKg:4,grades:Object.freeze([0,0,.02,-.02,0,0,0]),limitKmh:25});

export function investigateBuild(chassis,drive,battery){
 if(!Object.hasOwn(CHASSIS,chassis)||!Object.hasOwn(DRIVES,drive)||!Object.hasOwn(JOB_BATTERIES,battery))throw new RangeError('Unknown build');
 const c=CHASSIS[chassis],d=DRIVES[drive],b=JOB_BATTERIES[battery],cfg=config(chassis,drive,battery,JOB_BATTERIES),p=PROPOSAL;
 const loadingSeconds=JOB_TIMING.loadSetupSeconds+p.cargoKg*JOB_TIMING.loadSecondsPerKg;
 let payload=p.cargoKg,cruiseSeconds=0,accelerationSeconds=0,travelWh=0;
 const legs=[];
 // Six equally spaced deliveries at 5/7,...,30/7 km, then return to depot.
 for(let i=0;i<=p.stops;i++){
  const km=p.distanceKm/(p.stops+1),mass=cfg.baseMass+payload,grade=p.grades[i];
  const {speed:v,motorW,riderW,brakingW,requiredWheelW}=steadyOperatingPoint(mass,grade,c.cda,d,p.limitKmh);
  const a=accelerate(mass,grade,c.cda,d,v);
  // Same additive acceleration approximation as delivery.js; stop delay goes
  // into service below, rather than being counted twice on departure.
  const overhead=Math.max(0,a.extraSeconds-3),steadySeconds=km*1000/v;
  const wh=motorW/d.eff*steadySeconds/3600+a.wh+JOB_TIMING.auxWatts*(steadySeconds+overhead)/3600;
  legs.push({km,grade,payloadKg:payload,cruiseKmh:v*3.6,cruiseSeconds:steadySeconds,accelerationSeconds:overhead,energyWh:wh,motorW,requiredWheelW,powerShortfallW:Math.max(0,requiredWheelW+brakingW-riderW-motorW)});
  cruiseSeconds+=steadySeconds;accelerationSeconds+=overhead;travelWh+=wh;
  if(i<p.stops)payload-=p.dropKg;
 }
 const stopDelaySeconds=3*p.stops,deliverySetupSeconds=JOB_TIMING.deliverySetupSeconds*p.stops,unloadingSeconds=JOB_TIMING.unloadSecondsPerKg*p.cargoKg;
 const serviceSeconds=stopDelaySeconds+deliverySetupSeconds+unloadingSeconds;
 const movingSeconds=cruiseSeconds+accelerationSeconds,totalSeconds=loadingSeconds+movingSeconds+serviceSeconds;
 const energyWh=travelWh+JOB_TIMING.auxWatts*(loadingSeconds+serviceSeconds)/3600,usableWh=b.wh*.85,remainingWh=usableWh-energyWh;
 const completed=c.capacity>=p.cargoKg&&energyWh<=usableWh;
 return {chassis,drive,battery:Number(battery),price:cfg.price,completed,distanceKm:p.distanceKm,tripCount:1,totalMinutes:totalSeconds/60,movingMinutes:movingSeconds/60,averageMovingKmh:p.distanceKm/(movingSeconds/3600),energyWh,usableWh,remainingWh,remainingPercent:remainingWh/usableWh*100,cruiseSeconds,accelerationSeconds,loadingSeconds,stopDelaySeconds,deliverySetupSeconds,unloadingSeconds,legs};
}
export function investigateAll(){return Object.keys(CHASSIS).flatMap(c=>Object.keys(DRIVES).flatMap(d=>Object.keys(JOB_BATTERIES).map(b=>investigateBuild(c,d,b))));}

// Pareto comparison: minimise purchase price, job time and electrical energy.
// Reserve is deliberately not an objective here; it is reported separately.
export function dominators(row,rows){
 const keys=['price','totalMinutes','energyWh'],eps=1e-9;
 return rows.filter(other=>other!==row&&other.completed&&keys.every(k=>other[k]<=row[k]+eps)&&keys.some(k=>other[k]<row[k]-eps));
}
