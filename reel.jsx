import React from 'react';
import { display, hero, fontFaceCss, PALETTE, HIGHLIGHT } from './theme';import{AbsoluteFill,Composition,Img,staticFile,useCurrentFrame,useVideoConfig,registerRoot}from'remotion';
const { ink: N, violet: V, cyan: C, coral: K, lemon: Y, paper: PAPER } = PALETTE;
const L='#D9D5CB';
const BG=['#EFECE6','#EFECE6','#EFECE6'];
const A=s=>({position:'absolute',...s});
const cl=x=>Math.max(0,Math.min(1,x));
const eo=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
const over=t=>{const e=eo(t);return e+Math.sin(Math.PI*Math.min(1,t))*0.07*(1-t)};
const PHONE='+90 551 018 54 88';
const BEATS=[
 {d:2.2,in:'slam',bg:PAPER,acc:0,lines:[['ثانية'],['التأخير']],size:96,hero:0,reg:'kinetic'},
 {d:2.8,in:'mir',bg:PAPER,acc:0,lines:[['بموقعك'],['والزبون'],['عم يستنى']],size:66,reg:'iso'},
 {d:2.4,in:'rise',bg:V,acc:0,lines:[['القياس الأول']],size:42,reg:'bento',card:0},
 {d:2.4,in:'side',bg:V,acc:2,lines:[['ثانية زيادة']],size:42,reg:'bento',card:1},
 {d:2.4,in:'drop',bg:V,acc:2,lines:[['شبكة بطيئة']],size:42,reg:'bento',card:2},
 {d:2.4,in:'slam',dark:1,acc:0,lines:[['هاد فرق'],['على الشاشة']],size:76,reg:'kinetic',underline:1},
 {d:3.0,in:'side',bg:PAPER,acc:0,lines:[['تصوير حقيقي']],size:40,reg:'real'},
 {d:2.4,in:'pop',bg:PAPER,acc:0,lines:[['وين بيروح'],['الزبون؟']],size:76,reg:'doodle'},
 {d:2.0,in:'flip',bg:PAPER,acc:0,lines:[['شوف موقعك'],['بعين الزبون']],size:70,reg:'paper'},
 {d:4.6,in:'slam',dark:1,acc:0,lines:[],size:70,reg:'end'}
];
let acc=0;const ST=BEATS.map(b=>{const s=acc;acc+=b.d;return s});
const TRS=[0,1,2,3];
function trIn(i,lt){const p=cl(lt/0.3),q=eo(p);const k=TRS[(i-1)%4];
 if(p>=1)return {style:{}};
 if(k===0)return{style:{transform:`translateX(${(1-q)*100}%)`}};
 if(k===1)return{style:{transform:`scale(${1.5-0.5*q})`,opacity:q}};
 if(k===2)return{style:{transform:`translateY(${(1-q)*100}%)`}};
 return{style:{clipPath:`circle(${150*q}% at 50% 62%)`}}}
function ent(kind,p){const e=eo(p);
 if(kind==='slam')return{opacity:cl(p*4),transform:`scale(${1.8-0.8*e})`};
 if(kind==='mir')return{opacity:cl(p*3),transform:`scaleX(${-1+2*e})`};
 if(kind==='rise')return{transform:`translateY(${(1-e)*115}%)`};
 if(kind==='drop')return{opacity:cl(p*3),transform:`translateY(${(1-over(p))*-100}%)`};
 if(kind==='side')return{opacity:cl(p*2.5),transform:`translateX(${(1-e)*-130}%)`};
 if(kind==='pop')return{transform:`scale(${over(p)})`};
 return{opacity:cl(p*3),transform:`perspective(800px) rotateX(${(1-e)*90}deg)`}}
