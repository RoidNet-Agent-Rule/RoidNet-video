import {AbsoluteFill} from 'remotion';
import {C, H, W} from './palette';

// The ground layer: a field that is never perfectly still, sitting under the type.
//
// The type stays locked and the surface creeps under it, which is what makes a frame
// read as alive rather than as a slide with a line on it. Every beat has one, drawn in
// that beat's own language: dots on ink, a ruled grid on paper.
export const Ground: React.FC<{
  frame: number;
  paper?: boolean;
  color?: string;
  opacity?: number;
  spacing?: number;
  radius?: number;
  speed?: number;
}> = ({frame, paper = false, color, opacity = 0.3, spacing = 40, radius = 4, speed = 2}) => {
  const ink = paper ? C.ink : C.cyan;
  const paint = color ?? ink;
  const dx = (frame * speed) % spacing;
  const dy = (frame * speed * 0.6) % spacing;
  const cols = Math.ceil(W / spacing) + 2;
  const rows = Math.ceil(H / spacing) + 2;

  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity}}>
        {Array.from({length: rows}).map((_, r) =>
          Array.from({length: cols}).map((__, c) => (
            <circle
              key={`${r}-${c}`}
              cx={c * spacing - dx}
              cy={r * spacing - dy}
              r={radius}
              fill={paint}
              opacity={0.5}
            />
          )),
        )}
      </svg>
    </AbsoluteFill>
  );
};

// The same idea for a paper beat: a ruled grid that creeps, so the sheet is a surface
// rather than a fill.
export const RuledGround: React.FC<{
  frame: number;
  opacity?: number;
  spacing?: number;
  speed?: number;
}> = ({frame, opacity = 0.35, spacing = 84, speed = 2}) => {
  const dx = (frame * speed) % spacing;
  const dy = (frame * speed * 0.6) % spacing;
  const cols = Math.ceil(W / spacing) + 2;
  const rows = Math.ceil(H / spacing) + 2;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity}}>
        {Array.from({length: cols}).map((_, c) => (
          <line key={`v${c}`} x1={c * spacing - dx} y1={0} x2={c * spacing - dx} y2={H} stroke={C.ink} strokeWidth={1} opacity={0.5} />
        ))}
        {Array.from({length: rows}).map((_, r) => (
          <line key={`h${r}`} x1={0} y1={r * spacing - dy} x2={W} y2={r * spacing - dy} stroke={C.ink} strokeWidth={2} opacity={0.55} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
