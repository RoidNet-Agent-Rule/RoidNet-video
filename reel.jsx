// HISTORICAL EXAMPLE - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import React from 'react';
import { display, hero, fontFaceCss, PALETTE, HIGHLIGHT } from './theme';
import { AbsoluteFill, Composition, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, registerRoot } from 'remotion';
import gsap from 'gsap';

const { paper: PAPER, ink: N, violet: V, cyan: C, coral: K, lemon: Y } = PALETTE;
const A = s => ({ position: 'absolute', ...s });
const cl = x => Math.max(0, Math.min(1, x));
const lerp = (a, b, p) => a + (b - a) * p;
/* real easing curves, from GSAP, not linear interpolation */
const E = {
  out: gsap.parseEase('expo.out'),
  out2: gsap.parseEase('power4.out'),
  io: gsap.parseEase('expo.inOut'),
  in: gsap.parseEase('power3.in'),
  back: gsap.parseEase('back.out(1.9)'),
  soft: gsap.parseEase('sine.inOut'),
};
const ease = (name, p) => E[name](cl(p));

const SH = '0 46px 92px rgba(11,16,32,.30), 0 16px 34px rgba(11,16,32,.16), 0 2px 6px rgba(11,16,32,.09)';
const SH2 = '0 20px 44px rgba(11,16,32,.20), 0 6px 14px rgba(11,16,32,.11)';
const HAIR = '1px solid rgba(11,16,32,.09)';
const PHONE = '+90 551 018 54 88';

