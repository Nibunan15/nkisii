(()=>{
const {W,H,TEAL,sec,Logo,eb}=window.NKP;
const A=window.NK_ACAD,C=window.NK_CORP;
const CSS='@keyframes p3In{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}';
function useLoop(fn){const root=React.useRef();const fr=React.useRef(fn);fr.current=fn;React.useEffect(()=>{let id,to,dead=false,last=performance.now();const loop=()=>{if(dead)return;const now=performance.now();const dt=Math.min(60,now-last);last=now;try{fr.current(dt,now)}catch(e){console.error(e)}let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);loop()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);loop()}},50)};loop();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return root;}
function usePtr(S,root){return {onPointerMove:e=>{const r=root.current.getBoundingClientRect();S.current.tx=((e.clientX-r.left)/r.width-.5)*2;S.current.ty=((e.clientY-r.top)/r.height-.5)*2},onPointerLeave:()=>{S.current.tx=0;S.current.ty=0}};}
const Header=({top=44})=><div style={{position:'absolute',left:0,right:0,top,display:'flex',flexDirection:'column',alignItems:'center',gap:12,textAlign:'center',zIndex:6,animation:'p3In .9s cubic-bezier(.2,.8,.2,1) both',pointerEvents:'none'}}><span style={{...eb,whiteSpace:'nowrap'}}>Trusted by institutions &amp; industry</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.04,color:'var(--fg-1)',whiteSpace:'nowrap',textShadow:'0 4px 30px rgba(0,0,0,.8)'}}>Our partners in growth</h2></div>;
const Tile=({n,id,w,h,refFn,pad=12})=><div ref={refFn} style={{position:'absolute',left:-w/2,top:-h/2,width:w,height:h,willChange:'transform,opacity'}}>
<div aria-hidden="true" style={{position:'absolute',inset:-3,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)'}}></div>
<Logo n={n} id={id} pad={pad} style={{clipPath:'var(--clip-chamfer-md)'}}/></div>;
const Count=({n,l,align='left',style})=><div style={{display:'flex',alignItems:'baseline',gap:12,flexDirection:align==='left'?'row':'row-reverse',...style}}><span style={{font:'var(--text-display)',fontSize:44,lineHeight:1,color:'var(--fg-accent)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{l}</span></div>;

/* 2c — Twin helix: two DNA-like spirals of logos, institutions left, industry right */
function PHelix(){const S=React.useRef({a:0,b:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),HA=React.useRef([]),HB=React.useRef([]),ra=React.useRef(),rb=React.useRef();
const R=150,TW=118,TH=66,STEP=30,RISE=40;
const place=(els,list,off,dir)=>{const n=list.length,span=n*RISE;list.forEach((_,i)=>{const el=els[i];if(!el)return;const a=i*STEP+off*dir;let y=((i*RISE-off*.9*dir)%span+span)%span-span/2;const rad=a*Math.PI/180;const z=Math.cos(rad);const f=Math.max(0,Math.min(1,(220-Math.abs(y))/80))*(0.15+0.85*((z+1)/2)**1.5);el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${R}px) rotateY(${-a}deg) scale(${.75+.25*(z+1)/2})`;el.style.opacity=f;el.style.zIndex=Math.round((z+1)*50);});};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.03*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;place(HA.current,A,q.a,1);place(HB.current,C,q.a,-1);
const t=`rotateX(${-8+q.my*-6}deg) rotateY(${q.mx*14}deg)`;if(ra.current)ra.current.style.transform=t;if(rb.current)rb.current.style.transform=t;});
const ph=usePtr(S,root);
const helix=(k)=>{const left=k===0,list=left?A:C,refs=left?HA:HB;return <div key={k} style={{position:'absolute',top:180,bottom:0,[left?'left':'right']:0,width:W/2,perspective:1100,overflow:'hidden'}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:30,bottom:90,width:2,marginLeft:-1,background:'linear-gradient(180deg,transparent,#44E0E2,transparent)',boxShadow:'0 0 24px #44E0E2'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'45%',width:420,height:420,margin:'-210px 0 0 -210px',background:'radial-gradient(closest-side,rgba(68,224,226,.16),transparent)'}}></div>
<div ref={left?ra:rb} style={{position:'absolute',left:'50%',top:'45%',width:0,height:0,transformStyle:'preserve-3d'}}>{list.map(([n,id],i)=><Tile key={id} n={n} id={id} w={TW} h={TH} refFn={el=>refs.current[i]=el}/>)}</div>
<div style={{position:'absolute',left:0,right:0,bottom:0,height:170,background:'linear-gradient(0deg,#030809 45%,transparent)'}}></div>
<Count n={list.length} l={left?'Academic institutions':'Corporate clients'} align={left?'left':'right'} style={{position:'absolute',bottom:40,[left?'left':'right']:64}}/></div>};
return <section ref={root} {...ph} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 60%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{helix(0)}{helix(1)}
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:220,bottom:40,width:1,background:'linear-gradient(180deg,transparent,rgba(68,224,226,.4),transparent)'}}></div>
<div style={{position:'absolute',left:0,right:0,top:0,height:200,background:'linear-gradient(180deg,#030809 60%,transparent)',zIndex:5}}></div>
<Header/></section>;}

/* 2d — Split horizon: institutions glide across a 3D ceiling, industry across the floor, meeting at a glowing horizon */
function PHorizon(){const S=React.useRef({a:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),TA=React.useRef([]),TB=React.useRef([]),fl=React.useRef(),ce=React.useRef(),stage=React.useRef();
const TW=200,TH=108,GAP=40,PIT=TW+GAP,ROWZ=[-140,-520];
const lay=(els,list,off,dir)=>{const half=Math.ceil(list.length/2),span=half*PIT;list.forEach((_,i)=>{const el=els[i];if(!el)return;const row=i%2,c=Math.floor(i/2);let x=((c*PIT+off*dir+row*PIT/2)%span+span)%span-span/2;const z=ROWZ[row];const f=Math.max(0,Math.min(1,(span/2-Math.abs(x))/220));el.style.transform=`translate3d(${x}px,0,${z}px)`;el.style.opacity=f;});};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.06*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;lay(TA.current,A,q.a,-1);lay(TB.current,C,q.a,1);
if(stage.current)stage.current.style.perspectiveOrigin=`${50+q.mx*10}% ${54+q.my*8}%`;const g=q.a%80;if(fl.current)fl.current.style.backgroundPosition=`${g}px 0`;if(ce.current)ce.current.style.backgroundPosition=`${-g}px 0`;});
const ph=usePtr(S,root);
const plane=(k)=>{const top=k===0,list=top?A:C,refs=top?TA:TB;const y=top?-200:200;
return <div key={k} style={{position:'absolute',left:0,top:y,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${top?-90:90}deg)`}}>
<div ref={top?ce:fl} aria-hidden="true" style={{position:'absolute',left:-1400,top:-1100,width:2800,height:1200,backgroundColor:top?'#04100F':'#06191B',backgroundImage:'linear-gradient(rgba(68,224,226,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.22) 1px,transparent 1px)',backgroundSize:'80px 80px'}}></div>
<div style={{position:'absolute',left:0,top:0,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${top?90:-90}deg) translateY(${top?TH/2+6:-TH/2-6}px)`}}>
{list.map(([n,id],i)=><Tile key={id} n={n} id={id} w={TW} h={TH} pad={14} refFn={el=>refs.current[i]=el}/>)}</div></div>};
return <section ref={root} {...ph} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'#030809'}}><style>{CSS}</style>
<div ref={stage} style={{position:'absolute',inset:0,perspective:700,perspectiveOrigin:'50% 54%'}}>
<div style={{position:'absolute',left:'50%',top:'54%',width:0,height:0,transformStyle:'preserve-3d'}}>{plane(0)}{plane(1)}</div></div>
<div aria-hidden="true" style={{position:'absolute',left:0,right:0,top:'54%',height:2,marginTop:-1,background:'linear-gradient(90deg,transparent,#BFFAFB 30%,#BFFAFB 70%,transparent)',boxShadow:'0 0 30px #44E0E2,0 0 80px rgba(68,224,226,.6)'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:0,right:0,top:'54%',height:260,marginTop:-130,background:'radial-gradient(ellipse 50% 50% at 50% 50%,rgba(68,224,226,.22),transparent 70%)',pointerEvents:'none'}}></div>
<div aria-hidden="true" style={{position:'absolute',inset:0,background:'linear-gradient(90deg,#030809,transparent 18%,transparent 82%,#030809),radial-gradient(ellipse 80% 70% at 50% 54%,transparent 55%,rgba(0,0,0,.8))',pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:0,right:0,top:0,height:150,background:'linear-gradient(180deg,#030809 55%,transparent)',zIndex:5}}></div>
<div style={{position:'absolute',left:56,top:150,zIndex:6,display:'flex',flexDirection:'column',gap:6,padding:'12px 16px',background:'rgba(3,8,9,.85)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-sm)'}}><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.18em',color:'var(--fg-accent)'}}>▲ ABOVE · INSTITUTIONS</span><Count n={A.length} l="Academic institutions"/></div>
<div style={{position:'absolute',right:56,bottom:36,zIndex:6,display:'flex',flexDirection:'column',gap:6,alignItems:'flex-end',padding:'12px 16px',background:'rgba(3,8,9,.85)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-sm)'}}><Count n={C.length} l="Corporate clients" align="right"/><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.18em',color:'var(--fg-accent)'}}>BELOW · INDUSTRY ▼</span></div>
<Header top={36}/></section>;}

/* 2e — Twin card decks: two deep stacks; the front card of each flies out and the next steps forward, with a spotlight name */
function PDecks(){const S=React.useRef({a:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0,la:-1,lb:-1}),DA=React.useRef([]),DB=React.useRef([]),na=React.useRef(),nb=React.useRef(),ra=React.useRef(),rb=React.useRef();
const TW=290,TH=162,VIS=6;
const deck=(els,list,p,side,nameRef,key)=>{const n=list.length;const base=Math.floor(p),fr=p-base;const e=fr<.5?0:(fr-.5)*2;const ee=e*e*(3-2*e);list.forEach((_,i)=>{const el=els[i];if(!el)return;let d=((i-base)%n+n)%n;if(d>VIS){el.style.opacity=0;return}let k=d-ee;let x,y,z,ry,o;if(k<0){x=side*-420*(-k);y=-60*(-k);z=120*(-k);ry=side*-35*(-k);o=1+k*1.4}else{x=side*k*-40;y=-k*24;z=-k*90;ry=side*(14+k*2);o=Math.max(0,1-k/(VIS+1))}el.style.transform=`translate3d(${x}px,${y}px,${z}px) rotateY(${ry}deg)`;el.style.opacity=Math.max(0,o);el.style.zIndex=100-d;});const cur=base%n;if(S.current[key]!==cur&&nameRef.current){nameRef.current.textContent=list[cur][0];S.current[key]=cur}};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.1:1)-q.s)*.06;q.a+=dt*.00045*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;deck(DA.current,A,q.a,-1,na,'la');deck(DB.current,C,q.a+.5,1,nb,'lb');
if(ra.current)ra.current.style.transform=`rotateX(${10+q.my*-6}deg) rotateY(${16+q.mx*10}deg)`;if(rb.current)rb.current.style.transform=`rotateX(${10+q.my*-6}deg) rotateY(${-16+q.mx*10}deg)`;});
const ph=usePtr(S,root);
const side=(k)=>{const left=k===0,list=left?A:C,refs=left?DA:DB;return <div key={k} style={{position:'absolute',top:170,bottom:0,[left?'left':'right']:0,width:W/2,perspective:1200}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'44%',width:480,height:300,margin:'-150px 0 0 -240px',background:'radial-gradient(closest-side,rgba(68,224,226,.2),transparent)'}}></div>
<div ref={left?ra:rb} style={{position:'absolute',left:'50%',top:'40%',width:0,height:0,transformStyle:'preserve-3d'}}>{list.map(([n,id],i)=><Tile key={id} n={n} id={id} w={TW} h={TH} pad={26} refFn={el=>refs.current[i]=el}/>)}</div>
<div style={{position:'absolute',bottom:40,[left?'left':'right']:64,[left?'right':'left']:40,display:'flex',flexDirection:'column',gap:12,alignItems:left?'flex-start':'flex-end'}}>
<div style={{display:'flex',alignItems:'center',gap:10,flexDirection:left?'row':'row-reverse'}}><span style={{width:8,height:8,background:TEAL,boxShadow:'0 0 10px '+TEAL}}></span><span ref={left?na:nb} style={{font:'600 20px/1.2 var(--font-sans)',color:'var(--fg-1)',whiteSpace:'nowrap'}}>—</span></div>
<Count n={list.length} l={left?'Academic institutions':'Corporate clients'} align={left?'left':'right'}/></div></div>};
return <section ref={root} {...ph} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 55%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{side(0)}{side(1)}
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:200,bottom:40,width:2,marginLeft:-1,background:'linear-gradient(180deg,transparent,#44E0E2 30%,#44E0E2 70%,transparent)',boxShadow:'0 0 20px #44E0E2'}}></div>
<Header/></section>;}

window.PARTNERS_V2.push(
['2c','Twin helix',PHelix,'Two DNA-style spirals of logos twisting around glowing spines — institutions left, industry right, turning in opposite directions. Cursor tilts, hover slows.'],
['2d','Split horizon',PHorizon,'Two infinite 3D planes meeting at a glowing horizon: institutions glide across the ceiling, industry across the floor, in opposite directions. Cursor shifts the vanishing point.'],
['2e','Twin card decks',PDecks,'Two deep 3D card stacks. Every few seconds the front card of each deck flies out sideways and the next steps forward; the current partner is named under each deck.']);
})();
