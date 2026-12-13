import { staticFile } from 'remotion';
import { COLOURS } from './colours';

/**
 * RoidNet video theme.
 *
 * Two faces, two variables. The DISPLAY face is the default for every video.
 * The HERO face is used only where type goes very large (the one or two words
 * that carry the hook). Switching either one is a single line here plus a
 * re-render; no component holds a font name of its own.
 *
 * Fonts live in public/fonts and are loaded through staticFile(), so the same
 * files work in the browser preview and in the render.
 */

export type Face = { family: string; weight: number; file: string; label: string };

export const DISPLAY_FONT: Face = {
  family: 'Almarai',
  weight: 800,
  file: 'fonts/Almarai-ExtraBold.ttf',
  label: 'Almarai ExtraBold',
};

export const HERO_FONT: Face = {
  family: 'Alexandria',
  weight: 900,
  file: 'fonts/Alexandria-Variable.ttf',
  label: 'Alexandria Black',
};

/** Small print, captions, labels. Kept on the display face so there is one voice. */
export const BODY_FONT: Face = DISPLAY_FONT;

/** Locked palette, owner's instruction of 13 Dec 16:41. Permanent. */
export const PALETTE = {
  paper: COLOURS.paper.hex,
  ink: COLOURS.ink.hex,
  violet: COLOURS.violet.hex,
  cyan: COLOURS.cyan.hex,
  lemon: COLOURS.lemon.hex,
  coral: COLOURS.coral.hex,
} as const;

/** The accent: the key-word chip and the key word. Cyan, chosen 13 Dec 2026. */
export const ACCENT = COLOURS.cyan.hex;

/** Highlight bar or single underline only. Not the chip any more. */
export const HIGHLIGHT = COLOURS.lemon.hex;

/** Inject once per composition, inside <AbsoluteFill>. */
export const fontFaceCss = () => `
@font-face{font-family:'${DISPLAY_FONT.family}';src:url(${staticFile(DISPLAY_FONT.file)});font-weight:100 900;font-display:block}
@font-face{font-family:'${HERO_FONT.family}';src:url(${staticFile(HERO_FONT.file)});font-weight:100 900;font-display:block}
*{box-sizing:border-box}
`;

/** Style helpers. Always use these instead of writing a font name in a component. */
export const display = (sizePx: number) => ({
  fontFamily: DISPLAY_FONT.family,
  fontWeight: DISPLAY_FONT.weight,
  fontSize: sizePx,
});

export const hero = (sizePx: number) => ({
  fontFamily: HERO_FONT.family,
  fontWeight: HERO_FONT.weight,
  fontSize: sizePx,
});

export const body = (sizePx: number) => ({
  fontFamily: BODY_FONT.family,
  fontWeight: BODY_FONT.weight,
  fontSize: sizePx,
});
