// HISTORICAL EXAMPLE - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import {Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {interpolatePath} from 'd3-interpolate-path';
import {PALETTE, display, dash} from '../motion/theme';
import {A, land, Caption, Frame} from '../motion/kit';

/* ===== video 3: the magic number trap =====
   rebuilt to 21 shots over 9 beats. every shot is a cut, every cut carries a camera push.
   voice: speech-20261214-100901 (22.88 s) -> 686 frames (22.867 s).            */
const D = PALETTE.dark, L = PALETTE.light, CYAN = PALETTE.cyan;
const TOTAL = 686;

/* the ground alternates per beat (dark, light, dark...); the shots cut inside the beats. */
const BEATS = [
  { i: 0, a: 0, b: 46, g: D },
  { i: 1, a: 47, b: 118, g: L },
  { i: 2, a: 119, b: 175, g: D },
  { i: 3, a: 176, b: 272, g: L },
  { i: 4, a: 273, b: 324, g: D },
  { i: 5, a: 325, b: 433, g: L },
  { i: 6, a: 434, b: 504, g: D },
  { i: 7, a: 505, b: 629, g: L },
  { i: 8, a: 630, b: 685, g: D },
];
const SUBJECT = [{ x: 540, y: 700 }, { x: 540, y: 720 }, { x: 540, y: 720 }, { x: 540, y: 730 }, { x: 540, y: 720 },
  { x: 540, y: 730 }, { x: 540, y: 720 }, { x: 540, y: 730 }, { x: 540, y: 700 }];

