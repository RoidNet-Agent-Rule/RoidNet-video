import {AbsoluteFill} from 'remotion';
import {C, H, W} from './palette';

// The playhead: one thin line crossing the frame, always moving, in every beat.
//
// It is the thing that is continuously true. Without it a beat that holds a composition
// still reads as a freeze, which is exactly what killed the first cut: the picture
// stopped for seconds at a time on the beats that carry the argument. The line is
// instrumentation, the same language as the rulers and the brackets, and it never
// accelerates or stops, so it cannot be mistaken for an event.
//
// It does not cross the type. Being drawn behind the letters was not enough: a bright
// band passing behind a line of Arabic still makes that line unreadable for as long as
// it takes to cross, and it crossed every line of every argument beat in turn. So the
// band is masked out of the block where the words live and comes back in the margins
// above and below it, which reads as passing behind a solid panel rather than through
// the text. The fade is feathered so it dims to nothing instead of being cut off.
const BLOCK_FROM = 180;
const BLOCK_TO = 1340;
const FEATHER = 34;

export const Playhead: React.FC<{
  frame: number;
  color?: string;
  opacity?: number;
  speed?: number;
  thickness?: number;
  blockFrom?: number;
  blockTo?: number;
}> = ({
  frame,
  color = C.cyan,
  opacity = 0.75,
  speed = 9,
  thickness = 12,
  blockFrom = BLOCK_FROM,
  blockTo = BLOCK_TO,
}) => {
  const travel = H + 260;
  const y = ((frame * speed) % travel) - 130;
  const mask = `linear-gradient(to bottom, #000 0px, #000 ${blockFrom - FEATHER}px, transparent ${blockFrom}px, transparent ${blockTo}px, #000 ${blockTo + FEATHER}px, #000 ${H}px)`;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        overflow: 'hidden',
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      {/* a short falloff behind the line so it reads as a scan, not a rule */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: y - 150,
          width: W,
          height: 150,
          background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, ${color} 100%)`,
          opacity: opacity * 0.17,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: y,
          width: W,
          height: thickness,
          backgroundColor: color,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};
