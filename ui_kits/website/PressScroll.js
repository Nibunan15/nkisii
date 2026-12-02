(()=>{
gsap.registerPlugin(ScrollTrigger);
const AW=[['Title Winner - Best Institute','Tamil Nadu Startup Award - 2023','https://nkisi.in/wp-content/uploads/2024/07/tn.png'],['The Grand Entrepreneur Award 2023','By Crayonz Entertainment Pvt Ltd','https://nkisi.in/wp-content/uploads/2024/07/cr-e1721898580738.png'],['Afternoon English Daily Magazine','Kongu Institutions, Erode','https://nkisi.in/wp-content/uploads/2024/07/BR.png'],['Inaugurated 15th Batch of MBA','At Selvam College of Technology','https://nkisi.in/wp-content/uploads/2024/07/SE.png']];
const N=AW.length;
const el=(css,html,tag='div')=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e};
const fits=[];const fit=()=>{const k=Math.min(innerWidth/1280,innerHeight/760);fits.forEach(f=>f.style.transform=`translate(-50%,-50%) scale(${k})`)};
const frame=sec=>{const f=el('position:absolute;left:50%;top:50%;width:1280px;height:760px;');sec.appendChild(f);fits.push(f);return f};
const HEAD=(al='center')=>`<span class="eb">Press &amp; media coverage</span><h2 class="h2" style="text-align:${al}">Awards &amp; recognition</h2>`;
const img=(src,alt,css='')=>`<img src="${src}" alt="${alt}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block;${css}">`;
const card=(i,w,h)=>{const [t,d,s]=AW[i];return el(`position:absolute;width:${w}px;height:${h}px;left:${-w/2}px;top:${-h/2}px;background:#071314;border:1px solid rgba(68,224,226,.35);clip-path:var(--clip-chamfer-md);display:flex;flex-direction:column;will-change:transform,opacity`,`<div style="flex:1;min-height:0;overflow:hidden">${img(s,t)}</div><div style="padding:18px 22px;display:flex;flex-direction:column;gap:6px;border-top:1px solid rgba(68,224,226,.25)"><span class="mono">0${i+1} / 0${N}</span><span style="font:var(--text-h3);font-size:20px;color:var(--fg-1)">${t}</span><span class="lbl" style="max-width:none">${d}</span></div>`)};
const bg=F=>F.appendChild(el('position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 50% 55%,#0B2628,transparent 72%);pointer-events:none'));

/* 6a - Coverflow rail */
(()=>{const s=document.getElementById('s6a'),F=frame(s);bg(F);
F.appendChild(el('position:absolute;left:0;right:0;top:48px;display:flex;flex-direction:column;align-items:center;gap:12px;z-index:5',HEAD()));
const vp=el('position:absolute;left:0;right:0;top:170px;bottom:60px;perspective:1200px');F.appendChild(vp);
const rail=el('position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d');vp.appendChild(rail);
const GAP=470;const cs=AW.map((_,i)=>{const c=card(i,420,440);c.style.left=(i*GAP-210)+'px';rail.appendChild(c);return c});
const st={p:0};const draw=()=>{rail.style.transform=`translateX(${-st.p*GAP}px)`;cs.forEach((c,i)=>{const d=i-st.p;const a=Math.max(-1,Math.min(1,d));c.style.transform=`translateZ(${-Math.abs(d)*220}px) rotateY(${-a*42}deg)`;c.style.opacity=Math.max(.25,1-Math.abs(d)*.45);c.style.borderColor=Math.abs(d)<.4?'#7FF0F1':'rgba(68,224,226,.35)'})};draw();
gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=2400',scrub:1,pin:true}}).to(st,{p:N-1,ease:'none',onUpdate:draw}).from(rail,{opacity:0,duration:.08},0);
})();

/* 6b - Stacking deck */
(()=>{const s=document.getElementById('s6b'),F=frame(s);bg(F);
F.appendChild(el('position:absolute;left:96px;top:0;bottom:0;width:380px;display:flex;flex-direction:column;justify-content:center;gap:14px;z-index:5',HEAD('left')+'<p style="margin:0;color:var(--fg-2);font-size:17px;line-height:1.6">Recognition for N’kisi’s work in leadership, entrepreneurship and education.</p><span class="cue" style="margin-top:12px">SCROLL TO STACK ↓</span>'));
const vp=el('position:absolute;left:520px;right:60px;top:0;bottom:0;perspective:1400px');F.appendChild(vp);
const hub=el('position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d');vp.appendChild(hub);
const cs=AW.map((_,i)=>{const c=card(i,560,500);hub.appendChild(c);return c});
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+='+(N*700),scrub:1,pin:true}});
gsap.set(cs.slice(1),{y:760,rotationX:-25});
cs.forEach((c,i)=>{if(!i)return;tl.to(c,{y:i*-14,rotationX:0,duration:1,ease:'power2.out'},i-1);for(let k=0;k<i;k++)tl.to(cs[k],{scale:1-(i-k)*.06,y:(k*-14)-(i-k)*30,rotationX:8,filter:`brightness(${1-(i-k)*.25})`,duration:1,ease:'power2.out'},i-1)});
})();

/* 6c - Split index + clip reveal */
(()=>{const s=document.getElementById('s6c'),F=frame(s);bg(F);
const L=el('position:absolute;left:96px;top:0;bottom:0;width:460px;display:flex;flex-direction:column;justify-content:center;gap:28px;z-index:5',`<div style="display:flex;flex-direction:column;gap:12px">${HEAD('left')}</div>`);F.appendChild(L);
const list=el('display:flex;flex-direction:column');L.appendChild(list);
const rows=AW.map(([t,d],i)=>{const r=el('display:grid;grid-template-columns:48px 1fr;gap:14px;padding:16px 0;border-top:1px solid var(--border-1);opacity:.35;transition:opacity .4s',`<span class="mono" style="font-size:14px">0${i+1}</span><div style="display:flex;flex-direction:column;gap:4px"><span style="font:var(--text-h3);font-size:20px;color:var(--fg-1)">${t}</span><span class="lbl" style="max-width:none">${d}</span></div>`);list.appendChild(r);return r});
const bar=el('height:3px;background:var(--border-1);overflow:hidden','<div style="height:100%;background:#44E0E2;box-shadow:0 0 10px #44E0E2;transform-origin:left;transform:scaleX(0)"></div>');L.appendChild(bar);const fill=bar.firstChild;
const box=el('position:absolute;left:620px;right:72px;top:110px;bottom:110px;clip-path:var(--clip-chamfer-md);border:1px solid rgba(68,224,226,.45);overflow:hidden;background:#071314');F.appendChild(box);
const ims=AW.map(([t,,src],i)=>{const w=el('position:absolute;inset:0;clip-path:inset(100% 0 0 0)',img(src,t,'transform:scale(1.25)'));box.appendChild(w);return w});
box.appendChild(el('position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 80px rgba(0,0,0,.5)'));
const num=el('position:absolute;right:96px;bottom:54px;font:var(--text-display);font-size:120px;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.5);z-index:6','01');F.appendChild(num);
gsap.set(ims[0],{clipPath:'inset(0% 0 0 0)'});gsap.set(ims[0].firstChild,{scale:1});rows[0].style.opacity=1;
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+='+(N*650),scrub:1,pin:true,onUpdate:x=>{fill.style.transform=`scaleX(${x.progress})`;const a=Math.min(N-1,Math.floor(x.progress*N*.999+.0001));rows.forEach((r,i)=>r.style.opacity=i===a?1:.35);num.textContent='0'+(a+1)}}});
for(let i=1;i<N;i++){tl.to(ims[i],{clipPath:'inset(0% 0 0 0)',duration:1,ease:'power2.inOut'},i-1).to(ims[i].firstChild,{scale:1,duration:1,ease:'power2.out'},i-1).to(ims[i-1].firstChild,{scale:.9,yPercent:-8,duration:1},i-1)}
tl.to({},{duration:.4});
})();

/* 6d - Depth flight */
(()=>{const s=document.getElementById('s6d'),F=frame(s);bg(F);
const stage=el('position:absolute;inset:0;perspective:800px;perspective-origin:50% 52%;overflow:hidden');F.appendChild(stage);
const world=el('position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d');stage.appendChild(world);
const D=900;
for(let k=0;k<N*2+2;k++)world.appendChild(el(`position:absolute;left:-560px;top:-320px;width:1120px;height:640px;box-sizing:border-box;border:1px solid rgba(68,224,226,${k%2?.12:.3});clip-path:polygon(50px 0,100% 0,100% calc(100% - 50px),calc(100% - 50px) 100%,0 100%,0 50px);transform:translateZ(${-k*D/2}px)`));
const cs=AW.map((_,i)=>{const c=card(i,460,420);c.style.transform=`translate3d(${i%2?230:-230}px,0,${-(i+1)*D}px) rotateY(${i%2?-12:12}deg)`;world.appendChild(c);return c});
F.appendChild(el('position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 75% at 50% 52%,transparent 50%,rgba(0,0,0,.85))'));
const head=el('position:absolute;left:0;right:0;top:0;padding:44px 0 70px;display:flex;flex-direction:column;align-items:center;gap:12px;z-index:5;background:linear-gradient(180deg,#030809 35%,transparent)',HEAD());F.appendChild(head);
const end=el('position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:8px;opacity:0;z-index:5;text-align:center',`<span class="big" style="font-size:96px;text-shadow:0 0 40px rgba(68,224,226,.6)">0${N}</span><span class="mono" style="font-size:13px">Recognitions &amp; features</span>`);F.appendChild(end);
gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=3000',scrub:1,pin:true}}).to(world,{z:(N+.6)*D,ease:'none',duration:1}).to(end,{opacity:1,scale:1.05,duration:.08},.92);
})();

/* 6e - Folding panels v3 (premium): editorial split, passe-partout panels, soft light */
(()=>{const s=document.getElementById('s6e'),F=frame(s);
F.appendChild(el('position:absolute;inset:0;background:radial-gradient(ellipse 55% 70% at 70% 50%,#0C2224 0%,#050C0D 60%,#030607 100%)'));
F.appendChild(el('position:absolute;inset:0;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27><filter id=%27n%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%272%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/></svg>")'));
const L=el('position:absolute;left:88px;top:0;bottom:0;width:360px;display:flex;flex-direction:column;justify-content:center;gap:28px;z-index:5');F.appendChild(L);
L.innerHTML=`<div style="display:flex;flex-direction:column;gap:14px"><span class="eb">Press &amp; media coverage</span><h2 style="margin:0;font:var(--text-display);font-size:54px;line-height:1.02;letter-spacing:-.01em;color:var(--fg-1)">Awards &amp;<br>recognition</h2></div>
<div style="height:1px;background:linear-gradient(90deg,rgba(68,224,226,.6),transparent)"></div>
<div style="position:relative"><span data-big style="position:absolute;right:-10px;top:-46px;font:var(--text-display);font-size:150px;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.18);pointer-events:none">01</span><div data-d style="position:relative;min-height:150px"></div></div>
<div style="display:flex;align-items:center;gap:14px"><span class="mono" data-i style="font-size:12px;color:var(--fg-1)">01</span><div data-t style="display:flex;gap:6px;flex:1"></div><span class="mono" style="font-size:12px;color:var(--fg-3)">0${N}</span></div>`;
const big=L.querySelector('[data-big]'),hd=L.querySelector('h2'),det=L.querySelector('[data-d]'),idx=L.querySelector('[data-i]'),ticks=L.querySelector('[data-t]');
const tk=AW.map(()=>{const t=el('flex:1;height:2px;background:rgba(255,255,255,.12);overflow:hidden','<i style="display:block;height:100%;background:#44E0E2;transform-origin:left;transform:scaleX(0)"></i>');ticks.appendChild(t);return t.firstChild});
const dets=AW.map(([t,d],i)=>{const e=el('position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;opacity:0',`<span style="font:var(--text-h3);font-size:26px;line-height:1.2;color:var(--fg-1);text-wrap:balance">${t}</span><span style="color:var(--fg-2);font-size:16px;line-height:1.5">${d}</span>`);det.appendChild(e);return e});
const vp=el('position:absolute;left:470px;right:30px;top:0;bottom:0;perspective:2000px;display:flex;justify-content:center;align-items:center');F.appendChild(vp);
const tw=el('position:relative;transform-style:preserve-3d');vp.appendChild(tw);const spread=el('position:relative;transform-style:preserve-3d');tw.appendChild(spread);
s.addEventListener('pointermove',e=>{const q=s.getBoundingClientRect();const x=(e.clientX-q.left)/q.width-.5,y=(e.clientY-q.top)/q.height-.5;gsap.to(tw,{rotationY:x*8,rotationX:-y*5,duration:.9,ease:'power2.out',overwrite:'auto'})});s.addEventListener('pointerleave',()=>gsap.to(tw,{rotationY:0,rotationX:0,duration:1.2,ease:'power2.out'}));
const W=176,H=430;
const row=el('position:relative;display:flex;transform-style:preserve-3d');spread.appendChild(row);
const ps=AW.map(([t,,src],i)=>{const p=el(`position:relative;width:${W}px;height:${H}px;flex:none;transform-style:preserve-3d;transform-origin:${i%2?'left':'right'} center;background:linear-gradient(180deg,#0E1B1C,#091213);box-sizing:border-box;padding:14px 14px 0;display:flex;flex-direction:column;gap:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)`,
`<div style="flex:1;min-height:0;overflow:hidden;position:relative;box-shadow:0 0 0 1px rgba(68,224,226,.35)"><div class="im" style="position:absolute;inset:0">${img(src,t,'filter:saturate(.9) contrast(1.05)')}</div></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px 14px"><span class="mono" style="font-size:10px;color:var(--fg-3)">N’KISI · PRESS</span><span class="mono" style="font-size:12px;color:var(--fg-1)">0${i+1}</span></div>
<div class="fx" style="position:absolute;inset:0;background:#030607;opacity:0;pointer-events:none"></div><div class="ol" style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px #7FF0F1,0 0 40px rgba(68,224,226,.25);opacity:0;pointer-events:none"></div><div class="sh" style="position:absolute;inset:0;background:linear-gradient(${i%2?90:270}deg,rgba(0,0,0,.9),rgba(0,0,0,.2));pointer-events:none"></div>
<div style="position:absolute;top:0;bottom:0;${i%2?'left':'right'}:0;width:22px;background:linear-gradient(${i%2?90:270}deg,rgba(0,0,0,.35),transparent);pointer-events:none"></div>`);row.appendChild(p);return p});
const sheen=el('position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.10) 50%,transparent 58%);background-size:300% 100%;background-position:130% 0;transform:translateZ(3px)');row.appendChild(sheen);
const shadow=el(`position:absolute;left:-40px;right:-40px;top:${H-10}px;height:80px;background:radial-gradient(closest-side,rgba(0,0,0,.75),transparent);filter:blur(12px);transform:translateZ(-40px) rotateX(80deg)`);spread.insertBefore(shadow,row);
const light=el(`position:absolute;left:-120px;right:-120px;top:-120px;bottom:-120px;background:radial-gradient(closest-side,rgba(68,224,226,.16),transparent 70%);pointer-events:none;transform:translateZ(-80px);opacity:0`);spread.insertBefore(light,shadow);
gsap.set(ps,{rotationY:i=>i%2?-90:90});gsap.set(spread,{scale:.8,rotationX:16,rotationY:0,y:30});gsap.set(ps.map(p=>p.querySelector('.im')),{scale:1.25});gsap.set(dets[0],{opacity:1});
let cur=0;const show=i=>{if(i===cur)return;gsap.to(dets[cur],{opacity:0,y:-10,duration:.35,ease:'power2.in',overwrite:true});gsap.fromTo(dets[i],{opacity:0,y:14},{opacity:1,y:0,duration:.6,ease:'power3.out',overwrite:true,delay:.15});idx.textContent='0'+(i+1);big.textContent='0'+(i+1);gsap.fromTo(big,{y:20,opacity:0},{y:0,opacity:1,duration:.7,ease:'power3.out',overwrite:true});ps.forEach((p,k)=>{gsap.to(p.querySelector('.fx'),{opacity:k===i?0:.38,duration:.5,overwrite:true});gsap.to(p.querySelector('.ol'),{opacity:k===i?1:0,duration:.5,overwrite:true})});cur=i};
setTimeout(()=>{ps.forEach((p,k)=>{p.querySelector('.ol').style.opacity=k===0?1:0})},0);
gsap.from(hd,{yPercent:30,opacity:0,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:s,start:'top 70%'}});
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=3000',scrub:1.2,pin:true,onUpdate:x=>{const u=Math.min(N-1,Math.max(0,Math.floor((x.progress-.08)/.62*N)));show(u)}}});
tl.to(spread,{scale:.94,rotationX:6,y:0,duration:1.2,ease:'power2.out'},0).to(light,{opacity:1,duration:1},0);
ps.forEach((p,i)=>{const at=.5+i*.75;tl.to(p,{rotationY:0,duration:1.1,ease:'power3.inOut'},at).to(p.querySelector('.sh'),{opacity:0,duration:.9,ease:'power2.out'},at+.15).to(p.querySelector('.im'),{scale:1,duration:1.4,ease:'power2.out'},at+.1).to(tk[i],{scaleX:1,duration:.75,ease:'none'},at)});
tl.to(spread,{scale:1,rotationX:4,rotationY:-14,duration:1.4,ease:'power2.inOut'},3.6).to(ps,{rotationY:i=>i%2?-9:9,duration:1.3,ease:'power2.inOut'},3.7).to(sheen,{backgroundPosition:'-30% 0',duration:1.4,ease:'power1.inOut'},3.9).to({},{duration:.5});
})();

