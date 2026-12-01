// Districts share an access road. An outing serves whole districts in a fixed order.
export const JOB_TIMING={loadSetupSeconds:120,loadSecondsPerKg:2,deliverySetupSeconds:28,unloadSecondsPerKg:4,auxWatts:6};
// Illustrative packs for these delivery jobs, separate from archived components.
// Mass/cost keep the original catalogue's approximate scaling, not market quotes.
export const JOB_BATTERIES={
 125:{wh:125,kg:1.4,cost:130},
 200:{wh:200,kg:2.0,cost:175},
 350:{wh:350,kg:3.0,cost:270}
};
function district(id,name,outKm,backKm,grade,loads,limit=25){
 const split=Math.ceil(loads.length/2);
 return {id,name,loads,edges:[
  {id:`${id}-out`,from:'junction',to:`${id}-peak`,km:outKm,grade,limit:grade>.04?22:21,loads:loads.slice(0,split)},
  {id:`${id}-back`,from:`${id}-peak`,to:'junction',km:backKm,grade:-grade*outKm/backKm,limit,loads:loads.slice(split)}]};
}
function city(city,accessKm,accessGrade,deadline,districts,budget=3400){
 return {version:'0.11-hill-order',city,deadline,budget,
  access:{id:'access',from:'depot',to:'junction',km:accessKm,grade:accessGrade,limit:22,loads:[]},districts};
}
function rollingDistrict(id,name,legs){
 return {id,name,edges:legs.map(([km,riseMetres,deliveryAtEnd=false],i)=>({
  id:`${id}-rolling-${i+1}`,from:i===0?'junction':`${id}-node-${i}`,
  to:i===legs.length-1?'junction':`${id}-node-${i+1}`,
  km,grade:riseMetres/(km*1000),limit:riseMetres<0?25:22,loads:deliveryAtEnd?[5]:[],deliveryAtEnd
 }))};
}
function manchesterDistrict(id,name,grades){
 return {id,name,edges:grades.map((grade,i)=>({
  id:`gm-${id}-${i+1}`,from:i===0?'junction':`gm-${id}-${i}`,
  to:i===grades.length-1?'junction':`gm-${id}-${i+1}`,
  km:1,grade,limit:21,loads:[4]
 }))};
}
export const SPECIALIST_JOB_IDS=Object.freeze(['a','b','c']);
export const JOBS={
 a:{...city('Sheffield',.2,0,null,[
  rollingDistrict('a','Hillsborough',[
   [.60,12,true],[.45,-7],[.70,21,true],[.65,-9],[.75,13,true],[.65,-12,true],[.95,-18]
  ]),
  rollingDistrict('b','Peak District',[
   [.55,21,true],[.35,-7,true],[1.35,128.25],[.45,16,true],[.70,-65],[.35,18,true],[1,-111.25]
  ])
 ],null),version:'sheffield-40kg-rolling'},
 b:{...city('Greater Manchester',3,0,null,[
  manchesterDistrict('salford','Salford',[0,.006,-.006,0,0,0]),
  manchesterDistrict('bury','Bury',[0,.004,.004,-.004,-.004,0]),
  manchesterDistrict('oldham','Oldham',[0,0,.008,-.008,0,0])
 ],null),version:'greater-manchester-72kg'},
 c:city('London',.5,0,75,[
  district('a','Market district',1.25,1.25,.012,[2,2,2,2,2,3,2,2,2,2,2,3],21),
  district('b','Station district',1.25,1.25,0,Array(12).fill(2),21),
  district('c','Canal district',1,1,0,[2,2,2,3,2,2,2,3],20)]),
 mk:{version:'1.1-milton-keynes',city:'Milton Keynes',deadline:null,budget:null,districts:[
  {id:'loop',name:'Milton Keynes loop',edges:[0,0,.02,-.02,0,0,0].map((grade,i)=>({
   id:`mk-leg-${i+1}`,from:i===0?'depot':`mk-stop-${i}`,to:i===6?'depot':`mk-stop-${i+1}`,
   km:5/7,grade,limit:25,loads:i===6?[]:[4],deliveryAtEnd:i!==6
  }))}
 ]}
};
export function jobEdges(route='a'){
 const job=JOBS[route];if(!job)throw new RangeError('Unknown delivery job');
 const edges=job.districts.flatMap(d=>d.edges);
 return job.access?[job.access,...edges,{...job.access,id:'access-back',from:'junction',to:'depot',grade:-job.access.grade}]:edges;
}
export function baseDistance(route='a'){return jobEdges(route).reduce((n,e)=>n+e.km,0);}

