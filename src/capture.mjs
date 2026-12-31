// Headless Chrome helper (no dependencies): screenshots of the screens and the SRD PDF.
//   node src/capture.mjs thumbs                 screen images for the deck and the wireframe board
//   node src/capture.mjs pdf                    docs/MeetIntelli-AI-SRD.pdf from srd.html
//   node src/capture.mjs deck                   docs/MeetIntelli-AI-presentation.pdf from presentation.html
//   node src/capture.mjs shot <page> <out.jpg> [width] [height] [full]   one screenshot (for checking a page)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { screens, meta } from './data.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = process.env.CHROME_BIN || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
  .find(b => (process.env.PATH || '').split(':').some(d => fs.existsSync(path.join(d, b))));

class Browser {
  static async launch() {
    if (!CHROME) throw new Error('Chrome not found. Set CHROME_BIN to a Chrome or Chromium binary.');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'meetintelli-chrome-'));
    const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run',
      '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none',
      '--disable-background-networking', '--disable-component-update', '--disable-sync', '--disable-extensions', 'about:blank'],
      { stdio: ['ignore', 'ignore', 'pipe'] });
    const wsUrl = await new Promise((resolve, reject) => {
      let buf = '';
      const timer = setTimeout(() => reject(new Error('Chrome did not start: ' + buf.slice(-400))), 20000);
      proc.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) { clearTimeout(timer); resolve(m[1]); } });
      proc.on('exit', code => { clearTimeout(timer); reject(new Error(`Chrome exited (${code}): ${buf.slice(-400)}`)); });
    });
    const ws = await new Promise((resolve, reject) => {
      const s = new WebSocket(wsUrl);
      s.addEventListener('open', () => resolve(s));
      s.addEventListener('error', () => reject(new Error('Could not connect to Chrome')));
    });
    const b = new Browser(proc, ws, dir);
    const { targetId } = await b.send('Target.createTarget', { url: 'about:blank' });
    b.session = (await b.send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
    await b.page('Page.enable');
    await b.page('Runtime.enable');
    return b;
  }
  constructor(proc, ws, dir) {
    this.proc = proc; this.ws = ws; this.dir = dir; this.id = 0; this.pending = new Map(); this.waiters = [];
    ws.addEventListener('message', e => {
      const m = JSON.parse(e.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id); this.pending.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      } else {
        this.waiters = this.waiters.filter(w => { if (w.test(m)) { w.resolve(m); return false; } return true; });
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify({ id, method, params, sessionId })); });
  }
  page(method, params = {}) { return this.send(method, params, this.session); }
  waitFor(test, ms = 20000) {
    let entry, timer;
    const drop = () => { clearTimeout(timer); this.waiters = this.waiters.filter(w => w !== entry); };
    const p = new Promise((resolve, reject) => {
      timer = setTimeout(() => { drop(); reject(new Error('Timed out waiting for the page')); }, ms);
      entry = { test, resolve: m => { clearTimeout(timer); resolve(m); } };
      this.waiters.push(entry);
    });
    p.cancel = drop;
    return p;
  }
  async goto(url) {
    const loaded = this.waitFor(m => m.method === 'Page.loadEventFired' && m.sessionId === this.session);
    const nav = await this.page('Page.navigate', { url });
    if (nav.errorText) { loaded.cancel(); throw new Error(`Could not open ${url}: ${nav.errorText}`); }
    // No loaderId means the page stayed the same and only the #anchor changed, so there is no load event to wait for.
    if (nav.loaderId) await loaded; else loaded.cancel();
    // Wait for web fonts and images, then two frames so layout has settled.
    // Lazy images below the fold would never load in a headless page, so load them now. Give up waiting after 15 seconds.
    await this.page('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(function(){
        document.querySelectorAll('img[loading="lazy"]').forEach(function(i){ i.loading = 'eager'; });
        var ready = Promise.all([document.fonts.ready].concat([].slice.call(document.images).map(function(i){ return i.complete ? 0 : new Promise(function(r){ i.onload = i.onerror = r; }); })));
        return Promise.race([ready, new Promise(function(r){ setTimeout(r, 15000); })])
          .then(function(){ return Promise.race([new Promise(function(r){ requestAnimationFrame(function(){ requestAnimationFrame(r); }); }), new Promise(function(r){ setTimeout(r, 400); })]); })
          .then(function(){ return true; });
      })()`,
    });
  }
  async evaluate(expression) {
    const r = await this.page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('Page script failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  }
  async screenshot(file, { width = 1440, height = 900, scale = 1, full = false, format, quality = 84 } = {}) {
    await this.page('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    // The clip is measured from the top of the document, so a page opened at an #anchor needs its scroll position.
    const view = await this.page('Page.getLayoutMetrics');
    const h = full ? Math.ceil(view.cssContentSize.height) : height;
    const y = full ? 0 : view.cssVisualViewport.pageY;
    format = format || (file.endsWith('.png') ? 'png' : file.endsWith('.webp') ? 'webp' : 'jpeg');
    const take = async () => (await this.page('Page.captureScreenshot', {
      format, ...(format === 'png' ? {} : { quality }), captureBeyondViewport: full,
      clip: { x: 0, y, width, height: h, scale },
    })).data;
    let data = await take();
    // A resized picture can be taken before Chrome has redrawn the page at that size. Repeat until two in a row are the same.
    for (let tries = 0; scale !== 1 && tries < 8; tries++) {
      const again = await take();
      if (again === data) break;
      data = again;
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
  }
  async close() {
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms).unref());
    const exited = new Promise(resolve => {
      if (this.proc.exitCode !== null || this.proc.signalCode !== null) resolve();
      else this.proc.once('exit', resolve);
    });
    try { await Promise.race([this.send('Browser.close'), wait(3000)]); } catch { /* already gone */ }
    try { this.ws.close(); } catch { /* ignore */ }
    // Chrome keeps writing to its profile folder while it shuts down, so wait for it to exit before removing the folder.
    await Promise.race([exited, wait(5000)]);
    this.proc.kill();
    try { fs.rmSync(this.dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* ignore */ }
  }
}

// "page.html?query#anchor" -> file URL (query and anchor are optional).
const fileUrl = (rel, query = '') => {
  const [file, hash = ''] = rel.split('#');
  return pathToFileURL(path.join(ROOT, file)).href + query + (hash ? '#' + hash : '');
};
const splitSpec = target => {
  const [beforeHash, hash = ''] = target.split('#');
  const [rel, query = ''] = beforeHash.split('?');
  return [rel + (hash ? '#' + hash : ''), query];
};

async function thumbs(b) {
  const dir = path.join(ROOT, 'assets/img/screens');
  fs.mkdirSync(dir, { recursive: true });
  // Four browsers work side by side, each taking the next screen that is left.
  const queue = [...screens];
  const work = async br => {
    for (let s; (s = queue.shift());) {
      await br.goto(fileUrl(s.file, '?capture=1'));
      await br.screenshot(path.join(dir, `${s.id}.webp`), { quality: 82 });
      await br.goto(fileUrl(s.file, '?view=wire&capture=1'));
      await br.screenshot(path.join(dir, `${s.id}-wire.webp`), { scale: 0.5, quality: 80 });
    }
  };
  const helpers = await Promise.all([1, 2, 3].map(() => Browser.launch()));
  try {
    await Promise.all([b, ...helpers].map(work));
  } finally {
    await Promise.all(helpers.map(h => h.close()));
  }
  console.log(`Captured ${screens.length} screens (prototype view and wireframe view).`);
}

async function pdf(b) {
  // Header and footer of every page. They are page-margin boxes in CSS, because Chrome's own header and footer cannot use the fonts of the package.
  const small = 'font:400 7.5pt/1.4 "Hanken Grotesk",Arial,sans-serif;color:#333;vertical-align:top;padding-top:.45in';
  const running = `@page{size:A4;margin:.98in .71in .94in;
    @top-left{content:"";width:3in;background:url(assets/img/echologyx-logo.jpg) no-repeat 0 .213in / auto 3.4mm}
    @bottom-left{content:"Strictly Confidential\\A \\A9  2026 MeetIntelli AI. All rights reserved.";white-space:pre;text-align:left;${small}}
    @bottom-center{content:"${meta.companyLegal}";${small}}
    @bottom-right{content:"Page | " counter(page);text-align:right;font-variant-numeric:tabular-nums;${small}}}`;
  const opts = {
    printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false,
    paperWidth: 8.27, paperHeight: 11.69, marginTop: 0.98, marginBottom: 0.94, marginLeft: 0.71, marginRight: 0.71,
  };
  const out = path.join(ROOT, meta.srdPdf);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await b.goto(fileUrl('srd.html'));
  await b.page('Emulation.setEmulatedMedia', { media: 'print' });
  await b.evaluate(`(function(){var s=document.createElement('style');s.textContent=${JSON.stringify(running)};document.head.appendChild(s);return document.fonts.ready.then(function(){return true;});})()`);
  // Links to other pages would be written into the PDF as absolute file paths of this computer.
  // Keep only the links that stay inside the document (the contents list).
  await b.evaluate(`(function(){document.querySelectorAll('a[href]').forEach(function(a){if(a.getAttribute('href').charAt(0)!=='#')a.removeAttribute('href');});return true;})()`);

  // Pass 1: find the page each section starts on. Pass 2: write those numbers into the contents list.
  const render = async () => Buffer.from((await b.page('Page.printToPDF', opts)).data, 'base64');
  let buf = await render();
  const tmp = path.join(os.tmpdir(), `meetintelli-srd-${process.pid}.pdf`);
  fs.writeFileSync(tmp, buf);
  const { execFileSync } = await import('node:child_process');
  const pages = +execFileSync('pdfinfo', [tmp]).toString().match(/Pages:\s+(\d+)/)[1];
  const heads = await b.evaluate(`[...document.querySelectorAll('[data-toc]')].map(h => ({ id: h.id, text: h.getAttribute('data-toc') }))`);
  const pageOf = {};
  for (let p = 1; p <= pages; p++) {
    const text = execFileSync('pdftotext', ['-f', String(p), '-l', String(p), '-layout', tmp, '-']).toString().replace(/\s+/g, ' ');
    for (const h of heads) if (!pageOf[h.id] && p > 2 && text.includes(h.text)) pageOf[h.id] = p;
  }
  fs.rmSync(tmp, { force: true });
  const missing = heads.filter(h => !pageOf[h.id]).map(h => h.text);
  if (missing.length) console.warn('  Contents: no page found for', missing.join(' | '));
  await b.evaluate(`(function(m){document.querySelectorAll('[data-toc-page]').forEach(function(e){var p=m[e.getAttribute('data-toc-page')];if(p)e.textContent=p;});return true;})(${JSON.stringify(pageOf)})`);
  buf = await render();
  fs.writeFileSync(out, buf);
  console.log(`Wrote ${meta.srdPdf} (${pages} pages, ${(buf.length / 1024).toFixed(0)} KB).`);
}

// The slides as a PDF, one slide per page (the deck's own print layout sets the page size).
async function deck(b) {
  const out = path.join(ROOT, meta.deckPdf);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await b.goto(fileUrl('presentation.html'));
  await b.page('Emulation.setEmulatedMedia', { media: 'print' });
  // Links to other pages of the package would be written as file paths of this computer. In the PDF they lead to the public demo instead,
  // so a reader can still open the wireframes and the prototype. Links between the slides and links to the sources stay as they are.
  await b.evaluate(`(function(site){document.title=${JSON.stringify('Presentation | ' + meta.product)};document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(h.charAt(0)!=='#'&&!/^https?:/.test(h))a.href=new URL(h,site).href;});return true;})(${JSON.stringify(meta.site)})`);
  const { data } = await b.page('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
  const buf = Buffer.from(data, 'base64');
  fs.writeFileSync(out, buf);
  const { execFileSync } = await import('node:child_process');
  const pages = +execFileSync('pdfinfo', [out]).toString().match(/Pages:\s+(\d+)/)[1];
  console.log(`Wrote ${meta.deckPdf} (${pages} pages, ${(buf.length / 1024).toFixed(0)} KB).`);
}

const [cmd, ...args] = process.argv.slice(2);
const b = await Browser.launch();
try {
  if (cmd === 'thumbs') await thumbs(b);
  else if (cmd === 'pdf') await pdf(b);
  else if (cmd === 'deck') await deck(b);
  else if (cmd === 'shot') {
    const [page, out, w = '1440', h = '900', full] = args;
    if (!page || !out) throw new Error('Usage: node src/capture.mjs shot <page> <out.jpg> [width] [height] [full]');
    const [rel, query] = splitSpec(page);
    await b.goto(fileUrl(rel, query ? '?' + query : ''));
    await b.screenshot(path.resolve(out), { width: +w, height: +h, full: full === 'full' });
    console.log('Wrote', out);
  } else if (cmd === 'review') {
    // review <outDir> <page[?query][@WIDTHxHEIGHT|@WIDTHxfull]>...  several checking screenshots in one browser session
    const [outDir, ...pages] = args;
    for (const spec of pages) {
      const [target, size = '1440x900'] = spec.split('@');
      const [w, h] = size.split('x');
      const [rel, query] = splitSpec(target);
      // Set the width first: a page opened at an #anchor scrolls once, when it loads.
      await b.page('Emulation.setDeviceMetricsOverride', { width: +w, height: h === 'full' ? 900 : +h, deviceScaleFactor: 1, mobile: false });
      await b.goto(fileUrl(rel, query ? '?' + query : ''));
      const name = rel.replace(/\//g, '_').replace(/\.html/, '').replace('#', '-at-') + (query ? '_' + query.replace(/[^a-z0-9]+/gi, '-') : '') + (size === '1440x900' ? '' : '_' + size) + '.jpg';
      await b.screenshot(path.join(path.resolve(outDir), name), { width: +w, height: h === 'full' ? 900 : +h, full: h === 'full' });
      console.log('  ', name);
    }
  } else if (cmd === 'crop') {
    // crop <page[?query]> <out.png> <x> <y> <w> <h> [scale] [viewportWidth]  enlarged detail, for checking type and spacing
    const [page, out, x, y, w, h, scale = '3', vw = '1440'] = args;
    const [rel, query] = splitSpec(page);
    await b.page('Emulation.setDeviceMetricsOverride', { width: +vw, height: 900, deviceScaleFactor: 1, mobile: false });
    await b.goto(fileUrl(rel, query ? '?' + query : ''));
    const { data } = await b.page('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: +x, y: +y, width: +w, height: +h, scale: +scale } });
    fs.writeFileSync(path.resolve(out), Buffer.from(data, 'base64'));
    console.log('Wrote', out);
  } else throw new Error('Usage: node src/capture.mjs thumbs | pdf | deck | review <outDir> <pages...> | shot <page> <out.jpg> [width] [height] [full]');
} finally {
  await b.close();
}
