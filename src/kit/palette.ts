import type {CSSProperties} from 'react';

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

export const alex = (size: number, weight = 900): CSSProperties => ({
  fontFamily: 'Alexandria',
  fontWeight: weight,
  fontVariationSettings: `'wght' ${weight}`,
  fontSize: size,
  lineHeight: 1.04,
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
