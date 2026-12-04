import {
  getAudioContext,
  playAwkwardCricketSound,
  playPaperRollPullSound,
  playPaperBonkSound,
  playCartoonCrySound,
  playTeacherSighSound,
  playRollAwaySound,
  playTeacherRageSound,
  startClassroomMusic,
  stopClassroomMusic,
} from './sound.js';

/**
 * Cartoon clay sculpture prop ("roh jednorožce" / unmistakably comical silhouette)
 * rendered cleanly in the storybook ink style of the project.
 */
function createSculptureSvg(cls = 'cls-sculpture-svg') {
  return `
    <svg viewBox="0 0 130 150" class="${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="clayBodyGrad" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stop-color="#f7b7d2"/>
          <stop offset="48%" stop-color="#ea89b3"/>
          <stop offset="100%" stop-color="#c95d8c"/>
        </linearGradient>
        <linearGradient id="clayTipGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbcce0"/>
          <stop offset="55%" stop-color="#ec8ab5"/>
          <stop offset="100%" stop-color="#c45887"/>
        </linearGradient>
        <linearGradient id="plinthGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b9804b"/>
          <stop offset="100%" stop-color="#7c4f28"/>
        </linearGradient>
      </defs>
      <!-- Wooden sculpting pedestal -->
      <ellipse cx="65" cy="134" rx="46" ry="11" fill="#5e391b" stroke="#241914" stroke-width="3"/>
      <rect x="22" y="120" width="86" height="14" rx="4" fill="url(#plinthGrad)" stroke="#241914" stroke-width="3"/>
      <ellipse cx="65" cy="120" rx="43" ry="9" fill="#d49b63" stroke="#241914" stroke-width="2.6"/>
      <!-- Flared double-lobe rounded base -->
      <circle cx="48" cy="110" r="15" fill="url(#clayBodyGrad)" stroke="#241914" stroke-width="3"/>
      <circle cx="82" cy="110" r="15" fill="url(#clayBodyGrad)" stroke="#241914" stroke-width="3"/>
      <!-- Vertical smooth shaft -->
      <path d="M51 108 L51 44 C51 34 79 34 79 44 L79 108 Z" fill="url(#clayBodyGrad)" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
      <!-- Rounded dome tip with slight ridge -->
      <path d="M47 46 C47 22 54 14 65 14 C76 14 83 22 83 46 C77 50 53 50 47 46 Z" fill="url(#clayTipGrad)" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
      <!-- Glossy clay highlights -->
      <path d="M57 24 C54 29 54 36 55 41" stroke="#fff2f8" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.82"/>
      <path d="M58 55 L58 95" stroke="#fff2f8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <circle cx="43" cy="105" r="3.5" fill="#fff2f8" opacity="0.72"/>
      <!-- Subtle top crease -->
      <path d="M65 14 L65 21" stroke="#9e3d68" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `;
}

/**
 * Simple, funny cartoon student SVG (clearly one full head shorter than Marťa).
 * Supports dynamic CSS state classes: .is-nervous, .is-smug, .is-bonked, .is-crying, .is-floor-crying
 */
