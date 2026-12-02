(()=>{
const {Button}=window.NKisiDesignSystem_ca5d07;
const W=1280,H=760;
const A_H="We are a leading consulting firm in India under startups.";
const A_P=["N’kisi Global Consulting is a transformation-driven consulting firm focused on enhancing people, performance, and organizational excellence.","Our approach combines strategic thinking, behavioral science, and practical business insights to help organizations, professionals, and institutions achieve sustainable growth and measurable impact.","With a strong commitment towards transformation and performance excellence, we empower individuals and organizations to adapt, lead, and thrive in an evolving business environment."];
const A_C=[['01','Who we are','users',A_P[0]],['02','Our approach','compass',A_P[1]],['03','Our commitment','target',A_P[2]]];
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const MARK=()=>(window.NK_ASSET_BASE||'')+'assets/nkisi-mark.png';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eback=x=>{x=clamp(x);const c1=1.2,c2=c1*1.525;return x<.5?(Math.pow(2*x,2)*((c2+1)*2*x-c2))/2:(Math.pow(2*x-2,2)*((c2+1)*(x*2-2)+c2)+2)/2};
const icoCache={};const Ico=({n,s=16})=>{const key=n+s;if(!(key in icoCache)){const k=n.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('');const ic=window.lucide&&lucide.icons&&lucide.icons[k];icoCache[key]=ic?lucide.createElement(ic).outerHTML.replace(/width="24"/,'width="'+s+'"').replace(/height="24"/,'height="'+s+'"'):''}return <span style={{width:s,height:s,display:'inline-flex'}} dangerouslySetInnerHTML={{__html:icoCache[key]}}></span>};
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.08;q.y+=(q.ty-q.y)*.08;return [q,{onPointerMove:on,onPointerLeave:off}];}
function Ctas({onRead,onServices}){return <div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Button size="lg" onClick={onRead}>Read more about us</Button><Button size="lg" variant="secondary" onClick={onServices}>Our services</Button></div>;}
const replayBtn={all:'unset',cursor:'pointer',font:'var(--text-label)',color:'var(--fg-3)',display:'flex',gap:6,alignItems:'center',whiteSpace:'nowrap',position:'absolute',right:40,bottom:28,zIndex:5};
const Left=({children,w=440,o=1})=><div style={{position:'absolute',left:96,top:0,bottom:0,width:w,display:'flex',flexDirection:'column',justifyContent:'center',gap:26,opacity:o,zIndex:3}}>{children}</div>;
const Hd=({s=50})=><h2 style={{margin:0,font:'var(--text-display)',fontSize:s,lineHeight:1.06,color:'var(--fg-1)',textWrap:'balance'}}>{A_H}</h2>;

/* 3a - The book: a 3D book lies open on the table and turns its pages */
const PW=300,PH=400;
const pageBase={position:'absolute',inset:0,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',boxSizing:'border-box',padding:30,display:'flex',flexDirection:'column',gap:14,overflow:'hidden'};
const TitlePage=({c,hide})=><div style={{...pageBase,visibility:hide?'hidden':'visible',transform:'rotateY(180deg)',background:'#0F1C1E',borderRight:'1px solid var(--border-1)',justifyContent:'space-between'}}><span style={{font:'700 96px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>{c[0]}</span><span style={{width:56,height:56,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--fg-accent)',clipPath:'var(--clip-chamfer-sm)'}}><Ico n={c[2]} s={26}/></span><span style={{font:'var(--text-h2)',fontSize:32,color:'var(--fg-1)'}}>{c[1]}</span></div>;
const TextPage=({c,back,hide})=><div style={{...pageBase,visibility:hide?'hidden':'visible',...(back?{backfaceVisibility:'visible'}:{}),background:'#132022',justifyContent:'center'}}><span style={{...eb,fontSize:12}}>{c[0]} · {c[1]}</span><p style={{margin:0,font:'var(--text-body)',fontSize:18,lineHeight:1.6,color:'var(--fg-2)',textWrap:'pretty'}}>{c[3]}</p><span style={{marginTop:'auto',font:'500 12px var(--font-mono)',color:'var(--fg-3)'}}>N’kisi · p.{c[0]}</span></div>;
function B3Book(){const t=useT();const [rk,setRk]=React.useState(0);const [m,ph]=usePtr();const LOOP=14500;const lt=(t+rk)%LOOP;
const ang=k=>-180*eio((lt-1400-k*3000)/1300)*(1-eio((lt-11800-(2-k)*220)/1300));
const open=clamp(-ang(0)/180);const intro=eo(lt/1200)*(1-eio((lt-13800)/700));const act=[0,1,2].filter(k=>ang(k)<-90).length;
const leaves=k=>{const a=ang(k),fh=a<-90,bh=a>-90;return [[<div key="f" style={{...pageBase,visibility:fh?'hidden':'visible',background:'var(--teal-400)',justifyContent:'space-between'}}><span style={{font:'700 12px/1 var(--font-sans)',letterSpacing:'.16em',textTransform:'uppercase',color:'#04191A'}}>About us</span><img src={MARK()} alt="" style={{width:170,alignSelf:'center',filter:'brightness(0)',opacity:.85}}/><span style={{font:'700 30px/1.1 var(--font-display, serif)',color:'#04191A'}}>N’kisi Global Consulting</span></div>,<TitlePage key="b" c={A_C[0]} hide={bh}/>],
[<TextPage key="f" c={A_C[0]} hide={fh}/>,<TitlePage key="b" c={A_C[1]} hide={bh}/>],[<TextPage key="f" c={A_C[1]} hide={fh}/>,<TitlePage key="b" c={A_C[2]} hide={bh}/>]][k]};
return <section {...ph} style={{...sec,background:'radial-gradient(ellipse 45% 55% at 66% 58%,#10292C 0%,var(--ink-950) 75%)'}}>
<div style={{position:'absolute',left:820,top:390,width:0,height:0,perspective:1600,opacity:intro}}>
<div style={{position:'absolute',left:-PW*(.5+open*.5),top:-PH/2,width:PW*2,height:PH,transformStyle:'preserve-3d',transform:`translateY(${(1-intro)*60}px) rotateX(${24+m.y*-6}deg) rotateZ(${-4+m.x*3}deg) rotateY(${m.x*6}deg)`}}>
<div style={{position:'absolute',left:PW-PW*1.05+PW*.05,top:PH*.04,width:PW*2.1,height:PH,background:'rgba(0,0,0,.55)',filter:'blur(30px)',transform:'translateZ(-30px)'}}></div>
<div style={{position:'absolute',left:PW,top:0,width:PW,height:PH,transform:'translateZ(-4px)'}}><TextPage c={A_C[2]} back/></div>
{[0,1,2].map(k=>{const [f,b]=leaves(k);const a=ang(k);const shade=Math.sin(-a*Math.PI/180);return <div key={k} style={{position:'absolute',left:PW,top:0,width:PW,height:PH,transformOrigin:'left center',transformStyle:'preserve-3d',transform:`rotateY(${a}deg) translateZ(${(3-k)*1.2}px)`}}>{f}{b}<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(0,0,0,.55),transparent 60%)',opacity:shade*.9,pointerEvents:'none',backfaceVisibility:'hidden'}}></div></div>})}
</div></div>
<Left o={eo(lt/1000)}><span style={eb}>About us</span><Hd/>
<div style={{display:'flex',flexDirection:'column',gap:2}}>{A_C.map(([n,l],i)=><div key={n} style={{display:'flex',alignItems:'center',gap:14,padding:'9px 0',color:i===act-1?'var(--fg-1)':'var(--fg-3)',font:'600 16px var(--font-sans)'}}><span style={{width:i===act-1?36:14,height:2,background:i===act-1?'var(--teal-400)':'var(--border-2)',transition:'width .5s'}}></span><span style={{fontFamily:'var(--font-mono)',color:i===act-1?'var(--fg-accent)':'inherit'}}>{n}</span>{l}</div>)}</div><Ctas/></Left>
<button onClick={()=>setRk(k=>k+LOOP-lt)} style={replayBtn}>↻ Replay</button>
</section>;}

/* 3b - Word drum: a 3D cylinder of values spins like a slot reel */
const WORDS=['People','Performance','Excellence','Transformation','Strategy','Behaviour','Growth','Impact'];
const DH=110,DR=DH/(2*Math.tan(Math.PI/WORDS.length));
function B3Drum(){const t=useT();const [m,ph]=usePtr();const STEP=1900;const seg=Math.floor(t/STEP),p=clamp(((t%STEP)-1150)/750);const pos=seg+eback(p);const intro=eo(t/1500);const spinIn=(1-eo(t/2200))*-720;const act=Math.round(pos)%WORDS.length;
return <section {...ph} style={sec}>
<div style={{position:'absolute',left:560,right:0,top:0,bottom:0,perspective:1100,perspectiveOrigin:'40% 50%'}}>
<div style={{position:'absolute',left:60,right:60,top:380-DH/2-6,height:1,background:'rgba(68,224,226,.5)'}}></div><div style={{position:'absolute',left:60,right:60,top:380+DH/2+6,height:1,background:'rgba(68,224,226,.5)'}}></div>
<div style={{position:'absolute',left:0,right:0,top:380-DH/2,height:DH,transformStyle:'preserve-3d',transform:`translateZ(${-DR}px) rotateY(${-16+m.x*12}deg) rotateX(${pos*(360/WORDS.length)+spinIn+m.y*-8}deg)`}}>
{WORDS.map((w,i)=>{const a=(((-i*360/WORDS.length+pos*360/WORDS.length+spinIn)%360)+540)%360-180;const c=Math.cos(a*Math.PI/180);const on=i===act&&p===0||Math.abs(a)<12;
return <div key={w} style={{position:'absolute',inset:0,display:'flex',alignItems:'center',paddingLeft:70,transform:`rotateX(${-i*360/WORDS.length}deg) translateZ(${DR}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',font:'700 92px/1 var(--font-display, serif)',letterSpacing:'-.02em',color:on?'var(--teal-400)':'var(--fg-1)',opacity:clamp(c)*(on?1:.55)*intro,whiteSpace:'nowrap',textShadow:on?'0 0 40px rgba(68,224,226,.35)':'none'}}>{w}</div>})}
</div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,var(--ink-950) 8%,rgba(7,14,15,0) 38%,rgba(7,14,15,0) 62%,var(--ink-950) 92%)',pointerEvents:'none'}}></div>
<span style={{position:'absolute',left:70,top:660,font:'600 13px var(--font-mono)',color:'var(--fg-3)',letterSpacing:'.08em'}}>WHAT WE TRANSFORM · {String(act+1).padStart(2,'0')}/{String(WORDS.length).padStart(2,'0')}</span>
</div>
<Left w={430} o={intro}><span style={eb}>About us</span><Hd s={46}/><p style={{margin:0,font:'var(--text-body-lg)',fontSize:18,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{A_P[0]}</p><Ctas/></Left>
</section>;}

/* 3c - Mosaic assembly v2: tiles assemble the brand, then flip in waves through each chapter */
const TC=6,TR=5,TW=96,TH=88,MW=TC*TW,MH=TR*TH;
const TILES=Array.from({length:TC*TR},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};const c=i%TC,rw=Math.floor(i/TC);return {c,rw,x:(r(1)-.5)*1400,y:(r(2)-.5)*900,z:600+r(3)*900,rx:(r(4)-.5)*540,ry:(r(5)-.5)*540,d:Math.hypot(c-2.5,rw-2)*110+r(6)*120}});
const MBrand=()=><div style={{position:'absolute',inset:0,background:'var(--teal-400)'}}><img src={MARK()} alt="" style={{position:'absolute',left:MW*.19,top:MH*.1,width:MW*.62,filter:'brightness(0)',opacity:.82}}/></div>;
const MChap=({c})=><div style={{position:'absolute',inset:0,background:'#132022',boxSizing:'border-box',padding:44,display:'flex',flexDirection:'column',gap:18}}>
<img src={MARK()} alt="" style={{position:'absolute',right:-50,bottom:-60,width:300,opacity:.07}}/>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{font:'700 84px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>{c[0]}</span><span style={{width:56,height:56,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--fg-accent)'}}><Ico n={c[2]} s={26}/></span></div>
<span style={{font:'var(--text-h2)',fontSize:34,color:'var(--fg-1)'}}>{c[1]}</span><p style={{margin:0,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{c[3]}</p></div>;
const MSTATES=[MBrand,...A_C.map(c=>()=><MChap c={c}/>)];
const FLIPS=[3600,7600,11600],FD=900;
function B3Mosaic({hideLeft,noHead,onRead,onServices}={}){const t=useT();const ck=React.useRef({lt:0,last:null,hold:false});const pr=React.useRef({x:-999,y:-999,sx:-999,sy:-999,on:0});const [m,ph]=usePtr();const LOOP=18500;const C=ck.current;const dt=C.last==null?0:Math.min(80,t-C.last);C.last=t;const pauseable=C.lt>2600&&C.lt<15400;if(!(C.hold&&pauseable))C.lt=(C.lt+dt)%LOOP;const lt=C.lt;const goTo=i=>{C.lt=i===0?0:FLIPS[i-1]-150};
const q=pr.current;q.on+=((q.x>-999?1:0)-q.on)*.1;if(q.x>-999){q.sx+=(q.x-q.sx)*.18;q.sy+=(q.y-q.sy)*.18}
const state=FLIPS.filter(f=>lt>f+FD/2+300).length;const txt=eo((lt-2400)/900)*(1-eio((lt-16400)/600));
const sweeps=[2300,...FLIPS.map(f=>f+FD+500)];const sw=sweeps.map(s0=>clamp((lt-s0)/1300)).find(v=>v>0&&v<1)||0;
const dolly=(1-eo(lt/2600))*-260+Math.sin(lt/3000)*20;const swing=FLIPS.reduce((a,f)=>a+Math.sin(Math.PI*clamp((lt-f)/1700))*-9,0);const waves=FLIPS.map(f=>clamp((lt-f-200)/1200));
return <section {...ph} onPointerMove={e=>{ph.onPointerMove(e);const r=e.currentTarget.getBoundingClientRect();q.x=(e.clientX-r.left)/r.width*W-(860-MW/2);q.y=(e.clientY-r.top)/r.height*H-(340-MH/2);if(q.sx<-900){q.sx=q.x;q.sy=q.y}}} onPointerLeave={()=>{ph.onPointerLeave();q.x=-999;q.y=-999}} style={{...sec,background:'radial-gradient(ellipse 45% 55% at 68% 48%,#0F2729 0%,var(--ink-950) 72%)'}}>
<div style={{position:'absolute',left:860-MW*.6,top:340+MH/2+30,width:MW*1.2,height:70,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.22),transparent)',opacity:eo((lt-1200)/800)*(1-eio((lt-15600)/800))}}></div>
<div onPointerEnter={()=>{C.hold=true}} onPointerLeave={()=>{C.hold=false}} style={{position:'absolute',left:860-MW/2-40,top:340-MH/2-40,width:MW+80,height:MH+80,zIndex:2}}></div>
<div style={{position:'absolute',left:860,top:340,width:0,height:0,perspective:1300}}>
<div style={{position:'absolute',left:-MW/2,top:-MH/2,width:MW,height:MH,transformStyle:'preserve-3d',transform:`translateZ(${dolly}px) rotateY(${-14+swing+m.x*10+Math.sin(lt/2600)*3}deg) rotateX(${5+m.y*-8}deg)`}}>
{TILES.map((tl,i)=>{const a=eo((lt-200-tl.d)/1500);const b=eio((lt-15600-tl.d*.6)/1200);const k=(1-a)+b;
const wd=(tl.c+tl.rw)*70;let rot=0;FLIPS.forEach(f=>{rot+=180*eback((lt-f-wd)/FD)});const n=Math.floor((rot+90)/180);const fv=n%2===0;
const fS=fv?n:n+1,bS=fv?n+1:n;const F=MSTATES[Math.min(fS,3)],B=MSTATES[Math.min(bS,3)];
const cx=tl.c*TW+TW/2,cy=tl.rw*TH+TH/2;const lift=q.on*clamp(1-Math.hypot(q.sx-cx,q.sy-cy)/170);
const face=(C,back,vis)=><div style={{position:'absolute',inset:0,overflow:'hidden',visibility:vis?'visible':'hidden',transform:back?'rotateY(180deg) translateZ(7px)':'translateZ(7px)',boxShadow:'inset 0 0 0 1px rgba(7,14,15,.5)'}}><div style={{position:'absolute',left:-tl.c*TW,top:-tl.rw*TH,width:MW,height:MH}}><C/></div><div style={{position:'absolute',inset:0,background:'#fff',opacity:lift*.12}}></div></div>;
return <div key={i} style={{position:'absolute',left:tl.c*TW,top:tl.rw*TH,width:TW,height:TH,transformStyle:'preserve-3d',opacity:clamp(1-k*1.2),transform:`translate3d(${tl.x*k}px,${tl.y*k}px,${tl.z*k+lift*46+Math.sin(rot*Math.PI/180)*40}px) rotateX(${tl.rx*k}deg) rotateY(${tl.ry*k+rot}deg)`}}>{face(F,false,fv)}{face(B,true,!fv)}<div style={{position:'absolute',left:-7,top:0,width:14,height:TH,background:'linear-gradient(90deg,#0C4A52,#15828D)',transform:'rotateY(-90deg)'}}></div><div style={{position:'absolute',right:-7,top:0,width:14,height:TH,background:'linear-gradient(90deg,#15828D,#0C4A52)',transform:'rotateY(90deg)'}}></div></div>})}
{waves.map((w,i)=>w>0&&w<1?<div key={'w'+i} style={{position:'absolute',inset:0,border:'1px solid var(--teal-400)',transform:`translateZ(-30px) scale(${1+eo(w)*.35})`,opacity:(1-w)*.8,pointerEvents:'none'}}></div>:null)}<div style={{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(115deg,transparent 40%,rgba(255,255,255,.28) 50%,transparent 60%)',backgroundSize:'300% 100%',backgroundPosition:`${100-sw*100}% 0`,opacity:sw>0?1:0,transform:'translateZ(60px)'}}></div>
<div style={{position:'absolute',left:0,right:0,top:MH+22,display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:20,opacity:txt,transform:`translateY(${(1-txt)*14}px)`}}><span style={{font:'700 22px/1.1 var(--font-display, serif)',color:'var(--fg-1)',whiteSpace:'nowrap'}}>N’kisi Global Consulting</span><span style={{font:'600 12px/1 var(--font-mono)',letterSpacing:'.1em',color:'var(--fg-accent)',whiteSpace:'nowrap'}}>{state===0?'PEOPLE · PERFORMANCE · EXCELLENCE':A_C[state-1][0]+' / 03'}</span></div>
</div></div>
{!hideLeft&&<Left w={430} o={eo((lt-600)/1000)*(1-eio((lt-17600)/700))}>{noHead?<p style={{margin:0,font:'var(--text-body-lg)',fontSize:20,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{A_P[0]}</p>:<><span style={eb}>About us</span><Hd s={46}/></>}
<div style={{display:'flex',flexDirection:'column',gap:2}}>{A_C.map(([n,l],i)=>{const on=i===state-1;return <button key={n} onClick={()=>goTo(i+1)} style={{all:'unset',cursor:'pointer',display:'flex',alignItems:'center',gap:14,padding:'9px 0',color:on?'var(--fg-1)':'var(--fg-3)',font:'600 16px var(--font-sans)'}}><span style={{width:on?36:14,height:2,background:on?'var(--teal-400)':'var(--border-2)',transition:'width .5s'}}></span><span style={{fontFamily:'var(--font-mono)',color:on?'var(--fg-accent)':'inherit'}}>{n}</span>{l}</button>})}</div><Ctas onRead={onRead} onServices={onServices}/></Left>}
<div style={{position:'absolute',left:860-MW/2,width:MW,bottom:34,display:'flex',gap:6,opacity:txt,zIndex:4}}>{[0,1,2,3].map(i=>{const st=i===0?0:FLIPS[i-1]+FD/2+300,en=i<3?FLIPS[i]+FD/2+300:15600;return <button key={i} onClick={()=>goTo(i)} style={{all:'unset',cursor:'pointer',flex:1,height:14,display:'flex',alignItems:'center'}}><span style={{position:'relative',width:'100%',height:2,background:'var(--border-1)'}}><span style={{position:'absolute',left:0,top:0,bottom:0,width:clamp((lt-st)/(en-st))*100+'%',background:'var(--teal-400)'}}></span></span></button>})}</div>
<span style={{position:'absolute',right:40,bottom:28,font:'var(--text-label)',color:'var(--fg-3)',zIndex:5}}>{C.hold&&pauseable?'Paused · move away to resume':'Hover to pause · click a chapter'}</span>
</section>;}

/* 3d - Orbit: three chapter cards orbit the parrot on a tilted ring */
function B3Orbit(){const t=useT();const [m,ph]=usePtr();const STEP=3600;const seg=Math.floor(t/STEP),p=clamp(((t%STEP)-2700)/900);const intro=eo(t/1800);const rot=-(seg+eback(p))*120+(1-intro)*-220+m.x*14;const act=((seg+(p>.5?1:0))%3+3)%3;
const CX=890,CY=400,RX=280,RZ=260;
return <section {...ph} style={{...sec,background:'radial-gradient(ellipse 40% 50% at 65% 45%,#0F282B 0%,var(--ink-950) 72%)'}}>
<div style={{position:'absolute',left:CX-RX-40,top:CY+110,width:(RX+40)*2,height:120,borderRadius:'50%',border:'1px solid rgba(68,224,226,.35)',boxShadow:'0 0 40px rgba(68,224,226,.12) inset',opacity:intro}}></div>
<img src={MARK()} alt="N'kisi parrot" style={{position:'absolute',left:CX-100,top:CY-290+Math.sin(t/1300)*8,width:200,zIndex:50,filter:'drop-shadow(0 0 40px rgba(68,224,226,.3))',opacity:intro,transform:`scale(${.8+intro*.2})`}}/>
{A_C.map(([n,l,ic,txt],i)=>{const a=(rot+i*120)*Math.PI/180;const x=Math.sin(a)*RX,z=Math.cos(a)*RZ;const s=1100/(1100-z+80);const front=z/RZ;const zi=Math.round(100+front*60);
return <article key={n} style={{position:'absolute',left:CX-150,top:CY-10,width:300,boxSizing:'border-box',padding:26,display:'flex',flexDirection:'column',gap:12,background:'rgba(19,32,34,.96)',border:'1px solid '+(front>.9?'var(--teal-400)':'var(--border-1)'),clipPath:'var(--clip-chamfer-lg, var(--clip-chamfer-sm))',transform:`translate(${x}px,${-z*.18}px) scale(${s*.92}) rotateY(${-Math.sin(a)*18}deg)`,zIndex:zi>100?zi:zi-60,opacity:intro*(.35+.65*clamp((front+1)/2)),filter:`blur(${clamp(-front)*2.5}px)`,boxShadow:front>.9?'0 0 60px rgba(68,224,226,.2)':'none'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{font:'700 40px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>{n}</span><span style={{width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--fg-accent)',clipPath:'var(--clip-chamfer-sm)'}}><Ico n={ic} s={20}/></span></div>
<span style={{font:'600 22px var(--font-sans)',color:'var(--fg-1)'}}>{l}</span><p style={{margin:0,font:'var(--text-body)',fontSize:15,lineHeight:1.5,color:'var(--fg-2)',textWrap:'pretty',opacity:clamp(front*2-.6)}}>{txt}</p></article>})}
<Left w={420} o={intro}><span style={eb}>About us</span><Hd s={46}/>
<div style={{display:'flex',gap:8}}>{[0,1,2].map(i=><span key={i} style={{height:3,width:i===act?48:20,background:i===act?'var(--teal-400)':'var(--border-1)',transition:'width .5s,background .5s'}}></span>)}</div><Ctas/></Left>
</section>;}

const mobStack=(w,W,H,bg,id,ref,el)=><section id={id} ref={ref} style={{position:'relative',width:'100%',background:bg,overflow:'hidden'}}>{[[56,540],[540,740]].map(([x,cw],k)=>{const s=w/cw;return <div key={k} style={{position:'relative',height:Math.round(H*s),overflow:'hidden'}}><div style={{position:'absolute',left:0,top:0,width:W,height:H,transform:'scale('+s+') translateX('+(-x)+'px)',transformOrigin:'0 0'}}>{el}</div></div>})}</section>;
function MosaicHome({onRead,onServices}){const ref=React.useRef();const [w,setW]=React.useState(1280);
React.useLayoutEffect(()=>{const el=ref.current;const ro=new ResizeObserver(()=>setW(el.clientWidth));ro.observe(el);setW(el.clientWidth);return()=>ro.disconnect()},[]);
const wide=true;
if(wide){const s=Math.min(1,w/W);return <section id="about" ref={ref} style={{position:'relative',width:'100%',background:'var(--ink-950)',overflow:'hidden'}}><div style={{position:'relative',height:H*s}}><div style={{position:'absolute',left:'50%',top:0,width:W,height:H,marginLeft:-W/2,transform:`scale(${s})`,transformOrigin:'top center'}}><B3Mosaic onRead={onRead} onServices={onServices}/></div></div></section>;}
const CW2=680,CH2=600,s=w/CW2;
return <section id="about" ref={ref} style={{position:'relative',width:'100%',background:'var(--ink-950)',overflow:'hidden',padding:'80px 0 0'}}>
<div style={{padding:'0 var(--gutter, 20px)',display:'flex',flexDirection:'column',gap:20}}><><span style={eb}>About us</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:'clamp(30px,7vw,44px)',lineHeight:1.08,color:'var(--fg-1)',textWrap:'balance'}}>{A_H}</h2></><p style={{margin:0,font:'var(--text-body-lg)',fontSize:17,lineHeight:1.55,color:'var(--fg-2)'}}>{A_P[1]}</p><Ctas onRead={onRead} onServices={onServices}/></div>
<div style={{position:'relative',width:'100%',height:CH2*s,marginTop:24}}><div style={{position:'absolute',left:0,top:0,width:W,height:H,transform:`scale(${s}) translate(-532px,-40px)`,transformOrigin:'top left'}}><B3Mosaic hideLeft/></div></div></section>;}
window.B3Mosaic=B3Mosaic;window.MosaicHome=MosaicHome;
window.HOME_ABOUT_3D_VARIANTS_R2=[['3a','Turning book',B3Book,'A 3D book lies on the table, cover opens and the pages turn: Who we are → Our approach → Our commitment, then it closes. Cursor tilts the book.'],['3b','Word drum',B3Drum,'A 3D cylinder of values (People, Performance, Excellence…) spins like a slot reel and snaps to each word. Cursor tilts the drum.'],['3c','Mosaic assembly v2',B3Mosaic,'Thick 3D tiles fly in to form the teal parrot panel, then flip in diagonal waves (camera swings, shockwave ring, light glint) through Who we are → Our approach → Our commitment. Hover pauses; click a chapter or progress segment to jump; tiles lift toward the cursor.'],['3d','Orbit',B3Orbit,'The three chapter cards orbit the floating parrot on a tilted ring; the front card sharpens and reveals its copy.']];
})();
