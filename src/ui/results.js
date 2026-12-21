import {CHASSIS, DRIVES} from '../data/scenario.js';
import {formatJobDuration} from './duration.js';
import {formatPrice} from './fleet.js';

export function resultCardMarkup(r,latest,formatCargo){
 const batteryPercent=Math.round(Math.max(0,1-r.observedEnergyWh/r.usableWh)*100);
 return `<article class="result-card">
  <div class="result-title">
   <span class="eyebrow">RUN ${String(r.number).padStart(2,'0')}${latest?' / LATEST':''}</span>
   <span class="tag${r.finished?'':' result-exhausted'}">${r.finished?'Job complete':'Battery exhausted'}</span>
  </div>
  <h3>${CHASSIS[r.chassis].name} · ${DRIVES[r.drive].name} · ${r.battery} Wh</h3>
  <p class="result-price"><strong>${formatPrice(r.price)}</strong><span>Purchase price</span></p>
  <div class="result-numbers">
   <div><strong class="job-duration">${formatJobDuration(r.observedSeconds)}</strong><span>${r.finished?'Total job time':'Time before stop'}</span></div>
   <div><strong>${batteryPercent}<small>%</small></strong><span>Battery remaining</span></div>
   <div><strong>${r.observedDistanceKm.toFixed(2)}<small>km</small></strong><span>Distance travelled</span></div>
   <div><strong>${r.observedTrip}</strong><span>${r.finished?'Depot outings':'Depot outings started'}</span></div>
  </div>
  <div class="result-secondary">
   <span>Energy consumed <b>${r.observedEnergyWh.toFixed(0)} Wh</b></span>
   ${r.finished?'':`<span>${formatCargo(r.deliveredKg)} / ${r.jobKg.toFixed(0)} kg delivered</span>`}
  </div>
 </article>`;
}
