/* ════════════════════════════════════════════════════
   SLIDER — Before / After comparison
   ════════════════════════════════════════════════════ */

function initBeforeAfterSlider() {
  const range = document.querySelector('.ba-range');
  const divider = document.getElementById('baDivider');
  const before = document.querySelector('.ba-before');
  if (!range) return;

  function update(val) {
    const pct = val + '%';
    divider.style.left = pct;
    before.style.clipPath = 'inset(0 ' + (100 - val) + '% 0 0)';
  }

  range.addEventListener('input', e => update(e.target.value));
  update(50);
}
