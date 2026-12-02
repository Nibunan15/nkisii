const {Button}=window.NKisiDesignSystem_91614a;
const E='cubic-bezier(.2,.8,.2,1)';
const LOGO='https://nkisi.in/wp-content/uploads/2024/07/NKISI_Trans-WhiteText-1024x1024.png';
const T={lead:'Inspired by intelligence, adaptability, and communication excellence, N’kisi represents the power of transformation through thinking, strategy, and human potential.',
p1:<>N’kisi is a grey parrot believed to exhibit advanced English-speaking abilities and other cognitive skills. He reportedly had a vocabulary of around 950 words, which he used in context—often forming complete sentences. He also approximated verb forms to maintain correct tense (such as saying <em style={{color:'var(--teal-300)'}}>flied</em> when unaware of the past tense <em style={{color:'var(--teal-300)'}}>flew</em>) and did not rely solely on memorized phrases to express his thoughts.</>,
p2:'N’kisi was also said to recognize photographic images, name objects (within his vocabulary) depicted in photos, and invent new terms for unfamiliar items by combining known words. However, there is ongoing debate over whether parrots are truly capable of using language meaningfully or merely mimic human speech. Some scientific studies—most notably those conducted over a 30-year period by Irene Pepperberg with a grey parrot named Alex—have suggested that parrots can use words purposefully in linguistic tasks. These findings have been featured in numerous media reports and continue to fuel interest in avian intelligence.'};
const FACTS=[['950','Words used in context'],['“Flied”','Grammar of his own'],['Photos','Named what he saw'],['30 yrs','Of parrot research']];
const wrapA={maxWidth:1200,margin:'0 auto',padding:'120px 24px',boxSizing:'border-box',position:'relative'};
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const Arrow=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M8 7h9v9"/></svg>;
const More=()=><a href="https://en.wikipedia.org/wiki/Grey_parrot" target="_blank" rel="noopener" style={{alignSelf:'flex-start',display:'inline-flex',alignItems:'center',gap:6,font:'var(--text-label)'}}>Know more about it <Arrow/></a>;
const an=(on,n,d,del)=>on?`${n} ${d}s ${E} ${del}s both`:'none';

