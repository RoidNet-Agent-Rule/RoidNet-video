import React from 'react';
import { display, hero, fontFaceCss, PALETTE } from './theme';import{AbsoluteFill,Composition,useCurrentFrame,useVideoConfig,registerRoot}from'remotion';
const { ink: N, violet: V, cyan: C, coral: K, lemon: Y, paper: PAPER } = PALETTE;
const A=s=>({position:'absolute',...s});
const cl=x=>Math.max(0,Math.min(1,x));
const eo=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
const PHONE='+90 551 018 54 88';
function BG({v,t}){
 if(v===1)return <AbsoluteFill style={{background:PAPER}}/>;
 if(v===2)return <AbsoluteFill style={{background:PAPER,backgroundImage:`repeating-linear-gradient(90deg, ${'#E3DEF3'} 0 2px, transparent 2px 22px)`}}/>;
 if(v===3)return <AbsoluteFill style={{background:PAPER,backgroundImage:'radial-gradient(#DCD6EC 3px, transparent 3.2px)',backgroundSize:'34px 34px'}}/>;
 if(v===4)return <AbsoluteFill style={{background:PAPER}}><svg width="720" height="1280" style={{position:'absolute',inset:0,opacity:.55}}><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter><rect width="720" height="1280" filter="url(#g)"/></svg></AbsoluteFill>;
 if(v===5)return <AbsoluteFill style={{background:PAPER,overflow:'hidden'}}>{[0,1,2,3,4].map(i=><div key={i} style={A({left:-40,width:800,height:70,top:-90+((i*260)+t*70)%1400,background:'rgba(108,59,255,0.10)',transform:'skewY(-2deg)'})}/>)}</AbsoluteFill>;
 if(v===6)return <AbsoluteFill style={{background:PAPER,overflow:'hidden'}}><div style={A({left:`${-260+((t*260)%1400)}px`,top:-160,width:900,height:1600,background:'radial-gradient(circle at 50% 45%, rgba(255,216,77,0.55), rgba(255,216,77,0.16) 42%, rgba(255,216,77,0) 68%)'})}/></AbsoluteFill>;
 if(v===7)return <AbsoluteFill style={{background:PAPER,backgroundImage:`repeating-linear-gradient(0deg, ${'#D8D3E6'} 0 2px, transparent 2px 46px)`}}/>;
 if(v===8)return <AbsoluteFill style={{background:PAPER,overflow:'hidden'}}><svg viewBox="0 0 720 1280" style={{position:'absolute',inset:0,width:720,height:1280}}><polygon points="0,880 120,850 210,905 330,860 430,915 540,865 650,920 720,880 720,1280 0,1280" fill="#DCD6EC" stroke={N} strokeWidth="4" transform="translate(0,10)"/><polygon points="0,880 120,850 210,905 330,860 430,915 540,865 650,920 720,880 720,1280 0,1280" fill="#F6F3FA" stroke={N} strokeWidth="4"/></svg></AbsoluteFill>;
 if(v===9)return <AbsoluteFill style={{background:'#F7F5FB',overflow:'hidden'}}><div style={A({left:-80,top:700,width:960,height:460,background:'#E2DCF2',border:`5px solid ${N}`,transform:'skewY(-14deg)'})}/><div style={A({left:-80,top:900,width:960,height:460,background:'#CFC6E8',border:`5px solid ${N}`,transform:'skewY(-14deg)'})}/><div style={A({left:-80,top:1100,width:960,height:460,background:'#BFB4DE',border:`5px solid ${N}`,transform:'skewY(-14deg)'})}/></AbsoluteFill>;
 if(v===10)return <AbsoluteFill style={{background:PAPER,overflow:'hidden'}}><div style={A({left:-60,top:-60,width:330,height:1400,background:V,transform:'rotate(-4deg)'})}/></AbsoluteFill>;
 return <AbsoluteFill style={{background:PAPER}}/>}
function Tok({w,t,at,dir,color,chip}){const e=eo(cl((t-at)/0.3));return <span style={{display:'inline-flex',flex:'0 0 auto',padding:'0 .08em',visibility:t<at?'hidden':'visible'}}><span style={{display:'inline-block',opacity:cl((t-at)*5),transform:`translate(${(dir===1?1:dir===2?-1:0)*40*(1-e)}px,${(dir===0?50:0)*(1-e)}px) scale(${1.5-0.5*e})`,color,whiteSpace:'nowrap'}}>{chip?<span style={{background:Y,color:N,borderRadius:'0.12em',padding:'0 .12em'}}>{w}</span>:w}</span></span>}
function Film({v}){const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
 return <AbsoluteFill style={{overflow:'hidden',background:PAPER}}>
 <style>{fontFaceCss()}</style>
 <BG v={v} t={t}/>
 <div style={A({inset:0,display:'flex',alignItems:'center',justifyContent:'center',paddingBottom:80})}>
  <div dir="rtl" lang="ar" style={{...display(86),lineHeight:1.36,textAlign:'center',color:N,display:'flex',flexDirection:'column',alignItems:'center',gap:10}}>
   <div style={{display:'flex',flexDirection:'row-reverse',gap:'0 .18em'}}>
    <Tok w="ثانية" t={t} at={0.15} dir={0} chip/>
    <Tok w="التأخير" t={t} at={0.26} dir={2}/>
   </div>
   <div style={{display:'flex',flexDirection:'row-reverse',gap:'0 .18em'}}><Tok w="بموقعك" t={t} at={0.40} dir={1}/></div>
  </div></div>
 <div style={A({top:0,right:0,height:8,width:`${(t/8)*100}%`,background:V})}/>
 <div style={A({top:42,left:42,...display(30),direction:'ltr',color:'rgba(11,16,32,.35)'})}>RoidNet</div>
 <div dir="ltr" style={A({top:44,right:42,fontFamily:display(20).fontFamily,fontWeight:700,fontSize:20,color:'rgba(11,16,32,.55)',unicodeBidi:'isolate'})}>{PHONE}</div>
 </AbsoluteFill>};
registerRoot(()=> <Composition id="Var" component={Film} width={720} height={1280} fps={30} durationInFrames={240}/>);
