/* Home · About us iterations B-D (A = live HomeAboutPro). Needs gsap + ScrollTrigger + lucide. */
(()=>{
const MK=(window.NK_ASSET_BASE||'')+'assets/nkisi-mark.png';
const H=['We are a leading','consulting firm in India','under startups.'];
const P=['N’kisi Global Consulting is a transformation-driven consulting firm focused on enhancing people, performance, and organizational excellence.','Our approach combines strategic thinking, behavioral science, and practical business insights to help organizations, professionals, and institutions achieve sustainable growth and measurable impact.','With a strong commitment towards transformation and performance excellence, we empower individuals and organizations to adapt, lead, and thrive in an evolving business environment.'];
const CH=[['01','Who we are','users',P[0]],['02','Our approach','compass',P[1]],['03','Our commitment','target',P[2]]];
const AW=[['Title Winner - Best Institute','Tamil Nadu Startup Award - 2023'],['The Grand Entrepreneur Award 2023','By Crayonz Entertainment Pvt Ltd'],['Inaugurated 15th Batch of MBA','At Selvam College of Technology']];
const $=(q,r)=>r.querySelector(q),$$=(q,r)=>[...r.querySelectorAll(q)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const m=t=>`<span class="m"><span>${t}</span></span>`;
const head=`<h2 class="h2">${m(H[0])}${m(`<span class="w2">${H[1]}</span>`)}${m(`<span class="acc">${H[2]}<i class="ul"></i></span>`)}</h2>`;
const ctas=`<div class="ctas"><a class="btn p" href="about.html">Read more about us <span class="ar">→</span></a><a class="btn s" href="services.html">Our services</a></div>`;
const magnet=el=>{if(RM)return;$$('.ctas .btn',el).forEach(b=>{const qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.18);qy((e.clientY-r.top-r.height/2)*.25)});b.addEventListener('pointerleave',()=>{qx(0);qy(0)})})};
const introHead=(el,tl,at=0)=>tl.from($$('.h2 .m>span',el),{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'},at).fromTo($('.ul',el),{scaleX:0},{scaleX:1,duration:1,ease:'expo.inOut'},at+.8);

/* B - Pinned chapters v2: dial with progress ring + ticks, clickable chapter index, ghost word, letter-split titles, keyword chips */
function B(el){const U='https://nkisi.in/wp-content/uploads/elementor/thumbs/',PIC=[U+'people-discussion-5069845_1920-4-1-1024x683-1-qrkx232j7zitsnc4x5azyrr0c36uqyw7843fxdd610.jpg',U+'pexels-photo-18304835-18304835-scaled-ro2g9ifckfobgu41eh9ce9g8jas3822m2xrc4mzsg4.jpg',U+'pexels-photo-36765734-36765734-scaled-ro2g82q84jpjqa74scwv34hvv3uwgpddjtvmqf4fyc.jpg'];
const KW=[['People','Performance','Excellence'],['Strategy','Behavioral science','Business insight'],['Adapt','Lead','Thrive']];
const ticks=Array.from({length:60},(_,i)=>`<line x1="100" y1="3" x2="100" y2="${i%5?7:12}" transform="rotate(${i*6} 100 100)"/>`).join('');
const marks=[0,120,240].map((d,i)=>`<circle class="mkd" data-i="${i}" cx="100" cy="6" r="3.2" transform="rotate(${d} 100 100)"/>`).join('');
const labs=[0,120,240].map((d,i)=>{const a=(d-90)*Math.PI/180,x=100+(i?116:0)*Math.cos(a)+(i?0:0),y=i?100+116*Math.sin(a)+2.5:-14;return '<text class="rl" data-i="'+i+'" x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="'+(i===0?'middle':i===1?'start':'end')+'">'+CH[i][0]+'</text>'}).join('');
const picsH=PIC.map((s,i)=>'<img src="'+s+'" alt="" referrerpolicy="no-referrer"'+(i?'':' class="on"')+'>').join('');
const spl=t=>[...t].map((c,k)=>`<span class="lt" style="--i:${k}">${c===' '?'&nbsp;':c}</span>`).join('');
el.innerHTML=`<div class="pin"><i class="gh" aria-hidden="true"><span>${CH[0][1]}</span></i><div class="in"><div class="rule"><span class="mono">About us · Three chapters</span><span class="mono"><b class="cn">01</b> / 03 · <span class="pct">0%</span> read</span><i class="ln"></i></div>
<div class="gd"><div class="l"><span class="eb">About us</span>${head}<nav class="idx" aria-label="Chapters"><i class="trk"><b></b><i class="td"></i></i>${CH.map(([n,t],i)=>`<button type="button" data-i="${i}"${i?'':' class="on"'}><i class="sw"></i><span class="nbx mono">${n}</span><span class="tx"><b>${spl(t)}</b><small>${KW[i].join(' · ')}</small></span><span class="st"><i class="ck"></i><i class="ar">→</i></span><i class="pb"><b></b></i></button>`).join('')}</nav>${ctas}</div>
<div class="r"><div class="dial"><svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle class="tr" cx="100" cy="100" r="94"></circle><circle class="pg" cx="100" cy="100" r="94" pathLength="1"></circle><circle class="tail" cx="100" cy="100" r="94" pathLength="1"></circle><g class="tk">${ticks}</g>${marks}${labs}<circle class="sat" cx="100" cy="6" r="4.5"></circle></svg><div class="pics">${picsH}<i class="tint"></i></div><i class="glow"></i><img class="mk" src="${MK}" alt="N’kisi mark"></div>
<div class="cprow"><span class="nw" data-n="01"><span class="nv">01</span></span><div class="cps">${CH.map(([n,t,ic,d],i)=>`<article class="cp" data-i="${i}"><div class="ct"><span class="ic"><i data-lucide="${ic}"></i></span><span class="mono">Chapter ${n}</span></div><b class="ttl">${spl(t)}</b><p>${d}</p><div class="kw">${KW[i].map(k=>`<span><i></i>${k}</span>`).join('')}</div></article>`).join('')}</div></div></div></div></div><span class="mono cue">Scroll to read <i></i></span></div>`;
const trk=$('.idx .trk b',el),td=$('.idx .td',el);const pics=$$('.pics img',el),sat=$('.sat',el),tail=$('.tail',el),pct=$('.pct',el),rls=$$('.rl',el);
const cps=$$('.cp',el),nv=$('.nv',el),cn=$('.cn',el),mk=$('.mk',el),pg=$('.pg',el),gh=$('.gh span',el),idx=$$('.idx button',el),pbs=$$('.idx .pb b',el),mkd=$$('.mkd',el),cue=$('.cue',el);let cur=0;
const narrow=matchMedia('(max-width:900px)').matches;
if(RM||narrow){trk.style.transform='scaleY(1)';cps.forEach(c=>c.classList.add('st'));rls.forEach(t=>t.classList.add('on'));sat.style.display='none';tail.style.display='none';pg.setAttribute('stroke-dasharray','1');pg.setAttribute('stroke-dashoffset','0');magnet(el);if(!RM)cps.forEach(c=>gsap.from(c,{opacity:0,y:30,duration:.8,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 88%'}}));return}
tail.setAttribute('stroke-dasharray','0.08 0.92');tail.setAttribute('stroke-dashoffset','0.08');gsap.set(pics,{opacity:i=>i?0:1});rls[0].classList.add('on');
gsap.set(cps,{autoAlpha:0});gsap.set(cps[0],{autoAlpha:1});pg.setAttribute('stroke-dasharray','1');pg.setAttribute('stroke-dashoffset','1');mkd[0].classList.add('on');
const show=i=>{if(i===cur)return;const d=i>cur?1:-1,o=cps[cur],n=cps[i];cur=i;
 gsap.to(o,{autoAlpha:0,y:-30*d,duration:.4,ease:'power2.in',overwrite:true});gsap.fromTo(n,{autoAlpha:0,y:30*d},{autoAlpha:1,y:0,duration:.8,ease:'expo.out',delay:.12,overwrite:true});
 gsap.fromTo($$('.lt',n),{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.7,stagger:.02,ease:'expo.out',delay:.2});gsap.fromTo($$('p,.kw span',n),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.06,delay:.35,ease:'power3.out'});
 gsap.timeline().to(nv,{yPercent:-100*d,skewY:-8*d,duration:.3,ease:'power2.in'}).add(()=>{nv.textContent=CH[i][0];cn.textContent=CH[i][0];nv.parentNode.dataset.n=CH[i][0]}).fromTo(nv,{yPercent:100*d,skewY:8*d},{yPercent:0,skewY:0,duration:.8,ease:'expo.out'});gsap.fromTo(nv.parentNode,{'--ex':'14px'},{'--ex':'6px',duration:1.1,ease:'expo.out'});
 gsap.timeline().to(gh,{opacity:0,xPercent:-6*d,duration:.3}).add(()=>gh.textContent=CH[i][1]).fromTo(gh,{opacity:0,xPercent:6*d},{opacity:1,xPercent:0,duration:.9,ease:'expo.out'});
 pics.forEach((g,k)=>{if(k===i){gsap.fromTo(g,{opacity:0,scale:1.25},{opacity:1,scale:1,duration:1.2,ease:'expo.out',overwrite:true})}else{gsap.to(g,{opacity:0,duration:.6,overwrite:true})}});rls.forEach((t,k)=>t.classList.toggle('on',k<=i));
 idx.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i)});gsap.fromTo($$('.tx .lt',idx[i]),{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.55,stagger:.018,ease:'expo.out'});gsap.fromTo($('.nbx',idx[i]),{scale:.7},{scale:1,duration:.8,ease:'elastic.out(1,.45)'});gsap.fromTo($$('small',idx[i]),{opacity:0,y:6},{opacity:1,y:0,duration:.5,ease:'power3.out'});mkd.forEach((c,k)=>c.classList.toggle('on',k<=i));gsap.fromTo(mk,{scale:1.08},{scale:1,duration:.9,ease:'elastic.out(1,.5)'})};
const st=ScrollTrigger.create({trigger:el,start:'top top',end:'+=300%',pin:$('.pin',el),scrub:.6,onUpdate:s=>{const p=s.progress;show(Math.min(2,Math.floor(p*3*.9999)));pg.setAttribute('stroke-dashoffset',String(1-p));const an=(-90+p*360)*Math.PI/180;sat.setAttribute('cx',(100+94*Math.cos(an)).toFixed(2));sat.setAttribute('cy',(100+94*Math.sin(an)).toFixed(2));tail.setAttribute('stroke-dashoffset',String(.08-p));pct.textContent=Math.round(p*100)+'%';trk.style.transform='scaleY('+p+')';td.style.top=(p*100)+'%';pbs.forEach((b,k)=>gsap.set(b,{scaleX:Math.max(0,Math.min(1,p*3-k))}));gsap.set(mk,{rotation:-8+p*24});gsap.set(cue,{opacity:Math.max(0,1-p*20)})}});
idx.forEach(b=>{const tx=$('.tx',b),qx=gsap.quickTo(tx,'x',{duration:.5,ease:'power3'}),qa=gsap.quickTo($('.ar',b),'x',{duration:.4,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;qx(x*10);qa(x*6);b.style.setProperty('--mx',(e.clientX-r.left)+'px')});b.addEventListener('pointerleave',()=>{qx(0);qa(0)})});
const jump=i=>scrollTo({top:st.start+(st.end-st.start)*(i+.5)/3,behavior:'smooth'});idx.forEach((b,i)=>b.addEventListener('click',()=>jump(i)));
document.addEventListener('keydown',e=>{if(!st.isActive||/input|textarea|select/i.test(e.target.tagName||''))return;if(e.key==='ArrowDown'||e.key==='PageDown'){if(cur<2){e.preventDefault();jump(cur+1)}}else if(e.key==='ArrowUp'||e.key==='PageUp'){if(cur>0){e.preventDefault();jump(cur-1)}}});
const dial=$('.dial',el),rx=gsap.quickTo(dial,'rotationX',{duration:.9,ease:'power3'}),ry=gsap.quickTo(dial,'rotationY',{duration:.9,ease:'power3'}),mx=gsap.quickTo(mk,'x',{duration:1,ease:'power3'}),my=gsap.quickTo(mk,'y',{duration:1,ease:'power3'});gsap.set(dial,{transformPerspective:1200});
dial.addEventListener('pointermove',e=>{const r=dial.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;rx(-y*10);ry(x*12);mx(x*22);my(y*16)});dial.addEventListener('pointerleave',()=>{rx(0);ry(0);mx(0);my(0)});
gsap.to($('.glow',el),{opacity:.55,scale:1.08,duration:2.4,ease:'sine.inOut',yoyo:true,repeat:-1});
const it=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});it.from($('.rule .ln',el),{scaleX:0,duration:1.4,ease:'expo.inOut'}).from($$('.rule .mono',el),{opacity:0,y:8,duration:.5,stagger:.06},.3).from($('.eb',el),{opacity:0,y:10,duration:.5},.2);introHead(el,it,.25);
it.from(idx,{opacity:0,x:-24,duration:.7,stagger:.08,ease:'power3.out'},.7).from($$('.ctas .btn',el),{opacity:0,y:16,duration:.7,stagger:.08},.9).from($('.tk',el),{opacity:0,rotation:-60,transformOrigin:'100px 100px',duration:1.6,ease:'expo.out'},.3).from(mk,{opacity:0,scale:.5,rotation:-30,duration:1.4,ease:'expo.out'},.5)
 .from(nv,{yPercent:100,duration:1.1,ease:'expo.out'},.6).from($$('.lt',cps[0]),{yPercent:110,opacity:0,duration:.7,stagger:.02,ease:'expo.out'},.8).from($$('p,.kw span,.ct',cps[0]),{opacity:0,y:14,duration:.6,stagger:.06},1).from(gh,{opacity:0,xPercent:8,duration:1.4,ease:'expo.out'},.4).from(cue,{opacity:0,y:-8,duration:.6},1.3).from($('.pics',el),{opacity:0,scale:.7,duration:1.4,ease:'expo.out'},.4).from(rls,{opacity:0,duration:.6,stagger:.1},1.1).from(sat,{opacity:0,duration:.6},1.2);
magnet(el)}

