// HISTORICAL TOOL - kept for the record.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import {chromium} from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
// Same rule as rec.mjs: the output directory comes from the first argument or CLIP_OUT.
const OUT = path.resolve(process.argv[2] || process.env.CLIP_OUT || 'assets/clips');
fs.mkdirSync(OUT, {recursive: true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars']});
const CUR=`(()=>{const mk=()=>{if(!document.body)return;const c=document.createElement('div');c.style.cssText='position:fixed;left:0;top:0;width:30px;height:30px;z-index:2147483647;pointer-events:none;will-change:transform';c.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5.2 2.4l13.4 7.9-6.1 1.5-2.6 6.4z" fill="#fff" stroke="#0B1020" stroke-width="1.5" stroke-linejoin="round"/></svg>';document.body.appendChild(c);window.addEventListener('mousemove',e=>{c.style.transform='translate('+(e.clientX-3)+'px,'+(e.clientY-2)+'px)'},{passive:true});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk();})();`;
async function rec(name,fn,opts={}){
  const dir=path.join(OUT,name);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await ctx.addInitScript(CUR);
  const page=await ctx.newPage();
  if(opts.throttle){const c2=await ctx.newCDPSession(page);await c2.send('Network.enable');await c2.send('Network.emulateNetworkConditions',{offline:false,latency:opts.throttle.latency,downloadThroughput:opts.throttle.dl,uploadThroughput:opts.throttle.ul});}
  const cdp=await ctx.newCDPSession(page);
  let i=0;const ts=[];
  cdp.on('Page.screencastFrame',async f=>{const n=i++;fs.writeFileSync(`${dir}/f${String(n).padStart(4,'0')}.jpg`,Buffer.from(f.data,'base64'));ts.push(f.metadata.timestamp);try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId});}catch(e){}});
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:780,maxHeight:1688,everyNthFrame:1});
  await fn(page);
  await new Promise(r=>setTimeout(r,400));
  await cdp.send('Page.stopScreencast').catch(()=>{});
  fs.writeFileSync(`${dir}/ts.json`,JSON.stringify(ts));
  await ctx.close();
  console.log(name,'frames',i,'span',ts.length?(ts[ts.length-1]-ts[0]).toFixed(2):0);
}
const base='https://roidnet.com/';
await rec('normal',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:25000});
  await p.mouse.move(60,300,{steps:8});
  await p.waitForTimeout(700);
  const cta=p.getByText('تواصل معنا الآن').first();
  if(await cta.count()){const bb=await cta.boundingBox();if(bb){await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2,{steps:20});await p.waitForTimeout(900);}}
  await p.mouse.wheel(0,430); await p.waitForTimeout(1100);
  await p.mouse.move(195,430,{steps:16}); await p.waitForTimeout(700);
});
await rec('scroll',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:25000});
  await p.waitForTimeout(400);
  await p.mouse.wheel(0,820); await p.waitForTimeout(1000);
  await p.mouse.move(150,520,{steps:18}); await p.waitForTimeout(700);
  await p.mouse.wheel(0,760); await p.waitForTimeout(900);
});
await rec('slow',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:45000});
  await p.mouse.move(120,320,{steps:12});
  await p.waitForTimeout(1200);
  await p.mouse.move(195,700,{steps:16}); await p.waitForTimeout(800);
},{throttle:{latency:400,dl:50000,ul:50000}});
await b.close();
