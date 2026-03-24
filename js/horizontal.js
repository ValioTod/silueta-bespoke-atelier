/* ════════════════════════════════════════════════════
   HORIZONTAL SCROLL — GSAP ScrollTrigger pinned scroll
   ════════════════════════════════════════════════════ */

function initHorizontalScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  var section = document.querySelector('.horizontal-section');
  var track   = document.getElementById('horizontalTrack');
  if (!section || !track) return;

  // Wait for layout
  requestAnimationFrame(function () {
    var panels = track.querySelectorAll('.h-panel');
    var totalWidth = track.scrollWidth - window.innerWidth;
    if (totalWidth <= 0) return;

    gsap.to(track, {
      x: function () { return -totalWidth; },
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: function () { return '+=' + totalWidth; },
        invalidateOnRefresh: true,
      }
    });

    // Staggered panel reveals
    panels.forEach(function (panel, i) {
      gsap.from(panel, {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: panel,
          start: 'left 80%',
          toggleActions: 'play none none reverse',
          containerAnimation: gsap.getById && gsap.getById('horizontalScroll'),
        }
      });
    });
  });
}
