// Separate operating policy from the assistance cutoff, even where values coincide.
export const SPEED_POLICY={maxKmh:25,assistCutoffKmh:25};
export const CHASSIS={compact:{name:'Compact',kg:34,capacity:28,cost:1250,cda:.62},utility:{name:'Utility',kg:47,capacity:48,cost:1620,cda:.74},large:{name:'Large',kg:66,capacity:75,cost:2100,cda:.93}};
const NOMINAL_DRIVE_EFFICIENCY=.80;
export const DRIVES={economy:{name:'Economy',power:140,torque:43,cost:330,eff:NOMINAL_DRIVE_EFFICIENCY},balanced:{name:'Balanced',power:200,torque:65,cost:510,eff:NOMINAL_DRIVE_EFFICIENCY},hill:{name:'Performance',power:250,torque:90,cost:760,eff:NOMINAL_DRIVE_EFFICIENCY}};
export const BATTERIES={300:{wh:300,kg:2.6,cost:230},450:{wh:450,kg:3.6,cost:340},600:{wh:600,kg:4.7,cost:475},800:{wh:800,kg:6.1,cost:640}};
// Each route is fictional; cities provide contexts, not measured road profiles.
export const ROUTES={
 zero:{name:'0 · Startup',city:'Startup',payload:16,deadline:38,budget:3200,segments:[{km:2,grade:0,stops:3,limit:21,drop:4},{km:1,grade:.035,stops:2,limit:19,drop:4},{km:3,grade:0,stops:5,limit:21,drop:8}]},
 a:{version:'0.5-controlled-speed',name:'A · Sheffield',city:'Sheffield',payload:26,deadline:76,budget:3400,segments:[{km:3,grade:.01,stops:3,limit:22,drop:4},{km:2.0,grade:.095,stops:2,limit:22,drop:5},{km:2,grade:-.06,stops:3,limit:25,drop:5},{km:1.5,grade:.05,stops:2,limit:21,drop:3},{km:1.5,grade:-.05,stops:3,limit:25,drop:4},{km:1,grade:-.02,stops:3,limit:21,drop:5},{km:2,grade:-.04,stops:0,limit:25,drop:0}]},
 b:{name:'B · Greater Manchester',city:'Greater Manchester',payload:24,deadline:255,budget:3400,segments:[{km:18,grade:0,stops:8,limit:23,drop:6},{km:20,grade:.004,stops:10,limit:23,drop:6},{km:18,grade:-.003,stops:8,limit:23,drop:6},{km:18,grade:0,stops:8,limit:23,drop:6}]},
 c:{name:'C · London',city:'London',payload:42,deadline:78,budget:3400,segments:[{km:4,grade:0,stops:19,limit:21,drop:10},{km:4,grade:.012,stops:22,limit:21,drop:12},{km:4,grade:0,stops:23,limit:20,drop:10},{km:4,grade:-.006,stops:19,limit:21,drop:10}]}
};




