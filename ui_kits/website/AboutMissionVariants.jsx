(()=>{
const W=1280,H=800;
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const mono={font:'700 14px/1 var(--font-mono)',color:'var(--fg-accent)'};
const h2={margin:0,font:'var(--text-display)',fontSize:44,lineHeight:1.06,color:'var(--fg-1)',textWrap:'balance'};
const M=['Drive organizational growth through innovative consulting and performance-driven learning solutions.','Develop leaders, teams, and professionals with the mindset, skills, and execution capabilities the modern business world needs.','Bridge the gap between knowledge, strategy, and real-world execution through transformational interventions.','Create sustainable impact by enabling people and organizations to perform at their highest potential.'];
const T=['Drive growth','Develop leaders','Bridge the gap','Sustain impact'];
const TEAL='#44E0E2';
const arrow={all:'unset',cursor:'pointer',width:44,height:44,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid var(--border-2)',color:'var(--fg-1)',font:'600 16px var(--font-mono)'};
const CSS='@keyframes amIn{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}@keyframes amTxt{from{opacity:0;transform:translateY(14px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}@keyframes amBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes amSpin{to{transform:rotateZ(360deg)}}@keyframes amPulse{0%,100%{opacity:.4}50%{opacity:1}}@keyframes amRise{from{transform:translateY(0);opacity:0}15%{opacity:.8}to{transform:translateY(-820px);opacity:0}}@media (prefers-reduced-motion:reduce){[data-am]{animation:none!important;transition:none!important}}';
const DOTS=Array.from({length:28},(_,i)=>({l:(i*37.3)%100,d:(i*1.37)%9,s:7+(i*2.3)%8,z:1+(i%3)}));
const Amb=()=><div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}><style>{CSS}</style>
<div style={{position:'absolute',right:'10%',top:'14%',width:640,height:640,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.12),transparent 70%)'}}></div>
{DOTS.map((d,i)=><span key={i} data-am="1" style={{position:'absolute',left:d.l+'%',bottom:-10,width:d.z+1,height:d.z+1,background:TEAL,boxShadow:'0 0 8px '+TEAL,animation:`amRise ${d.s}s ${d.d}s linear infinite`}}></span>)}</div>;
const In=({d=0,children,style})=><div data-am="1" style={{animation:`amIn .9s ${d}s cubic-bezier(.2,.8,.2,1) both`,...style}}>{children}</div>;
function usePtr(){const ref=React.useRef();const [p,setP]=React.useState({x:0,y:0});return [ref,p,{onPointerMove:e=>{const r=ref.current.getBoundingClientRect();setP({x:((e.clientX-r.left)/r.width-.5)*2,y:((e.clientY-r.top)/r.height-.5)*2})},onPointerLeave:()=>setP({x:0,y:0})}];}
/* step counter: keeps rotation direction continuous */
function useStep(ms){const [s,setS]=React.useState(0);const [hold,setHold]=React.useState(false);React.useEffect(()=>{if(hold)return;const id=setInterval(()=>setS(x=>x+1),ms);return()=>clearInterval(id)},[hold,ms]);const a=((s%4)+4)%4;const go=i=>{let d=((i-a)%4+4)%4;if(d===3)d=-1;setS(s+d)};return {s,a,setS,go,hold,setHold};}
const Progress=({a,hold,ms,k})=><div style={{height:2,background:'var(--border-1)',position:'relative',overflow:'hidden'}}>{!hold&&<i key={k} data-am="1" style={{position:'absolute',inset:0,background:TEAL,transformOrigin:'left',animation:`amBar ${ms}ms linear both`}}></i>}</div>;
const Nav=({st,dir='column'})=><div style={{display:'flex',flexDirection:dir,gap:dir==='row'?8:0}}>{T.map((t,i)=>{const on=i===st.a;return <button key={t} onMouseEnter={()=>{st.setHold(true);st.go(i)}} onMouseLeave={()=>st.setHold(false)} onClick={()=>st.go(i)} style={{all:'unset',cursor:'pointer',display:'flex',alignItems:'center',gap:14,padding:dir==='row'?'10px 14px':'14px 0',borderBottom:dir==='row'?'none':'1px solid var(--border-1)',border:dir==='row'?'1px solid '+(on?TEAL:'var(--border-1)'):undefined,background:dir==='row'&&on?'var(--accent-subtle)':'transparent',transition:'all .3s'}}>
<span style={{...mono,fontSize:13,opacity:on?1:.55}}>0{i+1}</span><span style={{font:'600 17px/1.2 var(--font-sans)',color:on?'var(--fg-1)':'var(--fg-3)',transition:'color .3s'}}>{t}</span>{dir!=='row'&&<span style={{marginLeft:'auto',width:on?28:0,height:2,background:TEAL,transition:'width .4s'}}></span>}</button>})}</div>;
const Arrows=({st})=><div style={{display:'flex',gap:10}}><button aria-label="Previous" onClick={()=>{st.setHold(true);st.setS(st.s-1)}} style={arrow}>←</button><button aria-label="Next" onClick={()=>{st.setHold(true);st.setS(st.s+1)}} style={arrow}>→</button></div>;
const Head=()=><><In><span style={eb}>About us · Our mission</span></In><In d={.12}><h2 style={h2}>Four commitments behind every engagement.</h2></In></>;

/* 1a — Mission cube: four faces, quarter-turns per mission */
function AmCube(){const st=useStep(4200);const [ref,p,on]=usePtr();const S=380;
const face=(i,tf)=><div key={i} style={{position:'absolute',inset:0,transform:tf+` translateZ(${S/2}px)`,background:'linear-gradient(155deg,#132527,#0B1517 70%)',border:'1px solid '+(i===st.a?'rgba(68,224,226,.7)':'var(--border-1)'),boxSizing:'border-box',padding:40,display:'flex',flexDirection:'column',gap:18,backfaceVisibility:'hidden',transition:'border-color .6s',boxShadow:'inset 0 0 80px rgba(68,224,226,.06)'}}>
<span style={{font:'700 64px/1 var(--font-mono)',color:TEAL,opacity:.9}}>0{i+1}</span><span style={{font:'var(--text-h3)',fontSize:26,color:'var(--fg-1)'}}>{T[i]}</span><span style={{color:'var(--fg-2)',fontSize:16,lineHeight:1.55}}>{M[i]}</span>
<span style={{marginTop:'auto',height:2,width:60,background:TEAL}}></span></div>;
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'420px minmax(0,1fr)',gap:40,padding:'80px 96px',alignItems:'center'}}><Amb/>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:2}}><Head/><In d={.26}><Nav st={st}/></In><In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress a={st.a} hold={st.hold} ms={4200} k={st.s}/></div></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{position:'relative',height:560,perspective:1400,display:'flex',alignItems:'center',justifyContent:'center'}}>
<div aria-hidden="true" style={{position:'absolute',bottom:30,left:'50%',width:420,height:60,marginLeft:-210,background:'radial-gradient(closest-side,rgba(68,224,226,.35),transparent)',filter:'blur(8px)'}}></div>
<div style={{width:S,height:S,position:'relative',transformStyle:'preserve-3d',transform:`rotateX(${-10+p.y*8}deg) rotateY(${-st.s*90+p.x*14}deg)`,transition:'transform 1.1s cubic-bezier(.7,0,.2,1)'}}>
{[0,1,2,3].map(i=>face(i,`rotateY(${i*90}deg)`))}
<div style={{position:'absolute',inset:0,transform:`rotateX(90deg) translateZ(${S/2}px)`,background:'#0E1D1F',border:'1px solid var(--border-1)'}}></div>
<div style={{position:'absolute',inset:0,transform:`rotateX(-90deg) translateZ(${S/2}px)`,background:'#081112',boxShadow:'0 0 120px rgba(68,224,226,.25)'}}></div>
</div></div></section>;}

