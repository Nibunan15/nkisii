(()=>{
const A=window.NK_ACADEMIC,N=A.length,W=1280,H=720;
const src=id=>'https://drive.google.com/thumbnail?id='+id+'&sz=w400';
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const h2={margin:0,font:'var(--text-display)',fontSize:52,lineHeight:1.05,color:'var(--fg-1)'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));const eo=x=>1-Math.pow(1-clamp(x),3);
function useT(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,to,dead=false;const t0=performance.now();const step=()=>{if(dead)return;setT(performance.now()-t0);let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);step()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);step()}},60)};step();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return t;}
function useClock(){const t=useT();const c=React.useRef({v:0,last:0,hold:false,spd:1});const q=c.current;const dt=Math.min(80,t-q.last);q.last=t;q.spd+=((q.hold?.15:1)-q.spd)*.05;q.v+=dt*q.spd;return [q.v,t,v=>{q.hold=v}];}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const on=e=>{const r=e.currentTarget.getBoundingClientRect();p.current.tx=((e.clientX-r.left)/r.width-.5)*2;p.current.ty=((e.clientY-r.top)/r.height-.5)*2};const off=()=>{p.current.tx=0;p.current.ty=0};const q=p.current;q.x+=(q.tx-q.x)*.06;q.y+=(q.ty-q.y)*.06;return [q,{onPointerMove:on,onPointerLeave:off}];}
const Face=({n,id,style})=><div title={n} style={{position:'absolute',inset:0,boxSizing:'border-box',padding:'10px 12px',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',...style}}><img src={src(id)} alt={n} decoding="async" referrerPolicy="no-referrer" draggable="false" style={{maxWidth:'100%',maxHeight:'100%',objectFit:'contain',display:'block'}}/></div>;
const Copy=({o=1,center})=><div style={{display:'flex',flexDirection:'column',gap:16,alignItems:center?'center':'flex-start',textAlign:center?'center':'left',opacity:o}}><span style={eb}>Trusted by institutions</span><h2 style={h2}>Our academic collaborators</h2><div style={{display:'flex',alignItems:'baseline',gap:12}}><span style={{font:'var(--text-display)',fontSize:56,lineHeight:1,color:'var(--fg-accent)'}}>{N}+</span><span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',textTransform:'uppercase'}}>Academic partners</span></div></div>;

/* 8a — Globe: logos mapped onto a rotating 3D sphere (Fibonacci layout) */
const SPH=A.map((_,i)=>{const y=1-(i+.5)/N*2,r=Math.sqrt(1-y*y),th=i*2.39996;return [Math.cos(th)*r,y,Math.sin(th)*r]});
function C8Globe(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1800);const R=250*(.6+intro*.4);const ry=v*.012+m.x*25,rx=-12+m.y*-18;
const cy=Math.cos(ry*Math.PI/180),sy=Math.sin(ry*Math.PI/180),cx=Math.cos(rx*Math.PI/180),sx=Math.sin(rx*Math.PI/180);
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'radial-gradient(circle 380px at 860px 360px,#0F2E31,var(--ink-950) 75%)'}}>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:380,display:'flex',alignItems:'center'}}><Copy o={intro}/></div>
<div style={{position:'absolute',left:860-R,top:360-R,width:R*2,height:R*2,borderRadius:'50%',border:'1px solid rgba(68,224,226,.25)',boxShadow:'inset 0 0 80px rgba(68,224,226,.12),0 0 80px rgba(68,224,226,.08)',opacity:intro}}></div>
{SPH.map(([x,y,z],i)=>{const x1=x*cy+z*sy,z1=-x*sy+z*cy;const y2=y*cx-z1*sx,z2=y*sx+z1*cx;const s=.55+(z2+1)*.35;const lon=Math.atan2(x1,z2)*180/Math.PI,lat=Math.asin(clamp(y2,-1,1))*180/Math.PI;
return <div key={i} style={{position:'absolute',left:860+x1*R-60,top:360-y2*R-40,width:120,height:80,transform:`scale(${s}) perspective(600px) rotateY(${lon*.6}deg) rotateX(${lat*.6}deg)`,opacity:intro*clamp(.25+(z2+1)*.5),zIndex:Math.round((z2+1)*100),filter:z2<0?`blur(${-z2*2}px)`:'none',boxShadow:'0 10px 24px rgba(0,0,0,.4)'}}><Face n={A[i][0]} id={A[i][1]}/></div>})}
</section>;}

