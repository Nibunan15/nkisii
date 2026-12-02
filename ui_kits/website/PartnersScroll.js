(()=>{
gsap.registerPlugin(ScrollTrigger);
const A=window.NK_ACAD,C=window.NK_CORP;
const src=id=>'https://drive.google.com/thumbnail?id='+id+'&sz=w400';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const el=(css,html,tag='div')=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e};
const face=(n,id,pad)=>`<div style="position:absolute;inset:-3px;clip-path:var(--clip-chamfer-md);background:linear-gradient(135deg,#7FF0F1,rgba(68,224,226,.12) 45%,rgba(68,224,226,.12) 55%,#44E0E2)"></div><div style="position:absolute;inset:0;background:#fff;clip-path:var(--clip-chamfer-md);display:flex;align-items:center;justify-content:center;padding:${pad}px;box-sizing:border-box"><img src="${src(id)}" alt="${esc(n)}" title="${esc(n)}" referrerpolicy="no-referrer" decoding="async" style="max-width:100%;max-height:100%;object-fit:contain;display:block"></div>`;
const tile=(n,id,w,h)=>el(`position:absolute;left:${-w/2}px;top:${-h/2}px;width:${w}px;height:${h}px;will-change:transform,opacity`,face(n,id,Math.round(h*.16)));
const HEAD='<span class="eb">Trusted by institutions &amp; industry</span><h2 class="h2">Our partners in growth</h2>';
const fits=[];const fit=()=>{const k=Math.min(innerWidth/1280,innerHeight/760);fits.forEach(f=>f.style.transform=`translate(-50%,-50%) scale(${k})`)};
const frame=sec=>{const f=el('position:absolute;left:50%;top:50%;width:1280px;height:760px;');sec.appendChild(f);fits.push(f);return f};
const md=(x,n)=>((x%n)+n)%n;
const hud=(left,n,lbl)=>el(`position:absolute;bottom:36px;${left?'left':'right'}:56px;z-index:6;display:flex;flex-direction:column;gap:8px;align-items:${left?'flex-start':'flex-end'};padding:14px 18px;background:rgba(3,8,9,.9);border:1px solid rgba(68,224,226,.3);clip-path:var(--clip-chamfer-sm)`,`<span class="mono">${left?'◀ INSTITUTIONS':'INDUSTRY ▶'}</span><div style="display:flex;align-items:baseline;gap:10px;flex-direction:${left?'row':'row-reverse'}"><span class="big" data-n>0</span><span class="big" style="color:var(--fg-3)">/ ${n}</span></div><span class="lbl" data-l>${lbl}</span>`);

/* 5a - Scroll corridor: scrolling drives the camera through the corridor */
(()=>{const s=document.getElementById('s5a'),F=frame(s);const GAP=430,WX=560,HY=250;
const rows=Math.max(Math.ceil(A.length/2),Math.ceil(C.length/2)),L=rows*GAP+1400;
const stage=el('position:absolute;inset:0;perspective:680px;perspective-origin:50% 52%;overflow:hidden');F.appendChild(stage);
const world=el('position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d');stage.appendChild(world);
const grid=c=>`background-image:linear-gradient(rgba(68,224,226,${c}) 1px,transparent 1px),linear-gradient(90deg,rgba(68,224,226,${c}) 1px,transparent 1px);background-size:80px 80px`;
world.appendChild(el(`position:absolute;left:${-WX}px;top:${HY}px;width:${WX*2}px;height:${L}px;transform-origin:top;transform:rotateX(-90deg);background-color:#06191B;${grid(.38)}`));
world.appendChild(el(`position:absolute;left:${-WX}px;top:${-HY}px;width:${WX*2}px;height:${L}px;transform-origin:top;transform:rotateX(-90deg);background-color:#040E0F;${grid(.12)}`));
[-1,1].forEach(sd=>world.appendChild(el(`position:absolute;left:${sd*WX}px;top:${-HY}px;width:${L}px;height:${HY*2}px;transform-origin:left;transform:rotateY(90deg);background-color:#0A1C1E;background-image:linear-gradient(90deg,rgba(68,224,226,.4) 2px,transparent 2px);background-size:${GAP/2}px 100%`)));
[[-WX,HY],[WX,HY],[-WX,-HY],[WX,-HY]].forEach(([x,y])=>world.appendChild(el(`position:absolute;left:${x-2}px;top:${y-2}px;width:4px;height:${L}px;transform-origin:top;transform:rotateX(-90deg);background:#9FF6F7;box-shadow:0 0 22px #44E0E2`)));
const zs={a:[],c:[]};
const wall=(list,side,key)=>list.forEach(([n,id],i)=>{const z=-(700+Math.floor(i/2)*GAP+(i%2)*GAP/2+(side>0?GAP/4:0));zs[key].push(z);const t=tile(n,id,250,132);t.style.transform=`translate3d(${side*(WX-8)}px,${i%2?92:-92}px,${z}px) rotateY(${side*-90}deg)`;world.appendChild(t)});
wall(A,-1,'a');wall(C,1,'c');
const portal=el(`position:absolute;left:${-WX}px;top:${-HY}px;width:${WX*2}px;height:${HY*2}px;box-sizing:border-box;transform:translateZ(${-L+300}px);border:4px solid #44E0E2;box-shadow:0 0 80px #44E0E2,inset 0 0 160px rgba(68,224,226,.5);background:radial-gradient(closest-side,rgba(190,250,251,.5),rgba(68,224,226,.1) 60%,transparent)`);world.appendChild(portal);
F.appendChild(el('position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 75% at 50% 52%,transparent 50%,rgba(0,0,0,.88))'));
const head=el('position:absolute;left:0;right:0;top:0;padding:44px 0 80px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;z-index:6;background:linear-gradient(180deg,#030809 35%,transparent)',HEAD);F.appendChild(head);
const end=el('position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;opacity:0',`<span class="big" style="font-size:96px;text-shadow:0 0 40px rgba(68,224,226,.7)">${A.length+C.length}+</span><span class="mono" style="font-size:13px">Partners in growth</span>`);F.appendChild(end);
const ha=hud(true,A.length,'Academic institutions passed'),hc=hud(false,C.length,'Corporate clients passed');F.appendChild(ha);F.appendChild(hc);
const na=ha.querySelector('[data-n]'),nc=hc.querySelector('[data-n]');
const cnt=(arr,wz)=>arr.filter(z=>z+wz>250).length;
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+='+Math.round(L*1.1),scrub:1,pin:true,onUpdate:()=>{const wz=gsap.getProperty(world,'z');na.textContent=String(cnt(zs.a,wz)).padStart(2,'0');nc.textContent=String(cnt(zs.c,wz)).padStart(2,'0')}}});
tl.to(world,{z:L-1000,ease:'none',duration:1},0).to(head,{opacity:0,y:-60,duration:.1},.02).fromTo(end,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.08},.9);
})();

