function terrainPattern(id,period,art,roadColor){
 return {period,roadColor,markup:`<defs><pattern id="${id}" width="${period}" height="230" patternUnits="userSpaceOnUse">${art}</pattern></defs><rect width="${540+period}" height="230" fill="url(#${id})"/>`};
}

function terrainTree(scale){
 return `<g transform="scale(${scale})"><path d="M0 0v-49" fill="none" stroke="#a29587" stroke-width="4"/><path fill="#aabc99" d="M-27-35q-8-16 6-24 1-17 18-18 14-6 25 9 16 4 13 19 3 14-15 19-9 8-22 1-17 7-25-6z"/><path fill="#becba8" d="M-21-50q0-9 10-11 3-12 15-12 12 0 14 10-6 13-23 10-8 9-16 3z"/></g>`;
}

export const miltonTerrain=terrainPattern('redway-landscape',480,`
 <path fill="#e3e9ce" d="M0 155Q52 144 106 151T220 153Q272 155 321 140T415 146Q448 157 480 155V230H0Z"/>
 <path fill="#d4dec2" d="M0 190q57 6 109-10t118-1q66 19 129 8t124 3v40H0z"/>
 <path fill="#d8c6bd" d="M186 161h48v39h-48zM233 169h43v31h-43zM284 171h58v28h-58z"/>
 <path fill="#ae9aa5" d="M181 162l24-18 33 18zm50 8 16-13 34 13zm48 2 28-19 38 19z"/>
 <path fill="#f4ede2" d="M193 169h12v12h-12zm21 0h12v12h-12zm26 6h11v11h-11zm21 0h9v11h-9zm32 2h16v11h-16zm22 0h16v11h-16z"/>
 <path fill="#b7c8a6" d="M0 203q16-21 37-10t36 2q26-15 58-2t58 6q29-9 64 4t56-3q28-16 55-6t55 2q34-12 61 7v27H0z"/>
 <g transform="translate(41 214)">${terrainTree(1.02)}</g>
 <g transform="translate(96 210)">${terrainTree(.73)}</g>
 <g transform="translate(362 213)">${terrainTree(.78)}</g>
 <g transform="translate(409 216)">${terrainTree(1.2)}</g>
 <path d="M137 197h30m-26 0v14m22-14v14" fill="none" stroke="#9f8d87" stroke-width="3"/>
 <path fill="#b4c5a1" d="M0 216q40-6 71 0h297q66-5 112 0v14H0z"/>
`,'#a76157');

export const sheffieldTerrain=terrainPattern('wooded-hillside',540,`
 <path fill="#e1e8d5" d="M0 126q51-11 102-48t107 0q59 44 107 39 44-5 70-24t75 2q37 27 79 31v104H0z"/>
 <path fill="#cbd9c2" d="M0 162q50-1 98-28t95 0q49 31 96 21 37-9 76-28t79 2q49 28 96 33v68H0z"/>
 <path fill="#b9cbb1" d="M0 195q51 0 109-19 61-20 117-8t118 10q58-10 106-1t90 18v35H0z"/>
 <path fill="#d3b4af" d="M34 187v-31h28v31zm28-3v-35h29v35zm29-7v-37h29v37zm29-3v-38h31v38zm30 2v-34h26v34zM342 165v-28h26v28zm26-4v-30h33v30zm33 5v-30h25v30z"/>
 <path fill="#9e8b98" d="M30 157l19-14 17 14zm28-7 18-15 19 15zm29-9 19-15 18 15zm29-4 20-15 19 15zm31 6 15-14 18 14zM338 138l16-12 17 12zm26-6 21-13 20 13zm33 5 16-12 16 12z"/>
 <path fill="#f7ede0" d="M42 161h7v9h-7zm11 0h6v9h-6zm16-7h7v9h-7zm12 0h6v9h-6zm17-9h7v9h-7zm12 0h6v9h-6zm17-4h7v9h-7zm12 0h7v9h-7zm17 5h7v9h-7zm190-4h7v8h-7zm25-4h7v8h-7zm14 0h8v8h-8zm21 5h8v8h-8z"/>
 <g transform="translate(215 213)">${terrainTree(.96)}</g>
 <g transform="translate(264 215)">${terrainTree(.73)}</g>
 <g transform="translate(460 218)">${terrainTree(1.1)}</g>
 <g transform="translate(493 215)">${terrainTree(.58)}</g>
 <path fill="#b2aa9e" d="M0 195q35 0 86-12t90-5l49 8v18q-16-3-32-4-55-7-105 6t-88 10zm324-2q50-12 84-6t64 13 68 5v17q-37 0-76-8t-59-11-81 8z"/>
 <path d="M0 205q43-1 88-13t91-4l46 8m99 5q42-12 75-5t75 14 66 3" fill="none" stroke="#d4c9b6" stroke-width="2"/>
`);

