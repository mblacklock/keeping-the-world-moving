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

const columns=['Job outcome','Total job time','Battery remaining','Energy consumed','Distance travelled','Depot outings'];
const cargoDelivered=job=>`${Number(Math.max(0,job.deliveredKg).toFixed(PLAYABLE_CITIES[job.city].cargoDecimals??0))} / ${job.cargoKg.toFixed(0)} kg delivered`;
const fleetOutcome=job=>job.complete?'Job complete':'Battery exhausted';
const fleetBattery=job=>displayedBatteryPercent(job.energyWh,job.energyWh+job.reserveWh);
const fleetMeasurements=job=>({...job,batteryPercent:fleetBattery(job)});

function fleetCell(label,value,delta='',detail=''){
 return `<td role="cell"><span class="fleet-cell-label" aria-hidden="true">${label}</span><div class="fleet-reading"><strong>${value}</strong>${fleetDelta(delta)}</div>${detail?`<small>${detail}</small>`:''}</td>`;
}

function fleetRow(job,reference){
 const {complete}=job;
 const difference=measurementDifferences(fleetMeasurements(job),reference&&fleetMeasurements(reference));
 const outcome=`<span class="tag${complete?'':' fleet-exhausted'}">${fleetOutcome(job)}</span>`;
 const referenceOutcome=reference&&(!reference.complete||reference.complete!==complete)
  ?`<small class="fleet-reference-outcome">Reference: ${fleetOutcome(reference)}${reference.complete?'':` · ${cargoDelivered(reference)}`}</small>`:'';
 const differentOutcomes=reference&&complete!==reference.complete;
 const timeDetail=[complete?'':'Time before stop',differentOutcomes?'Time not comparable':''].filter(Boolean).join('<br>');
 return `<tr role="row" data-city="${job.city}">
  <th scope="row" role="rowheader">${job.name}</th>
  <td role="cell"><span class="fleet-cell-label" aria-hidden="true">Job outcome</span>${outcome}${complete?'':`<small>${cargoDelivered(job)}</small>`}${referenceOutcome}</td>
  ${fleetCell('Total job time',formatJobDuration(job.seconds),differentOutcomes?'':difference.time,timeDetail)}
  ${fleetCell('Battery remaining',`${fleetBattery(job)}%`,difference.battery?`(${difference.battery})`:'')}
  ${fleetCell('Energy consumed',`${job.energyWh.toFixed(0)} Wh`,difference.energy)}
  ${fleetCell('Distance travelled',`${displayedDistance(job.distanceKm)} km`,difference.distance)}
  ${fleetCell('Depot outings',job.outings,difference.outings,complete?'':'Outings started')}
 </tr>`;
}

export function fleetMarkup(current,reference){
 const priceDifference=reference?signedDifference(Math.round(current.price)-Math.round(reference.price),formatPrice):'';
 return `<div class="fleet-specs">${fleetSpec(reference,'Reference design',true)}${fleetSpec(current,'Current design',false,priceDifference)}</div>
 <table class="fleet-table" role="table" aria-label="Current delivery performance by city${reference?', with differences from reference design':''}">
  <caption>${reference?'Current results · differences vs reference':'Current results'}</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">City</th>${columns.map(label=>`<th scope="col" role="columnheader">${label}</th>`).join('')}</tr></thead>
  <tbody role="rowgroup">${current.jobs.map(job=>fleetRow(job,reference?.jobs.find(ref=>ref.city===job.city))).join('')}</tbody>
 </table>`;
}