/* 1b — Depth deck: cards stacked in Z, the front card flies past the camera */
function AmDeck(){const st=useStep(4000);const [ref,p,on]=usePtr();const a=st.a;
return <section ref={ref} {...on} style={{...sec,padding:'72px 96px',display:'flex',flexDirection:'column',gap:28}}><Amb/>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:40,zIndex:2}}><div style={{display:'flex',flexDirection:'column',gap:18,maxWidth:560}}><Head/></div><In d={.3}><Arrows st={st}/></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{flex:1,position:'relative',perspective:1100,perspectiveOrigin:'50% 30%'}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateX(${8-p.y*6}deg) rotateY(${p.x*10}deg)`,transition:'transform .5s ease-out'}}>
{M.map((m,i)=>{const d=((i-a)%4+4)%4;const gone=d===3&&st.s>0;const z=gone?520:-d*220,y=gone?-40:-d*46,o=gone?0:1-d*.22;
return <div key={i} onClick={()=>st.setS(st.s+(d||1))} style={{position:'absolute',left:'50%',top:'50%',width:640,height:300,marginLeft:-320,marginTop:-130,boxSizing:'border-box',padding:'36px 40px',cursor:'pointer',display:'grid',gridTemplateColumns:'120px minmax(0,1fr)',gap:28,background:d===0?'linear-gradient(150deg,#16302F,#0C1718 75%)':'#0D1819',border:'1px solid '+(d===0?TEAL:'var(--border-1)'),boxShadow:d===0?'0 40px 90px rgba(0,0,0,.6),0 0 60px rgba(68,224,226,.18)':'0 20px 50px rgba(0,0,0,.5)',transform:`translate3d(0,${y}px,${z}px) rotateX(${gone?-20:0}deg)`,opacity:o,zIndex:10-d,transition:'transform 1s cubic-bezier(.7,0,.2,1),opacity .8s,background .6s,border-color .6s'}}>
<span style={{font:'700 92px/1 var(--font-mono)',color:TEAL,opacity:d===0?1:.35}}>0{i+1}</span>
<div style={{display:'flex',flexDirection:'column',gap:14}}><span style={{font:'var(--text-h3)',fontSize:28,color:'var(--fg-1)'}}>{T[i]}</span><span style={{color:'var(--fg-2)',fontSize:17,lineHeight:1.55}}>{m}</span></div></div>})}
</div></div>
<div style={{display:'flex',gap:24,alignItems:'center',zIndex:2}}><Nav st={st} dir="row"/><div style={{flex:1}}><Progress hold={st.hold} ms={4000} k={st.s}/></div></div></section>;}

/* 1c — Rising pillars v2: staircase of 3D columns; active pillar surges with scan light, beam, floor ripple & sparks */
const PCSS='@keyframes pScan{from{transform:translateY(100%)}to{transform:translateY(-100%)}}@keyframes pRing{from{transform:scale(.3);opacity:.9}to{transform:scale(2.4);opacity:0}}@keyframes pSpark{from{transform:translateY(0);opacity:0}20%{opacity:1}to{transform:translateY(-220px);opacity:0}}@keyframes pSway{0%,100%{transform:rotateY(-5deg)}50%{transform:rotateY(5deg)}}@keyframes pBeam{0%,100%{opacity:.55}50%{opacity:1}}';
function AmPillars(){const st=useStep(3800);const [ref,p,on]=usePtr();const [up,setUp]=React.useState(false);React.useEffect(()=>{const id=setTimeout(()=>setUp(true),250);return()=>clearTimeout(id)},[]);
const Wd=104,D=104,GAP=168,BASE=[96,136,176,216];
const box=(i)=>{const act=i===st.a;const h=!up?2:act?BASE[i]+170:BASE[i];const x=(i-1.5)*GAP;
const tr='.95s cubic-bezier(.7,0,.2,1)';const dl=up?'0s':'0s';
const edge='1px solid '+(act?'rgba(68,224,226,.85)':'rgba(255,255,255,.07)');
const front=act?'linear-gradient(180deg,rgba(68,224,226,.75),rgba(68,224,226,.12) 85%)':'linear-gradient(180deg,#1C3133,#0D1819)';
const side=act?'linear-gradient(180deg,rgba(38,160,162,.65),rgba(14,60,62,.2))':'linear-gradient(180deg,#132426,#091213)';
const f={position:'absolute',boxSizing:'border-box',border:edge,transition:'background '+tr+',border-color .6s'};
return <div key={i} onMouseEnter={()=>{st.setHold(true);st.go(i)}} onMouseLeave={()=>st.setHold(false)} onClick={()=>st.go(i)} style={{position:'absolute',left:x-Wd/2,bottom:0,width:Wd,height:h,transformStyle:'preserve-3d',cursor:'pointer',transition:'height '+tr+(up&&h===BASE[i]?'':''),transitionDelay:!up||st.s>0?'0s':(i*.12)+'s'}}>
<div style={{...f,inset:0,overflow:'hidden',transform:`translateZ(${D/2}px)`,background:front,display:'flex',flexDirection:'column',alignItems:'center',paddingTop:14,gap:6}}>
<span style={{...mono,fontSize:20,color:act?'#04191A':TEAL,transition:'color .6s'}}>0{i+1}</span>
{act&&<span data-am="1" style={{position:'absolute',left:0,right:0,top:0,height:'60%',background:'linear-gradient(180deg,transparent,rgba(255,255,255,.35),transparent)',animation:'pScan 2.2s linear infinite'}}></span>}
{Array.from({length:5},(_,k)=><span key={k} style={{position:'absolute',left:10,right:10,bottom:14+k*22,height:1,background:act?'rgba(4,25,26,.25)':'rgba(68,224,226,.08)'}}></span>)}</div>
<div style={{...f,inset:0,transform:`rotateY(180deg) translateZ(${D/2}px)`,background:side}}></div>
<div style={{...f,top:0,bottom:0,left:0,width:D,transform:`rotateY(90deg) translateZ(${Wd/2}px)`,background:side}}></div>
<div style={{...f,top:0,bottom:0,left:0,width:D,transform:`rotateY(-90deg) translateZ(${Wd/2}px)`,background:side}}></div>
<div style={{...f,left:0,top:-D/2,width:Wd,height:D,transform:'rotateX(90deg)',background:act?'#7FF0F1':'#21373A',boxShadow:act?'0 0 70px '+TEAL+',0 0 20px '+TEAL:'none',transition:'background .6s,box-shadow .6s'}}></div>
{act&&<div aria-hidden="true" style={{position:'absolute',left:Wd/2-1,bottom:'100%',width:2,height:260,transformStyle:'preserve-3d'}}>
<div data-am="1" style={{position:'absolute',inset:0,background:'linear-gradient(0deg,'+TEAL+',transparent)',boxShadow:'0 0 18px '+TEAL,animation:'pBeam 1.6s ease-in-out infinite'}}></div>
<div data-am="1" style={{position:'absolute',inset:0,transform:'rotateY(90deg)',background:'linear-gradient(0deg,'+TEAL+',transparent)',boxShadow:'0 0 18px '+TEAL,animation:'pBeam 1.6s ease-in-out infinite'}}></div>
{Array.from({length:8},(_,k)=><span key={k} data-am="1" style={{position:'absolute',bottom:0,left:((k*37)%60)-30,width:3,height:3,background:TEAL,boxShadow:'0 0 8px '+TEAL,transform:`translateZ(${((k*53)%60)-30}px)`,animation:`pSpark ${1.6+(k%4)*.4}s ${k*.25}s ease-out infinite`}}></span>)}
</div>}
</div>};
const floorFx=(i)=>{const act=i===st.a;const x=(i-1.5)*GAP;return <div key={'fl'+i} aria-hidden="true" style={{position:'absolute',left:x-110,top:-110,width:220,height:220,transform:'rotateX(90deg)',pointerEvents:'none'}}>
<div style={{position:'absolute',inset:0,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,'+(act?.55:.08)+'),transparent)',transition:'background .8s'}}></div>
{act&&[0,1].map(k=><div key={k} data-am="1" style={{position:'absolute',inset:40,borderRadius:'50%',border:'2px solid '+TEAL,animation:`pRing 2.4s ${k*1.2}s ease-out infinite`}}></div>)}</div>};
const act=st.a;
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'440px minmax(0,1fr)',gap:20,padding:'80px 0 80px 96px',alignItems:'center'}}><Amb/><style>{PCSS}</style>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:2}}><Head/>
<In d={.26}><div style={{position:'relative',overflow:'hidden',minHeight:220,padding:'28px 28px 26px',background:'linear-gradient(160deg,rgba(68,224,226,.12),rgba(68,224,226,.02) 60%),var(--surface-1)',border:'1px solid var(--border-1)',clipPath:'var(--clip-chamfer-sm)',display:'flex',flexDirection:'column',gap:12}}>
<span aria-hidden="true" style={{position:'absolute',right:-6,top:-24,font:'700 150px/1 var(--font-mono)',color:'rgba(68,224,226,.07)',transition:'all .6s'}}>0{act+1}</span>
<div key={st.s} data-am="1" style={{position:'relative',display:'flex',flexDirection:'column',gap:12,animation:'amTxt .7s cubic-bezier(.2,.8,.2,1) both'}}><span style={mono}>Mission 0{act+1} / 04</span><span style={{font:'var(--text-h3)',fontSize:28,color:'var(--fg-1)'}}>{T[act]}</span><span style={{color:'var(--fg-2)',fontSize:16.5,lineHeight:1.55}}>{M[act]}</span></div>
<div style={{position:'relative',display:'flex',gap:6,marginTop:'auto',paddingTop:8}}>{T.map((t,i)=><button key={t} aria-label={t} onClick={()=>{st.setHold(true);st.go(i)}} style={{all:'unset',cursor:'pointer',flex:1,height:4,background:i<=act?TEAL:'var(--border-1)',opacity:i===act?1:i<act?.5:1,transition:'background .5s'}}></button>)}</div></div></In>
<In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={3800} k={st.s}/></div></In></div>
<div style={{position:'relative',height:660,perspective:1500,perspectiveOrigin:'50% 15%'}}>
<div style={{position:'absolute',left:'50%',top:'74%',transformStyle:'preserve-3d',transform:`rotateX(${-16+p.y*5}deg) rotateY(${-26+p.x*16}deg)`,transition:'transform .6s ease-out'}}>
<div data-am="1" style={{position:'absolute',left:0,top:0,transformStyle:'preserve-3d',animation:'pSway 14s ease-in-out infinite'}}>
<div aria-hidden="true" style={{position:'absolute',left:-480,top:-480,width:960,height:960,transform:'rotateX(90deg)',backgroundImage:'linear-gradient(rgba(68,224,226,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.16) 1px,transparent 1px)',backgroundSize:'48px 48px',WebkitMaskImage:'radial-gradient(closest-side,#000 35%,transparent)',maskImage:'radial-gradient(closest-side,#000 35%,transparent)'}}></div>
{[0,1,2,3].map(floorFx)}
{[0,1,2,3].map(box)}
</div></div>
<div key={'lb'+st.s} data-am="1" style={{position:'absolute',left:'50%',top:40,transform:'translateX(-50%)',display:'flex',alignItems:'center',gap:10,padding:'10px 16px',background:'rgba(7,14,15,.75)',border:'1px solid rgba(68,224,226,.5)',font:'600 15px/1 var(--font-sans)',color:'var(--fg-1)',whiteSpace:'nowrap',animation:'amTxt .6s .3s cubic-bezier(.2,.8,.2,1) both'}}><span style={{width:8,height:8,background:TEAL,boxShadow:'0 0 10px '+TEAL}}></span>{T[act]}</div>
</div></section>;}

/* 1d — Depth tunnel: camera travels through chamfered rings to each mission */
function AmTunnel(){const st=useStep(4600);const [ref,p,on]=usePtr();const GAP=1100;const cam=st.s*GAP;const N=Math.max(4,st.s+4);
const rings=[];for(let k=Math.max(0,st.s*4-4);k<(st.s+4)*4;k++)rings.push(k);
return <section ref={ref} {...on} style={{...sec,display:'flex',flexDirection:'column'}}><Amb/>
<div style={{position:'absolute',inset:0,perspective:700,perspectiveOrigin:`${50+p.x*6}% ${50+p.y*6}%`,transition:'perspective-origin .4s',overflow:'hidden'}}>
<div style={{position:'absolute',left:'50%',top:'50%',transformStyle:'preserve-3d',transform:`translateZ(${cam}px)`,transition:'transform 1.4s cubic-bezier(.7,0,.2,1)'}}>
{rings.map(k=>{const z=-k*(GAP/4);return <div key={'r'+k} aria-hidden="true" style={{position:'absolute',left:-520,top:-330,width:1040,height:660,boxSizing:'border-box',border:'1px solid rgba(68,224,226,'+(k%4===0?.55:.18)+')',clipPath:'polygon(40px 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%,0 40px)',transform:`translateZ(${z}px)`}}></div>})}
{Array.from({length:N},(_,j)=>{const i=j%4;const d=j-st.s;const z=-j*GAP+120;return <div key={'p'+j} style={{position:'absolute',left:-340,top:-150,width:680,boxSizing:'border-box',padding:'0 10px',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',gap:16,transform:`translateZ(${z}px)`,opacity:d<0?0:d===0?1:Math.max(.12,.5-d*.15),transition:'opacity 1s',pointerEvents:'none'}}>
<span style={{font:'700 96px/1 var(--font-mono)',color:TEAL,textShadow:'0 0 40px rgba(68,224,226,.5)'}}>0{i+1}</span>
<span style={{font:'var(--text-display)',fontSize:44,lineHeight:1.05,color:'var(--fg-1)'}}>{T[i]}</span>
<span style={{color:'var(--fg-2)',fontSize:19,lineHeight:1.55,maxWidth:560,textWrap:'pretty'}}>{M[i]}</span></div>})}
</div></div>
<div style={{position:'relative',zIndex:2,display:'flex',justifyContent:'space-between',alignItems:'flex-start',padding:'56px 72px 0'}}><In><span style={eb}>About us · Our mission</span></In><In d={.2}><Arrows st={st}/></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{position:'relative',zIndex:2,marginTop:'auto',padding:'0 72px 48px',display:'flex',gap:24,alignItems:'center'}}><Nav st={st} dir="row"/><div style={{flex:1}}><Progress hold={st.hold} ms={4600} k={st.s}/></div></div>
</section>;}

/* 2a — Helix: mission cards spiral around a vertical axis */
function AmHelix(){const st=useStep(4000);const [ref,p,on]=usePtr();const R=420,STEP=90,RISE=110;
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'400px minmax(0,1fr)',gap:20,padding:'80px 0 80px 96px',alignItems:'center'}}><Amb/>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:2}}><Head/><In d={.26}><Nav st={st}/></In><In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={4000} k={st.s}/></div></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{position:'relative',height:640,perspective:1600}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:0,bottom:0,width:2,marginLeft:-1,background:'linear-gradient(transparent,rgba(68,224,226,.6),transparent)',boxShadow:'0 0 30px '+TEAL}}></div>
<div style={{position:'absolute',left:'50%',top:'50%',transformStyle:'preserve-3d',transform:`rotateX(${-6+p.y*6}deg) translateY(${st.s*RISE}px) rotateY(${-st.s*STEP+p.x*12}deg)`,transition:'transform 1.2s cubic-bezier(.7,0,.2,1)'}}>
{Array.from({length:st.s+6},(_,j)=>j-2).filter(j=>j>=Math.max(-2,st.s-3)).map(j=>{const i=((j%4)+4)%4;const d=j-st.s;const act=d===0;
return <div key={j} onClick={()=>st.setS(j)} style={{position:'absolute',left:-170,top:-110,width:340,height:220,boxSizing:'border-box',padding:'26px 28px',cursor:'pointer',display:'flex',flexDirection:'column',gap:10,background:act?'linear-gradient(150deg,#17322F,#0C1718 75%)':'rgba(13,24,25,.92)',border:'1px solid '+(act?TEAL:'var(--border-1)'),boxShadow:act?'0 0 70px rgba(68,224,226,.25)':'none',transform:`rotateY(${j*STEP}deg) translateZ(${R}px) translateY(${-j*RISE}px)`,opacity:Math.abs(d)>2?0:act?1:.45,transition:'opacity .8s,background .6s,border-color .6s'}}>
<span style={{...mono,fontSize:30}}>0{i+1}</span><span style={{font:'var(--text-h3)',fontSize:22,color:'var(--fg-1)'}}>{T[i]}</span><span style={{color:'var(--fg-2)',fontSize:14.5,lineHeight:1.5}}>{M[i]}</span></div>})}
</div></div></section>;}

/* 2b — Flip wall: a grid of tiles that flip in a diagonal wave to reveal each mission */
function AmFlipWall(){const st=useStep(4400);const [ref,p,on]=usePtr();const C=8,R=5;
return <section ref={ref} {...on} style={{...sec,padding:'72px 96px',display:'flex',flexDirection:'column',gap:28}}><Amb/>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:40,zIndex:2}}><div style={{display:'flex',flexDirection:'column',gap:18,maxWidth:560}}><Head/></div><In d={.3}><Arrows st={st}/></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{flex:1,position:'relative',perspective:1400}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateX(${-p.y*6}deg) rotateY(${p.x*8}deg)`,transition:'transform .5s ease-out'}}>
<div aria-hidden="true" style={{position:'absolute',inset:0,display:'grid',gridTemplateColumns:`repeat(${C},1fr)`,gridTemplateRows:`repeat(${R},1fr)`,gap:6}}>
{Array.from({length:C*R},(_,k)=>{const x=k%C,y=Math.floor(k/C);return <div key={k} style={{transformStyle:'preserve-3d',transform:`rotateY(${st.s*180}deg)`,transition:`transform .9s ${(x+y)*.05}s cubic-bezier(.7,0,.2,1)`}}>
<div style={{position:'absolute',inset:0,background:(x+y)%3===0?'#102022':'#0C1819',border:'1px solid rgba(68,224,226,.12)',backfaceVisibility:'hidden'}}></div>
<div style={{position:'absolute',inset:0,background:(x+y)%3===0?'#102022':'#0C1819',border:'1px solid rgba(68,224,226,.12)',backfaceVisibility:'hidden',transform:'rotateY(180deg)'}}></div></div>})}</div>
<div key={st.s} style={{position:'absolute',inset:0,display:'grid',gridTemplateColumns:'260px minmax(0,1fr)',gap:40,alignItems:'center',padding:'0 72px',transform:'translateZ(60px)',pointerEvents:'none'}}>
<span data-am="1" style={{font:'700 180px/1 var(--font-mono)',color:TEAL,textShadow:'0 0 50px rgba(68,224,226,.45)',animation:'amTxt .8s .45s cubic-bezier(.2,.8,.2,1) both'}}>0{st.a+1}</span>
<div data-am="1" style={{display:'flex',flexDirection:'column',gap:16,animation:'amTxt .8s .6s cubic-bezier(.2,.8,.2,1) both'}}><span style={{font:'var(--text-display)',fontSize:46,lineHeight:1.05,color:'var(--fg-1)'}}>{T[st.a]}</span><span style={{color:'var(--fg-2)',fontSize:20,lineHeight:1.55,maxWidth:600}}>{M[st.a]}</span></div></div>
</div></div>
<div style={{display:'flex',gap:24,alignItems:'center',zIndex:2}}><Nav st={st} dir="row"/><div style={{flex:1}}><Progress hold={st.hold} ms={4400} k={st.s}/></div></div></section>;}

