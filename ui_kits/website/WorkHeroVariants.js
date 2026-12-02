/* Work page - "Our work" hero iterations A-D. Needs gsap + ScrollTrigger. */
(()=>{
const U='https://nkisi.in/wp-content/uploads/elementor/thumbs/';
const IMG=[U+'pexels-photo-18304835-18304835-scaled-ro2g9ifckfobgu41eh9ce9g8jas3822m2xrc4mzsg4.jpg',U+'people-discussion-5069845_1920-4-1-1024x683-1-qrkx232j7zitsnc4x5azyrr0c36uqyw7843fxdd610.jpg',U+'0x0-qrkx6s9he5yfugidh6fufl1z9g0x8hjvvdiub6eax0.webp',U+'pexels-photo-36765734-36765734-scaled-ro2g82q84jpjqa74scwv34hvv3uwgpddjtvmqf4fyc.jpg',U+'a-qrkhmp5j318nv42ezktp7f58l2mbp71qj7e8smuchw.jpg',U+'g93d7b3757e829734dd2df3799375dde05772e09621afc9db398187c27f2235a2d605be8065ce854eeb18de5b8cd9ab84dfae0cfa354ec95e46f109c2e41f7115_1280-3639565-ro2g4xxlcff512qz305mrwykkvaut0xl4bld57rop0.jpg'];
const P=[['Confederation of Indian Industry (CII)','Team building · 12+ companies','Corporate'],['Christ University, Bengaluru','Branding workshop','Academic'],['Milton Roy India Pvt Ltd','Team building · 120 employees','Corporate'],['New Horizon College of Engineering','Outbound training · 180 students','Academic'],['Knowledge Institute of Technology','Freshers induction · 550+','Academic'],['SRM University, Chennai','Branding workshop','Academic']];
const CL=['CII','Christ University','Milton Roy India','SRM University','New Horizon College','Kongu Business School','One School of Business','Knowledge Institute of Technology','Sri Krishna College','Nandha College','St. Francis College','National College'];
const N=P.length,im=i=>IMG[i%IMG.length],$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const LEAD='Workshops, outbound training, induction programs and team-building activities with institutions and organizations across India.';
const ctas='<div class="ctas"><a class="btn p" href="#">View all projects ↓</a><a class="btn s" href="#">Work with us</a></div>';
const chars=t=>t.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
const intro=(el,at=0)=>{const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});tl.from($$('.eb,.crumb',el),{opacity:0,y:12,duration:.6,stagger:.08},at).from($$('.h1 .ch',el),{yPercent:115,rotation:8,transformOrigin:'0 100%',duration:.9,stagger:.025,ease:'expo.out'},at+.1).from($$('.lead,.ctas',el),{opacity:0,y:16,duration:.7,stagger:.1,ease:'power3.out'},at+.5);return tl};