function createStudentSvg({ id, shirt, shirtAccent, pants, hairColor, hairStyle, hasGlasses = false, hasCap = false }) {
  let hairMarkup = '';
  if (hairStyle === 'curly') {
    hairMarkup = `
      <path d="M52 40 C48 22 65 18 70 28 C74 15 92 17 92 29 C104 20 116 32 106 43 C96 36 62 36 52 40 Z"
        fill="${hairColor}" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
    `;
  } else if (hairStyle === 'parted') {
    hairMarkup = `
      <path d="M48 44 C48 20 74 16 80 28 C88 16 112 22 112 44 C101 35 88 33 80 39 C72 33 58 35 48 44 Z"
        fill="${hairColor}" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
    `;
  } else {
    hairMarkup = `
      <path d="M50 42 C54 20 72 18 78 26 C84 14 102 18 106 34 C112 30 115 38 109 44 C94 36 64 36 50 42 Z"
        fill="${hairColor}" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
    `;
  }

  const capMarkup = hasCap
    ? `
      <g class="st-cap">
        <path d="M49 41 C51 20 107 20 109 41 Z" fill="#e63946" stroke="#241914" stroke-width="3"/>
        <path d="M98 37 L125 41 C124 46 112 47 97 44 Z" fill="#b8232f" stroke="#241914" stroke-width="2.8"/>
        <circle cx="79" cy="22" r="4" fill="#ffd166" stroke="#241914" stroke-width="2.2"/>
      </g>
    `
    : '';

  const glassesMarkup = hasGlasses
    ? `
      <g class="st-glasses" stroke="#241914" stroke-width="2.6" fill="rgba(255,255,255,0.28)">
        <circle cx="67" cy="60" r="10.5"/>
        <circle cx="93" cy="60" r="10.5"/>
        <line x1="77.5" y1="60" x2="82.5" y2="60"/>
      </g>
    `
    : '';

  return `
    <svg viewBox="0 0 160 220" class="cls-student-svg cls-student-svg--${id}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Ground shadow -->
      <ellipse cx="80" cy="210" rx="34" ry="7" fill="rgba(36,25,20,0.2)" class="st-shadow"/>

      <!-- Funny simple legs -->
      <g class="st-legs">
        <path d="M68 156 L64 196" stroke="#241914" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M92 156 L96 196" stroke="#241914" stroke-width="7.5" stroke-linecap="round"/>
        <!-- Shorts -->
        <path d="M58 144 L102 144 L105 164 L84 164 L80 155 L76 164 L55 164 Z" fill="${pants}" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <!-- Simple cartoon sneakers -->
        <ellipse cx="60" cy="201" rx="12" ry="6.5" fill="#fffdf7" stroke="#241914" stroke-width="2.8"/>
        <ellipse cx="100" cy="201" rx="12" ry="6.5" fill="#fffdf7" stroke="#241914" stroke-width="2.8"/>
      </g>

      <!-- Simple funny body / shirt -->
      <g class="st-torso">
        <path d="M56 96 C58 88 102 88 104 96 L106 146 L54 146 Z" fill="${shirt}" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Fun shirt stripe / collar detail -->
        <rect x="56" y="114" width="48" height="10" fill="${shirtAccent}" opacity="0.9"/>
        <path d="M69 91 Q80 100 91 91" fill="none" stroke="#241914" stroke-width="2.6" stroke-linecap="round"/>
      </g>

      <!-- Simple cartoon arms -->
      <g class="st-arm-left">
        <path d="M57 100 C40 112 36 128 46 138" fill="none" stroke="#241914" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="46" cy="139" r="6.5" fill="#ffe1c4" stroke="#241914" stroke-width="2.6"/>
      </g>
      <g class="st-arm-right">
        <path d="M103 100 C120 112 124 128 114 138" fill="none" stroke="#241914" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="114" cy="139" r="6.5" fill="#ffe1c4" stroke="#241914" stroke-width="2.6"/>
      </g>

      <!-- Head group (bobs & squashes on bonk) -->
      <g class="st-head">
        <!-- Neck -->
        <rect x="73" y="81" width="14" height="14" rx="5" fill="#f7cfa8" stroke="#241914" stroke-width="2.6"/>
        <!-- Cartoon BUMP (boule!) on top of head — hidden until bonked -->
        <g class="st-bump">
          <path d="M67 27 C67 5 93 5 93 27 Z" fill="#ff5454" stroke="#241914" stroke-width="3"/>
          <ellipse cx="76" cy="15" rx="3.5" ry="5.5" fill="#ffaaaa" opacity="0.85" transform="rotate(-14 76 15)"/>
          <path d="M61 12 L55 6 M80 2 L80 -5 M99 12 L105 6" stroke="#ff5454" stroke-width="2.8" stroke-linecap="round"/>
        </g>

        <!-- Round simple cartoon head -->
        <circle cx="80" cy="58" r="30" fill="#ffe1c4" stroke="#241914" stroke-width="3.2"/>
        <!-- Little ears -->
        <circle cx="49" cy="60" r="5.5" fill="#ffe1c4" stroke="#241914" stroke-width="2.6"/>
        <circle cx="111" cy="60" r="5.5" fill="#ffe1c4" stroke="#241914" stroke-width="2.6"/>
        <!-- Rosy cheeks -->
        <ellipse cx="59" cy="69" rx="5.5" ry="3.2" fill="#ff98a4" opacity="0.55"/>
        <ellipse cx="101" cy="69" rx="5.5" ry="3.2" fill="#ff98a4" opacity="0.55"/>

        ${hairMarkup}
        ${capMarkup}

        <!-- FACE: Neutral / Normal -->
        <g class="st-face-normal">
          <circle cx="68" cy="59" r="4" fill="#241914"/>
          <circle cx="69.5" cy="57.5" r="1.4" fill="#fff"/>
          <circle cx="92" cy="59" r="4" fill="#241914"/>
          <circle cx="93.5" cy="57.5" r="1.4" fill="#fff"/>
          <path class="st-mouth-static" d="M72 73 Q80 77 88 73" fill="none" stroke="#241914" stroke-width="2.6" stroke-linecap="round"/>
        </g>

        <!-- FACE: Nervous / Scared -->
        <g class="st-face-nervous">
          <circle cx="68" cy="59" r="5.5" fill="#fff" stroke="#241914" stroke-width="2.2"/>
          <circle cx="67" cy="59" r="2.2" fill="#241914"/>
          <circle cx="92" cy="59" r="5.5" fill="#fff" stroke="#241914" stroke-width="2.2"/>
          <circle cx="91" cy="59" r="2.2" fill="#241914"/>
          <path class="st-mouth-static" d="M72 75 Q76 72 80 75 Q84 78 88 75" fill="none" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Sweatdrop -->
          <path d="M107 43 C107 43 113 51 113 55 C113 58 110.3 60 107 60 C103.7 60 101 58 101 55 C101 51 107 43 107 43 Z"
            fill="#66d4ff" stroke="#241914" stroke-width="2"/>
        </g>

        <!-- FACE: Smug / Cheeky grin -->
        <g class="st-face-smug">
          <path d="M62 56 L74 58" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M86 58 L98 56" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="68" cy="61" r="3.6" fill="#241914"/>
          <circle cx="92" cy="61" r="3.6" fill="#241914"/>
          <path class="st-mouth-static" d="M68 72 Q80 83 92 71" fill="#fff" stroke="#241914" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- FACE: Crying (> < eyes + open wailing mouth + streaming cartoon tears!) -->
        <g class="st-face-crying">
          <path d="M62 54 L72 60 L62 65" fill="none" stroke="#241914" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M98 54 L88 60 L98 65" fill="none" stroke="#241914" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <g class="st-mouth-cry-group">
            <ellipse cx="80" cy="76" rx="7.5" ry="5.5" fill="#9c2939" stroke="#241914" stroke-width="2.5"/>
            <path d="M75 78 Q80 75 85 78" fill="#ff8f9c"/>
          </g>
          <!-- Streaming cartoon tears -->
          <path class="st-tear-stream st-tear-left" d="M64 64 C56 72 52 84 54 96" fill="none" stroke="#53c7ff" stroke-width="5" stroke-linecap="round"/>
          <path class="st-tear-stream st-tear-right" d="M96 64 C104 72 108 84 106 96" fill="none" stroke="#53c7ff" stroke-width="5" stroke-linecap="round"/>
          <circle class="st-tear-drop d1" cx="54" cy="100" r="3.5" fill="#53c7ff" stroke="#1d6fa3" stroke-width="1.2"/>
          <circle class="st-tear-drop d2" cx="106" cy="100" r="3.5" fill="#53c7ff" stroke="#1d6fa3" stroke-width="1.2"/>
        </g>

        <!-- Animated talking mouth (shown when .is-talking and not crying) -->
        <g class="st-mouth-talking">
          <ellipse cx="80" cy="75" rx="7.2" ry="5.2" fill="#6b1420" stroke="#241914" stroke-width="2.5"/>
          <path d="M74.5 72.2 Q80 73.5 85.5 72.2" fill="none" stroke="#fffdf7" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="80" cy="78.2" rx="4.2" ry="2.1" fill="#ff8f9c"/>
        </g>

        ${glassesMarkup}
      </g>
    </svg>
  `;
}

/**
 * Illustrated Marťa Body in a WILD, CRAZY colorful striped long overall!
 * Includes articulated right arm with the big rolled paper tube ("velká role papíru").
 */
