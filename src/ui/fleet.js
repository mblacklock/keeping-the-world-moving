import {CHASSIS, DRIVES} from '../data/scenario.js';
import {formatJobDuration} from './duration.js';

export const formatPrice=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format;

function fleetSpec(fleet,label){
 const {chassis,drive,battery}=fleet.selection;
 return `<div class="fleet-spec"><span>${label}</span>
  <strong>${CHASSIS[chassis].name} · ${DRIVES[drive].name} · ${battery} Wh</strong>
  <div><span><b>${formatPrice(fleet.price)}</b> per bike</span><span><b>${fleet.completed} / ${fleet.jobs.length}</b> jobs complete</span></div>
 </div>`;
}

const wh=value=>`${value.toFixed(2)} Wh`;
const columns=['Outcome','Time','Energy used','Usable reserve','Depot outings','Distance'];
function fleetCell(label,value,detail=''){
 return `<td role="cell"><span class="fleet-cell-label" aria-hidden="true">${label}</span><span>${value}</span>${detail?'<small>'+detail+'</small>':''}</td>`;
}

function fleetRow(job,build=''){
 const {complete}=job;
 const cargo=`${Number(job.deliveredKg.toFixed(2))} / ${job.cargoKg.toFixed(0)} kg delivered`;
 const outcome=`<span class="tag${complete?'':' fleet-exhausted'}">${complete?'Job complete':'Battery exhausted'}</span>`;
 return `<tr role="row" data-city="${job.city}">
  <th scope="row" role="rowheader">${job.name}${build?'<small>'+build+'</small>':''}</th>
  ${fleetCell('Outcome',outcome,complete?'':cargo)}
  ${fleetCell('Time',formatJobDuration(job.seconds),complete?'':'Time before stop')}
  ${fleetCell('Energy used',wh(job.energyWh),complete?'':`Projected demand ${wh(job.projectedDemandWh)}<br>Projected shortfall ${wh(job.projectedShortfallWh)}`)}
  ${fleetCell('Usable reserve',wh(job.reserveWh))}
  ${fleetCell('Depot outings',complete?job.outings:`${job.outings} / ${job.plannedOutings}`,complete?'':'Started / planned')}
  ${fleetCell('Distance',complete?`${job.distanceKm.toFixed(2)} km`:`${job.distanceKm.toFixed(2)} / ${job.plannedKm.toFixed(2)} km`,complete?'':'Travelled / planned')}
 </tr>`;
}

export function fleetMarkup(current,saved){
 return `<div class="fleet-specs">${fleetSpec(current,'Current build')}${saved?fleetSpec(saved,'Saved build'):''}</div>
 <table class="fleet-table" role="table" aria-label="Delivery performance by city">
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">City</th>${columns.map(label=>`<th scope="col" role="columnheader">${label}</th>`).join('')}</tr></thead>
  ${current.jobs.map((job,i)=>`<tbody role="rowgroup">${fleetRow(job,saved?'Current build':'')}${saved?fleetRow(saved.jobs[i],'Saved build'):''}</tbody>`).join('')}
 </table>`;
}
