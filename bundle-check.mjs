import {bundle} from '@remotion/bundler';
const t0 = Date.now();
const serveUrl = await bundle({entryPoint: './reel.jsx', publicDir: '.'});
console.log('BUNDLE_OK reel.jsx ->', serveUrl, ((Date.now()-t0)/1000).toFixed(1)+'s');
