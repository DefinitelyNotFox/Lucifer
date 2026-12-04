import {
  getAudioContext,
  playWrongSound,
  playLockOpenSound,
  playGateCreakSound,
  playEnvelopeOpenSound,
  playPandaPopSound,
  playChurchBellSound,
  playPandaRoarSound,
  playPriestScreamSound,
  playKungFuKickSound,
  playPandaVictorySound,
  playPandaSleepSighSound,
  startPandaZenMusic,
  stopPandaZenMusic,
} from './sound.js';

const WRONG_QUIPS = ['Tůdle nůdle!'];

const PRIEST_1_SCREAMS = [
  'ÁÁÁÁÁÁ!!',
  'POMOOOC!!',
  'PANEBOŽE!!',
  'NEBIJ NÁS!!',
  'SVATÝ PETŘE!!',
  'UTÍKEJ!!',
];

const PRIEST_2_SCREAMS = [
  'JEŽÍŠIMARJA!!',
  'ÁÁÁÁÁ!!',
  'TO JE ĎÁBEL!!',
  'OTČE NÁŠ!!',
  'SVATÁ MARIE!!',
  'MAMIČKOOO!!',
];

const PANDA_CHASE_SHOUTS = [
  'ČERNOPRDELÁCI!',
  'POČKEJTE!!',
  'JÁ VÁM DÁM!!',
  'NEUTEČETE!!',
];

