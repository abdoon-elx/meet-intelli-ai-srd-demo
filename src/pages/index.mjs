// Landing page: the sitemap of the whole package.
import { meta, phases, architecture, features, groups, screens, screenById, screensFor, slideNo } from '../data.mjs';
import { docPage, icon, phaseMark, say, pill, tag, featChip } from '../lib.mjs';

const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

export default function () {
  const docs = [
    { href: 'presentation.html', ico: 'screen', name: 'Presentation', sub: 'The business case for top management. Start here.',
      links: [[`presentation.html#${slideNo('market')}`, 'The market'], [`presentation.html#${slideNo('rivals')}`, 'Competitors and prices'], [`presentation.html#${slideNo('buyers')}`, 'Who pays, and why'], [`presentation.html#${slideNo('scope')}`, 'Phase 1 and what waits'], [`presentation.html#${slideNo('pricing')}`, 'How we make money'], [`presentation.html#${slideNo('firstten')}`, 'The first ten customers'], [`presentation.html#${slideNo('savings')}`, 'The possible profit'], [`presentation.html#${slideNo('decision')}`, 'Decision needed'], [meta.deckPdf, 'Slides as PDF']] },
    { href: 'srd.html', ico: 'doc', name: 'SRD', sub: 'Software requirements document, kept simple.',
      links: [['srd.html#problems', 'Problems we solve'], ['srd.html#features', `${features.length} features and requirements`], ['srd.html#quality', 'Quality and safety'], ['srd.html#architecture', 'System architecture'], ['srd.html#screens', 'Features and screens'], ['srd.html#phases', 'Delivery in three phases'], [meta.srdPdf, 'Download the PDF']] },
    { href: 'architecture.html', ico: 'layers', name: 'Architecture', sub: `Initial decision: <span class="nb">${architecture.name}</span>.`,
      links: [['architecture.html#tiers', 'The three tiers'], ['architecture.html#why', 'Why three tiers'], ['architecture.html#flow', 'One meeting, six steps'], ['architecture.html#live', 'During the meeting'], ['architecture.html#safeguards', 'Safeguards'], ['architecture.html#choices', 'Choices still open']] },
    { href: 'wireframes.html', ico: 'grid', name: 'Wireframes', sub: `All ${screens.length} screens on one board, with notes.`,
      links: [['wireframes.html#board', 'Wireframe board'], ['wireframes.html#notation', 'How to read them'], ['wireframes.html#path', 'Suggested demo path']] },
    { href: 'prototype/sign-in.html', ico: 'play', name: 'Prototype', sub: `${screens.length} clickable screens with sample data.`,
      links: [['prototype/home.html', 'Start at Home'], ['prototype/live-meeting.html', 'Live meeting'], ['prototype/client-email.html', 'Client email'], ['#screens', `All ${screens.length} screens below`]] },
  ];

  const tree = `<div class="tree">
    <div class="tree-root"><span class="node node-root"><b>${meta.product}</b><small>index.html, this page</small></span></div>
    <ul class="tree-kids">
      ${docs.map(d => `<li><a class="node" href="${d.href}"><b>${icon(d.ico)}${d.name}</b><small>${d.sub}</small></a>
        <ul class="node-links">${d.links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></li>`).join('\n      ')}
    </ul>
  </div>`;

  const groupBlocks = groups.map(g => {
    const list = screens.filter(s => s.group === g.id);
    return `<section class="sm-group" aria-label="${g.name}">
        <h4>${g.name}<span>${count(list.length, 'screen')}</span></h4>
        <ol>${list.map(s => `<li><a class="sm-s" href="${s.file}" title="${s.purpose}"><span class="sm-n">${s.n}</span><span>${s.title}</span>${phaseMark(s.phase, false)}</a></li>`).join('')}</ol>
      </section>`;
  }).join('\n      ');

  const find = features.map(f => {
    const list = screensFor(f.id);
    const main = screenById[f.screen];
    const others = list.filter(s => s.id !== f.screen);
    return `<li>${featChip(f.id)}<a class="find-name" href="srd.html#${f.id.toLowerCase()}" style="color:inherit">${f.name}</a>${phaseMark(f.phase, false)}
        <span class="find-screens">See it on <a href="${main.file}">${main.n}. ${main.title}</a>${others.length ? ', also ' + others.map(s => `<a href="${s.file}">${s.n}. ${s.title}</a>`).join(', ') : ''}</span></li>`;
  }).join('\n      ');

  const body = `<section class="wrap hero">
  <div>
    <p class="kicker"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"><span>${meta.product}. ${meta.status}, ${meta.date}.</span></p>
    <h1 class="hero-lines">
      <a href="prototype/decisions.html" title="Open the Decisions screen">What was agreed.</a>
      <a href="prototype/decision-changes.html" title="Open the Decision changes screen">What changed.</a>
      <a href="prototype/action-items.html" title="Open the Action items screen">Who does what next.</a>
    </h1>
    <p class="d-lead">${meta.promise}</p>
    <div class="hero-actions">
      <a class="btn btn-primary btn-l" href="presentation.html">${icon('screen')}Start the presentation</a>
      <a class="btn btn-l" href="prototype/sign-in.html">${icon('play')}Open the prototype</a>
      <a class="btn btn-l" href="${meta.srdPdf}">${icon('download')}SRD (PDF)</a>
    </div>
  </div>
  <figure class="demo" aria-label="Example: words said in a meeting become a confirmed decision">
    <div class="demo-part">
      <div class="demo-label">${icon('mic')}Said in the meeting<span class="push">Sprint review, 17 December</span></div>
      ${say('I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>', 'Paul', '00:18:35', 'prototype/meeting-transcript.html#t001835')}
    </div>
    <div class="demo-arrow">MeetIntelli AI writes the record. The project manager approves it.</div>
    <div class="demo-part">
      <div class="demo-label">${icon('check-circle')}Kept as a decision<span class="push">${tag('D-111')}</span></div>
      <p class="demo-decision">Paul approved the new Client Slide Deck design. The team will proceed with implementation.</p>
      <div class="demo-row">${pill('ok', 'Confirmed by Paul, 12:07')}<span>Ticket CRO-482 for Jack Turner, due Mon 21 Dec</span></div>
    </div>
    <figcaption class="demo-foot">Sample data from the prototype. <a href="prototype/decision-detail.html">Open this decision and its evidence</a></figcaption>
  </figure>
</section>

<section class="wrap sitemap" id="sitemap">
  <div class="sm-head">
    <div><h2 class="d-h2">Sitemap</h2><p>Everything in this package. Every box and every line is a link.</p></div>
    <ul class="legend" aria-label="Delivery phases">
      ${phases.map(t => `<li>${phaseMark(t.n)}<span>${t.name}</span></li>`).join('')}
    </ul>
  </div>
  ${tree}

  <div class="sm-proto" id="screens">
    <a class="node" href="prototype/sign-in.html"><b>${icon('play')}Prototype screens</b><small>${screens.length} screens in ${groups.length} groups. Each one has a wireframe view and numbered notes.</small></a>
  </div>
  <div class="sm-groups">
      ${groupBlocks}
  </div>
</section>

<section class="wrap d-sec" id="features">
  <h2 class="d-h2">Find a feature</h2>
  <p class="d-sub">The ${features.length} features from the brief, and the screens where each one can be seen. The number opens the requirement in the SRD.</p>
  <ul class="find">
      ${find}
  </ul>
</section>

<section class="wrap d-sec" id="present">
  <h2 class="d-h2">How to present this package</h2>
  <ol class="steps">
    <li><div><b>Open the presentation</b><span>The market, the demand, the plan, the possible profit and the decision we need. Point at a chart to read it, and move the sliders to try other numbers.</span></div><a class="btn" href="presentation.html">Presentation</a></li>
    <li><div><b>Walk through the prototype</b><span>Follow one client call from the live meeting to the confirmed record. Use the arrow keys to move between screens, or follow the <a href="wireframes.html#path">suggested demo path</a>.</span></div><a class="btn" href="prototype/home.html">Prototype</a></li>
    <li><div><b>Leave the SRD behind</b><span>The requirements, the architecture, the delivery phases and the open questions in one short document.</span></div><a class="btn" href="${meta.srdPdf}">SRD (PDF)</a></li>
  </ol>
  <p class="keys"><span><kbd>←</kbd><kbd>→</kbd>previous and next screen or slide</span><span><kbd>W</kbd>wireframe view</span><span><kbd>N</kbd>notes on or off</span></p>
</section>`;

  return docPage({ file: 'index.html', title: 'Sitemap', active: 'home', body, description: `${meta.product}: sitemap of the presentation, the SRD, the ${architecture.name}, the wireframes and the clickable prototype.` });
}
