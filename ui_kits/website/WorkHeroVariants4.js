/* Work page - "Our work" hero iterations L-M (professional / premium). Needs gsap + ScrollTrigger. */
(()=>{
const U='https://nkisi.in/wp-content/uploads/elementor/thumbs/';
const IMG=[U+'pexels-photo-18304835-18304835-scaled-ro2g9ifckfobgu41eh9ce9g8jas3822m2xrc4mzsg4.jpg',U+'people-discussion-5069845_1920-4-1-1024x683-1-qrkx232j7zitsnc4x5azyrr0c36uqyw7843fxdd610.jpg',U+'0x0-qrkx6s9he5yfugidh6fufl1z9g0x8hjvvdiub6eax0.webp',U+'pexels-photo-36765734-36765734-scaled-ro2g82q84jpjqa74scwv34hvv3uwgpddjtvmqf4fyc.jpg',U+'a-qrkhmp5j318nv42ezktp7f58l2mbp71qj7e8smuchw.jpg',U+'g93d7b3757e829734dd2df3799375dde05772e09621afc9db398187c27f2235a2d605be8065ce854eeb18de5b8cd9ab84dfae0cfa354ec95e46f109c2e41f7115_1280-3639565-ro2g4xxlcff512qz305mrwykkvaut0xl4bld57rop0.jpg'];
const P=[['Confederation of Indian Industry','Team Building','Tamil Nadu'],['Christ University','Branding Workshop','Bengaluru'],['Milton Roy India','Team Building','Chennai'],['New Horizon College of Engineering','Outbound Training','Bengaluru'],['Knowledge Institute of Technology','Induction Program','Salem'],['SRM University','Branding Workshop','Chennai']];
const CL=['CII','Christ University','Milton Roy','SRM University','New Horizon','Kongu Business School','St. Francis College'];
const N=P.length,im=i=>IMG[i%IMG.length],nn=i=>String(i+1).padStart(2,'0'),$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const LEAD='Workshops, outbound training, induction programs and team-building activities with institutions and organizations across India.';
const ctas='<div class="ctas"><a class="btn p" href="#">View all projects <span class="ar">↓</span></a><a class="btn s" href="#">Work with us</a></div>';
const m=t=>`<span class="m"><span>${t}</span></span>`;
const magnet=el=>$$('.ctas .btn',el).forEach(b=>{const mx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),my=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();mx((e.clientX-r.left-r.width/2)*.18);my((e.clientY-r.top-r.height/2)*.25)});b.addEventListener('pointerleave',()=>{mx(0);my(0)})});
const cycler=(el,ms,fn)=>{let t=null,live=false,paused=false;const start=()=>{stop();if(live&&!paused)t=setInterval(fn,ms)},stop=()=>{clearInterval(t);t=null};ScrollTrigger.create({trigger:el,start:'top 80%',end:'bottom top',onToggle:s=>{live=s.isActive;start()}});return{pause:()=>{paused=true;stop()},resume:()=>{paused=false;start()},restart:start}};