const ACC=[C,V,K];   // cyan is the accent chip; lemon is demoted to highlight bars
function Chip({c,children}){return <span style={{display:'inline-block',background:ACC[c],color:c===0?N:'#fff',borderRadius:'0.14em',padding:'0 .14em'}}>{children}</span>}
function Line({words,lt,kind,acc,accentWord,useHero}){return <div style={{display:'flex',flexDirection:'row-reverse',justifyContent:'center',flexWrap:'wrap',gap:'0 .2em'}}>
 {words.map((w,j)=>{const dl=0.26+j*0.11+(kind==='mir'?0.45:0);const st=ent(kind,cl((lt-dl)/0.32));const isAcc=j===accentWord;
  return <span key={j} style={{display:'inline-block',overflow:kind==='rise'?'hidden':'visible',verticalAlign:'bottom'}}><span style={{display:'inline-block',...st,...(useHero?{fontFamily:hero(1).fontFamily,fontWeight:hero(1).weight}:{})}}>{isAcc?<Chip c={acc}>{w}</Chip>:w}</span></span>})}</div>}
const OFF={boxShadow:`12px 12px 0 ${N}`};
function Iso({lt}){const sk='skewY(-12deg)';return <div style={{position:'relative',width:420,height:330,marginTop:30}}>
 {[{y:0,w:400,h:96,f:'#fff'},{y:96,w:400,h:96,f:L},{y:192,w:400,h:96,f:'#fff'}].map((p,i)=><div key={i} style={{position:'absolute',left:10,top:p.y,width:p.w,height:p.h,background:p.f,border:`5px solid ${N}`,transform:`${sk} translateX(${i*10}px)`,boxShadow:`10px 10px 0 ${N}`}}/>)}
 <div style={{position:'absolute',left:120,top:60,width:64,height:64,border:`6px solid ${C}`,borderTopColor:'transparent',borderRadius:'50%',transform:`rotate(${(lt*300)%360}deg)`}}/>
 <div style={{position:'absolute',left:40,top:250,fontFamily:display(30).fontFamily,fontWeight:900,fontSize:30,color:N}}>0%</div></div>}
function Bento({lt,card}){const val=['0.23s','1.15s','2.64s'],lab=['بدون تأخير','ثانية مصطنعة','شبكة بطيئة'],col=[C,K,K];
 const H=(i)=>i===card?250:180,GAP=18;
 const yOf=(i)=>{let y=0;for(let k=0;k<i;k++)y+=H(k)+GAP;return y};
 return <div style={{position:'relative',width:460,height:700,marginTop:16}}>
 {[0,1,2].map(i=>{const act=i===card;const r={x:20,y:yOf(i),w:act?420:352,h:H(i)};
  return <div key={i} style={{position:'absolute',left:r.x,top:r.y,width:r.w,height:r.h,background:act?N:'#EFECE6',border:`5px solid ${N}`,boxShadow:`10px 10px 0 ${act?ACC[0]:N}`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4,transition:'none'}}>
   <div style={{...display(act?124:70),lineHeight:1,color:act?'#EFECE6':col[i]}}>{val[i]}</div>
   <div style={{...display(act?32:24),color:act?'rgba(239,236,230,.85)':N}}>{lab[i]}</div></div>})}</div>}
function Doodle({lt}){return <svg width="360" height="300" viewBox="0 0 240 200" style={{overflow:'visible',marginTop:24}}>
 <rect x="26" y="18" width="150" height="120" rx="6" fill="none" stroke={N} strokeWidth="5" strokeDasharray="620" strokeDashoffset={620-620*cl((lt-0.4)/0.7)} transform="rotate(-1)"/>
 <path d="M176 150c34 6 44 30 26 44" fill="none" stroke={K} strokeWidth="11" strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300-300*cl((lt-0.9)/0.6)}/>
 <path d="M186 190l16-6 6 16" fill="none" stroke={K} strokeWidth="11" strokeLinecap="round" strokeDasharray="120" strokeDashoffset={120-120*cl((lt-1.4)/0.3)}/>
 <path d="M40 160h120" stroke={Y} strokeWidth="18" strokeLinecap="butt" strokeDasharray="140" strokeDashoffset={140-140*cl((lt-1.7)/0.4)}/></svg>}
