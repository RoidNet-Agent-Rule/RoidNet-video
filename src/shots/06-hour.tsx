import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, SAFE, W, alex, clamp, clockMinutes, ease, easeOut, mono, pad} from '../kit/palette';
import {Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';
import {Ground} from '../kit/Ground';
import {Playhead} from '../kit/Playhead';

// BEAT 6  hour  28.39 - 33.24
// The hour lands, colour is used exactly once, and the film stops on a lockup.
// The loop back to frame one is a hard cut: the last words already complete the
// first line, so the cut reads as a return rather than a restart.
export const Hour: React.FC = () => {
  const f = useCurrentFrame();
  // the same clock the whole film reads: it reaches 60 on the frame the hour lands
  const minutes = clockMinutes('hour', f);
  const shock = f >= 74 && f < 78;
  const out = ease((f - 88) / 8);
  // the lockup keeps arriving until the last 0.4 s, then holds: a lockup that lands
  // early and sits still for a second and a half reads as a dead end
  const lock = easeOut((f - 96) / 37);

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
        <div
          style={{
            width: 720,
            height: (720 * 82) / 450,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* the logo of record, never retyped: vector, true proportions 450:82 */}
          <Img src={staticFile('logo/roidnet-wordmark-white.svg')} style={{width: 720, height: 'auto'}} />
        </div>
        <div dir="rtl" style={{...alex(60, 600), color: C.paper, opacity: 0.82}}>
          قرار التوقف بإيدك
        </div>
      </div>

      {f < 133 ? <Ground frame={f} opacity={0.3} spacing={38} radius={4} speed={2} /> : null}
      {f < 133 ? <Playhead frame={f} opacity={0.4} /> : null}
      <Grain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
