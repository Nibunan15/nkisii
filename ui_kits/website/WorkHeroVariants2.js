/* Work page - "Our work" hero iterations E-H. Needs gsap + ScrollTrigger. */
(()=>{
const U='https://nkisi.in/wp-content/uploads/elementor/thumbs/';
const IMG=[U+'pexels-photo-18304835-18304835-scaled-ro2g9ifckfobgu41eh9ce9g8jas3822m2xrc4mzsg4.jpg',U+'people-discussion-5069845_1920-4-1-1024x683-1-qrkx232j7zitsnc4x5azyrr0c36uqyw7843fxdd610.jpg',U+'0x0-qrkx6s9he5yfugidh6fufl1z9g0x8hjvvdiub6eax0.webp',U+'pexels-photo-36765734-36765734-scaled-ro2g82q84jpjqa74scwv34hvv3uwgpddjtvmqf4fyc.jpg',U+'a-qrkhmp5j318nv42ezktp7f58l2mbp71qj7e8smuchw.jpg',U+'g93d7b3757e829734dd2df3799375dde05772e09621afc9db398187c27f2235a2d605be8065ce854eeb18de5b8cd9ab84dfae0cfa354ec95e46f109c2e41f7115_1280-3639565-ro2g4xxlcff512qz305mrwykkvaut0xl4bld57rop0.jpg'];
const P=[['Confederation of Indian Industry','Team building · 12+ companies','Corporate','Tamil Nadu'],['Christ University','Branding workshop','Academic','Bengaluru'],['Milton Roy India','Team building · 120 employees','Corporate','Chennai'],['New Horizon College','Outbound training · 180 students','Academic','Bengaluru'],['Knowledge Institute of Tech','Freshers induction · 550+','Academic','Salem'],['SRM University','Branding workshop','Academic','Chennai']];
const N=P.length,im=i=>IMG[i%IMG.length],nn=i=>String(i+1).padStart(2,'0'),$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const LEAD='Workshops, outbound training, induction programs and team-building activities with institutions and organizations across India.';
const ctas='<div class="ctas"><a class="btn p" href="#">View all projects ↓</a><a class="btn s" href="#">Work with us</a></div>';
const chars=t=>t.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
const swapCap=(els,vals)=>gsap.timeline().to(els,{opacity:0,y:-8,duration:.18,stagger:.03}).add(()=>els.forEach((e,j)=>e.textContent=vals[j])).to(els,{opacity:1,y:0,duration:.4,stagger:.05,ease:'power3.out'});

/* E - Aperture: pinned; a lens opens on scroll, then programme photos cycle inside it */
function E(el){el.innerHTML=`<div class="pin"><div class="ap">${P.map((p,i)=>`<img src="${im(i)}" alt="" data-i="${i}">`).join('')}<i class="sh"></i></div><i class="ring"></i><div class="hl"><span class="eb">Our work</span><h1 class="h1"><span class="t1">${chars('Every project,')}</span><span class="t2">${chars('seen up close')}</span></h1></div><div class="cap"><span class="mono k">${P[0][2]} · ${P[0][3]}</span><b class="nm">${P[0][0]}</b><span class="ds">${P[0][1]}</span></div><div class="ix"><b class="n">01</b><span>/ ${nn(N-1)}</span></div><div class="ft"><p class="lead">${LEAD}</p>${ctas}</div><span class="mono cue">Scroll to open ↓</span></div>`;
const imgs=$$('.ap img',el),k=$('.cap .k',el),nm=$('.cap .nm',el),ds=$('.cap .ds',el),n=$('.ix .n',el);let cur=0;
gsap.set(imgs,{opacity:i=>i?0:1,scale:1.25});gsap.set($('.ap',el),{clipPath:'circle(7% at 50% 50%)'});gsap.set($$('.cap,.ix,.ft',el),{opacity:0,y:20});
gsap.from($$('.h1 .ch',el),{yPercent:115,duration:.9,stagger:.025,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'}});
const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top top',end:'+='+(N*70+120)+'%',pin:$('.pin',el),scrub:1,onUpdate:s=>{const p=Math.max(0,(s.progress*(N+1.5)-1.3)),i=Math.min(N-1,Math.floor(p));if(i!==cur&&p>0){cur=i;swapCap([k,nm,ds],[P[i][2]+' · '+P[i][3],P[i][0],P[i][1]]);gsap.timeline().to(n,{yPercent:-100,duration:.15}).add(()=>n.textContent=nn(i)).fromTo(n,{yPercent:100},{yPercent:0,duration:.35,ease:'expo.out'})}}}});
tl.to($('.ap',el),{clipPath:'circle(75% at 50% 50%)',duration:1.2,ease:'power2.inOut'},0).to($('.ring',el),{scale:14,opacity:0,duration:1.2,ease:'power2.inOut'},0).to($('.t1',el),{yPercent:-160,opacity:0,duration:1},0).to($('.t2',el),{yPercent:160,opacity:0,duration:1},0).to($('.eb',el),{opacity:0,duration:.4},0).to($('.cue',el),{opacity:0,duration:.3},0).to(imgs[0],{scale:1,duration:1.2},0)
 .to($$('.cap,.ix,.ft',el),{opacity:1,y:0,duration:.4,stagger:.1},1.1);
imgs.forEach((m,i)=>{if(!i)return;tl.to(m,{opacity:1,duration:.5},1.3+i-.2).fromTo(m,{scale:1.25},{scale:1,duration:1.2},1.3+i-.2)});
tl.to({},{duration:.4})}

/* F - 3D ring: pinned; programme photos ride a rotating cylinder, front card is featured */
function F(el){const M=8;el.innerHTML=`<div class="pin"><div class="l"><span class="eb">Our work</span><h1 class="h1">${chars('Around the')}<br><span class="acc">${chars('room')}</span></h1><p class="lead">${LEAD}</p>${ctas}<div class="cap"><span class="mono k">${P[0][2]}</span><b class="nm">${P[0][0]}</b><span class="ds">${P[0][1]}</span></div></div><div class="sc"><div class="cyl">${Array.from({length:M},(_,i)=>`<div class="cd" data-i="${i%N}"><img src="${im(i)}" alt=""><span class="mono">${nn(i%N)} · ${P[i%N][2]}</span></div>`).join('')}</div><i class="flr"></i></div></div>`;
const cyl=$('.cyl',el),cds=$$('.cd',el),k=$('.cap .k',el),nm=$('.cap .nm',el),ds=$('.cap .ds',el);let R=0,cur=-1,rot={v:0};
const lay=()=>{R=Math.round(cds[0].offsetWidth/2/Math.tan(Math.PI/M))+40;cds.forEach((c,i)=>gsap.set(c,{rotationY:i*360/M,z:R,transformOrigin:`50% 50% ${-R}px`,x:0}));gsap.set(cyl,{z:-R})};lay();addEventListener('resize',lay);
const upd=()=>{gsap.set(cyl,{rotationY:rot.v});const a=((-rot.v%360)+360)%360,f=Math.round(a/(360/M))%M;cds.forEach((c,i)=>{const d=Math.abs(((i*360/M-a+540)%360)-180);c.style.opacity=d>100?.25:1-d/260;c.classList.toggle('on',i===f)});const i=+cds[f].dataset.i;if(f!==cur){cur=f;swapCap([k,nm,ds],[P[i][2],P[i][0],P[i][1]])}};
gsap.to(rot,{v:-360*(M-1)/M,ease:'none',onUpdate:upd,scrollTrigger:{trigger:el,start:'top top',end:'+=300%',pin:$('.pin',el),scrub:1,snap:{snapTo:1/(M-1),duration:.4,ease:'power2.out'}}});upd();
const it=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});it.from($$('.h1 .ch',el),{yPercent:115,duration:.9,stagger:.03,ease:'expo.out'}).from($$('.lead,.ctas,.cap',el),{opacity:0,y:16,stagger:.1,duration:.6},.4).from(cds,{opacity:0,y:120,rotationX:-60,stagger:.06,duration:1,ease:'expo.out'},.2);
const sc=$('.sc',el),tx=gsap.quickTo(sc,'rotationX',{duration:.9,ease:'power3'}),tz=gsap.quickTo(sc,'rotationZ',{duration:.9,ease:'power3'});el.addEventListener('pointermove',e=>{tx(-(e.clientY/innerHeight-.5)*14);tz((e.clientX/innerWidth-.5)*-4)})}

/* G - Split-flap board: a departures-style board flips through programmes */
function G(el){const W1=28,W2=30,W3=12,pad=(s,w)=>(s.toUpperCase()+' '.repeat(w)).slice(0,w);
const row=(lab,w,c)=>`<div class="br"><span class="mono">${lab}</span><div class="cells${c?' '+c:''}">${Array.from({length:w},()=>'<span class="cl"><b> </b></span>').join('')}</div></div>`;
el.innerHTML=`<div class="wrap"><div class="l"><span class="eb">Our work</span><h1 class="h1">${chars('Now arriving:')}<br><span class="acc">${chars('our programmes')}</span></h1><p class="lead">${LEAD}</p>${ctas}</div><div class="board"><div class="bt"><span class="mono">N’KISI · PROGRAMME BOARD</span><span class="mono clk">01 / ${nn(N-1)}</span></div>${row('Client',W1)}${row('Programme',W2,'sm')}<div class="b2">${row('Sector',W3,'acc')}${row('City',W3)}</div><div class="bp">${P.map(()=>'<i><b></b></i>').join('')}</div></div></div>`;
const rows=$$('.cells',el).map(c=>$$('.cl',c)),clk=$('.clk',el),bps=$$('.bp b',el),A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·+';let i=-1,timer;
const flipTo=(cells,txt)=>cells.forEach((c,j)=>{const b=$('b',c),to=txt[j]||' ';if(b.textContent===to)return;const n=to===' '?2:3+Math.floor(Math.random()*4);const tl=gsap.timeline({delay:j*.022});for(let s=0;s<n;s++){const ch=s===n-1?to:A[Math.floor(Math.random()*A.length)];tl.to(b,{rotationX:-90,duration:.05,ease:'power1.in'}).add(()=>{b.textContent=ch}).to(b,{rotationX:0,duration:.06,ease:'power1.out'})}});
const show=k=>{i=k;const p=P[k];flipTo(rows[0],pad(p[0],W1));flipTo(rows[1],pad(p[1],W2));flipTo(rows[2],pad(p[2],W3));flipTo(rows[3],pad(p[3],W3));clk.textContent=nn(k)+' / '+nn(N-1);bps.forEach((b,j)=>{gsap.killTweensOf(b);gsap.set(b,{scaleX:j<k?1:0});if(j===k)gsap.fromTo(b,{scaleX:0},{scaleX:1,duration:4,ease:'none'})})};
ScrollTrigger.create({trigger:el,start:'top 70%',end:'bottom top',onToggle:s=>{clearInterval(timer);if(s.isActive){show((i+1)%N);timer=setInterval(()=>show((i+1)%N),4000)}}});
$('.board',el).addEventListener('click',()=>{clearInterval(timer);show((i+1)%N);timer=setInterval(()=>show((i+1)%N),4000)});
const it=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});it.from($$('.h1 .ch',el),{yPercent:115,duration:.9,stagger:.025,ease:'expo.out'}).from($$('.lead,.ctas',el),{opacity:0,y:16,stagger:.1,duration:.6},.4).from($('.board',el),{rotationX:-70,transformOrigin:'50% 0',opacity:0,duration:1.2,ease:'expo.out'},.1).from($$('.br',el),{opacity:0,x:-20,stagger:.08,duration:.5},.5);
const bd=$('.board',el),rx=gsap.quickTo(bd,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(bd,'rotationY',{duration:.8,ease:'power3'});bd.addEventListener('pointermove',e=>{const r=bd.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*8)});bd.addEventListener('pointerleave',()=>{rx(0);ry(0)})}

