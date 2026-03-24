/* ════════════════════════════════════════════════════
   SLIDER — Before / After comparison
   ════════════════════════════════════════════════════ */

function initBeforeAfterSlider() {
  var slider = document.getElementById('baSlider');
  var range = document.querySelector('.ba-range');
  var divider = document.getElementById('baDivider');
  var before = document.querySelector('.ba-before');
  if (!range || !slider) return;

  function update(val) {
    divider.style.left = val + '%';
    before.style.clipPath = 'inset(0 ' + (100 - val) + '% 0 0)';
  }

  range.addEventListener('input', function (e) { update(e.target.value); });

  // Also support pointer drag directly on the slider
  var dragging = false;
  function getPercent(e) {
    var rect = slider.getBoundingClientRect();
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  }

  slider.addEventListener('pointerdown', function (e) {
    dragging = true;
    var pct = getPercent(e);
    range.value = pct;
    update(pct);
  });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var pct = getPercent(e);
    range.value = pct;
    update(pct);
  });
  window.addEventListener('pointerup', function () { dragging = false; });

  update(50);
}
