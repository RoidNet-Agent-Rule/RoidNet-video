import React from 'react';
import { useCurrentFrame } from 'remotion';
import { fitText } from '@remotion/layout-utils';
import './tailwind.css';

/**
 * A ring that fills to a measured value, in the idiom of Kokonut UI's metric cards,
 * drawn as SVG and driven entirely by the frame number.
 *
 * Beat: a single measurement that has to land as a number and a proportion at once,
 * for example a share of users, a load score, a completion rate.
 *
 * The number is fitted, not guessed: the label is measured against the ring's inner
 * diameter (outer radius minus half the stroke), so "100.0%" and "9.9%" both sit
 * inside the circle with clearance, whatever the value is.
 */
export const RingStat: React.FC<{
  label: string;
  value: number;
  max?: number;
  unit?: string;
  startFrame?: number;
  drawFrames?: number;
}> = ({ label, value, max = 100, unit = '%', startFrame = 0, drawFrames = 18 }) => {
  const frame = useCurrentFrame();
  const p = Math.max(0, Math.min(1, (frame - startFrame) / drawFrames));
  const eased = 1 - Math.pow(1 - p, 3);
  const shown = value * eased;

  const VIEW = 200;
  const BOX = 240;
  const r = 94;
  const stroke = 18;
  const c = 2 * Math.PI * r;
  const dash = (Math.min(shown, max) / max) * c;

  // Inner diameter in rendered pixels: outer radius minus half the stroke, twice,
  // scaled from the viewBox to the rendered box. Then 74% of that is the width the
  // type is allowed to take, which leaves real clearance on both sides of the ring.
  const innerPx = 2 * (r - stroke / 2) * (BOX / VIEW);
  const budget = innerPx * 0.74;

  // Sized on the final label, not the animating one, so the type never resizes mid-draw.
  const finalLabel = `${value.toFixed(1)}${unit}`;
  const digits = (finalLabel.match(/[0-9]/g) || []).length;
  const dots = (finalLabel.match(/[.,]/g) || []).length;
  const others = Math.max(0, finalLabel.length - digits - dots);
  const emWidth = 0.62 * digits + 0.34 * dots + 0.82 * others;
  const byModel = emWidth > 0 ? budget / emWidth : 46;
  const { fontSize } = fitText({ text: finalLabel, withinWidth: budget, fontFamily: 'Alexandria', fontWeight: 800 });
  const size = Math.max(18, Math.min(46, byModel, fontSize));

  return (
    <div className="w-[420px] rounded-panel border border-ink/80 bg-paper p-8 shadow-panel">
      <div className="relative mx-auto" style={{ height: BOX, width: BOX }}>
        <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="h-full w-full -rotate-90">
          <circle cx="100" cy="100" r={r} fill="none" stroke="#0B10201A" strokeWidth={stroke} />
          <circle
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="#19D3FF"
            strokeWidth={stroke}
            strokeLinecap="butt"
            strokeDasharray={`${dash} ${c - dash}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="text-ink"
            style={{
              fontFamily: 'Alexandria, sans-serif',
              fontWeight: 800,
              fontSize: size,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            {shown.toFixed(1)}
            {unit}
          </div>
        </div>
      </div>
      <div className="mt-4 text-center text-[22px] text-ink/60" style={{ fontFamily: 'Alexandria, sans-serif' }}>
        {label}
      </div>
    </div>
  );
};
