(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const W=1280,H=800;
const SV=[{t:'HR Consulting',k:'Consulting',d:'Supporting organizations in talent development, employee engagement, behavioral alignment, and performance enhancement strategies.',i:'users',img:'https://drive.google.com/thumbnail?id=1VerAQtB80-iD5GswjVGTBbsU3sWlzY1Z&sz=w1600'},{t:'Business Consulting',k:'Consulting',d:'Helping businesses improve operational efficiency, strategic direction, growth planning, and organizational effectiveness.',i:'briefcase',img:'https://drive.google.com/thumbnail?id=1XDbrxNtrn0JjwnBNjwaunQSlTxc5RSGb&sz=w1600'},{t:'Brand Strategy',k:'Consulting',d:'Building impactful brand positioning, communication strategy, perception management, and audience engagement.',i:'target',img:'https://drive.google.com/thumbnail?id=1xAhYFu2KKa8s4SIfPJxYxUji0xcGImDC&sz=w1600'},{t:'Corporate Outbound Training',k:'Training',d:'High-impact activity-based learning programs focused on leadership, collaboration, adaptability, and execution.',i:'mountain',img:'https://drive.google.com/thumbnail?id=1qANTmhtUlk9IOYyEaHeYE0He0SbEGroC&sz=w1600'},{t:'Leadership and Development',k:'Training',d:'Enhancing leadership capability, communication, execution excellence, team collaboration, and workplace performance.',i:'compass',img:'https://drive.google.com/thumbnail?id=14oVItShcUy5me_YHndueeo6lMS2kxm-J&sz=w1600'},{t:'Organizational Transformation',k:'Training',d:'Industry-oriented workshops and capability-building initiatives for students, faculty, and future professionals.',i:'graduation-cap',img:'https://drive.google.com/thumbnail?id=1mCV9bnGVA8t1jjl8-NdsEJ7mX5c_RTv2&sz=w1600'}];
const N=SV.length;
const TAG='Bringing the best version of the organization & individuals';
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const h2s={margin:0,font:'var(--text-display)',fontSize:52,lineHeight:1.05,letterSpacing:'var(--ls-display)',color:'var(--fg-1)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const pad2=i=>String(i+1).padStart(2,'0');
const icoC={};const Ico=({n,s=16})=>{const key=n+s;if(!(key in icoC)){const k=n.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('');const ic=window.lucide&&lucide.icons&&lucide.icons[k];icoC[key]=ic?lucide.createElement(ic).outerHTML.replace(/width="24"/,'width="'+s+'"').replace(/height="24"/,'height="'+s+'"'):''}return <span style={{width:s,height:s,display:'inline-flex',flex:'none'}} dangerouslySetInnerHTML={{__html:icoC[key]}}></span>};
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.08;q.y+=(q.ty-q.y)*.08;return [q,{onPointerMove:on,onPointerLeave:off}];}
/* shared stepper: pos animates toward target index; auto-advances unless held */
function useStepper(hold,HOLD=3200,TR=1300){const t=useT();const s=React.useRef({from:0,to:0,start:-1e9,last:0,acc:0});const q=s.current;const dt=Math.min(80,t-q.last);q.last=t;
const p=eio((t-q.start)/TR);const moving=p<1;if(!moving&&!hold){q.acc+=dt;if(q.acc>HOLD){q.acc=0;q.from=q.to;q.to=q.to+1;q.start=t}}
const pos=q.from+(q.to-q.from)*eio((t-q.start)/TR);const go=i=>{const cur=((q.to%N)+N)%N;let d=i-cur;if(d>N/2)d-=N;if(d<-N/2)d+=N;q.from=pos;q.to=q.to+d;q.start=t;q.acc=0};
return {t,pos,act:((Math.round(pos)%N)+N)%N,go,next:()=>go((((q.to+1)%N)+N)%N),prev:()=>go((((q.to-1)%N)+N)%N),since:t-q.start};}
const Head=({o=1,right})=><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:24,opacity:o}}><div style={{display:'flex',flexDirection:'column',gap:12}}><span style={eb}>{TAG}</span><h2 style={h2s}>Our Services</h2></div>{right}</div>;
const Arrows=({prev,next})=><div style={{display:'flex',gap:8}}>{[['←',prev],['→',next]].map(([l,f])=><button key={l} onClick={f} style={{all:'unset',cursor:'pointer',width:48,height:48,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid var(--border-2)',color:'var(--fg-1)',font:'600 18px var(--font-sans)'}}>{l}</button>)}</div>;
const Counter=({a})=><span style={{font:'600 14px var(--font-mono)',color:'var(--fg-3)',letterSpacing:'.08em'}}><span style={{color:'var(--fg-accent)'}}>{pad2(a)}</span> / {pad2(N-1)}</span>;
const Img=({src,style})=><img src={src} alt="" draggable="false" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',...style}}/>;

/* 2a - Cinema coverflow v2: staggered fly-in, depth-of-field, spotlight, glossy floor, drag + progress */
const DUSTF=Array.from({length:40},(_,i)=>{const r=k=>{const v=Math.sin(i*91.3+k*47.7)*43758.5;return v-Math.floor(v)};return [r(1)*1280,r(2)*800,1+r(3)*2,r(4)*6.28,.3+r(5)*.7]});
function S2Flow({onEnquire,onAll}={}){const [hold,setHold]=React.useState(false);const HOLD=3600,TR=1200;const {t,pos,act,go,next,prev,since}=useStepper(hold,HOLD,TR);const [m,ph]=usePtr();const drag=React.useRef(null);
const intro=t/1;const CWd=500,CHt=330;const moving=since<TR;const prog=hold?0:clamp((since-TR)/HOLD);const v=SV[act];const tIn=eo((since-TR*.55)/700);
const down=e=>{drag.current={x:e.clientX,d:0}};const move=e=>{if(drag.current)drag.current.d=e.clientX-drag.current.x};const up=()=>{const d=drag.current;drag.current=null;if(d&&Math.abs(d.d)>40)(d.d<0?next:prev)()};
const dragOff=drag.current?drag.current.d/250:0;
return <section {...ph} style={{...sec,padding:'64px 96px',background:'radial-gradient(ellipse 70% 55% at 50% 55%,#0C2426 0%,var(--ink-950) 70%)'}}>
{DUSTF.map(([x,y,sz,p0,sp],i)=><span key={i} style={{position:'absolute',left:x+Math.sin(t/3000*sp+p0)*30,top:(y-t*.012*sp)%800+(y-t*.012*sp<0?800:0),width:sz,height:sz,borderRadius:'50%',background:'#8CEDED',opacity:.22*sp}}></span>)}
<div style={{position:'absolute',left:640-260,top:-40,width:520,height:640,background:'conic-gradient(from 166deg at 50% 0%,transparent 0deg,rgba(140,237,237,.09) 12deg,rgba(140,237,237,.13) 14deg,rgba(140,237,237,.09) 16deg,transparent 28deg)',opacity:eo((t-600)/1200),pointerEvents:'none'}}></div>
<div style={{position:'relative',zIndex:5}}><Head o={eo(t/900)} right={<div style={{display:'flex',gap:20,alignItems:'center'}}>{(onEnquire||onAll)&&<div style={{display:'flex',gap:10}}>{onAll&&<Button variant="ghost" onClick={onAll}>All services</Button>}{onEnquire&&<Button onClick={onEnquire}>Enquire now</Button>}</div>}<Counter a={act}/><Arrows prev={prev} next={next}/></div>}/></div>
<div onMouseEnter={()=>setHold(true)} onMouseLeave={()=>{setHold(false);drag.current=null}} onPointerDown={down} onPointerMove={move} onPointerUp={up} style={{position:'absolute',left:0,right:0,top:210,height:430,perspective:1300,perspectiveOrigin:'50% 38%',cursor:drag.current?'grabbing':'grab',touchAction:'pan-y',userSelect:'none'}}>
<div style={{position:'absolute',left:'50%',top:CHt+18,width:1400,height:220,marginLeft:-700,background:'linear-gradient(180deg,rgba(68,224,226,.10),transparent 70%)',transform:'perspective(600px) rotateX(70deg)',transformOrigin:'50% 0',WebkitMaskImage:'radial-gradient(ellipse 50% 100% at 50% 0,#000,transparent)',maskImage:'radial-gradient(ellipse 50% 100% at 50% 0,#000,transparent)'}}></div>
<div style={{position:'absolute',left:'50%',top:0,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${m.y*-4}deg) rotateY(${m.x*6}deg)`}}>
{SV.map((sv,i)=>{let d=i-pos+dragOff;d=((d%N)+N*1.5)%N-N/2;const ad=Math.abs(d);if(ad>2.3)return null;const edge=clamp((2.3-ad)/.6);const sg=Math.sign(d);
const fly=eo((t-200-ad*180)/1300);const x=d*240+sg*Math.min(ad,1)*170,z=-Math.min(ad,1)*240-ad*120-(1-fly)*1400,ry=-sg*Math.min(ad,1)*52+(1-fly)*sg*40;const blur=Math.min(ad,2)*2.6+(1-fly)*8;const on=ad<.5;const sweep=on?clamp((since-TR*.6)/900):-1;
return <div key={sv.t} onClick={()=>{if(!on)go(i)}} style={{position:'absolute',left:-CWd/2,top:0,width:CWd,transformStyle:'preserve-3d',transform:`translate3d(${x}px,${on?Math.sin(t/1400)*4:0}px,${z}px) rotateY(${ry}deg)`,zIndex:100-Math.round(ad*10),opacity:clamp(fly*1.5)*edge}}>
<div style={{position:'relative',width:CWd,height:CHt,overflow:'hidden',filter:`blur(${blur}px) brightness(${1-Math.min(ad,2)*.3})`,border:'1px solid '+(on?'var(--teal-400)':'rgba(68,224,226,.18)'),boxShadow:on?'0 40px 90px rgba(0,0,0,.65),0 0 70px rgba(68,224,226,.2)':'0 20px 50px rgba(0,0,0,.5)'}}>
<Img src={sv.img} style={{transform:`scale(${on?1.14-prog*.08:1.12}) translateX(${d*-34}px)`}}/>
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(7,14,15,.15) 0%,rgba(7,14,15,0) 40%,rgba(7,14,15,.9))'}}></div>

<span style={{position:'absolute',left:24,top:20,display:'flex',alignItems:'center',gap:8,padding:'6px 10px',background:'rgba(7,14,15,.7)',color:'var(--fg-accent)',font:'700 12px var(--font-mono)',letterSpacing:'.08em',whiteSpace:'nowrap'}}><Ico n={sv.i} s={14}/>{sv.k.toUpperCase()}</span>
<div style={{position:'absolute',left:24,right:24,bottom:20,display:'flex',alignItems:'baseline',gap:14}}><span style={{font:'700 15px var(--font-mono)',color:'var(--teal-400)'}}>{pad2(i)}</span><span style={{font:'700 28px/1.1 var(--font-display, serif)',color:'var(--fg-1)',textWrap:'balance'}}>{sv.t}</span></div>
{on&&<div style={{position:'absolute',left:0,bottom:0,height:3,width:prog*100+'%',background:'var(--teal-400)'}}></div>}</div>
<div style={{position:'relative',width:CWd,height:CHt*.4,overflow:'hidden',transform:'scaleY(-1)',opacity:.2*(1-Math.min(ad,1.5)/1.5),WebkitMaskImage:'linear-gradient(to top,#000,transparent 80%)',maskImage:'linear-gradient(to top,#000,transparent 80%)',marginTop:8,pointerEvents:'none'}}><img src={sv.img} alt="" style={{position:'absolute',left:0,bottom:0,width:'100%',height:CHt,objectFit:'cover',filter:'blur(3px)'}}/></div></div>})}
</div></div>
<div style={{position:'absolute',left:0,right:0,bottom:48,display:'flex',flexDirection:'column',alignItems:'center',gap:16,zIndex:5}}>
<p style={{margin:0,maxWidth:640,textAlign:'center',font:'var(--text-body)',fontSize:17,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty',minHeight:52,transition:'opacity .5s'}}>{v.d}</p>
<div style={{display:'flex',gap:8}}>{SV.map((sv,i)=><button key={i} onClick={()=>go(i)} title={sv.t} style={{all:'unset',cursor:'pointer',padding:'6px 0'}}><span style={{display:'block',width:i===act?40:14,height:3,background:i===act?'var(--teal-400)':'var(--border-2)',transition:'width .5s,background .5s'}}></span></button>)}</div></div>
</section>;}

/* 2b - Zoom-through: full-bleed scenes stacked in depth; the camera flies through each */
function S2Zoom(){const [hold,setHold]=React.useState(false);const {t,pos,act,go}=useStepper(hold,3400,1500);const [m,ph]=usePtr();const intro=eo(t/1400);
return <section {...ph} onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} style={{...sec,perspective:1000}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateY(${m.x*3}deg) rotateX(${m.y*-2}deg)`}}>
{SV.map((v,i)=>{let d=i-pos;d=((d%N)+N)%N;if(d>N-1)d-=N;if(d>1.5||d<-.6)return null;const z=-d*1500;const o=d<0?clamp(1+d*2):clamp(1.4-d);const tx=d*120;
return <div key={v.t} style={{position:'absolute',inset:0,transform:`translate3d(${tx}px,0,${z}px)`,opacity:o*intro,zIndex:10-Math.round(d*5)}}>
<div style={{position:'absolute',inset:0,overflow:'hidden'}}><Img src={v.img} style={{transform:`scale(${1.04+Math.max(0,d)*.1})`,filter:`brightness(.55) saturate(.9) blur(${Math.max(0,d)*6}px)`}}/></div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(7,14,15,.92) 0%,rgba(7,14,15,.55) 45%,rgba(7,14,15,.1) 75%),linear-gradient(0deg,rgba(7,14,15,.8),transparent 45%)'}}></div>
<div style={{position:'absolute',left:96,bottom:120,width:640,display:'flex',flexDirection:'column',gap:16,opacity:clamp(1-Math.abs(d)*2.5)}}>
<span style={{font:'700 160px/0.8 var(--font-display, serif)',color:'transparent',WebkitTextStroke:'1.5px rgba(68,224,226,.7)'}}>{pad2(i)}</span>
<span style={{display:'flex',alignItems:'center',gap:10,font:'700 13px var(--font-mono)',color:'var(--fg-accent)',letterSpacing:'.1em'}}><Ico n={v.i} s={18}/>{v.k.toUpperCase()}</span>
<span style={{font:'700 60px/1.02 var(--font-display, serif)',letterSpacing:'-.02em',color:'var(--fg-1)'}}>{v.t}</span>
<p style={{margin:0,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'var(--fg-2)',maxWidth:540}}>{v.d}</p></div></div>})}
</div>
<div style={{position:'absolute',left:96,top:64,right:96,display:'flex',justifyContent:'space-between',alignItems:'flex-start',zIndex:20}}><div style={{display:'flex',flexDirection:'column',gap:8}}><span style={eb}>{TAG}</span><span style={{font:'700 28px var(--font-display, serif)',color:'var(--fg-1)'}}>Our Services</span></div><Button>Enquire now</Button></div>
<div style={{position:'absolute',right:96,bottom:64,display:'flex',flexDirection:'column',gap:10,zIndex:20,alignItems:'flex-end'}}>{SV.map((v,i)=><button key={v.t} onClick={()=>go(i)} style={{all:'unset',cursor:'pointer',display:'flex',alignItems:'center',gap:12,whiteSpace:'nowrap',font:'600 14px var(--font-sans)',color:i===act?'var(--fg-1)':'var(--fg-3)'}}>{v.t}<span style={{width:i===act?44:16,height:2,background:i===act?'var(--teal-400)':'var(--border-2)',transition:'width .5s'}}></span></button>)}</div>
</section>;}

/* 2c - Venetian flip: the image panel turns over in 3D slats to reveal the next service */
const SL=10,PW=640,PH=500;
function S2Blinds(){const t=useT();const st=React.useRef({cur:0,nxt:1,start:-1e9,acc:0,last:0});const [hold,setHold]=React.useState(false);const [m,ph]=usePtr();const q=st.current;const dt=Math.min(80,t-q.last);q.last=t;
const FL=800,STG=55,total=FL+STG*(SL-1);const prog=t-q.start;if(prog>total&&q.cur!==q.nxt){q.cur=q.nxt}
const flipping=prog<=total;if(!flipping&&!hold){q.acc+=dt;if(q.acc>3400){q.acc=0;q.nxt=(q.cur+1)%N;q.start=t}}
const go=i=>{if(i===q.cur||flipping)return;q.nxt=i;q.start=t;q.acc=0};const shown=flipping?q.nxt:q.cur;const txt=flipping?eo((prog-total*.6)/500):1;const sweep=flipping?clamp(prog/total):-1;
const slice=(i,idx)=><div style={{position:'absolute',inset:0,overflow:'hidden'}}><img src={SV[idx].img} alt="" draggable="false" style={{position:'absolute',left:-i*(PW/SL),top:0,width:PW,height:PH,objectFit:'cover',filter:'brightness(.8)'}}/></div>;
return <section {...ph} style={{...sec,padding:'72px 96px',display:'grid',gridTemplateColumns:'400px minmax(0,1fr)',gap:40,alignItems:'center'}}>
<div style={{display:'flex',flexDirection:'column',gap:28,alignSelf:'stretch',justifyContent:'center'}}><div style={{display:'flex',flexDirection:'column',gap:12}}><span style={eb}>{TAG}</span><h2 style={h2s}>Our Services</h2></div>
<div onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} style={{display:'flex',flexDirection:'column'}}>{SV.map((v,i)=>{const on=i===shown;return <button key={v.t} onClick={()=>go(i)} style={{all:'unset',cursor:'pointer',display:'flex',alignItems:'center',gap:14,padding:'13px 0',borderTop:'1px solid var(--border-1)',color:on?'var(--fg-1)':'var(--fg-3)',font:'600 17px var(--font-sans)',whiteSpace:'nowrap'}}><span style={{font:'700 13px var(--font-mono)',color:on?'var(--fg-accent)':'inherit'}}>{pad2(i)}</span>{v.t}<span style={{marginLeft:'auto',width:on?28:0,height:2,background:'var(--teal-400)',transition:'width .4s'}}></span></button>})}</div>
<div><Button size="lg">Enquire now</Button></div></div>
<div style={{position:'relative',width:PW,height:PH,justifySelf:'end',perspective:1600}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateY(${-8+m.x*8}deg) rotateX(${3+m.y*-5}deg)`}}>
{Array.from({length:SL},(_,i)=>{const a=flipping?180*eio((prog-i*STG)/FL):0;const fv=a<90;const z=Math.sin(a*Math.PI/180)*50;
return <div key={i} style={{position:'absolute',top:0,left:i*(PW/SL),width:PW/SL+.5,height:PH,transformStyle:'preserve-3d',transform:`translateZ(${z}px) rotateY(${a}deg)`}}>
<div style={{position:'absolute',inset:0,visibility:fv?'visible':'hidden'}}>{slice(i,q.cur)}</div>
<div style={{position:'absolute',inset:0,transform:'rotateY(180deg)',visibility:fv?'hidden':'visible'}}>{slice(i,flipping?q.nxt:q.cur)}</div>
<div style={{position:'absolute',inset:0,background:'#000',opacity:Math.sin(a*Math.PI/180)*.5,pointerEvents:'none'}}></div></div>})}
{sweep>=0&&<div style={{position:'absolute',top:-20,bottom:-20,left:sweep*PW-2,width:3,background:'var(--teal-300)',boxShadow:'0 0 30px 6px rgba(68,224,226,.55)',transform:'translateZ(60px)',opacity:Math.sin(sweep*Math.PI)}}></div>}
<div style={{position:'absolute',inset:0,background:'linear-gradient(0deg,rgba(7,14,15,.9),transparent 55%)',pointerEvents:'none',transform:'translateZ(1px)'}}></div>
<div style={{position:'absolute',left:36,right:36,bottom:30,display:'flex',flexDirection:'column',gap:10,transform:'translateZ(2px)'}}>
<span style={{overflow:'hidden'}}><span style={{display:'block',font:'700 13px var(--font-mono)',letterSpacing:'.1em',color:'var(--fg-accent)',transform:`translateY(${(1-txt)*110}%)`}}>{pad2(shown)} · {SV[shown].k.toUpperCase()}</span></span>
<span style={{overflow:'hidden'}}><span style={{display:'block',font:'700 42px/1.05 var(--font-display, serif)',color:'var(--fg-1)',transform:`translateY(${(1-txt)*110}%)`}}>{SV[shown].t}</span></span>
<p style={{margin:0,font:'var(--text-body)',fontSize:17,lineHeight:1.5,color:'var(--fg-2)',maxWidth:560,opacity:txt}}>{SV[shown].d}</p></div>
</div></div></section>;}

/* 2d - Helix: services climb a 3D spiral that turns and descends */
function S2Helix(){const [hold,setHold]=React.useState(false);const {t,pos,act,go,next,prev}=useStepper(hold,3000,1200);const [m,ph]=usePtr();const intro=eo(t/2000);const R=430,STEPA=48,STEPY=140;
return <section {...ph} style={{...sec}}>
<div style={{position:'absolute',left:560,top:0,right:0,bottom:0,background:'radial-gradient(ellipse 45% 55% at 55% 50%,rgba(68,224,226,.10),transparent 70%)'}}></div>
<div onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} style={{position:'absolute',left:560,right:0,top:0,bottom:0,perspective:1300}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:0,height:0,transformStyle:'preserve-3d',transform:`translateZ(${-R}px) rotateX(${-6+m.y*-6}deg) rotateY(${m.x*10+(1-intro)*-120}deg)`}}>
{SV.map((v,i)=>{let d=i-pos;d=((d%N)+N*1.5)%N-N/2;const a=d*STEPA,y=d*STEPY;const c=Math.cos(a*Math.PI/180);const on=Math.abs(d)<.5;
return <div key={v.t} onClick={()=>go(i)} style={{position:'absolute',left:-150,top:-190,width:300,height:380,cursor:'pointer',transform:`translateY(${y}px) rotateY(${a}deg) translateZ(${R}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',opacity:clamp(c*1.4)*intro,overflow:'hidden',border:'1px solid '+(on?'var(--teal-400)':'rgba(68,224,226,.2)'),boxShadow:on?'0 0 70px rgba(68,224,226,.22)':'none',background:'#132022'}}>
<Img src={v.img} style={{filter:`brightness(${on?.75:.45})`}}/><div style={{position:'absolute',inset:0,background:'linear-gradient(0deg,rgba(7,14,15,.95),transparent 60%)'}}></div>
<div style={{position:'absolute',left:22,right:22,bottom:20,display:'flex',flexDirection:'column',gap:8}}><span style={{font:'700 12px var(--font-mono)',color:'var(--fg-accent)'}}>{pad2(i)} · {v.k.toUpperCase()}</span><span style={{font:'700 24px/1.1 var(--font-display, serif)',color:'var(--fg-1)'}}>{v.t}</span></div></div>})}
</div></div>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:440,display:'flex',flexDirection:'column',justifyContent:'center',gap:26,opacity:intro}}>
<div style={{display:'flex',flexDirection:'column',gap:12}}><span style={eb}>{TAG}</span><h2 style={h2s}>Our Services</h2></div>
<div key={act} style={{display:'flex',flexDirection:'column',gap:12,minHeight:150,animation:'scFade .6s cubic-bezier(.2,.8,.2,1)'}}><span style={{display:'flex',alignItems:'center',gap:10,color:'var(--fg-accent)',font:'700 13px var(--font-mono)'}}><Ico n={SV[act].i} s={18}/>{pad2(act)} / {pad2(N-1)}</span><span style={{font:'var(--text-h2)',color:'var(--fg-1)'}}>{SV[act].t}</span><p style={{margin:0,font:'var(--text-body)',fontSize:17,lineHeight:1.55,color:'var(--fg-2)'}}>{SV[act].d}</p></div>
<div style={{display:'flex',gap:16,alignItems:'center'}}><Button size="lg">Enquire now</Button><Arrows prev={prev} next={next}/></div></div>
</section>;}

