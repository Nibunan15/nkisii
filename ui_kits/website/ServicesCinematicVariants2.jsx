(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const SV=window.NK_SV,N=SV.length,W=1280,H=800;
const TAG='Bringing the best version of the organization & individuals';
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'#000',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const pad2=i=>String(i+1).padStart(2,'0');
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.08;q.y+=(q.ty-q.y)*.08;return [q,{onPointerMove:on,onPointerLeave:off}];}
/* scene clock: each service is a shot of SHOT ms; hover holds; click jumps */
function useShots(SHOT){const t=useT();const c=React.useRef({lt:0,last:0,hold:false});const q=c.current;const dt=Math.min(80,t-q.last);q.last=t;if(!q.hold)q.lt+=dt;const idx=Math.floor(q.lt/SHOT)%N,st=q.lt%SHOT;
return {t,idx,st,hold:v=>{q.hold=v},go:i=>{q.lt=i*SHOT+1}};}
const GRAIN="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const Grain=({t,o=.09})=><div style={{position:'absolute',inset:-80,backgroundImage:GRAIN,backgroundPosition:`${Math.floor(t/50)*37%160}px ${Math.floor(t/50)*71%160}px`,opacity:o,mixBlendMode:'overlay',pointerEvents:'none',zIndex:40}}></div>;
const Vignette=()=><div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 75% 70% at 50% 50%,transparent 55%,rgba(0,0,0,.75))',pointerEvents:'none',zIndex:39}}></div>;
const Bars=({h=72})=><><div style={{position:'absolute',left:0,right:0,top:0,height:h,background:'#000',zIndex:41}}></div><div style={{position:'absolute',left:0,right:0,bottom:0,height:h,background:'#000',zIndex:41}}></div></>;
const Img=({src,style})=><img src={src} alt="" draggable="false" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',...style}}/>;
const Dots=({idx,go})=><div style={{display:'flex',gap:8}}>{SV.map((v,i)=><button key={i} onClick={()=>go(i)} title={v.t} style={{all:'unset',cursor:'pointer',width:i===idx?40:14,height:3,background:i===idx?'var(--teal-400)':'rgba(255,255,255,.3)',transition:'width .5s'}}></button>)}</div>;

/* 3a - Trailer: letterbox, push-in, flash cuts, expanding title cards, light leak, grain */
function C3Trailer(){const SHOT=4200;const {t,idx,st,hold,go}=useShots(SHOT);const [m,ph]=usePtr();const v=SV[idx];const flash=st<160?1-st/160:0;const push=st/SHOT;const tIn=eo((st-250)/900),tOut=1-eio((st-SHOT+500)/400);const shake=st<300?(1-st/300)*4:0;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={sec}>
<div style={{position:'absolute',inset:-30,transform:`translate(${Math.sin(t/37)*shake+m.x*-12}px,${Math.cos(t/41)*shake+m.y*-8}px) scale(${1.04+push*.12})`}}><Img src={v.img} style={{filter:'brightness(.5) contrast(1.15) saturate(.85)'}}/></div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(0deg,rgba(0,0,0,.75),transparent 55%),linear-gradient(90deg,rgba(4,25,26,.6),transparent 60%)'}}></div>
<div style={{position:'absolute',top:-200,bottom:-200,width:500,left:-500+push*1900,background:'linear-gradient(90deg,transparent,rgba(105,231,231,.16),rgba(255,220,170,.10),transparent)',transform:'rotate(18deg)',mixBlendMode:'screen'}}></div>
<div style={{position:'absolute',left:0,right:0,top:250,display:'flex',flexDirection:'column',alignItems:'center',gap:22,textAlign:'center',opacity:tIn*tOut,zIndex:5}}>
<span style={{font:'700 14px var(--font-mono)',letterSpacing:`${.2+tIn*.3}em`,color:'var(--teal-300)',whiteSpace:'nowrap'}}>{pad2(idx)} - {v.k.toUpperCase()}</span>
<span style={{font:`800 ${Math.min(84,Math.round(1700/v.t.length))}px/1 var(--font-display, serif)`,letterSpacing:`${-.02+(1-tIn)*.12+push*.02}em`,textTransform:'uppercase',color:'#fff',whiteSpace:'nowrap',filter:`blur(${(1-tIn)*8}px)`,textShadow:'0 0 40px rgba(0,0,0,.5)'}}>{v.t}</span>
<p style={{margin:0,maxWidth:640,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'rgba(255,255,255,.82)',opacity:eo((st-900)/700)}}>{v.d}</p></div>
<div style={{position:'absolute',inset:0,background:'#EAFCFC',opacity:flash*.85,zIndex:30}}></div>
<Grain t={t}/><Vignette/><Bars/>
<div style={{position:'absolute',left:96,top:22,zIndex:42,display:'flex',gap:16,alignItems:'baseline'}}><span style={{...eb,fontSize:12,whiteSpace:'nowrap'}}>Our Services</span><span style={{font:'500 12px var(--font-sans)',color:'rgba(255,255,255,.5)',whiteSpace:'nowrap'}}>{TAG}</span></div>
<div style={{position:'absolute',left:96,right:96,bottom:20,zIndex:42,display:'flex',justifyContent:'space-between',alignItems:'center'}}><Dots idx={idx} go={go}/><Button size="sm">Enquire now</Button></div>
</section>;}

