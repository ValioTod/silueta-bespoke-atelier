/* ════════════════════════════════════════════════════
   PARALLAX — Gold thread lines shift on scroll
   ════════════════════════════════════════════════════ */

function initParallaxThreads() {
  const sections = document.querySelectorAll('.section');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    sections.forEach(sec => {
      const offset = (scrollY - sec.offsetTop) * 0.04;
      sec.style.setProperty('--thread-offset', offset + 'px');
    });
  });

  const style = document.createElement('style');
  style.textContent = '.section::before { transform: translateY(var(--thread-offset, 0)); }';
  document.head.appendChild(style);
}
