import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import './tailwind.css';

/**
 * Bento grid of panels, in the idiom of Magic UI's BentoGrid, adapted to our rules:
 * every cell is a dimensional panel holding real content, and the only motion is a
 * shine that travels on the frame clock. No client state, no hover-only behaviour,
 * no portal.
 *
 * Beat: the "five projects" and comparison beats, where several real things have to
 * be on screen at once without turning into a table.
 */
export type BentoCell = {
  title: string;
  value: string;
  note?: string;
  wide?: boolean;
};

export const BentoGrid: React.FC<{ cells: BentoCell[]; startFrame?: number }> = ({ cells, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame - startFrame) / fps;

  return (
    <div className="grid w-[640px] grid-cols-2 gap-4">
      {cells.map((c, i) => {
        const delay = i * 0.06;
        const shine = Math.max(0, Math.min(1, (t - delay) * 1.6));
        const lift = 1 - Math.pow(1 - Math.max(0, Math.min(1, (t - delay) * 4)), 3);
        return (
          <div
            key={c.title + i}
            className={`relative overflow-hidden rounded-panel border border-ink/80 bg-paper p-6 shadow-panel ${
              c.wide ? 'col-span-2' : ''
            }`}
            style={{ opacity: lift, transform: `translateY(${(1 - lift) * 18}px)` }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(115deg, transparent ${shine * 100 - 30}%, rgba(25,211,255,0.35) ${
                  shine * 100
                }%, transparent ${shine * 100 + 30}%)`,
              }}
            />
            <div className="relative">
              <div className="text-[26px] font-extrabold text-ink/70" style={{ fontFamily: 'Alexandria, sans-serif' }}>
                {c.title}
              </div>
              <div className="mt-1 text-[64px] font-black leading-none text-ink" style={{ fontFamily: 'Alexandria, sans-serif' }}>
                {c.value}
              </div>
              {c.note ? (
                <div className="mt-2 text-[18px] text-ink/55" style={{ fontFamily: 'Alexandria, sans-serif' }}>
                  {c.note}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
