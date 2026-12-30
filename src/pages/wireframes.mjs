// Wireframe board: every screen on one page, in wireframe view, grouped the same way as the sitemap.
import { meta, groups, screens, screenById, demoPath, stages } from '../data.mjs';
import { docPage, icon, stageMark, featChip, pin, aiTag } from '../lib.mjs';

const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

export default function () {
  const card = s => `<article class="wf" id="s-${s.id}">
        <a class="wf-shot" href="${s.file}?view=wire&amp;notes=1" title="Open screen ${s.n} as a wireframe with its notes">
          <img class="wf-img-wire" src="assets/img/screens/${s.id}-wire.webp" width="720" height="450" loading="lazy" alt="Wireframe of screen ${s.n}, ${s.title}">
          <img class="wf-img-ui" src="assets/img/screens/${s.id}.webp" width="1440" height="900" loading="lazy" alt="Prototype view of screen ${s.n}, ${s.title}">
        </a>
        <div class="wf-head"><span class="wf-n">${s.n}</span><h4>${s.title}</h4>${stageMark(s.stage, false)}</div>
        <p class="wf-purpose">${s.purpose}</p>
        <div class="wf-foot">
          <span class="chips">${s.feats.map(f => featChip(f)).join(' ')}</span>
          <span class="wf-links"><a href="${s.file}?view=wire&amp;notes=1">Wireframe</a><a href="${s.file}">Prototype</a></span>
        </div>
      </article>`;

  const board = groups.map(g => {
    const list = screens.filter(s => s.group === g.id);
    return `<section class="wf-group" id="g-${g.id}">
      <h3 class="wf-group-head"><span>${g.name}</span><small>${count(list.length, 'screen')}</small></h3>
      <div class="wf-grid">
      ${list.map(card).join('\n      ')}
      </div>
    </section>`;
  }).join('\n    ');

  const path = demoPath.map(id => { const s = screenById[id]; return `<li><a href="${s.file}"><span class="wf-n">${s.n}</span>${s.title}</a></li>`; }).join('');

  const body = `<div class="wrap">
<header class="page-head">
  <p class="kicker"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"><span>${meta.product}</span></p>
  <h1 class="d-title">Wireframes</h1>
  <p class="d-lead">All ${screens.length} screens on one board. Open any screen to see it full size, as a wireframe or as the finished prototype, with numbered notes that explain it.</p>
  <p class="d-meta"><span>${count(screens.length, 'screen')} in ${groups.length} groups</span><span>Names, clients and figures inside the screens are sample data</span></p>
</header>
</div>

<section class="wrap d-sec" id="notation">
  <h2 class="d-h2">How to read them</h2>
  <ul class="notation">
    <li><span class="nt-sample"><span class="nt-wire"><i></i><i></i><i></i></span></span><div><b>Wireframe view</b><span>Grey boxes show the layout and the content, without colours or branding.</span></div></li>
    <li><span class="nt-sample">${pin(1)}</span><div><b>Numbered note</b><span>An orange number on a screen matches a note in the panel beside it.</span></div></li>
    <li><span class="nt-sample"><mark class="voice">spoken words</mark></span><div><b>Highlighter</b><span>Marks words that were actually said in a meeting. This is the evidence.</span></div></li>
    <li><span class="nt-sample">${aiTag()}</span><div><b>Dashed label</b><span>Written by the AI and not yet approved by a person.</span></div></li>
    <li><span class="nt-sample">${stageMark(2)}</span><div><b>Stage bars</b><span>The delivery stage in which a screen or feature arrives: ${stages.map(t => `${t.n} ${t.name.toLowerCase()}`).join(', ')}.</span></div></li>
    <li><span class="nt-sample">${featChip('F-09')}</span><div><b>Feature number</b><span>Opens the requirement in the SRD.</span></div></li>
  </ul>
  <p class="keys"><span><kbd>←</kbd><kbd>→</kbd>previous and next screen</span><span><kbd>W</kbd>switch between wireframe and prototype</span><span><kbd>N</kbd>notes on or off</span></p>
</section>

<section class="wrap d-sec" id="path">
  <h2 class="d-h2">Suggested demo path</h2>
  <p class="d-sub">${count(demoPath.length, 'screen')} that tell the story in order: one client call, from the live meeting to the confirmed record and the tickets.</p>
  <ol class="wf-path">${path}</ol>
</section>

<section class="wrap d-sec" id="board">
  <div class="board-head">
    <div><h2 class="d-h2">Wireframe board</h2><p class="d-sub">Grouped the same way as the <a href="index.html#screens">sitemap</a>.</p></div>
    <fieldset class="viewswitch">
      <legend class="vh">Show the screens as</legend>
      <label><input type="radio" name="wfview" value="wire" checked><span>Wireframes</span></label>
      <label><input type="radio" name="wfview" value="ui"><span>Prototype look</span></label>
    </fieldset>
  </div>
  <div class="board">
    ${board}
  </div>
</section>`;

  return docPage({ file: 'wireframes.html', title: 'Wireframes', active: 'wireframes', body, bodyClass: 'wf-page', description: `${meta.product}: all ${screens.length} screens as wireframes on one board.` });
}