/* 6f - Scatter to wall: cards fly in spinning and pin onto a board */
(()=>{const s=document.getElementById('s6f'),F=frame(s);bg(F);
F.appendChild(el('position:absolute;left:96px;top:0;bottom:0;width:360px;display:flex;flex-direction:column;justify-content:center;gap:14px;z-index:5',HEAD('left')+'<span class="cue" style="margin-top:12px">SCROLL TO PIN ↓</span>'));
const vp=el('position:absolute;left:480px;right:40px;top:0;bottom:0;perspective:1300px');F.appendChild(vp);
const hub=el('position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d');vp.appendChild(hub);
const POS=[[-185,-170,-4],[185,-170,3],[-185,170,2],[185,170,-3]];
const cs=AW.map((_,i)=>{const c=card(i,340,310);c.style.left=(POS[i][0]-170)+'px';c.style.top=(POS[i][1]-155)+'px';hub.appendChild(c);return c});
const pins=POS.map(([x,y])=>{const p=el(`position:absolute;left:${x-7}px;top:${y-170}px;width:14px;height:14px;border-radius:50%;background:#7FF0F1;box-shadow:0 0 14px #44E0E2;transform:translateZ(4px)`);hub.appendChild(p);return p});
const R=gsap.utils.random;
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=2000',scrub:1,pin:true}});
tl.from(cs,{x:()=>R(-700,700),y:()=>R(-500,500),z:()=>R(-1500,300),rotationX:()=>R(-180,180),rotationY:()=>R(-180,180),rotationZ:()=>R(-90,90),opacity:0,duration:1.4,ease:'power3.out',stagger:.25},0)
.to(cs,{rotationZ:i=>POS[i][2],duration:.5,ease:'back.out(2)'},'>-.2').from(pins,{scale:0,duration:.25,ease:'back.out(3)',stagger:.08},'<')
.to(hub,{rotationX:14,rotationY:-14,duration:.8,ease:'power2.inOut'},'>');
})();