/* the shot list. before the rebuild this piece had 7 shots; it now has 21. */
const SHOTS = [
  { a: 0, b: 19, k: 'card' },
  { a: 20, b: 46, k: 'sixty' },
  { a: 47, b: 61, k: 'sixtyClose' },
  { a: 62, b: 84, k: 'slots' },
  { a: 85, b: 118, k: 'anchor' },
  { a: 119, b: 144, k: 'ceiling' },
  { a: 145, b: 175, k: 'invoice' },
  { a: 176, b: 206, k: 'gap' },
  { a: 207, b: 239, k: 'offer' },
  { a: 240, b: 272, k: 'justify' },
  { a: 273, b: 299, k: 'rows' },
  { a: 300, b: 324, k: 'rowsB' },
  { a: 325, b: 359, k: 'time' },
  { a: 360, b: 395, k: 'tags' },
  { a: 396, b: 433, k: 'morph' },
  { a: 434, b: 459, k: 'twoShapes' },
  { a: 460, b: 504, k: 'valueBar' },
  { a: 505, b: 529, k: 'threeShapes' },
  { a: 530, b: 553, k: 'eyes' },
  { a: 554, b: 629, k: 'run' },
  { a: 630, b: 685, k: 'card' },
];
const shotAt = (f) => SHOTS.find(s => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

/* the words on screen are the spoken words, in order, line by line.
   each line starts on its speech block and lands one word every 7 frames. */
const LINES = [
  { at: 5, kw: 2, words: ['عقلك', 'شاف', '60', 'مش', '70'] },
  { at: 85, kw: 3, words: ['الخانة', 'اليسرى', 'تثبت', 'الانطباع', 'أولاً'] },
  { at: 175, kw: 1, words: ['والرقم', 'المشطوب', 'يرفع', 'سقف', 'توقعك'] },
  { at: 272, kw: 8, words: ['أنت', 'ما', 'تحسب', 'الفرق', 'الحقيقي،', 'عقلك', 'يبحث', 'عن', 'تبرير', 'يريحه', 'من', 'الذنب'] },
  { at: 433, kw: 5, words: ['حتى', 'في', 'تقييمك', 'لوقتك', 'أو', 'عروضك'] },
  { at: 504, kw: 4, words: ['أحياناً', 'تغير', 'الشكل', 'فتتغير', 'القيمة', 'في', 'عين', 'الناس'] },
  { at: 629, kw: 2, words: ['ولما', 'تشوف', 'الرقم', 'هذا', 'مرة', 'ثانية'] },
];

function Lines({ g }) {
  const f = useCurrentFrame();
  const k = LINES.findIndex((l, i) => f >= l.at && (i === LINES.length - 1 || f < LINES[i + 1].at));
  if (k < 0) return null;
  const l = LINES[k];
  const dim = k === LINES.length - 1 ? 1 - land(f, 664, 14) : 1;
  return <Caption words={l.words} kw={l.kw} f={f - l.at} start={0} g={g} dim={dim} />;
}

/* the camera: every shot pushes 6% onto the subject and stops. the return shot lets the push
   out so the last frame lands back on frame 0. */
const ZOOM = (local, i) => {
  const f = BEATS[i].a + local;
  if (f >= 630) return 1 - land(f - 630, 34, 14);
  return land(f - shotAt(f).a, 2, 6);
};

/* the designed layer: one sound per move, varied, quiet, nothing on the plain words. */
const SFX = [
  { at: 0, src: 'thump.wav', vol: 0.5 },
  { at: 20, src: 'click.wav', vol: 0.3 },
  { at: 47, src: 'whoosh.wav', vol: 0.4 },
  { at: 62, src: 'click.wav', vol: 0.3 },
  { at: 85, src: 'rise.wav', vol: 0.34 },
  { at: 119, src: 'whoosh.wav', vol: 0.4 },
  { at: 145, src: 'tap.wav', vol: 0.4 },
  { at: 176, src: 'whoosh.wav', vol: 0.4 },
  { at: 207, src: 'tap.wav', vol: 0.4 },
  { at: 240, src: 'rise.wav', vol: 0.34 },
  { at: 273, src: 'whoosh.wav', vol: 0.4 },
  { at: 300, src: 'click.wav', vol: 0.3 },
  { at: 325, src: 'whoosh.wav', vol: 0.4 },
  { at: 360, src: 'tap.wav', vol: 0.4 },
  { at: 396, src: 'click.wav', vol: 0.3 },
  { at: 434, src: 'whoosh.wav', vol: 0.4 },
  { at: 460, src: 'rise.wav', vol: 0.34 },
  { at: 505, src: 'whoosh.wav', vol: 0.4 },
  { at: 530, src: 'tap.wav', vol: 0.4 },
  { at: 554, src: 'click.wav', vol: 0.3 },
  { at: 630, src: 'thump.wav', vol: 0.5 },
  { at: 630, src: 'whoosh.wav', vol: 0.36 },
  { at: 664, src: 'whoosh.wav', vol: 0.26 },
];
const Sfx = () => <>
  {SFX.map((s, k) => <Sequence key={k} from={s.at}><Audio src={staticFile('audio/sfx/' + s.src)} volume={s.vol} /></Sequence>)}
</>;

/* ---------- shared bits ---------- */
const panelShadow = (g) => (g === L ? '0 20px 48px rgba(11,16,32,0.14)' : '0 20px 48px rgba(0,0,0,0.45)');
const Card = ({ g, children, style }) => <A style={{ left: 90, top: 470, width: 900, height: 560, ...style }}>
  <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 30, border: `2px solid ${g.line}`, boxShadow: panelShadow(g) }} />
  {children}
</A>;
const Big = ({ g, x, y, w, size, color, text, opacity = 1 }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: w, textAlign: 'center', ...display(size), fontSize: size,
    color, opacity, direction: 'ltr', unicodeBidi: 'isolate' }}>{text}</div>;

