import {bundle} from '@remotion/bundler';
import {selectComposition,renderMedia} from '@remotion/renderer';
const serveUrl=await bundle({entryPoint:'./reel.jsx',publicDir:'.'});
const browserExecutable='/usr/bin/google-chrome';
const composition=await selectComposition({serveUrl,id:'Reel',inputProps:{},browserExecutable,logLevel:'error'});
await renderMedia({serveUrl,composition,inputProps:{},browserExecutable,codec:'h264',crf:20,concurrency:2,scale:1.5,x264Preset:'veryfast',outputLocation:'out/panel-cut.mp4',logLevel:'error'});
console.log('rendered',composition.durationInFrames);
