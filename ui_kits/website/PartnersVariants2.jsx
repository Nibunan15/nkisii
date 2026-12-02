(()=>{
const {W,H,TEAL,sec,eo,useClock,usePtr,Logo,Stats,Head,eb}=window.NKP;
const A=window.NK_ACAD,C=window.NK_CORP;

/* 1c — Twin towers: two vertical 3D drums, institutions left, industry right, spinning opposite */
function PTowers(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1600);const [hov,setHov]=React.useState(-1);
const tower=(L,cx,dir,lbl,k)=>{const per=10,rows=Math.ceil(L.length/per),R=260,TW=150,TH=86;const on=hov===-1||hov===k;
return <div key={k} onMouseEnter={()=>setHov(k)} onMouseLeave={()=>setHov(-1)} style={{position:'absolute',left:cx-300,top:170,width:600,height:520}}>
<div style={{position:'absolute',left:300,top:250,width:0,height:0,transformStyle:'preserve-3d',transform:`rotateX(${-8+m.y*-6}deg)`}}>
{Array.from({length:rows},(_,r)=><div key={r} style={{position:'absolute',transformStyle:'preserve-3d',transform:`translateY(${(r-(rows-1)/2)*(TH+18)+(1-intro)*120*(r%2?1:-1)}px) rotateY(${dir*(v*.012+r*18)+m.x*20}deg)`}}>
{L.slice(r*per,r*per+per).map(([n,id],i)=><div key={id} style={{position:'absolute',left:-TW/2,top:-TH/2,width:TW,height:TH,transform:`rotateY(${i*360/per}deg) translateZ(${R}px)`,backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}><Logo n={n} id={id} pad={10} style={{clipPath:'var(--clip-chamfer-sm)',opacity:on?1:.35,transition:'opacity .5s'}}/></div>)}</div>)}
</div>
<div style={{position:'absolute',left:0,right:0,bottom:-6,display:'flex',justifyContent:'center',alignItems:'baseline',gap:12}}><span style={{font:'var(--text-display)',fontSize:40,lineHeight:1,color:on?'var(--fg-accent)':'var(--fg-3)',transition:'color .5s'}}>{L.length}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)'}}>{lbl}</span></div>
<div aria-hidden="true" style={{position:'absolute',left:100,right:100,bottom:30,height:50,background:'radial-gradient(closest-side,rgba(68,224,226,'+(on?.35:.1)+'),transparent)',transition:'background .5s'}}></div>
</div>};
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,perspective:1200}}>
<div style={{position:'absolute',left:0,right:0,top:52,display:'flex',justifyContent:'center',zIndex:5}}><Head center/></div>
<div aria-hidden="true" style={{position:'absolute',left:'50%',top:220,bottom:80,width:1,background:'linear-gradient(transparent,rgba(68,224,226,.5),transparent)'}}></div>
{tower(A,330,1,'Academic institutions',0)}{tower(C,950,-1,'Corporate clients',1)}
</section>;}

