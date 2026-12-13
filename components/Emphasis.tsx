import React from 'react';
import { Underline, Circle, Box } from '@remotion/rough-notation';
import { PALETTE } from '../theme';

/**
 * The punch treatment: a hand-drawn mark landing on the one word the voice stresses.
 *
 * Replaces the straight accent bar. A marker underline, circle or box reads as a person
 * emphasising a word rather than a UI element underlining a label, which is the whole
 * point of the device.
 *
 * Everything is frame-driven through `progress` (0 to 1). There are no CSS keyframes and
 * no transitions, so the same frame always draws the same stroke, and `seed` is fixed so
 * the hand-drawn wobble is identical on every render.
 *
 * Colour is limited to the three marks the palette allows for emphasis. Anything else
 * falls back to ink rather than inventing a colour.
 *
 * Sizing comes from `fontSize`, never from a pixel constant: the stroke scales with the
 * type, and the underline is pushed clear of the glyph box by a share of the font size,
 * because Arabic descenders (ي, ج, ح, ع) reach deeper than Latin ones and a fixed offset
 * clips them at 96px.
 */

export type EmphasisColour = 'ink' | 'violet' | 'cyan';
export type EmphasisVariant = 'underline' | 'circle' | 'box';

const COLOURS: Record<EmphasisColour, string> = {
  ink: PALETTE.ink,
  violet: PALETTE.violet,
  cyan: PALETTE.cyan,
};

export const Emphasis: React.FC<{
  children: React.ReactNode;
  variant?: EmphasisVariant;
  colour?: EmphasisColour;
  progress: number;
  fontSize: number;
  iterations?: number;
  seed?: number;
}> = ({ children, variant = 'underline', colour = 'ink', progress, fontSize, iterations = 2, seed = 7 }) => {
  const c = COLOURS[colour] ?? PALETTE.ink;
  const p = Math.max(0, Math.min(1, progress));
  const strokeWidth = Math.max(2, Math.round(fontSize * 0.07));
  const room = Math.round(fontSize * 0.2);

  // The wrapper's box is the rendered glyph box: an inline-block grows with the line, and
  // the extra bottom padding is what carries the mark past the deepest descender.
  const inner = (
    <span style={{ display: 'inline-block', paddingBottom: variant === 'underline' ? room : 0 }}>{children}</span>
  );

  if (variant === 'circle') {
    return (
      <Circle progress={p} color={c} strokeWidth={strokeWidth} iterations={iterations} seed={seed} padding={{ left: room, right: room, top: Math.round(room * 0.6), bottom: Math.round(room * 0.6) }}>
        {inner}
      </Circle>
    );
  }

  if (variant === 'box') {
    return (
      <Box progress={p} color={c} strokeWidth={strokeWidth} iterations={iterations} seed={seed} padding={{ left: room, right: room, top: Math.round(room * 0.5), bottom: Math.round(room * 0.5) }}>
        {inner}
      </Box>
    );
  }

  return (
    <Underline progress={p} color={c} strokeWidth={strokeWidth} iterations={iterations} seed={seed} padding={{ top: 0 }}>
      {inner}
    </Underline>
  );
};
