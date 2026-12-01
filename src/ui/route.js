import { JOBS, jobEdges } from '../data/jobs.js';
import { deliveryStops } from '../model/delivery.js';
const junction={x:270,y:340},depot={x:270,y:455};
const mapPaths={
 access:[depot,{x:280,y:412},{x:280,y:381},junction],
 'access-back':[junction,{x:280,y:381},{x:280,y:412},depot]
};
const sheffieldLoops={
 a:[
  [junction,{x:195,y:300},{x:131,y:91},{x:76,y:91}],
  [{x:76,y:91},{x:17,y:91},{x:16,y:350},junction]
 ],
 b:[
  [junction,{x:324,y:285},{x:350,y:88},{x:421,y:88}],
  [{x:421,y:88},{x:523,y:88},{x:542,y:338},junction]
 ]
};
const miltonDepot={x:270,y:424};
const miltonLoop=[
 [miltonDepot,{x:155,y:424},{x:76,y:345},{x:76,y:241}],
 [{x:76,y:241},{x:76,y:137},{x:155,y:58},{x:270,y:58}],
 [{x:270,y:58},{x:385,y:58},{x:464,y:137},{x:464,y:241}],
 [{x:464,y:241},{x:464,y:345},{x:385,y:424},miltonDepot]
];
const manchesterJunction={x:270,y:307},manchesterDepot={x:112,y:456};
const manchesterAccess=[manchesterDepot,{x:203,y:444},{x:251,y:416},manchesterJunction];
const manchesterWest={x:69,y:236},manchesterNorth={x:246,y:83},manchesterEast={x:465,y:203};
const manchesterLoops={
 salford:[
  [manchesterJunction,{x:200,y:307},{x:71,y:352},manchesterWest],
  [manchesterWest,{x:66,y:134},{x:150,y:174},{x:190,y:220}],
  [{x:190,y:220},{x:224,y:259},{x:237,y:297},manchesterJunction]
 ],
 bury:[
  [manchesterJunction,{x:269,y:224},{x:196,y:193},{x:198,y:132}],
  [{x:198,y:132},{x:199,y:101},{x:219,y:83},manchesterNorth],
  [manchesterNorth,{x:335,y:83},{x:343,y:173},{x:306,y:218}],
  [{x:306,y:218},{x:288,y:240},{x:276,y:269},manchesterJunction]
 ],
 oldham:[
  [manchesterJunction,{x:327,y:278},{x:335,y:200},{x:392,y:178}],
  [{x:392,y:178},{x:422,y:166},{x:452,y:177},manchesterEast],
  [manchesterEast,{x:516,y:285},{x:446,y:323},{x:386,y:322}],
  [{x:386,y:322},{x:338,y:321},{x:301,y:321},manchesterJunction]
 ]
};
const mapCurves={...Object.fromEntries(Object.entries(mapPaths).map(([id,path])=>[id,[path]])),...sheffieldLoops,...manchesterLoops,'mk-loop':miltonLoop,
 'gm-access':[manchesterAccess],'gm-access-back':[[...manchesterAccess].reverse()]};
