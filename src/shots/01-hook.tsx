import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, H, SAFE, W, alex, clamp, ease, easeOut, mono, pad} from '../kit/palette';
import {Bracket, Crosshair, Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';
import {Ground} from '../kit/Ground';
import {Playhead} from '../kit/Playhead';

// BEAT 1  hook  0.00 - 2.12  «دقيقة وبطلع»
// The camera is pinned. Nothing moves except the instrumentation and the phrase
// arriving: the phrase is treated as a specimen being measured, not as a title
// that animates in. The measurement is the hook.
export const Hook: React.FC = () => {
  const f = useCurrentFrame();

  const land = easeOut((f - 8) / 5); // the frame is ready before the words are
  const clampIn = ease((f - 4) / 16); // brackets close on it
  const release = ease((f - 35) / 10); // after the phrase, the instrument lets go
  const colonOn = f % 15 < 8;

  const boxW = 780;
  const boxH = 460;
  const boxX = (W - boxW) / 2;
  const boxY = 760;
  const inset = 18 + 62 * (1 - clampIn) + 10 * release;

  return (
    <AbsoluteFill style={{backgroundColor: C.ink}}>
      {/* ground and playhead sit behind the type: nothing crosses a letter */}
      <Ground frame={f} opacity={0.44} spacing={38} radius={5} speed={3} />
      <Playhead frame={f} opacity={0.5} />
      {/* the ruler the phrase is measured against */}
      <Ticks x={SAFE.left - 34} y={boxY - 40} length={520} count={16} vertical opacity={0.5 * (1 - release * 0.6)} />
      <Ticks x={boxX} y={boxY - 74} length={boxW} count={18} opacity={0.45 * (1 - release * 0.6)} />

      <Bracket
        x={boxX - inset}
        y={boxY - inset}
        w={boxW + inset * 2}
        h={boxH + inset * 2}
        size={44}
        color={C.cyan}
        opacity={0.85 * (1 - release * 0.55)}
      />

      <Crosshair x={boxX - inset} y={boxY - inset} opacity={0.7 * (1 - release)} />
      <Crosshair x={boxX + boxW + inset} y={boxY + boxH + inset} opacity={0.7 * (1 - release)} />

      {/* the phrase */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: boxY,
          width: W,
          height: boxH,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: land,
          transform: `scale(${1.06 - 0.06 * land})`,
        }}
      >
        <div
          dir="rtl"
          style={{...alex(168), color: C.paper, textAlign: 'center', width: SAFE.right - SAFE.left, lineHeight: 1.14}}
        >
          {/* the two words arrive one after the other, so the phrase is still being set
              while the instrument measures it. A block that lands once and then holds is
              the freeze this film was rejected for. */}
          <div style={{opacity: easeOut((f - 10) / 7), transform: `translateY(${30 * (1 - easeOut((f - 10) / 7))}px)`}}>
            دقيقة
          </div>
          <div style={{opacity: easeOut((f - 26) / 7), transform: `translateY(${30 * (1 - easeOut((f - 26) / 7))}px)`}}>
            وبطلع
          </div>
        </div>
      </div>

      {/* the clock the phrase is about */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.right,
          top: SAFE.top,
          transform: 'translateX(-100%)',
          ...mono(76, 700),
          color: C.paper,
          opacity: 0.92,
        }}
      >
        01<span style={{opacity: colonOn ? 1 : 0.15}}>:</span>00
      </div>
      <Label x={SAFE.right} y={SAFE.top + 92} align="right" color={C.cyan} opacity={0.6}>
        min / sec
      </Label>

      <Grain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
