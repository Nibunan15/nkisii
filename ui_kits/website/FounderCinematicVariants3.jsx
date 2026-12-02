(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const W=1280,H=800;
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'#030809',boxSizing:'border-box'};
const NAME='Ajith Selvaraju';const QUOTE='“Clarity in thinking creates excellence in execution.”';
const BIO='Internationally certified trainer in Design & Facilitation of Experiential Learning (IIPE, Canada), certified “GOAL” facilitator and Tamil Nadu Startup Award 2023 title winner.';
const Photo=({style})=><div style={{position:'absolute',inset:0,background:'#1A2A2C',overflow:'hidden',...style}}><image-slot id="founder-photo" shape="rect" fit="cover" placeholder="Drop Ajith's photo here"></image-slot></div>;
const Ctas=()=><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Button size="lg">Read founder's profile</Button><Button size="lg" variant="secondary">Work with Ajith</Button></div>;
const Replay=({on})=><button onClick={on} style={{all:'unset',cursor:'pointer',position:'absolute',right:32,bottom:22,zIndex:80,font:'var(--text-label)',color:'rgba(255,255,255,.55)'}}>↻ Replay</button>;
function useG(build){const root=React.useRef();const tl=React.useRef();React.useEffect(()=>{const g=window.gsap;if(!g)return;const el=root.current;const ctx=g.context(()=>{tl.current=build(g,s=>el.querySelectorAll(s),el)},el);return()=>ctx.revert()},[]);return [root,()=>tl.current&&tl.current.restart()];}
const tilt=(g,q,el,sel,ax=10,ay=6)=>{const rx=g.quickTo(q(sel),'rotationX',{duration:.9,ease:'power3'}),ry=g.quickTo(q(sel),'rotationY',{duration:.9,ease:'power3'});el.onpointermove=e=>{const r=el.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*ax);rx(((e.clientY-r.top)/r.height-.5)*-ay)};el.onpointerleave=()=>{rx(0);ry(0)}};
const Chars=({w,color})=>w.split('').map((c,j)=><span key={j} data-ch="1" style={{display:'inline-block',whiteSpace:'pre',color}}>{c}</span>);

