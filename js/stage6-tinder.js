import {
  getAudioContext,
  isTinderMuted,
  setTinderMuted,
  playTinderFlawFoundSound,
  playTinderWrongClickSound,
  playTinderSwipeLeftSound,
  playTinderSwipeRightSound,
  playTinderMatchFanfare,
  playTinderMessageSendSound,
  playTinderMessageRecvSound,
  playTinderPanicSound,
  playTinderPhoneCloseSound,
  playChessClackSound,
} from './sound.js';

/**
 * 12 curated dating profiles:
 * - Profiles 1..11 are almost-perfect women, each with one exact flaw Martin cannot tolerate.
 * - Profile 12 (Anna) is genuinely flawless -> swipe right -> Match -> awkward chat -> café panic -> chess!
 */
function buildProfiles(photos) {
  return [
    {
      id: 'dog',
      name: 'Tereza',
      age: 26,
      job: 'Horolezkyně & doktorka biologie (UK)',
      location: '3 km od tebe',
      photo: photos.girl01,
      photoAlt: 'Tereza na horské túře se psem',
      bioSegments: [
        { text: 'Miluju lezení po horách, vysokohorské túry a ranní ticho na hřebenech.', isFlaw: false },
        { text: 'O víkendech peču domácí kváskový chléb a ráda hraju šachy.', isFlaw: false },
      ],
      tags: [
        { label: '🧗 Lezení po horách', isFlaw: false },
        { label: '🏔️ Vysoké Tatry', isFlaw: false },
        { label: '♟️ Šachy', isFlaw: false },
        { label: '🍞 Domácí pečení', isFlaw: false },
      ],
      photoHotspots: [{ x: 58, y: 61, w: 42, h: 39 }],
      markerCenter: { x: 78, y: 78 },
      flawLabel: 'MÁ PSA! 🐕',
      hintTarget: 'photo',
      hintNudge: 'Zkus se podívat pořádně na pravý dolní roh fotky… co to tam sedí?!',
      flawFoundSpeech:
        '„Lezkyně po horách, doktorka biologie… POČKAT! Ona má PSA?! Chlupy na gauči, venčení v dešti o půlnoci… To v žádném případě! Pryč!“',
      martinMood: 'disgusted',
    },
    {
      id: 'zabreh',
      name: 'Klára',
      age: 25,
      job: 'Překladatelka & knihovnice (Mgr.)',
      location: 'Zábřeh (48 km od tebe)',
      isLocationFlaw: true,
      photo: photos.girl02,
      photoAlt: 'Klára s knihou v podzimním parku',
      bioSegments: [
        { text: 'Každý rok sjíždím maraton rozšířené edice Pána prstenů na jeden zátah.', isFlaw: false },
        { text: 'Vařím jako babička a hledám normálního parťáka na hory i do života.', isFlaw: false },
      ],
      tags: [
        { label: '💍 Pán prstenů', isFlaw: false },
        { label: '📚 Literatura', isFlaw: false },
        { label: '🍲 Česká kuchyně', isFlaw: false },
        { label: '🏔️ Hory', isFlaw: false },
      ],
      photoHotspots: [],
      flawLabel: 'ŽIJE V ZÁBŘEHU! 📍',
      hintTarget: 'bio',
      hintNudge: 'Fotka je úplně v pohodě… koukni se v profilu na to, KDE bydlí!',
      flawFoundSpeech:
        '„Miluje Pána prstenů, vypadá skvěle… ALE ŽIJE V ZÁBŘEHU?! To je na mě hrozně daleko! Přes půl kraje jezdit nebudu! Škrtnout!“',
      martinMood: 'shocked',
    },
    {
      id: 'tattoo',
      name: 'Eliška',
      age: 27,
      job: 'Nositelka Nobelovy ceny za fyziku',
      location: '2 km od tebe',
      photo: photos.girl03,
      photoAlt: 'Eliška odpočívající na horské lavičce',
      bioSegments: [
        { text: 'Chodím po horách, nedávno jsem získala Nobelovu cenu za kvantovou fyziku.', isFlaw: false },
        { text: 'Ve volném čase peču buchty, lyžuju a hraju šachy.', isFlaw: false },
      ],
      tags: [
        { label: '🏅 Nobelova cena', isFlaw: false },
        { label: '🏔️ Horské túry', isFlaw: false },
        { label: '⚛️ Fyzika', isFlaw: false },
        { label: '⛷️ Lyžování', isFlaw: false },
      ],
      photoHotspots: [{ x: 56, y: 71, w: 18, h: 15 }],
      markerCenter: { x: 65, y: 78.5 },
      flawLabel: 'TETOVÁNÍ NA KOTNÍKU! 🔍',
      hintTarget: 'photo',
      hintNudge: 'Nobelovka je super… ale prohlídni si detailně její nohu dole u tenisky!',
      flawFoundSpeech:
        '„Nobelova cena za fyziku, chodí po horách… ZAZOOMUJ TO! Malinké tetování na kotníku?! Takhle si ničit tělo! To prostě nejde! Pryč!“',
      martinMood: 'shocked',
    },
    {
      id: 'lipstick',
      name: 'Veronika',
      age: 26,
      job: 'Kardioložka (MUDr.)',
      location: '1,5 km od tebe',
      photo: photos.girl04,
      photoAlt: 'Veronika v parku se rtěnkou',
      bioSegments: [
        { text: 'Vystudovala jsem medicínu, miluju horské túry, lyže a poctivou domácí kuchyni.', isFlaw: false },
        { text: 'Žádná tetování, žádní psi, bydlím kousek od centra.', isFlaw: false },
      ],
      tags: [
        { label: '🩺 Medicína', isFlaw: false },
        { label: '⛷️ Lyže', isFlaw: false },
        { label: '🍲 Vaření', isFlaw: false },
        { label: '♟️ Šachy', isFlaw: false },
      ],
      photoHotspots: [{ x: 37, y: 38, w: 24, h: 14 }],
      markerCenter: { x: 48.5, y: 44.5 },
      flawLabel: 'MÁ RTĚNKU! 💄',
      hintTarget: 'photo',
      hintNudge: 'Profil zní dokonale… ale podívej se jí pořádně na obličej, hlavně na pusu!',
      flawFoundSpeech:
        '„Kardioložka, hory, bez psa… POČKEJ! Ona má RTĚNKU?! Fůj, zmalovaná čubka! Takovouhle zmalovanou teda určitě nechci!“',
      martinMood: 'disgusted',
    },
    {
      id: 'dyedhair',
      name: 'Natálie',
      age: 25,
      job: 'Architektka horských chat (Ing. arch.)',
      location: '2 km od tebe',
      photo: photos.girl05,
      photoAlt: 'Natálie v ulicích města s obarvenými vlasy',
      bioSegments: [
        { text: 'Navrhuji dřevěné horské chaty, lyžuju od tří let a skvěle vařím svíčkovou.', isFlaw: false },
        { text: 'Večer si ráda zahraju šachy nebo pustím Pána prstenů.', isFlaw: false },
      ],
      tags: [
        { label: '🏛️ Architektura', isFlaw: false },
        { label: '⛷️ Lyžování', isFlaw: false },
        { label: '💍 Pán prstenů', isFlaw: false },
        { label: '♟️ Šachy', isFlaw: false },
      ],
      photoHotspots: [
        { x: 34, y: 15, w: 35, h: 13 },
        { x: 27, y: 24, w: 17, h: 33 },
        { x: 55, y: 22, w: 27, h: 39 },
      ],
      markerCenter: { x: 52, y: 21 },
      flawLabel: 'OBARVENÉ VLASY! 🎨',
      hintTarget: 'photo',
      hintNudge: 'Koukni se na fotce nahoru na její hlavu… to asi není přírodní barva!',
      flawFoundSpeech:
        '„Architektka, lyžuje, vaří… ALE TY OBARVENÉ VLASY?! Růžovo-fialová?! Jako exotický papoušek! Já chci normální přirozenou holku! Další!“',
      martinMood: 'disgusted',
    },
    {
      id: 'nocook',
      name: 'Adéla',
      age: 26,
      job: 'Advokátka (JUDr.)',
      location: '1 km od tebe',
      photo: photos.girl06,
      photoAlt: 'Adéla s hrnkem čaje na horské terase',
      bioSegments: [
        { text: 'Bydlím kousek, miluju výlety po horách, sjezdové lyžování a večery u šachovnice.', isFlaw: false },
        { text: 'Jediné malé varování: vůbec neumím vařit, připálím i vodu na čaj.', isFlaw: true },
      ],
      tags: [
        { label: '⚖️ Práva', isFlaw: false },
        { label: '🏔️ Hory', isFlaw: false },
        { label: '⛷️ Lyže', isFlaw: false },
        { label: '♟️ Šachy', isFlaw: false },
      ],
      photoHotspots: [],
      flawLabel: 'NEUMÍ VAŘIT! 🍳',
      hintTarget: 'bio',
      hintNudge: 'Na fotce nic špatného není… přečti si pečlivě konec jejího popisku!',
      flawFoundSpeech:
        '„Právnička, krásná, bez rtěnky… NEUMÍ VAŘIT?! To budeme do konce života jíst suché rohlíky a pizzu z mrazáku?! Vyloučeno! Pryč!“',
      martinMood: 'shocked',
    },
    {
      id: 'fewkids',
      name: 'Barbora',
      age: 27,
      job: 'Univerzitní docentka matematiky (Ph.D.)',
      location: '2,5 km od tebe',
      photo: photos.girl07,
      photoAlt: 'Barbora na slunné horské louce',
      bioSegments: [
        { text: 'Miluju hory, lyžování a peču poctivé domácí koláče podle receptu po babičce.', isFlaw: false },
        { text: 'Do budoucna bych moc chtěla rodinu — ideálně 2 děti, maximálně 3.', isFlaw: true },
      ],
      tags: [
        { label: '📐 Matematika', isFlaw: false },
        { label: '🍲 Skvěle vaří', isFlaw: false },
        { label: '👶 Chce 2–3 děti', isFlaw: true },
        { label: '⛷️ Lyže', isFlaw: false },
      ],
      photoHotspots: [],
      flawLabel: 'MÉNĚ NEŽ 5 DĚTÍ! 👶',
      hintTarget: 'bio',
      hintNudge: 'Přečti si její plány do budoucna — kolik chce dětí?! Martin má jasný limit!',
      flawFoundSpeech:
        '„Matematická docentka, vaří koláče… CHCE JEN 2–3 DĚTI?! Méně než PĚT?! A kdo pak postaví rodinnou dynastii?! Pod pět dětí prostě nejdu!“',
      martinMood: 'shocked',
    },
    {
      id: 'haschild',
      name: 'Lucie',
      age: 28,
      job: 'Farmaceutka (Mgr.)',
      location: '1,8 km od tebe',
      photo: photos.girl08,
      photoAlt: 'Lucie v parku se svým malým synem',
      bioSegments: [
        { text: 'Jsem klidná, miluju horské túry, lyže, šachy a poctivou českou kuchyni.', isFlaw: false },
        { text: 'Doma mi už dělá největší radost můj tříletý syn Kubík.', isFlaw: true },
      ],
      tags: [
        { label: '💊 Farmacie', isFlaw: false },
        { label: '🍼 Už má dítě', isFlaw: true },
        { label: '🏔️ Hory', isFlaw: false },
        { label: '🍲 Vaření', isFlaw: false },
      ],
      photoHotspots: [{ x: 49, y: 21, w: 43, h: 79 }],
      markerCenter: { x: 69, y: 42 },
      flawLabel: 'UŽ MÁ DÍTĚ! 🍼',
      hintTarget: 'both',
      hintNudge: 'Podívej se, koho to drží v náručí (nebo co píše v popisku)!',
      flawFoundSpeech:
        '„Farmaceutka, vaří, hraje šachy… POČKEJ, ona už má DÍTĚ?! Cizí rozehraný savegame hrát nebudu! Chci začít od nuly! Další!“',
      martinMood: 'shocked',
    },
    {
      id: 'cycling',
      name: 'Karolína',
      age: 26,
      job: 'Biochemická inženýrka (Ing.)',
      location: '2 km od tebe',
      photo: photos.girl09,
      photoAlt: 'Karolína se silničním kolem na venkovské silnici',
      bioSegments: [
        { text: 'Vařím legendární svíčkovou, chci velkou rodinu a zbožňuju přírodu.', isFlaw: false },
        { text: 'Každý víkend vyrážím na sto kilometrů na silničním kole.', isFlaw: true },
      ],
      tags: [
        { label: '🧪 Biochemie', isFlaw: false },
        { label: '🚴 Cyklistika', isFlaw: true },
        { label: '🍲 Vaření', isFlaw: false },
        { label: '👨‍👩‍👧‍👦 Velká rodina', isFlaw: false },
      ],
      photoHotspots: [
        { x: 47, y: 51, w: 53, h: 49 },
        { x: 14, y: 64, w: 20, h: 19 },
      ],
      markerCenter: { x: 74, y: 74 },
      flawLabel: 'CYKLISTIKA! 🚴',
      hintTarget: 'both',
      hintNudge: 'Jaký sport dělá?! Martin přece nemůže jezdit na…',
      flawFoundSpeech:
        '„CYKLISTIKA?! Já přece nemůžu jezdit na kole! Co jako budu dělat, běžet za ní s jazykem na vestě?! Totální konec! Škrtnout!“',
      martinMood: 'disgusted',
    },
    {
      id: 'snowboard',
      name: 'Markéta',
      age: 25,
      job: 'Astrofyzička (Mgr.)',
      location: '1,5 km od tebe',
      photo: photos.girl10,
      photoAlt: 'Markéta na sjezdovce se snowboardem',
      bioSegments: [
        { text: 'Miluju zimní hory, domácí vaření, šachy u krbu a chci aspoň pět dětí.', isFlaw: false },
        { text: 'Jezdím na snowboardu a upřímně — snowboard je mnohem lepší jak lyže!', isFlaw: true },
      ],
      tags: [
        { label: '🔭 Astrofyzika', isFlaw: false },
        { label: '🏂 Snowboard > lyže', isFlaw: true },
        { label: '♟️ Šachy', isFlaw: false },
        { label: '🍲 Vaření', isFlaw: false },
      ],
      photoHotspots: [{ x: 63, y: 41, w: 27, h: 59 }],
      markerCenter: { x: 78, y: 66 },
      flawLabel: 'SNOWBOARD! 🏂',
      hintTarget: 'both',
      hintNudge: 'Podívej se, co drží na sjezdovce v ruce — a jakou urážku píše o lyžích!',
      flawFoundSpeech:
        '„SNOWBOARD JE LEPŠÍ JAK LYŽE?! To je čisté rouhání! Dvě prkna jsou jediná správná cesta! S prknařkou ani krok! Pryč!“',
      martinMood: 'disgusted',
    },
    {
      id: 'spd',
      name: 'Nikola',
      age: 27,
      job: 'Chiruržka (MUDr.)',
      location: '1,2 km od tebe',
      photo: photos.girl11,
      photoAlt: 'Nikola na dřevěné rozhledně v české přírodě',
      bioSegments: [
        { text: 'Lyžuju, skvěle vařím, miluju Pána prstenů, hraju šachy a chci aspoň 5 dětí.', isFlaw: false },
        { text: 'V politice mám úplně jasno — volím SPD.', isFlaw: true },
      ],
      tags: [
        { label: '🩺 Chirurgie', isFlaw: false },
        { label: '⛷️ Lyže', isFlaw: false },
        { label: '🗳️ Volím SPD', isFlaw: true },
        { label: '👨‍👩‍👧‍👦 5+ dětí', isFlaw: false },
      ],
      photoHotspots: [],
      flawLabel: 'VOLÍ SPD! 🗳️',
      hintTarget: 'bio',
      hintNudge: 'Vypadá bezchybně… ale přečti si poslední větu v popisku nebo její štítky!',
      flawFoundSpeech:
        '„Chiruržka, lyžuje, vaří, chce pět dětí… VOLÍ SPD?! Tak to byla absolutní stopka! Rychle pryč, než mi z toho praskne žilka!“',
      martinMood: 'disgusted',
    },
    {
      id: 'perfect',
      name: 'Anna',
      age: 26,
      job: 'Lékařka & mistryně kraje v šachu (MUDr.)',
      location: '800 m od tebe',
      photo: photos.girl12,
      photoAlt: 'Anna na slunném alpském vrcholu s lyžemi',
      bioSegments: [
        { text: 'Miluju hory, klasické lyžování, Pána prstenů a dlouhé partie šachů.', isFlaw: false },
        { text: 'Peču nejlepší domácí koláče i poctivou svíčkovou od babičky.', isFlaw: false },
        { text: 'Bydlím hned za rohem a sním o velké rodině s 5+ dětmi.', isFlaw: false },
      ],
      tags: [
        { label: '⛷️ Lyže', isFlaw: false },
        { label: '🏔️ Hory', isFlaw: false },
        { label: '♟️ Šachy', isFlaw: false },
        { label: '💍 Pán prstenů', isFlaw: false },
        { label: '🍲 Vaření', isFlaw: false },
        { label: '👨‍👩‍👧‍👦 5+ dětí', isFlaw: false },
      ],
      photoHotspots: [],
      isPerfect: true,
      martinMood: 'happy',
    },
  ];
}