/* 1d — Partner corridor v2: lit hyper-corridor with wall panels, light rails, speed streaks and a portal */
const STREAKS=Array.from({length:40},(_,i)=>({x:((i*137)%1000)-500,y:((i*71)%440)-220,o:(i*397)%3600,l:120+(i*53)%260}));
function PCorridor(){const [v,t,hold]=useClock();const [m,ph]=usePtr();const intro=eo(t/1600);const SP=320,LEN=SP*14,WX=560,WH=300,spd=.5;
const zOf=(o)=>((o+v*spd)%LEN)-LEN+620;
const fadeOf=z=>Math.max(0,Math.min(1,(z+LEN-620)/1200)*Math.min(1,(680-z)/380));
const wall=(L,side)=>L.map(([n,id],i)=>{const row=i%2;const z=zOf(i*LEN/L.length);const f=fadeOf(z);const near=Math.max(0,Math.min(1,(z+300)/700));
return <div key={id} style={{position:'absolute',left:side<0?-WX:WX,top:row?40:-150,width:0,height:0,transformStyle:'preserve-3d',transform:`translateZ(${z}px) rotateY(${side*-90}deg)`,opacity:f*intro}}>
<div style={{position:'absolute',left:-130,top:0,width:260,height:120,transform:'translateZ(2px)'}}>
<div aria-hidden="true" style={{position:'absolute',inset:-6,clipPath:'var(--clip-chamfer-md)',background:`linear-gradient(135deg,rgba(68,224,226,${.35+near*.6}),rgba(68,224,226,.05) 50%,rgba(68,224,226,${.25+near*.5}))`}}></div>
<Logo n={n} id={id} pad={16} style={{clipPath:'var(--clip-chamfer-md)'}}/>
<div aria-hidden="true" style={{position:'absolute',inset:0,clipPath:'var(--clip-chamfer-md)',background:'linear-gradient(115deg,transparent 40%,rgba(68,224,226,.22) 50%,transparent 60%)',backgroundSize:'300% 100%',backgroundPosition:`${(z/6)%300}% 0`,pointerEvents:'none'}}></div>
<div aria-hidden="true" style={{position:'absolute',left:0,right:0,top:'100%',height:60,marginTop:10,transform:'scaleY(-1)',opacity:.18,background:'#fff',clipPath:'var(--clip-chamfer-md)',WebkitMaskImage:'linear-gradient(0deg,#000,transparent)',maskImage:'linear-gradient(0deg,#000,transparent)'}}></div>
</div></div>});
const plane=({key,...st})=><div key={key} aria-hidden="true" style={{position:'absolute',transformStyle:'preserve-3d',...st}}></div>;
const grid=(c)=>({backgroundImage:`linear-gradient(rgba(68,224,226,${c}) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,${c}) 1px,transparent 1px)`,backgroundSize:'80px 80px',backgroundPosition:`0 ${(v*spd)%80}px`});
const fog={WebkitMaskImage:'linear-gradient(0deg,#000 0%,rgba(0,0,0,.6) 30%,transparent 85%)',maskImage:'linear-gradient(0deg,#000 0%,rgba(0,0,0,.6) 30%,transparent 85%)'};
const rail=(x,y,k)=>plane({key:k,left:x-1,top:y-1,width:3,height:LEN,transformOrigin:'top',transform:'translateZ(620px) rotateX(90deg)',background:'linear-gradient(0deg,'+TEAL+',rgba(68,224,226,.0) 80%)',boxShadow:'0 0 18px '+TEAL});
const pulse=.5+.5*Math.sin(t/600);
return <section {...ph} onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} style={{...sec,background:'#030809'}}>
<div style={{position:'absolute',inset:0,perspective:640,perspectiveOrigin:`${50+m.x*10}% ${50+m.y*8}%`}}>
<div style={{position:'absolute',left:'50%',top:'50%',width:0,height:0,transformStyle:'preserve-3d',transform:`rotateZ(${m.x*-2}deg)`}}>
{plane({left:-WX,top:WH/2+40,width:WX*2,height:LEN,transformOrigin:'top',transform:'translateZ(620px) rotateX(90deg)',background:'linear-gradient(0deg,rgba(12,40,42,.9),#030809 80%)',...grid(.22),...fog})}
{plane({left:-WX,top:-WH/2-140,width:WX*2,height:LEN,transformOrigin:'top',transform:'translateZ(620px) rotateX(90deg)',...grid(.1),...fog})}
{[-1,1].map(sd=>plane({key:'w'+sd,left:sd*WX,top:-WH/2-140,width:LEN,height:WH+180,transformOrigin:'left',transform:`translateZ(620px) rotateY(${90}deg)`,background:'linear-gradient(270deg,transparent 20%,rgba(10,30,32,.85))',...{backgroundImage:'linear-gradient(90deg,rgba(68,224,226,.12) 1px,transparent 1px)',backgroundSize:SP/2+'px 100%',backgroundPosition:`${-(v*spd)%(SP/2)}px 0`},WebkitMaskImage:'linear-gradient(270deg,transparent 15%,#000 70%)',maskImage:'linear-gradient(270deg,transparent 15%,#000 70%)'}))}
{rail(-WX,WH/2+40,'r1')}{rail(WX,WH/2+40,'r2')}{rail(-WX,-WH/2-140,'r3')}{rail(WX,-WH/2-140,'r4')}
{STREAKS.map((p,i)=>{const z=zOf(p.o*1.3);const f=fadeOf(z);return <span key={i} aria-hidden="true" style={{position:'absolute',left:p.x,top:p.y,width:2,height:p.l,transformOrigin:'top',transform:`translateZ(${z}px) rotateX(90deg)`,background:'linear-gradient(0deg,rgba(160,250,251,.9),transparent)',opacity:f*.7}}></span>})}
{[0,1,2,3].map(k=>{const z=-LEN+620+k*90;return <div key={'pt'+k} aria-hidden="true" style={{position:'absolute',left:-WX,top:-WH/2-140,width:WX*2,height:WH+180,boxSizing:'border-box',transform:`translateZ(${z}px)`,border:'3px solid rgba(68,224,226,'+(.25+pulse*.35-k*.06)+')',clipPath:'polygon(60px 0,100% 0,100% calc(100% - 60px),calc(100% - 60px) 100%,0 100%,0 60px)',boxShadow:'inset 0 0 120px rgba(68,224,226,.25)'}}></div>})}
{wall(A,-1)}{wall(C,1)}
</div></div>
<div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(ellipse 22% 26% at 50% 50%,rgba(68,224,226,'+(.18+pulse*.1)+'),transparent 70%),radial-gradient(ellipse 80% 80% at 50% 50%,transparent 55%,rgba(0,0,0,.85))'}}></div>
<div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',opacity:.07,backgroundImage:'repeating-linear-gradient(0deg,#fff 0 1px,transparent 1px 3px)'}}></div>
<div style={{position:'absolute',left:'50%',top:'50%',transform:`translate(-50%,-50%) translate(${m.x*-8}px,${m.y*-6}px)`,zIndex:5,display:'flex',flexDirection:'column',alignItems:'center',gap:14,textAlign:'center',padding:'26px 34px',background:'rgba(3,8,9,.55)',backdropFilter:'blur(6px)',WebkitBackdropFilter:'blur(6px)',border:'1px solid rgba(68,224,226,.35)',clipPath:'var(--clip-chamfer-md)',opacity:intro}}>
<span style={eb}>Trusted by institutions &amp; industry</span><h2 style={{margin:0,font:'var(--text-display)',fontSize:44,lineHeight:1.05,color:'var(--fg-1)',maxWidth:420}}>Our partners in growth</h2></div>
{[[A.length,'Academic institutions','left',-1],[C.length,'Corporate clients','right',1]].map(([n,l,side,d])=><div key={l} style={{position:'absolute',[side]:56,bottom:40,zIndex:5,display:'flex',flexDirection:'column',alignItems:d<0?'flex-start':'flex-end',gap:8,padding:'16px 20px',borderLeft:d<0?'2px solid '+TEAL:'none',borderRight:d>0?'2px solid '+TEAL:'none',background:'linear-gradient('+(d<0?90:270)+'deg,rgba(68,224,226,.12),transparent)'}}>
<span style={{font:'700 12px/1 var(--font-mono)',color:'var(--fg-accent)',letterSpacing:'.14em'}}>{d<0?'◀ LEFT WALL':'RIGHT WALL ▶'}</span><span style={{font:'var(--text-display)',fontSize:46,lineHeight:1,color:'var(--fg-1)'}}>{n}+</span><span style={{font:'var(--text-label)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-2)'}}>{l}</span></div>)}
<div style={{position:'absolute',top:28,left:0,right:0,display:'flex',justifyContent:'center',zIndex:5}}><span style={{font:'700 11px/1 var(--font-mono)',letterSpacing:'.2em',color:'var(--fg-3)'}}>HOVER TO SLOW · MOVE TO STEER</span></div>
</section>;}

window.PARTNERS_V2=[
['1c','Twin towers',PTowers,'Two spinning 3D logo towers side by side — institutions left, industry right — with stacked rows rotating at offset angles. Hover a tower to spotlight it.']];
})();