/* 5b - Assemble: logos fly in from 3D space and lock into two grids */
(()=>{const s=document.getElementById('s5b'),F=frame(s);
F.appendChild(el('position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 58%,#0A2224,transparent 70%)'));
const head=el('position:absolute;left:0;right:0;top:44px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;z-index:6',HEAD);F.appendChild(head);
const seam=el('position:absolute;left:50%;top:200px;bottom:60px;width:2px;margin-left:-1px;background:linear-gradient(180deg,transparent,#44E0E2 30%,#44E0E2 70%,transparent);box-shadow:0 0 20px #44E0E2;transform-origin:center;transform:scaleY(0)');F.appendChild(seam);
const half=(list,left)=>{const wrap=el(`position:absolute;top:190px;${left?'left':'right'}:0;width:640px;height:470px;perspective:1100px;display:flex;flex-direction:column;align-items:center;gap:22px`);
const g=el('display:grid;grid-template-columns:repeat(5,104px);gap:12px;transform-style:preserve-3d');
const tiles=list.map(([n,id])=>{const t=el('position:relative;width:104px;height:58px',face(n,id,9));g.appendChild(t);return t});
const lab=el(`display:flex;align-items:baseline;gap:12px`,`<span class="big" data-n>0</span><span class="lbl">${left?'Academic institutions':'Corporate clients'}</span>`);
wrap.appendChild(g);wrap.appendChild(lab);F.appendChild(wrap);return {g,tiles,num:lab.querySelector('[data-n]'),lab}};
const L=half(A,true),R=half(C,false);const R_=gsap.utils.random;
const cnt={a:0,c:0};
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=2600',scrub:1,pin:true}});
[[L,-1,0],[R,1,.08]].forEach(([h,sd,at])=>tl.from(h.tiles,{x:()=>R_(-500,500)+sd*-200,y:()=>R_(-420,420),z:()=>R_(-2200,700),rotationX:()=>R_(-180,180),rotationY:()=>R_(-180,180),opacity:0,duration:1,ease:'power3.out',stagger:{each:.025,from:'random'}},at));
tl.from([L.lab,R.lab],{opacity:0,y:20,duration:.3},1.2).to(seam,{scaleY:1,duration:.4},1.1)
.to(cnt,{a:A.length,c:C.length,duration:.5,ease:'none',onUpdate:()=>{L.num.textContent=Math.round(cnt.a)+'+';R.num.textContent=Math.round(cnt.c)+'+'}},1.2)
.to(L.g,{rotationY:14,rotationX:6,duration:.6,ease:'power2.inOut'},1.6).to(R.g,{rotationY:-14,rotationX:6,duration:.6,ease:'power2.inOut'},1.6)
.to(head,{y:-10,scale:1.04,duration:.6},1.6);
})();

