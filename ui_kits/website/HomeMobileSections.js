/* N'kisi - Home · Founder + Latest works, phone layouts of the desktop designs. Needs gsap. */
(()=>{
const CSS=`.nkm{position:relative;overflow:hidden;padding:64px 20px 56px;border-bottom:1px solid var(--border-1);box-sizing:border-box}
.nkm .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
.nkm h2{margin:0;font:var(--text-display);font-size:clamp(38px,11vw,52px);line-height:1.02;color:var(--fg-1)}
.nkm .btn{flex:1;display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 14px;font:600 15px/1 var(--font-sans);text-decoration:none;border:0;cursor:pointer}
.nkm .btn.p{background:#44E0E2;color:#04191A;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)}.nkm .btn.s{background:none;border:1px solid var(--border-2);color:var(--fg-1)}
.nkm .ctas{display:flex;gap:10px;margin-top:24px}
#fdm{background:radial-gradient(ellipse 90% 45% at 50% 30%,#0D2629,#030809 72%)}
#fdm .ph{position:relative;height:380px;margin:0 -20px 8px;overflow:hidden}#fdm .ph img{position:absolute;left:50%;bottom:0;height:100%;transform:translateX(-50%);filter:drop-shadow(0 30px 60px rgba(0,0,0,.6))}
#fdm .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#030809 2%,transparent 40%)}
#fdm .rg{position:absolute;left:50%;top:40px;width:300px;height:300px;margin-left:-150px;border:1px solid rgba(68,224,226,.25);border-radius:50%}
#fdm .ttl{display:flex;flex-direction:column;gap:10px}#fdm .rl{font:700 12px/1 var(--font-mono);letter-spacing:.16em;color:var(--fg-3);text-transform:uppercase}
#fdm blockquote{margin:22px 0 0;font:italic 500 clamp(24px,7vw,30px)/1.3 'Zilla Slab',Georgia,serif;color:var(--fg-1);display:flex;flex-wrap:wrap;gap:0 .28em}#fdm blockquote span{display:inline-block}#fdm blockquote .k{color:#44E0E2}
#fdm .bio{margin:16px 0 0;color:var(--fg-2);font-size:15.5px;line-height:1.6}
#pjm{background:#061012}
#pjm .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:28px -20px 0;padding:0 20px 8px;scrollbar-width:none}#pjm .tr::-webkit-scrollbar{display:none}
#pjm .c{position:relative;flex:0 0 82%;height:380px;scroll-snap-align:center;overflow:hidden;background:#071314;border:1px solid var(--border-1)}
#pjm .c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#pjm .c:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(3,8,9,.94) 10%,rgba(3,8,9,.1) 60%)}
#pjm .c .k{position:absolute;left:14px;top:14px;z-index:2;padding:6px 9px;background:rgba(3,8,9,.75);color:#44E0E2;font:700 10px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase}
#pjm .c .ct{position:absolute;left:16px;right:16px;bottom:16px;z-index:2;display:flex;flex-direction:column;gap:8px}#pjm .c .n{font:700 12px/1 var(--font-mono);color:#44E0E2}#pjm .c b{font:600 22px/1.15 'Zilla Slab',Georgia,serif;color:#fff}#pjm .c p{margin:0;color:rgba(255,255,255,.78);font-size:14px;line-height:1.45}
#pjm .c .st{display:flex;align-items:baseline;gap:6px;color:#44E0E2;font:700 26px/1 var(--font-mono)}#pjm .c .st small{font:600 12px/1 var(--font-sans);color:var(--fg-2)}
#pjm .dots{display:flex;gap:5px;margin-top:16px}#pjm .dots i{flex:1;height:2px;background:rgba(255,255,255,.14);transition:background .4s}#pjm .dots i.on{background:#44E0E2}
#pjm .sub{margin:12px 0 0;color:var(--fg-2);font-size:15.5px}`;
const ensure=()=>{if(!document.getElementById('nkm-css')){const s=document.createElement('style');s.id='nkm-css';s.textContent=CSS;document.head.appendChild(s)}};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=(el)=>window.ScrollTrigger?{trigger:el,start:'top 80%',end:'bottom 20%',toggleActions:'restart reset restart reset'}:undefined;
function founder(el,{onMore,onWork}){const QW=['Clarity','in','thinking','creates','excellence','in','execution.'];
el.innerHTML=`<div class="ph"><i class="rg"></i><img src="${(window.NK_ASSET_BASE||'')}assets/founder-ajith-cutout.png" alt="Ajith Selvaraju"></div><div class="ttl"><span class="eb">About the founder</span><h2>Ajith Selvaraju</h2><span class="rl">Founder &amp; CEO</span></div>
<blockquote>${QW.map(w=>`<span class="${/Clarity|excellence/.test(w)?'k':''}">${w}</span>`).join('')}</blockquote><p class="bio">Internationally certified trainer in Design &amp; Facilitation of Experiential Learning (IIPE, Canada), certified “GOAL” facilitator and Tamil Nadu Startup Award 2023 title winner.</p>
<div class="ctas"><button type="button" class="btn p m">Founder’s profile</button><button type="button" class="btn s w">Work with us</button></div>`;
el.querySelector('.m').onclick=()=>onMore&&onMore();el.querySelector('.w').onclick=()=>onWork&&onWork();
if(RM())return;const q=s=>[...el.querySelectorAll(s)];const tl=gsap.timeline({paused:true});
let seen=false;const io=new IntersectionObserver(es=>{const e=es[0];if(e.isIntersecting&&e.intersectionRatio>=.2){if(!seen){seen=true;tl.restart(true)}}else if(!e.isIntersecting&&seen){seen=false;tl.pause(0)}},{threshold:[0,.2]});io.observe(el);
tl.from(el.querySelector('.ph img'),{y:60,opacity:0,duration:1.3,ease:'expo.out'}).from(el.querySelector('.rg'),{scale:.4,opacity:0,duration:1.2,ease:'expo.out'},0).from(q('.ttl>*'),{opacity:0,y:20,duration:.7,stagger:.08,ease:'expo.out'},.4).from(q('blockquote span'),{opacity:0,y:24,rotationX:-60,duration:.7,stagger:.06,ease:'expo.out'},.7).from(q('.bio,.ctas'),{opacity:0,y:16,duration:.6,stagger:.1},1.1);
gsap.to(el.querySelector('.rg'),{scale:1.06,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1})}
function projects(el,{onAll}){const PJ=window.NK_PJ||[];const src=id=>'https://drive.google.com/thumbnail?id='+id+'&sz=w1600';
el.innerHTML=`<span class="eb">About projects</span><h2 style="margin-top:12px">Our Latest Works</h2><p class="sub">${PJ.length} projects · corporate &amp; academic partners across India</p>
<div class="tr">${PJ.map((p,i)=>`<article class="c"><img src="${src(p[3])}" alt="" referrerpolicy="no-referrer" loading="lazy"><span class="k">${p[2]}</span><div class="ct"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${p[0]}</b><p>${p[1]}</p>${p[4]?`<span class="st">${p[4]}<small>${p[5]||''}</small></span>`:''}</div></article>`).join('')}</div>
<div class="dots">${PJ.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div><div class="ctas"><button type="button" class="btn p a">View all projects →</button></div>`;
el.querySelector('.a').onclick=()=>onAll?onAll():location.href='projects.html';
const tr=el.querySelector('.tr'),cs=[...el.querySelectorAll('.c')],ds=[...el.querySelectorAll('.dots i')];
const upd=()=>{const mid=tr.scrollLeft+tr.clientWidth/2;let b=0,bd=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;b=i}const k=Math.min(1,d/c.offsetWidth);c.style.transform=`scale(${1-k*.08})`;c.style.opacity=1-k*.45});ds.forEach((x,i)=>x.classList.toggle('on',i===b))};
tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();
if(RM())return;gsap.from(cs.slice(0,3),{opacity:0,x:80,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:st(el)});gsap.from([...el.children].slice(0,3),{opacity:0,y:20,duration:.8,stagger:.08,ease:'expo.out',scrollTrigger:st(el)})}
const mk=(id,fn)=>function(props){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m||!window.gsap)return;el.__m=1;window.ScrollTrigger&&gsap.registerPlugin(ScrollTrigger);ensure();fn(el,props)},[]);return React.createElement('section',{ref,id,className:'nkm'})};
window.FounderMobile=mk('fdm',founder);window.ProjectsMobile=mk('pjm',projects);
})();
