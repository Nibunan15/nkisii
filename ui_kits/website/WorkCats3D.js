/* Work page - "College · Content · Corporate" 3D category deck. Needs gsap + ScrollTrigger + lucide. */
(()=>{
const CSS=`#wc3{position:relative;overflow:hidden;padding:104px 0 96px;background:radial-gradient(900px 500px at 50% 0%,rgba(68,224,226,.07),transparent 70%)}
#wc3 .in{max-width:var(--container,1200px);margin:0 auto;padding:0 var(--gutter,24px);box-sizing:border-box;display:flex;flex-direction:column;gap:40px}
#wc3 .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}#wc3 .hd>div{display:flex;flex-direction:column;gap:12px}
#wc3 .eb{font:var(--text-eyebrow);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--fg-accent)}
#wc3 h2{margin:0;font:var(--text-h1);color:var(--fg-1);display:flex;flex-wrap:wrap;gap:0 .3em;align-items:baseline}#wc3 h2 .w{display:inline-block;overflow:hidden;padding-bottom:.08em;vertical-align:bottom}#wc3 h2 .w>span{display:inline-block}#wc3 h2 .dt{color:#44E0E2}
#wc3 .jmp{display:flex;gap:8px;flex-wrap:wrap}#wc3 .jmp a{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border:1px solid var(--border-1);background:var(--surface-1);color:var(--fg-2);text-decoration:none;white-space:nowrap;font:600 14px/1.2 var(--font-sans);transition:border-color .25s,color .25s}#wc3 .jmp a:hover{border-color:#44E0E2;color:#44E0E2}#wc3 .jmp svg{width:14px;height:14px}
#wc3 .stage{perspective:1600px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
#wc3 .cd{position:relative;transform-style:preserve-3d;will-change:transform;cursor:default}
#wc3 .fc{position:relative;height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;padding:30px;background:linear-gradient(160deg,#122326,#0B1719 60%);border:1px solid var(--border-1);transform-style:preserve-3d;transition:border-color .4s,box-shadow .4s;overflow:hidden}
#wc3 .cd:hover .fc,#wc3 .cd.open .fc{border-color:rgba(68,224,226,.55);box-shadow:0 40px 80px rgba(0,0,0,.5),0 0 0 1px rgba(68,224,226,.2),0 0 60px rgba(68,224,226,.12)}
#wc3 .gl{position:absolute;inset:0;pointer-events:none;background:radial-gradient(420px circle at var(--gx,50%) var(--gy,0%),rgba(68,224,226,.16),transparent 55%);opacity:0;transition:opacity .4s}#wc3 .cd:hover .gl{opacity:1}
#wc3 .bn{position:absolute;right:-6px;top:-24px;font:800 170px/1 var(--font-display);color:transparent;-webkit-text-stroke:1px rgba(68,224,226,.16);pointer-events:none;transform:translateZ(-30px)}
#wc3 .tp{display:flex;justify-content:space-between;align-items:center;transform:translateZ(50px)}#wc3 .ic{width:56px;height:56px;display:grid;place-items:center;background:rgba(68,224,226,.12);color:#44E0E2;clip-path:var(--clip-chamfer-sm)}#wc3 .ic svg{width:24px;height:24px}#wc3 .no{font:700 12px var(--font-mono);color:var(--fg-3)}
#wc3 h3{margin:0;font:var(--text-h2);color:var(--fg-1);transform:translateZ(40px)}#wc3 .ct{font:700 12px var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:#44E0E2;transform:translateZ(30px);display:flex;align-items:baseline;gap:8px}#wc3 .ct b{font:700 28px/1 var(--font-display);letter-spacing:0}
#wc3 .ds{margin:0;color:var(--fg-2);font-size:16px;line-height:1.6;text-wrap:pretty;transform:translateZ(20px)}
#wc3 .ls{display:flex;flex-direction:column;transform:translateZ(16px);overflow:hidden}
#wc3 .rw{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--border-1);font-size:14.5px;line-height:1.4;color:var(--fg-1);font-weight:600;text-decoration:none;position:relative}
#wc3 .rw:before{content:"";position:absolute;left:-30px;right:-30px;top:0;bottom:0;background:rgba(68,224,226,.07);transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.2,.8,.2,1)}#wc3 .rw:hover:before{transform:scaleX(1)}
#wc3 .rw>*{position:relative}#wc3 .rw small{font-size:13px;font-weight:500;color:var(--fg-3)}#wc3 .rw .nm{display:flex;gap:10px;align-items:center}#wc3 .rw svg{width:16px;height:16px;color:#44E0E2}#wc3 a.rw:hover .ar{transform:translate(3px,-3px)}#wc3 .ar{transition:transform .3s}
#wc3 .mr{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:10px 0 0;background:none;border:0;cursor:pointer;color:#44E0E2;font:700 12px var(--font-mono);letter-spacing:.12em;text-transform:uppercase;transform:translateZ(30px)}#wc3 .mr svg{width:14px;height:14px;transition:transform .4s}#wc3 .cd.open .mr svg{transform:rotate(180deg)}
#wc3 .flr{position:absolute;left:10%;right:10%;bottom:-30px;height:60px;background:radial-gradient(50% 50% at 50% 50%,rgba(68,224,226,.18),transparent);filter:blur(10px);pointer-events:none}
@media(max-width:900px){#wc3 .stage{grid-template-columns:minmax(0,1fr);perspective:none}#wc3 .cd{transform:none!important}#wc3 .fc{transform:none!important;opacity:1!important}#wc3 .in{padding-left:20px;padding-right:20px}#wc3 .bn{font-size:120px}}`;
const $=(q,r)=>r.querySelector(q),$$=(q,r)=>[...r.querySelectorAll(q)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function build(el,{col,cor,ch,split,type}){
const LIM=5,row=(a,b)=>`<div class="rw"><span>${a}</span><small>${b}</small></div>`;
const cats=[['work-college','College','graduation-cap',col.length,'Programs','Workshops, induction programs, outbound training and guest lectures with universities and colleges.',col.map(([o,w])=>row(split(o)[0],type(w)))],
['work-content','Content','play-circle',ch.length,'Channels','Talks, sessions and learning content from N’kisi and our founder.',ch.map(([i,l,u])=>`<a class="rw" href="${u}" target="_blank" rel="noopener"><span class="nm"><i data-lucide="${i}"></i>${l}</span><span class="ar"><i data-lucide="arrow-up-right"></i></span></a>`)],
['work-corporate','Corporate','building-2',cor.length,'Programs','Team building, outbound training and consulting interventions for companies and industry bodies.',cor.map(([o,w])=>row(split(o)[0],type(w)))]];
el.innerHTML=`<div class="in"><div class="hd"><div><span class="eb">Our work</span><h2>${['College','·','Content','·','Corporate'].map(w=>`<span class="w"><span${w==='·'?' class="dt"':''}>${w}</span></span>`).join('')}</h2></div><div class="jmp">${[['Projects & case studies','pjss'],['Client testimonials','clients']].map(([l,id])=>`<a href="#${id}" data-j="${id}">${l}<i data-lucide="arrow-down"></i></a>`).join('')}</div></div>
<div class="stage">${cats.map(([id,t,ic,n,u,d,rows],k)=>`<article class="cd" id="${id}"><div class="fc"><i class="gl"></i><span class="bn">0${k+1}</span><div class="tp"><span class="ic"><i data-lucide="${ic}"></i></span><span class="no">0${k+1} / 03</span></div><h3>${t}</h3><span class="ct"><b data-n="${n}">0</b>${u}</span><p class="ds">${d}</p><div class="ls">${rows.join('')}</div>${rows.length>LIM?`<button class="mr" type="button"><span>Show all ${rows.length}</span><i data-lucide="chevron-down"></i></button>`:''}</div></article>`).join('')}</div><i class="flr"></i></div>`;
window.lucide&&lucide.createIcons();
$$('[data-j]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=document.getElementById(a.dataset.j);t&&scrollTo({top:t.getBoundingClientRect().top+scrollY-64,behavior:'smooth'})}));
const cds=$$('.cd',el);
/* collapsible long lists */
cds.forEach(c=>{const b=$('.mr',c),ls=$('.ls',c);if(!b)return;const rs=$$('.rw',ls);const shut=()=>rs.slice(0,LIM).reduce((h,r)=>h+r.offsetHeight,0);gsap.set(ls,{height:shut()});
 b.addEventListener('click',()=>{const o=c.classList.toggle('open');$('span',b).textContent=o?'Show less':'Show all '+rs.length;gsap.to(ls,{height:o?ls.scrollHeight:shut(),duration:.8,ease:'expo.inOut',onComplete:()=>ScrollTrigger.refresh()});if(o)gsap.fromTo(rs.slice(LIM),{opacity:0,x:-14,rotationX:-40},{opacity:1,x:0,rotationX:0,duration:.6,stagger:.04,delay:.15,ease:'power3.out'})})});
if(RM){$$('[data-n]',el).forEach(b=>b.textContent=b.dataset.n);return}
/* intro: heading words rise; cards deal in from a 3D fan */
gsap.from($$('h2 .w>span',el),{yPercent:110,duration:1,stagger:.07,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 75%'}});
gsap.from($$('.jmp a',el),{opacity:0,y:14,duration:.6,stagger:.08,delay:.3,scrollTrigger:{trigger:el,start:'top 75%'}});
const tl=gsap.timeline({scrollTrigger:{trigger:$('.stage',el),start:'top 80%'}});
tl.from(cds,{y:220,z:-400,rotationX:55,rotationY:i=>(i-1)*-30,rotationZ:i=>(i-1)*8,opacity:0,transformOrigin:'50% 100%',duration:1.4,stagger:.14,ease:'expo.out'})
 .from($$('.ic',el),{scale:0,rotation:-90,duration:.8,stagger:.14,ease:'back.out(2.2)'},.45)
 .from($$('.bn',el),{opacity:0,x:60,duration:1.2,stagger:.14,ease:'expo.out'},.4)
 .from(cds.map(c=>$$('.rw',c).slice(0,LIM)).flat(),{opacity:0,x:-16,rotationX:-50,transformOrigin:'50% 0',duration:.6,stagger:.03,ease:'power3.out'},.7)
 .from($$('.mr',el),{opacity:0,y:10,duration:.5},1.2);
$$('[data-n]',el).forEach((b,i)=>{const o={v:0};tl.to(o,{v:+b.dataset.n,duration:1.4,ease:'power3.out',onUpdate:()=>b.textContent=Math.round(o.v)},.6+i*.14)});
/* scroll: cards drift at different depths */
gsap.fromTo(cds,{yPercent:0},{yPercent:i=>[-5,3,-8][i],ease:'none',immediateRender:false,scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}});
/* cursor: 3D tilt + glare + depth lift; neighbours lean away */
cds.forEach((c,k)=>{const f=$('.fc',c),rx=gsap.quickTo(f,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(f,'rotationY',{duration:.6,ease:'power3'}),tz=gsap.quickTo(f,'z',{duration:.6,ease:'power3'});
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;rx((.5-y)*10);ry((x-.5)*14);tz(40);f.style.setProperty('--gx',x*100+'%');f.style.setProperty('--gy',y*100+'%');cds.forEach((o,j)=>{if(j!==k)gsap.to($('.fc',o),{rotationY:(j-k)*6,z:-30,opacity:.7,duration:.6,ease:'power3',overwrite:'auto'})})});
 c.addEventListener('pointerleave',()=>{rx(0);ry(0);tz(0);cds.forEach((o,j)=>{if(j!==k)gsap.to($('.fc',o),{rotationY:0,z:0,opacity:1,duration:.6,ease:'power3',overwrite:'auto'})})})});
}
function WorkCategories3D(props){const ref=React.useRef(null);React.useEffect(()=>{const el=ref.current;if(!el||el.__m||!window.gsap)return;el.__m=1;gsap.registerPlugin(ScrollTrigger);if(!document.getElementById('wc3-css')){const s=document.createElement('style');s.id='wc3-css';s.textContent=CSS;document.head.appendChild(s)}build(el,props);setTimeout(()=>ScrollTrigger.refresh(),200)},[]);return React.createElement('section',{ref,id:'wc3','data-screen-label':'College · Content · Corporate'})}
window.WorkCategories3D=WorkCategories3D;window.__wc3={CSS,build};
})();