/* 6g - Film strip: horizontal strip with inner image parallax and a giant counter-scrolling title */
(()=>{const s=document.getElementById('s6g'),F=frame(s);bg(F);
const big=el('position:absolute;left:0;top:90px;white-space:nowrap;font:var(--text-display);font-size:170px;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.28);z-index:1','AWARDS &amp; RECOGNITION · PRESS &amp; MEDIA · ');F.appendChild(big);
F.appendChild(el('position:absolute;left:96px;top:56px;z-index:5;display:flex;flex-direction:column;gap:10px','<span class="eb">Press &amp; media coverage</span>'));
const strip=el('position:absolute;left:0;top:300px;height:400px;display:flex;gap:36px;padding:0 140px;z-index:3');F.appendChild(strip);
const holes=c=>el('position:absolute;left:0;right:0;height:14px;'+c+';background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(68,224,226,.35) 14px 30px)');
const fr=AW.map(([t,d,src],i)=>{const f=el('position:relative;width:520px;height:400px;flex:none;background:#071314;border:1px solid rgba(68,224,226,.4);padding:22px 0;box-sizing:border-box;display:flex;flex-direction:column',`<div style="flex:1;min-height:0;overflow:hidden;position:relative"><div class="in" style="position:absolute;left:-15%;top:0;width:130%;height:100%">${img(src,t)}</div></div><div style="padding:14px 20px 0;display:flex;justify-content:space-between;gap:16px;align-items:baseline"><span style="font:var(--text-h3);font-size:19px;color:var(--fg-1)">${t}</span><span class="mono">0${i+1}</span></div><span class="lbl" style="padding:6px 20px 0;max-width:none">${d}</span>`);f.appendChild(holes('top:4px'));f.appendChild(holes('bottom:4px'));strip.appendChild(f);return f});
const dist=strip.scrollWidth-1280;
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+='+(dist+800),scrub:1,pin:true}});
tl.to(strip,{x:-dist,ease:'none',duration:1},0).to(big,{x:-900,ease:'none',duration:1},0).fromTo(fr.map(f=>f.querySelector('.in')),{xPercent:8},{xPercent:-8,ease:'none',duration:1},0).from(fr,{rotationY:-25,transformPerspective:1000,opacity:.3,duration:.25,stagger:.2},0);
})();

fit();addEventListener('resize',()=>{fit();ScrollTrigger.refresh()});
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=document.getElementById(a.dataset.jump);const st=ScrollTrigger.getAll().find(x=>x.trigger===t);scrollTo({top:st?st.start:t.offsetTop,behavior:'smooth'})}));
})();