const mappedLegs={};
function mapLegs(loop,edges){
 const total=edges.reduce((sum,edge)=>sum+edge.km,0);
 let offset=0;
 for(const edge of edges){
  mappedLegs[edge.id]={loop,start:offset/total,length:edge.km/total};
  offset+=edge.km;
 }
}
for(const district of JOBS.a.districts)mapLegs(district.id,district.edges);
mapLegs('mk-loop',jobEdges('mk'));
for(const district of JOBS.b.districts)mapLegs(district.id,district.edges);
function mapCurvePoint(id,t){
 const curves=mapCurves[id],scaled=t*curves.length;
 const index=Math.min(Math.floor(scaled),curves.length-1);
 return curvePoint(curves[index],scaled-index);
}
function curvePoint(points,t){
 const [a,b,c,d]=points,u=1-t;
 const x=u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x;
 const y=u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y;
 const dx=3*u*u*(b.x-a.x)+6*u*t*(c.x-b.x)+3*t*t*(d.x-c.x);
 const dy=3*u*u*(b.y-a.y)+6*u*t*(c.y-b.y)+3*t*t*(d.y-c.y);
 return {x,y,angle:Math.atan2(dy,dx)*180/Math.PI};
}
// One geometry source drives the SVG, delivery markers and animated position.
// Arc-length sampling avoids visible speed changes from the curve parameter.
const curveSamples=Object.fromEntries(Object.keys(mapCurves).map(id=>{
 const samples=[{...mapCurvePoint(id,0),t:0,length:0}];
 for(let i=1;i<=120;i++){
  const p=mapCurvePoint(id,i/120),previous=samples.at(-1);
  samples.push({...p,t:i/120,length:previous.length+Math.hypot(p.x-previous.x,p.y-previous.y)});
 }
 return [id,samples];
}));
export function planPoint(edgeId='access',fraction=0,route='a'){
 fraction=Math.max(0,Math.min(1,fraction));
 if(route==='b'&&(edgeId==='access'||edgeId==='access-back'))edgeId='gm-'+edgeId;
 const leg=mappedLegs[edgeId];
 if(leg){
  fraction=Math.min(1,leg.start+leg.length*fraction);
  edgeId=leg.loop;
 }
 if(!Object.hasOwn(mapCurves,edgeId))throw new RangeError('Unknown map edge');
 const samples=curveSamples[edgeId],target=fraction*samples.at(-1).length;
 const index=Math.max(1,samples.findIndex(p=>p.length>=target));
 const a=samples[index-1],b=samples[index],f=(target-a.length)/(b.length-a.length);
 return mapCurvePoint(edgeId,a.t+(b.t-a.t)*f);
}
export function elevationPoint(distance,result){
 const movement=result.events.find(e=>e.kind==='moving'&&distance<=e.distance+e.km+1e-9)||result.events.filter(e=>e.kind==='moving').at(-1);
 const within=Math.max(0,Math.min(movement.km,distance-movement.distance));
 const elevation=movement.elevationStart+within*1000*movement.gradient;
 const max=Math.max(1,...result.events.map(e=>e.elevationStart+(e.km||0)*1000*e.gradient));
 return {x:28+Math.max(0,Math.min(result.distanceKm,distance))/result.distanceKm*484,y:114-elevation/max*76,elevation,max};
}
export function elevationMarkup(result){
 const points=[elevationPoint(0,result),...result.events.filter(e=>e.kind==='moving').map(e=>elevationPoint(e.distance+e.km,result))];
 const flat=points.every(p=>Math.abs(p.elevation)<1e-8);
 const line=points.map(p=>`${p.x},${p.y}`).join(' '),reloads=result.events.filter(e=>e.kind==='loading'&&e.trip>1).map(e=>{const p=elevationPoint(e.distance,result);return `<g fill="#736080" font-size="14"><path d="M${p.x} 114v11" stroke="#795ba8"/><text x="${p.x-12}" y="136">reload</text></g>`;}).join('');
 return `<div class="elevation-profile"><div class="view-label"><span>JOB PROFILE</span><span>${flat?'FLAT ROUTE':'ALL TRIPS'} · ${result.distanceKm.toFixed(1)} KM</span></div><svg viewBox="0 0 540 150" role="img" aria-label="Elevation profile of the selected delivery job, including depot returns and current position"><path d="${flat?'M28 114H512':'M28 114H512M28 76H512M28 38H512'}" stroke="#e3ddd9" stroke-dasharray="3 5"/><polygon points="28,114 ${line} 512,114" fill="#e1e5ce"/><polyline points="${line}" stroke="#795ba8" stroke-width="3" fill="none" stroke-linejoin="round"/><g fill="#736080" font-family="system-ui" font-size="16"><text x="5" y="117">0 m</text><text x="5" y="30">${flat?'':points[0].max.toFixed(0)+' m'}</text><text x="28" y="148">depot</text><text x="478" y="148">depot</text>${reloads}</g><circle id="profile-position" cx="28" cy="114" r="6" fill="#d9f274" stroke="#34284c" stroke-width="2"/></svg></div>`;
}
export function bikeMarkup(chassis='compact', id='preview') {
  const length = {compact:0,utility:12,large:27}[chassis];
  return `<g class="bike-drawing" stroke="#34284c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <g class="wheel" data-wheel="${id}"><circle cx="-30" cy="-9" r="16" fill="#fff9ec"/><path d="M-46-9h32m-16-16v32" stroke-width="1.5"/></g>
    <g class="wheel" data-wheel="${id}"><circle cx="${41+length}" cy="-9" r="16" fill="#fff9ec"/><path d="M${25+length}-9h32m-16-16v32" stroke-width="1.5"/></g>
    <path d="M-30-9l14-29 16 29h${41+length}L${29+length}-45H8M-16-38H3M-4-9l-9-25" fill="none"/><path d="M${29+length}-45l-4-9h-9" fill="none"/>
    <g class="cargo-box"><rect x="${9}" y="-46" width="${29+length}" height="25" rx="3" fill="#d9f274"/><path d="M${20+length/2}-46v25" stroke-width="1"/></g>
    <rect x="-7" y="-24" width="11" height="17" rx="3" fill="#c1b2ec"/>
    <path class="rider-hair" d="M-16-78C-27-77-23-69-31-60C-22-61-17-67-16-72Z" fill="#624339" stroke-width="2"/>
    <path d="M-12-64l-5 17 22 5M-17-47L-6-29-1-9" fill="none" stroke="#795ba8" stroke-width="7"/><path d="M-10-62L7-50l15 1" fill="none" stroke="#795ba8" stroke-width="6"/><circle cx="-9" cy="-76" r="8" fill="#e5b28b" stroke-width="2"/><path d="M-18-78q7-15 18-1" fill="#d9f274" stroke-width="2"/>
  </g>`;
}

