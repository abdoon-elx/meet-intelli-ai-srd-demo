// Architecture: the initial decision (3-Tier Architecture), how one meeting moves through the tiers, and how it is kept safe.
import { meta, architecture, tiers, stages, features, services, flow, nfrs, choices, screenById } from '../data.mjs';
import { docPage, icon, featChip, say, HP } from '../lib.mjs';
import { srdSection } from './srd.mjs';

// Which part of a step happens in which tier.
const IN_TIER = { presentation: 'sees', application: 'does', data: 'keeps' };

// Who acts in each step. AI steps are drawn dashed, the same way an "AI draft" is marked in the prototype.
const WHO = {
  System: { kind: 'sys', ico: 'layers' },
  AI: { kind: 'ai', ico: 'bulb' },
  'Project manager': { kind: 'person', ico: 'user' },
  Client: { kind: 'person', ico: 'user' },
};

export default function () {
  const steps = flow.map(s => {
    const w = WHO[s.who];
    if (!w) throw new Error(`Architecture: unknown actor ${s.who}`);
    const sc = screenById[s.screen];
    return `<li class="astep astep-${w.kind}">
        <div class="astep-head"><span class="flow-n">${s.n}</span><h3>${s.name}</h3><span class="astep-who">${icon(w.ico)}${s.who}</span></div>
        ${tiers.map(x => `<div class="cell cell-${x.id}"><span class="cell-tier">${x.name}</span><p>${s[IN_TIER[x.id]]}</p>${x.id === 'presentation' ? `<a href="${sc.file}" title="Open screen ${sc.n}, ${sc.title}">${icon('screen')}Screen ${sc.n}</a>` : ''}</div>`).join('\n        ')}
      </li>`;
  }).join('\n      ');

  const live = [
    { q: say('Could you also <mark>add Klarna as a payment option</mark> at&nbsp;checkout?', `Sarah Bennett, ${HP}`, '00:21:05', 'prototype/live-meeting.html'),
      does: 'Compares the request with the contract. Section 3.2 covers Stripe and PayPal only.',
      told: 'A scope alert goes to the project manager and the developer during the call. The client does not see it.', f: 'F-10', s: 'scope-alert' },
    { q: say('Next year we’re also thinking about <mark>a loyalty app for our regular customers.</mark>', `Sarah Bennett, ${HP}`, '00:18:20', 'prototype/live-meeting.html'),
      does: 'Recognizes a hint of new work, even though the client did not ask for anything.',
      told: 'The account director is told during the call, with the exact words.', f: 'F-14', s: 'opportunities' },
    { q: say('Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', `Sarah Bennett, ${HP}`, '00:14:10', 'prototype/live-meeting.html'),
      does: 'Finds the earlier decision from 3 December and links the two as versions.',
      told: 'After the project manager approves, the people with open tickets on the old version are told.', f: 'F-11', s: 'decision-changes' },
    { q: `<p class="typed"><span>Typed by a team member</span>What did we agree about guest checkout?</p>`,
      does: 'Searches this project’s past meetings and answers with the meeting and the timestamp.',
      told: 'Only the person who asked sees the answer.', f: 'F-08', s: 'live-meeting' },
  ].map(r => { const sc = screenById[r.s]; return `<li>
      <div class="live-said">${r.q}</div>
      <div class="live-does"><p>${r.does}</p></div>
      <div class="live-told"><p>${r.told}</p><p class="live-ref">${featChip(r.f)}<a href="${sc.file}">Screen ${sc.n}: ${sc.title}</a></p></div>
    </li>`; }).join('\n    ');

  const tierBox = x => `<section class="tier tier-${x.id}" aria-label="${x.name}">
      <header class="tier-head"><h2>${x.name}</h2><span>${x.plain}</span></header>
      <ul class="blocks">
        ${x.blocks.map(b => `<li class="block"><b>${b.name}</b><p>${b.text}</p>${b.feats.length ? `<span class="chips">${b.feats.map(f => featChip(f)).join(' ')}</span>` : ''}</li>`).join('\n        ')}
      </ul>
    </section>`;
  const link = label => `<div class="tier-link"><i></i><span>${label}</span><i></i></div>`;
  const first = features.filter(f => f.stage === 1);

  const body = `<div class="wrap">
<header class="page-head">
  <p class="kicker"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"><span>${meta.product}</span></p>
  <h1 class="d-title">${architecture.name}</h1>
  <p class="d-lead">The initial decision for ${meta.product}. ${architecture.rule}</p>
  <p class="d-meta"><span>Initial decision, ${meta.date}</span><span>${meta.status}</span></p>
</header>
</div>

<section class="wrap" id="tiers" aria-label="The three tiers">
  <div class="arch">
    ${tierBox(tiers[0])}
    ${link(architecture.links[0])}
    <div class="tier-row">
    ${tierBox(tiers[1])}
    <aside class="arch-out" aria-label="Outside services">
      <header><b>Outside services</b><span>Connected, not built by us</span></header>
      <ul>
        ${services.map(s => `<li><b>${s.name}</b><span>${s.tools}</span></li>`).join('\n        ')}
      </ul>
    </aside>
    </div>
    ${link(architecture.links[1])}
    ${tierBox(tiers[2])}
  </div>
  <p class="d-note">This is the complete product. Stage 1, the ${stages[0].label.toLowerCase()}, builds the parts for ${first.length} of the ${features.length} features. The <a href="srd.html#stages">SRD, section ${srdSection('stages')}</a>, shows what is delivered when.</p>
</section>

<section class="wrap d-sec" id="why">
  <h2 class="d-h2">Why three tiers</h2>
  <ul class="why">
    ${architecture.why.map(([k, v]) => `<li><b>${k}</b><p>${v}</p></li>`).join('\n    ')}
  </ul>
</section>

<section class="wrap d-sec" id="flow">
  <h2 class="d-h2">One meeting, six steps</h2>
  <p class="d-sub">Every meeting goes through the same six steps. Read each step from top to bottom: what people see, what the system does, and what is kept.</p>
  <div class="lanes">
    <ul class="lane-names" aria-hidden="true">
      ${tiers.map(x => `<li class="lane-${x.id}"><b>${x.name}</b><span>${x.plain}</span></li>`).join('\n      ')}
    </ul>
    <ol class="aflow">
      ${steps}
    </ol>
  </div>
  <div class="azones" aria-hidden="true">
    <span class="azone azone-draft">${icon('lock')}Steps 1 to 3: only our own team can see the result</span>
    <span class="azone azone-shared">${icon('check')}From step 4: shared only after the project manager approves</span>
  </div>
  <ul class="legend alegend" aria-label="Who acts in each step">
    <li><span class="akey akey-sys"></span>The system</li>
    <li><span class="akey akey-ai"></span>The AI, a draft until a person approves</li>
    <li><span class="akey akey-person"></span>A person</li>
  </ul>
</section>

<section class="wrap d-sec" id="live">
  <h2 class="d-h2">During the meeting</h2>
  <p class="d-sub">While the call is running, the transcript appears within a few seconds. Every line is checked, and the right person is told at once.</p>
  <div class="live-head" aria-hidden="true"><span>Said in the call</span><span>What ${meta.product} does</span><span>Who is told</span></div>
  <ol class="live-rows">
    ${live}
  </ol>
  <p class="d-note">Sample data from the prototype: a weekly client call on the Checkout Redesign project.</p>
</section>

<section class="wrap d-sec" id="safeguards">
  <h2 class="d-h2">Safeguards</h2>
  <p class="d-sub">Eight rules apply to every feature. The pitch commits to three of them by name: consent for every recording, no-training AI terms, and a person approves every update.</p>
  <div class="tbl-scroll">
  <table class="d-tbl">
    <thead><tr><th></th><th>Rule</th><th>What it means</th><th>Where it applies</th></tr></thead>
    <tbody>
      ${nfrs.map(q => `<tr><td class="strong nowrap">${q.id}</td><td class="strong">${q.name}</td><td>${q.text}${q.target ? '<small>A target, to be measured in the pilot.</small>' : ''}</td><td>${q.where}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  </div>
</section>

<section class="wrap d-sec" id="choices">
  <h2 class="d-h2">Choices still open</h2>
  <p class="d-sub">The three tiers are the initial decision. Four technology choices inside them are still open.</p>
  <div class="tbl-scroll">
  <table class="d-tbl">
    <thead><tr><th>Part</th><th>What we need</th><th>How it is decided</th></tr></thead>
    <tbody>
      ${choices.map(([a, b, c]) => `<tr><td class="strong">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  </div>
  <p class="d-note">The open questions are also listed in the <a href="srd.html#assumptions">SRD, section ${srdSection('assumptions')}</a>.</p>
</section>

<div class="wrap"><p class="arch-later">${architecture.later}</p></div>`;

  return docPage({ file: 'architecture.html', title: architecture.name, active: 'architecture', body, description: `${meta.product}: the initial decision for a ${architecture.name}, how one meeting moves through the tiers, and the safeguards.` });
}
