// Screens 7 to 11: the client's side (email, confirmation, change request) and the meeting record (summary, transcript).
import { icon, pill, ts, say, tag, pin, box, radio, btn, av, avatars, person, appShell, crumbs, tabs, tline, wave, HP } from '../lib.mjs';

const T = 'meeting-transcript.html';

// Header shared by the summary and the transcript of the 17 Dec sprint review.
const reviewHead = active => `${crumbs([['Meetings', 'meetings.html'], 'CRO Dashboard'])}
  <div class="head"><div class="head-main">
    <h1 class="title">Sprint review</h1>
    <div class="meta"><span>${icon('folder')}CRO Dashboard</span><span>${icon('clock')}Thu 17 Dec 2026, 11:00 to 11:38</span><span>${icon('globe')}Bengali + English</span>${avatars(['tom', 'farhana', 'abdoon', 'tanvir', 'nusrat'])}</div>
  </div>
  <div class="head-actions">${pill('ok', 'Approved by Farhana Rahman, 11:52')}</div></div>
  ${tabs([['Summary', 'meeting-summary.html', active === 'summary'], ['Transcript', T, active === 'transcript'], ['Decisions', 'meeting-summary.html#decisions', false, 2], ['Action items', 'meeting-summary.html#actions', false, 3]])}`;

const clientBrand = `<div class="clientpage-brand"><img src="../assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"><span>Checkout Redesign</span></div>`;