/* 3b - Rack focus: focus pulls from the giant foreground title to the scene behind */
function C3Rack(){const SHOT=4600;const {t,idx,st,hold,go}=useShots(SHOT);const [m,ph]=usePtr();const v=SV[idx];const pull=eio((st-1300)/900);const out=eio((st-SHOT+600)/600);const inn=eo(st/700);
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:1000}}>
<div style={{position:'absolute',inset:-40,transform:`translate(${m.x*-10}px,${m.y*-6}px) scale(${1.06+st/SHOT*.06})`,opacity:inn*(1-out)}}><Img src={v.img} style={{filter:`blur(${(1-pull)*14+out*10}px) brightness(${.35+pull*.25})`}}/></div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.2) 70%)'}}></div>
<div style={{position:'absolute',left:-40,right:-40,top:170,textAlign:'center',font:`800 ${Math.min(200,Math.round(2000/v.t.split(' ')[0].length))}px/0.9 var(--font-display, serif)`,letterSpacing:'-.04em',textTransform:'uppercase',color:'transparent',WebkitTextStroke:'2px rgba(140,237,237,.85)',whiteSpace:'nowrap',transform:`translate(${m.x*30}px,${m.y*14}px) translateZ(${120+pull*200}px)`,filter:`blur(${pull*16}px)`,opacity:inn*(1-pull*.75)*(1-out)}}>{v.t.split(' ')[0]}</div>
<div style={{position:'absolute',left:96,bottom:150,width:600,display:'flex',flexDirection:'column',gap:14,opacity:pull*(1-out),filter:`blur(${(1-pull)*6}px)`,transform:`translateY(${(1-pull)*20}px)`}}>
<span style={{font:'700 13px var(--font-mono)',letterSpacing:'.12em',color:'var(--teal-300)',whiteSpace:'nowrap'}}>{pad2(idx)} / {pad2(N-1)} · {v.k.toUpperCase()}</span>
<span style={{font:'700 58px/1.02 var(--font-display, serif)',color:'#fff'}}>{v.t}</span>
<p style={{margin:0,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'rgba(255,255,255,.82)'}}>{v.d}</p></div>
<div style={{position:'absolute',right:96,bottom:150,display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6,font:'600 11px var(--font-mono)',color:'rgba(255,255,255,.55)',letterSpacing:'.1em'}}><span>FOCUS</span><div style={{width:140,height:2,background:'rgba(255,255,255,.2)'}}><div style={{width:pull*100+'%',height:'100%',background:'var(--teal-400)'}}></div></div><span>{(0.8+pull*7.2).toFixed(1)} m</span></div>
<Grain t={t} o={.07}/><Vignette/>
<div style={{position:'absolute',left:96,right:96,top:56,zIndex:42,display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}><div style={{display:'flex',flexDirection:'column',gap:8}}><span style={{...eb,whiteSpace:'nowrap'}}>{TAG}</span><span style={{font:'700 28px var(--font-display, serif)',color:'#fff'}}>Our Services</span></div><Button>Enquire now</Button></div>
<div style={{position:'absolute',left:96,bottom:64,zIndex:42}}><Dots idx={idx} go={go}/></div>
</section>;}

