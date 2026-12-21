import {execFile} from 'node:child_process';
import {access, copyFile, mkdir, mkdtemp, realpath, rm, stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, relative, sep} from 'node:path';
import {promisify} from 'node:util';

const run=promisify(execFile);

export async function browserPath(){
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

export async function printPdfs(browser, documents){
  const tempRoot=await realpath(tmpdir());
  const profile=await mkdtemp(join(tempRoot,'learning-pdf-'));
  try{
    for(const document of documents){
      const {source, output}=document;
      const staged=join(profile,'print.pdf');
      await run(browser,[
        '--headless','--disable-gpu','--no-first-run','--no-pdf-header-footer',
        '--disable-background-networking','--user-data-dir='+join(profile,'browser'),
        '--print-to-pdf='+staged,source.href
      ],{windowsHide:true,timeout:60_000});
      await mkdir(dirname(output),{recursive:true});
      await copyFile(staged,output);
      await rm(staged);
      console.log('Built '+relative(process.cwd(),output).split(sep).join('/'));
    }
  }finally{
    const directory=await realpath(profile);
    const child=relative(tempRoot,directory);
    if(child.startsWith('learning-pdf-')&&!child.includes(sep)){
      await rm(directory,{recursive:true,force:true,maxRetries:5,retryDelay:100});
    }
  }
}
