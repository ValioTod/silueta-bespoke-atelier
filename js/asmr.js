/* ════════════════════════════════════════════════════
   ASMR — Ambient audio toggle (Web Audio API)
   ════════════════════════════════════════════════════ */

function initASMRToggle() {
  const btn = document.getElementById('asmrToggle');
  var audio = null;

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
      if (!audio) {
        try {
          var ctx = new (window.AudioContext || window.webkitAudioContext)();
          var bufferSize = 2 * ctx.sampleRate;
          var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          var data = buffer.getChannelData(0);
          for (var i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.015;
          var source = ctx.createBufferSource();
          source.buffer = buffer;
          source.loop = true;

          var filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 600;

          var gain = ctx.createGain();
          gain.gain.value = 0.25;

          source.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          source.start();

          audio = { ctx: ctx, source: source, gain: gain };
        } catch (_) { /* no audio support */ }
      } else {
        audio.gain.gain.value = 0.25;
      }
    } else {
      if (audio) audio.gain.gain.value = 0;
    }
  });
}
