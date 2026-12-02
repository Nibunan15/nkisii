(()=>{
const W=1280,H=620;
const L1='Bringing the best version of',L2='the organization & individuals';
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.08;q.y+=(q.ty-q.y)*.08;return [q,{onPointerMove:on,onPointerLeave:off}];}
function useLoop(LOOP){const t=useT();const [rk,setRk]=React.useState(0);const lt=(t+rk)%LOOP;return [lt,t,()=>setRk(k=>k+LOOP-lt)];}
const Replay=({on})=><button onClick={on} style={{all:'unset',cursor:'pointer',position:'absolute',right:32,bottom:24,zIndex:9,font:'var(--text-label)',color:'var(--fg-3)'}}>↻ Replay</button>;
const Next=({o})=><div style={{position:'absolute',left:0,right:0,bottom:56,display:'flex',justifyContent:'center',alignItems:'center',gap:14,opacity:o,transform:`translateY(${(1-o)*14}px)`}}><span style={{width:40,height:1,background:'var(--teal-400)'}}></span><span style={{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'}}>Our Services</span><span style={{width:40,height:1,background:'var(--teal-400)'}}></span></div>;
const KEY=w=>w==='best'||w==='version';

/* 1a - Hyperspace: words fly out of deep space and lock into the line */
const WORDS=[...L1.split(' ').map(w=>[w,0]),...L2.split(' ').map(w=>[w,1])];
const STREAKS=Array.from({length:70},(_,i)=>[(rnd(i,1)-.5)*2400,(rnd(i,2)-.5)*1400,rnd(i,3)*3000,60+rnd(i,4)*180]);
function T1Hyper(){const [lt,t,replay]=useLoop(11000);const [m,ph]=usePtr();const speed=1-eo((lt-500)/3200);const travel=lt*1.6+ (1-eo(lt/3500))*lt*2.4;const out=eio((lt-9800)/1000);const hl=eo((lt-3600)/800);
const row=(r)=>WORDS.map((w,i)=>[w,i]).filter(([w])=>w[1]===r).map(([[w],i])=>{const e=eo((lt-300-i*190)/1400);const k=KEY(w);const dx=(rnd(i,5)-.5)*900,dy=(rnd(i,6)-.5)*500;
return <span key={i} style={{display:'inline-block',position:'relative',transform:`translate3d(${dx*(1-e)}px,${dy*(1-e)}px,${-2600*(1-e)+out*-500}px) rotateY(${(1-e)*(rnd(i,7)-.5)*80}deg)`,opacity:clamp(e*1.6)*(1-out),filter:`blur(${(1-e)*10}px)`,color:k?'var(--teal-400)':'var(--fg-1)',textShadow:k?`0 0 ${40*hl}px rgba(68,224,226,.55)`:'none'}}>{w}{k&&<span style={{position:'absolute',left:0,right:w==='best'?'-.28em':0,bottom:'.02em',height:4,background:'var(--teal-400)',transformOrigin:'left',transform:`scaleX(${eo((lt-3700-(w==='version'?250:0))/600)})`}}></span>}</span>});
return <section {...ph} style={{...sec,perspective:900}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d'}}>{STREAKS.map(([x,y,zb,l],i)=>{const z=((zb+travel)%3000)-2600;const o=clamp((z+2600)/600)*clamp((500-z)/300);return <span key={i} style={{position:'absolute',left:'50%',top:'50%',width:2,height:2+speed*l,background:'linear-gradient(#8CEDED,transparent)',transform:`translate3d(${x}px,${y}px,${z}px) rotateX(90deg)`,opacity:o*(.25+speed*.75)}}></span>})}</div>
<div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 50% 45% at 50% 48%,rgba(68,224,226,.10),transparent 70%)',opacity:hl}}></div>
<div style={{position:'absolute',left:0,right:0,top:150,display:'flex',flexDirection:'column',alignItems:'center',gap:6,transformStyle:'preserve-3d',transform:`rotateX(${m.y*-6}deg) rotateY(${m.x*8}deg)`,font:'700 76px/1.1 var(--font-display, serif)',letterSpacing:'-.02em'}}>
<div style={{display:'flex',gap:'.26em',transformStyle:'preserve-3d'}}>{row(0)}</div><div style={{display:'flex',gap:'.26em',transformStyle:'preserve-3d'}}>{row(1)}</div></div>
<Next o={eo((lt-4400)/800)*(1-out)}/><Replay on={replay}/></section>;}

/* 1b - Convergence: organization and individuals swing in from two sides and meet */
const P2=Array.from({length:80},(_,i)=>[i%2?1:-1,rnd(i,1),rnd(i,2),rnd(i,3)]);
function T1Converge(){const [lt,t,replay]=useLoop(11000);const [m,ph]=usePtr();const out=eio((lt-9800)/1000);
const l1=L1.split('');const a=eo((lt-1700)/1500),b=eo((lt-1900)/1500),amp=eo((lt-3100)/900);const burst=clamp((lt-3300)/1400);
return <section {...ph} style={{...sec,perspective:1100}}>
<div style={{position:'absolute',left:-200,top:120,width:700,height:500,background:'radial-gradient(closest-side,rgba(68,224,226,.14),transparent)',transform:`translateX(${a*300}px)`,opacity:1-out}}></div>
<div style={{position:'absolute',right:-200,top:120,width:700,height:500,background:'radial-gradient(closest-side,rgba(105,231,231,.12),transparent)',transform:`translateX(${-b*300}px)`,opacity:1-out}}></div>
{P2.map(([sd,r1,r2,r3],i)=>{const e=eio((lt-1500-r3*900)/1500);const sx=sd*(700+r1*300),sy=(r2-.5)*500;const bx=Math.cos(i)*(160+r1*260)*burst,by=Math.sin(i)*(60+r2*120)*burst;return <span key={i} style={{position:'absolute',left:640,top:340,width:3,height:3,background:'#8CEDED',transform:`translate(${sx*(1-e)+bx}px,${sy*(1-e)+by}px)`,opacity:(e>0?1:0)*(1-burst*.9)*(1-out)}}></span>})}
<div style={{position:'absolute',left:0,right:0,top:150,display:'flex',justifyContent:'center',font:'500 40px/1.2 var(--font-display, serif)',color:'var(--fg-2)',opacity:1-out}}>{l1.map((c,i)=>{const e=eo((lt-200-i*35)/700);const k=i>=13&&i<=24;return <span key={i} style={{display:'inline-block',whiteSpace:'pre',transformOrigin:'50% 100%',transform:`perspective(500px) rotateX(${(1-e)*-90}deg) translateY(${(1-e)*20}px)`,opacity:e,color:k?'var(--teal-400)':undefined,fontWeight:k?700:500}}>{c}</span>})}</div>
<div style={{position:'absolute',left:0,right:0,top:250,display:'flex',justifyContent:'center',alignItems:'center',gap:28,transformStyle:'preserve-3d',transform:`rotateY(${m.x*10}deg) rotateX(${m.y*-6}deg) translateZ(${out*-400}px)`,opacity:1-out,font:'700 80px/1 var(--font-display, serif)',letterSpacing:'-.02em',color:'var(--fg-1)'}}>
<span style={{display:'inline-block',transformOrigin:'right center',transform:`translateX(${(1-a)*-520}px) translateZ(${(1-a)*-400}px) rotateY(${(1-a)*75}deg)`,opacity:a}}>the organization</span>
<span style={{display:'inline-block',color:'var(--teal-400)',fontSize:96,transform:`scale(${amp}) rotateY(${(1-amp)*360}deg)`,textShadow:`0 0 ${50*amp}px rgba(68,224,226,.6)`}}>&amp;</span>
<span style={{display:'inline-block',transformOrigin:'left center',transform:`translateX(${(1-b)*520}px) translateZ(${(1-b)*-400}px) rotateY(${(1-b)*-75}deg)`,opacity:b}}>individuals</span></div>
<div style={{position:'absolute',left:'50%',top:390,width:720,marginLeft:-360,height:1,background:'linear-gradient(90deg,transparent,var(--teal-400),transparent)',transform:`scaleX(${eo((lt-3400)/900)})`,opacity:1-out}}></div>
<Next o={eo((lt-4200)/800)*(1-out)}/><Replay on={replay}/></section>;}

/* 1c - Extruded monument: "BEST VERSION" as solid 3D type under a moving spotlight */
const LAY=16;
function T1Extrude(){const [lt,t,replay]=useLoop(12000);const [m,ph]=usePtr();const out=eio((lt-10800)/1000);const e=eo((lt-400)/2400);const ry=(1-e)*-55+Math.sin(lt/2200)*9*e+m.x*14;const rx=(1-e)*60+Math.sin(lt/3100)*4*e+m.y*-8;const sw=((lt-2400)%4200)/4200;const top=eo((lt-1600)/800),bot=eo((lt-2600)/900);
const word={font:'800 150px/1 var(--font-display, serif)',letterSpacing:'-.03em',textTransform:'uppercase',whiteSpace:'nowrap'};
return <section {...ph} style={sec}>
<div style={{position:'absolute',left:640-450,top:-160,width:900,height:800,background:'conic-gradient(from 160deg at 50% 0%,transparent 0deg,rgba(140,237,237,.12) 18deg,rgba(140,237,237,.16) 20deg,rgba(140,237,237,.12) 22deg,transparent 40deg)',opacity:e*(1-out),transform:`translateX(${Math.sin(lt/1800)*60}px)`}}></div>
<div style={{position:'absolute',left:340,top:470,width:600,height:60,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.28),transparent)',opacity:e*(1-out)}}></div>
<div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',font:'500 34px var(--font-display, serif)',color:'var(--fg-2)',opacity:top*(1-out),transform:`translateY(${(1-top)*-20}px)`,letterSpacing:'.02em'}}>Bringing the</div>
<div style={{position:'absolute',left:'50%',top:170,width:0,height:0,perspective:1300,opacity:clamp(e*2)*(1-out)}}>
<div style={{position:'absolute',left:-600,width:1200,height:300,transformStyle:'preserve-3d',transform:`translateZ(${(1-e)*-900-out*300}px) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
{['Best','Version'].map((w,row)=><div key={w} style={{position:'absolute',left:0,right:0,top:row*140,height:150,transformStyle:'preserve-3d'}}>
{Array.from({length:LAY},(_,k)=><div key={k} style={{...word,position:'absolute',left:0,right:0,textAlign:'center',transform:`translateZ(${-k*2.4}px)`,color:k===0?'transparent':`rgb(${8+k*2},${50+(LAY-k)*4},${56+(LAY-k)*4})`,...(k===0?{backgroundImage:`linear-gradient(105deg,#EAFCFC 0%,#EAFCFC ${sw*140-30}%,#44E0E2 ${sw*140-10}%,#EAFCFC ${sw*140+10}%,#BAF4F4 100%)`,WebkitBackgroundClip:'text',backgroundClip:'text'}:{})}}>{w}</div>)}</div>)}
</div></div>
<div style={{position:'absolute',left:0,right:0,top:470,textAlign:'center',font:'600 36px var(--font-display, serif)',color:'var(--fg-1)',opacity:bot*(1-out),transform:`translateY(${(1-bot)*20}px)`}}>of the organization <span style={{color:'var(--teal-400)'}}>&amp;</span> individuals</div>
<Next o={eo((lt-3400)/800)*(1-out)}/><Replay on={replay}/></section>;}

/* 1d - Split-flap board: characters flap and settle, reflected on a glossy floor */
const CH='ABCDEFGHIJKLMNOPRSTUVWXYZ&';
const R1=L1.toUpperCase(),R2=L2.toUpperCase();
function Board({lt,refl}){return <div style={{display:'flex',flexDirection:'column',gap:10,alignItems:'center'}}>{[R1,R2].map((row,r)=><div key={r} style={{display:'flex',gap:4}}>{row.split('').map((c,i)=>{const settle=500+r*700+i*55+rnd(i+r*40,1)*500;const done=lt>settle;const sp=c===' ';const k=r===0&&i>=13&&i<=24&&!sp;const ph=(lt%90)/90;const ch=done?c:(sp&&lt>settle-300?' ':CH[Math.floor(rnd(i+r*40,Math.floor(lt/90))*CH.length)]);
const land=done?clamp((lt-settle)/260):0;const rot=done?(1-eo(land))*-80:-ph*80;
return <div key={i} style={{position:'relative',width:34,height:52,perspective:300}}><div style={{position:'absolute',inset:0,background:sp&&done?'transparent':(k&&done?'var(--teal-400)':'#132022'),border:sp&&done?'none':'1px solid #1E3236',display:'flex',alignItems:'center',justifyContent:'center',font:'700 30px/1 var(--font-mono)',color:k&&done?'#04191A':'var(--fg-1)',transformOrigin:'50% 50%',transform:`rotateX(${rot}deg)`,opacity:lt<200+r*500?0:1}}>{ch}<span style={{position:'absolute',left:0,right:0,top:'50%',height:1,background:'rgba(0,0,0,.55)'}}></span></div></div>})}</div>)}</div>;}
function T1Flap(){const [lt,t,replay]=useLoop(12000);const [m,ph]=usePtr();const out=eio((lt-10900)/900);const cam=eo(lt/3000);
return <section {...ph} style={{...sec,perspective:1200,perspectiveOrigin:'50% 30%'}}>
<div style={{position:'absolute',left:0,right:0,top:120,transformStyle:'preserve-3d',transform:`translateZ(${(1-cam)*-500+out*-300}px) rotateX(${14-cam*8+m.y*-5}deg) rotateY(${m.x*9}deg)`,opacity:1-out}}>
<Board lt={lt}/>
<div style={{marginTop:14,transform:'scaleY(-1)',opacity:.22,WebkitMaskImage:'linear-gradient(to top,#000,transparent 70%)',maskImage:'linear-gradient(to top,#000,transparent 70%)',filter:'blur(1.5px)'}}><Board lt={lt} refl/></div></div>
<div style={{position:'absolute',left:0,right:0,top:270,height:1,background:'linear-gradient(90deg,transparent,rgba(68,224,226,.35),transparent)',opacity:cam*(1-out)}}></div>
<Next o={eo((lt-3800)/800)*(1-out)}/><Replay on={replay}/></section>;}

function MonumentBand({top='Bringing the',words=['Best','Version'],bottom,eyebrow}){const ref=React.useRef();const [w,setW]=React.useState(1200);const [start,setStart]=React.useState(null);const t=useT();const [m,ph]=usePtr();
React.useLayoutEffect(()=>{const el=ref.current;const ro=new ResizeObserver(()=>setW(el.clientWidth));ro.observe(el);setW(el.clientWidth);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){setStart(st=>st==null?performance.now():st)}},{threshold:.35});io.observe(el);return()=>{ro.disconnect();io.disconnect()}},[]);
const lt=start==null?0:Math.max(0,performance.now()-start);const e=eo((lt-200)/2400);const ry=(1-e)*-55+Math.sin(lt/2200)*7*e+m.x*12;const rx=(1-e)*60+Math.sin(lt/3100)*3*e+m.y*-7;const sw=((lt-2200)%4800)/4800;const tp=eo((lt-1400)/800),bot=eo((lt-2400)/900);
const s=Math.min(1,w/1200);const word={font:'800 150px/1 var(--font-display, serif)',letterSpacing:'-.03em',textTransform:'uppercase',whiteSpace:'nowrap'};
return <div ref={ref} {...ph} style={{gridColumn:'1 / -1',position:'relative',display:'flex',flexDirection:'column',alignItems:'center',gap:8*s+4,padding:'8px 0 24px',marginBottom:24}}>
<div style={{position:'absolute',left:'50%',top:-112,width:Math.min(900,w),marginLeft:-Math.min(900,w)/2,height:'calc(100% + 112px)',background:'conic-gradient(from 160deg at 50% 0%,transparent 0deg,rgba(140,237,237,.10) 18deg,rgba(140,237,237,.14) 20deg,rgba(140,237,237,.10) 22deg,transparent 40deg)',opacity:e,transform:`translateX(${Math.sin(lt/1800)*50*s}px)`,pointerEvents:'none'}}></div>
<span style={{position:'relative',...(eyebrow?{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'}:{font:'500 clamp(18px,2.6vw,34px)/1.2 var(--font-display, serif)',color:'var(--fg-2)',letterSpacing:'.02em'}),opacity:tp,transform:`translateY(${(1-tp)*-16}px)`}}>{top}</span>
<div style={{position:'relative',width:'100%',height:290*s}}>
<div style={{position:'absolute',left:'50%',top:150*s,width:600*s*2,marginLeft:-600*s,height:80*s,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.22),transparent)',transform:'translateY(110%)',opacity:e}}></div>
<div style={{position:'absolute',left:'50%',top:0,width:1200,height:290,marginLeft:-600,transform:`scale(${s})`,transformOrigin:'top center',perspective:1300,opacity:clamp(e*2)}}>
<div style={{position:'absolute',inset:0,transformStyle:'preserve-3d',transform:`translateZ(${(1-e)*-900}px) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
{words.map((wd,row)=><div key={wd} style={{position:'absolute',left:0,right:0,top:row*140,height:150,transformStyle:'preserve-3d'}}>
{Array.from({length:LAY},(_,k)=><div key={k} aria-hidden={k>0?'true':undefined} style={{...word,position:'absolute',left:0,right:0,textAlign:'center',transform:`translateZ(${-k*2.4}px)`,color:k===0?'transparent':`rgb(${8+k*2},${50+(LAY-k)*4},${56+(LAY-k)*4})`,...(k===0?{backgroundImage:`linear-gradient(105deg,#EAFCFC 0%,#EAFCFC ${sw*140-30}%,#44E0E2 ${sw*140-10}%,#EAFCFC ${sw*140+10}%,#BAF4F4 100%)`,WebkitBackgroundClip:'text',backgroundClip:'text'}:{})}}>{wd}</div>)}</div>)}
</div></div></div>
{bottom!==null&&<span style={{position:'relative',font:'600 clamp(18px,2.8vw,36px)/1.25 var(--font-display, serif)',color:'var(--fg-1)',textAlign:'center',textWrap:'balance',maxWidth:900,opacity:bot,transform:`translateY(${(1-bot)*16}px)`}}>{bottom||<>of the organization <span style={{color:'var(--teal-400)'}}>&amp;</span> individuals</>}</span>}
</div>;}
window.MonumentBand=MonumentBand;window.TaglineMonument=MonumentBand;
window.TAGLINE_VARIANTS=[['1a','Hyperspace',T1Hyper,'Light streaks rush past as each word flies out of deep space and locks into place; “best version” ignites in teal with an underline wipe.'],['1b','Convergence',T1Converge,'“the organization” and “individuals” swing in from opposite sides in 3D and meet at a spinning “&” - particles from both sides collide into one.'],['1c','Extruded monument',T1Extrude,'“BEST VERSION” as solid extruded 3D type that turns under a spotlight cone with a moving chrome glint; the rest of the line frames it.'],['1d','Split-flap board',T1Flap,'A departures-board: every character flaps through letters and settles, “best version” lands on teal tiles, reflected on a glossy floor.']];
})();
