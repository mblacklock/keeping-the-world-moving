import {formatJobDuration} from './duration.js';

export const displayedBatteryPercent=(usedWh,usableWh)=>Math.round(Math.max(0,1-usedWh/usableWh)*100);
export const displayedDistance=km=>km.toFixed(1);

export function signedDifference(value,format){
 if(value===0)return '';
 const sign=value>0?'+':'−';
 return sign+format(Math.abs(value));
}

export function measurementDifferences(current,reference){
 if(!reference)return {};
 const seconds=Math.round(current.seconds)-Math.round(reference.seconds);
 const distance=Math.round((Number(displayedDistance(current.distanceKm))-Number(displayedDistance(reference.distanceKm)))*10);
 return {
  time:current.complete===reference.complete?signedDifference(seconds,value=>value<60?`${value} sec`:formatJobDuration(value)):'Time not comparable',
  battery:signedDifference(current.batteryPercent-reference.batteryPercent,String),
  distance:signedDifference(distance,value=>`${(value/10).toFixed(1)} km`),
  outings:signedDifference(current.outings-reference.outings,String),
  energy:signedDifference(Math.round(current.energyWh)-Math.round(reference.energyWh),value=>`${value} Wh`)
 };
}
