/* N'kisi — Home · About us (editorial, GSAP). Mounted by Site.jsx when present; MosaicHome is the fallback. */
(()=>{
const H=['We are a leading','consulting firm in India','under startups.'];
const P0='N’kisi Global Consulting is a transformation-driven consulting firm focused on enhancing people, performance, and organizational excellence.';
const CH=[['01','Who we are','users','A transformation-driven consulting firm focused on enhancing people, performance, and organizational excellence.'],['02','Our approach','compass','Strategic thinking, behavioral science and practical business insight — for sustainable growth and measurable impact.'],['03','Our commitment','target','We empower individuals and organizations to adapt, lead, and thrive in an evolving business environment.']];
const VAL=['People','Performance','Excellence','Transformation','Strategy','Growth'];
const CSS=`#about.hab{position:relative;overflow:hidden;background:#061012;border-bottom:1px solid var(--border-1)}
#about.hab .in{position:relative;z-index:2;max-width:var(--container,1280px);margin:0 auto;padding:40px var(--gutter,24px) 104px;box-sizing:border-box;display:flex;flex-direction:column;gap:56px}
#about.hab .rule{position:relative;display:flex;justify-content:space-between;gap:24px;padding:16px 0}#about.hab .rule .ln{position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--border-1);transform-origin:0 50%}
#about.hab .mono{font:700 11px/1.2 var(--font-mono);letter-spacing:.16em;color:var(--fg-3);text-transform:uppercase}
#about.hab .gd{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(40px,6vw,96px);align-items:center}
#about.hab .tx{display:flex;flex-direction:column;gap:28px}
#about.hab .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
#about.hab h2{margin:0;font:800 clamp(40px,5vw,80px)/1 var(--font-sans);letter-spacing:-.045em;color:var(--fg-1)}
#about.hab h2 .m{display:block;overflow:hidden;padding-bottom:.2em;margin-bottom:-.18em}#about.hab h2 .m>span{display:block}
#about.hab h2 .w2{font:italic 400 1.04em/1 'Zilla Slab',Georgia,serif;letter-spacing:-.02em;color:var(--fg-2)}
#about.hab h2 .acc{position:relative;display:inline-block;font-family:'Zilla Slab',Georgia,serif;font-weight:600;letter-spacing:-.02em;color:#44E0E2;padding-bottom:.08em}
#about.hab .ul{position:absolute;left:0;right:.1em;bottom:0;height:.055em;background:#44E0E2;transform-origin:0 50%;box-shadow:0 0 16px rgba(68,224,226,.5)}
#about.hab .rv{margin:0;max-width:560px;font:500 clamp(19px,1.7vw,24px)/1.5 var(--font-sans);letter-spacing:-.01em;color:var(--fg-1);text-wrap:pretty}#about.hab .rv .w{opacity:.16}
#about.hab .ctas{display:flex;gap:12px;flex-wrap:wrap}
#about.hab .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 24px;font:600 15px/1 var(--font-sans);text-decoration:none;cursor:pointer;border:0;transition:background .25s,border-color .25s,color .25s}
#about.hab .btn.p{background:#44E0E2;color:#04191A;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)}#about.hab .btn.p:hover{background:#7FF0F1;color:#04191A}
#about.hab .btn.s{background:none;border:1px solid var(--border-2);color:var(--fg-1)}#about.hab .btn.s:hover{border-color:#44E0E2;color:#44E0E2}#about.hab .btn .ar{display:inline-block;transition:transform .3s}#about.hab .btn:hover .ar{transform:translateX(4px)}
#about.hab .stg{position:relative}#about.hab .fw{position:relative}
#about.hab .fr{position:relative;aspect-ratio:4/4.4;overflow:hidden;background:radial-gradient(90% 80% at 50% 42%,#123236,#081416 72%);box-shadow:0 50px 100px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.06)}
#about.hab .fr:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(68,224,226,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,.07) 1px,transparent 1px);background-size:48px 48px;-webkit-mask:radial-gradient(ellipse at center,#000 10%,transparent 70%);mask:radial-gradient(ellipse at center,#000 10%,transparent 70%)}
#about.hab .ring{position:absolute;left:50%;top:46%;width:72%;aspect-ratio:1;margin-left:-36%;transform:translateY(-50%);border:1px solid rgba(68,224,226,.22);border-radius:50%}#about.hab .ring.r2{width:52%;margin-left:-26%;border-style:dashed;border-color:rgba(68,224,226,.16)}
#about.hab .mk{position:absolute;left:50%;top:46%;width:46%;transform:translate(-50%,-50%);filter:drop-shadow(0 30px 60px rgba(0,0,0,.5)) drop-shadow(0 0 40px rgba(68,224,226,.25))}
#about.hab .vw{position:absolute;left:0;right:0;bottom:0;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;background:linear-gradient(0deg,rgba(3,8,9,.85),transparent);z-index:2}
#about.hab .vw .cur{display:inline-block;height:1.2em;overflow:hidden;font:italic 500 22px/1.2 'Zilla Slab',Georgia,serif;color:#fff;min-width:9em}#about.hab .vw .cur>span{display:block}
#about.hab .gl{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(420px circle at var(--gx,50%) var(--gy,40%),rgba(255,255,255,.08),transparent 55%);opacity:0;transition:opacity .4s}#about.hab .fw:hover .gl{opacity:1}
#about.hab .cb{position:absolute;z-index:4;width:20px;height:20px;border:0 solid #44E0E2;pointer-events:none}#about.hab .c1{left:-12px;top:-12px;border-left-width:1px;border-top-width:1px}#about.hab .c2{right:-12px;top:-12px;border-right-width:1px;border-top-width:1px}#about.hab .c3{left:-12px;bottom:-12px;border-left-width:1px;border-bottom-width:1px}#about.hab .c4{right:-12px;bottom:-12px;border-right-width:1px;border-bottom-width:1px}
#about.hab .aw{position:absolute;left:-36px;top:28px;z-index:5;display:flex;gap:12px;align-items:center;max-width:270px;padding:12px 14px 12px 12px;background:rgba(6,16,18,.92);border:1px solid rgba(68,224,226,.35);backdrop-filter:blur(8px);box-shadow:0 24px 50px rgba(0,0,0,.5)}
#about.hab .aw img{width:44px;height:44px;object-fit:contain;flex:none;background:#fff;padding:4px;box-sizing:border-box}#about.hab .aw div{display:flex;flex-direction:column;gap:4px}#about.hab .aw b{font:600 15px/1.25 'Zilla Slab',Georgia,serif;color:#fff}#about.hab .aw .mono{font-size:10px;color:#44E0E2}
#about.hab .chs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--border-1)}
#about.hab .ch{position:relative;display:flex;flex-direction:column;gap:16px;padding:32px 28px 8px 0;transition:background .4s}#about.hab .ch+.ch{padding-left:28px;border-left:1px solid var(--border-1)}
#about.hab .ch .tl{position:absolute;left:0;right:0;top:-1px;height:1px;background:#44E0E2;transform:scaleX(0);transform-origin:0 50%;transition:transform .7s cubic-bezier(.2,.8,.2,1)}#about.hab .ch:hover .tl{transform:scaleX(1)}
#about.hab .ch .hd{display:flex;justify-content:space-between;align-items:center}#about.hab .ch .n{font:700 clamp(40px,3.6vw,56px)/1 var(--font-mono);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.55);transition:color .5s}#about.hab .ch:hover .n{color:#44E0E2}
#about.hab .ic{width:44px;height:44px;display:grid;place-items:center;background:rgba(68,224,226,.12);color:#44E0E2;clip-path:var(--clip-chamfer-sm)}#about.hab .ic svg{width:20px;height:20px}
#about.hab .ch b{font:600 clamp(22px,2vw,28px)/1.15 'Zilla Slab',Georgia,serif;color:var(--fg-1)}#about.hab .ch p{margin:0;font:400 16px/1.6 var(--font-sans);color:var(--fg-2);text-wrap:pretty}
#about.hab .bgw{position:absolute;right:-2vw;bottom:-4vw;z-index:0;font:800 clamp(140px,20vw,320px)/.8 var(--font-sans);letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.06);pointer-events:none;white-space:nowrap}
@media(max-width:900px){#about.hab .in{padding:28px 20px 72px;gap:40px}#about.hab .rule .mono:last-child{display:none}#about.hab .gd{grid-template-columns:minmax(0,1fr)}#about.hab h2{font-size:clamp(36px,10vw,52px)}#about.hab .rv{font-size:19px}#about.hab .ctas .btn{flex:1;padding:0 14px}
#about.hab .aw{left:12px;top:12px;max-width:calc(100% - 24px)}#about.hab .cb{display:none}#about.hab .chs{grid-template-columns:minmax(0,1fr)}#about.hab .ch,#about.hab .ch+.ch{padding:24px 0;border-left:0;border-bottom:1px solid var(--border-1)}#about.hab .bgw{display:none}}`;
function build(el,{onRead,onServices}){
const words=P0.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
el.innerHTML=`<span class="bgw" aria-hidden="true">N’kisi</span><div class="in"><div class="rule"><span class="mono">N’kisi Global Consulting · About us</span><span class="mono">People · Performance · Excellence</span><i class="ln"></i></div>
<div class="gd"><div class="tx"><span class="eb">About us</span><h2><span class="m"><span>${H[0]}</span></span><span class="m"><span class="w2">${H[1]}</span></span><span class="m"><span class="acc">${H[2]}<i class="ul"></i></span></span></h2>
<p class="rv">${words}</p><div class="ctas"><a class="btn p rd" href="about.html">Read more about us <span class="ar">→</span></a><button class="btn s sv" type="button">Our services</button></div></div>
<div class="stg"><div class="fw"><i class="cb c1"></i><i class="cb c2"></i><i class="cb c3"></i><i class="cb c4"></i><div class="fr"><i class="ring"></i><i class="ring r2"></i><img class="mk" src="${(window.NK_ASSET_BASE||'')}assets/nkisi-mark.png" alt="N’kisi mark"><div class="vw"><span class="mono">We transform</span><span class="cur"><span>${VAL[0]}</span></span></div><i class="gl"></i></div>
<div class="aw"><img src="https://nkisi.in/wp-content/uploads/2024/07/tn.png" alt="" referrerpolicy="no-referrer"><div><span class="mono">Tamil Nadu Startup Award · 2023</span><b>Title Winner – Best Institute</b></div></div></div></div></div>
<div class="chs">${CH.map(([n,t,ic,d])=>`<article class="ch"><i class="tl"></i><div class="hd"><span class="n">${n}</span><span class="ic"><i data-lucide="${ic}"></i></span></div><b>${t}</b><p>${d}</p></article>`).join('')}</div></div>`;
window.lucide&&lucide.createIcons();
const $=q=>el.querySelector(q),$$=q=>[...el.querySelectorAll(q)];
$('.rd').addEventListener('click',e=>{if(onRead){e.preventDefault();onRead()}});$('.sv').addEventListener('click',()=>onServices&&onServices());
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!window.gsap||RM){$$('.rv .w').forEach(w=>w.style.opacity=1);return}
const cur=$('.vw .cur>span');let vi=0;const cyc=()=>{vi=(vi+1)%VAL.length;gsap.timeline().to(cur,{yPercent:-110,duration:.35,ease:'power3.in'}).add(()=>cur.textContent=VAL[vi]).fromTo(cur,{yPercent:110},{yPercent:0,duration:.6,ease:'expo.out'})};let tm=null;
const ST=window.ScrollTrigger;
if(ST){ST.create({trigger:el,start:'top bottom',end:'bottom top',onToggle:s=>{clearInterval(tm);if(s.isActive)tm=setInterval(cyc,2400)}});
 gsap.to($$('.rv .w'),{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:$('.rv'),start:'top 82%',end:'bottom 45%',scrub:.6}});
 gsap.to($('.mk'),{yPercent:-14,rotation:-4,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
 gsap.to($('.bgw'),{xPercent:-12,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}})}else{tm=setInterval(cyc,2400);$$('.rv .w').forEach(w=>w.style.opacity=1)}
gsap.to($('.ring'),{rotation:360,duration:60,ease:'none',repeat:-1});gsap.to($('.ring.r2'),{rotation:-360,duration:40,ease:'none',repeat:-1});
gsap.to($('.mk'),{y:'+=10',duration:3,ease:'sine.inOut',yoyo:true,repeat:-1});
const st=ST?{trigger:el,start:'top 72%'}:undefined;const tl=gsap.timeline({scrollTrigger:st});
tl.from($('.rule .ln'),{scaleX:0,duration:1.4,ease:'expo.inOut'}).from($$('.rule .mono'),{opacity:0,y:8,duration:.5,stagger:.06},.3).from($('.eb'),{opacity:0,y:10,duration:.5},.2)
 .from($$('h2 .m>span'),{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'},.25).fromTo($('.ul'),{scaleX:0},{scaleX:1,duration:1,ease:'expo.inOut'},1).from($$('.ctas .btn'),{opacity:0,y:16,duration:.7,stagger:.08,ease:'power3.out'},.8)
 .fromTo($('.fr'),{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.5,ease:'expo.inOut'},.2).from($('.mk'),{scale:.6,opacity:0,rotation:-12,duration:1.6,ease:'expo.out'},.7).from($$('.ring'),{scale:.4,opacity:0,duration:1.4,stagger:.1,ease:'expo.out'},.6)
 .from($$('.cb'),{opacity:0,x:i=>[-16,16,-16,16][i],y:i=>[-16,-16,16,16][i],duration:.9,stagger:.05,ease:'expo.out'},1.1).from($('.aw'),{opacity:0,x:-30,duration:1,ease:'expo.out'},1.2).from($('.vw'),{opacity:0,y:14,duration:.7},1.3);
const ct=gsap.timeline({scrollTrigger:ST?{trigger:$('.chs'),start:'top 85%'}:undefined});
ct.from($$('.ch'),{opacity:0,y:50,duration:1,stagger:.12,ease:'expo.out'}).from($$('.ch .n'),{yPercent:60,opacity:0,duration:.9,stagger:.12,ease:'expo.out'},.1).from($$('.ch .ic'),{scale:0,rotation:-90,duration:.7,stagger:.12,ease:'back.out(2)'},.3);
const fr=$('.fr'),fw=$('.fw');gsap.set(fr,{transformPerspective:1400});const rx=gsap.quickTo(fr,'rotationX',{duration:.9,ease:'power3'}),ry=gsap.quickTo(fr,'rotationY',{duration:.9,ease:'power3'}),mx=gsap.quickTo($('.mk'),'x',{duration:1,ease:'power3'});
fw.addEventListener('pointermove',e=>{const r=fr.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*6);ry((x-.5)*8);mx((x-.5)*24);fr.style.setProperty('--gx',x*100+'%');fr.style.setProperty('--gy',y*100+'%')});
fw.addEventListener('pointerleave',()=>{rx(0);ry(0);mx(0)});
$$('.ctas .btn').forEach(b=>{const qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.18);qy((e.clientY-r.top-r.height/2)*.25)});b.addEventListener('pointerleave',()=>{qx(0);qy(0)})})}
function AboutPro(props){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m)return;el.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);
if(!document.getElementById('hab-css')){const s=document.createElement('style');s.id='hab-css';s.textContent=CSS;document.head.appendChild(s);const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Zilla+Slab:ital,wght@0,600;1,400;1,500&family=Manrope:wght@800&display=swap';document.head.appendChild(f)}
build(el,props);setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),250)},[]);return React.createElement('section',{ref,id:'about',className:'hab','data-screen-label':'About us'})}
window.AboutPro=AboutPro;window.__hab={CSS,build};
})();
