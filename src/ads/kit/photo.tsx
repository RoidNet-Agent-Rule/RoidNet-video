import React from 'react';
import {staticFile} from 'remotion';

// A window onto a real image. The image keeps its own resolution and the window crops
// it, so a zoom is a camera move into pixels rather than a scale of a flat picture.
export const Frame: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  imgW: number;
  imgH: number;
  scrollX?: number;
  scrollY?: number;
  border?: number;
  radius?: number;
  shadow?: number;
  opacity?: number;
  edge?: boolean;
}> = ({src, x, y, w, h, rot = 0, imgW, imgH, scrollX = 0, scrollY = 0, border = 0, radius = 0, shadow = 0, opacity = 1, edge = false}) => {
  if (w <= 0.5 || h <= 0.5) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `rotate(${rot}deg)`,
        transformOrigin: '50% 50%',
        opacity,
        background: border > 0 ? '#FBFAF6' : undefined,
        borderRadius: radius,
        boxShadow: shadow > 0 ? `0 ${shadow * 0.35}px ${shadow}px rgba(11,16,32,0.22), 0 1px 0 rgba(11,16,32,0.10)` : undefined,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: border,
          overflow: 'hidden',
          borderRadius: radius,
          boxShadow: edge ? 'inset 0 0 0 1px rgba(11,16,32,0.14)' : undefined,
        }}
      >
        <img
          src={staticFile(src)}
          style={{position: 'absolute', left: scrollX, top: scrollY, width: imgW, height: imgH, display: 'block'}}
        />
      </div>
    </div>
  );
};
