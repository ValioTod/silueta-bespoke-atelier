/* ════════════════════════════════════════════════════
   SCROLL REVEAL — GSAP ScrollTrigger powered
   Award-level staggered reveals + text splits
   ════════════════════════════════════════════════════ */

function initScrollReveal() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // ── Hero entrance (triggered by preloaderDone) ──
  function animateHero() {
    var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .to('.hero-video-placeholder', { scale: 1, duration: 1.6, ease: 'power2.out' })
      .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8 }, 0.2)
      .to('.hero-headline', { opacity: 1, y: 0, duration: 1 }, 0.4)
      .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8 }, 0.7)
      .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.8 }, 0.9)
      .to('.hero-scroll-cue', { opacity: 1, duration: 0.6 }, 1.2)
      .to('.navbar', { y: 0, opacity: 1, duration: 0.6 }, 0.6);

    // Hero parallax on scroll
    gsap.to('.hero-content', {
      y: -120,
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
    gsap.to('.hero-video-placeholder', {
      scale: 1.15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Listen for preloader completion
  window.addEventListener('preloaderDone', animateHero);
  // Fallback if no preloader
  if (!document.getElementById('preloader')) {
    animateHero();
  }

  // ── Reveal-up elements (skip children of staggered grids) ─
  var gridChildren = new Set();
  document.querySelectorAll('.craft-grid > *, .personas-grid > *, .process-steps > *, .glossary-grid > *').forEach(function(el) { gridChildren.add(el); });

  var revealUps = document.querySelectorAll('.reveal-up');
  revealUps.forEach(function (el) {
    if (gridChildren.has(el)) return;
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Reveal-left elements ──────────────────────────
  var revealLefts = document.querySelectorAll('.reveal-left');
  revealLefts.forEach(function (el) {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Reveal-right elements ─────────────────────────
  var revealRights = document.querySelectorAll('.reveal-right');
  revealRights.forEach(function (el) {
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Section headlines — staggered word reveal ─────
  var headlines = document.querySelectorAll('.section-headline');
  headlines.forEach(function (headline) {
    gsap.to(headline, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: headline,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Staggered card grids ──────────────────────────
  var grids = document.querySelectorAll('.craft-grid, .personas-grid, .process-steps, .glossary-grid');
  grids.forEach(function (grid) {
    var items = grid.children;
    // Set initial state
    gsap.set(items, { opacity: 0, y: 50 });
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      onComplete: function() {
        for (var j = 0; j < items.length; j++) {
          items[j].classList.remove('reveal-up', 'reveal-left', 'reveal-right');
          items[j].style.transform = '';
          items[j].style.opacity = '';
        }
      }
    });
  });

  // ── Gold lines animate width on scroll ────────────
  var goldLines = document.querySelectorAll('.gold-line');
  goldLines.forEach(function (line) {
    gsap.from(line, {
      '--line-width': '0px',
      duration: 0.8,
      scrollTrigger: {
        trigger: line,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Marquee speed based on scroll velocity ────────
  var marquees = document.querySelectorAll('.marquee-track');
  marquees.forEach(function (track) {
    gsap.to(track, {
      skewX: -2,
      scrollTrigger: {
        trigger: track.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: function (self) {
          var vel = self.getVelocity();
          var skew = Math.max(-6, Math.min(6, vel / 300));
          gsap.to(track, { skewX: skew, duration: 0.3, ease: 'power2.out' });
        }
      }
    });
  });

  // ── Scroll progress bar ───────────────────────────
  var progressBar = document.querySelector('.scroll-progress');
  if (progressBar) {
    gsap.to(progressBar, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });
  }
}

/* ════════════════════════════════════════════════════
   OVERSCROLL WAVE — Reveals on scroll-past-bottom
   ════════════════════════════════════════════════════ */

function initOverscrollWave() {
  var wave = document.querySelector('.footer-wave');
  if (!wave || typeof gsap === 'undefined') return;

  gsap.set(wave, { yPercent: 100, opacity: 0 });

  var overscroll = 0;
  var decay;

  window.addEventListener('wheel', function(e) {
    var scrollY = window.scrollY || document.documentElement.scrollTop;
    var atBottom = (scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 5);

    if (atBottom && e.deltaY > 0) {
      overscroll = Math.min(1, overscroll + Math.abs(e.deltaY) * 0.004);
      var pct = (1 - overscroll) * 100;
      gsap.to(wave, { yPercent: pct, opacity: overscroll, duration: 0.3, overwrite: true });

      clearTimeout(decay);
      decay = setTimeout(function() {
        gsap.to(wave, {
          yPercent: 100, opacity: 0,
          duration: 1, ease: 'power3.inOut',
          onComplete: function() { overscroll = 0; }
        });
      }, 600);
    }
  }, { passive: true });

  // Touch support
  var lastTouchY = 0;
  window.addEventListener('touchstart', function(e) {
    lastTouchY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchmove', function(e) {
    var scrollY = window.scrollY || document.documentElement.scrollTop;
    var atBottom = (scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 5);
    var deltaY = lastTouchY - e.touches[0].clientY;

    if (atBottom && deltaY > 0) {
      overscroll = Math.min(1, overscroll + deltaY * 0.005);
      var pct = (1 - overscroll) * 100;
      gsap.to(wave, { yPercent: pct, opacity: overscroll, duration: 0.3, overwrite: true });
      clearTimeout(decay);
    }
    lastTouchY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', function() {
    if (overscroll > 0) {
      decay = setTimeout(function() {
        gsap.to(wave, {
          yPercent: 100, opacity: 0,
          duration: 1, ease: 'power3.inOut',
          onComplete: function() { overscroll = 0; }
        });
      }, 300);
    }
  }, { passive: true });
}
