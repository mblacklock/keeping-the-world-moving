import {fileURLToPath} from 'node:url';
import {writePresentationRouteFigures, writeStudentRouteFigures} from './build-route-figures.mjs';
import {writeStandalonePresentation} from './build-presentation.mjs';
import {browserPath, printPdfs} from './print-pdfs.mjs';

const learning=new URL('../',import.meta.url);
const presentationOnly=process.argv.includes('--presentation');
const facilitatorOnly=process.argv.includes('--facilitator');
const paperOnly=process.argv.includes('--paper');
const buildAll=!presentationOnly&&!facilitatorOnly&&!paperOnly;
const paper={source:'paper/contingency-pack',output:'paper/contingency-pack'};
const facilitator={source:'facilitator/guide',output:'facilitator/guide'};
const presentation={source:'presentation/index',output:'presentation/keeping-the-world-moving'};
const studentDocuments=['student/sheffield', 'student/greater-manchester', 'student/london', 'student/milton-keynes', 'student/shared-fleet']
  .map(document=>({source:document,output:document}));
const documents=[
  ...(buildAll?studentDocuments:[]),
  ...(buildAll||presentationOnly?[presentation]:[]),
  ...(buildAll||facilitatorOnly?[facilitator]:[]),
  ...(buildAll||paperOnly?[paper]:[])
];

const browser=await browserPath();
if(buildAll)await writeStudentRouteFigures();
if(buildAll||presentationOnly)await writePresentationRouteFigures();
if(buildAll||paperOnly)await import('./build-contingency-pack.mjs');
const standalonePresentation=buildAll||presentationOnly?await writeStandalonePresentation():null;
await printPdfs(browser,documents.map(document=>({
  source:document===presentation?standalonePresentation:new URL(document.source+'.html',learning),
  output:fileURLToPath(new URL('output/'+document.output+'.pdf',learning))
})));
