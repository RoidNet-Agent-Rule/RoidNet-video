// HISTORICAL EXAMPLE - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import { AbsoluteFill, Composition, Img, staticFile, useCurrentFrame, useVideoConfig, registerRoot } from 'remotion';
import { display, hero, fontFaceCss } from './theme';

const A = (s) => ({ position: 'absolute', ...s });
const cl = (x) => Math.max(0, Math.min(1, x));
const WORD = 'ثانية';
const LINE = 'التأخير بموقعك';

const CY = '#19D3FF', CY_PALE = '#7FE4FF', CY_DEEP = '#0A9FC4';
const LEM = '#FFD84D', COR = '#FF5C39', VIO = '#6C3BFF', INK = '#0B1020', PAPER = '#EFECE6';

// ten examples: a different graphic element, a different palette colour, a different field
const SET = [
  { v: 1, bg: PAPER, fg: INK, acc: CY, kind: 'chip', el: 'chip on the key word', note: 'approved paper · full cyan' },
  { v: 2, bg: '#F3EDE2', fg: INK, acc: LEM, kind: 'underline', el: 'underline bar', note: 'warm paper · lemon' },
  { v: 3, bg: '#E8EDF2', fg: INK, acc: COR, kind: 'arrow', el: 'arrow and pointer', note: 'cool paper · coral, the only coral in the set' },
  { v: 4, bg: '#FAF8F5', fg: INK, acc: VIO, kind: 'brackets', el: 'corner brackets', note: 'near-white · violet' },
  { v: 5, bg: INK, fg: PAPER, acc: CY, kind: 'badge', el: 'circled step badge', note: 'ink field · full cyan' },
  { v: 6, bg: PAPER, fg: INK, acc: LEM, kind: 'progress', el: 'measurement bar', note: 'approved paper · lemon' },
  { v: 7, bg: '#E8EDF2', fg: INK, acc: VIO, kind: 'divider', el: 'divider rule', note: 'cool paper · violet' },
  { v: 8, bg: CY, fg: INK, acc: PAPER, kind: 'sticker', el: 'sticker and tag', note: 'cyan field · paper sticker' },
  { v: 9, bg: '#FAF8F5', fg: INK, acc: VIO, kind: 'frame', el: 'frame around a real capture', note: 'near-white · violet' },
  { v: 10, bg: LEM, fg: INK, acc: INK, kind: 'scribble', el: 'underline scribble', note: 'lemon field · ink scribble' },
];

function Word({ c, style, children = WORD }) {
  return <span style={{ ...hero(146), lineHeight: 1.05, color: c, ...style }}>{children}</span>;
}

