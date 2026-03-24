/* ════════════════════════════════════════════════════
   PARALLAX — GSAP ScrollTrigger parallax layers
   ════════════════════════════════════════════════════ */

function initParallaxThreads() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Gold thread lines — gentle parallax shift
  var sections = document.querySelectorAll('.section');
  sections.forEach(function (sec) {
    gsap.to(sec, {
      '--thread-offset': '60px',
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  // Card parallax — subtle vertical shifts (craft-cards excluded so CSS :hover works)
  var cards = document.querySelectorAll('.persona-card');
  cards.forEach(function (card, i) {
    var direction = i % 2 === 0 ? 15 : -15;
    gsap.from(card, {
      y: direction,
      ease: 'none',
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'top 40%',
        scrub: true
      }
    });
  });

  // Duality cards — gentle parallax that settles early
  var dualCards = document.querySelectorAll('.duality-card');
  dualCards.forEach(function (card, i) {
    var direction = i % 2 === 0 ? 20 : -20;
    gsap.from(card, {
      y: direction,
      ease: 'none',
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'top 60%',
        scrub: true
      }
    });
  });

  // Duality images — opposing parallax (shorter range)
  var dualLeft = document.querySelector('.duality-card:first-child .duality-img');
  var dualRight = document.querySelector('.duality-card:last-child .duality-img');
  if (dualLeft) {
    gsap.from(dualLeft, {
      y: 20, ease: 'none',
      scrollTrigger: { trigger: dualLeft, start: 'top bottom', end: 'top 50%', scrub: true }
    });
  }
  if (dualRight) {
    gsap.from(dualRight, {
      y: -20, ease: 'none',
      scrollTrigger: { trigger: dualRight, start: 'top bottom', end: 'top 50%', scrub: true }
    });
  }

  // Section body text — slow content parallax
  var bodies = document.querySelectorAll('.section-body');
  bodies.forEach(function (body) {
    gsap.from(body, {
      y: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: body,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });
}