function Gone({lt}){return <svg width="360" height="300" viewBox="0 0 240 200" style={{overflow:'visible',marginTop:22}}>
 <rect x="18" y="20" width="164" height="112" rx="6" fill="none" stroke={N} strokeWidth="5"/>
 <rect x="18" y="20" width="164" height="24" fill={L} stroke={N} strokeWidth="4"/>
 <path d="M26 26l14 12M40 26l-14 12" stroke={N} strokeWidth="4" strokeLinecap="round"/>
 <circle cx="96" cy="112" r="24" fill="none" stroke={N} strokeWidth="4" strokeDasharray="9 8"/>
 <path d="M62 168c5-22 16-32 34-32s29 10 34 32" fill="none" stroke={N} strokeWidth="4" strokeDasharray="9 8"/>
 <path d="M150 148l46 34" stroke={K} strokeWidth="11" strokeLinecap="round" strokeDasharray="70" strokeDashoffset={70-70*cl((lt-0.7)/0.45)}/></svg>}
function PaperBG({lt}){const off='translate(14,14)';return <svg viewBox="0 0 720 1280" style={{position:'absolute',inset:0,width:720,height:1280,overflow:'visible'}}>
 <g transform={off}><polygon points="60,150 330,110 360,470 90,510" fill={Y} stroke={N} strokeWidth="6"/></g>
 <polygon points="60,150 330,110 360,470 90,510" fill={Y} stroke={N} strokeWidth="6"/>
 <g transform={off}><polygon points="392,120 690,150 680,400 380,372" fill={K} stroke={N} strokeWidth="6"/></g>
 <polygon points="392,120 690,150 680,400 380,372" fill={K} stroke={N} strokeWidth="6"/>
 <g transform={off}><polygon points="150,600 610,560 630,940 170,980" fill="#fff" stroke={N} strokeWidth="6"/></g>
 <polygon points="150,600 610,560 630,940 170,980" fill="#fff" stroke={N} strokeWidth="6"/>
 <g transform={off}><polygon points="60,1000 360,960 372,1210 72,1240" fill={V} stroke={N} strokeWidth="6"/></g>
 <polygon points="60,1000 360,960 372,1210 72,1240" fill={V} stroke={N} strokeWidth="6"/>
 <circle cx="600" cy="1080" r="74" fill={C} stroke={N} strokeWidth="6" opacity={cl((lt-0.5)/0.4)}/></svg>}
function Paper({lt}){return <div style={{position:'relative',width:380,height:300,marginTop:26}}>
 <svg width="380" height="300" viewBox="0 0 300 240" style={{position:'absolute',inset:0,overflow:'visible'}}>
  <polygon points="18,30 176,16 190,150 30,168" fill={K} stroke={N} strokeWidth="5" transform="translate(10,10)"/>
  <polygon points="18,30 176,16 190,150 30,168" fill={Y} stroke={N} strokeWidth="5"/>
  <polygon points="150,96 288,78 296,206 160,222" fill={V} stroke={N} strokeWidth="5" transform="translate(10,10)"/>
  <polygon points="150,96 288,78 296,206 160,222" fill="#fff" stroke={N} strokeWidth="5"/>
  <rect x="168" y="126" width="104" height="12" fill={N}/>
  <rect x="168" y="150" width="76" height="12" fill={N}/>
  <rect x="168" y="174" width="92" height="12" fill={L}/></svg></div>}
function Art({name,lt,card}){if(name==='iso')return <Iso lt={lt}/>;if(name==='bento')return <Bento lt={lt} card={card}/>;
 if(name==='doodle')return <Doodle lt={lt}/>;if(name==='gone')return <Gone lt={lt}/>;if(name==='paper')return <Paper lt={lt}/>;return null}
