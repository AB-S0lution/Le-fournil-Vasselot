// Writes the rendered page into dist/index.html so visitors without JavaScript
// and search engines get the full content.
import { readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const page = new URL('dist/index.html', root);
const placeholder = '<div id="root"></div>';

const { render } = await import(new URL('dist-ssr/entry-server.js', root));
const template = await readFile(page, 'utf8');
if (!template.includes(placeholder)) throw new Error('dist/index.html has no empty #root to fill');

const html = render();
await writeFile(page, template.replace(placeholder, () => `<div id="root">${html}</div>`));
await rm(new URL('dist-ssr/', root), { recursive: true });
console.log(`Pre-rendered index.html (${Math.round(html.length / 1024)} kB of markup)`);
