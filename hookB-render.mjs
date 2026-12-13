import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill,renderMedia} from '@remotion/renderer';
import fs from 'node:fs';
const [n,mode,seconds,start,end]=process.argv.slice(2);const props={num:+n,sec:+seconds||39,audio:mode==='final',times:fs.existsSync(`interface-marks.json`)?JSON.parse(fs.readFileSync(`interface-marks.json`)):[]};
fs.mkdirSync('out',{recursive:true});
const serveUrl=await bundle({entryPoint:'./reel-hookB.jsx',publicDir:'.'});const browserExecutable=process.env.CHROME_BIN||'/usr/bin/google-chrome';const composition=await selectComposition({serveUrl,id:'Reel',inputProps:props,browserExecutable,logLevel:'error'});
if(mode==='still'){for(const [i,s] of [.05,.22,.42,.58,.74,.92].entries())await renderStill({serveUrl,composition,inputProps:props,browserExecutable,frame:Math.floor(composition.durationInFrames*s),output:`/downloads/roidnet-proof-frame${i}.png`,scale:.66,logLevel:'error'});}
else await renderMedia({serveUrl,composition,inputProps:props,browserExecutable,frameRange:[+start,+end],codec:'h264',crf:21,concurrency:2,scale:1.5,x264Preset:'veryfast',outputLocation:`out/hookB-part-${start}.mp4`,logLevel:'error'});