/* 2c — Folded accordion: four panels folded like paper; the active one opens flat */
function AmFold(){const st=useStep(4000);const [ref,p,on]=usePtr();
return <section ref={ref} {...on} style={{...sec,padding:'72px 96px',display:'flex',flexDirection:'column',gap:36}}><Amb/>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:40,zIndex:2}}><div style={{display:'flex',flexDirection:'column',gap:18,maxWidth:560}}><Head/></div><In d={.3} style={{display:'flex',gap:20,alignItems:'center',width:320}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={4000} k={st.s}/></div></In></div>
<div onMouseLeave={()=>st.setHold(false)} style={{flex:1,perspective:1600,display:'flex',alignItems:'center',justifyContent:'center'}}>
<div style={{display:'flex',height:440,transformStyle:'preserve-3d',transform:`rotateX(${8-p.y*6}deg) rotateY(${p.x*10}deg)`,transition:'transform .5s ease-out'}}>
{M.map((m,i)=>{const act=i===st.a;const ang=act?0:(i%2?-62:62);return <div key={i} onMouseEnter={()=>{st.setHold(true);st.go(i)}} style={{width:act?480:150,flex:'none',boxSizing:'border-box',overflow:'hidden',cursor:'pointer',transformOrigin:i<st.a?'right center':'left center',transform:`rotateY(${ang}deg)`,background:act?'linear-gradient(160deg,#17322F,#0B1617 75%)':`linear-gradient(${i%2?90:270}deg,#0B1516,#142729)`,border:'1px solid '+(act?TEAL:'var(--border-1)'),boxShadow:act?'0 40px 90px rgba(0,0,0,.55),0 0 60px rgba(68,224,226,.15)':'none',transition:'width .9s cubic-bezier(.7,0,.2,1),transform .9s cubic-bezier(.7,0,.2,1),background .6s,border-color .6s',display:'flex',flexDirection:'column',padding:act?'40px 40px':'32px 0',alignItems:act?'flex-start':'center',gap:18}}>
<span style={{font:'700 48px/1 var(--font-mono)',color:TEAL,opacity:act?1:.6,transition:'opacity .6s'}}>0{i+1}</span>
{act?<div key={'t'+st.s} data-am="1" style={{display:'flex',flexDirection:'column',gap:14,width:400,animation:'amTxt .7s .35s cubic-bezier(.2,.8,.2,1) both'}}><span style={{font:'var(--text-h3)',fontSize:30,color:'var(--fg-1)'}}>{T[i]}</span><span style={{color:'var(--fg-2)',fontSize:18,lineHeight:1.55}}>{m}</span></div>
:<span style={{writingMode:'vertical-rl',transform:'rotate(180deg)',font:'600 18px/1 var(--font-sans)',color:'var(--fg-3)',whiteSpace:'nowrap'}}>{T[i]}</span>}
</div>})}</div></div></section>;}

