/* MeetIntelli AI presentation: one slide at a time, scaled to the window.
   Keys: right arrow, space or Page Down = next; left arrow or Page Up = previous;
   Home and End = first and last; N = speaker notes; F = full screen.
   The slide number is kept in the address (presentation.html#4), so a slide can be linked. */
(function () {
  var d = document, root = d.documentElement;
  var slides = [].slice.call(d.querySelectorAll('.slide'));
  if (!slides.length) return;
  var W = 1280, H = 720, cur = 0;
  var stage = d.getElementById('stage');
  var elCount = d.getElementById('deck-count'), elTitle = d.getElementById('deck-title'), elBar = d.getElementById('deck-progress');
  var elNotes = d.getElementById('deck-notes-text');

  function fit() {
    var r = stage.getBoundingClientRect();
    root.style.setProperty('--s', Math.min(r.width / W, r.height / H));
  }
  function fromHash() {
    var n = parseInt(location.hash.replace('#', ''), 10);
    return isNaN(n) ? 0 : n - 1;
  }
  function show(i, keepHash) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, k) {
      s.classList.toggle('is-current', k === cur);
      s.setAttribute('aria-hidden', k === cur ? 'false' : 'true');
    });
    var s = slides[cur];
    elCount.textContent = (cur + 1) + ' / ' + slides.length;
    elTitle.textContent = s.getAttribute('data-title') || '';
    elBar.style.width = ((cur + 1) / slides.length * 100) + '%';
    var note = s.querySelector('.slide-notes');
    elNotes.textContent = note ? note.textContent : '';
    d.title = (cur + 1) + '. ' + (s.getAttribute('data-title') || '') + ' | MeetIntelli AI';
    if (!keepHash) {
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { location.hash = '#' + (cur + 1); }
    }
  }
  function next() { show(cur + 1); }
  function prev() { show(cur - 1); }
  function toggleNotes() { root.classList.toggle('show-notes'); fit(); }
  function toggleFull() {
    if (d.fullscreenElement) { d.exitFullscreen(); }
    else if (root.requestFullscreen) { root.requestFullscreen(); }
  }

  d.getElementById('deck-next').addEventListener('click', next);
  d.getElementById('deck-prev').addEventListener('click', prev);
  d.getElementById('deck-notes-btn').addEventListener('click', toggleNotes);
  d.getElementById('deck-full').addEventListener('click', toggleFull);

  d.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    // A slider or a chart that has the focus uses the arrow keys itself.
    if (e.target && e.target.closest && e.target.closest('input,select,textarea,[data-keys]')) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') {
      // Space and Enter keep their normal job on a focused link or button.
      if ((k === ' ' || k === 'Enter') && /^(A|BUTTON)$/.test(d.activeElement && d.activeElement.tagName)) return;
      e.preventDefault(); next();
    } else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') { e.preventDefault(); show(0); }
    else if (k === 'End') { e.preventDefault(); show(slides.length - 1); }
    else if (k === 'n' || k === 'N') { toggleNotes(); }
    else if (k === 'f' || k === 'F') { toggleFull(); }
  });

  // Swipe left or right on a touch screen.
  var x0 = null;
  stage.addEventListener('touchstart', function (e) { x0 = e.target.closest && e.target.closest('input,[data-keys]') ? null : e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); }
  }, { passive: true });

  window.addEventListener('resize', fit);
  d.addEventListener('fullscreenchange', function () { setTimeout(fit, 60); });
  window.addEventListener('hashchange', function () { show(fromHash(), true); });

  // presentation.html?notes=1 opens with the speaker notes shown.
  if (/[?&]notes=1/.test(location.search)) root.classList.add('show-notes');
  fit();
  show(fromHash(), true);
})();
