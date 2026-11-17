import { ROUTES } from './scenario.js';
// Fixed one-way circuits, fixed delivery order, no hidden route optimizer.
export const JOBS={
 a:{version:'0.6-delivery-job',city:'Sheffield',deadline:240,budget:3400,segments:ROUTES.a.segments.map(({km,grade,limit,stops})=>({km,grade,limit,stops})),loads:[4,5,3,4,6,5,3,4,5,4,3,5,4,4,5,4]},
 b:{version:'0.6-delivery-job',city:'Melbourne',deadline:360,budget:3400,segments:[{km:6,grade:0,limit:23,stops:5},{km:6,grade:.004,limit:23,stops:5},{km:6,grade:-.004,limit:25,stops:5},{km:6,grade:0,limit:23,stops:5}],loads:[4,3,3,4,3,4,3,3,4,3,4,3,3,4,3,4,3,3,4,3]},
 c:{version:'0.6-delivery-job',city:'London',deadline:180,budget:3400,segments:[{km:2,grade:0,limit:21,stops:8},{km:2,grade:.012,limit:21,stops:8},{km:2,grade:0,limit:20,stops:8},{km:2,grade:-.012,limit:21,stops:8}],loads:Array.from({length:32},(_,i)=>i%8===7?3:2)}
};
export const JOB_TIMING={loadSetupSeconds:120,loadSecondsPerKg:2,deliverySetupSeconds:28,unloadSecondsPerKg:4,auxWatts:6};
