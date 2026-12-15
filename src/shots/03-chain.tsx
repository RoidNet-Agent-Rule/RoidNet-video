import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SAFE, W, alex, clamp, clockMinutes, ease, easeOut, mono, pad} from '../kit/palette';
import {Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';
import {Ground} from '../kit/Ground';
import {Playhead} from '../kit/Playhead';

// BEAT 3  chain  4.17 - 11.13
// One continuous take, no cuts inside it. The feed is a path, the notification is a
// node travelling it, and every time it passes something a card is born and shoves
// the last one out of the way. That shove is the whole idea of the film.
const PATH =
  'M 540 1980 C 540 1760 250 1720 250 1500 C 250 1280 830 1240 830 1020 C 830 800 250 760 250 540 C 250 320 700 300 700 40 L 700 -80';

// a card every ~35 frames, not every two seconds: the beat is about not being able to
// keep up, so something is always arriving and something is always being shoved out
const BIRTHS = [0, 35, 73, 110, 151, 185];

const CARDS = [
  {word: 'إشعار واحد', sub: 'notification', accent: C.violet, size: 72},
  {word: 'فيديو', sub: 'video', accent: C.cyan, size: 124},
  {word: 'فيديو', sub: 'video', accent: C.cyan, size: 124},
  {word: 'شي ما كنت تدور عليه', sub: 'not what you came for', accent: C.lemon, size: 50},
];

export const Chain: React.FC = () => {
  const f = useCurrentFrame();
  const push = ease(f / 209);
  const travel = clamp(f / 200);

  const stackShift = (i: number) => {
    let s = 0;
    for (let j = i + 1; j < BIRTHS.length; j++) s += easeOut((f - BIRTHS[j]) / 12);
    return s;
  };

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: 'hidden'}}>
      {/* ground and playhead sit behind the type: nothing crosses a letter */}
      <Ground frame={f} opacity={0.32} spacing={38} radius={4} speed={2} />
      <Playhead frame={f} opacity={0.5} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `perspective(1600px) rotateX(5deg) translateZ(${260 * push}px)`,
          transformOrigin: '50% 55%',
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <path d={PATH} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.32} />
        </svg>

        {/* the node and its two after-images */}
        {[0, 0.015, 0.03].map((back, i) => {
          const p = clamp(travel - back);
          const style = {
            position: 'absolute' as const,
            left: 0,
            top: 0,
            width: 46,
            height: 46,
            backgroundColor: C.violet,
            offsetPath: `path("${PATH}")`,
            offsetDistance: `${p * 100}%`,
            offsetRotate: '0deg',
            opacity: i === 0 ? 1 : 0.35 - i * 0.1,
            boxShadow: i === 0 ? `0 0 40px ${C.violet}` : 'none',
          } as any;
          return <div key={i} style={style} />;
        })}

        {/* the cards */}
        {BIRTHS.map((_, i) => {
          const card = CARDS[i % CARDS.length];
          const age = f - BIRTHS[i];
          if (age < 0) return null;
          const s = stackShift(i);
          const enter = easeOut(age / 9);
          const blur = age < 9 ? (1 - age / 9) * 9 : 0;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 160,
                top: 900,
                width: 760,
                height: 320,
                borderRadius: 26,
                border: `1.5px solid ${C.paper}`,
                backgroundColor: 'rgba(11,16,32,0.92)',
                transform: `translateY(${200 * (1 - enter) - 250 * s}px) scale(${1 - 0.07 * s})`,
                opacity: (0.35 + 0.65 * enter) * (1 - 0.22 * s),
                filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
                padding: 38,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{width: 18, height: 18, backgroundColor: card.accent}} />
                <div style={{...mono(22), color: card.accent, opacity: 0.9}}>{card.sub}</div>
              </div>
              <div dir="rtl" style={{...alex(card.size), color: C.paper, lineHeight: 1.1}}>
                {card.word}
              </div>
            </div>
          );
        })}
      </div>

      {/* the counter never stops in this beat */}
      <div style={{position: 'absolute', left: SAFE.right, top: SAFE.top, transform: 'translateX(-100%)', ...mono(34, 700), color: C.cyan}}>
        {pad(clockMinutes('chain', f), 2)}
        <span style={{fontSize: 20, opacity: 0.6, marginLeft: 8}}>min</span>
      </div>
      <Ticks x={SAFE.right - 240} y={SAFE.top + 56} length={240} count={12} opacity={0.4} />

      <Label x={SAFE.left} y={SAFE.top} opacity={0.55}>
        path · no end
      </Label>

      <Grain frame={f} opacity={0.15} />
    </AbsoluteFill>
  );
};
