import React from 'react';
import {C} from '../../kit/palette';
import {clamp01, lerp} from './anim';

// Arabic type in these films never fades in and never slides in. A word is one shaped
// block, and it changes by the ink converting: a painted edge crosses the block, the
// block's base moves, and the new word arrives where the old one was. Nothing here
// interpolates between Arabic letterforms.

type WordProps = {
  text: string;
  size: number;
  cx: number;
  cy: number;
  colour?: string;
  weight?: number;
  opacity?: number;
  clip?: string;
  rotate?: number;
  scale?: number;
  outline?: number;
};

const boxStyle = (
  text: string,
  size: number,
  cx: number,
  cy: number,
  colour: string,
  weight: number,
  opacity: number,
  rotate: number,
  scale: number,
): React.CSSProperties => {
  const bh = Math.round(size * 1.34);
  return {
    position: 'absolute',
    left: 0,
    top: cy,
    width: '100%',
    textAlign: 'center',
    transform: `translateY(-50%) rotate(${rotate}deg) scale(${scale})`,
    height: bh,
    lineHeight: `${bh}px`,
    fontSize: size,
    fontFamily: 'Alexandria',
    fontWeight: weight,
    fontVariationSettings: `'wght' ${weight}`,
    color: colour,
    direction: 'rtl',
    whiteSpace: 'nowrap',
    letterSpacing: 0,
    opacity,
    transformOrigin: `${cx}px 50%`,
  };
};

export const Word: React.FC<WordProps> = ({
  text,
  size,
  cx,
  cy,
  colour = C.ink,
  weight = 900,
  opacity = 1,
  clip,
  rotate = 0,
  scale = 1,
  outline = 0,
}) => (
  <div
    style={{
      ...boxStyle(text, size, cx, cy, outline > 0 ? 'transparent' : colour, weight, opacity, rotate, scale),
      clipPath: clip,
      WebkitTextStroke: outline > 0 ? `${outline}px ${colour}` : undefined,
    }}
  >
    {text}
  </div>
);

/** A word pulled up out of a painted line: outline first, then the ink fills it. */
export const StrokeFill: React.FC<{
  text: string;
  size: number;
  cx: number;
  cy: number;
  p: number;
  colour?: string;
  weight?: number;
  rotate?: number;
}> = ({text, size, cx, cy, p, colour = C.ink, weight = 900, rotate = 0}) => {
  const k = clamp01(p);
  const fill = `inset(${(1 - k) * 100}% 0% 0% 0%)`;
  return (
    <>
      <Word text={text} size={size} cx={cx} cy={cy} colour={colour} weight={weight} rotate={rotate} outline={k < 1 ? 2.2 : 0} opacity={k < 1 ? 0.55 * (1 - k) : 0} />
      <Word text={text} size={size} cx={cx} cy={cy} colour={colour} weight={weight} rotate={rotate} clip={fill} />
    </>
  );
};

/** One word becomes another: a painted edge crosses the block on a slant. */
export const BandSwap: React.FC<{
  from: string;
  to: string;
  size: number;
  cx: number;
  cy: number;
  p: number;
  colour?: string;
  fromColour?: string;
  weight?: number;
  slant?: number;
  band?: string;
  bandWidth?: number;
  rotate?: number;
}> = ({from, to, size, cx, cy, p, colour = C.ink, fromColour, weight = 900, slant = 5, band, bandWidth = 16, rotate = 0}) => {
  const k = clamp01(p);
  const y = lerp(112, -12, k); // percent of the block box
  const fromClip = `polygon(0% 0%, 100% 0%, 100% ${y - slant}%, 0% ${y + slant}%)`;
  const toClip = `polygon(0% ${y + slant}%, 100% ${y - slant}%, 100% 100%, 0% 100%)`;
  const bandOpacity = k <= 0 || k >= 1 ? 0 : Math.min(1, Math.min(k, 1 - k) * 7);
  const bh = Math.round(size * 1.34);
  return (
    <>
      <Word text={from} size={size} cx={cx} cy={cy} colour={fromColour ?? colour} weight={weight} clip={fromClip} rotate={rotate} />
      <Word text={to} size={size} cx={cx} cy={cy} colour={colour} weight={weight} clip={toClip} rotate={rotate} />
      {band ? (
        <div
          style={{
            position: 'absolute',
            left: cx - size * 2.6,
            top: cy - bh / 2 + (y / 100) * bh - bandWidth / 2,
            width: size * 5.2,
            height: bandWidth,
            background: band,
            opacity: bandOpacity,
            transform: `rotate(${-slant * 0.35}deg)`,
            borderRadius: bandWidth,
          }}
        />
      ) : null}
    </>
  );
};

/** A word arrives like a stamp: it lands, it does not fade in. */
export const Stamp: React.FC<{
  text: string;
  size: number;
  cx: number;
  cy: number;
  p: number;
  colour?: string;
  weight?: number;
}> = ({text, size, cx, cy, p, colour = C.ink, weight = 900}) => {
  const k = clamp01(p);
  if (k <= 0) return null;
  const scale = lerp(1.42, 1, Math.min(1, k * 2.2));
  const opacity = Math.min(1, k * 6);
  const rot = (1 - Math.min(1, k * 2)) * -3.5;
  return <Word text={text} size={size} cx={cx} cy={cy} colour={colour} weight={weight} scale={scale} opacity={opacity} rotate={rot} />;
};
