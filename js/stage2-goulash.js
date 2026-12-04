import {
  getAudioContext,
  playLockOpenSound,
  playWrongSound,
  playChopSound,
  playSplashSound,
  playStirSound,
  playBackCrackSound,
  playFailTromboneSound,
  playMichelinFanfare,
  playStarPartChimeSound,
  startGoulashMusic,
  stopGoulashMusic,
} from './sound.js';

function normalizePassword(input) {
  return String(input || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

const STAR_PARTS = [
  { id: 'arm-0', angle: 0, letter: 'U', lx: 180, ly: 98, isCenter: false },
  { id: 'arm-1', angle: 60, letter: 'T', lx: 251, ly: 139, isCenter: false },
  { id: 'arm-2', angle: 120, letter: 'A', lx: 251, ly: 221, isCenter: false },
  { id: 'arm-3', angle: 180, letter: 'O', lx: 180, ly: 262, isCenter: false },
  { id: 'arm-4', angle: 240, letter: 'S', lx: 109, ly: 221, isCenter: false },
  { id: 'arm-5', angle: 300, letter: 'B', lx: 109, ly: 139, isCenter: false },
  { id: 'center', angle: 0, letter: 'U', lx: 180, ly: 180, isCenter: true },
];

const COOK_STEPS = [
  {
    id: 'chop_onion',
    label: 'Cibule',
    instruction: 'Vítej v kuchyni, kuchtíku! Nejdřív nakrájej cibuli — 3× ji rozkroj na prkénku!',
    actionHint: '🔪 Klikni 3× pro nakrájení cibule',
    clicksNeeded: 3,
  },
  {
    id: 'add_meat',
    label: 'Maso',
    instruction: 'Skvěle! Teď nakrájej hovězí na kostky a šoupni ho do hrnce!',
    actionHint: '🥩 1× nakrájej maso, 2× hoď do hrnce',
    clicksNeeded: 2,
  },
  {
    id: 'add_spices',
    label: 'Paprika',
    instruction: 'Bez poctivé sladké papriky a kmínu to není guláš — nasyp koření do kotlíku!',
    actionHint: '🌶️ Klikni na kořenku s paprikou',
    clicksNeeded: 1,
  },
  {
    id: 'add_broth',
    label: 'Vývar & oheň',
    instruction: 'Podlej guláš pořádným vývarem s pivem a zatop pod kotlem!',
    actionHint: '🍺 Klikni na korbel a zatop',
    clicksNeeded: 1,
  },
  {
    id: 'stir_pot',
    label: 'Míchání',
    instruction: 'Krásně to bublá! Ještě 3× pořádně zamíchej vařečkou v hrnci!',
    actionHint: '🥄 Klikni 3× na hrnec pro zamíchání',
    clicksNeeded: 3,
  },
];

/* Crisp bespoke SVG artwork for cooking steps */
const SVG_ONION_STAGES = [
  // Stage 0: Whole golden onion
  `<svg viewBox="0 0 120 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M56 18 C54 8 60 4 63 14 C66 5 72 9 67 19" stroke="#5d8c3e" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M60 18 C36 24 22 44 26 66 C30 82 46 86 60 86 C74 86 90 82 94 66 C98 44 84 24 60 18 Z" fill="#e5a14c" stroke="#59320e" stroke-width="3"/>
    <path d="M60 20 C48 32 42 54 46 82 M60 20 C72 32 78 54 74 82 M60 20 V84" stroke="#b86f21" stroke-width="2" fill="none" opacity="0.65"/>
    <ellipse cx="45" cy="46" rx="7" ry="14" fill="#fbd28c" opacity="0.45" transform="rotate(-14 45 46)"/>
    <line x1="60" y1="10" x2="60" y2="88" stroke="#fffdf7" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.9"/>
  </svg>`,
  // Stage 1: Halved onion showing crisp white rings
  `<svg viewBox="0 0 120 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(-8, 2) rotate(-10 42 56)">
      <path d="M52 24 C32 28 20 46 24 66 C28 80 42 84 52 84 Z" fill="#e5a14c" stroke="#59320e" stroke-width="2.8"/>
      <ellipse cx="52" cy="54" rx="12" ry="29" fill="#fff7e6" stroke="#c98b3e" stroke-width="2.2"/>
      <ellipse cx="52" cy="54" rx="7" ry="19" fill="none" stroke="#e2c28d" stroke-width="2"/>
    </g>
    <g transform="translate(8, 2) rotate(10 78 56)">
      <path d="M68 24 C88 28 100 46 96 66 C92 80 78 84 68 84 Z" fill="#e5a14c" stroke="#59320e" stroke-width="2.8"/>
      <ellipse cx="68" cy="54" rx="12" ry="29" fill="#fff7e6" stroke="#c98b3e" stroke-width="2.2"/>
      <ellipse cx="68" cy="54" rx="7" ry="19" fill="none" stroke="#e2c28d" stroke-width="2"/>
    </g>
    <line x1="22" y1="54" x2="98" y2="54" stroke="#fffdf7" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.9"/>
  </svg>`,
  // Stage 2: Sliced onion rings
  `<svg viewBox="0 0 120 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#8f5b22" stroke-width="2.4">
      <ellipse cx="38" cy="56" rx="18" ry="14" fill="#fff8e8"/><ellipse cx="38" cy="56" rx="11" ry="8" fill="none" stroke="#d9b273" stroke-width="2"/>
      <ellipse cx="64" cy="44" rx="19" ry="14" fill="#fff8e8"/><ellipse cx="64" cy="44" rx="11" ry="8" fill="none" stroke="#d9b273" stroke-width="2"/>
      <ellipse cx="84" cy="60" rx="17" ry="13" fill="#fff8e8"/><ellipse cx="84" cy="60" rx="10" ry="7" fill="none" stroke="#d9b273" stroke-width="2"/>
      <ellipse cx="54" cy="68" rx="16" ry="11" fill="#fff3d6"/><ellipse cx="54" cy="68" rx="9" ry="6" fill="none" stroke="#d9b273" stroke-width="2"/>
    </g>
    <line x1="60" y1="16" x2="60" y2="84" stroke="#fffdf7" stroke-width="2.5" stroke-dasharray="4 4"/>
  </svg>`,
  // Stage 3: Finely diced onion pile ready to toss
  `<svg viewBox="0 0 120 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <g fill="#fff8e6" stroke="#b38240" stroke-width="2">
      <rect x="28" y="54" width="14" height="12" rx="3" transform="rotate(-12 35 60)"/>
      <rect x="44" y="42" width="14" height="12" rx="3" transform="rotate(14 51 48)"/>
      <rect x="60" y="46" width="14" height="12" rx="3" transform="rotate(-8 67 52)"/>
      <rect x="76" y="54" width="14" height="12" rx="3" transform="rotate(18 83 60)"/>
      <rect x="38" y="64" width="15" height="12" rx="3" transform="rotate(6 45 70)"/>
      <rect x="55" y="62" width="15" height="12" rx="3" transform="rotate(-10 62 68)"/>
      <rect x="70" y="66" width="14" height="11" rx="3" transform="rotate(10 77 71)"/>
      <rect x="50" y="34" width="13" height="11" rx="3" transform="rotate(-16 56 39)"/>
    </g>
  </svg>`,
];

const SVG_MEAT_RAW = `
  <svg viewBox="0 0 128 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 52 C18 30 42 16 74 20 C102 24 114 40 106 60 C98 78 68 82 42 76 C26 72 24 64 22 52 Z" fill="#b82924" stroke="#4d0d0b" stroke-width="3.2"/>
    <path d="M30 50 C28 34 48 24 72 27 C94 30 102 42 96 56 C90 68 68 72 46 68 C34 65 31 58 30 50 Z" fill="#d94136"/>
    <!-- Beef marbling -->
    <path d="M40 40 Q58 36 68 48 Q78 58 92 50 M46 58 Q60 52 72 62 M58 30 Q66 38 62 46" stroke="#fde8df" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.88"/>
    <line x1="50" y1="16" x2="50" y2="80" stroke="#fffdf7" stroke-width="2.4" stroke-dasharray="5 5"/>
    <line x1="78" y1="16" x2="78" y2="80" stroke="#fffdf7" stroke-width="2.4" stroke-dasharray="5 5"/>
  </svg>
`;

const SVG_MEAT_CUBES = `
  <svg viewBox="0 0 128 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#4d0d0b" stroke-width="2.6" stroke-linejoin="round">
      <g transform="translate(20, 38) rotate(-8)">
        <rect x="0" y="0" width="28" height="24" rx="5" fill="#c93228"/>
        <path d="M5 8 Q14 5 22 14" stroke="#fce2d7" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </g>
      <g transform="translate(52, 24) rotate(9)">
        <rect x="0" y="0" width="29" height="25" rx="5" fill="#b8271e"/>
        <path d="M6 10 Q15 16 23 8" stroke="#fce2d7" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </g>
      <g transform="translate(82, 42) rotate(-6)">
        <rect x="0" y="0" width="27" height="23" rx="5" fill="#d63c31"/>
        <path d="M5 13 Q14 7 21 15" stroke="#fce2d7" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </g>
      <g transform="translate(46, 54) rotate(-4)">
        <rect x="0" y="0" width="30" height="24" rx="5" fill="#c42e24"/>
        <path d="M6 9 Q16 15 24 9" stroke="#fce2d7" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </g>
    </g>
  </svg>
`;

const SVG_PAPRIKA = `
  <svg viewBox="0 0 128 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <!-- Rustic Paprika Tin / Spice Jar -->
    <rect x="26" y="24" width="44" height="54" rx="8" fill="#d63322" stroke="#4a0f09" stroke-width="3"/>
    <rect x="32" y="14" width="32" height="12" rx="4" fill="#d9a13b" stroke="#4a2e08" stroke-width="2.5"/>
    <rect x="32" y="38" width="32" height="22" rx="4" fill="#fff6df" stroke="#7d1f14" stroke-width="2"/>
    <text x="48" y="53" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="9" font-weight="800" fill="#a81b11">PAPRIKA</text>
    <!-- Red Pepper & Caraway Bowl beside it -->
    <path d="M84 34 C96 28 110 38 106 58 C102 74 88 80 80 76 C76 74 84 62 84 48 Z" fill="#e02e1f" stroke="#4f0d08" stroke-width="2.6"/>
    <path d="M88 32 C88 22 96 18 100 22" stroke="#3f8034" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="80" cy="78" r="3" fill="#6b4423"/><circle cx="89" cy="82" r="2.5" fill="#6b4423"/><circle cx="72" cy="81" r="2.5" fill="#6b4423"/>
  </svg>
`;

const SVG_BROTH_MUG = `
  <svg viewBox="0 0 128 92" class="ing-svg" xmlns="http://www.w3.org/2000/svg">
    <!-- Foam top -->
    <path d="M36 28 C34 18 46 14 54 19 C60 12 74 14 78 21 C88 18 94 26 88 34 Z" fill="#fffdf6" stroke="#4d3214" stroke-width="2.6"/>
    <!-- Handle -->
    <path d="M86 38 H98 C106 38 106 68 98 68 H86" stroke="#d9a148" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M86 38 H98 C106 38 106 68 98 68 H86" stroke="#4d3214" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <!-- Golden Czech Beer/Broth Mug -->
    <rect x="34" y="28" width="54" height="54" rx="9" fill="#e89f2c" stroke="#4d3214" stroke-width="3"/>
    <rect x="42" y="34" width="10" height="40" rx="5" fill="#ffd978" opacity="0.6"/>
    <rect x="58" y="34" width="8" height="40" rx="4" fill="#c97d16" opacity="0.45"/>
    <rect x="72" y="34" width="8" height="40" rx="4" fill="#c97d16" opacity="0.45"/>
    <!-- Little flame badge -->
    <path d="M18 76 C12 66 20 56 24 48 C28 56 34 66 28 76 C25 80 21 80 18 76 Z" fill="#ff741f" stroke="#5c1b06" stroke-width="2"/>
  </svg>
`;

const SECRET_CHOICES = [
  {
    id: 'cokolada',
    name: 'Čokoláda',
    isCorrect: false,
    failLine: 'Fuj! Čokoláda v guláši?! To je sladká katastrofa!',
    iconSvg: `
      <svg viewBox="0 0 64 64" class="choice-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="8" width="36" height="46" rx="5" fill="#5c2f1a" stroke="#291208" stroke-width="2.6"/>
        <path d="M16 20 H48 M16 32 H48 M32 10 V36" stroke="#3b1b0d" stroke-width="2"/>
        <path d="M12 34 L52 28 L52 54 C52 56 50 58 48 58 H16 C14 58 12 56 12 54 Z" fill="#c9362b" stroke="#4f0f0a" stroke-width="2.4"/>
        <path d="M12 34 L52 28 L52 34 L12 40 Z" fill="#f2d272"/>
      </svg>`,
  },
  {
    id: 'citron',
    name: 'Citrón',
    isCorrect: false,
    failLine: 'Brrr! S citrónem se mi zkroutila celá pusa!',
    iconSvg: `
      <svg viewBox="0 0 64 64" class="choice-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 16 C42 8 52 10 50 18 C48 24 40 22 36 16 Z" fill="#4da343" stroke="#1e4a1a" stroke-width="2.2"/>
        <path d="M12 38 C12 22 24 14 38 18 C50 22 56 32 52 44 C48 54 34 58 22 52 C14 48 12 44 12 38 Z" fill="#f7d53b" stroke="#6b5108" stroke-width="2.6"/>
        <ellipse cx="28" cy="30" rx="8" ry="4" fill="#fff7b8" opacity="0.7" transform="rotate(-24 28 30)"/>
      </svg>`,
  },
  {
    id: 'repa',
    name: 'Řepa',
    isCorrect: true,
    iconSvg: `
      <svg viewBox="0 0 64 64" class="choice-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M31 24 C24 14 14 10 12 16 C10 22 22 24 29 26 Z" fill="#469943" stroke="#1e4d22" stroke-width="2.2"/>
        <path d="M33 23 C33 11 40 5 46 8 C52 11 43 21 35 25 Z" fill="#54b34f" stroke="#1e4d22" stroke-width="2.2"/>
        <path d="M32 23 C28 11 25 5 31 4 C37 4 36 14 33 23 Z" fill="#64c45c" stroke="#1e4d22" stroke-width="2.2"/>
        <path d="M16 36 C16 24 24 21 32 21 C40 21 48 24 48 36 C48 48 38 54 32 60 C26 54 16 48 16 36 Z" fill="#9c1845" stroke="#47091f" stroke-width="2.6"/>
        <path d="M23 31 C21 37 23 44 27 48" stroke="#e05a86" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      </svg>`,
  },
  {
    id: 'ananas',
    name: 'Ananas',
    isCorrect: false,
    failLine: 'Ananas do guláše?! Tohle kuchařská policie neodpustí!',
    iconSvg: `
      <svg viewBox="0 0 64 64" class="choice-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 24 L20 10 L28 16 L32 6 L36 16 L44 10 L32 24 Z" fill="#469e41" stroke="#1b4d18" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="32" cy="41" rx="16" ry="18" fill="#f0ad2b" stroke="#663e09" stroke-width="2.6"/>
        <path d="M21 33 L43 49 M21 49 L43 33 M26 26 L46 42 M18 42 L38 56" stroke="#b87312" stroke-width="2" opacity="0.7"/>
      </svg>`,
  },
  {
    id: 'dzem',
    name: 'Jahodový džem',
    isCorrect: false,
    failLine: 'Bleee! Guláš s jahodovým džemem chutná jako zlý sen!',
    iconSvg: `
      <svg viewBox="0 0 64 64" class="choice-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="20" width="32" height="36" rx="8" fill="#d92b3a" stroke="#520d13" stroke-width="2.6"/>
        <rect x="20" y="30" width="24" height="16" rx="4" fill="#fff7e8" stroke="#851c25" stroke-width="1.8"/>
        <circle cx="32" cy="38" r="4.5" fill="#e02b3a"/>
        <path d="M14 22 C14 14 50 14 50 22 Z" fill="#f5e6cf" stroke="#520d13" stroke-width="2.4"/>
        <rect x="17" y="13" width="30" height="7" rx="3" fill="#c92626" stroke="#520d13" stroke-width="2.2"/>
      </svg>`,
  },
];

export function renderStage2Goulash(container, stageConfig) {
  const {
    password = 'cokoliv',
    frantaPhoto = 'assets/franta.png',
  } = stageConfig;

  let gateUnlocked = false;
  let stepIndex = 0;
  let stepClicks = 0;
  let phase = 'gate';
  let michelinOpened = false;
  const timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
  }

  container.innerHTML = `
    <section class="goulash-page" data-phase="gate" data-pot-level="0">
      <!-- Cozy Rustic Kitchen Background -->
      <div class="goulash-backdrop" aria-hidden="true">
        <div class="goulash-bg-image"></div>
        <div class="goulash-bg-vignette"></div>
      </div>

      <h1 class="sr-only">${stageConfig.title}</h1>

      <!-- ROYAL PASSWORD GATE (only kitchen backdrop is visible behind it) -->
      <div id="goulash-gate" class="goulash-gate">
        <div class="royal-scroll-card" role="region" aria-labelledby="royal-gate-title">
          <div class="royal-crest" aria-hidden="true">
            <svg viewBox="0 0 80 42" class="royal-crown-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="royalCrownGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#fff0ad"/>
                  <stop offset="55%" stop-color="#e5aa38"/>
                  <stop offset="100%" stop-color="#9e6612"/>
                </linearGradient>
              </defs>
              <path d="M10 32 L6 12 L24 22 L40 6 L56 22 L74 12 L70 32 Z" fill="url(#royalCrownGrad)" stroke="#4f2d08" stroke-width="2.4" stroke-linejoin="round"/>
              <rect x="10" y="32" width="60" height="6" rx="2.5" fill="url(#royalCrownGrad)" stroke="#4f2d08" stroke-width="2.2"/>
              <circle cx="6" cy="10" r="3.2" fill="#f7dc84" stroke="#4f2d08" stroke-width="1.6"/>
              <circle cx="40" cy="5" r="3.6" fill="#f7dc84" stroke="#4f2d08" stroke-width="1.6"/>
              <circle cx="74" cy="10" r="3.2" fill="#f7dc84" stroke="#4f2d08" stroke-width="1.6"/>
              <circle cx="40" cy="23" r="3.5" fill="#b82920" stroke="#4f2d08" stroke-width="1.4"/>
              <circle cx="24" cy="26" r="2.6" fill="#2c6f4e" stroke="#4f2d08" stroke-width="1.2"/>
              <circle cx="56" cy="26" r="2.6" fill="#2c6f4e" stroke="#4f2d08" stroke-width="1.2"/>
            </svg>
          </div>

          <h2 id="royal-gate-title" class="royal-gate-title">Otázka za zlatého bludišťáka</h2>

          <div class="royal-ornament-rule" aria-hidden="true">
            <span></span><span class="royal-ornament-diamond">✦</span><span></span>
          </div>

          <p class="royal-gate-question">
            Co je dle jejího veličenstva, velkovezírky Lučiány von den aus auch rauch Forman-Hoffové, prvního svého jména, královny kombinatoriky a hlavologie, ideální z hlediska gastronomie, gastrologie a gastroastrologie kombinovat dohromady do tak zvaného „mouse-mashe“?
          </p>

          <form id="goulash-gate-form" class="royal-gate-form" autocomplete="off">
            <label for="goulash-gate-input" class="sr-only">Odpověď</label>
            <input
              id="goulash-gate-input"
              class="royal-gate-input"
              type="text"
              placeholder="..."
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
            />
            <button id="goulash-gate-submit" class="royal-gate-submit" type="submit" aria-label="Odemknout">
              Odemknout
            </button>
          </form>

          <div class="royal-hint-wrap">
            <button
              id="goulash-hint-btn"
              class="royal-hint-btn"
              type="button"
              aria-label="Nápověda"
              aria-expanded="false"
              aria-controls="goulash-hint-riddle"
            >?</button>
          </div>

          <div id="goulash-hint-riddle" class="royal-hint-riddle" hidden>
            <p class="royal-riddle-lines">
              <span>Hledej stránky o tom, jak se správně žije,</span>
              <span>když se každý řídí podle sebe jen.</span>
              <span>Tvoje datum v listech tajný vzkaz ti skryje –</span>
              <span>strana jako měsíc, řádek jako den.</span>
              <span>Hned to první slovo, co se na tě dívá,</span>
              <span>je ten tajný klíč, co další krok ti skrývá.</span>
            </p>
          </div>
        </div>
      </div>

      <div id="goulash-arena" class="goulash-arena" hidden>
        <!-- Characters Row: Real Chef Franta (left) + Sous-chef Lucka (right) -->
        <div class="kitchen-characters">
          <!-- REAL CHEF FRANTA (with real chef hat, coat & wooden spoon!) -->
          <div id="franta-char" class="chef-char chef-char--franta">
            <div id="franta-bubble" class="comic-bubble comic-bubble--franta" role="status" aria-live="polite">
              <span id="franta-bubble-text">${COOK_STEPS[0].instruction}</span>
            </div>

            <div class="franta-figure franta-figure--photo">
              <img
                src="${frantaPhoto}"
                alt="Šéfkuchař Franta"
                class="franta-real-img"
                draggable="false"
              />

              <!-- Back-pain comic lightning bolts (visible during back spasm) -->
              <div class="back-pain-fx" aria-hidden="true">
                <span class="pain-bolt b1">⚡</span>
                <span class="pain-bolt b2">💥</span>
                <span class="pain-bolt b3">⚡</span>
              </div>

              <!-- Sniffing aroma trail rising to Franta's nose -->
              <div class="franta-sniff-fx" aria-hidden="true">
                <span class="sniff-wave w1">〰️</span>
                <span class="sniff-wave w2">✨</span>
                <span class="sniff-wave w3">〰️</span>
              </div>
            </div>
          </div>

          <!-- ANIMATED MICHELIN STAR FLYING FROM FRANTA TO LUCKA! -->
          <div id="handoff-star" class="handoff-star" aria-hidden="true">
            <svg viewBox="0 0 120 120" class="handoff-star-svg" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="54" fill="#c4221a" stroke="#f7dc84" stroke-width="6"/>
              <g transform="translate(60 60)" fill="#fffdf6">
                <ellipse rx="10" ry="30"/><ellipse rx="10" ry="30" transform="rotate(60)"/><ellipse rx="10" ry="30" transform="rotate(120)"/>
                <circle r="11" fill="#f0b940" stroke="#750f0a" stroke-width="2"/>
              </g>
            </svg>
          </div>

          <!-- SOUS-CHEF LUCKA -->
          <div id="lucka-chef" class="chef-char chef-char--lucka">
            <div id="lucka-chef-bubble" class="comic-bubble comic-bubble--lucka-chef" hidden role="status" aria-live="polite">
              <span id="lucka-chef-bubble-text"></span>
            </div>

            <div class="lucka-chef-figure">
              <svg viewBox="0 0 110 72" class="chef-hat-svg chef-hat-svg--lucka" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 50 C10 42 14 20 30 20 C36 9 54 6 58 14 C64 6 82 10 86 22 C100 22 102 44 90 50 Z" fill="#fffdf9" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
                <rect x="22" y="47" width="68" height="16" rx="4" fill="#fff9ef" stroke="#241914" stroke-width="3.2"/>
                <line x1="25" y1="57" x2="87" y2="57" stroke="#d99a2b" stroke-width="3.5"/>
              </svg>
              <img src="assets/lucka.png" alt="Kuchtík Lucka" class="lucka-chef-img" draggable="false" />
              <div class="lucka-shrug-fx" aria-hidden="true">🤷‍♀️</div>
              <div class="tasting-ladle tasting-ladle--lucka" aria-hidden="true">🥄</div>
              <!-- Pinned Michelin Star badge once Franta hands it over! -->
              <div id="lucka-pinned-star" class="lucka-pinned-star" aria-hidden="true">⭐</div>
            </div>
          </div>
        </div>

        <!-- INTERACTIVE KITCHEN COUNTERTOP (Cutting Board + Cast-Iron Goulash Pot) -->
        <div class="kitchen-counter">
          <div class="counter-surface">
            <!-- Left Station: Interactive Oak Cutting Board -->
            <div class="station-board-wrap">
              <div id="cutting-board" class="cutting-board">
                <div class="board-grain"></div>

                <!-- Interactive Ingredient directly on the board (no clunky white box!) -->
                <button
                  id="board-action-btn"
                  class="board-item-stage is-pulsing"
                  type="button"
                  aria-label="Akce na prkénku"
                >
                  <div id="board-item-visual" class="board-item-svg-wrap">${SVG_ONION_STAGES[0]}</div>
                  <span id="board-chop-progress" class="board-chop-progress">0 / 3</span>
                </button>

                <!-- Animated Steel Chef Knife + Slice Flash & Flying Bits -->
                <div id="chef-knife" class="chef-knife" aria-hidden="true">
                  <svg viewBox="0 0 96 42" width="84" height="36" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 22 C18 8 46 6 66 10 L66 28 C44 30 22 30 6 22 Z" fill="#e9eef2" stroke="#241914" stroke-width="2.6"/>
                    <path d="M12 22 C28 24 48 24 64 23" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
                    <rect x="64" y="11" width="26" height="12" rx="4" fill="#4f2d18" stroke="#241914" stroke-width="2.4"/>
                    <circle cx="72" cy="17" r="1.8" fill="#d9b468"/><circle cx="82" cy="17" r="1.8" fill="#d9b468"/>
                  </svg>
                </div>
                <div id="slice-fx" class="slice-fx" aria-hidden="true">
                  <span class="slice-flash"></span>
                  <span class="chop-bit b1"></span>
                  <span class="chop-bit b2"></span>
                  <span class="chop-bit b3"></span>
                </div>

                <!-- Parabolic Flying Particles into Pot (single or multi-cube!) -->
                <div id="flying-layer" class="flying-layer" aria-hidden="true"></div>
              </div>
            </div>

            <!-- Right Station: Bubbling Cast-Iron Goulash Pot on Flame Burner -->
            <div class="station-pot-wrap">
              <button id="goulash-pot-btn" class="goulash-pot-btn" type="button" aria-label="Hrnec na guláš">
                <!-- Steam Puffs & Rich Aroma -->
                <div class="pot-steam" aria-hidden="true"><span></span><span></span><span></span></div>

                <!-- Paprika Spice Cloud & Pour Stream FX -->
                <div id="pot-spice-cloud" class="pot-spice-cloud" aria-hidden="true">
                  <span></span><span></span><span></span><span></span><span></span>
                </div>
                <div id="pot-pour-stream" class="pot-pour-stream" aria-hidden="true"></div>
                <div id="pot-splash-fx" class="pot-splash-fx" aria-hidden="true">
                  <span></span><span></span><span></span><span></span>
                </div>

                <!-- Sickly green smoke on wrong secret ingredient -->
                <div class="pot-fail-smoke" aria-hidden="true"><span>☁️</span><span>🤢</span><span>☁️</span></div>

                <!-- Golden sparkles on beetroot win -->
                <div class="pot-win-sparkles" aria-hidden="true"><span>✦</span><span>⭐</span><span>✦</span><span>✨</span></div>

                <!-- Cast-iron Pot Rim & Bubbling Goulash Surface -->
                <div class="pot-top-rim">
                  <div id="pot-liquid" class="pot-liquid">
                    <div id="pot-swirl" class="pot-swirl"></div>
                    <span class="bubble b1"></span>
                    <span class="bubble b2"></span>
                    <span class="bubble b3"></span>
                    <span class="bubble b4"></span>
                    <span class="pot-chunk c1"></span>
                    <span class="pot-chunk c2"></span>
                    <span class="pot-chunk c3"></span>
                    <span class="pot-chunk c4"></span>
                  </div>
                </div>

                <!-- Wooden Ladle (Vařečka) dipped INSIDE the pot liquid -->
                <div id="pot-spoon" class="pot-spoon" aria-hidden="true">
                  <div class="spoon-handle"></div>
                </div>

                <!-- Front half of cast-iron rim so spoon stays realistically inside the pot -->
                <div class="pot-front-rim" aria-hidden="true"></div>

                <!-- Cast-iron Pot Body -->
                <div class="pot-body">
                  <div class="pot-handle pot-handle--left"></div>
                  <div class="pot-handle pot-handle--right"></div>
                  <div class="pot-shine"></div>
                  <div class="pot-label" id="pot-label">GULÁŠ</div>
                </div>

                <!-- Stove Flame Burner -->
                <div class="pot-burner" aria-hidden="true">
                  <div class="burner-flames"><span></span><span></span><span></span><span></span><span></span></div>
                  <div class="burner-grate"></div>
                </div>
              </button>
            </div>
          </div>

          <!-- 5-INGREDIENT SECRET CHOICE TRAY -->
          <div id="secret-choice-panel" class="secret-choice-panel" hidden>
            <div class="secret-choice-header">
              <span class="secret-thought-icon" aria-hidden="true">💭</span>
              <span>Co guláši chybí? Vyber tajnou přísadu:</span>
            </div>
            <div class="secret-choice-grid" id="secret-choice-grid">
              ${SECRET_CHOICES.map(
                (item) => `
                <button type="button" class="secret-item-card" data-choice-id="${item.id}">
                  <span class="secret-item-icon">${item.iconSvg}</span>
                  <span class="secret-item-name">${item.name}</span>
                </button>`
              ).join('')}
            </div>
          </div>

          <!-- MANUAL CLICK BANNER TO INSPECT MICHELIN STAR AFTER HANDOFF -->
          <div id="michelin-inspect-bar" class="michelin-inspect-bar" hidden>
            <button id="open-michelin-clue-btn" class="open-michelin-clue-btn" type="button">
              ⭐ Klikni na Michellinskou hvězdu!
            </button>
          </div>
        </div>
      </div>

      <!-- FAIL OVERLAY -->
      <div id="goulash-fail-overlay" class="goulash-overlay" aria-hidden="true">
        <div class="goulash-overlay-backdrop"></div>
        <div class="goulash-fail-card" role="dialog" aria-modal="true">
          <div class="fail-emoji" aria-hidden="true">🤢🍲</div>
          <h2 class="fail-title">Guláš se nepovedl!</h2>
          <p id="fail-reason-text" class="fail-text"></p>
          <p class="fail-subtext">Takhle by to nešlo — budeš muset guláš uvařit znovu a přidat správnou tajnou přísadu!</p>
          <button id="goulash-retry-btn" class="goulash-retry-btn" type="button">↺ Uvařit guláš znovu</button>
        </div>
      </div>

      <!-- VICTORY OVERLAY: LARGE INTERACTIVE MICHELIN STAR (6 PETALS + CENTER = U, T, A, O, S, B, U) -->
      <div id="michelin-overlay" class="goulash-overlay" aria-hidden="true">
        <div class="goulash-overlay-backdrop"></div>
        <div class="michelin-award-wrap michelin-award-wrap--star-only" id="michelin-award-wrap">
          <div class="michelin-confetti" aria-hidden="true">
            <span>⭐</span><span>✨</span><span>🌟</span><span>⭐</span><span>✨</span><span>🌟</span>
          </div>
          <div id="michelin-star-medallion" class="michelin-star-medallion michelin-star-medallion--big">
            <svg viewBox="0 0 360 360" class="michelin-star-svg michelin-star-svg--interactive" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Interaktivní Michellinská hvězda">
              <defs>
                <radialGradient id="michRed" cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stop-color="#e83b2e"/><stop offset="65%" stop-color="#b81e17"/><stop offset="100%" stop-color="#750f0a"/>
                </radialGradient>
                <linearGradient id="michGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#fff4b8"/><stop offset="50%" stop-color="#e5aa38"/><stop offset="100%" stop-color="#9e6612"/>
                </linearGradient>
                <linearGradient id="michPetalLit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#fff9db"/><stop offset="100%" stop-color="#fce295"/>
                </linearGradient>
              </defs>
              <circle cx="180" cy="180" r="166" fill="url(#michRed)" stroke="url(#michGold)" stroke-width="11"/>
              <circle class="mich-outer-dash" cx="180" cy="180" r="144" fill="none" stroke="#fce295" stroke-width="3" stroke-dasharray="9 7" opacity="0.88"/>
              ${STAR_PARTS.filter((p) => !p.isCenter)
                .map(
                  (p, idx) => `
                  <g
                    class="mich-star-part"
                    data-part-id="${p.id}"
                    data-letter="${p.letter}"
                    role="button"
                    tabindex="0"
                    aria-label="Část hvězdy ${idx + 1}"
                  >
                    <g transform="translate(180 180) rotate(${p.angle})">
                      <path
                        class="mich-petal-shape"
                        d="M -16 -24 C -29 -58, -30 -106, 0 -130 C 30 -106, 29 -58, 16 -24 Z"
                      />
                    </g>
                    <text
                      class="mich-part-letter"
                      x="${p.lx}"
                      y="${p.ly}"
                      text-anchor="middle"
                      dominant-baseline="central"
                    >${p.letter}</text>
                  </g>`
                )
                .join('')}
              <g
                class="mich-star-part mich-star-part--center"
                data-part-id="center"
                data-letter="U"
                role="button"
                tabindex="0"
                aria-label="Střed hvězdy"
              >
                <circle class="mich-center-ring" cx="180" cy="180" r="39"/>
                <circle class="mich-center-dot" cx="180" cy="180" r="14"/>
                <text
                  class="mich-part-letter mich-part-letter--center"
                  x="180"
                  y="180"
                  text-anchor="middle"
                  dominant-baseline="central"
                >U</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  `;

  const pageEl = container.querySelector('.goulash-page');
  const goulashGate = container.querySelector('#goulash-gate');
  const goulashArena = container.querySelector('#goulash-arena');
  const gateForm = container.querySelector('#goulash-gate-form');
  const gateInput = container.querySelector('#goulash-gate-input');
  const hintBtn = container.querySelector('#goulash-hint-btn');
  const hintRiddle = container.querySelector('#goulash-hint-riddle');
  const frantaChar = container.querySelector('#franta-char');
  const frantaBubble = container.querySelector('#franta-bubble');
  const frantaBubbleText = container.querySelector('#franta-bubble-text');
  const luckaChef = container.querySelector('#lucka-chef');
  const luckaBubble = container.querySelector('#lucka-chef-bubble');
  const luckaBubbleText = container.querySelector('#lucka-chef-bubble-text');
  const handoffStar = container.querySelector('#handoff-star');

  const boardBtn = container.querySelector('#board-action-btn');
  const boardItemVisual = container.querySelector('#board-item-visual');
  const boardChopProgress = container.querySelector('#board-chop-progress');
  const chefKnife = container.querySelector('#chef-knife');
  const sliceFx = container.querySelector('#slice-fx');
  const flyingLayer = container.querySelector('#flying-layer');

  const potBtn = container.querySelector('#goulash-pot-btn');
  const potSpoon = container.querySelector('#pot-spoon');
  const potSwirl = container.querySelector('#pot-swirl');
  const potSplash = container.querySelector('#pot-splash-fx');
  const potSpiceCloud = container.querySelector('#pot-spice-cloud');
  const potPourStream = container.querySelector('#pot-pour-stream');
  const secretPanel = container.querySelector('#secret-choice-panel');
  const secretGrid = container.querySelector('#secret-choice-grid');
  const michelinInspectBar = container.querySelector('#michelin-inspect-bar');
  const openMichelinBtn = container.querySelector('#open-michelin-clue-btn');

  const failOverlay = container.querySelector('#goulash-fail-overlay');
  const failReasonText = container.querySelector('#fail-reason-text');
  const retryBtn = container.querySelector('#goulash-retry-btn');
  const michelinOverlay = container.querySelector('#michelin-overlay');
  const michelinStarMedallion = container.querySelector('#michelin-star-medallion');

  function setFrantaSpeech(text, tone = 'normal') {
    frantaBubble.hidden = false;
    frantaBubbleText.textContent = text;
    frantaBubble.classList.remove('comic-bubble--pop', 'comic-bubble--pain', 'comic-bubble--gold');
    void frantaBubble.offsetWidth;
    frantaBubble.classList.add('comic-bubble--pop');
    if (tone === 'pain') frantaBubble.classList.add('comic-bubble--pain');
    if (tone === 'gold') frantaBubble.classList.add('comic-bubble--gold');
  }

  function setLuckaSpeech(text, tone = 'normal') {
    luckaBubble.hidden = false;
    luckaBubbleText.textContent = text;
    luckaBubble.classList.remove('comic-bubble--pop', 'comic-bubble--success', 'comic-bubble--error');
    void luckaBubble.offsetWidth;
    luckaBubble.classList.add('comic-bubble--pop');
    if (tone === 'success') luckaBubble.classList.add('comic-bubble--success');
    if (tone === 'error') luckaBubble.classList.add('comic-bubble--error');
  }

  function triggerChopFX() {
    chefKnife.classList.remove('is-chopping');
    sliceFx.classList.remove('is-slicing');
    boardItemVisual.classList.remove('is-chop-bounce');
    void chefKnife.offsetWidth;
    chefKnife.classList.add('is-chopping');
    sliceFx.classList.add('is-slicing');
    boardItemVisual.classList.add('is-chop-bounce');
  }

  function triggerPotPlop() {
    potBtn.classList.remove('is-plopping');
    potSplash.classList.remove('is-splashing');
    void potBtn.offsetWidth;
    potBtn.classList.add('is-plopping');
    potSplash.classList.add('is-splashing');
  }

  function launchParticlesToPot(items) {
    flyingLayer.innerHTML = '';
    items.forEach((html, idx) => {
      const node = document.createElement('div');
      node.className = 'flying-piece';
      node.style.animationDelay = `${idx * 70}ms`;
      node.style.setProperty('--arc-y', `${-95 - (idx % 2) * 32}px`);
      node.innerHTML = html;
      flyingLayer.appendChild(node);
    });
  }

  function updateStepUI() {
    if (stepIndex >= COOK_STEPS.length) return;
    const step = COOK_STEPS[stepIndex];
    setFrantaSpeech(step.instruction);

    boardBtn.disabled = false;
    boardBtn.classList.add('is-pulsing');
    potBtn.classList.remove('is-stir-target');

    if (step.id === 'chop_onion') {
      boardItemVisual.innerHTML = SVG_ONION_STAGES[Math.min(stepClicks, 3)];
      boardChopProgress.hidden = false;
      boardChopProgress.textContent = `Nakrájeno ${stepClicks} / 3`;
    } else if (step.id === 'add_meat') {
      boardItemVisual.innerHTML = stepClicks === 0 ? SVG_MEAT_RAW : SVG_MEAT_CUBES;
      boardChopProgress.hidden = false;
      boardChopProgress.textContent = stepClicks === 0 ? '🔪 Klikni pro nakrájení' : '🍲 Klikni — hoď do hrnce!';
    } else if (step.id === 'add_spices') {
      boardItemVisual.innerHTML = SVG_PAPRIKA;
      boardChopProgress.hidden = false;
      boardChopProgress.textContent = '🌶️ Přisypat koření';
    } else if (step.id === 'add_broth') {
      boardItemVisual.innerHTML = SVG_BROTH_MUG;
      boardChopProgress.hidden = false;
      boardChopProgress.textContent = '🍺 Podlít & zatopit';
    } else if (step.id === 'stir_pot') {
      boardItemVisual.innerHTML = `<div class="board-done-badge">✓ Připraveno</div>`;
      boardBtn.disabled = true;
      boardBtn.classList.remove('is-pulsing');
      boardChopProgress.hidden = false;
      boardChopProgress.textContent = `Zamícháno ${stepClicks} / 3`;
      potBtn.classList.add('is-stir-target');
    }
  }

  function advanceCookStep() {
    stepIndex += 1;
    stepClicks = 0;
    pageEl.setAttribute('data-pot-level', String(stepIndex));
    updateStepUI();
    if (stepIndex >= COOK_STEPS.length) {
      startFrantaTastingCutscene();
    }
  }

  function handleBoardClick() {
    if (phase !== 'cooking') return;
    const step = COOK_STEPS[stepIndex];
    if (!step || step.id === 'stir_pot') return;

    if (step.id === 'chop_onion') {
      stepClicks += 1;
      playChopSound();
      triggerChopFX();
      boardItemVisual.innerHTML = SVG_ONION_STAGES[Math.min(stepClicks, 3)];
      boardChopProgress.textContent = `Nakrájeno ${stepClicks} / 3`;

      if (stepClicks >= step.clicksNeeded) {
        boardBtn.disabled = true;
        boardBtn.classList.remove('is-pulsing');
        schedule(() => {
          launchParticlesToPot([
            '<span class="onion-cube"></span>',
            '<span class="onion-cube"></span>',
            '<span class="onion-cube"></span>',
            '<span class="onion-cube"></span>',
          ]);
        }, 160);
        schedule(() => {
          playSplashSound();
          triggerPotPlop();
          advanceCookStep();
        }, 620);
      }
      return;
    }

    if (step.id === 'add_meat') {
      stepClicks += 1;
      if (stepClicks === 1) {
        playChopSound();
        triggerChopFX();
        boardItemVisual.innerHTML = SVG_MEAT_CUBES;
        boardChopProgress.textContent = '🍲 Teď klikni — hoď maso do hrnce!';
      } else {
        boardBtn.disabled = true;
        boardBtn.classList.remove('is-pulsing');
        launchParticlesToPot([
          '<span class="meat-cube"></span>',
          '<span class="meat-cube"></span>',
          '<span class="meat-cube"></span>',
          '<span class="meat-cube"></span>',
        ]);
        schedule(() => {
          playSplashSound();
          triggerPotPlop();
          advanceCookStep();
        }, 560);
      }
      return;
    }

    if (step.id === 'add_spices') {
      boardBtn.disabled = true;
      boardBtn.classList.remove('is-pulsing');
      launchParticlesToPot([
        '<span class="spice-dot"></span>',
        '<span class="spice-dot"></span>',
        '<span class="spice-dot"></span>',
      ]);
      schedule(() => {
        potSpiceCloud.classList.remove('is-active');
        void potSpiceCloud.offsetWidth;
        potSpiceCloud.classList.add('is-active');
        playSplashSound();
        triggerPotPlop();
      }, 280);
      schedule(() => advanceCookStep(), 720);
      return;
    }

    if (step.id === 'add_broth') {
      boardBtn.disabled = true;
      boardBtn.classList.remove('is-pulsing');
      potPourStream.classList.remove('is-pouring');
      void potPourStream.offsetWidth;
      potPourStream.classList.add('is-pouring');
      playSplashSound();
      schedule(() => {
        pageEl.classList.add('has-flame');
        triggerPotPlop();
      }, 320);
      schedule(() => advanceCookStep(), 820);
    }
  }

  function handlePotClick() {
    if (phase !== 'cooking') return;
    const step = COOK_STEPS[stepIndex];
    if (!step || step.id !== 'stir_pot') return;

    stepClicks += 1;
    playStirSound();
    potSpoon.classList.remove('is-stirring');
    potSwirl.classList.remove('is-swirling');
    void potSpoon.offsetWidth;
    potSpoon.classList.add('is-stirring');
    potSwirl.classList.add('is-swirling');
    boardChopProgress.textContent = `Zamícháno ${stepClicks} / 3`;

    if (stepClicks >= step.clicksNeeded) {
      potBtn.classList.remove('is-stir-target');
      schedule(() => advanceCookStep(), 580);
    }
  }

  function startFrantaTastingCutscene() {
    phase = 'franta-taste';
    pageEl.setAttribute('data-phase', 'franta-taste');
    boardItemVisual.innerHTML = `<div class="board-done-badge">🍲 Hotovo</div>`;
    boardChopProgress.hidden = true;
    boardBtn.disabled = true;

    // Beat 1: Franta announces tasting & leans forward with his wooden spoon
    setFrantaSpeech('Hotovo! Tak já to jako šéfkuchař vyzkouším…');

    // Beat 2: CRACK! Back spasm!
    schedule(() => {
      phase = 'franta-back';
      pageEl.setAttribute('data-phase', 'franta-back');
      frantaChar.classList.add('is-back-spasm');
      playBackCrackSound();
      setFrantaSpeech('AU!! MOJE ZÁDA!! 💥', 'pain');
    }, 1850);

    // Beat 3: Franta dramatically drops down out of sight
    schedule(() => {
      frantaChar.classList.add('is-fallen');
    }, 3150);

    // Beat 4: Lucka shrugs and tastes it herself
    schedule(() => {
      frantaBubble.hidden = true;
      luckaChef.classList.add('is-shrugging');
      setLuckaSpeech('Tak to zkusím sama…');
    }, 4200);

    // Beat 5: Lucka ponders & 5 secret ingredients appear
    schedule(() => {
      phase = 'lucka-think';
      pageEl.setAttribute('data-phase', 'lucka-think');
      luckaChef.classList.remove('is-shrugging');
      luckaChef.classList.add('is-thinking');
      setLuckaSpeech('Hmm… něco tomu chybí. 🤔');
      secretPanel.hidden = false;
      secretPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 5900);
  }

  function openMichelinOverlay() {
    if (michelinOpened) return;
    michelinOpened = true;
    phase = 'michelin';
    pageEl.setAttribute('data-phase', 'michelin');
    michelinOverlay.setAttribute('aria-hidden', 'false');
    michelinOverlay.classList.add('is-open');
  }

  function handleSecretChoice(choiceId) {
    if (phase !== 'lucka-think') return;
    const choice = SECRET_CHOICES.find((c) => c.id === choiceId);
    if (!choice) return;

    secretGrid.querySelectorAll('.secret-item-card').forEach((btn) => {
      btn.disabled = true;
    });

    launchParticlesToPot([choice.iconSvg]);
    playSplashSound();
    schedule(() => triggerPotPlop(), 360);

    if (!choice.isCorrect) {
      phase = 'choice-fail';
      pageEl.setAttribute('data-phase', 'choice-fail');
      secretPanel.hidden = true;
      luckaChef.classList.remove('is-thinking');

      schedule(() => {
        playFailTromboneSound();
        setLuckaSpeech(choice.failLine, 'error');
        failReasonText.textContent = choice.failLine;
      }, 950);

      schedule(() => {
        failOverlay.setAttribute('aria-hidden', 'false');
        failOverlay.classList.add('is-open');
      }, 2400);
      return;
    }

    // ===== SLOW, CINEMATIC BEETROOT VICTORY FINALE =====
    phase = 'choice-win';
    pageEl.setAttribute('data-phase', 'choice-win');
    secretPanel.hidden = true;
    luckaChef.classList.remove('is-thinking');

    // Beat 1 (0.95s): Lucka tastes and celebrates -> "Mňamka!!"
    schedule(() => {
      luckaChef.classList.add('is-tasting-win');
      setLuckaSpeech('Mňamka!! 😋', 'success');
    }, 950);

    // Beat 2 (3.2s): Franta slowly recovers, rises back up & SNIFFS the divine aroma!
    schedule(() => {
      pageEl.setAttribute('data-phase', 'franta-sniff');
      frantaChar.classList.remove('is-fallen', 'is-back-spasm');
      frantaChar.classList.add('is-sniffing');
      setFrantaSpeech('Počkat… *čich, čich*… co to tu tak božsky voní?!');
    }, 3200);

    // Beat 3 (6.2s): Franta leans carefully toward the pot and tastes the improved goulash
    schedule(() => {
      pageEl.setAttribute('data-phase', 'franta-retaste');
      frantaChar.classList.remove('is-sniffing');
      frantaChar.classList.add('is-retasting');
      setFrantaSpeech('To musím ochutnat… *mlask*…');
    }, 6200);

    // Beat 4 (9.1s): Pure culinary ecstasy -> "TO JE POPÍČI GULÁŠUS!!"
    schedule(() => {
      pageEl.setAttribute('data-phase', 'franta-bliss');
      frantaChar.classList.remove('is-retasting');
      frantaChar.classList.add('is-bliss');
      setFrantaSpeech('TO JE POPÍČI GULÁŠUS!! 🤩🔥', 'gold');
      playMichelinFanfare();
    }, 9100);

    // Beat 5 (12.0s): Franta hands the gleaming Michelin Star across to Lucka!
    schedule(() => {
      pageEl.setAttribute('data-phase', 'star-handoff');
      setFrantaSpeech('Zasloužíš si Michellinskou hvězdu, Lucko! ⭐', 'gold');
      handoffStar.classList.add('is-flying');
    }, 12000);

    // Beat 6 (13.4s): Star pins onto Lucka, she cheers, and manual click button appears for the clue!
    schedule(() => {
      luckaChef.classList.add('has-star');
      setLuckaSpeech('Jééé, Michellinská hvězda!! ⭐🎉', 'success');
      michelinInspectBar.hidden = false;
      michelinInspectBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 13450);
  }

  function triggerGateWrong() {
    playWrongSound();
    gateForm.classList.remove('is-shaking');
    void gateForm.offsetWidth;
    gateForm.classList.add('is-shaking');
    gateInput.select();
    gateInput.focus();
  }

  function unlockCookingStage() {
    if (gateUnlocked) return;
    gateUnlocked = true;
    gateInput.blur();
    playLockOpenSound();
    goulashGate.classList.add('is-unlocking');
    schedule(() => {
      goulashGate.hidden = true;
      goulashGate.classList.remove('is-unlocking');
      goulashArena.hidden = false;
      phase = 'cooking';
      pageEl.setAttribute('data-phase', 'cooking');
      updateStepUI();
    }, 360);
  }

  function handleStarPartActivate(partEl) {
    if (!partEl) return;
    const wasRevealed = partEl.classList.contains('is-revealed');
    partEl.classList.add('is-revealed');
    partEl.classList.remove('is-popping');
    void partEl.getBoundingClientRect();
    partEl.classList.add('is-popping');

    const revealedCount = michelinStarMedallion.querySelectorAll('.mich-star-part.is-revealed').length;
    const allDone = revealedCount >= STAR_PARTS.length;
    if (allDone) {
      michelinStarMedallion.classList.add('is-all-revealed');
    }
    if (!wasRevealed) {
      playStarPartChimeSound(revealedCount - 1, allDone);
    } else {
      playStarPartChimeSound(STAR_PARTS.length - 1, false);
    }
  }

  function resetGame() {
    clearTimers();
    gateUnlocked = true;
    goulashGate.hidden = true;
    goulashArena.hidden = false;
    stepIndex = 0;
    stepClicks = 0;
    phase = 'cooking';
    michelinOpened = false;

    pageEl.setAttribute('data-phase', 'cooking');
    pageEl.setAttribute('data-pot-level', '0');
    pageEl.classList.remove('has-flame');

    frantaChar.classList.remove('is-back-spasm', 'is-fallen', 'is-sniffing', 'is-retasting', 'is-bliss');
    luckaChef.classList.remove('is-shrugging', 'is-thinking', 'is-tasting-win', 'has-star');
    handoffStar.classList.remove('is-flying');
    luckaBubble.hidden = true;
    secretPanel.hidden = true;
    michelinInspectBar.hidden = true;
    flyingLayer.innerHTML = '';

    secretGrid.querySelectorAll('.secret-item-card').forEach((btn) => {
      btn.disabled = false;
    });

    michelinStarMedallion.classList.remove('is-all-revealed');
    michelinStarMedallion.querySelectorAll('.mich-star-part').forEach((part) => {
      part.classList.remove('is-revealed', 'is-popping');
    });

    failOverlay.classList.remove('is-open');
    failOverlay.setAttribute('aria-hidden', 'true');
    michelinOverlay.classList.remove('is-open');
    michelinOverlay.setAttribute('aria-hidden', 'true');

    updateStepUI();
  }

  gateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (gateUnlocked) return;
    const entered = normalizePassword(gateInput.value);
    if (!entered) {
      gateInput.focus();
      return;
    }
    if (entered === normalizePassword(password)) {
      unlockCookingStage();
    } else {
      triggerGateWrong();
    }
  });

  hintBtn.addEventListener('click', () => {
    const willOpen = hintRiddle.hidden;
    hintRiddle.hidden = !willOpen;
    hintBtn.setAttribute('aria-expanded', String(willOpen));
    hintBtn.classList.toggle('is-open', willOpen);
  });

  boardBtn.addEventListener('click', handleBoardClick);
  potBtn.addEventListener('click', handlePotClick);
  secretGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.secret-item-card');
    if (card && !card.disabled) {
      handleSecretChoice(card.dataset.choiceId);
    }
  });
  michelinStarMedallion.addEventListener('click', (e) => {
    const part = e.target.closest('.mich-star-part');
    if (part) handleStarPartActivate(part);
  });
  michelinStarMedallion.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const part = e.target.closest('.mich-star-part');
      if (part) {
        e.preventDefault();
        handleStarPartActivate(part);
      }
    }
  });
  openMichelinBtn.addEventListener('click', openMichelinOverlay);
  retryBtn.addEventListener('click', resetGame);

  // Quiet cozy kitchen waltz background music (starts immediately if unlocked, or on first tap/key)
  startGoulashMusic();
  const unlockAudio = () => {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'running') {
      detachAudioUnlock();
    }
  };
  function detachAudioUnlock() {
    document.removeEventListener('pointerdown', unlockAudio, true);
    document.removeEventListener('touchstart', unlockAudio, true);
    document.removeEventListener('keydown', unlockAudio, true);
  }
  document.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  document.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
  document.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

  return () => {
    detachAudioUnlock();
    stopGoulashMusic();
    clearTimers();
  };
}
