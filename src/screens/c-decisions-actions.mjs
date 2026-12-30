// Screens 12 to 17: decisions log, decision and evidence, decision changes, action items, create tickets, Ask AI.
import { icon, pill, ts, say, tag, pin, box, radio, btn, person, appShell, crumbs, tline, wave, HP } from '../lib.mjs';

const T = 'meeting-transcript.html';

export default {
  // ------------------------------------------------------------------ 12. Decisions
  decisions: () => {
    const row = ({ id, text, href, type, extra = '', project, client, when, by, status, sub, time, tHref }) => `
      <tr><td class="nowrap muted">${id}</td>
        <td>${href ? `<a class="strong" href="${href}">${text}</a>` : `<span class="strong">${text}</span>`}<span class="cell-sub">${type}${extra}</span></td>
        <td>${project}<span class="cell-sub">${client}</span></td>
        <td class="nowrap">${when}</td>
        <td>${by}</td>
        <td>${status}<span class="cell-sub">${sub}</span></td>
        <td>${ts(time, tHref)}</td></tr>`;
    const chk = 'Checkout Redesign', cro = 'CRO Dashboard';
    return appShell('decisions', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Decisions</h1>
    <p class="sub">Every decision from every meeting, with the words that were said.</p>
  </div></div>

  <div class="filters">
    <span class="chip is-on">All</span><span class="chip">Confirmed</span><span class="chip">Awaiting client</span><span class="chip">Change requested</span><span class="chip">Replaced</span>
    <span class="select">Project <b>All</b></span>${pin(1)}
    <span class="search">${icon('search')}Search decisions</span>
  </div>

  <table class="tbl">
    <thead><tr><th>ID</th><th>Decision</th><th>Project</th><th>Meeting</th><th>Decided by</th><th>Status${pin(2)}</th><th>Evidence</th></tr></thead>
    <tbody>
      ${row({ id: 'D-114', text: 'Klarna is added to the project scope as a new payment gateway, subject to our quote.', type: 'Scope change', project: chk, client: HP, when: 'Thu 17 Dec', by: person('sarah', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Sarah Bennett, today 16:41', time: '00:22:05' })}
      ${row({ id: 'D-113', text: 'Checkout becomes a single page with the order summary on the right.', href: 'decision-changes.html', type: 'Requirement. ', extra: `Replaces D-097. <a href="decision-changes.html">Compare the two versions</a>${pin(3)}`, project: chk, client: HP, when: 'Thu 17 Dec', by: person('sarah', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Sarah Bennett, today 16:41', time: '00:14:10' })}
      ${row({ id: 'D-112', text: 'New checkout page design approved. The team will proceed with implementation.', type: 'Design approval', project: chk, client: HP, when: 'Thu 17 Dec', by: person('sarah', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Sarah Bennett, today 16:41', time: '00:09:40' })}
      ${row({ id: 'D-111', text: 'Tom approved the new Client Slide Deck design. The team will proceed with implementation.', href: 'decision-detail.html', type: 'Design approval. ', extra: `<a href="decision-detail.html">Open the evidence</a>${pin(4)}`, project: cro, client: 'Internal product', when: 'Thu 17 Dec', by: person('tom', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Tom, today 12:07', time: '00:18:35', tHref: T + '#t001835' })}
      ${row({ id: 'D-110', text: 'The team agreed to use fullstack Next.js instead of separate frontend and backend.', type: 'Technology selection', project: cro, client: 'Internal product', when: 'Thu 17 Dec', by: 'The team', status: pill('ok', 'Confirmed'), sub: 'Tom, today 12:07', time: '00:07:12', tHref: T + '#t000712' })}
      ${row({ id: 'D-108', text: 'Run the price test on the annual plan only.', type: 'Test plan', project: 'Subscription Funnel Tests', client: 'Bloomwell', when: 'Tue 15 Dec', by: person('emma', { size: 's' }), status: pill('wait', 'Awaiting client'), sub: 'Sent 2 days ago. Reminder tomorrow', time: '00:16:40' })}
      ${row({ id: 'D-106', text: 'The first release exports reports as PDF only.', type: 'Scope', project: cro, client: 'Internal product', when: 'Mon 14 Dec', by: 'The team', status: pill('bad', 'Change requested'), sub: 'Tom, Wed 16 Dec: “Please add CSV too.”', time: '00:33:05' })}
      ${row({ id: 'D-104', text: 'Launch date moves to 29 January.', type: 'Timeline', project: chk, client: HP, when: 'Thu 10 Dec', by: person('sarah', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Sarah Bennett, Fri 11 Dec', time: '00:28:15' })}
      ${row({ id: 'D-097', text: '<span class="is-struck">Checkout has three steps: details, delivery, payment.</span>', type: 'Requirement. ', extra: 'Replaced by D-113 on 17 Dec.', project: chk, client: HP, when: 'Thu 3 Dec', by: person('sarah', { size: 's' }), status: pill('mute', 'Replaced'), sub: 'Was confirmed on Fri 4 Dec', time: '00:27:30' })}
      ${row({ id: 'D-096', text: 'Guest checkout stays available without creating an account.', type: 'Requirement', project: chk, client: HP, when: 'Thu 3 Dec', by: person('sarah', { size: 's' }), status: pill('ok', 'Confirmed'), sub: 'Sarah Bennett, Fri 4 Dec', time: '00:22:10' })}
    </tbody>
  </table>
  <p class="more">Showing the latest 10 of 33 decisions. <span class="btn btn-s">Show more</span></p>
</div>`);
  },

  // ------------------------------------------------------------------ 13. Decision and evidence
  'decision-detail': () => appShell('decisions', `<div class="page">
  ${crumbs([['Decisions', 'decisions.html'], 'D-111'])}
  <div class="head"><div class="head-main">
    <h1 class="title title-long">Tom approved the new Client Slide Deck design. The team will proceed with implementation.</h1>
    <div class="meta"><span>${tag('D-111')}</span><span>Design approval</span><span>${icon('folder')}CRO Dashboard</span><span>${icon('video')}Sprint review, Thu 17 Dec 2026</span></div>
  </div>
  <div class="head-actions">${pill('ok', 'Confirmed by Tom')}</div></div>

  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Evidence</h2>${pin(1)}</div>
        <div class="panel">
          <div class="panel-kicker">The statement</div>
          <div class="say-l">${say('I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>', 'Tom, Stakeholder', '00:18:35', T + '#t001835')}</div>
        </div>
        <div class="player mt-m">
          <span class="play">${icon('play')}</span>
          ${wave(64, 23, 0.47, [30])}
          <span class="player-time">Audio clip, 00:18:20 to 00:18:52</span>
        </div>
        <div class="panel-kicker mt-l">Around this moment in the transcript</div>
        ${tline({ t: '00:18:12', who: 'nusrat', text: 'This is the final version of the Client Slide Deck design.' })}
        ${tline({ t: '00:18:35', who: 'tom', text: 'I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>' })}
        ${tline({ t: '00:18:50', who: 'farhana', text: 'Thank you. We’ll start implementation this sprint.' })}
        <p class="mt-m"><a href="${T}#t001835">Open the full transcript at 00:18:35</a></p>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Confirmation record</h2>${pin(2)}<span class="sec-note">Thursday 17 December 2026</span></div>
        <ol class="timeline">
          <li class="is-done"><time>11:38</time><span>The meeting ended<small>Sprint review, CRO Dashboard. The AI draft was ready 4 minutes later.</small></span></li>
          <li class="is-done"><time>11:52</time><span>Approved by Farhana Rahman<small>Project manager. The wording was kept as the AI wrote it.</small></span></li>
          <li class="is-done"><time>11:53</time><span>Sent to Tom by email<small>tom@stakeholder.example</small></span></li>
          <li class="is-done"><time>12:07</time><span>Confirmed by Tom<small>One click on the personal link in the email. No login.</small></span></li>
        </ol>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Evidence pack</h2>${pin(3)}</div>
        <p class="hint">${icon('lock')}Locked at 12:07, when Tom confirmed. It can no longer be edited.</p>
        <ul class="rail-list mt-m">
          <li>The decision as it was confirmed</li>
          <li>Transcript extract, 00:18:12 to 00:18:50</li>
          <li>Audio clip, 32 seconds</li>
          <li>Confirmation record: who, when and how</li>
        </ul>
        <span class="btn mt-m" style="width:100%">${icon('download')}Download evidence pack (PDF)</span>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Work created from this decision</h2>${pin(4)}</div>
        <div class="panel">
          <div class="inline">${tag('CRO-482')}<span class="muted">CRO Dashboard ticket</span></div>
          <div class="strong mt-s">Build the Client Slide Deck components</div>
          <div class="inline mt-s">${person('tanvir', { size: 's' })}<span class="muted">Due Mon 21 Dec</span>${pill('mute', 'To do')}</div>
        </div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Details</h2></div>
        <dl class="kv">
          <dt>Decided by</dt><dd>Tom, Stakeholder</dd>
          <dt>Meeting</dt><dd><a href="meeting-summary.html">Sprint review, 17 Dec</a></dd>
          <dt>Project</dt><dd>CRO Dashboard</dd>
          <dt>Type</dt><dd>Design approval</dd>
        </dl>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 14. Decision changes
  'decision-changes': () => appShell('decisions', `<div class="page">
  ${crumbs([['Decisions', 'decisions.html'], 'Checkout layout'])}
  <div class="head"><div class="head-main">
    <h1 class="title">The checkout layout decision changed</h1>
    <div class="meta"><span>${icon('folder')}Checkout Redesign, ${HP}</span><span>${icon('compare')}Changed in the weekly client call, Thu 17 Dec 2026</span></div>
  </div>
  <div class="head-actions">${btn('Update the tickets', 'create-tickets.html', 'btn-primary', 'ticket')}</div></div>

  <div class="sec-head"><h2 class="sec-title">Before and now</h2>${pin(1)}</div>
  <div class="cols cols-2 cols-even">
    <div class="panel">
      <div class="panel-kicker">Before<span class="push inline">${tag('D-097')}${pill('mute', 'Replaced')}</span></div>
      <p class="ver-text">Checkout <del>has three steps: details, delivery, payment.</del></p>
      <p class="hint mt-s">Decided Thu 3 Dec. Confirmed by Sarah Bennett on Fri 4 Dec.</p>
      <div class="mt-m">${say('Let’s keep it as <mark>three clear steps: details, delivery, then payment.</mark>', 'Sarah Bennett, 3 Dec', '00:27:30', '', pin(2))}</div>
    </div>
    <div class="panel">
      <div class="panel-kicker">Now<span class="push inline">${tag('D-113')}${pill('ok', 'Confirmed')}</span></div>
      <p class="ver-text">Checkout <ins>becomes a single page with the order summary on the right.</ins></p>
      <p class="hint mt-s">Decided Thu 17 Dec. Confirmed by Sarah Bennett the same day at 16:41.</p>
      <div class="mt-m">${say('Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', 'Sarah Bennett, 17 Dec', '00:14:10')}</div>
    </div>
  </div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">What changed in the requirements</h2></div>
    <table class="tbl">
      <thead><tr><th>Requirement</th><th>Before</th><th>Now</th></tr></thead>
      <tbody>
        <tr><td class="strong">Number of pages</td><td><del>3 steps</del></td><td><ins>1 page</ins></td></tr>
        <tr><td class="strong">Order summary</td><td><del>Shown on the payment step</del></td><td><ins>Always visible on the right</ins></td></tr>
        <tr><td class="strong">Step indicator</td><td><del>Needed</del></td><td><ins>Not needed</ins></td></tr>
        <tr><td class="strong">Guest checkout</td><td>Available without an account</td><td class="muted">No change</td></tr>
      </tbody>
    </table>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Who is affected</h2>${pin(3)}</div>
    <div class="banner banner-bad">
      <span class="banner-ico">${icon('alert')}</span>
      <div class="banner-main">
        <div class="banner-title">2 open tickets are still built on the old decision</div>
        <div class="banner-text">Tanvir Ahmed and Nusrat Jahan were told at 16:02, when the change was approved.</div>
      </div>
    </div>
    <table class="tbl mt-m">
      <thead><tr><th>Ticket</th><th>Assignee</th><th>Status in CRO Dashboard</th><th>What to do</th></tr></thead>
      <tbody>
        <tr><td><span class="strong">Build step 2: delivery form</span><span class="cell-sub">CHK-214</span></td><td>${person('tanvir', { size: 's' })}</td><td>${pill('info', 'In progress')}</td><td>${pill('bad', 'Needs update')}<span class="cell-sub">The delivery form moves onto the single page.</span></td></tr>
        <tr><td><span class="strong">Build step indicator</span><span class="cell-sub">CHK-215</span></td><td>${person('tanvir', { size: 's' })}</td><td>${pill('mute', 'To do')}</td><td>${pill('bad', 'No longer needed')}<span class="cell-sub">A single page has no steps to show.</span></td></tr>
      </tbody>
    </table>
  </section>
</div>`),

  // ------------------------------------------------------------------ 15. Action items
  'action-items': () => {
    const row = ({ task, sub = '', who, due, dueSub = '', src, time, tHref, ticket, ticketSub = '', status, statusSub = '' }) => `
        <tr><td><span class="strong">${task}</span>${sub ? `<span class="cell-sub">${sub}</span>` : ''}</td>
          <td>${person(who, { size: 's' })}</td>
          <td class="nowrap">${due}${dueSub ? `<span class="cell-sub">${dueSub}</span>` : ''}</td>
          <td>${ts(time, tHref)}<span class="cell-sub">${src}</span></td>
          <td class="nowrap">${ticket}${ticketSub ? `<span class="cell-sub">${ticketSub}</span>` : ''}</td>
          <td>${status}${statusSub ? `<span class="cell-sub">${statusSub}</span>` : ''}</td></tr>`;
    return appShell('actions', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Action items</h1>
    <p class="sub">What people agreed to do in meetings, tracked until it is done.</p>
  </div></div>

  <div class="figs">
    <div class="fig"><div class="fig-label">Needs your approval</div><div class="fig-value">1</div></div>
    <div class="fig"><div class="fig-label">Overdue</div><div class="fig-value">1</div></div>
    <div class="fig"><div class="fig-label">Open</div><div class="fig-value">8</div></div>
    <div class="fig"><div class="fig-label">Done on time, last 30 days</div><div class="fig-value">52 <small>of 58</small></div><div class="meter" role="img" aria-label="52 of 58 action items done on time"><i style="width:90%"></i></div></div>
  </div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Needs your approval</h2>${pin(2)}<span class="sec-note">Found by the AI in today’s sprint review</span></div>
    <div class="panel approve-item">
      <dl class="kv">
        <dt>Task</dt><dd>Implement Design Generation Engine into CRO Dashboard</dd>
        <dt>Assignee</dt><dd>${person('abdoon', { size: 's' })}</dd>
        <dt>Deadline</dt><dd>Thu 24 Dec 2026 <span class="muted" style="font-weight:400">Said as “next Thursday”.</span></dd>
        <dt>Source</dt><dd>Meeting transcript, Sprint review ${ts('00:24:50', T + '#t002450')}</dd>
        <dt>Status</dt><dd>${pill('wait', 'Pending PM approval')}</dd>
      </dl>
      <div class="approve-side">
        <div lang="bn">${say('<mark>Next Thursday-এর মধ্যে</mark> হয়ে যাবে।', 'Abdoon Nur', '00:25:04', T + '#t002450')}</div>
        <div class="inline mt-m"><span class="btn btn-primary">${icon('check')}Approve</span><span class="btn">${icon('edit')}Edit</span><span class="btn btn-quiet btn-danger">Reject</span></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">All action items</h2>${pin(1)}</div>
    <div class="filters">
      <span class="chip is-on">All</span><span class="chip">Open</span><span class="chip">Overdue</span><span class="chip">Done</span>
      <span class="select">Project <b>All</b></span>
      <span class="select">Assignee <b>All</b></span>
      <span class="select">Period <b>This week</b></span>
    </div>
    <table class="tbl">
      <thead><tr><th>Task</th><th>Assignee</th><th>Deadline</th><th>Source</th><th>Ticket${pin(3)}</th><th>Status</th></tr></thead>
      <tbody>
        ${row({ task: 'Send the test plan for the annual price test', who: 'rafiq', due: 'Wed 16 Dec', dueSub: '1 day late', src: 'A/B test planning, 15 Dec', time: '00:19:30', ticket: 'Trello card', ticketSub: 'Subscription Funnel Tests', status: pill('bad', 'Overdue') + pin(4), statusSub: 'Reminded today at 09:00' })}
        ${row({ task: 'Send the quote for the Klarna integration', who: 'farhana', due: 'Mon 21 Dec', dueSub: 'said “by Monday”', src: 'Weekly client call, 17 Dec', time: '00:21:40', ticket: 'CHK-231', ticketSub: 'CRO Dashboard', status: pill('mute', 'To do') })}
        ${row({ task: 'Share the final checkout design file', who: 'nusrat', due: 'Mon 21 Dec', src: 'Weekly client call, 17 Dec', time: '00:10:15', ticket: 'CHK-233', ticketSub: 'CRO Dashboard', status: pill('mute', 'To do') })}
        ${row({ task: 'Build the Client Slide Deck components', who: 'tanvir', due: 'Mon 21 Dec', src: 'Sprint review, 17 Dec', time: '00:19:20', tHref: T + '#t001920', ticket: 'CRO-482', ticketSub: 'CRO Dashboard', status: pill('mute', 'To do') })}
        ${row({ task: 'Update the checkout tickets to the single-page layout', who: 'tanvir', due: 'Tue 22 Dec', src: 'Weekly client call, 17 Dec', time: '00:14:55', ticket: 'CHK-232', ticketSub: 'CRO Dashboard', status: pill('info', 'In progress'), statusSub: 'From the CRO Dashboard' })}
        ${row({ task: 'Send the Klarna merchant account details', sub: 'The client’s own action item', who: 'sarah', due: 'Wed 23 Dec', src: 'Weekly client call, 17 Dec', time: '00:23:10', ticket: '<span class="muted">No ticket</span>', ticketSub: 'Sent in the client email', status: pill('mute', 'Waiting for client') })}
        ${row({ task: 'Set up the annual price test', who: 'rafiq', due: 'Wed 23 Dec', src: 'A/B test planning, 15 Dec', time: '00:24:05', ticket: 'Trello card', ticketSub: 'Subscription Funnel Tests', status: pill('mute', 'To do') })}
        ${row({ task: 'Share the updated design file', who: 'nusrat', due: 'Thu 17 Dec', src: 'Sprint review, 17 Dec', time: '00:27:05', tHref: T + '#t002705', ticket: '<span class="muted">No ticket</span>', ticketSub: 'Done the same day', status: pill('ok', 'Done'), statusSub: 'Today at 14:10' })}
      </tbody>
    </table>
    <p class="more">Showing 8 of 22 action items from this week. <span class="btn btn-s">Show more</span></p>
  </section>
</div>`);
  },

  // ------------------------------------------------------------------ 16. Create tickets
  'create-tickets': () => appShell('actions', `<div class="page">
  ${crumbs([['Action items', 'action-items.html'], 'Create tickets'])}
  <div class="head"><div class="head-main">
    <h1 class="title">Create tickets</h1>
    <div class="meta"><span>${icon('video')}Weekly client call, Thu 17 Dec</span><span>${icon('folder')}Checkout Redesign, ${HP}</span></div>
  </div></div>

  <div class="cols cols-rail">
    <div>
      <div class="f-row">
        <div class="f-label">Send to${pin(1)}</div>
        <div class="radio-cards">
          <div class="radio-card is-on"><strong>${radio(true)}CRO Dashboard</strong><span class="desc">Echologyx’s own tool, selected by default. Project CHK.</span></div>
          <div class="radio-card"><strong>${radio()}Trello</strong><span class="desc">Used by Subscription Funnel Tests.</span></div>
          <div class="radio-card"><strong>${radio()}Jira</strong><span class="desc">For projects whose client works in Jira.</span></div>
        </div>
        <p class="help">Each project can use a different tool. More tools can be connected in <a href="integrations.html">Integrations</a>.</p>
      </div>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">New tickets</h2><span class="sec-note">3 of 4 action items selected</span></div>
        <table class="tbl">
          <thead><tr><th></th><th>Ticket</th><th>Assignee</th><th>Due</th><th>Links back to</th></tr></thead>
          <tbody>
            <tr><td>${box(true)}</td><td class="strong">Send the quote for the Klarna integration</td><td>${person('farhana', { size: 's' })}</td><td class="nowrap">Mon 21 Dec</td><td class="nowrap">D-114 ${ts('00:21:40')}</td></tr>
            <tr><td>${box(true)}</td><td class="strong">Update the checkout tickets to the single-page&nbsp;layout</td><td>${person('tanvir', { size: 's' })}</td><td class="nowrap">Tue 22 Dec</td><td class="nowrap">D-113 ${ts('00:14:55')}</td></tr>
            <tr><td>${box(true)}</td><td class="strong">Share the final checkout design file</td><td>${person('nusrat', { size: 's' })}</td><td class="nowrap">Mon 21 Dec</td><td class="nowrap">D-112 ${ts('00:10:15')}</td></tr>
            <tr><td>${box(false)}</td><td><span class="muted">Send the Klarna merchant account details</span><span class="cell-sub">The client’s own item. It stays in MeetIntelli and goes into the client email.</span></td><td>${person('sarah', { size: 's' })}</td><td class="nowrap muted">Wed 23 Dec</td><td class="nowrap muted">Not sent</td></tr>
          </tbody>
        </table>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Existing tickets to update</h2>${pin(3)}<span class="sec-note">Built on the old three-step decision</span></div>
        <table class="tbl">
          <thead><tr><th></th><th>Ticket</th><th>Assignee</th><th>Current status</th><th>Update</th></tr></thead>
          <tbody>
            <tr><td>${box(true)}</td><td><span class="strong">Build step 2: delivery form</span><span class="cell-sub">CHK-214</span></td><td>${person('tanvir', { size: 's' })}</td><td>${pill('info', 'In progress')}</td><td>Add a comment with the new decision and flag the ticket</td></tr>
            <tr><td>${box(true)}</td><td><span class="strong">Build step indicator</span><span class="cell-sub">CHK-215</span></td><td>${person('tanvir', { size: 's' })}</td><td>${pill('mute', 'To do')}</td><td>Add a comment and suggest closing the ticket</td></tr>
          </tbody>
        </table>
      </section>

      <div class="inline mt-l">${btn('Create 3 tickets and update 2', 'action-items.html', 'btn-primary', 'ticket')}${btn('Back to review', 'review.html')}</div>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">How a ticket will look in the CRO&nbsp;Dashboard</h2>${pin(2)}</div>
        <div class="panel">
          <div class="inline">${tag('Task')}<span class="muted">Project CHK</span></div>
          <div class="strong mt-s" style="font-size:16px;line-height:1.35">Send the quote for the Klarna integration</div>
          <dl class="kv mt-m">
            <dt>Assignee</dt><dd>Farhana Rahman</dd>
            <dt>Due</dt><dd>Mon 21 Dec 2026</dd>
          </dl>
          <p class="mt-m" style="font-size:14.5px">Sarah Bennett asked for Klarna as a payment option at checkout. It is outside the contract (section 3.2), so we send a quote.</p>
          <div class="mt-m">${say('That’s outside our current agreement, so <mark>we’ll send you a quote by Monday.</mark>', 'Farhana Rahman', '00:21:40')}</div>
          <p class="hint mt-m">${icon('link')}Links back to decision D-114 and the transcript in MeetIntelli.</p>
        </div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">After the tickets are created</h2></div>
        <ul class="rail-list">
          <li>Each assignee is told in the CRO Dashboard.</li>
          <li>When a ticket is closed in the CRO Dashboard, the action item shows Done here.</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 17. Ask AI
  'ask-ai': () => appShell('ask', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Ask AI</h1>
    <p class="sub">Ask about any past meeting or decision. Every answer shows where it comes from.</p>
  </div></div>

  <div class="cols cols-chat">
    <div>
      <div class="chat">
        <div class="msg-q">What did Tom decide about the new CRO dashboard in our last meeting?${pin(1)}</div>
        <div class="msg-a">
          <div class="msg-kind">From your meetings</div>
          <div class="msg-body">In the December 17 meeting, Tom approved the new Client Slide Deck design. The team agreed to proceed with implementation.</div>
          <div class="srcs">
            <a class="src" href="${T}#t001835">${icon('video')}Sprint review, Thu 17 Dec. Meeting transcript reference${ts('00:18:35')}</a>${pin(2)}
            <a class="src" href="decision-detail.html">${icon('check-circle')}Decision D-111, confirmed by Tom<span class="ts-none push">Open the evidence</span></a>
          </div>
        </div>

        <div class="msg-q">Is Klarna covered by the ${HP} contract?</div>
        <div class="msg-a">
          <div class="msg-kind">From the contract and your meetings</div>
          <div class="msg-body">No. The contract covers card payments through Stripe, and PayPal. New integrations are quoted separately. Sarah Bennett asked for Klarna on 17 December and approved adding it, subject to our quote.</div>
          <div class="srcs">
            <a class="src" href="contract-scope.html">${icon('doc')}Statement of Work v1.2, sections 3.2 and 6.2<span class="ts-none push">Open the contract</span></a>
            <a class="src" href="scope-alert.html">${icon('video')}Weekly client call, Thu 17 Dec${ts('00:21:05')}</a>
          </div>
        </div>

        <div class="msg-q">What budget did Tom approve for the Client Slide Deck?</div>
        <div class="msg-a">
          <div class="msg-kind">Not in your records${pin(3)}</div>
          <div class="msg-body">I can’t find a budget for the Client Slide Deck in your meetings or documents. Tom approved the design on 17 December, but no amount was mentioned. I have not guessed one.</div>
        </div>
      </div>

      <div class="ask mt-l"><input type="text" placeholder="Ask about a meeting, a decision or a project" aria-label="Ask AI"><span class="btn btn-primary">Ask</span></div>
      <div class="suggest">
        <span class="chip">What changed in the checkout this month?</span>
        <span class="chip">What is still open for ${HP}?</span>
        <span class="chip">Who is building the Client Slide Deck?</span>
      </div>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Searching in</h2>${pin(4)}</div>
        <ul class="rail-list">
          <li class="inline">${icon('folder')}Checkout Redesign</li>
          <li class="inline">${icon('folder')}CRO Dashboard</li>
          <li class="inline">${icon('folder')}Subscription Funnel Tests</li>
        </ul>
        <p class="hint mt-m">${icon('lock')}Answers only use the projects you are a member of. Private meetings, such as interviews, are left out.</p>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Your recent questions</h2></div>
        <ul class="rail-list">
          <li>When does the new checkout launch?</li>
          <li>What did we promise Bloomwell last week?</li>
          <li>Who approved Apple Pay, and when?</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`),
};
