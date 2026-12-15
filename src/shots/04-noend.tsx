import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SAFE, W, alex, clamp, clockMinutes, ease, easeOut, mono, pad} from '../kit/palette';
import {Bracket, Label, Ticks} from '../kit/Instrument';
import {Grain} from '../kit/Grain';
import {Ground} from '../kit/Ground';
import {Playhead} from '../kit/Playhead';

// BEAT 4  no end  11.13 - 19.15
// The machinery is exposed. A progress bar fills and resets and never completes, an
// END card keeps arriving and keeps being shoved out, and the only thing that ever
// actually stops is the word خلصت.
const cycle = (f: number) => {
  if (f < 90) return {v: clamp(f / 90), reset: f > 86};
  if (f < 95) return {v: 0, reset: true};
  return {v: clamp((f - 95) / 90), reset: f > 181};
};

export const NoEnd: React.FC = () => {
  const f = useCurrentFrame();

  // the one hard white beat in the middle of the film
  if (f >= 201 && f < 217) {
    return (
      <AbsoluteFill style={{backgroundColor: C.paper, alignItems: 'center', justifyContent: 'center'}}>
      {/* ground and playhead sit behind the type: nothing crosses a letter */}
      <Ground frame={f} opacity={0.32} spacing={38} radius={4} speed={2} />
      <Playhead frame={f} opacity={0.5} />
        <div dir="rtl" style={{...alex(300), color: C.ink}}>
          خلصت
        </div>
      </AbsoluteFill>
    );
  }

  const bar = cycle(f);
  // the clauses start earlier and overlap, so the beat is a queue being pushed
  // rather than three slides with gaps between them
  const lines = [
    {at: 18, size: 78, text: 'ليش صعب توقف؟'},
    {at: 62, size: 62, text: 'لما المحتوى ما إله نهاية واضحة،'},
    {at: 118, size: 62, text: 'ما في لحظة طبيعية تقول لك:'},
  ];
  // the END card does not leave once and stay gone: it keeps arriving and keeps
  // being shoved out, which is the beat's whole idea
  const endPhase = f < 160 ? 0 : (f - 160) % 30;
  const endShove = ease(endPhase / 15);

  return (
    <AbsoluteFill style={{backgroundColor: f >= 217 ? '#070B16' : C.ink}}>
      {/* a bar that never finishes */}
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 40, width: SAFE.right - SAFE.left, height: 10, backgroundColor: 'rgba(239,236,230,0.12)'}} />
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: SAFE.top + 40,
          width: (SAFE.right - SAFE.left) * bar.v,
          height: 10,
          backgroundColor: bar.reset ? C.coral : C.cyan,
        }}
      />
      <Ticks x={SAFE.left} y={SAFE.top + 58} length={SAFE.right - SAFE.left} count={16} opacity={0.4} />
      <Label x={SAFE.right} y={SAFE.top} align="right" opacity={0.75}>
        {Math.round(bar.v * 100)}%
      </Label>

      {/* the end that keeps being pushed away */}
      <div
        style={{
          position: 'absolute',
          left: W / 2 - 130,
          top: 300 - 220 * endShove,
          opacity: (0.9 - 0.9 * endShove),
        }}
      >
        <Bracket x={-8} y={-8} w={276} h={86} size={26} color={C.coral} opacity={0.9} />
        <div style={{...mono(38, 700), color: C.coral, textAlign: 'center', lineHeight: '86px'}}>[ END ]</div>
      </div>

      {/* the argument, one clause at a time */}
      {lines.map((l, i) => {
        const dim = i < lines.length - 1 ? 0.42 : 1;
        const words = l.text.split(' ');
        return (
          <div
            key={i}
            dir="rtl"
            style={{
              position: 'absolute',
              left: SAFE.left,
              top: 620 + i * 210,
              width: SAFE.right - SAFE.left,
              textAlign: 'center',
              ...alex(l.size),
              color: C.paper,
              opacity: dim,
              // flex + gap: an inline-block span swallows the space that used to sit
              // between the words, and Arabic then reads as one joined run
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.24em',
            }}
          >
            {/* word by word, not line by line: a clause that fades in as one block leaves
                seconds of nothing on the beats that carry the argument */}
            {words.map((word, w) => {
              const at = l.at + w * 5;
              if (f < at) return <span key={w} style={{opacity: 0}}>{word}</span>;
              const on = easeOut((f - at) / 8);
              return (
                <span
                  key={w}
                  style={{opacity: on, display: 'inline-block', transform: `translateY(${20 * (1 - on)}px)`}}
                >
                  {word}
                </span>
              );
            })}
          </div>
        );
      })}

      {/* the counter keeps climbing while it cannot finish */}
      <div style={{position: 'absolute', left: SAFE.left, top: 1290, ...mono(30, 700), color: C.cyan, opacity: 0.8}}>
        {pad(clockMinutes('noend', f), 2)}
        <span style={{fontSize: 18, opacity: 0.6, marginLeft: 8}}>min</span>
      </div>

      <Grain frame={f} opacity={0.15} />
    </AbsoluteFill>
  );
};
