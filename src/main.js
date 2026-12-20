import { CHASSIS, DRIVES } from './data/scenario.js';
import { JOBS, JOB_BATTERIES } from './data/jobs.js';
import { config } from './model/physics.js';
import { runExperiment, sampleExperiment } from './model/playback.js';
import { bikeMarkup, sceneMarkup, drawBike, elevationMarkup } from './ui/route.js';
import { PLAYABLE_CITIES } from './ui/cities.js';
import { formatJobClock, formatJobDuration } from './ui/duration.js';
import { evaluateFleet } from './model/fleet.js';
import { fleetMarkup, formatPrice } from './ui/fleet.js';
const $=id=>document.getElementById(id);
let selection={chassis:'compact',drive:'economy',battery:200},previewExperiment,experiment=null,elapsed=0,playing=false,lastFrame=null,recorded=false;
const cityIds=Object.keys(PLAYABLE_CITIES);
let route=cityIds[0],currentFleet,savedFleet;
const formatCargo=kg=>Number(Math.max(0,kg).toFixed(PLAYABLE_CITIES[route].cargoDecimals??0));
const cityHistory=Object.fromEntries(cityIds.map(id=>[id,[]]));
const groups=[
 {key:'chassis',title:'Chassis',items:CHASSIS,detail:c=>`${c.kg} kg frame · ${c.capacity} kg capacity`,name:c=>c.name},
 {key:'drive',title:'Drive',items:DRIVES,detail:d=>`${d.power} W · ${d.torque} Nm`,name:d=>d.name},
 {key:'battery',title:'Battery',items:JOB_BATTERIES,detail:b=>`${b.kg} kg · ${b.wh*.85} Wh usable`,name:b=>`${b.wh} Wh`}
];
$('components').innerHTML=groups.map(g=>`<fieldset><legend>${g.title}</legend><div class="options ${g.key}">${Object.entries(g.items).map(([key,item])=>`<label class="option"><input type="radio" name="${g.key}" value="${key}" ${String(selection[g.key])===key?'checked':''}><span><strong>${g.name(item)}</strong><small>${g.detail(item)}</small></span><b>${formatPrice(item.cost)}</b></label>`).join('')}</div></fieldset>`).join('');
$('city').innerHTML=cityIds.map(id=>`<option value="${id}">${JOBS[id].city}</option>`).join('');
function setFleetMode(active){
 $('workspace').classList.toggle('is-fleet',active);
 $('fleet-panel').hidden=!active;
 $('experiment-panel').hidden=active;
 $('city-results').hidden=active;
 $('route-brief').hidden=active;
 $('build-summary').hidden=active;
 $('fleet-toggle').textContent=active?'Back to city':'Fleet review';
}
function showCity(){
 setFleetMode(false);
 const city=PLAYABLE_CITIES[route],job=JOBS[route];
 document.title=`Can You Deliver? · ${job.city} experiment`;
 $('city-eyebrow').textContent=`DELIVERY LAB / ${job.city.toUpperCase()}`;
 $('city-title').innerHTML=city.title;
 $('city-description').textContent=city.description;
 $('city-context').textContent=city.context??'';
 $('city-context').hidden=!city.context;
 $('experiment-heading').textContent=city.heading;
 $('experiment-panel').setAttribute('aria-label',`${job.city} route experiment`);
 $('scene').innerHTML=sceneMarkup(city.map,city.terrain);
 reset();
 renderResults();
}
function renderFleet(){
 $('fleet-results').innerHTML=fleetMarkup(currentFleet,savedFleet);
 $('fleet-save').textContent=savedFleet?'Replace saved build':'Save for comparison';
 $('fleet-save').disabled=!!savedFleet&&Object.keys(selection).every(key=>savedFleet.selection[key]===selection[key]);
 $('fleet-clear').hidden=!savedFleet;
}
function updateFleet(){
 currentFleet=evaluateFleet(selection,cityIds);
 renderFleet();
}
function showFleet(){
 playing=false;
 experiment=null;
 lastFrame=null;
 setFleetMode(true);
 document.title='Can You Deliver? · One company, one bike';
 $('city-eyebrow').textContent='FLEET REVIEW';
 $('city-title').textContent='One company, one bike';
 $('city-description').textContent='Choose a common bike specification and compare how it performs on all four delivery jobs.';
 $('city-context').hidden=true;
 updateFleet();
}
$('fleet-toggle').addEventListener('click',()=>{
 if($('fleet-panel').hidden)showFleet();
 else showCity();
});
$('fleet-save').addEventListener('click',()=>{savedFleet=currentFleet;renderFleet();$('fleet-clear').focus();});
$('fleet-clear').addEventListener('click',()=>{savedFleet=null;renderFleet();$('fleet-save').focus();});
$('city').addEventListener('change',()=>{
 const selected=$('city').value;
 if(Object.hasOwn(PLAYABLE_CITIES,selected)&&(selected!==route||!$('fleet-panel').hidden)){
  route=selected;
  showCity();
 }
});
function updateBuild(){
 previewExperiment=runExperiment(selection.chassis,selection.drive,selection.battery,route);
 const r=previewExperiment.result,job=JOBS[route],cfg=config(selection.chassis,selection.drive,selection.battery,JOB_BATTERIES);
 $("profile-panel").innerHTML=elevationMarkup(r);
 const accessJourneys=$('manchester-access-journeys');
 if(accessJourneys)accessJourneys.textContent=`${r.tripCount*2} planned journeys on this road`;
 const steepest=Math.max(...Object.values(previewExperiment.edgeById).map(edge=>edge.grade*100));
 const stopsBrief=`<span><strong>${r.stopCount}</strong>delivery stops</span>`;
 const terrainBrief=route!=='a'?stopsBrief:`<span><strong>${steepest.toFixed(1)}<small>%</small></strong>steepest hill</span>`;
 $('route-brief').innerHTML=job.access
  ?`<span><strong>${r.baseDistanceKm.toFixed(1)} <small>km</small></strong>shortest possible route</span>${terrainBrief}<span><strong>${r.jobKg.toFixed(0)} <small>kg</small></strong>delivery job</span>`
  :`<span><strong>${Number(r.baseDistanceKm.toFixed(1))} <small>km</small></strong>delivery loop</span>${stopsBrief}<span><strong>${r.jobKg.toFixed(0)} <small>kg</small></strong>delivery job</span>`;
 $('price').textContent=formatPrice(cfg.price);
 $('build-summary').textContent=`${r.tripCount} depot trip${r.tripCount===1?"":"s"} · ${r.distanceKm.toFixed(1)} km total${r.extraAccessKm?` (+${r.extraAccessKm.toFixed(1)} km depot travel)`:''} · loads ${r.trips.map(t=>t.loadKg).join(' / ')} kg`;
 $('bike-preview').innerHTML=`<svg viewBox="-85 -95 210 115">${bikeMarkup(selection.chassis)}</svg>`;
}
function status(title,detail,state){$('status').textContent=title;$('status-detail').textContent=detail;$('live-state').textContent=state;}
function render(){
 const current=experiment||previewExperiment,r=current.result,job=JOBS[route],first=current.events[0];
 const sample=experiment?sampleExperiment(experiment,elapsed):{seconds:0,distance:0,edgeId:first.edgeId,edgeFraction:0,elevation:0,speed:0,motorW:0,battery:1,gradient:0,capKmh:first.capKmh,districtName:job.access?'Depot access':job.districts[0].name,trip:1,payload:r.trips[0].loadKg,deliveredKg:0,completedStopIds:[],kind:'ready'};
 $('speed').textContent=sample.speed.toFixed(1);$('power').textContent=Math.round(sample.motorW);
 $('time').textContent=formatJobClock(sample.seconds,sample.done);
 $('battery').textContent=Math.round(sample.battery*100);$('battery-fill').style.width=`${sample.battery*100}%`;$('battery-fill').className=sample.battery<.15?'low':'';
 $('distance').textContent=`${sample.distance.toFixed(1)} / ${r.distanceKm.toFixed(1)}`;
 $('delivered').textContent=`${formatCargo(sample.deliveredKg)} / ${r.jobKg.toFixed(0)}`;
 $('cargo').textContent=formatCargo(sample.payload);
 const speedCap=sample.capKmh;
 drawBike($('route-bike'),selection.chassis,sample,CHASSIS[selection.chassis].capacity,r);
 for(const marker of document.querySelectorAll('[data-stop-id]'))marker.classList.toggle('visited',sample.completedStopIds.includes(Number(marker.dataset.stopId)));
 $('pause').disabled=!experiment||sample.done;$('pause').textContent=playing?'Pause':'Resume';$('replay').disabled=!experiment;
 if(!experiment)return;
 if(sample.done){
  playing=false;
  if(sample.kind==='depleted')status('Usable battery exhausted.',`${formatCargo(sample.deliveredKg)} / ${r.jobKg.toFixed(0)} kg delivered · stopped on trip ${sample.trip} at ${sample.distance.toFixed(2)} km total. Depot visits do not recharge the battery.`,'OUT OF CHARGE');
  else status('Delivery job complete.',`${r.tripCount} depot trip${r.tripCount===1?"":"s"} · ${formatJobDuration(sample.seconds)} · ${r.energyWh.toFixed(0)} Wh used · ${r.reserveWh.toFixed(0)} Wh reserve`,'JOB COMPLETE');
  if(!recorded){recorded=true;const history=cityHistory[route];history.unshift({...r,city:job.city,driveName:DRIVES[r.drive].name,number:history.length+1,finished:sample.kind==='complete',observedSeconds:sample.seconds,observedMinutes:sample.seconds/60,observedDistanceKm:sample.distance,observedEnergyWh:sample.energy,deliveredKg:sample.deliveredKg,observedTrip:sample.trip});renderResults();}
 }else if(!playing)status('Experiment paused.',`Trip ${sample.trip} / ${r.tripCount} · ${sample.completedStopIds.length} / ${r.stopCount} deliveries complete.`,'PAUSED');
 else if(sample.kind==='loading')status(sample.trip===1?'Loading at the depot.':'Back at the depot. Reloading.',`Trip ${sample.trip} / ${r.tripCount} · loading ${r.trips[sample.trip-1].loadKg} kg · battery charge carries over.`,'DEPOT LOADING');
 else if(sample.kind==='delivery')status('Making a delivery.',`${sample.completedStopIds.length+1} / ${r.stopCount} delivery stops · unloading cargo on trip ${sample.trip}.`,'AT A DELIVERY');
 else if(sample.phase==='return to reload'||sample.phase==='return to depot')status('Returning to the depot.',!job.access?'All deliveries made · returning to the depot.':`Following the access road to ${sample.trip<r.tripCount?'reload for the remaining districts':'finish the job'} · battery charge carries over.`,'DEPOT RETURN');
 else if(job.access&&sample.payload<=1e-8)status('District deliveries complete.',`Returning from ${sample.districtName} to the junction, then the depot.`,'BACK TO JUNCTION');
 else if(sample.gradient>.08)status('Climbing the steep stretch.',`${formatCargo(sample.payload)} kg aboard · ${sample.speed.toFixed(1)} km/h on the ${(sample.gradient*100).toFixed(1)}% hill · trip ${sample.trip} / ${r.tripCount}.`,'ON THE CLIMB');
 else if(sample.gradient>=.025)status(`Climbing in ${sample.districtName}.`,`${formatCargo(sample.payload)} kg aboard · ${sample.speed.toFixed(1)} km/h on the ${(sample.gradient*100).toFixed(1)}% hill.`,'ON THE CLIMB');
 else if(sample.gradient<0&&sample.speed>=speedCap-.05&&sample.motorW===0)status('Controlled descent.',`Holding the ${speedCap} km/h operating cap with braking · motor assistance off.`,'SPEED CAPPED');
 else status('Out on the delivery route.',job.access?`Trip ${sample.trip} / ${r.tripCount} · ${sample.completedStopIds.length} / ${r.stopCount} deliveries complete. ${sample.districtName}. Each delivery area is visited once.`:`${sample.completedStopIds.length} / ${r.stopCount} deliveries complete.`,'ON THE ROAD');
}
function start(){experiment=runExperiment(selection.chassis,selection.drive,selection.battery,route);elapsed=0;recorded=false;playing=true;lastFrame=null;$('run').textContent='Restart job ↗';render();}
function reset(){playing=false;experiment=null;elapsed=0;recorded=false;lastFrame=null;$('run').textContent='Run delivery →';updateBuild();render();status('Your delivery plan is ready.',`${previewExperiment.result.tripCount} depot ${previewExperiment.result.tripCount===1?'trip':'trips'} to deliver ${previewExperiment.result.jobKg.toFixed(0)} kg. Earlier runs are in this city’s results.`,'READY TO ROLL');}
$('components').addEventListener('change',e=>{
 selection[e.target.name]=e.target.name==='battery'?Number(e.target.value):e.target.value;
 if($('fleet-panel').hidden)reset();
 else updateFleet();
});
$('run').addEventListener('click',start);$('replay').addEventListener('click',start);$('pause').addEventListener('click',()=>{playing=!playing;lastFrame=null;render();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){playing=false;lastFrame=null;render();}});
document.addEventListener('keydown',async event=>{
 if(event.defaultPrevented||event.repeat||event.altKey||event.ctrlKey||event.metaKey)return;
 if(event.key!=='f'&&event.key!=='F')return;
 if(!document.fullscreenEnabled)return;
 event.preventDefault();
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 }catch(error){
  console.warn('Full screen unavailable',error);
 }
});
function frame(now){if(playing&&experiment){if(lastFrame!==null)elapsed=Math.min(experiment.end,elapsed+Math.min((now-lastFrame)/1000,.25)*Number($('rate').value));lastFrame=now;render();}else lastFrame=null;requestAnimationFrame(frame);}
function renderResults(){
 const history=cityHistory[route],city=JOBS[route].city;
 $('results-heading').textContent=`${city} results`;
 $('export').disabled=history.length===0;
 if(!history.length){
  $('results').innerHTML=`<p class="empty">Your ${city} runs will appear here. Change one component, run again and compare.</p>`;
  return;
 }
 $('results').innerHTML=`<div class="comparison">${history.slice(0,2).map((r,i)=>`<article class="result-card"><div class="result-title"><span class="eyebrow">RUN ${String(r.number).padStart(2,'0')}${i===0?' / LATEST':''}</span><span class="tag">${r.finished?'Job complete':'Battery exhausted'}</span></div><h3>${CHASSIS[r.chassis].name} · ${DRIVES[r.drive].name}</h3><p class="result-spec">${r.battery} Wh · ${formatPrice(r.price)} · ${r.tripCount} planned trip${r.tripCount===1?"":"s"} / ${r.distanceKm.toFixed(1)} km${r.extraAccessKm?` / +${r.extraAccessKm.toFixed(1)} km depot travel`:''}</p><div class="result-numbers"><div><strong class="job-duration">${formatJobDuration(r.observedSeconds)}</strong><span>${r.finished?'whole job time':'time before stop'}</span></div><div><strong>${r.observedEnergyWh.toFixed(0)}<small>Wh</small></strong><span>energy used</span></div><div><strong>${Math.max(0,r.usableWh-r.observedEnergyWh).toFixed(0)}<small>Wh</small></strong><span>usable reserve</span></div><div><strong>${r.slowestKmh.toFixed(1)}<small>km/h</small></strong><span>${r.finished?"slowest cruising speed":"slowest planned cruise"}</span></div></div><p class="observation">${r.finished?`${r.jobKg.toFixed(0)} kg delivered in ${r.tripCount} trip${r.tripCount===1?"":"s"}. `:`${formatCargo(r.deliveredKg)} / ${r.jobKg.toFixed(0)} kg delivered. Stopped on trip ${r.observedTrip} at ${r.observedDistanceKm.toFixed(2)} km. Full-job demand ${r.energyWh.toFixed(0)} Wh.`}</p></article>`).join('')}${history.length===1?'<div class="compare-prompt"><span aria-hidden="true">↔</span><h3>Compare another build</h3><p>Your next result will sit beside this one.</p></div>':''}</div><p class="results-foot">${history.length} attempt${history.length===1?"":"s"} in CSV · history lasts for this session</p>`;
}
$('export').addEventListener('click',()=>{
 const history=cityHistory[route];
 if(!history.length)return;
 const keys=['number','city','route','routeVersion','chassis','drive','driveName','battery','price','tripCount','distanceKm','extraAccessKm','jobKg','finished','observedMinutes','observedDistanceKm','observedEnergyWh','deliveredKg','minutes','energyWh','reserveWh','slowestKmh'];
 const csv=[keys.join(','),...history.map(r=>keys.map(k=>r[k]).join(','))].join('\r\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=`${PLAYABLE_CITIES[route].slug}-delivery-jobs.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
showCity();requestAnimationFrame(frame);







