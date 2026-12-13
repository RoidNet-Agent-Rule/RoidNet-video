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
    rule: 'All type on a light field, the dark beat field, the shadow under every panel, the hairline edge of a panel, and the phone number.',
  },
  violet: {
    hex: '#6C3BFF',
    name: 'Violet',
    rule: 'RoidNet identity: one full field per piece, the progress bar, and the chip on a word when the beat is a figure or a question.',
  },
  cyan: {
    hex: '#19D3FF',
    name: 'Cyan (the accent)',
    rule: 'THE accent. The key-word chip and the key word itself, the fast or normal measurement, the magnify-inset frame, one callout line. Never a field.',
  },
  lemon: {
    hex: '#FFD84D',
    name: 'Lemon (demoted)',
    rule: 'Demoted on 13 Dec 2026: a highlight bar or a single underline only. It is no longer the key-word chip, and never a field.',
  },
  coral: {
    hex: '#FF5C39',
    name: 'Coral',
    rule: 'Shock beats only: a delayed figure, the shock field, the mark on what goes wrong. Nothing else.',
  },
} as const satisfies Record<string, Colour>;

/**
 * NOT a video colour. #0099FF is the live website's accent. It stays the
 * website's colour only: it is not used in video, not on a chip, not on a word.
 * It was considered for the chip on 13 Dec 2026 and rejected, because ink reads
 * at 6.3:1 on it against 10.7:1 on cyan, and because it sits close to the
 * dark-blue wave this look exists to avoid.
 */
export const WEBSITE_ONLY_BLUE = '#0099FF';

/** Measured contrast of ink on each candidate chip colour (WCAG ratio). */
export const INK_CONTRAST = { cyan: 10.7, lemon: 13.7, websiteBlue: 6.3 } as const;

/** Flat discipline, also from 16:41. Nothing in the video may break these. */
export const SURFACE_RULES = [
  'One colour per surface. A surface is a field or a panel, never a gradient.',
  'Every graphic is a dimensional panel: a hairline edge, a layered soft shadow in ink, and a rim light where the light catches the edge. No gradients, no glow, no streaks.',
  'Depth comes from the panel, its shadow and its edge. A hard ink offset stays legal for type and for the chip, never as the only depth on a graphic.',
  'The camera never parks: a slow push, pull or drift on every beat. The capture stays fixed inside its panel while the stage moves.',
  'Motion comes from type, panels and the camera, not from moving colour.',
  'One light direction for the whole piece. Every shadow falls the same way.',
] as const;
