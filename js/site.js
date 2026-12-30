// Menu on small screens, and the picture arrows on the home page.
(function () {
  var root = document.documentElement; root.classList.add('js');
  var nav = document.querySelector('.top nav'), open = document.querySelector('.burger'), close = document.querySelector('.close');
  function menu(on) {
    nav.classList.toggle('open', on); open.setAttribute('aria-expanded', on);
    document.body.style.overflow = on ? 'hidden' : ''; (on ? close : open).focus();
  }
  if (nav && open && close) {
    open.addEventListener('click', function () { menu(true); });
    close.addEventListener('click', function () { menu(false); });
    nav.addEventListener('click', function (e) { if (nav.classList.contains('open') && e.target.closest('a')) menu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false); });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function () { nav.classList.remove('open'); document.body.style.overflow = ''; });
  }
  document.querySelectorAll('.disc').forEach(function (disc) {
    var slides = disc.querySelectorAll('.view a'), at = 0, say = disc.querySelector('.say');
    function go(step) {
      slides[at].classList.remove('on'); at = (at + step + slides.length) % slides.length;
      slides[at].classList.add('on'); say.textContent = slides[at].getAttribute('aria-label') + ', ' + (at + 1) + ' of ' + slides.length;
    }
    disc.querySelector('.prev').addEventListener('click', function () { go(-1); });
    disc.querySelector('.nxt').addEventListener('click', function () { go(1); });
  });
})();
