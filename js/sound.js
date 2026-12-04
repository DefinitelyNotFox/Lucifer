/**
 * Lightweight procedural Web Audio sound effects (no external audio dependencies).
 * Safely degrades to silent if browser blocks AudioContext.
 */

let audioCtx = null;

export function getAudioContext() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function getCtx() {
  return getAudioContext();
}

export function playWrongSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(195, now);
  osc.frequency.exponentialRampToValueAtTime(125, now + 0.22);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

export function playLockOpenSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Metallic click + upward bright chime
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === 0 ? 'triangle' : 'sine';
    const t = now + idx * 0.085;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.45);
  });
}

export function playGateCreakSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Soft warm wooden resonance sweep
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(92, now);
  osc.frequency.linearRampToValueAtTime(132, now + 0.45);
  osc.frequency.linearRampToValueAtTime(78, now + 0.95);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(280, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.06, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

  osc.connect(filter).connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1.05);
}

export function playEnvelopeOpenSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Gentle paper swoosh (filtered noise) + warm harp sparkle
  const bufferSize = Math.floor(ctx.sampleRate * 0.35);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(1600, now);
  bandpass.Q.setValueAtTime(1.4, now);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.06, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  noise.connect(bandpass).connect(nGain).connect(ctx.destination);
  noise.start(now);

  // Pentatonic reveal chord (Kung-Fu Panda flavor!)
  const chord = [523.25, 587.33, 659.25, 783.99, 1046.5];
  chord.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const t = now + 0.12 + i * 0.06;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.85);
  });
}

export function playPandaPopSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(590, now + 0.14);
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.24);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.11, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}

export function playChopSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.07);
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

export function playSplashSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Bloop + gentle sizzle
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
  g.gain.setValueAtTime(0.11, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);

  const bufLen = Math.floor(ctx.sampleRate * 0.25);
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) {
    ch[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(2800, now);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.05, now + 0.04);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
  noise.connect(hp).connect(ng).connect(ctx.destination);
  noise.start(now + 0.04);
}

export function playStirSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.linearRampToValueAtTime(290, now + 0.11);
  osc.frequency.linearRampToValueAtTime(210, now + 0.22);
  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export function playBackCrackSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Sharp comic crack + falling slide whistle
  const bufLen = Math.floor(ctx.sampleRate * 0.12);
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) {
    ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2);
  }
  const crack = ctx.createBufferSource();
  crack.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1100, now);
  const cg = ctx.createGain();
  cg.gain.setValueAtTime(0.22, now);
  cg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  crack.connect(bp).connect(cg).connect(ctx.destination);
  crack.start(now);

  // Falling whistle
  const osc = ctx.createOscillator();
  const wg = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(640, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.72);
  wg.gain.setValueAtTime(0.001, now + 0.18);
  wg.gain.linearRampToValueAtTime(0.09, now + 0.22);
  wg.gain.exponentialRampToValueAtTime(0.001, now + 0.74);
  osc.connect(wg).connect(ctx.destination);
  osc.start(now + 0.18);
  osc.stop(now + 0.76);
}

export function playFailTromboneSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [311.13, 293.66, 277.18, 246.94];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, now);
    const t = now + i * 0.22;
    const dur = i === notes.length - 1 ? 0.55 : 0.2;
    osc.frequency.setValueAtTime(freq, t);
    if (i === notes.length - 1) {
      osc.frequency.linearRampToValueAtTime(freq - 14, t + dur);
    }
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(filter).connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  });
}

export function playMichelinFanfare() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const melody = [
    { f: 523.25, t: 0, d: 0.18 },
    { f: 659.25, t: 0.14, d: 0.18 },
    { f: 783.99, t: 0.28, d: 0.22 },
    { f: 1046.5, t: 0.44, d: 0.7 },
    { f: 783.99, t: 0.44, d: 0.7 },
    { f: 659.25, t: 0.44, d: 0.7 },
  ];
  melody.forEach((n) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const t = now + n.t;
    osc.frequency.setValueAtTime(n.f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + n.d);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + n.d + 0.04);
  });
}

export function playPhoneUnlockSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freqs = [880, 1318.5];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const t = now + idx * 0.075;
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}

export function playAdPopSound(step = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const base = 420 + (step % 6) * 75;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.065);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.065, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function playCashClickSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [1046.5, 1567.98].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const t = now + idx * 0.055;
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.26);
  });
}

