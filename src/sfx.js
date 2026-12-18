let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function playSfx(type = 'click') {
  try {
    const c = getCtx();
    const t = c.currentTime;

    if (type === 'click') {
      // Subtle brass/parlour tick
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.055);
      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.065);
    }

    if (type === 'page') {
      // Soft parchment page-turn rustle (filtered noise)
      const dur = 0.22;
      const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

      const src = c.createBufferSource();
      src.buffer = buf;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, t);
      filter.frequency.exponentialRampToValueAtTime(2200, t + dur);
      filter.Q.value = 0.9;

      const gain = c.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      src.connect(filter).connect(gain).connect(c.destination);
      src.start(t);
    }

    if (type === 'seal') {
      // Low eerie bell chime for booking / wax seal
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(196, t + 0.6);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.72);
    }
  } catch {
    // Ignore if browser blocks audio before first gesture
  }
}
