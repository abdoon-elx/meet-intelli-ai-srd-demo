// Presentation for top management. Slides are drawn at 1280 x 720 and scaled to the window by deck.js.
// The address of a slide is its number: presentation.html#4 opens slide 4.
import { meta, problems, architecture, tiers, stages, pilotGate, features, flow, nfrs, milestones, screens, screenById, featureById, deckOrder, slideNo } from '../data.mjs';
import { htmlDoc, icon, stageMark, featChip, say, pill, tag, logoMark, esc } from '../lib.mjs';

const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

// Product walkthrough: one screen per slide.
const WALK = [
  { id: 'live', screen: 'live-meeting', title: 'During the call, the AI listens and alerts',
    points: ['A live transcript in Bengali, English or both, with names and timestamps.', 'A request outside the contract raises an alert that only our team sees.', 'Anyone on the team can ask the AI a question privately.'],
    feats: ['F-01', 'F-02', 'F-08', 'F-10', 'F-14'],
    notes: 'This is what the project manager sees while the client is talking. Point at the red alert: the client asked for Klarna, which is not in the contract. Then the question box on the right.' },
  { id: 'review', screen: 'review', title: 'After the call, the AI drafts and a person approves',
    points: ['The summary, the decisions and the action items are drafted within minutes.', 'Each decision shows the exact words and their timestamp.', 'Nothing is shared until the project manager approves.'],
    feats: ['F-03', 'F-04', 'F-05'],
    notes: 'The AI does the writing, the project manager only checks it. Stress the last point: nothing leaves the company without a person approving it.' },
  { id: 'confirm', screen: 'client-email', title: 'The client confirms in one click',
    points: ['An email lists the decisions, in the client’s own words.', 'One click confirms. No account and no password.', 'Nobody can later say “I never said that.”'],
    feats: ['F-09'],
    notes: 'This is the email the client receives. One button confirms all decisions. If they disagree, they can ask for a change instead.' },
  { id: 'evidence', screen: 'decision-detail', title: 'Every decision keeps its proof',
    points: ['The statement, the transcript reference and the audio clip.', 'Who confirmed, when, and from which email.', 'Locked after confirmation. It can be exported.'],
    feats: ['F-15', 'F-09'],
    notes: 'If there is ever a dispute, this page is the answer: the exact words, the recording and the confirmation, in one place.' },
  { id: 'changes', screen: 'decision-changes', title: 'When a decision changes, the builders are told',
    points: ['The old and the new decision side by side, with the changed words marked.', 'People with open tickets on the old version are told at once.', 'Nobody keeps building from an old decision.'],
    feats: ['F-11'],
    notes: 'Example: the checkout was three steps, now the client wants one page. The developer with open tickets on the old version is told the same day.' },
  { id: 'actions', screen: 'action-items', title: 'Commitments are tracked until they are done',
    points: ['Every action item has an owner, a deadline and a status.', 'Approved items become tickets in the CRO\u00a0Dashboard, Trello or Jira.', 'Overdue items are flagged, and the owner is reminded.'],
    feats: ['F-05', 'F-06'],
    notes: 'The item at the top is the example from our brief: the Design Generation Engine task, with its assignee, the deadline “next Thursday” turned into a date, and the status Pending PM approval.' },
  { id: 'ask', screen: 'ask-ai', title: 'Later, anyone can ask what was agreed',
    points: ['Questions in plain language about any past meeting or decision.', 'Every answer names the meeting and the transcript time.', 'If it is not in the records, the AI says so.'],
    feats: ['F-12'],
    notes: 'The first question is the example from our brief: what did Tom decide about the new CRO dashboard? The answer comes with the meeting date and the transcript reference.' },
];

