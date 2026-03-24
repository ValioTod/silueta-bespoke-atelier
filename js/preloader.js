/* ════════════════════════════════════════════════════
   PRELOADER — GSAP-powered cinematic brand reveal
   ════════════════════════════════════════════════════ */

function initPreloader() {
  var preloader = document.getElementById('preloader');
  var counter   = document.getElementById('preloaderCounter');
  if (!preloader || typeof gsap === 'undefined') return;

  document.body.classList.add('is-loading');

  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  var counterObj = { val: 0 };

  tl
    // Counter fade in
    .to(counter, { opacity: 0.15, duration: 0.4 })
    // Animate counter 0→100
    .to(counterObj, {
      val: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: function () {
        counter.textContent = Math.floor(counterObj.val);
      }
    }, 0.2)
    // Gold line expands
    .to('.preloader-line', { width: 180, duration: 2, ease: 'power2.inOut' }, 0.2)
    // Brand reveal
    .to('.preloader-brand', { opacity: 1, y: 0, duration: 0.8 }, 0.6)
    // Hold for a beat
    .to({}, { duration: 0.5 })
    // Fade out inner content
    .to('.preloader-inner', { opacity: 0, scale: 0.95, duration: 0.5, ease: 'power2.in' })
    // Columns slide up staggered
    .to('.preloader-col', {
      scaleY: 0,
      duration: 0.8,
      ease: 'power4.inOut',
      stagger: 0.08,
      onComplete: function () {
        document.body.classList.remove('is-loading');
        preloader.remove();
        window.dispatchEvent(new CustomEvent('preloaderDone'));
      }
    }, '-=0.2');
}