/* 2d — Particle globe: a rotating sphere of points; missions orbit as glowing satellites */
const GN=220,GP=Array.from({length:GN},(_,k)=>{const y=1-(k/(GN-1))*2,r=Math.sqrt(1-y*y),th=k*2.39996;return [Math.cos(th)*r,y,Math.sin(th)*r]});
function AmGlobe(){const st=useStep(4200);const [ref,p,on]=usePtr();const dots=React.useRef([]),sats=React.useRef([]),pr=React.useRef(p),sr=React.useRef(st.s);pr.current=p;sr.current=st.s;
React.useEffect(()=>{let id,dead=false;let ang=0;const t0=performance.now();const loop=now=>{if(dead)return;const t=(now-t0)/1000;const target=-sr.current*Math.PI/2;ang+=(target-ang)*.06;const ry=t*.25+pr.current.x*.4,rx=-.3+pr.current.y*.25;const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);const RAD=230;
GP.forEach((q,k)=>{const el=dots.current[k];if(!el)return;let x=q[0]*cy-q[2]*sy,z=q[0]*sy+q[2]*cy,y=q[1];const y2=y*cx-z*sx,z2=y*sx+z*cx;const s=(z2+1.6)/2.6;el.style.transform=`translate(${x*RAD}px,${y2*RAD}px) scale(${.5+s*.9})`;el.style.opacity=.15+s*.8});
for(let i=0;i<4;i++){const el=sats.current[i];if(!el)continue;const th=ang+i*Math.PI/2;const x=Math.sin(th)*340,z=Math.cos(th);const y=-z*60;const s=(z+1.4)/2.4;el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${.6+s*.5})`;el.style.zIndex=z>0?20:1;el.style.opacity=.3+s*.7}
id=requestAnimationFrame(loop)};id=requestAnimationFrame(loop);return()=>{dead=true;cancelAnimationFrame(id)}},[]);
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'420px minmax(0,1fr)',gap:20,padding:'80px 0 80px 96px',alignItems:'center'}}><Amb/>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:30}}><Head/>
<In d={.26}><div style={{minHeight:190,padding:'28px 28px 26px',background:'linear-gradient(160deg,rgba(68,224,226,.10),rgba(68,224,226,.02) 60%),var(--surface-1)',border:'1px solid var(--border-1)'}}><div key={st.a} data-am="1" style={{display:'flex',flexDirection:'column',gap:12,animation:'amTxt .7s cubic-bezier(.2,.8,.2,1) both'}}><span style={mono}>Mission 0{st.a+1} / 04</span><span style={{font:'var(--text-h3)',fontSize:26,color:'var(--fg-1)'}}>{T[st.a]}</span><span style={{color:'var(--fg-2)',fontSize:16,lineHeight:1.55}}>{M[st.a]}</span></div></div></In>
<In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={4200} k={st.s}/></div></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{position:'relative',height:640}}>
<div style={{position:'absolute',left:'50%',top:'50%'}}>
<div aria-hidden="true" style={{position:'absolute',left:-260,top:-260,width:520,height:520,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.18),transparent 75%)'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:-340,top:-60,width:680,height:120,borderRadius:'50%',border:'1px solid rgba(68,224,226,.25)'}}></div>
{GP.map((_,k)=><span key={k} ref={el=>dots.current[k]=el} aria-hidden="true" style={{position:'absolute',left:-2,top:-2,width:4,height:4,borderRadius:'50%',background:TEAL,boxShadow:'0 0 6px '+TEAL,zIndex:10}}></span>)}
{T.map((t,i)=>{const act=i===st.a;return <button key={t} ref={el=>sats.current[i]=el} onClick={()=>st.go(i)} style={{all:'unset',cursor:'pointer',position:'absolute',left:0,top:0,display:'flex',alignItems:'center',gap:10,padding:'10px 14px',whiteSpace:'nowrap',background:act?TEAL:'rgba(13,24,25,.9)',color:act?'#04191A':'var(--fg-1)',border:'1px solid '+(act?TEAL:'var(--border-2)'),boxShadow:act?'0 0 40px rgba(68,224,226,.6)':'none',font:'600 15px/1 var(--font-sans)',transition:'background .4s,color .4s,box-shadow .4s'}}><span style={{fontFamily:'var(--font-mono)',fontWeight:700}}>0{i+1}</span>{t}</button>})}
</div></div></section>;}

/* 3a — Sliced monolith: a solid block cut into four slabs; the active slab slides out */
function AmSlices(){const st=useStep(4000);const [ref,p,on]=usePtr();const SW=480,SH=86,SD=200,G=8;
const slab=(i)=>{const act=i===st.a;const d=i-st.a;const f={position:'absolute',boxSizing:'border-box',border:'1px solid '+(act?'rgba(68,224,226,.85)':'rgba(255,255,255,.08)'),transition:'background .6s,border-color .6s'};
return <div key={i} onMouseEnter={()=>{st.setHold(true);st.go(i)}} onMouseLeave={()=>st.setHold(false)} style={{position:'absolute',left:-SW/2,top:(i-2)*(SH+G),width:SW,height:SH,transformStyle:'preserve-3d',cursor:'pointer',transform:act?'translate3d(70px,0,150px) rotateY(-8deg)':`translate3d(${-Math.abs(d)*6}px,0,0) rotateY(${d*3}deg)`,transition:'transform 1s cubic-bezier(.7,0,.2,1)'}}>
<div style={{...f,inset:0,transform:`translateZ(${SD/2}px)`,background:act?'linear-gradient(100deg,rgba(68,224,226,.35),#10292A 60%)':'linear-gradient(100deg,#172A2C,#0D1819)',display:'flex',alignItems:'center',gap:20,padding:'0 26px'}}><span style={{...mono,fontSize:26,color:act?'#7FF0F1':TEAL,opacity:act?1:.6}}>0{i+1}</span><span style={{font:'var(--text-h3)',fontSize:24,color:act?'var(--fg-1)':'var(--fg-3)',transition:'color .6s'}}>{T[i]}</span>{act&&<span style={{marginLeft:'auto',width:40,height:2,background:TEAL,boxShadow:'0 0 10px '+TEAL}}></span>}</div>
<div style={{...f,left:SW,top:0,width:SD,height:SH,transformOrigin:'left',transform:`translateZ(${SD/2}px) rotateY(90deg)`,background:act?'#0F3A3B':'#0A1415'}}></div>
<div style={{...f,left:0,top:0,width:SD,height:SH,transformOrigin:'left',transform:`translateZ(${SD/2}px) rotateY(90deg)`,background:'#081011'}}></div>
<div style={{...f,left:0,top:0,width:SW,height:SD,transformOrigin:'top',transform:`translateZ(${SD/2}px) rotateX(-90deg)`,background:act?'linear-gradient(0deg,#0F3A3B,#1C5556)':'#122224'}}></div>
<div style={{...f,left:0,top:SH,width:SW,height:SD,transformOrigin:'top',transform:`translateZ(${SD/2}px) rotateX(-90deg)`,background:'#060D0E'}}></div>
</div>};
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'400px minmax(0,1fr)',gap:20,padding:'80px 0 80px 96px',alignItems:'center'}}><Amb/>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:2}}><Head/>
<In d={.26}><div style={{minHeight:170,display:'flex',flexDirection:'column',gap:12,paddingLeft:20,borderLeft:'2px solid '+TEAL}}><div key={st.s} data-am="1" style={{display:'flex',flexDirection:'column',gap:12,animation:'amTxt .7s .25s cubic-bezier(.2,.8,.2,1) both'}}><span style={mono}>Mission 0{st.a+1} / 04</span><span style={{color:'var(--fg-1)',fontSize:20,lineHeight:1.5}}>{M[st.a]}</span></div></div></In>
<In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={4000} k={st.s}/></div></In></div>
<div style={{position:'relative',height:640,perspective:1500}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'50%',width:620,height:620,margin:'-310px 0 0 -310px',background:'radial-gradient(closest-side,rgba(68,224,226,.14),transparent)'}}></div>
<div style={{position:'absolute',left:'48%',top:'50%',transformStyle:'preserve-3d',transform:`rotateX(${-14+p.y*6}deg) rotateY(${-32+p.x*18}deg)`,transition:'transform .6s ease-out'}}>{[0,1,2,3].map(slab)}</div>
</div></section>;}

/* 3b — Extruded type: one giant 3D word per mission, swinging in with real depth */
const WORDS=['GROW','LEAD','BRIDGE','IMPACT'];
function AmType(){const st=useStep(4200);const [ref,p,on]=usePtr();const L=14;
return <section ref={ref} {...on} style={{...sec,display:'flex',flexDirection:'column',padding:'64px 96px 56px'}}><Amb/><style>{'@keyframes tIn{from{opacity:0;transform:rotateY(-75deg) rotateX(20deg) translateZ(-400px)}to{opacity:1;transform:none}}'}</style>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',zIndex:2}}><In><span style={eb}>About us · Our mission</span></In><In d={.2}><Arrows st={st}/></In></div>
<div onMouseEnter={()=>st.setHold(true)} onMouseLeave={()=>st.setHold(false)} style={{flex:1,position:'relative',perspective:1200,display:'flex',alignItems:'center',justifyContent:'center'}}>
<div style={{transformStyle:'preserve-3d',transform:`rotateX(${12-p.y*14}deg) rotateY(${-14+p.x*26}deg)`,transition:'transform .5s ease-out'}}>
<div key={st.s} data-am="1" style={{position:'relative',transformStyle:'preserve-3d',animation:'tIn 1.1s cubic-bezier(.2,.8,.2,1) both'}}>
{Array.from({length:L},(_,k)=>{const front=k===L-1;return <div key={k} aria-hidden={!front} style={{position:front?'relative':'absolute',inset:front?undefined:0,transform:`translateZ(${(k-L+1)*3}px)`,font:'700 210px/1 var(--font-display)',letterSpacing:'-0.02em',whiteSpace:'nowrap',color:front?'transparent':`rgb(${8+k*3},${40+k*9},${42+k*9})`,backgroundImage:front?'linear-gradient(180deg,#E9FFFF 10%,#44E0E2 90%)':'none',WebkitBackgroundClip:front?'text':undefined,backgroundClip:front?'text':undefined,textShadow:front?'none':undefined}}>{WORDS[st.a]}</div>})}
</div></div>
<div aria-hidden="true" style={{position:'absolute',left:'15%',right:'15%',bottom:40,height:60,background:'radial-gradient(closest-side,rgba(68,224,226,.3),transparent)',filter:'blur(6px)'}}></div></div>
<div style={{display:'grid',gridTemplateColumns:'minmax(0,1fr) auto',gap:40,alignItems:'end',zIndex:2}}>
<div key={st.s} data-am="1" style={{display:'flex',flexDirection:'column',gap:10,maxWidth:620,animation:'amTxt .7s .5s cubic-bezier(.2,.8,.2,1) both'}}><span style={mono}>0{st.a+1} · {T[st.a]}</span><span style={{color:'var(--fg-2)',fontSize:19,lineHeight:1.55}}>{M[st.a]}</span></div>
<div onMouseLeave={()=>st.setHold(false)}><Nav st={st} dir="row"/></div></div>
<div style={{marginTop:20,zIndex:2}}><Progress hold={st.hold} ms={4200} k={st.s}/></div></section>;}

/* 3c — Isometric journey: four floating platforms linked by a path; a light orb travels between them */
function AmIso(){const st=useStep(3800);const [ref,p,on]=usePtr();const S=150;const POS=[[0,0],[230,0],[230,230],[460,230]];const HT=[30,70,110,150];
const plat=(i)=>{const act=i===st.a;const h=act?HT[i]+60:HT[i];const [x,y]=POS[i];
return <div key={i} onMouseEnter={()=>{st.setHold(true);st.go(i)}} onMouseLeave={()=>st.setHold(false)} style={{position:'absolute',left:x,top:y,width:S,height:S,transformStyle:'preserve-3d',transform:`translateZ(${h}px)`,transition:'transform .9s cubic-bezier(.7,0,.2,1)',cursor:'pointer'}}>
<div style={{position:'absolute',inset:0,boxSizing:'border-box',border:'1px solid '+(act?TEAL:'rgba(68,224,226,.25)'),background:act?'linear-gradient(135deg,#7FF0F1,#44E0E2)':'linear-gradient(135deg,#1E3537,#132426)',boxShadow:act?'0 0 60px rgba(68,224,226,.6)':'none',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:6,transition:'background .6s,box-shadow .6s'}}>
<span style={{font:'700 40px/1 var(--font-mono)',color:act?'#04191A':TEAL}}>0{i+1}</span><span style={{font:'700 13px/1 var(--font-sans)',letterSpacing:'.08em',textTransform:'uppercase',color:act?'#04191A':'var(--fg-3)'}}>{T[i]}</span></div>
<div style={{position:'absolute',left:0,top:S,width:S,height:h,transformOrigin:'top',transform:'rotateX(-90deg)',background:act?'linear-gradient(180deg,#2BB5B7,#0B3A3B)':'linear-gradient(180deg,#152729,#081112)',transition:'height .9s cubic-bezier(.7,0,.2,1)'}}></div>
<div style={{position:'absolute',left:S,top:0,width:h,height:S,transformOrigin:'left',transform:'rotateY(90deg)',background:act?'linear-gradient(90deg,#1E8D8F,#082C2D)':'linear-gradient(90deg,#0F1D1F,#060C0D)',transition:'width .9s cubic-bezier(.7,0,.2,1)'}}></div>
</div>};
const seg=(a,b,k)=>{const [x1,y1]=POS[a],[x2,y2]=POS[b];const lit=st.a>=b;const horiz=y1===y2;return <div key={k} aria-hidden="true" style={{position:'absolute',left:Math.min(x1,x2)+S/2-(horiz?0:2),top:Math.min(y1,y2)+S/2-(horiz?2:0),width:horiz?Math.abs(x2-x1):4,height:horiz?4:Math.abs(y2-y1),background:lit?TEAL:'repeating-linear-gradient(90deg,rgba(68,224,226,.35) 0 8px,transparent 8px 16px)',boxShadow:lit?'0 0 16px '+TEAL:'none',transition:'background .6s'}}></div>};
const [ox,oy]=POS[st.a];const oh=HT[st.a]+60+70;
return <section ref={ref} {...on} style={{...sec,display:'grid',gridTemplateColumns:'400px minmax(0,1fr)',gap:20,padding:'80px 0 80px 96px',alignItems:'center'}}><Amb/>
<div style={{display:'flex',flexDirection:'column',gap:24,zIndex:2}}><Head/>
<In d={.26}><div style={{minHeight:190,padding:'28px',background:'linear-gradient(160deg,rgba(68,224,226,.10),rgba(68,224,226,.02) 60%),var(--surface-1)',border:'1px solid var(--border-1)'}}><div key={st.s} data-am="1" style={{display:'flex',flexDirection:'column',gap:12,animation:'amTxt .7s .3s cubic-bezier(.2,.8,.2,1) both'}}><span style={mono}>Step 0{st.a+1} of the journey</span><span style={{font:'var(--text-h3)',fontSize:26,color:'var(--fg-1)'}}>{T[st.a]}</span><span style={{color:'var(--fg-2)',fontSize:16,lineHeight:1.55}}>{M[st.a]}</span></div></div></In>
<In d={.4} style={{display:'flex',gap:20,alignItems:'center'}}><Arrows st={st}/><div style={{flex:1}}><Progress hold={st.hold} ms={3800} k={st.s}/></div></In></div>
<div style={{position:'relative',height:660,perspective:2000}}>
<div style={{position:'absolute',left:'50%',top:'52%',width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${56-p.y*6}deg) rotateZ(${-42+p.x*10}deg) translate(-305px,-190px)`,transition:'transform .6s ease-out'}}>
<div aria-hidden="true" style={{position:'absolute',left:-160,top:-160,width:930,height:700,backgroundImage:'linear-gradient(rgba(68,224,226,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.12) 1px,transparent 1px)',backgroundSize:'46px 46px',WebkitMaskImage:'radial-gradient(closest-side,#000 40%,transparent)',maskImage:'radial-gradient(closest-side,#000 40%,transparent)'}}></div>
{seg(0,1,'s1')}{seg(1,2,'s2')}{seg(2,3,'s3')}
{[0,1,2,3].map(plat)}
<div aria-hidden="true" style={{position:'absolute',left:ox+S/2-16,top:oy+S/2-16,width:32,height:32,transformStyle:'preserve-3d',transform:`translateZ(${oh}px)`,transition:'left 1s cubic-bezier(.7,0,.2,1),top 1s cubic-bezier(.7,0,.2,1),transform 1s cubic-bezier(.7,0,.2,1)'}}>
<div style={{position:'absolute',inset:0,borderRadius:'50%',background:'radial-gradient(circle at 35% 35%,#fff,#44E0E2 60%,#0B6B6C)',boxShadow:'0 0 40px '+TEAL+',0 0 90px rgba(68,224,226,.6)',transform:`rotateZ(${42}deg) rotateX(-56deg)`}}></div></div>
</div></div></section>;}

