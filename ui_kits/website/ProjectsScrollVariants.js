/* Work page - "Project by project" GSAP scroll iterations A-D. Needs gsap + ScrollTrigger. */
(()=>{
const P=[['Confederation of Indian Industry (CII)','Corporate Team Building Activity for 12+ companies around Tamil Nadu','Corporate'],['Christ University, Bengaluru','Branding workshop for Graduates','Academic'],['Kongu Business School, Erode','Ad-Strategies Workshop','Academic'],['SRM University, Chennai','Branding Workshop','Academic'],['One School of Business','Marketing Workshop','Academic'],['Milton Roy India Pvt Ltd, Chennai','Corporate Team Building Activity for 120 Employees','Corporate'],['New Horizon College of Engineering, Bengaluru','Outbound Training for 180 students','Academic'],['Knowledge Institute of Technology, Salem','Freshers Induction Program for 550+ students','Academic'],['Velalar College of Engineering & Technology','Branding workshop','Academic'],['Sri Krishna College of Engineering','Guest Lecture','Academic'],['Shri Shanmugha College of Engineering','Freshers Induction Program','Academic'],['Nandha College of Engineering, Erode','Guest Lecture','Academic'],['Gnanamani College of Technology','Soft skill Training','Academic'],['Muthayammal Engineering College, Namakkal','Workshop','Academic'],["Idhaya Women's College",'Guest Lecture','Academic'],['St. Francis College, Bengaluru','Guest Lecture','Academic'],['National College','Guest Lecture','Academic']];
const N=P.length,nn=i=>String(i+1).padStart(2,'0'),$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const split=o=>{const m=o.match(/^(.*?),\s*([^,]+)$/);return m&&!/Ltd|Pvt/.test(m[2])?[m[1],m[2]]:[o,'']};
const type=w=>/team building/i.test(w)?'Team Building':/outbound/i.test(w)?'Outbound Training':/induction/i.test(w)?'Induction Program':/guest lecture/i.test(w)?'Guest Lecture':/soft skill/i.test(w)?'Soft-skill Training':'Workshop';
const card=(p,i,cls='')=>{const [nm,pl]=split(p[0]);return `<article class="pc ${cls}" data-i="${i}"><div class="tp"><span class="n">${nn(i)}</span><span class="k${p[2]==='Corporate'?' c':''}">${p[2]}</span></div><div class="t">${nm}</div><p class="d">${p[1]}</p><div class="o"><span>${type(p[1])}</span>${pl?`<span>${pl}</span>`:''}</div></article>`};
const hud=()=>`<div class="hud"><div class="cw"><b class="cnum">01</b></div><span class="of">OF ${N} PROJECTS</span><div class="pv"><i></i></div><span class="co">${P[0][0]}</span></div>`;
function hudCtl(root){const cn=$('.cnum',root),co=$('.co',root),pv=$('.pv i',root);let ci=0;return(i,k)=>{if(pv)gsap.set(pv,{scaleY:k});if(i===ci)return;const d=i>ci?1:-1;ci=i;gsap.timeline().to(cn,{yPercent:-100*d,duration:.18,ease:'power2.in'}).add(()=>cn.textContent=nn(i)).fromTo(cn,{yPercent:100*d},{yPercent:0,duration:.4,ease:'expo.out'});co.textContent=P[i][0];gsap.fromTo(co,{opacity:0,y:8*d},{opacity:1,y:0,duration:.4,ease:'power3.out'})}}

/* A - Horizontal rail: pinned, cards travel right→left; centre card lifts, giant category word parallaxes */
function A(root){root.innerHTML=`<div class="bgw"><span>Corporate</span></div>${hud()}<div class="trk">${P.map((p,i)=>card(p,i)).join('')}</div>`;
const trk=$('.trk',root),cs=$$('.pc',root),bw=$('.bgw span',root),set=hudCtl(root);let cat=P[0][2];
const dist=()=>trk.scrollWidth-innerWidth;
const render=()=>{const cx=innerWidth/2;let best=0,bd=1e9;cs.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=(r.left+r.width/2-cx)/innerWidth,a=Math.min(1,Math.abs(d)*1.6);if(Math.abs(d)<bd){bd=Math.abs(d);best=i}gsap.set(c,{scale:1-a*.14,opacity:1-a*.6,rotationY:d*-18,y:a*30,borderColor:a<.12?'rgba(68,224,226,.6)':'var(--border-1)'})});return best};
gsap.to(trk,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:root,start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:s=>{const b=render();set(b,s.progress);gsap.set(bw,{xPercent:-s.progress*30});if(P[b][2]!==cat){cat=P[b][2];gsap.timeline().to(bw,{opacity:0,duration:.2}).add(()=>bw.textContent=cat).to(bw,{opacity:1,duration:.4})}}}});render()}