function Treat({ s, p, out }) {
  const rise = { transform: `scale(${1.25 - 0.25 * p})`, opacity: cl(p * 3) * out };
  const t2 = cl((p - 0.2) / 0.4);
  switch (s.kind) {
    case 'chip':
      return <div style={rise}><Word c={s.fg} style={{ background: s.acc, padding: '0 .1em', borderRadius: '.1em' }} /></div>;
    case 'underline':
      return (
        <div style={{ ...rise, position: 'relative' }}>
          <Word c={s.fg} />
          <div style={{ position: 'absolute', right: 0, left: 0, bottom: -14, height: 12, background: s.acc, transform: `scaleX(${t2})`, transformOrigin: 'right center' }} />
        </div>
      );
    case 'arrow':
      return (
        <div style={{ ...rise, display: 'flex', alignItems: 'center', gap: 34 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, opacity: t2 }}>
            <div style={{ width: 120, height: 12, background: s.acc }} />
            <div style={{ width: 0, height: 0, borderTop: '26px solid transparent', borderBottom: '26px solid transparent', borderRight: `34px solid ${s.acc}` }} />
          </div>
          <Word c={s.fg} />
        </div>
      );
    case 'brackets':
      return (
        <div style={{ ...rise, position: 'relative', padding: '26px 40px' }}>
          {[
            { top: 0, right: 0, borderTop: `10px solid ${s.acc}`, borderRight: `10px solid ${s.acc}` },
            { top: 0, left: 0, borderTop: `10px solid ${s.acc}`, borderLeft: `10px solid ${s.acc}` },
            { bottom: 0, right: 0, borderBottom: `10px solid ${s.acc}`, borderRight: `10px solid ${s.acc}` },
            { bottom: 0, left: 0, borderBottom: `10px solid ${s.acc}`, borderLeft: `10px solid ${s.acc}` },
          ].map((b, i) => (
            <div key={i} style={{ position: 'absolute', width: 54, height: 54, ...b, opacity: t2 }} />
          ))}
          <Word c={s.fg} />
        </div>
      );
    case 'badge':
      return (
        <div style={{ ...rise, display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: s.acc, color: INK, ...display(58), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * t2})` }}>1</div>
          <Word c={s.fg} />
        </div>
      );
    case 'progress':
      return (
        <div style={{ ...rise, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <Word c={s.fg} />
          <div style={{ width: 420, height: 26, border: `5px solid ${s.fg}`, padding: 4 }}>
            <div style={{ width: `${100 * t2}%`, height: '100%', background: s.acc }} />
          </div>
          <div style={{ ...display(40), color: s.fg, opacity: cl((p - 0.5) / 0.3) }}>0.23s</div>
        </div>
      );
    case 'divider':
      return (
        <div style={{ ...rise, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Word c={s.fg} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: t2 }}>
            <div style={{ width: 120, height: 6, background: s.acc }} />
            <div style={{ ...display(30), color: s.acc }}>قياس</div>
            <div style={{ width: 120, height: 6, background: s.acc }} />
          </div>
        </div>
      );
    case 'sticker':
      return (
        <div style={{ ...rise, position: 'relative', padding: '30px 40px' }}>
          <Word c={s.fg} />
          <div style={{ position: 'absolute', top: -26, right: -34, background: s.acc, color: INK, ...display(30), padding: '.18em .5em', transform: `rotate(-9deg) scale(${0.7 + 0.3 * t2})`, boxShadow: `8px 8px 0 ${INK}` }}>جديد</div>
        </div>
      );
    case 'frame':
      return (
        <div style={{ ...rise, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ border: `10px solid ${s.acc}`, padding: 6, background: '#fff' }}>
            <div style={{ width: 300, height: 420, overflow: 'hidden' }}>
              <Img src={staticFile('assets/images/page-real.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            </div>
          </div>
          <Word c={s.fg} style={{ fontSize: 96 }} />
        </div>
      );
    default:
      return (
        <div style={{ ...rise, position: 'relative', paddingBottom: 6, marginBottom: 26 }}>
          <Word c={s.fg} />
          <svg viewBox="0 0 400 40" style={{ position: 'absolute', left: -10, right: -10, bottom: -2, width: '110%', height: 34 }}>
            <path d="M6 26 q 60 -22 120 0 t 120 0 t 148 2" fill="none" stroke={s.acc} strokeWidth="9" strokeLinecap="round" strokeDasharray="520" strokeDashoffset={520 - 520 * t2} />
          </svg>
        </div>
      );
  }
}

function Film({ v }) {
  const s = SET.find((x) => x.v === v) || SET[0];
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const p = cl(t / 0.18);
  const out = 1 - cl((t - 1.8) / 0.14);
  return (
    <AbsoluteFill style={{ background: s.bg, overflow: 'hidden' }}>
      <style>{fontFaceCss()}</style>
      <div style={A({ inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 })}>
        <Treat s={s} p={p} out={out} />
        <div style={{ ...display(36), color: s.fg, opacity: 0.7 * cl((p - 0.3) / 0.4) * out }}>{LINE}</div>
      </div>
      <div style={A({ left: 34, bottom: 78, ...display(27), color: s.fg, opacity: 0.6, direction: 'ltr' })}>
        {String(s.v).padStart(2, '0')} · {s.el} · {s.acc}
      </div>
      <div style={A({ left: 34, bottom: 40, ...display(23), color: s.fg, opacity: 0.45, direction: 'ltr' })}>{s.note}</div>
      <div style={A({ top: 0, right: 0, height: 8, width: `${(t / 2) * 100}%`, background: s.acc })} />
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="Accent" component={Film} width={720} height={1280} fps={30} durationInFrames={60} />);