/* ---------- the shots ---------- */
/* 1 and 21: the price card. identical composition at frame 0 and at the last frame. */
function PriceCard({ f, at, g }) {
  const e = land(f, at, 5);
  const strike = land(f, at + 6, 7);
  return <Card g={g} style={{ opacity: e, transform: `translateY(${(1 - e) * 70}px)` }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', ...display(96), fontSize: 96, color: g.dim, opacity: 0.55 }}>{'$100'}</div>
    <svg width={300} height={20} style={{ position: 'absolute', left: 300, top: 150 }}>
      <line x1={150 - 150 * strike} y1={10} x2={150 + 150 * strike} y2={10} stroke={g.dim} strokeWidth={9} strokeLinecap="round" />
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center' }}>
      <span style={{ ...display(210), fontSize: 210, color: g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</span>
    </div>
  </Card>;
}

/* 2: 60 against 70, the left digit boxed */
function Sixty({ f, g }) {
  const e = land(f, 0, 5);
  const box = land(f, 5, 9);
  return <A style={{ left: 90, top: 560, width: 900, height: 420, opacity: e }}>
    <Big g={g} x={0} y={0} w={420} size={210} color={g.fg} text={'60'} />
    <Big g={g} x={480} y={0} w={420} size={210} color={g.fg} text={'70'} opacity={0.3} />
    <svg width={900} height={300} style={{ position: 'absolute', left: 0, top: -34 }}>
      <rect x={18} y={0} width={384} height={286} rx={28} fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round" {...dash(box)} />
    </svg>
  </A>;
}

/* 3: push on the 6, the 7 left behind */
function SixtyClose({ f, g }) {
  const e = land(f, 0, 4);
  const glow = land(f, 2, 6);
  return <A style={{ left: 90, top: 520, width: 900, height: 460, opacity: e }}>
    <Big g={g} x={0} y={0} w={620} size={300} color={g.fg} text={'6'} />
    <div style={{ position: 'absolute', left: 600, top: 40, width: 300 }}>
      <Big g={g} x={0} y={0} w={300} size={210} color={g.fg} text={'7'} opacity={0.25} />
    </div>
    <svg width={900} height={60} style={{ position: 'absolute', left: 0, top: 380 }}>
      <line x1={0} y1={30} x2={900 * land(f, 4, 10)} y2={30} stroke={CYAN} strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * glow} />
    </svg>
  </A>;
}

/* 4: the left slot fills first */
function Slots({ f, g }) {
  const e = land(f, 0, 4);
  const fill = land(f, 4, 12);
  const line = land(f, 14, 8);
  return <A style={{ left: 120, top: 600, width: 840, height: 320, opacity: e }}>
    {[0, 1].map(k => <div key={k} style={{ position: 'absolute', left: k * 440, top: 0, width: 400, height: 220, borderRadius: 26,
      border: `3px solid ${g.line}`, background: g.card }} />)}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 400 * fill, height: 220, borderRadius: 26, background: CYAN, opacity: 0.9 }} />
    <svg width={840} height={40} style={{ position: 'absolute', left: 0, top: 250 }}>
      <line x1={0} y1={20} x2={840 * line} y2={20} stroke={g.dim} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
    </svg>
  </A>;
}

