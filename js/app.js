/* ════════════════════════════════════════════════════
   APP — Entry point · Initialises all modules
   Award-level orchestration
   ════════════════════════════════════════════════════ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Register GSAP plugins
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Phase 1: Immediate — preloader & smooth scroll
    initPreloader();
    initSmoothScroll();

    // Phase 2: After preloader — reveal content
    window.addEventListener('preloaderDone', function () {
      initNavbar();
      initHamburger();
      initScrollReveal();
      initParallaxThreads();
      initHorizontalScroll();
      initGlossary();
      initConfigChoices();
      initBeforeAfterSlider();
      initFilterButtons();
      initTiltCards();
      initLanguageToggle();
      initBookingForm();
      initASMRToggle();
      initWebGL();
      initOverscrollWave();

      // Refresh ScrollTrigger after all content is ready
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    });

    // Fallback if preloader is missing
    if (!document.getElementById('preloader')) {
      window.dispatchEvent(new CustomEvent('preloaderDone'));
    }
  });

  /* ── Smooth scroll for anchor links (Lenis-aware) ─ */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      if (typeof lenis !== 'undefined' && lenis) {
        lenis.scrollTo(target, { offset: 0, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

})();
