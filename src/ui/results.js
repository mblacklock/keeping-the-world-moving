import {CHASSIS, DRIVES} from '../data/scenario.js';
import {formatJobDuration} from './duration.js';
import {formatPrice} from './fleet.js';

const runNumber=r=>String(r.number).padStart(2,'0');
const buildName=r=>`${CHASSIS[r.chassis].name} · ${DRIVES[r.drive].name} · ${r.battery} Wh`;
const batteryRemaining=r=>Math.round(Math.max(0,1-r.observedEnergyWh/r.usableWh)*100);
const displayDistance=r=>r.observedDistanceKm.toFixed(1);
const outcome=r=>r.finished?'Job complete':'Battery exhausted';

function signedDifference(value,format){
 if(value===0)return '';
 const sign=value>0?'+':'−';
 return sign+format(Math.abs(value));
}

function resultDifferences(r,reference){
 if(!reference||r.number===reference.number)return {};
 const seconds=Math.round(r.observedSeconds)-Math.round(reference.observedSeconds);
 const distance=Math.round((Number(displayDistance(r))-Number(displayDistance(reference)))*10);
 return {
  price:signedDifference(Math.round(r.price)-Math.round(reference.price),formatPrice),
  time:r.finished===reference.finished?signedDifference(seconds,value=>value<60?`${value} sec`:formatJobDuration(value)):'Time not comparable',
  battery:signedDifference(batteryRemaining(r)-batteryRemaining(reference),String),
  distance:signedDifference(distance,value=>`${(value/10).toFixed(1)} km`),
  outings:signedDifference(r.observedTrip-reference.observedTrip,String),
  energy:signedDifference(Math.round(r.observedEnergyWh)-Math.round(reference.observedEnergyWh),value=>`${value} Wh`)
 };
}

const deltaMarkup=value=>value?`<span class="result-delta">${value}</span>`:'';

export function resultCardMarkup(r,latest,formatCargo,reference){
 const pinned=r.number===reference?.number,difference=resultDifferences(r,reference);
 return `<article class="result-card${pinned?' is-pinned':''}" data-result-run="${r.number}">
  <div class="result-title">
   <span class="eyebrow">RUN ${runNumber(r)}${pinned?' / REFERENCE':latest?' / LATEST':''}</span>
   <span class="tag${r.finished?'':' result-exhausted'}">${outcome(r)}</span>
   <button type="button" class="result-pin" data-result-action="pin" data-run="${r.number}" aria-label="${pinned?'Unpin':'Pin'} run ${runNumber(r)}${pinned?'':' as reference'}">${pinned?'Unpin':'Pin'}</button>
  </div>
  <h3>${buildName(r)}</h3>
  <p class="result-price"><strong>${formatPrice(r.price)}</strong>${deltaMarkup(difference.price)}</p>
  <div class="result-numbers">
   <div><strong class="job-duration">${formatJobDuration(r.observedSeconds)}</strong><span>${r.finished?'Total job time':'Time before stop'}</span>${deltaMarkup(difference.time)}</div>
   <div><strong class="result-battery">${batteryRemaining(r)}<small>%</small>${difference.battery?' '+deltaMarkup(`(${difference.battery})`):''}</strong><span>Battery remaining</span></div>
   <div><strong>${displayDistance(r)}<small>km</small></strong><span>Distance travelled</span>${deltaMarkup(difference.distance)}</div>
   <div><strong>${r.observedTrip}</strong><span>${r.finished?'Depot outings':'Depot outings started'}</span>${deltaMarkup(difference.outings)}</div>
  </div>
  <div class="result-secondary">
   <span class="result-energy"><span>Energy consumed</span><span class="result-energy-value"><b>${r.observedEnergyWh.toFixed(0)} Wh</b>${difference.energy?' '+deltaMarkup(difference.energy):''}</span></span>
   ${r.finished?'':`<span>${formatCargo(r.deliveredKg)} / ${r.jobKg.toFixed(0)} kg delivered</span>`}
  </div>
 </article>`;
}

export function comparisonResults(history,{pinned,retrieved}){
 const runs=new Map(history.map(r=>[r.number,r]));
 const order=new Set([pinned,history[0]?.number,...retrieved,...runs.keys()]);
 return [...order].filter(number=>runs.has(number)).slice(0,3).map(number=>runs.get(number));
}

export function cityResultsMarkup(history,state,formatCargo){
 const comparison=comparisonResults(history,state);
 const reference=history.find(r=>r.number===state.pinned);
 const latest=history[0];
 return `<details class="result-history"${state.historyOpen?' open':''}>
  <summary>Experiment history <span>${history.length} attempt${history.length===1?'':'s'}</span></summary>
  <ol class="history-list">
   ${history.map(r=>`<li>
    <div><strong>Run ${runNumber(r)} · ${buildName(r)}</strong><span>${outcome(r)} · ${formatPrice(r.price)}</span></div>
    ${comparison.includes(r)?`<span class="history-shown">${r===reference?'Reference':'Shown'}</span>`:`<button type="button" data-result-action="compare" data-run="${r.number}" aria-label="Compare run ${runNumber(r)}">Compare</button>`}
   </li>`).join('')}
  </ol>
 </details>
 ${reference?`<p class="comparison-note">Differences vs run ${runNumber(reference)}</p>`:''}
 <div class="comparison">
  ${comparison.map(r=>resultCardMarkup(r,r===latest,formatCargo,reference)).join('')}
  ${history.length===1?'<div class="compare-prompt"><span aria-hidden="true">↔</span><h3>Compare another build</h3><p>Your next result will sit alongside this one.</p></div>':''}
 </div>

 <p class="results-foot">History and reference designs last for this session</p>`;
}
