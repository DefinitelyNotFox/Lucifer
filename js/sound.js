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

export function playStarPartChimeSound(step = 0, allDone = false) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
  const baseFreq = notes[Math.min(Math.max(step, 0), notes.length - 1)];

  const freqs = allDone ? [baseFreq, baseFreq * 1.25, baseFreq * 1.5] : [baseFreq, baseFreq * 1.5];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const t = now + idx * (allDone ? 0.06 : 0.03);
    const dur = allDone ? 0.45 : 0.24;
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.06, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.04);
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
  g.gain.linearRampToValueAtTime(0.077, now + 0.008);
  g.gain.setValueAtTime(0.077, now + Math.max(0.012, durationSec - 0.01));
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

/* ==========================================================================
   Stage 4: Učebna angličtiny — Classroom Skit Comic Sound Effects
   ========================================================================== */

export function playAwkwardCricketSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Two soft awkward classroom cricket chirps
  [0, 0.42].forEach((offset) => {
    for (let p = 0; p < 3; p++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + offset + p * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(4200, t);
      osc.frequency.exponentialRampToValueAtTime(4650, t + 0.03);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(0.032, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.036);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    }
  });
}

export function playPaperRollPullSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Crisp heavy paper roll whip swoosh
  const len = Math.floor(ctx.sampleRate * 0.24);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const env = Math.sin((i / len) * Math.PI);
    ch[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(600, now);
  bp.frequency.exponentialRampToValueAtTime(2100, now + 0.2);
  bp.Q.setValueAtTime(1.5, now);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  src.connect(bp).connect(g).connect(ctx.destination);
  src.start(now);
}

export function playPaperBonkSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1) Hollow cardboard/paper-tube THWACK
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(98, now + 0.14);
  g.gain.setValueAtTime(0.26, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);

  // 2) Paper slap transient
  const len = Math.floor(ctx.sampleRate * 0.09);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  }
  const slap = ctx.createBufferSource();
  slap.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1400, now);
  const sg = ctx.createGain();
  sg.gain.setValueAtTime(0.22, now);
  sg.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  slap.connect(bp).connect(sg).connect(ctx.destination);
  slap.start(now);

  // 3) Cartoon bump swelling "boing!"
  const boing = ctx.createOscillator();
  const bg = ctx.createGain();
  boing.type = 'sine';
  boing.frequency.setValueAtTime(220, now + 0.11);
  boing.frequency.exponentialRampToValueAtTime(640, now + 0.28);
  boing.frequency.exponentialRampToValueAtTime(480, now + 0.36);
  bg.gain.setValueAtTime(0.001, now + 0.11);
  bg.gain.linearRampToValueAtTime(0.11, now + 0.14);
  bg.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  boing.connect(bg).connect(ctx.destination);
  boing.start(now + 0.11);
  boing.stop(now + 0.42);
}

export function playCartoonCrySound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Cute cartoon "waah-waah" whimper
  [0, 0.24].forEach((offset, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = now + offset;
    osc.type = 'triangle';
    const base = i === 0 ? 520 : 470;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.linearRampToValueAtTime(base * 1.12, t + 0.06);
    osc.frequency.exponentialRampToValueAtTime(base * 0.72, t + 0.21);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.065, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}

export function playTeacherSighSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * 0.65);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const env = Math.sin(p * Math.PI) * (1 - p * 0.35);
    ch[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const lp = ctx.createBiquadFilter();
  lp.type = 'bandpass';
  lp.frequency.setValueAtTime(920, now);
  lp.frequency.exponentialRampToValueAtTime(340, now + 0.62);
  lp.Q.setValueAtTime(2.2, now);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.09, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  src.connect(lp).connect(g).connect(ctx.destination);
  src.start(now);
}

export function playRollAwaySound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Playful descending cartoon tumble notes
  const freqs = [440, 392, 349, 311, 261, 220];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = now + idx * 0.11;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 0.85, t + 0.09);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.11);
  });
}

