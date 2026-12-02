(()=>{
const W=1280,H=720;
const ACADEMIC=[['KPR','19OPd-LgDmKJqsufZilNyQYVcNhRmQO_l'],['Gnanamani College of Technology','1AyIyTmS4SStSku2XB15fxHyjjjyXlhT1'],['Chettinad College of Engineering','16uLfmf3mFBW6wMbSxcNpmrezeUYFvFxe'],['National College','1_q7acW6-_5SW08fKky8ZV95CZcCA5sPt'],['Nandha','1EojqJqDEWu42kZIrL44r5JLgabg6o1lW'],['Annapoorana','1oGMmnBuXsurJqFo3Rp9jXzoU7XETq_3q'],['Sri Shanmugha Institutions','1lVCJhIGNc5GNrGNMPz59iMf8DLiOYuZN'],['New Horizon','1V7A_uaRxjTtNe31Yr9h6ledNJpLfFceH'],['Mahendra','1f1v89cQtVfovnGHYTDvTBLzTGVVyQBVL'],['VCET','1pEsUNNDLAoll-apx-H4NYtjLYEZVGHpC'],['VET IAS','1WjprlxveoYOYihgUx4x9yBJu6qG2i9dp'],['Kongu Arts','1miqpj8H1Gu_JOguDU3gcu4UQpuFkGy37'],['Kongu Engineering','1bWiztK4UnnY9Xz9mxGeXhCMRH700AWnE'],['St Francis','102q9aoo72dFSo39R3EagVOIXLy-0VpCg'],['Gnanam','14tF9LEvScjpSGg8_gis6X6_C3Tc7zhah'],['Muthayammal','1LTjQF6H3anQbtybTqOJxyMfRBDoKrgPL'],['KIOT','1-jwTGTrpR0g669H53DSgoJW980xWKdDv'],['Sri Krishna Institutions','1Wpl2FIUztqn5uIWK4FkL-MamksUGVKLP'],['Sona','1JiBPD5_v4gN6rT1Mbh8mQCq48yF7LlSm'],['One School','1TcxfvwbBWREAZVM0ttBSAl4L7F_Es8-v'],['Saveetha','125hDZvHflK10Wy5u5axeP97y7sEktvZB'],['SRM','1KBIwapzRmHbLyBw619yZzoDgaH-WM2UC'],['Christ','13g2bN7TiSvtRPFCSLiGBH-d7PRUQTq1o'],['Vivekanandha','1VLMiZaPp9ki533A3IFygI0tJZw4OABiN']];
const N=ACADEMIC.length;
window.NK_ACADEMIC=ACADEMIC;
const src=id=>'https://drive.google.com/thumbnail?id='+id+'&sz=w400';
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const h2={margin:0,font:'var(--text-display)',fontSize:52,lineHeight:1.05,color:'var(--fg-1)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const eo=x=>1-Math.pow(1-clamp(x),3);
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function useClock(){const t=useT();const c=React.useRef({v:0,last:0,hold:false,spd:1});const q=c.current;const dt=Math.min(80,t-q.last);q.last=t;q.spd+=((q.hold?0:1)-q.spd)*.06;q.v+=dt*q.spd;return [q.v,t,v=>{q.hold=v}];}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.06;q.y+=(q.ty-q.y)*.06;return [q,{onPointerMove:on,onPointerLeave:off}];}
const Tile=({n,id,w=150,h=96,style})=><div title={n} style={{width:w,height:h,boxSizing:'border-box',padding:'12px 16px',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',clipPath:'var(--clip-chamfer-sm)',...style}}><img src={src(id)} alt={n} decoding="async" referrerPolicy="no-referrer" draggable="false" style={{maxWidth:'100%',maxHeight:'100%',objectFit:'contain',display:'block'}}/></div>;
const Count=({o=1})=><div style={{display:'flex',alignItems:'baseline',gap:12,opacity:o}}><span style={{font:'var(--text-display)',fontSize:60,lineHeight:1,color:'var(--fg-accent)'}}>{N}+</span><span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',textTransform:'uppercase'}}>Academic partners</span></div>;

/* 7a - Orbit: logos ride three tilted 3D rings around the 24+ core */
const RINGS=[[0,8,180,.006],[8,16,260,-.0045],[16,24,340,.0035]];
function C7Orbit(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1800);
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'radial-gradient(ellipse 45% 55% at 66% 50%,#0D2629,var(--ink-950) 70%)'}}>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:360,display:'flex',flexDirection:'column',justifyContent:'center',gap:20,zIndex:5}}><span style={eb}>Trusted by institutions</span><h2 style={h2}>Our academic collaborators</h2><p style={{margin:0,color:'var(--fg-2)',fontSize:17,lineHeight:1.6}}>Colleges and universities that partner with N’kisi for leadership and experiential learning.</p></div>
<div style={{position:'absolute',left:870,top:360,width:0,height:0,perspective:1400}}>
<div style={{position:'absolute',transformStyle:'preserve-3d',transform:`rotateX(${64+m.y*-8}deg) rotateZ(${m.x*8}deg) scale(${.7+intro*.3})`}}>
{RINGS.map(([a,b,R,sp],ri)=><React.Fragment key={ri}><div style={{position:'absolute',left:-R,top:-R,width:R*2,height:R*2,borderRadius:'50%',border:'1px solid rgba(68,224,226,'+(.35-ri*.08)+')',opacity:intro}}></div>
{ACADEMIC.slice(a,b).map(([n,id],i)=>{const ang=v*sp+i/(b-a)*Math.PI*2+ri;const x=Math.cos(ang)*R,y=Math.sin(ang)*R;const front=(Math.sin(ang)+1)/2;
return <div key={id} style={{position:'absolute',left:x-55,top:y-36,transformStyle:'preserve-3d',transform:`rotateX(${-64-m.y*-8}deg)`,opacity:intro*(.4+front*.6),zIndex:Math.round(front*100)}}><Tile n={n} id={id} w={110} h={72} style={{boxShadow:'0 10px 30px rgba(0,0,0,.4)'}}/></div>})}</React.Fragment>)}
</div>
<div style={{position:'absolute',left:-90,top:-60,width:180,display:'flex',flexDirection:'column',alignItems:'center',gap:4,textAlign:'center',zIndex:60,opacity:intro}}><span style={{font:'var(--text-display)',fontSize:72,lineHeight:1,color:'var(--fg-accent)',textShadow:'0 0 40px rgba(68,224,226,.4)'}}>{N}+</span><span style={{font:'var(--text-label)',color:'var(--fg-2)',letterSpacing:'.12em'}}>PARTNERS</span></div>
</div></section>;}