export const manchesterTerrain=terrainPattern('canal-waterfront',500,`
 <path fill="#dcdbe3" d="M6 190v-55h33v-18h28v73zm193 0v-62h38v62zm217 0v-50h41v-21h27v71z"/>
 <path fill="#d7b4aa" d="M57 186V114h127v72z"/>
 <path fill="#ac8995" d="M50 116l16-13h105l19 13z"/>
 <path fill="#efdfd6" d="M67 181v-18a9 9 0 0 1 18 0v18zm28 0v-18a9 9 0 0 1 18 0v18zm28 0v-18a9 9 0 0 1 18 0v18zm28 0v-18a9 9 0 0 1 18 0v18zM69 121h13v18H69zm28 0h13v18H97zm28 0h13v18h-13zm28 0h13v18h-13z"/>
 <path fill="#c6d7da" d="M303 182V90h60v92zm64 0v-67h52v67z"/>
 <path fill="#adbfc9" d="M309 95h7v87h-7zm19 0h7v87h-7zm19 0h7v87h-7zm27 25h7v62h-7zm17 0h7v62h-7zm17 0h7v62h-7z"/>
 <path d="M302 113h61m-61 25h61m-61 24h117m-52-23h52" fill="none" stroke="#e8ebea" stroke-width="3"/>
 <path fill="#c3b8b9" d="M0 183h500v13H0z"/>
 <path fill="#b7d0cc" d="M0 196h500v34H0z"/>
 <path d="M8 202h64m23 10h48m13-7h67m50-2h65m22 12h56m14-11h62" fill="none" stroke="#dde9df" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M220 183v-22q19-12 36 0v22m-32-2h67v-20q-18-11-35 0m-34 2h66" fill="none" stroke="#9b8da4" stroke-width="2"/>
 <path d="M20 219v-21m36 21v-21m36 21v-21m36 21v-21m36 21v-21m276 21v-21m36 21v-21M0 200h175m252 0h73" fill="none" stroke="#9e969f" stroke-width="2"/>
`);

export const londonTerrain=terrainPattern('london-streetscape',400,`
  <path fill="#e6dfe6" d="M0 228V119h24v-19h20v19h17V87h21v-12h23v12h14v141zM232 228v-95h19v-13h31v13h29v-18h21v-16h35v16h33v113z"/>
  <path fill="#dfbfb5" d="M18 228V108h48v120zM117 228V116h50v112z"/>
  <path fill="#d6b2a7" d="M66 228V102h51v126z"/>
  <path fill="#ad8792" d="M15 110l12-17h34l8 17zM63 105l13-21h35l9 21zM114 118l13-18h33l10 18zM33 94V82h8v12zM94 86V73h9v13zM144 102V89h8v13z"/>
  <path fill="#f8efe6" d="M27 121h10v19H27zm20 0h10v19H47zm29-6h11v20H76zm20 0h11v20H96zm30 13h11v19h-11zm20 0h11v19h-11zM27 152h10v19H27zm20 0h10v19H47zm29-5h11v20H76zm20 0h11v20H96zm30 12h11v19h-11zm20 0h11v19h-11z"/>
  <path fill="#c39898" d="M18 182h149v5H18z"/>
  <path fill="#a98c9e" d="M25 195h18v33H25zm50-1h18v34H75zm70 0h15v34h-15z"/>
  <path d="M0 224h173m64 0h163" stroke="#c9bfcc" stroke-width="5"/>
  <path d="M183 220v-58m-4-1h8l-2-10h-4z" fill="#8d7c92" stroke="#8d7c92" stroke-width="2"/>
  <g transform="translate(207 176)">
   <path fill="#b65b64" d="M0 45V8h3V3h14v5h3v37z"/>
   <path fill="#f4dfcb" d="M3 10h14v5H3zm2 9h4v8H5zm6 0h4v8h-4zM5 29h4v8H5zm6 0h4v8h-4z"/>
  </g>
  <g transform="translate(275 150)">
   <rect y="2" width="94" height="64" rx="8" fill="#c67576"/>
   <path fill="#f8e6d8" d="M7 11h13v13H7zm16 0h13v13H23zm16 0h13v13H39zm16 0h13v13H55zm16 0h15v13H71zM7 34h13v13H7zm16 0h13v13H23zm16 0h13v13H39zm16 0h13v13H55zm16 0h15v22H71z"/>
   <path d="M2 29h90" stroke="#a75a65" stroke-width="3"/>
   <circle cx="19" cy="65" r="7" fill="#786581"/><circle cx="70" cy="65" r="7" fill="#786581"/>
  </g>
`);
