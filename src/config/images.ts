/**
 * ─────────────────────────────────────────────────────────────────────────────
 * IMAGE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 * This is the single file to edit when swapping placeholder images for a
 * client's real photos. Astro will automatically optimize every local image
 * at build time (WebP/AVIF conversion, srcset generation, CLS-safe dimensions).
 *
 * HOW TO ADD YOUR OWN IMAGES
 * ──────────────────────────
 * 1. Drop your image file into the correct folder under src/assets/images/
 * 2. Uncomment the matching import below and update the filename
 * 3. Export it — the component picks it up automatically
 *
 * Supported formats: .jpg  .jpeg  .png  .webp  .avif
 *
 * FOLDER STRUCTURE
 * ────────────────
 *   src/assets/images/
 *     hero/          ← one image used in the homepage Hero section
 *     about/         ← one image used on the About page
 *     gallery/       ← recent-work photos (wired below, not auto-discovered)
 *     before-after/  ← four before/after pairs
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ImageMetadata } from 'astro';
import type { ClosetImageKey } from '../data/siteData';

// ── Hero ──────────────────────────────────────────────────────────────────────
// Recommended: landscape, at least 1600 × 1200 px
import heroImage from '../assets/images/hero/hero.jpg';
export { heroImage };

// ── About ─────────────────────────────────────────────────────────────────────
// Recommended: portrait or square, at least 900 × 700 px
import aboutImage from '../assets/images/about/david.webp';
export { aboutImage };

// ── Gallery ───────────────────────────────────────────────────────────────────
// Temporary stand-ins from comfortconceptsqca.com/gallery. Not David's jobs.
// Replace these files as soon as real job photos exist.
import work01 from '../assets/images/gallery/work-01.jpg';
import work02 from '../assets/images/gallery/work-02.jpg';
import work03 from '../assets/images/gallery/work-03.jpg';
import work04 from '../assets/images/gallery/work-04.jpg';
import work05 from '../assets/images/gallery/work-05.jpg';
import work06 from '../assets/images/gallery/work-06.jpg';
import work07 from '../assets/images/gallery/work-07.jpg';
import work08 from '../assets/images/gallery/work-08.jpg';

export interface GalleryImage {
  src: ImageMetadata | string;
  alt: string;
}

const conceptCaption = 'Design concept. Not a completed job.';

export const galleryImages: GalleryImage[] = [
  { src: work01, alt: conceptCaption },
  { src: work02, alt: conceptCaption },
  { src: work03, alt: conceptCaption },
  { src: work04, alt: conceptCaption },
  { src: work05, alt: conceptCaption },
  { src: work06, alt: conceptCaption },
  { src: work07, alt: conceptCaption },
  { src: work08, alt: conceptCaption },
];

export const galleryAreConcepts = true;

// ── Before / after pairs ──────────────────────────────────────────────────────
// Temporary stand-ins from comfortconceptsqca.com/gallery. Not David's jobs.
import reachInBefore from '../assets/images/before-after/reach-in-before.jpg';
import reachInAfter from '../assets/images/before-after/reach-in-after.jpg';
import walkInBefore from '../assets/images/before-after/walk-in-before.jpg';
import walkInAfter from '../assets/images/before-after/walk-in-after.jpg';
import garageBefore from '../assets/images/before-after/garage-before.jpg';
import garageAfter from '../assets/images/before-after/garage-after.jpg';
import pantryBefore from '../assets/images/before-after/pantry-before.jpg';
import pantryAfter from '../assets/images/before-after/pantry-after.jpg';

export interface ClosetPair {
  before?: ImageMetadata;
  after?: ImageMetadata;
  beforeAlt: string;
  afterAlt: string;
  beforePlaceholder: string;
  afterPlaceholder: string;
}

export const closetPairs: Record<ClosetImageKey, ClosetPair> = {
  reachIn: {
    before: reachInBefore,
    after: reachInAfter,
    beforeAlt: 'Bedroom closet before the install',
    afterAlt: 'Painted reach-in closet with shelves and a hanging rod',
    beforePlaceholder: '[REACH_IN_BEFORE]',
    afterPlaceholder: '[REACH_IN_AFTER]',
  },
  walkIn: {
    before: walkInBefore,
    after: walkInAfter,
    beforeAlt: 'Walk-in closet before the install',
    afterAlt: 'Walk-in closet with shelves, hanging, and drawers',
    beforePlaceholder: '[WALK_IN_BEFORE]',
    afterPlaceholder: '[WALK_IN_AFTER]',
  },
  garage: {
    before: garageBefore,
    after: garageAfter,
    beforeAlt: 'Garage wall before the install',
    afterAlt: 'Garage wall with cabinets and open shelves',
    beforePlaceholder: '[GARAGE_BEFORE]',
    afterPlaceholder: '[GARAGE_AFTER]',
  },
  pantry: {
    before: pantryBefore,
    after: pantryAfter,
    beforeAlt: 'Pantry before the install',
    afterAlt: 'Pantry with fixed shelves and drawers',
    beforePlaceholder: '[PANTRY_BEFORE]',
    afterPlaceholder: '[PANTRY_AFTER]',
  },
};
