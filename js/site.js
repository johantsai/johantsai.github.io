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
