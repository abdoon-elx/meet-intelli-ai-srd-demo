// Software Requirements Document: one page for the web, and the print layout that becomes the PDF.
import { meta, problems, phases, pilotGate, architecture, tiers, features, roles, nfrs, integrations, groups, screens, screenById, featureById, screensFor, flow, assumptions, openQuestions, outOfScope, glossary } from '../data.mjs';
import { docPage, icon, phaseMark, say, pill, tag } from '../lib.mjs';

const SECTIONS = [
  ['summary', 'Summary'],
  ['problems', 'Problems we solve'],
  ['how', 'How it works'],
  ['users', 'Who uses it'],
  ['features', 'Features and requirements'],
  ['quality', 'Quality and safety'],
  ['architecture', 'System architecture'],
  ['integrations', 'Integrations'],
  ['screens', 'Features and screens'],
  ['phases', 'Delivery in three phases'],
  ['assumptions', 'Assumptions and open questions'],
  ['glossary', 'Glossary'],
];
const num = id => {
  const i = SECTIONS.findIndex(s => s[0] === id);
  if (i < 0) throw new Error(`SRD: unknown section ${id}`);
  return i + 1;
};
/** The number of a section, for pages that refer to it. */
export const srdSection = num;
const heading = id => `${num(id)}. ${SECTIONS[num(id) - 1][1]}`;
/** Opens a numbered section. `data-toc` is what the PDF step looks for to fill in the page numbers. */
const open = id => `<section id="${id}" data-toc="${heading(id)}">\n  <h2 class="d-h2">${heading(id)}</h2>`;

const chip = fid => `<a class="fchip" href="#${fid.toLowerCase()}" title="${featureById[fid].name}">${fid}</a>`;
const screenLink = s => `<a class="scr" href="${s.file}">${s.n}.&nbsp;${s.title}</a>`;

