import {
  getAudioContext,
  isStardanceMuted,
  setStardanceMuted,
  startStardanceMusic,
  stopStardanceMusic,
  startStardanceTheme,
  stopStardanceTheme,
  setStardanceThemeVolume,
  unlockStardanceTheme,
  playStardanceFanfare,
  playStardanceApplause,
  playStardanceStepCue,
  playStardanceInterludeWhoosh,
  playStardancePaddleDing,
  playStardanceMeow,
} from './sound.js';

/**
 * StarDance 2026 (14. řada ČT) — 4-member Jury roster.
 */
const JURY_MEMBERS = [
  {
    id: 'tatiana',
    name: 'Tatiana Drexler',
    shortName: 'T. Drexler',
    accent: '#c8233c',
    hair: '#c9a063',
    dress: '#a81c34',
    skin: '#f8d2b6',
    style: 'tatiana',
  },
  {
    id: 'richard',
    name: 'Richard Genzer',
    shortName: 'R. Genzer',
    accent: '#2c5da9',
    hair: '#3e332c',
    dress: '#232c40',
    skin: '#f2c5a2',
    style: 'richard',
  },
  {
    id: 'jana',
    name: 'Jana Burkiewiczová',
    shortName: 'J. Burkiewiczová',
    accent: '#d49a2a',
    hair: '#2b201c',
    dress: '#1e1d26',
    skin: '#f7d1b4',
    style: 'jana',
  },
  {
    id: 'zdenek',
    name: 'Zdeněk Chlopčík',
    shortName: 'Z. Chlopčík',
    accent: '#3e6b58',
    hair: '#8d8c92',
    dress: '#1b2230',
    skin: '#f1c29f',
    style: 'zdenek',
  },
];

/**
 * 5 contestants, their exact puzzle step sequences (NEVER shown as text/arrows on screen!),
 * crazy dance styles, host announcements, 2026 jury jokes, and paddle scores.
 *
 * Movement legend (internal only — players deduce by watching):
 *   P = pravá strana (right), L = levá strana (left), D = dolů (down), N = nahoru (up)
 */
function buildDancers(photos) {
  return [
    {
      id: 'marta',
      roman: 'I',
      name: 'Marťa',
      danceTitle: 'Disco disky, párty párky',
      musicStyle: 'disco',
      headPhoto: photos.marta,
      headClass: 'sd-head-wrap--marta',
      steps: ['P', 'D', 'L', 'P', 'D', 'L'],
      hostId: 'marek',
      hostIntro:
        '„Jako první na parket vtrhne Marťa! Zatancuje nám čemu sama říká: Disco disky, párty párky.“',
      jurorId: 'tatiana',
      juryComment:
        '„Maťko, ruky pracovali fantasticky, boky žijú trochu vlastným životom, ale fungovalo to… len by som potrebovala viac vystreté kolienka!“',
      scores: [9, 10, 9, 8],
      themeColor: '#00c9bd',
    },
    {
      id: 'lucka',
      roman: 'II',
      name: 'Lucka',
      danceTitle: 'Baletní Kankán alá Labutí jezero',
      musicStyle: 'cancan',
      headPhoto: photos.lucka,
      headClass: 'sd-head-wrap--lucka',
      steps: ['L', 'D', 'P', 'D', 'L', 'N'],
      hostId: 'tereza',
      hostIntro:
        '„Na parket přichází Lucka a její baletní Kankán alá Labutí jezero.“',
      jurorId: 'richard',
      juryComment:
        '„Lucko, já se bál, že při tom výskoku urazíš disko kouli! Energie za deset, bezpečnost práce za tři… ale bavil jsem se královsky“',
      scores: [9, 10, 9, 9],
      themeColor: '#ff4f9a',
    },
    {
      id: 'franta',
      roman: 'III',
      name: 'Franta',
      danceTitle: 'Divoké Kovbojské Country',
      musicStyle: 'country',
      headPhoto: photos.franta,
      headClass: 'sd-head-wrap--franta',
      steps: ['D', 'P', 'N', 'D', 'D'],
      hostId: 'marek',
      hostIntro:
        '„A nyní muž, který jindy vládne vařečkou, ale dnes vytáhl kolty! Přicválal Franta a jeho Divoké Kovbojské Country.“',
      jurorId: 'zdenek',
      juryComment:
        '„Franto, vy máte držení těla jako nějaké dřevo. Skoro to vypadalo jakože snad ani nemůžete ohnout záda.“',
      scores: [8, 9, 9, 8],
      themeColor: '#e67e22',
    },
    {
      id: 'honza',
      roman: 'IV',
      name: 'Honza',
      danceTitle: 'Old-School Hip-Hop',
      musicStyle: 'hiphop',
      headPhoto: photos.honza,
      headClass: 'sd-head-wrap--honza',
      steps: ['L', 'D', 'P', 'D', 'L'],
      hostId: 'tereza',
      hostIntro:
        '„Má kšilt dozadu, zlatý řetěz a zatančí Old-School Hip-Hop. Honza se zřejmě cítí jako gangster. Důkaz, že moc GTA škodí.“',
      jurorId: 'jana',
      juryComment:
        '„Honzo, nemůžu nic vytknout! Ze začátku jsem měla trochu pochyby, ale hned co jste mi zamířil pistolí na hlavu vidím jasně, že si zasloužíte plný počet bodů.“',
      scores: [10, 10, 10, 10],
      themeColor: '#f5b82e',
    },
    {
      id: 'martin',
      roman: 'V',
      name: 'Martin',
      danceTitle: 'Havajské Hula-Techno',
      musicStyle: 'hulatechno',
      headPhoto: photos.martin,
      headClass: 'sd-head-wrap--martin',
      steps: ['P', 'D', 'L', 'D', 'P'],
      hostId: 'marek',
      hostIntro:
        '„A na závěr ryzí exotika! Martin v palmové sukni rozpoutá Havajské Hula-Techno — kdyby tohle viděli na Havaji, okamžitě vyhlásí stav pohotovosti.“',
      jurorId: 'richard',
      juryComment:
        '„Martine, já nevím, jestli jsi tančil hula, nebo se snažil setřást vosu ze sukně… ale tu desítku ti dám už jen za ten odzbrojující úsměv!“',
      scores: [9, 10, 9, 8],
      themeColor: '#66d947',
    },
  ];
}

/**
 * Illustrated StarDance 2026 Grand Ballroom Backdrop SVG
 */
