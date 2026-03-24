/* ════════════════════════════════════════════════════
   CURSOR — Custom cursor follow + magnetic pull (GSAP)
   ════════════════════════════════════════════════════ */

function initCursor() {
  var cursor = document.getElementById('cursor');
  if (!cursor || matchMedia('(hover:none)').matches || typeof gsap === 'undefined') return;

  var dot = cursor.querySelector('.cursor-dot');
  var ring = cursor.querySelector('.cursor-ring');
  var mouseX = 0, mouseY = 0;
  var ringX = 0, ringY = 0;
  var ease = 0.12;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    gsap.set(dot, { left: mouseX, top: mouseY });
  });

  // Ring follows with lerp
  function tick() {
    ringX += (mouseX - ringX) * ease;
    ringY += (mouseY - ringY) * ease;
    gsap.set(ring, { left: ringX, top: ringY });
    requestAnimationFrame(tick);
  }
  tick();

  // Hover on interactive elements
  var hoverEls = document.querySelectorAll('a, button, input, textarea, .glossary-item, .choice-btn, .filter-btn');
  hoverEls.forEach(function (el) {
    el.addEventListener('mouseenter', function () { cursor.classList.add('is-hover'); });
    el.addEventListener('mouseleave', function () { cursor.classList.remove('is-hover'); });
  });

  // Magnetic elements
  var magnets = document.querySelectorAll('.magnetic');
  magnets.forEach(function (magnet) {
    magnet.addEventListener('mouseenter', function () { cursor.classList.add('is-magnetic'); });
    magnet.addEventListener('mouseleave', function () {
      cursor.classList.remove('is-magnetic');
      gsap.to(magnet, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    });
    magnet.addEventListener('mousemove', function (e) {
      var rect = magnet.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var dx = (e.clientX - cx) * 0.3;
      var dy = (e.clientY - cy) * 0.3;
      gsap.to(magnet, { x: dx, y: dy, duration: 0.35, ease: 'power2.out' });
    });
  });

  // Drag state on sliders / canvases
  var dragEls = document.querySelectorAll('.ba-slider, .webgl-viewport');
  dragEls.forEach(function (el) {
    el.addEventListener('mouseenter', function () { cursor.classList.add('is-drag'); });
    el.addEventListener('mouseleave', function () { cursor.classList.remove('is-drag'); });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', function () { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', function () { cursor.style.opacity = '1'; });
}
