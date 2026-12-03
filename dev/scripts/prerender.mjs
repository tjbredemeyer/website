import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverOut = path.join(root, 'dist-server');

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

await build({
  root,
  configFile: path.join(root, 'vite.config.js'),
});

await build({
  root,
  configFile: path.join(root, 'vite.config.js'),
  build: {
    ssr: path.join(root, 'src/entry-server.jsx'),
    outDir: serverOut,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        format: 'es',
        entryFileNames: 'entry-server.mjs',
      },
    },
  },
});

try {
  const serverEntry = path.join(serverOut, 'entry-server.mjs');
  const mod = await import(pathToFileURL(serverEntry).href);
  if (typeof mod.render !== 'function') {
    throw new Error('SSR bundle did not export render()');
  }

  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  if (!template.includes('__PAGE_TITLE__') || !template.includes('__APP_HTML__')) {
    throw new Error('Built index.html is missing prerender tokens');
  }

  const { pages } = await import(pathToFileURL(path.join(root, 'src/content.js')).href);

  for (const page of Object.values(pages)) {
    const rendered = mod.render(page.path);
    const html = template
      .replaceAll('__PAGE_TITLE__', escapeText(rendered.title))
      .replaceAll('__PAGE_HEAD__', rendered.head)
      .replaceAll('<div id="root">__APP_HTML__</div>', `<div id="root" data-prerender="1">${rendered.html}</div>`);

    if (html.includes('__PAGE_') || html.includes('__APP_HTML__')) {
      throw new Error(`Unreplaced token in ${page.path}`);
    }
    if (!html.includes('<h1')) {
      throw new Error(`No h1 rendered for ${page.path}`);
    }

    const dir = page.path === '/' ? dist : path.join(dist, page.path.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    console.log(`prerendered ${page.path}`);
  }
} finally {
  fs.rmSync(serverOut, { recursive: true, force: true });
}
