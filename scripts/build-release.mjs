import {execFileSync} from 'node:child_process';
import {copyFile, lstat, mkdir, mkdtemp, readFile, realpath, rename, rm, stat, writeFile} from 'node:fs/promises';
import {dirname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {browserPath, printPdfs} from '../learning/scripts/print-pdfs.mjs';

const root = await realpath(resolve(import.meta.dirname, '..'));
const releaseRoot = join(root, 'release');
const packageName = 'Keeping the World Moving';
const archiveName = packageName + '.zip';
const cities = ['milton-keynes', 'sheffield', 'greater-manchester', 'london', 'shared-fleet'];
const copies = [
  ['dist/can-you-deliver.html', 'Simulator/can-you-deliver.html'],
  ['learning/output/presentation/keeping-the-world-moving.html', 'Presentation/keeping-the-world-moving.html'],
  ['learning/output/presentation/keeping-the-world-moving.pdf', 'Presentation/keeping-the-world-moving.pdf'],
  ...cities.map(city => [
    'learning/output/student/' + city + '.pdf', 'Student Activities/' + city + '.pdf'
  ]),
  ['learning/output/paper/contingency-pack.pdf', 'Facilitator/contingency-pack.pdf']
];

function inside(parent, path) {
  const child = relative(parent, path);
  return child && child !== '..' && !child.startsWith('..' + sep) && !isAbsolute(child);
}

async function checkedPath(path, parent) {
  const actual = await realpath(path);
  if (!inside(parent, actual) || relative(path, actual) !== '') {
    throw new Error('Unexpected path outside the release build: ' + path);
  }
  return actual;
}

async function exists(path) {
  try {
    await lstat(path);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function releaseGuide(styles) {
  let guide = await readFile(join(root, 'learning/facilitator/guide.html'), 'utf8');
  for (const [name, style] of styles) {
    const media = name === 'print' ? ' media="print"' : '';
    const link = '<link rel="stylesheet" href="../styles/' + name + '.css"' + media + '>';
    if (!guide.includes(link)) throw new Error('Missing guide stylesheet: ' + name);
    guide = guide.replace(link, () => ['<style' + media + '>', style, '</style>'].join('\n'));
  }

  const links = new Map([
    ['../output/presentation/keeping-the-world-moving.html', '../Presentation/keeping-the-world-moving.html'],
    ['../../dist/can-you-deliver.html', '../Simulator/can-you-deliver.html'],
    ...cities.map(city => ['../output/student/' + city + '.pdf', '../Student%20Activities/' + city + '.pdf']),
    ['../output/paper/contingency-pack.pdf', 'contingency-pack.pdf'],
    ['../paper/contingency-pack.html', 'contingency-pack.pdf'],
    ['../paper/contingency-pack.html#mk', 'contingency-pack.pdf#page=2'],
    ['../paper/contingency-pack.html#a', 'contingency-pack.pdf#page=3'],
    ['../paper/contingency-pack.html#b', 'contingency-pack.pdf#page=4'],
    ['../paper/contingency-pack.html#c', 'contingency-pack.pdf#page=5'],
    ['../paper/contingency-pack.html#fleet', 'contingency-pack.pdf#page=6']
  ]);
  return guide.replace(/href="([^"]+)"/g, (_, href) => {
    if (href.startsWith('#')) return 'href="' + href + '"';
    const target = links.get(href);
    if (!target) throw new Error('Unmapped facilitator guide link: ' + href);
    return 'href="' + target + '"';
  });
}

async function verifyHtml(folder, name) {
  const file = join(folder, name);
  const html = await readFile(file, 'utf8');
  if (/<script\b[^>]*\bsrc=|<link\b[^>]*\bhref=|<img\b[^>]*\ssrc="(?!data:)|\bsrcset=|@import\s/i.test(html)) {
    throw new Error('HTML has an unembedded dependency: ' + name);
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const destination = new URL(href, pathToFileURL(file));
    if (destination.protocol !== 'file:') throw new Error('Non-local release link: ' + href);
    const path = fileURLToPath(destination);
    if (!inside(folder, path) || !(await stat(path)).isFile()) {
      throw new Error('Link leaves the release folder or is not a file: ' + name + ' → ' + href);
    }
    if (path === file && destination.hash && !html.includes('id="' + decodeURIComponent(destination.hash.slice(1)) + '"')) {
      throw new Error('Broken internal link: ' + name + ' → ' + href);
    }
  }
}

