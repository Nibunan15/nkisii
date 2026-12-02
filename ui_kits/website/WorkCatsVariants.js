/* Work page - "College · Content · Corporate" iterations A-D. Needs gsap + ScrollTrigger + lucide + WorkCats3D.js */
(()=>{
const ALL=[['Confederation of Indian Industry (CII)','Corporate Team Building Activity for 12+ companies around Tamil Nadu','Corporate'],['Christ University, Bengaluru','Branding workshop for Graduates','Academic'],['Kongu Business School, Erode','Ad-Strategies Workshop','Academic'],['SRM University, Chennai','Branding Workshop','Academic'],['One School of Business','Marketing Workshop','Academic'],['Milton Roy India Pvt Ltd, Chennai','Corporate Team Building Activity for 120 Employees','Corporate'],['New Horizon College of Engineering, Bengaluru','Outbound Training for 180 students','Academic'],['Knowledge Institute of Technology, Salem','Freshers Induction Program for 550+ students','Academic'],['Velalar College of Engineering & Technology','Branding workshop','Academic'],['Sri Krishna College of Engineering','Guest Lecture','Academic'],['Shri Shanmugha College of Engineering','Freshers Induction Program','Academic'],['Nandha College of Engineering, Erode','Guest Lecture','Academic'],['Gnanamani College of Technology','Soft skill Training','Academic'],['Muthayammal Engineering College, Namakkal','Workshop','Academic'],["Idhaya Women's College",'Guest Lecture','Academic'],['St. Francis College, Bengaluru','Guest Lecture','Academic'],['National College','Guest Lecture','Academic']];
const split=o=>{const m=o.match(/^(.*?),\s*([^,]+)$/);return m&&!/Ltd|Pvt/.test(m[2])?[m[1],m[2]]:[o,'']};
const type=w=>/team building/i.test(w)?'Team Building':/outbound/i.test(w)?'Outbound Training':/induction/i.test(w)?'Induction Program':/guest lecture/i.test(w)?'Guest Lecture':/soft skill/i.test(w)?'Soft-skill Training':'Workshop';
const col=ALL.filter(p=>p[2]==='Academic'),cor=ALL.filter(p=>p[2]==='Corporate');
const ch=[['linkedin','LinkedIn','https://www.linkedin.com/'],['instagram','Instagram','https://www.instagram.com/'],['youtube','YouTube','https://www.youtube.com/']];
const DATA={col,cor,ch,split,type};
const CATS=[{t:'College',ic:'graduation-cap',n:col.length,u:'Programs',d:'Workshops, induction programs, outbound training and guest lectures with universities and colleges.',rows:col.map(([o,w])=>[split(o)[0],type(w)])},{t:'Content',ic:'play-circle',n:ch.length,u:'Channels',d:'Talks, sessions and learning content from N’kisi and our founder.',rows:ch.map(([i,l,u])=>[l,'Follow ↗',u,i])},{t:'Corporate',ic:'building-2',n:cor.length,u:'Programs',d:'Team building, outbound training and consulting interventions for companies and industry bodies.',rows:cor.map(([o,w])=>[split(o)[0],type(w)])}];
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const rowsHTML=(c,lim=99)=>c.rows.slice(0,lim).map(r=>r[2]?`<a class="rw" href="${r[2]}" target="_blank" rel="noopener"><span class="nm"><i data-lucide="${r[3]}"></i>${r[0]}</span><small>${r[1]}</small></a>`:`<div class="rw"><span>${r[0]}</span><small>${r[1]}</small></div>`).join('')+(c.rows.length>lim?`<div class="rw more"><span>+ ${c.rows.length-lim} more</span><small></small></div>`:'');
const head=t=>`<div class="hd"><span class="eb">Our work</span><h2>${t}</h2></div>`;
const count=(el,trig)=>$$('[data-n]',el).forEach(b=>{const o={v:0};gsap.to(o,{v:+b.dataset.n,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:trig||el,start:'top 70%'},onUpdate:()=>b.textContent=Math.round(o.v)})});

/* B - Rotating prism: section pins, a 3-sided prism turns face by face */
function B(el){el.innerHTML=`<div class="pin">${head('College <i>·</i> Content <i>·</i> Corporate')}<div class="scn"><div class="prism">${CATS.map((c,k)=>`<div class="face" data-k="${k}"><div class="ftop"><span class="ic"><i data-lucide="${c.ic}"></i></span><span class="no">0${k+1} / 03</span></div><h3>${c.t}</h3><span class="ct"><b data-n="${c.n}">${c.n}</b>${c.u}</span><p>${c.d}</p><div class="ls">${rowsHTML(c,6)}</div></div>`).join('')}</div></div><div class="tabs">${CATS.map((c,k)=>`<button type="button" data-k="${k}"><span>0${k+1}</span>${c.t}<i></i></button>`).join('')}</div></div>`;
const pr=$('.prism',el),fs=$$('.face',el),tb=$$('.tabs button',el);let cur=-1;
const W=()=>fs[0].offsetWidth,R=()=>W()/(2*Math.tan(Math.PI/3));
const lay=()=>{const r=R();fs.forEach((f,k)=>gsap.set(f,{rotationY:k*120,transformOrigin:`50% 50% ${-r}px`}));gsap.set(pr,{transformOrigin:`50% 50% ${-r}px`})};lay();addEventListener('resize',lay);
const st=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'+=220%',pin:$('.pin',el),scrub:1,snap:{snapTo:[0,.5,1],duration:.5,ease:'power2.inOut'},onUpdate:s=>{const k=Math.round(s.progress*2);if(k!==cur){cur=k;tb.forEach((b,j)=>b.classList.toggle('on',j===k));fs.forEach((f,j)=>f.classList.toggle('on',j===k));gsap.fromTo($$('.rw',fs[k]),{opacity:0,x:-12},{opacity:1,x:0,duration:.5,stagger:.03,overwrite:'auto'})}}}});
st.to(pr,{rotationY:-240,ease:'none'},0).fromTo(pr,{rotationX:-8},{rotationX:8,ease:'none'},0);
tb.forEach((b,k)=>b.addEventListener('click',()=>{const s=st.scrollTrigger;scrollTo({top:s.start+(s.end-s.start)*k/2,behavior:'smooth'})}));
gsap.from($('.scn',el),{scale:.7,opacity:0,rotationX:30,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'}})}

/* C - Depth stack: pinned, each category flies forward from the distance and tips away */
function C(el){el.innerHTML=`<div class="pin">${head('Three ways we work')}<div class="dep">${CATS.map((c,k)=>`<article class="pl" data-k="${k}"><span class="big">0${k+1}</span><div class="l"><span class="ic"><i data-lucide="${c.ic}"></i></span><h3>${c.t}</h3><span class="ct"><b>${c.n}</b>${c.u}</span><p>${c.d}</p></div><div class="ls">${rowsHTML(c,8)}</div></article>`).join('')}</div><div class="prog">${CATS.map(c=>`<i><b></b></i>`).join('')}</div></div>`;
const pls=$$('.pl',el),bars=$$('.prog b',el);gsap.set(pls,{z:-900,opacity:0,rotationX:20});gsap.set(pls[0],{z:0,opacity:1,rotationX:0});
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'+=260%',pin:$('.pin',el),scrub:1}});
pls.forEach((p,k)=>{tl.fromTo(bars[k],{scaleX:0},{scaleX:1,ease:'none',duration:1},k);if(k){tl.to(pls[k-1],{z:300,rotationX:-35,y:-120,opacity:0,duration:.6,ease:'power2.in'},k-.35).fromTo(p,{z:-900,opacity:0,rotationX:20},{z:0,opacity:1,rotationX:0,duration:.7,ease:'power3.out'},k-.3).from($$('.rw',p),{opacity:0,x:40,rotationY:-30,stagger:.04,duration:.4},k)}});
gsap.from($$('.rw',pls[0]),{opacity:0,x:40,rotationY:-30,stagger:.04,duration:.6,scrollTrigger:{trigger:el,start:'top 60%'}});
el.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;gsap.to($('.dep',el),{rotationY:x*8,rotationX:-y*6,duration:.8,ease:'power3'})})}

