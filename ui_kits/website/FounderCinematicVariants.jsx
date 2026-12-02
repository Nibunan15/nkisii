(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const W=1280,H=800;
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eback=x=>{x=clamp(x);const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};
const QUOTE='“Clarity in thinking creates excellence in execution.”';
const BIO='Internationally certified trainer in Design & Facilitation of Experiential Learning (IIPE, Canada), certified “GOAL” facilitator and Tamil Nadu Startup Award 2023 title winner - he has trained 12,000+ individuals.';
const CRED=['IIPE, Canada','GOAL facilitator','MBA · KBS','PSG Tech alumnus','TN Startup Award 2023'];
const NAME='Ajith Selvaraju';
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.08;q.y+=(q.ty-q.y)*.08;return [q,{onPointerMove:on,onPointerLeave:off}];}
/* plays once, then holds the final frame; Replay restarts */
function useIntro(){const t=useT();const [k,setK]=React.useState(0);const s=React.useRef(0);return [t-s.current,()=>{s.current=t;setK(k+1)}];}
const Photo=({style,clip})=><div style={{position:'absolute',inset:0,background:'#1A2A2C',overflow:'hidden',clipPath:clip,...style}}><image-slot id="founder-photo" shape="rect" fit="cover" placeholder="Drop Ajith's photo here"></image-slot></div>;
const Replay=({on})=><button onClick={on} style={{all:'unset',cursor:'pointer',position:'absolute',right:32,bottom:24,zIndex:60,font:'var(--text-label)',color:'var(--fg-3)'}}>↻ Replay</button>;
const Ctas=()=><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Button size="lg">Read founder's profile</Button><Button size="lg" variant="secondary">Work with Ajith</Button></div>;
const rise=(lt,at,d=800)=>{const e=eo((lt-at)/d);return {opacity:e,transform:`translateY(${(1-e)*18}px)`}};
/* shared right-hand copy, staged in by start time s */
function Copy({lt,s,nameFx}){return <div style={{position:'absolute',left:690,top:0,bottom:0,width:500,display:'flex',flexDirection:'column',justifyContent:'center',gap:22,zIndex:20}}>
<span style={{...eb,...rise(lt,s)}}>About the founder</span>
{nameFx}
<span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',...rise(lt,s+700)}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<blockquote style={{margin:0,paddingLeft:20,borderLeft:'2px solid var(--teal-400)',font:'var(--text-h3)',fontSize:24,lineHeight:1.35,color:'var(--fg-1)',textWrap:'balance',...rise(lt,s+1000)}}>{QUOTE}</blockquote>
<p style={{margin:0,font:'var(--text-body)',fontSize:16.5,lineHeight:1.6,color:'var(--fg-2)',textWrap:'pretty',...rise(lt,s+1250)}}>{BIO}</p>
<div style={rise(lt,s+1500)}><Ctas/></div></div>;}
const NameLetters=({lt,s,fx})=><h2 aria-label={NAME} style={{margin:0,font:'var(--text-display)',fontSize:64,lineHeight:1,letterSpacing:'var(--ls-display)',color:'var(--fg-1)',display:'flex',flexWrap:'wrap',perspective:600}}>{NAME.split('').map((c,i)=><span key={i} aria-hidden="true" style={{display:'inline-block',whiteSpace:'pre',...fx(eo((lt-s-i*45)/700),i)}}>{c}</span>)}</h2>;
const PX=150,PY=120,PW=440,PH=560;