async function assemble(stage) {
  const folder = join(stage, packageName);
  for (const [source, destination] of copies) {
    const target = join(folder, destination);
    await mkdir(dirname(target), {recursive: true});
    await copyFile(join(root, source), target);
  }

  const styles = new Map(await Promise.all(['tokens', 'learning', 'print'].map(async name => [
    name, await readFile(join(root, 'learning/styles', name + '.css'), 'utf8')
  ])));
  const startTemplate = await readFile(join(root, 'scripts/release-start.html'), 'utf8');
  const tokenMarker = '/* LEARNING_TOKENS */';
  if (!startTemplate.includes(tokenMarker)) throw new Error('Missing launch page token marker.');
  await writeFile(join(folder, 'START HERE.html'), startTemplate.replace(tokenMarker, () => styles.get('tokens')));
  const guide = await releaseGuide(styles);
  await writeFile(join(folder, 'Facilitator/guide.html'), guide);

  // Chrome prints local file links as absolute URLs. Keep the labels in the printable
  // guide and provide working resource links in the standalone HTML version.
  const printableGuide = guide.replace(/<a href="([^"]+)">([\s\S]*?)<\/a>/g, (link, href, label) =>
    href.startsWith('#') ? link : '<span style="text-decoration: underline">' + label + '</span>'
  );
  const printSource = join(stage, 'guide-print.html');
  await writeFile(printSource, printableGuide);
  await printPdfs(await browserPath(), [{
    source: pathToFileURL(printSource),
    output: join(folder, 'Facilitator/guide.pdf')
  }]);

  for (const name of ['START HERE.html', 'Presentation/keeping-the-world-moving.html', 'Simulator/can-you-deliver.html', 'Facilitator/guide.html']) {
    await verifyHtml(folder, name);
  }

  const zip = join(stage, archiveName);
  if (process.platform === 'win32') {
    execFileSync('tar.exe', ['-a', '-cf', zip, '-C', stage, packageName], {stdio: 'inherit', windowsHide: true});
  } else {
    execFileSync('zip', ['-q', '-r', zip, packageName], {cwd: stage, stdio: 'inherit'});
  }
}

async function publish(stage) {
  // Save the previous outputs within the checked staging directory until both replacements succeed.
  const previous = [];
  const installed = [];
  try {
    for (const name of [packageName, archiveName]) {
      const target = join(releaseRoot, name);
      if (await exists(target)) {
        await checkedPath(target, releaseRoot);
        const backup = join(stage, 'previous-' + name);
        await rename(target, backup);
        previous.push({target, backup});
      }
    }
    for (const name of [packageName, archiveName]) {
      const source = join(stage, name);
      const target = join(releaseRoot, name);
      await checkedPath(source, stage);
      await rename(source, target);
      installed.push({source, target});
    }
  } catch (error) {
    try {
      for (const {source, target} of installed.reverse()) {
        await checkedPath(target, releaseRoot);
        await rename(target, source);
      }
      for (const {target, backup} of previous.reverse()) {
        await checkedPath(backup, stage);
        await rename(backup, target);
      }
    } catch (rollbackError) {
      throw new AggregateError([error, rollbackError], 'Release replacement failed. Previous outputs may be in ' + stage);
    }
    throw error;
  }
}

execFileSync(process.execPath, ['scripts/build.mjs'], {cwd: root, stdio: 'inherit'});
execFileSync(process.execPath, ['learning/scripts/build-pdfs.mjs'], {cwd: root, stdio: 'inherit'});

await mkdir(releaseRoot, {recursive: true});
await checkedPath(releaseRoot, root);
const stage = await mkdtemp(join(releaseRoot, '.build-'));
let keepStage = false;
try {
  await checkedPath(stage, releaseRoot);
  await assemble(stage);
  await publish(stage);
  console.log('Built release/' + packageName + ' and release/' + archiveName);
} catch (error) {
  keepStage = error instanceof AggregateError;
  throw error;
} finally {
  if (!keepStage) {
    await checkedPath(stage, releaseRoot);
    await rm(stage, {recursive: true, force: true});
  }
}