function createBallroomBackdropSvg() {
  return `
    <svg viewBox="0 0 1120 630" preserveAspectRatio="xMidYMid slice" class="sd-bg-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sdWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1124"/>
          <stop offset="55%" stop-color="#17203d"/>
          <stop offset="100%" stop-color="#221928"/>
        </linearGradient>
        <radialGradient id="sdArchGlow" cx="50%" cy="38%" r="52%">
          <stop offset="0%" stop-color="#ffdc7a" stop-opacity="0.34"/>
          <stop offset="55%" stop-color="#c9842c" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#0b1124" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sdGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0a6"/>
          <stop offset="45%" stop-color="#e5b143"/>
          <stop offset="100%" stop-color="#9e6b17"/>
        </linearGradient>
        <linearGradient id="sdCurtainL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4e0c18"/>
          <stop offset="45%" stop-color="#8b182a"/>
          <stop offset="80%" stop-color="#68101f"/>
          <stop offset="100%" stop-color="#420913"/>
        </linearGradient>
        <linearGradient id="sdCurtainR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stop-color="#4e0c18"/>
          <stop offset="45%" stop-color="#8b182a"/>
          <stop offset="80%" stop-color="#68101f"/>
          <stop offset="100%" stop-color="#420913"/>
        </linearGradient>
        <linearGradient id="sdFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5d3620"/>
          <stop offset="28%" stop-color="#8b5530"/>
          <stop offset="72%" stop-color="#a56a3c"/>
          <stop offset="100%" stop-color="#6b3e22"/>
        </linearGradient>
        <radialGradient id="sdFloorSheen" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stop-color="#ffe7a8" stop-opacity="0.36"/>
          <stop offset="60%" stop-color="#f2b84b" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Deep Ballroom Studio Wall -->
      <rect width="1120" height="415" fill="url(#sdWallGrad)"/>
      <rect width="1120" height="415" fill="url(#sdArchGlow)"/>

      <!-- Subtle Art-Deco Golden Sunburst Rays behind Center Arch -->
      <g opacity="0.16" stroke="#f7d57c" stroke-width="2">
        <line x1="560" y1="265" x2="180" y2="40"/>
        <line x1="560" y1="265" x2="310" y2="15"/>
        <line x1="560" y1="265" x2="440" y2="0"/>
        <line x1="560" y1="265" x2="560" y2="0"/>
        <line x1="560" y1="265" x2="680" y2="0"/>
        <line x1="560" y1="265" x2="810" y2="15"/>
        <line x1="560" y1="265" x2="940" y2="40"/>
      </g>

      <!-- Starry Gala Lights in Background -->
      <g fill="#ffe9a3" opacity="0.72">
        <circle cx="240" cy="78" r="2.8"/><circle cx="295" cy="118" r="2"/>
        <circle cx="350" cy="64" r="3.2"/><circle cx="425" cy="94" r="2.2"/>
        <circle cx="695" cy="94" r="2.2"/><circle cx="770" cy="64" r="3.2"/>
        <circle cx="825" cy="118" r="2"/><circle cx="880" cy="78" r="2.8"/>
        <circle cx="215" cy="164" r="2.2"/><circle cx="905" cy="164" r="2.2"/>
      </g>

      <!-- Grand Art-Deco Golden Ballroom Archway -->
      <path d="M235 415 L235 205 C235 88 380 42 560 42 C740 42 885 88 885 205 L885 415"
        fill="rgba(14, 20, 40, 0.48)" stroke="url(#sdGoldGrad)" stroke-width="6"/>
      <path d="M258 415 L258 212 C258 108 394 64 560 64 C726 64 862 108 862 212 L862 415"
        fill="none" stroke="#f7dc84" stroke-width="2" stroke-dasharray="8 8" opacity="0.62"/>

      <!-- Distant MoonDance Orchestra Silhouettes on Upper Balcony -->
      <g opacity="0.28" fill="#090d1b">
        <rect x="275" y="185" width="570" height="8" rx="3" fill="#b58129"/>
        <!-- Brass & Strings silhouettes -->
        <circle cx="330" cy="158" r="10"/><rect x="320" y="169" width="20" height="18" rx="5"/>
        <circle cx="385" cy="155" r="10"/><rect x="375" y="166" width="20" height="21" rx="5"/>
        <path d="M396 164 L415 154 L417 162 L396 169 Z" fill="#e5b143"/>
        <circle cx="735" cy="155" r="10"/><rect x="725" y="166" width="20" height="21" rx="5"/>
        <circle cx="790" cy="158" r="10"/><rect x="780" y="169" width="20" height="18" rx="5"/>
      </g>

      <!-- Warm Golden Fairy Bulb Garland -->
      <path d="M165 55 Q360 112 560 64 Q760 112 955 55" fill="none" stroke="#d9a43b" stroke-width="2.4" opacity="0.78"/>
      <g fill="#fff2b8">
        <circle cx="235" cy="76" r="4"/><circle cx="315" cy="88" r="4"/><circle cx="400" cy="86" r="4"/>
        <circle cx="482" cy="76" r="4"/><circle cx="638" cy="76" r="4"/><circle cx="720" cy="86" r="4"/>
        <circle cx="805" cy="88" r="4"/><circle cx="885" cy="76" r="4"/>
      </g>

      <!-- Glossy Mahogany Parquet Dance Floor -->
      <polygon points="0,390 1120,390 1120,630 0,630" fill="url(#sdFloorGrad)"/>
      <line x1="0" y1="390" x2="1120" y2="390" stroke="url(#sdGoldGrad)" stroke-width="5"/>

      <!-- Perspective Parquet Plank Lines -->
      <g stroke="#4b2914" stroke-width="1.8" opacity="0.45">
        <line x1="0" y1="432" x2="1120" y2="432"/>
        <line x1="0" y1="482" x2="1120" y2="482"/>
        <line x1="0" y1="542" x2="1120" y2="542"/>
        <line x1="0" y1="605" x2="1120" y2="605"/>
        <line x1="210" y1="390" x2="40" y2="630"/>
        <line x1="350" y1="390" x2="255" y2="630"/>
        <line x1="465" y1="390" x2="430" y2="630"/>
        <line x1="560" y1="390" x2="560" y2="630"/>
        <line x1="655" y1="390" x2="690" y2="630"/>
        <line x1="770" y1="390" x2="865" y2="630"/>
        <line x1="910" y1="390" x2="1080" y2="630"/>
      </g>

      <!-- Central StarDance Golden Floor Inlay -->
      <g transform="translate(560, 515)">
        <ellipse rx="235" ry="64" fill="none" stroke="url(#sdGoldGrad)" stroke-width="4.5" opacity="0.72"/>
        <ellipse rx="212" ry="56" fill="rgba(255, 224, 130, 0.08)" stroke="#f7dc84" stroke-width="1.8" stroke-dasharray="10 7" opacity="0.58"/>
        <!-- Perspective 5-point star -->
        <polygon points="0,-46 28,-12 96,-10 42,12 62,46 0,24 -62,46 -42,12 -96,-10 -28,-12"
          fill="rgba(247, 214, 114, 0.22)" stroke="#f7dc84" stroke-width="2.4" opacity="0.78"/>
      </g>
      <rect y="390" width="1120" height="240" fill="url(#sdFloorSheen)"/>

      <!-- Lush Velvet Crimson Stage Curtains (Left & Right Wings) -->
      <g>
        <!-- Left Curtain -->
        <path d="M0 0 L195 0 C180 125 148 250 112 415 L0 415 Z" fill="url(#sdCurtainL)" stroke="#241914" stroke-width="3.5"/>
        <path d="M44 0 C40 135 34 265 26 415" stroke="#470a15" stroke-width="5" fill="none" opacity="0.65"/>
        <path d="M98 0 C92 135 80 265 66 415" stroke="#b3243b" stroke-width="4" fill="none" opacity="0.4"/>
        <path d="M148 0 C138 125 118 245 94 370" stroke="#470a15" stroke-width="4.5" fill="none" opacity="0.55"/>
        <!-- Golden tieback cord left -->
        <path d="M0 245 Q65 262 126 244" fill="none" stroke="url(#sdGoldGrad)" stroke-width="7" stroke-linecap="round"/>
        <circle cx="126" cy="244" r="8" fill="#f7dc84" stroke="#241914" stroke-width="2"/>

        <!-- Right Curtain -->
        <path d="M1120 0 L925 0 C940 125 972 250 1008 415 L1120 415 Z" fill="url(#sdCurtainR)" stroke="#241914" stroke-width="3.5"/>
        <path d="M1076 0 C1080 135 1086 265 1094 415" stroke="#470a15" stroke-width="5" fill="none" opacity="0.65"/>
        <path d="M1022 0 C1028 135 1040 265 1054 415" stroke="#b3243b" stroke-width="4" fill="none" opacity="0.4"/>
        <path d="M972 0 C982 125 1002 245 1026 370" stroke="#470a15" stroke-width="4.5" fill="none" opacity="0.55"/>
        <!-- Golden tieback cord right -->
        <path d="M1120 245 Q1055 262 994 244" fill="none" stroke="url(#sdGoldGrad)" stroke-width="7" stroke-linecap="round"/>
        <circle cx="994" cy="244" r="8" fill="#f7dc84" stroke="#241914" stroke-width="2"/>

        <!-- Upper Crimson Pelmet Swag -->
        <path d="M0 0 L1120 0 L1120 26 Q980 62 840 28 Q700 58 560 28 Q420 58 280 28 Q140 62 0 26 Z"
          fill="#7a1324" stroke="#241914" stroke-width="3"/>
        <path d="M0 24 Q140 60 280 26 Q420 56 560 26 Q700 56 840 26 Q980 60 1120 24"
          fill="none" stroke="url(#sdGoldGrad)" stroke-width="4.5"/>
      </g>

      <!-- Warm Foreground Audience Silhouettes at Bottom Corners -->
      <g fill="#0c0e18" opacity="0.72">
        <circle cx="34" cy="604" r="20"/><ellipse cx="34" cy="634" rx="34" ry="20"/>
        <circle cx="84" cy="614" r="18"/><ellipse cx="84" cy="640" rx="30" ry="18"/>
        <circle cx="1086" cy="604" r="20"/><ellipse cx="1086" cy="634" rx="34" ry="20"/>
        <circle cx="1036" cy="614" r="18"/><ellipse cx="1036" cy="640" rx="30" ry="18"/>
      </g>
    </svg>
  `;
}

/**
 * Marek Eben — Beloved gentleman host outfit (black tuxedo, bow tie, microphone & cue card)
 * designed to pair seamlessly with his real photo head cutout.
 */
function createMarekSvg() {
  return `
    <svg viewBox="0 74 150 146" class="sd-host-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="75" cy="212" rx="34" ry="7" fill="rgba(0,0,0,0.34)"/>
      <!-- Trousers & dress shoes -->
      <path d="M56 154 L72 154 L70 202 L54 202 Z" fill="#181b24" stroke="#241914" stroke-width="2.8"/>
      <path d="M78 154 L94 154 L96 202 L80 202 Z" fill="#181b24" stroke="#241914" stroke-width="2.8"/>
      <ellipse cx="60" cy="206" rx="12" ry="5.5" fill="#111" stroke="#241914" stroke-width="2.4"/>
      <ellipse cx="90" cy="206" rx="12" ry="5.5" fill="#111" stroke="#241914" stroke-width="2.4"/>

      <!-- Subtle neck stub behind photo head -->
      <rect x="68" y="76" width="14" height="14" rx="5" fill="#e5b38c" stroke="#241914" stroke-width="2.2"/>

      <!-- Classic Black Tuxedo Jacket -->
      <g class="sd-host-torso">
        <path d="M46 92 C48 82 102 82 104 92 L106 158 L44 158 Z" fill="#1e222e" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <!-- White dress shirt V -->
        <polygon points="62,86 88,86 75,126" fill="#fffdf7" stroke="#241914" stroke-width="2"/>
        <!-- Satin lapels -->
        <polygon points="62,86 52,102 72,126" fill="#2c3244" stroke="#241914" stroke-width="2"/>
        <polygon points="88,86 98,102 78,126" fill="#2c3244" stroke="#241914" stroke-width="2"/>
        <!-- Bow tie -->
        <polygon points="64,90 75,95 64,100" fill="#14161e" stroke="#241914" stroke-width="1.8"/>
        <polygon points="86,90 75,95 86,100" fill="#14161e" stroke="#241914" stroke-width="1.8"/>
        <circle cx="75" cy="95" r="3" fill="#2b2f3d"/>
        <!-- Pocket square gold -->
        <polygon points="86,108 97,104 95,112" fill="#f7dc84"/>
      </g>

      <!-- Left arm holding cue card -->
      <g class="sd-host-arm-other">
        <path d="M48 96 C32 108 32 132 45 138" fill="none" stroke="#1e222e" stroke-width="11" stroke-linecap="round"/>
        <path d="M48 96 C32 108 32 132 45 138" fill="none" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="26" y="122" width="22" height="16" rx="3" fill="#fff7da" stroke="#c9932c" stroke-width="2" transform="rotate(-12 37 130)"/>
        <circle cx="45" cy="138" r="6.5" fill="#f5cca8" stroke="#241914" stroke-width="2.4"/>
      </g>

      <!-- Right arm holding StarDance mic -->
      <g class="sd-host-arm-mic">
        <path d="M102 96 C118 106 122 122 108 130" fill="none" stroke="#1e222e" stroke-width="11" stroke-linecap="round"/>
        <path d="M102 96 C118 106 122 122 108 130" fill="none" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Microphone -->
        <line x1="108" y1="130" x2="117" y2="108" stroke="#2a2d36" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="119" cy="104" r="6.5" fill="#d9dfe8" stroke="#241914" stroke-width="2.2"/>
        <circle cx="107" cy="130" r="6.5" fill="#f5cca8" stroke="#241914" stroke-width="2.4"/>
      </g>
    </svg>
  `;
}

/**
 * Tereza Kostková — Radiant host outfit (shimmering ruby-gold evening gown & microphone)
 * designed to pair seamlessly with her real photo head cutout.
 */
function createTerezaSvg() {
  return `
    <svg viewBox="0 74 150 146" class="sd-host-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="75" cy="212" rx="38" ry="7" fill="rgba(0,0,0,0.34)"/>

      <!-- Subtle neck stub behind photo head -->
      <rect x="69" y="75" width="12" height="14" rx="5" fill="#ecc09e" stroke="#241914" stroke-width="2.2"/>

      <!-- Glamorous Ruby & Gold Evening Gown -->
      <g class="sd-host-torso">
        <path d="M54 90 C60 84 90 84 96 90 L102 138 L114 206 L36 206 L48 138 Z"
          fill="#b81d38" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <!-- Sparkling golden sash & shimmer accents -->
        <path d="M49 132 Q75 142 101 132 L100 142 Q75 152 50 142 Z" fill="#f7dc84" stroke="#241914" stroke-width="2"/>
        <circle cx="62" cy="110" r="2.2" fill="#ffe99c"/><circle cx="86" cy="108" r="2.2" fill="#ffe99c"/>
        <circle cx="75" cy="120" r="2.5" fill="#ffe99c"/><circle cx="66" cy="168" r="2.2" fill="#ffe99c"/>
        <circle cx="88" cy="176" r="2.2" fill="#ffe99c"/>
      </g>

      <!-- Left arm holding StarDance microphone (toward center stage) -->
      <g class="sd-host-arm-mic">
        <path d="M52 94 C34 104 30 120 44 128" fill="none" stroke="#f8d2b4" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M52 94 C34 104 30 120 44 128" fill="none" stroke="#241914" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="44" y1="128" x2="34" y2="106" stroke="#2a2d36" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="32" cy="102" r="6.5" fill="#f7dc84" stroke="#241914" stroke-width="2.2"/>
        <circle cx="44" cy="128" r="6" fill="#f8d2b4" stroke="#241914" stroke-width="2.2"/>
      </g>

      <!-- Right graceful arm -->
      <g class="sd-host-arm-other">
        <path d="M98 94 C114 108 114 130 102 138" fill="none" stroke="#f8d2b4" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M98 94 C114 108 114 130 102 138" fill="none" stroke="#241914" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="102" cy="138" r="6" fill="#f8d2b4" stroke="#241914" stroke-width="2.2"/>
      </g>
    </svg>
  `;
}