function createMartaBodySvg() {
  return `
    <svg viewBox="0 0 260 320" class="cls-marta-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <!-- Crazy vibrant rainbow horizontal stripe pattern for torso/overall bib -->
        <pattern id="crazyStripesH" width="120" height="48" patternUnits="userSpaceOnUse">
          <rect y="0" width="120" height="8" fill="#ff2e88"/>
          <rect y="8" width="120" height="8" fill="#ffd91a"/>
          <rect y="16" width="120" height="8" fill="#00d2c3"/>
          <rect y="24" width="120" height="8" fill="#ff7315"/>
          <rect y="32" width="120" height="8" fill="#8f44fd"/>
          <rect y="40" width="120" height="8" fill="#7be02b"/>
        </pattern>
        <!-- Crazy diagonal stripe pattern for left overall leg -->
        <pattern id="crazyStripesDiag" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <rect y="0" width="42" height="7" fill="#00d2c3"/>
          <rect y="7" width="42" height="7" fill="#ff2e88"/>
          <rect y="14" width="42" height="7" fill="#ffd91a"/>
          <rect y="21" width="42" height="7" fill="#8f44fd"/>
          <rect y="28" width="42" height="7" fill="#7be02b"/>
          <rect y="35" width="42" height="7" fill="#ff7315"/>
        </pattern>
        <!-- Crazy reverse diagonal stripe pattern for right overall leg -->
        <pattern id="crazyStripesDiag2" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <rect y="0" width="42" height="7" fill="#ffd91a"/>
          <rect y="7" width="42" height="7" fill="#8f44fd"/>
          <rect y="14" width="42" height="7" fill="#ff7315"/>
          <rect y="21" width="42" height="7" fill="#00d2c3"/>
          <rect y="28" width="42" height="7" fill="#ff2e88"/>
          <rect y="35" width="42" height="7" fill="#7be02b"/>
        </pattern>
        <!-- Sleeve polka-stripe madness -->
        <pattern id="crazySleeveStripes" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <rect y="0" width="24" height="6" fill="#ff54a6"/>
          <rect y="6" width="24" height="6" fill="#35e0d0"/>
          <rect y="12" width="24" height="6" fill="#ffe033"/>
          <rect y="18" width="24" height="6" fill="#9d5cff"/>
        </pattern>
      </defs>

      <!-- Floor shadow -->
      <ellipse cx="118" cy="308" rx="54" ry="10" fill="rgba(36,25,20,0.22)"/>

      <!-- Left Arm (behind/side, hand on hip or gesturing) -->
      <g class="marta-arm-left">
        <path d="M84 32 C54 46 42 84 58 114 C65 124 80 120 80 106 C74 88 78 66 90 50 Z"
          fill="url(#crazySleeveStripes)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
        <circle cx="67" cy="115" r="11" fill="#f5c6a8" stroke="#241914" stroke-width="3"/>
      </g>

      <!-- LONG CRAZY STRIPED OVERALL — LEGS (full length down to ankles!) -->
      <g class="marta-overall-legs">
        <!-- Left Long Leg -->
        <path d="M82 152 L117 152 L112 282 L74 282 Z"
          fill="url(#crazyStripesDiag)" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Right Long Leg -->
        <path d="M119 152 L154 152 L162 282 L124 282 Z"
          fill="url(#crazyStripesDiag2)" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Quirky turned-up colorful cuffs -->
        <rect x="72" y="274" width="42" height="13" rx="4" fill="#ff2e88" stroke="#241914" stroke-width="3"/>
        <rect x="122" y="274" width="42" height="13" rx="4" fill="#00d2c3" stroke="#241914" stroke-width="3"/>
        <!-- Quirky mismatch knee patch -->
        <rect x="81" y="206" width="24" height="22" rx="5" fill="#ffd91a" stroke="#241914" stroke-width="2.6" transform="rotate(-6 93 217)"/>
        <path d="M86 212 L100 222 M100 212 L86 222" stroke="#ff2e88" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Funky colorful sneakers -->
        <g>
          <path d="M68 287 L108 287 C114 294 114 304 102 305 L66 305 C58 305 58 294 68 287 Z"
            fill="#8f44fd" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M64 301 L109 301" stroke="#fffdf7" stroke-width="4" stroke-linecap="round"/>
          <path d="M128 287 L168 287 C178 294 178 305 170 305 L134 305 C122 304 122 294 128 287 Z"
            fill="#ff7315" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M126 301 L172 301" stroke="#fffdf7" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>

      <!-- LONG CRAZY STRIPED OVERALL — TORSO & BIB -->
      <g class="marta-overall-torso">
        <!-- Wild undershirt under overall straps -->
        <path d="M82 26 C92 14 144 14 154 26 L160 156 L76 156 Z"
          fill="url(#crazyStripesH)" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Overall Bib front panel -->
        <path d="M88 48 L148 48 L156 158 L80 158 Z"
          fill="url(#crazyStripesH)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Bright neon overall shoulder straps -->
        <rect x="90" y="18" width="15" height="36" rx="4" fill="#ff2e88" stroke="#241914" stroke-width="3"/>
        <rect x="131" y="18" width="15" height="36" rx="4" fill="#00d2c3" stroke="#241914" stroke-width="3"/>
        <!-- Oversized goofy contrasting buttons -->
        <circle cx="97.5" cy="52" r="6.5" fill="#ffd91a" stroke="#241914" stroke-width="2.6"/>
        <circle cx="138.5" cy="52" r="6.5" fill="#ff7315" stroke="#241914" stroke-width="2.6"/>
        <!-- Quirky polka-dot chest pocket with art paintbrushes poking out! -->
        <g>
          <path d="M107 62 L102 44" stroke="#7c4f28" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M102 44 L99 36 L105 38 Z" fill="#ff2e88" stroke="#241914" stroke-width="1.6"/>
          <path d="M117 62 L120 42" stroke="#3a7bd5" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M120 42 L118 33 L124 36 Z" fill="#7be02b" stroke="#241914" stroke-width="1.6"/>
          <path d="M98 62 L138 62 L135 94 C135 100 101 100 101 94 Z"
            fill="#8f44fd" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="109" cy="74" r="3.5" fill="#ffd91a"/>
          <circle cx="126" cy="73" r="3.5" fill="#00d2c3"/>
          <circle cx="118" cy="86" r="4" fill="#ff2e88"/>
        </g>
        <!-- Wild colorful belt / waist band + paint splatters -->
        <rect x="78" y="142" width="80" height="14" rx="4" fill="#ffd91a" stroke="#241914" stroke-width="3"/>
        <rect x="110" y="139" width="16" height="20" rx="3" fill="#ff2e88" stroke="#241914" stroke-width="2.6"/>
        <!-- Colorful art paint splatters on overall -->
        <circle cx="94" cy="126" r="4.5" fill="#fffdf7" stroke="#241914" stroke-width="1.4"/>
        <circle cx="141" cy="118" r="5" fill="#7be02b" stroke="#241914" stroke-width="1.4"/>
        <circle cx="144" cy="180" r="4" fill="#ff2e88" stroke="#241914" stroke-width="1.4"/>
      </g>
    </svg>
  `;
}

/**
 * Articulated Right Arm + BIG PAPER ROLL rendered in a top SVG layer strictly ABOVE Marťa's head.
 */