/* H - Zoom-out grid: starts on one full-bleed photo, scroll pulls back to reveal the whole body of work */
function H(el){const T=15,C=7;el.innerHTML=`<div class="pin"><div class="gr">${Array.from({length:T},(_,i)=>`<div class="tl${i===C?' c':''}"><img src="${im(i)}" alt=""><span class="mono">${P[i%N][0]}</span></div>`).join('')}</div><i class="scr"></i><div class="hl"><span class="eb">Our work</span><h1 class="h1">${chars('One moment.')}<br><span class="acc">${chars('Hundreds more.')}</span></h1></div><div class="ft"><p class="lead">${LEAD}</p>${ctas}</div><span class="mono cue">Scroll to pull back ↓</span></div>`;
const gr=$('.gr',el),c=$('.tl.c',el),others=$$('.tl:not(.c)',el);
const sc=()=>{const r=c.getBoundingClientRect(),g=gr.getBoundingClientRect();return Math.max(innerWidth/c.offsetWidth,innerHeight/c.offsetHeight)*1.02};
const org=()=>{const g=gr.offsetWidth,h=gr.offsetHeight;return `${c.offsetLeft+c.offsetWidth/2}px ${c.offsetTop+c.offsetHeight/2}px`};
gsap.set(gr,{transformOrigin:org(),scale:sc()});gsap.set(others,{opacity:0});gsap.set($('.ft',el),{opacity:0,y:20});
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'+=220%',pin:$('.pin',el),scrub:1,invalidateOnRefresh:true}});
tl.fromTo(gr,{scale:()=>sc()},{scale:1,ease:'power2.inOut',duration:1.4},0).to(others,{opacity:1,duration:.8,stagger:{each:.04,from:C}},.3).to($('.scr',el),{opacity:.55,duration:1},0).to($('.hl',el),{scale:.62,x:()=>-(innerWidth*.5-($('.hl',el).offsetWidth*.31)-40),y:()=>-(innerHeight*.5-120),duration:1.2,ease:'power2.inOut'},.2).to($('.cue',el),{opacity:0,duration:.2},0).to($('.ft',el),{opacity:1,y:0,duration:.4},1.2).to($$('.tl span',el),{opacity:1,duration:.3,stagger:.02},1.2);
gsap.from($$('.h1 .ch',el),{yPercent:115,duration:.9,stagger:.025,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 70%'}});
addEventListener('resize',()=>gsap.set(gr,{transformOrigin:org()}))}

gsap.registerPlugin(ScrollTrigger);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)[['#we',E],['#wf',F],['#wg',G],['#wj',H]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
ScrollTrigger.sort();ScrollTrigger.refresh();
})();
