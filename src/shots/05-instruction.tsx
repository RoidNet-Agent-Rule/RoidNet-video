import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, H, SAFE, W, alex, clamp, ease, easeOut, mono, pad} from '../kit/palette';
import {Bracket, Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';

// BEAT 5  instruction  19.15 - 28.39
// The only still passage in the film. Paper, a grid, two marks, and one moving thing:
// the node from beat 3, which this time stops.
const Line: React.FC<{at: number; size: number; top: number; text: string; ink?: boolean}> = ({at, size, top, text, ink = true}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const on = easeOut((f - at) / 9);
  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute',
        left: SAFE.left,
        top,
        width: SAFE.right - SAFE.left,
        ...alex(size),
        color: ink ? C.ink : C.paper,
        opacity: on,
        transform: `translateY(${14 * (1 - on)}px)`,
      }}
    >
      {text}
    </div>
  );
};

export const Instruction: React.FC = () => {
  const f = useCurrentFrame();
  const gridOn = ease(f / 24);
  const bracket1 = ease((f - 57) / 12);
  const bracket2 = ease((f - 120) / 12);
  const stop = ease((f - 245) / 18);

  return (
    <AbsoluteFill style={{backgroundColor: C.paper}}>
      {/* the grid is drawn, not present */}
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 13}).map((_, i) => (
          <line
            key={`v${i}`}
            x1={SAFE.left + ((SAFE.right - SAFE.left) / 12) * i}
            y1={SAFE.top}
            x2={SAFE.left + ((SAFE.right - SAFE.left) / 12) * i}
            y2={SAFE.top + (H - SAFE.top - 330) * gridOn}
            stroke={C.ink}
            strokeWidth={1}
            opacity={0.07}
          />
        ))}
        {Array.from({length: 17}).map((_, i) => (
          <line
            key={`h${i}`}
            x1={SAFE.left}
            y1={SAFE.top + ((H - SAFE.top - 330) / 16) * i}
            x2={SAFE.left + (SAFE.right - SAFE.left) * gridOn}
            y2={SAFE.top + ((H - SAFE.top - 330) / 16) * i}
            stroke={C.ink}
            strokeWidth={1}
            opacity={0.07}
          />
        ))}
      </svg>

      <Line at={0} size={92} top={380} text="جرّب قبل ما تفتح التطبيق" />

      <Line at={57} size={76} top={700} text="تحدد شغلة واحدة" />
      <Line at={66} size={76} top={800} text="بدك تعملها،" />
      <Bracket
        x={SAFE.left - 26}
        y={670}
        w={SAFE.right - SAFE.left + 52}
        h={230}
        size={34}
        color={C.violet}
        opacity={0.9 * bracket1}
        weight={2.5}
      />

      <Line at={120} size={76} top={1000} text="ووقت تطلع فيه." />
      <Bracket
        x={SAFE.left - 26}
        y={980}
        w={SAFE.right - SAFE.left + 52}
        h={130}
        size={30}
        color={C.violet}
        opacity={0.9 * bracket2}
        weight={2.5}
      />
      <Ticks x={SAFE.left} y={1128} length={SAFE.right - SAFE.left} count={12} color={C.ink} opacity={0.5 * bracket2} />

      <Line at={162} size={64} top={1260} text="هيك بتخلي قرار التوقف بإيدك،" />
      <Line at={241} size={64} top={1360} text="مو بانتظار آخر فيديو." />

      {/* the node arrives and, for the only time in the film, stops */}
      <div
        style={{
          position: 'absolute',
          top: 1400,
          left: W - 120 - (W - 120 - (SAFE.left + 40)) * stop,
          width: 40,
          height: 40,
          backgroundColor: C.violet,
          opacity: 0.95 * ease((f - 241) / 10),
        }}
      />

      <Label x={SAFE.left} y={SAFE.top - 40} color={C.ink} opacity={0.55}>
        rn-002 · beat 05
      </Label>
      <Label x={SAFE.right} y={SAFE.top - 40} align="right" color={C.ink} opacity={0.55}>
        one thing · one time
      </Label>
      <Label x={SAFE.left} y={SAFE.bottom} color={C.ink} opacity={0.5}>
        f {pad(f, 3)} / 997
      </Label>

      <Grain frame={f} opacity={0.1} />
    </AbsoluteFill>
  );
};
