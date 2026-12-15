// HISTORICAL LIBRARY - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, spring, staticFile, delayRender, continueRender} from 'remotion';
import {FPS, PALETTE, display, MOVES, STAGGER, dash} from './theme';

/* every asset a frame needs: the face and both marks, decoded before any frame is captured.
   a plain <img> does not block the render, so frames that paint before the asset
   resolves capture a broken glyph - that is what put the torn icon on frame 0. */
let assetPromise = null;
const loadImage = (src) => new Promise((res) => { const i = new Image(); i.onload = res; i.onerror = res; i.src = src; });
export function preload() {
  if (!assetPromise) {
    assetPromise = Promise.all([
      new FontFace('Alexandria', `url(${staticFile('fonts/Alexandria.ttf')})`, { weight: '100 900' })
        .load().then(f => { document.fonts.add(f); return document.fonts.ready; }),
      loadImage(staticFile('assets/logo/vector/colour-paper.svg')),
      loadImage(staticFile('assets/logo/vector/mono-white.svg')),
    ]).then(() => true);
  }
  return assetPromise;
}
export const loadAlexandria = preload;

/* the hold. delayRender is taken synchronously during render, so the very first frame the
   renderer paints is already blocked on the face and both marks; an asset that fails to
   decode still releases the hold instead of stalling the render. */
export function useAssets() {
  const [handle] = React.useState(() => delayRender('roidnet: face + both marks'));
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    let live = true;
    const done = () => { continueRender(handle); if (live) setReady(true); };
    preload().then(done).catch(done);
    return () => { live = false; };
  }, [handle]);
  return ready;
}
/* the one motion every element gets: in fast, land, hold. nothing after that. */
export const land = (f, at, d = 5) => Math.max(0, Math.min(1, spring({
  frame: f - at, fps: FPS, config: { damping: 30, stiffness: 320, mass: 0.35 }, durationInFrames: Math.max(2, d),
})));
export const A = ({ children, style }) => <div style={{ position: 'absolute', ...style }}>{children}</div>;

/* the mark: x 396, y 60, 288x82, centred on the top edge, never animated */
export function Logo({ g }) {
  /* the mark keeps its own blue; the plate matches the field so the mark always reads.
     paper field -> paper plate + colour mark; navy field -> ink plate + white mark. */
  const onLight = g === PALETTE.light;
  return <div style={{ position: 'absolute', left: 396, top: 60, width: 288, height: 82, borderRadius: 16,
    background: onLight ? PALETTE.paper : PALETTE.ink,
    border: `2px solid ${onLight ? 'rgba(11,16,32,0.18)' : 'rgba(239,236,230,0.18)'}`,
    boxShadow: onLight ? '0 10px 24px rgba(11,16,32,0.16)' : '0 14px 34px rgba(0,0,0,0.42)',
    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Img src={staticFile(onLight ? 'assets/logo/vector/colour-paper.svg' : 'assets/logo/vector/mono-white.svg')}
      style={{ width: 246, height: 45 }} />
  </div>;
}

/* the caption: RTL, one shaped word at a time, four arrivals cycling, block on the standout */
export function Caption({ words, kw, f, start, g, top = 1230, dim = 1 }) {
  if (!words || !words.length) return null;
  return <A style={{ left: 54, right: 54, top, opacity: dim, direction: 'rtl', display: 'flex', flexDirection: 'row', flexWrap: 'wrap',
    columnGap: 28, rowGap: 34, justifyContent: 'center', alignItems: 'baseline' }}>
    {words.map((w, k) => {
      const at = start + k * STAGGER;
      const e = land(f, at, 2);
      const isKw = k === kw;
      const m = MOVES[k % MOVES.length];
      const dy = isKw ? 175 : m.dy;
      const dx = isKw ? 0 : m.dx;
      const size = isKw ? 88 : 76;
      const blockOn = isKw && e > 0.55;
      return <span key={k} style={{ ...display(size), fontSize: size, color: blockOn ? PALETTE.ink : g.fg,
        opacity: e, direction: /[0-9$%]/.test(w) ? 'ltr' : 'rtl', unicodeBidi: 'isolate', whiteSpace: 'nowrap', letterSpacing: 0,
        transform: `translate(${(1 - e) * dx}px, ${(1 - e) * dy}px)`,
        display: 'inline-block', padding: 0, borderRadius: 6, background: blockOn ? PALETTE.cyan : 'transparent',
        boxShadow: blockOn ? '0 0 0 20px #19D3FF, 0 14px 30px rgba(25,211,255,0.30)' : 'none' }}>{w}</span>;
    })}
  </A>;
}

/* the frame: ground, vignette, camera pushed onto the beat's subject, caption, mark */
export function Frame({ beats, subject, children, caption, mark = true, zoomAt }) {
  const f = useCurrentFrame();
  useAssets();
  const beat = beats.find(b => f >= b.a && f <= b.b) || beats[beats.length - 1];
  const local = f - beat.a;
  const g = beat.g;
  const cam = subject[beat.i];
  /* each beat pushes 6% onto its subject and stops. a looping piece can pass zoomAt to
     release the camera on its close beat so the last frame lands back on frame 0. */
  const zoom = zoomAt ? zoomAt(local, beat.i) : land(local, 3, 6);
  return <AbsoluteFill style={{ background: g.bg }}>
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 84% 62% at 50% 42%, ${g.glow} 0%, ${g.vig} 100%)` }} />
    <div style={{ position: 'absolute', inset: 0, transformOrigin: `${cam.x}px ${cam.y}px`, transform: `scale(${1 + 0.06 * zoom})` }}>
      {children(beat.i, local, g)}
    </div>
    {caption && caption(beat.i, local, g)}
    {mark && <Logo g={g} />}
  </AbsoluteFill>;
}