export default function () {
  const total = deckOrder.length;
  const built = {};
  const add = (id, title, inner, notes, cls = '') => { built[id] = { title, inner, notes, cls }; };

  // ------------------------------------------------------------------ 1. Title
  add('title', meta.product, `<div class="t-top"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"></div>
    <p class="t-product">${logoMark()}${meta.product}</p>
    <h1 class="t-lines"><span>What was agreed.</span><span>What changed.</span><span>Who does what next.</span></h1>
    <p class="t-promise">${meta.promise}</p>
    <dl class="t-meta"><div><dt>Presented by</dt><dd>${meta.author}, ${meta.authorRole}</dd></div><div><dt>Date</dt><dd>${meta.date}</dd></div><div><dt>Status</dt><dd>${meta.status}</dd></div></dl>`,
    'One sentence: it turns every meeting into a short, tracked list of what was agreed, what changed and who does what next. Use the arrow keys to move between slides.', 'slide-title');

  // ------------------------------------------------------------------ 2. Problem
  add('problem', 'The problem', `<h2 class="s-title">After a meeting, almost nothing is tracked</h2>
    <p class="s-lead">Client calls, sprint meetings, one-to-ones and interviews. Six problems come up again and again.</p>
    <ol class="probs">
      ${problems.map(p => `<li><span class="prob-id">${p.id}</span><b>${p.head}</b><p>${p.text}${p.quote ? ` <span class="voice"><mark>“${p.quote}”</mark></span>` : ''}</p></li>`).join('\n      ')}
    </ol>`,
    'These six problems come from our own brief. Pick one that the room has felt recently, for example a client who later said “I never said that”.');

  // ------------------------------------------------------------------ 3. Idea
  add('idea', 'The idea', `<div class="split split-idea">
      <div>
        <h2 class="s-title">The AI writes the record. People confirm it.</h2>
        <p class="s-lead">${meta.promise}</p>
        <ul class="s-points">
          <li>Understands Bengali, English, and both mixed in one sentence.</li>
          <li>Works for online calls and for meetings in the room.</li>
          <li>Sends tickets to the CRO Dashboard, Trello or Jira.</li>
        </ul>
      </div>
      <figure class="demo">
        <div class="demo-part">
          <div class="demo-label">${icon('mic')}Said in the meeting<span class="push">Sprint review, 17 December</span></div>
          ${say('I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>', 'Tom', '00:18:35', 'prototype/meeting-transcript.html#t001835')}
        </div>
        <div class="demo-arrow">${meta.product} writes the record. The project manager approves it.</div>
        <div class="demo-part">
          <div class="demo-label">${icon('check-circle')}Kept as a decision<span class="push">${tag('D-111')}</span></div>
          <p class="demo-decision">Tom approved the new Client Slide Deck design. The team will proceed with implementation.</p>
          <div class="demo-row">${pill('ok', 'Confirmed by Tom, 12:07')}<span>Ticket CRO-482 for Tanvir Ahmed, due Mon 21 Dec</span></div>
        </div>
        <figcaption class="demo-foot">Sample data from the prototype. <a href="prototype/decision-detail.html">Open this decision</a></figcaption>
      </figure>
    </div>`,
    'On the right is the whole product in one picture: words said in a meeting become a decision that the client has confirmed, with a ticket for the developer.');

  // ------------------------------------------------------------------ 4 to 10. Walkthrough
  WALK.forEach((w, i) => {
    const s = screenById[w.screen];
    if (!s) throw new Error(`Presentation: unknown screen ${w.screen}`);
    for (const f of w.feats) if (!s.feats.includes(f)) throw new Error(`Presentation: slide ${w.id} lists ${f}, which is not on screen ${s.id}`);
    add(w.id, w.title, `<div class="split split-walk">
      <div>
        <p class="walk-step"><span>Product walkthrough, ${i + 1} of ${WALK.length}</span><span class="walk-dots" aria-hidden="true">${WALK.map((_, k) => `<i${k === i ? ' class="is-on"' : ''}></i>`).join('')}</span></p>
        <h2 class="s-title s-title-m">${w.title}</h2>
        <ul class="s-points">
          ${w.points.map(p => `<li>${p}</li>`).join('\n          ')}
        </ul>
        <ul class="walk-feats">${w.feats.map(f => `<li>${featChip(f)}<span>${featureById[f].name}</span></li>`).join('')}</ul>
      </div>
      <figure class="shot">
        <a href="${s.file}" title="Open screen ${s.n} in the prototype"><img src="assets/img/screens/${s.id}.webp" width="1440" height="900" alt="Screen ${s.n}, ${esc(s.title)}: ${esc(s.purpose)}"></a>
        <figcaption><span>Screen ${s.n} of ${screens.length}: ${s.title}. Sample data.</span><a href="${s.file}">${icon('play')}Open in the prototype</a></figcaption>
      </figure>
    </div>`, w.notes, 'slide-walk');
  });

  // ------------------------------------------------------------------ 11. Architecture: the initial decision
  add('architecture', architecture.name, `<h2 class="s-title">Initial decision: ${architecture.name}</h2>
    <p class="s-lead">${architecture.rule}</p>
    <div class="split-arch">
      <div class="dtiers">
        ${tiers.map((x, i) => `<section class="dtier dtier-${x.id}"><header><b>${x.name}</b><span>${x.plain}</span></header><ul>${x.blocks.map(b => `<li>${b.name}</li>`).join('')}</ul></section>${architecture.links[i] ? `
        <p class="dlink"><i></i><span>${architecture.links[i]}</span><i></i></p>` : ''}`).join('\n        ')}
      </div>
      <aside class="sidebox sidebox-why">
        <h3>Why three tiers</h3>
        <dl>${architecture.why.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      </aside>
    </div>
    <p class="s-more s-more-later"><span class="s-later">${architecture.later}</span><a href="architecture.html">${icon('layers')}The full architecture page</a></p>`,
    'This is our initial technical decision. Three tiers: what people see, what the system does, and what is kept. The point for management is safety: nothing outside can reach the recordings directly. The tools inside the tiers, such as the speech-to-text service, are still open.');

  // ------------------------------------------------------------------ 12. The six steps and the safeguards
  const safe = nfrs.filter(q => ['Q-1', 'Q-2', 'Q-3', 'Q-4'].includes(q.id));
  add('flow', 'How it works, and how it is kept safe', `<h2 class="s-title">How it works, and how it is kept safe</h2>
    <ol class="dflow">
      ${flow.map(s => `<li class="dstep dstep-${s.who === 'AI' ? 'ai' : s.who === 'System' ? 'sys' : 'person'}"><span class="dstep-n">${s.n}</span><b>${s.name}</b><span class="dstep-who">${s.who}</span><span class="dstep-out"><small>Produces</small>${s.out}</span></li>`).join('\n      ')}
    </ol>
    <div class="dzones"><span class="dzone dzone-draft">${icon('lock')}Steps 1 to 3: only our own team can see the result</span><span class="dzone dzone-shared">${icon('check')}From step 4: shared only after the project manager approves</span></div>
    <ul class="safe">
      ${safe.map(q => `<li><b>${q.name}</b><p>${q.text}</p></li>`).join('\n      ')}
    </ul>
    <p class="s-more"><a href="architecture.html#flow">${icon('layers')}The six steps, tier by tier</a><a href="srd.html#quality">${icon('shield')}All eight rules in the SRD</a></p>`,
    'Six steps for every meeting. The dashed boxes are the AI, the heavy boxes are people. The four rules below are the ones clients will ask about first.');

  // ------------------------------------------------------------------ 13. Features by delivery stage
  add('features', `${features.length} features in three stages`, `<h2 class="s-title">${count(features.length, 'feature')}, delivered in three stages</h2>
    <p class="s-lead">Every feature from the brief is in the prototype. Each name opens its screen.</p>
    <div class="fcols">
      ${stages.map(t => { const list = features.filter(f => f.stage === t.n); return `<section>
        <header>${stageMark(t.n)}<b>${t.name}</b><span>${t.label}</span></header>
        <ul>${list.map(f => `<li>${featChip(f.id)}<a href="${screenById[f.screen].file}">${f.name}</a></li>`).join('')}</ul>
        <p>${t.when}</p>
      </section>`; }).join('\n      ')}
    </div>`,
    'Stage 1 is the internal pilot: record, transcribe, summarize, find decisions and action items, and get the client’s confirmation. Stage 2 adds tracking and alerts. Stage 3 adds proposals and evidence packs.');

  // ------------------------------------------------------------------ 14. Delivery stages
  add('stages', 'Delivery in three stages', `<h2 class="s-title">Each stage ends with a decision by management</h2>
    <div class="split split-stages">
      <div>
        <div class="stairs">
          ${stages.map(t => `<a class="stair stair-${t.n}" href="srd.html#stage-${t.n}"><span class="stair-kicker">${stageMark(t.n)}</span><b>${t.name}</b><span class="stair-label">${t.label}</span><span class="stair-goal">${t.goal}</span><span class="stair-count">${count(features.filter(f => f.stage === t.n).length, 'feature')}</span></a>`).join('\n          ')}
          <span class="stair-base stair-base-21">Stage 1 stays in use</span>
          <span class="stair-base stair-base-32">Stage 2 stays in use</span>
          <span class="stair-base stair-base-31">Stage 1 stays in use</span>
        </div>
        <ol class="rail">
          ${milestones.map((m, i) => `<li class="rail-${i + 1}"><b>${m.when}</b><span>${m.short}</span></li>`).join('\n          ')}
        </ol>
      </div>
      <aside class="sidebox">
        <h3>${pilotGate.title}</h3>
        <ul>${pilotGate.items.map(g => `<li>${g.replace(/ \(.*\)$/, '')}</li>`).join('')}</ul>
        <p>Measured during the two-week pilot. Dates and gates from the ${meta.pitchRef}.</p>
      </aside>
    </div>`,
    'We do not ask for the whole product today. Stage 1 is built in about four weeks, then a two-week pilot. On 15 February we look at these five numbers and decide whether to continue.');

  // ------------------------------------------------------------------ 15. Decision needed
  add('decision', 'Decision needed', `<p class="ask-kicker">Decision needed today</p>
    <h2 class="ask-title">Approve Stage 1: build it, and run the internal pilot.</h2>
    <div class="ask-cols">
      <section><h3>We ask for</h3><ul><li>Approval to build Stage 1: ${count(features.filter(f => f.stage === 1).length, 'feature').replace(' ', '\u00a0')}, in about 4 weeks.</li><li>About 15 people in 2 delivery teams for a two-week pilot.</li><li>3 to 4 clients who agree to recording.</li></ul></section>
      <section><h3>You get</h3><ul><li>A confirmed record of every pilot meeting.</li><li>Results measured against five gates.</li><li>Real recordings to measure Bengali and English accuracy on.</li></ul></section>
      <section><h3>Then you decide</h3><ul>${milestones.filter(m => m.what && m.when !== 'Now').map(m => `<li><b>${m.when}:</b> ${m.what.charAt(0).toLowerCase() + m.what.slice(1)}</li>`).join('')}</ul></section>
    </div>
    <p class="ask-links"><a class="btn btn-l" href="prototype/home.html">${icon('play')}Open the prototype</a><a class="btn btn-l" href="srd.html">${icon('doc')}Read the SRD</a><a class="btn btn-l" href="architecture.html">${icon('layers')}See the architecture</a></p>
    <p class="ask-note">Costs, hours and the business case are in the ${meta.pitchRef}.</p>`,
    'Close with the ask: approval for Stage 1 and the pilot only. Everything after that depends on the pilot results. Offer to open the prototype for questions.', 'slide-ask');

  for (const id of deckOrder) if (!built[id]) throw new Error(`Presentation: slide ${id} is not written`);
  for (const id of Object.keys(built)) if (!deckOrder.includes(id)) throw new Error(`Presentation: slide ${id} is missing from deckOrder`);

  const slides = deckOrder.map((id, i) => {
    const s = built[id];
    const n = i + 1;
    return `<section class="slide${s.cls ? ' ' + s.cls : ''}${n === 1 ? ' is-current' : ''}" id="${n}" data-title="${esc(s.title)}" aria-label="Slide ${n} of ${total}: ${esc(s.title)}">
  <div class="slide-in">
    ${s.inner}
  </div>
  <footer class="slide-foot"><span class="slide-brand">${logoMark()}${meta.product}</span><span>Strictly confidential</span><span class="slide-no">${n} / ${total}</span></footer>
  <aside class="slide-notes">${s.notes}</aside>
</section>`;
  }).join('\n');

  const body = `<main class="stage" id="stage">
${slides}
</main>
<aside class="deck-notes" id="deck-notes" aria-live="polite"><b>Speaker notes</b><p id="deck-notes-text"></p></aside>
<nav class="deck-bar" aria-label="Presentation controls">
  <a class="db-link" href="index.html" title="Back to the sitemap">${icon('grid')}<span>Sitemap</span></a>
  <span class="db-title" id="deck-title">${meta.product}</span>
  <span class="db-nav">
    <button type="button" id="deck-prev" title="Previous slide. Shortcut: left arrow" aria-label="Previous slide">${icon('left')}</button>
    <span class="db-count" id="deck-count">1 / ${total}</span>
    <button type="button" id="deck-next" title="Next slide. Shortcut: right arrow" aria-label="Next slide">${icon('right')}</button>
  </span>
  <button type="button" class="db-btn" id="deck-notes-btn" title="Show or hide the speaker notes. Shortcut: N">${icon('note')}<span>Notes</span></button>
  <button type="button" class="db-btn" id="deck-full" title="Full screen. Shortcut: F">${icon('screen')}<span>Full screen</span></button>
  <span class="db-progress" aria-hidden="true"><i id="deck-progress"></i></span>
</nav>`;

  // Set the scale before first paint, so the first slide does not jump.
  const boot = `<script>(function(){var d=document.documentElement;d.className+=' js';d.style.setProperty('--s',Math.min(innerWidth/1280,(innerHeight-46)/720));})();</script>\n`;

  return {
    file: 'presentation.html',
    html: htmlDoc({ title: `Presentation | ${meta.product}`, css: ['deck.css'], body, bodyClass: 'deck', headExtra: boot, scripts: ['deck.js'],
      description: `${meta.product}: presentation for management. ${total} slides.` }),
  };
}
