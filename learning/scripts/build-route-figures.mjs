import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {JOBS, jobEdges} from '../../src/data/jobs.js';
import {deliveryStops, simulateDeliveryJob} from '../../src/model/delivery.js';
import {PLAYABLE_CITIES} from '../../src/ui/cities.js';
import {elevationMarkup, elevationPoint, planPoint} from '../../src/ui/route.js';

const studentDirectory=new URL('../student/',import.meta.url);
const figurePattern=/^( +)<figure class="diagram route-(?:profile|map|elevation)(?: route-map-elevation)?"[\s\S]*?<\/figure>/m;

// Label placement is print-specific. The paths and symbols retain their simulator coordinates.
const labelPositions={
 b:[[122,248],[338,106],[411,342]],
 c:[[126,61],[403,80]]
};
function routeLabels(route,job){
 if(!Object.hasOwn(labelPositions,route))return '';
 const districts=job.districts.map(({name},i)=>{
  const [x,y]=labelPositions[route][i];
  const lines=route==='b'?name.split(' '):[name];
  return `<text x="${x}" y="${y}">${lines.map((line,index)=>index===0?line:`<tspan x="${x}" dy="25">${line}</tspan>`).join('')}</text>`;
 }).join('');
 const manchester=route==='b';
 const access=manchester?`${job.access.km} km access each way`:`${Math.round(job.access.km*1000)} m access`;
 return `<g class="route-labels" font-size="27" font-weight="700" text-anchor="middle">
  ${districts}
  <text x="${manchester?105:270}" y="${manchester?586:531}" font-size="22">${manchester?'Castlefield depot':'Depot'}</text>
  <text x="${manchester?388:412}" y="${manchester?525:456}" font-size="22">${access}</text>
 </g>`;
}

function svgFrom(markup){
 const svg=markup.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
 assert.ok(svg,'Expected a simulator SVG');
 return svg;
}

function routeMap(route){
 const {map}=PLAYABLE_CITIES[route];
 const job=JOBS[route],stops=deliveryStops(route);
 const source=svgFrom(map());
 const viewBox=source.match(/viewBox="([^"]+)"/)[1];
 const labels=routeLabels(route,job);
 const numbered=route==='mk';
 const edges=Object.fromEntries(jobEdges(route).map(edge=>[edge.id,edge]));
 const body=source.slice(source.indexOf('>')+1,-6)
  .replace(/\s*<g id="route-position">[\s\S]*?<\/g>/,'')
  .replace(/^\s*<rect width="\d+" height="\d+" fill="#f5f1e8"\/>/,'')
  .replace(/<g fill="#(?:34284c|59417e)"[^>]*>\s*<text[\s\S]*?<\/g>/g,original=>route==='a'?original:'')
  .replace(/<g class="stop-marker" data-stop-id="(\d+)" transform="translate\(([^ ]+) ([^ ]+)\)">([\s\S]*?)<\/g>/g,
   (marker,id,x,y,content)=>{
    const stop=stops[Number(id)],edge=edges[stop.edgeId];
    const expected=planPoint(stop.edgeId,stop.km/edge.km,route);
    assert.equal(Number(x),expected.x,`${job.city} stop ${id} x`);
    assert.equal(Number(y),expected.y,`${job.city} stop ${id} y`);
    const title=content.match(/<title>[^<]*<\/title>/)?.[0]??'';
    const symbol=numbered
     ?`<circle r="17" fill="#fffefa" stroke="#795ba8" stroke-width="2.5"/><text y="8" font-size="24" font-weight="700" text-anchor="middle">${Number(id)+1}</text>`
     :`<circle r="${route==='b'?9:7.5}" fill="#fffefa" stroke="#795ba8" stroke-width="2"/>`;
    return `<g class="stop-marker" data-stop-id="${id}" transform="translate(${x} ${y})">${title}${symbol}</g>`;
   })
  .replace(/<text y="39"[^>]*>DEPOT<\/text>/,'<text y="43" text-anchor="middle" font-size="23" font-weight="700">Depot</text>');
 assert.equal((body.match(/data-stop-id=/g)??[]).length,stops.length);
 return `<svg class="route-plan" viewBox="${viewBox}" role="img" aria-label="${job.city} delivery route from the depot, showing ${stops.length} stops">
${body.trim()}
${labels}
</svg>`;
}

function sheffieldProfile(){
 // One outing shows both districts without adding a reload to the printed profile.
 const result=simulateDeliveryJob('a','utility','economy',200);
 assert.equal(result.tripCount,1);
 const steepest=jobEdges('a').reduce((a,b)=>b.grade>a.grade?b:a);
 const climb=result.events.filter(event=>event.kind==='moving'&&event.edgeId===steepest.id);
 assert.ok(climb.length,'Teaching climb missing from the delivery job');
 const start=elevationPoint(climb[0].distance,result);
 const last=climb.at(-1);
 const end=elevationPoint(last.distance+last.km,result);
 assert.ok([start.x,start.y,end.x,end.y].every(Number.isFinite),'Invalid elevation highlight');
 const grade=(steepest.grade*100).toFixed(1);
 const source=svgFrom(elevationMarkup(result))
  .replace('viewBox="0 0 540 150"','viewBox="0 26 540 115"')
  .replaceAll('y="148"','y="136"')
  .replace(/aria-label="[^"]+"/,'aria-label="Sheffield elevation for one outing, with the sustained climb highlighted"')
  .replace(/<circle id="profile-position"[^>]*\/>/,'')
  .replace(/(<polyline[^>]+)stroke="#795ba8"/,'$1stroke="#34284c"')
  .replace(/(<polyline[^>]+\/>)/,`$1
   <path d="M${start.x} ${start.y}L${end.x} ${end.y}" stroke="#795ba8" stroke-width="6" stroke-linecap="round"/>
   <text x="${(start.x+end.x)/2-8}" y="${(start.y+end.y)/2-13}" text-anchor="end" font-size="19" font-weight="700">${grade}% climb</text>`);
 return `<div class="route-elevation"><strong>Elevation above depot</strong>${source}</div>`;
}

function figure(route){
 if(route==='a')return `<figure class="diagram route-elevation" data-route="a">
 ${sheffieldProfile()}
 <figcaption>Elevation for one outing. Compact repeats the depot access road.</figcaption>
</figure>`;

 return `<figure class="diagram route-map" data-route="${route}">
 ${routeMap(route)}
 ${route==='mk'?'<figcaption>Numbers indicate delivery order.</figcaption>':''}
</figure>`;
}

export async function writeStudentRouteFigures(){
 for(const [route,{slug}] of Object.entries(PLAYABLE_CITIES)){
  const file=new URL(slug+'.html',studentDirectory);
  const html=await readFile(file,'utf8');
  const previous=html.match(figurePattern);
  assert.ok(previous,`No route figure in ${slug}`);
  const eol=html.includes('\r\n')?'\r\n':'\n';
  const next=figure(route).split('\n').map(line=>line.trim()?previous[1]+line.trimEnd():'').join(eol);
  if(next!==previous[0])await writeFile(file,html.replace(figurePattern,()=>next));
 }
}

export async function writePresentationRouteFigures(){
 const assets=new URL('../presentation/assets/',import.meta.url);
 for(const [route,{slug}] of Object.entries(PLAYABLE_CITIES)){
  const svg=routeMap(route).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" fill="#34284c" ');
  const lines=svg.split('\n').map(line=>line.trimEnd());
  await writeFile(new URL(slug+'.svg',assets),lines.join('\n')+'\n');
 }
}
