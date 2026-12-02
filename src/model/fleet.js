import {JOBS} from '../data/jobs.js';
import {runExperiment, sampleExperiment} from './playback.js';

export function evaluateFleet(selection, cities){
 const {chassis,drive,battery}=selection;
 const jobs=cities.map(city=>{
  const experiment=runExperiment(chassis,drive,battery,city);
  const {result}=experiment;
  const end=sampleExperiment(experiment,experiment.end);
  return {
   city,name:JOBS[city].city,price:result.price,complete:end.kind==='complete',
   seconds:end.seconds,energyWh:end.energy,reserveWh:Math.max(0,result.usableWh-end.energy),
   outings:end.trip,distanceKm:end.distance,deliveredKg:end.deliveredKg,cargoKg:result.jobKg,
   plannedOutings:result.tripCount,plannedKm:result.distanceKm,
   projectedDemandWh:result.energyWh,projectedShortfallWh:Math.max(0,-result.reserveWh)
  };
 });
 return {
  selection:{...selection},price:jobs[0].price,
  completed:jobs.filter(job=>job.complete).length,jobs
 };
}
