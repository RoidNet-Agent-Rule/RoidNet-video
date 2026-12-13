import {ensureBrowser, selectComposition, renderStill} from '@remotion/renderer';
await ensureBrowser();
const serveUrl = '/tmp/remotion-webpack-bundle-1SZlas';
const c = await selectComposition({serveUrl, id: 'Reel'});
console.log('COMP', JSON.stringify({id: c.id, frames: c.durationInFrames, w: c.width, h: c.height, fps: c.fps}));
for (const f of [10, 40, 120, 300, 500, 760]) {
  await renderStill({serveUrl, composition: c, frame: f, output: `/tmp/still-${f}.png`});
  console.log('still ok', f);
}
console.log('ALL_STILLS_OK');
