import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill} from '@remotion/renderer';
const secs=(process.argv[2]||'0.5,1.5,3.0,5.5,7.6,10.0').split(',').map(Number);
const tag=process.argv[3]||'v2';
const serveUrl=await bundle({entryPoint:'./reel.jsx',publicDir:'.'});
const browserExecutable='/usr/bin/google-chrome';
const composition=await selectComposition({serveUrl,id:'Reel',inputProps:{},browserExecutable,logLevel:'error'});
console.log('duration frames',composition.durationInFrames);
for(const s of secs){await renderStill({serveUrl,composition,inputProps:{},browserExecutable,frame:Math.round(s*30),output:`/downloads/rn-${tag}-${String(s).replace('.','_')}.png`,scale:1,logLevel:'error'});}
