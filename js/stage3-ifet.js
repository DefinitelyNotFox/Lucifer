import {
  getAudioContext,
  playPhoneUnlockSound,
  playAdPopSound,
  playCashClickSound,
  playBoxBonkSound,
  playMorseFallbackTone,
} from './sound.js';

/**
 * Exact millisecond-accurate tone timeline extracted from assets/morse-ifet.mp3
 * (6 WPM Farnsworth, 41 symbols across 16 letters, total duration 38.19s).
 * t: '.' (dot -> coin emoji) | '-' (dash -> paper banknote icon)
 * l: letter index (0..15), i: symbol index within letter (0..3), w: word index (0..2)
 */
const MORSE_EVENTS = [
  { s: 0.005, e: 0.07, t: '.', l: 0, i: 0, w: 0 },
  { s: 0.16, e: 0.224, t: '.', l: 0, i: 1, w: 0 },
  { s: 0.309, e: 0.374, t: '.', l: 0, i: 2, w: 0 },
  { s: 1.916, e: 2.135, t: '-', l: 1, i: 0, w: 0 },
  { s: 3.672, e: 3.737, t: '.', l: 2, i: 0, w: 0 },
  { s: 3.826, e: 3.891, t: '.', l: 2, i: 1, w: 0 },
  { s: 3.976, e: 4.195, t: '-', l: 2, i: 2, w: 0 },
  { s: 5.737, e: 5.951, t: '-', l: 3, i: 0, w: 0 },
  { s: 6.041, e: 6.106, t: '.', l: 3, i: 1, w: 0 },
  { s: 6.191, e: 6.256, t: '.', l: 3, i: 2, w: 0 },
  { s: 7.797, e: 7.862, t: '.', l: 4, i: 0, w: 0 },
  { s: 7.952, e: 8.166, t: '-', l: 4, i: 1, w: 0 },
  { s: 9.708, e: 9.922, t: '-', l: 5, i: 0, w: 0 },
  { s: 10.012, e: 10.077, t: '.', l: 5, i: 1, w: 0 },
  { s: 11.614, e: 11.833, t: '-', l: 6, i: 0, w: 0 },
  { s: 11.923, e: 11.988, t: '.', l: 6, i: 1, w: 0 },
  { s: 12.073, e: 12.292, t: '-', l: 6, i: 2, w: 0 },
  { s: 13.829, e: 13.893, t: '.', l: 7, i: 0, w: 0 },
  { s: 13.983, e: 14.203, t: '-', l: 7, i: 1, w: 0 },
  { s: 18.717, e: 18.782, t: '.', l: 8, i: 0, w: 1 },
  { s: 18.872, e: 18.937, t: '.', l: 8, i: 1, w: 1 },
  { s: 19.027, e: 19.087, t: '.', l: 8, i: 2, w: 1 },
  { s: 19.176, e: 19.396, t: '-', l: 8, i: 3, w: 1 },
  { s: 23.911, e: 24.13, t: '-', l: 9, i: 0, w: 2 },
  { s: 24.22, e: 24.434, t: '-', l: 9, i: 1, w: 2 },
  { s: 24.524, e: 24.589, t: '.', l: 9, i: 2, w: 2 },
  { s: 24.679, e: 24.739, t: '.', l: 9, i: 3, w: 2 },
  { s: 26.28, e: 26.345, t: '.', l: 10, i: 0, w: 2 },
  { s: 26.435, e: 26.649, t: '-', l: 10, i: 1, w: 2 },
  { s: 28.191, e: 28.405, t: '-', l: 11, i: 0, w: 2 },
  { s: 29.947, e: 30.012, t: '.', l: 12, i: 0, w: 2 },
  { s: 30.102, e: 30.316, t: '-', l: 12, i: 1, w: 2 },
  { s: 31.858, e: 32.072, t: '-', l: 13, i: 0, w: 2 },
  { s: 32.162, e: 32.227, t: '.', l: 13, i: 1, w: 2 },
  { s: 32.317, e: 32.531, t: '-', l: 13, i: 2, w: 2 },
  { s: 32.621, e: 32.686, t: '.', l: 13, i: 3, w: 2 },
  { s: 34.222, e: 34.442, t: '-', l: 14, i: 0, w: 2 },
  { s: 34.532, e: 34.596, t: '.', l: 14, i: 1, w: 2 },
  { s: 34.681, e: 34.901, t: '-', l: 14, i: 2, w: 2 },
  { s: 34.99, e: 35.05, t: '.', l: 14, i: 3, w: 2 },
  { s: 36.592, e: 36.657, t: '.', l: 15, i: 0, w: 2 },
];

const MORSE_TOTAL_DURATION = 38.2;

/**
 * Group events by letter so each letter's symbols appear sequentially in sync with audio
 * and remain visible together until the last symbol of that letter finishes, then vanish at once.
 */
const MORSE_LETTERS = (() => {
  const byLetter = new Map();
  MORSE_EVENTS.forEach((ev, idx) => {
    if (!byLetter.has(ev.l)) {
      byLetter.set(ev.l, {
        index: ev.l,
        number: ev.l + 1,
        start: ev.s,
        end: ev.e,
        symbols: [],
      });
    }
    const group = byLetter.get(ev.l);
    group.start = Math.min(group.start, ev.s);
    group.end = Math.max(group.end, ev.e);
    group.symbols.push({ ...ev, eventIdx: idx });
  });
  return Array.from(byLetter.values()).sort((a, b) => a.index - b.index);
})();

const TOTAL_PAYMENTS = MORSE_LETTERS.length;

/* Chaotic fast-fashion marketing pop-ups arranged cleanly around perimeter safe zones */
const CRAZY_ADS = [
  { text: '🔥 EXTRÉMNÍ VÝPRODEJ -90%!!!', style: 'urgent', pos: 'ad-p1', rot: -6 },
  { text: '⚡ RYCHLE! ZBÝVÁ POSLEDNÍ KUS!', style: 'zalando', pos: 'ad-p2', rot: 5 },
  { text: '🚨 KUPTE NEŽ TO SMAŽOU!!', style: 'hotpink', pos: 'ad-p3', rot: -4 },
  { text: '🛍️ ZALANDO FLASH SALE!!', style: 'zalando', pos: 'ad-p4', rot: 7 },
  { text: '💸 VÝHODNÁ NABÍDKA: 2+5 ZDARMA!', style: 'neon', pos: 'ad-p5', rot: -7 },
  { text: '😱 PRÁVĚ SI TO PROHLÍŽÍ 947 LIDÍ!', style: 'urgent', pos: 'ad-p6', rot: 4 },
  { text: '💥 ŠÍLENÝ SLEVOVÝ MASAKR!!', style: 'hotpink', pos: 'ad-p7', rot: -5 },
  { text: '👗 POSLEDNÍ VELIKOST S — BER HNED!', style: 'neon', pos: 'ad-p8', rot: 6 },
  { text: '🏷️ DOPRAVA ZDARMA JEN 00:19!', style: 'zalando', pos: 'ad-p9', rot: -3 },
  { text: '🔥 KOŠÍK TI HOŘÍ!! KUP TO!!', style: 'urgent', pos: 'ad-p10', rot: 5 },
];

