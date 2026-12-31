// Link check for the generated package (no dependencies):  node src/check.mjs
// Every href and src must point at a file that exists, every #anchor must exist on its page,
// and nothing may be loaded from the internet, so the package works offline from a folder.
// A link that a reader can follow to another website (the sources of the presentation) is allowed, and listed.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const pages = [
  ...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')),
  ...fs.readdirSync(path.join(ROOT, 'prototype')).filter(f => f.endsWith('.html')).map(f => 'prototype/' + f),
];
const styles = fs.readdirSync(path.join(ROOT, 'assets/css')).filter(f => f.endsWith('.css')).map(f => 'assets/css/' + f);

const html = Object.fromEntries(pages.map(p => [p, fs.readFileSync(path.join(ROOT, p), 'utf8')]));
const ids = Object.fromEntries(pages.map(p => [p, new Set([...html[p].matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');

const problems = [];
const outside = new Map();   // address of another website -> pages that link to it
let links = 0, anchors = 0;

for (const page of pages) {
  // Duplicate ids make anchors ambiguous.
  const seen = new Set();
  for (const m of html[page].matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(m[1])) problems.push(`${page}: id "${m[1]}" is used more than once`);
    seen.add(m[1]);
  }
  for (const [, tag, attr, value] of html[page].matchAll(/<([a-zA-Z][\w-]*)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
    const raw = decode(value);
    if (!raw) { problems.push(`${page}: empty ${attr}`); continue; }
    if (/^(data:|mailto:|tel:)/.test(raw)) continue;
    if (/^(https?:)?\/\//.test(raw)) {
      // Following a link is the reader's choice. A style sheet, script, image or font from another website is not.
      if (tag.toLowerCase() === 'a' && attr === 'href') outside.set(raw, [...(outside.get(raw) || []), page]);
      else problems.push(`${page}: <${tag}> loads ${raw} from the internet`);
      continue;
    }
    links++;
    const [beforeHash, hash = ''] = raw.split('#');
    const file = beforeHash.split('?')[0];
    const target = file ? path.posix.normalize(path.posix.join(path.posix.dirname(page), file)) : page;
    if (target.startsWith('..')) { problems.push(`${page}: ${raw} points outside the package`); continue; }
    if (!fs.existsSync(path.join(ROOT, target))) { problems.push(`${page}: ${raw} (file not found: ${target})`); continue; }
    if (hash) {
      anchors++;
      if (!ids[target]) { if (target.endsWith('.html')) problems.push(`${page}: ${raw} (cannot check the anchor)`); continue; }
      if (!ids[target].has(hash)) problems.push(`${page}: ${raw} (no element with id "${hash}" on ${target})`);
    }
  }
}

for (const css of styles) {
  const text = fs.readFileSync(path.join(ROOT, css), 'utf8');
  for (const m of text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const raw = m[1];
    if (raw.startsWith('data:')) continue;
    if (/^(https?:)?\/\//.test(raw)) { problems.push(`${css}: url(${raw}) is loaded from the internet`); continue; }
    links++;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(css), raw.split(/[?#]/)[0]));
    if (!fs.existsSync(path.join(ROOT, target))) problems.push(`${css}: url(${raw}) (file not found: ${target})`);
  }
}

console.log(`Checked ${pages.length} pages and ${styles.length} style sheets: ${links} links, ${anchors} of them to an anchor.`);
if (!problems.some(p => p.includes('from the internet'))) console.log('Nothing is loaded from the internet.');
if (outside.size) {
  const from = [...new Set([...outside.values()].flat())];
  console.log(`${outside.size} links lead to other websites, from ${from.join(', ')}.`);
  if (process.argv.includes('--links')) for (const url of outside.keys()) console.log('  ' + url);
}
if (problems.length) {
  console.log(`\n${problems.length} problem${problems.length === 1 ? '' : 's'}:`);
  for (const p of problems) console.log('  ' + p);
  process.exit(1);
}
console.log('No broken links.');
