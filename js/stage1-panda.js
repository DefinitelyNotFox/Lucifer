import {
  playWrongSound,
  playLockOpenSound,
  playGateCreakSound,
  playEnvelopeOpenSound,
  playPandaPopSound,
} from './sound.js';

const WRONG_QUIPS = ['Tůdle nůdle!'];

function normalizePassword(input) {
  return String(input || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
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
  let envelopeOpened = false;
  const timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(fn, ms);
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

                  <!-- Mini Envelope held in Panda's paw (visible as he steps out) -->
                  <g class="panda-held-envelope">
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
  const pandaCharEl = container.querySelector('#panda-character');
  const envelopeStage = container.querySelector('#envelope-stage');
  const envelope3d = container.querySelector('#envelope-3d');
  const clueCloseBtn = container.querySelector('#clue-close-btn');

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
    pandaBubble.classList.remove('comic-bubble--pop', 'comic-bubble--error', 'comic-bubble--success');
    // Force reflow to restart pop animation
    void pandaBubble.offsetWidth;
    pandaBubble.classList.add('comic-bubble--pop');
    if (tone === 'error') pandaBubble.classList.add('comic-bubble--error');
    if (tone === 'success') pandaBubble.classList.add('comic-bubble--success');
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

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    playEnvelopeOpenSound();
    envelope3d.classList.add('is-opened');
    pageEl.setAttribute('data-phase', 'clue-revealed');
  }

  function closeEnvelope() {
    if (!envelopeOpened) return;
    pageEl.setAttribute('data-phase', 'panda-chilling');
    envelopeStage.setAttribute('aria-hidden', 'true');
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

    // Act 3 (1650ms): Kung-Fu Panda steps out into the open doorway and offers the envelope
    schedule(() => {
      pageEl.setAttribute('data-phase', 'panda-out');
      setPandaSpeech('Skvělá práce, Lucko! Tady máš první zprávu.', 'success');
    }, 1650);

    // Act 4 (4850ms): +2s extra reading time before wax-sealed envelope floats to center stage
    schedule(() => {
      pageEl.setAttribute('data-phase', 'envelope-present');
      envelopeStage.setAttribute('aria-hidden', 'false');
    }, 4850);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (unlocked) return;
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

  envelope3d.addEventListener('click', () => {
    if (unlocked && !envelopeOpened) {
      openEnvelope();
    }
  });

  envelope3d.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && unlocked && !envelopeOpened) {
      e.preventDefault();
      openEnvelope();
    }
  });

  clueCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeEnvelope();
  });

  // Cleanup function if router switches pages
  return () => {
    timers.forEach((id) => clearTimeout(id));
  };
}
