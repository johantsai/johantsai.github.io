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
    var li = strip.children, n = li.length, calm = matchMedia('(prefers-reduced-motion:reduce)'), goal = -1, timer;   // goal: the slide an arrow is moving to
    function at() {
      if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4) return n - 1;
      return Math.min(n - 1, Math.round(strip.scrollLeft / (li[1].offsetLeft - li[0].offsetLeft)));
    }
    function mark() { var i = goal < 0 ? at() : goal, s = (i + 1) + ' / ' + n; if (out.textContent !== s) out.textContent = s; b[0].disabled = i === 0; b[1].disabled = i === n - 1; }
    function settle() { clearTimeout(timer); timer = setTimeout(function () { goal = -1; mark(); }, 250); }
    function go(step) { var i = goal = Math.max(0, Math.min(n - 1, (goal < 0 ? at() : goal) + step)); mark(); settle(); strip.scrollTo({ left: li[i].offsetLeft - li[0].offsetLeft, behavior: calm.matches ? 'auto' : 'smooth' }); }
    b[0].addEventListener('click', function () { go(-1); }); b[1].addEventListener('click', function () { go(1); });
    strip.addEventListener('scroll', function () { mark(); settle(); }, { passive: true }); addEventListener('resize', mark);
    nav.hidden = false; mark();
  });
})();
