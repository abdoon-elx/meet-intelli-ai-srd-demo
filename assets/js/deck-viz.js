/* MeetIntelli AI presentation: the charts and calculators of the business slides.
   One file, used twice. The build (src/pages/presentation.mjs) runs it to draw every chart into the page,
   so the slides and the PDF are complete without JavaScript. In the browser it adds the details on hover,
   the sliders and the switches, and redraws the charts that depend on a number when it changes.
   No library. Colours and sizes of the marks are in deck.css. */
(function (root) {
  'use strict';

  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MINUS = '\u2212';

  // ------------------------------------------------------------ Numbers as text
  function group(n) { return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  /** $105,700 or −$12,400, rounded to the nearest hundred unless told otherwise. */
  function usd(n, step) { step = step || 100; var v = Math.round(n / step) * step; return (v < 0 ? MINUS : '') + '$' + group(v); }
  /** $106k, −$12k or $1.4M. */
  function usdK(n) {
    var a = Math.abs(n), s = n < 0 && Math.round(a) > 0 ? MINUS : '';
    if (a >= 999500) { var m = Math.round(a / 100000) / 10; return s + '$' + (m % 1 ? m.toFixed(1) : m) + 'M'; }
    if (a >= 1000) return s + '$' + Math.round(a / 1000) + 'k';
    return s + '$' + Math.round(a);
  }
  function bn(v) { return '$' + v.toFixed(1) + ' bn'; }
  /** A list price: $14 or $39.75. */
  function price(v) { return '$' + (v % 1 ? v.toFixed(2) : v); }
  var FORMAT = { bn: bn, usdk: usdK, usd: function (v) { return usd(v, 1); }, plain: function (v) { return group(v); } };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r1(n) { return Math.round(n * 10) / 10; }

  // ------------------------------------------------------------ The model
  // M is the object `model` from src/business.mjs. Every function here is plain arithmetic.
  function customersIn(mix) { var c = 0; for (var k in mix) c += mix[k]; return c; }
  /** What one customer pays a month on average, with the pitch's mix of plans. */
  function avgPrice(M) { var t = 0; M.plans.forEach(function (p) { t += p.price * M.mix[p.id]; }); return t / customersIn(M.mix); }

  /** Our own use: time saved and extra work billed, against the running cost. Per year. */
  function savings(M) {
    var hours = M.people * M.meetings * 52 * M.minutes / 60;
    var recorded = M.people * M.meetings * 52 * M.meetLen / M.perMeeting;
    var time = hours * M.hour, extra = M.extra * 12, run = M.runBase * 12 + recorded * M.runHour;
    return { hours: hours, people: hours / M.personHours, time: time, extra: extra, run: run, net: time + extra - run, perDay: M.meetings * M.minutes / 5 };
  }
  /** Selling it: one year with this many customers. */
  function earn(M, customers) {
    var revenue = customers * avgPrice(M) * 12;
    var running = revenue * (1 - M.margin);
    var people = M.teamBase + customers / M.teamPer;
    var team = people * M.personHours * M.hour;
    return { customers: customers, revenue: revenue, running: running, people: people, team: team, profit: revenue - running - team };
  }
  /** Customers needed before the year ends without a loss, at one monthly price. */
  function evenAt(M, price) {
    var perCustomer = price * 12 * M.margin - M.personHours * M.hour / M.teamPer;
    return perCustomer > 0 ? M.teamBase * M.personHours * M.hour / perCustomer : Infinity;
  }
  /** Money spent and earned so far, month by month, for each pace of winning customers.
      Point 0 is the start; point t + 1 is the end of month t. `back` is the month in which the total returns to zero. */
  function payback(M, own) {
    var build = M.buildHours * M.hour / M.buildMonths, saved = savings(M).net / 12, price = avgPrice(M);
    return M.ramps.map(function (ramp, k) {
      var total = 0, pts = [0], back = -1;
      for (var t = 0; t < M.months; t++) {
        if (t < M.buildMonths) total -= build;
        else {
          var c = ramp * (t - M.buildMonths + 1);
          total += c * price * M.margin - (M.teamBase + c / M.teamPer) * (M.personHours / 12) * M.hour + (own ? saved : 0);
        }
        pts.push(total);
        if (back < 0 && t >= M.buildMonths && total >= 0) back = t;
      }
      return { name: M.rampNames[k], ramp: ramp, pts: pts, back: back };
    });
  }
  /** What one person costs a month: the work done by hand, and our own plans when they are full.
      `fits` is how many people cause the hours a plan includes. */
  function perPerson(M) {
    var each = M.meetings * 52 / 12 * M.meetLen / M.perMeeting;   // hours recorded because of one person
    var hours = M.meetings * 52 / 12 * M.minutes / 60;            // hours of note work one person does by hand
    var fits = M.plans.map(function (p) { return p.hours / each; });
    return { hours: hours, hand: hours * M.hour, fits: fits, seats: M.plans.map(function (p, i) { return p.price / fits[i]; }) };
  }
  function monthName(M, t) { return MONTH[t % 12] + ' ' + (M.startYear + Math.floor(t / 12)); }

  // ------------------------------------------------------------ Drawing
  /** A bar with one rounded end, the end the value grows towards. The other end stays square, on the baseline. */
  function barPath(x, y, w, h, end) {
    var q = Math.min(4, end === 'top' || end === 'bottom' ? h : w, (end === 'top' || end === 'bottom' ? w : h) / 2);
    x = r1(x); y = r1(y); w = r1(w); h = r1(h);
    if (end === 'right') return 'M' + x + ',' + y + 'H' + (x + w - q) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + q) + 'V' + (y + h - q) + 'Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - q) + ',' + (y + h) + 'H' + x + 'Z';
    if (end === 'left') return 'M' + (x + w) + ',' + y + 'H' + (x + q) + 'Q' + x + ',' + y + ' ' + x + ',' + (y + q) + 'V' + (y + h - q) + 'Q' + x + ',' + (y + h) + ' ' + (x + q) + ',' + (y + h) + 'H' + (x + w) + 'Z';
    if (end === 'top') return 'M' + x + ',' + (y + h) + 'V' + (y + q) + 'Q' + x + ',' + y + ' ' + (x + q) + ',' + y + 'H' + (x + w - q) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + q) + 'V' + (y + h) + 'Z';
    return 'M' + x + ',' + y + 'V' + (y + h - q) + 'Q' + x + ',' + (y + h) + ' ' + (x + q) + ',' + (y + h) + 'H' + (x + w - q) + 'Q' + (x + w) + ',' + (y + h) + ' ' + (x + w) + ',' + (y + h - q) + 'V' + y + 'Z';
  }
  function tipAttrs(value, label, note) {
    return ' tabindex="0" data-tip-v="' + esc(value) + '" data-tip-l="' + esc(label) + '"' + (note ? ' data-tip-n="' + esc(note) + '"' : '') +
      ' aria-label="' + esc(label + ': ' + value + (note ? '. ' + note : '')) + '"';
  }
  function svgOpen(cls, w, h, label, extra) {
    return '<svg class="viz-svg ' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(label) + '"' + (extra || '') + '>';
  }
  /** Keeps labels at least `gap` apart, moving each as little as possible. Items are { y }. */
  function spread(items, gap, lo, hi) {
    var list = items.slice().sort(function (a, b) { return a.y - b.y; }), i;
    for (i = 1; i < list.length; i++) if (list[i].y - list[i - 1].y < gap) list[i].y = list[i - 1].y + gap;
    if (list.length && list[list.length - 1].y > hi) {
      list[list.length - 1].y = hi;
      for (i = list.length - 2; i >= 0; i--) if (list[i + 1].y - list[i].y < gap) list[i].y = list[i + 1].y - gap;
    }
    if (list.length && list[0].y < lo) {
      list[0].y = lo;
      for (i = 1; i < list.length; i++) if (list[i].y - list[i - 1].y < gap) list[i].y = list[i - 1].y + gap;
    }
  }

  /** Lines over time. c: { w, h, pad, n, xTicks:[{at, text, line}], y:{min,max,ticks,fmt}, series:[{name,cls,vals,end}],
      band:{lo,hi}, zero, ref:{at,text}, marks:[{at,v,cls,text}], tips:[text per point], fmt, label } */
  function lineChart(c) {
    var p = c.pad, pw = c.w - p.l - p.r, ph = c.h - p.t - p.b, n = c.n;
    var X = function (i) { return r1(p.l + (n > 1 ? i / (n - 1) : 0) * pw); };
    var Y = function (v) { return r1(p.t + (1 - (v - c.y.min) / (c.y.max - c.y.min)) * ph); };
    var fmt = FORMAT[c.fmt], o = [];
    var cross = { l: p.l, w: pw, t: p.t, h: ph, n: n, min: c.y.min, max: c.y.max, fmt: c.fmt, tips: c.tips,
      series: c.series.map(function (s) { return { name: s.name, cls: s.cls, vals: s.vals.map(function (v) { return v == null ? null : Math.round(v * 1000) / 1000; }) }; }) };
    o.push(svgOpen('viz-line', c.w, c.h, c.label, " data-cross='" + esc(JSON.stringify(cross)) + "'"));
    // grid and the value axis
    o.push('<g class="viz-grid">');
    c.y.ticks.forEach(function (v) {
      o.push('<line x1="' + p.l + '" x2="' + (c.w - p.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"' + (c.zero && v === 0 ? ' class="viz-zero"' : '') + '/>');
      o.push('<text x="' + (p.l - 10) + '" y="' + Y(v) + '" dy=".34em" text-anchor="end">' + esc(c.y.fmt(v)) + '</text>');
    });
    c.xTicks.forEach(function (t) {
      if (t.line) o.push('<line class="viz-tick" x1="' + X(t.line) + '" x2="' + X(t.line) + '" y1="' + p.t + '" y2="' + (c.h - p.b) + '"/>');
      o.push('<text x="' + X(t.at) + '" y="' + (c.h - p.b + 23) + '" text-anchor="middle">' + esc(t.text) + '</text>');
    });
    o.push('</g>');
    if (!c.zero) o.push('<line class="viz-base" x1="' + p.l + '" x2="' + (c.w - p.r) + '" y1="' + Y(c.y.min) + '" y2="' + Y(c.y.min) + '"/>');
    // the range between the lowest and the highest line
    if (c.band) {
      var d = 'M', back = '';
      for (var i = 0; i < n; i++) { d += (i ? 'L' : '') + X(i) + ',' + Y(c.band.hi[i]); back = 'L' + X(i) + ',' + Y(c.band.lo[i]) + back; }
      o.push('<path class="viz-band" d="' + d + back + 'Z"/>');
    }
    // a named moment, such as the start of selling
    if (c.ref) {
      o.push('<line class="viz-ref" x1="' + X(c.ref.at) + '" x2="' + X(c.ref.at) + '" y1="' + (p.t + 16) + '" y2="' + (c.h - p.b) + '"/>');
      o.push('<text class="viz-ref-text" x="' + (X(c.ref.at) + 7) + '" y="' + (p.t + 12) + '">' + esc(c.ref.text) + '</text>');
    }
    // lines, then their end points and names
    var ends = [];
    c.series.forEach(function (s) {
      var d = '', last = -1;
      s.vals.forEach(function (v, i) { if (v == null) return; d += (d ? 'L' : 'M') + X(i) + ',' + Y(v); last = i; });
      o.push('<path class="viz-l viz-' + s.cls + '" d="' + d + '" pathLength="1"/>');
      ends.push({ s: s, x: X(last), at: Y(s.vals[last]), y: Y(s.vals[last]) });
    });
    spread(ends, 21, p.t + 8, c.h - p.b - 6);
    o.push('<g class="viz-ends">');
    ends.forEach(function (e) {
      if (Math.abs(e.y - e.at) > 3) o.push('<line class="viz-lead" x1="' + (e.x + 7) + '" y1="' + e.at + '" x2="' + (e.x + 13) + '" y2="' + e.y + '"/>');
      o.push('<circle class="viz-dot viz-' + e.s.cls + '" cx="' + e.x + '" cy="' + e.at + '" r="4.5"/>');
      if (e.s.end) o.push('<text x="' + (e.x + 16) + '" y="' + e.y + '" dy=".34em"><tspan class="viz-end-v">' + esc(e.s.end[0]) + '</tspan><tspan dx="7">' + esc(e.s.end[1]) + '</tspan></text>');
    });
    o.push('</g>');
    (c.marks || []).forEach(function (m) {
      var x = X(m.at), y = Y(m.v);
      if (m.text) {
        // The name is written at the foot of the chart, where no line runs. A thin line leads down to it.
        var left = x > p.l + pw - 150;
        o.push('<line class="viz-drop" x1="' + x + '" x2="' + x + '" y1="' + (y + 7) + '" y2="' + (c.h - p.b) + '"/>');
        o.push('<text class="viz-mark-text" x="' + (left ? x - 7 : x + 7) + '" y="' + (c.h - p.b - 9) + '" text-anchor="' + (left ? 'end' : 'start') + '">' + esc(m.text) + '</text>');
      }
      o.push('<circle class="viz-mark viz-' + m.cls + '" cx="' + x + '" cy="' + y + '" r="5.5"/>');
    });
    // the reading line that follows the pointer, and the area that listens for it
    o.push('<g class="viz-cross" aria-hidden="true"><line y1="' + p.t + '" y2="' + (c.h - p.b) + '"/>' + c.series.map(function (s) { return '<circle class="viz-dot viz-' + s.cls + '" r="4.5"/>'; }).join('') + '</g>');
    o.push('<rect class="viz-hit" x="' + p.l + '" y="' + p.t + '" width="' + pw + '" height="' + ph + '" tabindex="0" data-keys aria-label="' + esc(c.label.replace(/\.$/, '') + '. Use the left and right arrow keys to read the values.') + '"/>');
    o.push('</svg>');
    return o.join('');
  }

  /** Ranked bars, one per name. c: { w, rowH, nameW, valueW, max, bars:[{name, value, label, note, sub}], cls, label } */
  function barChart(c) {
    var rowH = c.rowH || 46, barH = 22, top = 6, h = top + c.bars.length * rowH + 4, pw = c.w - c.nameW - c.valueW, o = [];
    o.push(svgOpen('viz-bars', c.w, h, c.label));
    c.bars.forEach(function (b, i) {
      var y = top + i * rowH, w = Math.max(3, b.value / c.max * pw), mid = y + rowH / 2;
      o.push('<g class="viz-row"' + tipAttrs(b.label, b.name, b.note) + '>');
      o.push('<rect class="viz-hover" x="0" y="' + y + '" width="' + c.w + '" height="' + rowH + '"/>');
      o.push('<text class="viz-name" x="0" y="' + (b.sub ? mid - 8 : mid) + '" dy=".34em">' + esc(b.name) + '</text>');
      if (b.sub) o.push('<text class="viz-sub" x="0" y="' + (mid + 10) + '" dy=".34em">' + esc(b.sub) + '</text>');
      o.push('<path class="viz-bar viz-grow-x viz-' + (b.cls || c.cls || 'main') + '" style="--i:' + i + '" d="' + barPath(c.nameW, mid - barH / 2, w, barH, 'right') + '"/>');
      o.push('<text class="viz-value" x="' + r1(c.nameW + w + 10) + '" y="' + mid + '" dy=".34em">' + esc(b.label) + '</text>');
      o.push('</g>');
    });
    o.push('<line class="viz-base" x1="' + c.nameW + '" x2="' + c.nameW + '" y1="' + top + '" y2="' + (h - 4) + '"/>');
    o.push('</svg>');
    return o.join('');
  }

  /** Prices from the cheapest to the most expensive plan, one name per row. The solid bar ends at the cheapest plan, the light bar at the
      most expensive one. A dashed bar is our own estimate. A row without `to` shows only its text.
      c: { w, rowH, nameW, valueW, ticks, fmt, rows:[{name, sub, from, to, text, cls, est, tip, note}], label } */
  function rangeChart(c) {
    var rowH = c.rowH || 44, barH = 20, top = 2, base = top + c.rows.length * rowH, h = base + 24, pw = c.w - c.nameW - c.valueW, o = [];
    var X = function (v) { return r1(c.nameW + v / c.ticks[c.ticks.length - 1] * pw); };
    o.push(svgOpen('viz-range', c.w, h, c.label));
    o.push('<g class="viz-grid">');
    c.ticks.forEach(function (v) {
      if (v) o.push('<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + top + '" y2="' + base + '"/>');
      o.push('<text x="' + X(v) + '" y="' + (base + 19) + '" text-anchor="middle">' + esc(c.fmt(v)) + '</text>');
    });
    o.push('</g>');
    c.rows.forEach(function (b, i) {
      var y = top + i * rowH, mid = y + rowH / 2, by = mid - barH / 2, cls = ' viz-' + (b.cls || 'mute') + '" style="--i:' + i + '" d="';
      o.push('<g class="viz-row"' + tipAttrs(b.tip || b.text, b.name, b.note) + '>');
      o.push('<rect class="viz-hover" x="0" y="' + y + '" width="' + c.w + '" height="' + rowH + '"/>');
      o.push('<text class="viz-name" x="0" y="' + (b.sub ? mid - 8 : mid) + '" dy=".34em">' + esc(b.name) + '</text>');
      if (b.sub) o.push('<text class="viz-sub" x="0" y="' + (mid + 10) + '" dy=".34em">' + esc(b.sub) + '</text>');
      if (b.est) o.push('<path class="viz-est viz-grow-x' + cls + barPath(c.nameW, by, X(b.to) - c.nameW, barH, 'right') + '"/>');
      else if (b.to != null) {
        // Two pixels of paper keep the solid and the light part apart.
        o.push('<path class="viz-bar viz-grow-x' + cls + 'M' + c.nameW + ',' + by + 'H' + X(b.from) + 'V' + (by + barH) + 'H' + c.nameW + 'Z"/>');
        o.push('<path class="viz-upto viz-grow-x' + cls + barPath(X(b.from) + 2, by, X(b.to) - X(b.from) - 2, barH, 'right') + '"/>');
      }
      o.push('<text class="viz-value' + (b.to == null ? ' viz-none' : '') + '" x="' + r1((b.to == null ? c.nameW : X(b.to)) + 10) + '" y="' + mid + '" dy=".34em">' + esc(b.text) + '</text>');
      o.push('</g>');
    });
    o.push('<line class="viz-base" x1="' + c.nameW + '" x2="' + c.nameW + '" y1="' + top + '" y2="' + base + '"/>');
    o.push('</svg>');
    return o.join('');
  }

  /** What is added and taken away, ending in the result. c: { w, rowH, nameW, valueW, items:[{name, value, kind, note}], label }
      kind: 'add', 'take' (value is positive, drawn backwards) or 'sum'. */
  function waterfall(c) {
    var rowH = c.rowH || 58, barH = 24, top = 8, h = top + c.items.length * rowH + 4, pw = c.w - c.nameW - c.valueW, o = [];
    var run = 0, lo = 0, hi = 0, steps = c.items.map(function (it) {
      var a, b;
      if (it.kind === 'sum') { a = Math.min(0, run); b = Math.max(0, run); }
      else if (it.kind === 'take') { a = run - it.value; b = run; run = a; }
      else { a = run; b = run + it.value; run = b; }
      lo = Math.min(lo, a); hi = Math.max(hi, b);
      return { it: it, a: a, b: b, run: run };
    });
    if (hi - lo <= 0) hi = lo + 1;
    var X = function (v) { return r1(c.nameW + (v - lo) / (hi - lo) * pw); };
    o.push(svgOpen('viz-fall', c.w, h, c.label));
    steps.forEach(function (s, i) {
      var y = top + i * rowH, mid = y + rowH / 2, it = s.it, neg = it.kind === 'sum' && s.run < 0;
      var none = it.kind !== 'sum' && !it.value, x = X(s.a), w = none ? 0 : Math.max(3, X(s.b) - X(s.a));
      var cls = it.kind === 'sum' ? (neg ? 'bad' : 'ink') : it.kind === 'take' ? 'mute' : 'main';
      var text = it.kind === 'sum' ? usd(s.run) : (it.kind === 'take' ? MINUS : '+') + usd(it.value).replace(MINUS, '');
      o.push('<g class="viz-row' + (it.kind === 'sum' ? ' viz-row-sum' : '') + '"' + tipAttrs(text, it.name, it.note) + '>');
      o.push('<rect class="viz-hover" x="0" y="' + y + '" width="' + c.w + '" height="' + rowH + '"/>');
      o.push('<text class="viz-name" x="0" y="' + mid + '" dy=".34em">' + esc(it.name) + '</text>');
      if (!none) o.push('<path class="viz-bar viz-' + (it.kind === 'take' || neg ? 'grow-xr' : 'grow-x') + ' viz-' + cls + '" style="--i:' + i + '" d="' + barPath(x, mid - barH / 2, w, barH, it.kind === 'take' || neg ? 'left' : 'right') + '"/>');
      o.push('<text class="viz-value" x="' + r1(x + w + 10) + '" y="' + mid + '" dy=".34em">' + esc(text) + '</text>');
      // the thin line that carries the running total down to the next row
      if (i < steps.length - 1 && steps[i + 1].it.kind !== 'sum') o.push('<line class="viz-link" x1="' + X(s.run) + '" x2="' + X(s.run) + '" y1="' + (mid + barH / 2) + '" y2="' + (mid + rowH - barH / 2) + '"/>');
      o.push('</g>');
    });
    o.push('<line class="viz-base" x1="' + X(0) + '" x2="' + X(0) + '" y1="' + top + '" y2="' + (h - 4) + '"/>');
    o.push('</svg>');
    return o.join('');
  }

  /** Columns above and below zero. c: { w, h, pad, cols:[{name, value, tip, note}], sel, y:{min,max,ticks,fmt}, xTitle, label } */
  function columnChart(c) {
    var p = c.pad, pw = c.w - p.l - p.r, ph = c.h - p.t - p.b, n = c.cols.length, band = pw / n, bw = 24, o = [];
    var Y = function (v) { return r1(p.t + (1 - (v - c.y.min) / (c.y.max - c.y.min)) * ph); };
    o.push(svgOpen('viz-cols', c.w, c.h, c.label));
    o.push('<g class="viz-grid">');
    c.y.ticks.forEach(function (v) {
      o.push('<line x1="' + p.l + '" x2="' + (c.w - p.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"' + (v === 0 ? ' class="viz-zero"' : '') + '/>');
      o.push('<text x="' + (p.l - 10) + '" y="' + Y(v) + '" dy=".34em" text-anchor="end">' + esc(c.y.fmt(v)) + '</text>');
    });
    o.push('</g>');
    c.cols.forEach(function (col, i) {
      var cx = p.l + band * (i + 0.5), up = col.value >= 0, y0 = Y(0), y1 = Y(col.value), on = i === c.sel;
      var top = Math.min(y0, y1), hh = Math.max(3, Math.abs(y1 - y0));
      o.push('<g class="viz-col' + (on ? ' is-on' : '') + '"' + tipAttrs(col.tip, col.name + ' customers', col.note) + '>');
      o.push('<rect class="viz-hover" x="' + r1(cx - band / 2) + '" y="' + p.t + '" width="' + r1(band) + '" height="' + ph + '"/>');
      o.push('<path class="viz-bar viz-' + (up ? 'grow-y viz-main' : 'grow-yd viz-mute') + '" style="--i:' + i + '" d="' + barPath(cx - bw / 2, top, bw, hh, up ? 'top' : 'bottom') + '"/>');
      if (on) o.push('<text class="viz-value" x="' + r1(cx) + '" y="' + (up ? top - 10 : top + hh + 18) + '" text-anchor="middle">' + esc(col.tip) + '</text>');
      o.push('<text class="viz-x" x="' + r1(cx) + '" y="' + (c.h - p.b + 23) + '" text-anchor="middle">' + esc(col.name) + '</text>');
      o.push('</g>');
    });
    o.push('<text class="viz-x-title" x="' + r1(p.l + pw / 2) + '" y="' + (c.h - 6) + '" text-anchor="middle">' + esc(c.xTitle) + '</text>');
    o.push('</svg>');
    return o.join('');
  }

  /** The same numbers as a table: the twin of a chart. */
  function table(head, rows) {
    return '<table class="viz-table"><thead><tr>' + head.map(function (h, i) { return '<th scope="col"' + (i ? ' class="num"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (v, i) { return i ? '<td class="num">' + esc(v) + '</td>' : '<th scope="row">' + esc(v) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }

  /** Round steps for a value axis that has to cover lo to hi. */
  function ticks(lo, hi, want) {
    var span = hi - lo, raw = span / (want || 5), mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), step = mag;
    [1, 2, 2.5, 5, 10].some(function (m) { step = m * mag; return step >= raw; });
    var a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step, out = [];
    for (var v = a; v <= b + step / 2; v += step) out.push(Math.round(v));
    return out;
  }

  // ------------------------------------------------------------ The slides with sliders, for one set of numbers
  /** Everything those slides show: the texts (out), the charts and the table. Used by the build and in the browser.
      M is the model, plus `rivals` (their names and list prices) for the price chart. */
  function view(M) {
    var s = savings(M), out = {}, charts = {}, tables = {};

    // --- what each way of doing it costs per person
    var one = perPerson(M), R = M.rivals, us = one.seats.slice().sort(function (a, b) { return a - b; });
    var hand = usd(one.hand, 1), ours = usd(us[0], 1) + ' to ' + usd(us[us.length - 1], 1);
    out['r.hand'] = hand;
    out['r.hours'] = one.hours.toFixed(1);
    M.plans.forEach(function (p, i) { out['fit.' + p.id] = group(Math.floor(one.fits[i])); });
    var priced = R.priced.map(function (r) { return { name: r.name, from: r.low, to: r.high, text: price(r.low) + ' to ' + price(r.high), note: r.note }; });
    charts.rivals = rangeChart({ w: 800, rowH: 43, nameW: 196, valueW: 168, fmt: function (v) { return '$' + v; },
      ticks: ticks(0, Math.max(one.hand, us[us.length - 1], Math.max.apply(null, R.priced.map(function (r) { return r.high; }))), 4),
      label: 'What each way of keeping meeting notes costs per person each month, in US dollars.',
      rows: [{ name: R.hand.name, sub: R.hand.sub, to: one.hand, est: true, cls: 'ink', text: 'about ' + hand + ' of working time', tip: 'About ' + hand,
        note: M.meetings + (M.meetings === 1 ? ' meeting' : ' meetings') + ' a week, ' + M.minutes + ' minutes of notes and follow-up each, at $' + M.hour + ' an hour. Our estimate.' }]
        .concat(priced, R.unpriced, [{ name: R.us.name, sub: R.us.sub, to: us[us.length - 1], est: true, cls: 'main', text: 'about ' + ours + ', when a plan is full', tip: 'About ' + ours,
          note: 'A plan that is only half full costs twice as much per person. Our estimate.' }]) });

    // --- the first ten customers: free audits needed for five of them
    var audits = Math.ceil(M.auditGoal * 100 / M.win - 1e-9), calls = audits * M.auditCalls;
    out['a.audits'] = group(audits);
    out['a.calls'] = group(calls);
    out['a.cost'] = usd(calls * M.meetLen * M.runHour, 10);

    // --- our own use
    out['m.hour'] = '$' + M.hour;
    out['s.hours'] = group(Math.round(s.hours / 10) * 10);
    out['s.people'] = s.people >= 10 ? String(Math.round(s.people)) : s.people.toFixed(1);
    out['s.net'] = usd(s.net);
    var perDay = Math.round(s.perDay);
    out['s.perDay'] = perDay + (perDay === 1 ? ' minute' : ' minutes');
    out['s.word'] = s.net < 0 ? 'loss per year' : 'gain per year';
    charts.savings = waterfall({ w: 640, nameW: 168, valueW: 96, label: 'Our own use, per year: time saved, plus extra work billed, minus the running cost.', items: [
      { name: 'Time saved', value: s.time, kind: 'add', note: group(s.hours) + ' hours a year at $' + M.hour + ' an hour.' },
      { name: 'Extra work billed', value: s.extra, kind: 'add', note: usd(M.extra, 1) + ' a month that we do not bill today.' },
      { name: 'Running cost', value: s.run, kind: 'take', note: 'AI services and servers.' },
      { name: s.net < 0 ? 'Loss per year' : 'Gain per year', kind: 'sum', note: 'What is left after the running cost.' },
    ] });

    // --- selling it
    var e = earn(M, M.customers), steps = [];
    for (var c = 15; c <= 150; c += 15) steps.push(earn(M, c));
    var lo = Math.min(0, steps[0].profit), hi = Math.max(0, steps[steps.length - 1].profit), yt = ticks(lo, hi, 5);
    out['e.customers'] = String(M.customers);
    out['e.revenue'] = usd(e.revenue);
    out['e.running'] = MINUS + usd(e.running);
    out['e.team'] = MINUS + usd(e.team);
    out['e.people'] = String(Math.round(e.people));
    out['e.profit'] = usd(e.profit);
    out['e.word'] = e.profit < 0 ? 'Loss a year' : 'Profit a year';
    out['e.even'] = String(Math.round(evenAt(M, avgPrice(M))));
    out['e.evenAgency'] = String(Math.round(evenAt(M, M.plans[1].price)));
    charts.earn = columnChart({ w: 660, h: 356, pad: { t: 26, r: 8, b: 56, l: 66 }, sel: steps.map(function (x) { return x.customers; }).indexOf(M.customers),
      y: { min: yt[0], max: yt[yt.length - 1], ticks: yt, fmt: usdK }, xTitle: 'Paying customers',
      label: 'Profit or loss per year, by number of paying customers.',
      cols: steps.map(function (x) { return { name: String(x.customers), value: x.profit, tip: usdK(x.profit),
        note: 'Revenue ' + usdK(x.revenue) + ', running costs ' + usdK(x.running) + ', team of ' + Math.round(x.people) + ' ' + usdK(x.team) + '.' }; }) });

    // --- when the money comes back
    var sales = payback(M, 0), both = payback(M, 1), shown = M.own ? both : sales, all = [];
    sales.concat(both).forEach(function (l) { all = all.concat(l.pts); });
    var pt = ticks(Math.min.apply(null, all), Math.max.apply(null, all), 6), mid = 1;
    var when = function (l) { return l.back < 0 ? 'after ' + (M.startYear + M.months / 12 - 1) : monthName(M, l.back); };
    out['p.build'] = usd(M.buildHours * M.hour);
    out['p.sales'] = when(sales[mid]);
    out['p.both'] = when(both[mid]);
    out['p.ramp'] = String(M.ramps[mid]);
    out['p.mode'] = M.own ? 'Sales and our own savings' : 'Sales only';
    var years = [], xTicks = [], tips = ['Start of ' + M.startYear];
    for (var y = 0; y < M.months / 12; y++) { years.push(M.startYear + y); xTicks.push({ at: y * 12 + 6, text: String(M.startYear + y), line: y ? y * 12 : 0 }); }
    for (var t = 0; t < M.months; t++) tips.push('End of ' + monthName(M, t));
    var classes = ['low', 'main', 'ink'];
    charts.payback = lineChart({ w: 850, h: 420, pad: { t: 18, r: 206, b: 34, l: 70 }, n: M.months + 1, xTicks: xTicks, zero: true, fmt: 'usdk', tips: tips,
      y: { min: pt[0], max: pt[pt.length - 1], ticks: pt, fmt: function (v) { return v === 0 ? '0' : usdK(v); } },
      ref: { at: M.buildMonths, text: 'Selling starts, ' + monthName(M, M.buildMonths) },
      label: 'Money spent and earned so far, ' + M.startYear + ' to ' + years[years.length - 1] + ', for ' + M.ramps.join(', ') + ' new customers a month. ' + out['p.mode'] + '.',
      series: shown.map(function (l, k) { return { name: l.name + ', ' + l.ramp + ' a month', cls: classes[k], vals: l.pts, end: [usdK(l.pts[l.pts.length - 1]), l.name + ', ' + l.ramp + ' a month'] }; }),
      marks: shown.filter(function (l) { return l.back >= 0; }).map(function (l, k, list) { return { at: l.back + 1, v: l.pts[l.back + 1], cls: classes[shown.indexOf(l)], text: shown.indexOf(l) === mid ? 'Cost is back, ' + monthName(M, l.back) : '' }; }) });
    tables.payback = table(['End of year'].concat(shown.map(function (l) { return l.name + ', ' + l.ramp + ' a month'; })),
      years.map(function (yr, i) { return [String(yr)].concat(shown.map(function (l) { return usd(l.pts[(i + 1) * 12], 1000); })); }));
    return { out: out, charts: charts, tables: tables };
  }

  var api = { usd: usd, usdK: usdK, bn: bn, price: price, group: group, avgPrice: avgPrice, savings: savings, earn: earn, evenAt: evenAt, payback: payback, perPerson: perPerson, monthName: monthName,
    lineChart: lineChart, barChart: barChart, rangeChart: rangeChart, waterfall: waterfall, columnChart: columnChart, table: table, ticks: ticks, view: view };
  root.MIDeck = api;
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  // ============================================================ In the browser
  var d = document;

  // ------------------------------------------------------------ Details on hover and on keyboard focus
  var tip = d.createElement('div');
  tip.className = 'viz-tip'; tip.setAttribute('role', 'status'); tip.hidden = true;
  function line(cls, text) { var el = d.createElement(cls === 'key' ? 'i' : 'span'); if (cls) el.className = 'viz-tip-' + cls; if (text != null) el.textContent = text; return el; }
  /** rows: [{ value, label, key }]. Text goes in as text, never as HTML. */
  function showTip(host, head, rows, note, cx, cy) {
    var slide = host.closest('.slide');
    if (!slide) return;
    if (tip.parentNode !== slide) slide.appendChild(tip);
    tip.textContent = '';
    if (head) tip.appendChild(line('head', head));
    rows.forEach(function (r) {
      var row = line('row');
      if (r.key) { var k = line('key'); k.className += ' viz-' + r.key; row.appendChild(k); }
      row.appendChild(line('v', r.value));
      row.appendChild(line('l', r.label));
      tip.appendChild(row);
    });
    if (note) tip.appendChild(line('note', note));
    tip.hidden = false;
    var box = slide.getBoundingClientRect(), s = box.width / slide.offsetWidth || 1;
    var x = (cx - box.left) / s, y = (cy - box.top) / s, w = tip.offsetWidth, h = tip.offsetHeight;
    var left = x + 16, top = y - h - 12;
    if (left + w > slide.offsetWidth - 10) left = x - w - 16;
    if (top < 8) top = y + 20;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.min(top, slide.offsetHeight - h - 8) + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function markTip(el, cx, cy) {
    if (cx == null) { var b = el.getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + Math.min(b.height / 2, 24); }
    showTip(el, null, [{ value: el.getAttribute('data-tip-v'), label: el.getAttribute('data-tip-l') }], el.getAttribute('data-tip-n'), cx, cy);
  }
  d.addEventListener('pointermove', function (e) {
    if (e.target.closest && e.target.closest('.viz-hit')) return;
    var el = e.target.closest && e.target.closest('[data-tip-v]');
    if (el) markTip(el, e.clientX, e.clientY); else if (!tip.hidden && !(d.activeElement && d.activeElement.hasAttribute && d.activeElement.hasAttribute('data-tip-v'))) hideTip();
  });
  d.addEventListener('focusin', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-tip-v')) markTip(e.target); });
  d.addEventListener('focusout', function (e) { if (e.target.hasAttribute && (e.target.hasAttribute('data-tip-v') || e.target.classList.contains('viz-hit'))) { hideTip(); if (e.target.classList.contains('viz-hit')) clearCross(e.target.ownerSVGElement); } });

  // ------------------------------------------------------------ The reading line on a line chart
  function crossData(svg) { return svg._cross || (svg._cross = JSON.parse(svg.getAttribute('data-cross'))); }
  function clearCross(svg) { if (!svg) return; var g = svg.querySelector('.viz-cross'); if (g) g.classList.remove('is-on'); svg._i = null; }
  function setCross(svg, i, cx, cy) {
    var c = crossData(svg), g = svg.querySelector('.viz-cross'), hit = svg.querySelector('.viz-hit');
    i = Math.max(0, Math.min(c.n - 1, i)); svg._i = i;
    var x = c.l + (c.n > 1 ? i / (c.n - 1) : 0) * c.w, rows = [];
    g.classList.add('is-on');
    var ln = g.querySelector('line'); ln.setAttribute('x1', x); ln.setAttribute('x2', x);
    [].forEach.call(g.querySelectorAll('circle'), function (dot, k) {
      var v = c.series[k].vals[i];
      if (v == null) { dot.style.display = 'none'; return; }
      dot.style.display = ''; dot.setAttribute('cx', x); dot.setAttribute('cy', c.t + (1 - (v - c.min) / (c.max - c.min)) * c.h);
      rows.push({ value: FORMAT[c.fmt](v), label: c.series[k].name, key: c.series[k].cls, v: v });
    });
    rows.sort(function (a, b) { return b.v - a.v; });
    if (cx == null) { var b = svg.getBoundingClientRect(), k = b.width / svg.viewBox.baseVal.width; cx = b.left + x * k; cy = b.top + (c.t + 30) * k; }
    showTip(hit, c.tips[i], rows, null, cx, cy);
  }
  d.addEventListener('pointermove', function (e) {
    var hit = e.target.closest && e.target.closest('.viz-hit');
    if (!hit) return;
    var svg = hit.ownerSVGElement, c = crossData(svg), b = svg.getBoundingClientRect(), k = b.width / svg.viewBox.baseVal.width;
    setCross(svg, Math.round(((e.clientX - b.left) / k - c.l) / c.w * (c.n - 1)), e.clientX, e.clientY);
  });
  d.addEventListener('pointerout', function (e) { var hit = e.target.closest && e.target.closest('.viz-hit'); if (hit && d.activeElement !== hit) { clearCross(hit.ownerSVGElement); hideTip(); } });
  d.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('viz-hit')) { var svg = e.target.ownerSVGElement; setCross(svg, svg._i == null ? crossData(svg).n - 1 : svg._i); } });
  d.addEventListener('keydown', function (e) {
    var hit = e.target.classList && e.target.classList.contains('viz-hit') ? e.target : null;
    if (!hit) return;
    var svg = hit.ownerSVGElement, c = crossData(svg), i = svg._i == null ? c.n - 1 : svg._i, step = c.n > 24 ? 3 : 1;
    if (e.key === 'ArrowLeft') i -= step; else if (e.key === 'ArrowRight') i += step; else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = c.n - 1;
    else { if (e.key === 'Escape') hit.blur(); return; }
    e.preventDefault(); setCross(svg, i);
  });

  // ------------------------------------------------------------ Chart or numbers
  d.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-numbers]');
    if (!btn) return;
    var fig = btn.closest('.viz'), on = fig.classList.toggle('is-table');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.querySelector('span').textContent = on ? 'Show the chart' : 'Show the numbers';
    hideTip();
  });

  // ------------------------------------------------------------ Sliders and switches
  var modelEl = d.getElementById('deck-model');
  if (!modelEl) return;
  var M = JSON.parse(modelEl.textContent);
  var SHOW = { hour: function (v) { return '$' + v; }, extra: function (v) { return usd(v, 1); }, win: function (v) { return v + '%'; } };
  function all(sel, fn) { [].forEach.call(d.querySelectorAll(sel), fn); }
  function render(first) {
    var v = view(M);
    all('[data-out]', function (el) { var t = v.out[el.getAttribute('data-out')]; if (t != null && el.textContent !== t) el.textContent = t; });
    all('[data-neg]', function (el) { el.classList.toggle('is-neg', v.out[el.getAttribute('data-neg')].charAt(0) === MINUS); });
    if (!first) {
      all('[data-chart]', function (el) { el.classList.add('is-live'); el.innerHTML = v.charts[el.getAttribute('data-chart')]; });
      all('[data-rows]', function (el) { el.innerHTML = v.tables[el.getAttribute('data-rows')]; });
    }
    all('input[data-k]', function (el) {
      var k = el.getAttribute('data-k');
      if (d.activeElement !== el) el.value = M[k];
      el.style.setProperty('--p', ((M[k] - el.min) / (el.max - el.min) * 100) + '%');
    });
    all('[data-val]', function (el) { var k = el.getAttribute('data-val'); el.textContent = (SHOW[k] || group)(M[k]); });
    all('button[data-set]', function (el) {
      var set = JSON.parse(el.getAttribute('data-set')), on = true;
      for (var k in set) if (M[k] !== set[k]) on = false;
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  d.addEventListener('input', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-k');
    if (!k) return;
    M[k] = +e.target.value; render();
  });
  d.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button[data-set]');
    if (!btn) return;
    var set = JSON.parse(btn.getAttribute('data-set'));
    for (var k in set) M[k] = set[k];
    hideTip(); render();
  });
  render(true);
})(typeof globalThis !== 'undefined' ? globalThis : this);