export function playBoxBonkSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Hollow cardboard bonk + downward cartoon tumble
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(260, now);
  osc.frequency.exponentialRampToValueAtTime(72, now + 0.18);
  g.gain.setValueAtTime(0.18, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.23);

  // Brief cartoon dizzy slide
  const w = ctx.createOscillator();
  const wg = ctx.createGain();
  w.type = 'sine';
  w.frequency.setValueAtTime(520, now + 0.06);
  w.frequency.exponentialRampToValueAtTime(175, now + 0.36);
  wg.gain.setValueAtTime(0.001, now + 0.06);
  wg.gain.linearRampToValueAtTime(0.075, now + 0.09);
  wg.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
  w.connect(wg).connect(ctx.destination);
  w.start(now + 0.06);
  w.stop(now + 0.4);
}

export function playMorseFallbackTone(durationSec = 0.07) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(700, now);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.11, now + 0.008);
  g.gain.setValueAtTime(0.11, now + Math.max(0.012, durationSec - 0.01));
  g.gain.linearRampToValueAtTime(0.001, now + durationSec);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.015);
}

export function playChurchBellSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Two solemn distant church bell tolls
  [0, 0.72].forEach((offset, idx) => {
    const base = idx === 0 ? 392.0 : 329.63;
    [1, 2.02, 3.01].forEach((mult, h) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = now + offset;
      osc.frequency.setValueAtTime(base * mult, t);
      const amp = h === 0 ? 0.08 : h === 1 ? 0.032 : 0.015;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, t + (h === 0 ? 1.1 : 0.6));
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.15);
    });
  });
}

export function playPandaRoarSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Low comic bear growl + fierce kung-fu kiai punch
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(165, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(92, now + 0.56);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(680, now);
  filter.frequency.exponentialRampToValueAtTime(260, now + 0.56);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

  osc.connect(filter).connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.62);

  // Subtle noise rasp layered on top
  const bufLen = Math.floor(ctx.sampleRate * 0.35);
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) {
    ch[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(520, now);
  bp.Q.setValueAtTime(1.8, now);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.08, now);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  noise.connect(bp).connect(ng).connect(ctx.destination);
  noise.start(now);
}

export function playPriestScreamSound(variant = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Cartoon panic yelp with vibrato wobble
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const g = ctx.createGain();

  const startFreq = variant % 2 === 0 ? 540 : 620;
  const peakFreq = variant % 2 === 0 ? 860 : 940;
  const endFreq = variant % 2 === 0 ? 490 : 560;

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.36);

  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(22, now);
  lfoGain.gain.setValueAtTime(28, now);
  lfo.connect(lfoGain).connect(osc.frequency);

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.075, now + 0.03);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  lfo.start(now);
  osc.stop(now + 0.4);
  lfo.stop(now + 0.4);
}

export function playKungFuKickSound(pitchOffset = 1) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1) Sharp comic slap/thwack impact
  const bufLen = Math.floor(ctx.sampleRate * 0.14);
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) {
    ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 1.8);
  }
  const slap = ctx.createBufferSource();
  slap.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1250 * pitchOffset, now);
  const sg = ctx.createGain();
  sg.gain.setValueAtTime(0.24, now);
  sg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  slap.connect(bp).connect(sg).connect(ctx.destination);
  slap.start(now);

  // 2) Heavy bass punch thump
  const thump = ctx.createOscillator();
  const tg = ctx.createGain();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(175, now);
  thump.frequency.exponentialRampToValueAtTime(48, now + 0.16);
  tg.gain.setValueAtTime(0.22, now);
  tg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  thump.connect(tg).connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.2);

  // 3) Cartoon launch/flying slide whistle zooming away!
  const whistle = ctx.createOscillator();
  const wg = ctx.createGain();
  whistle.type = 'sine';
  whistle.frequency.setValueAtTime(340 * pitchOffset, now + 0.08);
  whistle.frequency.exponentialRampToValueAtTime(1320 * pitchOffset, now + 0.48);
  whistle.frequency.exponentialRampToValueAtTime(760 * pitchOffset, now + 0.82);
  wg.gain.setValueAtTime(0.001, now + 0.08);
  wg.gain.linearRampToValueAtTime(0.085, now + 0.13);
  wg.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
  whistle.connect(wg).connect(ctx.destination);
  whistle.start(now + 0.08);
  whistle.stop(now + 0.88);
}

export function playPandaVictorySound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Bright pentatonic Kung-Fu Panda celebration flourish
  const notes = [
    { f: 523.25, t: 0, d: 0.16 },
    { f: 587.33, t: 0.1, d: 0.16 },
    { f: 659.25, t: 0.2, d: 0.18 },
    { f: 783.99, t: 0.3, d: 0.22 },
    { f: 1046.5, t: 0.42, d: 0.65 },
  ];
  notes.forEach((n) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const t = now + n.t;
    osc.frequency.setValueAtTime(n.f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.095, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + n.d);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + n.d + 0.04);
  });
}

export function playPandaSleepSighSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Soft cozy flop + contented sleepy exhale
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(290, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.52);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.07, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.6);
}


