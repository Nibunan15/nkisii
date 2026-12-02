const FhDS=window.NKisiDesignSystem_91614a||{};const FhBadge=FhDS.Badge||(p=><span>{p.children}</span>);
if(!document.getElementById('fh-cine')){const st=document.createElement('style');st.id='fh-cine';st.textContent=`
@keyframes fhLine{0%{transform:scaleX(0);opacity:1}70%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
@keyframes fhTop{0%,45%{transform:translateY(0)}75%{transform:translateY(calc(-100% + 56px))}88%{transform:translateY(calc(-100% + 56px))}100%{transform:translateY(-100%)}}
@keyframes fhBot{0%,45%{transform:translateY(0)}75%{transform:translateY(calc(100% - 56px))}88%{transform:translateY(calc(100% - 56px))}100%{transform:translateY(100%)}}
@keyframes fhDolly{0%{opacity:0;transform:scale(.55) translateX(160px);filter:blur(14px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fhRise{0%{opacity:0;transform:translateY(28px);filter:blur(8px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fhChar{0%{opacity:0;transform:translateY(.5em) rotateX(-80deg);filter:blur(10px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fhSweep{0%{transform:translateX(-120%);opacity:0}15%,85%{opacity:1}100%{transform:translateX(300%);opacity:0}}
@keyframes fhTitle{0%,100%{opacity:0;letter-spacing:.6em}25%,70%{opacity:1;letter-spacing:.32em}}
.fh-stage{animation:fhDolly 2.4s cubic-bezier(.16,1,.3,1) 1.3s both}
.fh-in{animation:fhRise 1s cubic-bezier(.16,1,.3,1) both}
.fh-ch{display:inline-block;animation:fhChar 1s cubic-bezier(.16,1,.3,1) both;transform-origin:50% 100%}
@media (prefers-reduced-motion:reduce){.fh-stage,.fh-in,.fh-ch,.fh-bar,.fh-line,.fh-ttl,.fh-sw{animation:none!important}.fh-bar,.fh-line,.fh-ttl{display:none}}`;document.head.appendChild(st);}
const FH_W=1280,FH_H=760;
function fhPointer(ref){const p=React.useRef({x:0,y:0,tx:0,ty:0});
React.useEffect(()=>{const el=ref.current;if(!el)return;const mv=e=>{const r=el.getBoundingClientRect();p.current.tx=(e.clientX-r.left)/r.width*2-1;p.current.ty=(e.clientY-r.top)/r.height*2-1};const lv=()=>{p.current.tx=0;p.current.ty=0};el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',lv);return()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerleave',lv)}},[]);return p;}
function fhLoop(fn){const f=React.useRef(fn);f.current=fn;React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const next=()=>{let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);tick()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);tick()}},60)};const tick=()=>{if(dead)return;f.current(performance.now()-t0);next()};next();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);}
const fhEase=q=>{q.x+=(q.tx-q.x)*.06;q.y+=(q.ty-q.y)*.06};
const fhEyebrow={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const FH_QUOTE='“Clarity in thinking creates excellence in execution.”';

function FhCopy({max=500,size=64,quote=true}){return <div style={{display:'flex',flexDirection:'column',gap:18,maxWidth:max,position:'relative',zIndex:2}}>
<span className="fh-in" style={{...fhEyebrow,animationDelay:'2s'}}>Founder's profile</span>
<h1 aria-label="Ajith Selvaraju" style={{margin:0,font:'var(--text-display)',fontSize:size,lineHeight:1.02,letterSpacing:'var(--ls-display)',color:'var(--fg-1)',perspective:600,position:'relative',overflow:'hidden'}}>{'Ajith Selvaraju'.split('').map((c,i)=><span key={i} aria-hidden="true" className="fh-ch" style={{animationDelay:(2.15+i*.05)+'s'}}>{c===' '?'\u00a0':c}</span>)}<span className="fh-sw" aria-hidden="true" style={{position:'absolute',top:0,bottom:0,left:0,width:'40%',background:'linear-gradient(100deg,transparent,rgba(68,224,226,.45),transparent)',mixBlendMode:'screen',transform:'translateX(-120%)',animation:'fhSweep 1.2s ease-in-out 3.2s both',pointerEvents:'none'}}></span></h1>
<span className="fh-in" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.08em',animationDelay:'2.9s'}}>FOUNDER &amp; CEO, N'KISI GLOBAL CONSULTING</span>
{quote&&<blockquote className="fh-in" style={{animationDelay:'3.2s',margin:'6px 0 0',padding:'18px 0 0',borderTop:'1px solid var(--border-1)',font:'var(--text-h2)',fontSize:26,color:'var(--fg-1)',textWrap:'balance'}}>{FH_QUOTE}</blockquote>}
<div className="fh-in" style={{display:'flex',gap:8,flexWrap:'wrap',animationDelay:'3.5s'}}><FhBadge tone="solid">TN Startup Award 2023 · Title Winner</FhBadge><FhBadge tone="neutral">12,000+ individuals</FhBadge></div></div>;}
function FhSection({r,children,style}){const [k,setK]=React.useState(0);const bar={position:'absolute',left:0,right:0,height:'50%',background:'#030707',zIndex:20,pointerEvents:'none'};
return <section ref={r} style={{position:'relative',width:FH_W,height:FH_H,overflow:'hidden',background:'var(--ink-950)',display:'flex',alignItems:'center',padding:'0 96px',boxSizing:'border-box',...style}}>
<React.Fragment key={k}>{children}
<div className="fh-bar" style={{...bar,top:0,animation:'fhTop 4.6s cubic-bezier(.7,0,.2,1) both'}}></div>
<div className="fh-bar" style={{...bar,bottom:0,animation:'fhBot 4.6s cubic-bezier(.7,0,.2,1) both'}}></div>
<div className="fh-line" style={{position:'absolute',left:0,right:0,top:'50%',height:2,marginTop:-1,zIndex:21,background:'linear-gradient(90deg,transparent,#44E0E2 20%,#E6FFFF 50%,#44E0E2 80%,transparent)',boxShadow:'0 0 24px #44E0E2',animation:'fhLine 1.4s cubic-bezier(.7,0,.2,1) .2s both',pointerEvents:'none'}}></div>
<div className="fh-ttl" style={{position:'absolute',left:0,right:0,top:'50%',marginTop:-60,zIndex:22,textAlign:'center',font:'600 14px var(--font-mono)',textTransform:'uppercase',color:'#9FBFC0',animation:'fhTitle 1.9s ease .1s both',pointerEvents:'none'}}>N'kisi Global Consulting · presents</div>
</React.Fragment>
<button onClick={()=>setK(v=>v+1)} style={{all:'unset',cursor:'pointer',position:'absolute',left:96,bottom:30,zIndex:25,font:'var(--text-label)',color:'var(--fg-3)',display:'flex',gap:8,alignItems:'center'}}><span style={{width:0,height:0,borderLeft:'8px solid var(--teal-400)',borderTop:'5px solid transparent',borderBottom:'5px solid transparent'}}></span>Replay intro</button>
</section>;}
const fhGlow=(x,y,s)=><div style={{position:'absolute',left:x,top:y,width:s,height:s,marginLeft:-s/2,marginTop:-s/2,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.18),transparent 72%)',pointerEvents:'none'}}></div>;

/* 2a — Portrait monolith v2: extruded slab, cursor glare, orbit, 3D award coin, floating chips */
const FH_CHIPS=[['01','IIPE, Canada','Experiential Learning',-262,-120,130,0],['02','Life Academy','Certified GOAL facilitator',236,-190,80,1.4],['03','Knowledge Business School','MBA · Finance & Marketing',250,110,160,2.6],['04','PSG Tech','Alumnus',-236,196,100,3.8]];
function FhMonolith(){const root=React.useRef(),stage=React.useRef(),glare=React.useRef(),edge=React.useRef(),chips=React.useRef([]),coin=React.useRef(),orbit=React.useRef();const p=fhPointer(root);
fhLoop(t=>{const q=p.current;fhEase(q);const ry=q.x*22+Math.sin(t/3400)*7-10,rx=-q.y*12+Math.sin(t/2600)*3;
if(stage.current)stage.current.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;
if(glare.current)glare.current.style.background=`radial-gradient(420px circle at ${50-ry*2.6}% ${30+rx*3}%,rgba(230,255,255,.28),rgba(68,224,226,.08) 40%,transparent 65%)`;
if(edge.current)edge.current.style.opacity=.35+Math.min(1,Math.abs(ry)/22)*.65;
chips.current.forEach((el,i)=>{if(!el)return;const c=FH_CHIPS[i];el.style.transform=`translate(-50%,-50%) translate3d(${c[3]}px,${c[4]+Math.sin(t/1400+c[6])*8}px,${c[5]+Math.sin(t/1900+c[6])*14}px) rotateY(${-ry*.5}deg)`});
if(coin.current)coin.current.style.transform=`rotateY(${t/18%360}deg)`;
if(orbit.current)orbit.current.style.transform=`rotateZ(${t/60%360}deg)`});
const SW=340,SH=430,L=22,clip='var(--clip-chamfer-lg, var(--clip-chamfer-sm))';
const plate=(z,extra)=>({position:'absolute',left:'50%',top:'50%',width:SW,height:SH,marginLeft:-SW/2,marginTop:-SH/2,clipPath:clip,transform:`translateZ(${z}px)`,...extra});
const bracket=(x,y,rot)=><span key={x+'-'+y} style={{position:'absolute',left:'50%',top:'50%',width:28,height:28,borderTop:'2px solid var(--teal-400)',borderLeft:'2px solid var(--teal-400)',transform:`translate(-50%,-50%) translate3d(${x}px,${y}px,46px) rotateZ(${rot}deg)`,boxShadow:'-4px -4px 14px -6px rgba(68,224,226,.7)'}}></span>;
const bx=SW/2+18,by=SH/2+18;
return <FhSection r={root}>
<FhCopy/>
<div className="fh-stage" style={{position:'absolute',right:30,top:'50%',width:680,height:700,marginTop:-350,perspective:1300}}>
{fhGlow(340,340,620)}
<div ref={stage} style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:900,height:900,margin:-450,transform:'translateY(250px) rotateX(90deg)',backgroundImage:'linear-gradient(rgba(68,224,226,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.14) 1px,transparent 1px)',backgroundSize:'48px 48px',WebkitMaskImage:'radial-gradient(closest-side,#000 30%,transparent)',maskImage:'radial-gradient(closest-side,#000 30%,transparent)'}}></div>
<div style={{position:'absolute',left:'50%',top:'50%',width:300,height:300,margin:-150,transform:'translateY(250px) rotateX(90deg)',borderRadius:'50%',background:'radial-gradient(closest-side,rgba(0,0,0,.7),transparent)'}}></div>
<div style={{position:'absolute',left:'50%',top:'50%',width:600,height:600,margin:-300,transformStyle:'preserve-3d',transform:'rotateX(76deg)'}}><div ref={orbit} style={{position:'absolute',inset:0,borderRadius:'50%',border:'1px solid rgba(68,224,226,.35)'}}>{[0,120,240].map(d=><span key={d} style={{position:'absolute',left:'50%',top:'50%',width:8,height:8,margin:-4,background:'var(--teal-400)',boxShadow:'0 0 14px var(--teal-400)',transform:`rotateZ(${d}deg) translateX(300px)`}}></span>)}</div></div>
<div style={{...plate(-140,{width:SW+60,height:SH+60,marginLeft:-(SW+60)/2,marginTop:-(SH+60)/2,background:'repeating-linear-gradient(135deg,rgba(68,224,226,.12) 0 1px,transparent 1px 14px)'})}}></div>
{Array.from({length:L}).map((_,i)=><div key={i} style={plate(-(L-i)*2.4,{background:`rgb(${8+i*2},${40+i*6},${42+i*6})`})}></div>)}
<div ref={edge} style={plate(.5,{background:'linear-gradient(135deg,#44E0E2,transparent 30%,transparent 70%,#44E0E2)',transform:'translateZ(.5px) scale(1.012)'})}></div>
<div style={plate(1,{background:'var(--surface-1)'})}><image-slot id="fh-2a-photo" placeholder="Drop Ajith's photo here"></image-slot></div>
<div ref={glare} style={plate(2,{pointerEvents:'none',mixBlendMode:'screen'})}></div>
<div style={plate(3,{pointerEvents:'none',background:'linear-gradient(transparent 62%,rgba(3,10,11,.85))',display:'flex',alignItems:'flex-end',padding:'0 22px 20px',boxSizing:'border-box'})}><div style={{display:'flex',flexDirection:'column',gap:4}}><span style={{font:'600 11px var(--font-mono)',letterSpacing:'.16em',color:'var(--teal-400)'}}>FOUNDER &amp; CEO</span><span style={{font:'700 22px var(--font-sans)',color:'#fff'}}>Ajith Selvaraju</span></div></div>
{[bracket(-bx,-by,0),bracket(bx,-by,90),bracket(bx,by,180),bracket(-bx,by,270)]}
<div style={{position:'absolute',left:'50%',top:'50%',width:120,height:120,margin:-60,transformStyle:'preserve-3d',transform:'translate3d(150px,-250px,200px)'}}>
<div ref={coin} style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
{Array.from({length:8}).map((_,i)=><div key={i} style={{position:'absolute',inset:0,borderRadius:'50%',background:'#1E8E90',transform:`translateZ(${i-4}px)`}}></div>)}
{[0,180].map(r=><div key={r} style={{position:'absolute',inset:0,borderRadius:'50%',background:'radial-gradient(circle at 35% 30%,#B8FAFB,#44E0E2 45%,#1E8E90)',border:'2px solid #B8FAFB',boxSizing:'border-box',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:2,color:'#04191A',transform:`rotateY(${r}deg) translateZ(4.5px)`,backfaceVisibility:'hidden'}}><span style={{font:'700 9px var(--font-sans)',letterSpacing:'.14em'}}>TN STARTUP</span><b style={{font:'700 32px/1 var(--font-display, serif)'}}>2023</b><span style={{font:'700 9px var(--font-sans)',letterSpacing:'.14em'}}>TITLE WINNER</span></div>)}
</div></div>
{FH_CHIPS.map(([no,a,b2],i)=><div key={no} ref={el=>chips.current[i]=el} style={{position:'absolute',left:'50%',top:'50%',padding:'12px 16px 12px 12px',background:'rgba(16,24,25,.9)',border:'1px solid rgba(68,224,226,.4)',boxShadow:'0 22px 44px rgba(0,0,0,.5)',display:'flex',gap:12,alignItems:'center',whiteSpace:'nowrap',backdropFilter:'blur(6px)'}}><span className="fh-in" style={{animationDelay:(3+i*.18)+'s',font:'700 12px var(--font-mono)',color:'#04191A',background:'var(--teal-400)',padding:'6px 7px'}}>{no}</span><span className="fh-in" style={{animationDelay:(3.05+i*.18)+'s',display:'flex',flexDirection:'column',gap:3}}><b style={{font:'700 14px var(--font-sans)',color:'var(--fg-1)'}}>{a}</b><span style={{font:'500 12px var(--font-sans)',color:'var(--fg-3)'}}>{b2}</span></span></div>)}
</div></div>
</FhSection>;}

