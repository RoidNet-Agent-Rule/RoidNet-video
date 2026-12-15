// HISTORICAL TOOL - kept for the record.
// Restored on the owner's instruction, 15 Dec 2026, after his audit of the repository.
// The old engine is out of active production logic; these files are kept as history.
// Do not copy them as a starting point. Active creative instruction: media-os/CREATIVE/V21-POLICY.md

import {chromium} from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
// Where the recordings land. Pass a directory as the first argument, or set CLIP_OUT.
// Defaults to the repo's own assets/clips, so a run never writes outside the project.
const OUT = path.resolve(process.argv[2] || process.env.CLIP_OUT || 'assets/clips');
fs.mkdirSync(OUT, {recursive: true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars']});
const CUR=`(()=>{const mk=()=>{if(!document.body)return;const c=document.createElement('div');c.style.cssText='position:fixed;left:0;top:0;width:30px;height:30px;z-index:2147483647;pointer-events:none;will-change:transform';c.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5.2 2.4l13.4 7.9-6.1 1.5-2.6 6.4z" fill="#fff" stroke="#0B1020" stroke-width="1.5" stroke-linejoin="round"/></svg>';document.body.appendChild(c);window.addEventListener('mousemove',e=>{c.style.transform='translate('+(e.clientX-3)+'px,'+(e.clientY-2)+'px)'},{passive:true});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk();})();`;
async function rec(name,fn,opts={}){
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,recordVideo:{dir:OUT,size:{width:780,height:1688}}});
  await ctx.addInitScript(CUR);
  const page=await ctx.newPage();
  if(opts.throttle){const cdp=await ctx.newCDPSession(page);await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:opts.throttle.latency,downloadThroughput:opts.throttle.dl,uploadThroughput:opts.throttle.ul});}
  await fn(page);
  const v=page.video();
  await ctx.close();
  console.log(name, await v.path());
}
const base='https://roidnet.com/';
await rec('normal',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:25000});
  await p.mouse.move(60,300,{steps:8});
  await p.waitForTimeout(700);
  await p.mouse.move(195,690,{steps:18});
  await p.waitForTimeout(500);
  const cta=p.getByText('تواصل معنا الآن').first();
  if(await cta.count()){const bb=await cta.boundingBox();if(bb){await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2,{steps:14});await p.waitForTimeout(700);}}
  await p.mouse.wheel(0,420); await p.waitForTimeout(900);
  await p.mouse.move(195,420,{steps:12}); await p.waitForTimeout(600);
});
await rec('scroll',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:25000});
  await p.waitForTimeout(500);
  await p.mouse.wheel(0,760); await p.waitForTimeout(900);
  await p.mouse.move(140,500,{steps:14}); await p.waitForTimeout(700);
  await p.mouse.wheel(0,700); await p.waitForTimeout(800);
});
await rec('slow',async p=>{
  await p.goto(base,{waitUntil:'load',timeout:40000});
  await p.mouse.move(120,300,{steps:10});
  await p.waitForTimeout(900);
  await p.mouse.move(195,700,{steps:16}); await p.waitForTimeout(700);
},{throttle:{latency:400,dl:50000,ul:50000}});
await b.close();
