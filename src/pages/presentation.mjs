// Presentation for top management: the business case. Slides are drawn at 1280 x 720 and scaled to the window by deck.js.
// The address of a slide is its number: presentation.html#4 opens slide 4.
// Every number comes from src/business.mjs. The charts are drawn by assets/js/deck-viz.js: here, when the page is built,
// and again in the browser when a slider moves.
import fs from 'node:fs';
import path from 'node:path';
import { meta, pilotGate, features, milestones, screenById, deckOrder, slideNo } from '../data.mjs';
import { sources, market, marketValue, traction, gap, need, buyers, offer, model, risks, readOn } from '../business.mjs';
import { htmlDoc, icon, featChip, say, logoMark, esc } from '../lib.mjs';

// The chart code is a plain browser script. It runs here too, so the page is complete without JavaScript.
const V = (() => {
  const m = { exports: {} };
  new Function('module', 'exports', fs.readFileSync(path.resolve(import.meta.dirname, '../../assets/js/deck-viz.js'), 'utf8')).call({}, m, m.exports);
  return m.exports;
})();

const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const num = n => V.group(n);

// The four parts of the story, and the slide each one starts on.
const PARTS = [['market', 'Market'], ['need', 'Demand'], ['savings', 'Profit'], ['risks', 'Decision']];
const PART_OF = { market: 0, traction: 0, gap: 0, need: 1, buyers: 1, offer: 1, savings: 2, earn: 2, payback: 2, risks: 3, decision: 3 };