/* D - Folding panels: three tall 3D panels; hover/click unfolds one, others fold back */
function D(el){el.innerHTML=`${head('Pick a lens on our work')}<div class="fold">${CATS.map((c,k)=>`<article class="fp${k===0?' on':''}" data-k="${k}"><div class="cl"><span class="vn">0${k+1}</span><span class="vt">${c.t}</span><span class="ic"><i data-lucide="${c.ic}"></i></span></div><div class="op"><div class="tp"><span class="ic"><i data-lucide="${c.ic}"></i></span><span class="ct"><b data-n="${c.n}">0</b>${c.u}</span></div><h3>${c.t}</h3><p>${c.d}</p><div class="ls">${rowsHTML(c,7)}</div></div></article>`).join('')}</div>`;
const fps=$$('.fp',el);const open=k=>{fps.forEach((f,j)=>{const on=j===k;f.classList.toggle('on',on);gsap.to(f,{flexGrow:on?5:1,rotationY:on?0:(j<k?18:-18),z:on?0:-60,duration:.9,ease:'expo.inOut'});if(on)gsap.fromTo($$('.op>*,.rw',f),{opacity:0,y:18},{opacity:1,y:0,duration:.6,stagger:.03,delay:.25,ease:'power3.out'})})};
fps.forEach((f,k)=>{f.addEventListener('pointerenter',()=>matchMedia('(hover:hover)').matches&&open(k));f.addEventListener('click',()=>open(k))});
gsap.from(fps,{rotationY:-90,transformOrigin:'0% 50%',opacity:0,duration:1.2,stagger:.15,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'},onComplete:()=>open(0)});count(el)}

gsap.registerPlugin(ScrollTrigger);
const A=$('#ca');if(A&&window.__wc3){const s=document.createElement('style');s.textContent=window.__wc3.CSS.split('#wc3').join('#ca');document.head.appendChild(s);window.__wc3.build(A,DATA)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)[['#cb',B],['#cc',C],['#cd',D]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
window.lucide&&lucide.createIcons();
$$('.ph').forEach(h=>gsap.from(h.children,{opacity:0,y:24,stagger:.08,duration:.8,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
addEventListener('load',()=>ScrollTrigger.refresh());
})();
