(()=>{
const {W,H,TEAL,sec,Logo,eb}=window.NKP;
const A=window.NK_ACAD,C=window.NK_CORP;
const CSS='@keyframes p2In{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}';
function useLoop(fn){const root=React.useRef();const fr=React.useRef(fn);fr.current=fn;React.useEffect(()=>{let id,to,dead=false,last=performance.now();const loop=()=>{if(dead)return;const now=performance.now();const dt=Math.min(60,now-last);last=now;try{fr.current(dt,now)}catch(e){console.error(e)}let done=false;id=requestAnimationFrame(()=>{done=true;clearTimeout(to);loop()});to=setTimeout(()=>{if(!done){cancelAnimationFrame(id);loop()}},50)};loop();return()=>{dead=true;cancelAnimationFrame(id);clearTimeout(to)}},[]);return root;}
const Header=()=><div style={{position:'absolute',left:0,right:0,top:44,display:'flex',flexDirection:'column',alignItems:'center',gap:12,textAlign:'center',zIndex:6,animation:'p2In .9s cubic-bezier(.2,.8,.2,1) both'}}><span style={{...eb,whiteSpace:'nowrap'}}>Trusted by institutions &amp; industry</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.04,color:'var(--fg-1)',whiteSpace:'nowrap'}}>Our partners in growth</h2></div>;
const Tile=({n,id,w,h,refFn,glow})=><div ref={refFn} style={{position:'absolute',left:-w/2,top:-h/2,width:w,height:h,willChange:'transform,opacity'}}>
<div aria-hidden="true" style={{position:'absolute',inset:-4,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)'}}></div>
<Logo n={n} id={id} pad={14} style={{clipPath:'var(--clip-chamfer-md)'}}/>
{glow&&<div aria-hidden="true" style={{position:'absolute',left:14,right:14,top:'100%',marginTop:7,height:3,background:'#7FF0F1',boxShadow:'0 0 12px #44E0E2'}}></div>}</div>;

/* 2a - Split escalators v2: twin 3D conveyors with light rails, scanner beams and live readouts */
const ETile=({n,id,w,h,refFn})=><div ref={refFn} style={{position:'absolute',left:-w/2,top:-h/2,width:w,height:h,willChange:'transform,opacity'}}>
<div aria-hidden="true" style={{position:'absolute',left:4,right:4,top:8,bottom:-8,background:'#021012',clipPath:'var(--clip-chamfer-md)'}}></div>

<div aria-hidden="true" style={{position:'absolute',inset:-3,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)'}}></div>
<Logo n={n} id={id} pad={12} style={{clipPath:'var(--clip-chamfer-md)'}}/>
<div data-hl="1" aria-hidden="true" style={{position:'absolute',inset:-9,opacity:0,pointerEvents:'none'}}><div style={{position:'absolute',inset:0,border:'2px solid #7FF0F1',boxShadow:'0 0 22px #44E0E2,inset 0 0 14px rgba(68,224,226,.5)',clipPath:'var(--clip-chamfer-md)'}}></div><div style={{position:'absolute',left:-6,top:'50%',width:6,height:2,background:'#7FF0F1'}}></div><div style={{position:'absolute',right:-6,top:'50%',width:6,height:2,background:'#7FF0F1'}}></div></div></div>;
function PEscalators(){const S=React.useRef({hl:false,hr:false,sl:1,sr:1,dl:0,dr:0,mx:0,my:0,tx:0,ty:0,nl:'',nr:''}),L=React.useRef([]),R=React.useRef([]),pl=React.useRef(),pr=React.useRef(),rl=React.useRef([]),rr=React.useRef([]),nl=React.useRef(),nr=React.useRef();
const CW=152,CH=86,GX=18,GY=22,COLS=3,RH=CH+GY,PWID=COLS*(CW+GX)+60;
const rowsA=Math.ceil(A.length/COLS),rowsC=Math.ceil(C.length/COLS);const TA=rowsA*RH,TC=rowsC*RH;
const SCAN=-40;
const pos=(els,list,off,T)=>{let best=null,bd=1e9;list.forEach((it,i)=>{const el=els[i];if(!el)return;const c=i%COLS,r=Math.floor(i/COLS);let y=((r*RH+off)%T+T)%T-T/2;const x=(c-(COLS-1)/2)*(CW+GX);const f=Math.max(0,Math.min(1,(T/2-Math.abs(y))/140));const dist=Math.abs(y-SCAN);const near=Math.max(0,1-dist/(RH*.75));el.style.transform=`translate3d(${x}px,${y}px,${near*26}px) scale(${1+near*.08})`;el.style.opacity=f;if(!el._h)el._h=el.querySelector('[data-hl]');if(el._h)el._h.style.opacity=near*.9;if(c===1&&dist<bd){bd=dist;best=it[0]}});return best;};
const root=useLoop(dt=>{const q=S.current;q.sl+=((q.hl?.12:1)-q.sl)*.06;q.sr+=((q.hr?.12:1)-q.sr)*.06;q.dl+=dt*.05*q.sl;q.dr+=dt*.05*q.sr;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;
const bl=pos(L.current,A,-q.dl,TA),br=pos(R.current,C,q.dr,TC);
if(bl&&bl!==q.nl&&nl.current){nl.current.textContent=bl;q.nl=bl}if(br&&br!==q.nr&&nr.current){nr.current.textContent=br;q.nr=br}
rl.current.forEach(el=>el&&(el.style.backgroundPosition=`0 ${-q.dl}px`));rr.current.forEach(el=>el&&(el.style.backgroundPosition=`0 ${q.dr}px`));
if(pl.current)pl.current.style.transform=`rotateX(${46+q.my*-5}deg) rotateY(${16+q.mx*6}deg) rotateZ(-6deg)`;if(pr.current)pr.current.style.transform=`rotateX(${46+q.my*-5}deg) rotateY(${-16+q.mx*6}deg) rotateZ(6deg)`;});
const onMove=e=>{const r=root.current.getBoundingClientRect();S.current.tx=((e.clientX-r.left)/r.width-.5)*2;S.current.ty=((e.clientY-r.top)/r.height-.5)*2};
const side=(k)=>{const left=k===0;const list=left?A:C,refs=left?L:R,T=left?TA:TC,rails=left?rl:rr;
return <div key={k} onMouseEnter={()=>{S.current[left?'hl':'hr']=true}} onMouseLeave={()=>{S.current[left?'hl':'hr']=false}} style={{position:'absolute',top:170,bottom:0,[left?'left':'right']:0,width:W/2,perspective:900,perspectiveOrigin:left?'70% 30%':'30% 30%'}}>
<div ref={left?pl:pr} style={{position:'absolute',left:'50%',top:'40%',width:0,height:0,transformStyle:'preserve-3d'}}>
<div aria-hidden="true" style={{position:'absolute',left:-PWID/2,top:-T/2,width:PWID,height:T,backgroundColor:'#051315',backgroundImage:'linear-gradient(rgba(68,224,226,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.1) 1px,transparent 1px)',backgroundSize:'40px 40px',boxShadow:'0 0 80px rgba(68,224,226,.14)'}}></div>
{[-1,1].map(sd=><div key={sd} ref={el=>rails.current[sd<0?0:1]=el} aria-hidden="true" style={{position:'absolute',left:sd<0?-PWID/2-4:PWID/2-4,top:-T/2,width:8,height:T,background:'#0B2D2F',backgroundImage:'linear-gradient(180deg,#9FF6F7 0 18px,transparent 18px 54px)',backgroundSize:'100% 54px',boxShadow:'0 0 18px rgba(68,224,226,.7)'}}></div>)}
<div aria-hidden="true" style={{position:'absolute',left:-PWID/2-30,top:SCAN-RH*.6,width:PWID+60,height:RH*1.2,background:'linear-gradient(180deg,transparent,rgba(68,224,226,.32),transparent)',transform:'translateZ(1px)'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:-PWID/2-30,top:SCAN-1,width:PWID+60,height:3,background:'#CFFCFD',boxShadow:'0 0 16px #44E0E2,0 0 50px rgba(68,224,226,.9)',transform:'translateZ(40px)'}}></div>
{[-1,1].map(sd=><div key={'em'+sd} aria-hidden="true" style={{position:'absolute',left:sd<0?-PWID/2-44:PWID/2+20,top:SCAN-12,width:24,height:24,transform:'translateZ(40px)',background:'#0B2D2F',border:'2px solid #7FF0F1',boxShadow:'0 0 20px #44E0E2',clipPath:'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)'}}></div>)}
{list.map(([n,id],i)=><ETile key={id} n={n} id={id} w={CW} h={CH} refFn={el=>refs.current[i]=el}/>)}
</div>
<div style={{position:'absolute',left:0,right:0,bottom:0,height:250,background:'linear-gradient(0deg,#030809 42%,transparent)',pointerEvents:'none'}}></div>
<div style={{position:'absolute',left:0,right:0,top:0,height:120,background:'linear-gradient(180deg,#030809 10%,transparent)',pointerEvents:'none'}}></div>
<div style={{position:'absolute',bottom:36,[left?'left':'right']:56,width:360,boxSizing:'border-box',display:'flex',flexDirection:'column',gap:12,alignItems:left?'flex-start':'flex-end',zIndex:5,padding:'16px 20px',background:'rgba(2,8,9,.9)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-md)'}}>
<div style={{display:'flex',alignItems:'baseline',gap:12,flexDirection:left?'row':'row-reverse'}}><span style={{font:'var(--text-display)',fontSize:44,lineHeight:1,color:'var(--fg-accent)'}}>{list.length}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{left?'Academic institutions':'Corporate clients'}</span></div>
<div style={{display:'flex',alignItems:'center',gap:10,flexDirection:left?'row':'row-reverse',width:'100%',paddingTop:10,borderTop:'1px solid rgba(68,224,226,.2)'}}><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.16em',color:'var(--fg-3)',whiteSpace:'nowrap'}}>{left?'▲ SCANNING':'SCANNING ▼'}</span><span ref={left?nl:nr} style={{font:'600 14px/1.2 var(--font-sans)',color:'var(--fg-1)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',minWidth:0}}>-</span></div></div>
</div>};
return <section ref={root} onPointerMove={onMove} onPointerLeave={()=>{S.current.tx=0;S.current.ty=0}} style={{...sec,background:'radial-gradient(ellipse 60% 50% at 50% 60%,#0A2224,#030809 70%)'}}><style>{CSS+'@keyframes p2Seam{from{transform:translateY(-120px)}to{transform:translateY(640px)}}'}</style>
{side(0)}{side(1)}
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:180,bottom:30,width:2,marginLeft:-1,background:'linear-gradient(180deg,transparent,rgba(68,224,226,.6) 30%,rgba(68,224,226,.6) 70%,transparent)',zIndex:4,overflow:'hidden'}}>{[0,1,2].map(k=><i key={k} style={{position:'absolute',left:0,top:0,width:2,height:90,background:'linear-gradient(180deg,transparent,#BFFAFB,transparent)',animation:`p2Seam 3.6s ${k*1.2}s linear infinite`}}></i>)}</div>
<div style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',zIndex:6,display:'flex',flexDirection:'column',alignItems:'center',gap:6,padding:'16px 18px',background:'#030809',border:'1px solid rgba(68,224,226,.55)',clipPath:'var(--clip-chamfer-md)',boxShadow:'0 0 40px rgba(68,224,226,.3)'}}><span style={{font:'var(--text-display)',fontSize:34,lineHeight:1,color:'var(--fg-1)'}}>{A.length+C.length}+</span><span style={{font:'700 10px/1 var(--font-mono)',letterSpacing:'.2em',color:'var(--fg-accent)'}}>PARTNERS</span></div>
{[[-1],[1]].map(([d])=><div key={'gl'+d} aria-hidden="true" style={{position:'absolute',left:d<0?'4%':'54%',width:'42%',bottom:60,height:140,background:'radial-gradient(closest-side,rgba(68,224,226,.18),transparent)',zIndex:0,pointerEvents:'none'}}></div>)}
<div style={{position:'absolute',left:0,right:0,top:0,height:230,background:'linear-gradient(180deg,#030809 62%,transparent)',zIndex:5}}></div>
<Header/>
</section>;}

