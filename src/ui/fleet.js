import {CHASSIS, DRIVES} from '../data/scenario.js';
import {formatJobDuration} from './duration.js';
import {PLAYABLE_CITIES} from './cities.js';
import {displayedBatteryPercent,displayedDistance,signedDifference,measurementDifferences} from './comparison.js';

export const formatPrice=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format;

const fleetDelta=value=>value?`<span class="fleet-delta">${value}</span>`:'';

function fleetSpec(fleet,label,isReference,priceDifference=''){
 const style=isReference?'fleet-reference':'fleet-current';
 if(!fleet)return `<div class="fleet-spec ${style}"><span class="fleet-spec-label">${label}</span><strong class="fleet-spec-name">No reference pinned</strong></div>`;
 const {chassis,drive,battery}=fleet.selection;
 return `<div class="fleet-spec ${style}"><span class="fleet-spec-label">${label}</span>
  <strong class="fleet-spec-name">${CHASSIS[chassis].name} · ${DRIVES[drive].name} · ${battery} Wh</strong>
  <div class="fleet-spec-metrics">
   <div><strong>${formatPrice(fleet.price)}</strong>${fleetDelta(priceDifference)}<span>per bike</span></div>
   <div><strong>${fleet.completed} / ${fleet.jobs.length}</strong><span>jobs complete</span></div>
  </div>
 </div>`;
}

const cargoDelivered=job=>`${Number(Math.max(0,job.deliveredKg).toFixed(PLAYABLE_CITIES[job.city].cargoDecimals??0))} / ${job.cargoKg.toFixed(0)} kg delivered`;
const fleetOutcome=job=>`<span class="tag${job.complete?'':' fleet-exhausted'}">${job.complete?'Complete':'Battery exhausted'}</span>`;
const fleetBattery=job=>displayedBatteryPercent(job.energyWh,job.energyWh+job.reserveWh);
const fleetMeasurements=job=>({...job,batteryPercent:fleetBattery(job)});

function fleetMetric(label,job,reference,value,delta='',detail=()=> ''){
 function cell(design,isReference){
  const note=detail(design);
  return `<td class="${isReference?'fleet-reference-cell':'fleet-current-cell'}"><div class="fleet-reading"><strong>${value(design)}</strong>${isReference?'':fleetDelta(delta)}</div>${note?`<small>${note}</small>`:''}</td>`;
 }
 return `<tr><th scope="row">${label}</th>${reference?cell(reference,true):''}${cell(job,false)}</tr>`;
}

function fleetCityCard(job,reference){
 const difference=measurementDifferences(fleetMeasurements(job),reference&&fleetMeasurements(reference));
 const differentOutcomes=reference&&job.complete!==reference.complete;
 const allStopped=!job.complete&&(!reference||!reference.complete);
 const timeLabel=allStopped?'Time before stop':differentOutcomes?'Job time<small>Time not comparable</small>':'Job time';
 const outingsLabel=!job.complete||reference&&!reference.complete?'Depot outings started':'Depot outings';
 return `<article class="fleet-city-card" data-city="${job.city}">
  <table class="fleet-city-table${reference?' has-reference':''}" aria-label="${job.name} delivery performance">
   <thead><tr><th scope="col" class="fleet-city-name">${job.name}</th>${reference?'<th scope="col" class="fleet-reference-cell">Reference</th>':''}<th scope="col" class="fleet-current-cell">Current</th></tr></thead>
   <tbody>
    ${fleetMetric('Outcome',job,reference,fleetOutcome,'',design=>design.complete?'':cargoDelivered(design))}
    ${fleetMetric(timeLabel,job,reference,design=>formatJobDuration(design.seconds),differentOutcomes?'':difference.time,design=>differentOutcomes&&!design.complete?'Time before stop':'')}
    ${fleetMetric('Battery remaining',job,reference,design=>`${fleetBattery(design)}%`,difference.battery?`(${difference.battery})`:'')}
    ${fleetMetric('Energy consumed',job,reference,design=>`${design.energyWh.toFixed(0)} Wh`,difference.energy)}
    ${fleetMetric('Distance travelled',job,reference,design=>`${displayedDistance(design.distanceKm)} km`,difference.distance)}
    ${fleetMetric(outingsLabel,job,reference,design=>design.outings,difference.outings)}
   </tbody>
  </table>
 </article>`;
}

export function fleetMarkup(current,reference){
 const priceDifference=reference?signedDifference(Math.round(current.price)-Math.round(reference.price),formatPrice):'';
 return `<div class="fleet-specs">${fleetSpec(reference,'Reference design',true)}${fleetSpec(current,'Current design',false,priceDifference)}</div>
 <div class="fleet-city-grid" aria-label="Delivery performance by city">
  ${current.jobs.map(job=>fleetCityCard(job,reference?.jobs.find(ref=>ref.city===job.city))).join('')}
 </div>`;
}
