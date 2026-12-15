import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderFrames} from '@remotion/renderer';

// Contract with render.yml: episode, from_frame, to_frame in, frames out.
// Nothing else about the composition is known to the workflow.
const EPISODE = process.env.EPISODE ?? 'RN002';
const FROM = Number(process.env.FROM_FRAME ?? '0');
const TO = Number(process.env.TO_FRAME ?? '0');
const OUT_DIR = process.env.OUT_DIR ?? 'out/frames';
const CONCURRENCY = Number(process.env.CONCURRENCY ?? Math.max(1, Math.floor(os.cpus().length / 2)));

const serveUrl = await bundle({
  entryPoint: path.resolve('src/index.ts'),
  publicDir: path.resolve('public'),
});

const compositions = await getCompositions(serveUrl, {inputProps: {}});
const composition = compositions.find((c) => c.id === EPISODE);
if (!composition) {
  throw new Error(`composition ${EPISODE} not found. available: ${compositions.map((c) => c.id).join(', ')}`);
}

const last = Math.min(TO, composition.durationInFrames - 1);
if (FROM > last) throw new Error(`from_frame ${FROM} is past the last frame ${last}`);

await fs.mkdir(OUT_DIR, {recursive: true});

await renderFrames({
  composition,
  serveUrl,
  outputDir: OUT_DIR,
  inputProps: {},
  imageFormat: 'png',
  frameRange: [FROM, last],
  concurrency: CONCURRENCY,
  onStart: ({frameCount}) => {
    console.log(`[rn002] rendering frames ${FROM}-${last} (${frameCount}) at concurrency ${CONCURRENCY}`);
  },
  onFrameUpdate: (rendered) => {
    if (rendered % 25 === 0) console.log(`[rn002] ${rendered} frames`);
  },
});

console.log(`[rn002] done ${FROM}-${last}`);