/* C - Manifesto: giant kinetic lines slide with scroll, then the story and chapters rise as 3D cards */
function C(el){const L1='People · Performance · Excellence · ',L2='Transformation-driven consulting · ';
el.innerHTML=`<div class="kin"><div class="kl k1"><span>${L1.repeat(3)}</span></div><div class="kl k2"><span>${L2.repeat(3)}</span></div></div>
<div class="in"><div class="gd"><div class="l"><span class="eb">About us</span>${head}</div><div class="r"><p class="rv">${P[0].split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')}</p>${ctas}</div></div>
<div class="cards">${CH.map(([n,t,ic,d])=>`<article class="cd"><i class="gl"></i><div class="ct"><span class="n">${n}</span><span class="ic"><i data-lucide="${ic}"></i></span></div><b>${t}</b><p>${d}</p></article>`).join('')}</div>
<div class="awr"><span class="mono">Recognition</span><div class="aws">${AW.map(([a,b])=>`<div class="aw"><i data-lucide="award"></i><div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div></div></div>`;
if(RM){$$('.rv .w',el).forEach(w=>w.style.opacity=1);return}
gsap.fromTo($('.k1 span',el),{xPercent:0},{xPercent:-33.33,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
gsap.fromTo($('.k2 span',el),{xPercent:-33.33},{xPercent:0,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
gsap.to($$('.rv .w',el),{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:$('.rv',el),start:'top 82%',end:'bottom 50%',scrub:.6}});
const it=gsap.timeline({scrollTrigger:{trigger:$('.in',el),start:'top 75%'}});it.from($('.eb',el),{opacity:0,y:10,duration:.5});introHead(el,it,.1);it.from($$('.ctas .btn',el),{opacity:0,y:16,duration:.7,stagger:.08},.7);
const cds=$$('.cd',el);gsap.from(cds,{y:140,rotationX:-45,rotationZ:i=>(i-1)*-6,opacity:0,transformPerspective:1200,transformOrigin:'50% 100%',duration:1.3,stagger:.14,ease:'expo.out',scrollTrigger:{trigger:$('.cards',el),start:'top 85%'}});
gsap.from($$('.aw',el),{opacity:0,x:-30,duration:.8,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:$('.awr',el),start:'top 90%'}});
cds.forEach(c=>{const rx=gsap.quickTo(c,'rotationX',{duration:.7,ease:'power3'}),ry=gsap.quickTo(c,'rotationY',{duration:.7,ease:'power3'});gsap.set(c,{transformPerspective:1000});c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*10);ry((x-.5)*12);c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});c.addEventListener('pointerleave',()=>{rx(0);ry(0)})});
magnet(el)}

/* D - Brand panel + accordion: a teal brand panel wipes open with the mark; chapters unfold like an index */
function D(el){el.innerHTML=`<div class="gd"><div class="bp"><i class="cur"></i><img class="mk" src="${MK}" alt="N’kisi mark"><span class="mono t1">N’kisi Global Consulting</span><span class="mono t2">Est. Salem, Tamil Nadu</span><div class="tk"><span>People</span><span>Performance</span><span>Excellence</span></div></div>
<div class="tx"><span class="eb">About us</span>${head}<p class="lead">${P[0]}</p>
<div class="acc-l">${CH.map(([n,t,ic,d],i)=>`<div class="ai${i?'':' on'}"><button type="button" aria-expanded="${!i}"><span class="mono">${n}</span><b>${t}</b><span class="pm"><i></i><i></i></span></button><div class="ab"><p>${d}</p></div></div>`).join('')}</div>${ctas}</div></div>`;
const ais=$$('.ai',el);const setH=(a,open,anim)=>{const b=$('.ab',a);a.classList.toggle('on',open);$('button',a).setAttribute('aria-expanded',open);if(!anim||RM){b.style.height=open?'auto':'0px';return}gsap.fromTo(b,{height:b.offsetHeight},{height:open?b.scrollHeight:0,duration:.7,ease:'expo.inOut',onComplete:()=>{if(open)b.style.height='auto'}});if(open)gsap.from($('p',b),{opacity:0,y:12,duration:.6,delay:.2,ease:'power3.out'})};
ais.forEach((a,i)=>{setH(a,i===0);$('button',a).addEventListener('click',()=>{const o=!a.classList.contains('on');ais.forEach(x=>{if(x!==a&&x.classList.contains('on'))setH(x,false,true)});setH(a,o,true)})});
if(RM)return;
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});
tl.fromTo($('.cur',el),{scaleX:1},{scaleX:0,transformOrigin:'100% 50%',duration:1.3,ease:'expo.inOut'}).fromTo($('.bp',el),{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:1.3,ease:'expo.inOut'},0)
 .from($('.mk',el),{scale:1.4,rotation:-15,opacity:0,duration:1.6,ease:'expo.out'},.6).from($$('.bp .mono,.tk span',el),{opacity:0,y:12,duration:.6,stagger:.06},1)
 .from($('.eb',el),{opacity:0,y:10,duration:.5},.4);introHead(el,tl,.5);tl.from($('.lead',el),{opacity:0,y:14,duration:.7},1).from(ais,{opacity:0,x:30,duration:.7,stagger:.08,ease:'power3.out'},1.1).from($$('.ctas .btn',el),{opacity:0,y:16,duration:.7,stagger:.08},1.3);
gsap.to($('.mk',el),{yPercent:-12,rotation:6,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
const tk=$$('.tk span',el);let k=0;setInterval(()=>{tk.forEach((s,j)=>s.classList.toggle('on',j===k));k=(k+1)%tk.length},1600);
const bp=$('.bp',el),mk=$('.mk',el),mx=gsap.quickTo(mk,'x',{duration:1,ease:'power3'}),my=gsap.quickTo(mk,'y',{duration:1,ease:'power3'});bp.addEventListener('pointermove',e=>{const r=bp.getBoundingClientRect();mx(((e.clientX-r.left)/r.width-.5)*30);my(((e.clientY-r.top)/r.height-.5)*20)});bp.addEventListener('pointerleave',()=>{mx(0);my(0)});
magnet(el)}

gsap.registerPlugin(ScrollTrigger);
const a=document.getElementById('about');if(a&&window.__hab){const s=document.createElement('style');s.textContent=window.__hab.CSS;document.head.appendChild(s);window.__hab.build(a,{})}
[['#hb',B],['#hc',C],['#hd',D]].forEach(([s,f])=>{const r=document.querySelector(s);if(r)f(r)});
window.lucide&&lucide.createIcons();
$$('.ph',document).forEach(h=>gsap.from(h.children,{opacity:0,y:24,stagger:.08,duration:.8,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
ScrollTrigger.sort();ScrollTrigger.refresh();addEventListener('load',()=>ScrollTrigger.refresh());
})();
