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
function Ctas(){return <div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Button size="lg">Read more about us</Button><Button size="lg" variant="secondary">Our services</Button></div>;}
const replayBtn={all:'unset',cursor:'pointer',font:'var(--text-label)',color:'var(--fg-3)',display:'flex',gap:6,alignItems:'center',whiteSpace:'nowrap'};

/* 2a — Camera fly-through: the camera dollies down a corridor of floating chapters */
const PX=[380,300,420],PY=[-30,40,-50];
const DUST=Array.from({length:60},(_,i)=>{const r=Math.sin(i*91.7)*43758.5;const f=r-Math.floor(r);const g=Math.sin(i*12.9)*9999;const h=g-Math.floor(g);return [(f-.5)*2000,(h-.5)*900,(i*70)%4200,1+((i*7)%3)]});
function A3Fly(){const t=useT();const [m,ph]=usePtr();const lt=t%12000;const seg=Math.floor(lt/4000),p=lt%4000;const cam=seg*1400+eio((p-2700)/1300)*1400;const act=Math.round(cam/1400)%3;const intro=eo(t/1800);
return <section {...ph} style={{...sec,perspective:1000,perspectiveOrigin:'76% 48%'}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`rotateY(${-m.x*4+Math.sin(t/3200)*1.5}deg) rotateX(${m.y*3}deg)`}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:4000,height:6000,marginLeft:-2000,marginTop:-3000,transform:'translate3d(200px,330px,-2400px) rotateX(90deg)',backgroundImage:'linear-gradient(rgba(68,224,226,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.16) 1px,transparent 1px)',backgroundSize:'160px 160px',backgroundPosition:`0 ${cam%160}px`,WebkitMaskImage:'linear-gradient(to bottom,transparent 5%,#000 55%,#000 80%,transparent)',maskImage:'linear-gradient(to bottom,transparent 5%,#000 55%,#000 80%,transparent)',opacity:intro}}></div>
{DUST.map(([x,y,zb,s],i)=>{const z=((cam*1.15+zb)%4200)-3600;const o=clamp((z+3600)/1200)*clamp((700-z)/400);return <span key={i} style={{position:'absolute',left:'50%',top:'50%',width:s*2,height:s*2,background:'#8CEDED',transform:`translate3d(${x+200}px,${y}px,${z}px)`,opacity:o*.7*intro}}></span>})}
{A_C.map(([n,l,ic,txt],i)=>{const z=((cam-i*1400+2800)%4200+4200)%4200-2800-(1-intro)*1600;const o=clamp((z+2800)/700)*clamp((760-z)/420);const on=i===act;
return <article key={n} style={{position:'absolute',left:'50%',top:'50%',width:480,height:330,marginLeft:-240,marginTop:-165,transform:`translate3d(${PX[i]}px,${PY[i]}px,${z}px) rotateY(${-14+m.x*8}deg) rotateX(${-m.y*5}deg)`,opacity:o,boxSizing:'border-box',padding:36,display:'flex',flexDirection:'column',gap:16,background:'rgba(19,32,34,.92)',border:'1px solid '+(on?'var(--teal-400)':'var(--border-1)'),clipPath:'var(--clip-chamfer-lg, var(--clip-chamfer-sm))',boxShadow:on?'0 0 80px rgba(68,224,226,.18)':'none'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{font:'700 56px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>{n}</span><span style={{width:48,height:48,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--fg-accent)',clipPath:'var(--clip-chamfer-sm)'}}><Ico n={ic} s={22}/></span></div>
<span style={{font:'var(--text-h2)',color:'var(--fg-1)'}}>{l}</span><p style={{margin:0,font:'var(--text-body)',fontSize:17,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{txt}</p></article>})}
</div>
<div style={{position:'absolute',left:0,top:0,bottom:0,width:680,background:'linear-gradient(90deg,var(--ink-950) 70%,rgba(7,14,15,0))',zIndex:2}}></div>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:470,display:'flex',flexDirection:'column',justifyContent:'center',gap:28,zIndex:3,opacity:intro,transform:`translateY(${(1-intro)*20}px)`}}>
<span style={eb}>About us</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.06,color:'var(--fg-1)',textWrap:'balance'}}>{A_H}</h2>
<div style={{display:'flex',flexDirection:'column',gap:2}}>{A_C.map(([n,l],i)=><div key={n} style={{display:'flex',alignItems:'center',gap:14,padding:'10px 0',color:i===act?'var(--fg-1)':'var(--fg-3)',font:'600 16px var(--font-sans)'}}><span style={{width:i===act?36:14,height:2,background:i===act?'var(--teal-400)':'var(--border-2)',transition:'width .5s'}}></span><span style={{fontFamily:'var(--font-mono)',color:i===act?'var(--fg-accent)':'inherit'}}>{n}</span>{l}</div>)}</div>
<Ctas/></div>
</section>;}

