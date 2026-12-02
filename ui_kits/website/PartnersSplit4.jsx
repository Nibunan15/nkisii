(()=>{
const {W,TEAL,sec,Logo}=window.NKP;
const {useLoop,ptr,Header,TopFade,Count,Tile,CSS}=window.NKP3;
const A=window.NK_ACAD,C=window.NK_CORP;

/* 3a - Split sphere: a globe of logos cut in two; each hemisphere rolls its own way, halves breathing apart */
const hemi=(n,side)=>Array.from({length:n},(_,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),ph=((i*137.508)%180-90)*Math.PI/180;return [side*Math.abs(Math.cos(ph))*r*.9+side*.1,y,Math.sin(ph)*r]});
const PA=hemi(A.length,-1),PC=hemi(C.length,1);
function PSphere(){const S=React.useRef({a:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0,t:0}),TA=React.useRef([]),TB=React.useRef([]),rig=React.useRef(),fl=React.useRef(),fr=React.useRef();
const R=250,TW=104,TH=56;
const place=(els,pts,a,gap)=>{const c=Math.cos(a),s=Math.sin(a);pts.forEach(([x,y,z],i)=>{const el=els[i];if(!el)return;const y2=y*c-z*s,z2=y*s+z*c;const d=(z2+1)/2;el.style.transform=`translate3d(${x*R+Math.sign(x)*gap}px,${y2*R}px,${z2*R}px) scale(${.7+d*.35})`;el.style.opacity=.15+.85*Math.pow(d,1.3);el.style.zIndex=Math.round(d*100)})};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.12:1)-q.s)*.06;q.a+=dt*.00035*q.s;q.t+=dt;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;const gap=70+28*Math.sin(q.t*.0012);
place(TA.current,PA,q.a,gap);place(TB.current,PC,-q.a,gap);
if(fl.current)fl.current.style.transform=`translateX(${-gap}px) rotateY(90deg)`;if(fr.current)fr.current.style.transform=`translateX(${gap}px) rotateY(90deg)`;
if(rig.current)rig.current.style.transform=`rotateX(${q.my*-10}deg) rotateY(${q.mx*22}deg)`});
const face=(ref)=><div ref={ref} aria-hidden="true" style={{position:'absolute',left:-R*.92,top:-R*.92,width:R*1.84,height:R*1.84,borderRadius:'50%',border:'2px solid rgba(68,224,226,.6)',background:'radial-gradient(closest-side,rgba(68,224,226,.22),rgba(68,224,226,.04) 70%,transparent)',boxShadow:'0 0 50px rgba(68,224,226,.25)'}}></div>;
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 60% 60% at 50% 58%,#0B2628,#030809 70%)'}}><style>{CSS}</style>
<div style={{position:'absolute',inset:0,perspective:1300,perspectiveOrigin:'50% 58%'}}>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:'58%',width:12,height:520,margin:'-260px 0 0 -6px',background:'linear-gradient(180deg,transparent,#E6FEFF 30%,#E6FEFF 70%,transparent)',filter:'blur(3px)',boxShadow:'0 0 60px 20px rgba(68,224,226,.45)'}}></div>
<div ref={rig} style={{position:'absolute',left:'50%',top:'58%',width:0,height:0,transformStyle:'preserve-3d'}}>
{face(fl)}{face(fr)}
{A.map(([n,id],i)=><Tile key={'a'+id} n={n} id={id} w={TW} h={TH} refFn={el=>TA.current[i]=el}/>)}
{C.map(([n,id],i)=><Tile key={'c'+id} n={n} id={id} w={TW} h={TH} refFn={el=>TB.current[i]=el}/>)}
</div></div>
<TopFade/><Header/><Count n={A.length} left/><Count n={C.length}/>
</section>;}

