// Screens 1 to 6: sign in, home, meetings, new meeting, live meeting, review and approve.
import { icon, pill, ts, say, tag, aiTag, pin, box, radio, btn, avatars, person, appShell, crumbs, logoMark, tline, cap, HP } from '../lib.mjs';

export default {
  // ------------------------------------------------------------------ 1. Sign in
  'sign-in': () => `<div class="signin">
  <div class="signin-form">
    <div class="brandline">${logoMark()}<span>MeetIntelli</span></div>
    <h1 class="title mt-xl">Sign in${pin(1)}</h1>
    <p class="sub">Use your Echologyx work account.</p>
    <div class="stack mt-l">
      <a class="btn" href="home.html"><span class="brand-tile">G</span>Continue with Google</a>
      <a class="btn" href="home.html"><span class="brand-tile">M</span>Continue with Microsoft</a>
    </div>
    <div class="signin-or">or</div>
    <label class="f-label" for="email">Work email</label>
    <input class="input" id="email" type="email" placeholder="name@company.com" autocomplete="off">
    <a class="btn btn-primary mt-m" href="home.html">Email me a sign-in link</a>
    <p class="hint mt-xl">${icon('mail')}Clients do not need an account. They confirm decisions from the email we send them. <a href="client-email.html">See the client email</a>${pin(2)}</p>
  </div>
  <div class="signin-side">
    <div class="signin-lines"><span>What was agreed.</span><span>What changed.</span><span>Who does what next.</span></div>
    <p>Every meeting ends with a short record that the client has confirmed.</p>
  </div>
</div>`,

  // ------------------------------------------------------------------ 2. Home
  home: () => appShell('home', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Good afternoon, Farhana</h1>
    <p class="sub">Thursday 17 December 2026</p>
  </div></div>

  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Today’s meetings</h2>${pin(1)}<a class="sec-link" href="meetings.html">All meetings</a></div>
        <div class="rows">
          <a class="row" href="meeting-summary.html">
            <span class="row-time">11:00</span>
            <span class="row-main"><span class="row-title">Sprint review</span><span class="row-sub">CRO Dashboard, 38 minutes. Tom confirmed both decisions.</span></span>
            <span class="row-end">${pill('ok', 'Confirmed')}</span>
          </a>
          <a class="row" href="live-meeting.html">
            <span class="row-time">15:00</span>
            <span class="row-main"><span class="row-title">Weekly client call</span><span class="row-sub">Checkout Redesign, ${HP}. The notetaker is recording.</span></span>
            <span class="row-end">${pill('live', 'Live, 32 min')}<span class="btn btn-s btn-dark">Open live meeting</span></span>
          </a>
          <div class="row">
            <span class="row-time">16:30</span>
            <span class="row-main"><span class="row-title">Interview: frontend developer</span><span class="row-sub">Hiring. The notetaker will join by itself.</span></span>
            <span class="row-end">${pill('mute', 'Upcoming')}</span>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Waiting for you</h2>${pin(2)}<span class="sec-note">4 items</span></div>
        <div class="rows">
          <a class="row" href="scope-alert.html">
            <span class="row-ico is-bad">${icon('alert')}</span>
            <span class="row-main"><span class="row-title">Scope alert: Klarna payment option is outside the contract</span><span class="row-sub">Checkout Redesign. Raised at 15:21 in the live call.</span></span>
            <span class="row-end"><span class="btn btn-s">Review alert</span></span>
          </a>
          <a class="row" href="action-items.html">
            <span class="row-ico is-wait">${icon('list')}</span>
            <span class="row-main"><span class="row-title">1 action item needs your approval</span><span class="row-sub">Implement Design Generation Engine into CRO Dashboard. Abdoon Nur, due Thu 24 Dec.</span></span>
            <span class="row-end"><span class="btn btn-s">Review item</span></span>
          </a>
          <a class="row" href="proposal-draft.html">
            <span class="row-ico is-info">${icon('doc')}</span>
            <span class="row-main"><span class="row-title">A proposal draft is ready</span><span class="row-sub">Tidewater Coffee. Drafted from yesterday’s discovery call.</span></span>
            <span class="row-end"><span class="btn btn-s">Open draft</span></span>
          </a>
          <a class="row" href="decisions.html">
            <span class="row-ico">${icon('mail')}</span>
            <span class="row-main"><span class="row-title">A client has not confirmed yet</span><span class="row-sub">Bloomwell. 1 decision sent 2 days ago. A reminder goes out tomorrow.</span></span>
            <span class="row-end"><span class="btn btn-s">Open decisions</span></span>
          </a>
        </div>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Last 30 days</h2>${pin(3)}</div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Meetings recorded</span><span class="stat-value">24</span></div></div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Decisions confirmed by clients</span><span class="stat-value">24 of 26</span></div><div class="meter" role="img" aria-label="24 of 26 decisions confirmed"><i style="width:92%"></i></div></div>
        <div class="stat"><div class="stat-top"><span class="stat-label">Action items done on time</span><span class="stat-value">52 of 58</span></div><div class="meter" role="img" aria-label="52 of 58 action items done on time"><i style="width:90%"></i></div></div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">New-work opportunity</h2>${pin(4)}</div>
        <a class="panel" href="opportunities.html" style="display:block;color:inherit">
          <div class="inline">${pill('info', 'New')}<span class="strong">Loyalty app</span></div>
          <div class="mt-s">${say('Next year we’re also thinking about <mark>a loyalty app for our regular customers.</mark>', 'Sarah Bennett', '00:18:20')}</div>
          <p class="hint mt-s">${HP}. Imran Hossain was told at 15:19.</p>
        </a>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 3. Meetings
  meetings: () => appShell('meetings', `<div class="page">
  <div class="head"><div class="head-main">
    <h1 class="title">Meetings${pin(1)}</h1>
    <p class="sub">Client calls, team and project meetings, one-to-ones, onboarding sessions and interviews.</p>
  </div></div>

  <div class="filters">
    <span class="select">Project <b>All</b></span>
    <span class="select">Type <b>All</b></span>
    <span class="select">Status <b>All</b></span>
    <span class="search">${icon('search')}Search meetings</span>
  </div>

  <table class="tbl">
    <thead><tr><th>Meeting</th><th>Project${pin(2)}</th><th>When</th><th>Language${pin(3)}</th><th>Captured</th><th>Status${pin(4)}</th></tr></thead>
    <tbody>
      <tr><td><a class="strong" href="live-meeting.html">Weekly client call</a><span class="cell-sub">Client call</span></td><td>Checkout Redesign<span class="cell-sub">${HP}</span></td><td class="nowrap">Today, 15:00</td><td>English</td><td class="muted">In progress</td><td>${pill('live', 'Live')}</td></tr>
      <tr><td><a class="strong" href="meeting-summary.html">Sprint review</a><span class="cell-sub">Project meeting</span></td><td>CRO Dashboard<span class="cell-sub">Internal product</span></td><td class="nowrap">Today, 11:00<span class="cell-sub">38 min</span></td><td>Bengali + English</td><td>2 decisions, 3 action items</td><td>${pill('ok', 'Confirmed')}</td></tr>
      <tr><td><span class="strong">Interview: frontend developer</span><span class="cell-sub">Candidate interview</span></td><td>Hiring<span class="cell-sub">Private</span></td><td class="nowrap">Today, 16:30</td><td class="muted">Detect</td><td class="muted">Not started</td><td>${pill('mute', 'Upcoming')}</td></tr>
      <tr><td><a class="strong" href="proposal-draft.html">Discovery call</a><span class="cell-sub">Sales call</span></td><td>Tidewater Coffee<span class="cell-sub">Prospect</span></td><td class="nowrap">Wed 16 Dec<span class="cell-sub">52 min</span></td><td>English</td><td>Proposal draft</td><td>${pill('info', 'Draft ready')}</td></tr>
      <tr><td><span class="strong">One-to-one: Farhana and Tanvir</span><span class="cell-sub">One-to-one</span></td><td>Internal<span class="cell-sub">Private</span></td><td class="nowrap">Wed 16 Dec<span class="cell-sub">25 min</span></td><td>Bengali</td><td>2 action items</td><td>${pill('ok', 'Approved')}</td></tr>
      <tr><td><span class="strong">A/B test planning</span><span class="cell-sub">Client call</span></td><td>Subscription Funnel Tests<span class="cell-sub">Bloomwell</span></td><td class="nowrap">Tue 15 Dec<span class="cell-sub">33 min</span></td><td>English</td><td>1 decision, 2 action items</td><td>${pill('wait', 'Awaiting client')}</td></tr>
      <tr><td><span class="strong">Onboarding session: new QA engineer</span><span class="cell-sub">Onboarding</span></td><td>People<span class="cell-sub">Internal</span></td><td class="nowrap">Tue 15 Dec<span class="cell-sub">44 min</span></td><td>Bengali + English</td><td>Summary, 5 action items</td><td>${pill('ok', 'Approved')}</td></tr>
      <tr><td><span class="strong">Sprint planning</span><span class="cell-sub">Project meeting</span></td><td>CRO Dashboard<span class="cell-sub">Internal product</span></td><td class="nowrap">Mon 14 Dec<span class="cell-sub">52 min</span></td><td>Bengali + English</td><td>1 decision, 6 action items</td><td>${pill('bad', 'Change requested')}</td></tr>
      <tr><td><span class="strong">Weekly client call</span><span class="cell-sub">Client call</span></td><td>Checkout Redesign<span class="cell-sub">${HP}</span></td><td class="nowrap">Thu 10 Dec<span class="cell-sub">41 min</span></td><td>English</td><td>1 decision, 3 action items</td><td>${pill('ok', 'Confirmed')}</td></tr>
      <tr><td><span class="strong">Weekly client call</span><span class="cell-sub">Client call</span></td><td>Checkout Redesign<span class="cell-sub">${HP}</span></td><td class="nowrap">Thu 3 Dec<span class="cell-sub">47 min</span></td><td>English</td><td>3 decisions, 4 action items</td><td>${pill('ok', 'Confirmed')}</td></tr>
    </tbody>
  </table>
  <p class="more">Showing the latest 10 of 32 meetings. <span class="btn btn-s">Show more</span></p>
</div>`),

  // ------------------------------------------------------------------ 4. New meeting
  'new-meeting': () => appShell('meetings', `<div class="page">
  ${crumbs([['Meetings', 'meetings.html'], 'New meeting'])}
  <div class="head"><div class="head-main"><h1 class="title">New meeting</h1></div></div>

  <div class="cols cols-rail">
    <div>
      <div class="f-row">
        <div class="f-label">Where is the meeting?${pin(1)}</div>
        <div class="radio-cards">
          <div class="radio-card is-on"><strong>${radio(true)}Online call</strong><span class="desc">The AI notetaker joins Google Meet, Zoom or Microsoft Teams.</span></div>
          <div class="radio-card"><strong>${radio()}In the room</strong><span class="desc">Record with this laptop or phone.</span></div>
          <div class="radio-card"><strong>${radio()}Already recorded</strong><span class="desc">Upload an audio or video file.</span></div>
        </div>
      </div>

      <div class="f-row">
        <div class="f-label">Meeting from your calendar</div>
        <div class="rows">
          <div class="row">${radio(true)}<span class="row-time">15:00</span><span class="row-main"><span class="row-title">Weekly client call</span><span class="row-sub">Google Meet. Sarah Bennett, Daniel Reid and 3 from Echologyx.</span></span></div>
          <div class="row">${radio()}<span class="row-time">16:30</span><span class="row-main"><span class="row-title">Interview: frontend developer</span><span class="row-sub">Zoom. 3 people.</span></span></div>
        </div>
        <p class="help">Or paste a meeting link.</p>
      </div>

      <div class="cols cols-2">
        <div class="f-row">
          <div class="f-label">Project${pin(2)}</div>
          <div class="input input-select">Checkout Redesign, ${HP}</div>
          <p class="help">Decisions and action items are filed under this project.</p>
        </div>
        <div class="f-row">
          <div class="f-label">Meeting type</div>
          <div class="input input-select">Client call</div>
          <p class="help">Client call, team or project meeting, one-to-one, onboarding, interview or sales call.</p>
        </div>
      </div>

      <div class="f-row">
        <div class="f-label">Spoken language${pin(3)}</div>
        <div class="seg"><span class="is-on">Detect automatically</span><span>Bengali</span><span>English</span><span>Bengali + English</span></div>
        <p class="help">Bengali and English mixed in the same sentence is understood.</p>
      </div>

      <div class="f-row">
        <div class="f-label">Recording consent${pin(4)}</div>
        <div class="check">${box(true)}<span>Tell everyone the meeting is recorded<small>The notetaker says so when it joins, and a recording notice stays visible.</small></span></div>
        <div class="check">${box(true)}<span>${HP} has agreed to recording for this project<small>Saved in the project settings on 5 November 2026.</small></span></div>
      </div>

      <div class="inline">${btn('Start with the AI notetaker', 'live-meeting.html', 'btn-primary', 'mic')}${btn('Cancel', 'meetings.html')}</div>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">What you get after the meeting</h2></div>
        <ul class="rail-list">
          <li>A transcript with speakers and timestamps</li>
          <li>A short summary</li>
          <li>The decisions that were made</li>
          <li>Action items with an owner and a deadline</li>
        </ul>
        <p class="hint mt-m">${icon('shield')}You approve everything before it is shared.</p>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 5. Live meeting
  'live-meeting': () => appShell('meetings', `<div class="live-head">
  <div>
    <div class="crumbs" style="margin-bottom:2px"><a href="project-overview.html">Checkout Redesign</a><span class="sep">/</span><span>${HP}</span></div>
    <h1 class="live-title">Weekly client call</h1>
  </div>
  ${pill('live', 'Recording')}
  <span class="live-timer">00:32:14</span>
  ${avatars(['sarah', 'daniel', 'farhana', 'tanvir', 'nusrat'])}
  <span class="tag">${icon('globe')}English</span>
  <span class="push inline">${btn('End meeting', 'review.html', 'btn-danger', 'stop')}${pin(5)}</span>
</div>
<div class="live">
  <div class="live-main">
    <div class="banner banner-bad">
      <span class="banner-ico">${icon('alert')}</span>
      <div class="banner-main">
        <div class="banner-title">Outside the contract: Klarna payment option${pin(2)}</div>
        <div class="banner-text">The contract covers card payments through Stripe, and PayPal (section 3.2). New integrations are quoted separately. Only your team can see this alert.</div>
      </div>
      <div class="banner-actions">${btn('See the comparison', 'scope-alert.html', 'btn-s')}</div>
    </div>

    <div class="sec-head mt-l"><h2 class="sec-title">Live transcript</h2>${pin(1)}</div>
    ${tline({ t: '00:09:40', who: 'sarah', text: 'We’re happy with the <mark>new checkout design. Please go ahead and build it.</mark>', flags: cap('decision', 'Decision') })}
    ${tline({ t: '00:14:10', who: 'sarah', text: 'One change, though. Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', flags: cap('changed', 'Decision changed since 3 Dec') })}
    ${tline({ t: '00:18:20', who: 'sarah', text: 'Next year we’re also thinking about <mark>a loyalty app for our regular customers.</mark>', flags: cap('opp', 'Opportunity. Imran Hossain was told') + pin(4) })}
    ${tline({ t: '00:21:05', who: 'sarah', text: 'Could you also <mark>add Klarna as a payment option</mark> at&nbsp;checkout?', flags: cap('scope', 'Outside the contract') })}
    ${tline({ t: '00:21:40', who: 'farhana', text: 'That’s outside our current agreement, so <mark>we’ll send you a quote by Monday.</mark>', flags: cap('action', 'Action item for Farhana Rahman, Mon 21 Dec') })}
    ${tline({ t: '00:22:05', who: 'sarah', text: '<mark>Yes, please add it.</mark> Send me the quote.', flags: cap('decision', 'Decision') })}
    ${tline({ t: '00:31:50', who: 'tanvir', text: 'For guest checkout we’ll keep the same behaviour as today.' })}
    ${tline({ t: '00:32:10', who: 'sarah', text: 'Good. And for the launch date <span class="listening"><i></i><i></i><i></i></span>', cls: 'is-now' })}
  </div>

  <aside class="live-side">
    <div class="sec-head"><h2 class="sec-title">Ask AI</h2>${pin(3)}<span class="sec-note push">Only you see this</span></div>
    <div class="chat">
      <div class="msg-q">What did we agree about guest checkout?</div>
      <div class="msg-a">
        <div class="msg-kind">From this project’s meetings</div>
        <div class="msg-body">On 3 December Sarah confirmed that guest checkout must stay available without creating an account.</div>
        <div class="srcs"><span class="src">${icon('video')}Weekly client call, Thu 3 Dec${ts('00:22:10')}</span></div>
      </div>
      <div class="msg-q">What is SCA?</div>
      <div class="msg-a">
        <div class="msg-kind">General knowledge, not from your meetings</div>
        <div class="msg-body">Strong Customer Authentication. A UK and EU rule that asks shoppers to prove who they are with two factors for most online card payments. It is usually handled by 3-D Secure.</div>
      </div>
    </div>
    <div class="ask mt-m"><input type="text" placeholder="Ask about this or any past meeting" aria-label="Ask AI"><span class="btn btn-s btn-primary">Ask</span></div>

    <section class="sec">
      <div class="sec-head"><h2 class="sec-title">Captured so far</h2></div>
      <ul class="rail-list">
        <li class="inline">${icon('check-circle')}3 decisions<span class="muted push">1 changed</span></li>
        <li class="inline">${icon('list')}1 action item</li>
        <li class="inline">${icon('alert')}1 scope alert</li>
        <li class="inline">${icon('bulb')}1 opportunity</li>
      </ul>
    </section>
  </aside>
</div>`),

  // ------------------------------------------------------------------ 6. Review and approve
  review: () => appShell('meetings', `<div class="page">
  ${crumbs([['Meetings', 'meetings.html'], 'Weekly client call'])}
  <div class="head"><div class="head-main">
    <h1 class="title">Review and approve</h1>
    <div class="meta"><span>${icon('video')}Weekly client call</span><span>${icon('folder')}Checkout Redesign, ${HP}</span><span>${icon('clock')}Thu 17 Dec, 15:00 to 15:47</span></div>
  </div></div>

  <div class="banner">
    <span class="banner-ico">${icon('edit')}</span>
    <div class="banner-main">
      <div class="banner-title">The draft was ready 4 minutes after the meeting ended${pin(1)}</div>
      <div class="banner-text">Check it, correct anything that is wrong, then approve. Nothing goes to the client or to the CRO Dashboard before you approve.</div>
    </div>
    <div class="banner-actions">${aiTag('AI draft')}</div>
  </div>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Summary</h2><span class="btn btn-s push">${icon('edit')}Edit</span></div>
    <div class="rows">
      <div class="row"><span class="row-main">${HP} approved the new checkout design, so the build can start.</span>${ts('00:09:40')}</div>
      <div class="row"><span class="row-main">The checkout changes from three steps to one page, with the order summary on the right.</span>${ts('00:14:10')}</div>
      <div class="row"><span class="row-main">The client asked for Klarna. It is outside the contract, so we send a quote by Monday.</span>${ts('00:21:05')}</div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Decisions</h2>${pin(2)}<span class="sec-note">3 found</span></div>
    <div class="rows">
      <div class="row row-top">${box(true)}
        <div class="row-main">
          <div class="row-title">New checkout page design approved. The team will proceed with implementation.</div>
          <div class="inline mt-s">${tag('Design approval')}<span class="muted">Decided by Sarah Bennett</span></div>
          <div class="mt-s">${say('We’re happy with the <mark>new checkout design. Please go ahead and build it.</mark>', 'Sarah Bennett', '00:09:40')}</div>
        </div>
        <div class="row-end"><span class="btn btn-s">${icon('edit')}Edit</span></div>
      </div>
      <div class="row row-top">${box(true)}
        <div class="row-main">
          <div class="row-title">Checkout becomes a single page with the order summary on the right.</div>
          <div class="inline mt-s">${pill('wait', 'Changed')}<span class="muted">Replaces “Checkout has three steps” from Thu 3 Dec.</span><a href="decision-changes.html">Compare the two versions</a>${pin(3)}</div>
          <div class="mt-s">${say('Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', 'Sarah Bennett', '00:14:10')}</div>
        </div>
        <div class="row-end"><span class="btn btn-s">${icon('edit')}Edit</span></div>
      </div>
      <div class="row row-top">${box(true)}
        <div class="row-main">
          <div class="row-title">Klarna is added to the project scope as a new payment gateway, subject to our quote.</div>
          <div class="inline mt-s">${tag('Scope change')}<span class="muted">Outside the contract, section 3.2.</span><a href="scope-alert.html">Open the scope alert</a></div>
          <div class="mt-s">${say('<mark>Yes, please add it.</mark> Send me the quote.', 'Sarah Bennett', '00:22:05')}</div>
        </div>
        <div class="row-end"><span class="btn btn-s">${icon('edit')}Edit</span></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2 class="sec-title">Action items</h2>${pin(4)}<span class="sec-note">4 found</span></div>
    <table class="tbl">
      <thead><tr><th>Task</th><th>Assignee</th><th>Deadline</th><th>Source</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td class="strong">Send the quote for the Klarna integration</td><td>${person('farhana', { size: 's' })}</td><td class="nowrap">Mon 21 Dec<span class="cell-sub">said “by Monday”</span></td><td>${ts('00:21:40')}</td><td>${pill('wait', 'Pending PM approval')}</td></tr>
        <tr><td class="strong">Update the checkout tickets to the single-page layout</td><td>${person('tanvir', { size: 's' })}</td><td class="nowrap">Tue 22 Dec</td><td>${ts('00:14:55')}</td><td>${pill('wait', 'Pending PM approval')}</td></tr>
        <tr><td class="strong">Share the final checkout design file</td><td>${person('nusrat', { size: 's' })}</td><td class="nowrap">Mon 21 Dec</td><td>${ts('00:10:15')}</td><td>${pill('wait', 'Pending PM approval')}</td></tr>
        <tr><td class="strong">Send the Klarna merchant account details<span class="cell-sub">Client’s own action item</span></td><td>${person('sarah', { size: 's' })}</td><td class="nowrap">Wed 23 Dec</td><td>${ts('00:23:10')}</td><td>${pill('wait', 'Pending PM approval')}</td></tr>
      </tbody>
    </table>
  </section>

  <div class="approve">
    <div class="approve-main">
      <div class="strong">When you approve</div>
      <ul class="approve-list">
        <li>${icon('check')}<span>The 3 decisions are emailed to Sarah Bennett, who confirms with one click.</span></li>
        <li>${icon('check')}<span>3 tickets are created in the CRO Dashboard, project CHK. <a href="create-tickets.html">Preview the tickets</a></span></li>
        <li>${icon('check')}<span>Tanvir Ahmed and Nusrat Jahan are told about the changed decision.</span></li>
      </ul>
    </div>
    <div class="inline">${btn('Save draft', 'meetings.html')}${btn('Approve and send', 'client-email.html', 'btn-primary btn-l', 'check')}${pin(5)}</div>
  </div>
</div>`),
};
