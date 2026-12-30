// Shared building blocks: icons, small components, and the three page shells
// (document page, prototype screen, deck).
import { meta, screens, screenById, featureById } from './data.mjs';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- Icons (24px grid, drawn for this project)
const ICONS = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  video: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10.5l6-3.5v10l-6-3.5z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  list: '<path d="M4 6.5l1.5 1.5L8 5.5M4 12.5l1.5 1.5L8 11.5M4 18.5l1.5 1.5L8 17.5M11.5 7H20M11.5 13H20M11.5 19H20"/>',
  chat: '<path d="M4 5h16v11H10l-6 4z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20.5a2 2 0 0 0 4 0"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M6 12h12"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  compare: '<path d="M7 4v12a3 3 0 0 0 3 3h3M17 20V8a3 3 0 0 0-3-3h-3"/><path d="M4 7l3-3 3 3M20 17l-3 3-3-3"/>',
  ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 7v2M14 11v2M14 15v2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7.5l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  money: '<path d="M12 3v18M16.5 7.5C16.5 5.8 14.5 4.5 12 4.5S7.5 5.8 7.5 7.5 9.5 10.5 12 10.5s4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3"/>',
  flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
  note: '<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  screen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
};
export const icon = (name, cls = '') => {
  const d = ICONS[name];
  if (!d) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="ico${name === 'play' ? ' ico-fill' : ''}${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
};

// ---------------------------------------------------------------- Small components
const PILL_ICON = { ok: 'check', wait: 'clock', bad: 'alert', info: 'info', mute: 'minus' };
export const pill = (kind, label) => kind === 'live'
  ? `<span class="pill pill-live">${label}</span>`
  : `<span class="pill${kind === 'mute' ? '' : ' pill-' + kind}">${icon(PILL_ICON[kind])}${label}</span>`;

export const ts = (time, href) => href ? `<a class="ts" href="${href}" title="Open the transcript at ${time}">${time}</a>` : `<span class="ts">${time}</span>`;

/** A quote of spoken words. Put <mark> around the words that are the evidence. */
export const say = (text, who, time, href, extra = '') =>
  `<figure class="say"><blockquote>“${text}”</blockquote><figcaption><span class="who">${who}</span>${time ? ts(time, href) : ''}${extra}</figcaption></figure>`;

export const tag = (label, cls = '') => `<span class="tag${cls ? ' ' + cls : ''}">${label}</span>`;
export const aiTag = (label = 'AI draft') => `<span class="tag tag-ai">${label}</span>`;
export const pin = n => `<b class="pin" title="Note ${n}">${n}</b>`;
export const pinAbs = n => `<b class="pin pin-abs" title="Note ${n}">${n}</b>`;
export const box = (on = true) => `<span class="box${on ? ' is-on' : ''}">${icon('check')}</span>`;
export const radio = (on = false) => `<span class="radio${on ? ' is-on' : ''}"></span>`;
export const toggle = (on = true) => `<span class="toggle${on ? ' is-on' : ''}"></span>`;
export const btn = (label, href, cls = '', ico = '') => `<a class="btn${cls ? ' ' + cls : ''}" href="${href}">${ico ? icon(ico) : ''}${label}</a>`;

/** Delivery stage of a screen or feature: one, two or three filled bars. */
export const stageMark = (n, label = true) =>
  `<span class="stage-mark" data-n="${n}" title="Delivery stage ${n}"><span class="stage-bars"><i></i><i></i><i></i></span>${label ? `Stage ${n}` : `<span class="vh">Stage ${n}</span>`}</span>`;

export const featChip = (fid, root = '') => {
  const f = featureById[fid];
  if (!f) throw new Error(`Unknown feature ${fid}`);
  return `<a class="fchip" href="${root}srd.html#${fid.toLowerCase()}" title="${esc(f.name)}">${fid}</a>`;
};

