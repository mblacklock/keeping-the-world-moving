import {readFileSync} from 'node:fs';
import {JOB_BATTERIES} from '../../src/data/jobs.js';

export const previousCatalogue = JSON.parse(readFileSync(
 new URL('../../docs/archive/job-batteries-v15.json',import.meta.url),'utf8'
));

// Historical studies use the original packs in process memory only.
export function withBatteryCatalogue(catalogue, evaluate) {
 const active = {...JOB_BATTERIES};
 const replace = packs => {
  for (const id of Object.keys(JOB_BATTERIES)) delete JOB_BATTERIES[id];
  Object.assign(JOB_BATTERIES,packs);
 };
 replace(catalogue);
 try {
  return evaluate();
 } finally {
  replace(active);
 }
}
