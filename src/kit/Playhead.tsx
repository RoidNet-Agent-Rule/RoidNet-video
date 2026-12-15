import {AbsoluteFill} from 'remotion';
import {C, H, W} from './palette';

// The playhead: one thin line crossing the frame, always moving, in every beat.
//
// It is the thing that is continuously true. Without it a beat that holds a composition
// still reads as a freeze, which is exactly what killed the first cut: the picture
// stopped for seconds at a time on the beats that carry the argument. The line is
// instrumentation, the same language as the rulers and the brackets, and it never
// accelerates or stops, so it cannot be mistaken for an event.
export const Playhead: React.FC<{
  frame: number;
  color?: string;
  opacity?: number;
  speed?: number;
  thickness?: number;
}> = ({frame, color = C.cyan, opacity = 0.75, speed = 9, thickness = 12}) => {
  const travel = H + 260;
  const y = ((frame * speed) % travel) - 130;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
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