function useInView(){const ref=React.useRef(null);const [on,setOn]=React.useState(false);
React.useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect()}},{threshold:0});ref.current&&io.observe(ref.current);return()=>io.disconnect()},[]);return [ref,on];}
function useTilt(){const ref=React.useRef(null);const [t,setT]=React.useState({x:0,y:0});
return [ref,t,{onMouseMove:e=>{const r=ref.current.getBoundingClientRect();setT({x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5})},onMouseLeave:()=>setT({x:0,y:0})}];}
function Title({on,text,accent}){const words=String(text).split(' ');return <h2 style={{margin:0,font:'var(--text-h1)',fontSize:'clamp(36px,4.4vw,56px)',letterSpacing:'-0.01em',color:'var(--fg-1)'}}>{words.map((w,i)=><span key={i} style={{display:'inline-block',overflow:'hidden',verticalAlign:'top',paddingBottom:'.08em',marginRight:'.25em'}}><span data-anim="1" style={{display:'inline-block',color:w===accent?'var(--teal-400)':undefined,animation:an(on,'abRise',1,.15+i*.1)}}>{w}</span></span>)}</h2>;}
const Intro=({on,center})=><div style={{display:'flex',flexDirection:'column',gap:20,alignItems:center?'center':'flex-start',textAlign:center?'center':'left'}}>
<div data-anim="1" style={{display:'flex',alignItems:'center',gap:14,animation:an(on,'abFade',.8,.05)}}><span style={{width:40,height:1,background:'var(--teal-400)'}}></span><span style={eb}>Who we are</span>{center&&<span style={{width:40,height:1,background:'var(--teal-400)'}}></span>}</div>
<Title on={on} accent="Global" text="N'kisi Global Consulting"/>
<p data-anim="1" style={{margin:0,font:'var(--text-body-lg)',fontSize:18,color:'var(--fg-2)',maxWidth:560,textWrap:'pretty',animation:an(on,'abBlur',.9,.5)}}>{T.lead}</p></div>;
const Grid=()=><div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)',backgroundSize:'64px 64px',maskImage:'radial-gradient(ellipse at 50% 50%,#000,transparent 70%)',WebkitMaskImage:'radial-gradient(ellipse at 50% 50%,#000,transparent 70%)',pointerEvents:'none'}}></div>;
const Sec=({children,bg})=><section style={{position:'relative',overflow:'hidden',background:bg||'var(--ink-950)'}}>{children}</section>;

/* A — Orbit: logo floats in 3D with facet shards orbiting on a tilted ring */
function AboutOrbit(){const [ref,on]=useInView();const [sref,t,h]=useTilt();const [more,setMore]=React.useState(false);
const shards=[0,45,90,135,180,225,270,315].map((a,i)=>({a,s:[26,16,34,14,22,30,18,12][i],cp:['polygon(50% 0,100% 100%,0 80%)','polygon(0 0,100% 30%,40% 100%)','polygon(20% 0,100% 60%,0 100%)','polygon(50% 0,100% 100%,0 100%)'][i%4],o:[.9,.55,.75,.45,.8,.6,.5,.7][i]}));
return <Sec><Grid/><div ref={ref} style={{...wrapA,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,440px),1fr))',gap:64,alignItems:'center'}}>
<div style={{display:'flex',flexDirection:'column',gap:16}}><Intro on={on}/>
<div ref={sref} {...h} style={{position:'relative',height:440,perspective:1100,display:'flex',alignItems:'center',justifyContent:'center'}}>
<div data-anim="1" style={{position:'relative',width:360,height:360,transformStyle:'preserve-3d',transform:`rotateX(${(-t.y*22).toFixed(2)}deg) rotateY(${(t.x*28).toFixed(2)}deg)`,transition:'transform .9s '+E,animation:an(on,'abStageIn',1.4,.2)}}>
<div data-anim="1" style={{position:'absolute',inset:-40,borderRadius:'50%',background:'radial-gradient(circle,rgba(68,224,226,.28),rgba(68,224,226,0) 65%)',transform:'translateZ(-120px)',animation:'abGlow 6s ease-in-out infinite'}}></div>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:'rotateX(72deg)'}}>
<div data-anim="1" style={{position:'absolute',inset:-10,border:'1px solid rgba(68,224,226,.35)',borderRadius:'50%',transformStyle:'preserve-3d',animation:'abSpin 18s linear infinite'}}>
{shards.map((s,i)=><div key={i} style={{position:'absolute',left:'50%',top:'50%',width:s.s,height:s.s,margin:-s.s/2,transformStyle:'preserve-3d',transform:`rotateZ(${s.a}deg) translateX(190px) rotateX(-72deg)`}}><div data-anim="1" style={{width:'100%',height:'100%',background:`linear-gradient(135deg,rgba(186,244,244,${s.o}),rgba(21,130,141,${s.o*.8}))`,clipPath:s.cp,animation:`abTumble ${6+i}s ease-in-out ${i*.3}s infinite alternate`}}></div></div>)}</div>
<div data-anim="1" style={{position:'absolute',inset:50,border:'1px dashed rgba(255,255,255,.12)',borderRadius:'50%',animation:'abSpinR 30s linear infinite'}}></div></div>
<div data-anim="1" style={{position:'absolute',inset:30,transform:'translateZ(70px)',animation:'abBob 6s ease-in-out infinite'}}><img src={LOGO} alt="N'kisi" style={{width:'100%',height:'100%',objectFit:'contain',filter:'drop-shadow(0 24px 30px rgba(0,0,0,.55))'}}/></div>
</div></div></div>
<div data-anim="1" style={{position:'relative',animation:an(on,'abCard',1.1,.4)}}>
<div style={{position:'absolute',inset:-1,background:'linear-gradient(140deg,rgba(68,224,226,.6),rgba(68,224,226,0) 35%,rgba(68,224,226,0) 70%,rgba(68,224,226,.35))',clipPath:'var(--clip-chamfer-lg)'}}></div>
<div style={{position:'relative',margin:1,background:'linear-gradient(180deg,var(--ink-800),var(--ink-900))',clipPath:'var(--clip-chamfer-lg)',padding:'40px 40px 36px',display:'flex',flexDirection:'column',gap:20}}>
<span style={eb}>Inspiration behind our logo</span><div style={{font:'var(--text-h2)',color:'var(--fg-1)'}}>African grey parrot</div>
<div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:1,background:'var(--border-1)',border:'1px solid var(--border-1)'}}>{FACTS.slice(0,3).map(([n,l],i)=><div key={n} style={{background:'var(--ink-950)',padding:'16px 14px',display:'flex',flexDirection:'column',gap:6}}><span style={{font:'600 24px/1 var(--font-display)',color:i===0?'var(--teal-400)':'var(--fg-1)'}}>{n}</span><span style={{fontSize:12,color:'var(--fg-3)',lineHeight:1.35}}>{l}</span></div>)}</div>
<p style={{margin:0,color:'var(--fg-2)',lineHeight:1.65}}>{T.p1}</p>
<div style={{display:'grid',gridTemplateRows:more?'1fr':'0fr',transition:'grid-template-rows .5s '+E}}><div style={{overflow:'hidden'}}><p style={{margin:0,color:'var(--fg-3)',lineHeight:1.65}}>{T.p2}</p></div></div>
<div style={{display:'flex',gap:20,alignItems:'center',flexWrap:'wrap',paddingTop:16,borderTop:'1px solid var(--border-1)'}}><button onClick={()=>setMore(!more)} style={{background:'none',border:0,padding:0,cursor:'pointer',display:'inline-flex',alignItems:'center',gap:8,color:'var(--fg-1)',font:'var(--text-label)'}}><span style={{width:22,height:22,display:'inline-flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--teal-400)',fontSize:16,transition:'transform .3s',transform:more?'rotate(45deg)':'none'}}>+</span>{more?'Show less':'Read the full story'}</button><More/></div>
</div></div></div></Sec>;}