/* 5: the struck price with the anchor arrow */
function Anchor({ f, g }) {
  const e = land(f, 0, 4);
  const d1 = 'M 200 600 C 214 700, 262 748, 330 758';
  const d2 = 'M 190 590 C 208 706, 268 762, 344 772';
  const t = land(f, 8, 9);
  return <>
    <Card g={g} style={{ opacity: e }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', ...display(96), fontSize: 96, color: g.dim, opacity: 0.5 }}>{'$100'}</div>
      <svg width={300} height={20} style={{ position: 'absolute', left: 300, top: 150 }}>
        <line x1={0} y1={10} x2={300} y2={10} stroke={g.dim} strokeWidth={9} strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center' }}>
        <span style={{ ...display(210), fontSize: 210, color: g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</span>
      </div>
    </Card>
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, opacity: land(f, 2, 4) }}>
      <path d={interpolatePath(d1, d2)(t)} fill="none" stroke={CYAN} strokeWidth={7} strokeLinecap="round" {...dash(land(f, 2, 10))} />
      <path d={'M 318 738 L 344 758 L 312 776'} fill="none" stroke={CYAN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={land(f, 10, 5)} />
    </svg>
  </>;
}

/* 6: the struck number lifts the ceiling */
function Ceiling({ f, g }) {
  const e = land(f, 0, 4);
  const grow = land(f, 2, 14);
  const ceil = land(f, 12, 10);
  return <A style={{ left: 150, top: 560, width: 780, height: 460, opacity: e }}>
    <div style={{ position: 'absolute', left: 120, top: 300 - 220 * grow, width: 200, height: 220 * grow, background: CYAN, borderRadius: 14, opacity: 0.9 }} />
    <div style={{ position: 'absolute', left: 60, top: 300, width: 320, height: 4, background: g.dim, opacity: 0.4 }} />
    <svg width={780} height={340} style={{ position: 'absolute', left: 0, top: 0 }}>
      <line x1={420} y1={60} x2={420 + 300 * ceil} y2={60} stroke={g.fg} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" opacity={0.8} />
      <path d={`M ${420 + 300 * ceil} 60 l -22 -16`} stroke={g.fg} strokeWidth={6} strokeLinecap="round" opacity={ceil} />
    </svg>
  </A>;
}

/* 7: the invoice */
function Invoice({ f, at, g }) {
  const e = land(f, at, 4);
  return <Card g={g} style={{ left: 150, width: 780, opacity: e, transform: `translateY(${(1 - e) * 110}px)` }}>
    <div style={{ position: 'absolute', left: 40, top: 44, ...display(40), fontSize: 40, color: g.fg }}>{'فاتورة'}</div>
    <svg width={700} height={300} style={{ position: 'absolute', left: 40, top: 130 }}>
      {[0, 1, 2, 3].map(k => <line key={k} x1={0} y1={26 + k * 62} x2={700 * land(f, at + 4 + k * 2, 6)} y2={26 + k * 62}
        stroke={g.dim} strokeWidth={22} strokeLinecap="round" opacity={0.3} />)}
    </svg>
    <div style={{ position: 'absolute', left: 40, top: 470, ...display(72), fontSize: 72, color: CYAN, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</div>
  </Card>;
}

/* 8: the difference nobody computes */
function Gap({ f, g }) {
  const e = land(f, 0, 4);
  const br = land(f, 6, 10);
  return <A style={{ left: 90, top: 560, width: 900, height: 420, opacity: e }}>
    <Big g={g} x={0} y={0} w={420} size={150} color={g.fg} text={'$100'} />
    <Big g={g} x={480} y={0} w={420} size={150} color={CYAN} text={'$69'} />
    <svg width={900} height={220} style={{ position: 'absolute', left: 0, top: 170 }}>
      <path d={`M 420 40 l 0 ${60 * br} l 40 0`} fill="none" stroke={g.fg} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <path d={`M 480 40 l 0 ${60 * br} l -40 0`} fill="none" stroke={g.fg} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <line x1={450} y1={40} x2={450} y2={40 + 120 * br} stroke={g.dim} strokeWidth={4} strokeDasharray="10 10" />
    </svg>
  </A>;
}

/* 9: the offer */
function Offer({ f, at, g }) {
  const e = land(f, at, 4);
  return <Card g={g} style={{ left: 150, width: 780, opacity: e, transform: `translateY(${(1 - e) * 110}px)` }}>
    <div style={{ position: 'absolute', left: 40, right: 40, top: 70, textAlign: 'center', ...display(58), fontSize: 58, color: g.fg }}>{'خصم خاص'}</div>
    <div style={{ position: 'absolute', left: 40, right: 40, top: 200, textAlign: 'center', ...display(150), fontSize: 150, color: CYAN, direction: 'ltr', unicodeBidi: 'isolate' }}>{'30%'}</div>
    <svg width={700} height={120} style={{ position: 'absolute', left: 40, top: 400 }}>
      <line x1={0} y1={60} x2={700 * land(f, at + 6, 8)} y2={60} stroke={g.dim} strokeWidth={18} strokeLinecap="round" opacity={0.25} />
    </svg>
  </Card>;
}

/* 10: the bar of justification fills itself */
function Justify({ f, g }) {
  const e = land(f, 0, 4);
  const fill = land(f, 4, 16);
  const tick = land(f, 18, 8);
  return <A style={{ left: 150, top: 640, width: 780, height: 300, opacity: e }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 780, height: 90, borderRadius: 45, border: `3px solid ${g.line}`, background: g.card }} />
    <div style={{ position: 'absolute', left: 6, top: 6, width: (768) * fill, height: 78, borderRadius: 40, background: CYAN, opacity: 0.9 }} />
    <svg width={200} height={120} style={{ position: 'absolute', left: 290, top: 140 }}>
      <path d={'M 20 60 L 78 116 L 176 12'} fill="none" stroke={g.fg} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" {...dash(tick)} />
    </svg>
  </A>;
}

/* 11 and 12: the number rows */
function Rows({ f, g, second = 0 }) {
  const e = land(f, 0, 4);
  const rows = [
    { a: '٣٬٠٠٠', b: '٩٬٠٠٠' },
    { a: '$49', b: '$99' },
    { a: '١٢', b: '١٩' },
  ];
  return <A style={{ left: 90, top: 500, width: 900, height: 600, opacity: e }}>
    {rows.map((r, k) => {
      const t = land(f, 6 + k * 5, 7);
      const hot = second && k === 1;
      return <A key={k} style={{ left: 0, right: 0, top: 20 + k * 190 }}>
        <div style={{ position: 'absolute', inset: 0, height: 160, background: g.card, borderRadius: 22, border: `2px solid ${hot ? CYAN : g.line}` }} />
        <div style={{ position: 'absolute', right: 34, top: 26, ...display(86), fontSize: 86, color: g.fg, opacity: 1 - t, direction: 'ltr', unicodeBidi: 'isolate' }}>{r.a}</div>
        <div style={{ position: 'absolute', right: 34, top: 26, ...display(86), fontSize: 86, color: CYAN, opacity: t, direction: 'ltr', unicodeBidi: 'isolate' }}>{r.b}</div>
        <div style={{ position: 'absolute', left: 34, top: 66, height: 8, width: 240 * t, background: CYAN, borderRadius: 4, opacity: 0.5 }} />
      </A>;
    })}
  </A>;
}

/* 13: your time, on the clock */
function TimeValue({ f, g }) {
  const e = land(f, 0, 4);
  const ring = land(f, 2, 14);
  const tag = land(f, 12, 8);
  return <A style={{ left: 150, top: 520, width: 780, height: 460, opacity: e }}>
    <svg width={780} height={460} style={{ position: 'absolute', left: 0, top: 0 }}>
      <circle cx={230} cy={210} r={150} fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round" {...dash(ring)} />
      <line x1={230} y1={210} x2={230 + 110 * ring} y2={210 - 60 * ring} stroke={CYAN} strokeWidth={8} strokeLinecap="round" />
    </svg>
    <div style={{ position: 'absolute', left: 430, top: 120, width: 320, height: 180, borderRadius: 24, border: `3px solid ${g.line}`, background: g.card,
      opacity: tag, transform: `translateX(${(1 - tag) * 60}px)` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', ...display(64), fontSize: 64, color: g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$20'}</div>
    </div>
  </A>;
}

/* 14: your offers, two tags */
function Tags({ f, g }) {
  const e = land(f, 0, 4);
  const a = land(f, 2, 8);
  const b = land(f, 10, 8);
  return <A style={{ left: 120, top: 560, width: 840, height: 400, opacity: e }}>
    <div style={{ position: 'absolute', left: 0, top: 40, width: 360, height: 160, borderRadius: 22, border: `3px solid ${g.line}`, background: g.card, opacity: a }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', ...display(60), fontSize: 60, color: g.dim, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$300'}</div>
    </div>
    <div style={{ position: 'absolute', left: 420, top: 0, width: 420, height: 240, borderRadius: 22, border: `3px solid ${CYAN}`, background: g.card, opacity: b,
      transform: `scale(${0.9 + 0.1 * b})` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', ...display(84), fontSize: 84, color: CYAN, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$500'}</div>
    </div>
  </A>;
}

/* 15: the same number, the shape changes */
function Morph({ f, g }) {
  const e = land(f, 0, 4);
  const t = land(f, 4, 18);
  const sq = 'M 0 0 L 320 0 L 320 320 L 0 320 Z';
  const ci = 'M 160 0 C 249 0 320 72 320 160 C 320 249 249 320 160 320 C 72 320 0 249 0 160 C 0 72 72 0 160 0 Z';
  return <A style={{ left: 90, top: 540, width: 900, height: 420, opacity: e }}>
    <svg width={900} height={420} style={{ position: 'absolute', left: 0, top: 0 }}>
      <g transform="translate(290,50)">
        <path d={interpolatePath(sq, ci)(t)} fill="none" stroke={CYAN} strokeWidth={10} strokeLinejoin="round" />
      </g>
    </svg>
    <div style={{ position: 'absolute', left: 0, top: 150, width: 900, textAlign: 'center', ...display(96), fontSize: 96, color: g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</div>
  </A>;
}

/* 16: the same number in two shapes */
function TwoShapes({ f, g }) {
  const e = land(f, 0, 4);
  const a = land(f, 2, 8);
  const b = land(f, 8, 8);
  return <A style={{ left: 120, top: 560, width: 840, height: 400, opacity: e }}>
    <div style={{ position: 'absolute', left: 0, top: 20, width: 300, height: 300, borderRadius: 20, border: `3px solid ${g.line}`, background: g.card, opacity: a,
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ ...display(72), fontSize: 72, color: g.dim, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</div>
    </div>
    <div style={{ position: 'absolute', left: 500, top: 0, width: 340, height: 340, borderRadius: 170, border: `3px solid ${CYAN}`, background: g.card, opacity: b,
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ ...display(84), fontSize: 84, color: CYAN, direction: 'ltr', unicodeBidi: 'isolate' }}>{'$69'}</div>
    </div>
  </A>;
}

/* 17: the value bar climbs as the shape settles */
function ValueBar({ f, g }) {
  const e = land(f, 0, 4);
  const grow = land(f, 3, 18);
  const v = Math.round(20 + 80 * grow);
  return <A style={{ left: 200, top: 520, width: 680, height: 460, opacity: e }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 120, height: 420, borderRadius: 20, border: `3px solid ${g.line}`, background: g.card }} />
    <div style={{ position: 'absolute', left: 6, top: 414 - 408 * grow, width: 108, height: 408 * grow, borderRadius: 16, background: CYAN, opacity: 0.9 }} />
    <div style={{ position: 'absolute', left: 200, top: 150, width: 460, textAlign: 'center', ...display(150), fontSize: 150, color: g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{String(v)}</div>
  </A>;
}

/* 18: three shapes, the middle one is the one people pick */
function ThreeShapes({ f, g }) {
  const e = land(f, 0, 4);
  return <A style={{ left: 120, top: 600, width: 840, height: 320, opacity: e }}>
    {[0, 1, 2].map(k => {
      const a = land(f, 2 + k * 4, 7);
      const hot = k === 1;
      return <div key={k} style={{ position: 'absolute', left: k * 290, top: 0, width: 260, height: 260, borderRadius: hot ? 130 : 24,
        border: `3px solid ${hot ? CYAN : g.line}`, background: g.card, opacity: a,
        boxShadow: hot ? '0 0 40px rgba(25,211,255,0.35)' : 'none' }} />;
    })}
  </A>;
}

/* 19: the value in people's eyes */
function Eyes({ f, g }) {
  const e = land(f, 0, 4);
  const look = land(f, 4, 12);
  return <A style={{ left: 150, top: 560, width: 780, height: 420, opacity: e }}>
    {[0, 1].map(k => <div key={k} style={{ position: 'absolute', left: 120 + k * 380, top: 40, width: 180, height: 180, borderRadius: 90,
      border: `6px solid ${g.fg}`, opacity: 0.9 }} />)}
    {[0, 1].map(k => <div key={k} style={{ position: 'absolute', left: 165 + k * 380 + 26 * look, top: 96, width: 68, height: 68, borderRadius: 34, background: CYAN }} />)}
    <div style={{ position: 'absolute', left: 0, top: 300, width: 780, textAlign: 'center', ...display(56), fontSize: 56, color: g.fg, opacity: 0.7 }}>{'$69'}</div>
  </A>;
}

/* 20: the number run, accelerating */
function Run({ f, g }) {
  const e = land(f, 0, 4);
  const rows = ['٣٬٠٠٠', '$49', '١٢', '$69', '٩٬٠٠٠', '$99'];
  const step = Math.min(rows.length - 1, Math.floor(f / 11));
  return <A style={{ left: 90, top: 520, width: 900, height: 460, opacity: e }}>
    {[0, 1, 2].map(k => {
      const i = (step + k) % rows.length;
      const a = land(f, k * 3, 6);
      return <div key={k} style={{ position: 'absolute', left: 0, top: k * 150, width: 900, height: 130, borderRadius: 22,
        border: `2px solid ${k === 0 ? CYAN : g.line}`, background: g.card, opacity: a }}>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 26, textAlign: 'right', ...display(78), fontSize: 78,
          color: k === 0 ? CYAN : g.fg, direction: 'ltr', unicodeBidi: 'isolate' }}>{rows[i]}</div>
      </div>;
    })}
  </A>;
}

const RENDER = {
  card: (f, g, s) => <PriceCard f={f} at={-30} g={g} />,
  sixty: (f, g) => <Sixty f={f} g={g} />,
  sixtyClose: (f, g) => <SixtyClose f={f} g={g} />,
  slots: (f, g) => <Slots f={f} g={g} />,
  anchor: (f, g) => <Anchor f={f} g={g} />,
  ceiling: (f, g) => <Ceiling f={f} g={g} />,
  invoice: (f, g) => <Invoice f={f} at={0} g={g} />,
  gap: (f, g) => <Gap f={f} g={g} />,
  offer: (f, g) => <Offer f={f} at={0} g={g} />,
  justify: (f, g) => <Justify f={f} g={g} />,
  rows: (f, g) => <Rows f={f} g={g} />,
  rowsB: (f, g) => <Rows f={f} g={g} second={1} />,
  time: (f, g) => <TimeValue f={f} g={g} />,
  tags: (f, g) => <Tags f={f} g={g} />,
  morph: (f, g) => <Morph f={f} g={g} />,
  twoShapes: (f, g) => <TwoShapes f={f} g={g} />,
  valueBar: (f, g) => <ValueBar f={f} g={g} />,
  threeShapes: (f, g) => <ThreeShapes f={f} g={g} />,
  eyes: (f, g) => <Eyes f={f} g={g} />,
  run: (f, g) => <Run f={f} g={g} />,
};

const V3 = () => <Frame beats={BEATS} subject={SUBJECT} zoomAt={ZOOM}
  caption={(i, local, g) => <Lines g={g} />}>
  {(i, local, g) => {
    const f = BEATS[i].a + local;
    const s = shotAt(f);
    return RENDER[s.k](f - s.a, g, s);
  }}
</Frame>;

/* the voice track and its designed layer, mixed inside the piece so a re-render is the piece. */
const V3Root = () => <>
  <V3 />
  <Audio src={staticFile('audio/speech-20261214-100901.wav')} />
  <Sfx />
</>;

registerRoot(() => <Composition id="V3" component={V3Root} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />);