/* 2b — Career helix: organisations & credentials spiral around a vertical axis */
const FH_HELIX=['NLC India Ltd.','IIPE, Canada','Ninjacart','JSW Steels','Life Academy','Innovalus Technologies','CII','MBA · KBS','City Union Bank','PSG Tech','Amazon India','TN Startup Award 2023'];
function FhHelix(){const root=React.useRef(),stage=React.useRef(),items=React.useRef([]);const p=fhPointer(root);const R=250,STEP=44,A=50;
fhLoop(t=>{const q=p.current;fhEase(q);const rot=t/90+q.x*40;if(stage.current)stage.current.style.transform=`rotateX(${-8-q.y*10}deg) rotateY(${rot}deg)`;
items.current.forEach((el,i)=>{if(!el)return;const a=((i*A+rot)%360+360)%360*Math.PI/180;const front=(Math.cos(a)+1)/2;el.style.opacity=.15+front*.85;el.style.filter=front<.4?'blur(1px)':'none'})});
const off=(FH_HELIX.length-1)*STEP/2;
return <FhSection r={root}>
<FhCopy/>
<div className="fh-stage" style={{position:'absolute',right:60,top:0,width:620,height:FH_H,perspective:1400}}>
{fhGlow(310,380,520)}
<div style={{position:'absolute',left:'50%',top:80,bottom:80,width:1,background:'linear-gradient(transparent,rgba(68,224,226,.5),transparent)'}}></div>
<div ref={stage} style={{position:'absolute',left:'50%',top:'50%',transformStyle:'preserve-3d'}}>
{FH_HELIX.map((l,i)=><div key={l} ref={el=>items.current[i]=el} style={{position:'absolute',transformStyle:'preserve-3d',transform:`rotateY(${i*A}deg) translateZ(${R}px) translateY(${i*STEP-off}px)`}}>
<div style={{position:'absolute',transform:'translate(-50%,-50%) rotateY(-0deg)',display:'flex',alignItems:'center',gap:10,whiteSpace:'nowrap',padding:'8px 14px',background:i===FH_HELIX.length-1?'var(--teal-400)':'rgba(20,28,29,.9)',border:'1px solid rgba(68,224,226,.45)',font:'600 15px var(--font-sans)',color:i===FH_HELIX.length-1?'#04191A':'var(--fg-1)'}}><span style={{width:7,height:7,background:i===FH_HELIX.length-1?'#04191A':'var(--teal-400)'}}></span>{l}</div></div>)}
</div></div>
<span style={{position:'absolute',right:96,bottom:32,font:'var(--text-label)',color:'var(--fg-3)'}}>Move the cursor to spin the helix</span>
</FhSection>;}

