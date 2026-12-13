import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { display, hero, PALETTE } from '../theme';

/**
 * R1 mask rise with an optional R2 chip, from 10-kinetic-recipes.md.
 *
 * Words rise from a one-line mask, staggered 110ms, and the key word takes the
 * cyan chip two frames after it lands. The hero face is for the first beat of a
 * video only; after that use the display face.
 *
 * Beat: any claim line in the kinetic register.
 */
export const SplitWords: React.FC<{
  text: string;
  size?: number;
  useHero?: boolean;
  chipIndex?: number;
  startFrame?: number;
  rtl?: boolean;
  color?: string;
}> = ({ text, size = 84, useHero = false, chipIndex = -1, startFrame = 0, rtl = true, color = PALETTE.ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(/\s+/).filter(Boolean);
  const face = useHero ? hero(size) : display(size);
  const enterFrames = Math.max(1, Math.round((260 * fps) / 1000));
  const staggerFrames = Math.max(1, Math.round((110 * fps) / 1000));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: rtl ? 'row-reverse' : 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0 .2em',
        color,
        ...face,
      }}
    >
      {words.map((word, i) => {
        const start = startFrame + i * staggerFrames;
        const p = Math.max(0, Math.min(1, (frame - start) / enterFrames));
        const eased = 1 - Math.pow(1 - p, 3);
        const y = (1 - eased) * 115;
        const isChip = i === chipIndex;
        const chipStart = start + 2;
        const chipIn = frame >= chipStart;
        const chipScale = isChip
          ? 0.6 + 0.4 * spring({ frame: frame - chipStart, fps, config: { damping: 12, stiffness: 180 } })
          : 1;

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              paddingBottom: '0.12em',
            }}
          >
            <span style={{ display: 'inline-block', transform: `translateY(${y}%)` }}>
              {isChip ? (
                <span
                  style={{
                    display: 'inline-block',
                    background: PALETTE.cyan,
                    color: PALETTE.ink,
                    borderRadius: '0.14em',
                    padding: '0 .14em',
                    transform: `scale(${chipIn ? chipScale : 0})`,
                  }}
                >
                  {word}
                </span>
              ) : (
                word
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
};