const mobStack=(w,W,H,bg,id,ref,el)=><section id={id} ref={ref} style={{position:'relative',width:'100%',background:bg,overflow:'hidden'}}>{[[56,540],[540,740]].map(([x,cw],k)=>{const s=w/cw;return <div key={k} style={{position:'relative',height:Math.round(H*s),overflow:'hidden'}}><div style={{position:'absolute',left:0,top:0,width:W,height:H,transform:'scale('+s+') translateX('+(-x)+'px)',transformOrigin:'0 0'}}>{el}</div></div>})}</section>;
function FlowHome(props){const ref=React.useRef();const [w,setW]=React.useState(1280);React.useLayoutEffect(()=>{const el=ref.current;const ro=new ResizeObserver(()=>setW(el.clientWidth));ro.observe(el);setW(el.clientWidth);return()=>ro.disconnect()},[]);

if(w<900&&window.FlowMobile)return <div ref={ref} id="services" style={{width:'100%'}}><window.FlowMobile {...props}/></div>;
const sc=Math.min(1.25,w/W);return <section id="services" ref={ref} style={{position:'relative',width:'100%',height:H*sc,background:'var(--ink-950)',overflow:'hidden'}}><div style={{position:'absolute',left:'50%',top:0,width:W,height:H,marginLeft:-W/2,transform:`scale(${sc})`,transformOrigin:'top center'}}><S2Flow {...props}/></div></section>;}
window.FlowHome=FlowHome;window.NK_SV=SV;window.SERVICES_CINEMATIC_VARIANTS=[['2a','Cinema coverflow v2',S2Flow,'Cards fly in from depth in a staggered wave onto a spotlit 3D stage with drifting dust, depth-of-field blur, glossy floor reflections and a light glint on the focused card. Drag/swipe, arrows or click to pick; hover pauses; progress bar on the active card.'],['2b','Zoom-through',S2Zoom,'Full-bleed service scenes stacked in depth - the camera flies through each one into the next, with giant outlined numerals. Click a service on the right to jump.'],['2c','Venetian flip',S2Blinds,'The image panel turns over in ten 3D slats with a teal light-bar sweeping across to reveal the next service; titles rise from masks.'],['2d','Helix',S2Helix,'Service cards spiral on a 3D helix that turns and descends to bring each one forward; details update alongside.']];
})();
