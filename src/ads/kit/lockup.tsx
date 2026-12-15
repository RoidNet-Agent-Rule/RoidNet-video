import React from 'react';
import {staticFile} from 'remotion';
import {C, W} from '../../kit/palette';

// The mark rides in the corner of every frame at 6% of the frame width, and the film
// closes on the lockup at full size. Both read from the same brand files in the repo.
export const CornerMark: React.FC<{opacity?: number; size?: number}> = ({opacity = 0.9, size = Math.round(W * 0.06)}) => (
  <img
    src={staticFile('ads/logo/icon-512.png')}
    style={{
      position: 'absolute',
      right: 86,
      bottom: 236,
      width: size,
      height: size,
      borderRadius: size * 0.22,
      opacity,
      pointerEvents: 'none',
    }}
  />
);

/** The vector lockup with the name under it: the last thing on screen. */
export const Lockup: React.FC<{
  cx: number;
  cy: number;
  size: number;
  p?: number;
  colour?: string;
}> = ({cx, cy, size, p = 1, colour = C.ink}) => {
  const k = Math.max(0, Math.min(1, p));
  const lockW = size * 2.6;
  return (
    <div
      style={{
        position: 'absolute',
        left: cx,
        top: cy,
        transform: `translate(-50%,-50%) scale(${0.72 + 0.28 * k})`,
        opacity: k > 0 ? 1 : 0,
        textAlign: 'center',
      }}
    >
      {/* the ink colourway of the vector, masked so it renders in the ink token and
          never in a blue that is not in the palette */}
      <div
        style={{
          width: lockW,
          height: lockW * (82 / 450),
          margin: '0 auto',
          backgroundColor: colour,
          WebkitMaskImage: `url(${staticFile('ads/logo/lockup-ink.svg')})`,
          maskImage: `url(${staticFile('ads/logo/lockup-ink.svg')})`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
      <div
        style={{
          fontFamily: 'Alexandria',
          fontWeight: 900,
          fontVariationSettings: "'wght' 900",
          fontSize: size,
          lineHeight: `${Math.round(size * 1.08)}px`,
          color: colour,
          direction: 'rtl',
          whiteSpace: 'nowrap',
          marginTop: size * 0.16,
        }}
      >
        رويدنت
      </div>
    </div>
  );
};