/* 4a - Spotlight: dark stage, a beam searches, finds him, the frame turns to face you */
function F4Spot(){const [lt,replay]=useIntro();const [m,ph]=usePtr();const find=eio((lt-300)/1700);const bx=-260+find*(PX+PW/2+260)+Math.sin(lt/700)*40*(1-find);const lit=eo((lt-1700)/900);const turn=eo((lt-1500)/1600);
return <section {...ph} style={{...sec,background:'#040909'}}>
<div style={{position:'absolute',left:bx-360,top:-120,width:720,height:980,background:'conic-gradient(from 168deg at 50% 0%,transparent 0deg,rgba(186,244,244,.10) 10deg,rgba(186,244,244,.16) 12deg,rgba(186,244,244,.10) 14deg,transparent 24deg)',pointerEvents:'none',zIndex:5}}></div>
<div style={{position:'absolute',left:bx-260,top:PY+PH-30,width:520,height:90,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(186,244,244,.22),transparent)',zIndex:1}}></div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,perspective:1400}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateY(${(1-turn)*-48+m.x*8}deg) rotateX(${m.y*-5}deg)`}}>
<div style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:'translateZ(-40px) translate(22px,22px)',opacity:.5*lit}}></div>
<Photo style={{border:'1px solid var(--border-1)',filter:`brightness(${.12+lit*.88}) grayscale(${1-lit})`}}/>
<div style={{position:'absolute',inset:0,background:`radial-gradient(circle 320px at ${clamp((bx-PX)/PW,0,1)*100}% 30%,rgba(255,255,255,${.18*(1-lit*.6)}),transparent 70%)`,mixBlendMode:'screen',pointerEvents:'none'}}></div>
{CRED.slice(0,3).map((c,i)=>{const e=eback((lt-2600-i*220)/700);return <span key={c} style={{position:'absolute',...[{left:-36,top:70},{right:-44,top:230},{left:-20,bottom:70}][i],padding:'10px 14px',background:i===1?'var(--teal-400)':'rgba(7,14,15,.92)',border:'1px solid var(--teal-400)',color:i===1?'#04191A':'var(--fg-1)',font:'700 13px var(--font-sans)',whiteSpace:'nowrap',transform:`translateZ(${70+i*20}px) scale(${e})`,opacity:clamp(e*2)}}>{c}</span>})}
</div></div>
<Copy lt={lt} s={1900} nameFx={<NameLetters lt={lt} s={2000} fx={(e)=>({opacity:e,transform:`translateY(${(1-e)*40}px)`,filter:`blur(${(1-e)*6}px)`,textShadow:`0 0 ${(1-e)*30}px rgba(186,244,244,.8)`})}/>}/>
<Replay on={replay}/></section>;}

/* 4b - Aperture: a 3D camera iris opens on the portrait; name letters drop in on X */
const BL=8;
function F4Iris(){const [lt,replay]=useIntro();const [m,ph]=usePtr();const op=eio((lt-500)/1500);const push=eo((lt-300)/2600);const ring=eo(lt/700);
const R=Math.hypot(PW,PH)*.75;
return <section {...ph} style={{...sec,perspective:1300}}>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,transformStyle:'preserve-3d',transform:`translateZ(${(1-push)*-500}px) rotateY(${m.x*8}deg) rotateX(${m.y*-5}deg)`}}>
<Photo style={{transform:`scale(${1.25-push*.25})`}}/>
<div style={{position:'absolute',inset:0,overflow:'hidden'}}>{Array.from({length:BL},(_,i)=>{const a=i*360/BL;return <div key={i} style={{position:'absolute',left:'50%',top:'50%',width:R,height:R,marginLeft:0,marginTop:-R,transformOrigin:'0 100%',transform:`rotate(${a+op*40}deg) translate(${op*R*.9}px,${-op*R*.2}px)`,background:`linear-gradient(${120+i*8}deg,#0B1617,#16292B)`,borderLeft:'1px solid rgba(68,224,226,.25)'}}></div>})}</div>
<div style={{position:'absolute',inset:-18,border:'1px solid rgba(68,224,226,.5)',transform:`translateZ(30px) scale(${.9+ring*.1})`,opacity:ring}}></div>
{[0,1,2,3].map(i=><span key={i} style={{position:'absolute',...[{left:-18,top:-18},{right:-18,top:-18},{left:-18,bottom:-18},{right:-18,bottom:-18}][i],width:28,height:28,borderColor:'var(--teal-400)',borderStyle:'solid',borderWidth:[ '2px 0 0 2px','2px 2px 0 0','0 0 2px 2px','0 2px 2px 0'][i],transform:'translateZ(50px)',opacity:ring}}></span>)}
<span style={{position:'absolute',left:0,top:-46,font:'600 12px var(--font-mono)',letterSpacing:'.14em',color:'var(--fg-accent)',opacity:ring,whiteSpace:'nowrap'}}>● REC · F/{(16-op*14.6).toFixed(1)}</span>
</div>
<Copy lt={lt} s={1500} nameFx={<NameLetters lt={lt} s={1600} fx={(e,i)=>({opacity:clamp(e*1.5),transformOrigin:'50% 0',transform:`rotateX(${(1-e)*-100}deg) translateZ(${(1-e)*40}px)`,color:i<5?'var(--teal-400)':undefined})}/>}/>
<Replay on={replay}/></section>;}

