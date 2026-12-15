import {interpolate, useCurrentFrame} from 'remotion';
import {mono, pad} from './palette';

// One counter runs through the whole film: minutes. It never starts at zero and it
// only stops once, in the instruction beat, which is the argument.
export const Counter: React.FC<{
  from?: number;
  to?: number;
  start?: number;
  end?: number;
  x: number;
  y: number;
  size?: number;
  color?: string;
  opacity?: number;
  digits?: number;
  suffix?: string;
}> = ({from = 0, to = 60, start = 0, end = 60, x, y, size = 26, color = '#19D3FF', opacity = 0.85, digits = 2, suffix = 'min'}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        ...mono(size),
        color,
        opacity,
        display: 'flex',
        gap: 8,
        alignItems: 'baseline',
      }}
    >
      <span style={{fontVariantNumeric: 'tabular-nums'}}>{pad(v, digits)}</span>
      <span style={{fontSize: size * 0.62, opacity: 0.7}}>{suffix}</span>
    </div>
  );
};
