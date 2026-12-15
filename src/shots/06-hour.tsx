import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SAFE, W, alex, clamp, ease, easeOut, mono, pad} from '../kit/palette';
import {Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';

// BEAT 6  hour  28.39 - 33.24
// The hour lands, colour is used exactly once, and the film stops on a lockup.
// The loop back to frame one is a hard cut: the last words already complete the
// first line, so the cut reads as a return rather than a restart.
export const Hour: React.FC = () => {
  const f = useCurrentFrame();
  const count = clamp((f - 20) / 54);
  const minutes = 1 + Math.round(easeOut(count) * 59);
  const shock = f >= 74 && f < 78;
  const out = ease((f - 88) / 8);
  const lock = easeOut((f - 96) / 24);

  if (shock) {
    const wave = Array.from({length: 120})
      .map((_, i) => {
        const x = (i / 119) * 900;
        const y = 960 + Math.sin(i * 0.42) * (26 + 44 * Math.sin(i * 0.07)) * Math.cos(i * 0.11);
        return `${x},${y}`;
      })
      .join(' ');
    return (
      <AbsoluteFill style={{backgroundColor: C.coral}}>
        <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}} viewBox="0 0 1080 1920">
          <polyline points={wave} fill="none" stroke={C.paper} strokeWidth={3} opacity={0.95} transform="translate(90,0)" />
        </svg>
        <div style={{position: 'absolute', left: 0, top: 700, width: W, textAlign: 'center', ...mono(120, 700), color: C.paper}}>60</div>
        <div style={{position: 'absolute', left: 0, top: 860, width: W, textAlign: 'center', ...mono(30), color: C.paper, opacity: 0.85}}>
          min · 1 h · measured
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: 'hidden'}}>
      {/* the number that turns into an hour */}
      <div style={{position: 'absolute', left: 0, top: 380, width: W, textAlign: 'center', ...mono(260, 700), color: C.paper, opacity: 1 - out}}>
        {pad(minutes, 2)}
      </div>
      <div style={{position: 'absolute', left: 0, top: 680, width: W, textAlign: 'center', ...mono(26), color: C.cyan, opacity: 0.75 * (1 - out)}}>
        min · since you said it
      </div>
      <Ticks x={W / 2 - 300} y={730} length={600} count={12} opacity={0.45 * (1 - out)} />

      <div dir="rtl" style={{position: 'absolute', left: SAFE.left, top: 860, width: SAFE.right - SAFE.left, textAlign: 'center', ...alex(74), color: C.paper, opacity: easeOut((f - 23) / 9) * (1 - out)}}>
        لأنه أحياناً ساعة كاملة
      </div>
      <div dir="rtl" style={{position: 'absolute', left: SAFE.left, top: 970, width: SAFE.right - SAFE.left, textAlign: 'center', ...alex(74), color: C.paper, opacity: easeOut((f - 86) / 9) * (1 - out)}}>
        بتبدأ بوعد صغير…
      </div>

      {/* the lockup, and the last frame of the film is this */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 740,
          width: W,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
          opacity: lock,
          transform: `translateY(${18 * (1 - lock)}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 24, height: 24, backgroundColor: C.violet}} />
          <div style={{...mono(30), color: C.cyan, opacity: 0.9}}>[ rn ]</div>
        </div>
        <div
          style={{
            fontFamily: 'Alexandria',
            fontWeight: 900,
            fontVariationSettings: "'wght' 900",
            fontSize: 150,
            color: C.paper,
            letterSpacing: '-0.02em',
          }}
        >
          RoidNet
        </div>
        <div dir="rtl" style={{...alex(40, 600), color: C.paper, opacity: 0.72}}>
          قرار التوقف بإيدك
        </div>
      </div>

      <Label x={SAFE.left} y={SAFE.bottom} opacity={0.6}>
        f {pad(f, 3)} / 997
      </Label>
      <Label x={SAFE.right} y={SAFE.bottom} align="right" opacity={0.6}>
        rn-002 · end
      </Label>

      <Grain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
