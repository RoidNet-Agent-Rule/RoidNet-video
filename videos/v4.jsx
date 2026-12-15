// HISTORICAL EXAMPLE - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import {Audio, Composition, Sequence, registerRoot, staticFile} from 'remotion';
import {PALETTE, display, dash} from '../motion/theme';
import {A, land, Caption, Frame} from '../motion/kit';

/* ===== video 4: fake scarcity =====
   a notice, a countdown, a calm space, and back. amber is a whisper, never an alarm.
   voice: speech-20261214-082941 (27.20 s), cut at 26.0 per main's ruling. 780 frames. */
const D = PALETTE.dark, L = PALETTE.light, CYAN = PALETTE.cyan;
const AMBER = '#FFB020';
const TOTAL = 810;
const BEATS = [
  { i: 0, a: 0, b: 70, g: D },     /* 0.00-2.33  the notice, the hook               */
  { i: 1, a: 71, b: 283, g: L },   /* 2.37-9.43  countdown + viewers                */
  { i: 2, a: 284, b: 492, g: D },  /* 9.47-16.40 the notices swap                   */
  { i: 3, a: 493, b: 703, g: L },  /* 16.43-23.43 the notice shrinks, calm space    */
  { i: 4, a: 704, b: 809, g: D },  /* 23.47-26.97 back to the notice, identical to 0*/
];
const SUBJECT = [{ x: 540, y: 760 }, { x: 540, y: 740 }, { x: 540, y: 760 }, { x: 540, y: 700 }, { x: 540, y: 760 }];
const CAPTION = [
  ['توترت', 'شوي؟'],
  ['الخوف', 'يطفّي', 'المنطق'],
  ['الاستعجال', 'لا', 'يعني', 'الذكاء'],
  ['الضغط', 'يبيع،', 'الوضوح', 'يبقى'],
  ['واسأل', 'حالك', 'هلق', 'أول', 'ما', 'شفت...'],
];
const KEYWORD = [0, 2, 0, 2, 5];
const CAP_START = [8, 8, 8, 8, 8];

/* the camera pushes 6% onto each beat's subject and stops. the close beat lets the push out over
   its last half so the final frame lands back on frame 0 and the loop welds. */
const ZOOM = (local, i) => (i === 4 ? 1 - land(local, 70, 12) : land(local, 3, 6));

/* the designed layer: one sound per move, varied, quiet, nothing on the plain words. */
const SFX = [
  { at: 0, src: 'thump.wav', vol: 0.5 },      /* the notice lands, and again on the loop     */
  { at: 71, src: 'whoosh.wav', vol: 0.4 },    /* the ground flips to paper                   */
  { at: 83, src: 'tap.wav', vol: 0.4 },       /* the viewers pill                            */
  { at: 85, src: 'click.wav', vol: 0.22 },    /* each tick of the countdown                  */
  { at: 99, src: 'click.wav', vol: 0.22 },
  { at: 113, src: 'click.wav', vol: 0.22 },
  { at: 127, src: 'click.wav', vol: 0.22 },
  { at: 141, src: 'click.wav', vol: 0.22 },
  { at: 155, src: 'click.wav', vol: 0.22 },
  { at: 169, src: 'click.wav', vol: 0.22 },
  { at: 183, src: 'click.wav', vol: 0.22 },
  { at: 197, src: 'click.wav', vol: 0.22 },
  { at: 284, src: 'whoosh.wav', vol: 0.4 },   /* the notices swap                            */
  { at: 284, src: 'tap.wav', vol: 0.4 },
  { at: 306, src: 'tap.wav', vol: 0.4 },
  { at: 328, src: 'tap.wav', vol: 0.4 },
  { at: 493, src: 'whoosh.wav', vol: 0.4 },   /* the calm beat                               */
  { at: 513, src: 'rise.wav', vol: 0.34 },    /* the rings open                              */
  { at: 704, src: 'thump.wav', vol: 0.5 },    /* the return                                  */
  { at: 704, src: 'whoosh.wav', vol: 0.36 },
  { at: 774, src: 'whoosh.wav', vol: 0.26 },  /* the camera release                          */
];
const Sfx = () => <>
  {SFX.map((s, k) => <Sequence key={k} from={s.at}><Audio src={staticFile('audio/sfx/' + s.src)} volume={s.vol} /></Sequence>)}
</>;