function createMartaRollOverlaySvg() {
  return `
    <svg viewBox="0 0 260 320" class="cls-marta-roll-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="marta-arm-right-pivot">
        <path d="M148 34 C174 48 188 76 184 102 C180 114 166 112 162 98 C160 80 152 64 142 52 Z"
          fill="url(#crazySleeveStripes)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Big Paper Roll (hidden until Marťa pulls it out!) -->
        <g class="marta-paper-roll">
          <g transform="translate(174, 96) rotate(-54)">
            <rect x="-14" y="-128" width="28" height="148" rx="7" fill="#fffaf0" stroke="#241914" stroke-width="3.4"/>
            <rect x="4" y="-126" width="8" height="144" rx="3" fill="#e6dcc6" opacity="0.75"/>
            <ellipse cx="0" cy="-126" rx="14" ry="7.5" fill="#f3ebd8" stroke="#241914" stroke-width="3"/>
            <path d="M-7 -126 C-7 -129 6 -129 6 -125 C6 -122 -4 -122 -3 -125" fill="none" stroke="#6b5c4d" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="0" cy="19" rx="14" ry="6.5" fill="#ebe0c9" stroke="#241914" stroke-width="2.8"/>
            <rect x="-15" y="-56" width="30" height="8" rx="3" fill="#e63946" stroke="#241914" stroke-width="2.4"/>
            <line x1="-5" y1="-118" x2="-5" y2="12" stroke="#c9bca4" stroke-width="2" stroke-dasharray="6 4"/>
          </g>
        </g>
        <!-- Right Hand gripping roll -->
        <circle cx="174" cy="102" r="12" fill="#f5c6a8" stroke="#241914" stroke-width="3"/>
      </g>
    </svg>
  `;
}

/**
 * Illustrated Warm Art & English Classroom Backdrop SVG.
 */