/* 8b — Twisting tower: a stack of 3D cubes, each wearing logos, turning in a helix */
const LV=6,CS=150;
function C8Tower(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=t/1;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:1300}}>
<div style={{position:'absolute',left:96,top:0,bottom:0,width:380,display:'flex',alignItems:'center'}}><Copy o={eo(t/1200)}/></div>
<div style={{position:'absolute',left:860,top:360,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${-14+m.y*-8}deg) rotateY(${m.x*20}deg)`}}>
{Array.from({length:LV},(_,l)=>{const e=eo((intro-l*140)/1100);const ry=v*.03+l*22+Math.sin(v*.0012+l*.6)*20;const y=(l-(LV-1)/2)*(CS*.62);
return <div key={l} style={{position:'absolute',left:-CS/2,top:-CS*.3+y,width:CS,height:CS*.6,transformStyle:'preserve-3d',transform:`translateY(${(1-e)*-500}px) rotateY(${ry}deg)`,opacity:e}}>
{[0,1,2,3].map(f=>{const it=A[(l*4+f)%N];return <div key={f} style={{position:'absolute',inset:0,transform:`rotateY(${f*90}deg) translateZ(${CS/2}px)`,border:'1px solid rgba(68,224,226,.35)'}}><Face n={it[0]} id={it[1]}/><div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(0,0,0,.22),transparent 40%,rgba(255,255,255,.08) 60%,rgba(0,0,0,.18))',pointerEvents:'none'}}></div></div>})}
<div style={{position:'absolute',left:0,top:0,width:CS,height:CS,transform:`rotateX(90deg) translateZ(${CS*.3}px) translateY(${-CS*.2}px)`,background:'#0E3B40'}}></div>
</div>})}
<div style={{position:'absolute',left:-220,top:LV*CS*.31+10,width:440,height:80,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.25),transparent)',transform:'rotateX(90deg)'}}></div>
</div></section>;}

/* 8c — Tunnel: the camera flies forward through rings of logo tiles */
const RN=8,PER=6,GAPZ=520;
function C8Tunnel(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1600);const cam=v*.35;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'radial-gradient(circle at 50% 50%,#0F2E31,var(--ink-950) 60%)',perspective:700}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:0,height:0,transformStyle:'preserve-3d',transform:`rotateY(${m.x*8}deg) rotateX(${m.y*-6}deg)`}}>
{Array.from({length:RN},(_,r)=>{const z=((r*GAPZ+cam)%(RN*GAPZ))-(RN-1)*GAPZ;const o=clamp((z+(RN-1)*GAPZ)/900)*clamp((520-z)/360);const rot=r*20+v*.004;
return <div key={r} style={{position:'absolute',transformStyle:'preserve-3d',transform:`translateZ(${z}px) rotateZ(${rot}deg)`,opacity:o*intro}}>
{Array.from({length:PER},(_,k)=>{const it=A[(r*PER+k)%N];const a=k*360/PER;return <div key={k} style={{position:'absolute',left:-80,top:-50,width:160,height:100,transform:`rotateZ(${a}deg) translateY(-330px) rotateX(78deg) rotateZ(${-a-rot}deg)`,transformOrigin:'50% 50%'}}><div style={{position:'absolute',inset:0,transform:'rotateX(-78deg)'}}><Face n={it[0]} id={it[1]} style={{boxShadow:'0 0 30px rgba(68,224,226,.2)'}}/></div></div>})}
<div style={{position:'absolute',left:-400,top:-400,width:800,height:800,borderRadius:'50%',border:'1px solid rgba(68,224,226,.18)'}}></div></div>})}
</div>
<div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',pointerEvents:'none'}}><div style={{padding:'28px 36px',background:'radial-gradient(closest-side,rgba(7,14,15,.92),rgba(7,14,15,.6) 70%,transparent)'}}><Copy center o={eo((t-400)/1000)}/></div></div>
</section>;}

/* 8d — Wave field: a 3D grid of logo tiles undulating like a sea, camera low and tilted */
const GC=8,GR=4;
function C8Wave(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1600);const TW=150,TH=96,GX=24,GY=40;
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:1100,perspectiveOrigin:'50% 10%'}}>
<div style={{position:'absolute',left:96,top:56,zIndex:5}}><Copy o={intro}/></div>
<div style={{position:'absolute',left:'50%',top:330,width:GC*(TW+GX),marginLeft:-GC*(TW+GX)/2,height:GR*(TH+GY),transformStyle:'preserve-3d',transformOrigin:'50% 0',transform:`rotateX(${58+m.y*-6}deg) rotateZ(${m.x*6}deg) translateZ(${(1-intro)*-300}px)`}}>
{Array.from({length:GC*GR},(_,i)=>{const c=i%GC,r=Math.floor(i/GC);const ph2=v*.0022-c*.55-r*.8;const z=Math.sin(ph2)*46;const tilt=Math.cos(ph2)*16;const it=A[i%N];const lit=(Math.sin(ph2)+1)/2;
return <div key={i} style={{position:'absolute',left:c*(TW+GX),top:r*(TH+GY),width:TW,height:TH,transformStyle:'preserve-3d',transform:`translateZ(${z}px) rotateX(${tilt}deg)`,opacity:intro}}><Face n={it[0]} id={it[1]} style={{filter:`brightness(${.75+lit*.3})`,boxShadow:`0 ${20+lit*20}px ${30+lit*20}px rgba(0,0,0,.45)`}}/></div>})}
</div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,var(--ink-950),transparent 14%,transparent 86%,var(--ink-950)),linear-gradient(0deg,var(--ink-950),transparent 30%)',pointerEvents:'none'}}></div>
</section>;}

window.CLIENTS_VARIANTS_R2=[['8a','Globe',C8Globe,'All 24 logos mapped onto a rotating 3D sphere — front tiles sharp and large, rear tiles small and blurred. Cursor spins the globe; hover slows it.'],['8b','Twisting tower',C8Tower,'A tower of six 3D cubes, each face wearing a logo, drops in and turns in a twisting helix with lit faces and a glowing base.'],['8c','Tunnel',C8Tunnel,'The camera flies forward through rotating rings of logo tiles with the heading floating in the centre.'],['8d','Wave field',C8Wave,'A 3D field of logo tiles undulates like a sea wave under a low, tilted camera; tiles lift and brighten on each crest.']];
})();
