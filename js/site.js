// Filter buttons on the All projects page. The choice is kept in the address: projects.html?show=buying-work
(function () {
  var buttons = document.querySelectorAll('.filter button'); if (!buttons.length) return;
  var cards = document.querySelectorAll('.grid .card'), count = document.querySelector('.filter p');
  function show(cat) {
    var n = 0;
    cards.forEach(function (c) { c.hidden = !!cat && c.dataset.cat !== cat; if (!c.hidden) n++; });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.show === cat); });
    count.textContent = n + (n === 1 ? ' project' : ' projects');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.dataset.show); try { history.replaceState(null, '', b.dataset.show ? '?show=' + b.dataset.show : location.pathname); } catch (e) {} });
  });
  var want = new URLSearchParams(location.search).get('show') || '';
  if ([].some.call(buttons, function (b) { return b.dataset.show === want; })) show(want);
})();

// Slides that scroll sideways: the arrows move one slide at a time. Without this script the row still scrolls by hand
(function () {
  document.querySelectorAll('.deck').forEach(function (d) {
    var strip = d.querySelector('.strip'), nav = d.querySelector('.deck-nav'), b = nav.querySelectorAll('button'), out = nav.querySelector('span');
    var li = strip.children, n = li.length, calm = matchMedia('(prefers-reduced-motion:reduce)'), goal = -1, asked = 0, timer;   // goal: the slide an arrow is moving to
    function pos(i) { return Math.min(li[i].offsetLeft - li[0].offsetLeft, strip.scrollWidth - strip.clientWidth); }   // where the row stops for slide i
    function at() {
      if (strip.scrollLeft >= pos(n - 1) - 4) return n - 1;
      var best = 0; for (var i = 1; i < n; i++) if (Math.abs(pos(i) - strip.scrollLeft) < Math.abs(pos(best) - strip.scrollLeft)) best = i;
      return best;
    }
    function mark() { nav.hidden = strip.scrollWidth - strip.clientWidth < 5; var i = goal < 0 ? at() : goal, s = (i + 1) + ' / ' + n; if (out.textContent !== s) out.textContent = s; b[0].disabled = i === 0; b[1].disabled = i === n - 1; }
    function settle() { clearTimeout(timer); timer = setTimeout(function () { if (goal >= 0 && Math.abs(strip.scrollLeft - pos(goal)) > 6 && Date.now() - asked < 2500) return settle(); goal = -1; mark(); }, 250); }
    function go(step) { var c = goal < 0 ? at() : goal, i = c; do i += step; while (i > 0 && i < n - 1 && Math.abs(pos(i) - pos(c)) < 4); i = goal = pos(Math.max(0, Math.min(n - 1, i))) >= pos(n - 1) ? n - 1 : Math.max(0, i); asked = Date.now(); mark(); settle(); strip.scrollTo({ left: pos(i), behavior: calm.matches ? 'auto' : 'smooth' }); }
    b[0].addEventListener('click', function () { go(-1); }); b[1].addEventListener('click', function () { go(1); });
    strip.addEventListener('scroll', function () { mark(); settle(); }, { passive: true }); addEventListener('resize', mark);
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (e) { strip.addEventListener(e, function () { goal = -1; }, { passive: true }); });
    mark(); addEventListener('load', mark);
  });
})();
