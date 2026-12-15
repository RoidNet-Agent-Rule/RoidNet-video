// Small animation helpers for the ads. Nothing here knows about a specific film.

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type Ease = (t: number) => number;

export const lin: Ease = (t) => clamp01(t);
export const io: Ease = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const out: Ease = (t) => 1 - Math.pow(1 - clamp01(t), 3);
export const inn: Ease = (t) => Math.pow(clamp01(t), 3);
export const snap: Ease = (t) => 1 - Math.pow(1 - clamp01(t), 6);
export const hit: Ease = (t) => {
  // fast in, small overshoot, settle: the feel of something being stuck down
  const x = clamp01(t);
  const c = 2.1;
  const y = 1 - Math.pow(1 - x, 3);
  const over = Math.sin(Math.PI * Math.min(1, x * 1.4)) * 0.07;
  return y + over * (c / 2);
};

/** Numeric keyframe track, seconds in, value out. Clamps outside the keys. */
export const track = (t: number, keys: Array<[number, number]>, e: Ease = io): number => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      const k = (t - t0) / Math.max(1e-6, t1 - t0);
      return lerp(v0, v1, e(k));
    }
  }
  return keys[keys.length - 1][1];
};

/** 0..1 ramp between two times, eased. */
export const ramp = (t: number, a: number, b: number, e: Ease = io) => e((t - a) / Math.max(1e-6, b - a));

/** Ambient motion that closes the loop exactly: value is identical at phase 0 and 1. */
export const amb = (phase: number, cycles: number, amp: number, shift = 0) =>
  Math.sin(2 * Math.PI * (cycles * phase + shift)) * amp;

/** Deterministic PRNG so a frame is a pure function of its inputs. */
export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Bidi isolation for anything that is not Arabic prose. */
export const iso = (s: string) => `\u2066${s}\u2069`;