/* L - Editorial split v5: 16:9 video holder, credits caption, kinetic client marquee */
function L(el){const CAP=[['Client','New Horizon College of Engineering'],['Programme','Outbound Training'],['Participants','180 students'],['Location','Bengaluru']];
const row=(c,cls)=>`<div class="mq ${cls}"><div class="mt">${[...CL,...CL].map((n,j)=>`<span class="${j%2?'up':'it'}"><b>${[...n].map((c,k)=>`<em style="--i:${k}">${c===' '?'&nbsp;':c}</em>`).join('')}</b><sup class="mono">${String(j%CL.length+1).padStart(2,'0')}</sup><i></i></span>`).join('')}</div></div>`;
el.innerHTML=`<div class="wrap"><div class="rule top"><span class="mono">N’kisi Global Consulting</span><span class="mono">Our work · Featured film</span><i class="ln"></i></div>
<div class="gd"><div class="tx"><span class="eb">${m('Our work')}</span><h1 class="h1">${m('<span class="w1">Programmes</span>')}${m('<span class="w2">that move</span>')}${m('<span class="acc">people.<i class="ul"></i></span>')}</h1><p class="lead">${LEAD}</p>${ctas}</div>
<div class="stg"><i class="glow"></i><div class="fw"><i class="cb c1"></i><i class="cb c2"></i><i class="cb c3"></i><i class="cb c4"></i><div class="fr"><div class="sl"><video muted loop playsinline autoplay preload="auto" disablepictureinpicture disableremoteplayback></video></div>
<div class="vph"><span class="mono">Video placeholder</span><b>Drop a programme film here</b><span class="mono">16:9 · MP4 · plays muted on loop</span><label class="pick mono">Choose file<input type="file" accept="video/*" hidden></label></div><i class="gl"></i><span class="tag mono">Featured programme</span></div></div>
<dl class="cap">${CAP.map(([k,v])=>`<div><i class="hl"></i><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div></div>
<div class="trust"><div class="trh"><span class="mono">Trusted by</span><span class="mono">Colleges · Universities · Corporates</span></div>${row(CL,'r1')}</div>`;
const fr=$('.fr',el),fw=$('.fw',el),sl=$('.sl',el),vid=$('video',el),inp=$('.vph input',el);
vid.muted=true;vid.defaultMuted=true;vid.volume=0;
const play=()=>{const p=vid.play();p&&p.catch(()=>{})};
const load=src=>{vid.src=src;vid.load();vid.addEventListener('loadeddata',()=>{fr.classList.add('has');play()},{once:true})};
vid.addEventListener('error',()=>fr.classList.remove('has'));
load('assets/video/hero.mp4');
const useFile=f=>{if(f&&f.type.startsWith('video/'))load(URL.createObjectURL(f))};
inp.addEventListener('change',()=>useFile(inp.files[0]));
fr.addEventListener('dragover',e=>{e.preventDefault();fr.classList.add('drag')});fr.addEventListener('dragleave',()=>fr.classList.remove('drag'));
fr.addEventListener('drop',e=>{e.preventDefault();fr.classList.remove('drag');useFile(e.dataTransfer.files[0])});
ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',onToggle:s=>fr.classList.contains('has')&&(s.isActive?play():vid.pause())});
document.addEventListener('visibilitychange',()=>fr.classList.contains('has')&&(document.hidden?vid.pause():play()));
gsap.set(fr,{transformPerspective:1600});
const rx=gsap.quickTo(fr,'rotationX',{duration:.9,ease:'power3'}),ry=gsap.quickTo(fr,'rotationY',{duration:.9,ease:'power3'});
fw.addEventListener('pointermove',e=>{const r=fr.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*4);ry((x-.5)*6);fr.style.setProperty('--gx',x*100+'%');fr.style.setProperty('--gy',y*100+'%')});
fw.addEventListener('pointerleave',()=>{rx(0);ry(0)});
/* kinetic marquee: opposite rows, speed + direction + skew follow scroll velocity */
const mts=$$('.mt',el),mqs=$$('.mq',el),tws=mts.map((m,i)=>gsap.fromTo(m,{xPercent:i?-50:0},{xPercent:i?0:-50,duration:36+i*6,ease:'none',repeat:-1}));
let dir=1;ScrollTrigger.create({trigger:$('.trust',el),start:'top bottom',end:'bottom top',onToggle:s=>tws.forEach(w=>s.isActive?w.resume():w.pause()),onUpdate:s=>{const v=s.getVelocity();dir=s.direction||dir;const sp=(1+Math.min(5,Math.abs(v)/350))*dir;tws.forEach(w=>{gsap.to(w,{timeScale:sp,duration:.25,overwrite:true});gsap.to(w,{timeScale:dir,duration:1.2,delay:.25})});gsap.to(mqs,{skewX:gsap.utils.clamp(-14,14,v/-180),duration:.25,overwrite:'auto'});gsap.to(mts,{'--k':gsap.utils.clamp(0,.14,Math.abs(v)/9000)+'em',duration:.25,overwrite:'auto'});gsap.to(mts,{'--k':'0em',duration:1.1,delay:.2,ease:'power3',overwrite:'auto'});gsap.to(mqs,{skewX:0,duration:.9,delay:.2,ease:'power3',overwrite:'auto'})}});
$$('.mt span',el).forEach(s=>{s.addEventListener('pointerenter',()=>tws.forEach(w=>gsap.to(w,{timeScale:.15*dir,duration:.5,overwrite:true})));s.addEventListener('pointerleave',()=>tws.forEach(w=>gsap.to(w,{timeScale:dir,duration:.8,overwrite:true})))});
gsap.from(mqs,{x:i=>i?160:-160,opacity:0,duration:1.6,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:$('.trust',el),start:'top 92%'}});
gsap.from($$('.trh .mono',el),{opacity:0,y:10,duration:.6,stagger:.08,scrollTrigger:{trigger:$('.trust',el),start:'top 92%'}});
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});
tl.from($$('.rule .ln',el),{scaleX:0,duration:1.4,ease:'expo.inOut'}).from($$('.rule>.mono',el),{opacity:0,y:8,duration:.6,stagger:.05},.4)
 .from($$('.tx .m>span',el),{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'},.3).fromTo($('.ul',el),{scaleX:0},{scaleX:1,duration:1,ease:'expo.inOut'},1).from($$('.tx .lead,.tx .ctas',el),{opacity:0,y:16,duration:.8,stagger:.1,ease:'power3.out'},.8)
 .fromTo(fr,{clipPath:'inset(50% 0% 50% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'expo.inOut'},.2).from(sl,{scale:1.25,duration:2,ease:'expo.out'},.3).from($('.glow',el),{opacity:0,duration:1.6},.6)
 .from($$('.cb',el),{opacity:0,x:i=>[-16,16,-16,16][i],y:i=>[-16,-16,16,16][i],duration:.9,stagger:.05,ease:'expo.out'},1.1).from($$('.tag,.vph>*',el),{opacity:0,y:-8,duration:.6,stagger:.05},1.3)
 .from($$('.cap .hl',el),{scaleX:0,duration:1,stagger:.08,ease:'expo.inOut'},1.1).from($$('.cap dt,.cap dd',el),{opacity:0,y:10,duration:.6,stagger:.04,ease:'power3.out'},1.3);
gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:.8}}).fromTo(fw,{scale:1},{scale:1.05,yPercent:-4,ease:'none',immediateRender:false},0).to(sl,{yPercent:4,ease:'none'},0).fromTo($('.tx',el),{y:0,opacity:1},{y:-50,opacity:.2,ease:'none',immediateRender:false},0).fromTo($('.cap',el),{y:0},{y:-30,ease:'none',immediateRender:false},0);
magnet(el)}

/* M - Full-bleed, quiet luxury */
function M(el){el.innerHTML=`<div class="bg">${P.map((p,i)=>`<img src="${im(i)}" alt="">`).join('')}<i class="gr"></i></div><div class="cols">${'<i></i>'.repeat(4)}</div>
<div class="wrap"><div class="tr"><span class="eb">${m('Our work')}</span><nav class="idx">${['College','Content','Corporate'].map((c,i)=>`<a href="#"><span class="mono">${nn(i)}</span>${m(c)}</a>`).join('')}</nav></div>
<div class="bt"><h1 class="h1">${m('The work speaks')}${m('<span class="acc">in rooms full</span>')}${m('<span class="acc">of people.</span>')}</h1><div class="side"><p class="lead">${LEAD}</p>${ctas}<div class="now"><div class="nh"><span class="mono">Now showing</span><span class="mono"><b class="ix">${nn(0)}</b> - ${nn(N-1)}</span></div><span class="m"><b class="nm">${P[0][0]}</b></span><span class="mono ds">${P[0][1]} · ${P[0][2]}</span><div class="dots">${P.map((_,i)=>`<button type="button" aria-label="${P[i][0]}"><i></i></button>`).join('')}</div></div></div></div></div>`;
const bgs=$$('.bg img',el),nm=$('.nm',el),ds=$('.ds',el),ix=$('.ix',el),dots=$$('.dots button',el);let cur=0,kb;
gsap.set(bgs,{opacity:0});gsap.set(bgs[0],{opacity:1});
const ken=i=>{kb&&kb.kill();kb=gsap.fromTo(bgs[i],{scale:1.12},{scale:1.02,duration:7,ease:'none'})};
const go=i=>{if(i===cur)return;const p=bgs[cur];cur=i;gsap.to(p,{opacity:0,duration:1.6,ease:'power2.inOut'});gsap.to(bgs[i],{opacity:1,duration:1.6,ease:'power2.inOut'});ken(i);
 gsap.timeline().to(nm,{yPercent:-110,duration:.4,ease:'power3.in'}).to(ds,{opacity:0,duration:.2},0).add(()=>{nm.textContent=P[i][0];ds.textContent=P[i][1]+' · '+P[i][2];ix.textContent=nn(i)}).fromTo(nm,{yPercent:110},{yPercent:0,duration:.7,ease:'expo.out'}).to(ds,{opacity:1,duration:.4},'<.15');dots.forEach((d,j)=>d.classList.toggle('on',j===i))};
dots[0].classList.add('on');const cy=cycler(el,6000,()=>go((cur+1)%N));dots.forEach((d,j)=>d.addEventListener('click',()=>{go(j);cy.restart()}));
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'},onStart:()=>ken(0)});
tl.fromTo($('.bg',el),{clipPath:'inset(10% 12% 10% 12%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.8,ease:'expo.inOut'}).from($$('.cols i',el),{scaleY:0,duration:1.4,stagger:.08,ease:'expo.inOut'},.4)
 .from($$('.tr .m>span,.idx .mono',el),{yPercent:110,opacity:0,duration:.9,stagger:.06,ease:'expo.out'},.9).from($$('.h1 .m>span',el),{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out'},1)
 .from($$('.side .lead,.side .ctas,.now',el),{opacity:0,y:16,duration:.8,stagger:.1,ease:'power3.out'},1.4);
gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:.8}}).to($('.bg',el),{yPercent:14,ease:'none'},0).to($('.bt',el),{y:-70,opacity:.1,ease:'none'},0).to($('.tr',el),{y:-30,opacity:0,ease:'none'},0);
$$('.idx a',el).forEach(a=>a.addEventListener('click',e=>e.preventDefault()));magnet(el)}

gsap.registerPlugin(ScrollTrigger);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)[['#wl',L],['#wo',M]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
ScrollTrigger.sort();ScrollTrigger.refresh();
})();