window.ABOUT_MISSION_VARIANTS=[
['1a','Mission cube',AmCube,'A solid 3D cube — one mission per face. Quarter-turns every 4s, tilts with the cursor; hover the list to jump.'],
['1b','Depth deck',AmDeck,'Cards stacked deep in Z-space. The front card flies past the camera and the next one slides forward. Click a card or use arrows.'],
['1c','Rising pillars v2',AmPillars,'Staircase of 3D columns that grow in on load. The active pillar surges up with a scan-light sweep, an energy beam and sparks, and floor ripples; the stage slowly sways. Hover or click any pillar.'],
['1d','Depth tunnel',AmTunnel,'Full-bleed fly-through: the camera travels through chamfered rings, arriving at each mission in turn.'],
['2a','Helix',AmHelix,'Mission cards spiral up a glowing axis like a staircase. Each step rotates 90° and climbs to the next mission.'],
['2b','Flip wall',AmFlipWall,'A 40-tile wall flips in a diagonal wave, revealing each mission on the other side. Big, bold, billboard-style.'],
['2c','Folded accordion',AmFold,'Four panels folded like paper. The active one opens flat in 3D; hover any fold to open it.'],
['2d','Particle globe',AmGlobe,'A rotating sphere of 220 points; the four missions orbit it as glowing satellites and the active one swings to the front.'],
['3a','Sliced monolith',AmSlices,'A solid block cut into four slabs. The active slab slides out toward you; the rest fan back. Hover any slab.'],
['3b','Extruded type',AmType,'One giant 3D-extruded word per mission — GROW, LEAD, BRIDGE, IMPACT — swinging in with real depth. Tilts hard with the cursor.'],
['3c','Isometric journey',AmIso,'Four floating platforms that climb like a growth path. A light orb travels between them and the path lights up as it goes.']];
})();