/* 6a - Cover story: a magazine cover rises off the table, photo wipes in, giant name lands */
function F6Cover(){const [root,replay]=useG((g,q,el)=>{
g.set(q('[data-cover]'),{transformPerspective:1600,rotationX:62,y:220,z:-400,opacity:0});g.set(q('[data-photo]'),{clipPath:'polygon(100% 0,100% 0,100% 100%,100% 100%)'});g.set(q('[data-img]'),{scale:1.25});
g.set(q('[data-ch]'),{yPercent:110,opacity:0});g.set(q('[data-rise]'),{y:20,opacity:0});g.set(q('[data-rule]'),{scaleX:0});g.set(q('[data-stamp]'),{scale:2.4,opacity:0,rotation:-24});
const T=g.timeline({defaults:{ease:'power3.out'}});
T.to(q('[data-cover]'),{opacity:1,duration:.5},0).to(q('[data-cover]'),{rotationX:0,y:0,z:0,duration:2,ease:'expo.out'},0)
.to(q('[data-photo]'),{clipPath:'polygon(18% 0,100% 0,100% 100%,0% 100%)',duration:1.3,ease:'expo.inOut'},.7)
.to(q('[data-img]'),{scale:1,duration:2.2},.7)
.to(q('[data-rule]'),{scaleX:1,duration:.8,stagger:.1,ease:'power2.inOut'},1.1)
.to(q('[data-ch]'),{yPercent:0,opacity:1,duration:.9,stagger:.04,ease:'expo.out'},1.4)
.to(q('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.1},1.9)
.to(q('[data-stamp]'),{scale:1,opacity:1,rotation:-12,duration:.7,ease:'back.out(2)'},2.5);
tilt(g,q,el,'[data-tiltc]',6,4);return T;});
return <section ref={root} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 60%,#0C2224,#030809 75%)',perspective:1600}}>
<div data-tiltc="1" style={{position:'absolute',left:70,top:56,width:1140,height:688,transformStyle:'preserve-3d'}}>
<div data-cover="1" style={{position:'absolute',inset:0,background:'#0A1516',border:'1px solid var(--border-1)',boxShadow:'0 50px 120px rgba(0,0,0,.7)',overflow:'hidden'}}>
<div data-photo="1" style={{position:'absolute',left:420,top:0,right:0,bottom:0,overflow:'hidden'}}><div data-img="1" style={{position:'absolute',inset:0}}><Photo/></div><div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(10,21,22,.85),transparent 40%)'}}></div></div>
<div style={{position:'absolute',left:48,right:48,top:30,display:'flex',justifyContent:'space-between',alignItems:'center'}}><span data-rise="1" style={{font:'700 13px var(--font-mono)',letterSpacing:'.2em',color:'var(--fg-accent)',whiteSpace:'nowrap'}}>N’KISI · THE FOUNDER ISSUE</span><span data-rise="1" style={{font:'600 12px var(--font-mono)',color:'var(--fg-3)',letterSpacing:'.12em',whiteSpace:'nowrap'}}>ABOUT THE FOUNDER</span></div>
<span data-rule="1" style={{position:'absolute',left:48,right:48,top:62,height:1,background:'var(--teal-400)',transformOrigin:'left'}}></span>
<h2 aria-label={NAME} style={{position:'absolute',left:44,top:110,margin:0,font:'800 128px/.88 var(--font-display, serif)',letterSpacing:'-.04em',textTransform:'uppercase',display:'flex',flexDirection:'column',mixBlendMode:'normal'}}>{NAME.split(' ').map((w,i)=><span key={w} aria-hidden="true" style={{display:'flex',overflow:'hidden',paddingBottom:'.04em'}}><Chars w={w} color={i?'#fff':'var(--teal-400)'}/></span>)}</h2>
<div style={{position:'absolute',left:48,top:380,width:400,display:'flex',flexDirection:'column',gap:18}}>
<span data-rise="1" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em'}}>FOUNDER &amp; CEO</span>
<blockquote data-rise="1" style={{margin:0,font:'var(--text-h3)',fontSize:24,lineHeight:1.3,color:'#fff',textWrap:'balance'}}>{QUOTE}</blockquote>
<p data-rise="1" style={{margin:0,font:'var(--text-body)',fontSize:15.5,lineHeight:1.55,color:'var(--fg-2)'}}>{BIO}</p>
<div data-rise="1"><Ctas/></div></div>
<div data-stamp="1" style={{position:'absolute',right:56,top:110,width:150,height:150,borderRadius:'50%',background:'var(--teal-400)',color:'#04191A',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',gap:2,boxShadow:'0 20px 40px rgba(0,0,0,.4)'}}><span style={{font:'700 11px var(--font-sans)',letterSpacing:'.12em'}}>TN STARTUP</span><span style={{font:'800 40px/1 var(--font-display, serif)'}}>2023</span><span style={{font:'700 11px var(--font-sans)',letterSpacing:'.12em'}}>TITLE WINNER</span></div>
<div style={{position:'absolute',right:48,bottom:28,display:'flex',gap:28}}>{[['12,000+','trained'],['IIPE','Canada'],['GOAL','facilitator']].map(([a,b])=><div key={a} data-rise="1" style={{display:'flex',flexDirection:'column',gap:2,padding:'10px 14px',background:'rgba(7,14,15,.75)'}}><span style={{font:'700 22px/1 var(--font-display, serif)',color:'#fff'}}>{a}</span><span style={{font:'600 12px var(--font-sans)',color:'var(--fg-2)'}}>{b}</span></div>)}</div>
</div></div>
<Replay on={replay}/></section>;}

/* 6b - The journey: the camera tracks along a 3D path of milestones and arrives at him */
const MS=[['PSG College of Technology','Proud alumnus','school'],['Knowledge Business School','MBA - Finance & Marketing','graduation-cap'],['IIPE, Canada','Design & Facilitation of Experiential Learning','award'],['Life Academy','Certified “GOAL” facilitator','badge-check'],['Tamil Nadu Startup Award','2023 · Title Winner','trophy'],['12,000+','individuals trained','users']];
function F6Journey(){const GAP=380;const [root,replay]=useG((g,q,el)=>{
const cards=[...q('[data-ms]')];
g.set(q('[data-track]'),{x:300});g.set(cards,{opacity:.25,scale:.85});g.set(q('[data-line]'),{scaleX:0});g.set(q('[data-final]'),{opacity:0,y:30});g.set(q('[data-photo]'),{clipPath:'inset(50% 50% 50% 50%)'});g.set(q('[data-path]'),{opacity:1});g.set(q('[data-ch]'),{yPercent:110});g.set(q('[data-rise]'),{y:20,opacity:0});
const T=g.timeline({defaults:{ease:'power3.inOut'}});
T.to(q('[data-line]'),{scaleX:1,duration:6.4,ease:'none'},0);
cards.forEach((c,i)=>{const at=.3+i*1;T.to(q('[data-track]'),{x:-i*GAP,duration:.9},at).to(c,{opacity:1,scale:1,duration:.6,ease:'back.out(1.6)'},at+.3).to(c,{opacity:.4,scale:.9,duration:.5},at+1)});
T.to(q('[data-path]'),{opacity:0,y:-40,duration:.8},6.4)
.to(q('[data-photo]'),{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'expo.inOut'},6.6)
.to(q('[data-final]'),{opacity:1,y:0,duration:.8,ease:'power3.out'},6.6)
.to(q('[data-ch]'),{yPercent:0,duration:.9,stagger:.035,ease:'expo.out'},6.9)
.to(q('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.1,ease:'power3.out'},7.3);
tilt(g,q,el,'[data-tiltj]',8,5);return T;});
const icoC={};const Ico=({n,s=22})=>{const k=n.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('');const ic=window.lucide&&lucide.icons&&lucide.icons[k];return <span style={{width:s,height:s,display:'inline-flex'}} dangerouslySetInnerHTML={{__html:ic?lucide.createElement(ic).outerHTML.replace(/width="24"/,'width="'+s+'"').replace(/height="24"/,'height="'+s+'"'):''}}></span>};
return <section ref={root} style={{...sec,perspective:1200}}>
<div data-path="1" style={{position:'absolute',inset:0}}>
<div style={{position:'absolute',left:96,top:72,display:'flex',flexDirection:'column',gap:10}}><span style={eb}>About the founder</span><span style={{font:'700 30px var(--font-display, serif)',color:'#fff'}}>The journey of Ajith Selvaraju</span></div>
<div data-tiltj="1" style={{position:'absolute',left:0,right:0,top:250,height:360,transformStyle:'preserve-3d',transform:'rotateX(18deg)'}}>
<div data-track="1" style={{position:'absolute',left:460,top:0,height:360,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',left:0,top:300,width:GAP*(MS.length-1)+20,height:2,background:'rgba(68,224,226,.2)'}}><div data-line="1" style={{position:'absolute',inset:0,background:'var(--teal-400)',boxShadow:'0 0 14px rgba(68,224,226,.8)',transformOrigin:'left'}}></div></div>
{MS.map(([a,b,ic],i)=><div key={a} data-ms="1" style={{position:'absolute',left:i*GAP-140,top:0,width:300,height:260,boxSizing:'border-box',padding:26,display:'flex',flexDirection:'column',gap:12,background:i===MS.length-1?'var(--teal-400)':'#132022',border:'1px solid rgba(68,224,226,.45)',transformOrigin:'50% 100%'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',color:i===MS.length-1?'#04191A':'var(--fg-accent)'}}><Ico n={ic}/><span style={{font:'700 13px var(--font-mono)'}}>0{i+1}</span></div>
<span style={{marginTop:'auto',font:'700 28px/1.1 var(--font-display, serif)',color:i===MS.length-1?'#04191A':'#fff'}}>{a}</span><span style={{font:'500 15px/1.4 var(--font-sans)',color:i===MS.length-1?'#04191A':'var(--fg-2)'}}>{b}</span>
<span style={{position:'absolute',left:146,top:294,width:12,height:12,borderRadius:'50%',background:'var(--teal-400)',boxShadow:'0 0 12px rgba(68,224,226,.9)'}}></span></div>)}
</div></div></div>
<div data-final="1" style={{position:'absolute',inset:0}}>
<div data-photo="1" style={{position:'absolute',left:150,top:120,width:440,height:560,border:'1px solid var(--border-1)',overflow:'hidden'}}><Photo/></div>
<div style={{position:'absolute',left:700,top:0,bottom:0,width:490,display:'flex',flexDirection:'column',justifyContent:'center',gap:20}}>
<span data-rise="1" style={eb}>About the founder</span>
<h2 aria-label={NAME} style={{margin:0,font:'var(--text-display)',fontSize:64,lineHeight:1,display:'flex',flexDirection:'column'}}>{NAME.split(' ').map((w,i)=><span key={w} aria-hidden="true" style={{display:'flex',overflow:'hidden',paddingBottom:'.06em'}}><Chars w={w} color={i?'#fff':'var(--teal-400)'}/></span>)}</h2>
<span data-rise="1" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em'}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<blockquote data-rise="1" style={{margin:0,paddingLeft:18,borderLeft:'2px solid var(--teal-400)',font:'var(--text-h3)',fontSize:22,lineHeight:1.35,color:'#fff'}}>{QUOTE}</blockquote>
<div data-rise="1"><Ctas/></div></div></div>
<Replay on={replay}/></section>;}

/* 6c - Name window: the photo lives inside giant letters, which split apart in 3D to reveal him */
function F6Letters(){const [root,replay]=useG((g,q,el)=>{
const L=[...q('[data-big] > span')];
g.set(q('[data-mask]'),{opacity:1});g.set(L,{yPercent:80,opacity:0,rotationX:-70,transformPerspective:800});g.set(q('[data-img]'),{scale:1.5});g.set(q('[data-frame]'),{opacity:0,scale:.9});g.set(q('[data-rise]'),{y:20,opacity:0});g.set(q('[data-ch]'),{yPercent:110});
const T=g.timeline({defaults:{ease:'power3.out'}});
T.to(L,{yPercent:0,opacity:1,rotationX:0,duration:1.1,stagger:.08,ease:'expo.out'},.2)
.to(q('[data-img]'),{scale:1.15,duration:2.6,ease:'power2.out'},.2)
.to(L,{x:(i)=>(i-2)*260,z:(i)=>200+Math.abs(i-2)*120,rotationY:(i)=>(i-2)*-28,opacity:0,duration:1.4,ease:'expo.inOut',stagger:{each:.04,from:'center'}},2.4)
.to(q('[data-mask]'),{opacity:0,duration:1.1,ease:'power2.inOut'},2.5)
.to(q('[data-img]'),{scale:1,duration:1.6,ease:'expo.inOut'},2.5)
.to(q('[data-win]'),{left:150,top:120,width:440,height:560,duration:1.6,ease:'expo.inOut'},2.6)
.to(q('[data-frame]'),{opacity:.55,scale:1,duration:.9},3.6)
.to(q('[data-ch]'),{yPercent:0,duration:.9,stagger:.035,ease:'expo.out'},3.4)
.to(q('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.1},3.8);
tilt(g,q,el,'[data-win]',8,5);return T;});
return <section ref={root} style={{...sec,perspective:1200}}>
<div data-frame="1" style={{position:'absolute',left:174,top:144,width:440,height:560,border:'1px solid var(--teal-400)'}}></div>
<div data-win="1" style={{position:'absolute',left:0,top:0,width:W,height:H,overflow:'hidden'}}>
<div data-img="1" style={{position:'absolute',inset:0}}><Photo/></div>
<div data-mask="1" style={{position:'absolute',inset:0,background:'#000',mixBlendMode:'multiply',display:'flex',alignItems:'center',justifyContent:'center'}}>
<div data-big="1" style={{display:'flex',font:'900 330px/1 var(--font-display, serif)',letterSpacing:'-.05em',color:'#fff',textTransform:'uppercase',transformStyle:'preserve-3d'}}>{'AJITH'.split('').map((c,i)=><span key={i} style={{display:'inline-block'}}>{c}</span>)}</div></div></div>
<div style={{position:'absolute',left:700,top:0,bottom:0,width:490,display:'flex',flexDirection:'column',justifyContent:'center',gap:20,zIndex:5}}>
<span data-rise="1" style={eb}>About the founder</span>
<h2 aria-label={NAME} style={{margin:0,font:'var(--text-display)',fontSize:64,lineHeight:1,display:'flex',flexDirection:'column'}}>{NAME.split(' ').map((w,i)=><span key={w} aria-hidden="true" style={{display:'flex',overflow:'hidden',paddingBottom:'.06em'}}><Chars w={w} color={i?'#fff':'var(--teal-400)'}/></span>)}</h2>
<span data-rise="1" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em'}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<blockquote data-rise="1" style={{margin:0,paddingLeft:18,borderLeft:'2px solid var(--teal-400)',font:'var(--text-h3)',fontSize:22,lineHeight:1.35,color:'#fff'}}>{QUOTE}</blockquote>
<p data-rise="1" style={{margin:0,font:'var(--text-body)',fontSize:16.5,lineHeight:1.6,color:'var(--fg-2)'}}>{BIO}</p>
<div data-rise="1"><Ctas/></div></div>
<Replay on={replay}/></section>;}

/* 6d - Kinetic slats: the portrait is cut into 3D prisms that turn to spell his quote, then turn back */
const NS=8,QS=['Clarity','in','thinking','creates','excellence','in','execution','.'];
function F6Slats(){const PW=440,PH=560,SW=PW/NS;const [root,replay]=useG((g,q,el)=>{
const S=[...q('[data-slat]')];
g.set(S,{rotationY:-90,opacity:0});g.set(q('[data-rise]'),{y:20,opacity:0});g.set(q('[data-ch]'),{yPercent:110});
const T=g.timeline({defaults:{ease:'power3.out'}});
T.to(S,{opacity:1,duration:.3,stagger:.05},.1).to(S,{rotationY:0,duration:1.1,stagger:.07,ease:'expo.out'},.1)
.to(q('[data-ch]'),{yPercent:0,duration:.9,stagger:.035,ease:'expo.out'},1)
.to(q('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.1},1.4);
const loop=g.timeline({repeat:-1,repeatDelay:3.2,delay:4});
loop.to(S,{rotationY:90,duration:1,stagger:.06,ease:'power3.inOut'}).to(S,{rotationY:0,duration:1,stagger:.06,ease:'power3.inOut'},'+=2.2');
tilt(g,q,el,'[data-tilts]',10,6);return T;});
return <section ref={root} style={{...sec,background:'radial-gradient(ellipse 40% 60% at 28% 50%,#0C2224,#030809 70%)'}}>
<div style={{position:'absolute',left:150,top:120,width:PW,height:PH,perspective:1400}}>
<div data-tilts="1" style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:'translate(24px,24px) translateZ(-60px)',opacity:.5}}></div>
{Array.from({length:NS},(_,i)=><div key={i} data-slat="1" style={{position:'absolute',left:i*SW,top:0,width:SW,height:PH,transformStyle:'preserve-3d',transformOrigin:`50% 50% ${-SW/2}px`}}>
<div style={{position:'absolute',inset:0,overflow:'hidden',backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}><div style={{position:'absolute',left:-i*SW,top:0,width:PW,height:PH}}><Photo/></div></div>
<div style={{position:'absolute',inset:0,background:i%2?'#0E3B40':'var(--teal-400)',transform:`rotateY(-90deg) translateZ(${SW/2}px) translateX(${-SW/2}px)`,transformOrigin:'50% 50%',backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}><span style={{writingMode:'vertical-rl',transform:'rotate(180deg)',font:'800 38px/1 var(--font-display, serif)',letterSpacing:'.02em',textTransform:'uppercase',color:i%2?'#BAF4F4':'#04191A',whiteSpace:'nowrap'}}>{QS[i]}</span></div>
</div>)}
</div></div>
<div style={{position:'absolute',left:700,top:0,bottom:0,width:490,display:'flex',flexDirection:'column',justifyContent:'center',gap:20}}>
<span data-rise="1" style={eb}>About the founder</span>
<h2 aria-label={NAME} style={{margin:0,font:'var(--text-display)',fontSize:64,lineHeight:1,display:'flex',flexDirection:'column'}}>{NAME.split(' ').map((w,i)=><span key={w} aria-hidden="true" style={{display:'flex',overflow:'hidden',paddingBottom:'.06em'}}><Chars w={w} color={i?'#fff':'var(--teal-400)'}/></span>)}</h2>
<span data-rise="1" style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em'}}>FOUNDER &amp; CEO, N’KISI GLOBAL CONSULTING</span>
<p data-rise="1" style={{margin:0,font:'var(--text-body)',fontSize:16.5,lineHeight:1.6,color:'var(--fg-2)'}}>{BIO}</p>
<div data-rise="1" style={{display:'flex',gap:10,flexWrap:'wrap'}}>{['12,000+ trained','IIPE, Canada','TN Startup Award 2023'].map(b=><span key={b} style={{whiteSpace:'nowrap',padding:'8px 12px',border:'1px solid var(--border-2)',font:'600 13px var(--font-sans)',color:'var(--fg-1)'}}>{b}</span>)}</div>
<div data-rise="1"><Ctas/></div></div>
<Replay on={replay}/></section>;}

window.FOUNDER_CINEMATIC_VARIANTS_R3=[['6a','Cover story',F6Cover,'A magazine “Founder Issue” cover rises off the table in 3D; the photo wipes in on a diagonal, the giant name lands letter-by-letter and a TN Startup Award 2023 seal stamps on.'],['6b','The journey',F6Journey,'The camera tracks along a glowing 3D path through his milestones - PSG Tech → MBA → IIPE → GOAL → TN Startup Award → 12,000+ - then the portrait irises open at the end.'],['6c','Name window',F6Letters,'His photo first appears only inside giant “AJITH” letters; the letters then fly apart in 3D and the window shrinks into the portrait frame.'],['6d','Kinetic slats',F6Slats,'The portrait is cut into eight 3D prisms that assemble in, then periodically turn to spell his quote on their sides and turn back.']];
})();
