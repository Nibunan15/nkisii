/* N'kisi - Home · Our Services, phone layout of the desktop "Cinema coverflow" (same cards, stage, motion). Needs gsap. */
(()=>{
const CSS=`#svm{position:relative;overflow:hidden;background:radial-gradient(ellipse 90% 50% at 50% 46%,#0C2426 0%,#061012 72%);padding:64px 0 56px;border-bottom:1px solid var(--border-1)}
#svm .hd{padding:0 20px;display:flex;flex-direction:column;gap:14px;position:relative;z-index:3}
#svm .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
#svm h2{margin:0;font:var(--text-display);font-size:clamp(36px,10vw,48px);line-height:1.04;color:var(--fg-1)}
#svm .lead{margin:0;color:var(--fg-2);font-size:16px;line-height:1.6}
#svm .cone{position:absolute;left:50%;top:120px;width:340px;height:560px;margin-left:-170px;background:conic-gradient(from 166deg at 50% 0%,transparent 0deg,rgba(140,237,237,.09) 12deg,rgba(140,237,237,.14) 14deg,rgba(140,237,237,.09) 16deg,transparent 28deg);pointer-events:none;z-index:1}
#svm .dust i{position:absolute;width:3px;height:3px;border-radius:50%;background:#8CEDED;opacity:.2;pointer-events:none}
#svm .stg{position:relative;height:330px;margin-top:36px;perspective:1100px;z-index:2;touch-action:pan-y}
#svm .cd{position:absolute;left:50%;top:10px;width:270px;height:300px;margin-left:-135px;overflow:hidden;background:#071314;border:1px solid var(--border-1);box-shadow:0 30px 70px rgba(0,0,0,.6);will-change:transform;cursor:pointer}
#svm .cd img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#svm .cd:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(3,8,9,.92) 8%,rgba(3,8,9,.15) 60%)}
#svm .cd.on{border-color:#44E0E2;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 40px rgba(68,224,226,.25)}
#svm .tg{position:absolute;left:14px;top:14px;z-index:2;display:flex;gap:6px;align-items:center;padding:6px 9px;background:rgba(3,8,9,.75);color:#44E0E2;font:700 10px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase}
#svm .ct{position:absolute;left:16px;right:16px;bottom:16px;z-index:2;display:flex;flex-direction:column;gap:8px}
#svm .ct .n{font:700 12px/1 var(--font-mono);color:#44E0E2}#svm .ct b{font:600 22px/1.15 'Zilla Slab',Georgia,serif;color:#fff;text-wrap:balance}
#svm .gl{position:absolute;top:0;bottom:0;width:40%;left:-60%;z-index:3;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);pointer-events:none}
#svm .flr{position:absolute;left:50%;top:300px;width:300px;height:40px;margin-left:-150px;background:radial-gradient(closest-side,rgba(68,224,226,.25),transparent);filter:blur(8px)}
#svm .info{padding:24px 20px 0;display:flex;flex-direction:column;gap:12px;position:relative;z-index:3;min-height:120px}
#svm .info p{margin:0;color:var(--fg-2);font-size:15.5px;line-height:1.6}
#svm .bar{display:flex;gap:5px}#svm .bar i{flex:1;height:2px;background:rgba(255,255,255,.14);overflow:hidden}#svm .bar b{display:block;height:100%;background:#44E0E2;transform-origin:0 50%;transform:scaleX(0)}
#svm .nv{padding:20px 20px 0;display:flex;align-items:center;gap:10px;position:relative;z-index:3}
#svm .nv .c{font:700 13px/1 var(--font-mono);color:var(--fg-3);margin-right:auto}#svm .nv .c b{color:#44E0E2}
#svm .nv button{all:unset;cursor:pointer;width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--border-2);color:var(--fg-1);font:600 16px/1 var(--font-sans)}#svm .nv button:active{background:rgba(68,224,226,.12)}
#svm .ctas{padding:20px 20px 0;display:flex;gap:10px;position:relative;z-index:3}
#svm .btn{flex:1;display:inline-flex;align-items:center;justify-content:center;height:48px;font:600 15px/1 var(--font-sans);text-decoration:none;border:0;cursor:pointer}
#svm .btn.p{background:#44E0E2;color:#04191A;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)}#svm .btn.s{background:none;border:1px solid var(--border-2);color:var(--fg-1)}`;
function build(el,{onEnquire,onAll}){const SV=window.NK_SV||[];const N=SV.length;if(!N)return;
el.innerHTML=`<i class="cone"></i><div class="dust">${Array.from({length:16},(_,i)=>`<i style="left:${(i*61)%100}%;top:${(i*37)%100}%"></i>`).join('')}</div>
<div class="hd"><span class="eb">Our expertise</span><h2>Our Services</h2><p class="lead">Consulting and training programmes for people, performance and organizational excellence.</p></div>
<div class="stg"><i class="flr"></i>${SV.map((v,i)=>`<article class="cd" data-i="${i}"><img src="${v.img}" alt="" referrerpolicy="no-referrer" loading="lazy"><span class="tg">${v.k}</span><div class="ct"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${v.t}</b></div><i class="gl"></i></article>`).join('')}</div>
<div class="info"><div class="bar">${SV.map(()=>'<i><b></b></i>').join('')}</div><p class="ds"></p></div>
<div class="nv"><span class="c"><b class="ci">01</b> / ${String(N).padStart(2,'0')}</span><button type="button" class="pv" aria-label="Previous service">←</button><button type="button" class="nx" aria-label="Next service">→</button></div>
<div class="ctas"><button type="button" class="btn s al">All services</button><button type="button" class="btn p en">Enquire now</button></div>`;
const $=q=>el.querySelector(q),$$=q=>[...el.querySelectorAll(q)],cds=$$('.cd'),bb=$$('.bar b'),ds=$('.ds'),ci=$('.ci');let cur=0,tm=null,live=false;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,D=RM?0:.9;
const lay=(anim)=>cds.forEach((c,i)=>{let o=i-cur;if(o>N/2)o-=N;if(o<-N/2)o+=N;const a=Math.abs(o);gsap.to(c,{x:o*150,z:-a*180,rotationY:o*-34,scale:a?.86:1,opacity:a>2?0:1-a*.25,filter:a?`blur(${Math.min(3,a*1.6)}px) brightness(.6)`:'blur(0px) brightness(1)',zIndex:10-a,duration:anim?D:0,ease:'expo.out'});c.classList.toggle('on',!a)});
const prog=()=>{gsap.killTweensOf(bb);bb.forEach((b,j)=>gsap.set(b,{scaleX:j<cur?1:0}));if(live&&!RM)gsap.fromTo(bb[cur],{scaleX:0},{scaleX:1,duration:3.6,ease:'none',onComplete:()=>go(cur+1)})};
const go=i=>{cur=(i+N)%N;lay(true);ci.textContent=String(cur+1).padStart(2,'0');gsap.fromTo(ds,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'power3.out'});ds.textContent=SV[cur].d;if(!RM)gsap.fromTo($('.gl',cds[cur]),{left:'-60%'},{left:'120%',duration:1.1,delay:.4,ease:'power2.inOut'});prog()};
cds.forEach((c,i)=>c.addEventListener('click',()=>{if(i!==cur)go(i)}));
$('.pv').addEventListener('click',()=>go(cur-1));$('.nx').addEventListener('click',()=>go(cur+1));
$('.al').addEventListener('click',()=>onAll&&onAll());$('.en').addEventListener('click',()=>onEnquire&&onEnquire());
let sx=null;const st=$('.stg');st.addEventListener('pointerdown',e=>sx=e.clientX);st.addEventListener('pointerup',e=>{if(sx!==null){const d=e.clientX-sx;if(Math.abs(d)>40)go(cur+(d<0?1:-1))}sx=null});
lay(false);ds.textContent=SV[0].d;
const io=new IntersectionObserver(es=>{live=es[0].isIntersecting;prog()},{threshold:.3});io.observe(el);
if(!RM){$$('.dust i').forEach((d,i)=>gsap.to(d,{y:-60-i*4,x:'+=12',duration:6+i%5,ease:'sine.inOut',yoyo:true,repeat:-1}));
 gsap.from($$('.hd>*'),{opacity:0,y:20,duration:.8,stagger:.1,ease:'expo.out',scrollTrigger:window.ScrollTrigger?{trigger:el,start:'top 80%'}:undefined});
 gsap.from(cds,{opacity:0,z:-500,duration:1.2,stagger:.06,ease:'expo.out',scrollTrigger:window.ScrollTrigger?{trigger:$('.stg'),start:'top 85%'}:undefined})}}
function FlowMobile(props){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m||!window.gsap)return;el.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);if(!document.getElementById('svm-css')){const s=document.createElement('style');s.id='svm-css';s.textContent=CSS;document.head.appendChild(s)}build(el,props)},[]);return React.createElement('section',{ref,id:'services',className:'svm-host'},React.createElement('div',{id:'svm'}))}
window.FlowMobile=function(props){const ref=React.useRef(null);React.useEffect(()=>{const host=ref.current;if(!host||host.__m||!window.gsap)return;host.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);if(!document.getElementById('svm-css')){const s=document.createElement('style');s.id='svm-css';s.textContent=CSS;document.head.appendChild(s)}build(host,props)},[]);return React.createElement('section',{ref,id:'svm'})};
})();