/* 3c - Anamorphic flare: a lens streak sweeps the dark stage and lights each card; RGB-split titles settle */
function C3Flare(){const SHOT=3800;const {t,idx,st,hold,go}=useShots(SHOT);const [m,ph]=usePtr();const v=SV[idx];const sw=eio((st-100)/1100);const fx=-300+sw*1900;const lit=eo((st-500)/800);const ca=(1-eo((st-500)/900))*14;const out=eio((st-SHOT+450)/450);
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'#030809',perspective:1400}}>
<div style={{position:'absolute',left:560,top:150,width:620,height:440,transformStyle:'preserve-3d',transform:`rotateY(${-14+m.x*8+(1-lit)*-20}deg) rotateX(${4+m.y*-5}deg) translateZ(${(1-lit)*-200}px)`,opacity:1-out}}>
<div style={{position:'absolute',inset:0,overflow:'hidden',border:'1px solid rgba(68,224,226,.4)',boxShadow:`0 40px 100px rgba(0,0,0,.8),0 0 ${80*lit}px rgba(68,224,226,.2)`}}><Img src={v.img} style={{filter:`brightness(${.15+lit*.7}) saturate(${.4+lit*.6})`,transform:`scale(${1.1-lit*.06})`}}/>
<div style={{position:'absolute',inset:0,background:`radial-gradient(circle 420px at ${clamp((fx-560)/620,0,1)*100}% 50%,rgba(140,237,237,.25),transparent 70%)`,mixBlendMode:'screen'}}></div></div></div>
<div style={{position:'absolute',left:0,right:0,top:368,height:6,background:`radial-gradient(ellipse 260px 3px at ${fx}px 50%,#fff,rgba(105,231,231,.9) 30%,rgba(68,224,226,.25) 70%,transparent)`,filter:'blur(1px)',opacity:sw<1?1:0,zIndex:20,mixBlendMode:'screen'}}></div>
<div style={{position:'absolute',left:fx-90,top:280,width:180,height:180,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(255,255,255,.9),rgba(140,237,237,.35) 40%,transparent)',opacity:sw<1?1:0,zIndex:21,mixBlendMode:'screen'}}></div>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:470,display:'flex',flexDirection:'column',justifyContent:'center',gap:20,zIndex:25}}>
<div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:20}}><span style={{...eb,whiteSpace:'nowrap'}}>{TAG}</span><span style={{font:'var(--text-display)',fontSize:48,color:'#fff'}}>Our Services</span></div>
<div style={{opacity:lit*(1-out),display:'flex',flexDirection:'column',gap:12}}>
<span style={{font:'700 13px var(--font-mono)',letterSpacing:'.12em',color:'var(--teal-300)'}}>{pad2(idx)} · {v.k.toUpperCase()}</span>
<span style={{font:'700 44px/1.05 var(--font-display, serif)',color:'#fff',textShadow:`${ca}px 0 rgba(255,60,80,.7),${-ca}px 0 rgba(60,230,255,.7)`}}>{v.t}</span>
<p style={{margin:0,font:'var(--text-body)',fontSize:17,lineHeight:1.55,color:'rgba(255,255,255,.78)'}}>{v.d}</p></div>
<div style={{marginTop:16,display:'flex',gap:20,alignItems:'center'}}><Button size="lg">Enquire now</Button><Dots idx={idx} go={go}/></div></div>
<Grain t={t} o={.06}/><Vignette/>
</section>;}

