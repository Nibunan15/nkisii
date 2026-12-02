(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const W=1280,H=800;
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'#030809',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eback=x=>{x=clamp(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};
const NAME='Ajith Selvaraju',QW=['Clarity','in','thinking','creates','excellence','in','execution.'];
const BIO='Internationally certified trainer in Design & Facilitation of Experiential Learning (IIPE, Canada), certified “GOAL” facilitator and Tamil Nadu Startup Award 2023 title winner.';
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.06;q.y+=(q.ty-q.y)*.06;return [q,{onPointerMove:on,onPointerLeave:off}];}
function useIntro(){const t=useT();const [k,setK]=React.useState(0);const s=React.useRef(0);return [t-s.current,()=>{s.current=t;setK(k+1)},t];}
const Photo=({style})=><div style={{position:'absolute',inset:0,background:'transparent',overflow:'hidden',...style}}><img src={(window.NK_ASSET_BASE||'')+'assets/founder-ajith-cutout.png'} alt="Ajith Selvaraju" draggable="false" data-ph="1" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',objectPosition:'50% 100%',display:'block',transformOrigin:'50% 100%'}}/></div>;
const Replay=({on})=><button onClick={on} style={{all:'unset',cursor:'pointer',position:'absolute',right:32,bottom:22,zIndex:80,font:'var(--text-label)',color:'rgba(255,255,255,.5)'}}>↻ Replay</button>;
const Ctas=({onMore,onWork}={})=><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Button size="lg" onClick={onMore}>Read founder's profile</Button><Button size="lg" variant="secondary" onClick={onWork}>Work with Ajith</Button></div>;
const rise=(lt,at,d=800)=>{const e=eo((lt-at)/d);return {opacity:e,transform:`translateY(${(1-e)*18}px)`}};
const GRAIN="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const Film=({bars=0})=><><div style={{position:'absolute',inset:0,backgroundImage:GRAIN,opacity:.07,mixBlendMode:'overlay',pointerEvents:'none',zIndex:70}}></div><div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 75% 70% at 50% 50%,transparent 55%,rgba(0,0,0,.7))',pointerEvents:'none',zIndex:69}}></div>{bars>0&&<><div style={{position:'absolute',left:0,right:0,top:0,height:bars,background:'#000',zIndex:75}}></div><div style={{position:'absolute',left:0,right:0,bottom:0,height:bars,background:'#000',zIndex:75}}></div></>}</>;
const Copy=({lt,s,o=1})=><div style={{position:'absolute',left:700,top:0,bottom:0,width:490,display:'flex',flexDirection:'column',justifyContent:'center',gap:22,zIndex:30,opacity:o}}>
<span style={{...eb,...rise(lt,s)}}>About the founder</span>
<h2 style={{margin:0,font:'var(--text-display)',fontSize:66,lineHeight:1,letterSpacing:'var(--ls-display)',display:'flex',flexDirection:'column'}}>{NAME.split(' ').map((w,i)=>{const e=eo((lt-s-150-i*180)/900);return <span key={w} style={{overflow:'hidden',display:'block',paddingBottom:'.06em'}}><span style={{display:'block',color:i?'var(--fg-1)':'var(--teal-400)',transform:`translateY(${(1-e)*105}%)`}}>{w}</span></span>})}</h2>
<span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',...rise(lt,s+600)}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<p style={{margin:0,font:'var(--text-body)',fontSize:16.5,lineHeight:1.6,color:'var(--fg-2)',textWrap:'pretty',...rise(lt,s+850)}}>{BIO}</p>
<div style={rise(lt,s+1100)}><Ctas/></div></div>;
const PX=150,PY=120,PW=440,PH=560;

/* 5a - Opening titles: the quote plays as a title card, shatters into depth, the camera dollies onto him */
function F5Titles(){const [lt,replay]=useIntro();const [m,ph]=usePtr();const qa=lt-400;const burst=eio((lt-3300)/1300);const dolly=eo((lt-3500)/2000);const bars=72*(1-eio((lt-5600)/900));
return <section {...ph} style={{...sec,perspective:1000}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',left:0,right:0,top:330,display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'0 .28em',padding:'0 140px',font:'600 54px/1.2 var(--font-display, serif)',color:'#fff',transformStyle:'preserve-3d',zIndex:40,pointerEvents:'none'}}>{QW.map((w,i)=>{const e=eo((qa-i*170)/700);const k=burst;const key=w==='Clarity'||w==='excellence';return <span key={i} style={{display:'inline-block',color:key?'var(--teal-400)':'#fff',opacity:e*(1-k),filter:`blur(${(1-e)*8+k*6}px)`,transform:`translate3d(${(rnd(i,1)-.5)*900*k}px,${(rnd(i,2)-.5)*500*k}px,${(1-e)*-200+k*(500+rnd(i,3)*500)}px) rotateY(${(rnd(i,4)-.5)*90*k}deg)`}}>{i===0?'“':''}{w}{i===QW.length-1?'”':''}</span>})}</div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,transformStyle:'preserve-3d',transform:`translateZ(${(1-dolly)*-1600}px) rotateY(${(1-dolly)*25+m.x*7}deg) rotateX(${m.y*-4}deg)`,opacity:clamp(dolly*1.5)}}>
<div style={{position:'absolute',inset:-60,background:'radial-gradient(closest-side,rgba(68,224,226,.25),transparent)',transform:'translateZ(-120px)'}}></div>
<div style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:'translateZ(-50px) translate(24px,24px)',opacity:.5}}></div>
<Photo style={{border:'1px solid var(--border-1)'}}/>
<div style={{position:'absolute',left:-28,bottom:40,padding:'14px 18px',background:'rgba(7,14,15,.92)',border:'1px solid var(--teal-400)',transform:'translateZ(80px)',display:'flex',flexDirection:'column',gap:4,...rise(lt,5400)}}><span style={{font:'700 26px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>12,000+</span><span style={{font:'600 12px var(--font-sans)',color:'var(--fg-2)'}}>individuals trained</span></div>
</div></div>
<Copy lt={lt} s={4600}/>
<Film bars={bars}/><Replay on={replay}/></section>;}

/* 5b - Hologram: the portrait is projected up from a light base in smooth scan bands, then solidifies */
const RINGS=[0,1,2];
function F5Holo(){const [lt,replay,t]=useIntro();const [m,ph]=usePtr();const base=eo((lt-200)/800);const scan=eio((lt-700)/2200);const solid=eo((lt-2900)/1100);const tags=['IIPE, Canada','GOAL facilitator','TN Startup Award 2023'];
return <section {...ph} style={{...sec,perspective:1300}}>
<div style={{position:'absolute',left:PX+PW/2,top:PY+PH+20,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(72deg) rotateZ(${t/60}deg)`}}>{RINGS.map(i=><div key={i} style={{position:'absolute',left:-(200+i*60),top:-(200+i*60),width:(200+i*60)*2,height:(200+i*60)*2,borderRadius:'50%',border:`1px ${i===1?'dashed':'solid'} rgba(68,224,226,${.5-i*.12})`,opacity:base*(1-solid*.5),boxShadow:i===0?'0 0 40px rgba(68,224,226,.35),inset 0 0 40px rgba(68,224,226,.25)':'none'}}></div>)}</div>
<div style={{position:'absolute',left:PX-40,top:PY,width:PW+80,height:PH+40,background:`linear-gradient(0deg,rgba(68,224,226,${.22*base*(1-solid)}),transparent 85%)`,clipPath:'polygon(30% 100%,70% 100%,100% 0,0 0)',pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,transformStyle:'preserve-3d',transform:`rotateY(${m.x*9}deg) rotateX(${m.y*-5}deg)`}}>
<div style={{position:'absolute',inset:0,clipPath:`inset(${(1-scan)*100}% 0 0 0)`}}>
<Photo style={{filter:`grayscale(${1-solid}) brightness(${.8+solid*.2}) sepia(${(1-solid)*.6}) hue-rotate(${(1-solid)*130}deg) saturate(${1+(1-solid)*1.5})`,opacity:.55+solid*.45}}/>
<div style={{position:'absolute',inset:0,backgroundImage:'repeating-linear-gradient(0deg,rgba(68,224,226,.18) 0 1px,transparent 1px 4px)',opacity:1-solid,pointerEvents:'none'}}></div></div>
<div style={{position:'absolute',left:-10,right:-10,top:`${(1-scan)*100}%`,height:2,background:'#BAF4F4',boxShadow:'0 0 24px 6px rgba(68,224,226,.6)',opacity:scan>0&&scan<1?1:0}}></div>
<div style={{position:'absolute',inset:0,border:'1px solid rgba(68,224,226,.6)',opacity:base}}></div>
{tags.map((g,i)=>{const e=eback((lt-3200-i*250)/700);const y=[90,250,430][i];return <div key={g} style={{position:'absolute',left:-50,top:y,display:'flex',alignItems:'center',gap:8,transform:`translateZ(60px) scale(${e})`,transformOrigin:'left center',opacity:clamp(e*2)}}><span style={{padding:'8px 12px',border:'1px solid var(--teal-400)',background:'rgba(4,25,26,.85)',color:'var(--fg-1)',font:'700 13px var(--font-sans)',whiteSpace:'nowrap'}}>{g}</span><span style={{width:20,height:1,background:'var(--teal-400)'}}></span><span style={{width:8,height:8,borderRadius:'50%',background:'var(--teal-400)',boxShadow:'0 0 12px rgba(68,224,226,.8)'}}></span></div>})}
</div>
<Copy lt={lt} s={3300}/>
<Film/><Replay on={replay}/></section>;}

/* 5c v3 - Depth stack (GSAP): letterbox → light draws the frame → ghost echoes fan in 3D → collapse burst → reveal; hover re-fans */
const ECH=7;
const SPARK=Array.from({length:28},(_,i)=>[Math.cos(i/28*6.283)*(180+rnd(i,1)*160),Math.sin(i/28*6.283)*(220+rnd(i,2)*180),2+rnd(i,3)*3]);
function F5Stack({onMore,onWork,auto=true,home}={}){const root=React.useRef();const tl=React.useRef();
React.useEffect(()=>{const g=window.gsap;if(!g)return;const el=root.current;const q=s=>el.querySelectorAll(s);
const ctx=g.context(()=>{
const echoes=[...q('[data-echo]')];const back=echoes.slice(0,-1);const n=echoes.length-1;
const fanTo=(k,d,ease)=>g.to(back,{x:i=>(n-i)*38*k,y:i=>-(n-i)*9*k,z:i=>-(n-i)*80*k,opacity:i=>k?(.6-(n-i)*.07):0,duration:d,ease,stagger:{each:.04,from:'end'},overwrite:'auto'});
g.set(q('[data-bar]'),{scaleY:1});g.set(q('[data-rig]'),{transformPerspective:1400,rotationY:-40,rotationX:8,z:-300});
g.set(echoes,{x:0,y:0,z:0,opacity:0});g.set(q('[data-edge-h]'),{scaleX:0});g.set(q('[data-edge-v]'),{scaleY:0});
g.set(q('[data-main]'),{clipPath:'inset(100% 0% 0% 0%)'});g.set(q('[data-img]'),{scale:1.3,filter:'grayscale(1) sepia(.6) hue-rotate(130deg) brightness(.7)'});
g.set(q('[data-ch]'),{yPercent:120,rotationX:-90,opacity:0});g.set(q('[data-rise]'),{y:24,opacity:0});
g.set(q('[data-pill]'),{opacity:0,scale:.8,y:12});g.set(q('[data-offset]'),{x:0,y:0,opacity:0});
g.set(q('[data-big]'),{opacity:0,xPercent:10});g.set(q('[data-ul]'),{scaleX:0});g.set(q('[data-qw]'),{opacity:.25,color:'#8FA3A4'});g.set(q('[data-flare]'),{opacity:0});g.set(q('[data-ring]'),{opacity:0});g.set(q('[data-rays]'),{opacity:0});g.set(q('[data-glow]'),{opacity:0,scale:.6});
const cnt=q('[data-count]')[0];const c={v:0};
const T=g.timeline({defaults:{ease:'power3.out'}});
T.to(q('[data-bar]'),{scaleY:.12,duration:1.1,ease:'expo.inOut'},0)
.to(q('[data-edge-h]'),{scaleX:1,duration:.7,ease:'power2.inOut',stagger:.12},.5)
.to(q('[data-edge-v]'),{scaleY:1,duration:.7,ease:'power2.inOut',stagger:.12},.62)
.to(q('[data-glow]'),{opacity:1,scale:1,duration:1.6,ease:'power2.out'},.6)
.to(q('[data-big]'),{opacity:1,xPercent:0,duration:2.6,ease:'power2.out'},.6)
.to(q('[data-rig]'),{z:0,rotationY:-8,rotationX:0,duration:3.2,ease:'power3.inOut'},.6)
.to(echoes[n],{opacity:1,duration:.3},1.1)
.add(fanTo(1,1.3,'power4.out'),1.2)
.to(q('[data-main]'),{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'expo.inOut'},1.6)
.to(q('[data-img]'),{scale:1,duration:2.4,ease:'power2.out'},1.6)
.to(q('[data-img]'),{filter:'grayscale(0) sepia(0) hue-rotate(0deg) brightness(1)',duration:1.6,ease:'power2.inOut'},3.1)
.add(fanTo(0,.9,'expo.inOut'),2.9)
.fromTo(q('[data-punch]'),{scale:1.06},{scale:1,duration:1,ease:'expo.out'},3.45)
.to(q('[data-ul]'),{scaleX:1,duration:.9,ease:'expo.inOut'},3.9)
.to(q('[data-qw]'),{color:(i,e)=>e.dataset.key?'#44E0E2':'#ffffff',opacity:1,duration:.5,stagger:.09,ease:'power2.out'},4.1)
.fromTo(q('[data-flare]'),{scaleX:0,opacity:0},{scaleX:1,opacity:1,duration:.5,ease:'expo.out'},3.42).to(q('[data-flare]'),{opacity:0,scaleY:.3,duration:.9,ease:'power2.in'},3.9)
.fromTo(q('[data-ring]'),{scale:1,opacity:.9},{scale:1.35,opacity:0,duration:1.2,stagger:.18,ease:'expo.out'},3.45)
.to(q('[data-rays]'),{opacity:1,duration:1.6,ease:'power2.out'},3.6)
.to(q('[data-edge]'),{opacity:0,duration:.6},3.5)
.to(q('[data-offset]'),{x:24,y:24,opacity:.55,duration:.9},3.5)

.to(q('[data-bar]'),{scaleY:0,duration:.9,ease:'expo.inOut'},3.4)
.to(q('[data-ch]'),{yPercent:0,rotationX:0,opacity:1,duration:.9,stagger:.035,ease:'expo.out'},3.2)
.to(q('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.1},3.7)
.to(q('[data-pill]'),{y:0,opacity:1,scale:1,duration:.9,stagger:.2,ease:'back.out(1.6)'},3.9)
.to(c,{v:12000,duration:1.6,ease:'power2.out',onUpdate:()=>{if(cnt)cnt.textContent=Math.round(c.v).toLocaleString('en-IN')+'+'}},3.9)
.set(q('[data-main], [data-main] [data-img], [data-main] [data-img] > div'),{clipPath:'none',overflow:'visible'},4.55).to(q('[data-main] [data-ph]'),{scale:1.38,duration:1.2,ease:'power3.inOut'},4.6).to(q('[data-offset]'),{opacity:0,duration:.9,ease:'power2.inOut'},4.5).to(echoes[n],{borderColor:'rgba(0,0,0,0)',duration:.9,ease:'power2.inOut'},4.5)
.set(back,{opacity:0,visibility:'hidden'},4.5).to(q('[data-edge]'),{opacity:0,duration:.4},4.5)
.add(()=>{el.__ready=true},4.6);
tl.current=T;if(home){T.pause(0);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){T.play();io.disconnect()}},{threshold:.35});io.observe(el);el.__io=io}
g.to(q('[data-float]'),{y:-10,duration:2.8,ease:'sine.inOut',yoyo:true,repeat:-1,delay:4.6});
g.to(q('[data-marq]'),{xPercent:-50,duration:45,ease:'none',repeat:-1});
g.to(q('[data-amb]'),{rotationY:14,duration:6,ease:'sine.inOut',yoyo:true,repeat:-1,delay:5});
g.to(q('[data-ray]'),{rotation:'+=14',duration:9,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:1.2});

const rx=g.quickTo(q('[data-tilt]'),'rotationX',{duration:.9,ease:'power3'}),ry=g.quickTo(q('[data-tilt]'),'rotationY',{duration:.9,ease:'power3'});
el.__move=e=>{const r=el.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*14);rx(((e.clientY-r.top)/r.height-.5)*-8)};el.__leave=()=>{rx(0);ry(0)};
el.__hover=on=>{return;fanTo(on?.45:0,on?.9:.7,on?'power3.out':'power3.inOut')};
el.__replay=()=>{el.__ready=false;T.restart()};
},el);return()=>ctx.revert()},[]);
const big='Ajith Selvaraju · ';const call=(k,...a)=>root.current&&root.current[k]&&root.current[k](...a);
const edge={position:'absolute',background:'#BAF4F4',boxShadow:'0 0 14px rgba(68,224,226,.9)'};
return <section ref={root} onPointerMove={e=>call('__move',e)} onPointerLeave={()=>call('__leave')} style={{...sec,background:'radial-gradient(ellipse 45% 60% at 30% 50%,#0C2224,#030809 70%)'}}>
<div data-big="1" style={{position:'absolute',left:0,top:240,whiteSpace:'nowrap',pointerEvents:'none'}}><div data-marq="1" style={{display:'inline-flex',font:'800 240px/1 var(--font-display, serif)',letterSpacing:'-.04em',textTransform:'uppercase',color:'transparent',WebkitTextStroke:'1px rgba(68,224,226,.2)'}}><span>{big}{big}</span><span>{big}{big}</span></div></div>
<div data-rays="1" style={{position:'absolute',left:PX+PW/2,top:-80,width:0,height:0,pointerEvents:'none'}}>{[-26,-8,12,30].map((a,i)=><div key={i} data-ray="1" style={{position:'absolute',left:-50-i*8,top:0,width:100+i*16,height:1000,transformOrigin:'50% 0',transform:`rotate(${a}deg)`,background:'linear-gradient(180deg,rgba(140,237,237,.10),rgba(140,237,237,.03) 60%,transparent)',filter:'blur(6px)'}}></div>)}</div>
<div data-glow="1" style={{position:'absolute',left:PX-160,top:PY-120,width:PW+320,height:PH+240,background:'radial-gradient(closest-side,rgba(68,224,226,.22),transparent)',pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,perspective:1400}}>
<div data-tilt="1" style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div data-rig="1" style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}><div data-amb="1" style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}><div data-punch="1" style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div data-float="1" onPointerEnter={()=>call('__hover',true)} onPointerLeave={()=>call('__hover',false)} style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div data-offset="1" style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:'translateZ(-50px)'}}></div>
{Array.from({length:ECH},(_,k)=>k===ECH-1?<div key={k} data-echo="1" style={{position:'absolute',inset:0,border:'1px solid var(--border-1)'}}><div data-main="1" style={{position:'absolute',inset:0,overflow:'hidden'}}><div data-img="1" style={{position:'absolute',inset:0}}><Photo/></div></div></div>
:<div key={k} data-echo="1" style={{position:'absolute',inset:0,border:'1px solid rgba(68,224,226,.6)',background:'#0B1A1C'}}><div style={{position:'absolute',inset:0,overflow:'hidden',filter:`blur(${(ECH-1-k)*.7}px)`}}><div style={{position:'absolute',inset:0,opacity:.35,filter:'grayscale(1) sepia(1) hue-rotate(130deg) saturate(2)'}}><Photo/></div></div></div>)}
<div data-edge="1" style={{position:'absolute',inset:0,pointerEvents:'none',transform:'translateZ(2px)'}}><span data-edge-h="1" style={{...edge,left:0,right:0,top:0,height:2,transformOrigin:'left'}}></span><span data-edge-v="1" style={{...edge,right:0,top:0,bottom:0,width:2,transformOrigin:'top'}}></span><span data-edge-h="1" style={{...edge,left:0,right:0,bottom:0,height:2,transformOrigin:'right'}}></span><span data-edge-v="1" style={{...edge,left:0,top:0,bottom:0,width:2,transformOrigin:'bottom'}}></span></div>
{[0,1].map(i=><div key={i} data-ring="1" style={{position:'absolute',inset:0,border:'1px solid #8CEDED',boxShadow:'0 0 24px rgba(68,224,226,.5)',pointerEvents:'none'}}></div>)}

</div></div></div></div></div></div>
<div data-flare="1" style={{position:'absolute',left:PX-260,top:PY+PH/2-3,width:PW+520,height:6,background:'radial-gradient(ellipse 50% 50% at 50% 50%,#fff,rgba(140,237,237,.85) 25%,rgba(68,224,226,.25) 60%,transparent)',mixBlendMode:'screen',zIndex:40,pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:700,top:0,bottom:0,width:490,display:'flex',flexDirection:'column',justifyContent:'center',gap:22,zIndex:30}}>
<span data-rise="1" style={eb}>About the founder</span>
<h2 aria-label={NAME} style={{margin:0,font:'var(--text-display)',fontSize:66,lineHeight:1,letterSpacing:'var(--ls-display)',display:'flex',flexDirection:'column',perspective:600}}>{NAME.split(' ').map((w,i)=><span key={w} aria-hidden="true" style={{display:'flex',overflow:'hidden',paddingBottom:'.06em'}}>{w.split('').map((ch,j)=><span key={j} data-ch="1" style={{display:'inline-block',transformOrigin:'50% 100%',color:i?'var(--fg-1)':'var(--teal-400)'}}>{ch}</span>)}</span>)}</h2>
<span data-ul="1" style={{display:'block',width:120,height:3,background:'var(--teal-400)',transformOrigin:'left',marginTop:-6,boxShadow:'0 0 14px rgba(68,224,226,.6)'}}></span>
<span data-rise="1" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em'}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<blockquote style={{margin:0,paddingLeft:18,borderLeft:'2px solid var(--teal-400)',font:'var(--text-h3)',fontSize:24,lineHeight:1.35,display:'flex',flexWrap:'wrap',gap:'0 .3em'}}>{['“Clarity','in','thinking','creates','excellence','in','execution.”'].map((w,i)=><span key={i} data-qw="1" data-key={i===0||i===4?'1':undefined}>{w}</span>)}</blockquote>
<p data-rise="1" style={{margin:0,font:'var(--text-body)',fontSize:16.5,lineHeight:1.6,color:'var(--fg-2)',textWrap:'pretty'}}>{BIO}</p>
<div style={{display:'flex',gap:10,flexWrap:'wrap'}}><div data-pill="1" style={{padding:'10px 14px',background:'var(--teal-400)',display:'flex',alignItems:'baseline',gap:8}}><span data-count="1" style={{font:'700 22px/1 var(--font-display, serif)',color:'#04191A'}}>12,000+</span><span style={{font:'700 11px var(--font-sans)',letterSpacing:'.1em',color:'#04191A'}}>TRAINED</span></div><div data-pill="1" style={{padding:'10px 14px',border:'1px solid var(--teal-400)',font:'700 13px var(--font-sans)',color:'var(--fg-1)',whiteSpace:'nowrap',display:'flex',alignItems:'center'}}>TN Startup Award 2023 · Title Winner</div></div>
<div data-rise="1"><Ctas onMore={onMore} onWork={onWork}/></div></div>
<div data-bar="1" style={{position:'absolute',left:0,right:0,top:0,height:H/2,background:'#000',transformOrigin:'top',zIndex:76,pointerEvents:'none'}}></div>
<div data-bar="1" style={{position:'absolute',left:0,right:0,bottom:0,height:H/2,background:'#000',transformOrigin:'bottom',zIndex:76,pointerEvents:'none'}}></div>
<Film/>{!home&&<Replay on={()=>call('__replay')}/>}</section>;}

/* 5d - Award night: a spotlight drops, teal shards rain in 3D, the title card flips, then the portrait */
const CONF=Array.from({length:46},(_,i)=>[rnd(i,1)*1280,rnd(i,2)*900,6+rnd(i,3)*10,rnd(i,4)*360,.5+rnd(i,5),rnd(i,6)]);
function F5Award(){const [lt,replay,t]=useIntro();const [m,ph]=usePtr();const spot=eo((lt-200)/700);const card=eback((lt-700)/900);const flip=eio((lt-2600)/1100);const fall=clamp((lt-900)/400);const copy=eo((lt-3400)/600);
return <section {...ph} style={{...sec,perspective:1300}}>
<div style={{position:'absolute',left:PX+PW/2-380,top:-100,width:760,height:1000,background:'conic-gradient(from 164deg at 50% 0%,transparent 0deg,rgba(234,252,252,.10) 14deg,rgba(234,252,252,.15) 16deg,rgba(234,252,252,.10) 18deg,transparent 32deg)',opacity:spot,pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:PX+PW/2-300,top:PY+PH-10,width:600,height:80,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(234,252,252,.2),transparent)',opacity:spot}}></div>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',pointerEvents:'none',zIndex:50}}>{CONF.map(([x,y0,s,r0,sp,z],i)=>{const y=((y0+lt*.12*sp)%1000)-100;return <span key={i} style={{position:'absolute',left:x,top:y,width:s,height:s*.6,background:i%3?'var(--teal-400)':'var(--teal-100)',transform:`translateZ(${(z-.5)*400}px) rotateX(${r0+lt*.3*sp}deg) rotateY(${r0*2+lt*.2}deg)`,opacity:fall*(1-eo((lt-5200)/1500))*.9}}></span>})}</div>
<div style={{position:'absolute',left:PX,top:PY,width:PW,height:PH,transformStyle:'preserve-3d',transform:`scale(${.6+card*.4}) rotateY(${flip*180+m.x*8}deg) rotateX(${m.y*-5}deg)`,opacity:clamp(card*2)}}>
<div style={{position:'absolute',inset:0,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',background:'linear-gradient(160deg,#16292B,#0B1617)',border:'1px solid var(--teal-400)',boxSizing:'border-box',padding:40,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:18,textAlign:'center',visibility:flip<.5?'visible':'hidden'}}>
<span style={{...eb}}>Tamil Nadu Startup Award</span><span style={{font:'800 120px/1 var(--font-display, serif)',color:'var(--teal-400)',textShadow:'0 0 40px rgba(68,224,226,.4)'}}>2023</span><span style={{width:60,height:1,background:'var(--teal-400)'}}></span><span style={{font:'700 30px var(--font-display, serif)',color:'#fff'}}>Title Winner</span></div>
<div style={{position:'absolute',inset:0,transform:'rotateY(180deg)',backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',visibility:flip>=.5?'visible':'hidden'}}><Photo style={{border:'1px solid var(--border-1)'}}/><div style={{position:'absolute',left:-24,bottom:36,padding:'12px 14px',background:'var(--teal-400)',color:'#04191A',font:'700 13px var(--font-sans)',transform:'translateZ(60px)',whiteSpace:'nowrap'}}>TN Startup Award 2023 · Title Winner</div></div>
</div>
<Copy lt={lt} s={3300} o={copy}/>
<Film/><Replay on={replay}/></section>;}

const mobStack=(w,W,H,bg,id,ref,el)=><section id={id} ref={ref} style={{position:'relative',width:'100%',background:bg,overflow:'hidden'}}>{[[56,540],[540,740]].map(([x,cw],k)=>{const s=w/cw;return <div key={k} style={{position:'relative',height:Math.round(H*s),overflow:'hidden'}}><div style={{position:'absolute',left:0,top:0,width:W,height:H,transform:'scale('+s+') translateX('+(-x)+'px)',transformOrigin:'0 0'}}>{el}</div></div>})}</section>;
function FounderStackHome(props){const ref=React.useRef();const [w,setW]=React.useState(1280);React.useLayoutEffect(()=>{const el=ref.current;const upd=()=>setW(el.isConnected&&el.clientWidth?el.clientWidth:document.documentElement.clientWidth);const ro=new ResizeObserver(upd);ro.observe(document.documentElement);upd();return()=>ro.disconnect()},[]);

if(w<900)return <FounderMobileCrop ref2={ref} w={w} props={props}/>;
const sc=Math.min(1.25,w/W);return <FounderReplay ref2={ref} sc={sc} props={props}/>;}
function useReenter(ref2){const [k,setK]=React.useState(-1);React.useEffect(()=>{const el=ref2.current;if(!el)return;let out=true;const io=new IntersectionObserver(es=>{const e=es[0];if(!e.isIntersecting)out=true;else if(out){out=false;setK(x=>x+1)}},{threshold:.2});io.observe(el);return()=>io.disconnect()},[]);return k;}
function FounderMobileCrop({ref2,w,props}){const k=useReenter(ref2);const crops=[[110,560,50,760],[660,580,120,740]];
return <section id="founder" ref={ref2} style={{position:'relative',width:'100%',background:'#030809',overflow:'hidden',padding:'16px 0 24px'}}>{crops.map(([x,cw,y0,y1],i)=>{const s=w/cw;return <div key={i} style={{position:'relative',height:Math.round((y1-y0)*s),overflow:'hidden'}}><div style={{position:'absolute',left:0,top:0,width:W,height:H,transform:'scale('+s+') translate('+(-x)+'px,'+(-y0)+'px)',transformOrigin:'0 0'}}>{k>=0?<F5Stack key={k+'-'+i} home {...props}/>:null}</div></div>})}</section>;}
function FounderReplay({ref2,sc,props}){const [k,setK]=React.useState(-1);React.useEffect(()=>{const el=ref2.current;if(!el)return;let out=true;const io=new IntersectionObserver(es=>{const e=es[0];if(!e.isIntersecting){out=true;setK(x=>x<0?x:x)}else if(out){out=false;setK(x=>x+1)}},{threshold:.25});io.observe(el);return()=>io.disconnect()},[]);const ref=ref2;
return <section id="founder" ref={ref} style={{position:'relative',width:'100%',height:H*sc,background:'#030809',overflow:'hidden'}}><div style={{position:'absolute',left:'50%',top:0,width:W,height:H,marginLeft:-W/2,transform:`scale(${sc})`,transformOrigin:'top center'}}>{k>=0?<F5Stack key={k} home {...props}/>:null}</div></section>;}
window.FounderStackHome=FounderStackHome;
window.FOUNDER_CINEMATIC_VARIANTS_R2=[['5a','Opening titles',F5Titles,'Film-style: the quote plays as a letterboxed title card, its words shatter into 3D depth, and the camera dollies through onto the portrait as the letterbox opens.'],['5b','Hologram',F5Holo,'The portrait is projected up from a glowing base in a smooth scan, then solidifies into full colour; credential tags snap on with leader lines.'],['5c','Depth stack · GSAP v5',F5Stack,'GSAP: clean image holder (no overlays on the photo); the portrait colour-grades from teal duotone to full colour. letterbox opens, a light line draws the frame, seven ghost echo portraits fan out in 3D with depth-of-field blur, the photo wipes up, echoes collapse with an anamorphic flare, shockwave frames and a camera punch-in. Name flips in with an underline draw; the quote lights up word by word. Ambient slow orbit with drifting light rays behind; hover re-fans the echoes.'],['5d','Award night',F5Award,'A spotlight drops, teal shards rain in 3D, the “TN Startup Award 2023 · Title Winner” card lands then flips over to reveal the portrait.']];
})();
