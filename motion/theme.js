// HISTORICAL LIBRARY - NOT A TEMPLATE.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

/* shared harness: fonts, palette, springs, caption engine. One file, no external theme. */
export const FPS = 30;
export const PALETTE = {
  paper: '#EFECE6', ink: '#0B1020', cyan: '#19D3FF', dim: '#6B7488',
  dark: { bg: '#0B1020', fg: '#EFECE6', dim: '#6B7488', card: '#141B2F', line: 'rgba(239,236,230,0.12)',
          glow: 'rgba(25,211,255,0.07)', vig: 'rgba(0,0,0,0.34)', plateBorder: 'rgba(11,16,32,0)' },
  light: { bg: '#EFECE6', fg: '#0B1020', dim: '#7A8290', card: '#FFFFFF', line: 'rgba(11,16,32,0.14)',
           glow: 'rgba(25,211,255,0.16)', vig: 'rgba(11,16,32,0.07)', plateBorder: 'rgba(11,16,32,0.18)' },
};
export const display = (size) => ({ fontFamily: 'Alexandria', fontWeight: 900, fontSize: size });
export const MOVES = [
  { dy: 150, dx: 0 },    /* drops in  */
  { dy: -118, dx: 0 },   /* rises in  */
  { dy: 0, dx: 165 },    /* slides in */
  { dy: 100, dx: -110 }, /* crosses   */
];
export const STAGGER = 7;      /* frames between word landings: visible at 1080x1920 */
export const dash = (e) => ({ pathLength: 100, strokeDasharray: 100, strokeDashoffset: 100 * (1 - e) });
