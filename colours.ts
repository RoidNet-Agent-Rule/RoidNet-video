/**
 * RoidNet video colours. SINGLE SOURCE OF TRUTH.
 *
 * Locked by the owner on 13 Dec 2026 at 16:41. Permanent. Every composition
 * reads from here through `theme.ts`; no hex value is written in a component.
 *
 * Each entry carries the one rule that governs where it may appear. If a frame
 * needs a colour that breaks its rule, the frame is wrong, not the rule.
 */

export type Colour = { hex: string; name: string; rule: string };

export const COLOURS = {
  paper: {
    hex: '#EFECE6',
    name: 'Warm paper',
    rule: 'The field. Every light beat, the default background, and the light frame around a real capture.',
  },
  ink: {
    hex: '#0B1020',
    name: 'Ink',
    rule: 'All type on a light field, the dark beat field, every hard offset and hard edge, and the phone number.',
  },
  violet: {
    hex: '#6C3BFF',
    name: 'Violet',
    rule: 'RoidNet identity: one full field per piece, the progress bar, and the chip on a word when the beat is a figure or a question.',
  },
  cyan: {
    hex: '#19D3FF',
    name: 'Cyan (accent blue)',
    rule: 'The fast or normal measurement, the magnify-inset frame, and one callout line. Never a field.',
  },
  lemon: {
    hex: '#FFD84D',
    name: 'Lemon',
    rule: 'The key word only. One chip per beat, never a field, never more than one word.',
  },
  coral: {
    hex: '#FF5C39',
    name: 'Coral',
    rule: 'Shock beats only: a delayed figure, the shock field, the mark on what goes wrong. Nothing else.',
  },
} as const satisfies Record<string, Colour>;

/**
 * Not in the palette. The live WordPress theme uses #0099FF as its accent;
 * that is the website's colour and is deliberately excluded from video work.
 */
export const WEBSITE_ONLY_BLUE = '#0099FF';

/** Flat discipline, also from 16:41. Nothing in the video may break these. */
export const SURFACE_RULES = [
  'Solid fields only, one colour per surface.',
  'Hard edges. No gradients, no glow, no streaks, no soft shadows.',
  'Depth comes from hard ink offsets, never from blur.',
  'Motion comes from type and cuts, not from moving colour.',
] as const;