/* B — Flip: a large 3D card; logo on the front, the story on the back */
function AboutFlip(){const [ref,on]=useInView();const [flip,setFlip]=React.useState(false);const [sref,t,h]=useTilt();
return <Sec><Grid/><div ref={ref} style={{...wrapA,display:'flex',flexDirection:'column',alignItems:'center',gap:56}}>
<Intro on={on} center/>
<div ref={sref} {...h} style={{width:'min(100%,860px)',height:480,perspective:1600}}>
<div data-anim="1" style={{position:'relative',width:'100%',height:'100%',transformStyle:'preserve-3d',transform:`rotateY(${flip?180:0}deg) rotateX(${(-t.y*8).toFixed(2)}deg) rotateY(${(t.x*10).toFixed(2)}deg)`,transition:'transform 1.1s '+E,animation:an(on,'abFlipIn',1.4,.4)}}>
<div style={{position:'absolute',inset:0,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',background:'radial-gradient(circle at 30% 40%,rgba(68,224,226,.18),rgba(68,224,226,0) 55%),var(--ink-800)',border:'1px solid rgba(68,224,226,.35)',clipPath:'var(--clip-chamfer-lg)',display:'grid',gridTemplateColumns:'1fr 1fr',alignItems:'center',padding:48,gap:40,boxSizing:'border-box'}}>
<div style={{transform:'translateZ(60px)',display:'flex',justifyContent:'center'}}><img data-anim="1" src={LOGO} alt="N'kisi" style={{width:'100%',maxWidth:300,animation:'abBob 6s ease-in-out infinite',filter:'drop-shadow(0 20px 30px rgba(0,0,0,.5))'}}/></div>
<div style={{display:'flex',flexDirection:'column',gap:16}}><span style={eb}>Inspiration behind our logo</span><div style={{font:'var(--text-h1)',fontSize:40,color:'var(--fg-1)'}}>African grey parrot</div><p style={{margin:0,color:'var(--fg-3)'}}>A parrot with a vocabulary of around 950 words — and the reason our mark looks the way it does.</p><div><Button onClick={()=>setFlip(true)}>Turn the card ⟳</Button></div></div></div>
<div style={{position:'absolute',inset:0,transform:'rotateY(180deg)',backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',background:'var(--ink-900)',border:'1px solid var(--border-2)',clipPath:'var(--clip-chamfer-lg)',padding:'40px 48px',boxSizing:'border-box',display:'flex',flexDirection:'column',gap:14,overflow:'auto'}}>
<span style={eb}>The story</span><p style={{margin:0,color:'var(--fg-2)',lineHeight:1.65}}>{T.p1}</p><p style={{margin:0,color:'var(--fg-3)',lineHeight:1.6,fontSize:14}}>{T.p2}</p>
<div style={{display:'flex',gap:20,alignItems:'center',marginTop:'auto'}}><Button variant="secondary" size="sm" onClick={()=>setFlip(false)}>← Back to logo</Button><More/></div></div>
</div></div></div></Sec>;}

/* C — Exploded layers: logo split into stacked glass planes that separate in depth on hover/scroll */
function AboutLayers(){const [ref,on]=useInView();const [sref,t,h]=useTilt();const [hov,setHov]=React.useState(false);
const L=[{z:-120,o:.25,c:'rgba(68,224,226,.12)'},{z:-60,o:.45,c:'rgba(68,224,226,.08)'},{z:0,o:1,c:'transparent'}];
return <Sec bg="linear-gradient(180deg,var(--ink-950),var(--ink-900))"><div ref={ref} style={{...wrapA,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,440px),1fr))',gap:64,alignItems:'center'}}>
<div ref={sref} {...h} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>{setHov(false);h.onMouseLeave()}} style={{height:520,perspective:1200,display:'flex',alignItems:'center',justifyContent:'center',order:0}}>
<div data-anim="1" style={{position:'relative',width:380,height:380,transformStyle:'preserve-3d',transform:`rotateX(${(18-t.y*20).toFixed(2)}deg) rotateY(${(-24+t.x*40).toFixed(2)}deg)`,transition:'transform 1s '+E,animation:an(on,'abFade',1,.2)}}>
{L.map((l,i)=><div key={i} style={{position:'absolute',inset:0,transform:`translateZ(${on?(hov?l.z*1.8:l.z):0}px)`,transition:`transform 1.2s ${E} ${.3+i*.1}s`,background:l.c,border:i<2?'1px solid rgba(68,224,226,.3)':'none',clipPath:'var(--clip-chamfer-lg)',display:'flex',alignItems:'center',justifyContent:'center'}}><img src={LOGO} alt="" style={{width:'80%',opacity:l.o,filter:i<2?'blur(1px) grayscale(1) brightness(1.4)':'drop-shadow(0 20px 30px rgba(0,0,0,.6))'}}/></div>)}
<div style={{position:'absolute',left:'10%',right:'10%',bottom:-60,height:30,borderRadius:'50%',background:'radial-gradient(ellipse,rgba(68,224,226,.25),transparent 70%)',transform:'rotateX(90deg)'}}></div>
</div></div>
<div style={{display:'flex',flexDirection:'column',gap:28}}><Intro on={on}/>
<div style={{display:'flex',flexDirection:'column',gap:12}}><span style={eb}>Inspiration behind our logo · African grey parrot</span>
<p style={{margin:0,color:'var(--fg-2)',lineHeight:1.65}}>{T.p1}</p></div>
<div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:12,perspective:900}}>{FACTS.map(([n,l],i)=><div key={n} data-anim="1" style={{background:'var(--ink-800)',border:'1px solid var(--border-1)',padding:'18px 18px',animation:an(on,'abTile',.9,.6+i*.12),transformOrigin:'top'}}><div style={{font:'600 28px/1 var(--font-display)',color:i===0?'var(--teal-400)':'var(--fg-1)'}}>{n}</div><div style={{fontSize:13,color:'var(--fg-3)',marginTop:6}}>{l}</div></div>)}</div>
<More/></div></div></Sec>;}

