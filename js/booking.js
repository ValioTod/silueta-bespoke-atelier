/* ════════════════════════════════════════════════════
   BOOKING — Form submission handler (demo)
   ════════════════════════════════════════════════════ */

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const lang = document.documentElement.dataset.lang || 'es';
    const msg = lang === 'es'
      ? '✦ Gracias. Tu invitación privada ha sido enviada.'
      : '✦ Thank you. Your private invitation has been sent.';
    alert(msg);
    form.reset();
  });
}