/**
 * Illustrated 2026 Jury Member shoulders/outfit sitting behind the golden StarDance jury desk,
 * paired with each juror's real photo head cutout.
 */
function createJurorSvg(juror) {
  let extras = '';

  if (juror.style === 'tatiana') {
    extras = `
      <!-- Pearl necklace -->
      <circle cx="48" cy="92" r="3" fill="#fffdf7" stroke="#241914" stroke-width="1.4"/>
      <circle cx="56" cy="95" r="3" fill="#fffdf7" stroke="#241914" stroke-width="1.4"/>
      <circle cx="64" cy="95" r="3" fill="#fffdf7" stroke="#241914" stroke-width="1.4"/>
      <circle cx="72" cy="92" r="3" fill="#fffdf7" stroke="#241914" stroke-width="1.4"/>
    `;
  } else if (juror.style === 'richard') {
    extras = `
      <!-- Open shirt collar -->
      <polygon points="52,85 68,85 60,104" fill="#fffdf7" stroke="#241914" stroke-width="1.8"/>
    `;
  } else if (juror.style === 'jana') {
    extras = `
      <!-- Artistic golden collar accent -->
      <path d="M46 88 Q60 99 74 88" fill="none" stroke="#f7dc84" stroke-width="4.2" stroke-linecap="round"/>
    `;
  } else {
    // Zdeněk Chlopčík — classic sharp suit + crimson tie
    extras = `
      <!-- Shirt + crimson tie -->
      <polygon points="50,85 70,85 60,108" fill="#fffdf7" stroke="#241914" stroke-width="1.8"/>
      <polygon points="57,88 63,88 65,107 60,113 55,107" fill="#b82334" stroke="#241914" stroke-width="1.6"/>
    `;
  }

  return `
    <svg viewBox="0 74 120 42" class="sd-juror-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Subtle neck stub behind photo head -->
      <rect x="53" y="75" width="14" height="14" rx="4" fill="${juror.skin}" stroke="#241914" stroke-width="2.2"/>
      <!-- Shoulders / Outfit -->
      <path d="M24 94 C28 82 92 82 96 94 L102 116 L18 116 Z" fill="${juror.dress}" stroke="#241914" stroke-width="3"/>
      ${extras}
    </svg>
  `;
}

/**
 * Lucky Asian Waving Cat (Maneki-neko) ceramic body with crimson bib, golden bell,
 * shiny koban coin, and articulated waving paw — topped with Martin Kumžák's real head!
 */
function createKumzakCatSvg() {
  return `
    <svg viewBox="0 0 210 185" class="sd-kumzak-cat-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="manekiPorcelainGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#fff4e0"/>
          <stop offset="100%" stop-color="#ebd5b3"/>
        </linearGradient>
        <linearGradient id="manekiGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff3a1"/>
          <stop offset="50%" stop-color="#f5c23d"/>
          <stop offset="100%" stop-color="#b87c14"/>
        </linearGradient>
      </defs>

      <!-- Plush Crimson-Gold Silk Cushion -->
      <ellipse cx="105" cy="166" rx="74" ry="16" fill="#9c1428" stroke="#241914" stroke-width="3.4"/>
      <ellipse cx="105" cy="161" rx="68" ry="12" fill="#c8233c" stroke="#f7dc84" stroke-width="2.4"/>

      <!-- Curled Lucky Cat Tail on Left -->
      <path d="M60 144 C26 144 18 112 34 102 C44 96 52 108 44 116 C38 122 44 134 62 134 Z"
        fill="url(#manekiPorcelainGrad)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- Plump Maneki-Neko Sitting Cat Body -->
      <path d="M62 42 C68 28 142 28 148 42 C164 68 172 118 158 148 C146 164 64 164 52 148 C38 118 46 68 62 42 Z"
        fill="url(#manekiPorcelainGrad)" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>

      <!-- Sitting Paws tucked on Cushion -->
      <ellipse cx="76" cy="152" rx="18" ry="11" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
      <ellipse cx="134" cy="152" rx="18" ry="11" fill="#fffdf7" stroke="#241914" stroke-width="3"/>

      <!-- Left Paw holding Giant Golden Koban Coin ("Moondance") -->
      <ellipse cx="66" cy="106" rx="17" ry="14" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
      <rect x="40" y="76" width="38" height="54" rx="18" fill="url(#manekiGoldGrad)" stroke="#241914" stroke-width="3" transform="rotate(-12 59 103)"/>
      <text x="59" y="109" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="22" font-weight="800" fill="#5e3a06" transform="rotate(-12 59 103)">♪</text>

      <!-- Crimson Lucky Bib & Giant Golden Bell Collar -->
      <path d="M66 38 Q105 74 144 38 L138 56 Q105 90 72 56 Z" fill="#d11f38" stroke="#241914" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M66 36 Q105 56 144 36" fill="none" stroke="#ffd84d" stroke-width="6" stroke-linecap="round"/>
      <circle cx="105" cy="58" r="12" fill="url(#manekiGoldGrad)" stroke="#241914" stroke-width="2.8"/>
      <line x1="96" y1="58" x2="114" y2="58" stroke="#241914" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="105" cy="61" r="2.6" fill="#241914"/>

      <!-- Articulated Raised Waving Lucky Cat Paw! -->
      <g class="sd-kumzak-paw">
        <path d="M142 84 C162 76 178 48 172 22 C169 10 151 8 145 20 C140 32 138 54 134 66 Z"
          fill="url(#manekiPorcelainGrad)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Cute Pink Cat Paw Beans -->
        <ellipse cx="158" cy="24" rx="7" ry="6" fill="#ff8fab"/>
        <circle cx="151" cy="15" r="3" fill="#ff8fab"/>
        <circle cx="158" cy="13" r="3" fill="#ff8fab"/>
        <circle cx="165" cy="16" r="3" fill="#ff8fab"/>
      </g>
    </svg>
  `;
}

/**
 * Optional cute SVG costume hat/accessory layered right onto a dancer's photo head!
 */
function createHeadAccessorySvg(dancerId) {
  if (dancerId === 'marta') {
    // Sparkling Golden Disco-Star Headband!
    return `
      <svg viewBox="0 0 140 70" class="sd-head-acc sd-head-acc--marta" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 58 Q70 28 114 58" fill="none" stroke="#ffd84d" stroke-width="6" stroke-linecap="round"/>
        <path d="M26 58 Q70 28 114 58" fill="none" stroke="#241914" stroke-width="2" stroke-linecap="round"/>
        <polygon points="70,8 77,25 95,26 81,37 86,54 70,44 54,54 59,37 45,26 63,25"
          fill="#ffe659" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="70" cy="32" r="5" fill="#00e0d1"/>
      </svg>
    `;
  }
  if (dancerId === 'lucka') {
    // Golden Swan Lake Ballet Tiara with snowy white swan feathers!
    return `
      <svg viewBox="0 0 130 68" class="sd-head-acc sd-head-acc--lucka" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Side white swan feathers -->
        <path d="M36 46 C18 32 14 14 26 8 C36 16 40 30 44 44 Z" fill="#fffdf7" stroke="#241914" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M94 46 C112 32 116 14 104 8 C94 16 90 30 86 44 Z" fill="#fffdf7" stroke="#241914" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Golden ballet tiara crown -->
        <path d="M34 52 L42 26 L54 38 L65 16 L76 38 L88 26 L96 52 Q65 44 34 52 Z"
          fill="#ffe14d" stroke="#241914" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="65" cy="36" r="4.5" fill="#7ce8ff" stroke="#241914" stroke-width="1.8"/>
      </svg>
    `;
  }
  if (dancerId === 'franta') {
    // Glorious Golden-Starred Western Cowboy Hat resting cleanly across his hairline!
    return `
      <svg viewBox="0 0 200 96" class="sd-head-acc sd-head-acc--franta" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Crown -->
        <path d="M52 66 L62 18 C72 10 88 20 100 22 C112 20 128 10 138 18 L148 66 Z"
          fill="#8c431f" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Crimson & gold hatband -->
        <path d="M54 55 L146 55 L148 66 L52 66 Z" fill="#c92334" stroke="#241914" stroke-width="2.8"/>
        <!-- Curled cowboy brim -->
        <path d="M12 64 C32 82 168 82 188 64 C174 54 152 64 100 64 C48 64 26 54 12 64 Z"
          fill="#a8562b" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Golden sheriff star badge on hat -->
        <polygon points="100,32 104,43 116,43 106,50 110,60 100,53 90,60 94,50 84,43 96,43"
          fill="#ffd84d" stroke="#241914" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>
    `;
  }
  if (dancerId === 'martin') {
    // Bright tropical coral hibiscus flower tucked playfully behind his ear!
    return `
      <svg viewBox="0 0 90 90" class="sd-head-acc sd-head-acc--martin" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(45,45)">
          <circle cx="0" cy="-22" r="16" fill="#ff4d79" stroke="#241914" stroke-width="2.8"/>
          <circle cx="21" cy="-7" r="16" fill="#ff5f87" stroke="#241914" stroke-width="2.8"/>
          <circle cx="13" cy="18" r="16" fill="#ff4d79" stroke="#241914" stroke-width="2.8"/>
          <circle cx="-13" cy="18" r="16" fill="#ff5f87" stroke="#241914" stroke-width="2.8"/>
          <circle cx="-21" cy="-7" r="16" fill="#ff4d79" stroke="#241914" stroke-width="2.8"/>
          <circle cx="0" cy="0" r="10" fill="#ffe14d" stroke="#241914" stroke-width="2.5"/>
        </g>
      </svg>
    `;
  }
  return '';
}

/**
 * 5 bespoke, hilarious articulated SVG dance costumes (each has .sd-leg-left, .sd-leg-right,
 * .sd-torso, .sd-arm-left, .sd-arm-right so CSS choreography drives every limb clearly!).
 */
