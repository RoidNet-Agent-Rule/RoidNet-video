// HISTORICAL EXAMPLE - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import {Audio, Composition, Sequence, registerRoot, staticFile} from 'remotion';
import {PALETTE, display, dash} from '../motion/theme';
import {A, land, Caption, Frame} from '../motion/kit';

/* ===== video 5: the button nobody can resist (friction vs action) =====
   two buttons, three steps struck, a door, an app, a product, and back.
   voice: speech-20261214-100931 (18.68 s). held open and close -> 21.0 s, 630 frames. */
const D = PALETTE.dark, L = PALETTE.light, CYAN = PALETTE.cyan;
const TOTAL = 630;
const BEATS = [
  { i: 0, a: 0, b: 70, g: D },     /* 0.00-2.33  the two buttons, the hook           */
  { i: 1, a: 71, b: 190, g: L },   /* 2.37-6.33  steps struck, the simple one lights */
  { i: 2, a: 191, b: 330, g: D },  /* 6.37-11.00 the door, the app                   */
  { i: 3, a: 331, b: 470, g: L },  /* 11.03-15.67 the simple product wins            */
  { i: 4, a: 471, b: 629, g: D },  /* 15.70-20.97 back to the buttons, identical to 0*/
];
const SUBJECT = [{ x: 540, y: 760 }, { x: 540, y: 760 }, { x: 540, y: 740 }, { x: 540, y: 740 }, { x: 540, y: 760 }];
const CAPTION = [
  ['الكسل', 'هو', 'اللي', 'بيحركك!'],
  ['الأقل', 'خطوة', 'يفوز'],
  ['الاحتكاك', 'يقتل', 'القرار'],
  ['البساطة', 'تسبق', 'الجهد'],
  ['وهذا', 'يثبت', '100%', 'إن...'],
];
const KEYWORD = [0, 0, 0, 0, 2];
const CAP_START = [10, 8, 8, 8, 10];

/* the camera: every beat pushes 6% onto its subject and stops. the close beat lets the push
   out over its last quarter, so the final frame sits exactly where frame 0 sits and the loop welds. */
const ZOOM = (local, i) => (i === 4 ? 1 - land(local, 104, 14) : land(local, 3, 6));

/* the designed layer: one sound per move, varied, quiet, nothing on the plain words. */
const SFX = [
  { at: 0, src: 'thump.wav', vol: 0.5 },      /* the hook lands, and again on the loop    */
  { at: 6, src: 'click.wav', vol: 0.34 },     /* each condition struck, one at a time     */
  { at: 14, src: 'click.wav', vol: 0.34 },
  { at: 22, src: 'click.wav', vol: 0.34 },
  { at: 71, src: 'whoosh.wav', vol: 0.4 },    /* the ground flips to paper                */
  { at: 101, src: 'tap.wav', vol: 0.45 },     /* the simple button lights                 */
  { at: 191, src: 'whoosh.wav', vol: 0.4 },   /* the door beat                            */
  { at: 203, src: 'rise.wav', vol: 0.34 },    /* the door turns                            */
  { at: 331, src: 'whoosh.wav', vol: 0.4 },   /* the product beat                         */
  { at: 351, src: 'tap.wav', vol: 0.45 },     /* the simple product wins                  */
  { at: 471, src: 'thump.wav', vol: 0.5 },    /* the return                               */
  { at: 471, src: 'whoosh.wav', vol: 0.36 },
  { at: 575, src: 'whoosh.wav', vol: 0.26 },  /* the camera release and the strikes let go */
];
const Sfx = () => <>
  {SFX.map((s, k) => <Sequence key={k} from={s.at}><Audio src={staticFile('audio/sfx/' + s.src)} volume={s.vol} /></Sequence>)}
</>;

/* the two buttons: one clear, one asking for three conditions.
   the pair keeps 160px of air between them (was 100) so at frame 40, both drawn and all three
   fields struck, they read as two objects instead of one mass at phone size. */
const CARD_W = 370, CARD_GAP = 160;
function Buttons({ f, at, g, light = 0, resetAt = null, fade = 1 }) {
  const e = land(f, at, 5);
  /* resetAt: the close beat lets the three strikes release, so the last frame lands back on
     frame 0 exactly (frame 0 opens with the fields clean and strikes them over 6/14/22). */
  const rel = (k) => (resetAt === null ? 0 : land(f, resetAt + k * 3, 12));
  /* the fields are real fields: an inset fill plus a 3px dashed edge at full strength,
     so they survive the downscale to a phone instead of dissolving into the card. */
  const fieldFill = g === PALETTE.light ? 'rgba(11,16,32,0.07)' : 'rgba(239,236,230,0.08)';
  const fieldEdge = g === PALETTE.light ? 'rgba(11,16,32,0.42)' : 'rgba(239,236,230,0.48)';
  const FW = CARD_W - 52, FC = FW / 2;
  return <A style={{ left: 90, top: 470, width: 900, height: 560, opacity: e * fade, transform: `translateY(${(1 - e) * 70}px)` }}>
    {/* the clear one */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: CARD_W, height: 560, background: light > 0 ? CYAN : g.card,
      borderRadius: 30, border: `3px solid ${light > 0 ? CYAN : g.line}`,
      boxShadow: light > 0 ? '0 18px 40px rgba(25,211,255,0.35)' : 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', ...display(58), fontSize: 58,
        color: light > 0 ? '#0B1020' : g.fg }}>{'ابدأ الآن'}</div>
      <svg width={CARD_W} height={20} style={{ position: 'absolute', left: 0, top: 340 }}>
        <line x1={CARD_W / 2 - 135 * land(f, at + 6, 8)} y1={10} x2={CARD_W / 2 + 135 * land(f, at + 6, 8)} y2={10} stroke={CYAN} strokeWidth={6} strokeLinecap="round" opacity={1 - light} />
      </svg>
    </div>
    {/* the one that asks for everything */}
    <div style={{ position: 'absolute', left: CARD_W + CARD_GAP, top: 0, width: CARD_W, height: 560, background: g.card, filter: 'brightness(0.94)', borderRadius: 30, border: `3px solid ${g.line}` }}>
      {['الاسم', 'البريد', 'التأكيد'].map((t, k) => {
        const a = land(f, at + 8 + k * 6, 6);
        const struck = land(f, at + 30 + k * 8, 6) * (1 - rel(k));
        return <A key={k} style={{ left: 26, top: 120 + k * 130, width: FW, height: 100, opacity: a }}>
          <div style={{ position: 'absolute', inset: 0, background: fieldFill, border: `3px dashed ${fieldEdge}`, borderRadius: 16 }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', ...display(34), fontSize: 34, color: g.dim }}>{t}</div>
          <svg width={FW} height={20} style={{ position: 'absolute', left: 0, top: 40 }}>
            <line x1={FC - 145 * struck} y1={10} x2={FC + 145 * struck} y2={10} stroke={g.fg} strokeWidth={8} strokeLinecap="round" />
          </svg>
        </A>;
      })}
    </div>
  </A>;
}

