/* ════════════════════════════════════════════════════
   CONFIGURATOR — Step choices & filter buttons
   ════════════════════════════════════════════════════ */

function initConfigChoices() {
  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      document.querySelectorAll('.config-step').forEach(s => s.classList.add('active'));
    });
  });
}

function initFilterButtons() {
  document.querySelectorAll('.filter-buttons').forEach(group => {
    group.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });
}
