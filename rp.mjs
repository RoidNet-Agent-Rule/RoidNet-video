import {bundle} from '@remotion/bundler';
import {selectComposition,renderMedia} from '@remotion/renderer';
import {existsSync} from 'node:fs';
const [a,b,outArg]=process.argv.slice(2);
const from=Number(a), to=Number(b);
const out=outArg || `out/p${from}.mp4`;
// A producer can point the runner at a new scene without touching this file.
const entry=process.env.ENTRY || './reel.jsx';
const compositionId=process.env.COMPOSITION || 'Reel';
const serveUrl=await bundle({entryPoint:entry,publicDir:'.'});
// Locally we render against the system Chrome; on a runner there is none, so let
// Remotion fetch its own headless shell instead of failing on a missing path.
const browserExecutable = process.env.CHROME_BIN
  || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const composition=await selectComposition({serveUrl,id:compositionId,inputProps:{},browserExecutable,logLevel:'error'});
await renderMedia({serveUrl,composition,inputProps:{},browserExecutable,codec:'h264',crf:20,concurrency:2,scale:1.5,x264Preset:'veryfast',frameRange:[from,to],outputLocation:out,logLevel:'error'});
console.log('part',from,to,out);
