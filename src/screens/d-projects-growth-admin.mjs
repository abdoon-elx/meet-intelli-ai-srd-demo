// Screens 18 to 27: projects, project overview, contract and scope, scope alert,
// opportunities, proposals, proposal draft, alerts, integrations, settings.
import { icon, pill, ts, say, tag, aiTag, pin, toggle, btn, avatars, person, appShell, crumbs, tabs, HP } from '../lib.mjs';

const SOW = 'Harbor-Pine-Statement-of-Work-v1.2.pdf';

// Header shared by the two Checkout Redesign pages (overview, contract and scope).
const projectHead = active => `${crumbs([['Projects', 'projects.html'], 'Checkout Redesign'])}
  <div class="head"><div class="head-main">
    <h1 class="title">Checkout Redesign${active === 'overview' ? pin(1) : ''}</h1>
    <div class="meta"><span>${icon('user')}${HP}</span><span>${icon('ticket')}CRO Dashboard, project CHK</span><span>${icon('clock')}Started 2 Nov 2026</span>${avatars(['sarah', 'daniel', 'farhana', 'tanvir', 'nusrat', 'imran'])}</div>
  </div></div>
  ${tabs([
    ['Overview', 'project-overview.html', active === 'overview'],
    ['Meetings', 'meetings.html', false, 7],
    ['Decisions', 'decisions.html', false, 12],
    ['Action items', 'action-items.html', false, 4],
    ['Contract and scope' + (active === 'overview' ? pin(2) : ''), 'contract-scope.html', active === 'contract'],
  ])}`;

