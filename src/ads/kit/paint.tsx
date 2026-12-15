import React from 'react';
import {staticFile} from 'remotion';
import {rng} from './anim';

// Paint is the language of these films: every mark measures, marks, hides or reveals.
// Nothing here is a stock brush. Each mark is a ribbon generated along a spine, with a
// rough edge that boils on a three-variant cycle so it reads as drawn by hand.

export type Spine = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  bend?: number;
  width: number;
  seed: number;
  taperIn?: number;
  taperOut?: number;
  steps?: number;
  jitter?: number;
};

export const brushRibbon = (s: Spine): string => {
  const steps = s.steps ?? 30;
  const jit = s.jitter ?? 0.16;
  const r = rng(s.seed);
  const mx = (s.x0 + s.x1) / 2;
  const my = (s.y0 + s.y1) / 2;
  const nx = -(s.y1 - s.y0);
  const ny = s.x1 - s.x0;
  const L = Math.hypot(nx, ny) || 1;
  const bx = mx + (nx / L) * (s.bend ?? 0);
  const by = my + (ny / L) * (s.bend ?? 0);
  const pt = (t: number) => {
    const u = 1 - t;
    return {x: u * u * s.x0 + 2 * u * t * bx + t * t * s.x1, y: u * u * s.y0 + 2 * u * t * by + t * t * s.y1};
  };
  const tIn = s.taperIn ?? 0.45;
  const tOut = s.taperOut ?? 0.7;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = pt(t);
    const a = pt(Math.max(0, t - 0.02));
    const b = pt(Math.min(1, t + 0.02));
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dl = Math.hypot(dx, dy) || 1;
    const ux = -dy / dl;
    const uy = dx / dl;
    const body = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0.001, t * 0.94 + 0.03))), 0.28);
    const eIn = tIn + (1 - tIn) * Math.min(1, t * 7);
    const eOut = tOut + (1 - tOut) * Math.min(1, (1 - t) * 6);
    const w = (s.width / 2) * body * eIn * eOut * (1 + (r() - 0.5) * 2 * jit);
    left.push(`${(p.x + ux * w).toFixed(1)},${(p.y + uy * w).toFixed(1)}`);
    right.push(`${(p.x - ux * w).toFixed(1)},${(p.y - uy * w).toFixed(1)}`);
  }
  return `M ${left.join(' L ')} L ${right.reverse().join(' L ')} Z`;
};

/** A wide painted stroke. `draw` 0..1 reveals it along its spine. `boil` cycles the edge. */
export const Stroke: React.FC<{
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  width: number;
  colour: string;
  draw?: number;
  boil?: number;
  bend?: number;
  opacity?: number;
  taperIn?: number;
  taperOut?: number;
  jitter?: number;
}> = ({x0, y0, x1, y1, width, colour, draw = 1, boil = 0, bend = 0, opacity = 1, taperIn, taperOut, jitter}) => {
  const d = brushRibbon({x0, y0, x1, y1, width, seed: 1013 + boil * 37, bend, taperIn, taperOut, jitter});
  const minX = Math.min(x0, x1) - width;
  const minY = Math.min(y0, y1) - width;
  const w = Math.abs(x1 - x0) + width * 2;
  const h = Math.abs(y1 - y0) + width * 2;
  // reveal along the spine direction
  const vertical = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
  const clipId = `clip-${Math.round(x0)}-${Math.round(y0)}-${Math.round(width)}-${boil}`;
  return (
    <svg style={{position: 'absolute', left: minX, top: minY, width: w, height: h, overflow: 'visible', opacity}}>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={-10}
            y={-10}
            width={vertical ? w + 20 : w * draw + 2}
            height={vertical ? h * draw + 2 : h + 20}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <path d={d} fill={colour} transform={`translate(${-minX} ${-minY})`} />
      </g>
    </svg>
  );
};

