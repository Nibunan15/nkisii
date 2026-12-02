/* N'kisi — Our impact v2 (bento, data-true visuals). Mounted by Impact() in Site.jsx when present. Needs gsap (+ ScrollTrigger optional). */
(()=>{
const CSS=`#imx{position:relative;overflow:hidden;background:radial-gradient(900px 460px at 12% 0%,rgba(68,224,226,.08),transparent 70%),#061012;border-top:1px solid var(--border-1);border-bottom:1px solid var(--border-1)}
#imx .in{max-width:var(--container,1280px);margin:0 auto;padding:104px var(--gutter,24px) 96px;box-sizing:border-box;display:flex;flex-direction:column;gap:44px}
#imx .tp{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}#imx .tp>div{display:flex;flex-direction:column;gap:14px}
#imx .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
#imx h2{margin:0;font:800 clamp(36px,4.4vw,64px)/1 var(--font-sans);letter-spacing:-.045em;color:var(--fg-1)}#imx h2 .m{display:block;overflow:hidden;padding-bottom:.16em;margin-bottom:-.14em}#imx h2 .m>span{display:block}#imx h2 em{font:italic 400 1.04em/1 'Zilla Slab',Georgia,serif;letter-spacing:-.02em;color:#44E0E2}
#imx .cta{display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 24px;background:#44E0E2;color:#04191A;font:600 15px/1 var(--font-sans);text-decoration:none;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%);transition:background .25s}#imx .cta:hover{background:#7FF0F1;color:#04191A}#imx .cta span{transition:transform .3s}#imx .cta:hover span{transform:translate(3px,-3px)}
#imx .bn{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto;gap:14px;perspective:1400px}
#imx .c{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:16px;padding:30px;box-sizing:border-box;background:linear-gradient(160deg,#112427,#0A1517 70%);border:1px solid var(--border-1);transition:border-color .4s,box-shadow .4s}
#imx .c:hover{border-color:rgba(68,224,226,.5);box-shadow:0 40px 80px rgba(0,0,0,.45),0 0 50px rgba(68,224,226,.08)}
#imx .c.f{grid-row:1/3;padding:40px}#imx .c.r{grid-column:2/4}
#imx .gl{position:absolute;inset:0;pointer-events:none;background:radial-gradient(380px circle at var(--gx,50%) var(--gy,0%),rgba(68,224,226,.12),transparent 60%);opacity:0;transition:opacity .4s}#imx .c:hover .gl{opacity:1}
#imx .hd{display:flex;justify-content:space-between;align-items:center;position:relative}#imx .ic{width:44px;height:44px;display:grid;place-items:center;background:rgba(68,224,226,.12);color:#44E0E2;clip-path:var(--clip-chamfer-sm)}#imx .ic svg{width:20px;height:20px}
#imx .no{font:700 11px/1 var(--font-mono);letter-spacing:.16em;color:var(--fg-3);text-transform:uppercase}
#imx .nb{position:relative;display:flex;align-items:baseline;gap:4px;font:700 clamp(44px,4.4vw,68px)/1 var(--font-mono);letter-spacing:-.05em;color:var(--fg-1);font-variant-numeric:tabular-nums}#imx .f .nb{font-size:clamp(64px,7.4vw,124px)}
#imx .dg{display:inline-block;height:1em;overflow:hidden;vertical-align:bottom}#imx .dg>span{display:flex;flex-direction:column}#imx .dg>span>i{font-style:normal;height:1em;line-height:1}
#imx .sf{font:italic 500 .5em/1 'Zilla Slab',Georgia,serif;color:#44E0E2;letter-spacing:0;align-self:flex-start;margin-top:.12em}
#imx .lb{position:relative;margin:0;font:500 16px/1.5 var(--font-sans);color:var(--fg-2)}#imx .f .lb{font:600 clamp(20px,1.8vw,26px)/1.3 'Zilla Slab',Georgia,serif;color:var(--fg-1);max-width:340px}
#imx .vz{position:relative;margin-top:auto}
#imx .wave{display:flex;align-items:flex-end;gap:3px;height:120px}#imx .wave i{flex:1;height:100%;background:linear-gradient(180deg,#44E0E2,rgba(68,224,226,.15));transform-origin:50% 100%;opacity:.85}
#imx .wm{display:flex;justify-content:space-between;margin-top:12px}
#imx .sq{display:grid;grid-template-columns:repeat(20,1fr);gap:3px}#imx .sq i{aspect-ratio:1;background:rgba(255,255,255,.08)}#imx .sq i.on{background:#44E0E2;box-shadow:0 0 6px rgba(68,224,226,.6)}
#imx .ex{position:relative;width:100%;max-width:150px;aspect-ratio:1;margin:0 auto}#imx .exr{position:absolute;inset:0}#imx .ex i{position:absolute;width:7px;height:7px;margin:-3.5px;background:rgba(255,255,255,.12);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}#imx .ex i.on{background:#44E0E2;box-shadow:0 0 8px #44E0E2}#imx .ex b{position:absolute;inset:34%;display:grid;place-items:center;border:1px dashed rgba(68,224,226,.3);border-radius:50%;font:700 10px/1 var(--font-mono);letter-spacing:.14em;color:var(--fg-3)}
#imx .r{flex-direction:row;align-items:center;gap:32px;flex-wrap:wrap}#imx .r .lft{display:flex;flex-direction:column;gap:14px;min-width:220px}
#imx .stars{position:relative;display:flex;gap:10px;margin-left:auto}#imx .stars .row{display:flex;gap:10px}#imx .stars .fg{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;width:0}
#imx .stars svg{width:clamp(36px,3.6vw,52px);height:clamp(36px,3.6vw,52px);flex:none}#imx .stars .bg svg{color:rgba(255,255,255,.12)}#imx .stars .fg svg{color:#44E0E2;filter:drop-shadow(0 0 10px rgba(68,224,226,.5))}
#imx .bgw{position:absolute;right:-1vw;bottom:-3vw;font:800 clamp(140px,18vw,300px)/.8 var(--font-sans);letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.05);pointer-events:none;white-space:nowrap}
@media(max-width:960px){#imx .bn{grid-template-columns:1fr 1fr}#imx .c.f{grid-row:auto;grid-column:1/3}#imx .c.r{grid-column:1/3}}
@media(max-width:560px){#imx .in{padding:72px 20px 64px;gap:28px}#imx .tp .cta{width:100%;justify-content:center}#imx .bn{grid-template-columns:minmax(0,1fr)}#imx .c.f,#imx .c.r{grid-column:auto}#imx .c{padding:24px}#imx .wave{height:80px}#imx .stars{margin-left:0}#imx .bgw{display:none}}`;
const STAR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
const digits=v=>[...v].map(ch=>/\d/.test(ch)?`<span class="dg" data-t="${ch}"><span>${Array.from({length:20},(_,k)=>`<i>${k%10}</i>`).join('')}</span></span>`:`<span>${ch}</span>`).join('');
function build(el){const BARS=48,EX=40;
const exDots=Array.from({length:EX},(_,i)=>{const a=i/EX*Math.PI*2-Math.PI/2,r=i%2?44:48;return `<i style="left:${50+r*Math.cos(a)}%;top:${50+r*Math.sin(a)}%"></i>`}).join('');
el.innerHTML=`<span class="bgw" aria-hidden="true">Impact</span><div class="in"><div class="tp"><div><span class="eb">Our impact</span><h2><span class="m"><span>Numbers that</span></span><span class="m"><span><em>keep growing.</em></span></span></h2></div><a class="cta" href="work-with-us.html">Work with us <span>↗</span></a></div>
<div class="bn">
<article class="c f"><i class="gl"></i><div class="hd"><span class="ic"><i data-lucide="users"></i></span><span class="no">Since Jan 2021</span></div><div class="nb">${digits('30,000')}<span class="sf">+</span></div><p class="lb">Lives touched through workshops, trainings and programmes.</p><div class="vz"><div class="wave">${'<i></i>'.repeat(BARS)}</div><div class="wm"><span class="no">2021</span><span class="no">Today</span></div></div></article>
<article class="c"><i class="gl"></i><div class="hd"><span class="ic"><i data-lucide="building-2"></i></span><span class="no">02</span></div><div class="nb">${digits('160')}<span class="sf">+</span></div><p class="lb">Institutions &amp; organizations served</p><div class="vz"><div class="sq">${'<i></i>'.repeat(160)}</div></div></article>
<article class="c"><i class="gl"></i><div class="hd"><span class="ic"><i data-lucide="briefcase"></i></span><span class="no">03</span></div><div class="nb">${digits('40')}<span class="sf">+</span></div><p class="lb">Industry experts associated</p><div class="vz"><div class="ex"><div class="exr">${exDots}</div><b>40+</b></div></div></article>
<article class="c r"><i class="gl"></i><div class="lft"><div class="hd"><span class="ic"><i data-lucide="star"></i></span><span class="no">04 · Client rating</span></div><div class="nb">${digits('4.6')}<span class="sf">/5</span></div><p class="lb">Average client satisfaction rating</p></div><div class="stars" aria-label="4.6 out of 5"><div class="row bg">${STAR.repeat(5)}</div><div class="row fg">${STAR.repeat(5)}</div></div></article>
</div></div>`;
window.lucide&&lucide.createIcons();
const $=q=>el.querySelector(q),$$=q=>[...el.querySelectorAll(q)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bars=$$('.wave i'),H=bars.map((_,i)=>{const t=i/(bars.length-1);return .12+.88*Math.pow(t,1.6)+Math.sin(i*1.7)*.04});
const sq=$$('.sq i'),exd=$$('.ex i'),fg=$('.stars .fg');
const setD=(d,instant)=>{const t=+d.dataset.t,col=d.firstChild,h=d.offsetHeight||1;const y=-(10+t)*h;instant?gsap.set(col,{y}):gsap.to(col,{y,duration:2+Math.random()*.6,ease:'expo.out'})};
const final=()=>{$$('.dg').forEach(d=>setD(d,1));bars.forEach((b,i)=>gsap.set(b,{scaleY:H[i]}));sq.forEach(s=>s.classList.add('on'));exd.forEach(s=>s.classList.add('on'));fg.style.width='92%'};
if(!window.gsap)return;if(RM){final();return}
gsap.set(bars,{scaleY:0});
const st=window.ScrollTrigger?{trigger:el,start:'top 72%',once:true}:undefined;
const tl=gsap.timeline({scrollTrigger:st});
tl.from($$('.eb,.cta'),{opacity:0,y:14,duration:.6,stagger:.1}).from($$('h2 .m>span'),{yPercent:110,duration:1.1,stagger:.1,ease:'expo.out'},.1)
 .from($$('.c'),{opacity:0,y:60,rotationX:-20,transformOrigin:'50% 0',duration:1.1,stagger:.1,ease:'expo.out'},.25).from($$('.ic'),{scale:0,rotation:-90,duration:.7,stagger:.08,ease:'back.out(2)'},.6).from($$('.sf,.lb,.no'),{opacity:0,y:10,duration:.6,stagger:.03},.8)
 .add(()=>$$('.dg').forEach(d=>setD(d)),.6)
 .to(bars,{scaleY:i=>H[i],duration:1.4,stagger:.018,ease:'expo.out'},.8)
 .add(()=>{const order=sq.map((_,i)=>i).sort((a,b)=>(a%20+Math.floor(a/20))-(b%20+Math.floor(b/20)));order.forEach((k,j)=>gsap.delayedCall(.9+j*.006,()=>sq[k].classList.add('on')))},.6)
 .add(()=>exd.forEach((d,i)=>gsap.delayedCall(i*.035,()=>d.classList.add('on'))),1)
 .to(fg,{width:'92%',duration:1.8,ease:'expo.inOut'},1);
if(window.ScrollTrigger)gsap.to($('.bgw'),{xPercent:-12,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
gsap.to($('.exr'),{rotation:360,duration:80,ease:'none',repeat:-1});
$$('.c').forEach(c=>{gsap.set(c,{transformPerspective:1200});const rx=gsap.quickTo(c,'rotationX',{duration:.7,ease:'power3'}),ry=gsap.quickTo(c,'rotationY',{duration:.7,ease:'power3'});c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*5);ry((x-.5)*7);c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});c.addEventListener('pointerleave',()=>{rx(0);ry(0)})});
$('.f').addEventListener('pointerenter',()=>gsap.to(bars,{scaleY:i=>Math.min(1,H[i]*1.12),duration:.5,stagger:.006,ease:'power3.out',yoyo:true,repeat:1}));
addEventListener('resize',()=>$$('.dg').forEach(d=>setD(d,1)))}
function ImpactFx(){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m)return;el.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);
if(!document.getElementById('imx-css')){const s=document.createElement('style');s.id='imx-css';s.textContent=CSS;document.head.appendChild(s);const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Zilla+Slab:ital,wght@0,600;1,400;1,500&family=Manrope:wght@800&display=swap';document.head.appendChild(f)}
build(el);setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),200)},[]);return React.createElement('section',{ref,id:'imx','data-screen-label':'Our impact'})}
window.ImpactFx=ImpactFx;
})();