/**
 * Chat dialogue tree with Anna (Match #1):
 * Round 0: Martin writes first — exact 3 choices from prompt.
 * Round 1: Anna flirts -> Martin responds with basic 1-word choices ("Ok" / "Oukej" / "Hmmm").
 * Round 2: Anna keeps flirting -> Martin still super dry -> Anna asks to meet at a café!
 */
const CHAT_ROUNDS = [
  {
    martinThought: '„Máme match!! Musím jí napsat první… ale jak se proboha píše holkám?!“',
    choices: [
      { key: 'a', text: 'Ahoj.' },
      { key: 'b', text: 'Ahoj jak se máš.' },
      { key: 'c', text: 'Ahoj já jsem Martin.' },
    ],
    getAnnaReply(choiceKey) {
      if (choiceKey === 'b') {
        return 'Ahoooj Martine! 😊 Mám se báječně, a teď ještě líp, když jsme měli match! Koukala jsem, že taky miluješ hory, lyže a šachy — to je úplně osud! Jaký jsi měl dnes den? Zrovna jsem dopekla jablečný závin a říkala jsem si, že by se k němu hodil někdo na partii šachů 😉';
      }
      if (choiceKey === 'c') {
        return 'Ahoooj Martine! Já jsem Anna, moc mě těší! 😊 Hrozně mě potěšil náš match — hory, lyže, šachy a Pán prstenů, to je skoro až neuvěřitelná shoda! Jaký máš za sebou týden? Já zrovna dopekla domácí závin a říkala jsem si, že by se hodil parťák na partii šachů 😉';
      }
      return 'Ahoooj Martine! 😊 Moc mě potěšil náš match! Koukala jsem, že taky miluješ hory, lyže a šachy — to je úplně osud! Jaký máš za sebou týden? Já zrovna dopekla domácí jablečný závin a říkala jsem si, že by se k němu hodil někdo na partii šachů 😉';
    },
  },
  {
    martinThought: '„Uf, ona na mě nějak moc mluví a ještě mrká smajlíkem… co na to mám odepsat?!“',
    choices: [
      { key: 'a', text: 'Ok' },
      { key: 'b', text: 'Oukej' },
      { key: 'c', text: 'Hmmm' },
    ],
    getAnnaReply() {
      return 'Haha, muž málo slov, to je vlastně hrozně roztomilé 😄 Máš na fotce fakt sympatický úsměv! Říkám si, že spolu by nám na lyžích i u šachovnice bylo skvěle… co nejraději děláš o víkendu, když nejsi na horách? ✨';
    },
  },
  {
    martinThought: '„Zase se mě na něco ptá a posílá hvězdičky… zachovej klid, Martine…“',
    choices: [
      { key: 'a', text: 'Jo' },
      { key: 'b', text: 'Hmm' },
      { key: 'c', text: 'Asi dobrý' },
    ],
    getAnnaReply() {
      return 'Víš co, psaní přes mobil je stejně nuda 😊 Nechceš se prostě potkat zítra odpoledne v kavárně? Dáme si kafe a konečně se poznáme naživo! ☕💕';
    },
  },
];