/** A hand-drawn open circle: never closes. `draw` 0..1 traces it. */
export const InkCircle: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  colour: string;
  weight?: number;
  draw?: number;
  boil?: number;
  opacity?: number;
  turn?: number;
}> = ({cx, cy, rx, ry, colour, weight = 9, draw = 1, boil = 0, opacity = 1, turn = 0}) => {
  const r = rng(771 + boil * 13);
  const steps = 64;
  const gap = 0.16; // the circle stays open
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + turn + (i / steps) * (Math.PI * 2 - gap);
    const wob = 1 + (r() - 0.5) * 0.06;
    const x = cx + Math.cos(a) * rx * wob;
    const y = cy + Math.sin(a) * ry * wob;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const d = `M ${pts.join(' L ')}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', overflow: 'visible', opacity}}>
      <path
        d={d}
        fill="none"
        stroke={colour}
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
    </svg>
  );
};

/** Torn tape strip. */
export const Tape: React.FC<{x: number; y: number; w: number; h: number; rot?: number; opacity?: number}> = ({
  x,
  y,
  w,
  h,
  rot = 0,
  opacity = 0.85,
}) => {
  const teeth = 7;
  const top: string[] = [];
  const bottom: string[] = [];
  const r = rng(4242);
  for (let i = 0; i <= teeth; i++) {
    const px = (i / teeth) * w;
    top.push(`${px.toFixed(1)},${(r() * h * 0.18).toFixed(1)}`);
    bottom.push(`${px.toFixed(1)},${(h - r() * h * 0.18).toFixed(1)}`);
  }
  const d = `M 0,0 L ${top.join(' L ')} L ${w},0 L ${w},${h} L ${bottom.reverse().join(' L ')} L 0,${h} Z`;
  return (
    <svg
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        overflow: 'visible',
        transform: `rotate(${rot}deg)`,
        filter: 'drop-shadow(0 6px 10px rgba(11,16,32,0.16))',
        opacity,
      }}
    >
      <path d={d} fill="rgba(255,253,246,0.94)" stroke="rgba(11,16,32,0.13)" strokeWidth={1.2} />
      <path d={d} fill="none" stroke="rgba(11,16,32,0.07)" strokeWidth={1} transform="translate(2,2)" />
    </svg>
  );
};

/** A few specks of spray. */
export const Spray: React.FC<{x: number; y: number; colour: string; n?: number; size?: number; opacity?: number; seed?: number}> = ({
  x,
  y,
  colour,
  n = 8,
  size = 6,
  opacity = 0.9,
  seed = 9,
}) => {
  const r = rng(seed);
  return (
    <svg style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, overflow: 'visible', opacity}}>
      {Array.from({length: n}).map((_, i) => {
        const a = r() * Math.PI * 2;
        const d = 12 + r() * 62;
        return <circle key={i} cx={90 + Math.cos(a) * d} cy={90 + Math.sin(a) * d} r={1.2 + r() * size} fill={colour} />;
      })}
    </svg>
  );
};

/** Marker line: a thin painted rule that measures or underlines. */
export const MarkerLine: React.FC<{
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  colour: string;
  width?: number;
  draw?: number;
  boil?: number;
  opacity?: number;
}> = ({x0, y0, x1, y1, colour, width = 12, draw = 1, boil = 0, opacity = 1}) => (
  <Stroke
    x0={x0}
    y0={y0}
    x1={x1}
    y1={y1}
    width={width}
    colour={colour}
    draw={draw}
    boil={boil}
    opacity={opacity}
    taperIn={0.7}
    taperOut={0.85}
  />
);

/** Grain and paper fibre, tiled and cycled so the loop closes on itself. */
export const PaperGrain: React.FC<{variant: number; opacity?: number; paper?: boolean}> = ({variant, opacity = 0.5, paper = true}) => (
  <>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${staticFile('ads/tex/grain' + variant + '.png')})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '600px 600px',
        mixBlendMode: 'multiply',
        opacity: paper ? opacity * 0.55 : opacity,
        pointerEvents: 'none',
      }}
    />
    {paper ? (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${staticFile('ads/tex/paper.png')})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '800px 800px',
          mixBlendMode: 'multiply',
          opacity: 0.9,
          pointerEvents: 'none',
        }}
      />
    ) : null}
  </>
);
