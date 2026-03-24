/* ════════════════════════════════════════════════════
   NAVBAR — Shrink on scroll + entrance animation
   ════════════════════════════════════════════════════ */

function initNavbar() {
  var nav = document.getElementById('navbar');
  if (!nav) return;

  // Start hidden, animate in via scroll-reveal hero timeline
  gsap.set(nav, { y: -100, opacity: 0 });

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        var scrolled = window.scrollY > 60;
        nav.classList.toggle('scrolled', scrolled);
        ticking = false;
      });
      ticking = true;
    }
  });
}

function initHamburger() {
  var btn = document.getElementById('navHamburger');
  var links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', function () {
    links.classList.toggle('open');
    btn.classList.toggle('active');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('active');
    });
  });
}