/* D — Carousel: fact panels revolve around the logo on a 3D ring */
function AboutCarousel(){const [ref,on]=useInView();const [i,setI]=React.useState(0);const [pause,setPause]=React.useState(false);
const P=[['950','words','He used his vocabulary in context — often forming complete sentences.'],['“Flied”','grammar','He approximated verb forms when he didn’t know the past tense “flew”.'],['Photos','recognition','He named objects within his vocabulary that he saw in photographs.'],['New','words','He invented terms for unfamiliar things by combining words he knew.'],['30 yrs','research','Irene Pepperberg’s studies with a parrot named Alex suggested purposeful word use.']];
React.useEffect(()=>{if(pause)return;const t=setInterval(()=>setI(x=>x+1),3200);return()=>clearInterval(t)},[pause]);
const n=P.length,step=360/n,cur=((i%n)+n)%n;
return <Sec><Grid/><div ref={ref} style={{...wrapA,display:'flex',flexDirection:'column',alignItems:'center',gap:40}}>
<Intro on={on} center/>
<div onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)} style={{position:'relative',width:'100%',height:460,perspective:1400,display:'flex',alignItems:'center',justifyContent:'center'}}>
<img data-anim="1" src={LOGO} alt="N'kisi" style={{position:'absolute',width:220,zIndex:2,animation:'abBob 6s ease-in-out infinite',filter:'drop-shadow(0 20px 30px rgba(0,0,0,.6))',pointerEvents:'none'}}/>
<div data-anim="1" style={{position:'absolute',width:260,height:300,transformStyle:'preserve-3d',transform:`translateZ(-420px) rotateY(${-i*step}deg)`,transition:'transform 1.1s '+E,animation:an(on,'abFade',1,.4)}}>
{P.map(([k,l,d],j)=>{const on2=j===cur;return <div key={j} onClick={()=>setI(i+((j-cur+n+Math.floor(n/2))%n)-Math.floor(n/2))} style={{position:'absolute',inset:0,transform:`rotateY(${j*step}deg) translateZ(420px)`,background:on2?'linear-gradient(180deg,rgba(68,224,226,.16),var(--ink-800))':'rgba(19,32,34,.85)',border:'1px solid '+(on2?'var(--teal-400)':'var(--border-1)'),clipPath:'var(--clip-chamfer-md)',padding:24,boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'flex-end',gap:8,cursor:'pointer',opacity:on2?1:.55,transition:'opacity .6s,background .6s'}}><span style={{...eb,color:on2?'var(--teal-400)':'var(--fg-3)'}}>{l}</span><span style={{font:'600 40px/1 var(--font-display)',color:'#fff'}}>{k}</span><span style={{fontSize:14,lineHeight:1.5,color:'var(--fg-2)'}}>{d}</span></div>})}
</div></div>
<div style={{display:'flex',gap:12,alignItems:'center'}}><Button variant="secondary" size="sm" onClick={()=>setI(i-1)}>←</Button>{P.map((_,j)=><span key={j} style={{width:j===cur?28:8,height:3,background:j===cur?'var(--teal-400)':'var(--ink-600)',transition:'width .4s'}}></span>)}<Button variant="secondary" size="sm" onClick={()=>setI(i+1)}>→</Button></div>
<div style={{maxWidth:760,textAlign:'center',display:'flex',flexDirection:'column',gap:14,alignItems:'center'}}><span style={eb}>Inspiration behind our logo · African grey parrot</span><p style={{margin:0,color:'var(--fg-3)',lineHeight:1.65}}>{T.p2}</p><More/></div>
</div></Sec>;}

