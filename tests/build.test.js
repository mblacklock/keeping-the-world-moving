import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

test('standalone build embeds its dependencies and parses as a module',()=>{
  const root = new URL('..',import.meta.url);
  execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root});
  const html = readFileSync(new URL('../dist/can-you-deliver.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+stylesheet|@import|\bfetch\(/);
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script);
  assert.doesNotMatch(script,/^\s*import\s/m);
  const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});
  assert.equal(check.status,0,check.stderr);
});
