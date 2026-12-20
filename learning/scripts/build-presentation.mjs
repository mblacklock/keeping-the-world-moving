import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {extname} from 'node:path';

const source = new URL('../presentation/index.html', import.meta.url);
const output = new URL('../output/presentation/keeping-the-world-moving.html', import.meta.url);
const imageTypes = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.gif': 'image/gif'
};

async function imageDataUrl(path) {
  const url = new URL(path, source);
  const mime = imageTypes[extname(url.pathname).toLowerCase()];
  if (url.protocol !== 'file:' || !mime) {
    throw new Error(`Unsupported presentation image: ${path}`);
  }
  return `data:${mime};base64,${(await readFile(url)).toString('base64')}`;
}

const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export async function writeStandalonePresentation() {
  const [template, tokens, styles, script, credits] = await Promise.all([
    readFile(source, 'utf8'),
    readFile(new URL('../styles/tokens.css', source), 'utf8'),
    readFile(new URL('deck.css', source), 'utf8'),
    readFile(new URL('deck.js', source), 'utf8'),
    readFile(new URL('ASSETS.md', source), 'utf8')
  ]);
  const imagePaths = [...new Set([...template.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]))];
  const images = new Map(await Promise.all(imagePaths.map(async path => [path, await imageDataUrl(path)])));

  // Keep the source filename available for the original CSS crop selectors.
  const embeddedStyles = styles.replaceAll('[src$', '[data-source$');
  const creditsDialog = `
  <dialog id="presentation-credits" aria-labelledby="credits-title">
    <form method="dialog"><button autofocus>Close</button></form>
    <h2 id="credits-title">Presentation asset register</h2>
    <pre>${escapeHtml(credits)}</pre>
  </dialog>
  <script>
    ${script.replace(/<\/script/gi, '<\\/script')}
    const creditsDialog = document.querySelector('#presentation-credits');
    document.querySelector('a[href="#presentation-credits"]').addEventListener('click', event => {
      event.preventDefault();
      creditsDialog.showModal();
    });
    creditsDialog.addEventListener('keydown', event => event.stopPropagation());
  </script>`;

  const standalone = template
    .replace('<link rel="stylesheet" href="../styles/tokens.css">', () => `<style>\n${tokens}\n</style>`)
    .replace('<link rel="stylesheet" href="deck.css">', () => `<style>\n${embeddedStyles}
      #presentation-credits { width: min(75rem, 90vw); max-height: 85vh; color: var(--ink); background: var(--paper); border: 1px solid var(--rule); border-radius: var(--radius); padding: 1.25rem; font: 1rem/1.5 var(--font); }
      #presentation-credits::backdrop { background: rgb(0 0 0 / .65); }
      #presentation-credits form { float: right; }
      #presentation-credits button { font: inherit; padding: .3rem .7rem; }
      #presentation-credits h2 { margin: 0 5rem 1rem 0; }
      #presentation-credits pre { font: inherit; white-space: pre-wrap; overflow-wrap: anywhere; }
      @media print { #presentation-credits { display: none !important; } }
    </style>`)
    .replace(/^[ \t]*<script defer src="deck.js"><\/script>\r?\n/m, '')
    .replace(/(<img\b[^>]*?)\bsrc="([^"]+)"/g, (_, start, path) => `${start}data-source="${path}" src="${images.get(path)}"`)
    .replace('href="ASSETS.md"', 'href="#presentation-credits"')
    .replace('</body>', () => `${creditsDialog}\n</body>`);

  if (/<(?:script|link)\b[^>]*(?:src|href)=|<img\b[^>]*\ssrc="(?!data:)|\bsrcset=|@import\s|url\(/i.test(standalone)) {
    throw new Error('The standalone presentation contains an unembedded dependency.');
  }

  await mkdir(new URL('.', output), {recursive: true});
  await writeFile(output, standalone);
  console.log('Built learning/output/presentation/keeping-the-world-moving.html');
  return output;
}