/* 7b - Drum: a 3D cylinder of logo tiles turns continuously; two counter-rotating bands */
function C7Drum(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1600);const per=12,R=520,TW=200,TH=120;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:1100}}>
<div style={{position:'absolute',left:0,right:0,top:64,display:'flex',flexDirection:'column',alignItems:'center',gap:14,textAlign:'center',zIndex:5}}><span style={eb}>Trusted by institutions</span><h2 style={h2}>Our academic collaborators</h2></div>
{[0,1].map(row=><div key={row} style={{position:'absolute',left:'50%',top:row?500:350,width:0,height:0,transformStyle:'preserve-3d',transform:`translateZ(${-R}px) rotateX(${-6+m.y*-6}deg) rotateY(${(row?-1:1)*v*.008+m.x*12+(1-intro)*-90}deg)`}}>
{ACADEMIC.slice(row*per,row*per+per).map(([n,id],i)=>{const a=i*360/per;return <div key={id} style={{position:'absolute',left:-TW/2,top:-TH/2,transform:`rotateY(${a}deg) translateZ(${R}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',opacity:intro}}><Tile n={n} id={id} w={TW} h={TH}/></div>})}
</div>)}
<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,var(--ink-950),transparent 22%,transparent 78%,var(--ink-950))',pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:0,right:0,bottom:40,display:'flex',justifyContent:'center'}}><Count o={intro}/></div>
</section>;}

/* 7c - Flip mosaic (GSAP): a 6×3 grid deals in from the centre, then flips in waves to show the next set */
function C7Flip(){const root=React.useRef();const COLS=6,ROWS=3,CELLS=COLS*ROWS;
React.useEffect(()=>{const g=window.gsap;if(!g)return;const el=root.current;const ctx=g.context(()=>{
const cards=[...el.querySelectorAll('[data-card]')];
g.set(cards,{transformPerspective:900,rotationY:0,opacity:0,y:40,scale:.8});g.set(el.querySelectorAll('[data-rise]'),{y:24,opacity:0});
g.timeline().to(el.querySelectorAll('[data-rise]'),{y:0,opacity:1,duration:.8,stagger:.12,ease:'power3.out'}).to(cards,{opacity:1,y:0,scale:1,duration:.9,ease:'back.out(1.6)',stagger:{each:.05,grid:[ROWS,COLS],from:'center'}},.2);
let k=0;const flip=()=>{k=1-k;g.to(cards,{rotationY:k?180:0,duration:1.1,ease:'power3.inOut',stagger:{each:.06,grid:[ROWS,COLS],from:k?'start':'end'}})};
const id=setInterval(flip,4200);el.__stop=()=>clearInterval(id);
},el);return()=>{el.__stop&&el.__stop();ctx.revert()}},[]);
const face={position:'absolute',inset:0,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'};
return <section ref={root} style={{...sec,background:'radial-gradient(ellipse 60% 60% at 50% 60%,#0D2629,var(--ink-950) 70%)'}}>
<div style={{position:'absolute',left:96,right:96,top:64,display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:24}}><div style={{display:'flex',flexDirection:'column',gap:12}}><span data-rise="1" style={eb}>Trusted by institutions</span><h2 data-rise="1" style={h2}>Our academic collaborators</h2></div><div data-rise="1"><Count/></div></div>
<div style={{position:'absolute',left:96,right:96,top:250,display:'grid',gridTemplateColumns:`repeat(${COLS},minmax(0,1fr))`,gap:14}}>
{Array.from({length:CELLS},(_,i)=>{const A=ACADEMIC[i%N],B=ACADEMIC[(i+CELLS)%N];return <div key={i} data-card="1" style={{position:'relative',height:128,transformStyle:'preserve-3d'}}>
<div style={face}><Tile n={A[0]} id={A[1]} w="100%" h="100%"/></div>
<div style={{...face,transform:'rotateY(180deg)'}}><Tile n={B[0]} id={B[1]} w="100%" h="100%"/></div></div>})}
</div></section>;}

/* 7d - Runway: logo belts glide across a tilted 3D floor plane, crossing each other */
function C7Runway(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1500);const TW=210,GAP=24,belt=(TW+GAP)*12;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:900,perspectiveOrigin:'50% 0%'}}>
<div style={{position:'absolute',left:96,top:64,display:'flex',flexDirection:'column',gap:14,zIndex:5}}><span style={eb}>Trusted by institutions</span><h2 style={h2}>Our academic collaborators</h2><Count o={intro}/></div>
<div style={{position:'absolute',left:-300,right:-300,top:320,height:600,transformStyle:'preserve-3d',transformOrigin:'50% 0',transform:`rotateX(${52+m.y*-5}deg) rotateZ(${-8+m.x*4}deg) translateY(${(1-intro)*200}px)`,opacity:intro}}>
<div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(68,224,226,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.12) 1px,transparent 1px)',backgroundSize:'80px 80px',backgroundPosition:`${(v*.05)%80}px 0`}}></div>
{[0,1,2].map(r=>{const list=ACADEMIC.slice(r*8,r*8+8).concat(ACADEMIC.slice(((r+1)%3)*8,((r+1)%3)*8+4));const dir=r===1?1:-1;const off=((v*.06*(1+r*.15)*dir)%belt+belt)%belt;
return <div key={r} style={{position:'absolute',left:0,top:40+r*170,display:'flex',gap:GAP,transform:`translateX(${-off}px) translateZ(${r*4}px)`}}>{[0,1,2].map(k=>list.map(([n,id])=><Tile key={id+k} n={n} id={id} w={TW} h={130} style={{boxShadow:'0 30px 40px rgba(0,0,0,.45)'}}/>))}</div>})}
</div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,transparent 40%,var(--ink-950) 100%),linear-gradient(90deg,var(--ink-950),transparent 12%,transparent 88%,var(--ink-950))',pointerEvents:'none'}}></div>
</section>;}

window.CLIENTS_VARIANTS=[['7a','Orbit',C7Orbit,'Logos ride three tilted 3D rings around a glowing “24+” core; front tiles brighten, rear ones dim. Hover eases it to a stop; cursor tilts the rings.'],['7b','Drum',C7Drum,'Two counter-rotating 3D cylinders of logo tiles turn continuously under the heading, fading at the edges. Hover slows to a stop.'],['7c','Flip mosaic · GSAP',C7Flip,'A 6×3 grid deals in from the centre with a GSAP grid stagger, then flips in waves every few seconds to reveal the next set of logos.'],['7d','Runway',C7Runway,'Logo belts glide across a tilted 3D floor with a moving grid, rows crossing in opposite directions. Hover eases to a stop.']];
})();