/* 3d - Credits crawl: services roll up a tilted 3D plane like film credits; backdrop crossfades */
function C3Crawl(){const t=useT();const c=React.useRef({y:0,last:0,hold:false});const q=c.current;const dt=Math.min(80,t-q.last);q.last=t;if(!q.hold)q.y+=dt*.045;const ROW=190,LEN=ROW*N;const y=q.y%LEN;const [m,ph]=usePtr();
const fpos=y/ROW;const idx=Math.round(fpos)%N;
return <section {...ph} style={{...sec,perspective:900,perspectiveOrigin:'50% 30%'}}>
{SV.map((v,i)=>{let d=Math.abs(((i-fpos)%N+N*1.5)%N-N/2);return <div key={i} style={{position:'absolute',inset:0,opacity:clamp(1-d)*.55}}><Img src={v.img} style={{filter:'brightness(.45) saturate(.7) blur(2px)',transform:`scale(${1.08})`}}/></div>})}
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#000 0%,rgba(0,0,0,.2) 40%,rgba(0,0,0,.55) 100%)'}}></div>
<div onMouseEnter={()=>{q.hold=true}} onMouseLeave={()=>{q.hold=false}} style={{position:'absolute',left:'50%',top:210,width:1200,marginLeft:-600,height:900,transformOrigin:'50% 0',transform:`rotateX(${38+m.y*-6}deg) rotateZ(${m.x*-2}deg)`,WebkitMaskImage:'linear-gradient(to bottom,transparent 0%,#000 22%,#000 70%,transparent)',maskImage:'linear-gradient(to bottom,transparent 0%,#000 22%,#000 70%,transparent)'}}>
{[...SV,...SV,...SV].map((v,j)=>{const i=j%N;const yy=j*ROW-y-LEN+260;if(yy<-ROW||yy>900)return null;const on=Math.abs(yy-260)<ROW/2;
return <button key={j} onClick={()=>{q.y=i*ROW+LEN}} style={{all:'unset',cursor:'pointer',position:'absolute',left:0,width:'100%',top:yy,height:ROW,boxSizing:'border-box',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,textAlign:'center'}}>
<span style={{font:'700 14px var(--font-mono)',letterSpacing:'.24em',whiteSpace:'nowrap',color:on?'var(--teal-300)':'rgba(255,255,255,.45)'}}>{pad2(i)} · {v.k.toUpperCase()}</span>
<span style={{font:'800 52px/1 var(--font-display, serif)',textTransform:'uppercase',letterSpacing:'-.01em',color:on?'#fff':'rgba(255,255,255,.55)',textShadow:on?'0 0 30px rgba(68,224,226,.45)':'none',whiteSpace:'nowrap'}}>{v.t}</span>
<span style={{font:'500 18px/1.4 var(--font-sans)',color:'rgba(255,255,255,.7)',maxWidth:700,opacity:on?1:.35}}>{v.d}</span></button>})}
</div>
<Grain t={t} o={.07}/><Vignette/>
<div style={{position:'absolute',left:0,right:0,top:0,height:200,paddingTop:52,boxSizing:'border-box',zIndex:42,display:'flex',flexDirection:'column',alignItems:'center',gap:10,background:'linear-gradient(#000 55%,transparent)'}}><span style={{...eb,whiteSpace:'nowrap'}}>{TAG}</span><span style={{font:'var(--text-display)',fontSize:44,lineHeight:1.1,color:'#fff',whiteSpace:'nowrap'}}>Our Services</span></div>
<div style={{position:'absolute',left:96,right:96,bottom:40,zIndex:42,display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{font:'500 13px var(--font-sans)',color:'rgba(255,255,255,.55)',whiteSpace:'nowrap'}}>Hover to pause · click a title</span><Button>Enquire now</Button></div>
</section>;}

window.SERVICES_CINEMATIC_VARIANTS_R2=[['3a','Trailer',C3Trailer,'Movie-trailer cut: letterbox bars, film grain, slow push-in, camera-shake flash cuts and title cards whose tracking tightens into focus, with a light leak sweeping each shot.'],['3b','Rack focus',C3Rack,'A camera focus pull: a giant outlined word sits sharp in the foreground, then focus racks to the scene behind as the service details resolve.'],['3c','Anamorphic flare',C3Flare,'A dark stage - a horizontal lens flare streaks across and lights each service card in 3D; the title lands with an RGB-split that settles.'],['3d','Credits crawl',C3Crawl,'Services roll up a tilted 3D plane like film credits while backdrops crossfade behind. Hover pauses; click a title.']];
})();
