import {AbsoluteFill} from 'remotion';

// Grain and scanlines. Static per frame, seeded by the frame number so it is
// deterministic: two renders of the same frame must be identical.
export const Grain: React.FC<{frame: number; opacity?: number; scanlines?: boolean}> = ({
  frame,
  opacity = 0.16,
  scanlines = true,
}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay'}}>
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity}}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={(frame % 97) + 1} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
    {scanlines ? (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.045) 0 1px, transparent 1px 3px)',
          opacity: 0.5,
        }}
      />
    ) : null}
  </AbsoluteFill>
);