/* 2b - Curved twin tracks: two arcs of a giant 3D cylinder; institutions top track, industry bottom, moving opposite; the centre logo gets the spotlight */
function PTracks(){const S=React.useRef({a:0,b:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),TA=React.useRef([]),TB=React.useRef([]),rig=React.useRef(),nA=React.useRef(),nB=React.useRef();
const R=1300,TW=210,TH=112,SP=(TW+30)/R*180/Math.PI;let lastA='',lastB='';
const place=(els,list,off,y)=>{const loop=list.length*SP;let best=null,bd=1e9;list.forEach((it,i)=>{const el=els[i];if(!el)return;let a=((i*SP+off)%loop+loop)%loop;if(a>loop/2)a-=loop;const vis=Math.abs(a)<42;const near=Math.max(0,1-Math.abs(a)/SP);el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${R}px) scale(${1+near*.18})`;el.style.opacity=vis?Math.max(0,Math.min(1,(42-Math.abs(a))/14)):0;el.style.zIndex=near>.5?3:1;if(Math.abs(a)<bd){bd=Math.abs(a);best=it[0]}});return best;};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.006*q.s;q.b-=dt*.006*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;
if(rig.current)rig.current.style.transform=`translateZ(${-R}px) rotateX(${q.my*-6}deg) rotateY(${q.mx*8}deg)`;
const ba=place(TA.current,A,q.a,-92),bb=place(TB.current,C,q.b,92);
if(ba!==lastA&&nA.current){nA.current.textContent=ba;lastA=ba}if(bb!==lastB&&nB.current){nB.current.textContent=bb;lastB=bb}});
const onMove=e=>{const r=root.current.getBoundingClientRect();S.current.tx=((e.clientX-r.left)/r.width-.5)*2;S.current.ty=((e.clientY-r.top)/r.height-.5)*2};
const label=(top,txt,n,ref)=><div style={{position:'absolute',left:'50%',top,transform:'translateX(-50%)',display:'flex',alignItems:'center',gap:14,zIndex:6,whiteSpace:'nowrap'}}>
<span style={{font:'700 12px/1 var(--font-mono)',letterSpacing:'.18em',color:'var(--fg-accent)',textTransform:'uppercase'}}>{txt} · {n}+</span><span style={{width:1,height:14,background:'var(--border-2)'}}></span><span ref={ref} style={{font:'600 15px/1 var(--font-sans)',color:'var(--fg-1)'}}>-</span></div>;
return <section ref={root} onPointerMove={onMove} onPointerLeave={()=>{S.current.tx=0;S.current.ty=0}} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'#030809'}}><style>{CSS}</style>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'58%',width:440,height:520,margin:'-260px 0 0 -220px',background:'radial-gradient(closest-side,rgba(68,224,226,.22),transparent)'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:208,bottom:70,width:250,marginLeft:-125,border:'1px solid rgba(68,224,226,.4)',clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(180deg,rgba(68,224,226,.06),rgba(68,224,226,.0) 50%,rgba(68,224,226,.06))'}}></div>
<div style={{position:'absolute',left:0,right:0,top:440,height:0,perspective:1100}}>
<div ref={rig} style={{position:'absolute',left:'50%',top:0,width:0,height:0,transformStyle:'preserve-3d'}}>
{[[-92,'a'],[92,'b']].map(([y,k])=><div key={k} aria-hidden="true" style={{position:'absolute',left:-R,top:y+TH/2+14,width:R*2,height:2,transform:`translateZ(${R-40}px)`,background:'linear-gradient(90deg,transparent 30%,rgba(68,224,226,.7) 50%,transparent 70%)'}}></div>)}
{A.map(([n,id],i)=><Tile key={'a'+id} n={n} id={id} w={TW} h={TH} glow refFn={el=>TA.current[i]=el}/>)}
{C.map(([n,id],i)=><Tile key={'c'+id} n={n} id={id} w={TW} h={TH} glow refFn={el=>TB.current[i]=el}/>)}
</div></div>
<div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(90deg,#030809 0%,transparent 22%,transparent 78%,#030809 100%)',zIndex:4}}></div>
{label(232,'Institutions',A.length,nA)}{label(690,'Industry',C.length,nB)}
<Header/>
</section>;}

window.PARTNERS_V2.push(
['2a','Split escalators v2',PEscalators,'Twin 3D conveyors with running light rails. A scanner beam crosses each belt - logos lift toward you and glow as they pass it, and the HUD names them live. Institutions rise left, industry descends right; hover a side to slow it.'],
['2b','Curved twin tracks',PTracks,'Two arcs of a giant 3D cylinder: institutions on the top track, industry on the bottom, moving opposite ways. The logo passing the centre window scales up and is named live.']);
})();
