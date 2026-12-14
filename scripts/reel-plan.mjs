// Split the reel into equal frame ranges so each Actions job stays short.
import {bundle} from '@remotion/bundler';
import {getCompositions} from '@remotion/renderer';
import fs from 'node:fs';

const segments = Number(process.env.SEGMENTS || 4);
const serveUrl = await bundle({entryPoint: './reel.jsx', publicDir: '.'});
const comps = await getCompositions(serveUrl, {inputProps: {}});
const reel = comps.find((c) => c.id === 'Reel');
if (!reel) throw new Error('composition Reel not found');
const total = reel.durationInFrames;
const per = Math.ceil(total / segments);
const ranges = [];
for (let i = 0; i < segments; i++) {
  const from = i * per;
  const to = Math.min(total - 1, from + per - 1);
  if (from > to) break;
  ranges.push({index: i, from, to});
}
const out = {total, fps: reel.fps, width: reel.width, height: reel.height, ranges};
console.log('PLAN', JSON.stringify(out));
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `matrix=${JSON.stringify({include: ranges})}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `total=${total}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `fps=${reel.fps}\n`);
}
