(()=>{
const {W,TEAL,sec,Logo,eb}=window.NKP;
const {useLoop,ptr,Header,TopFade,Count,Tile,md,CSS}=window.NKP3;
const A=window.NK_ACAD,C=window.NK_CORP;
const fogBg=dir=>`linear-gradient(${dir},rgba(2,6,7,0) 0%,rgba(2,6,7,.35) 40%,#020607 85%)`;
const Now=({r,left,label})=><div style={{display:'flex',alignItems:'center',gap:8,flexDirection:left?'row':'row-reverse'}}><span style={{width:7,height:7,flex:'none',background:TEAL,boxShadow:'0 0 8px '+TEAL}}></span><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.14em',color:'var(--fg-3)',whiteSpace:'nowrap'}}>{label}</span><span ref={r} style={{font:'600 15px/1.2 var(--font-sans)',color:'var(--fg-1)',whiteSpace:'nowrap',maxWidth:220,overflow:'hidden',textOverflow:'ellipsis'}}>-</span></div>;

/* 4a - Night highway: open road to a glowing horizon; institutions approach on the left, industry recedes on the right */
function PHighway(){const S=React.useRef({d:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0,nl:'',nr:''}),BL=React.useRef([]),BR=React.useRef([]),road=React.useRef(),stage=React.useRef(),nl=React.useRef(),nr=React.useRef();
const LEN=6000,NEAR=420,RY=170,BX=470,TW=230,TH=124;
const fade=z=>Math.max(0,Math.min(1,(z+LEN-NEAR)/1400))*Math.max(0,Math.min(1,(NEAR-z)/260));
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.15:1)-q.s)*.05;q.d+=dt*.42*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;const d=q.d;
let bn=null,bz=-1e9;A.forEach((it,i)=>{const el=BL.current[i];if(!el)return;const z=-LEN+NEAR+md(i*LEN/A.length+d,LEN);el.style.transform=`translate3d(${-BX}px,0,${z}px) rotateY(22deg)`;el.style.opacity=fade(z);if(z<150&&z>bz){bz=z;bn=it[0]}});
let cn=null,cz=1e9;C.forEach((it,i)=>{const el=BR.current[i];if(!el)return;const z=NEAR-md(i*LEN/C.length+d*.8,LEN);el.style.transform=`translate3d(${BX}px,0,${z}px) rotateY(-22deg)`;el.style.opacity=fade(z);if(z>-900&&z<cz&&z<150){cz=z;cn=it[0]}});
if(bn&&bn!==q.nl&&nl.current){nl.current.textContent=bn;q.nl=bn}if(cn&&cn!==q.nr&&nr.current){nr.current.textContent=cn;q.nr=cn}
if(road.current)road.current.style.backgroundPosition=`0 0,50% ${-(d%160)}px,0 ${-(d%80)}px`;
if(stage.current)stage.current.style.perspectiveOrigin=`${50+q.mx*8}% ${44+q.my*5}%`});
const board=(list,refs,left)=>list.map(([n,id],i)=><div key={id} ref={el=>refs.current[i]=el} style={{position:'absolute',left:0,top:-40,width:0,height:0,transformStyle:'preserve-3d',willChange:'transform,opacity'}}>
<div aria-hidden="true" style={{position:'absolute',left:-2,top:TH/2,width:4,height:RY+40-TH/2,background:'linear-gradient(180deg,#44E0E2,rgba(68,224,226,.1))'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:-TW/2-20,top:-TH/2-20,width:TW+40,height:TH+40,background:'radial-gradient(closest-side,rgba(68,224,226,.35),transparent)'}}></div>
<div style={{position:'absolute',left:0,top:0}}><Tile n={n} id={id} w={TW} h={TH} pad={16}/></div></div>);
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'linear-gradient(180deg,#020607 0%,#03100F 38%,#0B2E30 44%,#020607 46%)'}}><style>{CSS}</style>
<div aria-hidden="true" style={{position:'absolute',left:0,right:0,top:'44%',height:180,marginTop:-90,background:'radial-gradient(ellipse 45% 50% at 50% 50%,rgba(68,224,226,.45),transparent 70%)'}}></div>
<div ref={stage} style={{position:'absolute',inset:0,perspective:640,perspectiveOrigin:'50% 44%'}}>
<div style={{position:'absolute',left:'50%',top:'44%',width:0,height:0,transformStyle:'preserve-3d'}}>
<div ref={road} aria-hidden="true" style={{position:'absolute',left:-760,top:RY,width:1520,height:LEN,transformOrigin:'top',transform:`translateZ(${NEAR}px) rotateX(-90deg)`,backgroundColor:'#051416',backgroundImage:fogBg('180deg')+',linear-gradient(180deg,rgba(210,253,254,.95) 0 70px,transparent 70px 160px),linear-gradient(90deg,rgba(68,224,226,.22) 1px,transparent 1px)',backgroundSize:'100% 100%,8px 160px,80px 80px',backgroundRepeat:'no-repeat,repeat-y,repeat'}}>
<div style={{position:'absolute',left:'22%',top:0,bottom:0,width:4,background:'linear-gradient(180deg,#44E0E2,transparent 70%)',boxShadow:'0 0 16px #44E0E2'}}></div>
<div style={{position:'absolute',right:'22%',top:0,bottom:0,width:4,background:'linear-gradient(180deg,#44E0E2,transparent 70%)',boxShadow:'0 0 16px #44E0E2'}}></div></div>
{board(A,BL,true)}{board(C,BR,false)}
</div></div>
<div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse 80% 80% at 50% 50%,transparent 55%,rgba(0,0,0,.8))'}}></div>
<TopFade/><Header/>
{[[A.length,true,nl],[C.length,false,nr]].map(([n,left,r])=><div key={left?'l':'r'} style={{position:'absolute',bottom:36,[left?'left':'right']:56,zIndex:6,display:'flex',flexDirection:'column',gap:10,alignItems:left?'flex-start':'flex-end',padding:'14px 18px',background:'rgba(3,8,9,.9)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-sm)'}}>
<div style={{display:'flex',alignItems:'baseline',gap:12,flexDirection:left?'row':'row-reverse'}}><span style={{font:'var(--text-display)',fontSize:42,lineHeight:1,color:'var(--fg-accent)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{left?'Academic institutions':'Corporate clients'}</span></div>
<Now r={r} left={left} label={left?'ONCOMING':'AHEAD'}/></div>)}
</section>;}

/* 4b - Slot reels: two vertical 3D reels tick past a lit payline; institutions roll up, industry rolls down */
function PReels(){const S=React.useRef({t:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0,nl:'',nr:''}),RA=React.useRef([]),RB=React.useRef([]),ga=React.useRef(),gb=React.useRef(),nl=React.useRef(),nr=React.useRef();
const R=520,TW=300,TH=100,SP=(TH+22)/R*180/Math.PI,STEPMS=1700;
const ease=x=>x<.55?0:(()=>{const u=(x-.55)/.45;return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2})();
const place=(els,list,off)=>{const loop=list.length*SP;let best=null,bd=1e9;list.forEach((it,i)=>{const el=els[i];if(!el)return;let a=md(i*SP+off,loop);if(a>loop/2)a-=loop;const near=Math.max(0,1-Math.abs(a)/SP);el.style.transform=`rotateX(${-a}deg) translateZ(${R}px) scale(${1+near*.1})`;el.style.opacity=Math.abs(a)>34?0:Math.max(.12,1-Math.abs(a)/34);if(!el._g)el._g=el.querySelector('[data-g]');if(el._g)el._g.style.opacity=near;if(Math.abs(a)<bd){bd=Math.abs(a);best=it[0]}});return best};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.1:1)-q.s)*.06;q.t+=dt*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;const k=Math.floor(q.t/STEPMS),fr=(q.t%STEPMS)/STEPMS;const k2=Math.floor((q.t+STEPMS/2)/STEPMS),fr2=((q.t+STEPMS/2)%STEPMS)/STEPMS;
const bl=place(RA.current,A,-(k+ease(fr))*SP),br=place(RB.current,C,(k2+ease(fr2))*SP);
if(bl!==q.nl&&nl.current){nl.current.textContent=bl;q.nl=bl}if(br!==q.nr&&nr.current){nr.current.textContent=br;q.nr=br}
const t=`translateZ(${-R}px) rotateX(${q.my*-5}deg) rotateY(${q.mx*10}deg)`;if(ga.current)ga.current.style.transform=t;if(gb.current)gb.current.style.transform=t});
const reel=(list,refs,g,left)=><div key={left?'l':'r'} style={{position:'absolute',top:200,bottom:120,[left?'left':'right']:0,width:W/2,perspective:1200,overflow:'hidden'}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:0,bottom:0,width:TW+60,marginLeft:-(TW+60)/2,background:'linear-gradient(180deg,#030809,#0A2224 50%,#030809)',borderLeft:'1px solid rgba(68,224,226,.35)',borderRight:'1px solid rgba(68,224,226,.35)'}}></div>
<div ref={g} style={{position:'absolute',left:'50%',top:'50%',width:0,height:0,transformStyle:'preserve-3d'}}>
{list.map(([n,id],i)=><div key={id} ref={el=>refs.current[i]=el} style={{position:'absolute',left:-TW/2,top:-TH/2,width:TW,height:TH,willChange:'transform,opacity'}}><Logo n={n} id={id} pad={18} style={{clipPath:'var(--clip-chamfer-md)'}}/><div data-g="1" aria-hidden="true" style={{position:'absolute',inset:-6,border:'2px solid #7FF0F1',clipPath:'var(--clip-chamfer-md)',boxShadow:'inset 0 0 18px rgba(68,224,226,.5)',opacity:0}}></div></div>)}
</div>
<div aria-hidden="true" style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#030809,transparent 30%,transparent 70%,#030809)',pointerEvents:'none'}}></div></div>;
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 55%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{reel(A,RA,ga,true)}{reel(C,RB,gb,false)}
<div aria-hidden="true" style={{position:'absolute',left:40,right:40,top:'calc(200px + (100% - 320px)/2)',height:2,marginTop:-1,background:'linear-gradient(90deg,transparent,#BFFAFB 15%,#BFFAFB 85%,transparent)',boxShadow:'0 0 24px #44E0E2',opacity:.7,zIndex:4}}></div>
{[-1,1].map(d=><div key={d} aria-hidden="true" style={{position:'absolute',[d<0?'left':'right']:28,top:'calc(200px + (100% - 320px)/2)',marginTop:-10,width:0,height:0,borderTop:'10px solid transparent',borderBottom:'10px solid transparent',[d<0?'borderLeft':'borderRight']:'14px solid #44E0E2',filter:'drop-shadow(0 0 8px #44E0E2)',zIndex:4}}></div>)}
<TopFade/><Header/>
{[[A.length,true,nl],[C.length,false,nr]].map(([n,left,r])=><div key={left?'l':'r'} style={{position:'absolute',bottom:30,[left?'left':'right']:0,width:W/2,zIndex:6,display:'flex',flexDirection:'column',gap:8,alignItems:'center'}}>
<Now r={r} left={true} label={left?'▲ INSTITUTION':'▼ INDUSTRY'}/>
<div style={{display:'flex',alignItems:'baseline',gap:10}}><span style={{font:'var(--text-display)',fontSize:34,lineHeight:1,color:'var(--fg-accent)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{left?'Academic institutions':'Corporate clients'}</span></div></div>)}
</section>;}

/* 4c - Inside panorama: the camera stands inside a 3D cylinder; institutions wrap the upper band, industry the lower, sweeping opposite ways */
function PPanorama(){const S=React.useRef({a:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0,nl:'',nr:''}),PA=React.useRef([]),PB=React.useRef([]),rig=React.useRef(),nl=React.useRef(),nr=React.useRef();
const R=1000,TW=184,TH=100,Y=118,PZ=420;
const place=(els,list,rot,y)=>{const sp=360/list.length;let best=null,bd=1e9;list.forEach((it,i)=>{const el=els[i];if(!el)return;let a=md(i*sp+rot+180,360)-180;const vis=Math.abs(a)<58;el.style.display=vis?'block':'none';if(!vis)return;el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;const near=Math.max(0,1-Math.abs(a)/sp);el.style.opacity=Math.min(1,(58-Math.abs(a))/12);if(!el._g)el._g=el.querySelector('[data-g]');if(el._g)el._g.style.opacity=near;if(Math.abs(a)<bd){bd=Math.abs(a);best=it[0]}});return best};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.007*q.s;q.mx+=(q.tx-q.mx)*.05;q.my+=(q.ty-q.my)*.05;
const bl=place(PA.current,A,q.a,-Y),br=place(PB.current,C,-q.a,Y);if(bl!==q.nl&&nl.current){nl.current.textContent=bl;q.nl=bl}if(br!==q.nr&&nr.current){nr.current.textContent=br;q.nr=br}
if(rig.current)rig.current.style.transform=`translateZ(${PZ}px) rotateX(${q.my*-4}deg) rotateY(${q.mx*-18}deg)`});
const band=(y,k)=><div key={k} aria-hidden="true" style={{position:'absolute',left:-R,top:y-1,width:2*R,height:2,transformStyle:'preserve-3d'}}>{Array.from({length:12},(_,i)=><div key={i} style={{position:'absolute',left:R-Math.PI*R/12,top:0,width:2*Math.PI*R/12+2,height:2,transform:`rotateY(${i*30}deg) translateZ(${-R}px)`,background:'linear-gradient(90deg,rgba(68,224,226,.2),#44E0E2,rgba(68,224,226,.2))',boxShadow:'0 0 12px #44E0E2'}}></div>)}</div>;
const tiles=(list,refs)=>list.map(([n,id],i)=><div key={id} ref={el=>refs.current[i]=el} style={{position:'absolute',left:-TW/2,top:-TH/2,width:TW,height:TH,willChange:'transform,opacity'}}><div aria-hidden="true" style={{position:'absolute',inset:-3,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)'}}></div><Logo n={n} id={id} pad={14} style={{clipPath:'var(--clip-chamfer-md)'}}/><div data-g="1" aria-hidden="true" style={{position:'absolute',inset:-14,background:'radial-gradient(closest-side,rgba(68,224,226,.5),transparent)',zIndex:-1,opacity:0}}></div></div>);
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 60% 50% at 50% 56%,#0B2628,#030809 75%)'}}><style>{CSS}</style>
<div style={{position:'absolute',left:0,right:0,top:150,bottom:120,perspective:760,overflow:'hidden'}}>
<div ref={rig} style={{position:'absolute',left:'50%',top:'50%',width:0,height:0,transformStyle:'preserve-3d'}}>
{band(-Y-TH/2-22,'t')}{band(0,'m')}{band(Y+TH/2+22,'b')}
{tiles(A,PA)}{tiles(C,PB)}
</div>
<div aria-hidden="true" style={{position:'absolute',inset:0,background:'linear-gradient(90deg,#030809,transparent 14%,transparent 86%,#030809)',pointerEvents:'none'}}></div></div>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:150,bottom:120,width:TW*1.5,marginLeft:-TW*.75,borderLeft:'1px solid rgba(68,224,226,.35)',borderRight:'1px solid rgba(68,224,226,.35)',background:'linear-gradient(90deg,rgba(68,224,226,.06),transparent 30%,transparent 70%,rgba(68,224,226,.06))',pointerEvents:'none'}}></div>
<TopFade/><Header/>
{[[A.length,true,nl],[C.length,false,nr]].map(([n,left,r])=><div key={left?'l':'r'} style={{position:'absolute',bottom:30,[left?'left':'right']:56,zIndex:6,display:'flex',flexDirection:'column',gap:10,alignItems:left?'flex-start':'flex-end',padding:'14px 18px',background:'rgba(3,8,9,.9)',border:'1px solid rgba(68,224,226,.3)',clipPath:'var(--clip-chamfer-sm)'}}>
<div style={{display:'flex',alignItems:'baseline',gap:12,flexDirection:left?'row':'row-reverse'}}><span style={{font:'var(--text-display)',fontSize:40,lineHeight:1,color:'var(--fg-accent)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)',whiteSpace:'nowrap'}}>{left?'Upper band · Institutions':'Lower band · Industry'}</span></div>
<Now r={r} left={left} label="IN FOCUS"/></div>)}
</section>;}

window.PARTNERS_V2.push(
['4a','Night highway',PHighway,'1d-style fly-through, opened up: a glowing road runs to a lit horizon. Institution billboards approach on the left, industry billboards recede on the right, with live “oncoming / ahead” readouts.'],
['4b','Slot reels',PReels,'2b-style tracks turned vertical: two 3D reels tick past a lit payline with a mechanical step-and-settle. Institutions roll up, industry rolls down; the logo on the payline is outlined and named.'],
['4c','Inside panorama',PPanorama,'You stand inside a 3D cylinder: institutions wrap the upper band, industry the lower, sweeping opposite ways around you. The logo in the centre focus window is highlighted and named.']);
})();
