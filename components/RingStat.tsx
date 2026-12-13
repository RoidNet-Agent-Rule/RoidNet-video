import React from 'react';
import { useCurrentFrame } from 'remotion';
import './tailwind.css';

/**
 * A ring that fills to a measured value, in the idiom of Kokonut UI's metric cards,
 * drawn as SVG and driven entirely by the frame number.
 *
 * Beat: a single measurement that has to land as a number and a proportion at once,
 * for example a share of users, a load score, a completion rate.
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
  const r = 78;
  const c = 2 * Math.PI * r;
  const dash = (shown / max) * c;

  return (
    <div className="w-[420px] rounded-panel border border-ink/80 bg-paper p-8 shadow-panel">
      <div className="relative mx-auto h-[200px] w-[200px]">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle cx="100" cy="100" r={r} fill="none" stroke="#0B10201A" strokeWidth="16" />
          <circle
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="#19D3FF"
            strokeWidth="16"
            strokeLinecap="butt"
            strokeDasharray={`${dash} ${c - dash}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="flex items-baseline justify-center text-ink" style={{ fontFamily: 'Almarai, sans-serif', fontWeight: 800 }}>
            <span className="text-[48px] leading-none">{shown.toFixed(1)}</span>
            <span className="text-[24px] leading-none" style={{ marginLeft: 2 }}>{unit}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center text-[22px] text-ink/60" style={{ fontFamily: 'Almarai, sans-serif' }}>
        {label}
      </div>
    </div>
  );
};
