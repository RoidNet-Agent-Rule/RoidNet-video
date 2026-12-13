import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderMedia} from '@remotion/renderer';
const list=process.argv.slice(2).map(Number);
fs.mkdirSync('out',{recursive:true});
const serveUrl=await bundle({entryPoint:'./accents.jsx',publicDir:'.'});
const browserExecutable=process.env.CHROME_BIN||'/usr/bin/google-chrome';
for(const v of list){
  const inputProps={v};
  const composition=await selectComposition({serveUrl,id:'Accent',inputProps,browserExecutable,logLevel:'error'});
  await renderMedia({serveUrl,composition,inputProps,browserExecutable,codec:'h264',crf:20,concurrency:2,scale:1.5,x264Preset:'veryfast',outputLocation:`out/acc-${v}.mp4`,logLevel:'error'});
  console.log('done',v);
}