function createClassroomBackdropSvg() {
  return `
    <svg viewBox="0 0 1100 620" preserveAspectRatio="xMidYMid slice" class="cls-bg-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fdf4dc"/>
          <stop offset="100%" stop-color="#f2dfb8"/>
        </linearGradient>
        <linearGradient id="boardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c5e47"/>
          <stop offset="100%" stop-color="#1e4433"/>
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d29c64"/>
          <stop offset="100%" stop-color="#a86f3c"/>
        </linearGradient>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9fe0ff"/>
          <stop offset="100%" stop-color="#e3f7ff"/>
        </linearGradient>
      </defs>

      <!-- Classroom Wall -->
      <rect width="1100" height="445" fill="url(#wallGrad)"/>

      <!-- Lower Wooden Wainscoting -->
      <rect y="355" width="1100" height="90" fill="#d9b482" stroke="#241914" stroke-width="3"/>
      <g stroke="#b38954" stroke-width="2" opacity="0.55">
        <line x1="80" y1="357" x2="80" y2="443"/><line x1="160" y1="357" x2="160" y2="443"/>
        <line x1="240" y1="357" x2="240" y2="443"/><line x1="320" y1="357" x2="320" y2="443"/>
        <line x1="400" y1="357" x2="400" y2="443"/><line x1="480" y1="357" x2="480" y2="443"/>
        <line x1="560" y1="357" x2="560" y2="443"/><line x1="640" y1="357" x2="640" y2="443"/>
        <line x1="720" y1="357" x2="720" y2="443"/><line x1="800" y1="357" x2="800" y2="443"/>
        <line x1="880" y1="357" x2="880" y2="443"/><line x1="960" y1="357" x2="960" y2="443"/>
        <line x1="1040" y1="357" x2="1040" y2="443"/>
      </g>

      <!-- Warm Wooden Classroom Floor -->
      <rect y="443" width="1100" height="177" fill="url(#floorGrad)" stroke="#241914" stroke-width="3.2"/>
      <g stroke="#8e5a2d" stroke-width="2" opacity="0.45">
        <line x1="0" y1="485" x2="1100" y2="485"/>
        <line x1="0" y1="530" x2="1100" y2="530"/>
        <line x1="0" y1="578" x2="1100" y2="578"/>
        <line x1="180" y1="444" x2="120" y2="620"/>
        <line x1="410" y1="444" x2="380" y2="620"/>
        <line x1="660" y1="444" x2="690" y2="620"/>
        <line x1="900" y1="444" x2="960" y2="620"/>
      </g>

      <!-- Sunlit Window on Left -->
      <g>
        <rect x="42" y="76" width="166" height="224" rx="10" fill="url(#skyGrad)" stroke="#241914" stroke-width="3.6"/>
        <!-- Fluffy clouds -->
        <ellipse cx="95" cy="138" rx="28" ry="14" fill="#fff" opacity="0.9"/>
        <ellipse cx="115" cy="132" rx="20" ry="12" fill="#fff" opacity="0.9"/>
        <ellipse cx="165" cy="175" rx="22" ry="10" fill="#fff" opacity="0.85"/>
        <!-- Window Mullions -->
        <line x1="125" y1="76" x2="125" y2="300" stroke="#7c4f28" stroke-width="8"/>
        <line x1="42" y1="188" x2="208" y2="188" stroke="#7c4f28" stroke-width="8"/>
        <rect x="42" y="76" width="166" height="224" rx="10" fill="none" stroke="#7c4f28" stroke-width="10"/>
        <rect x="42" y="76" width="166" height="224" rx="10" fill="none" stroke="#241914" stroke-width="3.2"/>
        <!-- Window sill + cute potted plant -->
        <rect x="30" y="296" width="190" height="16" rx="5" fill="#9a6434" stroke="#241914" stroke-width="3"/>
        <path d="M68 296 L74 268 L98 268 L104 296 Z" fill="#d96b43" stroke="#241914" stroke-width="2.6"/>
        <ellipse cx="86" cy="257" rx="14" ry="18" fill="#4aa35a" stroke="#241914" stroke-width="2.5"/>
        <ellipse cx="73" cy="262" rx="10" ry="12" fill="#5ec26e" stroke="#241914" stroke-width="2.3" transform="rotate(-24 73 262)"/>
        <ellipse cx="99" cy="262" rx="10" ry="12" fill="#5ec26e" stroke="#241914" stroke-width="2.3" transform="rotate(24 99 262)"/>
      </g>

      <!-- Big Green School Chalkboard (Center) -->
      <g>
        <rect x="260" y="84" width="540" height="236" rx="12" fill="#8f5b2e" stroke="#241914" stroke-width="4"/>
        <rect x="274" y="98" width="512" height="208" rx="6" fill="url(#boardGrad)" stroke="#241914" stroke-width="2.6"/>
        <!-- Chalk dust smudges -->
        <ellipse cx="420" cy="185" rx="95" ry="38" fill="#fff" opacity="0.04"/>
        <ellipse cx="640" cy="215" rx="85" ry="32" fill="#fff" opacity="0.04"/>
        <!-- Chalkboard Text & Cute Art+English Doodles -->
        <text x="530" y="142" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="30" font-weight="800" fill="#f7f5e8" opacity="0.92" letter-spacing="1.5">ART &amp; ENGLISH</text>
        <line x1="398" y1="152" x2="662" y2="152" stroke="#ffe680" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 6" opacity="0.85"/>
        <text x="348" y="196" font-family="'Baloo 2', sans-serif" font-size="22" font-weight="700" fill="#bce8ff" opacity="0.82">A  B  C</text>
        <text x="635" y="196" font-family="'Baloo 2', sans-serif" font-size="20" font-weight="700" fill="#ffd6a5" opacity="0.82">HELLO!</text>
        <!-- Tiny chalk artist palette doodle -->
        <path d="M492 222 C492 204 532 200 546 216 C556 228 542 248 522 246 C514 245 516 236 508 235 C498 234 492 230 492 222 Z"
          fill="none" stroke="#f7f5e8" stroke-width="2.6" opacity="0.72"/>
        <circle cx="508" cy="218" r="3.5" fill="#ff7c9c" opacity="0.85"/>
        <circle cx="522" cy="214" r="3.5" fill="#ffe66d" opacity="0.85"/>
        <circle cx="534" cy="222" r="3.5" fill="#6ce5d8" opacity="0.85"/>
        <!-- Chalk tray + chalk pieces + sponge -->
        <rect x="252" y="314" width="556" height="16" rx="5" fill="#7a4c25" stroke="#241914" stroke-width="3"/>
        <rect x="330" y="308" width="32" height="7" rx="2" fill="#fffdf7" stroke="#241914" stroke-width="1.8"/>
        <rect x="370" y="308" width="24" height="7" rx="2" fill="#ffe680" stroke="#241914" stroke-width="1.8"/>
        <rect x="690" y="301" width="44" height="14" rx="4" fill="#e9b949" stroke="#241914" stroke-width="2.2"/>
      </g>

      <!-- Wall Clock & Fun Art Posters on Right -->
      <g>
        <!-- Wall clock -->
        <circle cx="885" cy="116" r="34" fill="#fffdf7" stroke="#241914" stroke-width="3.4"/>
        <circle cx="885" cy="116" r="28" fill="none" stroke="#d99f5b" stroke-width="2"/>
        <line x1="885" y1="116" x2="885" y2="96" stroke="#241914" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="885" y1="116" x2="900" y2="122" stroke="#e63946" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="885" cy="116" r="3.5" fill="#241914"/>

        <!-- Kid art poster pinned on right wall -->
        <g transform="rotate(3 985 210)">
          <rect x="932" y="156" width="112" height="132" rx="6" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
          <!-- Rainbow doodle on poster -->
          <path d="M950 236 A38 38 0 0 1 1026 236" fill="none" stroke="#ff4d6d" stroke-width="7"/>
          <path d="M957 236 A31 31 0 0 1 1019 236" fill="none" stroke="#ffd166" stroke-width="7"/>
          <path d="M964 236 A24 24 0 0 1 1012 236" fill="none" stroke="#06d6a0" stroke-width="7"/>
          <circle cx="988" cy="166" r="4.5" fill="#e63946" stroke="#241914" stroke-width="2"/>
          <text x="988" y="268" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="14" font-weight="800" fill="#241914">GALLERY</text>
        </g>
      </g>

      <!-- Colorful Classroom Bunting Flags across top -->
      <path d="M0 24 Q275 72 550 24 Q825 72 1100 24" fill="none" stroke="#241914" stroke-width="2.6"/>
      <g stroke="#241914" stroke-width="2.4" stroke-linejoin="round">
        <polygon points="65,36 98,42 78,72" fill="#ff4d6d"/>
        <polygon points="150,48 184,52 164,84" fill="#ffd166"/>
        <polygon points="240,54 274,54 257,88" fill="#06d6a0"/>
        <polygon points="330,52 364,48 350,82" fill="#4cc9f0"/>
        <polygon points="420,42 452,36 440,70" fill="#9b5de5"/>
        <polygon points="645,36 678,42 658,72" fill="#ff9f1c"/>
        <polygon points="735,48 768,52 748,84" fill="#ff4d6d"/>
        <polygon points="825,54 859,54 842,88" fill="#ffd166"/>
        <polygon points="915,52 949,48 935,82" fill="#06d6a0"/>
        <polygon points="1005,42 1037,36 1025,70" fill="#4cc9f0"/>
      </g>

      <!-- Teacher's Art Desk on Far Left -->
      <g>
        <rect x="26" y="394" width="164" height="18" rx="5" fill="#a86d3b" stroke="#241914" stroke-width="3.2"/>
        <rect x="38" y="412" width="140" height="72" rx="4" fill="#8b5528" stroke="#241914" stroke-width="3.2"/>
        <!-- Jar of paintbrushes & pencils -->
        <rect x="54" y="362" width="26" height="32" rx="5" fill="#70d6ff" stroke="#241914" stroke-width="2.6"/>
        <line x1="61" y1="362" x2="55" y2="338" stroke="#ff4d6d" stroke-width="4" stroke-linecap="round"/>
        <line x1="68" y1="362" x2="70" y2="334" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>
        <line x1="74" y1="362" x2="82" y2="340" stroke="#06d6a0" stroke-width="4" stroke-linecap="round"/>
        <!-- Red apple on desk -->
        <circle cx="152" cy="382" r="12" fill="#e63946" stroke="#241914" stroke-width="2.5"/>
        <path d="M152 370 Q156 362 162 365" fill="none" stroke="#3b7a3b" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Subtle Student Desks in Background Right -->
      <g opacity="0.92">
        <rect x="652" y="408" width="120" height="14" rx="4" fill="#c48b53" stroke="#241914" stroke-width="2.8"/>
        <line x1="668" y1="422" x2="668" y2="472" stroke="#4a403a" stroke-width="5"/>
        <line x1="756" y1="422" x2="756" y2="472" stroke="#4a403a" stroke-width="5"/>

        <rect x="794" y="408" width="120" height="14" rx="4" fill="#c48b53" stroke="#241914" stroke-width="2.8"/>
        <line x1="810" y1="422" x2="810" y2="472" stroke="#4a403a" stroke-width="5"/>
        <line x1="898" y1="422" x2="898" y2="472" stroke="#4a403a" stroke-width="5"/>

        <rect x="936" y="408" width="120" height="14" rx="4" fill="#c48b53" stroke="#241914" stroke-width="2.8"/>
        <line x1="952" y1="422" x2="952" y2="472" stroke="#4a403a" stroke-width="5"/>
        <line x1="1040" y1="422" x2="1040" y2="472" stroke="#4a403a" stroke-width="5"/>
      </g>
    </svg>
  `;
}