/* Curated parcel brands for falling boxes */
const PARCEL_BRANDS = [
  { name: 'ZALANDO', boxColor: '#d9a466', sideColor: '#b88246', tapeColor: '#ff6900', textColor: '#fff', badge: '⚡ EXPRESS' },
  { name: 'SHEIN', boxColor: '#e2b57c', sideColor: '#bf8e52', tapeColor: '#222222', textColor: '#fff', badge: '-90%' },
  { name: 'ABOUT YOU', boxColor: '#d49d60', sideColor: '#ad783d', tapeColor: '#e6225a', textColor: '#fff', badge: 'SALE!' },
  { name: 'ZARA', boxColor: '#cfa06b', sideColor: '#a67948', tapeColor: '#2a2420', textColor: '#f7eee0', badge: 'VIP' },
  { name: 'H&M', boxColor: '#dfb073', sideColor: '#b9884c', tapeColor: '#d91f26', textColor: '#fff', badge: 'HOT 🔥' },
  { name: 'ASOS', boxColor: '#d6a265', sideColor: '#ae7a41', tapeColor: '#1f7a5c', textColor: '#fff', badge: 'NEW' },
];

/**
 * 13 curated resting slots forming a towering comic mountain directly over fallen Lucka.
 */
const PILE_SLOTS = [
  // Row 1 (base directly on top of Lucka)
  { x: -46, y: 12, rot: -8, scale: 1.04 },
  { x: 18, y: 10, rot: 7, scale: 1.06 },
  { x: 64, y: 14, rot: -5, scale: 0.96 },
  { x: -16, y: 18, rot: 4, scale: 1.02 },
  // Row 2
  { x: -34, y: 58, rot: 9, scale: 0.98 },
  { x: 24, y: 56, rot: -7, scale: 1.0 },
  { x: -4, y: 64, rot: -3, scale: 0.95 },
  { x: 54, y: 54, rot: 11, scale: 0.92 },
  // Row 3
  { x: -24, y: 102, rot: -9, scale: 0.94 },
  { x: 18, y: 104, rot: 6, scale: 0.96 },
  { x: -2, y: 112, rot: 3, scale: 0.92 },
  // Row 4 (peak!)
  { x: -14, y: 148, rot: -6, scale: 0.9 },
  { x: 12, y: 152, rot: 8, scale: 0.88 },
];

function createParcelSvg(brand) {
  return `
    <svg viewBox="0 0 110 86" class="parcel-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="18" width="98" height="62" rx="6" fill="${brand.boxColor}" stroke="#241914" stroke-width="3.2"/>
      <polygon points="6,18 20,6 90,6 104,18" fill="#ebd0a2" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
      <rect x="86" y="18" width="18" height="62" rx="3" fill="${brand.sideColor}" opacity="0.55"/>
      <rect x="44" y="6" width="22" height="12" fill="${brand.tapeColor}" stroke="#241914" stroke-width="2"/>
      <rect x="10" y="34" width="90" height="22" fill="${brand.tapeColor}" stroke="#241914" stroke-width="2.2"/>
      <text x="55" y="49.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="13.5" font-weight="800" fill="${brand.textColor}" letter-spacing="0.4">${brand.name}</text>
      <rect x="14" y="60" width="28" height="14" rx="2" fill="#fffdf7" stroke="#241914" stroke-width="1.6"/>
      <path d="M18 63 V71 M21 63 V71 M25 63 V71 M27 63 V71 M31 63 V71 M35 63 V71 M38 63 V71" stroke="#241914" stroke-width="1.5"/>
      <rect x="66" y="59" width="32" height="15" rx="4" fill="#ffe642" stroke="#241914" stroke-width="1.6"/>
      <text x="82" y="69.5" text-anchor="middle" font-family="'Nunito', sans-serif" font-size="8.2" font-weight="800" fill="#241914">${brand.badge}</text>
    </svg>
  `;
}