// ---------------------------------------------------------------- People (sample data)
export const HP = 'Harbor &amp; Pine';
export const PEOPLE = {
  farhana: { name: 'Farhana Rahman', role: 'Project manager' },
  abdoon: { name: 'Abdoon Nur', role: 'Senior software engineer' },
  tanvir: { name: 'Tanvir Ahmed', role: 'Frontend developer' },
  nusrat: { name: 'Nusrat Jahan', role: 'UX designer' },
  imran: { name: 'Imran Hossain', role: 'Account director' },
  rafiq: { name: 'Rafiq Islam', role: 'QA engineer' },
  mahmud: { name: 'Mahmud Karim', role: 'Project manager' },
  tom: { name: 'Tom', role: 'Stakeholder', org: 'Stakeholder', client: true },
  sarah: { name: 'Sarah Bennett', role: `Head of E-commerce, ${HP}`, org: HP, client: true },
  daniel: { name: 'Daniel Reid', role: `Marketing manager, ${HP}`, org: HP, client: true },
  laura: { name: 'Laura Meyer', role: 'Operations director, Tidewater Coffee', org: 'Tidewater Coffee', client: true },
  emma: { name: 'Emma Clarke', role: 'Growth lead, Bloomwell', org: 'Bloomwell', client: true },
};
const initials = name => name.replace(/&amp;/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
export const av = (key, size = '') => {
  const p = PEOPLE[key];
  if (!p) throw new Error(`Unknown person ${key}`);
  return `<span class="avatar${p.client ? ' avatar-client' : ''}${size ? ' avatar-' + size : ''}" title="${esc(p.name)}">${initials(p.name)}</span>`;
};
export const person = (key, { role = false, size = '' } = {}) => {
  const p = PEOPLE[key];
  return `<span class="person">${av(key, size)}<span class="person-name">${p.name}${role ? `<span class="person-role">${p.role}</span>` : ''}</span></span>`;
};
export const nameOf = key => PEOPLE[key].name;
export const avatars = keys => `<span class="avatars">${keys.map(k => av(k)).join('')}</span>`;

// ---------------------------------------------------------------- Waveform (decorative, seeded so builds are stable)
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const wave = (bars, seed, played = 0, keys = []) => {
  const r = rng(seed); let h = 50; const out = [];
  for (let i = 0; i < bars; i++) {
    h = Math.max(14, Math.min(100, h + (r() - 0.5) * 60));
    const cls = keys.includes(i) ? 'is-key' : (i / bars < played ? 'is-played' : '');
    out.push(`<i${cls ? ` class="${cls}"` : ''} style="height:${Math.round(h)}%"></i>`);
  }
  return `<span class="wave" aria-hidden="true">${out.join('')}</span>`;
};

// ---------------------------------------------------------------- Page chrome
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23FFE766'/%3E%3Cpath d='M8 17l5.5 5.5L24 10' fill='none' stroke='%2314213D' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

export function htmlDoc({ title, root = '', css = [], body, bodyClass = '', headExtra = '', scripts = [], description = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(description || meta.promise)}">
<meta name="robots" content="noindex">
<link rel="icon" href="${FAVICON}">
<link rel="stylesheet" href="${root}assets/css/base.css">
${css.map(c => `<link rel="stylesheet" href="${root}assets/css/${c}">`).join('\n')}
${headExtra}</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${body}
${scripts.map(s => `<script src="${root}assets/js/${s}"></script>`).join('\n')}
</body>
</html>
`;
}

export const logoMark = () => `<span class="logo-mark">${icon('check')}</span>`;

// ---------------------------------------------------------------- Document pages (landing, SRD, architecture, wireframe board)
export const DOC_NAV = [
  ['presentation', 'Presentation', 'presentation.html'],
  ['srd', 'SRD', 'srd.html'],
  ['architecture', 'Architecture', 'architecture.html'],
  ['wireframes', 'Wireframes', 'wireframes.html'],
];

export function docPage({ file, title, active = '', body, bodyClass = '', description = '' }) {
  const nav = DOC_NAV.map(([id, label, href]) => `<a href="${href}"${id === active ? ' class="is-active" aria-current="page"' : ''}>${label}</a>`).join('');
  const html = `<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <a class="brand" href="index.html">${logoMark()}<span>MeetIntelli AI</span></a>
  <nav class="site-nav" aria-label="Documents">
    <a href="index.html"${active === 'home' ? ' class="is-active" aria-current="page"' : ''}>Sitemap</a>${nav}
  </nav>
  <a class="btn btn-primary btn-s site-cta" href="prototype/sign-in.html">Open prototype</a>
</header>
<main id="main">
${body}
</main>
<footer class="site-foot">
  <img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37">
  <p>Strictly confidential. ${meta.companyLegal}. Version ${meta.version}, ${meta.date}.</p>
  <p>Names, clients and figures inside the screens are sample data.</p>
</footer>`;
  return { file, html: htmlDoc({ title: `${title} | MeetIntelli AI`, css: ['site.css'], body: html, bodyClass: `doc ${bodyClass}`.trim(), description }) };
}

// ---------------------------------------------------------------- Prototype screens
const NAV_MAIN = [
  ['home', 'Home', 'home', 'home.html'],
  ['meetings', 'Meetings', 'video', 'meetings.html'],
  ['projects', 'Projects', 'folder', 'projects.html'],
  ['decisions', 'Decisions', 'check-circle', 'decisions.html'],
  ['actions', 'Action items', 'list', 'action-items.html'],
  ['ask', 'Ask AI', 'chat', 'ask-ai.html'],
];
const NAV_GROWTH = [
  ['opps', 'Opportunities', 'bulb', 'opportunities.html'],
  ['proposals', 'Proposals', 'doc', 'proposals.html'],
];
const NAV_FOOT = [
  ['integrations', 'Integrations', 'plug', 'integrations.html'],
  ['settings', 'Settings', 'sliders', 'settings.html'],
];
const navLinks = (items, active) => items.map(([id, label, ico, href]) =>
  `<a href="${href}"${id === active ? ' class="is-active" aria-current="page"' : ''}>${icon(ico)}<span>${label}</span></a>`).join('');

/** The signed-in product frame: sidebar + top bar. */
export function appShell(active, body) {
  return `<div class="app">
  <aside class="side">
    <a class="side-logo" href="home.html">${logoMark()}MeetIntelli</a>
    <nav class="nav" aria-label="Main">${navLinks(NAV_MAIN, active)}</nav>
    <div class="nav-label">New business</div>
    <nav class="nav" aria-label="New business">${navLinks(NAV_GROWTH, active)}</nav>
    <div class="side-foot">
      <nav class="nav" aria-label="Setup">${navLinks(NAV_FOOT, active)}</nav>
      <div class="side-user">${av('farhana')}<span>Farhana Rahman<small>Project manager</small></span></div>
    </div>
  </aside>
  <div class="main">
    <div class="top">
      <a class="top-search" href="ask-ai.html">${icon('search')}Ask about any past meeting or decision</a>
      <div class="top-right">
        <a class="icon-btn" href="alerts.html" aria-label="Alerts" title="Alerts">${icon('bell')}<span class="dot"></span></a>
        <a class="btn btn-primary" href="new-meeting.html">${icon('plus')}New meeting</a>
      </div>
    </div>
${body}
  </div>
</div>`;
}

export const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb">${items.map((it, i) =>
  (i ? '<span class="sep">/</span>' : '') + (Array.isArray(it) ? `<a href="${it[1]}">${it[0]}</a>` : `<span>${it}</span>`)).join('')}</nav>`;

export const tabs = items => `<nav class="tabs" aria-label="Sections">${items.map(([label, href, on, n]) =>
  `<a href="${href}"${on ? ' class="is-active" aria-current="page"' : ''}>${label}${n != null ? `<span class="tab-n">${n}</span>` : ''}</a>`).join('')}</nav>`;

export function protoPage(id, inner) {
  const s = screenById[id];
  if (!s) throw new Error(`Unknown screen ${id}`);
  const total = screens.length;
  const prev = screens[s.n - 2], next = screens[s.n];
  const base = `${s.id}.html`;

  // Every note must have its pin on the screen, and the other way round.
  const used = new Set([...inner.matchAll(/class="pin(?: pin-abs)?" title="Note (\d+)"/g)].map(m => +m[1]));
  for (let i = 1; i <= s.notes.length; i++) if (!used.has(i)) throw new Error(`Screen ${id}: note ${i} has no pin`);
  for (const n of used) if (n > s.notes.length) throw new Error(`Screen ${id}: pin ${n} has no note`);

  const feats = s.feats.map(f => featChip(f, '../')).join('');
  const pbar = `<header class="pbar">
  <a class="pbar-link" href="../index.html" title="Back to the sitemap">${icon('grid')}<span>Sitemap</span></a>
  <a class="pbar-link" href="../wireframes.html" title="All ${total} screens on one page">${icon('layers')}<span>All screens</span></a>
  <span class="pbar-sep"></span>
  <span class="pbar-num">Screen ${s.n} of ${total}</span><strong class="pbar-name">${s.title}</strong>
  <span class="pbar-feats">${feats}</span>
  <span class="pbar-sample">Sample data</span>
  <div class="pbar-tools">
    <span class="pbar-seg" role="group" aria-label="View"><a href="${base}" data-set="ui" data-keep="0" title="Shortcut: W">Prototype</a><a href="${base}?view=wire" data-set="wire" data-keep="0" title="Shortcut: W">Wireframe</a></span>
    <a class="pbar-toggle" href="${base}?notes=1" data-set="notes" data-keep="0" title="Show or hide the numbered notes. Shortcut: N">${icon('note')}Notes</a>
    <span class="pbar-sep"></span>
    <a class="pbar-step${prev ? '' : ' is-off'}" href="${prev ? prev.id + '.html' : base}" rel="prev" title="Previous screen. Shortcut: left arrow">${icon('left')}Previous</a>
    <a class="pbar-step${next ? '' : ' is-off'}" href="${next ? next.id + '.html' : base}" rel="next" title="Next screen. Shortcut: right arrow">Next${icon('right')}</a>
  </div>
</header>`;

  const notes = `<aside class="notes" aria-label="Notes for this screen">
  <div class="notes-kicker">Screen ${s.n} of ${total} ${stageMark(s.stage)}</div>
  <h2>${s.title}</h2>
  <p class="notes-purpose">${s.purpose}</p>
  <h3>Notes</h3>
  <ol class="notes-list">${s.notes.map((t, i) => `<li><span class="pin">${i + 1}</span><span>${t}</span></li>`).join('')}</ol>
  ${s.feats.length ? `<h3>Features shown</h3>
  <ul class="notes-feats">${s.feats.map(f => `<li>${featChip(f, '../')}<span>${featureById[f].name}</span></li>`).join('')}</ul>` : ''}
  ${s.next.length ? `<h3>Leads to</h3>
  <ul class="notes-next">${s.next.map(nx => `<li><a href="${nx}.html">${screenById[nx].n}. ${screenById[nx].title}</a></li>`).join('')}</ul>` : ''}
</aside>`;

  // Set the view before first paint so there is no flash when switching.
  const boot = `<script>(function(){var q=new URLSearchParams(location.search),d=document.documentElement;if(q.get('view')==='wire')d.setAttribute('data-view','wire');if(q.get('notes')==='1'||q.get('notes')==='0')d.setAttribute('data-notes',q.get('notes'));if(q.get('capture')==='1')d.setAttribute('data-capture','1');})();</script>\n`;

  const body = `${pbar}
<div class="stage">
  <div class="screen">
${inner}
  </div>
  ${notes}
</div>`;
  return {
    file: s.file,
    html: htmlDoc({
      title: `${s.title} | MeetIntelli AI prototype`, root: '../', css: ['app.css'], body, bodyClass: 'proto',
      headExtra: boot, scripts: ['proto.js'], description: s.purpose,
    }),
  };
}

// ---------------------------------------------------------------- Transcript pieces
const CAP_ICON = { decision: 'check-circle', changed: 'compare', opp: 'bulb', scope: 'alert', action: 'list' };
/** "Captured from this line" marker: decision, changed decision, opportunity, out of scope, action item. */
export const cap = (kind, label) => `<span class="tag tag-cap tag-${kind}">${icon(CAP_ICON[kind])}${label}</span>`;

/** One transcript line. `t` is the position in the recording (hh:mm:ss). */
export const tline = ({ t, who, text, flags = '', id = '', lang = '', note = '', cls = '', bn = false }) => {
  const p = PEOPLE[who];
  return `<div class="tline${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''}>
  <span class="tline-time">${t}</span>
  <div class="tline-body">
    <div class="tline-who">${av(who, 's')}${p.name}${p.org ? `<small>${p.org}</small>` : ''}${lang ? tag(lang) : ''}</div>
    <p class="tline-text"${bn ? ' lang="bn"' : ''}>${text}</p>${flags ? `
    <div class="tline-flags">${flags}</div>` : ''}
  </div>${note}
</div>`;
};