export function sheffieldMapMarkup(){
 const job=JOBS.a;
 const roads=['access',...job.districts.map(d=>d.id)].map(id=>{
  const curves=mapCurves[id],start=curves[0][0];
  const path=`M${start.x} ${start.y}`+curves.map(([,b,c,d])=>`C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`).join('');
  return `<g data-map-edge="${id}"><path d="${path}" fill="none" stroke="${id==='access'?'#a295b2':'#34284c'}" stroke-width="9" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/></g>`;
 }).join('');
 const climb=job.districts.flatMap(d=>d.edges).reduce((a,b)=>a.grade>b.grade?a:b);
 const highlight=Array.from({length:33},(_,i)=>{const p=planPoint(climb.id,i/32);return `${p.x},${p.y}`;}).join(' ');
 const markers=deliveryStops('a').map(stop=>{
  const p=planPoint(stop.edgeId,1);
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${p.x} ${p.y})"><circle r="8" fill="#fffefa" stroke="#795ba8" stroke-width="2"/><text y="3" text-anchor="middle" fill="#34284c" font-size="11" font-weight="700">${stop.id+1}</text><title>Delivery ${stop.id+1}: ${stop.kg} kg</title></g>`;
 }).join('');
 return `<section class="route-view"><div class="view-label"><span>DELIVERY LOOPS</span><span>8 STOPS</span></div>
 <svg class="delivery-map" viewBox="0 0 540 510" role="img" aria-label="Fictional Sheffield delivery loops in Hillsborough and Peak District. The purple section marks the sustained 9.5% climb.">
 <rect width="540" height="510" fill="#f5f1e8"/><path d="M385 240q35-82 70-42t-2 67t-68-25" fill="#dfe7cb"/>
 <g fill="#e7e1e9"><rect x="68" y="190" width="42" height="34" rx="7"/><rect x="105" y="234" width="45" height="30" rx="7"/><rect x="411" y="120" width="35" height="26" rx="6"/></g>
 ${roads}<polyline points="${highlight}" fill="none" stroke="#795ba8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
 <polyline points="${highlight}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/>${markers}
 <g fill="#34284c" font-family="system-ui" font-size="17" font-weight="700">
 <text x="24" y="30">A · HILLSBOROUGH</text><text x="24" y="53">20 kg · 4 stops</text>
 <text x="516" y="30" text-anchor="end">B · PEAK DISTRICT</text><text x="516" y="53" text-anchor="end">20 kg · 4 stops</text>
 <text x="394" y="188" text-anchor="middle" fill="#59417e">${(climb.grade*100).toFixed(1)}% climb</text>
 <text x="298" y="411">${job.access.km*1000} m access</text><text x="270" y="493" text-anchor="middle">DEPOT</text></g>
 <circle cx="${junction.x}" cy="${junction.y}" r="6" fill="#fffefa" stroke="#34284c" stroke-width="2"/>
 <g transform="translate(${depot.x} ${depot.y})"><rect x="-14" y="-13" width="28" height="26" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 9V-3H8V9M-17-13L0-25 17-13" fill="none" stroke="#34284c" stroke-width="2"/></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}

export function sceneMarkup(mapMarkup){
 return `<div class="route-views">${mapMarkup()}<section class="terrain-view"><div class="view-label"><span>CURRENT TERRAIN</span><strong id="terrain-grade">0.0%</strong></div><svg viewBox="0 0 540 310" role="img" aria-label="Side view of the bike on its current gradient"><rect width="540" height="310" fill="#f5f1e8"/><circle cx="458" cy="56" r="25" fill="#e6edb7"/><g id="terrain-scenery" fill="#e1dbe8"><path d="M-60 220v-85h35v-20h25v105m95 0v-105h30v105m40 0v-70h55v70m145 0v-100h37v100m40 0v-70h55v70m85 0v-90h32v90"/></g><g id="terrain-road"><path d="M-350 220H890V600H-350Z" fill="#e1e5ce"/><path d="M-350 220H890" stroke="#34284c" stroke-width="11"/><path id="road-dashes" d="M-350 220H890" stroke="#f6edb0" stroke-width="2" stroke-dasharray="6 12"/></g><g id="route-bike"></g><g id="terrain-delivery" visibility="hidden" transform="translate(365 212)"><path d="M0 0v-61" stroke="#795ba8" stroke-width="3"/><rect x="-23" y="-93" width="46" height="32" rx="6" fill="#795ba8"/><path d="M-9-83h18v13H-9Z" fill="#d9f274"/></g></svg><div id="profile-panel"></div></section></div>`;
}
export function miltonMapMarkup(){
 const path=`M${miltonDepot.x} ${miltonDepot.y}`+miltonLoop.map(([,b,c,d])=>`C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`).join('');
 const stops=deliveryStops('mk');
 const markers=stops.map(stop=>{
  const point=planPoint(stop.edgeId,1);
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${point.x} ${point.y})"><circle r="12" fill="#fffefa" stroke="#795ba8" stroke-width="2"/><text y="4" text-anchor="middle" fill="#34284c" font-size="15" font-weight="700">${stop.id+1}</text><title>Delivery ${stop.id+1}: ${stop.kg} kg</title></g>`;
 }).join('');
 return `<section class="route-view"><div class="view-label"><span>DELIVERY LOOP</span><span>${stops.length} STOPS</span></div>
 <svg class="delivery-map" viewBox="50 32 440 450" role="img" aria-label="Fictional Milton Keynes loop with six delivery stops and a return to the depot">
 <rect width="540" height="500" fill="#f5f1e8"/>
 <path d="M147 176Q180 98 266 105T379 156Q418 235 365 295T193 338Q116 289 147 176Z" fill="#e1e8ce"/>
 <g fill="#e7e1e9"><rect x="135" y="159" width="72" height="43" rx="8"/><rect x="308" y="140" width="77" height="49" rx="8"/><rect x="318" y="296" width="53" height="32" rx="8"/></g>
 <g data-map-edge="mk-loop"><path d="${path}" fill="none" stroke="#34284c" stroke-width="10"/><path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/></g>
 ${markers}<g transform="translate(${miltonDepot.x} ${miltonDepot.y})"><rect x="-15" y="-13" width="30" height="27" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 9V-3H8V9M-17-13L0-25 17-13" fill="none" stroke="#34284c" stroke-width="2"/><text y="39" text-anchor="middle" fill="#34284c" font-size="17" font-weight="700">DEPOT</text></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}
function svgRoadPath(curves){
 const [{x,y}]=curves[0];
 return `M${x} ${y}`+curves.map(([,b,c,d])=>`C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`).join('');
}

export function manchesterMapMarkup(){
 const loops=Object.entries(manchesterLoops).map(([id,curves])=>{
  const path=svgRoadPath(curves);
  return `<g data-map-edge="${id}"><path d="${path}" fill="none" stroke="#34284c" stroke-width="9"/>
  <path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/></g>`;
 }).join('');
 const edgeLengths=Object.fromEntries(JOBS.b.districts.flatMap(d=>d.edges).map(edge=>[edge.id,edge.km]));
 const markers=deliveryStops('b').map(stop=>{
  const p=planPoint(stop.edgeId,stop.km/edgeLengths[stop.edgeId],'b');
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${p.x} ${p.y})"><circle r="8.5" fill="#fffefa" stroke="#795ba8" stroke-width="2"/><text y="3" text-anchor="middle" fill="#34284c" font-size="9.5" font-weight="700">${stop.id+1}</text><title>Delivery ${stop.id+1} · 4 kg</title></g>`;
 }).join('');
 const access=svgRoadPath([manchesterAccess]);
 return `<section class="route-view"><div class="view-label"><span>FICTIONAL DELIVERY ROUTES</span><span>18 STOPS</span></div>
 <svg class="delivery-map" viewBox="0 30 540 480" role="img" aria-label="Fictional delivery loops in Salford, Bury and Oldham reached by a shared depot road. The same road is travelled again on reload trips.">
 <rect width="540" height="520" fill="#f5f1e8"/>
 <g fill="#e7e1e9"><rect x="95" y="207" width="41" height="24" rx="5"/><rect x="116" y="287" width="42" height="20" rx="4"/><rect x="212" y="117" width="35" height="20" rx="4"/><rect x="272" y="100" width="23" height="24" rx="4"/><rect x="407" y="205" width="32" height="19" rx="4"/><rect x="413" y="282" width="37" height="17" rx="4"/></g>
 <path d="M0 368Q113 330 207 375T396 373Q469 339 540 350" fill="none" stroke="#d8e5e0" stroke-width="18"/>
 <g data-map-edge="gm-access"><path d="${access}" fill="none" stroke="#795ba8" stroke-width="12" stroke-linecap="round"/>
 <path d="${access}" fill="none" stroke="#fff1a9" stroke-width="2.5" stroke-dasharray="5 8"/></g>
 ${loops}${markers}
 <g fill="#34284c" font-family="system-ui" font-size="19" font-weight="700" text-anchor="middle">
  <text x="153" y="253">SALFORD<tspan x="153" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="249" y="159">BURY<tspan x="249" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="414" y="251">OLDHAM<tspan x="414" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="111" y="495">DEPOT</text>
 </g>
 <g fill="#59417e" font-family="system-ui" font-size="15" font-weight="700">
  <text x="283" y="413">3 km depot access each way</text>
  <text id="manchester-access-journeys" x="283" y="435" font-size="14" font-weight="500"></text>
 </g>
 <circle cx="${manchesterJunction.x}" cy="${manchesterJunction.y}" r="6" fill="#fffefa" stroke="#34284c" stroke-width="2"/>
 <g transform="translate(${manchesterDepot.x} ${manchesterDepot.y})"><rect x="-16" y="-14" width="32" height="28" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 10V-3H8V10M-19-14L0-26 19-14" fill="none" stroke="#34284c" stroke-width="2"/></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}

export function drawBike(element,chassis,sample,capacity,result){
 const {distance,gradient,payload,kind}=sample,angle=-Math.atan(gradient*4)*180/Math.PI;
 element.setAttribute('transform',`translate(245 212) rotate(${angle}) scale(1.25)`);
 if(element.dataset.chassis!==chassis){element.innerHTML=bikeMarkup(chassis,'route');element.dataset.chassis=chassis;}
 const fraction=Math.max(0,Math.min(1,payload/capacity));element.querySelector('.cargo-box').setAttribute('transform',`translate(0 ${-21*(1-fraction)}) scale(1 ${fraction})`);
 for(const wheel of element.querySelectorAll('.wheel')){const circle=wheel.querySelector('circle');wheel.setAttribute('transform',`rotate(${distance*1000/2.136*360} ${circle.getAttribute('cx')} -9)`);}
 const map=planPoint(sample.edgeId,sample.edgeFraction,result.route);document.getElementById('route-position').setAttribute('transform',`translate(${map.x} ${map.y})`);document.getElementById('route-heading').setAttribute('transform',`rotate(${map.angle})`);
 document.getElementById('terrain-road').setAttribute('transform',`rotate(${angle} 245 220)`);document.getElementById('road-dashes').setAttribute('stroke-dashoffset',String(-distance*1800));document.getElementById('terrain-scenery').setAttribute('transform',`translate(${-distance*600%100} 0)`);
 document.getElementById('terrain-grade').textContent=`${gradient>=0?'+':''}${(gradient*100).toFixed(1)}%`;document.getElementById('terrain-delivery').setAttribute('visibility',kind==='delivery'?'visible':'hidden');
 const point=elevationPoint(distance,result);document.getElementById('profile-position').setAttribute('cx',point.x);document.getElementById('profile-position').setAttribute('cy',point.y);
}