export function renderStage3Ifet(container, stageConfig) {
  const {
    ifetPhoto = 'assets/ifet-head.png',
    morseAudio = 'assets/morse-ifet.mp3',
  } = stageConfig;

  let phase = 'idle'; // idle | idea | phone-open | lucka-enter | first-hit | ifet-excuse | shopping-frenzy | done
  let isDestroyed = false;
  let isPaused = false;
  let isMuted = false;
  let pausedAtTime = 0;
  let rafId = null;
  let isScrubbing = false;

  // Sample-accurate Web Audio MP3 player state (100% seekable even without HTTP Range headers)
  let decodedMorseBuffer = null;
  let decodeInFlight = null;
  let activeSource = null;
  let activeGainNode = null;
  let usingAudioBuffer = false;
  let playOffsetSec = 0;
  let playStartCtxTime = 0;
  let playStartPerf = 0;

  let pileCount = 0;
  let overflowCounter = 0;
  let triggeredEventMask = new Set();
  let tapClearTimer = null;
  const timers = [];

  // Preload raw MP3 bytes immediately (supports both normal URLs and standalone base64 data URIs)
  const rawAudioPromise = (async () => {
    try {
      if (typeof morseAudio === 'string' && morseAudio.startsWith('data:')) {
        const commaIdx = morseAudio.indexOf(',');
        const b64 = commaIdx >= 0 ? morseAudio.slice(commaIdx + 1) : '';
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes.buffer;
      }
      const res = await fetch(morseAudio);
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  })();

  function stopAudioSource() {
    if (activeSource) {
      try {
        activeSource.onended = null;
        activeSource.stop();
        activeSource.disconnect();
      } catch {
        // ignore already stopped
      }
      activeSource = null;
    }
    if (activeGainNode) {
      try {
        activeGainNode.disconnect();
      } catch {
        // ignore
      }
      activeGainNode = null;
    }
  }

  async function ensureDecodedMorseBuffer() {
    if (decodedMorseBuffer) return decodedMorseBuffer;
    if (decodeInFlight) return decodeInFlight;

    decodeInFlight = (async () => {
      try {
        const ctx = getAudioContext();
        const raw = await rawAudioPromise;
        if (!ctx || !raw || isDestroyed) return null;
        const decoded = await ctx.decodeAudioData(raw.slice(0));
        if (!isDestroyed) decodedMorseBuffer = decoded;
        return decoded;
      } catch {
        return null;
      } finally {
        decodeInFlight = null;
      }
    })();

    return decodeInFlight;
  }

  function schedule(fn, ms) {
    const id = setTimeout(() => {
      if (!isDestroyed) fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
    if (tapClearTimer) {
      clearTimeout(tapClearTimer);
      tapClearTimer = null;
    }
  }

  function stopMorseLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    stopAudioSource();
  }

  container.innerHTML = `
    <section class="ifet-page" data-phase="idle">
      <!-- Cozy Sunlit Living Room Background -->
      <div class="ifet-backdrop" aria-hidden="true">
        <div class="ifet-bg-image"></div>
        <div class="ifet-bg-vignette"></div>
      </div>

      <h1 class="sr-only">${stageConfig.title}</h1>

      <div class="ifet-arena">
        <!-- Compact Top Header -->
        <header class="ifet-hud">
          <div class="ifet-hud-title">🛍️ Shopaholic Ifet</div>
          <div id="ifet-hud-badge" class="ifet-hud-badge">🛋️ Klídek na pohovce</div>
        </header>

        <!-- Main Living Room Comic Stage -->
        <div id="ifet-stage-box" class="ifet-stage-box">
          <!-- Crazy Fast-Fashion Marketing Pop-up Ads Layer -->
          <div id="shop-ads-layer" class="shop-ads-layer" aria-hidden="true">
            ${CRAZY_ADS.map(
              (ad, idx) => `
              <div
                class="shop-ad-sticker shop-ad--${ad.style} ${ad.pos}"
                style="--ad-rot: ${ad.rot}deg; --ad-delay: ${(idx * 0.08).toFixed(2)}s;"
                data-ad-idx="${idx}"
              >
                ${ad.text}
              </div>`
            ).join('')}
          </div>

          <!-- Morse Code Coin (dot) & Banknote (dash) Visual Ticker -->
          <div id="morse-payment-hud" class="morse-payment-hud" hidden aria-live="off">
            <div class="morse-payment-header">
              <div class="morse-payment-label">
                <span class="morse-rec-dot" aria-hidden="true"></span>
                <span>PLATBY PROBÍHAJÍ…</span>
              </div>
              <div id="morse-payment-counter" class="morse-payment-counter">Platba 1 / ${TOTAL_PAYMENTS}</div>
            </div>
            <div id="morse-slots" class="morse-slots">
              <div class="morse-slot" data-slot="0"></div>
              <div class="morse-slot" data-slot="1"></div>
              <div class="morse-slot" data-slot="2"></div>
              <div class="morse-slot" data-slot="3"></div>
            </div>
          </div>

          <!-- LEFT: Cozy Plush Couch + Shopaholic Ifet -->
          <div id="ifet-couch-zone" class="ifet-couch-zone">
            <!-- Ifet's Speech Bubble -->
            <div id="ifet-bubble" class="comic-bubble comic-bubble--ifet" role="status" aria-live="polite">
              <span id="ifet-bubble-text">To je zas doma nuda…</span>
            </div>

            <!-- Floating "KOUPIT!" tap sparks -->
            <div id="buy-spark-layer" class="buy-spark-layer" aria-hidden="true"></div>

            <!-- Couch Backrest (behind Ifet) -->
            <svg viewBox="0 0 420 265" class="couch-back-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="sofaFabric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c95a6a"/>
                  <stop offset="100%" stop-color="#8c3242"/>
                </linearGradient>
                <linearGradient id="sofaSeat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#db6b7b"/>
                  <stop offset="100%" stop-color="#9e3a4c"/>
                </linearGradient>
                <linearGradient id="pillowGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#f9dc8a"/>
                  <stop offset="100%" stop-color="#dba443"/>
                </linearGradient>
              </defs>
              <rect x="44" y="236" width="16" height="24" rx="5" fill="#5e371f" stroke="#241914" stroke-width="3"/>
              <rect x="358" y="236" width="16" height="24" rx="5" fill="#5e371f" stroke="#241914" stroke-width="3"/>
              <rect x="28" y="34" width="364" height="145" rx="34" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
              <line x1="210" y1="42" x2="210" y2="164" stroke="#69202d" stroke-width="3" opacity="0.55"/>
              <circle cx="118" cy="96" r="5" fill="#69202d"/>
              <circle cx="300" cy="96" r="5" fill="#69202d"/>
              <rect x="46" y="88" width="66" height="62" rx="16" fill="url(#pillowGold)" stroke="#241914" stroke-width="3" transform="rotate(-12 79 119)"/>
              <path d="M58 112 Q80 100 98 116" stroke="#b57a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <rect x="312" y="92" width="60" height="56" rx="15" fill="#77b39c" stroke="#241914" stroke-width="3" transform="rotate(11 342 120)"/>
              <rect x="32" y="148" width="356" height="64" rx="22" fill="url(#sofaSeat)" stroke="#241914" stroke-width="3.6"/>
              <rect x="26" y="196" width="368" height="44" rx="14" fill="#7a2736" stroke="#241914" stroke-width="3.6"/>
              <rect x="10" y="108" width="44" height="128" rx="20" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
              <path d="M12 114 C24 106 46 108 52 122 L50 184 C40 192 24 190 12 182 Z" fill="#f7e7c8" stroke="#241914" stroke-width="2.6"/>
              <path d="M15 138 H49 M15 156 H49 M15 172 H49" stroke="#d99f5b" stroke-width="3" stroke-dasharray="6 4"/>
              <rect x="366" y="108" width="44" height="128" rx="20" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
            </svg>

            <!-- Ifet Cutout Head + Funny Illustrated Body sitting on Couch -->
            <div id="ifet-character" class="ifet-character">
              <div class="ifet-head-wrap">
                <img
                  src="${ifetPhoto}"
                  alt="Shopaholic Ifet"
                  class="ifet-head-img"
                  draggable="false"
                />
              </div>

              <svg viewBox="0 0 260 220" class="ifet-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="ifetCardigan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ff6b98"/>
                    <stop offset="100%" stop-color="#d93b6d"/>
                  </linearGradient>
                  <linearGradient id="phoneGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ff8c24"/>
                    <stop offset="100%" stop-color="#ff5100"/>
                  </linearGradient>
                </defs>

                <rect x="115" y="2" width="30" height="22" rx="10" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>
                <path d="M74 28 C84 14 176 14 186 28 L196 126 C172 136 88 136 64 126 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
                <path d="M108 18 L152 18 L148 128 L112 128 Z" fill="#fffaf3" stroke="#241914" stroke-width="2.4"/>
                <g fill="#fffdf9" stroke="#8a7c70" stroke-width="1.2">
                  <circle cx="113" cy="24" r="3.6"/><circle cx="121" cy="28" r="3.6"/><circle cx="130" cy="30" r="3.8"/><circle cx="139" cy="28" r="3.6"/><circle cx="147" cy="24" r="3.6"/>
                </g>
                <rect x="113" y="50" width="34" height="26" rx="6" fill="#ffe65c" stroke="#241914" stroke-width="2"/>
                <text x="130" y="61" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8.5" font-weight="800" fill="#b81d3d">VIP</text>
                <text x="130" y="71" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8.5" font-weight="800" fill="#241914">SALE</text>

                <path d="M72 122 C66 154 76 178 106 180 L124 180 C128 160 126 140 126 126 Z" fill="#322f42" stroke="#241914" stroke-width="3.2"/>
                <path d="M188 122 C194 154 184 178 154 180 L136 180 C132 160 134 140 134 126 Z" fill="#322f42" stroke="#241914" stroke-width="3.2"/>

                <g>
                  <ellipse cx="98" cy="186" rx="24" ry="13" fill="#ff9cc2" stroke="#241914" stroke-width="3"/>
                  <circle cx="80" cy="180" r="7" fill="#fff0f6" stroke="#241914" stroke-width="2"/>
                  <ellipse cx="162" cy="186" rx="24" ry="13" fill="#ff9cc2" stroke="#241914" stroke-width="3"/>
                  <circle cx="180" cy="180" r="7" fill="#fff0f6" stroke="#241914" stroke-width="2"/>
                </g>

                <g class="ifet-arm-left">
                  <path d="M76 34 C46 52 44 92 66 112 C78 122 96 114 96 100 C96 86 84 68 88 46 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
                  <circle cx="94" cy="104" r="12" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>
                  <g class="ifet-held-iphone">
                    <ellipse cx="116" cy="84" rx="34" ry="42" fill="#ff8426" opacity="0.28" class="iphone-glow-aura"/>
                    <rect x="94" y="48" width="44" height="72" rx="9" fill="#1e1c24" stroke="#111" stroke-width="3"/>
                    <rect x="98" y="54" width="36" height="58" rx="5" fill="url(#phoneGlow)"/>
                    <rect x="110" y="56" width="12" height="3.2" rx="1.6" fill="#1a1820"/>
                    <rect x="102" y="63" width="28" height="12" rx="3" fill="#fffdf7"/>
                    <text x="116" y="71.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="6.2" font-weight="800" fill="#ff5500">ZALANDO</text>
                    <path d="M111 79 L121 79 L124 91 L108 91 Z" fill="#ffe642" stroke="#241914" stroke-width="1.3"/>
                    <rect x="101" y="95" width="30" height="13" rx="4" fill="#19b84c" stroke="#114a22" stroke-width="1.6"/>
                    <text x="116" y="104" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="6.4" font-weight="800" fill="#fff">KOUPIT!</text>
                  </g>
                </g>

                <g class="ifet-arm-right">
                  <path d="M184 34 C214 52 214 96 186 112 C172 120 156 112 158 98 C160 84 174 68 172 46 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
                  <g class="ifet-tap-hand">
                    <circle cx="154" cy="102" r="12" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>
                    <rect x="131" y="96" width="20" height="9" rx="4.5" fill="#f2bfa0" stroke="#241914" stroke-width="2.4"/>
                  </g>
                </g>
              </svg>

              <button
                id="couch-iphone-btn"
                type="button"
                class="couch-iphone-btn"
                title="Klikni na iPhone a mrkni na Zalando!"
                aria-label="Vzít iPhone"
              >
                <svg viewBox="0 0 54 84" class="couch-iphone-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="5" y="4" width="44" height="76" rx="10" fill="#23202b" stroke="#111" stroke-width="3.2"/>
                  <rect x="9" y="10" width="36" height="62" rx="6" fill="#3a4559"/>
                  <rect x="20" y="12" width="14" height="3.5" rx="1.7" fill="#15141c"/>
                  <rect x="13" y="28" width="28" height="18" rx="4" fill="#ff6900" stroke="#fff" stroke-width="1.5"/>
                  <text x="27" y="39.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8" font-weight="800" fill="#fff">SALE!</text>
                </svg>
                <span class="couch-iphone-ping" aria-hidden="true">✨</span>
              </button>
            </div>
          </div>

          <!-- RIGHT: Lucka Entering + Getting Buried Under Mountain of Boxes -->
          <div id="lucka-parcel-zone" class="lucka-parcel-zone">
            <div id="ifet-lucka-wrap" class="ifet-lucka-wrap">
              <div id="ifet-lucka-bubble" class="comic-bubble comic-bubble--ifet-lucka" hidden role="status" aria-live="polite">
                <span id="ifet-lucka-bubble-text">Ahoj ma-…</span>
              </div>

              <div id="lucka-bonk-fx" class="lucka-bonk-fx" aria-hidden="true">
                <span class="bonk-burst">💥</span>
                <span class="bonk-star s1">💫</span>
                <span class="bonk-star s2">⭐</span>
              </div>

              <img
                src="assets/lucka.png"
                alt="Lucka"
                class="ifet-lucka-img"
                draggable="false"
              />
            </div>

            <div id="parcel-pile" class="parcel-pile" aria-hidden="true"></div>
            <div id="parcel-overflow" class="parcel-overflow" aria-hidden="true"></div>

            <div id="first-parcel" class="first-parcel" hidden aria-hidden="true">
              ${createParcelSvg(PARCEL_BRANDS[0])}
            </div>
          </div>
        </div>

        <!-- Bottom Action / Replay Controls -->
        <div id="ifet-controls" class="ifet-controls">
          <!-- Initial Start Prompt -->
          <div id="ifet-start-bar" class="ifet-start-bar">
            <button id="ifet-start-btn" type="button" class="ifet-primary-btn">
              📱 Vzít iPhone a mrknout na Zalando
            </button>
            <p class="ifet-sound-tip">🔊 Zapni si zvuk — na konci tě čeká tajná nápověda v rytmu nákupů!</p>
          </div>

          <!-- Manual Trigger Button for Morse Shopping Frenzy -->
          <div id="ifet-spree-bar" class="ifet-spree-bar" hidden>
            <button id="ifet-spree-btn" type="button" class="ifet-primary-btn ifet-spree-btn">
              🛍️ SPENDING SPREE! 🔥
            </button>
          </div>

          <!-- Active Morse Player Controls (Clickable Progress Bar + Icon-Only Buttons) -->
          <div id="ifet-player-bar" class="ifet-player-bar" hidden>
            <div
              id="ifet-progress-track"
              class="ifet-progress-track"
              role="slider"
              tabindex="0"
              aria-label="Posuvník zvuku morseovky"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="0"
              title="Klikni nebo táhni pro přesun v audiu"
            >
              <div id="ifet-progress-fill" class="ifet-progress-fill"></div>
              <div id="ifet-progress-thumb" class="ifet-progress-thumb" aria-hidden="true"></div>
            </div>
            <div class="ifet-player-buttons">
              <button
                id="ifet-pause-btn"
                type="button"
                class="ifet-ctrl-btn ifet-icon-btn"
                aria-label="Pozastavit"
                title="Pozastavit / Pokračovat"
              >⏸</button>
              <button
                id="ifet-restart-morse-btn"
                type="button"
                class="ifet-ctrl-btn ifet-icon-btn"
                aria-label="Spustit morseovku znovu"
                title="Spustit morseovku znovu"
              >🔁</button>
              <button
                id="ifet-mute-btn"
                type="button"
                class="ifet-ctrl-btn ifet-icon-btn"
                aria-label="Ztlumit zvuk"
                title="Ztlumit / Zapnout zvuk"
              >🔊</button>
            </div>
          </div>

          <!-- Post-Scene Replay Bar (Icon-only Morse Replay + Full Replay) -->
          <div id="ifet-done-bar" class="ifet-done-bar" hidden>
            <button
              id="ifet-replay-morse-btn"
              type="button"
              class="ifet-primary-btn ifet-icon-primary-btn"
              aria-label="Přehrát nákupní morseovku znovu"
              title="Přehrát nákupní morseovku znovu"
            >🔁</button>
            <button id="ifet-replay-all-btn" type="button" class="ifet-secondary-btn">
              🎬 Celou scénku od začátku
            </button>
          </div>
        </div>
      </div>
    </section>
  `;

  // DOM References
  const pageEl = container.querySelector('.ifet-page');
  const hudBadge = container.querySelector('#ifet-hud-badge');
  const ifetBubble = container.querySelector('#ifet-bubble');
  const ifetBubbleText = container.querySelector('#ifet-bubble-text');
  const ifetChar = container.querySelector('#ifet-character');
  const buySparkLayer = container.querySelector('#buy-spark-layer');
  const couchPhoneBtn = container.querySelector('#couch-iphone-btn');

  const luckaWrap = container.querySelector('#ifet-lucka-wrap');
  const luckaBubble = container.querySelector('#ifet-lucka-bubble');
  const luckaBubbleText = container.querySelector('#ifet-lucka-bubble-text');
  const luckaBonkFx = container.querySelector('#lucka-bonk-fx');
  const firstParcel = container.querySelector('#first-parcel');
  const parcelPile = container.querySelector('#parcel-pile');
  const parcelOverflow = container.querySelector('#parcel-overflow');

  const morseHud = container.querySelector('#morse-payment-hud');
  const morseCounterEl = container.querySelector('#morse-payment-counter');
  const morseSlotEls = Array.from(container.querySelectorAll('#morse-slots .morse-slot'));

  const startBar = container.querySelector('#ifet-start-bar');
  const startBtn = container.querySelector('#ifet-start-btn');
  const spreeBar = container.querySelector('#ifet-spree-bar');
  const spreeBtn = container.querySelector('#ifet-spree-btn');
  const playerBar = container.querySelector('#ifet-player-bar');
  const progressTrack = container.querySelector('#ifet-progress-track');
  const progressFill = container.querySelector('#ifet-progress-fill');
  const progressThumb = container.querySelector('#ifet-progress-thumb');
  const pauseBtn = container.querySelector('#ifet-pause-btn');
  const restartMorseBtn = container.querySelector('#ifet-restart-morse-btn');
  const muteBtn = container.querySelector('#ifet-mute-btn');
  const doneBar = container.querySelector('#ifet-done-bar');
  const replayMorseBtn = container.querySelector('#ifet-replay-morse-btn');
  const replayAllBtn = container.querySelector('#ifet-replay-all-btn');

  function setPhase(next) {
    phase = next;
    pageEl.setAttribute('data-phase', next);
  }

  function setIfetSpeech(text, tone = 'normal') {
    if (!text) {
      ifetBubble.hidden = true;
      return;
    }
    ifetBubble.hidden = false;
    ifetBubbleText.textContent = text;
    ifetBubble.dataset.tone = tone;
    ifetBubble.classList.remove('is-popping');
    void ifetBubble.offsetWidth;
    ifetBubble.classList.add('is-popping');
  }

  function setLuckaSpeech(text, tone = 'normal') {
    if (!text) {
      luckaBubble.hidden = true;
      return;
    }
    luckaBubble.hidden = false;
    luckaBubbleText.textContent = text;
    luckaBubble.dataset.tone = tone;
    luckaBubble.classList.remove('is-popping');
    void luckaBubble.offsetWidth;
    luckaBubble.classList.add('is-popping');
  }

  function clearMorseSlots() {
    morseSlotEls.forEach((slot) => {
      slot.dataset.activeKey = '';
      slot.innerHTML = '';
      slot.className = 'morse-slot';
    });
  }

  function triggerBuyTapVisual(symbolType = '.') {
    ifetChar.classList.remove('is-tapping');
    void ifetChar.offsetWidth;
    ifetChar.classList.add('is-tapping');

    if (tapClearTimer) clearTimeout(tapClearTimer);
    tapClearTimer = setTimeout(() => {
      ifetChar.classList.remove('is-tapping');
    }, symbolType === '-' ? 220 : 110);

    const spark = document.createElement('span');
    spark.className = 'buy-tap-spark' + (symbolType === '-' ? ' is-dash' : '');
    spark.textContent = symbolType === '-' ? '💵' : '🪙';
    spark.style.left = `${44 + Math.random() * 16}%`;
    buySparkLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 650);
  }

  function spawnFallingParcel() {
    const brand = PARCEL_BRANDS[(pileCount + overflowCounter) % PARCEL_BRANDS.length];

    if (pileCount < PILE_SLOTS.length) {
      const slot = PILE_SLOTS[pileCount];
      const idx = pileCount;
      pileCount += 1;

      const box = document.createElement('div');
      box.className = 'piled-parcel is-dropping';
      box.style.setProperty('--slot-x', `${slot.x}px`);
      box.style.setProperty('--slot-y', `${slot.y}px`);
      box.style.setProperty('--slot-rot', `${slot.rot}deg`);
      box.style.setProperty('--slot-scale', String(slot.scale));
      box.style.zIndex = String(10 + idx);
      box.innerHTML = createParcelSvg(brand);
      parcelPile.appendChild(box);

      if (pileCount >= 4) {
        luckaWrap.classList.add('is-buried');
      }
      return;
    }

    overflowCounter += 1;
    const goLeft = overflowCounter % 4 === 0;
    const rollBox = document.createElement('div');
    rollBox.className = 'overflow-parcel ' + (goLeft ? 'roll-left' : 'roll-right');
    rollBox.style.setProperty('--peak-offset', `${(Math.random() - 0.5) * 34}px`);
    rollBox.innerHTML = createParcelSvg(brand);
    parcelOverflow.appendChild(rollBox);

    setTimeout(() => {
      rollBox.remove();
    }, 1450);
  }

  /**
   * Synchronizes the static parcel mountain instantaneously when seeking on the timeline.
   */
  function syncPileToEventCount(count) {
    const targetPile = Math.min(PILE_SLOTS.length, count);
    if (targetPile === pileCount) return;

    parcelPile.innerHTML = '';
    parcelOverflow.innerHTML = '';
    pileCount = 0;
    overflowCounter = Math.max(0, count - PILE_SLOTS.length);

    for (let idx = 0; idx < targetPile; idx++) {
      const slot = PILE_SLOTS[idx];
      const brand = PARCEL_BRANDS[idx % PARCEL_BRANDS.length];
      const box = document.createElement('div');
      box.className = 'piled-parcel';
      box.style.setProperty('--slot-x', `${slot.x}px`);
      box.style.setProperty('--slot-y', `${slot.y}px`);
      box.style.setProperty('--slot-rot', `${slot.rot}deg`);
      box.style.setProperty('--slot-scale', String(slot.scale));
      box.style.zIndex = String(10 + idx);
      box.innerHTML = createParcelSvg(brand);
      parcelPile.appendChild(box);
      pileCount += 1;
    }

    luckaWrap.classList.toggle('is-buried', pileCount >= 4);
  }

  /**
   * Unlocks Web Audio inside the user's click gesture and pre-decodes assets/morse-ifet.mp3
   * into an in-memory AudioBuffer so playback & seeking are instant and 100% accurate.
   */
  function primeAudioOnGesture() {
    getAudioContext();
    ensureDecodedMorseBuffer();
  }

  function startAudioSourceAt(offsetSec) {
    stopAudioSource();
    const clampedOffset = Math.max(0, Math.min(MORSE_TOTAL_DURATION - 0.01, offsetSec));
    playOffsetSec = clampedOffset;
    playStartPerf = performance.now();

    const ctx = getAudioContext();
    if (ctx && decodedMorseBuffer) {
      try {
        if (ctx.state === 'suspended') ctx.resume();
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = decodedMorseBuffer;
        gain.gain.setValueAtTime(isMuted ? 0 : 1, ctx.currentTime);
        src.connect(gain).connect(ctx.destination);
        const safeOffset = Math.min(clampedOffset, Math.max(0, decodedMorseBuffer.duration - 0.01));
        src.start(0, safeOffset);
        activeSource = src;
        activeGainNode = gain;
        playStartCtxTime = ctx.currentTime;
        usingAudioBuffer = true;
        return;
      } catch {
        // Fall through to procedural fallback clock
      }
    }

    usingAudioBuffer = false;
  }

  function getCurrentMorseTime() {
    if (isPaused) return pausedAtTime;
    const ctx = getAudioContext();
    if (usingAudioBuffer && ctx) {
      return Math.max(0, playOffsetSec + (ctx.currentTime - playStartCtxTime));
    }
    return Math.max(0, playOffsetSec + (performance.now() - playStartPerf) / 1000);
  }

  function seekMorseTo(targetSec) {
    if (phase !== 'shopping-frenzy') return;
    const clamped = Math.max(0, Math.min(MORSE_TOTAL_DURATION - 0.05, targetSec));
    pausedAtTime = clamped;

    if (!isPaused) {
      startAudioSourceAt(clamped);
    }

    // Recompute which events have already occurred before the seek position
    triggeredEventMask = new Set();
    let pastCount = 0;
    for (let idx = 0; idx < MORSE_EVENTS.length; idx++) {
      if (MORSE_EVENTS[idx].s < clamped - 0.01) {
        triggeredEventMask.add(idx);
        pastCount += 1;
      }
    }

    syncPileToEventCount(pastCount);
    clearMorseSlots();
    renderMorseFrame({ singleUpdate: true });
  }

  function getPaymentNumberAtTime(t) {
    // Return 1-based letter index currently playing or most recently started (1..16)
    let currentNum = 1;
    for (let i = 0; i < MORSE_LETTERS.length; i++) {
      if (t >= MORSE_LETTERS[i].start - 0.02) {
        currentNum = MORSE_LETTERS[i].number;
      } else {
        break;
      }
    }
    return currentNum;
  }

  function renderMorseFrame({ singleUpdate = false } = {}) {
    if (isDestroyed || phase !== 'shopping-frenzy') return;

    const t = getCurrentMorseTime();
    const pct = Math.min(100, Math.max(0, (t / MORSE_TOTAL_DURATION) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;
    progressThumb.style.left = `${pct.toFixed(1)}%`;
    progressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));

    // Update payment counter (#1 .. #16)
    const paymentNum = getPaymentNumberAtTime(t);
    morseCounterEl.textContent = `Platba ${paymentNum} / ${TOTAL_PAYMENTS}`;

    // Trigger one-shot taps, falling parcels, and fallback tones when playback crosses each beep start
    if (!singleUpdate && !isPaused) {
      for (let idx = 0; idx < MORSE_EVENTS.length; idx++) {
        const ev = MORSE_EVENTS[idx];
        if (t >= ev.s && !triggeredEventMask.has(idx)) {
          triggeredEventMask.add(idx);
          triggerBuyTapVisual(ev.t);
          spawnFallingParcel();
          if (!usingAudioBuffer && !isMuted) {
            playMorseFallbackTone(Math.max(0.06, ev.e - ev.s));
          }
        }
      }
    }

    // Letter-grouped display:
    // Each symbol (1..4) of the active letter appears sequentially at ev.s and STAYS visible
    // until the LAST symbol of that letter finishes, then ALL symbols of the letter vanish together!
    const HOLD_AFTER_LAST = 0.09;
    const FADE_DURATION = 0.17;
    const activeBySlot = [null, null, null, null];

    for (let li = 0; li < MORSE_LETTERS.length; li++) {
      const letter = MORSE_LETTERS[li];
      const vanishStart = letter.end + HOLD_AFTER_LAST;
      const vanishEnd = vanishStart + FADE_DURATION;

      if (t >= letter.start && t <= vanishEnd) {
        const isLetterFading = t >= vanishStart;
        for (let si = 0; si < letter.symbols.length; si++) {
          const sym = letter.symbols[si];
          if (t >= sym.s) {
            const isSounding = t <= sym.e + 0.025;
            activeBySlot[sym.i] = {
              type: sym.t,
              fading: isLetterFading,
              sounding: isSounding,
              key: `${letter.index}-${sym.i}`,
            };
          }
        }
        break;
      }
    }

    // Apply visual state to the 4 slots
    for (let s = 0; s < 4; s++) {
      const slotEl = morseSlotEls[s];
      const info = activeBySlot[s];
      if (!info) {
        if (slotEl.dataset.activeKey) {
          slotEl.dataset.activeKey = '';
          slotEl.className = 'morse-slot';
          slotEl.innerHTML = '';
        }
      } else {
        const nextClass =
          'morse-slot is-lit ' +
          (info.type === '-' ? 'is-dash' : 'is-dot') +
          (info.sounding ? ' is-sounding' : '') +
          (info.fading ? ' is-fading' : '');

        if (slotEl.dataset.activeKey !== info.key) {
          slotEl.dataset.activeKey = info.key;
          slotEl.className = nextClass;
          if (info.type === '-') {
            slotEl.innerHTML = `<span class="morse-icon morse-icon--dash" aria-hidden="true">💵</span>`;
          } else {
            slotEl.innerHTML = `<span class="morse-icon morse-icon--dot" aria-hidden="true">🪙</span>`;
          }
        } else if (slotEl.className !== nextClass) {
          slotEl.className = nextClass;
        }
      }
    }

    // Check completion
    if (!singleUpdate && t >= MORSE_TOTAL_DURATION) {
      finishShoppingFrenzy();
      return;
    }

    if (!singleUpdate && !isPaused) {
      rafId = requestAnimationFrame(() => renderMorseFrame());
    }
  }

  function startShoppingFrenzy({ keepPile = false } = {}) {
    clearTimers();
    stopMorseLoop();

    setPhase('shopping-frenzy');
    hudBadge.textContent = '🛒 SPENDING SPREE!';
    setIfetSpeech('');
    setLuckaSpeech('');

    // Ensure Lucka is knocked down with the first parcel on her if replaying directly
    luckaWrap.classList.add('is-entered', 'is-knocked-down');
    firstParcel.hidden = false;
    firstParcel.classList.add('is-landed');

    if (!keepPile) {
      pileCount = 0;
      overflowCounter = 0;
      parcelPile.innerHTML = '';
      parcelOverflow.innerHTML = '';
      luckaWrap.classList.remove('is-buried');
    }

    triggeredEventMask = new Set();
    pausedAtTime = 0;
    clearMorseSlots();
    morseCounterEl.textContent = `Platba 1 / ${TOTAL_PAYMENTS}`;
    morseHud.hidden = false;
    startBar.hidden = true;
    spreeBar.hidden = true;
    doneBar.hidden = true;
    playerBar.hidden = false;
    progressFill.style.width = '0%';
    progressThumb.style.left = '0%';
    progressTrack.setAttribute('aria-valuenow', '0');
    isPaused = false;
    pauseBtn.textContent = '⏸';
    pauseBtn.setAttribute('aria-label', 'Pozastavit');

    const launchAtZero = () => {
      if (isDestroyed || phase !== 'shopping-frenzy' || isPaused) return;
      startAudioSourceAt(pausedAtTime);
      rafId = requestAnimationFrame(() => renderMorseFrame());
    };

    if (decodedMorseBuffer) {
      launchAtZero();
    } else {
      ensureDecodedMorseBuffer().then(launchAtZero);
    }
  }

  function finishShoppingFrenzy() {
    stopMorseLoop();
    clearMorseSlots();
    morseHud.hidden = true;
    playerBar.hidden = true;
    spreeBar.hidden = true;
    doneBar.hidden = false;
    ifetChar.classList.remove('is-tapping');

    setPhase('done');
    hudBadge.textContent = '📦 Nákup dokončen!';
    setIfetSpeech('To byl ale super nákup! 🛍️✨', 'gold');

    schedule(() => {
      setLuckaSpeech('Mami… už prosím ne… 📦😵‍💫', 'dazed');
    }, 550);
  }

  function startFullCutscene() {
    if (phase !== 'idle') return;
    primeAudioOnGesture();
    startBar.hidden = true;
    spreeBar.hidden = true;

    // Beat 1: Ifet gets her brilliant idea
    setPhase('idea');
    hudBadge.textContent = '💡 Nákupní nápad…';
    setIfetSpeech('Mrknu na Zalando, Lucka určitě zas nemá co na sebe…');

    // Beat 2 (2.8s): Ifet picks up iPhone -> crazy fast-fashion ads explode everywhere!
    schedule(() => {
      setPhase('phone-open');
      hudBadge.textContent = '🚨 SLEVY VŠUDE KOLEM!';
      playPhoneUnlockSound();
      setIfetSpeech('Jééé, ty slevy!! 😍🛍️', 'sale');

      for (let k = 0; k < 5; k++) {
        schedule(() => playAdPopSound(k), 120 + k * 140);
      }
    }, 2800);

    // Beat 3 (4.9s): Lucka walks in cheerfully to say hello
    schedule(() => {
      setPhase('lucka-enter');
      luckaWrap.classList.add('is-entered');
      setIfetSpeech('');
    }, 4900);

    // Beat 3b (5.75s): Lucka starts greeting mom: "Ahoj ma-…"
    schedule(() => {
      setLuckaSpeech('Ahoj ma-…');
    }, 5750);

    // Beat 4 (6.35s): Ifet hits "KOUPIT!" -> First parcel drops from the sky straight onto Lucka!
    schedule(() => {
      setPhase('first-hit');
      playCashClickSound();
      triggerBuyTapVisual('.');

      const buyPop = document.createElement('span');
      buyPop.className = 'buy-word-pop';
      buyPop.textContent = 'KOUPIT! 🛒';
      buySparkLayer.appendChild(buyPop);
      setTimeout(() => buyPop.remove(), 950);

      firstParcel.hidden = false;
      firstParcel.classList.remove('is-dropping', 'is-landed');
      void firstParcel.offsetWidth;
      firstParcel.classList.add('is-dropping');
    }, 6350);

    // Beat 4b (6.72s): BONK! Box smacks Lucka on the head -> she drops to the floor!
    schedule(() => {
      playBoxBonkSound();
      luckaBonkFx.classList.add('is-active');
      luckaWrap.classList.add('is-knocked-down');
      setLuckaSpeech('Ahoj ma-… 😵💥', 'bonk');
      firstParcel.classList.remove('is-dropping');
      firstParcel.classList.add('is-landed');
    }, 6720);

    // Beat 5 (8.1s): Ifet delivers her iconic line & "SPENDING SPREE!" button appears
    schedule(() => {
      setPhase('ifet-excuse');
      luckaBonkFx.classList.remove('is-active');
      setLuckaSpeech('');
      setIfetSpeech('Radši jí koupím od každýho jeden, ať si beruška vybere sama.');
      hudBadge.textContent = '💳 Připraveno k nákupu!';
    }, 8100);

    // Beat 5b (9.2s): Show manual "SPENDING SPREE!" trigger button instead of auto-starting Morse
    schedule(() => {
      spreeBar.hidden = false;
    }, 9200);
  }

  function resetToIdle() {
    clearTimers();
    stopMorseLoop();

    pileCount = 0;
    overflowCounter = 0;
    triggeredEventMask = new Set();
    isPaused = false;

    parcelPile.innerHTML = '';
    parcelOverflow.innerHTML = '';
    buySparkLayer.innerHTML = '';
    clearMorseSlots();

    luckaWrap.classList.remove('is-entered', 'is-knocked-down', 'is-buried');
    luckaBonkFx.classList.remove('is-active');
    ifetChar.classList.remove('is-tapping');
    firstParcel.hidden = true;
    firstParcel.classList.remove('is-dropping', 'is-landed');

    morseHud.hidden = true;
    playerBar.hidden = true;
    spreeBar.hidden = true;
    doneBar.hidden = true;
    startBar.hidden = false;

    setPhase('idle');
    hudBadge.textContent = '🛋️ Klídek na pohovce';
    setLuckaSpeech('');
    setIfetSpeech('To je zas doma nuda…');
  }

  function togglePause() {
    if (phase !== 'shopping-frenzy') return;
    if (!isPaused) {
      pausedAtTime = getCurrentMorseTime();
      isPaused = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      stopAudioSource();
      pauseBtn.textContent = '▶';
      pauseBtn.setAttribute('aria-label', 'Pokračovat');
    } else {
      isPaused = false;
      pauseBtn.textContent = '⏸';
      pauseBtn.setAttribute('aria-label', 'Pozastavit');
      startAudioSourceAt(pausedAtTime);
      rafId = requestAnimationFrame(() => renderMorseFrame());
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (activeGainNode) {
      const ctx = getAudioContext();
      if (ctx) {
        activeGainNode.gain.setValueAtTime(isMuted ? 0 : 1, ctx.currentTime);
      }
    }
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', isMuted ? 'Zapnout zvuk' : 'Ztlumit zvuk');
  }

  // Click / drag seeking on audio progress bar
  function seekFromPointerEvent(e) {
    const rect = progressTrack.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekMorseTo(ratio * MORSE_TOTAL_DURATION);
  }

  function handleTrackPointerDown(e) {
    if (phase !== 'shopping-frenzy') return;
    isScrubbing = true;
    progressTrack.classList.add('is-scrubbing');
    try {
      progressTrack.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    seekFromPointerEvent(e);
  }

  function handleTrackPointerMove(e) {
    if (!isScrubbing) return;
    seekFromPointerEvent(e);
  }

  function handleTrackPointerUp(e) {
    if (!isScrubbing) return;
    isScrubbing = false;
    progressTrack.classList.remove('is-scrubbing');
    try {
      progressTrack.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  function handleTrackKeyDown(e) {
    if (phase !== 'shopping-frenzy') return;
    const step = 1.5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekMorseTo(getCurrentMorseTime() - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekMorseTo(getCurrentMorseTime() + step);
    }
  }

  // Event listeners
  startBtn.addEventListener('click', startFullCutscene);
  couchPhoneBtn.addEventListener('click', startFullCutscene);
  spreeBtn.addEventListener('click', () => {
    primeAudioOnGesture();
    startShoppingFrenzy({ keepPile: false });
  });
  pauseBtn.addEventListener('click', togglePause);
  muteBtn.addEventListener('click', toggleMute);
  restartMorseBtn.addEventListener('click', () => {
    primeAudioOnGesture();
    startShoppingFrenzy({ keepPile: false });
  });
  replayMorseBtn.addEventListener('click', () => {
    primeAudioOnGesture();
    startShoppingFrenzy({ keepPile: false });
  });
  replayAllBtn.addEventListener('click', () => {
    resetToIdle();
    schedule(() => startFullCutscene(), 250);
  });

  progressTrack.addEventListener('pointerdown', handleTrackPointerDown);
  progressTrack.addEventListener('pointermove', handleTrackPointerMove);
  progressTrack.addEventListener('pointerup', handleTrackPointerUp);
  progressTrack.addEventListener('pointercancel', handleTrackPointerUp);
  progressTrack.addEventListener('keydown', handleTrackKeyDown);

  // Clean up on route unmount
  return () => {
    isDestroyed = true;
    clearTimers();
    stopMorseLoop();
  };
}
