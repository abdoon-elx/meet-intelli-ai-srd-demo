// Builds every static page of the package.
//   node src/build.mjs            write all pages
//   node src/build.mjs --partial  skip screens or pages that are not written yet (used while developing)
import fs from 'node:fs';
import path from 'node:path';
import { screens } from './data.mjs';
import { protoPage } from './lib.mjs';

const SRC = import.meta.dirname;
const ROOT = path.resolve(SRC, '..');
const partial = process.argv.includes('--partial');

const out = [];

// ---- prototype screens
const renderers = {};
for (const f of fs.readdirSync(path.join(SRC, 'screens')).filter(f => f.endsWith('.mjs')).sort()) {
  Object.assign(renderers, (await import(`./screens/${f}`)).default);
}
for (const s of screens) {
  const render = renderers[s.id];
  if (!render) {
    if (partial) { console.warn(`  (skipped screen ${s.n} ${s.id}: not written yet)`); continue; }
    throw new Error(`No renderer for screen "${s.id}"`);
  }
  out.push(protoPage(s.id, render()));
}
for (const id of Object.keys(renderers)) if (!screens.find(s => s.id === id)) throw new Error(`Renderer "${id}" is not in the screen registry`);

// ---- documents
for (const name of ['index', 'srd', 'architecture', 'wireframes', 'presentation']) {
  const f = path.join(SRC, 'pages', `${name}.mjs`);
  if (!fs.existsSync(f)) {
    if (partial) { console.warn(`  (skipped page ${name}: not written yet)`); continue; }
    throw new Error(`Missing page module ${name}`);
  }
  const page = (await import(`./pages/${name}.mjs`)).default();
  out.push(...(Array.isArray(page) ? page : [page]));
}

// ---- line breaks: a date such as "Thu 17 Dec 2026", "Phase 1" and the words "no-training terms" always stay on one line
const MONTH = 'Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?';
const DATE = new RegExp(`\\b(?:(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) )?\\d{1,2} (?:${MONTH})\\b(?: \\d{4}\\b)?`, 'g');
const keepTogether = html => html.split(/(<(script|style|title)\b[\s\S]*?<\/\2>)/).filter((part, i) => i % 3 !== 2)
  .map((part, i) => i % 2 ? part : part.replace(/>[^<]+</g, text => text
    .replace(DATE, date => date.replaceAll(' ', '&nbsp;'))
    .replace(/\bPhase (\d)/g, 'Phase&nbsp;$1')
    .replaceAll('no-training terms', '<span class="nb">no-training terms</span>'))).join('');

for (const { file, html } of out) {
  const abs = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, keepTogether(html));
}
console.log(`Built ${out.length} pages (${out.filter(p => p.file.startsWith('prototype/')).length} screens).`);
