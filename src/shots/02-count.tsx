import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, SAFE, W, alex, ease, easeOut, mono, pad} from '../kit/palette';
import {Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';
import {Ground} from '../kit/Ground';
import {Playhead} from '../kit/Playhead';

// BEAT 2  count  2.12 - 4.17  قديش مرة قلتها اليوم؟
// Two hard cuts and then a number that will not sit still. The paper frame is the
// only full-bright frame in the first half of the film, so it costs something.
export const Count: React.FC = () => {
  const f = useCurrentFrame();

  if (f < 6) {
    const s = 1.04 - 0.04 * easeOut(f / 5);
    return (
      <AbsoluteFill style={{backgroundColor: C.paper, alignItems: 'center', justifyContent: 'center'}}>
      {/* ground and playhead sit behind the type: nothing crosses a letter */}
      <Ground frame={f} opacity={0.32} spacing={38} radius={4} speed={2} />
      <Playhead frame={f} opacity={0.45} />
        <div dir="rtl" style={{...alex(300), color: C.ink, transform: `scale(${s})`}}>
          قديش؟
        </div>
      </AbsoluteFill>
    );
  }

  if (f < 10) {
    return <AbsoluteFill style={{backgroundColor: C.ink}} />;
  }

  // the number keeps climbing until the beat ends: it used to stop at frame 42 and
  // leave the last second of the beat with nothing moving in it
  const n = interpolate(f, [12, 58], [1, 15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bar = ease((f - 12) / 46);
  const shove = ease((f - 45) / 12);

  return (
    <AbsoluteFill style={{backgroundColor: C.ink}}>
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          left: 0,
          top: 520,
          width: W,
          textAlign: 'center',
          ...alex(92),
          color: C.paper,
          opacity: easeOut((f - 10) / 6),
        }}
      >
        قديش مرة قلتها اليوم؟
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 780,
          width: W,
          textAlign: 'center',
          ...mono(440, 700),
          color: C.paper,
          opacity: easeOut((f - 12) / 5),
        }}
      >
        {pad(n, 1)}
      </div>

      <div
        style={{
          position: 'absolute',
          left: W / 2 - 300,
          top: 1300,
          width: 600 * bar,
          height: 8,
          backgroundColor: C.violet,
        }}
      />
      <Ticks x={W / 2 - 300} y={1320} length={600} count={12} opacity={0.5} />

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 1500,
          width: W,
          textAlign: 'center',
          ...mono(30),
          color: C.cyan,
          opacity: 0.8 * (1 - shove),
          transform: `translateY(${-320 * shove}px)`,
        }}
      >
        [ دقيقة وبطلع ]
      </div>

      <Label x={SAFE.right} y={SAFE.top} align="right" opacity={0.6}>
        count / today
      </Label>

      <Grain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
