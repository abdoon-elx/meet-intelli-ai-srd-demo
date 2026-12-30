/* MeetIntelli AI prototype: view switching and keyboard walkthrough.
   The screens are plain static pages. This script only
   1) carries the chosen view (Prototype or Wireframe, notes on or off) from screen to screen, and
   2) adds keyboard shortcuts: left/right = previous/next screen, W = wireframe view, N = notes. */
(function () {
  var q = new URLSearchParams(location.search);
  var view = q.get('view') === 'wire' ? 'wire' : 'ui';
  var notesParam = q.get('notes');
  var notesOn = notesParam === '1' || notesParam === '0' ? notesParam === '1' : view === 'wire';

  function query(v, n) {
    var p = [];
    if (v === 'wire') p.push('view=wire');
    if (n !== (v === 'wire')) p.push('notes=' + (n ? '1' : '0'));
    return p.length ? '?' + p.join('&') : '';
  }

  var here = decodeURIComponent(location.pathname.split('/').pop() || '');
  var current = query(view, notesOn);
  var targets = { ui: here + query('ui', false), wire: here + query('wire', true), notes: here + query(view, !notesOn) };

  Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
    var set = a.getAttribute('data-set');
    if (set && targets[set]) { a.setAttribute('href', targets[set]); return; }
    var h = a.getAttribute('href');
    if (/^(https?:|mailto:|#|\.\.\/)/.test(h)) return;      // external links, in-page anchors, documents
    var m = h.match(/^([^?#]+\.html)(#.*)?$/);              // another screen in this folder
    if (m && current) a.setAttribute('href', m[1] + current + (m[2] || ''));
  });

  function go(selector) {
    var a = document.querySelector(selector);
    if (a && !a.classList.contains('is-off')) location.href = a.href;
  }
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (e.key === 'ArrowRight') go('a[rel="next"]');
    else if (e.key === 'ArrowLeft') go('a[rel="prev"]');
    else if (e.key === 'w' || e.key === 'W') go('a[data-set="' + (view === 'wire' ? 'ui' : 'wire') + '"]');
    else if (e.key === 'n' || e.key === 'N') go('a[data-set="notes"]');
  });
})();