export default {
  // ------------------------------------------------------------------ 18. Projects
  projects: () => appShell('projects', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Projects</h1>
    <p class="sub">Each project keeps its meetings, decisions, action items and contract together.</p>
  </div>
  <div class="head-actions"><span class="btn">${icon('plus')}New project</span></div></div>

  <table class="tbl">
    <thead><tr><th>Project${pin(1)}</th><th>Client</th><th class="num">Meetings</th><th class="num">Decisions</th><th class="num">Open action items</th><th>Project tool${pin(2)}</th><th>Needs attention</th></tr></thead>
    <tbody>
      <tr><td><a class="strong" href="project-overview.html">Checkout Redesign</a><span class="cell-sub">Last meeting today, 15:00</span></td><td>${HP}</td><td class="num">7</td><td class="num">12</td><td class="num">4</td><td>CRO Dashboard<span class="cell-sub">Project CHK</span></td><td><a href="scope-alert.html">${pill('bad', '1 scope alert')}</a></td></tr>
      <tr><td><span class="strong">CRO Dashboard</span><span class="cell-sub">Last meeting today, 11:00</span></td><td>Internal product</td><td class="num">9</td><td class="num">14</td><td class="num">2</td><td>CRO Dashboard<span class="cell-sub">Project CRO</span></td><td><a href="action-items.html">${pill('wait', '1 item to approve')}</a></td></tr>
      <tr><td><span class="strong">Subscription Funnel Tests</span><span class="cell-sub">Last meeting Tue 15 Dec</span></td><td>Bloomwell</td><td class="num">5</td><td class="num">7</td><td class="num">2</td><td>Trello<span class="cell-sub">Board: Funnel tests</span></td><td><a href="action-items.html">${pill('bad', '1 overdue item')}</a></td></tr>
      <tr><td><span class="strong">Tidewater Coffee</span><span class="cell-sub">Discovery call on Wed 16 Dec</span></td><td>Prospect</td><td class="num">1</td><td class="num">0</td><td class="num">0</td><td class="muted">Not connected</td><td><a href="proposal-draft.html">${pill('info', 'Proposal draft ready')}</a></td></tr>
      <tr><td><span class="strong inline">${icon('lock')}Hiring</span>${pin(3)}<span class="cell-sub">Private. Only the hiring team can open it.</span></td><td>Internal</td><td class="num">4</td><td class="num">0</td><td class="num">0</td><td class="muted">None</td><td class="muted">Nothing</td></tr>
      <tr><td><span class="strong inline">${icon('lock')}People</span><span class="cell-sub">Private. One-to-ones and onboarding sessions.</span></td><td>Internal</td><td class="num">6</td><td class="num">0</td><td class="num">0</td><td class="muted">None</td><td class="muted">Nothing</td></tr>
    </tbody>
  </table>
  <p class="more">${icon('shield')}You see the 6 projects you are a member of. Management sees all projects.</p>
</div>`),

  // ------------------------------------------------------------------ 19. Project overview
  'project-overview': () => appShell('projects', `<div class="page">
  ${projectHead('overview')}
  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Needs attention</h2>${pin(3)}</div>
        <div class="rows">
          <a class="row" href="scope-alert.html">
            <span class="row-ico is-bad">${icon('alert')}</span>
            <span class="row-main"><span class="row-title">Scope alert: Klarna payment option is outside the contract</span><span class="row-sub">Raised today at 15:21. Suggested quote: $1,620.</span></span>
            <span class="row-end"><span class="btn btn-s">Review alert</span></span>
          </a>
          <a class="row" href="decision-changes.html">
            <span class="row-ico is-wait">${icon('compare')}</span>
            <span class="row-main"><span class="row-title">The checkout layout decision changed</span><span class="row-sub">Three steps became one page. 2 tickets are still built on the old decision.</span></span>
            <span class="row-end"><span class="btn btn-s">See what changed</span></span>
          </a>
          <a class="row" href="opportunities.html">
            <span class="row-ico is-info">${icon('bulb')}</span>
            <span class="row-main"><span class="row-title">New-work opportunity: loyalty app</span><span class="row-sub">Mentioned by Sarah Bennett today. Imran Hossain was told at 15:19.</span></span>
            <span class="row-end"><span class="btn btn-s">Open</span></span>
          </a>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Latest decisions</h2><a class="sec-link" href="decisions.html">All 12 decisions</a></div>
        <div class="rows">
          <div class="row"><span class="row-date">17 Dec</span><span class="row-main">Klarna is added to the project scope as a new payment gateway, subject to our quote.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
          <a class="row" href="decision-changes.html"><span class="row-date">17 Dec</span><span class="row-main">Checkout becomes a single page with the order summary on the right.<span class="row-sub">Replaces the three-step checkout from 3 Dec.</span></span><span class="row-end">${pill('ok', 'Confirmed')}</span></a>
          <div class="row"><span class="row-date">17 Dec</span><span class="row-main">New checkout page design approved. The team will proceed with implementation.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
          <div class="row"><span class="row-date">10 Dec</span><span class="row-main">Launch date moves to 29 January.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Recent meetings</h2><a class="sec-link" href="meetings.html">All 7 meetings</a></div>
        <div class="rows">
          <a class="row" href="review.html"><span class="row-date">17 Dec</span><span class="row-main"><span class="row-title">Weekly client call</span><span class="row-sub">47 minutes. 3 decisions, 4 action items.</span></span><span class="row-end">${pill('ok', 'Confirmed')}</span></a>
          <div class="row"><span class="row-date">10 Dec</span><span class="row-main"><span class="row-title">Weekly client call</span><span class="row-sub">41 minutes. 1 decision, 3 action items.</span></span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
          <div class="row"><span class="row-date">3 Dec</span><span class="row-main"><span class="row-title">Weekly client call</span><span class="row-sub">47 minutes. 3 decisions, 4 action items.</span></span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
        </div>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Project</h2></div>
        <dl class="kv">
          <dt>Client</dt><dd>${HP}</dd>
          <dt>Project manager</dt><dd>Farhana Rahman</dd>
          <dt>Project tool</dt><dd>CRO Dashboard, project&nbsp;CHK</dd>
          <dt>Contract</dt><dd><a href="contract-scope.html">Statement of Work v1.2</a></dd>
          <dt>Recording</dt><dd>Client agreed on 5&nbsp;Nov&nbsp;2026</dd>
        </dl>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">People</h2></div>
        <ul class="stack-s">
          <li>${person('sarah', { role: true })}</li>
          <li>${person('daniel', { role: true })}</li>
          <li>${person('farhana', { role: true })}</li>
          <li>${person('tanvir', { role: true })}</li>
          <li>${person('nusrat', { role: true })}</li>
          <li>${person('imran', { role: true })}</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 20. Contract and scope
  'contract-scope': () => appShell('projects', `<div class="page">
  ${projectHead('contract')}
  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Contract</h2>${pin(1)}</div>
        <div class="panel">
          <div class="inline">
            <span class="row-ico">${icon('doc')}</span>
            <span><span class="strong">${SOW}</span><span class="row-sub">Signed 2 Nov 2026. 18 pages. Uploaded by Farhana Rahman.</span></span>
            <span class="push inline">${pill('ok', '14 scope items read')}<span class="btn btn-s">${icon('upload')}Upload a new version</span></span>
          </div>
        </div>
        <table class="tbl mt-m">
          <thead><tr><th>Section</th><th>What the contract covers</th></tr></thead>
          <tbody>
            <tr><td class="nowrap muted">3.1</td><td>Redesign of the cart and checkout pages, for desktop and mobile</td></tr>
            <tr><td class="nowrap muted">3.2</td><td>Payments: card payments through Stripe, and PayPal</td></tr>
            <tr><td class="nowrap muted">3.3</td><td>Guest checkout and account checkout</td></tr>
            <tr><td class="nowrap muted">3.4</td><td>Order confirmation page and emails</td></tr>
            <tr><td class="nowrap muted">3.5</td><td>Two rounds of design revisions</td></tr>
            <tr><td class="nowrap muted">6.2</td><td>New integrations and features that are not listed in section 3 are quoted separately</td></tr>
          </tbody>
        </table>
        <p class="more">Showing 6 of 14 scope items. <span class="btn btn-s">Show all</span></p>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Client requests checked against the contract</h2>${pin(2)}</div>
        <table class="tbl">
          <thead><tr><th>Request</th><th>Heard in</th><th>Result</th><th>Outcome</th></tr></thead>
          <tbody>
            <tr><td><a class="strong" href="scope-alert.html">Add Klarna as a payment option</a><span class="cell-sub">Section 3.2 lists Stripe and PayPal only.</span></td><td class="nowrap">Thu 17 Dec<span class="cell-sub">${ts('00:21:05')}</span></td><td>${pill('bad', 'Out of scope')}</td><td>Quote suggested: $1,620<span class="cell-sub"><a href="scope-alert.html">Review the alert</a></span></td></tr>
            <tr><td><span class="strong">Whole checkout on one page</span><span class="cell-sub">A layout change inside the redesign, section 3.1.</span></td><td class="nowrap">Thu 17 Dec<span class="cell-sub">${ts('00:14:10')}</span></td><td>${pill('ok', 'In scope')}</td><td>No extra cost<span class="cell-sub">Decision D-113</span></td></tr>
            <tr><td><span class="strong">Show delivery estimates at checkout</span><span class="cell-sub">The contract does not say.</span></td><td class="nowrap">Thu 10 Dec<span class="cell-sub">${ts('00:35:20')}</span></td><td>${pill('wait', 'Unclear')}</td><td>Marked as in scope<span class="cell-sub">By Farhana Rahman, 11 Dec</span></td></tr>
            <tr><td><span class="strong">Add Apple Pay</span><span class="cell-sub">Section 3.2 lists Stripe and PayPal only.</span></td><td class="nowrap">Thu 3 Dec<span class="cell-sub">${ts('00:15:20')}</span></td><td>${pill('bad', 'Out of scope')}</td><td>Quote accepted: $1,350<span class="cell-sub">By Sarah Bennett, 8 Dec</span></td></tr>
          </tbody>
        </table>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Extra work found</h2>${pin(3)}</div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Requests outside the contract</span><span class="stat-value">2</span></div></div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Quoted</span><span class="stat-value">$2,970</span></div></div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Accepted by the client so far</span><span class="stat-value">$1,350</span></div></div>
        <p class="hint mt-m">Without the alert, this work is often done for free.</p>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">How the check works</h2></div>
        <ul class="rail-list">
          <li>The AI reads the scope items once, when the contract is uploaded.</li>
          <li>During a meeting, each client request is compared with them.</li>
          <li>You decide what happens next: quote it, mark it as in scope, or dismiss it.</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 21. Scope alert
  'scope-alert': () => appShell('projects', `<div class="page">
  ${crumbs([['Projects', 'projects.html'], ['Checkout Redesign', 'project-overview.html'], 'Scope alert'])}
  <div class="head"><div class="head-main">
    <h1 class="title">Klarna payment option is outside the contract</h1>
    <div class="meta">${pill('bad', 'Out of scope')}<span>${icon('video')}Weekly client call, Thu 17 Dec</span><span>${icon('clock')}Raised at 15:21, during the meeting</span></div>
  </div></div>

  <div class="sec-head"><h2 class="sec-title">The request and the contract</h2>${pin(1)}</div>
  <div class="cols cols-2 cols-even">
    <div class="panel">
      <div class="panel-kicker">What the client asked</div>
      <div class="say-l">${say('Could you also <mark>add Klarna as a payment option</mark> at&nbsp;checkout?', `Sarah Bennett, ${HP}`, '00:21:05')}</div>
    </div>
    <div class="panel">
      <div class="panel-kicker">What the contract says</div>
      <div class="contract">
        <p><b>3.2 Payments.</b> The checkout accepts card payments through Stripe, and PayPal.</p>
        <p class="mt-s"><b>6.2 Change requests.</b> New integrations and features that are not listed in section 3 are quoted separately.</p>
      </div>
      <p class="hint mt-m">${icon('doc')}${SOW}, pages 6 and 11. <a href="contract-scope.html">Open the contract</a></p>
    </div>
  </div>
  <p class="verdict">${icon('alert')}<span><strong>Why it was flagged.</strong> Klarna is a new payment integration. Section 3.2 lists Stripe and PayPal only.</span></p>

  <div class="cols cols-rail mt-xl">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">What happened</h2><span class="sec-note">Thursday 17 December 2026</span></div>
        <ol class="timeline">
          <li class="is-done"><time>15:21</time><span>Sarah Bennett asked for Klarna<small>At 00:21:05 in the recording.</small></span></li>
          <li class="is-done"><time>15:21</time><span>The alert reached Farhana Rahman and Tanvir Ahmed${pin(2)}<small>A few seconds later, on the live meeting screen. Only the Echologyx team could see it.</small></span></li>
          <li class="is-done"><time>15:21</time><span>Farhana told the client it is outside the agreement<small>“We’ll send you a quote by Monday.” At 00:21:40.</small></span></li>
          <li class="is-done"><time>15:22</time><span>Sarah approved adding it, subject to the quote<small>“Yes, please add it. Send me the quote.” At 00:22:05.</small></span></li>
          <li class="is-done"><time>16:41</time><span>Sarah confirmed the decision by email<small>Decision D-114.</small></span></li>
          <li><time>21 Dec</time><span>The quote is due<small>Action item for Farhana Rahman, ticket CHK-231.</small></span></li>
        </ol>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Suggested quote</h2>${pin(3)}<span class="push">${aiTag('AI draft')}</span></div>
        <div class="quote-sum">$1,620</div>
        <p class="mt-s">36 hours of development at $45 per hour.</p>
        <ul class="rail-list mt-m">
          <li>Based on 3 similar payment integrations, which took 30 to 42 hours.</li>
          <li>The rate comes from the <a href="settings.html#rates">rate card</a>.</li>
        </ul>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Your decision</h2>${pin(4)}</div>
        <div class="stack-s">
          ${btn('Create the quote', 'action-items.html', 'btn-primary btn-wide', 'money')}
          <span class="btn btn-wide">Mark as in scope</span>
          <span class="btn btn-wide">Dismiss the alert</span>
        </div>
        <p class="hint mt-m">The AI only suggests. Nothing is sent to the client until you send it.</p>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 22. Opportunities
  opportunities: () => appShell('opps', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Opportunities</h1>
    <p class="sub">Possible new work that clients mentioned in meetings, even when they did not ask for it.</p>
  </div></div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">New today</h2>${pin(1)}</div>
    <div class="panel approve-item">
      <div>
        <div class="inline">${pill('info', 'New')}<span class="opp-name">Loyalty app</span><span class="muted">${HP}</span></div>
        <div class="say-l mt-m">${say('Next year we’re also thinking about <mark>a loyalty app for our regular customers.</mark>', 'Sarah Bennett', '00:18:20')}</div>
        <p class="hint mt-m">${icon('video')}Weekly client call, Thu 17 Dec. The client did not ask for a quote. It was only mentioned.</p>
      </div>
      <div class="approve-side">
        <div class="panel-kicker">Who was told${pin(2)}</div>
        ${person('imran', { role: true })}
        <p class="hint mt-s">Told today at 15:19, three minutes after it was said, with the quote and the timestamp.</p>
        <div class="inline mt-m"><span class="btn btn-primary">Start follow-up</span>${btn('Draft a proposal', 'proposals.html')}<span class="btn btn-quiet">Dismiss</span></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">All opportunities</h2></div>
    <div class="filters">
      <span class="chip is-on">All</span><span class="chip">New</span><span class="chip">Following up</span><span class="chip">Won</span><span class="chip">Dismissed</span>
      <span class="select">Client <b>All</b></span>
    </div>
    <table class="tbl">
      <thead><tr><th>Opportunity</th><th>Client</th><th>Heard in</th><th>Account director</th><th>Status${pin(3)}</th><th>Next step</th></tr></thead>
      <tbody>
        <tr><td class="strong">Loyalty app</td><td>${HP}</td><td>Weekly client call<span class="cell-sub">Thu 17 Dec ${ts('00:18:20')}</span></td><td>${person('imran', { size: 's' })}</td><td>${pill('info', 'New')}</td><td class="muted">Not started</td></tr>
        <tr><td class="strong">Email flows for subscribers</td><td>Bloomwell</td><td>A/B test planning<span class="cell-sub">Tue 15 Dec ${ts('00:29:10')}</span></td><td>${person('imran', { size: 's' })}</td><td>${pill('wait', 'Following up')}</td><td>Call booked for Mon 21 Dec</td></tr>
        <tr><td class="strong">Subscription funnel tests</td><td>Bloomwell</td><td>Quarterly review<span class="cell-sub">Wed 14 Oct ${ts('00:41:15')}</span></td><td>${person('imran', { size: 's' })}</td><td>${pill('ok', 'Won')}</td><td>Proposal accepted, $9,400</td></tr>
        <tr><td class="strong">Returns portal</td><td>${HP}</td><td>Weekly client call<span class="cell-sub">Thu 19 Nov ${ts('00:37:40')}</span></td><td>${person('imran', { size: 's' })}</td><td>${pill('mute', 'Dismissed')}</td><td class="muted">The client has no budget before 2028</td></tr>
      </tbody>
    </table>
  </section>
</div>`),

  // ------------------------------------------------------------------ 23. Proposals
  proposals: () => appShell('proposals', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Proposals</h1>
    <p class="sub">After a discovery call, the AI drafts the scope, hours and price. A person reviews and sends it.</p>
  </div></div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Proposals from discovery calls</h2></div>
    <table class="tbl">
      <thead><tr><th>Proposal</th><th>Client</th><th>Drafted from</th><th class="num">Hours</th><th class="num">Price${pin(2)}</th><th>Status${pin(3)}</th></tr></thead>
      <tbody>
        <tr><td><a class="strong" href="proposal-draft.html">B2B wholesale ordering portal</a>${pin(1)}</td><td>Tidewater Coffee</td><td>Discovery call<span class="cell-sub">Wed 16 Dec, 52 minutes</span></td><td class="num">610</td><td class="num">$25,850</td><td>${pill('wait', 'Draft, needs review')}<span class="cell-sub">Ready 6 minutes after the call</span></td></tr>
        <tr><td class="strong">Store speed audit</td><td>Kestrel Bikes</td><td>Discovery call<span class="cell-sub">Wed 2 Dec, 34 minutes</span></td><td class="num">60</td><td class="num">$2,700</td><td>${pill('info', 'Sent')}<span class="cell-sub">By Imran Hossain, Fri 4 Dec</span></td></tr>
        <tr><td class="strong">Subscription funnel tests</td><td>Bloomwell</td><td>Quarterly review<span class="cell-sub">Wed 14 Oct, 58 minutes</span></td><td class="num">220</td><td class="num">$9,400</td><td>${pill('ok', 'Won')}<span class="cell-sub">Accepted on Mon 26 Oct</span></td></tr>
      </tbody>
    </table>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Quotes for work outside a contract</h2><span class="sec-note">Started from scope alerts</span></div>
    <table class="tbl">
      <thead><tr><th>Quote</th><th>Client</th><th>Started from</th><th class="num">Hours</th><th class="num">Price</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td><a class="strong" href="scope-alert.html">Klarna integration</a></td><td>${HP}</td><td>Scope alert<span class="cell-sub">Thu 17 Dec</span></td><td class="num">36</td><td class="num">$1,620</td><td>${pill('wait', 'To send by Mon 21 Dec')}</td></tr>
        <tr><td class="strong">Apple Pay</td><td>${HP}</td><td>Scope alert<span class="cell-sub">Thu 3 Dec</span></td><td class="num">30</td><td class="num">$1,350</td><td>${pill('ok', 'Accepted')}<span class="cell-sub">By Sarah Bennett, 8 Dec</span></td></tr>
      </tbody>
    </table>
  </section>
</div>`),

  // ------------------------------------------------------------------ 24. Proposal draft
  'proposal-draft': () => appShell('proposals', `<div class="page">
  ${crumbs([['Proposals', 'proposals.html'], 'Tidewater Coffee'])}
  <div class="head"><div class="head-main">
    <h1 class="title">B2B wholesale ordering portal</h1>
    <div class="meta"><span>${icon('user')}Tidewater Coffee</span><span>${icon('video')}Drafted from the discovery call on Wed 16 Dec, 52 minutes</span>${aiTag('AI draft')}</div>
  </div>
  <div class="head-actions"><span class="btn">${icon('download')}Export PDF</span>${btn('Approve and send', 'proposals.html', 'btn-primary', 'check')}${pin(3)}</div></div>

  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">What the client needs</h2>${pin(1)}<span class="sec-note">In the words of Laura Meyer, Operations director</span></div>
        <div class="rows">
          <div class="row row-top"><div class="row-main"><div class="row-title">Wholesale customers order online</div><div class="mt-s">${say('Our cafés and offices still <mark>order by phone and email. We want them to order online.</mark>', 'Laura Meyer', '00:06:30')}</div></div></div>
          <div class="row row-top"><div class="row-main"><div class="row-title">Each customer sees their own prices</div><div class="mt-s">${say('Each wholesale customer has <mark>their own price list.</mark>', 'Laura Meyer', '00:14:05')}</div></div></div>
          <div class="row row-top"><div class="row-main"><div class="row-title">Live before the spring season</div><div class="mt-s">${say('We’d like to <mark>go live before the spring season.</mark>', 'Laura Meyer', '00:31:40')}</div></div></div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Scope, hours and price</h2>${pin(2)}<span class="btn btn-s push">${icon('edit')}Edit</span></div>
        <table class="tbl">
          <thead><tr><th>Work</th><th class="num">Hours</th><th class="num">Rate</th><th class="num">Price</th><th>Based on</th></tr></thead>
          <tbody>
            <tr><td class="strong">Discovery and UX design</td><td class="num">60</td><td class="num">$40</td><td class="num">$2,400</td><td>Rate card: design</td></tr>
            <tr><td class="strong">Wholesale customer accounts and login</td><td class="num">80</td><td class="num">$45</td><td class="num">$3,600</td><td>B2B Ordering Portal, 2025</td></tr>
            <tr><td class="strong">Product catalog with customer price lists</td><td class="num">120</td><td class="num">$45</td><td class="num">$5,400</td><td>Wholesale Catalog Rebuild, 2026</td></tr>
            <tr><td class="strong">Ordering and reorder flow</td><td class="num">140</td><td class="num">$45</td><td class="num">$6,300</td><td>B2B Ordering Portal, 2025</td></tr>
            <tr><td class="strong">Payment and invoicing</td><td class="num">90</td><td class="num">$45</td><td class="num">$4,050</td><td>B2B Ordering Portal, 2025</td></tr>
            <tr><td class="strong">QA and launch support</td><td class="num">70</td><td class="num">$30</td><td class="num">$2,100</td><td>Rate card: QA</td></tr>
            <tr><td class="strong">Project management</td><td class="num">50</td><td class="num">$40</td><td class="num">$2,000</td><td>Rate card: project management</td></tr>
          </tbody>
          <tfoot><tr><td>Total</td><td class="num">610</td><td></td><td class="num">$25,850</td><td>About 10 weeks</td></tr></tfoot>
        </table>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Where the numbers come from</h2></div>
        <div class="panel-kicker">Rate card, per hour</div>
        <dl class="kv">
          <dt>Design</dt><dd>$40</dd>
          <dt>Development</dt><dd>$45</dd>
          <dt>QA</dt><dd>$30</dd>
          <dt>Project management</dt><dd>$40</dd>
        </dl>
        <p class="mt-s"><a href="settings.html#rates">Open the rate card</a></p>
        <div class="panel-kicker mt-l">Similar past projects</div>
        <ul class="rail-list">
          <li>B2B Ordering Portal, 2025<span class="row-sub">640 hours</span></li>
          <li>Wholesale Catalog Rebuild, 2026<span class="row-sub">580 hours</span></li>
        </ul>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Not included</h2></div>
        <ul class="rail-list">
          <li>Connection to the accounting system</li>
          <li>Product photos and texts</li>
        </ul>
        <p class="hint mt-m">The client did not ask for these in the call. Add them if needed.</p>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 25. Alerts
  alerts: () => {
    const al = ({ time, kind = '', ico, title, sub, to, href, cta = 'Open', extraTo = '', extraEnd = '' }) => `
      <a class="row" href="${href}">
        <span class="row-time">${time}</span>
        <span class="row-ico${kind ? ' is-' + kind : ''}">${icon(ico)}</span>
        <span class="row-main"><span class="row-title">${title}</span><span class="row-sub">${sub}</span></span>
        <span class="row-to"><span class="row-sub">Sent to${extraTo}</span>${to}</span>
        <span class="row-end"><span class="btn btn-s">${cta}</span>${extraEnd}</span>
      </a>`;
    return appShell('', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Alerts${pin(1)}</h1>
    <p class="sub">Everything that needs someone’s attention, in one list.</p>
  </div></div>

  <div class="filters">
    <span class="chip is-on">All</span><span class="chip">Confirmations</span><span class="chip">Changed decisions</span><span class="chip">Scope</span><span class="chip">Opportunities</span><span class="chip">Overdue</span>
    <span class="select">Project <b>All</b></span>
  </div>

  <div class="cols cols-rail">
    <div>
      <div class="sec-head"><h2 class="sec-title">Today</h2><span class="sec-note">Thursday 17 December</span></div>
      <div class="rows rows-al">
        ${al({ time: '16:41', kind: 'ok', ico: 'check-circle', title: 'Sarah Bennett confirmed 3 decisions', sub: `Checkout Redesign, ${HP}. One click from the email.`, to: 'Farhana Rahman, project manager', href: 'decisions.html', extraTo: pin(2), extraEnd: pin(3), cta: 'Open decisions' })}
        ${al({ time: '16:02', kind: 'wait', ico: 'compare', title: 'The checkout layout decision changed', sub: 'Three steps became one page. 2 tickets are built on the old decision.', to: 'Tanvir Ahmed and Nusrat Jahan, who build it', href: 'decision-changes.html', cta: 'See what changed' })}
        ${al({ time: '15:21', kind: 'bad', ico: 'alert', title: 'Scope alert: Klarna payment option is outside the contract', sub: 'Raised during the weekly client call. Suggested quote: $1,620.', to: 'Farhana Rahman and Tanvir Ahmed, in the meeting', href: 'scope-alert.html', cta: 'Review alert' })}
        ${al({ time: '15:19', kind: 'info', ico: 'bulb', title: 'New-work opportunity: loyalty app', sub: `Mentioned by Sarah Bennett, ${HP}.`, to: 'Imran Hossain, account director', href: 'opportunities.html' })}
        ${al({ time: '12:07', kind: 'ok', ico: 'check-circle', title: 'Tom confirmed 2 decisions', sub: 'CRO Dashboard, sprint review.', to: 'Farhana Rahman, project manager', href: 'decision-detail.html', cta: 'Open evidence' })}
        ${al({ time: '11:42', kind: 'wait', ico: 'list', title: '1 action item needs approval', sub: 'Implement Design Generation Engine into CRO Dashboard. Abdoon Nur, due Thu 24 Dec.', to: 'Farhana Rahman, project manager', href: 'action-items.html', cta: 'Review item' })}
        ${al({ time: '09:00', kind: 'bad', ico: 'clock', title: 'Overdue: send the test plan for the annual price test', sub: 'Subscription Funnel Tests. Due Wed 16 Dec.', to: 'Rafiq Islam, the owner, and Farhana Rahman', href: 'action-items.html' })}
      </div>

      <div class="sec-head mt-xl"><h2 class="sec-title">Yesterday</h2><span class="sec-note">Wednesday 16 December</span></div>
      <div class="rows rows-al">
        ${al({ time: '17:05', ico: 'doc', kind: 'info', title: 'A proposal draft is ready: Tidewater Coffee', sub: 'B2B wholesale ordering portal. 610 hours, $25,850.', to: 'Imran Hossain and Farhana Rahman', href: 'proposal-draft.html', cta: 'Open draft' })}
        ${al({ time: '10:30', ico: 'edit', kind: 'bad', title: 'Tom asked for a change to a decision', sub: 'CRO Dashboard, D-106. “Please add CSV too.”', to: 'Farhana Rahman, project manager', href: 'decisions.html', cta: 'Open decisions' })}
      </div>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Who is told about what</h2></div>
        <ul class="rail-list">
          <li><span class="strong">Scope alert</span><span class="row-sub">The project manager and the developers in the meeting</span></li>
          <li><span class="strong">Changed decision</span><span class="row-sub">Everyone with an open ticket on the old decision</span></li>
          <li><span class="strong">New-work opportunity</span><span class="row-sub">The account director</span></li>
          <li><span class="strong">Overdue action item</span><span class="row-sub">The owner, then the project manager</span></li>
          <li><span class="strong">Client confirmation</span><span class="row-sub">The project manager</span></li>
        </ul>
        <p class="mt-m"><a href="settings.html#alerts">Change this in Settings</a></p>
      </section>
    </aside>
  </div>
</div>`);
  },

  // ------------------------------------------------------------------ 26. Integrations
  integrations: () => {
    const it = (letter, name, sub, on, note = '') => `
        <div class="row"><span class="tile">${letter}</span>
          <span class="row-main"><span class="row-title">${name}</span><span class="row-sub">${sub}</span></span>
          <span class="row-end">${on ? pill('ok', 'Connected') + '<span class="btn btn-s">Manage</span>' : (note ? `<span class="muted">${note}</span>` : '') + '<span class="btn btn-s btn-primary">Connect</span>'}</span></div>`;
    return appShell('integrations', `<div class="page page-narrow">
  <div class="head"><div class="head-main">
    <h1 class="title">Integrations</h1>
    <p class="sub">MeetIntelli works with the tools the team already uses.</p>
  </div></div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Calendar</h2>${pin(1)}<span class="sec-note">Tells MeetIntelli which meetings to join</span></div>
    <div class="rows">
      ${it('G', 'Google Calendar', 'Connected with your work account. Meetings with a video link are joined automatically.', true)}
      ${it('O', 'Outlook Calendar', 'For teams that plan meetings in Microsoft 365.', false)}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Meeting platforms</h2>${pin(2)}<span class="sec-note">Where the AI notetaker joins</span></div>
    <div class="rows">
      ${it('M', 'Google Meet', 'The notetaker joins as “MeetIntelli Notetaker” and says that the meeting is recorded.', true)}
      ${it('Z', 'Zoom', 'The notetaker joins as a participant.', true)}
      ${it('T', 'Microsoft Teams', 'The notetaker joins as a participant.', true)}
    </div>
    <p class="hint mt-s">${icon('mic')}Meetings in the room are recorded from a laptop or phone, and existing recordings can be uploaded. Neither needs a connection.</p>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Project tools</h2>${pin(3)}<span class="sec-note">Where tickets are created</span></div>
    <div class="rows">
      ${it('C', 'CRO Dashboard', 'Echologyx’s own tool. Selected by default when tickets are created.', true)}
      ${it('T', 'Trello', 'Used by Subscription Funnel Tests.', true)}
      ${it('J', 'Jira', 'For projects whose client works in Jira.', true)}
      ${it('+', 'Another project tool', 'Asana, ClickUp, Linear and others can be added when a team needs them.', false, 'On request')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Email</h2><span class="sec-note">Confirmation emails and alerts</span></div>
    <div class="rows">
      ${it('@', 'Company email', 'Confirmation emails to clients are sent in the project manager’s name.', true)}
    </div>
  </section>
</div>`);
  },

  // ------------------------------------------------------------------ 27. Settings
  settings: () => {
    const set = (title, sub, control) => `
        <div class="setting"><div class="setting-main">${title}<small>${sub}</small></div>${control}</div>`;
    return appShell('settings', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Settings</h1>
    <p class="sub">Company-wide rules. Only management and admins can change them.</p>
  </div></div>

  <div class="cols cols-settings">
    <nav class="subnav" aria-label="Settings sections">
      <a href="#languages">Languages</a>
      <a href="#consent">Recording and consent</a>
      <a href="#approvals">Approvals</a>
      <a href="#alerts">Alerts</a>
      <a href="#rates">Rate card</a>
      <a href="#people">People and roles</a>
    </nav>

    <div>
      <section class="sec" id="languages">
        <div class="sec-head"><h2 class="sec-title">Languages</h2>${pin(1)}</div>
        ${set('Bengali', 'Spoken Bengali is transcribed in Bengali script.', toggle(true))}
        ${set('English', 'Including English spoken with a Bengali accent.', toggle(true))}
        ${set('Bengali and English mixed in one sentence', 'How most of our team meetings sound.', toggle(true))}
        ${set('Summaries, decisions and action items are written in', 'Whatever language was spoken.', '<span class="select"><b>English</b></span>')}
      </section>

      <section class="sec" id="consent">
        <div class="sec-head"><h2 class="sec-title">Recording and consent</h2>${pin(2)}</div>
        ${set('The notetaker announces itself when it joins', 'Everyone hears that the meeting is recorded.', toggle(true))}
        ${set('Ask a new client for consent before the first recording', 'The answer is saved in the project.', toggle(true))}
        ${set('Do not record meetings marked as private', 'For example salary talks.', toggle(true))}
        ${set('Keep audio and transcripts for', 'After that they are deleted. A client can ask for deletion earlier.', '<span class="select"><b>12 months</b></span>')}
      </section>

      <section class="sec" id="approvals">
        <div class="sec-head"><h2 class="sec-title">Approvals</h2></div>
        ${set('A project manager approves before anything is sent to a client', 'This rule cannot be switched off.', '<span class="tag">' + icon('lock') + 'Always on</span>')}
        ${set('A project manager approves before tickets are created', 'Turn off to create tickets straight from the AI draft.', toggle(true))}
      </section>

      <section class="sec" id="alerts">
        <div class="sec-head"><h2 class="sec-title">Alerts</h2>${pin(3)}</div>
        <table class="tbl">
          <thead><tr><th>Alert</th><th>Who is told</th><th>How</th></tr></thead>
          <tbody>
            <tr><td class="strong">Request outside the contract</td><td>The project manager and the developers in the meeting</td><td>On the live meeting screen, and by email</td></tr>
            <tr><td class="strong">Changed decision</td><td>Everyone with an open ticket on the old decision</td><td>In the app and by email</td></tr>
            <tr><td class="strong">New-work opportunity</td><td>The account director</td><td>By email, the same day</td></tr>
            <tr><td class="strong">Overdue action item</td><td>The owner, then the project manager</td><td>Each morning at 09:00</td></tr>
            <tr><td class="strong">Client has not confirmed</td><td>The client gets a reminder after 3 days</td><td>By email</td></tr>
          </tbody>
        </table>
      </section>

      <section class="sec" id="rates">
        <div class="sec-head"><h2 class="sec-title">Rate card</h2>${pin(4)}<span class="sec-note">Used to price proposal drafts and quotes</span><span class="btn btn-s push">${icon('edit')}Edit rates</span></div>
        <table class="tbl" style="max-width:460px">
          <thead><tr><th>Type of work</th><th class="num">Rate per hour</th></tr></thead>
          <tbody>
            <tr><td class="strong">Design</td><td class="num">$40</td></tr>
            <tr><td class="strong">Development</td><td class="num">$45</td></tr>
            <tr><td class="strong">QA</td><td class="num">$30</td></tr>
            <tr><td class="strong">Project management</td><td class="num">$40</td></tr>
          </tbody>
        </table>
      </section>

      <section class="sec" id="people">
        <div class="sec-head"><h2 class="sec-title">People and roles</h2><span class="sec-note">7 of 15 pilot users shown</span></div>
        <table class="tbl">
          <thead><tr><th>Person</th><th>Role in MeetIntelli</th><th>Can see</th></tr></thead>
          <tbody>
            <tr><td>${person('farhana', { size: 's' })}</td><td>Project manager</td><td>Own projects</td></tr>
            <tr><td>${person('mahmud', { size: 's' })}</td><td>Project manager</td><td>Own projects</td></tr>
            <tr><td>${person('imran', { size: 's' })}</td><td>Account director</td><td>Own clients, opportunities and proposals</td></tr>
            <tr><td>${person('abdoon', { size: 's' })}</td><td>Team member</td><td>Own projects</td></tr>
            <tr><td>${person('tanvir', { size: 's' })}</td><td>Team member</td><td>Own projects</td></tr>
            <tr><td>${person('nusrat', { size: 's' })}</td><td>Team member</td><td>Own projects</td></tr>
            <tr><td>${person('rafiq', { size: 's' })}</td><td>Team member</td><td>Own projects</td></tr>
          </tbody>
        </table>
        <p class="hint mt-m">${icon('mail')}Clients are not listed here. They never need an account.</p>
      </section>
    </div>
  </div>
</div>`);
  },
};