function createDancerBodySvg(dancerId) {
  if (dancerId === 'marta') {
    // MARŤA — Disco disky, párty párky (Neon Disco Sausage / Párek Costume + Glued Holographic CD Discs!)
    return `
      <svg viewBox="0 0 220 250" class="sd-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <!-- Neon Disco Sausage (Párek) Glossy Gradient -->
          <linearGradient id="martaParekGrad" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stop-color="#ff6b4a"/>
            <stop offset="32%" stop-color="#ff3b7f"/>
            <stop offset="72%" stop-color="#e32652"/>
            <stop offset="100%" stop-color="#a81349"/>
          </linearGradient>
          <!-- Neon Cyan/Magenta Disco Flared Pants -->
          <linearGradient id="martaDiscoLegGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#00f0df"/>
            <stop offset="55%" stop-color="#00a8c6"/>
            <stop offset="100%" stop-color="#7a1fa2"/>
          </linearGradient>
          <!-- Holographic Shiny CD Disc Base & Rainbow Prism Reflection -->
          <linearGradient id="martaCdGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="22%" stop-color="#9beeff"/>
            <stop offset="45%" stop-color="#ff9be6"/>
            <stop offset="68%" stop-color="#fff48f"/>
            <stop offset="86%" stop-color="#9effd6"/>
            <stop offset="100%" stop-color="#d2dcff"/>
          </linearGradient>
        </defs>

        <!-- Left Neon Disco Flared Leg + Platform Boot -->
        <g class="sd-leg-left">
          <path d="M84 132 L108 132 L104 218 L66 218 Z" fill="url(#martaDiscoLegGrad)" stroke="#241914" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M70 202 L105 202" stroke="#ffe14d" stroke-width="5"/>
          <path d="M62 216 L104 216 L106 238 L56 238 C54 228 57 220 62 216 Z" fill="#fffdf7" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <rect x="56" y="230" width="50" height="8" rx="3" fill="#ff2e88" stroke="#241914" stroke-width="2.4"/>
        </g>

        <!-- Right Neon Disco Flared Leg + Platform Boot -->
        <g class="sd-leg-right">
          <path d="M112 132 L136 132 L154 218 L116 218 Z" fill="url(#martaDiscoLegGrad)" stroke="#241914" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M115 202 L150 202" stroke="#ffe14d" stroke-width="5"/>
          <path d="M116 216 L158 216 C163 220 166 228 164 238 L114 238 Z" fill="#fffdf7" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <rect x="114" y="230" width="50" height="8" rx="3" fill="#ff2e88" stroke="#241914" stroke-width="2.4"/>
        </g>

        <!-- Neon Disco Párek (Sausage) Costume Torso + Glued CD Discs! -->
        <g class="sd-torso">
          <!-- Twisted casing nub at bottom of sausage costume -->
          <polygon points="103,138 117,138 122,150 98,150" fill="#ff9d42" stroke="#241914" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Plump Glossy Neon Sausage (Párek) Body -->
          <path d="M68 48 C68 18 152 18 152 48 L155 112 C155 142 65 142 65 112 Z"
            fill="url(#martaParekGrad)" stroke="#241914" stroke-width="3.8" stroke-linejoin="round"/>
          <!-- Glossy sausage highlight curve -->
          <path d="M80 42 C80 30 92 26 102 26" fill="none" stroke="#ffd2dc" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>
          <!-- Neon cyan & mustard-gold disco squiggle sauce line -->
          <path d="M72 68 Q88 54 102 68 T132 68 T150 64" fill="none" stroke="#00f7e5" stroke-width="5" stroke-linecap="round"/>
          <path d="M70 116 Q88 103 108 116 T149 114" fill="none" stroke="#ffe14d" stroke-width="5" stroke-linecap="round"/>

          <!-- CD Disc #1 (Top-Left Chest) -->
          <g transform="translate(88, 50) rotate(-14)">
            <circle cx="0" cy="0" r="17" fill="url(#martaCdGrad)" stroke="#241914" stroke-width="2.4"/>
            <path d="M-12,-8 L12,8 M-8,12 L8,-12" stroke="#ffffff" stroke-width="2.2" opacity="0.75"/>
            <circle cx="0" cy="0" r="5.2" fill="#e6f7ff" stroke="#241914" stroke-width="1.6"/>
            <circle cx="0" cy="0" r="2.6" fill="#ff3b7f" stroke="#241914" stroke-width="1.4"/>
          </g>

          <!-- CD Disc #2 (Top-Right Chest) -->
          <g transform="translate(132, 46) rotate(22)">
            <circle cx="0" cy="0" r="15.5" fill="url(#martaCdGrad)" stroke="#241914" stroke-width="2.4"/>
            <path d="M-11,-7 L11,7 M-7,11 L7,-11" stroke="#00f7e5" stroke-width="2" opacity="0.68"/>
            <circle cx="0" cy="0" r="4.8" fill="#e6f7ff" stroke="#241914" stroke-width="1.6"/>
            <circle cx="0" cy="0" r="2.4" fill="#ff3b7f" stroke="#241914" stroke-width="1.4"/>
          </g>

          <!-- CD Disc #3 (Center Belly Hero Disc) -->
          <g transform="translate(110, 90) rotate(8)">
            <circle cx="0" cy="0" r="20" fill="url(#martaCdGrad)" stroke="#241914" stroke-width="2.6"/>
            <polygon points="-14,-8 -4,-15 0,0" fill="#ff47b6" opacity="0.45"/>
            <polygon points="14,8 4,15 0,0" fill="#00f7e5" opacity="0.48"/>
            <circle cx="0" cy="0" r="6" fill="#fffdf7" stroke="#241914" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="3" fill="#ff3b7f" stroke="#241914" stroke-width="1.5"/>
          </g>

          <!-- CD Disc #4 (Lower Side) -->
          <g transform="translate(80, 108) rotate(-25)">
            <circle cx="0" cy="0" r="13" fill="url(#martaCdGrad)" stroke="#241914" stroke-width="2.2"/>
            <circle cx="0" cy="0" r="4" fill="#fffdf7" stroke="#241914" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="2" fill="#e32652"/>
          </g>

          <!-- Tiny Disco Sparkles around the CDs -->
          <circle cx="141" cy="84" r="3" fill="#ffe14d"/>
          <circle cx="136" cy="112" r="2.8" fill="#00f7e5"/>
          <circle cx="110" cy="36" r="2.8" fill="#fffdf7"/>
        </g>

        <!-- Articulated Neon Disco Arms emerging from the párek costume! -->
        <g class="sd-arm-left">
          <path d="M72 52 C48 64 38 82 32 98" fill="none" stroke="#241914" stroke-width="22" stroke-linecap="round"/>
          <path d="M72 52 C48 64 38 82 32 98" fill="none" stroke="#00e5d5" stroke-width="15.5" stroke-linecap="round"/>
          <rect x="24" y="85" width="18" height="10" rx="4" fill="#ffe14d" stroke="#241914" stroke-width="2.4" transform="rotate(24 33 90)"/>
          <circle cx="29" cy="102" r="10.5" fill="#f7ccb0" stroke="#241914" stroke-width="2.8"/>
        </g>
        <g class="sd-arm-right">
          <path d="M148 52 C172 64 182 82 188 98" fill="none" stroke="#241914" stroke-width="22" stroke-linecap="round"/>
          <path d="M148 52 C172 64 182 82 188 98" fill="none" stroke="#00e5d5" stroke-width="15.5" stroke-linecap="round"/>
          <rect x="178" y="85" width="18" height="10" rx="4" fill="#ffe14d" stroke="#241914" stroke-width="2.4" transform="rotate(-24 187 90)"/>
          <circle cx="191" cy="102" r="10.5" fill="#f7ccb0" stroke="#241914" stroke-width="2.8"/>
        </g>
      </svg>
    `;
  }

  if (dancerId === 'lucka') {
    // LUCKA — Baletní Kankán alá Labutí jezero (Snowy-White Swan Costume, Feathered Wings, Swan-Neck Tutu & Ballet Slippers!)
    return `
      <svg viewBox="0 0 220 250" class="sd-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="swanFeatherGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="70%" stop-color="#eaf6ff"/>
            <stop offset="100%" stop-color="#cce5f7"/>
          </linearGradient>
        </defs>
        <!-- Ballet Legs & White Pointe Slippers -->
        <g class="sd-leg-left">
          <path d="M92 142 L86 222" stroke="#241914" stroke-width="19" stroke-linecap="round"/>
          <path d="M92 142 L86 222" stroke="#fffdf7" stroke-width="13" stroke-linecap="round"/>
          <!-- Fluffy white ankle feather cuff -->
          <ellipse cx="87" cy="202" rx="14" ry="8" fill="#ffffff" stroke="#241914" stroke-width="2.4"/>
          <ellipse cx="80" cy="228" rx="17" ry="8.5" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
          <path d="M72 226 L94 226" stroke="#ff7aa8" stroke-width="2.5"/>
        </g>
        <g class="sd-leg-right">
          <path d="M128 142 L134 222" stroke="#241914" stroke-width="19" stroke-linecap="round"/>
          <path d="M128 142 L134 222" stroke="#fffdf7" stroke-width="13" stroke-linecap="round"/>
          <!-- Fluffy white ankle feather cuff -->
          <ellipse cx="133" cy="202" rx="14" ry="8" fill="#ffffff" stroke="#241914" stroke-width="2.4"/>
          <ellipse cx="140" cy="228" rx="17" ry="8.5" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
          <path d="M126 226 L148 226" stroke="#ff7aa8" stroke-width="2.5"/>
        </g>

        <!-- Snowy-White Swan Bodice + Fluffy Layered Feather Tutu + Classic Funny Swan-Neck Ring! -->
        <g class="sd-torso">
          <!-- Graceful curved white Swan Tail Feathers behind waist -->
          <path d="M142 104 C174 88 188 102 178 124 C166 130 148 128 136 122 Z"
            fill="url(#swanFeatherGrad)" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
          <!-- White Pearlescent Swan Corset Bodice -->
          <path d="M80 30 L140 30 L132 114 L88 114 Z" fill="url(#swanFeatherGrad)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Golden & Cyan Swan Lake Breastplate Trim -->
          <path d="M84 36 Q110 56 136 36" fill="none" stroke="#ffd84d" stroke-width="4" stroke-linecap="round"/>
          <path d="M94 56 L110 74 L126 56" fill="none" stroke="#7ce8ff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="110" cy="52" r="5" fill="#ffe14d" stroke="#241914" stroke-width="2"/>

          <!-- Layered White Feathered Swan Tutu -->
          <path d="M84 106 C50 112 32 134 44 154 C62 168 84 156 110 164 C136 156 158 168 176 154 C188 134 170 112 136 106 Z"
            fill="url(#swanFeatherGrad)" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M86 108 C62 114 52 132 62 146 C78 154 94 146 110 150 C126 146 142 154 158 146 C168 132 158 114 134 108 Z"
            fill="#ffffff" stroke="#7ce8ff" stroke-width="2.2" opacity="0.92"/>
          <!-- Gold Swan Belt -->
          <rect x="85" y="102" width="50" height="10" rx="4" fill="#ffe14d" stroke="#241914" stroke-width="2.6"/>

          <!-- Hilarious Graceful Swan Neck & Beak rising proudly from the front-left of her Swan Costume! -->
          <path d="M74 114 C56 112 48 86 58 64 C63 54 74 52 80 58 C84 62 82 69 75 70 C67 71 65 86 78 102 Z"
            fill="#ffffff" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
          <!-- Cute Orange Swan Beak & Eye -->
          <polygon points="79,57 93,61 81,66" fill="#ff8c1a" stroke="#241914" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="71" cy="60" r="2.3" fill="#241914"/>
        </g>

        <!-- Articulated Feathered Swan Wings (flapping clearly on L, P, D, N steps!) -->
        <g class="sd-arm-left">
          <!-- Outer Swan Wing Feathers -->
          <path d="M80 38 C52 34 26 52 18 82 C30 92 48 92 60 80 C68 70 76 58 80 48 Z"
            fill="url(#swanFeatherGrad)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M24 76 Q42 74 56 62 M30 62 Q48 60 66 50" fill="none" stroke="#a6d5f2" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="29" cy="90" r="9" fill="#f8d0b5" stroke="#241914" stroke-width="2.6"/>
        </g>
        <g class="sd-arm-right">
          <!-- Outer Swan Wing Feathers -->
          <path d="M140 38 C168 34 194 52 202 82 C190 92 172 92 160 80 C152 70 144 58 140 48 Z"
            fill="url(#swanFeatherGrad)" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M196 76 Q178 74 164 62 M190 62 Q172 60 154 50" fill="none" stroke="#a6d5f2" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="191" cy="90" r="9" fill="#f8d0b5" stroke="#241914" stroke-width="2.6"/>
        </g>
      </svg>
    `;
  }

  if (dancerId === 'franta') {
    // FRANTA — Divoké Kovbojské Country (Plaid Shirt, Gold-Fringed Rodeo Vest, Denim Chaps & Cowboy Boots!)
    return `
      <svg viewBox="0 0 220 250" class="sd-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="sd-leg-left">
          <path d="M82 128 L108 128 L103 212 L74 212 Z" fill="#2c5aa0" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M74 140 L84 140 L81 206 L70 206 Z" fill="#a8562b" stroke="#241914" stroke-width="2.4"/>
          <path d="M70 206 L104 206 L105 236 L58 236 C56 226 62 218 70 214 Z" fill="#703418" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="107" cy="230" r="4.5" fill="#ffe14d" stroke="#241914" stroke-width="1.8"/>
        </g>
        <g class="sd-leg-right">
          <path d="M112 128 L138 128 L146 212 L117 212 Z" fill="#2c5aa0" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M136 140 L146 140 L150 206 L139 206 Z" fill="#a8562b" stroke="#241914" stroke-width="2.4"/>
          <path d="M116 206 L150 206 C158 218 164 226 162 236 L115 236 Z" fill="#703418" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="113" cy="230" r="4.5" fill="#ffe14d" stroke="#241914" stroke-width="1.8"/>
        </g>
        <!-- Rodeo Vest, Red Bandana & Oversized Gold Buckle -->
        <g class="sd-torso">
          <path d="M74 28 C88 20 132 20 146 28 L142 132 L78 132 Z" fill="#d93838" stroke="#241914" stroke-width="3.5" stroke-linejoin="round"/>
          <g stroke="#ffe066" stroke-width="2.2" opacity="0.65">
            <line x1="80" y1="62" x2="140" y2="62"/><line x1="80" y1="90" x2="140" y2="90"/>
            <line x1="110" y1="30" x2="110" y2="122"/>
          </g>
          <path d="M76 28 L104 28 L102 122 L76 122 Z" fill="#9c4e24" stroke="#241914" stroke-width="3"/>
          <path d="M116 28 L144 28 L144 122 L118 122 Z" fill="#9c4e24" stroke="#241914" stroke-width="3"/>
          <path d="M78 118 L78 129 M85 118 L85 129 M92 118 L92 129 M99 118 L99 129 M121 118 L121 129 M128 118 L128 129 M135 118 L135 129 M142 118 L142 129"
            stroke="#ffd84d" stroke-width="3" stroke-linecap="round"/>
          <polygon points="84,26 136,26 110,60" fill="#ff3b47" stroke="#241914" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="110" cy="40" r="3.5" fill="#fffdf7"/>
          <rect x="78" y="118" width="64" height="14" rx="3" fill="#592812" stroke="#241914" stroke-width="2.8"/>
          <ellipse cx="110" cy="125" rx="16" ry="11" fill="#ffd84d" stroke="#241914" stroke-width="2.8"/>
          <circle cx="110" cy="125" r="4" fill="#d93838"/>
        </g>
        <!-- Plaid Western Arms (above torso) -->
        <g class="sd-arm-left">
          <path d="M78 38 C54 50 42 74 34 94" fill="none" stroke="#241914" stroke-width="23" stroke-linecap="round"/>
          <path d="M78 38 C54 50 42 74 34 94" fill="none" stroke="#d93838" stroke-width="16.5" stroke-linecap="round"/>
          <circle cx="30" cy="99" r="10.5" fill="#f3c5a2" stroke="#241914" stroke-width="2.8"/>
        </g>
        <g class="sd-arm-right">
          <path d="M142 38 C166 50 178 74 186 94" fill="none" stroke="#241914" stroke-width="23" stroke-linecap="round"/>
          <path d="M142 38 C166 50 178 74 186 94" fill="none" stroke="#d93838" stroke-width="16.5" stroke-linecap="round"/>
          <circle cx="190" cy="99" r="10.5" fill="#f3c5a2" stroke="#241914" stroke-width="2.8"/>
        </g>
      </svg>
    `;
  }

  if (dancerId === 'honza') {
    // HONZA — Old-School Hip-Hop (Black/Gold/Red 90s Bomber Tracksuit + GIANT Gold $ Bling Chain + High-Tops!)
    return `
      <svg viewBox="0 0 220 250" class="sd-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="sd-leg-left">
          <path d="M78 126 L108 126 L105 214 L70 214 Z" fill="#212530" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
          <line x1="78" y1="132" x2="74" y2="208" stroke="#f5b82e" stroke-width="5"/>
          <path d="M64 212 L106 212 L108 238 L56 238 C56 226 60 218 64 212 Z" fill="#e62e3d" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <rect x="56" y="230" width="52" height="8" rx="3" fill="#fffdf7" stroke="#241914" stroke-width="2.4"/>
        </g>
        <g class="sd-leg-right">
          <path d="M112 126 L142 126 L150 214 L115 214 Z" fill="#212530" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
          <line x1="142" y1="132" x2="146" y2="208" stroke="#f5b82e" stroke-width="5"/>
          <path d="M114 212 L156 212 C160 218 164 226 164 238 L112 238 Z" fill="#e62e3d" stroke="#241914" stroke-width="3.2" stroke-linejoin="round"/>
          <rect x="112" y="230" width="52" height="8" rx="3" fill="#fffdf7" stroke="#241914" stroke-width="2.4"/>
        </g>
        <!-- Oversized 90s Hip-Hop Jacket + White Tee + MASSIVE Gold Dollar Chain! -->
        <g class="sd-torso">
          <path d="M72 26 C88 18 132 18 148 26 L146 134 L74 134 Z" fill="#1c202a" stroke="#241914" stroke-width="3.6" stroke-linejoin="round"/>
          <rect x="92" y="26" width="36" height="106" fill="#fffdf7" stroke="#241914" stroke-width="2.6"/>
          <rect x="76" y="64" width="16" height="14" fill="#e62e3d"/>
          <rect x="128" y="64" width="16" height="14" fill="#e62e3d"/>
          <path d="M88 30 Q110 86 132 30" fill="none" stroke="#ffd84d" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 4"/>
          <path d="M88 30 Q110 86 132 30" fill="none" stroke="#241914" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="110" cy="82" r="17" fill="#ffd84d" stroke="#241914" stroke-width="3"/>
          <text x="110" y="90" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="24" font-weight="800" fill="#241914">$</text>
        </g>
        <!-- Baggy Tracksuit Sleeves (above torso) -->
        <g class="sd-arm-left">
          <path d="M76 38 C52 50 40 74 32 94" fill="none" stroke="#241914" stroke-width="25" stroke-linecap="round"/>
          <path d="M76 38 C52 50 40 74 32 94" fill="none" stroke="#1c202a" stroke-width="19" stroke-linecap="round"/>
          <path d="M70 42 C52 54 44 72 37 88" fill="none" stroke="#f5b82e" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="29" cy="99" r="11" fill="#f5c6a5" stroke="#241914" stroke-width="2.8"/>
        </g>
        <g class="sd-arm-right">
          <path d="M144 38 C168 50 180 74 188 94" fill="none" stroke="#241914" stroke-width="25" stroke-linecap="round"/>
          <path d="M144 38 C168 50 180 74 188 94" fill="none" stroke="#1c202a" stroke-width="19" stroke-linecap="round"/>
          <path d="M150 42 C168 54 176 72 183 88" fill="none" stroke="#f5b82e" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="191" cy="99" r="11" fill="#f5c6a5" stroke="#241914" stroke-width="2.8"/>
        </g>
      </svg>
    `;
  }

  // MARTIN — Havajské Hula-Techno (Aloha Flower Shirt, Lush Flower Lei, Bright Lime Grass Hula Skirt & Rave Wristbands!)
  return `
    <svg viewBox="0 0 220 250" class="sd-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="sd-leg-left">
        <path d="M90 154 L84 222" stroke="#241914" stroke-width="21" stroke-linecap="round"/>
        <path d="M90 154 L84 222" stroke="#f2c29d" stroke-width="15" stroke-linecap="round"/>
        <rect x="75" y="200" width="19" height="8" rx="3" fill="#ff4d79" stroke="#241914" stroke-width="2"/>
        <ellipse cx="78" cy="230" rx="18" ry="8.5" fill="#00d2c3" stroke="#241914" stroke-width="3"/>
      </g>
      <g class="sd-leg-right">
        <path d="M130 154 L136 222" stroke="#241914" stroke-width="21" stroke-linecap="round"/>
        <path d="M130 154 L136 222" stroke="#f2c29d" stroke-width="15" stroke-linecap="round"/>
        <rect x="126" y="200" width="19" height="8" rx="3" fill="#ffe14d" stroke="#241914" stroke-width="2"/>
        <ellipse cx="142" cy="230" rx="18" ry="8.5" fill="#00d2c3" stroke="#241914" stroke-width="3"/>
      </g>
      <!-- Aloha Shirt + Flower Lei + Swishy Lime Grass Hula Skirt! -->
      <g class="sd-torso">
        <path d="M76 28 C88 20 132 20 144 28 L140 124 L80 124 Z" fill="#1bc7d4" stroke="#241914" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="94" cy="76" r="8" fill="#ff5e84"/><circle cx="94" cy="76" r="3" fill="#ffe14d"/>
        <circle cx="127" cy="92" r="8" fill="#ffe14d"/><circle cx="127" cy="92" r="3" fill="#ff5e84"/>
        <g stroke="#241914" stroke-width="2">
          <circle cx="84" cy="34" r="9" fill="#ff4d79"/>
          <circle cx="95" cy="48" r="9.5" fill="#ffe14d"/>
          <circle cx="110" cy="54" r="10" fill="#ff7c2b"/>
          <circle cx="125" cy="48" r="9.5" fill="#ff4d79"/>
          <circle cx="136" cy="34" r="9" fill="#7be02b"/>
        </g>
        <g class="sd-hula-skirt">
          <path d="M78 114 L142 114 L164 176 L146 168 L138 180 L124 170 L110 182 L96 170 L82 180 L74 168 L56 176 Z"
            fill="#78db30" stroke="#241914" stroke-width="3.4" stroke-linejoin="round"/>
          <g stroke="#448a16" stroke-width="2.4" stroke-linecap="round">
            <line x1="86" y1="120" x2="72" y2="168"/>
            <line x1="98" y1="120" x2="90" y2="172"/>
            <line x1="110" y1="120" x2="110" y2="176"/>
            <line x1="122" y1="120" x2="130" y2="172"/>
            <line x1="134" y1="120" x2="148" y2="168"/>
          </g>
          <rect x="76" y="108" width="68" height="12" rx="5" fill="#ff5e84" stroke="#241914" stroke-width="2.6"/>
          <circle cx="92" cy="114" r="4" fill="#ffe14d"/>
          <circle cx="110" cy="114" r="4" fill="#fffdf7"/>
          <circle cx="128" cy="114" r="4" fill="#ffe14d"/>
        </g>
      </g>
      <!-- Tropical Aloha Sleeves + Neon Rave Wristbands (above torso) -->
      <g class="sd-arm-left">
        <path d="M78 38 C54 50 42 74 34 94" fill="none" stroke="#241914" stroke-width="20" stroke-linecap="round"/>
        <path d="M78 38 C54 50 42 74 34 94" fill="none" stroke="#f2c29d" stroke-width="14" stroke-linecap="round"/>
        <path d="M78 28 L52 46 L64 64 L84 52 Z" fill="#1bc7d4" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <rect x="27" y="82" width="16" height="9" rx="3" fill="#7be02b" stroke="#241914" stroke-width="2.2" transform="rotate(24 35 86)"/>
        <circle cx="30" cy="99" r="10.5" fill="#f2c29d" stroke="#241914" stroke-width="2.8"/>
      </g>
      <g class="sd-arm-right">
        <path d="M142 38 C166 50 178 74 186 94" fill="none" stroke="#241914" stroke-width="20" stroke-linecap="round"/>
        <path d="M142 38 C166 50 178 74 186 94" fill="none" stroke="#f2c29d" stroke-width="14" stroke-linecap="round"/>
        <path d="M142 28 L168 46 L156 64 L136 52 Z" fill="#1bc7d4" stroke="#241914" stroke-width="3" stroke-linejoin="round"/>
        <rect x="177" y="82" width="16" height="9" rx="3" fill="#ff4d79" stroke="#241914" stroke-width="2.2" transform="rotate(-24 185 86)"/>
        <circle cx="190" cy="99" r="10.5" fill="#f2c29d" stroke="#241914" stroke-width="2.8"/>
      </g>
    </svg>
  `;
}