/* the door: one turns, one is locked */
function Doors({ f, at, g }) {
  const e = land(f, at, 5);
  const open = land(f, at + 12, 9);
  return <A style={{ left: 90, top: 470, width: 900, height: 560, opacity: e }}>
    <div style={{ position: 'absolute', left: 0, top: 60, width: 400, height: 440, border: `3px solid ${g.line}`, borderRadius: 20 }} />
    <svg width={400} height={440} style={{ position: 'absolute', left: 0, top: 60 }}>
      <circle cx={200} cy={220} r={150} fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round" {...dash(land(f, at + 6, 10))} />
      <line x1={200} y1={220} x2={200 + 150 * Math.cos(open * 1.4)} y2={220 + 150 * Math.sin(open * 1.4)} stroke={CYAN} strokeWidth={8} strokeLinecap="round" />
    </svg>
    <div style={{ position: 'absolute', left: 500, top: 60, width: 400, height: 440, border: `3px solid ${g.line}`, borderRadius: 20 }} />
    <svg width={400} height={440} style={{ position: 'absolute', left: 500, top: 60 }}>
      <rect x={40} y={40} width={320} height={360} fill="none" stroke={g.dim} strokeWidth={6} opacity={0.55} />
      <line x1={200} y1={40} x2={200} y2={400} stroke={g.dim} strokeWidth={5} opacity={0.35} />
      <path d={'M 200 190 m -54 0 a 54 54 0 1 1 108 0 l 0 96 l -108 0 z'} fill={g.dim} opacity={0.55} />
      <circle cx={200} cy={236} r={12} fill={g.bg} opacity={0.9} />
    </svg>
  </A>;
}

/* the simple product wins, the complicated one goes */
function Product({ f, at, g }) {
  const e = land(f, at, 5);
  const win = land(f, at + 20, 10);
  const gone = land(f, at + 22, 10);
  /* the simple product promotes to centre and grows as the other tips out */
  const w = 400 + 460 * win, h = 380 + 200 * win;
  const cx = 200 + 250 * win, cy = 200 - 40 * win;
  return <A style={{ left: 90, top: 470, width: 900, height: 560, opacity: e }}>
    <div style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, background: g.card, borderRadius: 26,
      border: `3px solid ${win > 0.4 ? CYAN : g.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* the card morphs; the type inside never scales - one size, translate only */}
      <div style={{ ...display(56), fontSize: 56, color: g.fg, textAlign: 'center' }}>{'منتج بسيط'}</div>
    </div>
    <div style={{ position: 'absolute', left: 500, top: 40, width: 400, height: 360, background: g.card, filter: 'brightness(0.94)', borderRadius: 26,
      border: `3px solid ${g.line}`, opacity: 1 - gone, transform: `translateY(${gone * 60}px) scale(${1 - 0.1 * gone})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ ...display(40), fontSize: 40, color: g.dim, textAlign: 'center', width: 320 }}>{'مشروع متعوب عليه'}</div>
    </div>
  </A>;
}

const V5 = () => <Frame beats={BEATS} subject={SUBJECT} zoomAt={ZOOM}
  caption={(i, local, g) => <Caption words={CAPTION[i]} kw={KEYWORD[i]} f={local} start={CAP_START[i]} g={g}
    dim={i === 4 ? 1 - land(local, 60, 4) : 1} />}>
  {(i, local, g) => <>
    {i === 0 && <Buttons f={local} at={-24} g={g} />}
    {i === 1 && <Buttons f={local} at={-24} g={g} light={land(local, 30, 8)} />}
    {i === 2 && <Doors f={local} at={0} g={g} />}
    {i === 3 && <Product f={local} at={0} g={g} />}
    {i === 4 && <Buttons f={local} at={-24} g={g} resetAt={130} />}
  </>}
</Frame>;

/* the voice track and its designed layer, mixed inside the piece so a re-render is the piece. */
const V5Root = () => <>
  <V5 />
  <Audio src={staticFile('audio/speech-20261214-100931.wav')} />
  <Sfx />
</>;

registerRoot(() => <Composition id="V5" component={V5Root} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />);
