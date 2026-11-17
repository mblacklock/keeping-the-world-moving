import { readFile, mkdir, writeFile, cp } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const modules = new Map();
async function bundle(file) {
  if (modules.has(file)) return;
  let source = await readFile(file, 'utf8');
  const dependencies = [...source.matchAll(/^import\s+\{[^}]+\}\s+from\s+['"]([^'"]+)['"];?\s*$/gm)];
  for (const match of dependencies) await bundle(resolve(dirname(file), match[1]));
  source = source.replace(/^import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];?\s*$/gm, '').replace(/\bexport (?=(const|function|class)\b)/g, '');
  if (/^\s*(import|export)\s/m.test(source)) throw new Error(`Unsupported module syntax in ${file}`);
  modules.set(file, `// ${relative(root, file)}\n${source}`);
}
await bundle(resolve(root, 'src/main.js'));
const template = await readFile(resolve(root, 'index.html'), 'utf8');
const css = await readFile(resolve(root, 'src/styles.css'), 'utf8');
const standalone = template.replace('<link rel="stylesheet" href="./src/styles.css">', `<style>${css}</style>`)
  .replace('<script type="module" src="./src/main.js"></script>', () => `<script type="module">\n${[...modules.values()].join('\n').replaceAll('</script', '<\\/script')}\n</script>`);
await mkdir(resolve(root, 'dist'), { recursive: true });
await cp(resolve(root, 'src'), resolve(root, 'dist/src'), { recursive: true });
await writeFile(resolve(root, 'dist/index.html'), template);
await writeFile(resolve(root, 'dist/can-you-deliver.html'), standalone);
console.log('Built dist/index.html (hosted) and dist/can-you-deliver.html (offline standalone).');
