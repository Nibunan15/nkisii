(()=>{
const {W,H,TEAL,sec,eo,useClock,usePtr,Logo,Seg,Stats,Head,eb}=window.NKP;
const A=window.NK_ACAD,C=window.NK_CORP;

/* 1a - Twin orbits: academic inner ring + corporate outer ring, counter-rotating in 3D */
function PTwinOrbit(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1800);const [f,setF]=React.useState('all');
const ring=(L,R,dir,TW,TH,key,on)=>{const n=L.length;return <div key={key} style={{position:'absolute',transformStyle:'preserve-3d',transform:`rotateZ(${dir*v*.006}deg)`}}>
<div aria-hidden="true" style={{position:'absolute',left:-R,top:-R,width:R*2,height:R*2,borderRadius:'50%',border:'1px solid rgba(68,224,226,'+(on?.35:.08)+')',transition:'border-color .6s'}}></div>
{L.map(([nm,id],i)=>{const a=i*360/n;return <div key={id} style={{position:'absolute',left:-TW/2,top:-TH/2,width:TW,height:TH,transformStyle:'preserve-3d',transform:`rotateZ(${a}deg) translateY(${-R}px) rotateZ(${-a-dir*v*.006}deg) rotateX(${-62-m.y*8}deg)`}}>
<Logo n={nm} id={id} pad={8} style={{clipPath:'var(--clip-chamfer-sm)',opacity:on?1:.12,filter:on?'none':'grayscale(1)',transform:`scale(${on?1:.8})`,transition:'opacity .6s,transform .6s,filter .6s',boxShadow:'0 10px 24px rgba(0,0,0,.5)'}}/></div>})}</div>};
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'radial-gradient(ellipse 50% 50% at 50% 58%,#0E2A2C,var(--ink-950) 70%)'}}>
<div style={{position:'absolute',left:0,right:0,top:56,display:'flex',flexDirection:'column',alignItems:'center',gap:20,zIndex:20}}><Head center/><Seg v={f} set={setF} counts={[A.length,C.length]}/></div>
<div style={{position:'absolute',left:'50%',top:470,width:0,height:0,perspective:1300}}>
<div style={{position:'absolute',transformStyle:'preserve-3d',transform:`rotateX(${62+m.y*8}deg) rotateZ(${m.x*10}deg) scale(${.6+intro*.4})`}}>
<div aria-hidden="true" style={{position:'absolute',left:-120,top:-120,width:240,height:240,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(68,224,226,.55),rgba(68,224,226,.08) 70%,transparent)'}}></div>
{ring(A,250,1,104,62,'a',f!=='corp')}{ring(C,430,-1,124,70,'c',f!=='acad')}
</div></div>
<div style={{position:'absolute',left:96,right:96,bottom:44,display:'flex',justifyContent:'space-between',alignItems:'flex-end',zIndex:20}}><Stats a={A.length} c={C.length} row/><span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',textTransform:'uppercase'}}>Inner · Institutions &nbsp;/&nbsp; Outer · Industry</span></div>
</section>;}

/* 1b - Flip wall: every tile has an institution on the front and a company on the back; waves flip the wall */
function PFlipWall(){const [m,ph]=usePtr();const [side,setSide]=React.useState(0);const [hold,setHold]=React.useState(false);const [orig,setOrig]=React.useState([0,0]);
const COLS=8,ROWS=4,N=COLS*ROWS;
React.useEffect(()=>{if(hold)return;const id=setInterval(()=>{setOrig([Math.floor(Math.random()*COLS),Math.floor(Math.random()*ROWS)]);setSide(s=>s+1)},4200);return()=>clearInterval(id)},[hold]);
const flipTo=k=>{const cur=side%2;if(cur!==k){setOrig([0,0]);setSide(side+1)}};
const isCorp=side%2===1;
return <section {...ph} style={{...sec,padding:'64px 96px 56px',display:'flex',flexDirection:'column',gap:34}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:40}}><div style={{display:'flex',flexDirection:'column',gap:14}}><span style={eb}>Trusted by institutions &amp; industry</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.04,color:'var(--fg-1)'}}>Our partners in growth</h2></div>
<div style={{display:'flex',border:'1px solid var(--border-2)'}}>{[['Institutions',A.length],['Industry',C.length]].map(([l,n],k)=><button key={l} onClick={()=>{setHold(true);flipTo(k)}} style={{all:'unset',cursor:'pointer',padding:'12px 18px',display:'flex',gap:10,alignItems:'baseline',background:(isCorp?1:0)===k?TEAL:'transparent',color:(isCorp?1:0)===k?'#04191A':'var(--fg-2)',font:'600 15px/1 var(--font-sans)',transition:'all .4s'}}>{l}<span style={{fontFamily:'var(--font-mono)',fontSize:13}}>{n}+</span></button>)}</div></div>
<div onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} style={{flex:1,perspective:1600}}>
<div style={{height:'100%',display:'grid',gridTemplateColumns:`repeat(${COLS},minmax(0,1fr))`,gridTemplateRows:`repeat(${ROWS},minmax(0,1fr))`,gap:14,transformStyle:'preserve-3d',transform:`rotateX(${10-m.y*8}deg) rotateY(${m.x*10}deg)`}}>
{Array.from({length:N},(_,i)=>{const x=i%COLS,y=Math.floor(i/COLS);const d=Math.hypot(x-orig[0],y-orig[1]);const a=A[i%A.length],c=C[i%C.length];
return <div key={i} style={{position:'relative',transformStyle:'preserve-3d',transform:`rotateX(${side*180}deg)`,transition:`transform 1s ${d*.07}s cubic-bezier(.7,0,.2,1)`}}>
<Logo n={a[0]} id={a[1]} style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',clipPath:'var(--clip-chamfer-sm)'}}/>
<Logo n={c[0]} id={c[1]} style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',clipPath:'var(--clip-chamfer-sm)',transform:'rotateX(180deg)'}}/></div>})}
</div></div>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><Stats a={A.length} c={C.length} row/><span key={side} style={{font:'var(--text-label)',color:'var(--fg-accent)',letterSpacing:'.12em',textTransform:'uppercase'}}>Now showing · {isCorp?'Corporate clients':'Academic collaborators'}</span></div>
</section>;}

window.PARTNERS_V1=[
['1a','Twin orbits',PTwinOrbit,'Two counter-rotating 3D rings: institutions on the inner orbit, industry on the outer. The filter dims the other ring; tilts with the cursor, slows on hover.'],
['1b','Flip wall',PFlipWall,'Every tile carries an institution on the front and a company on the back. A ripple wave flips the wall every 4s from a random point; the toggle flips it on demand.']];
})();
