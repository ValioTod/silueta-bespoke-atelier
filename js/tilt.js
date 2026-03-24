/* ════════════════════════════════════════════════════
   TILT — 3D mouse-follow tilt on persona cards (GSAP)
   ════════════════════════════════════════════════════ */

function initTiltCards() {
  var useGsap = typeof gsap !== 'undefined';

  document.querySelectorAll('[data-tilt]').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;

      if (useGsap) {
        gsap.to(card, {
          rotateY: x * 15,
          rotateX: -y * 15,
          scale: 1.04,
          duration: 0.4,
          ease: 'power2.out',
          transformPerspective: 600
        });
      } else {
        card.style.transform =
          'perspective(600px) rotateY(' + (x * 15) + 'deg) rotateX(' + (-y * 15) + 'deg) scale(1.04)';
      }
    });
    card.addEventListener('mouseleave', function () {
      if (useGsap) {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.6,
          ease: 'elastic.out(1,0.5)',
          transformPerspective: 600
        });
      } else {
        card.style.transform = 'perspective(600px) rotateY(0) rotateX(0) scale(1)';
      }
    });
  });
}
