import { JOBS, jobEdges } from '../data/jobs.js';
import { deliveryStops } from '../model/delivery.js';
const junction={x:270,y:345},depot={x:239,y:455};
const sheffieldAccess=[depot,{x:278,y:423},{x:285,y:396},junction];
const mapPaths={access:sheffieldAccess,'access-back':[...sheffieldAccess].reverse()};
const hillsboroughSouth={x:135,y:332},hillsboroughWest={x:46,y:285},hillsboroughNorth={x:104,y:134};
const hillsboroughHighStreet={x:167,y:145},hillsboroughTurn={x:179,y:236};
const peakApproach={x:341,y:234},peakCrest={x:417,y:91};
const peakEast={x:492,y:156},peakLowerTurn={x:467,y:278},peakReturn={x:383,y:322};
const sheffieldLoops={
 a:[
  [junction,{x:226,y:340},{x:177,y:333},hillsboroughSouth],
  [hillsboroughSouth,{x:79,y:331},{x:48,y:326},hillsboroughWest],
  [hillsboroughWest,{x:44,y:245},{x:30,y:131},hillsboroughNorth],
  [hillsboroughNorth,{x:125,y:135},{x:151,y:129},hillsboroughHighStreet],
  [hillsboroughHighStreet,{x:185,y:163},{x:156,y:206},hillsboroughTurn],
  [hillsboroughTurn,{x:205,y:270},{x:249,y:284},junction]
 ],
 b:[
  [junction,{x:305,y:324},{x:325,y:292},peakApproach],
  [peakApproach,{x:359,y:169},{x:359,y:101},peakCrest],
  [peakCrest,{x:460,y:84},{x:486,y:120},peakEast],
  [peakEast,{x:499,y:198},{x:494,y:247},peakLowerTurn],
  [peakLowerTurn,{x:441,y:308},{x:415,y:309},peakReturn],
  [peakReturn,{x:337,y:341},{x:305,y:348},junction]
 ]
};
const miltonDepot={x:223,y:423},miltonWest={x:85,y:335},miltonNorthWest={x:109,y:127};
const miltonNorth={x:295,y:67},miltonEast={x:454,y:136},miltonInlet={x:401,y:250},miltonSouthEast={x:414,y:359};
const miltonLoop=[
 [miltonDepot,{x:164,y:423},{x:101,y:410},miltonWest],
 [miltonWest,{x:76,y:293},{x:63,y:195},miltonNorthWest],
 [miltonNorthWest,{x:147,y:71},{x:226,y:61},miltonNorth],
 [miltonNorth,{x:365,y:73},{x:446,y:88},miltonEast],
 [miltonEast,{x:461,y:178},{x:410,y:201},miltonInlet],
 [miltonInlet,{x:393,y:294},{x:445,y:308},miltonSouthEast],
 [miltonSouthEast,{x:384,y:409},{x:288,y:423},miltonDepot]
];
const manchesterJunction={x:270,y:356},manchesterDepot={x:105,y:545};
const manchesterAccess=[manchesterDepot,{x:201,y:530},{x:251,y:488},manchesterJunction];
const oldTraffordCorner={x:56,y:337},oldTraffordFarEnd={x:42,y:232},oldTraffordTop={x:105,y:184},oldTraffordTurn={x:171,y:223};
const northernQuarterWest={x:204,y:110},northernQuarterTop={x:291,y:42},northernQuarterEast={x:477,y:107},northernQuarterTurn={x:369,y:165};
const salfordQuaysEntry={x:350,y:308},salfordQuaysTop={x:449,y:270},salfordQuaysBend={x:507,y:314},salfordQuaysSouth={x:448,y:451};
// Stable route IDs link each existing loop to its district in JOBS.b.
const manchesterLoops={
 salford:[
  [manchesterJunction,{x:211,y:368},{x:77,y:366},oldTraffordCorner],
  [oldTraffordCorner,{x:40,y:315},{x:42,y:276},oldTraffordFarEnd],
  [oldTraffordFarEnd,{x:42,y:192},{x:69,y:181},oldTraffordTop],
  [oldTraffordTop,{x:141,y:187},{x:151,y:204},oldTraffordTurn],
  [oldTraffordTurn,{x:212,y:262},{x:217,y:344},manchesterJunction]
 ],
 bury:[
  [manchesterJunction,{x:259,y:255},{x:198,y:177},northernQuarterWest],
  [northernQuarterWest,{x:208,y:65},{x:247,y:42},northernQuarterTop],
  [northernQuarterTop,{x:350,y:42},{x:487,y:41},northernQuarterEast],
  [northernQuarterEast,{x:469,y:155},{x:421,y:158},northernQuarterTurn],
  [northernQuarterTurn,{x:312,y:173},{x:296,y:281},manchesterJunction]
 ],
 oldham:[
  [manchesterJunction,{x:308,y:355},{x:328,y:328},salfordQuaysEntry],
  [salfordQuaysEntry,{x:373,y:287},{x:410,y:269},salfordQuaysTop],
  [salfordQuaysTop,{x:489,y:271},{x:507,y:283},salfordQuaysBend],
  [salfordQuaysBend,{x:507,y:350},{x:482,y:371},{x:482,y:405}],
  [{x:482,y:405},{x:482,y:433},{x:477,y:451},salfordQuaysSouth],
  [salfordQuaysSouth,{x:399,y:451},{x:307,y:436},manchesterJunction]
 ]
};
const londonJunction={x:270,y:406},londonDepot={x:270,y:492};
const londonAccess=[londonDepot,{x:270,y:462},{x:270,y:435},londonJunction];
const londonLoops={
 soho:roundedStreet(londonJunction,[[234,425],[38,425],[38,276],[87,276],[87,153],
  [38,153],[38,83],[224,83],[224,212],[178,212],[178,325],[227,325],[227,373]]),
 'covent-garden':roundedStreet(londonJunction,[[307,373],[307,290],[355,290],[355,191],
  [306,191],[306,104],[496,104],[496,218],[455,218],[455,321],[504,321],[504,432],[315,432]])
};
// Represent streets and rounded junction turns with the same cubics used for playback.
function roundedStreet(junction,waypoints){
 const points=[junction,...waypoints.map(([x,y])=>({x,y})),junction];
 const move=(a,b,d)=>{
  const fraction=d/Math.hypot(b.x-a.x,b.y-a.y);
  return {x:a.x+(b.x-a.x)*fraction,y:a.y+(b.y-a.y)*fraction};
 };
 const curves=[];
 let previous=junction;
 for(let i=1;i<points.length-1;i++){
  const current=points[i],before=points[i-1],after=points[i+1];
  const cut=Math.min(13,Math.hypot(current.x-before.x,current.y-before.y)/3,
   Math.hypot(after.x-current.x,after.y-current.y)/3);
  const entry=move(current,before,cut),exit=move(current,after,cut);
  curves.push([previous,move(previous,entry,Math.hypot(entry.x-previous.x,entry.y-previous.y)/3),
   move(entry,previous,Math.hypot(entry.x-previous.x,entry.y-previous.y)/3),entry]);
  curves.push([entry,move(entry,current,cut*2/3),move(exit,current,cut*2/3),exit]);
  previous=exit;
 }
 const remaining=Math.hypot(junction.x-previous.x,junction.y-previous.y)/3;
 curves.push([previous,move(previous,junction,remaining),move(junction,previous,remaining),junction]);
 return curves;
}
const mapCurves={...Object.fromEntries(Object.entries(mapPaths).map(([id,path])=>[id,[path]])),...sheffieldLoops,...manchesterLoops,...londonLoops,'mk-loop':miltonLoop,
 'gm-access':[manchesterAccess],'gm-access-back':[[...manchesterAccess].reverse()],
 'ldn-access':[londonAccess],'ldn-access-back':[[...londonAccess].reverse()]};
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
for(const route of ['b','c'])for(const district of JOBS[route].districts)mapLegs(district.id,district.edges);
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
 const steps=Math.max(120,mapCurves[id].length*12);
 for(let i=1;i<=steps;i++){
  const p=mapCurvePoint(id,i/steps),previous=samples.at(-1);
  samples.push({...p,t:i/steps,length:previous.length+Math.hypot(p.x-previous.x,p.y-previous.y)});
 }
 return [id,samples];
}));
export function planPoint(edgeId='access',fraction=0,route='a'){
 fraction=Math.max(0,Math.min(1,fraction));
 const prefix={b:'gm-',c:'ldn-'}[route];
 if(prefix&&(edgeId==='access'||edgeId==='access-back'))edgeId=prefix+edgeId;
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
// Comparing cities uses the same vertical scale at every route distance.
const PROFILE={left:53,right:512,baseline:114,rise:76,max:160};

function profileY(elevation){
 return PROFILE.baseline-elevation/PROFILE.max*PROFILE.rise;
}

export function elevationPoint(distance,result){
 const movement=result.events.find(e=>e.kind==='moving'&&distance<=e.distance+e.km+1e-9)||result.events.filter(e=>e.kind==='moving').at(-1);
 const within=Math.max(0,Math.min(movement.km,distance-movement.distance));
 const elevation=movement.elevationStart+within*1000*movement.gradient;
 const {left,right,max}=PROFILE;
 const fraction=Math.max(0,Math.min(result.distanceKm,distance))/result.distanceKm;
 return {x:left+fraction*(right-left),y:profileY(elevation),elevation,max};
}

export function elevationMarkup(result){
 const {left,right,baseline,max}=PROFILE;
 const points=[elevationPoint(0,result),...result.events.filter(e=>e.kind==='moving').map(e=>elevationPoint(e.distance+e.km,result))];
 const flat=points.every(p=>Math.abs(p.elevation)<1e-8);
 const grid=[0,max/4,max/2,3*max/4,max].map(m=>({m,y:profileY(m)}));
 const gridPath=grid.map(({y})=>`M${left} ${y}H${right}`).join('');
 const labels=grid.map(({m,y})=>`<text x="${left-6}" y="${y+4}" font-size="14" text-anchor="end">${m} m</text>`).join('');
 const line=points.map(({x,y})=>`${x},${y}`).join(' ');
 const reloads=result.events.filter(e=>e.kind==='loading'&&e.trip>1).map(e=>{
  const {x}=elevationPoint(e.distance,result);
  return `<g font-size="14"><path d="M${x} ${baseline}v9" stroke="#795ba8"/><text x="${x}" y="136" text-anchor="middle">reload</text></g>`;
 }).join('');
 return `<div class="elevation-profile"><div class="view-label"><span>ELEVATION · SHARED SCALE</span><span>${flat?'FLAT ROUTE':'ALL TRIPS'} · ${result.distanceKm.toFixed(1)} KM</span></div>
 <svg viewBox="0 0 540 150" role="img" aria-label="Elevation profile of the selected delivery job, including depot returns and current position">
 <path d="${gridPath}" stroke="#e3ddd9" stroke-dasharray="3 5"/>
 <polygon points="${left},${baseline} ${line} ${right},${baseline}" fill="#e1e5ce"/>
 <polyline points="${line}" stroke="#795ba8" stroke-width="3" fill="none" stroke-linejoin="round"/>
 <g fill="#736080" font-family="system-ui" font-size="16">${labels}<text x="${left}" y="148">depot</text><text x="${right}" y="148" text-anchor="end">depot</text>${reloads}</g>
 <circle id="profile-position" cx="${left}" cy="${baseline}" r="6" fill="#d9f274" stroke="#34284c" stroke-width="2"/></svg></div>`;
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
  const path=svgRoadPath(mapCurves[id]);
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
 <rect width="540" height="510" fill="#f5f1e8"/><path d="M390 233Q419 187 450 211T451 254Q419 281 390 263Z" fill="#dfe7cb"/>
 <g fill="#e7e1e9"><rect x="64" y="190" width="32" height="34" rx="7"/><rect x="83" y="265" width="43" height="30" rx="7"/><rect x="415" y="126" width="35" height="26" rx="6"/></g>
 ${roads}<polyline points="${highlight}" fill="none" stroke="#795ba8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
 <polyline points="${highlight}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/>${markers}
 <g fill="#34284c" font-family="system-ui" font-size="17" font-weight="700">
 <text x="24" y="30">A · HILLSBOROUGH</text><text x="24" y="53">20 kg · 4 stops</text>
 <text x="516" y="30" text-anchor="end">B · PEAK DISTRICT</text><text x="516" y="53" text-anchor="end">20 kg · 4 stops</text>
 <text x="422" y="178" text-anchor="middle" fill="#59417e">${(climb.grade*100).toFixed(1)}% climb</text>
 <text x="296" y="410">${job.access.km*1000} m access</text><text x="239" y="493" text-anchor="middle">DEPOT</text></g>
 <circle cx="${junction.x}" cy="${junction.y}" r="6" fill="#fffefa" stroke="#34284c" stroke-width="2"/>
 <g transform="translate(${depot.x} ${depot.y})"><rect x="-14" y="-13" width="28" height="26" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 9V-3H8V9M-17-13L0-25 17-13" fill="none" stroke="#34284c" stroke-width="2"/></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}

const defaultTerrain={
 period:100,
 markup:'<path fill="#e1dbe8" d="M-60 220v-85h35v-20h25v105m95 0v-105h30v105m40 0v-70h55v70m145 0v-100h37v100m40 0v-70h55v70m85 0v-90h32v90"/>'
};

export function sceneMarkup(mapMarkup,scenery=defaultTerrain){
 return `<div class="route-views">${mapMarkup()}<section class="terrain-view"><div class="view-label"><span>CURRENT TERRAIN</span><strong id="terrain-grade">0.0%</strong></div><svg viewBox="0 0 540 310" role="img" aria-label="Side view of the bike on its current gradient"><rect width="540" height="310" fill="#f5f1e8"/><circle cx="458" cy="56" r="25" fill="#e6edb7"/><g id="terrain-scenery" data-period="${scenery.period}" aria-hidden="true">${scenery.markup}</g><g id="terrain-road"><path d="M-350 220H890V600H-350Z" fill="#e1e5ce"/><path d="M-350 220H890" stroke="${scenery.roadColor??'#34284c'}" stroke-width="11"/><path id="road-dashes" d="M-350 220H890" stroke="#f6edb0" stroke-width="2" stroke-dasharray="6 12"/></g><g id="route-bike"></g><g id="terrain-delivery" visibility="hidden" transform="translate(365 212)"><path d="M0 0v-61" stroke="#795ba8" stroke-width="3"/><rect x="-23" y="-93" width="46" height="32" rx="6" fill="#795ba8"/><path d="M-9-83h18v13H-9Z" fill="#d9f274"/></g></svg><div id="profile-panel"></div></section></div>`;
}
export function miltonMapMarkup(){
 const path=svgRoadPath(miltonLoop);
 const stops=deliveryStops('mk');
 const markers=stops.map(stop=>{
  const point=planPoint(stop.edgeId,1);
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${point.x} ${point.y})"><circle r="12" fill="#fffefa" stroke="#795ba8" stroke-width="2"/><text y="4" text-anchor="middle" fill="#34284c" font-size="15" font-weight="700">${stop.id+1}</text><title>Delivery ${stop.id+1}: ${stop.kg} kg</title></g>`;
 }).join('');
 return `<section class="route-view"><div class="view-label"><span>DELIVERY LOOP</span><span>${stops.length} STOPS</span></div>
 <svg class="delivery-map" viewBox="50 32 440 450" role="img" aria-label="Fictional Milton Keynes loop with six delivery stops and a return to the depot">
 <rect width="540" height="500" fill="#f5f1e8"/>
 <path d="M121 243Q130 176 184 160Q223 149 252 119Q285 95 340 126Q366 147 364 190Q329 239 351 277Q368 315 309 354Q251 393 186 356Q130 317 121 243Z" fill="#e1e8ce"/>
 <g fill="#e7e1e9"><rect x="129" y="145" width="60" height="43" rx="8"/><rect x="304" y="125" width="62" height="49" rx="8"/><rect x="301" y="302" width="53" height="32" rx="8"/></g>
 <g data-map-edge="mk-loop"><path d="${path}" fill="none" stroke="#34284c" stroke-width="10"/><path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/></g>
 ${markers}<g transform="translate(${miltonDepot.x} ${miltonDepot.y})"><rect x="-15" y="-13" width="30" height="27" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 9V-3H8V9M-17-13L0-25 17-13" fill="none" stroke="#34284c" stroke-width="2"/><text y="39" text-anchor="middle" fill="#34284c" font-size="17" font-weight="700">DEPOT</text></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}
function svgRoadPath(curves){
 const [{x,y}]=curves[0];
 return `M${x} ${y}`+curves.map(([,b,c,d])=>`C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`).join('');
}

export function manchesterMapMarkup(){
 const districts=JOBS.b.districts;
 const [west,north,east]=districts.map(d=>d.name);
 const loops=Object.entries(manchesterLoops).map(([id,curves])=>{
  const path=svgRoadPath(curves);
  return `<g data-map-edge="${id}"><path d="${path}" fill="none" stroke="#34284c" stroke-width="9"/>
  <path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.5" stroke-dasharray="4 8"/></g>`;
 }).join('');
 const edgeLengths=Object.fromEntries(districts.flatMap(d=>d.edges).map(edge=>[edge.id,edge.km]));
 const markers=deliveryStops('b').map(stop=>{
  const p=planPoint(stop.edgeId,stop.km/edgeLengths[stop.edgeId],'b');
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${p.x} ${p.y})"><circle r="8.5" fill="#fffefa" stroke="#795ba8" stroke-width="2"/><text y="3" text-anchor="middle" fill="#34284c" font-size="9.5" font-weight="700">${stop.id+1}</text><title>${districts.find(d=>d.id===stop.district).name} · Delivery ${stop.id+1} · 4 kg</title></g>`;
 }).join('');
 const access=svgRoadPath([manchesterAccess]);
 return `<section class="route-view"><div class="view-label"><span>DELIVERY ROUTES</span><span>18 STOPS</span></div>
 <svg class="delivery-map" viewBox="0 0 540 600" role="img" aria-label="Delivery loops in ${west}, ${north} and ${east}. Each outing uses the shared canal route from Castlefield and back.">
 <rect width="540" height="600" fill="#f5f1e8"/>
 <g fill="#e7e1e9"><rect x="66" y="222" width="41" height="24" rx="5"/><rect x="81" y="302" width="42" height="20" rx="4"/><rect x="250" y="75" width="35" height="20" rx="4"/><rect x="405" y="89" width="23" height="24" rx="4"/><rect x="430" y="295" width="32" height="19" rx="4"/><rect x="405" y="413" width="37" height="17" rx="4"/></g>
 <path d="M0 552C44 568 96 555 146 560C223 563 277 513 295 457C315 434 361 475 426 480C468 483 506 465 540 451" fill="none" stroke="#d8e5e0" stroke-width="18"/>
 <g data-map-edge="gm-access"><path d="${access}" fill="none" stroke="#795ba8" stroke-width="12" stroke-linecap="round"/>
 <path d="${access}" fill="none" stroke="#fff1a9" stroke-width="2.5" stroke-dasharray="5 8"/></g>
 ${loops}${markers}
 <g fill="#34284c" font-family="system-ui" font-size="19" font-weight="700" text-anchor="middle">
  <text x="120" y="260" font-size="16">${west.toUpperCase()}<tspan x="120" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="338" y="101" font-size="16">${north.toUpperCase()}<tspan x="338" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="412" y="356" font-size="16">${east.toUpperCase()}<tspan x="412" dy="20" font-size="14">24 kg · 6 stops</tspan></text>
  <text x="105" y="585" font-size="16">CASTLEFIELD HUB</text>
 </g>
 <g fill="#59417e" font-family="system-ui" font-size="15" font-weight="700">
  <text x="304" y="525">Canal route · ${JOBS.b.access.km} km each way</text>
  <text id="manchester-access-journeys" x="304" y="547" font-size="14" font-weight="500"></text>
 </g>
 <circle cx="${manchesterJunction.x}" cy="${manchesterJunction.y}" r="6" fill="#fffefa" stroke="#34284c" stroke-width="2"/>
 <g transform="translate(${manchesterDepot.x} ${manchesterDepot.y})"><rect x="-16" y="-14" width="32" height="28" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 10V-3H8V10M-19-14L0-26 19-14" fill="none" stroke="#34284c" stroke-width="2"/></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}

export function londonMapMarkup(){
 const job=JOBS.c;
 const streets=job.districts.map(d=>svgRoadPath(londonLoops[d.id]));
 const edges=Object.fromEntries(job.districts.flatMap(d=>d.edges).map(edge=>[edge.id,edge]));
 const stops=deliveryStops('c');
 const markers=stops.map(stop=>{
  const edge=edges[stop.edgeId],p=planPoint(stop.edgeId,stop.km/edge.km,'c');
  return `<g class="stop-marker" data-stop-id="${stop.id}" transform="translate(${p.x} ${p.y})">
   <circle r="5.2" fill="#fffefa" stroke="#795ba8" stroke-width="1.6"/><title>${job.districts.find(d=>d.id===stop.district).name} · Delivery ${stop.id+1}</title></g>`;
 }).join('');
 const access=svgRoadPath([londonAccess]);
 return `<section class="route-view"><div class="view-label"><span>DELIVERY ROUTES</span><span>${stops.length} STOPS</span></div>
 <svg class="delivery-map" viewBox="0 0 540 545" role="img" aria-label="Fictional city routes through Soho and Covent Garden. Small circles mark the 48 deliveries.">
 <rect width="540" height="545" fill="#f5f1e8"/>
 <g fill="none" stroke="#e7e1e9" stroke-width="5" opacity=".85">
 <path d="M13 46H527M13 475H527M252 27V355M288 27V345M16 245H93M110 307H255M282 238H528M368 364H525"/>
 </g>
 <g fill="#e1dbe6" opacity=".9">
 <rect x="58" y="100" width="63" height="25" rx="5"/><rect x="139" y="100" width="68" height="25" rx="5"/>
 <rect x="105" y="148" width="42" height="42" rx="5"/><rect x="159" y="148" width="44" height="42" rx="5"/>
 <rect x="52" y="293" width="47" height="30" rx="5"/><rect x="111" y="293" width="46" height="30" rx="5"/>
 <rect x="55" y="344" width="69" height="55" rx="5"/><rect x="141" y="346" width="55" height="53" rx="5"/>
 <rect x="324" y="121" width="60" height="43" rx="5"/><rect x="398" y="121" width="76" height="43" rx="5"/>
 <rect x="380" y="177" width="96" height="24" rx="5"/><rect x="372" y="224" width="57" height="36" rx="5"/>
 <rect x="325" y="336" width="63" height="34" rx="5"/><rect x="410" y="340" width="72" height="27" rx="5"/>
 <rect x="372" y="384" width="108" height="25" rx="5"/>
 </g>
 <g fill="#dfe7cb"><rect x="104" y="211" width="53" height="36" rx="8"/><rect x="238" y="154" width="55" height="68" rx="7"/></g>
 <path d="${access}" fill="none" stroke="#a295b2" stroke-width="9"/>
 <path d="${access}" fill="none" stroke="#fff1a9" stroke-width="1.5" stroke-dasharray="4 7"/>
 ${streets.map(path=>`<path d="${path}" fill="none" stroke="#34284c" stroke-width="8"/>`).join('')}
 ${streets.map(path=>`<path d="${path}" fill="none" stroke="#f6edb0" stroke-width="1.4" stroke-dasharray="4 7"/>`).join('')}${markers}
 <g fill="#34284c" font-family="system-ui" text-anchor="middle" font-weight="700">
 <text x="126" y="61" font-size="18">SOHO</text><text x="403" y="80" font-size="18">COVENT GARDEN</text>
 <text x="131" y="263" font-size="15">24 stops</text><text x="404" y="282" font-size="15">24 stops</text>
 <text x="318" y="456" font-size="14" text-anchor="start">100 m access</text><text x="270" y="531" font-size="17">DEPOT</text>
 </g>
 <circle cx="${londonJunction.x}" cy="${londonJunction.y}" r="5.5" fill="#fffefa" stroke="#34284c" stroke-width="2"/>
 <g transform="translate(${londonDepot.x} ${londonDepot.y})"><rect x="-15" y="-13" width="30" height="27" rx="4" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path d="M-8 9V-3H8V9M-17-13L0-25 17-13" fill="none" stroke="#34284c" stroke-width="2"/></g>
 <g id="route-position"><circle r="12" fill="#d9f274" stroke="#34284c" stroke-width="2"/><path id="route-heading" d="M7 0L-5-5-2 0-5 5Z" fill="#34284c"/></g></svg></section>`;
}

export function drawBike(element,chassis,sample,capacity,result){
 const {distance,gradient,payload,kind}=sample,angle=-Math.atan(gradient*4)*180/Math.PI;
 element.setAttribute('transform',`translate(245 212) rotate(${angle}) scale(1.25)`);
 if(element.dataset.chassis!==chassis){element.innerHTML=bikeMarkup(chassis,'route');element.dataset.chassis=chassis;}
 const fraction=Math.max(0,Math.min(1,payload/capacity));element.querySelector('.cargo-box').setAttribute('transform',`translate(0 ${-21*(1-fraction)}) scale(1 ${fraction})`);
 for(const wheel of element.querySelectorAll('.wheel')){const circle=wheel.querySelector('circle');wheel.setAttribute('transform',`rotate(${distance*1000/2.136*360} ${circle.getAttribute('cx')} -9)`);}
 const map=planPoint(sample.edgeId,sample.edgeFraction,result.route);document.getElementById('route-position').setAttribute('transform',`translate(${map.x} ${map.y})`);document.getElementById('route-heading').setAttribute('transform',`rotate(${map.angle})`);
 document.getElementById('terrain-road').setAttribute('transform',`rotate(${angle} 245 220)`);document.getElementById('road-dashes').setAttribute('stroke-dashoffset',String(-distance*1800));
 const scenery=document.getElementById('terrain-scenery');
 scenery.setAttribute('transform',`translate(${-distance*600%Number(scenery.dataset.period)} 0)`);
 document.getElementById('terrain-grade').textContent=`${gradient>=0?'+':''}${(gradient*100).toFixed(1)}%`;document.getElementById('terrain-delivery').setAttribute('visibility',kind==='delivery'?'visible':'hidden');
 const point=elevationPoint(distance,result);document.getElementById('profile-position').setAttribute('cx',point.x);document.getElementById('profile-position').setAttribute('cy',point.y);
}



