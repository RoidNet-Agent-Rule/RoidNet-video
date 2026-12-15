import {C, mono} from './palette';

// Instrumentation is the texture of the film: rulers, brackets, units, tick marks.
// It is always thin, always secondary, and it is the only place Latin type is allowed.

export const Ticks: React.FC<{
  x?: number;
  y?: number;
  length?: number;
  count?: number;
  vertical?: boolean;
  color?: string;
  opacity?: number;
  major?: number;
}> = ({x = 0, y = 0, length = 240, count = 12, vertical = false, color = C.cyan, opacity = 0.55, major = 4}) => {
  const step = length / count;
  return (
    <svg
      width={vertical ? 24 : length}
      height={vertical ? length : 24}
      style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}
    >
      {Array.from({length: count + 1}).map((_, i) => {
        const big = i % major === 0;
        const p = i * step;
        return vertical ? (
          <line
            key={i}
            x1={0}
            x2={big ? 14 : 7}
            y1={p}
            y2={p}
            stroke={color}
            strokeWidth={big ? 1.6 : 1}
            opacity={big ? opacity : opacity * 0.6}
          />
        ) : (
          <line
            key={i}
            x1={p}
            x2={p}
            y1={0}
            y2={big ? 14 : 7}
            stroke={color}
            strokeWidth={big ? 1.6 : 1}
            opacity={big ? opacity : opacity * 0.6}
          />
        );
      })}
    </svg>
  );
};

export const Bracket: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  size?: number;
  color?: string;
  opacity?: number;
  weight?: number;
}> = ({x, y, w, h, size = 46, color = C.cyan, opacity = 0.9, weight = 2}) => {
  const s = size;
  const corners = [
    `M ${x} ${y + s} L ${x} ${y} L ${x + s} ${y}`,
    `M ${x + w - s} ${y} L ${x + w} ${y} L ${x + w} ${y + s}`,
    `M ${x + w} ${y + h - s} L ${x + w} ${y + h} L ${x + w - s} ${y + h}`,
    `M ${x + s} ${y + h} L ${x} ${y + h} L ${x} ${y + h - s}`,
  ];
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {corners.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={color} strokeWidth={weight} opacity={opacity} />
      ))}
    </svg>
  );
};

export const Label: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  size?: number;
  opacity?: number;
  align?: 'left' | 'right';
}> = ({x, y, children, color = C.cyan, size = 22, opacity = 0.75, align = 'left'}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      ...mono(size),
      color,
      opacity,
      whiteSpace: 'nowrap',
      transform: align === 'right' ? 'translateX(-100%)' : undefined,
    }}
  >
    {children}
  </div>
);

export const Crosshair: React.FC<{x: number; y: number; size?: number; color?: string; opacity?: number}> = ({
  x,
  y,
  size = 22,
  color = C.cyan,
  opacity = 0.8,
}) => (
  <svg width={size * 2} height={size * 2} style={{position: 'absolute', left: x - size, top: y - size}}>
    <line x1={0} y1={size} x2={size * 2} y2={size} stroke={color} strokeWidth={1} opacity={opacity} />
    <line x1={size} y1={0} x2={size} y2={size * 2} stroke={color} strokeWidth={1} opacity={opacity} />
  </svg>
);