/* 2c — Depth tunnel: quote words and milestones fly toward the viewer */
const FH_TUNNEL=['Clarity','in thinking','creates','excellence','in execution.','12,000+ individuals','Amazon India','JSW Steels','Experiential Learning','GOAL facilitator','TN Startup Award','Ninjacart','NLC India'];
function FhTunnel(){const root=React.useRef(),view=React.useRef(),items=React.useRef([]);const p=fhPointer(root);const D=2200,GAP=D/FH_TUNNEL.length;
fhLoop(t=>{const q=p.current;fhEase(q);if(view.current)view.current.style.perspectiveOrigin=`${50+q.x*18}% ${50+q.y*14}%`;
items.current.forEach((el,i)=>{if(!el)return;const z=((t*.22+i*GAP)%D)-D+500;const ang=i*2.1,rad=i<5?60:240;const x=Math.cos(ang)*rad,y=Math.sin(ang)*rad*.6;const vis=Math.min(1,(z+D-500)/500)*Math.min(1,(500-z)/260);el.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px)`;el.style.opacity=Math.max(0,vis)})});
return <FhSection r={root} style={{alignItems:'flex-end',paddingBottom:72}}>
<div ref={view} className="fh-stage" style={{position:'absolute',inset:0,perspective:700,overflow:'hidden'}}>
{fhGlow(FH_W/2+200,FH_H/2,700)}
<div style={{position:'absolute',left:'62%',top:'46%',transformStyle:'preserve-3d'}}>
{FH_TUNNEL.map((w,i)=><div key={w} ref={el=>items.current[i]=el} style={{position:'absolute',whiteSpace:'nowrap',font:i<5?'700 64px/1 var(--font-display, serif)':'600 22px var(--font-sans)',color:i<5?'var(--fg-1)':'var(--teal-400)',padding:i<5?0:'8px 14px',border:i<5?'none':'1px solid rgba(68,224,226,.4)',background:i<5?'none':'rgba(20,28,29,.7)'}}>{w}</div>)}
</div></div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,var(--ink-950) 28%,transparent 62%)',pointerEvents:'none'}}></div>
<FhCopy max={480} quote={false} size={72}/>
</FhSection>;}

/* 2d — Profile cube: four faces turn — photo, quote, award, reach */
function FhCube(){const root=React.useRef(),tilt=React.useRef();const p=fhPointer(root);const [f,setF]=React.useState(0);const S=360,H=S/2;
React.useEffect(()=>{const id=setInterval(()=>setF(v=>v+1),3600);return()=>clearInterval(id)},[]);
fhLoop(t=>{const q=p.current;fhEase(q);if(tilt.current)tilt.current.style.transform=`rotateX(${-10-q.y*14}deg) rotateY(${q.x*18}deg)`});
const face={position:'absolute',width:S,height:S,boxSizing:'border-box',border:'1px solid rgba(68,224,226,.45)',display:'flex',flexDirection:'column',justifyContent:'flex-end',gap:10,padding:28,backfaceVisibility:'hidden'};
const faces=[<div key="p" style={{...face,transform:`translateZ(${H}px)`,padding:0,background:'var(--surface-1)'}}><image-slot id="fh-2d-photo" placeholder="Drop Ajith's photo here"></image-slot></div>,
<div key="q" style={{...face,transform:`rotateY(90deg) translateZ(${H}px)`,background:'#123C3D'}}><span style={fhEyebrow}>Philosophy</span><span style={{font:'700 30px/1.15 var(--font-display, serif)',color:'var(--fg-1)'}}>{FH_QUOTE}</span></div>,
<div key="a" style={{...face,transform:`rotateY(180deg) translateZ(${H}px)`,background:'var(--teal-400)',color:'#04191A'}}><span style={{font:'700 13px var(--font-sans)',letterSpacing:'.12em',textTransform:'uppercase'}}>TN Startup Award</span><b style={{font:'700 96px/1 var(--font-display, serif)'}}>2023</b><span style={{font:'600 17px var(--font-sans)'}}>Title Winner</span></div>,
<div key="r" style={{...face,transform:`rotateY(270deg) translateZ(${H}px)`,background:'#0E3132'}}><span style={fhEyebrow}>Reach</span><b style={{font:'700 88px/1 var(--font-display, serif)',color:'var(--fg-1)'}}>12,000+</b><span style={{font:'600 17px var(--font-sans)',color:'var(--fg-2)'}}>individuals trained across 160+ institutions</span></div>];
return <FhSection r={root}>
<FhCopy/>
<div className="fh-stage" onClick={()=>setF(v=>v+1)} style={{position:'absolute',right:120,top:'50%',width:520,height:560,marginTop:-280,perspective:1500,cursor:'pointer'}}>
{fhGlow(260,280,560)}
<div ref={tilt} style={{position:'absolute',left:'50%',top:'50%',width:S,height:S,margin:-H,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transition:'transform 1.1s cubic-bezier(.7,0,.2,1)',transform:`rotateY(${-f*90}deg)`}}>{faces}</div></div>
<div style={{position:'absolute',left:'50%',bottom:0,width:340,height:40,marginLeft:-170,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(0,0,0,.65),transparent)'}}></div>
</div>
<div style={{position:'absolute',right:120,bottom:34,display:'flex',gap:8}}>{[0,1,2,3].map(i=><span key={i} style={{width:28,height:3,background:((f%4)+4)%4===i?'var(--teal-400)':'var(--border-1)'}}></span>)}</div>
</FhSection>;}

const FOUNDER_HERO_VARIANTS=[['2a','Portrait monolith',FhMonolith,'Deep-extruded photo slab with cursor-tracked glare and teal edge light, corner brackets, a spinning 3D TN Startup 2023 coin, an orbit ring, a grid floor and four bobbing credential chips that face the viewer.'],['2b','Career helix',FhHelix,'Organisations and credentials spiral around a vertical axis, ending on the 2023 award. Cursor speeds/skews the spin.'],['2c','Depth tunnel',FhTunnel,'The founder quote and milestones fly out of depth toward the viewer; cursor shifts the vanishing point.'],['2d','Profile cube',FhCube,'A 3D cube turns face by face: photo → philosophy → award → reach. Auto-rotates; click to advance.']];
Object.assign(window,{FOUNDER_HERO_VARIANTS});
