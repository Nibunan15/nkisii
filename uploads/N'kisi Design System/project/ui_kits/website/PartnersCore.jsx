(()=>{
const W=1280,H=760,TEAL='#44E0E2';
const src=id=>'https://drive.google.com/thumbnail?id='+id+'&sz=w400';
const eb={font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--fg-accent)'};
const h2={margin:0,font:'var(--text-display)',fontSize:50,lineHeight:1.04,color:'var(--fg-1)',textWrap:'balance'};
const sec={position:'relative',width:W,height:H,overflow:'hidden',background:'var(--ink-950)',boxSizing:'border-box'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));const eo=x=>1-Math.pow(1-clamp(x),3);
function useRaf(){const [t,setT]=React.useState(0);React.useEffect(()=>{let id,dead=false;const t0=performance.now();const f=()=>{if(dead)return;setT(performance.now()-t0);id=requestAnimationFrame(f)};id=requestAnimationFrame(f);return()=>{dead=true;cancelAnimationFrame(id)}},[]);return t;}
function useClock(){const t=useRaf();const c=React.useRef({v:0,last:0,hold:false,spd:1});const q=c.current;const dt=Math.min(80,t-q.last);q.last=t;q.spd+=((q.hold?.12:1)-q.spd)*.05;q.v+=dt*q.spd;return [q.v,t,v=>{q.hold=v}];}
function usePtr(){const p=React.useRef({x:0,y:0,tx:0,ty:0});const q=p.current;q.x+=(q.tx-q.x)*.06;q.y+=(q.ty-q.y)*.06;return [q,{onPointerMove:e=>{const r=e.currentTarget.getBoundingClientRect();q.tx=((e.clientX-r.left)/r.width-.5)*2;q.ty=((e.clientY-r.top)/r.height-.5)*2},onPointerLeave:()=>{q.tx=0;q.ty=0}}];}
const Logo=({n,id,pad=12,style})=><div title={n} style={{position:'absolute',inset:0,boxSizing:'border-box',padding:pad,background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',...style}}><img src={src(id)} alt={n} decoding="async" referrerPolicy="no-referrer" draggable="false" style={{maxWidth:'100%',maxHeight:'100%',objectFit:'contain',display:'block'}}/></div>;
/* tab switch: Institutions | Industry | All */
const Seg=({v,set,counts})=><div style={{display:'flex',border:'1px solid var(--border-2)'}}>{[['all','All partners',counts[0]+counts[1]],['acad','Institutions',counts[0]],['corp','Industry',counts[1]]].map(([k,l,n])=><button key={k} onClick={()=>set(k)} style={{all:'unset',cursor:'pointer',padding:'10px 16px',display:'flex',gap:8,alignItems:'baseline',background:v===k?TEAL:'transparent',color:v===k?'#04191A':'var(--fg-2)',font:'600 14px/1 var(--font-sans)',transition:'background .3s,color .3s'}}>{l}<span style={{fontFamily:'var(--font-mono)',fontSize:12,opacity:.75}}>{n}</span></button>)}</div>;
const Stats=({a,c,row})=><div style={{display:'flex',flexDirection:row?'row':'column',gap:row?40:18}}>{[[a,'Academic institutions'],[c,'Corporate clients']].map(([n,l])=><div key={l} style={{display:'flex',alignItems:'baseline',gap:12}}><span style={{font:'var(--text-display)',fontSize:48,lineHeight:1,color:'var(--fg-accent)'}}>{n}+</span><span style={{font:'var(--text-label)',color:'var(--fg-3)',letterSpacing:'.12em',textTransform:'uppercase'}}>{l}</span></div>)}</div>;
const Head=({center})=><div style={{display:'flex',flexDirection:'column',gap:14,alignItems:center?'center':'flex-start',textAlign:center?'center':'left'}}><span style={eb}>Trusted by institutions &amp; industry</span><h2 style={h2}>Our partners in growth</h2></div>;
window.NKP={W,H,TEAL,src,eb,h2,sec,clamp,eo,useRaf,useClock,usePtr,Logo,Seg,Stats,Head};
})();
