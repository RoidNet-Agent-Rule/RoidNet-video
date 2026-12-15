import type {CSSProperties} from 'react';
import timing from '../timing.json';

export const C = {
  paper: '#EFECE6',
  ink: '#0B1020',
  violet: '#6C3BFF',
  cyan: '#19D3FF',
  lemon: '#FFD84D',
  coral: '#FF5C39',
};

export const W = 1080;
export const H = 1920;

// Vertical platforms eat the bottom ~15% with captions and the right ~13% with controls.
// Nothing that has to be read goes outside this box.
export const SAFE = {top: 150, bottom: H - 330, left: 84, right: W - 170};

export const alex = (size: number, weight = 900, lineHeight = 1.04): CSSProperties => ({
  fontFamily: 'Alexandria',
  fontWeight: weight,
  fontVariationSettings: `'wght' ${weight}`,
  fontSize: size,
  lineHeight,
  letterSpacing: 0,
  direction: 'rtl',
});

export const mono = (size: number, weight = 400): CSSProperties => ({
  fontFamily: 'JetBrains Mono',
  fontWeight: weight,
  fontSize: size,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums',
});

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const ease = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};

export const easeOut = (t: number) => {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t);

export const pad = (n: number, w = 2) => String(Math.round(n)).padStart(w, '0');

// ---- the clock ---------------------------------------------------------------
// One clock for the whole film, and it only ever climbs. It reads the minutes lost
// since the phrase in the hook, from 1 at the first frame to 60 on the frame the hour
// lands, and it holds at 60 after that. Every shot reads the same source, so the number
// cannot jump backwards between beats the way it did when each beat kept its own.
export const CLOCK_FROM = 1;
export const CLOCK_TO = 60;
export const CLOCK_FULL_AT = 926; // the frame the hour lands, inside the last beat

const beatStart = (id: string) => timing.beats.find((b) => b.id === id)?.from ?? 0;

/** Absolute frame for a local frame inside a named beat. */
export const filmFrame = (beatId: string, local: number) => beatStart(beatId) + local;

/** Minutes lost, 1 to 60, monotonic across the film. */
export const clockMinutes = (beatId: string, local: number) => {
  const g = filmFrame(beatId, local);
  return CLOCK_FROM + Math.round((CLOCK_TO - CLOCK_FROM) * clamp(g / CLOCK_FULL_AT));
};

/** Seconds shown on the small readout: the fractional minute, running fast because it is. */
export const clockSeconds = (beatId: string, local: number) => {
  const g = filmFrame(beatId, local);
  const minute = (CLOCK_TO - CLOCK_FROM) * clamp(g / CLOCK_FULL_AT);
  return Math.floor((minute - Math.floor(minute)) * 60);
};

/** Zero padded minutes and seconds for the readout. */
export const clockReadout = (beatId: string, local: number) =>
  `${pad(clockMinutes(beatId, local), 2)}:${pad(clockSeconds(beatId, local), 2)}`;