/* 5c - Panorama scrub: two bands wrap around the viewer; scrolling turns them opposite ways */
(()=>{const s=document.getElementById('s5c'),F=frame(s);const R=1000,TW=190,TH=104,Y=120,PZ=420;
F.appendChild(el('position:absolute;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 56%,#0B2628,transparent 75%)'));
const view=el('position:absolute;left:0;right:0;top:150px;bottom:130px;perspective:760px;overflow:hidden');F.appendChild(view);
const rig=el(`position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d;transform:translateZ(${PZ}px)`);view.appendChild(rig);
[-Y-TH/2-22,0,Y+TH/2+22].forEach(y=>{for(let i=0;i<12;i++)rig.appendChild(el(`position:absolute;left:${-Math.PI*R/12}px;top:${y-1}px;width:${2*Math.PI*R/12+2}px;height:2px;transform:rotateY(${i*30}deg) translateZ(${-R}px);background:linear-gradient(90deg,rgba(68,224,226,.2),#44E0E2,rgba(68,224,226,.2));box-shadow:0 0 12px #44E0E2`))});
const mk=list=>list.map(([n,id])=>{const t=tile(n,id,TW,TH);rig.appendChild(t);return t});
const TA=mk(A),TC=mk(C);
view.appendChild(el('position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#030809,transparent 14%,transparent 86%,#030809)'));
F.appendChild(el(`position:absolute;left:50%;top:150px;bottom:130px;width:${TW*1.5}px;margin-left:${-TW*.75}px;border-left:1px solid rgba(68,224,226,.4);border-right:1px solid rgba(68,224,226,.4);background:linear-gradient(90deg,rgba(68,224,226,.07),transparent 30%,transparent 70%,rgba(68,224,226,.07));pointer-events:none`));
F.appendChild(el('position:absolute;left:0;right:0;top:44px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;z-index:6',HEAD));
const ha=hud(true,A.length,'In focus · -'),hc=hud(false,C.length,'In focus · -');F.appendChild(ha);F.appendChild(hc);
const la=ha.querySelector('[data-l]'),lc=hc.querySelector('[data-l]'),na=ha.querySelector('[data-n]'),nc=hc.querySelector('[data-n]');
const place=(els,list,rot,y)=>{const sp=360/list.length;let bi=0,bd=1e9;els.forEach((e,i)=>{const a=md(i*sp+rot+180,360)-180;const v=Math.abs(a)<58;e.style.display=v?'block':'none';if(Math.abs(a)<bd){bd=Math.abs(a);bi=i}if(!v)return;e.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;e.style.opacity=Math.min(1,(58-Math.abs(a))/12);e.style.filter=Math.abs(a)<sp/2?'drop-shadow(0 0 14px #44E0E2)':'none'});return bi};
const st={a:0};const draw=()=>{const ia=place(TA,A,st.a,-Y),ic=place(TC,C,-st.a,Y);la.textContent='In focus · '+A[ia][0];lc.textContent='In focus · '+C[ic][0];na.textContent=String(ia+1).padStart(2,'0');nc.textContent=String(ic+1).padStart(2,'0')};draw();
const tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'+=3200',scrub:1,pin:true}});
tl.to(st,{a:-360,ease:'none',duration:1,onUpdate:draw},0).from(rig,{z:-600,opacity:0,duration:.08},0);
})();

fit();addEventListener('resize',()=>{fit();ScrollTrigger.refresh()});
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=document.getElementById(a.dataset.jump);const st=ScrollTrigger.getAll().find(x=>x.trigger===t);scrollTo({top:st?st.start:t.offsetTop,behavior:'smooth'})}));
})();