/* 2b — Faceted crystal (WebGL): assembles from shards, three pillars orbit it */
function loadThree(){if(window.THREE)return Promise.resolve(true);if(window.__nkThreeP)return window.__nkThreeP;window.__nkThreeP=new Promise(ok=>{const s=document.createElement('script');s.src='https://unpkg.com/three@0.149.0/build/three.min.js';s.onload=()=>ok(true);s.onerror=()=>ok(false);document.head.appendChild(s)});return window.__nkThreeP;}
const PILLARS=['Strategic thinking','Behavioral science','Business insight'];
function A3Crystal(){const cv=React.useRef(),lbl=React.useRef([]),txt=React.useRef(),ptr=React.useRef({x:0,y:0});const [rk,setRk]=React.useState(0);const t0=React.useRef(performance.now());const [fail,setFail]=React.useState(false);
React.useEffect(()=>{let dead=false,raf,R;loadThree().then(ok=>{if(dead)return;if(!ok||!window.THREE){setFail(true);return}const T=THREE;
R=new T.WebGLRenderer({canvas:cv.current,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.setSize(W,H,false);
const sc=new T.Scene();const cam=new T.PerspectiveCamera(32,W/H,.1,100);
sc.add(new T.AmbientLight(0x3a5a60,.7));const d1=new T.DirectionalLight(0xffffff,1.5);d1.position.set(3,4,6);sc.add(d1);const d2=new T.DirectionalLight(0x69E7E7,1.2);d2.position.set(-5,1,-3);sc.add(d2);const pl=new T.PointLight(0x44E0E2,2.5,30);pl.position.set(-2,-2,4);sc.add(pl);
const G=new T.Group();G.position.set(1.9,0,0);sc.add(G);
const geo=new T.IcosahedronGeometry(1.45,1);const pos=geo.attributes.position;const orig=pos.array.slice();const nTri=pos.count/3;const dirs=[];for(let k=0;k<nTri;k++){const cx=(orig[k*9]+orig[k*9+3]+orig[k*9+6])/3,cy=(orig[k*9+1]+orig[k*9+4]+orig[k*9+7])/3,cz=(orig[k*9+2]+orig[k*9+5]+orig[k*9+8])/3;const l=Math.hypot(cx,cy,cz);dirs.push([cx/l,cy/l,cz/l,.6+((k*37)%11)/11])}
const mat=new T.MeshStandardMaterial({color:0x1DB1BA,emissive:0x06262a,metalness:.55,roughness:.22,flatShading:true,side:T.DoubleSide});const mesh=new T.Mesh(geo,mat);G.add(mesh);
const edges=new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(1.46,1)),new T.LineBasicMaterial({color:0xBAF4F4,transparent:true,opacity:.35}));G.add(edges);
const core=new T.Mesh(new T.IcosahedronGeometry(.55,0),new T.MeshBasicMaterial({color:0x8CEDED,transparent:true,opacity:0}));G.add(core);
const rings=[],sats=[];const tilts=[[1.25,0,.2],[1.1,0,-.9],[1.9,0,.6]];tilts.forEach((r,i)=>{const rg=new T.Group();rg.rotation.set(...r);G.add(rg);const pts=new T.EllipseCurve(0,0,2.35+i*.18,2.35+i*.18,0,Math.PI*2).getPoints(160);const ln=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x44E0E2,transparent:true,opacity:.22}));rg.add(ln);const s=new T.Mesh(new T.OctahedronGeometry(.09,0),new T.MeshBasicMaterial({color:0xEAFCFC}));rg.add(s);rings.push([rg,ln]);sats.push(s)});
const N=500,pa=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*2-1,a=Math.random()*6.283,r=3+Math.random()*5;const s=Math.sqrt(1-u*u);pa[i*3]=r*s*Math.cos(a);pa[i*3+1]=r*u*.6;pa[i*3+2]=r*s*Math.sin(a)}
const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pa,3));const pts=new T.Points(pg,new T.PointsMaterial({color:0x69E7E7,size:.025,transparent:true,opacity:.7}));G.add(pts);
const v=new T.Vector3(),gw=new T.Vector3();const LOOP=11000;
const frame=()=>{if(dead)return;const t=performance.now()-t0.current;const lt=t%LOOP;const q=ptr.current;
const ex=lt<2600?1-eio(lt/2600):lt>9400?eio((lt-9400)/1600):0;const E=ex*1.1;
for(let k=0;k<nTri;k++){const [dx,dy,dz,sp]=dirs[k];const o=E*sp;for(let j=0;j<3;j++){const b=k*9+j*3;pos.array[b]=orig[b]+dx*o;pos.array[b+1]=orig[b+1]+dy*o;pos.array[b+2]=orig[b+2]+dz*o}}pos.needsUpdate=true;
edges.material.opacity=.35*(1-ex);core.material.opacity=ex*.9;core.scale.setScalar(1+ex*.6);
G.rotation.y=t*.00025+q.x*.35;G.rotation.x=Math.sin(t/2600)*.12+q.y*.2;mesh.rotation.y=-t*.00018;edges.rotation.y=mesh.rotation.y;pts.rotation.y=t*.00005;
cam.position.set(0,0,10.5-eo(lt/3200)*1.6+ex*2.5);cam.lookAt(.4,0,0);
const ro=eo((lt-2200)/1200)*(1-eio((lt-9200)/800));G.getWorldPosition(gw);
rings.forEach(([rg,ln],i)=>{ln.material.opacity=.22*ro;const a=t*.0005+i*2.09;sats[i].position.set(Math.cos(a)*(2.35+i*.18),Math.sin(a)*(2.35+i*.18),0);sats[i].visible=ro>.02;sats[i].getWorldPosition(v);const behind=v.z<gw.z-.2;v.project(cam);const el=lbl.current[i];if(el){el.style.transform=`translate(${(v.x+1)/2*W+14}px,${(1-v.y)/2*H-12}px)`;el.style.opacity=String(ro*(behind?.35:1))}});
if(txt.current){txt.current.style.opacity=String(eo((lt-400)/1400)*(1-eio((lt-10200)/700)));txt.current.style.transform=`translateY(${(1-eo((lt-400)/1400))*24}px)`}
R.render(sc,cam);raf=requestAnimationFrame(frame)};frame()});return()=>{dead=true;cancelAnimationFrame(raf);R&&R.dispose()}},[]);
return <section onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();ptr.current.x=((e.clientX-r.left)/r.width-.5)*2;ptr.current.y=((e.clientY-r.top)/r.height-.5)*2}} onPointerLeave={()=>{ptr.current.x=0;ptr.current.y=0}} style={{...sec,background:'radial-gradient(ellipse 60% 70% at 72% 50%,#0C2A2E 0%,var(--ink-950) 70%)'}}>
<canvas ref={cv} width={W} height={H} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}></canvas>
{fail&&<img src={MARK()} alt="" style={{position:'absolute',right:160,top:200,width:360}}/>}
{PILLARS.map((p,i)=><span key={p} ref={el=>lbl.current[i]=el} style={{position:'absolute',left:0,top:0,opacity:0,padding:'6px 10px',background:'rgba(7,14,15,.75)',border:'1px solid rgba(68,224,226,.35)',font:'600 13px/1 var(--font-sans)',letterSpacing:'.04em',color:'var(--fg-1)',whiteSpace:'nowrap',pointerEvents:'none'}}>{p}</span>)}
<div ref={txt} style={{position:'absolute',left:96,top:0,bottom:0,width:500,display:'flex',flexDirection:'column',justifyContent:'center',gap:26,opacity:0}}>
<span style={eb}>About us</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:52,lineHeight:1.05,color:'var(--fg-1)',textWrap:'balance'}}>{A_H}</h2>
<p style={{margin:0,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{A_P[0]}</p>
<Ctas/></div>
<button onClick={()=>{t0.current=performance.now();setRk(rk+1)}} style={{...replayBtn,position:'absolute',right:40,bottom:32}}>↻ Replay</button>
</section>;}

/* 2c — Rotating monolith: a lit cube turns through each chapter */
const CW=440,CH=360,AP=CW/2;
function A3Cube(){const t=useT();const [m,ph]=usePtr();const LOOP=14000;const lt=t%LOOP;const seg=Math.floor(lt/3500),p=clamp(((lt%3500)-2600)/900);const rot=-(seg+eback(p))*90-22+m.x*10;const act=Math.round(-(rot+22-m.x*10)/90)%4;const intro=eo(t/1600);
const faces=[...A_C.map(([n,l,ic,txt])=>({n,l,ic,txt})),{brand:true}];
return <section {...ph} style={{...sec,background:'radial-gradient(ellipse 50% 60% at 70% 55%,#0E2A2D 0%,var(--ink-950) 72%)'}}>
<div style={{position:'absolute',left:'70%',top:'50%',width:0,height:0,perspective:1500,transformStyle:'preserve-3d'}}>
<div style={{position:'absolute',left:-300,top:CH/2+70,width:600,height:80,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.28),transparent)',transform:`scaleX(${.8+Math.abs(Math.sin(rot*Math.PI/90))*.25})`}}></div>
<div style={{position:'absolute',left:-CW/2,top:-CH/2,width:CW,height:CH,transformStyle:'preserve-3d',transform:`translateZ(${-AP-(1-intro)*900}px) rotateX(${-7+m.y*-6+Math.sin(t/2400)*2}deg) rotateY(${rot-(1-intro)*120}deg)`}}>
{faces.map((f,i)=>{const ang=((i*90+rot)%360+540)%360-180;const c=Math.cos(ang*Math.PI/180);const shade=clamp(1-c)*.75;
return <div key={i} style={{position:'absolute',inset:0,visibility:c<-.02?'hidden':'visible',transform:`rotateY(${i*90}deg) translateZ(${AP}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',background:f.brand?'var(--teal-400)':'#132022',border:'1px solid '+(f.brand?'var(--teal-300)':'rgba(68,224,226,.45)'),boxSizing:'border-box',padding:36,display:'flex',flexDirection:'column',gap:16,overflow:'hidden'}}>
{f.brand?<><img src={MARK()} alt="" style={{width:170,alignSelf:'center',marginTop:20,filter:'brightness(0)',opacity:.85}}/><span style={{marginTop:'auto',font:'700 30px/1.1 var(--font-display, serif)',color:'#04191A'}}>N’kisi Global Consulting</span><span style={{font:'700 13px/1 var(--font-sans)',letterSpacing:'.14em',textTransform:'uppercase',color:'#04191A'}}>People · Performance · Excellence</span></>:<>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{font:'700 60px/1 var(--font-display, serif)',color:'var(--teal-400)'}}>{f.n}</span><span style={{width:48,height:48,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--accent-subtle)',color:'var(--fg-accent)',clipPath:'var(--clip-chamfer-sm)'}}><Ico n={f.ic} s={22}/></span></div>
<span style={{font:'var(--text-h2)',color:'var(--fg-1)'}}>{f.l}</span><p style={{margin:0,font:'var(--text-body)',fontSize:17,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty'}}>{f.txt}</p></>}
<div style={{position:'absolute',inset:0,background:'linear-gradient(110deg,transparent 35%,rgba(255,255,255,.10) 50%,transparent 65%)',backgroundSize:'300% 100%',backgroundPosition:`${50+ang*1.4}% 0`,pointerEvents:'none'}}></div>
<div style={{position:'absolute',inset:0,background:'#000',opacity:shade,pointerEvents:'none'}}></div></div>})}
</div></div>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:440,display:'flex',flexDirection:'column',justifyContent:'center',gap:26,opacity:intro}}>
<span style={eb}>About us</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.06,color:'var(--fg-1)',textWrap:'balance'}}>{A_H}</h2>
<div style={{display:'flex',gap:8}}>{[0,1,2,3].map(i=><span key={i} style={{height:3,width:i===act?48:20,background:i===act?'var(--teal-400)':'var(--border-1)',transition:'width .5s,background .5s'}}></span>)}</div>
<Ctas/></div>
</section>;}

/* 2d — Title sequence: letterbox opens, the extruded parrot turns into the light */
const LAYERS=26,HL=['We are a leading','consulting firm in India','under startups.'];
const SHARDS=Array.from({length:9},(_,i)=>[i*40,(i%3-1)*120,14+(i%4)*6,i*53]);
function A3Title(){const t0=useT();const [rk,setRk]=React.useState(0);const [m,ph]=usePtr();const LOOP=13000;const lt=(t0+rk)%LOOP;
const bars=eio(lt/1400)*(1-eio((lt-12200)/800));const spin=eo((lt-300)/2600);const ry=(1-spin)*-200+Math.sin(lt/1800)*22*spin+m.x*14;const rx=Math.sin(lt/2600)*6+m.y*-8;const glow=eo((lt-800)/2000);const fade=1-eio((lt-12000)/900);
const line=(i)=>{const e=eo((lt-1900-i*220)/900);return {transform:`translateY(${(1-e)*110}%)`,opacity:e}};
return <section {...ph} style={{...sec}}>
<div style={{position:'absolute',left:380-420,top:380-420,width:840,height:840,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.22),rgba(68,224,226,.06) 55%,transparent)',opacity:glow*fade,transform:`translateX(${Math.sin(lt/2200)*30}px)`}}></div>
<div style={{position:'absolute',left:380,top:380,width:0,height:0,perspective:1200,opacity:fade}}>
<div style={{position:'absolute',left:-190,top:-190,width:380,height:380,transformStyle:'preserve-3d',transform:`translateZ(${(1-spin)*-700}px) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
{Array.from({length:LAYERS},(_,k)=>{const b=k===0?1:.18+.22*(1-k/LAYERS);return <img key={k} src={MARK()} alt={k===0?"N'kisi parrot":''} style={{position:'absolute',inset:0,width:'100%',transform:`translateZ(${-k*2.6}px)`,filter:k===0?'drop-shadow(0 0 30px rgba(68,224,226,.35))':`brightness(${b}) saturate(.8)`}}/>})}
{SHARDS.map(([a,y,s,ph2],i)=>{const ang=a+lt*.02;return <span key={i} style={{position:'absolute',left:190-s/2,top:190-s/2+y,width:s,height:s,background:i%2?'var(--teal-400)':'var(--teal-200)',clipPath:'polygon(50% 0,100% 100%,0 100%)',transform:`rotateY(${ang}deg) translateZ(${250+(i%3)*30}px) rotateX(${ph2+lt*.08}deg)`,opacity:.8*glow}}></span>})}
</div></div>
<div style={{position:'absolute',left:640,top:0,bottom:0,width:560,display:'flex',flexDirection:'column',justifyContent:'center',gap:26,opacity:fade}}>
<span style={{...eb,opacity:eo((lt-1500)/700)}}>About us</span>
<h2 style={{margin:0,font:'var(--text-display)',fontSize:46,lineHeight:1.08,color:'var(--fg-1)',display:'flex',flexDirection:'column',whiteSpace:'nowrap'}}>{HL.map((l,i)=><span key={i} style={{display:'block',overflow:'hidden',paddingBottom:'.06em'}}><span style={{display:'block',...line(i)}}>{l}</span></span>)}</h2>
<p style={{margin:0,font:'var(--text-body-lg)',fontSize:19,lineHeight:1.55,color:'var(--fg-2)',textWrap:'pretty',opacity:eo((lt-3000)/900),filter:`blur(${(1-eo((lt-3000)/900))*8}px)`}}>{A_P[0]}</p>
<div style={{opacity:eo((lt-3600)/800),transform:`translateY(${(1-eo((lt-3600)/800))*16}px)`}}><Ctas/></div></div>
<div style={{position:'absolute',left:0,right:0,top:0,height:H/2,background:'#000',transformOrigin:'top',transform:`scaleY(${1-bars*.86})`,zIndex:4,pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:0,right:0,bottom:0,height:H/2,background:'#000',transformOrigin:'bottom',transform:`scaleY(${1-bars*.86})`,zIndex:4,pointerEvents:'none'}}></div>
<button onClick={()=>setRk(k=>k+LOOP-lt)} style={{...replayBtn,position:'absolute',right:40,bottom:16,zIndex:5,color:'var(--ink-300)'}}>↻ Replay</button>
</section>;}

window.HOME_ABOUT_3D_VARIANTS=[['2a','Camera fly-through',A3Fly,'The camera dollies down a gridded corridor; Who we are · Our approach · Our commitment float past one by one. Cursor steers the camera.'],['2b','Faceted crystal (WebGL)',A3Crystal,'A real 3D low-poly crystal — echoing the mark’s facets — assembles from shards; the three approach pillars orbit it as labelled satellites.'],['2c','Rotating monolith',A3Cube,'A lit 3D cube turns through each chapter with an overshoot snap, moving specular sheen and face shading. Fourth face is the brand.'],['2d','Title sequence',A3Title,'Film-style: letterbox opens, the extruded parrot spins in from depth with orbiting shards, headline lines rise from masks.']];
})();