export function renderStage4Classroom(container, stageConfig) {
  const {
    martaPhoto = 'assets/marta-head.png',
    muletPhoto = 'assets/mulet.jpg',
    photopeaPhoto = 'assets/photopea.jpg',
  } = stageConfig;

  let isDestroyed = false;
  let isRunning = false;
  const timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(() => {
      if (!isDestroyed) fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
  }

  container.innerHTML = `
    <section class="cls-page" data-state="idle">
      <h1 class="sr-only">${stageConfig.title}</h1>

      <div id="cls-stage" class="cls-stage">
        <!-- Illustrated Classroom Background -->
        ${createClassroomBackdropSvg()}

        <!-- Dramatic Rage Vignette Overlay (for finale) -->
        <div id="cls-rage-overlay" class="cls-rage-overlay" aria-hidden="true"></div>

        <!-- Awkward Silence Indicator ("...") -->
        <div id="cls-silence-dots" class="cls-silence-dots" hidden aria-hidden="true">
          <span>.</span><span>.</span><span>.</span>
        </div>

        <!-- Presented Artwork Showcase Frame (Upper Center) -->
        <div id="cls-artwork-showcase" class="cls-artwork-showcase" hidden aria-live="polite">
          <div id="cls-artwork-inner" class="cls-artwork-inner"></div>
        </div>

        <!-- Comic BONK Impact FX ("PRÁSK! 💥") -->
        <div id="cls-bonk-fx" class="cls-bonk-fx" hidden aria-hidden="true">
          <span class="cls-bonk-word">PRÁSK!</span>
          <span class="cls-bonk-burst">💥</span>
        </div>

        <!-- Teacher Marťa Speech Bubble -->
        <div id="cls-marta-bubble" class="cls-bubble cls-bubble--marta" hidden role="status" aria-live="polite">
          <span id="cls-marta-bubble-text"></span>
        </div>

        <!-- Presenting Student Speech Bubble -->
        <div id="cls-student-bubble" class="cls-bubble cls-bubble--student" hidden role="status" aria-live="polite">
          <span id="cls-student-bubble-text"></span>
        </div>

        <!-- Permanent Bold Finale Scream Banner -->
        <div id="cls-finale-banner" class="cls-finale-banner" hidden role="alert" aria-live="assertive">
          JÁ VÁS TOU PHOTOPEA PŘETÁHNU AŽ ZČERNÁTE!
        </div>

        <!-- Actors Floor Layer -->
        <div class="cls-actors">
          <!-- TEACHER MARŤA (Left-Center, Tall) -->
          <div id="cls-marta" class="cls-marta">
            <div class="cls-marta-rage-vein" aria-hidden="true">💢</div>
            <div class="cls-marta-sigh-puff" aria-hidden="true">💨</div>
            <div class="cls-marta-head-wrap">
              <img
                src="${martaPhoto}"
                alt="Učitelka Marťa"
                class="cls-marta-head-img"
                draggable="false"
              />
              <div class="cls-marta-mouth-cavity" aria-hidden="true">
                <div class="cls-marta-teeth"></div>
                <div class="cls-marta-tongue"></div>
              </div>
              <img
                src="${martaPhoto}"
                alt=""
                aria-hidden="true"
                class="cls-marta-jaw-img"
                draggable="false"
              />
            </div>
            ${createMartaBodySvg()}
            ${createMartaRollOverlaySvg()}
          </div>

          <!-- STUDENT 1 (Unicorn Horn Sculpture) -->
          <div id="cls-st1" class="cls-student cls-student--1" data-pos="seat">
            <div class="cls-st-prop cls-st-prop--sculpture" hidden aria-hidden="true">
              ${createSculptureSvg('cls-hand-sculpture-svg')}
            </div>
            ${createStudentSvg({
              id: 'st1',
              shirt: '#4ea8de',
              shirtAccent: '#90e0ef',
              pants: '#3d405b',
              hairColor: '#8d5524',
              hairStyle: 'curly',
            })}
          </div>

          <!-- STUDENT 2 (Jarmil — Mulet Photo) -->
          <div id="cls-st2" class="cls-student cls-student--2" data-pos="seat">
            <div class="cls-st-prop cls-st-prop--photo" hidden aria-hidden="true">
              <img src="${muletPhoto}" alt="Fotka Marti s muletem" class="cls-hand-photo" draggable="false" />
            </div>
            ${createStudentSvg({
              id: 'st2',
              shirt: '#52b788',
              shirtAccent: '#d8f3dc',
              pants: '#4a4e69',
              hairColor: '#c68642',
              hairStyle: 'parted',
              hasGlasses: true,
            })}
          </div>

          <!-- STUDENT 3 (Kréťa — Photopea Photo) -->
          <div id="cls-st3" class="cls-student cls-student--3" data-pos="seat">
            <div class="cls-st-prop cls-st-prop--photo" hidden aria-hidden="true">
              <img src="${photopeaPhoto}" alt="Fotka hrášku" class="cls-hand-photo" draggable="false" />
            </div>
            ${createStudentSvg({
              id: 'st3',
              shirt: '#f77f00',
              shirtAccent: '#fff3b0',
              pants: '#2b2d42',
              hairColor: '#4a3222',
              hairStyle: 'spiky',
              hasCap: true,
            })}
          </div>
        </div>

        <!-- START BUTTON ONLY (No top bar, no extra buttons) -->
        <div id="cls-start-wrap" class="cls-start-wrap">
          <button id="cls-start-btn" type="button" class="cls-start-btn">
            Začít výuku
          </button>
        </div>

        <!-- REPLAY ICON BUTTON ONLY (Shown at the end) -->
        <button
          id="cls-replay-btn"
          type="button"
          class="cls-replay-btn"
          hidden
          aria-label="Spustit výuku znovu"
          title="Spustit znovu"
        >
          <svg viewBox="0 0 24 24" class="cls-replay-icon" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
        </button>
      </div>
    </section>
  `;

  // DOM References
  const pageEl = container.querySelector('.cls-page');
  const stageEl = container.querySelector('#cls-stage');
  const martaEl = container.querySelector('#cls-marta');
  const st1El = container.querySelector('#cls-st1');
  const st2El = container.querySelector('#cls-st2');
  const st3El = container.querySelector('#cls-st3');
  const st1Prop = st1El.querySelector('.cls-st-prop');
  const st2Prop = st2El.querySelector('.cls-st-prop');
  const st3Prop = st3El.querySelector('.cls-st-prop');

  const martaBubble = container.querySelector('#cls-marta-bubble');
  const martaBubbleText = container.querySelector('#cls-marta-bubble-text');
  const studentBubble = container.querySelector('#cls-student-bubble');
  const studentBubbleText = container.querySelector('#cls-student-bubble-text');
  const silenceDots = container.querySelector('#cls-silence-dots');
  const artworkShowcase = container.querySelector('#cls-artwork-showcase');
  const artworkInner = container.querySelector('#cls-artwork-inner');
  const bonkFx = container.querySelector('#cls-bonk-fx');
  const finaleBanner = container.querySelector('#cls-finale-banner');
  const startWrap = container.querySelector('#cls-start-wrap');
  const startBtn = container.querySelector('#cls-start-btn');
  const replayBtn = container.querySelector('#cls-replay-btn');

  const allStudents = [st1El, st2El, st3El];

  function stopAllTalking() {
    martaEl.classList.remove('is-talking');
    allStudents.forEach((el) => el.classList.remove('is-talking'));
  }

  function showMartaSpeech(text, tone = 'normal') {
    studentBubble.hidden = true;
    stopAllTalking();
    martaEl.classList.add('is-talking');
    martaBubble.classList.remove('is-angry', 'is-calm', 'is-pop');
    if (tone === 'angry') martaBubble.classList.add('is-angry');
    if (tone === 'calm') martaBubble.classList.add('is-calm');
    martaBubbleText.textContent = text;
    martaBubble.hidden = false;
    void martaBubble.offsetWidth;
    martaBubble.classList.add('is-pop');
  }

  function hideMartaSpeech() {
    martaBubble.hidden = true;
    martaEl.classList.remove('is-talking');
  }

  function showStudentSpeech(studentEl, text, tone = 'normal') {
    martaBubble.hidden = true;
    stopAllTalking();
    if (studentEl) studentEl.classList.add('is-talking');
    studentBubble.classList.remove('is-crying', 'is-cheeky', 'is-pop');
    if (tone === 'crying') studentBubble.classList.add('is-crying');
    if (tone === 'cheeky') studentBubble.classList.add('is-cheeky');
    studentBubbleText.textContent = text;
    studentBubble.hidden = false;
    void studentBubble.offsetWidth;
    studentBubble.classList.add('is-pop');
  }

  function hideStudentSpeech() {
    studentBubble.hidden = true;
    allStudents.forEach((el) => el.classList.remove('is-talking'));
  }

  function showArtwork(type) {
    artworkShowcase.classList.remove('is-pop');
    if (type === 'sculpture') {
      artworkInner.innerHTML = `
        <div class="cls-art-card cls-art-card--sculpture">
          ${createSculptureSvg('cls-showcase-sculpture-svg')}
        </div>
      `;
    } else if (type === 'mulet') {
      artworkInner.innerHTML = `
        <div class="cls-art-card cls-art-card--photo">
          <img src="${muletPhoto}" alt="Marťa s knírem a muletem" class="cls-showcase-photo" draggable="false" />
        </div>
      `;
    } else if (type === 'photopea') {
      artworkInner.innerHTML = `
        <div class="cls-art-card cls-art-card--photo">
          <img src="${photopeaPhoto}" alt="Fotka hrášku" class="cls-showcase-photo" draggable="false" />
        </div>
      `;
    }
    artworkShowcase.hidden = false;
    void artworkShowcase.offsetWidth;
    artworkShowcase.classList.add('is-pop');
  }

  function hideArtwork() {
    artworkShowcase.hidden = true;
    artworkShowcase.classList.remove('is-pop');
  }

  function triggerStageShake(heavy = false) {
    stageEl.classList.remove('is-shaking', 'is-shaking-heavy');
    void stageEl.offsetWidth;
    stageEl.classList.add(heavy ? 'is-shaking-heavy' : 'is-shaking');
    schedule(() => {
      stageEl.classList.remove('is-shaking', 'is-shaking-heavy');
    }, heavy ? 700 : 480);
  }

  function triggerBonkOnStudent(studentEl) {
    // Marťa swings paper roll down!
    martaEl.classList.remove('is-bonk-swing');
    void martaEl.offsetWidth;
    martaEl.classList.add('is-bonk-swing');

    schedule(() => {
      playPaperBonkSound();
      triggerStageShake(false);

      bonkFx.hidden = false;
      bonkFx.classList.remove('is-active');
      void bonkFx.offsetWidth;
      bonkFx.classList.add('is-active');

      studentEl.classList.remove('is-nervous', 'is-smug');
      studentEl.classList.add('is-bonked', 'has-bump', 'is-crying');

      schedule(() => {
        playCartoonCrySound();
      }, 280);

      schedule(() => {
        bonkFx.hidden = true;
        bonkFx.classList.remove('is-active');
        studentEl.classList.remove('is-bonked');
      }, 780);
    }, 240);

    schedule(() => {
      martaEl.classList.remove('is-bonk-swing');
    }, 820);
  }

  function resetScene() {
    clearTimers();
    stopClassroomMusic();
    isRunning = false;
    pageEl.dataset.state = 'idle';

    stageEl.classList.remove('is-shaking', 'is-shaking-heavy', 'is-rage-mode');
    martaEl.className = 'cls-marta';

    [st1El, st2El, st3El].forEach((el, idx) => {
      el.className = `cls-student cls-student--${idx + 1}`;
      el.dataset.pos = 'seat';
    });

    st1Prop.hidden = true;
    st2Prop.hidden = true;
    st3Prop.hidden = true;

    hideMartaSpeech();
    hideStudentSpeech();
    hideArtwork();
    silenceDots.hidden = true;
    bonkFx.hidden = true;
    bonkFx.classList.remove('is-active');
    finaleBanner.hidden = true;
    finaleBanner.classList.remove('is-visible');

    replayBtn.hidden = true;
    startWrap.hidden = false;
  }

  function runLesson() {
    if (isRunning) return;
    resetScene();
    isRunning = true;
    pageEl.dataset.state = 'playing';
    startWrap.hidden = true;

    // Unlock Web Audio and start quiet funny classroom background music
    getAudioContext();
    startClassroomMusic();

    // Timeline cursor `t` (ms) — speech durations sped up by 15% (0.85x) for brisk pacing
    let t = 250;
    const at = (fn, delayAfter = 0) => {
      schedule(fn, t);
      t += delayAfter;
    };

    // 1. Marťa opens the class
    at(() => {
      showMartaSpeech('„Tak děti, doneste mi ukázat vaše umělecká díla.“');
    }, 3825);

    // 2. Awkward silence in classroom
    at(() => {
      hideMartaSpeech();
      silenceDots.hidden = false;
      st1El.classList.add('is-nervous');
      st2El.classList.add('is-nervous');
      st3El.classList.add('is-nervous');
      playAwkwardCricketSound();
    }, 2800);

    // 3. Marťa pulls out the big paper roll & threatens
    at(() => {
      silenceDots.hidden = true;
      martaEl.classList.add('has-roll', 'is-threatening', 'is-angry');
      playPaperRollPullSound();
      showMartaSpeech('„Kamán čildren! Nebo vás mám zase zmlátit?“', 'angry');
    }, 4080);

    // 4. Short beat, then Student 1 gets up and walks slowly forward with sculpture
    at(() => {
      martaEl.classList.remove('is-threatening', 'is-angry');
      hideMartaSpeech();
    }, 900);

    at(() => {
      st1El.dataset.pos = 'present';
      st1El.classList.add('is-walking');
      st1Prop.hidden = false;
    }, 2100);

    at(() => {
      st1El.classList.remove('is-walking');
      showArtwork('sculpture');
    }, 2200);

    // 5. Marťa shouts "Co to jako je?!" and BONKS Student 1 with paper roll!
    at(() => {
      martaEl.classList.add('is-angry');
      showMartaSpeech('„Co to jako je?!“', 'angry');
      triggerBonkOnStudent(st1El);
    }, 2380);

    // 6. Student 1 cries with a bump: "T-to je roh jednorožce…"
    at(() => {
      martaEl.classList.remove('is-angry');
      showStudentSpeech(st1El, '„T-to je roh jednorožce…“', 'crying');
    }, 3740);

    // 7. Marťa: "Roh? Ty půjdeš do rohu neřáde!"
    at(() => {
      martaEl.classList.add('is-angry');
      showMartaSpeech('„Roh? Ty půjdeš do rohu neřáde!“', 'angry');
    }, 3485);

    // 8. Marťa: "Kdes proboha viděl takovej roh?"
    at(() => {
      martaEl.classList.remove('is-angry');
      showMartaSpeech('„Kdes proboha viděl takovej roh?“');
    }, 3655);

    // 9. Student 1: "U maminky v ložnici."
    at(() => {
      playCartoonCrySound();
      showStudentSpeech(st1El, '„U maminky v ložnici.“', 'crying');
    }, 3740);

    // 9. Marťa sighs and calms down: "No nic, pojďte další."
    at(() => {
      hideStudentSpeech();
      hideArtwork();
      martaEl.classList.add('is-sighing');
      playTeacherSighSound();
      // Student 1 shuffles off to the side crying
      st1Prop.hidden = true;
      st1El.dataset.pos = 'cry-back';
    }, 1100);

    at(() => {
      martaEl.classList.remove('is-sighing');
      showMartaSpeech('„No nic, pojďte další.“', 'calm');
    }, 3400);

    // 10. Student 3 pushes Student 2 (Jarmil) forward
    at(() => {
      hideMartaSpeech();
      st3El.classList.remove('is-nervous');
      st3El.classList.add('is-smug', 'is-pushing');
      st2El.classList.add('is-pushed');
    }, 1050);

    at(() => {
      st3El.classList.remove('is-pushing');
      st2El.classList.remove('is-pushed');
      st2El.dataset.pos = 'present';
      st2El.classList.add('is-walking');
      st2Prop.hidden = false;
    }, 2100);

    // Jarmil presents the framed photo of Marťa with mustache & mullet
    at(() => {
      st2El.classList.remove('is-walking');
      showArtwork('mulet');
    }, 2600);

    // 11. Marťa: "Jarmile! To snad nemyslíš vážně?!" -> BONK! -> Jarmil gets bump, cries & rolls away!
    at(() => {
      martaEl.classList.add('is-angry');
      showMartaSpeech('„Jarmile! To snad nemyslíš vážně?!“', 'angry');
    }, 2210);

    at(() => {
      martaEl.classList.remove('is-talking');
      triggerBonkOnStudent(st2El);
    }, 1500);

    at(() => {
      hideArtwork();
      st2Prop.hidden = true;
      st2El.dataset.pos = 'roll-away';
      st2El.classList.add('is-rolling-away');
      playRollAwaySound();
    }, 2600);

    // 12. Marťa calls Kréťa
    at(() => {
      martaEl.classList.remove('is-angry');
      st2El.classList.remove('is-rolling-away');
      showMartaSpeech('„Tak ukaž Kréťo, co sis připravil.“', 'calm');
    }, 3570);

    // 13. Kréťa quietly walks forward and shows the pea photo
    at(() => {
      hideMartaSpeech();
      st3El.classList.remove('is-smug');
      st3El.dataset.pos = 'present';
      st3El.classList.add('is-walking');
      st3Prop.hidden = false;
    }, 2000);

    at(() => {
      st3El.classList.remove('is-walking');
      showArtwork('photopea');
    }, 2500);

    // 14. Full Marťa & Kréťa dialogue with 15% faster text transitions
    at(() => {
      showMartaSpeech('„Kréťo, ale vždyť to není žádný umělecký dílo.“');
    }, 3995);

    at(() => {
      showMartaSpeech('„Vždyť to je fotka hrášku!“', 'angry');
    }, 3485);

    at(() => {
      st3El.classList.add('is-smug');
      showStudentSpeech(st3El, '„No jo, ale upravil jsem ji na počítači. Takže je to umění!“', 'cheeky');
    }, 4505);

    at(() => {
      martaEl.classList.add('is-sighing');
      playTeacherSighSound();
      showMartaSpeech('„Achjo děcka, co mám s váma sakra dělat?“', 'calm');
    }, 3995);

    at(() => {
      martaEl.classList.remove('is-sighing');
      showStudentSpeech(st3El, '„Pančelko a nechcete nám aspoň říct jak se to řekne anglicky?“');
    }, 4505);

    at(() => {
      showMartaSpeech('„Co? Fotka hrášku? Tak si to vygoogli, ne?“');
    }, 3995);

    at(() => {
      showStudentSpeech(st3El, '„Však nemám používat mobil, ne?“', 'cheeky');
    }, 3655);

    at(() => {
      showMartaSpeech('„Okej, tak koukej... Řekne se to PHOTO PEA.“', 'calm');
    }, 4335);

    at(() => {
      st3El.classList.add('is-smug');
      showStudentSpeech(st3El, '„Photo PEE? Haha, to jakože ta fotka čůrá?“', 'cheeky');
    }, 4420);

    // 15. Marťa snaps: "A dost!"
    at(() => {
      stopClassroomMusic();
      hideStudentSpeech();
      hideArtwork();
      st3Prop.hidden = true;
      st3El.classList.remove('is-smug');
      st3El.classList.add('is-nervous');
      martaEl.classList.add('is-angry', 'is-furious');
      stageEl.classList.add('is-rage-mode');
      playTeacherRageSound();
      triggerStageShake(false);
      showMartaSpeech('„A dost!“', 'angry');
    }, 2380);

    // 15b. Marťa bonks the last student (Kréťa) with the paper roll!
    at(() => {
      hideMartaSpeech();
      triggerBonkOnStudent(st3El);
    }, 1250);

    // 16. FINALE — Permanent bold shout + all 3 students quietly crying on the floor + replay icon!
    at(() => {
      playTeacherRageSound();
      triggerStageShake(true);

      martaEl.classList.add('is-talking');
      schedule(() => {
        martaEl.classList.remove('is-talking');
      }, 3200);

      finaleBanner.hidden = false;
      void finaleBanner.offsetWidth;
      finaleBanner.classList.add('is-visible');

      // All 3 students drop to the floor crying quietly
      [st1El, st2El, st3El].forEach((el) => {
        el.classList.remove('is-nervous', 'is-smug', 'is-walking', 'is-rolling-away', 'is-bonked');
        el.classList.add('is-crying', 'is-floor-crying', 'has-bump');
        el.dataset.pos = 'floor-cry';
      });

      schedule(() => {
        playCartoonCrySound();
      }, 450);

      pageEl.dataset.state = 'done';
      isRunning = false;

      schedule(() => {
        replayBtn.hidden = false;
      }, 950);
    }, 0);
  }

  startBtn.addEventListener('click', runLesson);
  replayBtn.addEventListener('click', runLesson);

  return () => {
    isDestroyed = true;
    clearTimers();
    stopClassroomMusic();
  };
}
