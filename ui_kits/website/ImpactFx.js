/* N'kisi — Our impact (animated). Mounted by Impact() in Site.jsx when present. Needs gsap (+ ScrollTrigger optional). */
(()=>{
const S=[['160','+','Institutions & organizations served','building-2',.8],['30,000','+','Lives touched since Jan 21','users',1],['40','+','Industry experts associated','briefcase',.6],['4.6','/5','Client satisfaction rating','star',.92]];
const CSS=`#imx{position:relative;overflow:hidden;background:radial-gradient(900px 420px at 15% 0%,rgba(68,224,226,.08),transparent 70%),#061012;border-top:1px solid var(--border-1);border-bottom:1px solid var(--border-1)}
#imx .in{max-width:var(--container,1280px);margin:0 auto;padding:104px var(--gutter,24px) 96px;box-sizing:border-box;display:flex;flex-direction:column;gap:48px}
#imx .tp{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}#imx .tp>div{display:flex;flex-direction:column;gap:14px}
#imx .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
#imx h2{margin:0;font:800 clamp(36px,4.4vw,64px)/1 var(--font-sans);letter-spacing:-.045em;color:var(--fg-1)}#imx h2 .m{display:block;overflow:hidden;padding-bottom:.14em;margin-bottom:-.12em}#imx h2 .m>span{display:block}#imx h2 em{font:italic 400 1.04em/1 'Zilla Slab',Georgia,serif;letter-spacing:-.02em;color:#44E0E2}
#imx .cta{display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 24px;background:#44E0E2;color:#04191A;font:600 15px/1 var(--font-sans);text-decoration:none;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%);transition:background .25s}#imx .cta:hover{background:#7FF0F1}#imx .cta span{transition:transform .3s}#imx .cta:hover span{transform:translate(3px,-3px)}
#imx .gd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));perspective:1400px}
#imx .c{position:relative;display:flex;flex-direction:column;gap:18px;padding:36px 28px 32px;border-left:1px solid var(--border-1);transform-style:preserve-3d;transition:background .4s}#imx .c:last-child{border-right:1px solid var(--border-1)}
#imx .c:hover{background:linear-gradient(180deg,rgba(68,224,226,.07),transparent 70%)}
#imx .gl{position:absolute;inset:0;pointer-events:none;background:radial-gradient(360px circle at var(--gx,50%) var(--gy,0%),rgba(68,224,226,.12),transparent 60%);opacity:0;transition:opacity .4s}#imx .c:hover .gl{opacity:1}
#imx .tl{position:absolute;left:0;right:0;top:0;height:2px;background:#44E0E2;transform-origin:0 50%;box-shadow:0 0 14px rgba(68,224,226,.5)}
#imx .hd{display:flex;justify-content:space-between;align-items:center}#imx .ic{width:48px;height:48px;display:grid;place-items:center;background:rgba(68,224,226,.12);color:#44E0E2;clip-path:var(--clip-chamfer-sm)}#imx .ic svg{width:22px;height:22px}
#imx .no{font:700 12px/1 var(--font-mono);letter-spacing:.14em;color:var(--fg-3)}
#imx .nb{display:flex;align-items:baseline;gap:4px;font:700 clamp(44px,4.6vw,76px)/1 var(--font-mono);letter-spacing:-.05em;color:var(--fg-1);font-variant-numeric:tabular-nums;transform:translateZ(30px)}
#imx .dg{display:inline-block;height:1em;overflow:hidden;vertical-align:bottom}#imx .dg>span{display:flex;flex-direction:column}#imx .dg>span>i{font-style:normal;height:1em;line-height:1}
#imx .sf{font:italic 500 .5em/1 'Zilla Slab',Georgia,serif;color:#44E0E2;letter-spacing:0;align-self:flex-start;margin-top:.15em}
#imx .lb{margin:0;font:500 16px/1.5 var(--font-sans);color:var(--fg-2);min-height:3em;transform:translateZ(16px)}
#imx .pr{margin-top:auto;display:flex;flex-direction:column;gap:10px}#imx .bar{position:relative;height:2px;background:rgba(255,255,255,.1)}#imx .bar b{position:absolute;left:0;top:0;bottom:0;width:100%;background:#44E0E2;transform-origin:0 50%}#imx .bar i{position:absolute;top:-3px;width:8px;height:8px;margin-left:-4px;background:#44E0E2;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);box-shadow:0 0 10px #44E0E2}
#imx .pv{display:flex;justify-content:space-between;font:700 11px/1 var(--font-mono);letter-spacing:.14em;color:var(--fg-3)}#imx .pv b{color:#44E0E2;font-weight:700}
@media(max-width:960px){#imx .gd{grid-template-columns:1fr 1fr}#imx .c{border-bottom:1px solid var(--border-1)}#imx .c:nth-child(2n){border-right:1px solid var(--border-1)}}
@media(max-width:560px){#imx .gd{grid-template-columns:minmax(0,1fr)}#imx .c{border-right:1px solid var(--border-1)}}`;
const digits=v=>[...v].map(ch=>/\d/.test(ch)?`<span class="dg" data-t="${ch}"><span>${Array.from({length:20},(_,k)=>`<i>${k%10}</i>`).join('')}</span></span>`:`<span>${ch}</span>`).join('');
function build(el){el.innerHTML=`<div class="in"><div class="tp"><div><span class="eb">Our impact</span><h2><span class="m"><span>Numbers that</span></span><span class="m"><span><em>keep growing.</em></span></span></h2></div><a class="cta" href="work-with-us.html">Work with us <span>↗</span></a></div>
<div class="gd">${S.map(([v,sf,l,ic,p],i)=>`<div class="c"><i class="tl"></i><i class="gl"></i><div class="hd"><span class="ic"><i data-lucide="${ic}"></i></span><span class="no">0${i+1}</span></div><div class="nb">${digits(v)}<span class="sf">${sf}</span></div><p class="lb">${l}</p><div class="pr"><div class="bar" data-p="${p}"><b></b><i></i></div><div class="pv"><span>Progress</span><b>${Math.round(p*100)}%</b></div></div></div>`).join('')}</div></div>`;
window.lucide&&lucide.createIcons();
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$$=q=>[...el.querySelectorAll(q)];
const setD=(d,instant)=>{const t=+d.dataset.t,col=d.firstChild,h=d.offsetHeight||1;const y=-(10+t)*h;instant?gsap.set(col,{y}):gsap.to(col,{y,duration:2+Math.random()*.6,ease:'expo.out'})};
const bars=$$('.bar');const setBar=(b,instant)=>{const p=+b.dataset.p;gsap[instant?'set':'to']($('b',b),{scaleX:p,duration:1.8,ease:'expo.inOut'});gsap[instant?'set':'to']($('i',b),{left:p*100+'%',duration:1.8,ease:'expo.inOut'})};
function $(q,r){return r.querySelector(q)}
if(!window.gsap||RM){if(window.gsap){$$('.dg').forEach(d=>setD(d,1));bars.forEach(b=>setBar(b,1))}return}
gsap.set($$('.bar b'),{scaleX:0});gsap.set($$('.bar i'),{left:'0%'});
const st=window.ScrollTrigger?{trigger:el,start:'top 75%',once:true}:undefined;
const tl=gsap.timeline({scrollTrigger:st});
tl.from($$('.eb,.cta'),{opacity:0,y:14,duration:.6,stagger:.1}).from($$('h2 .m>span'),{yPercent:110,duration:1.1,stagger:.1,ease:'expo.out'},.1)
 .from($$('.c'),{opacity:0,y:60,rotationX:-25,transformOrigin:'50% 0',duration:1.1,stagger:.1,ease:'expo.out'},.3).from($$('.tl'),{scaleX:0,duration:1.2,stagger:.1,ease:'expo.inOut'},.5)
 .from($$('.ic'),{scale:0,rotation:-90,duration:.7,stagger:.1,ease:'back.out(2)'},.7).from($$('.sf,.lb,.pv'),{opacity:0,y:10,duration:.6,stagger:.04},.9)
 .add(()=>{$$('.dg').forEach(d=>setD(d));bars.forEach((b,i)=>gsap.delayedCall(i*.1,()=>setBar(b)))},.7);
$$('.c').forEach(c=>{const rx=gsap.quickTo(c,'rotationX',{duration:.7,ease:'power3'}),ry=gsap.quickTo(c,'rotationY',{duration:.7,ease:'power3'});c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*8);ry((x-.5)*10);c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});c.addEventListener('pointerleave',()=>{rx(0);ry(0)})});
addEventListener('resize',()=>$$('.dg').forEach(d=>setD(d,1)))}
function ImpactFx(){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m)return;el.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);if(!document.getElementById('imx-css')){const s=document.createElement('style');s.id='imx-css';s.textContent=CSS;document.head.appendChild(s)}build(el);setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),200)},[]);return React.createElement('section',{ref,id:'imx','data-screen-label':'Our impact'})}
window.ImpactFx=ImpactFx;
})();