/* ---------------- backgrounds: never the same two beats in a row ---------------- */
const BGK = ['grid', 'wash', 'stripes', 'ghost'];
function Bg({ kind, cam }) {
  if (kind === 'ink') return <div style={A({ inset: 0, background: N })}>
    <div style={A({ inset: -60, backgroundImage: 'radial-gradient(rgba(255,255,255,.10) 1.8px, transparent 1.8px)', backgroundSize: '44px 44px', transform: cam })} />
    <div style={A({ inset: 0, background: 'radial-gradient(90% 60% at 50% 0%, rgba(25,211,255,.16) 0%, rgba(11,16,32,0) 70%)' })} />
  </div>;
  if (kind === 'wash') return <div style={A({ inset: 0, background: 'radial-gradient(90% 60% at 78% 6%, #FFFFFF 0%, #F4F0E9 38%, #E2DCD0 100%)' })}>
    <div style={A({ inset: -120, background: 'radial-gradient(45% 35% at 18% 88%, rgba(108,59,255,.16) 0%, rgba(108,59,255,0) 70%)', transform: cam })} />
  </div>;
  if (kind === 'stripes') return <div style={A({ inset: -80, backgroundImage: 'repeating-linear-gradient(115deg, rgba(11,16,32,.10) 0 3px, transparent 3px 36px)', transform: cam })} />;
  if (kind === 'ghost') return <div style={A({ inset: -60, backgroundImage: 'radial-gradient(rgba(108,59,255,.26) 2.6px, transparent 2.6px)', backgroundSize: '54px 54px', transform: `scale(1.08) ${cam}` })} />;
  return <div style={A({ inset: 0, backgroundImage: 'radial-gradient(rgba(11,16,32,.17) 1.7px, transparent 1.7px)', backgroundSize: '40px 40px', transform: cam })} />;
}
/* ---------------- panels ---------------- */
function Panel({ w, h, style, children, dark }) {
  return <div style={{ width: w, height: h, borderRadius: 32, background: dark ? N : '#fff', boxShadow: SH, border: dark ? '1px solid rgba(255,255,255,.09)' : HAIR, overflow: 'hidden', position: 'relative', ...style }}>{children}</div>;
}
function Chrome({ label, dark }) {
  return <div style={{ height: 48, display: 'flex', alignItems: 'center', gap: 9, padding: '0 20px', borderBottom: dark ? '1px solid rgba(255,255,255,.10)' : HAIR, background: dark ? 'rgba(255,255,255,.06)' : '#F8F6F2', position: 'relative', zIndex: 6 }}>
    {[0, 1, 2].map(i => <div key={i} style={{ width: 11, height: 11, borderRadius: 99, background: dark ? 'rgba(255,255,255,.26)' : 'rgba(11,16,32,.15)' }} />)}
    <div style={{ marginInlineStart: 10, ...display(18), fontSize: 18, direction: 'ltr', color: dark ? 'rgba(255,255,255,.66)' : 'rgba(11,16,32,.50)' }}>{label}</div>
  </div>;
}
/* ---------------- a window onto the real page: live footage, camera inside ---------------- */
const F = 2; // footage is 780x1688 for a 390x844 viewport
function Window({ src, from = 0, w = 580, h = 470, zoom = 0.74, x = 0, y = 0, drift = 24, lt = 0, d = 1.4, label = 'roidnet.com', dark }) {
  const cw = 780 * zoom, ch = 1688 * zoom;
  const p = ease('out', lt / Math.max(0.24, d * 0.3));
  const cx = Math.max(0, (cw - w) / 2);
  const tx = -(x * F * zoom) - cx, ty = -(y * F * zoom) + lerp(drift, -drift, p);
  return <Panel w={w} h={h} dark={dark}>
    <Chrome label={label} dark={dark} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 48, bottom: 0, overflow: 'hidden', background: dark ? N : '#0B1020', boxShadow: 'inset 0 -34px 44px -26px rgba(0,0,0,.55), inset 0 14px 22px -18px rgba(0,0,0,.45)' }}>
      <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} muted style={{ position: 'absolute', width: cw, height: ch, left: tx, top: ty, maxWidth: 'none' }} />
    </div>
  </Panel>;
}
/* ---------------- device: racing counter ---------------- */
function Counter({ lt, target, dur = 0.5, scale = 1 }) {
  const p = ease('out', lt / dur);
  const v = (target * p).toFixed(2);
  return <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 * scale, background: N, borderRadius: 99, padding: `${14 * scale}px ${26 * scale}px`, boxShadow: SH2, border: '1px solid rgba(255,255,255,.12)' }}>
    <div style={{ width: 30 * scale, height: 30 * scale, borderRadius: 99, border: `${4 * scale}px solid ${C}`, borderTopColor: 'transparent', transform: `rotate(${(lt * 420) % 360}deg)` }} />
    <div dir="ltr" style={{ ...hero(56 * scale), color: '#fff', lineHeight: 1, display: 'flex', alignItems: 'baseline' }}>{v}<span style={{ color: C, marginInlineStart: 4 }}>s</span></div>
  </div>;
}
/* ---------------- device: accent underline ---------------- */
function Underline({ lt, delay = 0.2, w = 200 }) {
  return <div style={{ height: 12, width: w, background: HIGHLIGHT, borderRadius: 3, margin: '10px auto 0', transformOrigin: 'right center', transform: `scaleX(${ease('out', (lt - delay) / 0.15)})` }} />;
}
/* ---------------- comparison bars ---------------- */
function Bars({ lt, w = 580, note }) {
  const rows = [['بدون تأخير', 0.23, C], ['ثانية مصطنعة', 1.15, K], ['شبكة بطيئة', 2.64, V]];
  const mx = 2.64;
  return <Panel w={w} h={note ? 330 : 296}>
    <Chrome label="قياس أول محتوى" />
    <div style={{ padding: '26px 26px 22px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {rows.map((r, i) => { const p = ease('out', (lt - 0.06 - i * 0.06) / 0.32); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl' }}>
        <div style={{ ...display(21), fontSize: 21, width: 118, color: 'rgba(11,16,32,.60)', textAlign: 'right' }}>{r[0]}</div>
        <div style={{ flex: 1, height: 32, borderRadius: 99, background: '#F1EEE8', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${(r[1] / mx) * 100 * p}%`, background: r[2], borderRadius: 99 }} />
        </div>
        <div dir="ltr" style={{ ...display(23), fontSize: 23, width: 86, color: N, textAlign: 'left' }}>{r[1].toFixed(2)}s</div>
      </div>; })}
      {note && <div style={{ alignSelf: 'flex-start', ...display(19), fontSize: 19, color: 'rgba(11,16,32,.55)' }}>قياس على الشاشة، مش عدد زباين</div>}
    </div>
  </Panel>;
}
/* ---------------- three measurement panels ---------------- */
function Bento({ lt, w = 560, active = 2 }) {
  const rows = [['0.23s', 'بدون تأخير', C], ['1.15s', 'ثانية مصطنعة', K], ['2.64s', 'شبكة بطيئة', V]];
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
    {rows.map((r, i) => { const act = i === active; const p = ease('out', (lt - i * 0.09) / 0.4);
      return <Panel key={i} w={w * (act ? 1 : 0.93)} h={act ? 132 : 108} style={{ transform: `translateX(${(1 - p) * 40}px)`, opacity: p, background: act ? N : '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 28px', direction: 'rtl' }}>
          <div dir="ltr" style={{ ...hero(act ? 60 : 42), color: act ? '#fff' : N }}>{r[0]}</div>
          <div style={{ ...display(act ? 25 : 21), fontSize: act ? 25 : 21, color: act ? 'rgba(255,255,255,.78)' : 'rgba(11,16,32,.55)' }}>{r[1]}</div>
          <div style={{ width: act ? 13 : 9, height: act ? 13 : 9, borderRadius: 99, background: r[2] }} />
        </div>
      </Panel>; })}
  </div>;
}
/* ---------------- delay control: software-styled settings panel ---------------- */
function DelayPanel({ lt, w = 560, on, chip }) {
  const drop = ease('back', (lt - 0.08) / 0.24);
  const sw = on ? ease('out', (lt - 0.16) / 0.18) : 0;
  return <Panel w={w} h={330}>
    <Chrome label="أدوات التجربة" />
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'rtl' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ ...display(25), fontSize: 25, color: N }}>تأخير الشبكة</div>
          <div style={{ ...display(17), fontSize: 17, color: 'rgba(11,16,32,.45)' }}>محاكاة على نفس الصفحة</div>
        </div>
        <div style={{ width: 94, height: 50, borderRadius: 99, background: sw > 0.5 ? C : '#E8E4DC', border: HAIR, position: 'relative', boxShadow: 'inset 0 2px 6px rgba(11,16,32,.10)' }}>
          <div style={{ position: 'absolute', top: 5, left: lerp(50, 7, sw), width: 40, height: 40, borderRadius: 99, background: '#fff', boxShadow: '0 4px 10px rgba(11,16,32,.22)' }} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', direction: 'rtl', borderTop: '1px solid rgba(11,16,32,.08)', paddingTop: 16 }}>
        <div style={{ ...display(19), fontSize: 19, color: 'rgba(11,16,32,.55)' }}>مدة التأخير</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, direction: 'ltr' }}>
          <div style={{ width: 200, height: 8, borderRadius: 99, background: '#EDEAE3', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, width: `${on ? 62 : 22}%`, background: on ? V : 'rgba(11,16,32,.35)', borderRadius: 99 }} />
            <div style={{ position: 'absolute', top: -6, left: `calc(${on ? 62 : 22}% - 10px)`, width: 20, height: 20, borderRadius: 99, background: '#fff', boxShadow: '0 3px 8px rgba(11,16,32,.28)' }} />
          </div>
          <div dir="ltr" style={{ ...display(19), fontSize: 19, color: N, width: 52 }}>{on ? '1.0s' : '0.0s'}</div>
        </div>
      </div>
      {chip && <div style={{ alignSelf: 'flex-end', transform: `translateY(${(1 - drop) * -64}px) scale(${0.9 + 0.1 * drop})`, opacity: cl((lt - 0.16) * 5), background: N, color: '#fff', borderRadius: 16, padding: '12px 22px', boxShadow: SH2, ...hero(30), fontSize: 30, direction: 'ltr' }}>+1.0s</div>}
    </div>
  </Panel>;
}
/* ---------------- vector: three dials (circles, not another row of rectangles) ---------------- */
function Dials({ lt }) {
  const rows = [['0.23', C, 'بدون تأخير', 92], ['1.15', K, 'ثانية مصطنعة', 118], ['2.64', V, 'شبكة بطيئة', 146]];
  return <div style={{ display: 'flex', gap: 22, alignItems: 'flex-end', justifyContent: 'center' }}>
    {rows.map((r, i) => {
      const p = ease('back', (lt - 0.04 - i * 0.05) / 0.26);
      const d = r[3];
      const c = Math.PI * (d - 22);
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `scale(${p})`, opacity: cl(p * 2) }}>
        <div style={{ position: 'relative', width: d, height: d, borderRadius: 99, background: '#fff', boxShadow: SH, border: HAIR }}>
          <svg width={d} height={d} style={{ position: 'absolute', inset: 0 }}>
            <circle cx={d / 2} cy={d / 2} r={(d - 22) / 2} fill="none" stroke="#EDEAE3" strokeWidth="11" />
            <circle cx={d / 2} cy={d / 2} r={(d - 22) / 2} fill="none" stroke={r[1]} strokeWidth="11" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={c * (1 - ease('out', (lt - 0.10 - i * 0.05) / 0.34) * 0.92)} transform={`rotate(-90 ${d / 2} ${d / 2})`} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div dir="ltr" style={{ ...hero(d > 130 ? 40 : 33), color: N, lineHeight: 1 }}>{r[0]}<span style={{ fontSize: 0.5 * (d > 130 ? 40 : 33), color: 'rgba(11,16,32,.55)' }}>s</span></div>
          </div>
        </div>
        <div style={{ ...display(18), fontSize: 18, color: 'rgba(11,16,32,.58)' }}>{r[2]}</div>
      </div>; })}
  </div>;
}
/* ---------------- vector: ruler strip ---------------- */
function Ruler({ lt, w = 580 }) {
  const p = ease('out', lt / 0.42);
  const mx = 3;
  return <Panel w={w} h={196}>
    <Chrome label="الزمن على الشاشة" />
    <div style={{ padding: '30px 30px 0', direction: 'rtl' }}>
      <div style={{ position: 'relative', height: 4, background: '#EDEAE3', borderRadius: 99 }}>
        <div style={{ position: 'absolute', inset: 0, width: `${p * 100}%`, background: 'rgba(11,16,32,.22)', borderRadius: 99 }} />
        {[[0.23, C], [1.15, K], [2.64, V]].map((m, i) => {
          const q = ease('out', (lt - 0.14 - i * 0.1) / 0.34);
          return <div key={i} style={{ position: 'absolute', left: `${(m[0] / mx) * 100}%`, top: -7, transform: `translateX(-50%) scale(${q})`, opacity: cl(q * 1.6), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: 99, background: m[1], border: '3px solid #fff', boxShadow: SH2 }} />
            <div dir="ltr" style={{ ...hero(22), fontSize: 22, color: N }}>{m[0]}</div>
          </div>; })}
      </div>
    </div>
  </Panel>;
}
/* ---------------- vector: speed score ring ---------------- */
function Score({ lt, w = 560 }) {
  const p = ease('out', lt / 0.34);
  const v = (2.64 * p).toFixed(2);
  const r = 78, Cc = 2 * Math.PI * r;
  return <Panel w={w} h={252}>
    <Chrome label="قياس على الشاشة" />
    <div style={{ display: 'flex', alignItems: 'center', gap: 30, padding: '20px 30px', direction: 'rtl' }}>
      <div style={{ position: 'relative', width: 176, height: 176 }}>
        <svg width="176" height="176" viewBox="0 0 176 176">
          <circle cx="88" cy="88" r={r} fill="none" stroke="#EDEAE3" strokeWidth="16" />
          <circle cx="88" cy="88" r={r} fill="none" stroke={V} strokeWidth="16" strokeLinecap="round"
            strokeDasharray={Cc} strokeDashoffset={Cc * (1 - 0.88 * p)} transform="rotate(-90 88 88)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div dir="ltr" style={{ ...hero(46), color: N }}>{v}<span style={{ fontSize: 26, color: 'rgba(11,16,32,.55)' }}>s</span></div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {[['شبكة بطيئة', V], ['نفس الصفحة', C]].map((row, i) => {
          const q = ease('out', (lt - 0.08 - i * 0.06) / 0.22);
          return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: q, transform: `translateX(${(1 - q) * 26}px)` }}>
            <div style={{ width: 10, height: 10, borderRadius: 99, background: row[1] }} />
            <div style={{ ...display(21), fontSize: 21, color: 'rgba(11,16,32,.62)' }}>{row[0]}</div>
          </div>; })}
      </div>
    </div>
  </Panel>;
}
/* ---------------- close ---------------- */
function End({ lt }) {
  const p = ease('back', lt / 0.34);
  return <Panel w={580} h={340} style={{ background: V, border: '1px solid rgba(255,255,255,.18)', transform: `scale(${0.94 + 0.06 * p})`, borderRadius: 40 }}>
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
      <div style={{ background: PAPER, borderRadius: 22, padding: '26px 34px', boxShadow: '0 18px 36px rgba(0,0,0,.30)' }}>
        <Img src={staticFile('assets/images/wordmark.webp')} style={{ width: 180, display: 'block' }} />
      </div>
      <div style={{ ...display(27), fontSize: 27, color: '#fff' }}>تصميم مواقع · تطبيقات</div>
    </div>
  </Panel>;
}
/* ---------------- type ---------------- */
const ACC = [C, V, K];
const wc = ln => (Array.isArray(ln) ? ln : [ln]).flatMap(w => String(w).split(/\s+/)).filter(Boolean).length;
function Chip({ c, children }) {
  return <span style={{ display: 'inline-block', background: ACC[c], color: N, borderRadius: '0.1em', padding: '0 .12em', lineHeight: 1.18 }}>{children}</span>;
}
function ent(kind, p) {
  if (kind === 'slam') return { opacity: cl(p * 5), transform: `scale(${1.7 - 0.7 * ease('out', p)})` };
  if (kind === 'mir') return { opacity: cl(p * 3), transform: `scaleX(${-1 + 2 * ease('out', p)})` };
  if (kind === 'rise') return { transform: `translateY(${(1 - ease('out', p)) * 115}%)` };
  if (kind === 'drop') return { opacity: cl(p * 3), transform: `translateY(${(1 - ease('back', p)) * -100}%)` };
  if (kind === 'side') return { opacity: cl(p * 2.5), transform: `translateX(${(1 - ease('out', p)) * -130}%)` };
  if (kind === 'pop') return { transform: `scale(${ease('back', p)})` };
  return { opacity: cl(p * 3), transform: `perspective(900px) rotateX(${(1 - ease('out', p)) * 90}deg)` };
}
function Line({ words, lt, kind, acc, accentWord, useHero, underline, chipOn }) {
  const ws = (Array.isArray(words) ? words : [words]).flatMap(w => String(w).split(/\s+/)).filter(Boolean);
  return <div style={{ display: 'flex', flexDirection: 'row-reverse', justifyContent: 'center', flexWrap: 'wrap', gap: '0 .22em', marginTop: 10, alignItems: 'flex-end' }}>
    {ws.map((w, j) => {
      const dl = 0.03 + j * 0.05; const st = ent(kind, (lt - dl) / 0.18); const isAcc = j === accentWord;
      return <span key={j} style={{ display: 'inline-block', overflow: kind === 'rise' ? 'hidden' : 'visible', verticalAlign: 'bottom' }}>
        <span style={{ display: 'inline-block', ...st, ...(useHero ? { fontFamily: hero(1).fontFamily, fontWeight: hero(1).weight } : {}), ...(isAcc && !chipOn ? { color: acc === 0 ? V : ACC[acc] } : {}) }}>{isAcc && chipOn ? <Chip c={acc}>{w}</Chip> : w}</span>
        {isAcc && underline && <Underline lt={lt} delay={dl + 0.07} w={'84%'} />}
      </span>;
    })}
  </div>;
}
/* ---------------- camera: never a parked frame ---------------- */
function camT(kind, lt, d) {
  const p = ease('out', lt / Math.max(0.22, d * 0.34));
  if (kind === 'in') return `scale(${1.02 + 0.09 * p}) translateY(${-8 * p}px)`;
  if (kind === 'out') return `scale(${1.12 - 0.09 * p}) translateY(${10 * p}px)`;
  if (kind === 'driftL') return `translateX(${lerp(26, -26, p)}px) scale(1.06)`;
  if (kind === 'driftR') return `translateX(${lerp(-26, 26, p)}px) scale(1.06)`;
  return `scale(${1.0 + 0.11 * ease('out', cl(lt / 0.5))}) translateY(${lerp(14, 0, p)}px)`;
}
/* ---------------- beats ---------------- */
const BEATS = [
  { d: 1.10, cam: 'in', in: 'slam', size: 168, hero: 0, lines: ['ثانية'], acc: 0, accLine: 0, underline: 1, panel: 'hero' },
  { d: 1.30, cam: 'driftL', in: 'mir', size: 82, lines: [['تأخير'], ['بموقعك']], acc: 0, panel: 'hero' },
  { d: 1.20, cam: 'out', in: 'rise', size: 78, lines: [['والزبون'], ['عم يستنى']], acc: 1, panel: 'cta' },
  { d: 1.30, cam: 'in', in: 'side', size: 72, lines: [['فتحت نفس الموقع'], ['مرتين']], acc: 1, panel: 'split' },
  { d: 1.30, cam: 'driftR', in: 'drop', size: 70, lines: [['ضفت ثانية'], ['تأخير للتجربة']], acc: 0, panel: 'delay' },
  { d: 1.20, cam: 'out', in: 'pop', size: 76, lines: [['للتجربة']], acc: 0, panel: 'delayOn' },
  { d: 0.80, cam: 'push', in: 'slam', size: 68, lines: [['أول محتوى ظهر']], acc: 1, panel: 'cap023' },
  { d: 1.10, cam: 'in', in: 'rise', size: 88, hero: 0, lines: [['ربع ثانية']], acc: 0, accLine: 0, underline: 1, panel: 'count023' },
  { d: 1.25, cam: 'driftL', in: 'side', size: 72, lines: [['وهون بعد'], ['أكتر من ثانية']], acc: 1, panel: 'cap115' },
  { d: 1.35, cam: 'in', in: 'drop', size: 76, lines: [['هاد فرق'], ['على الشاشة']], acc: 0, panel: 'bars' },
  { d: 1.30, cam: 'out', in: 'flip', size: 68, lines: [['مو عدد الزباين'], ['اللي راحوا']], acc: 1, panel: 'score' },
  { d: 2.56, cam: 'driftR', in: 'side', size: 64, lines: [['نفس الصفحة'], ['نفس الجهاز']], acc: 0, panel: 'split2' },
  { d: 1.78, cam: 'push', in: 'pop', size: 64, lines: [['شوف الفرق'], ['على الشاشة']], acc: 1, panel: 'slowload' },
  { d: 1.80, cam: 'in', in: 'drop', size: 60, lines: [['ثلاث قياسات'], ['على نفس الصفحة']], acc: 0, panel: 'bento' },
  { d: 2.55, cam: 'driftL', in: 'rise', size: 62, lines: [['الشبكة البطيئة'], ['بتخليه يستنى']], acc: 1, panel: 'cap264' },
  { d: 2.12, cam: 'driftR', in: 'slam', size: 68, lines: [['جرّب'], ['موقعك']], acc: 0, panel: 'services' },
  { d: 4.56, cam: 'in', in: 'rise', size: 58, lines: [], panel: 'end' }
];
const BGS = ['grid', 'wash', 'stripes', 'ghost'];
BEATS.forEach((b, i) => { b.bg = BGS[(i * 3 + (i > 9 ? 1 : 0)) % 4]; if (i > 0 && b.bg === BEATS[i - 1].bg) b.bg = BGS[(BGS.indexOf(b.bg) + 1) % 4]; });
BEATS[14].bg = 'ink'; BEATS[14].acc = 0;   // the slow-network beat goes dark: one hard visual change mid-piece
let acc = 0; const ST = BEATS.map(b => { const s = acc; acc += b.d; return s; });
const TOTAL = ST[ST.length - 1] + BEATS[BEATS.length - 1].d;

function PanelFor({ kind, lt, d }) {
  if (kind === 'hero') return <Window src="assets/clips/normal.mp4" from={0.2} lt={lt} d={d} w={580} h={470} zoom={0.74} x={0} y={30} drift={22} />;
  if (kind === 'cta') return <Window src="assets/clips/normal.mp4" from={2.4} lt={lt} d={d} w={580} h={470} zoom={0.74} x={0} y={330} drift={16} />;
  if (kind === 'split') return <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
    <Window src="assets/clips/normal.mp4" from={0.6} lt={lt} d={d} w={281} h={430} zoom={0.355} x={0} y={0} drift={10} label="1" />
    <Window src="assets/clips/normal.mp4" from={2.4} lt={lt} d={d} w={281} h={430} zoom={0.355} x={0} y={0} drift={10} label="2" />
  </div>;
  if (kind === 'split2') return <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
    <Window src="assets/clips/normal.mp4" from={1.2} lt={lt} d={d} w={281} h={430} zoom={0.355} x={0} y={0} drift={10} label="عادي" />
    <Window src="assets/clips/slow.mp4" from={0.2} lt={lt} d={d} w={281} h={430} zoom={0.355} x={0} y={0} drift={10} label="بطيء" />
  </div>;
  if (kind === 'delay') return <DelayPanel lt={lt} chip on={false} />;
  if (kind === 'delayOn') return <DelayPanel lt={lt} chip={false} on />;
  if (kind === 'cap023') return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
    <Window src="assets/clips/normal.mp4" from={0.3} lt={lt} d={d} w={540} h={400} zoom={0.86} x={0} y={0} drift={14} />
    <Counter lt={lt} target={0.23} scale={0.9} /></div>;
  if (kind === 'count023') return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
    <Counter lt={lt} target={0.23} dur={0.30} scale={1.15} />
    <Window src="assets/clips/normal.mp4" from={2.2} lt={lt} d={d} w={540} h={300} zoom={0.86} x={0} y={300} drift={12} /></div>;
  if (kind === 'cap115') return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
    <Window src="assets/clips/slow.mp4" from={0.5} lt={lt} d={d} w={540} h={340} zoom={0.86} x={0} y={20} drift={14} />
    <Counter lt={lt} target={1.15} dur={0.38} scale={0.9} /></div>;
  if (kind === 'cap264') return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
    <Window src="assets/clips/slow.mp4" from={0.15} lt={lt} d={d} w={540} h={340} zoom={0.86} x={0} y={20} drift={14} />
    <Counter lt={lt} target={2.64} dur={0.55} scale={0.9} /></div>;
  if (kind === 'slowload') return <Window src="assets/clips/wiki.mp4" from={0.4} lt={lt} d={d} w={580} h={470} zoom={0.74} x={0} y={90} drift={18} label="ar.wikipedia.org" />;
  if (kind === 'services') return <Window src="assets/clips/scroll.mp4" from={0.3} lt={lt} d={d} w={580} h={470} zoom={0.74} x={0} y={0} drift={20} />;
  if (kind === 'bars') return <Bars lt={lt} />;
  if (kind === 'bars2') return <Bars lt={lt + 0.15} />;
  if (kind === 'score') return <Score lt={lt} />;
  if (kind === 'barsNote') return <Bars lt={lt} w={560} note />;
  if (kind === 'bento') return <Dials lt={lt} />;
  if (kind === 'ruler') return <Ruler lt={lt} />;
  if (kind === 'end') return <End lt={lt} />;
  return null;
}

function Beat({ i, lt }) {
  const b = BEATS[i];
  const cam = camT(b.cam, lt, b.d);
  const size = b.size || 70;
  const panelIn = ease('out', (lt - 0.04) / 0.20);
  const dark = b.bg === 'ink';
  return <div style={A({ inset: 0, background: dark ? N : PAPER, color: dark ? PAPER : N, overflow: 'hidden' })}>
    <div style={A({ inset: 0, opacity: b.bg === 'ghost' ? 0.9 : 0.55, overflow: 'hidden' })}><Bg kind={b.bg} cam={cam} /></div>
    <div style={A({ inset: 0, transform: cam, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: b.panel === 'end' ? 0 : 56, paddingBottom: 80, gap: 30 })}>
      {b.lines.length > 0 && <div style={{ ...display(size), fontSize: size, lineHeight: 1.2, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 640 }}>
        {b.lines.map((ln, k) => <Line key={k} words={ln} lt={lt} kind={b.in} acc={b.acc} useHero={b.hero === k} underline={b.underline && k === b.accLine}
          chipOn={size <= 56}
          accentWord={(b.accLine !== undefined ? k === b.accLine : k === b.lines.length - 1) ? wc(ln) - 1 : -1} />)}
      </div>}
      <div style={{ transform: `translateY(${(1 - panelIn) * 64}px)`, opacity: cl((lt - 0.02) * 9) }}>
        <PanelFor kind={b.panel} lt={lt} d={b.d} />
      </div>
    </div>
  </div>;
}

function Film() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const cur = Math.max(0, BEATS.findIndex((b, i) => t >= ST[i] && t < ST[i] + b.d));
  const darkNow = cur >= 0 && BEATS[cur].bg === 'ink';
  const fur = darkNow ? 'rgba(239,236,230,.62)' : 'rgba(11,16,32,.32)';
  const fur2 = darkNow ? 'rgba(239,236,230,.78)' : 'rgba(11,16,32,.48)';
  const live = BEATS.map((b, i) => i).filter(i => t >= ST[i] - 0.01 && t < ST[i] + BEATS[i].d + 0.3);
  return <AbsoluteFill style={{ overflow: 'hidden', background: PAPER }}>
    <style>{fontFaceCss()}</style>
    {live.map(i => <Beat key={i} i={i} lt={t - ST[i]} />)}
    <div style={A({ top: 0, right: 0, height: 8, width: `${(t / TOTAL) * 100}%`, background: V, zIndex: 9, opacity: 0.8 })} />
    <div style={A({ top: 44, left: 46, ...display(29), fontSize: 29, direction: 'ltr', color: fur, zIndex: 9 })}>RoidNet</div>
    <div dir="ltr" style={A({ top: 46, right: 46, ...display(20), fontSize: 20, color: fur2, unicodeBidi: 'isolate', zIndex: 9 })}>{PHONE}</div>
  </AbsoluteFill>;
}
registerRoot(() => <Composition id="Reel" component={Film} width={720} height={1280} fps={30} durationInFrames={Math.round(TOTAL * 30)} />);
