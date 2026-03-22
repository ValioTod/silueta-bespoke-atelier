/* ════════════════════════════════════════════════════
   GLOSSARY — Interactive click-to-reveal
   ════════════════════════════════════════════════════ */

function initGlossary() {
  const items = document.querySelectorAll('.glossary-item');
  const lang = () => document.documentElement.dataset.lang || 'es';

  items.forEach(item => {
    const detail = item.querySelector('.glossary-detail');
    detail.textContent = item.dataset['detail' + capitalize(lang())] || item.dataset.detailEs;

    item.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}