/* the notice: a small pop-up with a pulse that never shouts */
function Notice({ f, at, g, pulse = 1, scale = 1 }) {
  const e = land(f, at, 5);
  /* two whole cycles over the 106-frame close beat, so the pulse is at the same place on the
     last frame as on frame 0 and the loop point does not blink. */
  const p = 0.5 + 0.5 * Math.sin(2 * Math.PI * f / 52.5);
  return <A style={{ left: 90 + (900 - 900 * scale) / 2, top: 470 + (560 - 560 * scale) / 2, width: 900 * scale, height: 560 * scale,
    opacity: e, transform: `translateY(${(1 - e) * 70}px)` }}>
    <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 30, border: `2px solid ${g.line}`,
      boxShadow: g === L ? '0 20px 48px rgba(11,16,32,0.14)' : '0 20px 48px rgba(0,0,0,0.45)' }} />
    <div style={{ position: 'absolute', left: 44, top: 44, width: 22, height: 22, borderRadius: 11, background: AMBER,
      opacity: (0.35 + 0.45 * p) * pulse, boxShadow: `0 0 ${18 + 16 * p}px ${AMBER}` }} />
    <div style={{ position: 'absolute', left: 40, right: 40, top: 200, textAlign: 'center', ...display(74 * scale), fontSize: 74 * scale, color: g.fg }}>{'بقي مقعد واحد فقط'}</div>
    <svg width={820 * scale} height={16} style={{ position: 'absolute', left: 40 * scale, top: 400 * scale }}>
      <line x1={0} y1={8} x2={820 * scale * land(f, at + 8, 9)} y2={8} stroke={AMBER} strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.25 * p} />
    </svg>
  </A>;
}

function Countdown({ f, at, g }) {
  const e = land(f, at, 5);
  const v = Math.max(0, 9 - Math.floor((f - at) / 14));
  return <A style={{ left: 150, top: 440, width: 780, height: 300, opacity: e, transform: `translateY(${(1 - e) * 90}px)` }}>
    <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 28, border: `2px solid ${g.line}` }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', ...display(190), fontSize: 190, color: g.fg,
      direction: 'ltr', unicodeBidi: 'isolate' }}>{'00:' + String(v).padStart(2, '0')}</div>
  </A>;
}

function Viewers({ f, at, g }) {
  const e = land(f, at, 5);
  const dim = 1 - 0.55 * land(f, at + 30, 10);
  return <A style={{ left: 210, top: 800, width: 660, height: 120, opacity: e * dim }}>
    <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 60, border: `2px solid ${g.line}` }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', ...display(42), fontSize: 42, color: AMBER }}>{'3 أشخاص يشاهدون الآن'}</div>
  </A>;
}

function Swap({ f, at, g }) {
  const items = ['العرض ينتهي', 'فرصة أخيرة', 'صفقة اليوم'];
  return <A style={{ left: 90, top: 470, width: 900, height: 560 }}>
    {items.map((t, k) => {
      const a = land(f, at + k * 22, 5);
      return <A key={k} style={{ left: 0, top: k * 170, width: 900, height: 150, opacity: a, transform: `translateX(${(1 - a) * 140}px)` }}>
        <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 24, border: `2px solid ${g.line}` }} />
        <div style={{ position: 'absolute', left: 40, top: 44, ...display(46), fontSize: 46, color: k === 2 ? g.fg : g.dim }}>{t}</div>
        <div style={{ position: 'absolute', right: 40, top: 58, width: 16, height: 16, borderRadius: 8, background: AMBER, opacity: 0.35 + 0.4 * (0.5 + 0.5 * Math.sin((f + k * 7) / 8)) }} />
      </A>;
    })}
  </A>;
}

function Calm({ f, at, g }) {
  const e = land(f, at, 6);
  return <A style={{ left: 120, top: 500, width: 840, height: 500, opacity: e }}>
    <div style={{ position: 'absolute', inset: 0, background: g.card, borderRadius: 28, border: `2px solid ${g.line}` }} />
    <svg width={840} height={500} style={{ position: 'absolute', left: 0, top: 0 }}>
      <circle cx={420} cy={230} r={120 * land(f, at + 4, 12)} fill="none" stroke={CYAN} strokeWidth={4} opacity={0.5} />
      <circle cx={420} cy={230} r={170 * land(f, at + 8, 12)} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.28} />
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...display(54), fontSize: 54, color: g.fg }}>{'وقت كافٍ'}</div>
  </A>;
}

const V4 = () => <Frame beats={BEATS} subject={SUBJECT} zoomAt={ZOOM}
  caption={(i, local, g) => <Caption words={CAPTION[i]} kw={KEYWORD[i]} f={local} start={CAP_START[i]} g={g}
    dim={i === 4 ? 1 - land(local, 36, 4) : 1} />}>
  {(i, local, g) => <>
    {i === 0 && <Notice f={local} at={-24} g={g} />}
    {i === 1 && <>
      <Countdown f={local} at={0} g={g} />
      <Viewers f={local} at={12} g={g} />
    </>}
    {i === 2 && <Swap f={local} at={0} g={g} />}
    {i === 3 && <>
      <Notice f={local} at={0} g={g} scale={1 - 0.55 * land(local, 0, 12)} />
      <Calm f={local} at={20} g={g} />
    </>}
    {i === 4 && <Notice f={local} at={-24} g={g} />}
  </>}
</Frame>;

/* the voice track and its designed layer, mixed inside the piece so a re-render is the piece. */
const V4Root = () => <>
  <V4 />
  <Audio src={staticFile('audio/speech-20261214-100917.wav')} />
  <Sfx />
</>;

registerRoot(() => <Composition id="V4" component={V4Root} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />);
