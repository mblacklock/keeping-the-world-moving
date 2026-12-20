import {execFile} from 'node:child_process';
import {access, copyFile, mkdir, mkdtemp, realpath, rm, stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {writePresentationRouteFigures, writeStudentRouteFigures} from './build-route-figures.mjs';
import {writeStandalonePresentation} from './build-presentation.mjs';

const run=promisify(execFile);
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

async function browserPath(){
  if(process.env.LEARNING_BROWSER){
    await access(process.env.LEARNING_BROWSER);
    return process.env.LEARNING_BROWSER;
  }

  const windowsRoots=[process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA].filter(Boolean);
  const candidates=[
    ...windowsRoots.flatMap(root=>[
      join(root,'Google','Chrome','Application','chrome.exe'),
      join(root,'Microsoft','Edge','Application','msedge.exe'),
      join(root,'Chromium','Application','chrome.exe')
    ]),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
  ];
  for(const path of candidates){
    try{
      if((await stat(path)).isFile())return path;
    }catch(error){
      if(error.code!=='ENOENT'&&error.code!=='ENOTDIR')throw error;
    }
  }
  throw new Error('Set LEARNING_BROWSER to the executable for an installed Chrome, Chromium or Edge.');
}

const browser=await browserPath();
if(buildAll)await writeStudentRouteFigures();
if(buildAll||presentationOnly)await writePresentationRouteFigures();
if(buildAll||paperOnly)await import('./build-contingency-pack.mjs');
const standalonePresentation=buildAll||presentationOnly?await writeStandalonePresentation():null;
const tempRoot=await realpath(tmpdir());
const profile=await mkdtemp(join(tempRoot,'learning-pdf-'));
try{
  for(const document of documents){
    const source=document===presentation?standalonePresentation:new URL(document.source+'.html',learning);
    const output=fileURLToPath(new URL('output/'+document.output+'.pdf',learning));
    const staged=join(profile,'print.pdf');
    await run(browser,[
      '--headless','--disable-gpu','--no-first-run','--no-pdf-header-footer',
      '--disable-background-networking','--user-data-dir='+join(profile,'browser'),
      '--print-to-pdf='+staged,source.href
    ],{windowsHide:true,timeout:60_000});
    await mkdir(dirname(output),{recursive:true});
    await copyFile(staged,output);
    await rm(staged);
    console.log('Built learning/output/'+document.output+'.pdf');
  }
}finally{
  const directory=await realpath(profile);
  const child=relative(tempRoot,directory);
  if(child.startsWith('learning-pdf-')&&!child.includes(sep)){
    await rm(directory,{recursive:true,force:true,maxRetries:5,retryDelay:100});
  }
}
