import React from 'react';
import { Lottie, getLottieMetadata } from '@remotion/lottie';

/**
 * A Lottie animation in a composition, always frame-driven.
 *
 * `@remotion/lottie` reads the animation with lottie-web and seeks it to
 * `frame / fps` on every render, so the same frame number always produces the
 * same pixels: no autoplay, no wall clock, no requestAnimationFrame loop of its
 * own. Inside a `<Sequence>` it advances on the sequence's local frame, which is
 * what keeps a long animation from stretching to fill a short beat.
 *
 * Colours come from `colours.ts`, never from the designer's file. `recolour`
 * returns a copy with every fill and stroke replaced; the JSON on disk is never
 * edited by hand.
 *
 * Units: this asset (and most exports from the same era) stores colour channels
 * as 0-255 integers. Writing 0-1 floats there renders everything black. The
 * helper reads the existing value and matches its units.
 */
export const recolour = (data: any, hex: string, solidHex?: string) => {
  const h = hex.replace('#', '');
  const rgb = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 255];
  const clone = JSON.parse(JSON.stringify(data));
  const walk = (o: any) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (o.ty === 1 && typeof o.sc === 'string' && solidHex) o.sc = solidHex;
    if ((o.ty === 'fl' || o.ty === 'st') && o.c && Array.isArray(o.c.k)) {
      const k = o.c.k;
      if (typeof k[0] === 'number') o.c.k = rgb.slice();
      else o.c.k = k.map((kf: any) => (kf && typeof kf === 'object' && Array.isArray(kf.s) ? { ...kf, s: rgb.slice() } : kf));
    }
    Object.values(o).forEach(walk);
  };
  walk(clone.layers);
  return clone;
};

export const LottieMark: React.FC<{ data: any; size?: number; loop?: boolean }> = ({ data, size = 320, loop = false }) => (
  <Lottie animationData={data} loop={loop} style={{ width: size, height: size }} />
);

export { getLottieMetadata };
