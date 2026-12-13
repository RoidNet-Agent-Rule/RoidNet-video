import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { PALETTE } from '../theme';

/**
 * Line or dot grid, drawn with the two-gradient technique from the Toolsti
 * grid-patterns generator: a line grid is two linear gradients, a dot grid is one
 * radial gradient, both tiled with background-size.
 *
 * Our palette only, and low enough that it reads as texture, not a second colour.
 * Beat: a light beat that needs structure behind a framed value (07 element 04,
 * corner brackets). Never behind the key-word chip, never on a capture beat.
 */
export const GridBackdrop: React.FC<{
  mode?: 'line' | 'dot';
  size?: number;
  opacity?: number;
  onDark?: boolean;
  drift?: number;
}> = ({ mode = 'line', size = 48, opacity = 0.08, onDark = false, drift = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = onDark ? PALETTE.paper : PALETTE.ink;
  const field = onDark ? PALETTE.ink : PALETTE.paper;
  const w = 1;
  const image =
    mode === 'line'
      ? `linear-gradient(to right, ${line} ${w}px, transparent ${w}px), linear-gradient(to bottom, ${line} ${w}px, transparent ${w}px)`
      : `radial-gradient(circle at ${w}px ${w}px, ${line} ${w}px, transparent ${w}px)`;
  const offset = (drift * frame) / fps;

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: field }} />
      <AbsoluteFill
        style={{
          backgroundImage: image,
          backgroundSize: `${size}px ${size}px`,
          backgroundPosition: `${offset}px ${offset}px`,
          opacity,
        }}
      />
    </>
  );
};