function featureBlock(f) {
  const main = screenById[f.screen];
  const n = f.id.slice(2);
  return `<article class="feat" id="${f.id.toLowerCase()}">
    <header class="feat-head"><span class="feat-id">${f.id}</span><h4 class="feat-name">${f.name}</h4><a class="feat-screen" href="${main.file}">Screen ${main.n}: ${main.title}</a></header>
    <p class="feat-short">${f.short}</p>
    <ol class="reqs">
      ${f.reqs.map((r, i) => `<li><span class="req-id">FR-${n}.${i + 1}</span><span>${r}</span></li>`).join('\n      ')}
    </ol>${f.example ? `
    <div class="example"><div class="example-title">${f.example.title}</div>
      <dl>${f.example.rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    </div>` : ''}
  </article>`;
}

export default function () {
  const facts = [
    ['Product', `${meta.product}, an internal product of ${meta.company}. We use it in-house first and sell it later.`],
    ['Users', 'Project managers, team members, account directors and management. Clients take part by email and never need an account.'],
    ['Languages', 'Bengali, English, and both mixed in one sentence.'],
    ['In this document', `${features.length} features in ${phases.length} delivery phases, shown on ${screens.length} screens.`],
    ['Architecture', `${architecture.name}, the initial decision: presentation, application and data.`],
    ['Decision needed', 'Approval to build Phase 1 and run the internal pilot.'],
    ['Related document', `${meta.pitchRef}: business case, costs and timeline.`],
  ];

  const history = `<table class="d-tbl">
    <thead><tr><th>Version</th><th>Date</th><th>Change</th><th>By</th></tr></thead>
    <tbody><tr><td>${meta.version}</td><td class="nowrap">${meta.date}</td><td>First draft for top management review</td><td class="nowrap">${meta.author}</td></tr></tbody>
  </table>`;

  const cover = `<div class="cover print-only">
  <p class="cover-kicker">${meta.company} internal product</p>
  <h1 class="cover-title">${meta.product}</h1>
  <p class="cover-sub">Software Requirements Document (SRD)</p>
  <p class="cover-lines">What was agreed.<br>What changed.<br>Who does what next.</p>
  <dl class="cover-meta">
    <dt>Version</dt><dd>${meta.version}</dd>
    <dt>Date</dt><dd>${meta.date}</dd>
    <dt>Prepared by</dt><dd>${meta.author}, ${meta.authorRole}</dd>
    <dt>Status</dt><dd>${meta.status}</dd>
    <dt>Goes with</dt><dd>The presentation, the clickable prototype, the wireframes and the architecture page. Open index.html in the web package.</dd>
  </dl>
</div>
<div class="toc-print print-only">
  <h2 class="d-h2">Contents</h2>
  <ol>
    ${SECTIONS.map(([id]) => `<li><a href="#${id}"><span>${heading(id)}</span><span class="dots"></span><span data-toc-page="${id}"></span></a></li>`).join('\n    ')}
  </ol>
  <p class="d-note">This document says what the product must do, in plain language. The screens it refers to are in the web package that comes with it.</p>
  <h3 class="d-h3">Document history</h3>
  ${history}
</div>`;

  const body = `<div class="wrap">
${cover}
<header class="page-head screen-only">
  <p class="kicker"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"><span>${meta.product}</span></p>
  <h1 class="d-title">Software Requirements Document</h1>
  <p class="d-lead">What the product must do, in plain language. ${features.length} features, each with its requirements and the screen where it can be seen.</p>
  <div class="d-meta"><span>Version ${meta.version}</span><span>${meta.date}</span><span>Prepared by ${meta.author}, ${meta.authorRole}</span><span>${meta.status}</span></div>
</header>

<div class="srd">
  <nav class="srd-toc screen-only" aria-label="Contents">
    <p>Contents</p>
    <ol>
      ${SECTIONS.map(([id]) => `<li><a href="#${id}">${heading(id)}</a></li>`).join('\n      ')}
    </ol>
    <a class="btn btn-primary" href="${meta.srdPdf}">${icon('download')}Download PDF</a>
  </nav>

  <div class="srd-body">
${open('summary')}
  <p>${meta.promise} ${meta.promise2}</p>
  <p>This document says what the product must do. It is written for top management, so it uses plain language and leaves out technical detail. Every feature can be seen in the prototype.</p>
  <dl class="facts">
    ${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('\n    ')}
  </dl>
  <h3 class="d-h3">The idea in one picture</h3>
  <figure class="demo demo-wide">
    <div class="demo-part">
      <div class="demo-label">${icon('mic')}Said in the meeting<span class="push">Sprint review, 17 December</span></div>
      ${say('I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>', 'Paul', '00:18:35')}
    </div>
    <div class="demo-arrow">MeetIntelli AI writes the record. The project manager approves it.</div>
    <div class="demo-part">
      <div class="demo-label">${icon('check-circle')}Kept as a decision<span class="push">${tag('D-111')}</span></div>
      <p class="demo-decision">Paul approved the new Client Slide Deck design. The team will proceed with implementation.</p>
      <div class="demo-row">${pill('ok', 'Confirmed by Paul, 12:07')}<span>Ticket CRO-482 for Jack Turner, due Mon 21 Dec</span></div>
    </div>
    <figcaption class="demo-foot">Sample data from the prototype.</figcaption>
  </figure>
</section>

${open('problems')}
  <p>These are the problems named in the product brief, and what the product does about each one.</p>
  <table class="d-tbl">
    <thead><tr><th></th><th>Problem today</th><th>What the product does</th><th>Features</th></tr></thead>
    <tbody>
      ${problems.map(p => `<tr><td class="strong nowrap">${p.id}</td><td>${p.text}${p.quote ? ` <span class="voice">“${p.quote}”</span>` : ''}</td><td>${p.fix}</td><td class="chips nowrap">${p.feats.map(chip).join(' ')}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</section>

${open('how')}
  <p>Every meeting goes through the same six steps. The AI does the writing. People make the decisions.</p>
  <ol class="flow-list">
    ${flow.map(s => `<li><span class="flow-n">${s.n}</span><span class="flow-name"><b>${s.name}</b><small>${s.who}</small></span><span>${s.text}</span></li>`).join('\n    ')}
  </ol>
  <p class="d-note">At any time, people can ask the AI about past meetings and decisions. During a meeting they can ask it privately.</p>
</section>

${open('users')}
  <table class="d-tbl">
    <thead><tr><th>Role</th><th>What they do in MeetIntelli</th><th class="nowrap">Signs in</th></tr></thead>
    <tbody>
      ${roles.map(r => `<tr><td class="strong">${r.name}${r.note ? `<small>${r.note}</small>` : ''}</td><td>${r.does}</td><td>${r.login}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</section>

${open('features')}
  <p>The ${features.length} features come from the product brief and keep its order. Each one has a few requirements. A requirement number such as FR-04.2 means feature 4, requirement 2. “The system” means ${meta.product}.</p>
  ${phases.map(t => `<div class="phase-block">
  <div class="phase-head" id="phase-${t.n}">${phaseMark(t.n, false)}<h3 class="d-h3">Phase ${t.n}: ${t.name}</h3><span class="d-note">${t.label}</span><p>${t.goal}</p></div>
  ${features.filter(f => f.phase === t.n).map(featureBlock).join('\n  ')}
  </div>`).join('\n  ')}
</section>

${open('quality')}
  <p>These rules apply to every feature.</p>
  <table class="d-tbl tbl-rules">
    <thead><tr><th></th><th>Topic</th><th>Requirement</th></tr></thead>
    <tbody>
      ${nfrs.map(q => `<tr><td class="strong nowrap">${q.id}</td><td class="strong">${q.name}</td><td>${q.text}${q.target ? ' <small>A target, to be measured in the pilot.</small>' : ''}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</section>

${open('architecture')}
  <p>The initial decision is a ${architecture.name}. ${architecture.rule}</p>
  <table class="d-tbl">
    <thead><tr><th>Tier</th><th>What is in it</th></tr></thead>
    <tbody>
      ${tiers.map(t => `<tr><td class="nowrap"><span class="strong">${t.name}</span><small>${t.plain}</small></td><td>${t.blocks.map((b, i) => i && !/^AI /.test(b.name) ? b.name.charAt(0).toLowerCase() + b.name.slice(1) : b.name).join('; ')}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  <p class="d-note">The <a href="architecture.html">architecture page</a> of the web package shows how one meeting moves through the tiers. The technology inside the tiers is still open, see section ${num('assumptions')}.</p>
  <h3 class="d-h3">Why three tiers</h3>
  <dl class="facts">
    ${architecture.why.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('\n    ')}
  </dl>
  <p class="after-facts">${architecture.later}</p>
</section>

${open('integrations')}
  <p>The product works with the tools the team already uses. They connect to the application tier.</p>
  <table class="d-tbl">
    <thead><tr><th>Type</th><th>Tools</th><th>Why it is needed</th></tr></thead>
    <tbody>
      ${integrations.map(i => `<tr><td class="strong">${i.kind}</td><td>${i.tools}</td><td>${i.why}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</section>

${open('screens')}
  <p>Every feature can be seen in the prototype. The numbers are the screen numbers used in the prototype and on the wireframe board.</p>
  <table class="d-tbl">
    <thead><tr><th>Feature</th><th>Phase</th><th>Main screen</th><th>Also shown on</th></tr></thead>
    <tbody>
      ${features.map(f => {
        const main = screenById[f.screen];
        const others = screensFor(f.id).filter(s => s.id !== f.screen);
        return `<tr><td class="fcell"><span class="strong">${f.id}</span> ${f.name}</td><td class="nowrap">${phaseMark(f.phase, false)} ${f.phase}</td><td class="nowrap">${screenLink(main)}</td><td>${others.length ? others.map(screenLink).join(', ') : ''}</td></tr>`;
      }).join('\n      ')}
    </tbody>
  </table>
  <h3 class="d-h3">All ${screens.length} screens</h3>
  <table class="d-tbl">
    <thead><tr><th>Group</th><th>Screens</th></tr></thead>
    <tbody>
      ${groups.map(g => `<tr><td class="strong nowrap">${g.name}</td><td>${screens.filter(s => s.group === g.id).map(screenLink).join(', ')}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</section>

${open('phases')}
  <p>The product is built in three phases. Each phase is useful on its own, and each one ends with a decision by management.</p>
  <table class="d-tbl">
    <thead><tr><th>Phase</th><th>What it delivers</th><th>Features</th><th>When</th></tr></thead>
    <tbody>
      ${phases.map(t => `<tr><td class="nowrap"><span class="strong">Phase ${t.n}</span><small>${t.name}</small></td><td>${t.goal}<small>${t.label}</small></td><td class="chips">${features.filter(f => f.phase === t.n).map(f => chip(f.id)).join(' ')}</td><td>${t.when}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  <h3 class="d-h3">${pilotGate.title}</h3>
  <ul class="d-list keep">
    ${pilotGate.items.map(g => `<li>${g}</li>`).join('\n    ')}
  </ul>
  <p class="d-note">Dates and gates come from the ${meta.pitchRef}, and the phases follow its Steps 1, 2 and 3. Costs, hours and the possible profit are in the presentation and in the pitch.</p>
</section>

${open('assumptions')}
  <h3 class="d-h3">Assumptions</h3>
  <ul class="d-list">
    ${assumptions.map(a => `<li>${a}</li>`).join('\n    ')}
  </ul>
  <h3 class="d-h3">Open questions</h3>
  <table class="d-tbl">
    <thead><tr><th>Question</th><th>How it gets answered</th></tr></thead>
    <tbody>
      ${openQuestions.map(([q, a]) => `<tr><td class="strong">${q}</td><td>${a}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  <h3 class="d-h3">Not part of this version</h3>
  <ul class="d-list keep">
    ${outOfScope.map(a => `<li>${a}</li>`).join('\n    ')}
  </ul>
</section>

${open('glossary')}
  <dl class="facts">
    ${glossary.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('\n    ')}
  </dl>
  <div class="screen-only">
  <h3 class="d-h3">Document history</h3>
  ${history}
  </div>
</section>
  </div>
</div>
</div>`;

  return docPage({ file: 'srd.html', title: 'Software Requirements Document', active: 'srd', body, bodyClass: 'srd-page', description: `${meta.product}: software requirements document. ${features.length} features in ${phases.length} delivery phases.` });
}
