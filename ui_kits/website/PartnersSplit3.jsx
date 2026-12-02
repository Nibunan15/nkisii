(()=>{
const {W,H,TEAL,sec,Logo,eb}=window.NKP;
const A=window.NK_ACAD,C=window.NK_CORP;
const CSS='@keyframes p4In{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}';
function useLoop(fn){const root=React.useRef();const fr=React.useRef(fn);fr.current=fn;React.useEffect(()=>{let id,to,dead=false,last=performance.now();const loop=()=>{if(dead)return;const now=performance.now();const dt=Math.min(60,now-last);last=now;try{fr.current(dt,now)}catch(e){console.error(e)}let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);loop()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);loop()}},50)};loop();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return root;}
const ptr=(S,root)=>({onPointerMove:e=>{const r=root.current.getBoundingClientRect();S.current.tx=((e.clientX-r.left)/r.width-.5)*2;S.current.ty=((e.clientY-r.top)/r.height-.5)*2},onPointerLeave:()=>{S.current.tx=0;S.current.ty=0}});
const Header=()=><div style={{position:'absolute',left:0,right:0,top:44,display:'flex',flexDirection:'column',alignItems:'center',gap:12,textAlign:'center',zIndex:6,animation:'p4In .9s cubic-bezier(.2,.8,.2,1) both',pointerEvents:'none'}}><span style={{...eb,whiteSpace:'nowrap'}}>Trusted by institutions &amp; industry</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.04,color:'var(--fg-1)',whiteSpace:'nowrap',textShadow:'0 4px 30px rgba(0,0,0,.8)'}}>Our partners in growth</h2></div>;
const TopFade=()=><div aria-hidden="true" style={{position:'absolute',left:0,right:0,top:0,height:200,background:'linear-gradient(180deg,#030809 60%,transparent)',zIndex:5,pointerEvents:'none'}}></div>;
const Seam=()=><div aria-hidden="true" style={{position:'absolute',left:'50%',top:210,bottom:40,width:2,marginLeft:-1,background:'linear-gradient(180deg,transparent,#44E0E2 30%,#44E0E2 70%,transparent)',boxShadow:'0 0 20px #44E0E2',zIndex:4}}></div>;
const Count=({n,l,left})=><div style={{position:'absolute',bottom:36,[left?'left':'right']:56,zIndex:6,display:'flex',flexDirection:'column',gap:6,alignItems:left?'flex-start':'flex-end',padding:'14px 18px',background:'rgba(3,8,9,.88)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-sm)'}}><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.18em',color:'var(--fg-accent)'}}>{left?'◀ INSTITUTIONS':'INDUSTRY ▶'}</span><div style={{display:'flex',alignItems:'baseline',gap:12,flexDirection:left?'row':'row-reverse'}}><span style={{font:'var(--text-display)',fontSize:42,lineHeight:1,color:'var(--fg-1)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{left?'Academic institutions':'Corporate clients'}</span></div></div>;
const Tile=({n,id,w,h,refFn,pad=12})=><div ref={refFn} style={{position:'absolute',left:-w/2,top:-h/2,width:w,height:h,willChange:'transform,opacity'}}><div aria-hidden="true" style={{position:'absolute',inset:-3,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)'}}></div><Logo n={n} id={id} pad={pad} style={{clipPath:'var(--clip-chamfer-md)'}}/></div>;
const md=(x,n)=>((x%n)+n)%n;

/* 2f - Rolling cube grid: each half is a 3×3 grid of 3D cubes that roll in a wave to reveal the next partners */
function PCubes(){const [s,setS]=React.useState(0);const [hold,setHold]=React.useState(false);
React.useEffect(()=>{if(hold)return;const id=setInterval(()=>setS(x=>x+1),3000);return()=>clearInterval(id)},[hold]);
const S=React.useRef({mx:0,my:0,tx:0,ty:0}),rl=React.useRef(),rr=React.useRef();
const root=useLoop(()=>{const q=S.current;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;if(rl.current)rl.current.style.transform=`rotateX(${8+q.my*-6}deg) rotateY(${18+q.mx*8}deg)`;if(rr.current)rr.current.style.transform=`rotateX(${8+q.my*-6}deg) rotateY(${-18+q.mx*8}deg)`});
const CW=164,CH=92,G=16,COLS=3,N=9;
const logoFor=(list,cell,f)=>{let k=s+1;while(md(k,4)!==f)k--;return list[md(cell+N*k,list.length)]};
const grid=(list,refEl,left)=><div ref={refEl} style={{display:'grid',gridTemplateColumns:`repeat(${COLS},${CW}px)`,gap:G,transformStyle:'preserve-3d'}}>
{Array.from({length:N},(_,c)=>{const col=c%COLS,row=Math.floor(c/COLS);const delay=((left?col:COLS-1-col)+row)*.08;
return <div key={c} style={{position:'relative',width:CW,height:CH,transformStyle:'preserve-3d',transform:`rotateX(${s*90}deg)`,transition:`transform .9s ${delay}s cubic-bezier(.7,0,.2,1)`}}>
{[0,CW].map(x=><div key={x} aria-hidden="true" style={{position:'absolute',left:x-CH/2,top:0,width:CH,height:CH,transform:'rotateY(90deg)',background:'#0B2426',border:'1px solid rgba(68,224,226,.35)',boxSizing:'border-box'}}></div>)}
{[0,1,2,3].map(f=>{const [n,id]=logoFor(list,c,f);return <div key={f} style={{position:'absolute',inset:0,transform:`rotateX(${-f*90}deg) translateZ(${CH/2}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}><Logo n={n} id={id} pad={14} style={{boxShadow:'inset 0 0 0 2px rgba(68,224,226,.55)'}}/></div>})}
</div>})}</div>;
const half=(left)=><div key={left?'l':'r'} style={{position:'absolute',top:190,bottom:110,[left?'left':'right']:0,width:W/2,perspective:1200,display:'flex',alignItems:'center',justifyContent:'center'}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'50%',width:560,height:380,margin:'-190px 0 0 -280px',background:'radial-gradient(closest-side,rgba(68,224,226,.16),transparent)'}}></div>
{grid(left?A:C,left?rl:rr,left)}</div>;
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 55%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{half(true)}{half(false)}<Seam/><TopFade/><Header/>
<Count n={A.length} left/><Count n={C.length}/>
</section>;}

/* 2g - Twin turntables: two tiered 3D platforms spinning opposite ways, logos standing on their rims */
function PTurntables(){const S=React.useRef({a:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),TA=React.useRef([]),TB=React.useRef([]),ra=React.useRef(),rb=React.useRef();
const R=240,TW=104,TH=56,TY=52;
const place=(els,list,rot)=>{const per=Math.ceil(list.length/2);list.forEach((_,i)=>{const el=els[i];if(!el)return;const tier=i%2,j=Math.floor(i/2);const a=j*360/per+rot+tier*180/per;const z=Math.cos(a*Math.PI/180);el.style.transform=`translateY(${tier?TY:-TY}px) rotateY(${a}deg) translateZ(${R}px) rotateY(${-a}deg) scale(${.82+.18*(z+1)/2})`;el.style.opacity=.2+.8*Math.pow((z+1)/2,1.4)})};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.012*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;place(TA.current,A,q.a);place(TB.current,C,-q.a);const t=`rotateX(${-10+q.my*-6}deg) rotateY(${q.mx*10}deg) scale(.92)`;if(ra.current)ra.current.style.transform=t;if(rb.current)rb.current.style.transform=t});
const disc=(y,big)=><div aria-hidden="true" style={{position:'absolute',left:-(R+60),top:-(R+60),width:2*(R+60),height:2*(R+60),borderRadius:'50%',transform:`translateY(${y}px) rotateX(90deg)`,border:'2px solid rgba(68,224,226,'+(big?.7:.35)+')',background:big?'radial-gradient(closest-side,rgba(68,224,226,.28),rgba(8,32,34,.85) 55%,rgba(3,8,9,.6))':'transparent',boxShadow:big?'0 0 60px rgba(68,224,226,.35)':'none'}}></div>;
const half=(left)=>{const list=left?A:C,refs=left?TA:TB;return <div key={left?'l':'r'} style={{position:'absolute',top:150,bottom:0,[left?'left':'right']:0,width:W/2,perspective:1100}}>
<div ref={left?ra:rb} style={{position:'absolute',left:'50%',top:'46%',width:0,height:0,transformStyle:'preserve-3d'}}>
{disc(TY+TH/2+14,true)}{disc(-TY-TH/2-14,false)}
{[0,90].map(r=><div key={r} aria-hidden="true" style={{position:'absolute',left:-1,top:-150,width:2,height:300,transform:`rotateY(${r}deg)`,background:'linear-gradient(180deg,transparent,#BFFAFB,transparent)',boxShadow:'0 0 18px #44E0E2'}}></div>)}
{list.map(([n,id],i)=><Tile key={id} n={n} id={id} w={TW} h={TH} refFn={el=>refs.current[i]=el}/>)}
</div></div>};
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 60%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{half(true)}{half(false)}<Seam/><TopFade/><Header/>
<Count n={A.length} left/><Count n={C.length}/>
</section>;}

/* 2h - Twin vortex: two portals side by side; logos spiral out of each toward the viewer */
function PVortex(){const S=React.useRef({o:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),TA=React.useRef([]),TB=React.useRef([]),RA=React.useRef([]),RB=React.useRef([]),ra=React.useRef(),rb=React.useRef();
const R=200,DEPTH=2600,NEAR=260,TW=136,TH=76,RINGS=7;
const zAt=t=>-DEPTH+t*(DEPTH+NEAR);
const place=(els,rings,list,o,dir)=>{const n=list.length;list.forEach((_,i)=>{const el=els[i];if(!el)return;const t=md(i/n+o,1);const a=(i*137.5+dir*t*140)*Math.PI/180;el.style.transform=`translate3d(${Math.cos(a)*R}px,${Math.sin(a)*R*.82}px,${zAt(t)}px)`;el.style.opacity=Math.min(1,t*3)*Math.min(1,(1-t)*7)});
rings.forEach((el,k)=>{if(!el)return;const t=md(k/RINGS+o*1.4,1);el.style.transform=`translateZ(${zAt(t)}px)`;el.style.opacity=Math.min(1,t*2.5)*Math.min(1,(1-t)*5)})};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.o+=dt*.00005*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;place(TA.current,RA.current,A,q.o,1);place(TB.current,RB.current,C,q.o+.37,-1);const t=`rotateX(${q.my*-6}deg) rotateY(${q.mx*8}deg)`;if(ra.current)ra.current.style.transform=t;if(rb.current)rb.current.style.transform=t});
const half=(left)=>{const list=left?A:C,refs=left?TA:TB,rr=left?RA:RB;return <div key={left?'l':'r'} style={{position:'absolute',top:0,bottom:0,[left?'left':'right']:0,width:W/2,overflow:'hidden',perspective:520,perspectiveOrigin:'50% 54%'}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'54%',width:300,height:300,margin:'-150px 0 0 -150px',background:'radial-gradient(closest-side,rgba(190,250,251,.55),rgba(68,224,226,.18) 45%,transparent)'}}></div>
<div ref={left?ra:rb} style={{position:'absolute',left:'50%',top:'54%',width:0,height:0,transformStyle:'preserve-3d'}}>
{Array.from({length:RINGS},(_,k)=><div key={k} ref={el=>rr.current[k]=el} aria-hidden="true" style={{position:'absolute',left:-(R+90),top:-(R*.82+90),width:2*(R+90),height:2*(R*.82+90),borderRadius:'50%',border:'2px solid rgba(68,224,226,.45)',boxShadow:'0 0 24px rgba(68,224,226,.25),inset 0 0 24px rgba(68,224,226,.2)',willChange:'transform,opacity'}}></div>)}
{list.map(([n,id],i)=><Tile key={id} n={n} id={id} w={TW} h={TH} refFn={el=>refs.current[i]=el}/>)}
</div>
<div aria-hidden="true" style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 75% 75% at 50% 54%,transparent 55%,rgba(0,0,0,.85))',pointerEvents:'none'}}></div>
</div>};
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'#030809'}}><style>{CSS}</style>
{half(true)}{half(false)}<Seam/><TopFade/><Header/>
<Count n={A.length} left/><Count n={C.length}/>
</section>;}

window.NKP3={useLoop,ptr,Header,TopFade,Seam,Count,Tile,md,CSS};
window.PARTNERS_V2.push(
['2f','Rolling cube grid',PCubes,'Each half is a 3×3 grid of solid 3D cubes. Every 3s they roll forward in a diagonal wave to reveal the next set of partners - institutions left, industry right. Hover pauses; cursor tilts.'],
['2g','Twin turntables',PTurntables,'Two glowing two-tier platforms spinning in opposite directions, logos standing on their rims. Front logos scale up, back ones fade. Hover slows.'],
['2h','Twin vortex',PVortex,'Two portals side by side. Logos spiral out of each one toward the viewer through moving light rings - institutions left, industry right, twisting opposite ways.']);
})();