function Beat({i,lt}){const b=BEATS[i],t=trIn(i,lt),push=1+0.05*cl(lt/b.d);
 const bg=b.dark?N:b.bg,fg=b.dark?'#fff':N;
 return <div style={A({inset:0,...t.style,background:bg,color:fg,overflow:'hidden'})}>
  {b.reg==='paper'&&<div style={A({inset:0,transform:`scale(${push})`})}><PaperBG lt={lt}/></div>}
  <div style={A({inset:0,transform:`scale(${push})`,display:'flex',alignItems:'center',justifyContent:'center',paddingBottom:90,zIndex:2})}>
   <div style={{...display(b.size),lineHeight:1.34,textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:16,maxWidth:660}}>
    {b.lines.map((ln,k)=><Line key={k} words={ln} lt={lt} kind={b.in} acc={b.acc} accentWord={k===b.lines.length-1?ln.length-1:-1} useHero={b.hero}/>)}
    {(b.reg==='iso'||b.reg==='bento'||b.reg==='doodle'||b.reg==='gone')&&<Art name={b.reg} lt={lt} card={b.card||0}/>}
    {b.reg==='real'&&<div style={{position:'relative',marginTop:14}}>
     <div style={{width:320,height:690,border:`5px solid ${N}`,background:'#fff',overflow:'hidden',boxShadow:`10px 10px 0 ${N}`}}>
      <Img src={staticFile('assets/images/page-real.png')} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/></div>
     <div style={{position:'absolute',left:-104,top:420,width:186,height:118,border:`4px solid ${C}`,background:'#fff',overflow:'hidden',boxShadow:`8px 8px 0 ${N}`,transform:`scale(${0.9+0.1*cl((lt-0.9)/0.3)})`}}>
      <Img src={staticFile('assets/images/magnify.png')} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div></div>}
    {b.underline&&<div style={{marginTop:6,width:'72%',height:10,background:HIGHLIGHT,transform:`scaleX(${cl((lt-0.5)/0.25)})`}}/>}
    {b.reg==='end'&&<div style={{marginTop:18}}><Img src={staticFile('assets/images/wordmark.webp')} style={{width:120}}/></div>}
   </div></div>
  {i===0&&<svg viewBox="0 0 720 1280" style={{position:'absolute',inset:0,width:720,height:1280,fill:'none',stroke:N,strokeWidth:9,strokeLinecap:'round',opacity:cl((lt-1.7)/0.1)}}>
   {['540,700 470,600 500,510 430,400','540,700 650,630 640,520 740,430','540,700 420,760 360,690 250,720','540,700 640,810 720,780 820,860','540,700 500,840 430,920 440,1060','540,700 600,860 590,980 680,1120'].map((p,j)=>{const prog=cl((lt-1.7-j*0.05)/0.32);return <polyline key={j} points={p} strokeDasharray="900" strokeDashoffset={900-900*prog}/>})}</svg>}
 </div>}
function Film(){const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
 const live=BEATS.map((b,i)=>i).filter(i=>t>=ST[i]-0.31&&t<ST[i]+BEATS[i].d);
 const dk=(t>=17.0&&t<20.6)||t>=35.4;
 const sh=(t>1.7&&t<1.98)?[[-20,14],[18,-16],[-10,8],[0,0]][Math.min(3,Math.floor((t-1.7)/0.07))]:[0,0];
 return <AbsoluteFill style={{overflow:'hidden',background:BG[0]}}>
 <style>{fontFaceCss()}</style>
 <div style={A({inset:0,transform:`translate(${sh[0]}px,${sh[1]}px)`})}>{live.map(i=><Beat key={i} i={i} lt={t-ST[i]}/>)}</div>
 <div style={A({top:0,right:0,height:9,width:`${(t/40)*100}%`,background:V,zIndex:9})}/>
 <div style={A({top:42,left:42,fontFamily:display(30).fontFamily,fontWeight:900,fontSize:30,direction:'ltr',color:dk?'rgba(255,255,255,.45)':'rgba(11,16,32,.35)',zIndex:9})}>RoidNet</div>
 <div dir="ltr" style={A({top:44,right:42,fontFamily:display(20).fontFamily,fontWeight:700,fontSize:20,color:dk?'rgba(255,255,255,.75)':'rgba(11,16,32,.55)',unicodeBidi:'isolate',zIndex:9})}>{PHONE}</div>
 </AbsoluteFill>};
registerRoot(()=> <Composition id="Reel" component={Film} width={720} height={1280} fps={30} durationInFrames={798}/>);