/* E — Vocabulary sphere: a 3D globe of words revolves through the mark — a nod to N’kisi’s ~950-word vocabulary. */
const VOCAB=['Think','Adapt','Lead','Learn','Speak','Listen','Grow','Shape','Team','Trust','Clarity','Strategy','Purpose','Skill','Change','Excel','Focus','Vision','Courage','Voice','Connect','Execute','Curious','Manifest','People','Business','Insight','Behavior','Culture','Impact','Mindset','Craft','Discover','Inspire','Perform','Transform','Words','Meaning','Context','Potential'];
function AboutSphere(){const [ref,on]=useInView();const box=React.useRef(null);const [,force]=React.useState(0);const [hot,setHot]=React.useState(-1);const [count,setCount]=React.useState(0);
const S=React.useRef({rx:-.25,ry:0,vx:0,vy:.25,tx:0,ty:.25,drag:null,last:0});
const pts=React.useMemo(()=>VOCAB.map((w,i)=>{const n=VOCAB.length,y=1-(i+.5)/n*2,r=Math.sqrt(1-y*y),t=i*2.39996;return {w,x:Math.cos(t)*r,y,z:Math.sin(t)*r}}),[]);
React.useEffect(()=>{let raf;const tick=t=>{const s=S.current;const dt=s.last?Math.min(.05,(t-s.last)/1000):0;s.last=t;
if(!s.drag){const k=hot>=0?0:1;s.vx+=(s.tx*k-s.vx)*Math.min(1,dt*2);s.vy+=(s.ty*k-s.vy)*Math.min(1,dt*2);}
s.rx+=s.vx*dt;s.ry+=s.vy*dt;force(x=>x+1);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[hot]);
React.useEffect(()=>{if(!on)return;let raf,t0;const f=t=>{t0=t0||t;const p=Math.min(1,(t-t0)/1800);setCount(Math.round(950*(1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)},[on]);
const mv=e=>{const s=S.current,r=box.current.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
if(s.drag){s.ry=s.drag.ry+(e.clientX-s.drag.x)*.006;s.rx=s.drag.rx-(e.clientY-s.drag.y)*.006;s.vy=(e.clientX-s.drag.px)*.4;s.vx=-(e.clientY-s.drag.py)*.4;s.drag.px=e.clientX;s.drag.py=e.clientY;}
else{s.ty=.25+nx*1.4;s.tx=-ny*1.2;}};
const dn=e=>{const s=S.current;s.drag={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,rx:s.rx,ry:s.ry};e.currentTarget.setPointerCapture(e.pointerId)};
const upp=()=>{S.current.drag=null};
const lv=()=>{const s=S.current;s.tx=0;s.ty=.25};
const s=S.current,R=250,P=700,cx=Math.cos(s.rx),sx=Math.sin(s.rx),cy=Math.cos(s.ry),sy=Math.sin(s.ry);
const proj=pts.map((p,i)=>{let x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx;z=p.y*sx+z*cx;const k=P/(P-z*R);return {...p,i,X:x*R*k,Y:y*R*k,Z:z,k}});
return <Sec bg="radial-gradient(ellipse at 50% 46%,rgba(21,130,141,.25),transparent 55%),var(--ink-950)"><Grid/><div ref={ref} style={{...wrapA,display:'flex',flexDirection:'column',alignItems:'center',gap:24}}>
<Intro on={on} center/>
<div ref={box} data-anim="1" onPointerMove={mv} onPointerDown={dn} onPointerUp={upp} onPointerCancel={upp} onMouseLeave={lv} style={{position:'relative',width:'min(100%,760px)',height:640,cursor:'grab',touchAction:'none',userSelect:'none',animation:an(on,'abFade',1.2,.4)}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:2*R+40,height:2*R+40,margin:-(R+20),borderRadius:'50%',border:'1px solid rgba(68,224,226,.16)',boxShadow:'inset 0 0 80px rgba(68,224,226,.08)'}}></div>
<div style={{position:'absolute',left:'50%',top:'50%',width:2*R+40,height:(2*R+40)*Math.abs(Math.sin(s.rx+1.2)),margin:`-${(R+20)*Math.abs(Math.sin(s.rx+1.2))}px 0 0 -${R+20}px`,borderRadius:'50%',border:'1px dashed rgba(255,255,255,.08)'}}></div>
<img data-anim="1" src={LOGO} alt="N'kisi" style={{position:'absolute',left:'50%',top:'50%',width:250,height:250,margin:-125,objectFit:'contain',zIndex:50,animation:'abBob 6s ease-in-out infinite',filter:'drop-shadow(0 20px 30px rgba(0,0,0,.7))',pointerEvents:'none'}}/>
{proj.map(p=>{const f=(p.Z+1)/2,h=p.i===hot;return <span key={p.w} onMouseEnter={()=>setHot(p.i)} onMouseLeave={()=>setHot(-1)} style={{position:'absolute',left:'50%',top:'50%',transform:`translate(-50%,-50%) translate(${p.X.toFixed(1)}px,${p.Y.toFixed(1)}px) scale(${(p.k*(h?1.25:1)).toFixed(3)})`,zIndex:p.Z>0?60+Math.round(p.Z*40):Math.round(f*40),font:`${p.i%5===0?700:600} ${p.i%5===0?22:15}px/1 var(--font-${p.i%5===0?'display':'sans'})`,letterSpacing:p.i%5===0?0:'.04em',color:h?'#070E0F':p.i%5===0?'var(--teal-300)':'#E6EEEE',background:h?'var(--teal-400)':'transparent',padding:'4px 8px',opacity:h?1:(.12+.88*f*f).toFixed(2),filter:p.Z<-.3&&!h?`blur(${((-p.Z-.3)*2.5).toFixed(1)}px)`:'none',whiteSpace:'nowrap',cursor:'default'}}>{p.w}</span>})}
<div style={{position:'absolute',left:0,right:0,bottom:6,display:'flex',justifyContent:'center'}}><span style={{font:'var(--text-code)',fontSize:12,color:'var(--fg-3)'}}>Move to steer · drag to spin · hover a word</span></div>
</div>
<div style={{width:'100%',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))',gap:1,background:'var(--border-1)',border:'1px solid var(--border-1)'}}>
<div style={{background:'var(--ink-900)',padding:'32px 28px',display:'flex',flexDirection:'column',gap:10}}><span style={eb}>Inspiration behind our logo</span><div style={{font:'600 72px/1 var(--font-display)',color:'var(--teal-400)',fontVariantNumeric:'tabular-nums'}}>{count}</div><div style={{color:'var(--fg-2)'}}>words in the vocabulary of N’kisi, an African grey parrot — used in context, often as full sentences.</div></div>
<div style={{background:'var(--ink-900)',padding:'32px 28px',display:'flex',flexDirection:'column',gap:12}}><span style={eb}>African grey parrot</span><p style={{margin:0,color:'var(--fg-2)',lineHeight:1.65,fontSize:15}}>{T.p1}</p></div>
<div style={{background:'var(--ink-900)',padding:'32px 28px',display:'flex',flexDirection:'column',gap:12}}><span style={eb}>Beyond mimicry</span><p style={{margin:0,color:'var(--fg-3)',lineHeight:1.6,fontSize:14}}>{T.p2}</p><More/></div>
</div></div></Sec>;}

const ABOUT_VARIANTS=[['1a','Orbit',AboutOrbit,'Logo floats in 3D; facet shards orbit on a tilted ring. Mouse tilts the stage.'],['1b','Flip card',AboutFlip,'Large 3D card — logo on the front, story on the back. Click “Turn the card”.'],['1c','Exploded layers',AboutLayers,'Logo split into glass depth planes that separate on hover.'],['1d','3D carousel',AboutCarousel,'Fact panels revolve around the logo. Auto-plays; hover pauses; click a panel.'],['1e','Vocabulary sphere',AboutSphere,'A 3D globe of words revolves through the mark. Move to steer, drag to spin, hover a word.']];
Object.assign(window,{ABOUT_VARIANTS});
