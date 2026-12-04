import { renderStage1Panda } from './stage1-panda.js';
import { renderStage2Goulash } from './stage2-goulash.js';
import { renderStage3Ifet } from './stage3-ifet.js';
import { renderStage4Classroom } from './stage4-classroom.js';

/**
 * Central registry of all Treasure Hunt subpages.
 * Add new stages here as the game grows — each automatically gets its own unique QR URL (#/<slug>)
 * and appears inside the Fox Admin panel (invisible to regular players).
 */
export const STAGES = [
  {
    slug: 'brana-1',
    title: 'Brána 1 — Kung-Fu Panda',
    shortLabel: '1. Brána — Kung-Fu Panda',
    status: 'Aktivní',
    password: 'hovno kleslo',
    cluePoem: [
      'Své rodné datum pilně hledej,',
      'kdo slaví s tebou odpovídej.',
      'A koho pod svou mocí má?',
      'Jejich poklad další stopu dá.',
    ],
    render: renderStage1Panda,
  },
  {
    slug: 'gulas-s-frantou',
    title: 'Vaření guláše s Frantou',
    shortLabel: '2. Vaření guláše s Frantou',
    status: 'Aktivní',
    password: 'cokoliv',
    frantaPhoto: 'assets/franta.png',
    clueTitle: 'Další nápověda',
    clueBody: [
      'Gratulace, šéfkuchařko! Tvůj řepový guláš si vysloužil tu nejvyšší kulinářskou poctu — Michellinskou hvězdu!',
      'Teď odlož vařečku a vydej se za další stopou k následujícímu QR kódu.',
    ],
    clueHint: '📍 (Místo pro konkrétní nápovědu na další stanoviště — doplníš v js/stages.js)',
    render: renderStage2Goulash,
  },
  {
    slug: 'shopaholic-ifet',
    title: 'Shopaholic Ifet',
    shortLabel: '3. Shopaholic Ifet',
    status: 'Aktivní',
    ifetPhoto: 'assets/ifet-head.png',
    morseAudio: 'assets/morse-ifet.mp3',
    render: renderStage3Ifet,
  },
  {
    slug: 'ucebna-anglictiny',
    title: 'Učebna angličtiny',
    shortLabel: '4. Učebna angličtiny',
    status: 'Aktivní',
    martaPhoto: 'assets/marta-head.png',
    muletPhoto: 'assets/mulet.jpg',
    photopeaPhoto: 'assets/photopea.jpg',
    render: renderStage4Classroom,
  },
];

export const DEFAULT_STAGE_SLUG = 'brana-1';

export function getStageBySlug(slug) {
  return STAGES.find((s) => s.slug === slug) || null;
}