export default function () {
  const total = deckOrder.length;
  const built = {};
  const add = (id, title, inner, notes, cls = '') => { built[id] = { title, inner, notes, cls }; };

  // ---- sources: numbered in the order the slides use them
  const cited = [];
  const refNo = id => {
    if (!sources[id]) throw new Error(`Presentation: unknown source ${id}`);
    return cited.indexOf(id) + 1 || cited.push(id);
  };
  const cite = id => {
    const s = sources[id], n = refNo(id), title = esc(`${s.who}, ${s.when}. ${s.what}`);
    return s.links.length ? `<a class="cite" href="${s.links[0][1]}" target="_blank" rel="noopener" title="${title}">${n}</a>` : `<span class="cite" title="${title}">${n}</span>`;
  };
  const srcLine = (ids, more = '') => `<p class="s-src"><b>Sources</b>${ids.map(id => `<span>${cite(id)}${sources[id].who}, ${sources[id].when}</span>`).join('')}${more ? `<span class="s-src-more">${more}</span>` : ''}</p>`;
  const estimate = (text = 'Our estimate') => `<span class="tag tag-est">${text}</span>`;
  const numbersBtn = `<button type="button" class="viz-toggle" data-numbers aria-pressed="false">${icon('list')}<span>Show the numbers</span></button>`;
  const head = (title, lead = '') => `<h2 class="b-title">${title}</h2>${lead ? `\n    <p class="b-lead">${lead}</p>` : ''}`;

  // ---- the calculators start from the model, and show the same numbers the browser will show
  const view = V.view(model);
  const out = key => { if (view.out[key] == null) throw new Error(`Presentation: no value ${key}`); return `<span data-out="${key}">${view.out[key]}</span>`; };
  const shown = { hour: v => '$' + v, extra: v => V.usd(v, 1) };
  const slider = (k, name, min, max, step, hint = '') => `<label class="ctl"><span class="ctl-top"><span class="ctl-name">${name}</span><output class="ctl-val" data-val="${k}">${(shown[k] || num)(model[k])}</output></span>
          <input type="range" min="${min}" max="${max}" step="${step}" value="${model[k]}" data-k="${k}" style="--p:${((model[k] - min) / (max - min) * 100).toFixed(1)}%">${hint ? `
          <span class="ctl-hint">${hint}</span>` : ''}</label>`;
  const preset = (label, set) => `<button type="button" class="pick" data-set='${JSON.stringify(set)}' aria-pressed="${Object.entries(set).every(([k, v]) => model[k] === v)}">${label}</button>`;

  // ------------------------------------------------------------------ 1. Title
  add('title', 'The business case', `<div class="t-top"><img src="assets/img/echologyx-logo.jpg" alt="Echologyx" width="453" height="37"></div>
    <p class="t-product">${logoMark()}${meta.product}<span>The business case</span></p>
    <h1 class="t-lines"><a href="#${slideNo('market')}">A growing market.</a><a href="#${slideNo('need')}">A real need.</a><a href="#${slideNo('savings')}">A path to profit.</a></h1>
    <p class="t-promise">Why ${meta.product} is worth building: the market, the demand and the possible profit. Every number comes with its source.</p>
    <dl class="t-meta"><div><dt>Presented by</dt><dd>${meta.author}, ${meta.authorRole}</dd></div><div><dt>Date</dt><dd>${meta.date}</dd></div><div><dt>Status</dt><dd>${meta.status}</dd></div></dl>`,
    'Three questions, in this order: is there a market, do buyers need it, and can it earn money. The charts answer when you point at them, and the three profit slides have sliders. Use the arrow keys to move between slides.');

  // ------------------------------------------------------------------ 2. Market size and growth
  {
    const years = []; for (let y = market.from; y <= market.to; y++) years.push(y);
    const series = market.firms.map(f => ({ name: f.name, cls: 'main', vals: years.map(y => marketValue(f, y)), end: [V.bn(marketValue(f, market.to)), f.name] }));
    const col = i => series.map(s => s.vals[i]);
    const chart = V.lineChart({ w: 800, h: 384, pad: { t: 14, r: 276, b: 34, l: 56 }, n: years.length, fmt: 'bn',
      xTicks: years.map((y, i) => ({ at: i, text: String(y) })), tips: years.map(y => y > 2026 ? `${y}, forecast` : String(y)),
      y: { min: 0, max: 12, ticks: [0, 3, 6, 9, 12], fmt: v => v ? `$${v} bn` : '0' },
      band: { lo: years.map((_, i) => Math.min(...col(i))), hi: years.map((_, i) => Math.max(...col(i))) }, series,
      label: `Size of the market for AI meeting assistants, ${market.from} to ${market.to}, in billions of US dollars, as estimated by ${market.firms.length} research firms.` });
    const table = V.table(['Research firm', '2025', '2026', String(market.to), 'Growth a year', 'Its last forecast'],
      market.firms.map(f => [f.name, V.bn(f.y2025), V.bn(f.y2026), V.bn(marketValue(f, market.to)), f.growth.toFixed(1) + '%', `${V.bn(f.end[1])} in ${f.end[0]}`]));
    const v26 = market.firms.map(f => f.y2026), gr = market.firms.map(f => f.growth), times = market.firms.map(f => marketValue(f, market.to) / f.y2026);
    add('market', 'The market is growing fast', `${head(`The market for AI meeting assistants is growing ${Math.round(Math.min(...gr))}% to ${Math.round(Math.max(...gr))}% a year`, `Four research firms size it differently. All four expect it to about double by ${market.to}.`)}
    <div class="cols cols-market">
      <figure class="viz">
        <figcaption class="viz-head"><b>Market size, in billions of US dollars</b>${numbersBtn}</figcaption>
        <div class="viz-plot">${chart}</div>
        <div class="viz-numbers">${table}</div>
      </figure>
      <ul class="facts facts-col">
        <li><b class="fact-v">$${Math.min(...v26).toFixed(1)} to $${Math.max(...v26).toFixed(1)} bn</b><span>the market in 2026, depending on the firm</span></li>
        <li><b class="fact-v">${Math.round(Math.min(...gr))}% to ${Math.round(Math.max(...gr))}%</b><span>growth each year in the four forecasts</span></li>
        <li><b class="fact-v">${Math.min(...times).toFixed(1)} to ${Math.max(...times).toFixed(1)} times</b><span>bigger in ${market.to} than in 2026</span></li>
      </ul>
    </div>
    ${srcLine(market.firms.map(f => f.id), 'Values between the published years are calculated from each firm’s own figures.')}`,
    'Research firms model this market, they do not measure it. So we show four of them. They disagree on the size, but every one expects it to about double by 2030. Point at the chart to read a year. The button above the chart shows the same numbers as a table.');
  }

  // ------------------------------------------------------------------ 3. Proof that businesses pay
  {
    const bars = (list, max, label) => V.barChart({ w: 540, nameW: 158, valueW: 112, rowH: 50, max, label, bars: list });
    add('traction', 'Businesses already pay', `${head('Businesses already pay for AI meeting notes', 'The leading products count their users in millions, and investors value them in billions.')}
    <div class="cols cols-2">
      <figure class="viz">
        <figcaption class="viz-head"><b>People who use each product</b></figcaption>
        <div class="viz-plot">${bars(traction.users, 40, 'People who use each product, in millions, as stated by the companies.')}</div>
      </figure>
      <figure class="viz">
        <figcaption class="viz-head"><b>What investors say each company is worth</b></figcaption>
        <div class="viz-plot">${bars(traction.value, 1.5, 'Value of each company in billions of US dollars, at its latest funding round.')}</div>
      </figure>
    </div>
    <ul class="facts facts-row">
      ${traction.facts.map(f => `<li><b class="fact-v">${f.value}</b><span>${f.text}${cite(f.src)}</span></li>`).join('\n      ')}
    </ul>
    ${srcLine(['otter', 'fireflies', 'readai', 'tldv', 'granola'], 'Company figures. Each company counts its users in its own way.')}`,
    'These are the companies’ own figures, and each counts users in its own way. Read them as size, not as a ranking. The point is simple: people use these tools and businesses pay for them, 8 to 40 dollars per user each month. Close to home, Convay from Dhaka already sells Bangla and English minutes.');
  }

  // ------------------------------------------------------------------ 4. The gap
  {
    const mark = (kind, label, valueWord, note) => `<span class="gm gm-${kind}" tabindex="0" data-tip-v="${esc(valueWord)}" data-tip-l="${esc(label)}"${note ? ` data-tip-n="${esc(note)}"` : ''}>${kind === 'y' || kind === 'us' ? icon('check') : ''}<span class="vh">${valueWord}</span></span>`;
    const onlyUs = gap.rows.filter(r => r.only).length;
    add('gap', 'What the others leave out', `${head('Everyone writes notes. No product we checked gets the client to confirm them.', `Six products on sale or in early access, compared on what an agency needs. ${count(onlyUs, 'need')} of ${gap.rows.length} are met by none of them.`)}
    <table class="gap">
      <thead><tr><th scope="col" class="gap-need">What an agency needs</th>${gap.products.map(p => `<th scope="col"><b>${p.name}</b><span>${p.from}</span></th>`).join('')}<th scope="col" class="gap-us"><b>${meta.product}</b><span>planned</span></th></tr></thead>
      <tbody>
        ${gap.rows.map(r => `<tr${r.only ? ' class="is-only"' : ''}><th scope="row">${r.only ? `<mark>${r.need}</mark>` : r.need}</th>${r.cells.map((c, i) => `<td>${mark(c, `${gap.products[i].name}: ${r.need}`, gap.words[c], r.notes[i])}</td>`).join('')}<td class="gap-us">${mark('us', `${meta.product}: ${r.need}`, 'Planned', r.feats.map(f => f).join(' and ') + ' in the SRD.')}</td></tr>`).join('\n        ')}
      </tbody>
    </table>
    <p class="gap-key"><span><i class="gm gm-y">${icon('check')}</i>Yes</span><span><i class="gm gm-p"></i>Partly</span><span><i class="gm gm-n"></i>Not found</span><span><i class="gm gm-us">${icon('check')}</i>Planned</span><span class="gap-key-note">Read from each product’s public pages on ${readOn}. “Not found” means we saw no sign of it. It is not proof.</span></p>
    ${srcLine(['products'])}`,
    'We read the public pages of six products. Two honest points first. Bangla is not ours alone: Fireflies lists it, and Convay and Meetense are built for it. And Meetense partly compares new minutes with earlier decisions. What none of them shows is the three marked rows: the client’s confirmation, the contract check and new-work alerts. Those are also the three that bring money. Point at any mark to see what we found.');
  }

  // ------------------------------------------------------------------ 5. The need
  {
    const waffle = s => `<div class="waf" role="img" aria-label="${s.pct} of 100">${Array.from({ length: 100 }, (_, i) => `<i${i < s.pct ? ` class="on" style="--i:${i}"` : ''}></i>`).join('')}</div>`;
    const tones = ['low', 'main', 'ink'];
    const lost = [need.lost[2], need.lost[0], need.lost[1]];   // from the smallest loss to the largest
    add('need', 'The need behind the demand', `${head('After a meeting, the follow-up gets lost. Surveys show how often.', `Under each number: what ${meta.product} does about it.`)}
    <ul class="wafs">
      ${need.stats.map(s => `<li tabindex="0" data-tip-v="${s.pct}%" data-tip-l="${esc(s.text)}" data-tip-n="${esc(`${s.who}. ${sources[s.src].what}.`)}">${waffle(s)}<b class="waf-v">${s.pct}%</b><p>${s.text}</p><small>${s.who}, ${s.base}${cite(s.src)}</small><p class="waf-fix">${logoMark()}<span>${s.fix}</span></p></li>`).join('\n      ')}
    </ul>
    <div class="lost">
      <p><b>What it costs an agency.</b> Asked what they lose each month in work they do not bill, ${need.lost[0].share + need.lost[1].share}% of agencies said $1,000 or more.${cite('ignition')}</p>
      <div class="seg-bar" role="img" aria-label="${esc(lost.map(l => `${l.label}: ${l.share}%`).join('. '))}">${lost.map((l, i) => `<span class="viz-${tones[i]}" style="flex:${l.share}" tabindex="0" data-tip-v="${l.share}%" data-tip-l="${esc(l.label)}">${l.share}%</span>`).join('')}</div>
      <ul class="seg-key">${lost.map((l, i) => `<li><i class="viz-${tones[i]}"></i>${l.label}</li>`).join('')}</ul>
    </div>`,
    'Four surveys, four numbers, all above half. The first two are about every office. The last two are about project work and agencies. The bar below is the money: nearly nine in ten agencies lose at least 1,000 dollars a month in work they never bill. Most of these publishers sell related products, which is why each one is named. The line with the yellow mark under each number is our answer to it.');
  }

  // ------------------------------------------------------------------ 6. Who will buy
  {
    const pool = buyers.markets.reduce((s, m) => s + m.value, 0), oneIn = Math.round(pool / buyers.target / 10) * 10;
    // As many dots as firms in "1 in N": 20 across. One of them, a little off centre, is the customer.
    const dotCols = 20, dots = oneIn, hot = dotCols * 6 + 13;
    if (dots % dotCols) throw new Error(`Presentation: ${dots} dots do not fill rows of ${dotCols}`);
    const subs = ['10 to 199 people', '10 to 249 people', 'all sizes'];
    // How many of the compared products from outside Bangladesh list Bengali: read from the comparison on the gap slide.
    const bnRow = gap.rows.find(r => r.feats.includes('F-02'));
    const abroad = gap.products.map((p, i) => ({ p, cell: bnRow.cells[i] })).filter(x => x.p.from !== 'Bangladesh');
    const abroadBn = abroad.filter(x => x.cell !== 'n').length;
    add('buyers', 'Who will buy', `${head('The first buyers: agencies and outsourcing firms with 10 to 200 people', 'The buyer is the COO or the Head of Delivery. Official counts show how many firms of this kind there are.')}
    <div class="cols cols-buyers">
      <div>
        <figure class="viz">
          <figcaption class="viz-head"><b>IT-service firms and agencies, by country</b></figcaption>
          <div class="viz-plot">${V.barChart({ w: 560, nameW: 168, valueW: 84, rowH: 52, max: buyers.markets[0].value, label: 'Number of IT-service firms and agencies of the target size, by country.',
            bars: buyers.markets.map((m, i) => ({ ...m, sub: subs[i] })) })}</div>
        </figure>
        <div class="firsts">
          <h3>How we win the first ten${cite('pitch')}</h3>
          <ul>${buyers.firstTen.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="onein">
        <div class="dots" style="--cols:${dotCols}" role="img" aria-label="${dots} dots, one of them marked">${Array.from({ length: dots }, (_, i) => `<i${i === hot ? ' class="on"' : ''}></i>`).join('')}</div>
        <div class="onein-text">
          <b class="fact-v fact-v-l">1 in ${oneIn}</b>
          <p>The pitch’s goal is ${buyers.target} customers. That is one firm in every ${oneIn} of these ${num(Math.round(pool / 1000) * 1000)}.</p>
        </div>
        <p class="onein-more"><b>${buyers.bengali.speakers}</b> people speak Bengali, the ${buyers.bengali.rank} most spoken language.${cite(buyers.bengali.src)} Of the ${abroad.length} products from other countries that we compared, ${abroadBn === 1 ? 'only one lists' : `${abroadBn} list`} it.${cite('products')}</p>
      </div>
    </div>
    ${srcLine(['census', 'ons', 'basis'], 'The industry classes are broad. Not every firm in them is an agency.')}`,
    `These are official counts of firms of the right size. The industry classes are broad, so not every firm is an agency or an outsourcing company. Even so, the pitch’s goal of ${buyers.target} customers is about one firm in ${oneIn}. The count for Bangladesh is all registered firms of any size. The four points on the left are how the pitch plans to win the first ten.`);
  }

  // ------------------------------------------------------------------ 7. The offer
  add('offer', 'What we offer', `${head(`What ${meta.product} does with three sentences every agency hears`)}
    <ul class="paths">
      ${offer.map(o => { const s = screenById[o.screen]; if (!s) throw new Error(`Presentation: unknown screen ${o.screen}`); return `<li>
        <div class="path-say">${say(`<mark>${o.quote}</mark>`, o.who, o.time)}</div>
        <ol class="path-steps">${o.steps.map(t => `<li>${t}</li>`).join('')}</ol>
        <div class="path-end"><b>${o.result}</b><span>${o.feats.map(f => featChip(f)).join('')}<a href="${s.file}">${icon('play')}See it in the prototype</a></span></div>
      </li>`; }).join('\n      ')}
    </ul>
    <p class="path-foot"><span>It works in Bangla, English or both. A person approves everything before it leaves the company.</span><a class="btn" href="prototype/home.html">${icon('play')}Open the prototype</a><a class="btn" href="srd.html#features">${icon('doc')}All ${features.length} features</a></p>`,
    'Three sentences from the sample client call in the prototype. Each row ends in money: a dispute avoided, extra work paid, new work followed up. The links on the right open that screen in the prototype, if the room wants to see it.');

  // ------------------------------------------------------------------ 8. Profit 1: our own use
  add('savings', 'First profit: our own use', `${head('First profit: we save our own time, and bill work we give away today', `We use it ourselves first. <span class="only-live">Move the sliders to match what you believe.</span><span class="only-still">The numbers on the left are where we start. The pilot will measure them.</span>`)}
    <div class="cols cols-calc">
      <div class="calc">
        <p class="picks">${preset('Pilot team, 15 people', { people: model.pilotPeople })}${preset('Whole company, 170 people', { people: model.companyPeople })}</p>
        ${slider('people', 'People using it', 15, 170, 5)}
        ${slider('meetings', 'Meetings per person each week', 1, 10, 1)}
        ${slider('minutes', 'Minutes saved per meeting', 5, 20, 1, `The pitch expects ${model.minutesRange[0]} to ${model.minutesRange[1]}.${cite('pitch')}`)}
        ${slider('hour', 'Value of one hour of our time', 5, 60, 1, 'Our estimate. Finance has the real figure.')}
        ${slider('extra', 'Extra work billed each month', 0, 5000, 250, `Most agencies lose $1,000 to $5,000.${cite('ignition')}`)}
      </div>
      <div class="result">
        <p class="result-top"><span class="result-main"><b class="fact-v fact-v-l" data-neg="s.net">${out('s.net')}</b>${out('s.word')}${estimate()}</span><span class="result-side"><b>${out('s.hours')} hours</b> saved a year, the work of <b>${out('s.people')} people</b></span></p>
        <figure class="viz viz-bare"><div class="viz-plot" data-chart="savings">${view.charts.savings}</div></figure>
        <p class="result-note">That is about ${out('s.perDay')} saved per person each day. UK government trials of an AI assistant for office work measured 19 to 26 minutes.${cite('ukgov')} Running cost: $${model.runPilotRange[0]} to $${model.runPilotRange[1]} a month in the pilot.${cite('pitch')}</p>
      </div>
    </div>`,
    `Move the sliders with the room. The pitch expects ${model.minutesRange[0]} to ${model.minutesRange[1]} minutes saved per meeting. The value of one hour is our estimate, so replace it with the figure from Finance. The UK trials covered all office tasks, not only meetings, and our starting point of about ${view.out['s.perDay']} a day is far below them. One caution: time saved only becomes money when it is used for paid work.`);

  // ------------------------------------------------------------------ 9. Profit 2: selling it
  {
    const perHour = model.plans.map(p => p.price / p.hours);
    add('earn', 'Then profit from selling it', `${head('Then profit from selling it to other agencies', `With the pitch’s prices, about ${out('e.even')} customers pay for the running costs and the team. Every customer after that adds profit.`)}
    <div class="cols cols-earn">
      <figure class="viz">
        <figcaption class="viz-head"><b>Profit or loss per year, by number of paying customers</b>${estimate()}</figcaption>
        <div class="viz-plot" data-chart="earn">${view.charts.earn}</div>
        <p class="viz-foot">One recorded hour earns $${Math.min(...perHour).toFixed(2)} to $${Math.max(...perHour).toFixed(2)} and costs $${model.runHourRange[0].toFixed(2)} to $${model.runHourRange[1].toFixed(2)} to run.${cite('pitch')} List prices today: a meeting bot $0.50 an hour, speech-to-text $0.20.${cite('listprice')}</p>
      </figure>
      <div class="calc">
        ${slider('customers', 'Paying customers', 15, 150, 15, `The pitch’s goal is ${num(Object.values(model.mix).reduce((a, b) => a + b, 0))}: ${model.plans.map(p => `${model.mix[p.id]} ${p.name}`).join(', ')}.${cite('pitch')}`)}
        ${slider('hour', 'Value of one hour of our time', 5, 60, 1, 'Sets the cost of the team.')}
        <dl class="sums">
          <div><dt>Revenue a year</dt><dd>${out('e.revenue')}</dd></div>
          <div><dt>Running costs: AI services, servers</dt><dd>${out('e.running')}</dd></div>
          <div><dt>Team of ${out('e.people')} people</dt><dd>${out('e.team')}</dd></div>
          <div class="sums-total" data-neg="e.profit"><dt>${out('e.word')}</dt><dd>${out('e.profit')}</dd></div>
        </dl>
        <p class="calc-note">Plans cost $${model.plans.map(p => num(p.price)).join(', $')} a month. ${Math.round(model.margin * 100)}% of revenue is left after running costs; the pitch says ${model.marginRange[0]} to ${model.marginRange[1]}%.${cite('pitch')} The team starts at ${model.teamBase} people and grows by one for every ${model.teamPer} customers.</p>
      </div>
    </div>`,
    `Prices and the mix of plans come from the pitch. With that mix, one customer pays about ${V.usd(V.avgPrice(model), 1)} a month. Move the slider to see the year at any number of customers. The pitch’s first goal, 25 Agency customers, brings about 180,000 dollars a year. In this model that does not yet cover the team: with Agency customers alone, about ${view.out['e.evenAgency']} are needed.`);
  }

  // ------------------------------------------------------------------ 10. Profit 3: when the money comes back
  add('payback', 'When the money comes back', `${head('When the money comes back', `Building it takes about ${num(model.buildHours)} hours.${cite('pitch')} At ${out('m.hour')} an hour that is ${out('p.build')}, spent before the first sale.`)}
    <div class="cols cols-payback">
      <figure class="viz">
        <figcaption class="viz-head"><b>Money spent and earned so far</b><span class="seg" role="group" aria-label="What to count">${preset('Sales only', { own: 0 })}${preset('Sales and our own savings', { own: 1 })}</span>${numbersBtn}</figcaption>
        <div class="viz-plot" data-chart="payback">${view.charts.payback}</div>
        <div class="viz-numbers" data-rows="payback">${view.tables.payback}</div>
      </figure>
      <div class="back">
        <h3>The build cost is back in</h3>
        <dl>
          <div><dt>Sales only</dt><dd>${out('p.sales')}</dd></div>
          <div><dt>Sales and our own savings</dt><dd>${out('p.both')}</dd></div>
        </dl>
        <p>With ${out('p.ramp')} new customers a month, the middle line.</p>
        <div class="assume">${estimate('Our estimates')}<ul><li>${model.ramps.join(', ')} new customers a month, none lost</li><li>Each pays ${V.usd(V.avgPrice(model), 1)} a month, the average of the pitch’s plans</li><li>Our own savings count from August 2027, as on the first profit slide</li></ul></div>
      </div>
    </div>`,
    `Three lines, three speeds of winning customers. The dashed line marks the start of selling in August 2027. With sales alone, the middle case returns the build cost in ${view.out['p.sales']}. The switch above the chart adds our own savings, and then it is ${view.out['p.both']}. That is why the pitch says internal first. The button shows the year-end figures as a table.`);

  // ------------------------------------------------------------------ 11. Risks
  {
    const share = Math.round(model.stage1Hours / model.buildHours * 100);
    add('risks', 'Risks', `${head('The risks, and how we keep them small')}
    <div class="cols cols-risks">
      <table class="risks">
        <thead><tr><th scope="col">What could go wrong</th><th scope="col">What we do about it</th></tr></thead>
        <tbody>${risks.map(([r, a]) => `<tr><th scope="row">${r}</th><td>${a}</td></tr>`).join('')}</tbody>
      </table>
      <aside class="sidebox">
        <h3>Today’s decision covers about ${share}% of the work</h3>
        <div class="seg-bar seg-bar-s" role="img" aria-label="Stage 1: about ${model.stage1Hours} hours. Later stages: about ${num(model.buildHours - model.stage1Hours)} hours.">
          <span class="viz-main" style="flex:${model.stage1Hours}" tabindex="0" data-tip-v="${model.stage1Hours} hours" data-tip-l="Stage 1, decided today"></span><span class="viz-mute" style="flex:${model.buildHours - model.stage1Hours}" tabindex="0" data-tip-v="${num(model.buildHours - model.stage1Hours)} hours" data-tip-l="Stages 2 and 3, decided later"></span>
        </div>
        <ul class="seg-key"><li><i class="viz-main"></i><b>About ${model.stage1Hours} hours</b> for Stage 1, decided today</li><li><i class="viz-mute"></i><b>About ${num(model.buildHours - model.stage1Hours)} hours</b> for Stages 2 and 3, decided after the pilot</li></ul>
        <h4>${pilotGate.title}</h4>
        <ul class="gates">${pilotGate.items.map(g => `<li>${g.replace(/ \(.*\)$/, '')}</li>`).join('')}</ul>
        <p>Measured in the two-week pilot. Hours and gates from the ${meta.pitchRef}.</p>
      </aside>
    </div>`,
    'Five risks and what limits each one. The box on the right is the main answer to the last risk: today we decide on about a tenth of the hours. The rest is decided on 15 February, on five measured results from the pilot.');
  }

  // ------------------------------------------------------------------ 12. Decision needed
  add('decision', 'Decision needed', `<p class="ask-kicker">Decision needed today</p>
    <h2 class="ask-title">Approve Stage 1: build it, and run the internal pilot.</h2>
    <div class="ask-cols">
      <section><h3>We ask for</h3><ul><li>Approval to build Stage 1: ${count(features.filter(f => f.stage === 1).length, 'feature').replace(' ', '\u00a0')}, in about 4 weeks.</li><li>About 15 people in 2 delivery teams for a two-week pilot.</li><li>3 to 4 clients who agree to recording.</li></ul></section>
      <section><h3>You get</h3><ul><li>A confirmed record of every pilot meeting.</li><li>Results measured against five gates.</li><li>Our own numbers, to replace the estimates on these slides.</li></ul></section>
      <section><h3>Then you decide</h3><ul>${milestones.filter(m => m.what && m.when !== 'Now').map(m => `<li><b>${m.when}:</b> ${m.what.charAt(0).toLowerCase() + m.what.slice(1)}</li>`).join('')}</ul></section>
    </div>
    <p class="ask-links"><a class="btn btn-l" href="prototype/home.html">${icon('play')}Open the prototype</a><a class="btn btn-l" href="srd.html">${icon('doc')}Read the SRD</a><a class="btn btn-l" href="architecture.html">${icon('layers')}See the architecture</a></p>
    <p class="ask-note">Prices, hours, running costs and dates come from the ${meta.pitchRef}. The market figures and their sources are on the next slide.</p>`,
    'Close with the ask: approval for Stage 1 and the pilot only. Everything after that depends on the pilot results. The pilot also gives us our own numbers, which replace the estimates on the profit slides. Offer to open the prototype for questions.', 'slide-ask');

  // ------------------------------------------------------------------ 13. Sources and estimates
  {
    const ownUse = `Each of us has ${model.meetings} recorded meetings a week and saves ${model.minutes} minutes in each, and we bill ${V.usd(model.extra, 1)} of extra work a month. A meeting lasts ${Math.round(model.meetLen * 60)} minutes with ${model.perMeeting} of our people in it.`;
    const running = `Running costs: $${model.runBase} a month plus $${model.runHour.toFixed(2)} per recorded hour for our own use, and ${Math.round((1 - model.margin) * 100)}% of revenue when we sell. Both are inside the pitch’s ranges.`;
    const list = () => cited.map((id, i) => { const s = sources[id]; return `<li value="${i + 1}"><b>${s.who}</b>, ${s.when}. ${s.what}.${s.links.length ? ' ' + s.links.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join(', ') : ''}</li>`; }).join('\n      ');
    add('sources', 'Sources and estimates', () => `${head('Sources and estimates')}
    <ol class="srcs">
      ${list()}
    </ol>
    <div class="assume assume-wide">${estimate('Our estimates')}<p>These numbers are ours, not facts. One hour of our time is worth $${model.hour}. ${ownUse} ${running} After launch the product team has ${model.teamBase} people, and one more for every ${model.teamPer} customers. A person works ${num(model.personHours)} hours a year. Customers arrive at ${model.ramps.slice(0, -1).join(', ')} or ${model.ramps.at(-1)} a month and none leave. The pilot will replace these with measured numbers.</p></div>`,
    'Every number on the slides carries a small number that points here. The links open the original pages. The box at the bottom lists what we assumed ourselves: these are the numbers to challenge, and the pilot replaces them with measured ones.');
  }

  for (const id of deckOrder) if (!built[id]) throw new Error(`Presentation: slide ${id} is not written`);
  for (const id of Object.keys(built)) if (!deckOrder.includes(id)) throw new Error(`Presentation: slide ${id} is missing from deckOrder`);
  for (const id of Object.keys(PART_OF)) if (!deckOrder.includes(id)) throw new Error(`Presentation: part map names an unknown slide ${id}`);

  const parts = id => PART_OF[id] == null ? '' : `<ol class="parts" aria-label="Parts of the presentation">${PARTS.map(([first, name], k) => `<li${k === PART_OF[id] ? ' class="is-on" aria-current="true"' : ''}><a href="#${slideNo(first)}">${name}</a></li>`).join('')}</ol>
    `;

  const slides = deckOrder.map((id, i) => {
    const s = built[id];
    const n = i + 1;
    // The list of sources is written last, when every slide has named the sources it uses.
    const inner = typeof s.inner === 'function' ? s.inner() : s.inner;
    return `<section class="slide slide-${id}${s.cls ? ' ' + s.cls : ''}${n === 1 ? ' is-current' : ''}" id="${n}" data-title="${esc(s.title)}" aria-label="Slide ${n} of ${total}: ${esc(s.title)}">
  <div class="slide-in">
    ${parts(id)}${inner}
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
</nav>
<script type="application/json" id="deck-model">${JSON.stringify(model)}</script>`;

  // Set the scale before first paint, so the first slide does not jump.
  const boot = `<script>(function(){var d=document.documentElement;d.className+=' js';if(/[?&]capture=1/.test(location.search))d.setAttribute('data-capture','1');d.style.setProperty('--s',Math.min(innerWidth/1280,(innerHeight-46)/720));})();</script>\n`;

  return {
    file: 'presentation.html',
    html: htmlDoc({ title: `Presentation | ${meta.product}`, css: ['deck.css'], body, bodyClass: 'deck', headExtra: boot, scripts: ['deck.js', 'deck-viz.js'],
      description: `${meta.product}: the business case for management. Market, demand and possible profit in ${total} slides.` }),
  };
}