/* A - Photo in type */
function A(el){el.innerHTML=`<div class="wrap"><span class="eb">Our work</span><div class="tw"><h1 class="big" style="background-image:url(${im(0)})">OUR WORK</h1><h1 class="big b2" style="background-image:url(${im(1)})">OUR WORK</h1></div><div class="row"><p class="lead">${LEAD}</p><div class="capx"><span class="mono k">${P[0][2]}</span><b class="nm">${P[0][0]}</b><span class="mono ds">${P[0][1]}</span></div></div>${ctas}<div class="dots">${P.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div></div>`;
const a=$('.big',el),b=$('.b2',el),nm=$('.nm',el),k=$('.k',el),ds=$('.ds',el),dots=$$('.dots i',el);let i=0;
gsap.set(b,{opacity:0});gsap.to([a,b],{backgroundPosition:'100% 50%',duration:14,ease:'sine.inOut',repeat:-1,yoyo:true});
const next=()=>{i=(i+1)%N;const [top,bot]=gsap.getProperty(b,'opacity')>.5?[a,b]:[b,a];top.style.backgroundImage=`url(${im(i)})`;gsap.to(top,{opacity:1,duration:1.2,ease:'power2.inOut'});gsap.to(bot,{opacity:0,duration:1.2,ease:'power2.inOut'});gsap.timeline().to([k,nm,ds],{opacity:0,y:-8,duration:.25,stagger:.03}).add(()=>{k.textContent=P[i][2];nm.textContent=P[i][0];ds.textContent=P[i][1]}).to([k,nm,ds],{opacity:1,y:0,duration:.45,stagger:.05,ease:'power3.out'});dots.forEach((d,j)=>d.classList.toggle('on',j===i))};
setInterval(next,3600);
gsap.from($$('.big',el),{yPercent:30,opacity:0,letterSpacing:'.3em',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'}});
gsap.from($$('.eb,.row>*,.ctas,.dots',el),{opacity:0,y:16,duration:.7,stagger:.08,delay:.5,scrollTrigger:{trigger:el,start:'top 70%'}});
gsap.to($('.tw',el),{scale:1.25,yPercent:-10,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}})}

/* B - Filmstrip gate */
function B(el){const fr=[...P,...P].map((p,i)=>`<div class="fr" data-i="${i%N}"><img src="${im(i)}" alt=""><span class="mono">${String(i%N+1).padStart(2,'0')} · ${p[2]}</span></div>`).join('');
el.innerHTML=`<div class="wrap"><div class="l"><span class="eb">Our work</span><h1 class="h1">${chars('Every programme,')}<br>${chars('a story')}</h1><p class="lead">${LEAD}</p>${ctas}<div class="gcap"><span class="mono gk">Now showing</span><b class="gn">${P[0][0]}</b><span class="gd">${P[0][1]}</span></div></div><div class="film"><div class="tr">${fr}</div><i class="gate"></i><span class="mono gl">GATE</span></div></div>`;
intro(el);const tr=$('.tr',el),frs=$$('.fr',el),gn=$('.gn',el),gd=$('.gd',el),film=$('.film',el);let last=-1;
const roll=gsap.fromTo(tr,{y:0},{y:()=>-tr.scrollHeight/2,duration:N*3.2,ease:'none',repeat:-1});
gsap.ticker.add(()=>{const g=film.getBoundingClientRect(),gy=g.top+g.height/2;let best=null,bd=1e9;frs.forEach(f=>{const r=f.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-gy);if(d<bd){bd=d;best=f}});frs.forEach(f=>f.classList.toggle('on',f===best));const i=+best.dataset.i;if(i!==last){last=i;gsap.fromTo([gn,gd],{opacity:0,x:-10},{opacity:1,x:0,duration:.4,stagger:.05});gn.textContent=P[i][0];gd.textContent=P[i][1]}});
film.addEventListener('pointerenter',()=>gsap.to(roll,{timeScale:.15,duration:.6}));film.addEventListener('pointerleave',()=>gsap.to(roll,{timeScale:1,duration:.6}));
ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',onUpdate:s=>{const v=gsap.utils.clamp(-4,4,s.getVelocity()/400);gsap.to(roll,{timeScale:1+Math.abs(v),duration:.3,overwrite:true});gsap.to(roll,{timeScale:1,duration:1,delay:.3})}});
gsap.from(film,{clipPath:'inset(50% 0 50% 0)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:el,start:'top 70%'}})}

/* C - Shutter mosaic */
function C(el){el.innerHTML=`<div class="mos">${Array.from({length:12},(_,i)=>`<div class="tl"><img src="${im(i)}" alt=""></div>`).join('')}</div><div class="veil"></div><div class="wrap"><span class="eb">Our work</span><h1 class="h1">${chars('Built with teams')}<br>${chars('and campuses')}</h1><p class="lead">${LEAD}</p>${ctas}<div class="stats"><div><b data-n="17">0</b><span class="mono">Programmes</span></div><div><b data-n="160" data-s="+">0</b><span class="mono">Institutions</span></div><div><b data-n="30000" data-s="+">0</b><span class="mono">Lives touched</span></div></div></div>`;
const tls=$$('.tl',el);gsap.set(tls,{clipPath:'inset(0 0 100% 0)'});
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});tl.to(tls,{clipPath:'inset(0 0 0% 0)',duration:.9,ease:'expo.inOut',stagger:{each:.06,from:'random'}}).from($$('.tl img',el),{scale:1.4,duration:1.4,ease:'expo.out',stagger:{each:.06,from:'random'}},0);intro(el,.5);
$$('.stats b',el).forEach(b=>{const o={v:0};gsap.to(o,{v:+b.dataset.n,duration:2,delay:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 70%'},onUpdate:()=>b.textContent=Math.round(o.v).toLocaleString('en-IN')+(b.dataset.s||'')})});
setInterval(()=>{const t=tls[Math.floor(Math.random()*tls.length)],img=$('img',t),n=document.createElement('img');n.src=im(Math.floor(Math.random()*IMG.length));n.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';t.appendChild(n);gsap.fromTo(n,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.8,ease:'expo.inOut',onComplete:()=>{img.remove()}})},1400);
gsap.to(tls,{y:(i)=>(i%4-1.5)*-60,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}});
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();gsap.to($('.mos',el),{x:((e.clientX-r.left)/r.width-.5)*-24,y:((e.clientY-r.top)/r.height-.5)*-16,duration:1,ease:'power3'})})}

/* D - Client marquee */
function D(el){const row=(d)=>`<div class="mq" data-d="${d}"><div class="mt">${[...CL,...CL].map((c,i)=>`<span>${c}<i></i></span>`).join('')}</div></div>`;
el.innerHTML=`<div class="wrap"><span class="eb">Our work</span><h1 class="h1">${chars('Trusted by the')}<br>${chars('people we train')}</h1><p class="lead">${LEAD}</p>${ctas}</div><div class="rows">${row(1)}${row(-1)}${row(1)}</div><div class="spot"><img src="${im(0)}" alt=""></div>`;
intro(el);const mqs=$$('.mq',el).map(m=>{const t=$('.mt',m),d=+m.dataset.d;const tw=gsap.fromTo(t,{xPercent:d>0?0:-50},{xPercent:d>0?-50:0,duration:38,ease:'none',repeat:-1});return tw});
ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',onUpdate:s=>{const v=1+Math.min(6,Math.abs(s.getVelocity())/250);mqs.forEach(t=>{gsap.to(t,{timeScale:v*(s.direction||1),duration:.2,overwrite:true});gsap.to(t,{timeScale:1,duration:1.2,delay:.2})})}});
gsap.from($$('.mq',el),{xPercent:(i)=>i%2?30:-30,opacity:0,duration:1.4,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'}});
const sp=$('.spot',el),spi=$('img',sp),qx=gsap.quickTo(sp,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(sp,'y',{duration:.5,ease:'power3'});
$$('.mq span',el).forEach((s,i)=>{s.addEventListener('pointerenter',()=>{spi.src=im(i);gsap.to(sp,{opacity:1,scale:1,rotation:gsap.utils.random(-6,6),duration:.35,ease:'back.out(2)'});mqs.forEach(t=>gsap.to(t,{timeScale:.1,duration:.4}))});s.addEventListener('pointerleave',()=>{gsap.to(sp,{opacity:0,scale:.7,duration:.25});mqs.forEach(t=>gsap.to(t,{timeScale:1,duration:.6}))})});
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();qx(e.clientX-r.left-130);qy(e.clientY-r.top-90)})}

gsap.registerPlugin(ScrollTrigger);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)[['#wa',A],['#wb',B],['#wc',C],['#wd',D]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
$$('.ph').forEach(h=>gsap.from(h.children,{opacity:0,y:24,stagger:.08,duration:.8,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
addEventListener('load',()=>ScrollTrigger.refresh());
})();