export default {
  // ------------------------------------------------------------------ 7. Confirmation email
  'client-email': () => `<div class="outside">
  <div class="mail">
    <div class="mail-bar">${icon('mail')}Inbox<span class="push">sarah.bennett@harborandpine.example</span></div>
    <div class="mail-head">
      <div class="mail-subject">Please confirm: 3 decisions from today’s call (Checkout Redesign)</div>
      <div class="mail-from">${av('farhana')}<span>Farhana Rahman, Echologyx<small>To Sarah Bennett. Thu 17 Dec 2026, 16:02</small></span>${pin(1)}</div>
    </div>
    <div class="mail-body">
      <p>Hi Sarah,</p>
      <p>Thank you for today’s call. Here is what we agreed. Please confirm, so the team can start.</p>
      <div class="mail-list">
        <div class="mail-item">
          <span class="mail-n">1</span><h3>New checkout page design approved. The team will proceed with implementation.</h3>
          ${say('We’re happy with the <mark>new checkout design. Please go ahead and build it.</mark>', 'Your words, at', '00:09:40', '', pin(2))}
        </div>
        <div class="mail-item">
          <span class="mail-n">2</span><h3>Checkout becomes a single page with the order summary on the right.</h3>
          ${say('Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', 'Your words, at', '00:14:10')}
          <div class="inline">${pill('wait', 'Changed')}<span class="muted">This replaces the three-step checkout you confirmed on 4 December.</span></div>
        </div>
        <div class="mail-item">
          <span class="mail-n">3</span><h3>Klarna is added to the project scope as a new payment gateway, subject to our quote.</h3>
          ${say('<mark>Yes, please add it.</mark> Send me the quote.', 'Your words, at', '00:22:05')}
          <div class="inline"><span class="muted">Klarna is not in the current contract. You will receive our quote by Monday 21 December.</span></div>
        </div>
      </div>
      <div class="mail-cta">
        <a class="btn btn-primary btn-l" href="client-confirmed.html">Confirm all 3 decisions</a>${pin(3)}
        <p class="hint mt-m">No account or password needed. This link is personal to you and works for 14 days.</p>
        <p class="mt-s"><a href="client-change.html">Something is not right? Request a change</a>${pin(4)}</p>
      </div>
      <p class="mt-l"><strong>One thing we need from you:</strong> the Klarna merchant account details, by Wednesday 23 December.</p>
    </div>
    <div class="mail-foot">Sent with MeetIntelli AI for Echologyx Ltd. The quotes come from the recording of the call, which you agreed to.</div>
  </div>
</div>`,

  // ------------------------------------------------------------------ 8. Confirmation page
  'client-confirmed': () => `<div class="outside">
  <div class="clientpage">
    ${clientBrand}
    <div class="stamp">${icon('check')}</div>
    <h1 class="title">Thank you, Sarah. 3 decisions confirmed.${pin(1)}</h1>
    <p class="sub">Confirmed on Thursday 17 December 2026 at 16:41. We have emailed you a copy.</p>
    <div class="rows mt-l">
      <div class="row"><span class="row-main">New checkout page design approved. The team will proceed with implementation.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
      <div class="row"><span class="row-main">Checkout becomes a single page with the order summary on the right.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
      <div class="row"><span class="row-main">Klarna is added to the project scope as a new payment gateway, subject to our quote.</span><span class="row-end">${pill('ok', 'Confirmed')}</span></div>
    </div>
    <p class="mt-l">Echologyx can now start work on these decisions.</p>
    <p class="hint mt-m">${icon('lock')}We keep your confirmation with the date, the time, your email address and the matching part of the call recording.${pin(2)}</p>
    <div class="inline mt-l"><span class="btn">${icon('download')}Download a copy</span>${btn('Request a change', 'client-change.html', 'btn-quiet')}</div>
  </div>
</div>`,

  // ------------------------------------------------------------------ 9. Request a change
  'client-change': () => `<div class="outside">
  <div class="clientpage">
    ${clientBrand}
    <div class="change-form">
      <h1 class="title">Request a change</h1>
      <p class="sub">Tell us what is not right. Farhana Rahman at Echologyx gets your note straight away.</p>
      <div class="f-row mt-l">
        <div class="f-label">Which decision?${pin(1)}</div>
        <div class="rows">
          <div class="row">${radio()}<span class="row-main">New checkout page design approved. The team will proceed with implementation.</span></div>
          <div class="row row-top">${radio(true)}<span class="row-main"><span class="row-title">Checkout becomes a single page with the order summary on the right.</span>
            <span class="mt-s" style="display:block">${say('Instead of three steps, we’d now like <mark>the whole checkout on one page, with the order summary on the right.</mark>', 'Your words, at', '00:14:10')}</span></span></div>
          <div class="row">${radio()}<span class="row-main">Klarna is added to the project scope as a new payment gateway, subject to our quote.</span></div>
        </div>
      </div>
      <div class="f-row">
        <label class="f-label" for="chg">What should it say?</label>
        <textarea class="input input-area" id="chg">One page is right. On mobile, please keep the order summary below the form.</textarea>
      </div>
      <div class="check">${box(true)}<span>Confirm the other 2 decisions now</span></div>
      <div class="inline mt-l"><a class="btn btn-primary" href="#sent">Send request</a>${pin(2)}${btn('Back to the email', 'client-email.html')}</div>
    </div>
    <div class="banner banner-ok sent-panel" id="sent">
      <span class="banner-ico">${icon('check')}</span>
      <div class="banner-main">
        <div class="banner-title">Request sent</div>
        <div class="banner-text">Farhana Rahman has your note about the checkout layout. The other 2 decisions are confirmed. You will get a new email once the wording is updated.</div>
        <p class="mt-m"><a href="client-change.html">Send another request</a></p>
      </div>
    </div>
  </div>
</div>`,

  // ------------------------------------------------------------------ 10. Meeting summary
  'meeting-summary': () => appShell('meetings', `<div class="page">
  ${reviewHead('summary')}
  <div class="cols cols-rail">
    <div>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Summary</h2>${pin(1)}</div>
        <p style="font-size:16.5px;line-height:1.55;max-width:66ch">The team reviewed the sprint with Tom. Tom approved the new Client Slide Deck design, and the team chose one fullstack Next.js app instead of a separate frontend and backend. Abdoon will add the Design Generation Engine to the CRO Dashboard by next Thursday.</p>
      </section>

      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Key points</h2>${pin(2)}</div>
        <div class="rows">
          <div class="row"><span class="row-main">Fullstack Next.js was chosen because it makes deployment simpler.</span>${ts('00:07:12', T + '#t000712')}</div>
          <div class="row"><span class="row-main">Tom approved the new Client Slide Deck design.</span>${ts('00:18:35', T + '#t001835')}</div>
          <div class="row"><span class="row-main">The Design Generation Engine goes into the CRO Dashboard next.</span>${ts('00:24:50', T + '#t002450')}</div>
          <div class="row"><span class="row-main">The updated design file is shared today.</span>${ts('00:27:05', T + '#t002705')}</div>
        </div>
      </section>

      <section class="sec" id="decisions">
        <div class="sec-head"><h2 class="sec-title">Decisions</h2>${pin(3)}<span class="sec-note">2, both confirmed</span></div>
        <div class="rows">
          <div class="row row-top">
            <div class="row-main">
              <div class="row-title">The team agreed to use fullstack Next.js instead of separate frontend and backend.</div>
              <div class="inline mt-s">${tag('Technology selection')}</div>
              <div class="mt-s" lang="bn">${say('Frontend আর backend আলাদা না রেখে <mark>fullstack Next.js ব্যবহার করলে deployment অনেক সহজ&nbsp;হবে।</mark>', 'Abdoon Nur', '00:07:12', T + '#t000712')}</div>
            </div>
            <div class="row-end">${pill('ok', 'Confirmed')}</div>
          </div>
          <div class="row row-top">
            <div class="row-main">
              <a class="row-title" href="decision-detail.html" style="color:inherit">Tom approved the new Client Slide Deck design. The team will proceed with implementation.</a>
              <div class="inline mt-s">${tag('Design approval')}<a href="decision-detail.html">Open the evidence</a></div>
              <div class="mt-s">${say('I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>', 'Tom', '00:18:35', T + '#t001835')}</div>
            </div>
            <div class="row-end">${pill('ok', 'Confirmed by Tom')}</div>
          </div>
        </div>
      </section>

      <section class="sec" id="actions">
        <div class="sec-head"><h2 class="sec-title">Action items</h2>${pin(4)}<span class="sec-note">3, of which 1 needs your approval</span></div>
        <table class="tbl">
          <thead><tr><th>Task</th><th>Assignee</th><th>Deadline</th><th>Source</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td class="strong">Implement Design Generation Engine into CRO Dashboard</td><td>${person('abdoon', { size: 's' })}</td><td class="nowrap">Thu 24 Dec<span class="cell-sub">said “next Thursday”</span></td><td>${ts('00:24:50', T + '#t002450')}</td><td>${pill('wait', 'Pending PM approval')}</td></tr>
            <tr><td class="strong">Build the Client Slide Deck components</td><td>${person('tanvir', { size: 's' })}</td><td class="nowrap">Mon 21 Dec</td><td>${ts('00:19:20', T + '#t001920')}</td><td>${pill('mute', 'To do')}<span class="cell-sub">Ticket CRO-482</span></td></tr>
            <tr><td class="strong">Share the updated design file</td><td>${person('nusrat', { size: 's' })}</td><td class="nowrap">Thu 17 Dec</td><td>${ts('00:27:05', T + '#t002705')}</td><td>${pill('ok', 'Done')}</td></tr>
          </tbody>
        </table>
      </section>
    </div>

    <aside class="rail">
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Recording</h2></div>
        <div class="player"><span class="play">${icon('play')}</span>${wave(34, 11, 0)}<span class="player-time">00:38:04</span></div>
        <p class="mt-s"><a href="${T}">Open the transcript</a></p>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">Confirmation</h2></div>
        <ul class="rail-list">
          <li>11:52 Approved by Farhana Rahman</li>
          <li>11:53 Sent to Tom by email</li>
          <li>12:07 Tom confirmed both decisions</li>
        </ul>
      </section>
      <section class="sec">
        <div class="sec-head"><h2 class="sec-title">In the meeting</h2></div>
        <ul class="stack-s">
          <li>${person('tom', { role: true })}</li>
          <li>${person('farhana', { role: true })}</li>
          <li>${person('abdoon', { role: true })}</li>
          <li>${person('tanvir', { role: true })}</li>
          <li>${person('nusrat', { role: true })}</li>
        </ul>
      </section>
    </aside>
  </div>
</div>`),

  // ------------------------------------------------------------------ 11. Transcript
  'meeting-transcript': () => {
    const note = (kind, ico, text, status, n = '') => `
  <aside class="tnote"><div class="tnote-kind">${icon(ico)}${kind}${n}</div><p>${text}</p><div class="inline">${status}</div></aside>`;
    const mixed = 'Bengali + English';
    return appShell('meetings', `<div class="page">
  ${reviewHead('transcript')}
  <div class="player">
    <span class="play">${icon('play')}</span>
    ${wave(110, 7, 0.49, [20, 53, 56, 71, 78])}
    <span class="player-time">00:18:35 / 00:38:04</span>
    <span class="tag">1x</span>
  </div>
  <div class="filters mt-m">
    <span class="seg"><span class="is-on">Key moments</span><span>Full transcript</span></span>
    <span class="tag">${icon('globe')}Bengali + English detected</span>${pin(2)}
    <span class="search">${icon('search')}Search this transcript</span>
  </div>

  <div class="tscript">
    ${tline({ t: '00:07:12', who: 'abdoon', id: 't000712', lang: mixed, bn: true, text: 'Frontend আর backend আলাদা না রেখে <mark>fullstack Next.js ব্যবহার করলে deployment অনেক সহজ&nbsp;হবে।</mark>' + pin(1) })}
    ${tline({ t: '00:07:31', who: 'farhana', lang: mixed, bn: true, text: '<mark>ঠিক আছে, তাহলে আমরা fullstack Next.js দিয়েই করছি।</mark>',
      note: note('Decision', 'check-circle', 'The team agreed to use fullstack Next.js instead of separate frontend and backend.', pill('ok', 'Confirmed'), pin(4)) })}
    <div class="tgap">11 minutes of discussion are hidden. Showing key moments only.</div>
    ${tline({ t: '00:18:35', who: 'tom', id: 't001835', lang: 'English', text: 'I like the new Client Slide Deck design. <mark>Approved. Please go ahead with implementation.</mark>' + pin(3),
      note: note('Decision', 'check-circle', 'Tom approved the new Client Slide Deck design. The team will proceed with implementation.', pill('ok', 'Confirmed by Tom') + '<a href="decision-detail.html">Evidence</a>') })}
    ${tline({ t: '00:19:20', who: 'tanvir', id: 't001920', lang: mixed, bn: true, text: 'Client Slide Deck-এর component গুলো আমি <mark>সোমবারের মধ্যে রেডি করে দেব।</mark>',
      note: note('Action item', 'list', 'Build the Client Slide Deck components', '<span>Tanvir Ahmed, Mon 21 Dec</span>' + pill('mute', 'To do')) })}
    <div class="tgap">5 minutes of discussion are hidden.</div>
    ${tline({ t: '00:24:50', who: 'farhana', id: 't002450', lang: mixed, bn: true, text: 'Abdoon ভাই, <mark>Design Generation Engine-টা CRO dashboard-এ implement করতে হবে।</mark> কবে নাগাদ শেষ করতে পারবেন?' })}
    ${tline({ t: '00:25:04', who: 'abdoon', lang: mixed, bn: true, text: '<mark>Next Thursday-এর মধ্যে</mark> হয়ে যাবে।',
      note: note('Action item', 'list', 'Implement Design Generation Engine into CRO Dashboard', '<span>Abdoon Nur, Thu 24 Dec</span>' + pill('wait', 'Pending PM approval')) })}
    ${tline({ t: '00:27:05', who: 'nusrat', id: 't002705', lang: mixed, bn: true, text: 'Updated design file <mark>আজকেই share করে দিচ্ছি।</mark>',
      note: note('Action item', 'list', 'Share the updated design file', '<span>Nusrat Jahan, today</span>' + pill('ok', 'Done')) })}
  </div>
</div>`);
  },
};
