/* ════════════════════════════════════════════════════
   LANGUAGE — ES ↔ EN toggle
   ════════════════════════════════════════════════════ */

function initLanguageToggle() {
  const btn = document.getElementById('langToggle');
  btn.addEventListener('click', () => {
    const html = document.documentElement;
    const current = html.dataset.lang || 'es';
    const next = current === 'es' ? 'en' : 'es';
    html.dataset.lang = next;
    html.lang = next;
    btn.textContent = next === 'es' ? 'EN' : 'ES';
    applyLanguage(next);
  });
}

function applyLanguage(lang) {
  document.querySelectorAll('[data-' + lang + ']').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (!val) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else {
      el.innerHTML = val;
    }
  });
  // Update glossary details
  document.querySelectorAll('.glossary-item').forEach(item => {
    const detail = item.querySelector('.glossary-detail');
    if (detail) {
      detail.textContent = item.dataset['detail' + capitalize(lang)] || '';
    }
  });
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