/* 3b - Isometric districts: two iso platforms of 3D blocks; a light wave lifts logo-topped blocks */
function PIso(){const S=React.useRef({t:0,s:1,hold:false,mx:0,my:0,tx:0,ty:0}),BA=React.useRef([]),BB=React.useRef([]),ra=React.useRef(),rb=React.useRef();
const SZ=68,G=10,COLS=5;
const wave=(els,n,t,cx,cy)=>{for(let i=0;i<n;i++){const el=els[i];if(!el)continue;const c=i%COLS,r=Math.floor(i/COLS);const d=Math.hypot(c-cx,r-cy);const k=(Math.sin(t*.0022-d*.9)+1)/2;el.style.transform=`translateZ(${14+k*46}px)`;if(!el._g)el._g=el.querySelector('[data-g]');if(el._g)el._g.style.opacity=Math.pow(k,3)}};
const root=useLoop(dt=>{const q=S.current;q.s+=((q.hold?.15:1)-q.s)*.06;q.t+=dt*q.s;q.mx+=(q.tx-q.mx)*.06;q.my+=(q.ty-q.my)*.06;wave(BA.current,A.length,q.t,2,2);wave(BB.current,C.length,q.t+900,2,2.5);
if(ra.current)ra.current.style.transform=`rotateX(${58+q.my*-6}deg) rotateZ(${-40+q.mx*8}deg) scale(.86)`;if(rb.current)rb.current.style.transform=`rotateX(${58+q.my*-6}deg) rotateZ(${40+q.mx*8}deg) scale(.86)`});
const side={position:'absolute',background:'linear-gradient(180deg,#123234,#061416)',border:'1px solid rgba(68,224,226,.3)',boxSizing:'border-box'};
const district=(list,refs,left)=>{const rows=Math.ceil(list.length/COLS),PW=COLS*(SZ+G)-G,PH=rows*(SZ+G)-G;return <div key={left?'l':'r'} style={{position:'absolute',top:170,bottom:90,[left?'left':'right']:0,width:W/2,perspective:1600}}>
<div ref={left?ra:rb} style={{position:'absolute',left:'50%',top:'52%',width:PW,height:PH,marginLeft:-PW/2,marginTop:-PH/2,transformStyle:'preserve-3d'}}>
<div aria-hidden="true" style={{position:'absolute',inset:-26,background:'#061719',border:'2px solid rgba(68,224,226,.55)',boxShadow:'0 0 60px rgba(68,224,226,.3)',backgroundImage:'linear-gradient(rgba(68,224,226,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.12) 1px,transparent 1px)',backgroundSize:'24px 24px'}}></div>
{list.map(([n,id],i)=>{const c=i%COLS,r=Math.floor(i/COLS);return <div key={id} ref={el=>refs.current[i]=el} style={{position:'absolute',left:c*(SZ+G),top:r*(SZ+G),width:SZ,height:SZ,transformStyle:'preserve-3d',willChange:'transform'}}>
<div style={{...side,left:0,top:SZ,width:SZ,height:60,transformOrigin:'top',transform:'rotateX(-90deg)'}}></div>
<div style={{...side,left:0,top:0,width:SZ,height:60,transformOrigin:'top',transform:'rotateX(-90deg)'}}></div>
<div style={{...side,left:SZ,top:0,width:60,height:SZ,transformOrigin:'left',transform:'rotateY(90deg)'}}></div>
<div style={{...side,left:0,top:0,width:60,height:SZ,transformOrigin:'left',transform:'rotateY(90deg)'}}></div>
<div style={{position:'absolute',inset:0}}><Logo n={n} id={id} pad={10} style={{boxShadow:'inset 0 0 0 2px rgba(68,224,226,.5)'}}/></div>
<div data-g="1" aria-hidden="true" style={{position:'absolute',inset:-6,border:'2px solid #7FF0F1',boxShadow:'0 0 24px #44E0E2',opacity:0,transform:'translateZ(1px)'}}></div>
</div>})}
</div></div>};
return <section ref={root} {...ptr(S,root)} onMouseEnter={()=>{S.current.hold=true}} onMouseLeave={()=>{S.current.hold=false}} style={{...sec,background:'radial-gradient(ellipse 70% 60% at 50% 60%,#0A2224,#030809 70%)'}}><style>{CSS}</style>
{district(A,BA,true)}{district(C,BB,false)}
<TopFade/><Header/><Count n={A.length} left/><Count n={C.length}/>
</section>;}

window.PARTNERS_V2.push(
['3a','Split sphere',PSphere,'A globe of logos cut in two: institutions form the left hemisphere, industry the right. Each half rolls its own way while the halves breathe apart around a light core. Cursor orbits the globe.'],
['3b','Isometric districts',PIso,'Two isometric 3D districts - institutions and industry. Every logo sits on a solid block; a light wave rolls across each platform, lifting and outlining the blocks it passes.']);
})();