function normalizePassword(input) {
  return String(input || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function buildPriestSvg(variant) {
  const p = `priest${variant}`;
  const isFirst = variant === 1;
  return `
    <svg class="priest-svg" viewBox="0 0 124 196" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${p}Robe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#32343d"/>
          <stop offset="48%" stop-color="#191a20"/>
          <stop offset="100%" stop-color="#0b0c10"/>
        </linearGradient>
        <radialGradient id="${p}Skin" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#ffe0c8"/>
          <stop offset="78%" stop-color="#f2bfa0"/>
          <stop offset="100%" stop-color="#dca07f"/>
        </radialGradient>
        <linearGradient id="${p}Bible" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#5e231c"/>
          <stop offset="100%" stop-color="#2b0e0b"/>
        </linearGradient>
        <linearGradient id="${p}Gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe89c"/>
          <stop offset="100%" stop-color="#c48a20"/>
        </linearGradient>
      </defs>

      <!-- Ground shadow -->
      <ellipse cx="60" cy="186" rx="34" ry="7" fill="rgba(12, 10, 8, 0.34)"/>

      <!-- Back leg & black shoe -->
      <g class="priest-leg priest-leg--back">
        <path d="M50 154 L44 178" stroke="#18181d" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="47" cy="181" rx="13" ry="6.5" fill="#141418" stroke="#000" stroke-width="2.2"/>
      </g>

      <!-- Front leg & black shoe -->
      <g class="priest-leg priest-leg--front">
        <path d="M70 154 L76 178" stroke="#1d1e24" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="80" cy="181" rx="13" ry="6.5" fill="#18181d" stroke="#000" stroke-width="2.2"/>
      </g>

      <!-- Back arm -->
      <g class="priest-arm priest-arm--back">
        <path d="M44 74 C28 84 22 104 28 118 C32 124 41 122 44 114 C46 102 48 88 52 78 Z" fill="url(#${p}Robe)" stroke="#08080a" stroke-width="2.5"/>
        <circle cx="32" cy="119" r="7" fill="url(#${p}Skin)" stroke="#4c2c1b" stroke-width="2"/>
      </g>

      <!-- Black Catholic Cassock Robe (černé roucho) -->
      <g class="priest-robe">
        <path d="${
          isFirst
            ? 'M42 66 C48 60 72 60 78 66 L90 164 C74 170 46 170 30 164 Z'
            : 'M38 66 C46 58 76 58 84 66 L96 164 C76 172 44 172 24 164 Z'
        }" fill="url(#${p}Robe)" stroke="#070709" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Subtle vertical robe folds -->
        <path d="M46 84 L38 160" stroke="#3c3f4a" stroke-width="1.8" opacity="0.55"/>
        <path d="M76 84 L84 160" stroke="#070709" stroke-width="2" opacity="0.55"/>
        <!-- Cassock front buttons -->
        <circle cx="62" cy="86" r="1.9" fill="#4f5360"/>
        <circle cx="62" cy="99" r="1.9" fill="#4f5360"/>
        <circle cx="62" cy="112" r="1.9" fill="#4f5360"/>
        <circle cx="62" cy="125" r="1.9" fill="#4f5360"/>
        <circle cx="62" cy="138" r="1.9" fill="#4f5360"/>
        <!-- Clerical sash/belt -->
        <path d="${isFirst ? 'M38 110 Q60 116 82 110 L83 119 Q60 125 37 119 Z' : 'M34 111 Q61 118 88 111 L89 120 Q61 127 33 120 Z'}" fill="#101116" stroke="#2c2f38" stroke-width="1.4"/>
        <!-- Crisp white Roman clerical collar (kolárek) -->
        <path d="M48 63 Q60 71 72 63 L72 72 Q60 79 48 72 Z" fill="#121318" stroke="#050507" stroke-width="2"/>
        <rect x="55" y="65" width="11" height="7" rx="1.6" fill="#ffffff" stroke="#cfd5de" stroke-width="1"/>
        <!-- Golden Cross Pendant -->
        <path d="M53 72 L61 88 L69 72" stroke="url(#${p}Gold)" stroke-width="1.6" fill="none"/>
        <path d="M61 85 V100 M55.5 90.5 H66.5" stroke="url(#${p}Gold)" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Front arm holding the Bible -->
      <g class="priest-arm priest-arm--front">
        <path d="M74 74 C88 84 94 100 88 114 C84 120 75 119 72 111 C70 100 68 88 66 78 Z" fill="url(#${p}Robe)" stroke="#08080a" stroke-width="2.5"/>
        <!-- Leather Bible with Gold Cross -->
        <g class="priest-bible" transform="translate(76, 92) rotate(-14)">
          <!-- Cream page edges -->
          <rect x="3" y="3" width="26" height="33" rx="2.5" fill="#f7ebd2" stroke="#6c5234" stroke-width="1.6"/>
          <!-- Dark cover -->
          <rect x="0" y="0" width="25" height="33" rx="3" fill="url(#${p}Bible)" stroke="#1b0806" stroke-width="2.2"/>
          <!-- Gold spine accent -->
          <line x1="4.5" y1="2" x2="4.5" y2="31" stroke="#d9a53b" stroke-width="1.3" opacity="0.8"/>
          <!-- Gold cross on Bible cover -->
          <path d="M14.5 7 V22 M9.5 12.5 H19.5" stroke="url(#${p}Gold)" stroke-width="2.6" stroke-linecap="round"/>
          <text x="14.5" y="29" text-anchor="middle" fill="#f5d982" font-family="serif" font-weight="700" font-size="5.3" letter-spacing="0.4">BIBLE</text>
        </g>
        <!-- Hand gripping Bible -->
        <circle cx="83" cy="114" r="6.8" fill="url(#${p}Skin)" stroke="#4c2c1b" stroke-width="2"/>
      </g>

      <!-- Priest Head -->
      <g class="priest-head">
        <!-- Ears -->
        <circle cx="38" cy="40" r="6" fill="url(#${p}Skin)" stroke="#4c2c1b" stroke-width="2"/>
        <circle cx="82" cy="40" r="6" fill="url(#${p}Skin)" stroke="#4c2c1b" stroke-width="2"/>
        <!-- Face shape -->
        <ellipse cx="60" cy="39" rx="${isFirst ? 21 : 23}" ry="${isFirst ? 24 : 22}" fill="url(#${p}Skin)" stroke="#4c2c1b" stroke-width="2.5"/>
        <!-- Hair / Tonsure -->
        ${
          isFirst
            ? `<path d="M39 34 C39 22 45 18 49 24 C45 27 44 33 43 38 Z" fill="#8b8e96" stroke="#3c3e45" stroke-width="1.6"/>
               <path d="M81 34 C81 22 75 18 71 24 C75 27 76 33 77 38 Z" fill="#8b8e96" stroke="#3c3e45" stroke-width="1.6"/>
               <!-- Shiny bald tonsure highlight -->
               <ellipse cx="56" cy="21" rx="7" ry="3" fill="#fff3e8" opacity="0.65"/>`
            : `<path d="M37 35 C36 20 46 13 54 16 C48 20 44 27 42 36 Z" fill="#463326" stroke="#221710" stroke-width="1.8"/>
               <path d="M83 35 C84 20 74 13 66 16 C72 20 76 27 78 36 Z" fill="#463326" stroke="#221710" stroke-width="1.8"/>
               <ellipse cx="60" cy="20" rx="6" ry="2.5" fill="#fff3e8" opacity="0.55"/>`
        }
        <!-- Nose -->
        <path d="M62 38 Q67 43 61 45" stroke="#9e6749" stroke-width="2.2" stroke-linecap="round" fill="none"/>

        <!-- CALM / SOLEMN FACE (walking to gate) -->
        <g class="priest-face-calm">
          ${
            isFirst
              ? `<circle cx="53" cy="36" r="5.5" fill="rgba(255,255,255,0.35)" stroke="#5c4620" stroke-width="1.7"/>
                 <circle cx="69" cy="36" r="5.5" fill="rgba(255,255,255,0.35)" stroke="#5c4620" stroke-width="1.7"/>
                 <line x1="58.5" y1="36" x2="63.5" y2="36" stroke="#5c4620" stroke-width="1.6"/>
                 <circle cx="54" cy="36" r="2" fill="#1e1b18"/>
                 <circle cx="70" cy="36" r="2" fill="#1e1b18"/>
                 <path d="M48 29 Q53 27 57 29" stroke="#5d5f66" stroke-width="2" stroke-linecap="round"/>
                 <path d="M65 29 Q69 27 74 29" stroke="#5d5f66" stroke-width="2" stroke-linecap="round"/>`
              : `<circle cx="53" cy="36" r="2.5" fill="#1e1b18"/>
                 <circle cx="69" cy="36" r="2.5" fill="#1e1b18"/>
                 <path d="M47 30 Q53 27 58 30" stroke="#3c281b" stroke-width="2.8" stroke-linecap="round"/>
                 <path d="M64 30 Q69 27 75 30" stroke="#3c281b" stroke-width="2.8" stroke-linecap="round"/>`
          }
          <path d="M54 51 Q61 55 68 51" stroke="#693b27" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        </g>

        <!-- PANIC / TERRIFIED FACE (spotted, chasing, flying) -->
        <g class="priest-face-panic">
          <ellipse cx="53" cy="35" rx="6" ry="7" fill="#ffffff" stroke="#1e1b18" stroke-width="2"/>
          <ellipse cx="69" cy="35" rx="6" ry="7" fill="#ffffff" stroke="#1e1b18" stroke-width="2"/>
          <circle cx="54.5" cy="36" r="2" fill="#111"/>
          <circle cx="70.5" cy="36" r="2" fill="#111"/>
          <!-- High raised panicked eyebrows -->
          <path d="M46 25 Q52 20 57 24" stroke="#2c2420" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M65 24 Q70 20 76 25" stroke="#2c2420" stroke-width="2.3" stroke-linecap="round"/>
          <!-- Wide screaming mouth -->
          <ellipse cx="61" cy="52" rx="7.5" ry="9" fill="#5e1316" stroke="#240809" stroke-width="2.2"/>
          <ellipse cx="61" cy="56" rx="4.5" ry="3.2" fill="#d95763"/>
          <!-- Panic sweat drops -->
          <path d="M35 24 C32 29 33 33 36 33 C39 33 39 29 35 24 Z" fill="#7ad7ff" stroke="#1e74a6" stroke-width="1.2"/>
          <path d="M87 22 C84 27 85 31 88 31 C91 31 91 27 87 22 Z" fill="#7ad7ff" stroke="#1e74a6" stroke-width="1.2"/>
        </g>
      </g>
    </svg>
  `;
}

function buildQuadPandaSvg() {
  return `
    <svg class="panda-quad-svg" viewBox="0 0 260 164" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="quadBelly" cx="52%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="72%" stop-color="#f2ece0"/>
          <stop offset="100%" stop-color="#d5cab7"/>
        </radialGradient>
        <linearGradient id="quadBlack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2e2c2f"/>
          <stop offset="100%" stop-color="#141316"/>
        </linearGradient>
        <linearGradient id="quadSash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d63b2d"/>
          <stop offset="100%" stop-color="#8b1811"/>
        </linearGradient>
        <linearGradient id="quadShorts" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#876143"/>
          <stop offset="100%" stop-color="#543823"/>
        </linearGradient>
      </defs>

      <!-- Ground shadow -->
      <ellipse cx="122" cy="150" rx="88" ry="11" fill="rgba(16, 12, 8, 0.34)"/>

      <!-- Far hind leg -->
      <g class="quad-leg quad-leg--bl">
        <path d="M62 92 C44 108 32 126 38 142 C44 150 62 146 68 134 L80 104 Z" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="44" cy="142" rx="15" ry="9" fill="#201f22" stroke="#111" stroke-width="2.5"/>
      </g>

      <!-- Far front leg -->
      <g class="quad-leg quad-leg--fl">
        <path d="M180 86 C198 104 214 122 206 138 C200 148 182 146 176 132 L162 100 Z" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="202" cy="138" rx="15" ry="9" fill="#201f22" stroke="#111" stroke-width="2.5"/>
      </g>

      <!-- Cute bobbing round panda tail -->
      <circle cx="38" cy="72" r="14" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>

      <!-- Horizontal round Panda torso -->
      <ellipse cx="124" cy="78" rx="82" ry="48" fill="url(#quadBelly)" stroke="#231f20" stroke-width="3"/>
      <!-- Belly underside shading -->
      <path d="M68 108 C100 124 156 124 184 106" stroke="#d5cab7" stroke-width="4" stroke-linecap="round" opacity="0.75"/>

      <!-- Patched Kung-Fu Shorts on hindquarters -->
      <path d="M44 62 C52 44 76 34 102 34 L106 120 C76 122 50 108 42 86 Z" fill="url(#quadShorts)" stroke="#2c1d11" stroke-width="3"/>
      <rect x="58" y="64" width="22" height="19" rx="3" fill="#9c7351" stroke="#472f1c" stroke-width="2" transform="rotate(-10 58 64)"/>

      <!-- Black furry shoulder band -->
      <path d="M158 34 C188 38 208 58 206 84 C204 106 184 118 164 116 C174 94 174 58 158 34 Z" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>

      <!-- Red & Gold Kung-Fu Sash around waist + streaming tails -->
      <path d="M98 31 C110 31 118 33 124 35 L126 122 C116 124 104 124 96 121 Z" fill="url(#quadSash)" stroke="#4f0d09" stroke-width="2.5"/>
      <path d="M111 33 L113 122" stroke="#f5d378" stroke-width="3" opacity="0.9"/>
      <!-- Streaming sash ribbon trailing behind -->
      <path class="quad-sash-tail" d="M98 44 Q64 26 28 36 L34 48 Q66 42 98 56 Z" fill="url(#quadSash)" stroke="#4f0d09" stroke-width="2"/>
      <circle cx="112" cy="76" r="10" fill="#f0c85f" stroke="#754c0d" stroke-width="2.2"/>
      <circle cx="112" cy="76" r="4" fill="#b82319"/>

      <!-- Near hind leg -->
      <g class="quad-leg quad-leg--br">
        <path d="M72 96 C58 114 48 134 56 146 C64 154 82 148 86 134 L94 104 Z" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="64" cy="145" rx="16" ry="9.5" fill="#232225" stroke="#111" stroke-width="2.5"/>
      </g>

      <!-- Near front leg -->
      <g class="quad-leg quad-leg--fr">
        <path d="M172 90 C186 110 198 130 190 144 C182 154 164 148 160 134 L152 100 Z" fill="url(#quadBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="184" cy="144" rx="16" ry="9.5" fill="#232225" stroke="#111" stroke-width="2.5"/>
      </g>
    </svg>
  `;
}

function buildKungFuPandaSvg() {
  return `
    <svg class="panda-kf-svg" viewBox="0 0 280 270" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="kfBelly" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="72%" stop-color="#f2ece0"/>
          <stop offset="100%" stop-color="#d8cfbe"/>
        </radialGradient>
        <linearGradient id="kfBlack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2e2c2f"/>
          <stop offset="100%" stop-color="#171618"/>
        </linearGradient>
        <linearGradient id="kfSash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d33a2c"/>
          <stop offset="100%" stop-color="#8c1a13"/>
        </linearGradient>
        <linearGradient id="kfShorts" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#856042"/>
          <stop offset="100%" stop-color="#563b26"/>
        </linearGradient>
      </defs>

      <!-- Left Arm -->
      <g class="kf-arm-left">
        <path d="M68 42 C32 54 18 96 34 128 C44 146 68 144 76 124 C84 104 82 72 88 52 Z" fill="url(#kfBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="44" cy="128" rx="14" ry="12" fill="#232225" stroke="#111" stroke-width="2.5"/>
        <ellipse cx="44" cy="130" rx="7" ry="5.5" fill="#4f484b"/>
      </g>

      <!-- Black furry shoulders -->
      <path d="M58 34 C76 14 184 14 202 34 C216 52 214 78 196 86 C168 72 92 72 64 86 C46 78 44 52 58 34 Z" fill="url(#kfBlack)" stroke="#111" stroke-width="3"/>

      <!-- Big round belly -->
      <ellipse cx="130" cy="126" rx="76" ry="70" fill="url(#kfBelly)" stroke="#231f20" stroke-width="3"/>
      <path d="M72 146 C96 172 164 172 188 146" stroke="#d5cab7" stroke-width="4" stroke-linecap="round" opacity="0.7"/>

      <!-- Patched Shorts -->
      <path d="M60 164 C95 178 165 178 200 164 L208 228 C184 238 152 238 136 226 L130 206 L124 226 C108 238 76 238 52 228 Z" fill="url(#kfShorts)" stroke="#2c1d11" stroke-width="3"/>
      <rect x="74" y="186" width="26" height="22" rx="3" fill="#9c7351" stroke="#472f1c" stroke-width="2" transform="rotate(-6 74 186)"/>
      <rect x="158" y="190" width="28" height="20" rx="3" fill="#6f4d34" stroke="#3c2615" stroke-width="2" transform="rotate(5 158 190)"/>

      <!-- Standing left foot -->
      <ellipse class="kf-leg-stand" cx="88" cy="244" rx="26" ry="15" fill="url(#kfBlack)" stroke="#111" stroke-width="3"/>

      <!-- Articulated Right Kicking Leg (extends straight out during Kung-Fu Kick!) -->
      <g class="kf-leg-kick">
        <path class="kf-kick-limb" d="M158 214 L182 244" stroke="url(#kfBlack)" stroke-width="28" stroke-linecap="round"/>
        <ellipse cx="176" cy="244" rx="26" ry="15" fill="url(#kfBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="182" cy="244" rx="10" ry="7" fill="#4f484b"/>
      </g>

      <!-- Crimson & Gold Sash -->
      <path d="M54 152 C94 170 166 170 206 152 L202 174 C164 190 96 190 58 174 Z" fill="url(#kfSash)" stroke="#4f0d09" stroke-width="2.5"/>
      <path d="M58 158 C96 174 164 174 202 158" stroke="#f5d378" stroke-width="3" opacity="0.9"/>
      <path d="M122 174 L106 218 L124 212 L130 176 Z" fill="url(#kfSash)" stroke="#4f0d09" stroke-width="2"/>
      <path d="M138 174 L154 220 L138 214 L130 176 Z" fill="url(#kfSash)" stroke="#4f0d09" stroke-width="2"/>
      <circle cx="130" cy="171" r="12" fill="#f0c85f" stroke="#754c0d" stroke-width="2.5"/>
      <circle cx="130" cy="171" r="5" fill="#b82319"/>

      <!-- Right Arm -->
      <g class="kf-arm-right">
        <path d="M192 42 C226 54 242 96 226 126 C214 146 190 142 184 122 C178 102 178 72 172 52 Z" fill="url(#kfBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="218" cy="126" rx="15" ry="13" fill="#232225" stroke="#111" stroke-width="2.5"/>
        <ellipse cx="218" cy="128" rx="7" ry="5.5" fill="#4f484b"/>
      </g>

      <!-- Kick motion speed lines (visible only while kicking) -->
      <g class="kf-kick-lines" stroke="#ffe787" stroke-width="4" stroke-linecap="round">
        <path d="M222 140 L264 122"/>
        <path d="M232 162 L274 156"/>
        <path d="M222 184 L264 192"/>
      </g>
    </svg>
  `;
}

function buildSleepingPandaSvg() {
  return `
    <svg class="panda-sleep-svg" viewBox="0 0 300 172" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="sleepBelly" cx="50%" cy="34%" r="62%">
          <stop offset="0%" stop-color="#fffef9"/>
          <stop offset="70%" stop-color="#f2ece0"/>
          <stop offset="100%" stop-color="#d5cab7"/>
        </radialGradient>
        <linearGradient id="sleepBlack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2f2d30"/>
          <stop offset="100%" stop-color="#141316"/>
        </linearGradient>
        <linearGradient id="sleepSash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d63b2d"/>
          <stop offset="100%" stop-color="#8b1811"/>
        </linearGradient>
        <linearGradient id="sleepShorts" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#876143"/>
          <stop offset="100%" stop-color="#533722"/>
        </linearGradient>
      </defs>

      <!-- Cozy ground shadow -->
      <ellipse cx="152" cy="152" rx="122" ry="15" fill="rgba(14, 11, 8, 0.38)"/>

      <!-- Left Arm tucked cozily behind head like a pillow -->
      <path d="M78 104 C50 86 24 88 20 108 C17 124 38 138 68 134 Z" fill="url(#sleepBlack)" stroke="#111" stroke-width="3"/>
      <ellipse cx="28" cy="112" rx="12" ry="10" fill="#232225" stroke="#111" stroke-width="2.5"/>

      <!-- Back leg (flopped relaxed to the right) -->
      <ellipse cx="256" cy="118" rx="16" ry="28" fill="url(#sleepBlack)" stroke="#111" stroke-width="3" transform="rotate(24 256 118)"/>
      <ellipse cx="260" cy="114" rx="7" ry="11" fill="#4f484b" transform="rotate(24 260 114)"/>

      <!-- Black furry shoulders lying on back -->
      <path d="M64 114 C68 82 98 76 116 90 L114 148 C88 154 62 142 64 114 Z" fill="url(#sleepBlack)" stroke="#111" stroke-width="3"/>

      <!-- Big round cream belly facing UPWARD, rising & falling gently as he sleeps -->
      <g class="sleep-belly-breath">
        <ellipse cx="148" cy="108" rx="68" ry="48" fill="url(#sleepBelly)" stroke="#231f20" stroke-width="3"/>
        <path d="M104 82 C132 66 168 66 192 84" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>

        <!-- Red & Gold Kung-Fu Sash draped across belly -->
        <path d="M180 64 C194 68 202 74 206 82 L202 150 C192 152 180 152 172 150 Z" fill="url(#sleepSash)" stroke="#4f0d09" stroke-width="2.5"/>
        <path d="M192 69 L188 151" stroke="#f5d378" stroke-width="3" opacity="0.9"/>
        <circle cx="190" cy="104" r="10.5" fill="#f0c85f" stroke="#754c0d" stroke-width="2.2"/>
        <circle cx="190" cy="104" r="4.2" fill="#b82319"/>

        <!-- Right Arm resting contentedly on top of his round belly -->
        <path d="M98 118 C118 96 154 96 170 112 C180 122 174 138 154 140 C134 142 108 138 96 132 Z" fill="url(#sleepBlack)" stroke="#111" stroke-width="3"/>
        <ellipse cx="164" cy="122" rx="14" ry="11" fill="#232225" stroke="#111" stroke-width="2.5"/>
        <ellipse cx="165" cy="123" rx="6.5" ry="4.5" fill="#4f484b"/>
      </g>

      <!-- Patched Kung-Fu Shorts on right side -->
      <path d="M196 76 C224 78 244 92 246 118 C246 140 226 152 194 152 Z" fill="url(#sleepShorts)" stroke="#2c1d11" stroke-width="3"/>
      <rect x="208" y="96" width="22" height="19" rx="3" fill="#9c7351" stroke="#472f1c" stroke-width="2" transform="rotate(8 208 96)"/>

      <!-- Front leg propped relaxedly -->
      <ellipse cx="268" cy="134" rx="16" ry="27" fill="url(#sleepBlack)" stroke="#111" stroke-width="3" transform="rotate(42 268 134)"/>
      <ellipse cx="272" cy="131" rx="7" ry="11" fill="#4f484b" transform="rotate(42 272 131)"/>
    </svg>
  `;
}

export function renderStage1Panda(container, stageConfig, options = {}) {
  const {
    password = 'hovno kleslo',
    cluePoem = [
      'Své rodné datum pilně hledej,',
      'kdo slaví s tebou odpovídej.',
      'A koho pod svou mocí má?',
      'Jejich poklad další stopu dá.',
    ],
  } = stageConfig;

  let wrongIndex = 0;
  let unlocked = false;
  let envelopePresented = false;
  let envelopeOpened = false;
  let firstCloseDone = false;
  let isOverlayOpen = false;
  let disposed = false;
  let rafId = null;
  let resizeHandler = null;
  const timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(() => {
      if (!disposed) fn();
    }, ms);
    timers.push(id);
    return id;
  }

  container.innerHTML = `
    <section class="stage1-page" data-phase="intro-start">
      <!-- Atmospheric Bamboo Courtyard Background -->
      <div class="stage1-backdrop" aria-hidden="true">
        <div class="stage1-bg-image"></div>
        <div class="stage1-bg-vignette"></div>
        <div class="stage1-petals">
          <span class="petal p1"></span>
          <span class="petal p2"></span>
          <span class="petal p3"></span>
          <span class="petal p4"></span>
          <span class="petal p5"></span>
          <span class="petal p6"></span>
        </div>
      </div>

      <h1 class="sr-only">${stageConfig.title}</h1>

      <div class="stage1-stage">
        <!-- Ancient Temple Gate + Peeking Kung-Fu Panda -->
        <div class="temple-scene">
          <!-- Pagoda Roof Eaves -->
          <div class="temple-roof" aria-hidden="true">
            <svg viewBox="0 0 640 120" class="temple-roof-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#3c4946"/>
                  <stop offset="55%" stop-color="#273130"/>
                  <stop offset="100%" stop-color="#192120"/>
                </linearGradient>
                <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#c38d2e"/>
                  <stop offset="50%" stop-color="#f5d982"/>
                  <stop offset="100%" stop-color="#b87e22"/>
                </linearGradient>
                <linearGradient id="beamRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#9e2a20"/>
                  <stop offset="100%" stop-color="#621710"/>
                </linearGradient>
              </defs>
              <!-- Decorative roof crest -->
              <path d="M292 22 Q320 4 348 22 L342 32 L298 32 Z" fill="url(#goldTrim)" stroke="#5c3a0e" stroke-width="2"/>
              <circle cx="320" cy="14" r="6" fill="#fae293" stroke="#7d5211" stroke-width="2"/>
              <!-- Main curved pagoda roof -->
              <path d="M18 82 Q130 62 210 26 L430 26 Q510 62 622 82 Q575 94 532 92 L108 92 Q65 94 18 82 Z" fill="url(#roofGrad)" stroke="#111716" stroke-width="3"/>
              <!-- Roof tile ribs -->
              <g stroke="#4c5c58" stroke-width="2.5" opacity="0.65">
                <path d="M150 90 Q190 58 232 28"/>
                <path d="M205 90 Q230 58 260 28"/>
                <path d="M262 90 Q276 58 290 28"/>
                <path d="M320 90 L320 28"/>
                <path d="M378 90 Q364 58 350 28"/>
                <path d="M435 90 Q410 58 380 28"/>
                <path d="M490 90 Q450 58 408 28"/>
              </g>
              <!-- Golden upturned tips -->
              <path d="M10 74 Q20 84 44 86 L40 93 Q16 90 10 74 Z" fill="url(#goldTrim)"/>
              <path d="M630 74 Q620 84 596 86 L600 93 Q624 90 630 74 Z" fill="url(#goldTrim)"/>
              <!-- Red lacquer lintel beam -->
              <rect x="84" y="90" width="472" height="24" rx="4" fill="url(#beamRed)" stroke="#3e0d09" stroke-width="2.5"/>
              <rect x="96" y="96" width="448" height="4" rx="2" fill="url(#goldTrim)" opacity="0.85"/>
              <!-- Center medallion plaque -->
              <rect x="260" y="84" width="120" height="32" rx="6" fill="#4f1611" stroke="url(#goldTrim)" stroke-width="3"/>
              <text x="320" y="105" text-anchor="middle" fill="#f7de90" font-family="'Baloo 2', sans-serif" font-weight="700" font-size="14" letter-spacing="1.5">BRÁNA I</text>
            </svg>

            <!-- Hanging Lanterns -->
            <div class="lantern lantern--left">
              <div class="lantern-cord"></div>
              <div class="lantern-body">
                <div class="lantern-rib"></div>
              </div>
              <div class="lantern-tassel"></div>
            </div>
            <div class="lantern lantern--right">
              <div class="lantern-cord"></div>
              <div class="lantern-body">
                <div class="lantern-rib"></div>
              </div>
              <div class="lantern-tassel"></div>
            </div>
          </div>

          <!-- Dad-Panda's Comic Speech Bubble (top layer above roof & lanterns) -->
          <div id="panda-bubble" class="comic-bubble comic-bubble--panda" role="status" aria-live="polite">
            <span id="panda-bubble-text">Řekni heslo!</span>
          </div>

          <!-- Gate Pillars + Doors + Panda -->
          <div class="gate-frame">
            <!-- Left & Right Stone/Wood Pillars -->
            <div class="gate-pillar gate-pillar--left" aria-hidden="true"></div>
            <div class="gate-pillar gate-pillar--right" aria-hidden="true"></div>

            <!-- Glowing Interior behind the doors -->
            <div class="gate-interior" aria-hidden="true">
              <div class="gate-sunburst"></div>
            </div>

            <!-- KUNG-FU PANDA CHARACTER (peeking behind door -> stepping out with envelope) -->
            <div id="panda-character" class="panda-character">
              <!-- Dad's Cutout Head (panda.png) -->
              <div class="panda-head-wrap">
                <img
                  src="assets/panda-head.png"
                  alt="Táta jako Kung-Fu Panda"
                  class="panda-head-img"
                  draggable="false"
                />
              </div>

              <!-- Custom Illustrated Kung-Fu Panda Body (SVG with articulated arms) -->
              <svg
                class="panda-body-svg"
                viewBox="0 0 260 270"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="bellyFur" cx="50%" cy="42%" r="58%">
                    <stop offset="0%" stop-color="#fffdf8"/>
                    <stop offset="72%" stop-color="#f2ece0"/>
                    <stop offset="100%" stop-color="#d8cfbe"/>
                  </radialGradient>
                  <linearGradient id="blackFur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#2e2c2f"/>
                    <stop offset="100%" stop-color="#171618"/>
                  </linearGradient>
                  <linearGradient id="sashRed" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#d33a2c"/>
                    <stop offset="100%" stop-color="#8c1a13"/>
                  </linearGradient>
                  <linearGradient id="shortsCloth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#856042"/>
                    <stop offset="100%" stop-color="#563b26"/>
                  </linearGradient>
                </defs>

                <!-- Left Arm (behind/salute) -->
                <g class="panda-arm-left">
                  <path d="M68 42 C32 54 18 96 34 128 C44 146 68 144 76 124 C84 104 82 72 88 52 Z" fill="url(#blackFur)" stroke="#111" stroke-width="3"/>
                  <!-- Left paw pad -->
                  <ellipse cx="44" cy="128" rx="14" ry="12" fill="#232225" stroke="#111" stroke-width="2.5"/>
                  <ellipse cx="44" cy="130" rx="7" ry="5.5" fill="#4f484b"/>
                </g>

                <!-- Black furry shoulders / upper chest band -->
                <path d="M58 34 C76 14 184 14 202 34 C216 52 214 78 196 86 C168 72 92 72 64 86 C46 78 44 52 58 34 Z" fill="url(#blackFur)" stroke="#111" stroke-width="3"/>

                <!-- Big round Kung-Fu Panda Belly -->
                <ellipse cx="130" cy="126" rx="76" ry="70" fill="url(#bellyFur)" stroke="#231f20" stroke-width="3"/>
                <!-- Subtle belly fur shading -->
                <path d="M72 146 C96 172 164 172 188 146" stroke="#d5cab7" stroke-width="4" stroke-linecap="round" opacity="0.7"/>

                <!-- Martial Arts Patched Shorts -->
                <path d="M60 164 C95 178 165 178 200 164 L208 228 C184 238 152 238 136 226 L130 206 L124 226 C108 238 76 238 52 228 Z" fill="url(#shortsCloth)" stroke="#2c1d11" stroke-width="3"/>
                <!-- Patchwork detail on shorts -->
                <rect x="74" y="186" width="26" height="22" rx="3" fill="#9c7351" stroke="#472f1c" stroke-width="2" transform="rotate(-6 74 186)"/>
                <rect x="158" y="190" width="28" height="20" rx="3" fill="#6f4d34" stroke="#3c2615" stroke-width="2" transform="rotate(5 158 190)"/>
                <!-- Foot/leg stubs -->
                <ellipse cx="88" cy="244" rx="26" ry="15" fill="url(#blackFur)" stroke="#111" stroke-width="3"/>
                <ellipse cx="172" cy="244" rx="26" ry="15" fill="url(#blackFur)" stroke="#111" stroke-width="3"/>

                <!-- Crimson & Gold Kung-Fu Sash Belt -->
                <path d="M54 152 C94 170 166 170 206 152 L202 174 C164 190 96 190 58 174 Z" fill="url(#sashRed)" stroke="#4f0d09" stroke-width="2.5"/>
                <!-- Gold trim along sash -->
                <path d="M58 158 C96 174 164 174 202 158" stroke="#f5d378" stroke-width="3" opacity="0.9"/>
                <!-- Sash hanging knot & tails -->
                <path d="M122 174 L106 218 L124 212 L130 176 Z" fill="url(#sashRed)" stroke="#4f0d09" stroke-width="2"/>
                <path d="M138 174 L154 220 L138 214 L130 176 Z" fill="url(#sashRed)" stroke="#4f0d09" stroke-width="2"/>
                <circle cx="130" cy="171" r="12" fill="#f0c85f" stroke="#754c0d" stroke-width="2.5"/>
                <circle cx="130" cy="171" r="5" fill="#b82319"/>

                <!-- Right Arm (grips door while peeking / extends envelope when unlocked) -->
                <g class="panda-arm-right">
                  <path d="M192 42 C226 54 242 96 226 126 C214 146 190 142 184 122 C178 102 178 72 172 52 Z" fill="url(#blackFur)" stroke="#111" stroke-width="3"/>
                  <ellipse cx="218" cy="126" rx="15" ry="13" fill="#232225" stroke="#111" stroke-width="2.5"/>
                  <ellipse cx="218" cy="128" rx="7" ry="5.5" fill="#4f484b"/>

                  <!-- Mini Envelope held in Panda's paw (clickable when he steps out!) -->
                  <g
                    id="panda-held-envelope"
                    class="panda-held-envelope"
                    role="button"
                    tabindex="-1"
                    aria-label="Vzít a otevřít obálku od Pandy"
                  >
                    <rect x="184" y="84" width="76" height="58" rx="10" fill="transparent"/>
                    <rect x="196" y="96" width="54" height="36" rx="4" fill="#fbf0d5" stroke="#8c6438" stroke-width="2.5" transform="rotate(-12 223 114)"/>
                    <path d="M197 101 L224 118 L249 95" stroke="#b88d57" stroke-width="2" fill="none"/>
                    <circle cx="224" cy="115" r="6" fill="#bf2721" stroke="#78130f" stroke-width="1.5"/>
                  </g>
                </g>
              </svg>

              <!-- Bamboo stalk snack (visible when Panda is peacefully munching after closing the envelope) -->
              <div class="panda-bamboo-snack" aria-hidden="true">
                <svg viewBox="0 0 110 120" class="panda-bamboo-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="bambooCane" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#3c7a26"/>
                      <stop offset="45%" stop-color="#76c443"/>
                      <stop offset="100%" stop-color="#2e611c"/>
                    </linearGradient>
                  </defs>
                  <g transform="rotate(-32 55 60)">
                    <rect x="47" y="14" width="16" height="92" rx="6" fill="url(#bambooCane)" stroke="#1f4212" stroke-width="2.5"/>
                    <rect x="44" y="38" width="22" height="5" rx="2.5" fill="#9de065" stroke="#1f4212" stroke-width="1.8"/>
                    <rect x="44" y="66" width="22" height="5" rx="2.5" fill="#9de065" stroke="#1f4212" stroke-width="1.8"/>
                    <rect x="44" y="92" width="22" height="5" rx="2.5" fill="#9de065" stroke="#1f4212" stroke-width="1.8"/>
                    <ellipse cx="55" cy="15" rx="7.5" ry="3.2" fill="#d8f5a2" stroke="#1f4212" stroke-width="1.8"/>
                    <path d="M62 40 C78 30 92 26 100 32 C88 42 74 46 62 43 Z" fill="#63b536" stroke="#1f4212" stroke-width="2"/>
                    <path d="M62 68 C78 60 94 60 102 68 C88 74 74 75 62 71 Z" fill="#4f9e28" stroke="#1f4212" stroke-width="2"/>
                    <path d="M48 66 C30 56 18 54 10 62 C22 70 36 72 48 69 Z" fill="#63b536" stroke="#1f4212" stroke-width="2"/>
                    <ellipse cx="55" cy="79" rx="15" ry="12" fill="#232225" stroke="#111" stroke-width="2.5"/>
                    <ellipse cx="55" cy="80" rx="6.5" ry="4.5" fill="#4f484b"/>
                  </g>
                </svg>
                <span class="bamboo-crumb b1">🍃</span>
                <span class="bamboo-crumb b2">✦</span>
              </div>
            </div>

            <!-- 3D Swinging Double Wooden Doors -->
            <div class="gate-doors-perspective">
              <div class="gate-door gate-door--left" aria-hidden="true">
                <div class="door-plank-lines"></div>
                <div class="door-studs door-studs--top"><span></span><span></span><span></span></div>
                <div class="door-knocker">
                  <div class="knocker-plate"></div>
                  <div class="knocker-ring"></div>
                </div>
                <div class="door-studs door-studs--bottom"><span></span><span></span><span></span></div>
              </div>
              <div class="gate-door gate-door--right" aria-hidden="true">
                <div class="door-plank-lines"></div>
                <div class="door-studs door-studs--top"><span></span><span></span><span></span></div>
                <div class="door-knocker">
                  <div class="knocker-plate"></div>
                  <div class="knocker-ring"></div>
                </div>
                <div class="door-studs door-studs--bottom"><span></span><span></span><span></span></div>
              </div>
            </div>

            <!-- Ornate Brass Padlock on Center of Gate -->
            <div id="gate-padlock" class="gate-padlock" aria-hidden="true">
              <div class="padlock-glow"></div>
              <svg viewBox="0 0 96 116" class="padlock-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="brassBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#f7dd88"/>
                    <stop offset="45%" stop-color="#d49b35"/>
                    <stop offset="100%" stop-color="#875815"/>
                  </linearGradient>
                  <linearGradient id="steelShackle" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#b8bcc2"/>
                    <stop offset="50%" stop-color="#f1f3f5"/>
                    <stop offset="100%" stop-color="#7c828a"/>
                  </linearGradient>
                </defs>
                <!-- Animated Shackle -->
                <g class="padlock-shackle">
                  <path d="M26 52 V34 C26 17 70 17 70 34 V52" stroke="url(#steelShackle)" stroke-width="11" stroke-linecap="round"/>
                  <path d="M26 52 V34 C26 17 70 17 70 34 V52" stroke="#474c52" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
                </g>
                <!-- Padlock Body -->
                <rect x="14" y="48" width="68" height="58" rx="12" fill="url(#brassBody)" stroke="#5c3a0a" stroke-width="3"/>
                <rect x="20" y="54" width="56" height="46" rx="8" fill="none" stroke="#fae6a2" stroke-width="1.5" opacity="0.7"/>
                <!-- Keyhole -->
                <circle cx="48" cy="72" r="7.5" fill="#2c1c08"/>
                <path d="M44 75 L41 91 H55 L52 75 Z" fill="#2c1c08"/>
              </svg>
              <div class="padlock-sparkles">
                <span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span><span>✧</span>
              </div>
            </div>
          </div>

          <!-- Stone Threshold Steps -->
          <div class="temple-steps" aria-hidden="true">
            <div class="temple-step temple-step--top"></div>
            <div class="temple-step temple-step--bottom"></div>
          </div>
        </div>

        <!-- LUCKA IN FOREGROUND + HER INTERACTIVE COMIC SPEECH BUBBLE -->
        <div id="lucka-zone" class="lucka-zone">
          <div class="lucka-avatar-wrap">
            <img
              src="assets/lucka.png"
              alt="Lucka"
              class="lucka-img"
              draggable="false"
            />
            <button
              type="button"
              id="lucka-held-envelope"
              class="lucka-held-envelope"
              aria-label="Znovu otevřít obálku s nápovědou"
              hidden
            >
              <svg viewBox="0 0 64 46" class="lucka-envelope-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="3" y="4" width="58" height="38" rx="5" fill="#fbf0d5" stroke="#8c6438" stroke-width="3"/>
                <path d="M5 7 L32 27 L59 7" stroke="#b88d57" stroke-width="2.5" stroke-linejoin="round" fill="none"/>
                <circle cx="32" cy="24" r="6.5" fill="#bf2721" stroke="#78130f" stroke-width="1.8"/>
              </svg>
            </button>
          </div>

          <div id="lucka-bubble" class="comic-bubble comic-bubble--lucka">
            <form id="stage1-password-form" class="lucka-password-form" autocomplete="off">
              <label for="stage1-password-input" class="sr-only">Zadej heslo pro bránu</label>
              <input
                id="stage1-password-input"
                class="lucka-password-input"
                type="text"
                placeholder="..."
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
              />
              <button id="stage1-password-submit" class="lucka-submit-btn" type="submit" aria-label="Odeslat heslo">
                Říct!
              </button>
            </form>
            <div id="lucka-spoken-text" class="lucka-spoken-text" hidden></div>
          </div>
        </div>
      </div>

      <!-- INTERACTIVE ENVELOPE & CLUE LETTER OVERLAY (Appears when Panda hands over the envelope) -->
      <div id="envelope-stage" class="envelope-stage" aria-hidden="true">
        <div class="envelope-backdrop-blur"></div>
        <div class="envelope-wrapper" id="envelope-wrapper">
          <div class="envelope-3d" id="envelope-3d" role="button" tabindex="0" aria-label="Otevřít obálku s nápovědou">
            <!-- Envelope Back -->
            <div class="envelope-back"></div>

            <!-- Rising Parchment Clue Card -->
            <article class="clue-letter clue-letter--poem" id="clue-letter" aria-live="polite">
              <button type="button" id="clue-close-btn" class="clue-close-btn" aria-label="Zavřít obálku">✕</button>
              <div class="clue-letter-inner">
                <p class="clue-poem">
                  ${cluePoem.map((line) => `<span>${line}</span>`).join('')}
                </p>
              </div>
            </article>

            <!-- Envelope Front Pocket -->
            <div class="envelope-front-left"></div>
            <div class="envelope-front-right"></div>
            <div class="envelope-front-bottom"></div>

            <!-- 3D Top Flap -->
            <div class="envelope-flap">
              <div class="envelope-flap-face"></div>
            </div>

            <!-- Crimson Paw Wax Seal -->
            <div class="wax-seal" id="wax-seal" aria-hidden="true">
              <span>🐾</span>
            </div>
          </div>
        </div>
      </div>

      <!-- POST-ENVELOPE PRIEST INVASION & KUNG-FU PANDA CHASE ARENA -->
      <div id="chase-arena" class="chase-arena" aria-hidden="true">
        <div id="priest-1" class="priest-actor priest-actor--1" data-state="hidden">
          <div class="priest-bubble" id="priest-1-bubble"></div>
          <div class="priest-sprite" id="priest-1-sprite">
            ${buildPriestSvg(1)}
          </div>
        </div>

        <div id="priest-2" class="priest-actor priest-actor--2" data-state="hidden">
          <div class="priest-bubble" id="priest-2-bubble"></div>
          <div class="priest-sprite" id="priest-2-sprite">
            ${buildPriestSvg(2)}
          </div>
        </div>

        <div id="panda-roamer" class="panda-roamer" data-pose="hidden">
          <div class="roamer-bubble" id="roamer-bubble"></div>
          <div class="panda-roamer-sprite" id="panda-roamer-sprite">
            <!-- Pose 1: All-fours galloping chase -->
            <div class="panda-pose panda-pose--quadruped">
              <div class="quad-head-wrap">
                <img
                  src="assets/panda-head.png"
                  alt="Táta jako Kung-Fu Panda"
                  class="panda-head-img"
                  draggable="false"
                />
                <span class="panda-anger-mark" aria-hidden="true">💢</span>
              </div>
              ${buildQuadPandaSvg()}
            </div>

            <!-- Pose 2: Kung-Fu Kicking & Victory Celebrating -->
            <div class="panda-pose panda-pose--kungfu">
              <div class="kf-head-wrap">
                <img
                  src="assets/panda-head.png"
                  alt="Táta jako Kung-Fu Panda"
                  class="panda-head-img"
                  draggable="false"
                />
              </div>
              ${buildKungFuPandaSvg()}
              <div class="victory-sparkles" aria-hidden="true">
                <span>✨</span><span>⭐</span><span>🎉</span><span>✨</span><span>⭐</span>
              </div>
            </div>

            <!-- Pose 3: Happily Sleeping on Back -->
            <div class="panda-pose panda-pose--sleeping">
              <div class="sleep-head-wrap">
                <img
                  src="assets/panda-head.png"
                  alt="Spící Kung-Fu Panda"
                  class="panda-head-img"
                  draggable="false"
                />
              </div>
              ${buildSleepingPandaSvg()}
              <div class="sleep-zzz" aria-hidden="true">
                <span class="zzz z1">Z</span>
                <span class="zzz z2">z</span>
                <span class="zzz z3">Z</span>
              </div>
            </div>
          </div>
        </div>

        <div id="chase-fx" class="chase-fx"></div>
      </div>
    </section>
  `;

  const pageEl = container.querySelector('.stage1-page');
  const form = container.querySelector('#stage1-password-form');
  const input = container.querySelector('#stage1-password-input');
  const luckaBubble = container.querySelector('#lucka-bubble');
  const luckaSpoken = container.querySelector('#lucka-spoken-text');
  const pandaBubble = container.querySelector('#panda-bubble');
  const pandaBubbleText = container.querySelector('#panda-bubble-text');
  const padlockEl = container.querySelector('#gate-padlock');
  const gateFrameEl = container.querySelector('.gate-frame');
  const pandaCharEl = container.querySelector('#panda-character');
  const pandaHeldEnvelope = container.querySelector('#panda-held-envelope');
  const luckaHeldEnvelope = container.querySelector('#lucka-held-envelope');
  const envelopeStage = container.querySelector('#envelope-stage');
  const envelopeBackdrop = container.querySelector('.envelope-backdrop-blur');
  const envelope3d = container.querySelector('#envelope-3d');
  const clueCloseBtn = container.querySelector('#clue-close-btn');

  // Chase arena actors
  const priest1El = container.querySelector('#priest-1');
  const priest1Sprite = container.querySelector('#priest-1-sprite');
  const priest1Bubble = container.querySelector('#priest-1-bubble');
  const priest2El = container.querySelector('#priest-2');
  const priest2Sprite = container.querySelector('#priest-2-sprite');
  const priest2Bubble = container.querySelector('#priest-2-bubble');
  const pandaRoamerEl = container.querySelector('#panda-roamer');
  const pandaRoamerSprite = container.querySelector('#panda-roamer-sprite');
  const roamerBubble = container.querySelector('#roamer-bubble');
  const chaseFxEl = container.querySelector('#chase-fx');

  // Opening Choreography:
  // 1) Panda hides completely behind the closed gate; only Lucka & the gate are visible.
  // 2) Lucka walks straight to her standing spot -> padlock rattles.
  // 3) Panda springs out from behind the gate saying "Řekni heslo!" and Lucka's bubble appears.
  schedule(() => {
    pageEl.setAttribute('data-phase', 'intro-walk');
  }, 500);

  schedule(() => {
    padlockEl.classList.remove('is-shaking');
    void padlockEl.offsetWidth;
    padlockEl.classList.add('is-shaking');
  }, 1550);

  schedule(() => {
    pageEl.setAttribute('data-phase', 'locked');
    playPandaPopSound();
    pandaBubble.classList.add('comic-bubble--pop');
    if (window.matchMedia('(pointer: fine)').matches) {
      schedule(() => input.focus(), 260);
    }
  }, 2000);

  function setPandaSpeech(text, tone = 'normal') {
    pandaBubbleText.textContent = text;
    pandaBubble.classList.remove(
      'comic-bubble--pop',
      'comic-bubble--error',
      'comic-bubble--success',
      'comic-bubble--fury'
    );
    // Force reflow to restart pop animation
    void pandaBubble.offsetWidth;
    pandaBubble.classList.add('comic-bubble--pop');
    if (tone === 'error') pandaBubble.classList.add('comic-bubble--error');
    if (tone === 'success') pandaBubble.classList.add('comic-bubble--success');
    if (tone === 'fury') pandaBubble.classList.add('comic-bubble--fury');
  }

  function triggerWrongFeedback() {
    playWrongSound();
    const quip = WRONG_QUIPS[wrongIndex % WRONG_QUIPS.length];
    wrongIndex += 1;
    setPandaSpeech(quip, 'error');

    padlockEl.classList.remove('is-shaking');
    luckaBubble.classList.remove('is-shaking');
    pandaCharEl.classList.remove('is-nope');
    void padlockEl.offsetWidth;
    padlockEl.classList.add('is-shaking');
    luckaBubble.classList.add('is-shaking');
    pandaCharEl.classList.add('is-nope');

    input.select();
    input.focus();
  }

  function presentEnvelopeFromPanda() {
    if (!unlocked || envelopePresented) return;
    if (pageEl.getAttribute('data-phase') !== 'panda-out') return;
    envelopePresented = true;
    isOverlayOpen = true;
    if (pandaHeldEnvelope) {
      pandaHeldEnvelope.setAttribute('tabindex', '-1');
    }
    pageEl.setAttribute('data-phase', 'envelope-present');
    envelopeStage.classList.add('is-active');
    envelopeStage.setAttribute('aria-hidden', 'false');
  }

  function openEnvelope() {
    if (!envelopePresented || envelopeOpened) return;
    envelopeOpened = true;
    playEnvelopeOpenSound();
    envelope3d.classList.add('is-opened');
    pageEl.setAttribute('data-phase', 'clue-revealed');
  }

  function closeEnvelope() {
    if (!envelopeOpened || !isOverlayOpen) return;
    isOverlayOpen = false;
    envelopeStage.classList.remove('is-active');
    envelopeStage.setAttribute('aria-hidden', 'true');

    if (!firstCloseDone) {
      firstCloseDone = true;
      pageEl.setAttribute('data-phase', 'panda-chilling');

      if (luckaHeldEnvelope) {
        luckaHeldEnvelope.hidden = false;
        requestAnimationFrame(() => {
          if (!disposed) luckaHeldEnvelope.classList.add('is-visible');
        });
      }

      // ~2 seconds after Lucka closes the envelope, 2 Catholic priests appear & approach the gate
      schedule(startPriestInvasion, 2000);
    }
  }

  function reopenEnvelopeFromLucka() {
    if (!firstCloseDone || isOverlayOpen) return;
    isOverlayOpen = true;
    playEnvelopeOpenSound();
    envelope3d.classList.add('is-opened');
    envelopeStage.classList.add('is-active');
    envelopeStage.setAttribute('aria-hidden', 'false');
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function spawnFxDust(x, y, large = false) {
    if (disposed || !chaseFxEl) return;
    const puff = document.createElement('span');
    puff.className = large ? 'chase-dust chase-dust--large' : 'chase-dust';
    puff.style.left = `${x.toFixed(1)}px`;
    puff.style.top = `${y.toFixed(1)}px`;
    chaseFxEl.appendChild(puff);
    schedule(() => puff.remove(), 520);
  }

  function spawnKickImpact(x, y, label) {
    if (disposed || !chaseFxEl) return;
    const burst = document.createElement('div');
    burst.className = 'kick-impact';
    burst.style.left = `${x.toFixed(1)}px`;
    burst.style.top = `${y.toFixed(1)}px`;
    burst.innerHTML = `
      <div class="kick-shockwave"></div>
      <div class="kick-starburst"><span>${label}</span></div>
    `;
    chaseFxEl.appendChild(burst);
    schedule(() => burst.remove(), 900);
  }

  function spawnSkyTwinkle(x, y) {
    if (disposed || !chaseFxEl) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const star = document.createElement('div');
    star.className = 'sky-twinkle';
    star.style.left = `${clamp(x, 28, vw - 28).toFixed(1)}px`;
    star.style.top = `${clamp(y, 28, vh - 28).toFixed(1)}px`;
    star.textContent = '✦';
    chaseFxEl.appendChild(star);
    schedule(() => star.remove(), 950);
  }

  function setActorBubble(bubbleEl, text, tone = '') {
    if (!bubbleEl) return;
    if (!text) {
      bubbleEl.classList.remove('is-visible', 'is-fury', 'is-joy');
      bubbleEl.textContent = '';
      return;
    }
    bubbleEl.textContent = text;
    bubbleEl.classList.remove('is-fury', 'is-joy', 'is-pop');
    void bubbleEl.offsetWidth;
    bubbleEl.classList.add('is-visible', 'is-pop');
    if (tone === 'fury') bubbleEl.classList.add('is-fury');
    if (tone === 'joy') bubbleEl.classList.add('is-joy');
  }

  function startPriestInvasion() {
    if (disposed) return;

    const getGateCoords = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const gRect = gateFrameEl.getBoundingClientRect();
      const centerX = gRect.left + gRect.width * 0.5;
      const isCompact = vw <= 680;
      return {
        vw,
        vh,
        isCompact,
        centerX,
        gateBottom: gRect.bottom,
        celebrateX: centerX,
        celebrateY: clamp(gRect.bottom - (isCompact ? 92 : 118), 120, vh - 120),
        sleepX: centerX,
        sleepY: clamp(gRect.bottom - (isCompact ? 22 : 36), 140, vh - 86),
      };
    };

    const initialGate = getGateCoords();
    const walkY = clamp(initialGate.gateBottom - (initialGate.isCompact ? 22 : 34), 160, initialGate.vh - 115);

    const priests = [
      {
        id: 1,
        el: priest1El,
        sprite: priest1Sprite,
        bubble: priest1Bubble,
        screams: PRIEST_1_SCREAMS,
        screamIdx: 0,
        x: -66,
        y: walkY - 4,
        startX: -66,
        startY: walkY - 4,
        gateX: clamp(initialGate.centerX - (initialGate.isCompact ? 50 : 68), 96, initialGate.vw - 80),
        gateY: walkY - 4,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        facing: 1,
        rot: 0,
        rotSpeed: 0,
        scale: 1,
        scaleSpeed: 0,
        state: 'walking',
        retargetIn: 0,
        screamIn: 0.4,
        dustIn: 0.2,
        twinkled: false,
      },
      {
        id: 2,
        el: priest2El,
        sprite: priest2Sprite,
        bubble: priest2Bubble,
        screams: PRIEST_2_SCREAMS,
        screamIdx: 0,
        x: -136,
        y: walkY + 12,
        startX: -136,
        startY: walkY + 12,
        gateX: clamp(initialGate.centerX - (initialGate.isCompact ? 104 : 132), 46, initialGate.vw - 120),
        gateY: walkY + 12,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        facing: 1,
        rot: 0,
        rotSpeed: 0,
        scale: 1,
        scaleSpeed: 0,
        state: 'walking',
        retargetIn: 0,
        screamIn: 0.9,
        dustIn: 0.25,
        twinkled: false,
      },
    ];

    const panda = {
      x: initialGate.centerX,
      y: initialGate.celebrateY,
      vx: 0,
      vy: 0,
      facing: -1,
      targetIdx: 0,
      switchTargetIn: 2.3,
      shoutIn: 1.8,
      shoutIdx: 1,
      dustIn: 0.14,
      pose: 'hidden',
    };

    function renderPriest(p) {
      p.el.setAttribute('data-state', p.state);
      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
      p.sprite.style.transform = `scaleX(${p.facing}) rotate(${p.rot.toFixed(1)}deg) scale(${p.scale.toFixed(3)})`;
    }

    function renderPanda() {
      pandaRoamerEl.setAttribute('data-pose', panda.pose);
      pandaRoamerEl.style.transform = `translate3d(${panda.x.toFixed(1)}px, ${panda.y.toFixed(1)}px, 0)`;
      pandaRoamerSprite.style.transform = `scaleX(${panda.facing})`;
    }

    function pickPanicTarget(p, avoidX, avoidY) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = Math.max(52, Math.min(84, vw * 0.12));
      const padTop = Math.max(88, vh * 0.15);
      const padBot = Math.max(86, vh * 0.13);

      let bestX = padX + Math.random() * Math.max(40, vw - padX * 2);
      let bestY = padTop + Math.random() * Math.max(40, vh - padTop - padBot);
      let bestDist = -1;

      // Sample several random points and pick one far from Panda for wild cross-screen fleeing
      for (let i = 0; i < 6; i++) {
        const cx = padX + Math.random() * Math.max(40, vw - padX * 2);
        const cy = padTop + Math.random() * Math.max(40, vh - padTop - padBot);
        const d = Math.hypot(cx - avoidX, cy - avoidY);
        if (d > bestDist) {
          bestDist = d;
          bestX = cx;
          bestY = cy;
        }
      }
      p.tx = bestX;
      p.ty = bestY;
      p.retargetIn = 0.65 + Math.random() * 0.65;
    }

    // Scene state machine:
    // 'approach' -> 'spotted' -> 'chase' (10s) -> 'kick1-approach' -> 'kick1-strike'
    // -> 'kick2-approach' -> 'kick2-strike' -> 'post-kick-wait' -> 'return-home'
    // -> 'celebrate' -> 'sleeping'
    let mode = 'approach';
    let modeElapsed = 0;
    let solemnBubbleShown = false;
    let nextScreamSfxIn = 0.55;
    let activeKickDir = 1;
    let returnStartX = 0;
    let returnStartY = 0;

    pageEl.setAttribute('data-phase', 'priests-approach');
    playChurchBellSound();
    priests.forEach(renderPriest);
    renderPanda();

    let lastTs = performance.now();

    function step(ts) {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      modeElapsed += dt;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = Math.max(50, Math.min(82, vw * 0.11));
      const padTop = Math.max(88, vh * 0.15);
      const padBot = Math.max(84, vh * 0.13);
      const speedScale = clamp(Math.min(vw, vh) / 760, 0.72, 1.18);

      // Update any flying priests regardless of Panda's current sub-phase
      priests.forEach((p) => {
        if (p.state !== 'flying') return;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 180 * dt; // slight comic sky arc
        p.rot += p.rotSpeed * dt;
        p.scale = Math.max(0.18, p.scale + p.scaleSpeed * dt);
        p.dustIn -= dt;
        if (p.dustIn <= 0) {
          spawnFxDust(p.x, p.y, false);
          p.dustIn = 0.08;
        }
        const offScreen = p.x < -110 || p.x > vw + 110 || p.y < -120 || p.y > vh + 120;
        if (offScreen) {
          if (!p.twinkled) {
            p.twinkled = true;
            spawnSkyTwinkle(p.x, p.y);
          }
          p.state = 'gone';
          setActorBubble(p.bubble, '');
        }
        renderPriest(p);
      });

      if (mode === 'approach') {
        const walkDuration = 2.4;
        const t = clamp(modeElapsed / walkDuration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 2.2);

        priests.forEach((p) => {
          p.x = p.startX + (p.gateX - p.startX) * eased;
          p.y = p.startY + (p.gateY - p.startY) * eased;
          p.facing = 1;
          renderPriest(p);
        });

        if (!solemnBubbleShown && t > 0.6) {
          solemnBubbleShown = true;
          setActorBubble(priests[0].bubble, 'Pochválen buď…');
        }

        if (t >= 1) {
          mode = 'spotted';
          modeElapsed = 0;
          pageEl.setAttribute('data-phase', 'panda-spotted');
          setPandaSpeech('Černoprdeláci!', 'fury');
          playPandaRoarSound();

          priests[0].state = 'shocked';
          priests[1].state = 'shocked';
          setActorBubble(priests[0].bubble, 'Cože?!', 'fury');
          setActorBubble(priests[1].bubble, 'Ó bože!', 'fury');
          priests.forEach(renderPriest);
        }
      } else if (mode === 'spotted') {
        if (modeElapsed >= 1.25) {
          // Panda drops onto all fours and launches the 10-second chaotic chase!
          const pRect = pandaCharEl.getBoundingClientRect();
          panda.x = pRect.left + pRect.width * 0.5;
          panda.y = pRect.top + pRect.height * 0.58;
          panda.facing = -1;
          panda.pose = 'quadruped';
          panda.targetIdx = 0;
          panda.switchTargetIn = 2.2;
          panda.shoutIn = 1.9;

          mode = 'chase';
          modeElapsed = 0;
          pageEl.setAttribute('data-phase', 'panda-chase');
          pandaRoamerEl.classList.add('is-pouncing');
          schedule(() => pandaRoamerEl.classList.remove('is-pouncing'), 450);

          spawnFxDust(panda.x, panda.y + 38, true);
          setActorBubble(roamerBubble, 'ČERNOPRDELÁCI!', 'fury');
          schedule(() => {
            if (mode === 'chase') setActorBubble(roamerBubble, '');
          }, 1350);

          priests.forEach((p, idx) => {
            p.state = 'panic';
            pickPanicTarget(p, panda.x, panda.y);
            // Burst outward in terror
            p.vx = (idx === 0 ? 1 : -1) * 260 * speedScale;
            p.vy = (idx === 0 ? 140 : -150) * speedScale;
            setActorBubble(p.bubble, p.screams[0], 'fury');
            p.screamIdx = 1;
            p.screamIn = 1.0 + idx * 0.55;
            renderPriest(p);
          });
          playPriestScreamSound(0);
          renderPanda();
        }
      } else if (mode === 'chase') {
        const CHASE_DURATION = 10.0;

        // Periodic comic scream SFX
        nextScreamSfxIn -= dt;
        if (nextScreamSfxIn <= 0) {
          playPriestScreamSound(Math.floor(Math.random() * 2));
          nextScreamSfxIn = 1.65 + Math.random() * 0.75;
        }

        // Update both panicked priests running wildly everywhere
        priests.forEach((p, idx) => {
          const other = priests[1 - idx];
          p.retargetIn -= dt;
          const distToTarget = Math.hypot(p.tx - p.x, p.ty - p.y);
          if (p.retargetIn <= 0 || distToTarget < 52) {
            pickPanicTarget(p, panda.x, panda.y);
          }

          // Steering toward random panic waypoint
          let desiredX = p.tx - p.x;
          let desiredY = p.ty - p.y;
          const dLen = Math.hypot(desiredX, desiredY) || 1;
          desiredX /= dLen;
          desiredY /= dLen;

          // Strong fleeing repulsion from Panda
          const awayX = p.x - panda.x;
          const awayY = p.y - panda.y;
          const awayDist = Math.hypot(awayX, awayY) || 1;
          if (awayDist < 280) {
            const weight = Math.pow((280 - awayDist) / 280, 1.35) * 2.9;
            desiredX += (awayX / awayDist) * weight;
            desiredY += (awayY / awayDist) * weight;
          }

          // Mild separation from the other priest so both remain readable
          const sepX = p.x - other.x;
          const sepY = p.y - other.y;
          const sepDist = Math.hypot(sepX, sepY) || 1;
          if (sepDist < 105) {
            const sepW = ((105 - sepDist) / 105) * 1.4;
            desiredX += (sepX / sepDist) * sepW;
            desiredY += (sepY / sepDist) * sepW;
          }

          // Soft wall repulsion so they swoop gracefully across the arena
          if (p.x < padX + 42) desiredX += 1.6;
          if (p.x > vw - padX - 42) desiredX -= 1.6;
          if (p.y < padTop + 36) desiredY += 1.6;
          if (p.y > vh - padBot - 36) desiredY -= 1.6;

          const norm = Math.hypot(desiredX, desiredY) || 1;
          const panicSpeed = (awayDist < 165 ? 360 : 285) * speedScale;
          const targetVx = (desiredX / norm) * panicSpeed;
          const targetVy = (desiredY / norm) * panicSpeed;

          p.vx += (targetVx - p.vx) * Math.min(1, dt * 6.5);
          p.vy += (targetVy - p.vy) * Math.min(1, dt * 6.5);

          p.x = clamp(p.x + p.vx * dt, padX, vw - padX);
          p.y = clamp(p.y + p.vy * dt, padTop, vh - padBot);

          if (Math.abs(p.vx) > 22) {
            p.facing = p.vx >= 0 ? 1 : -1;
          }

          // Rotating desperate screams
          p.screamIn -= dt;
          if (p.screamIn <= 0) {
            const shout = p.screams[p.screamIdx % p.screams.length];
            p.screamIdx += 1;
            setActorBubble(p.bubble, shout, 'fury');
            p.screamIn = 1.15 + Math.random() * 0.65;
          }

          p.dustIn -= dt;
          if (p.dustIn <= 0) {
            spawnFxDust(p.x - p.facing * 18, p.y + 42, false);
            p.dustIn = 0.28 + Math.random() * 0.12;
          }

          renderPriest(p);
        });

        // Update all-fours galloping Panda chasing them relentlessly
        panda.switchTargetIn -= dt;
        const otherIdx = 1 - panda.targetIdx;
        const distOther = Math.hypot(priests[otherIdx].x - panda.x, priests[otherIdx].y - panda.y);
        if (panda.switchTargetIn <= 0 || distOther < 110) {
          panda.targetIdx = otherIdx;
          panda.switchTargetIn = 2.0 + Math.random() * 1.1;
        }

        const chased = priests[panda.targetIdx];
        const dx = chased.x - panda.x;
        const dy = chased.y - panda.y;
        const dist = Math.hypot(dx, dy) || 1;
        const pandaSpeed = (dist > 150 ? 375 : 270) * speedScale;
        const desiredPvx = dist > 68 ? (dx / dist) * pandaSpeed : (dx / dist) * 140 * speedScale;
        const desiredPvy = dist > 68 ? (dy / dist) * pandaSpeed : (dy / dist) * 140 * speedScale;

        panda.vx += (desiredPvx - panda.vx) * Math.min(1, dt * 6.2);
        panda.vy += (desiredPvy - panda.vy) * Math.min(1, dt * 6.2);
        panda.x = clamp(panda.x + panda.vx * dt, padX, vw - padX);
        panda.y = clamp(panda.y + panda.vy * dt, padTop, vh - padBot);

        if (Math.abs(panda.vx) > 20) {
          panda.facing = panda.vx >= 0 ? 1 : -1;
        }

        panda.dustIn -= dt;
        if (panda.dustIn <= 0) {
          spawnFxDust(panda.x - panda.facing * 42, panda.y + 34, true);
          panda.dustIn = 0.18;
        }

        panda.shoutIn -= dt;
        if (panda.shoutIn <= 0 && modeElapsed < CHASE_DURATION - 1.2) {
          const line = PANDA_CHASE_SHOUTS[panda.shoutIdx % PANDA_CHASE_SHOUTS.length];
          panda.shoutIdx += 1;
          setActorBubble(roamerBubble, line, 'fury');
          schedule(() => {
            if (mode === 'chase') setActorBubble(roamerBubble, '');
          }, 1150);
          panda.shoutIn = 2.6 + Math.random() * 0.9;
        }

        renderPanda();

        if (modeElapsed >= CHASE_DURATION) {
          // 10 seconds done -> Kung-Fu Panda kicks them one by one in the butt!
          mode = 'kick1-approach';
          modeElapsed = 0;
          pageEl.setAttribute('data-phase', 'panda-kicks');
          activeKickDir = priests[0].x > vw * 0.72 ? -1 : 1;
          setActorBubble(roamerBubble, 'TEĎ VÁS MÁM!', 'fury');
        }
      } else if (mode === 'kick1-approach' || mode === 'kick2-approach') {
        const isFirst = mode === 'kick1-approach';
        const target = priests[isFirst ? 0 : 1];
        const bystander = isFirst ? priests[1] : null;

        // Keep Priest 2 scrambling in terror on the opposite side while Priest 1 gets kicked
        if (bystander && bystander.state === 'panic') {
          const bx = bystander.x < vw * 0.5 ? padX + 55 : vw - padX - 55;
          const by = clamp(vh * 0.62, padTop + 40, vh - padBot - 20);
          const ddx = bx - bystander.x;
          const ddy = by - bystander.y;
          const dd = Math.hypot(ddx, ddy) || 1;
          bystander.vx += ((ddx / dd) * 240 * speedScale - bystander.vx) * Math.min(1, dt * 5);
          bystander.vy += ((ddy / dd) * 240 * speedScale - bystander.vy) * Math.min(1, dt * 5);
          bystander.x = clamp(bystander.x + bystander.vx * dt, padX, vw - padX);
          bystander.y = clamp(bystander.y + bystander.vy * dt, padTop, vh - padBot);
          if (Math.abs(bystander.vx) > 15) bystander.facing = bystander.vx >= 0 ? 1 : -1;
          renderPriest(bystander);
        }

        // Target priest tries to flee forward (presenting his backside to Panda!)
        const targetRunX = clamp(target.x + activeKickDir * 120 * dt, padX + 55, vw - padX - 55);
        const targetRunY = clamp(target.y + (vh * 0.48 - target.y) * dt * 1.4, padTop + 30, vh - padBot - 30);
        target.x = targetRunX;
        target.y = targetRunY;
        target.facing = activeKickDir;
        renderPriest(target);

        // Panda sprints right behind target priest's butt
        const goalX = clamp(target.x - activeKickDir * (vw <= 680 ? 48 : 60), padX, vw - padX);
        const goalY = target.y + 4;
        const dx = goalX - panda.x;
        const dy = goalY - panda.y;
        const dist = Math.hypot(dx, dy) || 1;
        const sprintSpeed = 760 * speedScale;
        const stepDist = Math.min(dist, sprintSpeed * dt);
        panda.x += (dx / dist) * stepDist;
        panda.y += (dy / dist) * stepDist;
        panda.facing = dx >= -10 ? (activeKickDir > 0 ? 1 : -1) : (dx > 0 ? 1 : -1);
        panda.pose = 'quadruped';

        panda.dustIn -= dt;
        if (panda.dustIn <= 0) {
          spawnFxDust(panda.x - panda.facing * 35, panda.y + 34, true);
          panda.dustIn = 0.1;
        }
        renderPanda();

        if (dist < 28 || modeElapsed >= 0.72) {
          // DELIVER THE KUNG-FU BUTT KICK!
          mode = isFirst ? 'kick1-strike' : 'kick2-strike';
          modeElapsed = 0;

          panda.x = clamp(target.x - activeKickDir * (vw <= 680 ? 46 : 56), padX, vw - padX);
          panda.y = target.y + 2;
          panda.facing = activeKickDir;
          panda.pose = 'kungfu';
          pandaRoamerEl.classList.remove('is-celebrating');
          pandaRoamerEl.classList.add('is-kicking');
          setActorBubble(roamerBubble, isFirst ? 'HYJÁÁ!!' : 'SKADOOOSH!!', 'fury');
          renderPanda();

          // Launch the priest in a wild spinning arc off-screen!
          target.state = 'flying';
          target.facing = activeKickDir;
          target.vx = activeKickDir * (740 + vw * 0.24);
          target.vy = -(640 + vh * 0.24);
          target.rot = 0;
          target.rotSpeed = activeKickDir * 860;
          target.scale = 1;
          target.scaleSpeed = -0.52;
          target.dustIn = 0.04;
          setActorBubble(target.bubble, isFirst ? 'AUUUU!! ÁÁÁÁ!!' : 'JEŽÍŠKOTEEE!!', 'fury');
          renderPriest(target);

          // Comic butt-kick impact burst + sound!
          spawnKickImpact(target.x - activeKickDir * 10, target.y + 18, isFirst ? 'BÁC!' : 'PRÁSK!');
          playKungFuKickSound(isFirst ? 1.0 : 1.18);

          if (bystander) {
            setActorBubble(bystander.bubble, 'NE, MĚ NE!!', 'fury');
            playPriestScreamSound(1);
          }
        }
      } else if (mode === 'kick1-strike') {
        // Priest 2 panics away during Panda's kick follow-through
        const p2 = priests[1];
        if (p2.state === 'panic') {
          p2.x = clamp(p2.x + p2.vx * dt * 0.85, padX, vw - padX);
          p2.y = clamp(p2.y + p2.vy * dt * 0.85, padTop, vh - padBot);
          renderPriest(p2);
        }
        if (modeElapsed >= 0.58) {
          pandaRoamerEl.classList.remove('is-kicking');
          panda.pose = 'quadruped';
          mode = 'kick2-approach';
          modeElapsed = 0;
          activeKickDir = p2.x < vw * 0.28 ? 1 : -1;
          setActorBubble(roamerBubble, 'A TEĎ TY!!', 'fury');
          renderPanda();
        }
      } else if (mode === 'kick2-strike') {
        if (modeElapsed >= 0.65) {
          pandaRoamerEl.classList.remove('is-kicking');
          setActorBubble(roamerBubble, '');
          mode = 'post-kick-wait';
          modeElapsed = 0;
          renderPanda();
        }
      } else if (mode === 'post-kick-wait') {
        if (modeElapsed >= 0.45) {
          mode = 'return-home';
          modeElapsed = 0;
          returnStartX = panda.x;
          returnStartY = panda.y;
          panda.pose = 'quadruped';
          renderPanda();
        }
      } else if (mode === 'return-home') {
        const home = getGateCoords();
        const dur = 0.68;
        const t = clamp(modeElapsed / dur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 2.5);
        const dx = home.celebrateX - returnStartX;
        panda.x = returnStartX + dx * eased;
        panda.y = returnStartY + (home.celebrateY - returnStartY) * eased;
        if (Math.abs(dx) > 10) {
          panda.facing = dx >= 0 ? 1 : -1;
        }
        renderPanda();

        if (t >= 1) {
          // Panda rejoices triumphantly in front of the gate!
          mode = 'celebrate';
          modeElapsed = 0;
          pageEl.setAttribute('data-phase', 'panda-celebrate');
          panda.x = home.celebrateX;
          panda.y = home.celebrateY;
          panda.facing = 1;
          panda.pose = 'kungfu';
          pandaRoamerEl.classList.remove('is-kicking');
          pandaRoamerEl.classList.add('is-celebrating');
          setActorBubble(roamerBubble, 'Tak a je to. Božskej klid.', 'joy');
          playPandaVictorySound();
          renderPanda();
        }
      } else if (mode === 'celebrate') {
        const home = getGateCoords();
        panda.x = home.celebrateX;
        panda.y = home.celebrateY;
        renderPanda();

        if (modeElapsed >= 2.8) {
          // Panda flops happily onto his back and falls peacefully asleep!
          mode = 'sleeping';
          modeElapsed = 0;
          pageEl.setAttribute('data-phase', 'panda-sleeping');
          pandaRoamerEl.classList.remove('is-celebrating');
          setActorBubble(roamerBubble, '');

          const sleepCoords = getGateCoords();
          panda.x = sleepCoords.sleepX;
          panda.y = sleepCoords.sleepY;
          panda.facing = 1;
          panda.pose = 'sleeping';
          renderPanda();
          spawnFxDust(panda.x, panda.y + 28, true);
          playPandaSleepSighSound();

          // Keep sleeping Panda centered at the gate if viewport resizes/rotates
          resizeHandler = () => {
            if (disposed) return;
            const c = getGateCoords();
            panda.x = c.sleepX;
            panda.y = c.sleepY;
            renderPanda();
          };
          window.addEventListener('resize', resizeHandler);

          // Stop rAF loop once both priests are off-screen and Panda is peacefully sleeping
          const anyFlying = priests.some((p) => p.state === 'flying');
          if (!anyFlying) {
            rafId = null;
            return;
          }
        }
      } else if (mode === 'sleeping') {
        const anyFlying = priests.some((p) => p.state === 'flying');
        if (!anyFlying) {
          rafId = null;
          return;
        }
      }

      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
  }

  function runUnlockChoreography() {
    unlocked = true;
    input.blur();

    // Act 1 (0ms): Lucka shouts password, lock pops open!
    pageEl.setAttribute('data-phase', 'unlocking');
    form.hidden = true;
    luckaSpoken.hidden = false;
    luckaSpoken.textContent = '„HOVNO KLESLO!“';
    luckaBubble.classList.add('comic-bubble--shout');
    setPandaSpeech('Správně! Otevírám bránu…', 'success');
    playLockOpenSound();

    // Act 2 (900ms): Double wooden temple doors swing wide open in 3D
    schedule(() => {
      pageEl.setAttribute('data-phase', 'doors-open');
      playGateCreakSound();
    }, 900);

    // Act 3 (1650ms): Kung-Fu Panda steps out into the open doorway and offers the pulsing envelope
    schedule(() => {
      pageEl.setAttribute('data-phase', 'panda-out');
      setPandaSpeech('Správně! Tady si vem tohle a zapiš si to třeba za uši.', 'success');
      if (pandaHeldEnvelope) {
        pandaHeldEnvelope.setAttribute('tabindex', '0');
      }
    }, 1650);
  }

  // Quiet Zen Kung-Fu background music (starts immediately if unlocked, or on first tap/key)
  startPandaZenMusic();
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (unlocked) return;
    unlockAudio();
    const entered = normalizePassword(input.value);
    if (!entered) {
      input.focus();
      return;
    }
    if (entered === normalizePassword(password)) {
      runUnlockChoreography();
    } else {
      triggerWrongFeedback();
    }
  });

  if (pandaHeldEnvelope) {
    pandaHeldEnvelope.addEventListener('click', (e) => {
      e.stopPropagation();
      presentEnvelopeFromPanda();
    });
    pandaHeldEnvelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        presentEnvelopeFromPanda();
      }
    });
  }

  if (luckaHeldEnvelope) {
    luckaHeldEnvelope.addEventListener('click', (e) => {
      e.stopPropagation();
      reopenEnvelopeFromLucka();
    });
  }

  envelope3d.addEventListener('click', () => {
    if (unlocked && envelopePresented && !envelopeOpened) {
      openEnvelope();
    }
  });

  envelope3d.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && unlocked && envelopePresented && !envelopeOpened) {
      e.preventDefault();
      openEnvelope();
    }
  });

  clueCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeEnvelope();
  });

  if (envelopeBackdrop) {
    envelopeBackdrop.addEventListener('click', () => {
      if (envelopeOpened && isOverlayOpen) {
        closeEnvelope();
      }
    });
  }

  const handleEscape = (e) => {
    if (e.key === 'Escape' && envelopeOpened && isOverlayOpen) {
      closeEnvelope();
    }
  };
  document.addEventListener('keydown', handleEscape);

  // Cleanup function if router switches pages
  return () => {
    disposed = true;
    detachAudioUnlock();
    document.removeEventListener('keydown', handleEscape);
    stopPandaZenMusic();
    timers.forEach((id) => clearTimeout(id));
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler);
      resizeHandler = null;
    }
  };
}