/* B - Spotlight index: scrubbed name list on the left, active card wipes up on the right */
function B(root){root.innerHTML=`<div class="lst"><div class="lw">${P.map((p,i)=>`<div class="li"><span>${nn(i)}</span>${split(p[0])[0]}</div>`).join('')}</div></div><div class="stg">${P.map((p,i)=>card(p,i)).join('')}</div><div class="big"><b class="bn">01</b><span>/${N}</span></div>`;
const lw=$('.lw',root),li=$$('.li',root),cs=$$('.pc',root),bn=$('.bn',root),rowH=()=>li[0].offsetHeight;let ci=-1;
cs.forEach((c,i)=>gsap.set(c,{clipPath:i?'inset(100% 0% 0% 0%)':'inset(0% 0% 0% 0%)',zIndex:i}));
const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:root,start:'top top',end:'+='+N*60+'%',pin:true,scrub:.8,snap:{snapTo:1/(N-1),duration:.4,ease:'power2.out'},onUpdate:s=>{const i=Math.round(s.progress*(N-1));if(i!==ci){ci=i;li.forEach((e,j)=>e.classList.toggle('on',j===i));bn.textContent=nn(i)}}}});
tl.to(lw,{y:()=>-(N-1)*rowH(),duration:N-1},0);
cs.forEach((c,i)=>{if(!i)return;tl.to(c,{clipPath:'inset(0% 0% 0% 0%)',duration:.7,ease:'power2.inOut'},i-.85).fromTo($('.t',c),{y:40,opacity:0},{y:0,opacity:1,duration:.5},i-.5).to(cs[i-1],{scale:.9,filter:'brightness(.35)',duration:.7},i-.85)});li[0].classList.add('on')}

/* C - Stacking panels: each project pins full-width, the next slides over and pushes the last back */
function C(root){root.innerHTML=P.map((p,i)=>{const [nm,pl]=split(p[0]);return `<div class="pn"><div class="pi"><span class="pnum">${nn(i)}</span><div class="pb"><div class="tp"><span class="k${p[2]==='Corporate'?' c':''}">${p[2]}</span><span class="ty">${type(p[1])}</span></div><h3>${nm}</h3><p>${p[1]}</p>${pl?`<span class="pl">${pl}</span>`:''}</div></div></div>`}).join('');
const pn=$$('.pn',root);pn.forEach((p,i)=>{ScrollTrigger.create({trigger:p,start:'top top',end:i<N-1?'bottom top':'+=0',pin:i<N-1,pinSpacing:false});
if(i<N-1)gsap.to($('.pi',p),{scale:.86,rotationX:8,filter:'brightness(.3)',ease:'none',scrollTrigger:{trigger:pn[i+1],start:'top bottom',end:'top top',scrub:true}});
gsap.fromTo($$('.pnum,h3,p,.tp',p),{y:60,opacity:0},{y:0,opacity:1,duration:.9,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:p,start:'top 60%'}})})}

/* D - Depth tunnel: cards fly out of the distance, alternating sides, past the viewer */
function D(root){root.innerHTML=`${hud()}<div class="tun">${P.map((p,i)=>card(p,i)).join('')}</div>`;
const cs=$$('.pc',root),set=hudCtl(root),GAP=900,px={v:0};
const render=()=>{let best=0;cs.forEach((c,i)=>{const z=(px.v-i)*GAP,side=i%2?1:-1,o=z>250?Math.max(0,1-(z-250)/350):z<-GAP*3.2?0:1-Math.max(0,-z-GAP)/(GAP*2.2);if(z>-GAP/2&&z<=GAP/2)best=i;gsap.set(c,{z,x:side*Math.min(260,innerWidth*.18)*(1+Math.max(0,z)/500),rotationY:side*-8,opacity:Math.max(0,o),filter:`blur(${Math.max(0,-z-GAP)/400}px)`,zIndex:1000+Math.round(z)})});return best};
gsap.to(px,{v:N-.4,ease:'none',onUpdate:render,scrollTrigger:{trigger:root,start:'top top',end:'+='+N*55+'%',pin:true,scrub:1,onUpdate:s=>set(Math.min(N-1,Math.round(px.v)),s.progress)}});render()}

function boot(){if(!window.gsap||!window.ScrollTrigger)return;gsap.registerPlugin(ScrollTrigger);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
[['#va',A],['#vb',B],['#vc',C],['#vd',D]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
$$('.ph').forEach(h=>gsap.fromTo(h.children,{opacity:0,y:30},{opacity:1,y:0,stagger:.08,duration:.9,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
ScrollTrigger.refresh()}
boot();
})();
