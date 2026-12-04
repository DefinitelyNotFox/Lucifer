import {
  playPhoneUnlockSound,
  playAdPopSound,
  playCashClickSound,
  playBoxBonkSound,
  playMorseFallbackTone,
} from './sound.js';

/**
 * Exact millisecond-accurate tone timeline extracted from assets/morse-ifet.mp3
 * (6 WPM Farnsworth, 41 symbols, total duration 38.19s).
 * t: '.' (dot -> coin emoji) | '-' (dash -> paper banknote icon)
 * l: letter index, i: symbol index within letter (0..3), w: word index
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
 * x: % offset relative to Lucka's pile center (-50..+50% of pile box), y: px from bottom of pile, rot: deg, scale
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
      <!-- Box body -->
      <rect x="6" y="18" width="98" height="62" rx="6" fill="${brand.boxColor}" stroke="#241914" stroke-width="3.2"/>
      <!-- Top flap perspective -->
      <polygon points="6,18 20,6 90,6 104,18" fill="#ebd0a2" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
      <!-- Right side shade -->
      <rect x="86" y="18" width="18" height="62" rx="3" fill="${brand.sideColor}" opacity="0.55"/>
      <!-- Brand packing tape across top & front -->
      <rect x="44" y="6" width="22" height="12" fill="${brand.tapeColor}" stroke="#241914" stroke-width="2"/>
      <rect x="10" y="34" width="90" height="22" fill="${brand.tapeColor}" stroke="#241914" stroke-width="2.2"/>
      <text x="55" y="49.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="13.5" font-weight="800" fill="${brand.textColor}" letter-spacing="0.4">${brand.name}</text>
      <!-- Tiny shipping label & barcode -->
      <rect x="14" y="60" width="28" height="14" rx="2" fill="#fffdf7" stroke="#241914" stroke-width="1.6"/>
      <path d="M18 63 V71 M21 63 V71 M25 63 V71 M27 63 V71 M31 63 V71 M35 63 V71 M38 63 V71" stroke="#241914" stroke-width="1.5"/>
      <!-- Sticker badge -->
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
  let useFallbackClock = false;
  let fallbackStartPerf = 0;
  let pausedAtTime = 0;
  let rafId = null;

  let pileCount = 0;
  let overflowCounter = 0;
  let triggeredEventMask = new Set();
  let tapClearTimer = null;
  const timers = [];

  // Dedicated HTMLAudioElement for the user's exact Morse MP3
  const audioEl = new Audio();
  audioEl.src = morseAudio;
  audioEl.preload = 'auto';
  audioEl.playsInline = true;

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
    try {
      audioEl.pause();
    } catch {
      // ignore
    }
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
            <div class="morse-payment-label">
              <span class="morse-rec-dot" aria-hidden="true"></span>
              <span>PLATBY PROBÍHAJÍ…</span>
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
              <!-- Wooden Legs -->
              <rect x="44" y="236" width="16" height="24" rx="5" fill="#5e371f" stroke="#241914" stroke-width="3"/>
              <rect x="358" y="236" width="16" height="24" rx="5" fill="#5e371f" stroke="#241914" stroke-width="3"/>
              <!-- Sofa Backrest Cushions -->
              <rect x="28" y="34" width="364" height="145" rx="34" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
              <line x1="210" y1="42" x2="210" y2="164" stroke="#69202d" stroke-width="3" opacity="0.55"/>
              <!-- Decorative Tufting Buttons -->
              <circle cx="118" cy="96" r="5" fill="#69202d"/>
              <circle cx="300" cy="96" r="5" fill="#69202d"/>
              <!-- Cozy Throw Pillow Left -->
              <rect x="46" y="88" width="66" height="62" rx="16" fill="url(#pillowGold)" stroke="#241914" stroke-width="3" transform="rotate(-12 79 119)"/>
              <path d="M58 112 Q80 100 98 116" stroke="#b57a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <!-- Cozy Throw Pillow Right -->
              <rect x="312" y="92" width="60" height="56" rx="15" fill="#77b39c" stroke="#241914" stroke-width="3" transform="rotate(11 342 120)"/>
              <!-- Sofa Seat Cushion -->
              <rect x="32" y="148" width="356" height="64" rx="22" fill="url(#sofaSeat)" stroke="#241914" stroke-width="3.6"/>
              <!-- Sofa Base Apron -->
              <rect x="26" y="196" width="368" height="44" rx="14" fill="#7a2736" stroke="#241914" stroke-width="3.6"/>
              <!-- Left Armrest -->
              <rect x="10" y="108" width="44" height="128" rx="20" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
              <!-- Draped Cozy Blanket over Left Armrest -->
              <path d="M12 114 C24 106 46 108 52 122 L50 184 C40 192 24 190 12 182 Z" fill="#f7e7c8" stroke="#241914" stroke-width="2.6"/>
              <path d="M15 138 H49 M15 156 H49 M15 172 H49" stroke="#d99f5b" stroke-width="3" stroke-dasharray="6 4"/>
              <!-- Right Armrest -->
              <rect x="366" y="108" width="44" height="128" rx="20" fill="url(#sofaFabric)" stroke="#241914" stroke-width="3.6"/>
            </svg>

            <!-- Ifet Cutout Head + Funny Illustrated Body sitting on Couch -->
            <div id="ifet-character" class="ifet-character">
              <!-- Cutout Head (white background removed) -->
              <div class="ifet-head-wrap">
                <img
                  src="${ifetPhoto}"
                  alt="Shopaholic Ifet"
                  class="ifet-head-img"
                  draggable="false"
                />
              </div>

              <!-- Simple, Funny Illustrated SVG Body + Articulated Arms + iPhone -->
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

                <!-- Neck -->
                <rect x="115" y="2" width="30" height="22" rx="10" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>

                <!-- Torso: Bright Shopaholic Glam Cardigan + White Tee -->
                <path d="M74 28 C84 14 176 14 186 28 L196 126 C172 136 88 136 64 126 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
                <!-- White T-shirt center panel -->
                <path d="M108 18 L152 18 L148 128 L112 128 Z" fill="#fffaf3" stroke="#241914" stroke-width="2.4"/>
                <!-- Pearl Necklace -->
                <g fill="#fffdf9" stroke="#8a7c70" stroke-width="1.2">
                  <circle cx="113" cy="24" r="3.6"/><circle cx="121" cy="28" r="3.6"/><circle cx="130" cy="30" r="3.8"/><circle cx="139" cy="28" r="3.6"/><circle cx="147" cy="24" r="3.6"/>
                </g>
                <!-- Cheeky Shirt Print: "VIP SALE" -->
                <rect x="113" y="50" width="34" height="26" rx="6" fill="#ffe65c" stroke="#241914" stroke-width="2"/>
                <text x="130" y="61" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8.5" font-weight="800" fill="#b81d3d">VIP</text>
                <text x="130" y="71" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8.5" font-weight="800" fill="#241914">SALE</text>

                <!-- Cozy Leggings & Legs curled comfortably on the sofa -->
                <path d="M72 122 C66 154 76 178 106 180 L124 180 C128 160 126 140 126 126 Z" fill="#322f42" stroke="#241914" stroke-width="3.2"/>
                <path d="M188 122 C194 154 184 178 154 180 L136 180 C132 160 134 140 134 126 Z" fill="#322f42" stroke="#241914" stroke-width="3.2"/>

                <!-- Funny Fluffy Pink Pom-Pom Slippers -->
                <g>
                  <ellipse cx="98" cy="186" rx="24" ry="13" fill="#ff9cc2" stroke="#241914" stroke-width="3"/>
                  <circle cx="80" cy="180" r="7" fill="#fff0f6" stroke="#241914" stroke-width="2"/>
                  <ellipse cx="162" cy="186" rx="24" ry="13" fill="#ff9cc2" stroke="#241914" stroke-width="3"/>
                  <circle cx="180" cy="180" r="7" fill="#fff0f6" stroke="#241914" stroke-width="2"/>
                </g>

                <!-- LEFT ARM (holds the iPhone up once opened!) -->
                <g class="ifet-arm-left">
                  <path d="M76 34 C46 52 44 92 66 112 C78 122 96 114 96 100 C96 86 84 68 88 46 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
                  <circle cx="94" cy="104" r="12" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>
                  <!-- Held iPhone (revealed when Ifet picks up her phone) -->
                  <g class="ifet-held-iphone">
                    <!-- Screen glow halo -->
                    <ellipse cx="116" cy="84" rx="34" ry="42" fill="#ff8426" opacity="0.28" class="iphone-glow-aura"/>
                    <!-- Phone Body -->
                    <rect x="94" y="48" width="44" height="72" rx="9" fill="#1e1c24" stroke="#111" stroke-width="3"/>
                    <!-- Screen -->
                    <rect x="98" y="54" width="36" height="58" rx="5" fill="url(#phoneGlow)"/>
                    <!-- Dynamic Island Notch -->
                    <rect x="110" y="56" width="12" height="3.2" rx="1.6" fill="#1a1820"/>
                    <!-- Zalando-style app UI inside phone -->
                    <rect x="102" y="63" width="28" height="12" rx="3" fill="#fffdf7"/>
                    <text x="116" y="71.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="6.2" font-weight="800" fill="#ff5500">ZALANDO</text>
                    <!-- Dress icon -->
                    <path d="M111 79 L121 79 L124 91 L108 91 Z" fill="#ffe642" stroke="#241914" stroke-width="1.3"/>
                    <!-- Big bright "KOUPIT" button -->
                    <rect x="101" y="95" width="30" height="13" rx="4" fill="#19b84c" stroke="#114a22" stroke-width="1.6"/>
                    <text x="116" y="104" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="6.4" font-weight="800" fill="#fff">KOUPIT!</text>
                  </g>
                </g>

                <!-- RIGHT ARM (lounges when bored -> furiously taps iPhone screen!) -->
                <g class="ifet-arm-right">
                  <path d="M184 34 C214 52 214 96 186 112 C172 120 156 112 158 98 C160 84 174 68 172 46 Z" fill="url(#ifetCardigan)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
                  <!-- Tapping Hand & Extended Index Finger -->
                  <g class="ifet-tap-hand">
                    <circle cx="154" cy="102" r="12" fill="#f2bfa0" stroke="#241914" stroke-width="2.8"/>
                    <rect x="131" y="96" width="20" height="9" rx="4.5" fill="#f2bfa0" stroke="#241914" stroke-width="2.4"/>
                  </g>
                </g>
              </svg>

              <!-- Resting iPhone sitting on couch cushion before Ifet picks it up -->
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
                  <!-- Little glowing notification badge -->
                  <rect x="13" y="28" width="28" height="18" rx="4" fill="#ff6900" stroke="#fff" stroke-width="1.5"/>
                  <text x="27" y="39.5" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="8" font-weight="800" fill="#fff">SALE!</text>
                </svg>
                <span class="couch-iphone-ping" aria-hidden="true">✨</span>
              </button>
            </div>
          </div>

          <!-- RIGHT: Lucka Entering + Getting Buried Under Mountain of Boxes -->
          <div id="lucka-parcel-zone" class="lucka-parcel-zone">
            <!-- Lucka Character -->
            <div id="ifet-lucka-wrap" class="ifet-lucka-wrap">
              <div id="ifet-lucka-bubble" class="comic-bubble comic-bubble--ifet-lucka" hidden role="status" aria-live="polite">
                <span id="ifet-lucka-bubble-text">Ahoj ma-…</span>
              </div>

              <!-- Comic Bonk Impact Stars -->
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

            <!-- Stacked Boxes Mountain Container -->
            <div id="parcel-pile" class="parcel-pile" aria-hidden="true"></div>

            <!-- Overflow Tumbling/Rolling Boxes Layer -->
            <div id="parcel-overflow" class="parcel-overflow" aria-hidden="true"></div>

            <!-- Hero First Box (drops straight onto Lucka's head!) -->
            <div id="first-parcel" class="first-parcel" hidden aria-hidden="true">
              ${createParcelSvg(PARCEL_BRANDS[0])}
            </div>
          </div>
        </div>

        <!-- Bottom Action / Replay Controls -->
        <div id="ifet-controls" class="ifet-controls">
          <!-- Initial Start Prompt (also unlocks mobile audio cleanly!) -->
          <div id="ifet-start-bar" class="ifet-start-bar">
            <button id="ifet-start-btn" type="button" class="ifet-primary-btn">
              📱 Vzít iPhone a mrknout na Zalando
            </button>
            <p class="ifet-sound-tip">🔊 Zapni si zvuk — na konci tě čeká tajná nápověda v rytmu nákupů!</p>
          </div>

          <!-- Active Morse Player Controls (visible during frenzy) -->
          <div id="ifet-player-bar" class="ifet-player-bar" hidden>
            <div class="ifet-progress-track" aria-hidden="true">
              <div id="ifet-progress-fill" class="ifet-progress-fill"></div>
            </div>
            <div class="ifet-player-buttons">
              <button id="ifet-pause-btn" type="button" class="ifet-ctrl-btn">⏸ Pozastavit</button>
              <button id="ifet-restart-morse-btn" type="button" class="ifet-ctrl-btn">🔁 Morseovku znovu</button>
              <button id="ifet-mute-btn" type="button" class="ifet-ctrl-btn">🔊 Zvuk</button>
            </div>
          </div>

          <!-- Post-Scene Replay Bar (visible once Morse sequence finishes) -->
          <div id="ifet-done-bar" class="ifet-done-bar" hidden>
            <button id="ifet-replay-morse-btn" type="button" class="ifet-primary-btn">
              🔁 Přehrát nákupní morseovku znovu
            </button>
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
  const morseSlotEls = Array.from(container.querySelectorAll('#morse-slots .morse-slot'));

  const startBar = container.querySelector('#ifet-start-bar');
  const startBtn = container.querySelector('#ifet-start-btn');
  const playerBar = container.querySelector('#ifet-player-bar');
  const progressFill = container.querySelector('#ifet-progress-fill');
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

    // Subtle floating tap spark near Ifet's iPhone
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
      // Drop and stack onto Lucka's growing mountain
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

      // Mark Lucka buried once pile covers her
      if (pileCount >= 4) {
        luckaWrap.classList.add('is-buried');
      }
      return;
    }

    // Mountain is full! Drop onto the peak and tumble/roll right off-screen!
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
   * Unlocks audio inside the user's click gesture so mobile Safari/Chrome
   * reliably allow playing assets/morse-ifet.mp3 later in the cutscene.
   */
  function primeAudioOnGesture() {
    try {
      audioEl.muted = true;
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          audioEl.pause();
          audioEl.currentTime = 0;
          audioEl.muted = isMuted;
        }).catch(() => {
          audioEl.muted = isMuted;
        });
      }
    } catch {
      // Fallback Web Audio will handle playback
    }
  }

  function getCurrentMorseTime() {
    if (useFallbackClock) {
      if (isPaused) return pausedAtTime;
      return (performance.now() - fallbackStartPerf) / 1000;
    }
    return audioEl.currentTime || 0;
  }

  function renderMorseFrame() {
    if (isDestroyed || phase !== 'shopping-frenzy') return;

    const t = getCurrentMorseTime();
    const pct = Math.min(100, Math.max(0, (t / MORSE_TOTAL_DURATION) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;

    // Check which Morse events have just started (for taps, falling boxes, & fallback beep)
    // and which events are currently visible in the 4-slot coin/banknote display
    let activeBySlot = [null, null, null, null];

    for (let idx = 0; idx < MORSE_EVENTS.length; idx++) {
      const ev = MORSE_EVENTS[idx];

      // Trigger one-shot actions right as each beep starts
      if (t >= ev.s && !triggeredEventMask.has(idx)) {
        triggeredEventMask.add(idx);
        triggerBuyTapVisual(ev.t);
        spawnFallingParcel();
        if (useFallbackClock && !isMuted) {
          playMorseFallbackTone(Math.max(0.06, ev.e - ev.s));
        }
      }

      // Visual persistence: stays bright during exact tone + crisp 70ms readability tail
      // (dot = 65ms + 70ms = 135ms, cleanly vanishes before next symbol 90ms after tone end!)
      // (dash = 220ms + 70ms = 290ms)
      const tail = 0.07;
      if (t >= ev.s && t <= ev.e + tail) {
        const isFading = t > ev.e + 0.015;
        activeBySlot[ev.i] = { type: ev.t, fading: isFading, key: `${idx}` };
      }
    }

    // Update the 4 visual slots cleanly without thrashing DOM unnecessarily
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
    if (t >= MORSE_TOTAL_DURATION || (!useFallbackClock && audioEl.ended)) {
      finishShoppingFrenzy();
      return;
    }

    if (!isPaused) {
      rafId = requestAnimationFrame(renderMorseFrame);
    }
  }

  function startShoppingFrenzy({ keepPile = false } = {}) {
    clearTimers();
    stopMorseLoop();

    setPhase('shopping-frenzy');
    hudBadge.textContent = '🛒 Zběsilé nakupování!';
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
    clearMorseSlots();
    morseHud.hidden = false;
    startBar.hidden = true;
    doneBar.hidden = true;
    playerBar.hidden = false;
    progressFill.style.width = '0%';
    isPaused = false;
    pauseBtn.textContent = '⏸ Pozastavit';

    // Start MP3 audio (with automatic Web Audio fallback if browser rejects or errors)
    useFallbackClock = false;
    try {
      audioEl.currentTime = 0;
      audioEl.muted = isMuted;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!isDestroyed && phase === 'shopping-frenzy') {
              rafId = requestAnimationFrame(renderMorseFrame);
            }
          })
          .catch(() => {
            // Fallback to Web Audio Morse tones at the exact same timestamps
            useFallbackClock = true;
            fallbackStartPerf = performance.now();
            if (!isDestroyed && phase === 'shopping-frenzy') {
              rafId = requestAnimationFrame(renderMorseFrame);
            }
          });
      } else {
        rafId = requestAnimationFrame(renderMorseFrame);
      }
    } catch {
      useFallbackClock = true;
      fallbackStartPerf = performance.now();
      rafId = requestAnimationFrame(renderMorseFrame);
    }
  }

  function finishShoppingFrenzy() {
    stopMorseLoop();
    clearMorseSlots();
    morseHud.hidden = true;
    playerBar.hidden = true;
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

      // Staggered comic ad pop sounds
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

    // Beat 5 (8.1s): Ifet totally unfazed delivers her iconic line
    schedule(() => {
      setPhase('ifet-excuse');
      luckaBonkFx.classList.remove('is-active');
      setLuckaSpeech('');
      setIfetSpeech('Radši jí koupím od každýho jeden, ať si beruška vybere sama.');
    }, 8100);

    // Beat 6 (11.5s): Furious Morse shopping frenzy begins!
    schedule(() => {
      startShoppingFrenzy({ keepPile: false });
    }, 11500);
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
      isPaused = true;
      pausedAtTime = getCurrentMorseTime();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (!useFallbackClock) {
        try {
          audioEl.pause();
        } catch {
          // ignore
        }
      }
      pauseBtn.textContent = '▶ Pokračovat';
    } else {
      isPaused = false;
      pauseBtn.textContent = '⏸ Pozastavit';
      if (useFallbackClock) {
        fallbackStartPerf = performance.now() - pausedAtTime * 1000;
        rafId = requestAnimationFrame(renderMorseFrame);
      } else {
        const p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            rafId = requestAnimationFrame(renderMorseFrame);
          }).catch(() => {
            useFallbackClock = true;
            fallbackStartPerf = performance.now() - pausedAtTime * 1000;
            rafId = requestAnimationFrame(renderMorseFrame);
          });
        } else {
          rafId = requestAnimationFrame(renderMorseFrame);
        }
      }
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    audioEl.muted = isMuted;
    muteBtn.textContent = isMuted ? '🔇 Ztlumeno' : '🔊 Zvuk';
  }

  // Event listeners
  startBtn.addEventListener('click', startFullCutscene);
  couchPhoneBtn.addEventListener('click', startFullCutscene);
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

  // Clean up on route unmount
  return () => {
    isDestroyed = true;
    clearTimers();
    stopMorseLoop();
    audioEl.src = '';
  };
}