export function playTeacherRageSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Dramatic low rumble + sharp comic impact sting
  const bass = ctx.createOscillator();
  const bg = ctx.createGain();
  bass.type = 'sawtooth';
  bass.frequency.setValueAtTime(130, now);
  bass.frequency.exponentialRampToValueAtTime(42, now + 0.65);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(480, now);
  lp.frequency.exponentialRampToValueAtTime(140, now + 0.65);
  bg.gain.setValueAtTime(0.001, now);
  bg.gain.linearRampToValueAtTime(0.2, now + 0.03);
  bg.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
  bass.connect(lp).connect(bg).connect(ctx.destination);
  bass.start(now);
  bass.stop(now + 0.75);

  // Brass-like comic sting chord
  [220, 261.63, 311.13].forEach((f) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f, now);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(1100, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc.connect(flt).connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.58);
  });
}

let clsMusicTimer = null;
let clsMusicStep = 0;

export function stopClassroomMusic() {
  if (clsMusicTimer) {
    clearInterval(clsMusicTimer);
    clsMusicTimer = null;
  }
}

export function startClassroomMusic() {
  stopClassroomMusic();
  const ctx = getCtx();
  if (!ctx) return;

  // Quirky, playful pizzicato / cartoon classroom sneaky-comedic loop (quiet!)
  const melody = [
    523.25, 0, 659.25, 587.33, 659.25, 0, 783.99, 0,
    698.46, 0, 659.25, 587.33, 523.25, 0, 392.0, 0,
    440.0, 0, 523.25, 493.88, 523.25, 0, 659.25, 0,
    587.33, 659.25, 587.33, 493.88, 523.25, 0, 0, 0,
  ];
  const bass = [
    261.63, 0, 196.0, 0, 261.63, 0, 196.0, 0,
    174.61, 0, 196.0, 0, 261.63, 0, 196.0, 0,
    220.0, 0, 164.81, 0, 220.0, 0, 196.0, 0,
    196.0, 0, 146.83, 0, 261.63, 0, 196.0, 0,
  ];

  clsMusicStep = 0;
  const playTick = () => {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const idx = clsMusicStep % melody.length;
    clsMusicStep += 1;

    const mFreq = melody[idx];
    if (mFreq > 0) {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(mFreq, now);
      g.gain.setValueAtTime(0.0008, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
      osc.connect(g).connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    const bFreq = bass[idx];
    if (bFreq > 0) {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(bFreq, now);
      g.gain.setValueAtTime(0.0008, now);
      g.gain.linearRampToValueAtTime(0.024, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.19);
      osc.connect(g).connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  };

  playTick();
  clsMusicTimer = setInterval(playTick, 210);
}

/* ==========================================================================
   Stage 1: Brána 1 — Quiet Zen Kung-Fu Temple Background Music
   ========================================================================== */

let pandaMusicTimer = null;
let pandaMusicStep = 0;
let pandaMusicBus = null;

export function stopPandaZenMusic() {
  if (pandaMusicTimer) {
    clearInterval(pandaMusicTimer);
    pandaMusicTimer = null;
  }
  if (pandaMusicBus && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      const oldBus = pandaMusicBus;
      pandaMusicBus = null;
      oldBus.gain.cancelScheduledValues(now);
      oldBus.gain.setValueAtTime(Math.max(0.0001, oldBus.gain.value), now);
      oldBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      setTimeout(() => {
        try { oldBus.disconnect(); } catch {}
      }, 180);
    } catch {
      pandaMusicBus = null;
    }
  } else {
    pandaMusicBus = null;
  }
}

export function startPandaZenMusic() {
  stopPandaZenMusic();

  // D major pentatonic guzheng/bamboo melody (32-step meditative phrase with space)
  const melody = [
    587.33, 0, 659.25, 739.99, 440.0, 0, 493.88, 0,
    587.33, 0, 493.88, 440.0, 369.99, 0, 0, 0,
    329.63, 369.99, 440.0, 0, 493.88, 587.33, 659.25, 0,
    739.99, 659.25, 587.33, 0, 440.0, 0, 0, 0,
  ];

  // Warm temple drone roots changing once per 8-step bar (D3 -> B2 -> G2 -> A2)
  const drones = [
    { root: 146.83, fifth: 220.0 },
    { root: 123.47, fifth: 185.0 },
    { root: 98.0, fifth: 146.83 },
    { root: 110.0, fifth: 164.81 },
  ];

  pandaMusicStep = 0;

  const ensureBus = (c) => {
    if (!pandaMusicBus) {
      pandaMusicBus = c.createGain();
      const now = c.currentTime;
      pandaMusicBus.gain.setValueAtTime(0.0001, now);
      pandaMusicBus.gain.linearRampToValueAtTime(1.0, now + 0.7);
      pandaMusicBus.connect(c.destination);
    }
    return pandaMusicBus;
  };

  const playTick = () => {
    const c = getCtx();
    if (!c || c.state !== 'running') return;
    const bus = ensureBus(c);
    const now = c.currentTime;
    const idx = pandaMusicStep % melody.length;
    pandaMusicStep += 1;

    // 1. Soft breathing temple pad on each bar downbeat
    if (idx % 8 === 0) {
      const bar = drones[Math.floor(idx / 8) % drones.length];
      [bar.root, bar.fifth].forEach((freq, h) => {
        const osc = c.createOscillator();
        const lp = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(420, now);
        const peak = h === 0 ? 0.015 : 0.008;
        g.gain.setValueAtTime(0.0004, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.55);
        g.gain.exponentialRampToValueAtTime(0.0004, now + 2.65);
        osc.connect(lp).connect(g).connect(bus);
        osc.start(now);
        osc.stop(now + 2.7);
      });
    }

    // 2. Distant singing bowl / bamboo chime shimmer twice per cycle
    if (idx === 0 || idx === 16) {
      const chime = c.createOscillator();
      const cg = c.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(idx === 0 ? 1174.66 : 880.0, now);
      cg.gain.setValueAtTime(0.0003, now);
      cg.gain.linearRampToValueAtTime(0.0065, now + 0.04);
      cg.gain.exponentialRampToValueAtTime(0.0003, now + 1.55);
      chime.connect(cg).connect(bus);
      chime.start(now);
      chime.stop(now + 1.6);
    }

    // 3. Soft Guzheng / Koto plucked pentatonic note
    const mFreq = melody[idx];
    if (mFreq > 0) {
      const osc = c.createOscillator();
      const sub = c.createOscillator();
      const filter = c.createBiquadFilter();
      const g = c.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(mFreq, now);
      sub.type = 'sine';
      sub.frequency.setValueAtTime(mFreq * 0.5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1450, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 0.75);

      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(0.017, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.92);

      const subGain = c.createGain();
      subGain.gain.setValueAtTime(0.45, now);

      osc.connect(filter);
      sub.connect(subGain).connect(filter);
      filter.connect(g).connect(bus);

      osc.start(now);
      sub.start(now);
      osc.stop(now + 0.96);
      sub.stop(now + 0.96);
    }
  };

  playTick();
  pandaMusicTimer = setInterval(playTick, 340);
}

/* ==========================================================================
   Stage 2: Vaření guláše s Frantou — Cozy Rustic Kitchen Waltz Loop
   ========================================================================== */

let goulashMusicTimer = null;
let goulashMusicStep = 0;
let goulashMusicBus = null;

export function stopGoulashMusic() {
  if (goulashMusicTimer) {
    clearInterval(goulashMusicTimer);
    goulashMusicTimer = null;
  }
  if (goulashMusicBus && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      const oldBus = goulashMusicBus;
      goulashMusicBus = null;
      oldBus.gain.cancelScheduledValues(now);
      oldBus.gain.setValueAtTime(Math.max(0.0001, oldBus.gain.value), now);
      oldBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      setTimeout(() => {
        try { oldBus.disconnect(); } catch {}
      }, 180);
    } catch {
      goulashMusicBus = null;
    }
  } else {
    goulashMusicBus = null;
  }
}

export function startGoulashMusic() {
  stopGoulashMusic();

  // Cheerful, cozy 3/4 Czech kitchen folk waltz in G major (6 eighth-note steps per bar, 8 bars = 48 steps)
  const melody = [
    587.33, 0, 493.88, 392.0, 440.0, 493.88,   // Bar 1 (G)
    587.33, 0, 493.88, 392.0, 0, 0,            // Bar 2 (G)
    659.25, 0, 523.25, 392.0, 440.0, 493.88,   // Bar 3 (C)
    440.0, 0, 369.99, 293.66, 0, 0,            // Bar 4 (D7)
    392.0, 440.0, 493.88, 587.33, 0, 493.88,   // Bar 5 (G)
    659.25, 0, 493.88, 392.0, 0, 0,            // Bar 6 (Em)
    523.25, 493.88, 440.0, 369.99, 392.0, 440.0, // Bar 7 (C -> D)
    392.0, 0, 0, 0, 0, 0,                      // Bar 8 (G)
  ];

  // Bar harmony: beat 1 = warm bass, beats 2 & 3 = light guitar/accordion chord plucks
  const bars = [
    { bass: 98.0, chord: [246.94, 293.66] },   // G
    { bass: 146.83, chord: [246.94, 293.66] }, // G/D
    { bass: 130.81, chord: [261.63, 329.63] }, // C
    { bass: 146.83, chord: [261.63, 369.99] }, // D7
    { bass: 98.0, chord: [246.94, 293.66] },   // G
    { bass: 164.81, chord: [246.94, 329.63] }, // Em
    { bass: 130.81, chord: [261.63, 329.63] }, // C (half) / D feel
    { bass: 98.0, chord: [246.94, 293.66] },   // G
  ];

  goulashMusicStep = 0;

  const ensureBus = (c) => {
    if (!goulashMusicBus) {
      goulashMusicBus = c.createGain();
      const now = c.currentTime;
      goulashMusicBus.gain.setValueAtTime(0.0001, now);
      goulashMusicBus.gain.linearRampToValueAtTime(1.0, now + 0.6);
      goulashMusicBus.connect(c.destination);
    }
    return goulashMusicBus;
  };

  const playTick = () => {
    const c = getCtx();
    if (!c || c.state !== 'running') return;
    const bus = ensureBus(c);
    const now = c.currentTime;
    const idx = goulashMusicStep % melody.length;
    goulashMusicStep += 1;

    const barIdx = Math.floor(idx / 6);
    const beatStep = idx % 6;
    const bar = bars[barIdx];

    // 1. Oom (beat 1): Warm acoustic bass
    if (beatStep === 0) {
      const bassOsc = c.createOscillator();
      const bg = c.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(bar.bass, now);
      bg.gain.setValueAtTime(0.0005, now);
      bg.gain.linearRampToValueAtTime(0.018, now + 0.02);
      bg.gain.exponentialRampToValueAtTime(0.0005, now + 0.36);
      bassOsc.connect(bg).connect(bus);
      bassOsc.start(now);
      bassOsc.stop(now + 0.38);
    }

    // 2. Pah-pah (beats 2 & 3): Soft chord accompaniment
    if (beatStep === 2 || beatStep === 4) {
      const chordNotes = (barIdx === 6 && beatStep === 4) ? [293.66, 369.99] : bar.chord;
      chordNotes.forEach((f) => {
        const osc = c.createOscillator();
        const lp = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(860, now);
        g.gain.setValueAtTime(0.0004, now);
        g.gain.linearRampToValueAtTime(0.0075, now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0004, now + 0.14);
        osc.connect(lp).connect(g).connect(bus);
        osc.start(now);
        osc.stop(now + 0.16);
      });
    }

    // 3. Cheerful warm woodwind/accordion melody
    const mFreq = melody[idx];
    if (mFreq > 0) {
      const osc = c.createOscillator();
      const lp = c.createBiquadFilter();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(mFreq, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1150, now);
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(0.016, now + 0.022);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.24);
      osc.connect(lp).connect(g).connect(bus);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  };

  playTick();
  goulashMusicTimer = setInterval(playTick, 240);
}
