import { renderStage1Panda } from './stage1-panda.js';
import { renderStage2Goulash } from './stage2-goulash.js';
import { renderStage3Ifet } from './stage3-ifet.js';
import { renderStage4Classroom } from './stage4-classroom.js';
import { renderStage5Stardance } from './stage5-stardance.js';
import { renderStage6Tinder } from './stage6-tinder.js';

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
  {
    slug: 'stardance',
    title: 'StarDance — …když hvězdy tančí',
    shortLabel: '5. StarDance — …když hvězdy tančí',
    status: 'Aktivní',
    martaPhoto: 'assets/marta-head.png',
    luckaPhoto: 'assets/lucka-head.png',
    frantaPhoto: 'assets/franta-head.png',
    honzaPhoto: 'assets/honza-head.png',
    martinPhoto: 'assets/martin-head.png',
    marekPhoto: 'assets/marek-head.png',
    terezaPhoto: 'assets/tereza-head.png',
    tatianaPhoto: 'assets/tatiana-head.png',
    richardPhoto: 'assets/richard-head.png',
    janaPhoto: 'assets/jana-head.png',
    zdenekPhoto: 'assets/zdenek-head.png',
    kumzakPhoto: 'assets/kumzak-head.png',
    render: renderStage5Stardance,
  },
  {
    slug: 'tinder',
    title: 'Tinder — Martin hledá dokonalost',
    shortLabel: '6. Tinder',
    status: 'Aktivní',
    martinPhoto: 'assets/martin-head.png',
    tinderPhotos: {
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
    },
    render: renderStage6Tinder,
  },
];

export const DEFAULT_STAGE_SLUG = 'brana-1';

export function getStageBySlug(slug) {
  return STAGES.find((s) => s.slug === slug) || null;
}
