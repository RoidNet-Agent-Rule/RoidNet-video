import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import timing from './timing.json';
import {FontGate} from './kit/FontGate';
import {Hook} from './shots/01-hook';
import {Count} from './shots/02-count';
import {Chain} from './shots/03-chain';
import {NoEnd} from './shots/04-noend';
import {Instruction} from './shots/05-instruction';
import {Hour} from './shots/06-hour';
import {C} from './kit/palette';

const SHOTS: Record<string, React.FC> = {
  hook: Hook,
  count: Count,
  chain: Chain,
  noend: NoEnd,
  instruction: Instruction,
  hour: Hour,
};

// No shot length is written in this file. Everything comes from timing.json, which is
// generated from the delivered voice, so re-cutting the voice re-cuts the film.
export const Film: React.FC = () => (
  <FontGate>
    <AbsoluteFill style={{backgroundColor: C.ink}}>
      {timing.beats.map((beat) => {
        const Shot = SHOTS[beat.id];
        return (
          <Sequence key={beat.id} name={beat.id} from={beat.from} durationInFrames={beat.durationInFrames}>
            <Shot />
          </Sequence>
        );
      })}
      <Audio src={staticFile(timing.voice)} />
    </AbsoluteFill>
  </FontGate>
);
