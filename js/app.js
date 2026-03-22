/* ════════════════════════════════════════════════════
   APP — Entry point · Initialises all modules
   ════════════════════════════════════════════════════ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initHamburger();
    initScrollReveal();
    initParallaxThreads();
    initGlossary();
    initConfigChoices();
    initBeforeAfterSlider();
    initFilterButtons();
    initTiltCards();
    initLanguageToggle();
    initBookingForm();
    initASMRToggle();
    initWebGL();
  });

  /* ── Smooth scroll for anchor links ────────────── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

})();