/* Classic Ruy Lopez chess sequence Martin happily plays in the ending! */
const CHESS_INITIAL_BOARD = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
];

const CHESS_GLYPHS = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
};

const CHESS_SCRIPT = [
  { from: [6, 4], to: [4, 4], notation: '1. e4', quote: '„1. e4… konečně klid a dokonalost. Žádní psi, žádná rtěnka, žádné kavárny.“' },
  { from: [1, 4], to: [3, 4], notation: '1… e5', quote: '„Klasická odpověď e5. Šachovnice mě aspoň nezve do kavárny.“' },
  { from: [7, 6], to: [5, 5], notation: '2. Jf3', quote: '„Jezdec na f3. Čistá logika, 64 polí, žádný Zábřeh.“' },
  { from: [0, 1], to: [2, 2], notation: '2… Jc6', quote: '„Černý brání pěšce. Tady má všechno jasná pravidla!“' },
  { from: [7, 5], to: [3, 1], notation: '3. Sb5', quote: '„Španělská hra! Krása. Kdo by vůbec potřeboval Tinder?“' },
  { from: [1, 0], to: [2, 0], notation: '3… a6', quote: '„Morfyho obrana a6… vidíš, šachy nikdy nevolí SPD.“' },
  { from: [3, 1], to: [4, 0], notation: '4. Sa4', quote: '„Střelec ustupuje na a4. Elegantní. Přirozené. Bez tetování.“' },
  { from: [0, 6], to: [2, 5], notation: '4… Jf6', quote: '„A teď rošáda na bezpečné pole… přesně jak to mám rád. ♟️😌“' },
];

/**
 * Illustrated Martin holding a smartphone (real head cutout + storybook comic body).
 */
function createMartinCharacterHtml(martinPhoto) {
  return `
    <div class="tn-martin-figure" id="tn-martin-figure">
      <div class="tn-martin-fx" id="tn-martin-fx" aria-hidden="true">
        <span class="tn-fx-sweat tn-fx-sweat--1">💦</span>
        <span class="tn-fx-sweat tn-fx-sweat--2">💦</span>
        <span class="tn-fx-bolt tn-fx-bolt--1">❗</span>
        <span class="tn-fx-bolt tn-fx-bolt--2">⚡</span>
        <span class="tn-fx-heart tn-fx-heart--1">💚</span>
        <span class="tn-fx-heart tn-fx-heart--2">✨</span>
        <span class="tn-fx-angry">💢</span>
      </div>

      <div class="tn-martin-head-wrap">
        <img src="${martinPhoto}" alt="Martin" class="tn-martin-head-img" draggable="false" />
      </div>

      <svg viewBox="0 0 220 190" class="tn-martin-body-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Cozy sofa backrest behind Martin -->
        <rect x="10" y="34" width="200" height="128" rx="28" fill="#59382a" stroke="#241914" stroke-width="4"/>
        <rect x="22" y="44" width="176" height="106" rx="22" fill="#704736" stroke="#241914" stroke-width="3"/>
        <!-- Sofa cushion seam -->
        <path d="M110 46 V148" stroke="#4d2f22" stroke-width="3" stroke-dasharray="6 6" opacity="0.55"/>

        <!-- Martin's casual hoodie torso -->
        <path d="M56 32 C62 14 158 14 164 32 L176 138 L44 138 Z" fill="#2c5d8a" stroke="#241914" stroke-width="4" stroke-linejoin="round"/>
        <!-- Hoodie collar & drawstrings -->
        <path d="M84 22 Q110 44 136 22" fill="#1e4366" stroke="#241914" stroke-width="3.2"/>
        <path d="M98 34 L94 64 M122 34 L126 64" stroke="#f7f1e3" stroke-width="3" stroke-linecap="round"/>

        <!-- Arms holding smartphone in front -->
        <path d="M58 46 C38 78 44 114 78 118" fill="none" stroke="#2c5d8a" stroke-width="24" stroke-linecap="round"/>
        <path d="M58 46 C38 78 44 114 78 118" fill="none" stroke="#241914" stroke-width="4" stroke-linecap="round"/>
        <path d="M162 46 C182 78 176 114 142 118" fill="none" stroke="#2c5d8a" stroke-width="24" stroke-linecap="round"/>
        <path d="M162 46 C182 78 176 114 142 118" fill="none" stroke="#241914" stroke-width="4" stroke-linecap="round"/>

        <!-- Mini glowing smartphone in Martin's hands -->
        <g class="tn-martin-mini-phone">
          <rect x="86" y="76" width="48" height="72" rx="10" fill="#1e2028" stroke="#241914" stroke-width="3.5"/>
          <rect x="91" y="83" width="38" height="58" rx="6" fill="url(#tnMiniScreenGrad)"/>
          <circle cx="110" cy="112" r="9" fill="#fff" opacity="0.92"/>
          <path d="M110 106 C113 109 115 111 114 115 C113 117 110 118 107 116 C105 114 106 111 108 109 C108 111 109 111 110 106 Z" fill="#fe3c72"/>
        </g>

        <!-- Hands gripping phone -->
        <ellipse cx="83" cy="118" rx="11" ry="9" fill="#f5caa4" stroke="#241914" stroke-width="3"/>
        <ellipse cx="137" cy="118" rx="11" ry="9" fill="#f5caa4" stroke="#241914" stroke-width="3"/>

        <!-- Sofa armrests & base -->
        <rect x="6" y="130" width="208" height="46" rx="18" fill="#633e2f" stroke="#241914" stroke-width="4"/>

        <defs>
          <linearGradient id="tnMiniScreenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ff6b6b"/>
            <stop offset="100%" stop-color="#fe3c72"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  `;
}