/**
 * Generates festive StarDance confetti particles inside a container.
 */
function spawnConfettiBurst(layer, count = 34) {
  layer.innerHTML = '';
  const colors = ['#ffe14d', '#ff4d9a', '#00e0d1', '#ff7315', '#fffdf7', '#7be02b'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'sd-confetti-piece';
    p.style.left = `${8 + Math.random() * 84}%`;
    p.style.backgroundColor = colors[i % colors.length];
    p.style.animationDelay = `${(Math.random() * 0.45).toFixed(2)}s`;
    p.style.animationDuration = `${(1.7 + Math.random() * 1.1).toFixed(2)}s`;
    p.style.setProperty('--sd-drift', `${Math.round((Math.random() - 0.5) * 90)}px`);
    p.style.setProperty('--sd-rot', `${Math.round(180 + Math.random() * 540)}deg`);
    layer.appendChild(p);
  }
}

export function renderStage5Stardance(container, stageConfig) {
  const photos = {
    marta: stageConfig.martaPhoto || 'assets/marta-head.png',
    lucka: stageConfig.luckaPhoto || 'assets/lucka-head.png',
    franta: stageConfig.frantaPhoto || 'assets/franta-head.png',
    honza: stageConfig.honzaPhoto || 'assets/honza-head.png',
    martin: stageConfig.martinPhoto || 'assets/martin-head.png',
    marek: stageConfig.marekPhoto || 'assets/marek-head.png',
    tereza: stageConfig.terezaPhoto || 'assets/tereza-head.png',
    tatiana: stageConfig.tatianaPhoto || 'assets/tatiana-head.png',
    richard: stageConfig.richardPhoto || 'assets/richard-head.png',
    jana: stageConfig.janaPhoto || 'assets/jana-head.png',
    zdenek: stageConfig.zdenekPhoto || 'assets/zdenek-head.png',
    kumzak: stageConfig.kumzakPhoto || 'assets/kumzak-head.png',
  };

  const dancers = buildDancers(photos);

  let isDestroyed = false;
  let activeRunId = 0;
  let slowMode = false;
  let currentMode = 'idle'; // 'idle' | 'show' | 'lineup' | 'solo'
  let currentShowIndex = 0;
  const activeTimers = new Set();

  function clearPendingTimers() {
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers.clear();
  }

  function speedFactor() {
    return slowMode ? 1.42 : 1.0;
  }

  function wait(ms, runId) {
    return new Promise((resolve) => {
      if (isDestroyed || runId !== activeRunId) {
        resolve(false);
        return;
      }
      const id = setTimeout(() => {
        activeTimers.delete(id);
        resolve(!isDestroyed && runId === activeRunId);
      }, ms);
      activeTimers.add(id);
    });
  }

  container.innerHTML = `
    <section class="sd-page" data-mode="idle">
      <h1 class="sr-only">${stageConfig.title}</h1>

      <div id="sd-stage" class="sd-stage" data-focus="center">
        <!-- Grand Ballroom SVG Backdrop -->
        ${createBallroomBackdropSvg()}

        <!-- Spinning Mirror Disco Ball + Sweeping Gala Beams -->
        <div id="sd-disco-wrap" class="sd-disco-wrap" aria-hidden="true">
          <div class="sd-disco-rod"></div>
          <div class="sd-disco-ball">
            <span class="sd-disco-glint g1"></span>
            <span class="sd-disco-glint g2"></span>
            <span class="sd-disco-glint g3"></span>
          </div>
          <div class="sd-light-beams">
            <span class="sd-beam sd-beam--1"></span>
            <span class="sd-beam sd-beam--2"></span>
            <span class="sd-beam sd-beam--3"></span>
          </div>
        </div>

        <!-- Dynamic Stage Spotlight & Floor Reaction Glow -->
        <div id="sd-spotlight" class="sd-spotlight" aria-hidden="true"></div>
        <div id="sd-floor-glow" class="sd-floor-glow" aria-hidden="true"></div>

        <!-- Confetti Burst Layer -->
        <div id="sd-confetti" class="sd-confetti" aria-hidden="true"></div>

        <!-- Top Broadcast Header & Minimal Utility Controls -->
        <header class="sd-topbar">
          <div class="sd-brand-pill">
            <span class="sd-live-dot" aria-hidden="true"></span>
            <span class="sd-brand-text">★ STARDANCE 2026</span>
          </div>
          <div class="sd-controls">
            <button id="sd-slow-btn" type="button" class="sd-ctrl-btn" aria-pressed="false" title="Zpomalit taneční kroky">
              <span aria-hidden="true">🐢</span>
              <span class="sd-ctrl-label">Pomalu</span>
            </button>
            <button id="sd-mute-btn" type="button" class="sd-ctrl-btn" aria-pressed="false" aria-label="Ztlumit nebo zapnout zvuk" title="Zvuk">
              <span id="sd-mute-icon" aria-hidden="true">🔊</span>
            </button>
            <button id="sd-skip-btn" type="button" class="sd-ctrl-btn sd-ctrl-btn--accent" hidden title="Přeskočit na další číslo">
              <span id="sd-skip-label">⏭ Další</span>
            </button>
          </div>
        </header>

        <!-- Speech Bubble Overlay (Hosts & Jury — Upper Broadcast Zone) -->
        <div id="sd-bubble" class="sd-bubble" hidden role="status" aria-live="polite">
          <div id="sd-bubble-speaker" class="sd-bubble-speaker"></div>
          <div id="sd-bubble-text" class="sd-bubble-text"></div>
        </div>

        <!-- StarDance Jury Balcony Desk (Tatiana, Richard, Jana, Zdeněk) -->
        <div id="sd-jury-desk" class="sd-jury-desk" aria-label="Porota">
          <div class="sd-jury-row">
            ${JURY_MEMBERS.map(
              (j) => `
                <div class="sd-juror" data-juror="${j.id}">
                  <div class="sd-paddle" aria-hidden="true">
                    <div class="sd-paddle-disc">
                      <span class="sd-paddle-num">10</span>
                    </div>
                    <div class="sd-paddle-stick"></div>
                  </div>
                  <div class="sd-juror-figure">
                    <div class="sd-juror-head-wrap sd-juror-head-wrap--${j.id}">
                      <img src="${photos[j.id]}" alt="${j.name}" class="sd-juror-head-img" draggable="false" />
                    </div>
                    ${createJurorSvg(j)}
                  </div>
                  <span class="sd-juror-tag">${j.shortName}</span>
                </div>
              `,
            ).join('')}
          </div>
          <div class="sd-jury-rail">
            <span class="sd-jury-rail-title">★ POROTA ★</span>
            <span id="sd-total-score" class="sd-total-score" hidden></span>
          </div>
        </div>

        <!-- Hosts Layer: Marek Eben (Left Wing) & Tereza Kostková (Right Wing) -->
        <div id="sd-host-marek" class="sd-host sd-host--marek" aria-label="Marek Eben">
          <div class="sd-host-figure">
            <div class="sd-host-head-wrap sd-host-head-wrap--marek">
              <img src="${photos.marek}" alt="Marek Eben" class="sd-host-head-img" draggable="false" />
            </div>
            ${createMarekSvg()}
          </div>
          <span class="sd-host-tag">Marek Eben</span>
        </div>

        <div id="sd-host-tereza" class="sd-host sd-host--tereza" aria-label="Tereza Kostková">
          <div class="sd-host-figure">
            <div class="sd-host-head-wrap sd-host-head-wrap--tereza">
              <img src="${photos.tereza}" alt="Tereza Kostková" class="sd-host-head-img" draggable="false" />
            </div>
            ${createTerezaSvg()}
          </div>
          <span class="sd-host-tag">Tereza Kostková</span>
        </div>

        <!-- Parquet Dance Floor Layer: Martin Kumžák Cutaway + All 5 Contestants -->
        <div id="sd-floor-actors" class="sd-floor-actors">
          <div id="sd-kumzak-cat" class="sd-kumzak-cat" hidden aria-label="Martin Kumžák a Moondance Orchestra">
            <div class="sd-kumzak-figure">
              <div class="sd-kumzak-head-wrap">
                <img src="${photos.kumzak}" alt="Martin Kumžák" class="sd-kumzak-head-img" draggable="false" />
              </div>
              ${createKumzakCatSvg()}
            </div>
            <div class="sd-dancer-shadow" aria-hidden="true"></div>
            <span class="sd-kumzak-tag">Martin Kumžák · Moondance Orchestra</span>
          </div>

          ${dancers
            .map(
              (d, idx) => `
                <div
                  id="sd-dancer-${d.id}"
                  class="sd-dancer sd-dancer--${d.id}"
                  data-idx="${idx}"
                  data-pos="off-left"
                  style="--sd-dancer-accent: ${d.themeColor};"
                  role="button"
                  tabindex="-1"
                  aria-label="${d.roman}. taneční číslo — ${d.name} (${d.danceTitle})"
                >
                  <div class="sd-jump-stars" aria-hidden="true">✨ ⭐ ✨</div>
                  <div class="sd-dancer-figure">
                    <div class="sd-dancer-head-wrap ${d.headClass}">
                      <img src="${d.headPhoto}" alt="${d.name}" class="sd-head-img" draggable="false" />
                      ${createHeadAccessorySvg(d.id)}
                    </div>
                    ${createDancerBodySvg(d.id)}
                  </div>
                  <div class="sd-dancer-shadow" aria-hidden="true"></div>
                  <div class="sd-floor-thud" aria-hidden="true"></div>
                  <span class="sd-dancer-badge">
                    <strong>${d.roman}.</strong> ${d.name}
                  </span>
                </div>
              `,
            )
            .join('')}
        </div>

        <!-- TV Broadcast Lower-Third (Active Dancer Info + Repetition Counter + Neutral Step Dots) -->
        <div id="sd-lower-third" class="sd-lower-third" hidden aria-live="polite">
          <div class="sd-lt-left">
            <span id="sd-lt-num" class="sd-lt-num">I.</span>
            <div class="sd-lt-titles">
              <span id="sd-lt-name" class="sd-lt-name">Marťa</span>
              <span id="sd-lt-dance" class="sd-lt-dance">Disco disky, párty párky</span>
            </div>
          </div>
          <div class="sd-lt-right">
            <span id="sd-lt-rep" class="sd-lt-rep">Opakování 1 / 3</span>
            <div id="sd-lt-pips" class="sd-lt-pips" aria-label="Průběh kroků"></div>
          </div>
        </div>

        <!-- Finale Interactive Selector Bar (All 5 Dancers clickable on stage & via big mobile-friendly pills!) -->
        <div id="sd-lineup-dock" class="sd-lineup-dock" hidden>
          <div class="sd-lineup-hint">✨ Klikni na tanečníka a zopakuj si jeho taneční číslo:</div>
          <div class="sd-lineup-btns">
            ${dancers
              .map(
                (d, idx) => `
                  <button
                    type="button"
                    class="sd-pick-btn"
                    data-pick-idx="${idx}"
                    style="--sd-pick-accent: ${d.themeColor};"
                  >
                    <span class="sd-pick-roman">${d.roman}.</span>
                    <span class="sd-pick-name">${d.name}</span>
                  </button>
                `,
              )
              .join('')}
            <button id="sd-replay-all-btn" type="button" class="sd-pick-btn sd-pick-btn--all" title="Spustit celý večer od začátku">
              <span aria-hidden="true">↺</span>
              <span>Celý večer</span>
            </button>
          </div>
        </div>

        <!-- Opening Gala Start Overlay -->
        <div id="sd-start-overlay" class="sd-start-overlay">
          <div class="sd-start-card">
            <h2 class="sd-start-title">Stardance</h2>
            <button id="sd-start-btn" type="button" class="sd-start-btn">
              Začít taneční večer
            </button>
          </div>
        </div>
      </div>
    </section>
  `;

  // DOM references
  const pageEl = container.querySelector('.sd-page');
  const stageEl = container.querySelector('#sd-stage');
  const discoWrap = container.querySelector('#sd-disco-wrap');
  const floorGlow = container.querySelector('#sd-floor-glow');
  const confettiEl = container.querySelector('#sd-confetti');
  const startOverlay = container.querySelector('#sd-start-overlay');
  const startBtn = container.querySelector('#sd-start-btn');
  const slowBtn = container.querySelector('#sd-slow-btn');
  const muteBtn = container.querySelector('#sd-mute-btn');
  const muteIcon = container.querySelector('#sd-mute-icon');
  const skipBtn = container.querySelector('#sd-skip-btn');
  const skipLabel = container.querySelector('#sd-skip-label');

  const bubbleEl = container.querySelector('#sd-bubble');
  const bubbleSpeaker = container.querySelector('#sd-bubble-speaker');
  const bubbleText = container.querySelector('#sd-bubble-text');

  const marekEl = container.querySelector('#sd-host-marek');
  const terezaEl = container.querySelector('#sd-host-tereza');
  const juryDeskEl = container.querySelector('#sd-jury-desk');
  const totalScoreEl = container.querySelector('#sd-total-score');
  const jurorEls = Object.fromEntries(
    JURY_MEMBERS.map((j) => [j.id, container.querySelector(`.sd-juror[data-juror="${j.id}"]`)]),
  );

  const kumzakEl = container.querySelector('#sd-kumzak-cat');
  const dancerEls = dancers.map((d) => container.querySelector(`#sd-dancer-${d.id}`));

  const lowerThird = container.querySelector('#sd-lower-third');
  const ltNum = container.querySelector('#sd-lt-num');
  const ltName = container.querySelector('#sd-lt-name');
  const ltDance = container.querySelector('#sd-lt-dance');
  const ltRep = container.querySelector('#sd-lt-rep');
  const ltPips = container.querySelector('#sd-lt-pips');

  const lineupDock = container.querySelector('#sd-lineup-dock');
  const pickBtns = Array.from(container.querySelectorAll('.sd-pick-btn[data-pick-idx]'));
  const replayAllBtn = container.querySelector('#sd-replay-all-btn');

  // --- UI Helpers ---

  function syncMuteUI() {
    const muted = isStardanceMuted();
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.classList.toggle('is-active', muted);
    muteIcon.textContent = muted ? '🔇' : '🔊';
  }

  function syncSlowUI() {
    slowBtn.setAttribute('aria-pressed', String(slowMode));
    slowBtn.classList.toggle('is-active', slowMode);
  }

  function setMode(mode) {
    currentMode = mode;
    pageEl.dataset.mode = mode;
    const isLineup = mode === 'lineup';
    lineupDock.hidden = !isLineup;
    dancerEls.forEach((el) => {
      el.classList.toggle('is-selectable', isLineup);
      el.tabIndex = isLineup ? 0 : -1;
    });

    if (mode === 'show') {
      skipBtn.hidden = false;
      skipLabel.textContent = '⏭ Další';
      skipBtn.title = 'Přeskočit na další číslo';
    } else if (mode === 'solo') {
      skipBtn.hidden = false;
      skipLabel.textContent = '↩ Výběr';
      skipBtn.title = 'Vrátit se na výběr tanečníků';
    } else {
      skipBtn.hidden = true;
    }
  }

  function setFocus(focus) {
    stageEl.dataset.focus = focus;
  }

  function setFloorMoveGlow(dir = '') {
    floorGlow.dataset.dir = dir;
  }

  function clearSpeech() {
    bubbleEl.hidden = true;
    bubbleEl.classList.remove(
      'is-pop',
      'sd-bubble--marek',
      'sd-bubble--tereza',
      'sd-bubble--jury',
      'sd-bubble--kumzak',
    );
    marekEl.classList.remove('is-talking');
    terezaEl.classList.remove('is-talking');
    Object.values(jurorEls).forEach((el) => el.classList.remove('is-talking'));
  }

  function hideKumzak() {
    kumzakEl.classList.remove('is-shown', 'is-waving', 'is-meowing');
    kumzakEl.hidden = true;
  }

  function showSpeech(speakerName, text, variant) {
    clearSpeech();
    bubbleSpeaker.textContent = speakerName;
    bubbleText.textContent = text;
    bubbleEl.classList.add(`sd-bubble--${variant}`);
    bubbleEl.hidden = false;
    void bubbleEl.offsetWidth;
    bubbleEl.classList.add('is-pop');

    if (variant === 'marek') {
      marekEl.classList.add('is-talking');
      setFocus('marek');
    } else if (variant === 'tereza') {
      terezaEl.classList.add('is-talking');
      setFocus('tereza');
    } else if (variant === 'jury') {
      setFocus('jury');
    } else if (variant === 'kumzak') {
      setFocus('center');
    }
  }

  function hidePaddles() {
    Object.values(jurorEls).forEach((el) => el.classList.remove('has-paddle', 'is-talking'));
    totalScoreEl.hidden = true;
  }

  function clearDancerMoves(el) {
    el.classList.remove(
      'is-move-P',
      'is-move-L',
      'is-move-D',
      'is-move-N',
      'is-interlude',
      'is-entering',
      'is-exiting',
      'is-bowing',
      'is-dancing-idle',
      'is-lineup-groove',
    );
  }

  function renderStepPips(count, activeIndex = -1, isPause = false) {
    ltPips.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const pip = document.createElement('span');
      pip.className = 'sd-pip';
      if (isPause) {
        pip.classList.add('is-pause');
      } else if (i < activeIndex) {
        pip.classList.add('is-done');
      } else if (i === activeIndex) {
        pip.classList.add('is-current');
      }
      ltPips.appendChild(pip);
    }
  }

  function showLowerThird(dancer, repText, activeStepIdx = -1, isPause = false) {
    ltNum.textContent = `${dancer.roman}.`;
    ltName.textContent = dancer.name;
    ltDance.textContent = dancer.danceTitle;
    ltRep.textContent = repText;
    renderStepPips(dancer.steps.length, activeStepIdx, isPause);
    lowerThird.hidden = false;
  }

  function hideLowerThird() {
    lowerThird.hidden = true;
  }

  /**
   * Executes one dancer's 3-repetition choreography with distinct interlude + pause
   * between repetitions. Strictly visual body moves — NEVER reveals step letters!
   */
  async function performDanceRoutine(dancerIdx, runId) {
    const dancer = dancers[dancerIdx];
    const el = dancerEls[dancerIdx];

    stopStardanceTheme();
    setFocus('center');
    discoWrap.classList.add('is-party');
    juryDeskEl.classList.add('is-grooving');
    startStardanceMusic(dancer.musicStyle, slowMode ? 1.16 : 1.0);

    // Brief rhythmic get-ready beat in center so viewer's eyes are locked on the dancer
    clearDancerMoves(el);
    el.classList.add('is-dancing-idle');
    showLowerThird(dancer, 'Připravit…', -1, true);
    if (!(await wait(Math.round(780 * speedFactor()), runId))) return false;
    el.classList.remove('is-dancing-idle');

    for (let rep = 1; rep <= 3; rep++) {
      showLowerThird(dancer, `Opakování ${rep} / 3`, -1, false);
      if (!(await wait(Math.round(240 * speedFactor()), runId))) return false;

      // Execute each step in the exact puzzle sequence
      for (let s = 0; s < dancer.steps.length; s++) {
        const dir = dancer.steps[s];
        const stepHoldMs = Math.round(570 * speedFactor());
        const reboundMs = Math.round(310 * speedFactor());

        clearDancerMoves(el);
        void el.offsetWidth; // guarantee crisp transition retrigger even on consecutive D, D!
        el.classList.add(`is-move-${dir}`);
        setFloorMoveGlow(dir);
        playStardanceStepCue(dir);
        showLowerThird(dancer, `Opakování ${rep} / 3`, s, false);

        if (!(await wait(stepHoldMs, runId))) return false;

        // Clean return-to-center rebound between every single step (makes D, D unmistakably 2 squats!)
        clearDancerMoves(el);
        setFloorMoveGlow('');
        if (!(await wait(reboundMs, runId))) return false;
      }

      // Distinct interlude move + pause between repetitions 1->2 and 2->3
      if (rep < 3) {
        showLowerThird(dancer, '✨ Mezipauza…', -1, true);
        clearDancerMoves(el);
        el.classList.add('is-interlude');
        playStardanceInterludeWhoosh();
        if (!(await wait(Math.round(820 * speedFactor()), runId))) return false;

        // Calm stationary pause in center before starting next repetition
        el.classList.remove('is-interlude');
        el.classList.add('is-dancing-idle');
        if (!(await wait(Math.round(920 * speedFactor()), runId))) return false;
        el.classList.remove('is-dancing-idle');
      }
    }

    // Grand finale bow + confetti + applause!
    stopStardanceMusic();
    discoWrap.classList.remove('is-party');
    juryDeskEl.classList.remove('is-grooving');
    setFloorMoveGlow('');
    clearDancerMoves(el);
    el.classList.add('is-bowing');
    showLowerThird(dancer, '★ Hotovo! ★', dancer.steps.length, false);
    spawnConfettiBurst(confettiEl, 28);
    playStardanceApplause(1.7);

    if (!(await wait(1450, runId))) return false;
    el.classList.remove('is-bowing');
    return true;
  }

  /**
   * Brings all 5 dancers back onto the parquet floor in the interactive finale lineup.
   */
  async function enterFinaleLineup(runId, withAnnouncement = false) {
    stopStardanceMusic();
    clearSpeech();
    hideKumzak();
    hidePaddles();
    hideLowerThird();
    discoWrap.classList.remove('is-party');
    juryDeskEl.classList.remove('is-grooving');
    setFocus('lineup');
    setFloorMoveGlow('');

    // Position all 5 onto the grand lineup across the parquet!
    dancerEls.forEach((el, i) => {
      clearDancerMoves(el);
      el.dataset.pos = `lineup-${i}`;
      el.classList.add('is-lineup-groove');
    });

    setMode('lineup');
    startStardanceTheme(70);

    if (withAnnouncement) {
      spawnConfettiBurst(confettiEl, 46);
      showSpeech(
        'Marek Eben & Tereza Kostková',
        '„Všech pět hvězd zpátky na parket! Klikněte na kohokoliv, koho chcete vidět zatančit ještě jednou!“',
        'marek',
      );
      terezaEl.classList.add('is-talking');
      if (!(await wait(12825, runId))) return;
      clearSpeech();
      setFocus('lineup');
    }
  }

  /**
   * Full 5-dancer StarDance gala sequence from opening welcome through finale lineup.
   */
  async function runFullShow(startAtIndex = 0, skipWelcome = false) {
    activeRunId += 1;
    const runId = activeRunId;
    clearPendingTimers();
    stopStardanceMusic();
    clearSpeech();
    hideKumzak();
    hidePaddles();
    hideLowerThird();
    setFloorMoveGlow('');
    confettiEl.innerHTML = '';

    startOverlay.hidden = true;
    setMode('show');
    getAudioContext();

    if (startAtIndex === 0) {
      // Keep the official StarDance theme playing from opening menu until Dancer I starts dancing!
      startStardanceTheme(52);
      unlockStardanceTheme();
    } else {
      stopStardanceTheme();
    }

    // Reset all dancers off-stage
    dancerEls.forEach((el, i) => {
      clearDancerMoves(el);
      el.dataset.pos = i % 2 === 0 ? 'off-left' : 'off-right';
    });

    // Opening gala welcome (only when starting from the very beginning)
    if (startAtIndex === 0 && !skipWelcome) {
      currentShowIndex = -1;
      setFocus('center');
      spawnConfettiBurst(confettiEl, 30);
      if (!(await wait(650, runId))) return;

      showSpeech(
        'Marek Eben',
        '„Krásný dobrý večer! Vítejte u StarDance… když hvězdy tančí — a dnes se modlíme hlavně za to, aby parket zůstal vcelku.“',
        'marek',
      );
      if (!(await wait(11475, runId))) return;

      showSpeech(
        'Tereza Kostková',
        '„Pět statečných tanečníků, pět šílených tanců a naše skvělá porota! Sledujte pozorně každý krok — jdeme na to!“',
        'tereza',
      );
      if (!(await wait(11475, runId))) return;

      showSpeech(
        'Marek Eben',
        '„Hudbou nás opět okouzlí Martin Kumžák a jeho Moondance Orchestra.“',
        'marek',
      );
      if (!(await wait(11475, runId))) return;
      clearSpeech();

      // Special cutaway: Martin Kumžák pops in as a waving Maneki-neko lucky cat and meows!
      setFocus('center');
      kumzakEl.hidden = false;
      void kumzakEl.offsetWidth;
      kumzakEl.classList.add('is-shown', 'is-waving');
      if (!(await wait(650, runId))) return;

      setStardanceThemeVolume(22);
      showSpeech('Martin Kumžák', '„Mňau!“', 'kumzak');
      kumzakEl.classList.add('is-meowing');
      playStardanceMeow();
      if (!(await wait(900, runId))) return;
      setStardanceThemeVolume(52);
      if (!(await wait(3500, runId))) return;

      clearSpeech();
      kumzakEl.classList.remove('is-shown', 'is-meowing');
      if (!(await wait(650, runId))) return;
      hideKumzak();
    }

    // Cycle through dancers startAtIndex .. 4
    for (let i = startAtIndex; i < dancers.length; i++) {
      currentShowIndex = i;
      const d = dancers[i];
      const el = dancerEls[i];

      // Make sure all other dancers are neatly off-stage
      dancerEls.forEach((other, idx) => {
        if (idx !== i) {
          clearDancerMoves(other);
          other.dataset.pos = idx < i ? 'off-right' : 'off-left';
        }
      });
      hidePaddles();

      // 1) Marek Eben or Tereza Kostková announces dancer & dance style
      const hostLabel = d.hostId === 'marek' ? 'Marek Eben' : 'Tereza Kostková';
      showSpeech(hostLabel, d.hostIntro, d.hostId);
      showLowerThird(d, 'Přichází na parket…', -1, true);
      if (!(await wait(12488, runId))) return;
      clearSpeech();

      // 2) Dancer enters joyfully onto center floor
      clearDancerMoves(el);
      el.dataset.pos = 'off-left';
      void el.offsetWidth;
      el.classList.add('is-entering');
      el.dataset.pos = 'center';
      setFocus('center');
      if (!(await wait(1150, runId))) return;
      el.classList.remove('is-entering');

      // 3) Full 3x dance routine with music + interludes (stops StarDance theme right as first dance starts!)
      const finishedDance = await performDanceRoutine(i, runId);
      if (!finishedDance) return;

      // 4) Dancer steps slightly aside to hear verdict while one juror delivers a funny comment
      el.dataset.pos = 'listen-jury';
      const jurorMeta = JURY_MEMBERS.find((j) => j.id === d.jurorId);
      const jurorEl = jurorEls[d.jurorId];
      showSpeech(jurorMeta.name, d.juryComment, 'jury');
      if (jurorEl) jurorEl.classList.add('is-talking');
      if (!(await wait(13163, runId))) return;

      // 5) Hide speech bubble and let all 4 jurors pop up their golden score paddles!
      clearSpeech();
      let sum = 0;
      for (let jIdx = 0; jIdx < JURY_MEMBERS.length; jIdx++) {
        const jm = JURY_MEMBERS[jIdx];
        const jEl = jurorEls[jm.id];
        const score = d.scores[jIdx];
        sum += score;
        if (jEl) {
          const numEl = jEl.querySelector('.sd-paddle-num');
          if (numEl) numEl.textContent = String(score);
          jEl.classList.add('has-paddle');
        }
        playStardancePaddleDing(jIdx);
        if (!(await wait(240, runId))) return;
      }
      totalScoreEl.textContent = `Celkem: ${sum} / 40 ★`;
      totalScoreEl.hidden = false;
      playStardanceApplause(1.2);
      if (!(await wait(2100, runId))) return;

      // 6) Dancer dances happily off-stage to the wing!
      clearSpeech();
      hidePaddles();
      hideLowerThird();
      clearDancerMoves(el);
      el.classList.add('is-exiting');
      el.dataset.pos = 'off-right';
      if (!(await wait(1150, runId))) return;
      el.classList.remove('is-exiting');
    }

    // 7) Grand Finale — All 5 dancers return onto the parquet floor with StarDance theme playing!
    await enterFinaleLineup(runId, true);
  }

  /**
   * Finale Interactive Solo Replay:
   * - Other 4 dancers temporarily leave the floor to the wings
   * - Chosen dancer glides to center and repeats their 3x dance + music + interludes
   * - When finished, all 4 other dancers smoothly return onto the parquet floor!
   */
  async function replaySoloDancer(selectedIdx) {
    if (currentMode !== 'lineup') return;
    activeRunId += 1;
    const runId = activeRunId;
    clearPendingTimers();
    stopStardanceTheme();
    stopStardanceMusic();
    clearSpeech();
    hideKumzak();
    hidePaddles();
    getAudioContext();

    setMode('solo');
    setFocus('center');

    // Others temporarily step off the floor while chosen dancer moves to center!
    dancerEls.forEach((el, idx) => {
      clearDancerMoves(el);
      if (idx === selectedIdx) {
        el.dataset.pos = 'center';
      } else {
        el.classList.add('is-exiting');
        el.dataset.pos = idx < selectedIdx ? 'off-left' : 'off-right';
      }
    });

    const d = dancers[selectedIdx];
    showLowerThird(d, 'Přídavek! ✨', -1, true);
    if (!(await wait(900, runId))) return;

    dancerEls.forEach((el, idx) => {
      if (idx !== selectedIdx) el.classList.remove('is-exiting');
    });

    // Perform their full 3x dance routine
    const finished = await performDanceRoutine(selectedIdx, runId);
    if (!finished) return;

    // Return all 5 dancers back together onto the parquet floor!
    await enterFinaleLineup(runId, false);
  }

  function handleSkip() {
    if (currentMode === 'show') {
      const nextIdx = currentShowIndex + 1;
      if (nextIdx < dancers.length) {
        runFullShow(nextIdx, true);
      } else {
        activeRunId += 1;
        clearPendingTimers();
        enterFinaleLineup(activeRunId, true);
      }
    } else if (currentMode === 'solo') {
      activeRunId += 1;
      clearPendingTimers();
      enterFinaleLineup(activeRunId, false);
    }
  }

  // Event Listeners
  startBtn.addEventListener('click', () => runFullShow(0));

  muteBtn.addEventListener('click', () => {
    unlockStardanceTheme();
    setStardanceMuted(!isStardanceMuted());
    syncMuteUI();
  });

  slowBtn.addEventListener('click', () => {
    slowMode = !slowMode;
    syncSlowUI();
  });

  skipBtn.addEventListener('click', handleSkip);

  pickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pickIdx);
      replaySoloDancer(idx);
    });
  });

  dancerEls.forEach((el, idx) => {
    el.addEventListener('click', () => {
      if (currentMode === 'lineup') replaySoloDancer(idx);
    });
    el.addEventListener('keydown', (e) => {
      if (currentMode === 'lineup' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        replaySoloDancer(idx);
      }
    });
  });

  replayAllBtn.addEventListener('click', () => runFullShow(0));

  // Play the official StarDance theme immediately on the opening start screen (and unlock on first gesture)
  function handleUnlockGesture() {
    if (isDestroyed) return;
    unlockStardanceTheme();
  }
  document.addEventListener('pointerdown', handleUnlockGesture);
  document.addEventListener('keydown', handleUnlockGesture);

  // Initial sync & opening theme playback
  syncMuteUI();
  syncSlowUI();
  startStardanceTheme(72);

  return () => {
    isDestroyed = true;
    activeRunId += 1;
    document.removeEventListener('pointerdown', handleUnlockGesture);
    document.removeEventListener('keydown', handleUnlockGesture);
    clearPendingTimers();
    stopStardanceTheme();
    stopStardanceMusic();
  };
}