/* 4c - Shard assembly: the portrait is rebuilt from 3D shards, then a light sweep seals it */
const SC=5,SR=6;
const SHARDS=Array.from({length:SC*SR},(_,i)=>({c:i%SC,r:Math.floor(i/SC),x:(rnd(i,1)-.5)*1100,y:(rnd(i,2)-.5)*800,z:400+rnd(i,3)*900,rx:(rnd(i,4)-.5)*360,ry:(rnd(i,5)-.5)*360,d:rnd(i,6)*700}));
function F4Shards(){const [lt,replay]=useIntro();const [m,ph]=usePtr();const sw=clamp((lt-2500)/1100);const done=eo((lt-2300)/600);const cw=PW/SC,ch=PH/SR;
return <section {...ph} style={{...sec,background:'radial-gradient(ellipse 40% 60% at 28% 50%,#0E2729,var(--ink-950) 70%)'}}>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,perspective:1400}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateY(${-10+m.x*10}deg) rotateX(${m.y*-6}deg)`}}>
<div style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:'translateZ(-40px) translate(-22px,22px)',opacity:.5*done}}></div>
{SHARDS.map((s,i)=>{const k=1-eo((lt-200-s.d)/1500);return <div key={i} style={{position:'absolute',left:s.c*cw,top:s.r*ch,width:cw,height:ch,overflow:'hidden',transform:`translate3d(${s.x*k}px,${s.y*k}px,${s.z*k}px) rotateX(${s.rx*k}deg) rotateY(${s.ry*k}deg)`,opacity:clamp(1.4-k*1.4),boxShadow:k>.02?'inset 0 0 0 1px rgba(68,224,226,.6)':'none'}}><div style={{position:'absolute',left:-s.c*cw,top:-s.r*ch,width:PW,height:PH}}><Photo/></div></div>})}
<div style={{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(115deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%)',backgroundSize:'300% 100%',backgroundPosition:`${100-sw*100}% 0`,opacity:sw>0&&sw<1?1:0,transform:'translateZ(2px)'}}></div>
<div style={{position:'absolute',left:-24,bottom:34,padding:'16px 18px',background:'rgba(7,14,15,.92)',border:'1px solid var(--border-1)',transform:`translateZ(70px) translateX(${(1-done)*-40}px)`,opacity:done,display:'flex',flexDirection:'column',gap:4}}><span style={{font:'700 28px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>12,000+</span><span style={{font:'600 13px var(--font-sans)',color:'var(--fg-2)'}}>individuals trained</span></div>
</div></div>
<Copy lt={lt} s={2200} nameFx={<h2 style={{margin:0,font:'var(--text-display)',fontSize:64,lineHeight:1,letterSpacing:'var(--ls-display)',display:'flex',flexDirection:'column'}}>{NAME.split(' ').map((w,i)=>{const e=eo((lt-2300-i*200)/900);return <span key={w} style={{overflow:'hidden',display:'block',paddingBottom:'.05em'}}><span style={{display:'block',color:i?'var(--fg-1)':'var(--teal-400)',transform:`translateY(${(1-e)*105}%)`}}>{w}</span></span>})}</h2>}/>
<Replay on={replay}/></section>;}

/* 4d - Film reel: a 3D film strip rolls past his credentials and stops on the portrait */
const FR=['Experiential Learning','GOAL facilitator','MBA · Finance & Marketing','PSG Tech alumnus','TN Startup Award 2023'];
function F4Reel(){const [lt,replay]=useIntro();const [m,ph]=usePtr();const FW=300,FH=380,GAP=36,STEP=FW+GAP;const roll=eio((lt-200)/2600);const n=FR.length;const x=-(1-roll)*n*STEP;const grow=eo((lt-2700)/900);const flick=lt<2800?(Math.sin(lt/23)>.6?.12:0):0;
return <section {...ph} style={{...sec,perspective:1200}}>
<div style={{position:'absolute',left:PX+PW/2,top:PY+PH/2,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateY(${18*(1-grow)+m.x*8}deg) rotateX(${8*(1-grow)+m.y*-5}deg)`}}>
<div style={{position:'absolute',left:-FW/2-24+x-n*STEP,top:-FH/2-44,width:(n+1)*STEP+48,height:FH+88,background:'#0B1314',borderTop:'1px solid #1E3236',borderBottom:'1px solid #1E3236',opacity:1-grow,backgroundImage:'linear-gradient(90deg,rgba(234,252,252,.16) 0 14px,transparent 14px)',backgroundSize:'30px 12px',backgroundRepeat:'repeat-x',backgroundPosition:'0 14px'}}><div style={{position:'absolute',left:0,right:0,bottom:14,height:12,backgroundImage:'linear-gradient(90deg,rgba(234,252,252,.16) 0 14px,transparent 14px)',backgroundSize:'30px 12px'}}></div></div>
{FR.map((f,i)=>{const fx=x+(i-n)*STEP;const a=Math.abs(fx)/STEP;return <div key={f} style={{position:'absolute',left:-FW/2+fx,top:-FH/2,width:FW,height:FH,boxSizing:'border-box',padding:28,display:'flex',flexDirection:'column',justifyContent:'space-between',background:'#132022',border:'1px solid rgba(68,224,226,.3)',opacity:(1-grow)*clamp(1.6-a*.35),transform:`translateZ(${-a*40}px)`}}><span style={{font:'700 13px var(--font-mono)',color:'var(--fg-accent)'}}>0{i+1}</span><span style={{font:'700 30px/1.1 var(--font-display, serif)',color:'var(--fg-1)'}}>{f}</span></div>})}
<div style={{position:'absolute',left:-FW/2+x,top:-FH/2,width:FW,height:FH,transform:`translate(${-(PW-FW)/2*grow}px,${-(PH-FH)/2*grow}px)`,transformOrigin:'0 0'}}><div style={{position:'absolute',left:0,top:0,width:FW+(PW-FW)*grow,height:FH+(PH-FH)*grow,border:'1px solid '+(grow>.5?'var(--border-1)':'rgba(68,224,226,.3)')}}><Photo style={{filter:`sepia(${(1-grow)*.6}) brightness(${1-flick})`}}/></div></div>
</div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,pointerEvents:'none',border:'1px solid var(--teal-400)',transform:'translate(22px,22px)',opacity:grow*.5}}></div>
<div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 70% 70% at 50% 50%,transparent 55%,rgba(0,0,0,.7))',pointerEvents:'none',opacity:1-grow*.6}}></div>
<Copy lt={lt} s={2700} nameFx={<NameLetters lt={lt} s={2800} fx={(e)=>({opacity:e,transform:`translateX(${(1-e)*-30}px) skewX(${(1-e)*-20}deg)`})}/>}/>
<Replay on={replay}/></section>;}

window.FOUNDER_CINEMATIC_VARIANTS=[['4a','Spotlight',F4Spot,'Dark stage - a spotlight beam searches and finds him; the portrait turns in 3D to face you as colour floods in, credentials pop forward and the name glows into focus.'],['4b','Aperture',F4Iris,'A 3D camera iris opens on the portrait with a push-in and REC viewfinder; name letters flip down into place.'],['4c','Shard assembly',F4Shards,'The portrait rebuilds from 30 shards flying in from 3D space, a light sweep seals it, and “12,000+ trained” slides out in depth.'],['4d','Film reel',F4Reel,'A 35mm film strip rolls past his credentials and stops on the portrait frame, which expands into the final layout.']];
})();