export function renderStage6Tinder(container, stageConfig) {
  const martinPhoto = stageConfig.martinPhoto || 'assets/martin-head.png';
  const photos = stageConfig.tinderPhotos || {
    girl01: 'assets/tinder/girl-01-dog.jpg',
    girl02: 'assets/tinder/girl-02-lotr.jpg',
    girl03: 'assets/tinder/girl-03-tattoo.jpg',
    girl04: 'assets/tinder/girl-04-lipstick.jpg',
    girl05: 'assets/tinder/girl-05-dyedhair.jpg',
    girl06: 'assets/tinder/girl-06-nocook.jpg',
    girl07: 'assets/tinder/girl-07-kids.jpg',
    girl08: 'assets/tinder/girl-08-haschild.jpg',
    girl09: 'assets/tinder/girl-09-bike.jpg',
    girl10: 'assets/tinder/girl-10-snowboard.jpg',
    girl11: 'assets/tinder/girl-11-spd.jpg',
    girl12: 'assets/tinder/girl-12-perfect.jpg',
  };

  const profiles = buildProfiles(photos);

  let isDestroyed = false;
  let phase = 'swiping'; // swiping | match | chat | panic | closed | chess
  let currentIdx = 0;
  let flawFound = false;
  let wrongClicks = 0;
  let perfectChecks = 0;
  let perfectUnlocked = false;
  let isSwipingOut = false;

  // Chat state
  let chatRound = 0;
  let chatWaitingReply = false;

  // Chess state
  let chessStep = 0;
  let chessBoard = CHESS_INITIAL_BOARD.map((row) => [...row]);
  let chessLastMove = null;
  let chessIntervalId = null;

  const timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(() => {
      if (!isDestroyed) fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function clearAllTimers() {
    while (timers.length) clearTimeout(timers.pop());
    if (chessIntervalId) {
      clearInterval(chessIntervalId);
      chessIntervalId = null;
    }
  }

  // Render outer shell
  container.innerHTML = `
    <section class="tn-stage" id="tn-stage">
      <!-- Cozy evening room ambient glow -->
      <div class="tn-room-bg" aria-hidden="true"></div>

      <!-- Discreet sound toggle -->
      <button type="button" class="tn-mute-btn" id="tn-mute-btn" aria-label="Zvuk">
        <span id="tn-mute-icon" aria-hidden="true">🔊</span>
      </button>

      <!-- MAIN INTERACTIVE VIEW (Swiping + Match + Chat + Panic + Phone Close) -->
      <div class="tn-layout" id="tn-layout">
        <!-- LEFT / TOP: Martin + Comic Speech Bubble + Progress -->
        <aside class="tn-martin-panel" id="tn-martin-panel">
          <div class="tn-speech-bubble" id="tn-speech-bubble" role="status" aria-live="polite">
            <div class="tn-speech-speaker">Martin</div>
            <p class="tn-speech-text" id="tn-speech-text">
              „Tak jdu si najít dokonalou holku! Ale žádné kompromisy — na každé najdi chybu a klikni na ni!“
            </p>
          </div>

          <!-- Desktop illustrated Martin on couch -->
          <div class="tn-martin-desktop">
            ${createMartinCharacterHtml(martinPhoto)}
          </div>

          <!-- Compact Mobile Martin header avatar -->
          <div class="tn-martin-mobile-bar">
            <div class="tn-mobile-avatar-wrap" id="tn-mobile-avatar-wrap">
              <img src="${martinPhoto}" alt="Martin" class="tn-mobile-avatar-img" draggable="false" />
            </div>
            <div class="tn-mobile-meta">
              <span class="tn-mobile-name">Martin na Tinderu</span>
              <span class="tn-mobile-counter" id="tn-mobile-counter">Profil 1 / ${profiles.length}</span>
            </div>
          </div>

          <!-- Progress dots tracker (desktop) -->
          <div class="tn-progress-box" id="tn-progress-box">
            <div class="tn-progress-header">
              <span class="tn-progress-title">Martinův výběr</span>
              <span class="tn-progress-count" id="tn-progress-count">1 / ${profiles.length}</span>
            </div>
            <div class="tn-progress-dots" id="tn-progress-dots">
              ${profiles
                .map(
                  (p, i) =>
                    `<span class="tn-dot ${i === 0 ? 'is-current' : ''}" data-dot-idx="${i}" title="${p.name}"></span>`
                )
                .join('')}
            </div>
          </div>
        </aside>

        <!-- RIGHT / CENTER: Interactive Smartphone with Tinder -->
        <div class="tn-phone-col">
          <div class="tn-phone" id="tn-phone">
            <!-- Phone top bezel / status bar -->
            <div class="tn-phone-statusbar" aria-hidden="true">
              <span class="tn-status-time">21:42</span>
              <span class="tn-status-island"></span>
              <span class="tn-status-icons">📶 🔋 24%</span>
            </div>

            <!-- Phone screen body -->
            <div class="tn-phone-screen" id="tn-phone-screen">
              <!-- TINDER APP HEADER -->
              <header class="tn-app-header" id="tn-app-header">
                <div class="tn-brand">
                  <svg viewBox="0 0 24 28" class="tn-flame-svg" aria-hidden="true">
                    <path d="M12.6 1.2C14.7 5.1 13.8 8.3 10.6 10.2C9.4 8.9 8.7 7.1 8.8 5.2C4.5 7.7 1.8 12.2 1.8 16.9C1.8 22.8 6.4 27 12.1 27C18.1 27 22.5 22.7 22.5 16.7C22.5 10.1 17.9 4.2 12.6 1.2Z" fill="url(#tnFlameGrad)"/>
                    <defs>
                      <linearGradient id="tnFlameGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ff7854"/>
                        <stop offset="100%" stop-color="#fd267a"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <span class="tn-brand-word">tinder</span>
                </div>
                <span class="tn-task-pill" id="tn-task-pill">🔍 Klikni na chybu</span>
              </header>

              <!-- VIEW 1: SWIPE DECK -->
              <div class="tn-swipe-view" id="tn-swipe-view">
                <div class="tn-card-stage" id="tn-card-stage">
                  <!-- Active profile card mounted dynamically here -->
                </div>

                <!-- Classic Tinder action bar -->
                <div class="tn-action-bar" id="tn-action-bar">
                  <button
                    type="button"
                    class="tn-circle-btn tn-circle-btn--nope"
                    id="tn-nope-btn"
                    aria-label="Škrtnout (Swipe doleva)"
                    title="Swipe doleva — Pryč!"
                  >
                    <span class="tn-btn-glyph" aria-hidden="true">✕</span>
                    <span class="tn-btn-sub" id="tn-nope-sub">Pryč</span>
                  </button>

                  <button
                    type="button"
                    class="tn-circle-btn tn-circle-btn--like"
                    id="tn-like-btn"
                    aria-label="Lajk (Swipe doprava)"
                    title="Swipe doprava — Lajk!"
                  >
                    <span class="tn-btn-glyph" aria-hidden="true">♥</span>
                    <span class="tn-btn-sub" id="tn-like-sub">Lajk</span>
                  </button>
                </div>
              </div>

              <!-- VIEW 2: IT'S A MATCH! OVERLAY -->
              <div class="tn-match-view" id="tn-match-view" hidden>
                <div class="tn-match-confetti" aria-hidden="true">✨ 💚 ✨ 💖 ✨</div>
                <div class="tn-match-title">It’s a Match!</div>
                <p class="tn-match-subtitle">Ty a Anna jste se sobě líbili!</p>
                <div class="tn-match-avatars">
                  <div class="tn-match-avatar tn-match-avatar--martin">
                    <img src="${martinPhoto}" alt="Martin" />
                  </div>
                  <div class="tn-match-heart-badge" aria-hidden="true">💚</div>
                  <div class="tn-match-avatar tn-match-avatar--anna">
                    <img src="${photos.girl12}" alt="Anna" />
                  </div>
                </div>
                <p class="tn-match-note">Martin poprvé v životě nenašel jedinou chybu!</p>
                <button type="button" class="tn-match-cta" id="tn-open-chat-btn">
                  💬 Napsat Anně zprávu
                </button>
              </div>

              <!-- VIEW 3: CHAT WITH ANNA -->
              <div class="tn-chat-view" id="tn-chat-view" hidden>
                <div class="tn-chat-header">
                  <img src="${photos.girl12}" alt="Anna" class="tn-chat-avatar" />
                  <div class="tn-chat-peer">
                    <div class="tn-chat-peer-name">Anna, 26</div>
                    <div class="tn-chat-peer-status"><span class="tn-online-dot"></span> Online právě teď</div>
                  </div>
                </div>

                <div class="tn-chat-messages" id="tn-chat-messages">
                  <div class="tn-chat-stamp">Máte shodu s Annou • Právě teď<br/>Napiš první zprávu!</div>
                </div>

                <div class="tn-chat-composer" id="tn-chat-composer">
                  <!-- Reply choice buttons or panic button mounted dynamically -->
                </div>
              </div>

              <!-- VIEW 4: PHONE CLOSED / APP TERMINATED -->
              <div class="tn-closed-view" id="tn-closed-view" hidden>
                <div class="tn-closed-icon" aria-hidden="true">📵</div>
                <div class="tn-closed-title">Tinder ukončen</div>
                <p class="tn-closed-sub">Aplikace byla v panice okamžitě zavřena.</p>
                <button type="button" class="tn-goto-chess-btn" id="tn-goto-chess-btn">
                  ♟️ Přejít k šachům
                </button>
              </div>
            </div>

            <!-- Phone bottom home indicator -->
            <div class="tn-phone-homebar" aria-hidden="true"><span></span></div>
          </div>
        </div>
      </div>

      <!-- FINALE VIEW: MARTIN HAPPILY PLAYING CHESS -->
      <div class="tn-chess-scene" id="tn-chess-scene" hidden>
        <div class="tn-chess-card">
          <div class="tn-chess-header">
            <div class="tn-chess-martin-row">
              <div class="tn-chess-head-wrap">
                <img src="${martinPhoto}" alt="Martin hraje šachy" class="tn-chess-head-img" draggable="false" />
                <span class="tn-chess-zen-badge" aria-hidden="true">😌</span>
              </div>
              <div class="tn-chess-speech" id="tn-chess-speech">
                <div class="tn-speech-speaker">Martin — konečně ve svém živlu</div>
                <p class="tn-chess-quote" id="tn-chess-quote">
                  „No nic, normální holky už asi došly. Du si dát radši šachy.“
                </p>
              </div>
            </div>
          </div>

          <div class="tn-chess-table-wrap">
            <!-- Steaming ceramic tea/coffee mug prop -->
            <div class="tn-chess-mug" aria-hidden="true" title="Horký čaj">
              <div class="tn-mug-steam"><span></span><span></span></div>
              <svg viewBox="0 0 64 56" class="tn-mug-svg" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="28" cy="50" rx="22" ry="5" fill="rgba(0,0,0,0.45)"/>
                <path d="M44 19 C55 19 56 38 44 38" fill="none" stroke="#f7eedd" stroke-width="5.5" stroke-linecap="round"/>
                <path d="M12 14 H44 V38 C44 46 37 49 28 49 C19 49 12 46 12 38 Z" fill="#fffdf7" stroke="#241914" stroke-width="3"/>
                <ellipse cx="28" cy="14" rx="16" ry="5" fill="#e8dcc6" stroke="#241914" stroke-width="2.6"/>
                <ellipse cx="28" cy="14.5" rx="12" ry="3.2" fill="#6b3b1e"/>
                <text x="28" y="36" text-anchor="middle" font-size="14" fill="#241914">♟</text>
              </svg>
            </div>

            <!-- Wooden 8x8 Chessboard -->
            <div class="tn-chessboard-frame">
              <div class="tn-chessboard" id="tn-chessboard" role="grid" aria-label="Šachovnice"></div>
              <div class="tn-chess-notation" id="tn-chess-notation">Španělská hra • Martin na tahu</div>
            </div>
          </div>

          <div class="tn-chess-footer">
            <div class="tn-chess-ending-pill">♟️ Konec — Martin a jeho pravá láska (64 polí, 0 kaváren)</div>
            <div class="tn-chess-actions">
              <button type="button" class="tn-chess-btn tn-chess-btn--move" id="tn-chess-next-btn">
                ♟️ Další tah
              </button>
              <button type="button" class="tn-chess-btn tn-chess-btn--replay" id="tn-replay-btn">
                ↺ Hrát znovu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // DOM references
  const stageEl = container.querySelector('#tn-stage');
  const layoutEl = container.querySelector('#tn-layout');
  const muteBtn = container.querySelector('#tn-mute-btn');
  const muteIcon = container.querySelector('#tn-mute-icon');
  const speechBubbleEl = container.querySelector('#tn-speech-bubble');
  const speechTextEl = container.querySelector('#tn-speech-text');
  const martinFigureEl = container.querySelector('#tn-martin-figure');
  const mobileAvatarWrap = container.querySelector('#tn-mobile-avatar-wrap');
  const progressCountEl = container.querySelector('#tn-progress-count');
  const mobileCounterEl = container.querySelector('#tn-mobile-counter');
  const dotsEls = Array.from(container.querySelectorAll('.tn-dot'));

  const phoneEl = container.querySelector('#tn-phone');
  const appHeaderEl = container.querySelector('#tn-app-header');
  const taskPillEl = container.querySelector('#tn-task-pill');
  const swipeViewEl = container.querySelector('#tn-swipe-view');
  const cardStageEl = container.querySelector('#tn-card-stage');
  const nopeBtn = container.querySelector('#tn-nope-btn');
  const nopeSubEl = container.querySelector('#tn-nope-sub');
  const likeBtn = container.querySelector('#tn-like-btn');
  const likeSubEl = container.querySelector('#tn-like-sub');

  const matchViewEl = container.querySelector('#tn-match-view');
  const openChatBtn = container.querySelector('#tn-open-chat-btn');
  const chatViewEl = container.querySelector('#tn-chat-view');
  const chatMessagesEl = container.querySelector('#tn-chat-messages');
  const chatComposerEl = container.querySelector('#tn-chat-composer');
  const closedViewEl = container.querySelector('#tn-closed-view');
  const gotoChessBtn = container.querySelector('#tn-goto-chess-btn');

  const chessSceneEl = container.querySelector('#tn-chess-scene');
  const chessBoardEl = container.querySelector('#tn-chessboard');
  const chessQuoteEl = container.querySelector('#tn-chess-quote');
  const chessNotationEl = container.querySelector('#tn-chess-notation');
  const chessNextBtn = container.querySelector('#tn-chess-next-btn');
  const replayBtn = container.querySelector('#tn-replay-btn');

  function syncMuteUI() {
    const muted = isTinderMuted();
    muteIcon.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.title = muted ? 'Zapnout zvuky' : 'Ztlumit zvuky';
  }

  function setMartinMood(mood) {
    const moodClasses = [
      'is-idle',
      'is-thinking',
      'is-disgusted',
      'is-shocked',
      'is-happy',
      'is-awkward',
      'is-panic',
    ];
    moodClasses.forEach((cls) => {
      martinFigureEl.classList.remove(cls);
      mobileAvatarWrap.classList.remove(cls);
      speechBubbleEl.classList.remove(cls);
    });
    const activeCls = `is-${mood}`;
    martinFigureEl.classList.add(activeCls);
    mobileAvatarWrap.classList.add(activeCls);
    speechBubbleEl.classList.add(activeCls);
  }

  function setMartinSpeech(text, mood = 'idle') {
    speechTextEl.textContent = text;
    setMartinMood(mood);
    speechBubbleEl.classList.remove('is-pop');
    void speechBubbleEl.offsetWidth;
    speechBubbleEl.classList.add('is-pop');
  }

  function updateProgressUI() {
    const label = `${Math.min(currentIdx + 1, profiles.length)} / ${profiles.length}`;
    progressCountEl.textContent = label;
    mobileCounterEl.textContent = `Profil ${label}`;
    dotsEls.forEach((dot, i) => {
      dot.classList.toggle('is-current', i === currentIdx && phase === 'swiping');
      dot.classList.toggle('is-rejected', i < currentIdx);
      dot.classList.toggle('is-matched', i === profiles.length - 1 && phase !== 'swiping');
    });
  }

  function syncActionButtons(profile) {
    nopeBtn.classList.remove('is-ready', 'is-pulsing');
    likeBtn.classList.remove('is-ready', 'is-pulsing');
    nopeSubEl.textContent = 'Pryč';
    likeSubEl.textContent = 'Lajk';

    if (profile.isPerfect) {
      if (perfectUnlocked) {
        likeBtn.classList.add('is-ready', 'is-pulsing');
        likeSubEl.textContent = 'Swipe ♥!';
      }
    } else if (flawFound) {
      nopeBtn.classList.add('is-ready', 'is-pulsing');
      nopeSubEl.textContent = 'Další ✕';
    }
  }

  function spawnTapRipple(parentEl, clientX, clientY, isHit) {
    const rect = parentEl.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dot = document.createElement('span');
    dot.className = `tn-tap-ripple ${isHit ? 'is-hit' : 'is-miss'}`;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    parentEl.appendChild(dot);
    schedule(() => dot.remove(), 550);
  }

  function renderProfileCard(index) {
    const profile = profiles[index];
    flawFound = false;
    wrongClicks = 0;
    perfectChecks = 0;
    perfectUnlocked = false;
    isSwipingOut = false;

    updateProgressUI();
    syncActionButtons(profile);

    taskPillEl.textContent = profile.isPerfect
      ? '🔍 Najdi chybu… pokud nějaká je'
      : '🔍 Klikni na chybu';
    taskPillEl.classList.remove('is-found', 'is-perfect');

    if (index === 0) {
      setMartinSpeech(
        '„Tak jo, hledám dokonalou partnerku! Na každé najdi tu věc, co mi vadí, a klikni na ni.“',
        'thinking'
      );
    } else if (profile.isPerfect) {
      setMartinSpeech(
        '„Další profil… Anna, 26. Počkej, zkontroluj fotku i popisek — nějaká chyba tam přece musí být!“',
        'thinking'
      );
      // Auto-realization after a few seconds of studying her profile
      schedule(() => {
        if (phase === 'swiping' && currentIdx === index && !perfectUnlocked) {
          unlockPerfectSwipe();
        }
      }, 4800);
    } else {
      const intros = [
        `„Hmm, ${profile.name}, ${profile.age}… vypadá slibně, ale určitě tam bude nějaký háček! Najdi ho!“`,
        `„Koukneme na ${profile.name}… zatím dobrý, ale prohlídni fotku i popisek pořádně!“`,
        `„${profile.name}, ${profile.age} — skoro dokonalá… počkej, něco mi tu nehraje. Klikni na problém!“`,
      ];
      setMartinSpeech(intros[index % intros.length], 'thinking');
    }

    const hotspotsMarkup = (profile.photoHotspots || [])
      .map(
        (h, hIdx) => `
          <button
            type="button"
            class="tn-photo-hotspot"
            data-hotspot-idx="${hIdx}"
            aria-label="Detail na fotce"
            style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;"
          ></button>
        `
      )
      .join('');

    const bioMarkup = profile.bioSegments
      .map(
        (seg, sIdx) =>
          `<span class="tn-bio-seg" role="button" tabindex="0" data-bio-idx="${sIdx}" data-is-flaw="${
            seg.isFlaw ? '1' : '0'
          }">${seg.text}</span>`
      )
      .join(' ');

    const tagsMarkup = profile.tags
      .map(
        (t, tIdx) =>
          `<button type="button" class="tn-tag" data-tag-idx="${tIdx}" data-is-flaw="${
            t.isFlaw ? '1' : '0'
          }">${t.label}</button>`
      )
      .join('');

    cardStageEl.innerHTML = `
      <article class="tn-card tn-card--enter" id="tn-active-card">
        <div class="tn-card-scroll" id="tn-card-scroll">
          <!-- Full 3:4 photo (zero vertical cropping so ankles/dogs/snowboards stay 100% visible!) -->
          <div class="tn-photo-wrap" id="tn-photo-wrap">
            <img src="${profile.photo}" alt="${profile.photoAlt}" class="tn-photo-img" draggable="false" />
            ${hotspotsMarkup}
            <div class="tn-flaw-ring" id="tn-flaw-ring" hidden></div>
            <div class="tn-stamp tn-stamp--nope" id="tn-stamp-nope">NOPE</div>
            <div class="tn-stamp tn-stamp--like" id="tn-stamp-like">LIKE</div>
            <div class="tn-photo-gradient">
              <div class="tn-card-name-row">
                <h2 class="tn-card-name">${profile.name} <span class="tn-card-age">${profile.age}</span></h2>
                <span class="tn-verified-badge" title="Ověřený profil">✓</span>
              </div>
              <button
                type="button"
                class="tn-meta-btn tn-meta-btn--job"
                data-is-flaw="0"
              >🎓 ${profile.job}</button>
              <button
                type="button"
                class="tn-meta-btn tn-meta-btn--loc"
                id="tn-loc-btn"
                data-is-flaw="${profile.isLocationFlaw ? '1' : '0'}"
              >📍 ${profile.location}</button>
            </div>
          </div>

          <!-- Profile Bio & Interests -->
          <div class="tn-card-body">
            <div class="tn-card-section-label">O mně</div>
            <p class="tn-bio-text">${bioMarkup}</p>
            <div class="tn-tags-wrap">${tagsMarkup}</div>
          </div>
        </div>
      </article>
    `;

    const cardEl = cardStageEl.querySelector('#tn-active-card');
    const photoWrap = cardStageEl.querySelector('#tn-photo-wrap');
    const flawRing = cardStageEl.querySelector('#tn-flaw-ring');
    const stampNope = cardStageEl.querySelector('#tn-stamp-nope');

    // Photo clicks (miss if outside hotspot)
    photoWrap.addEventListener('click', (e) => {
      if (isSwipingOut) return;
      getAudioContext();

      // Ignore clicks on overlay metadata buttons inside gradient
      if (e.target.closest('.tn-meta-btn')) return;

      const hotspotBtn = e.target.closest('.tn-photo-hotspot');
      if (hotspotBtn && !profile.isPerfect) {
        e.stopPropagation();
        triggerFlawFound(profile, { photoEl: photoWrap, ringEl: flawRing, stampEl: stampNope, cardEl });
        return;
      }

      if (profile.isPerfect) {
        spawnTapRipple(photoWrap, e.clientX, e.clientY, true);
        handlePerfectInspection();
      } else {
        spawnTapRipple(photoWrap, e.clientX, e.clientY, false);
        handleWrongClick(profile, 'photo');
      }
    });

    // Location & job button clicks
    cardEl.querySelectorAll('.tn-meta-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isSwipingOut) return;
        getAudioContext();
        if (profile.isPerfect) {
          handlePerfectInspection();
          return;
        }
        if (btn.dataset.isFlaw === '1') {
          btn.classList.add('is-flaw-hit');
          triggerFlawFound(profile, { stampEl: stampNope, cardEl });
        } else {
          btn.classList.add('is-miss-shake');
          schedule(() => btn.classList.remove('is-miss-shake'), 380);
          handleWrongClick(profile, 'bio');
        }
      });
    });

    // Bio segment clicks
    cardEl.querySelectorAll('.tn-bio-seg').forEach((seg) => {
      const activate = () => {
        if (isSwipingOut) return;
        getAudioContext();
        if (profile.isPerfect) {
          seg.classList.add('is-perfect-check');
          handlePerfectInspection();
          return;
        }
        if (seg.dataset.isFlaw === '1') {
          seg.classList.add('is-flaw-hit');
          triggerFlawFound(profile, { stampEl: stampNope, cardEl });
        } else {
          seg.classList.add('is-miss-shake');
          schedule(() => seg.classList.remove('is-miss-shake'), 380);
          handleWrongClick(profile, 'bio');
        }
      };
      seg.addEventListener('click', activate);
      seg.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    // Tag clicks
    cardEl.querySelectorAll('.tn-tag').forEach((tag) => {
      tag.addEventListener('click', () => {
        if (isSwipingOut) return;
        getAudioContext();
        if (profile.isPerfect) {
          tag.classList.add('is-perfect-check');
          handlePerfectInspection();
          return;
        }
        if (tag.dataset.isFlaw === '1') {
          tag.classList.add('is-flaw-hit');
          triggerFlawFound(profile, { stampEl: stampNope, cardEl });
        } else {
          tag.classList.add('is-miss-shake');
          schedule(() => tag.classList.remove('is-miss-shake'), 380);
          handleWrongClick(profile, 'bio');
        }
      });
    });
  }

  function triggerFlawFound(profile, { ringEl, stampEl, cardEl }) {
    if (flawFound) return;
    flawFound = true;
    playTinderFlawFoundSound();

    if (ringEl && profile.markerCenter) {
      ringEl.style.left = `${profile.markerCenter.x}%`;
      ringEl.style.top = `${profile.markerCenter.y}%`;
      ringEl.hidden = false;
      ringEl.classList.add('is-visible');
    }

    if (stampEl) {
      stampEl.classList.add('is-shown');
    }

    if (cardEl) {
      cardEl.classList.add('is-flaw-found');
    }

    taskPillEl.textContent = `🚨 ${profile.flawLabel}`;
    taskPillEl.classList.add('is-found');

    setMartinSpeech(profile.flawFoundSpeech, profile.martinMood || 'disgusted');
    syncActionButtons(profile);
  }

  function handleWrongClick(profile, clickedArea) {
    if (flawFound) {
      setMartinSpeech('„Chybu už mám jasnou! Klikni dole na červený křížek ✕ a jdeme dál!“', profile.martinMood || 'disgusted');
      return;
    }

    wrongClicks += 1;
    playTinderWrongClickSound();

    if (wrongClicks >= 3 && profile.hintNudge) {
      setMartinSpeech(`„Počkej, napovím ti… ${profile.hintNudge}“`, 'thinking');
      return;
    }

    if (profile.hintTarget === 'photo' && clickedArea === 'bio') {
      setMartinSpeech('„Tohle v profilu je v pohodě… ale prohlídni si pořádně tu FOTKU! Něco tam neklape!“', 'thinking');
    } else if (profile.hintTarget === 'bio' && clickedArea === 'photo') {
      setMartinSpeech('„Na fotce vypadá parádně… ale mrkni pořádně na její PROFIL a POPISEK níž!“', 'thinking');
    } else {
      const genericMisses = [
        '„Ne, tohle je zrovna fajn… hledej dál, něco jiného mi tu hrozně vadí!“',
        '„Tím to není, to bych bral… ale koukni líp, někde tam je red flag!“',
      ];
      setMartinSpeech(genericMisses[wrongClicks % genericMisses.length], 'thinking');
    }
  }

  function unlockPerfectSwipe() {
    if (perfectUnlocked) return;
    perfectUnlocked = true;
    playTinderSwipeRightSound();
    taskPillEl.textContent = '💚 Žádná chyba — dej Lajk!';
    taskPillEl.classList.add('is-perfect');
    setMartinSpeech(
      '„Počkej… žádný pes, žádná rtěnka, žádné tetování, lyžuje, vaří, bydlí za rohem a chce 5+ dětí… Ona je ÚPLNĚ PERFEKTNÍ! Dám jí swipe doprava!“',
      'happy'
    );
    syncActionButtons(profiles[currentIdx]);
  }

  function handlePerfectInspection() {
    perfectChecks += 1;
    playTinderSwipeRightSound();

    if (perfectChecks === 1 && !perfectUnlocked) {
      setMartinSpeech(
        '„Hmm… žádný pes, žádná rtěnka, přírodní vlasy, žádné tetování… počkej, hledám dál!“',
        'thinking'
      );
    } else {
      unlockPerfectSwipe();
    }
  }

  function swipeCurrentCardLeft() {
    const profile = profiles[currentIdx];
    if (isSwipingOut || phase !== 'swiping') return;
    getAudioContext();

    if (profile.isPerfect) {
      playTinderWrongClickSound();
      setMartinSpeech(
        '„Blázníš?! Tuhle přece neškrtnu! Ona je úplně perfektní — klikni na zelené srdíčko ♥!“',
        'shocked'
      );
      unlockPerfectSwipe();
      return;
    }

    if (!flawFound) {
      playTinderWrongClickSound();
      setMartinSpeech(
        '„Nejdřív musím přesně ukázat, co je s ní špatně! Klikni na tu chybu na fotce nebo v profilu!“',
        'thinking'
      );
      return;
    }

    isSwipingOut = true;
    playTinderSwipeLeftSound();
    const cardEl = cardStageEl.querySelector('#tn-active-card');
    if (cardEl) {
      cardEl.classList.add('tn-card--swipe-left');
    }

    schedule(() => {
      currentIdx += 1;
      renderProfileCard(currentIdx);
    }, 360);
  }

  function swipeCurrentCardRight() {
    const profile = profiles[currentIdx];
    if (isSwipingOut || phase !== 'swiping') return;
    getAudioContext();

    if (!profile.isPerfect) {
      playTinderWrongClickSound();
      if (flawFound) {
        setMartinSpeech(
          '„Lajk?! Vždyť jsme na ní právě našli neodpustitelnou chybu! Klikni na červený křížek ✕!“',
          'disgusted'
        );
      } else {
        setMartinSpeech(
          '„Počkej, žádný lajk! Určitě má nějakou chybu — nejdřív ji najdi a klikni na ni!“',
          'thinking'
        );
      }
      return;
    }

    isSwipingOut = true;
    perfectUnlocked = true;
    playTinderSwipeRightSound();

    const cardEl = cardStageEl.querySelector('#tn-active-card');
    const stampLike = cardStageEl.querySelector('#tn-stamp-like');
    if (stampLike) stampLike.classList.add('is-shown');
    if (cardEl) cardEl.classList.add('tn-card--swipe-right');

    schedule(() => {
      enterMatchPhase();
    }, 460);
  }

  /* ========================================================================
     MATCH PHASE
     ======================================================================== */
  function enterMatchPhase() {
    phase = 'match';
    updateProgressUI();
    swipeViewEl.hidden = true;
    matchViewEl.hidden = false;
    taskPillEl.textContent = '💚 Shoda!';
    taskPillEl.classList.remove('is-found');
    taskPillEl.classList.add('is-perfect');

    playTinderMatchFanfare();
    setMartinSpeech(
      '„JÓÓÓ! MÁME MATCH!! Dokonalá žena existuje!! Počkej… já jí teď musím napsat první?!“',
      'happy'
    );
  }

  /* ========================================================================
     CHAT PHASE (Awkward Martin -> Flirting Anna -> Café Panic!)
     ======================================================================== */
  function enterChatPhase() {
    phase = 'chat';
    chatRound = 0;
    chatWaitingReply = false;

    matchViewEl.hidden = true;
    chatViewEl.hidden = false;
    taskPillEl.textContent = '💬 Chat s Annou';

    chatMessagesEl.innerHTML = `
      <div class="tn-chat-stamp">Máte shodu s Annou • Právě teď<br/>Napiš jí první zprávu!</div>
    `;

    renderChatChoices();
  }

  function appendChatBubble(sender, text) {
    const row = document.createElement('div');
    row.className = `tn-msg-row tn-msg-row--${sender}`;
    row.innerHTML = `<div class="tn-msg-bubble tn-msg-bubble--${sender}">${text}</div>`;
    chatMessagesEl.appendChild(row);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function showTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'tn-msg-row tn-msg-row--anna tn-typing-row';
    row.id = 'tn-typing-row';
    row.innerHTML = `
      <div class="tn-msg-bubble tn-msg-bubble--anna tn-typing-bubble" aria-label="Anna píše…">
        <span></span><span></span><span></span>
      </div>
    `;
    chatMessagesEl.appendChild(row);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = chatMessagesEl.querySelector('#tn-typing-row');
    if (el) el.remove();
  }

  function renderChatChoices() {
    const roundCfg = CHAT_ROUNDS[chatRound];
    setMartinSpeech(roundCfg.martinThought, 'awkward');

    chatComposerEl.innerHTML = `
      <div class="tn-composer-label">Vyber Martinovu odpověď:</div>
      <div class="tn-choice-list">
        ${roundCfg.choices
          .map(
            (c) => `
              <button type="button" class="tn-choice-btn" data-choice-key="${c.key}" data-choice-text="${c.text}">
                <span class="tn-choice-letter">${c.key})</span>
                <span class="tn-choice-text">${c.text}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    chatComposerEl.querySelectorAll('.tn-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (chatWaitingReply || phase !== 'chat') return;
        getAudioContext();
        const key = btn.dataset.choiceKey;
        const text = btn.dataset.choiceText;
        handleMartinSendMessage(key, text);
      });
    });
  }

  function handleMartinSendMessage(choiceKey, choiceText) {
    chatWaitingReply = true;
    playTinderMessageSendSound();
    appendChatBubble('martin', choiceText);

    chatComposerEl.innerHTML = `
      <div class="tn-composer-waiting">Anna právě píše…</div>
    `;

    const roundCfg = CHAT_ROUNDS[chatRound];
    const isFinalInvite = chatRound === CHAT_ROUNDS.length - 1;

    schedule(() => {
      showTypingIndicator();
    }, 350);

    schedule(() => {
      removeTypingIndicator();
      const reply = roundCfg.getAnnaReply(choiceKey);
      appendChatBubble('anna', reply);

      if (isFinalInvite) {
        triggerCafePanic();
      } else {
        playTinderMessageRecvSound();
        chatRound += 1;
        chatWaitingReply = false;
        renderChatChoices();
      }
    }, 1450);
  }

  /* ========================================================================
     PANIC & CLOSING TINDER -> CHESS FINALE
     ======================================================================== */
  function triggerCafePanic() {
    phase = 'panic';
    playTinderPanicSound();
    phoneEl.classList.add('is-panicking');
    stageEl.classList.add('is-panic-flash');
    taskPillEl.textContent = '🚨 POPLACH: KAVÁRNA!';
    taskPillEl.classList.remove('is-perfect');
    taskPillEl.classList.add('is-found');

    setMartinSpeech('„V KAVÁRNĚ?! POTKAT SE NAŽIVO?! TAK TO BY JSME TEDA NEMOHLI!! 😱“', 'panic');

    chatComposerEl.innerHTML = `
      <button type="button" class="tn-panic-close-btn" id="tn-panic-close-btn">
        😱 „Tak to by jsme teda nemohli!“ — ZAVŘÍT TINDER!
      </button>
    `;

    const panicBtn = chatComposerEl.querySelector('#tn-panic-close-btn');
    panicBtn.addEventListener('click', closeTinderInPanic);
  }

  function closeTinderInPanic() {
    if (phase !== 'panic') return;
    phase = 'closed';
    getAudioContext();
    playTinderPhoneCloseSound();

    phoneEl.classList.remove('is-panicking');
    stageEl.classList.remove('is-panic-flash');
    phoneEl.classList.add('is-closing');

    chatViewEl.hidden = true;
    appHeaderEl.hidden = true;
    closedViewEl.hidden = false;

    setMartinSpeech(
      '„No nic, normální holky už asi došly. Du si dát radši šachy.“',
      'idle'
    );

    schedule(() => {
      if (phase === 'closed') {
        enterChessFinale();
      }
    }, 3400);
  }

  /* ========================================================================
     CHESS ENDING SCENE ("A tím to skončí jak Martin hraje šachy")
     ======================================================================== */
  function renderChessBoard() {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    let html = '';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isDark = (r + c) % 2 === 1;
        const piece = chessBoard[r][c];
        const isWhitePiece = piece && piece === piece.toUpperCase();
        const isFrom = chessLastMove && chessLastMove.from[0] === r && chessLastMove.from[1] === c;
        const isTo = chessLastMove && chessLastMove.to[0] === r && chessLastMove.to[1] === c;
        const coordLabel = `${files[c]}${8 - r}`;
        html += `
          <button
            type="button"
            class="tn-sq ${isDark ? 'tn-sq--dark' : 'tn-sq--light'} ${isFrom ? 'is-from' : ''} ${
              isTo ? 'is-to' : ''
            }"
            data-sq="${coordLabel}"
            aria-label="${coordLabel}"
          >
            ${
              piece
                ? `<span class="tn-piece ${isWhitePiece ? 'tn-piece--white' : 'tn-piece--black'} ${
                    isTo ? 'is-just-moved' : ''
                  }">${CHESS_GLYPHS[piece]}</span>`
                : ''
            }
          </button>
        `;
      }
    }
    chessBoardEl.innerHTML = html;
  }

  function advanceChessMove() {
    if (chessStep >= CHESS_SCRIPT.length) {
      // Loop back cleanly to start of classic opening!
      chessBoard = CHESS_INITIAL_BOARD.map((row) => [...row]);
      chessStep = 0;
      chessLastMove = null;
    }
    const move = CHESS_SCRIPT[chessStep];
    const [fr, fc] = move.from;
    const [tr, tc] = move.to;
    chessBoard[tr][tc] = chessBoard[fr][fc];
    chessBoard[fr][fc] = '';
    chessLastMove = move;
    chessStep += 1;

    playChessClackSound();
    renderChessBoard();
    chessNotationEl.textContent = `Tah: ${move.notation} • Španělská hra`;
    chessQuoteEl.textContent = move.quote;
  }

  function enterChessFinale() {
    if (phase === 'chess') return;
    phase = 'chess';
    clearAllTimers();

    layoutEl.hidden = true;
    chessSceneEl.hidden = false;

    chessBoard = CHESS_INITIAL_BOARD.map((row) => [...row]);
    chessStep = 0;
    chessLastMove = null;
    chessQuoteEl.textContent = '„No nic, normální holky už asi došly. Du si dát radši šachy.“';
    chessNotationEl.textContent = 'Španělská hra • Martin na tahu';
    renderChessBoard();

    // First peaceful chess move shortly after entering scene
    schedule(() => {
      advanceChessMove();
      chessIntervalId = setInterval(() => {
        if (!isDestroyed && phase === 'chess') {
          advanceChessMove();
        }
      }, 3600);
    }, 1400);
  }

  function resetStage() {
    clearAllTimers();
    phase = 'swiping';
    currentIdx = 0;
    flawFound = false;
    wrongClicks = 0;
    perfectChecks = 0;
    perfectUnlocked = false;
    isSwipingOut = false;

    phoneEl.classList.remove('is-panicking', 'is-closing');
    stageEl.classList.remove('is-panic-flash');

    layoutEl.hidden = false;
    chessSceneEl.hidden = true;
    appHeaderEl.hidden = false;
    swipeViewEl.hidden = false;
    matchViewEl.hidden = true;
    chatViewEl.hidden = true;
    closedViewEl.hidden = true;

    renderProfileCard(0);
  }

  // Wire up controls
  muteBtn.addEventListener('click', () => {
    getAudioContext();
    setTinderMuted(!isTinderMuted());
    syncMuteUI();
  });

  nopeBtn.addEventListener('click', swipeCurrentCardLeft);
  likeBtn.addEventListener('click', swipeCurrentCardRight);
  openChatBtn.addEventListener('click', () => {
    getAudioContext();
    playTinderMessageRecvSound();
    enterChatPhase();
  });
  gotoChessBtn.addEventListener('click', () => {
    getAudioContext();
    enterChessFinale();
  });
  chessNextBtn.addEventListener('click', () => {
    getAudioContext();
    advanceChessMove();
  });
  chessBoardEl.addEventListener('click', () => {
    getAudioContext();
    advanceChessMove();
  });
  replayBtn.addEventListener('click', () => {
    getAudioContext();
    resetStage();
  });

  // Keyboard shortcuts for fast desktop play (Left = Nope, Right = Like)
  function handleKeydown(e) {
    if (isDestroyed || phase !== 'swiping') return;
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') {
      swipeCurrentCardLeft();
    } else if (e.key === 'ArrowRight') {
      swipeCurrentCardRight();
    }
  }
  document.addEventListener('keydown', handleKeydown);

  // Initialize
  syncMuteUI();
  renderProfileCard(0);

  return () => {
    isDestroyed = true;
    clearAllTimers();
    document.removeEventListener('keydown', handleKeydown);
  };
}
