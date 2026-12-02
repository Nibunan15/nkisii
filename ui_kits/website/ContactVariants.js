/* Contact page iterations A–D. Needs gsap + ScrollTrigger + lucide. */
(()=>{
const ADDR='61/62 A, Mettu Street, Idappadi, Salem – 637101, Tamil Nadu, India',PH='+91-8012308008',PHH='tel:+918012308008',EM='born2manifestskills@gmail.com';
const SOC=[['linkedin','LinkedIn','https://www.linkedin.com/company/n-kisi-institute-of-training/'],['instagram','Instagram','https://www.instagram.com/ajith_selvaraju'],['youtube','YouTube','https://youtube.com/@ajs_instinct2023'],['facebook','Facebook','https://www.facebook.com/p/Nkisi-Institute-of-Training-100071495686820/']];
const SV=[['HR Consulting','users'],['Business Consulting','briefcase'],['Brand Strategy','megaphone'],['Corporate Outbound Training','mountain'],['Leadership and Development','trending-up'],['Organizational Transformation','refresh-cw']];
const MAP='https://www.google.com/maps?q=Mettu+Street,+Idappadi,+Salem+637101&output=embed';
const LEAD='Reach us directly or send an enquiry — our team will get back to you shortly.';
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const m=t=>`<span class="m"><span>${t}</span></span>`;
const chars=t=>[...t].map((c,k)=>`<em style="--i:${k}"><u>${c===' '?'&nbsp;':c}</u></em>`).join('');
const soc=()=>`<div class="soc">${SOC.map(([i,l,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${l}"><i data-lucide="${i}"></i></a>`).join('')}</div>`;
const toast=msg=>{let t=$('#ktoast');if(!t){t=document.createElement('div');t.id='ktoast';document.body.appendChild(t)}t.textContent=msg;gsap.killTweensOf(t);gsap.fromTo(t,{y:20,opacity:0},{y:0,opacity:1,duration:.4,ease:'power3.out'});gsap.to(t,{y:20,opacity:0,duration:.4,delay:2.2})};
const copy=(v,l)=>{(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast(l+' copied'),()=>toast(v))};
const okEmail=v=>/^\S+@\S+\.\S+$/.test(v);
const clock=el=>{const b=$('.clk b',el);if(!b)return;const f=()=>b.textContent=new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}).format(new Date());f();setInterval(f,15000)};
const chipsWire=root=>$$('.chip',root).forEach(c=>c.addEventListener('click',()=>{c.classList.toggle('on');c.setAttribute('aria-pressed',c.classList.contains('on'));if(!RM)gsap.fromTo(c,{scale:.94},{scale:1,duration:.4,ease:'back.out(3)'})}));
const segWire=root=>$$('.seg',root).forEach(s=>{const bs=$$('button',s),pl=$('.pl',s);const set=b=>{bs.forEach(x=>x.classList.toggle('on',x===b));gsap.to(pl,{x:b.offsetLeft-4,width:b.offsetWidth,duration:.5,ease:'expo.out'})};bs.forEach(b=>b.addEventListener('click',()=>set(b)));requestAnimationFrame(()=>set(bs[0]))});
const formWire=(f,done)=>{chipsWire(f);segWire(f);f.addEventListener('submit',e=>{e.preventDefault();const em=$('[name=email]',f),er=$('.err',f);if(!okEmail(em.value.trim())){er.textContent='Enter a valid email';em.focus();gsap.fromTo(em.closest('.f')||em,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}er.textContent='';done?done(f):success(f)})};
const success=f=>{const ok=$('.ok',f);gsap.to($$('.fi',f),{opacity:0,y:-10,duration:.3,stagger:.03,onComplete:()=>{$$('.fi',f).forEach(x=>x.hidden=true);ok.hidden=false;gsap.from(ok.children,{opacity:0,y:16,duration:.6,stagger:.08,ease:'power3.out'})}})};
const fld=(n,l,t='text',area)=>`<div class="f fi">${area?`<textarea name="${n}" placeholder=" " rows="3"></textarea>`:`<input name="${n}" type="${t}" placeholder=" " autocomplete="off">`}<label>${l}</label><i class="bar"></i></div>`;
const OK=`<div class="ok" hidden><span class="mono">Enquiry sent</span><b>Thank you.</b><p>${LEAD.split(' — ')[1].replace(/^./,c=>c.toUpperCase())}</p></div>`;
const intro=(el,tl)=>tl.from($$('.h1 .m>span',el),{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'},.1);

/* A — Editorial split */
function A(el){el.innerHTML=`<div class="wrap"><div class="rule"><span class="mono">N’kisi Global Consulting · Contact</span><span class="mono clk">Salem, India · <b>--:--</b> IST</span><i class="ln"></i></div>
<div class="gd"><div class="l"><span class="eb">Contact us</span><h1 class="h1">${m('<span class="w1">Let’s build</span>')}${m('<span class="w2">something</span>')}${m('<span class="acc">together.<i class="ul"></i></span>')}</h1><p class="lead">${LEAD}</p>
<ul class="dl">${[['Email',EM,'mailto:'+EM,1],['Phone',PH,PHH,1],['Studio',ADDR,null,0]].map(([k,v,h,c])=>`<li><i class="hl"></i><span class="mono">${k}</span>${h?`<a href="${h}">${v}</a>`:`<span class="val">${v}</span>`}${c?`<button type="button" class="cp mono" data-v="${v}" data-l="${k}">Copy</button>`:''}</li>`).join('')}</ul>${soc()}</div>
<form class="fm" novalidate><div class="fi fh"><span class="mono">Send an enquiry</span><div class="seg"><i class="pl"></i><button type="button">Corporate</button><button type="button">College</button></div></div>
<div class="g2 fi">${fld('name','Your name')}${fld('email','Email address','email')}</div>${fld('org','Company or institution')}
<div class="fi"><span class="mono lb">I’m interested in</span><div class="chips">${SV.map(([s])=>`<button type="button" class="chip" aria-pressed="false">${s}</button>`).join('')}</div></div>
${fld('msg','Tell us about your goals',null,1)}<div class="fi sb"><span class="err mono" role="alert"></span><button class="btn p" type="submit">Send enquiry <span class="ar">→</span></button></div>${OK}</form></div>
<div class="map"><iframe title="N’kisi location" src="${MAP}" loading="lazy"></iframe><span class="pin"><i></i></span><a class="dir mono" href="https://www.google.com/maps/dir/?api=1&destination=Mettu+Street,+Idappadi,+Salem+637101" target="_blank" rel="noopener">Get directions ↗</a></div></div>`;
clock(el);formWire($('.fm',el));$$('.cp',el).forEach(b=>b.addEventListener('click',()=>copy(b.dataset.v,b.dataset.l)));
if(RM)return;const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 75%'}});
tl.from($('.rule .ln',el),{scaleX:0,duration:1.4,ease:'expo.inOut'}).from($$('.rule .mono',el),{opacity:0,y:8,duration:.5,stagger:.06},.3);intro(el,tl);
tl.fromTo($('.ul',el),{scaleX:0},{scaleX:1,duration:1,ease:'expo.inOut'},.9).from($('.lead',el),{opacity:0,y:14,duration:.7},.7).from($$('.dl .hl',el),{scaleX:0,duration:1,stagger:.1,ease:'expo.inOut'},.8).from($$('.dl li>*:not(.hl),.soc a',el),{opacity:0,y:12,duration:.6,stagger:.04},1)
 .from($('.fm',el),{opacity:0,y:40,rotationX:8,transformPerspective:1200,duration:1.2,ease:'expo.out'},.4).from($$('.fm .fi',el),{opacity:0,y:16,duration:.6,stagger:.06,ease:'power3.out'},.8);
gsap.fromTo($('.map',el),{clipPath:'inset(0 12% 0 12%)'},{clipPath:'inset(0 0% 0 0%)',ease:'none',scrollTrigger:{trigger:$('.map',el),start:'top 95%',end:'top 40%',scrub:1}});
gsap.from($('.pin',el),{y:-60,opacity:0,duration:1,ease:'bounce.out',scrollTrigger:{trigger:$('.map',el),start:'top 60%'}})}

/* B — Conversational form */
function B(el){const S=[`<p class="q">Hi, I’m <span class="iw"><input name="name" placeholder="your name" size="9"></span> from <span class="iw"><input name="org" placeholder="your organisation" size="17"></span>.</p>`,
`<p class="q">We’re a <span class="tg"><button type="button" class="chip on" aria-pressed="true">company</button><button type="button" class="chip" aria-pressed="false">college</button></span> looking for help with</p><div class="chips">${SV.map(([s,i])=>`<button type="button" class="chip" aria-pressed="false"><i data-lucide="${i}"></i>${s}</button>`).join('')}</div>`,
`<p class="q">You can reach me at <span class="iw"><input name="email" type="email" placeholder="you@company.com" size="16"></span>.</p>`];
el.innerHTML=`<div class="wrap"><div class="top"><span class="eb">Contact us · Let’s talk</span><div class="pg"><span class="mono"><b class="sn">01</b> / 03</span><i><b></b></i></div></div>
<form class="cv" novalidate>${S.map((s,i)=>`<div class="sp" data-s="${i}"${i?' hidden':''}>${s}</div>`).join('')}<div class="sp dn" hidden><p class="q">Thank you<span class="nm"></span>. <span class="acc">We’ll be in touch shortly.</span></p></div>
<div class="nv"><button type="button" class="bk mono">← Back</button><span class="err mono" role="alert"></span><span class="mono hint">Press Enter ↵</span><button type="submit" class="btn p nx">Next <span class="ar">→</span></button></div></form>
<aside class="as">${[['Email',EM,'mailto:'+EM],['Phone',PH,PHH],['Visit','Idappadi, Salem, Tamil Nadu',null]].map(([k,v,h])=>`<div><span class="mono">${k}</span>${h?`<a href="${h}">${v}</a>`:`<span>${v}</span>`}</div>`).join('')}${soc()}</aside></div>`;
const f=$('.cv',el),sp=$$('.sp',el),dn=$('.dn',el),bk=$('.bk',el),nx=$('.nx',el),sn=$('.sn',el),bar=$('.pg i b',el),er=$('.err',f);let k=0;
$$('input',f).forEach(i=>{const fit=()=>i.size=Math.max(i.placeholder.length*.9|0,i.value.length+1);i.addEventListener('input',fit);fit()});
chipsWire($('.chips',f));$$('.tg .chip',f).forEach(c=>c.addEventListener('click',()=>$$('.tg .chip',f).forEach(x=>{x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)})));
const show=(n,d)=>{const a=sp[k],b=n>=S.length?dn:sp[n];gsap.to(a,{y:-40*d,opacity:0,duration:.35,ease:'power2.in',onComplete:()=>{a.hidden=true;b.hidden=false;gsap.fromTo(b,{y:40*d,opacity:0},{y:0,opacity:1,duration:.7,ease:'expo.out'});gsap.from($$('.q,.chips .chip',b),{y:20,opacity:0,duration:.6,stagger:.03,ease:'power3.out'});const i=$('input',b);i&&setTimeout(()=>i.focus({preventScroll:true}),350)}});
 k=n;sn.textContent=String(Math.min(n,2)+1).padStart(2,'0');gsap.to(bar,{scaleX:Math.min(1,(n+1)/3),duration:.8,ease:'expo.inOut'});bk.style.visibility=n&&n<S.length?'visible':'hidden';nx.firstChild.textContent=n===2?'Send ':'Next ';if(n>=S.length){gsap.to($('.nv',el),{opacity:0,duration:.3,onComplete:()=>$('.nv',el).hidden=true});const nm=$('[name=name]',f).value.trim();$('.nm',el).textContent=nm?', '+nm:''}};
bk.style.visibility='hidden';bk.addEventListener('click',()=>k>0&&show(k-1,-1));
f.addEventListener('submit',e=>{e.preventDefault();if(k===2){const v=$('[name=email]',f).value.trim();if(!okEmail(v)){er.textContent='Enter a valid email';gsap.fromTo($('.sp[data-s="2"] .iw',f),{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}}er.textContent='';show(k+1,1)});
gsap.set(bar,{scaleX:1/3});if(RM)return;const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 75%'}});tl.from($$('.top>*',el),{opacity:0,y:10,duration:.6,stagger:.08}).from($$('.sp[data-s="0"] .q',el),{yPercent:30,opacity:0,duration:1.2,ease:'expo.out'},.2).from($$('.nv>*,.as>*',el),{opacity:0,y:12,duration:.6,stagger:.05},.6)}

/* C — Map-first v2: cinematic map stage, pin with label, glass card with quick actions + tabs */
function C(el){const DIR='https://www.google.com/maps/dir/?api=1&destination=Mettu+Street,+Idappadi,+Salem+637101';
el.innerHTML=`<div class="mp"><iframe title="N’kisi location" src="${MAP}" loading="lazy" tabindex="-1"></iframe></div><i class="sh"></i><i class="gr"></i><i class="scan"></i>
<div class="pin"><span class="rg r1"></span><span class="rg r2"></span><span class="rg r3"></span><i class="dot"></i><div class="lbl"><span class="mono">You’ll find us here</span><b>N’kisi Institute</b><span class="ad">Mettu Street, Idappadi, Salem</span><a class="mono" href="${DIR}" target="_blank" rel="noopener">Directions ↗</a></div></div>
<div class="wrap"><div class="cd"><div class="ct"><span class="eb">Contact us</span><span class="mono clk"><i></i>Salem · <b>--:--</b> IST</span></div>
<h1 class="h1">${m('Come say')}${m('<span class="acc">hello.<i class="ul"></i></span>')}</h1><p class="lead">${LEAD}</p>
<div class="qa">${[['phone','Call',PH,PHH,0],['mail','Email','Write to us','mailto:'+EM,0],['navigation','Visit','Get directions',DIR,1]].map(([i,k,v,h,x])=>`<a class="q" href="${h}"${x?' target="_blank" rel="noopener"':''}><span class="ic"><i data-lucide="${i}"></i></span><span class="mono">${k}</span><b>${v}</b><i class="qar" aria-hidden="true">↗</i></a>`).join('')}</div>
<div class="tabs" role="tablist"><i class="pl"></i><button type="button" role="tab" class="on" data-t="0">Send an enquiry</button><button type="button" role="tab" data-t="1">All details</button></div>
<div class="pv"><div class="pn" data-p="0"><form class="fm" novalidate><div class="fi fh"><span class="mono">I’m from a</span><div class="seg"><i class="pl"></i><button type="button">Company</button><button type="button">College</button></div></div>
<div class="g2 fi">${fld('name','Your name')}${fld('email','Email address','email')}</div>
<div class="fi"><span class="mono lb">Interested in</span><div class="chips">${SV.map(([s])=>`<button type="button" class="chip" aria-pressed="false">${s}</button>`).join('')}</div></div>
${fld('msg','A line about your goals (optional)',null,1)}<div class="fi meta"><span class="mono prog"><i><b></b></i><span class="pt">0 / 3 done</span></span><span class="mono cc">0 / 280</span></div><div class="fi sb"><span class="err mono" role="alert"></span><button class="btn p" type="submit">Send enquiry <span class="ar">→</span></button></div>${OK}</form></div>
<div class="pn" data-p="1" hidden><ul class="dl">${[['mail','Email',EM,'mailto:'+EM,1],['phone','Phone',PH,PHH,1],['map-pin','Address',ADDR,null,0]].map(([i,k,v,h,c])=>`<li><span class="ic"><i data-lucide="${i}"></i></span><div><span class="mono">${k}</span>${h?`<a href="${h}">${v}</a>`:`<span class="val">${v}</span>`}</div>${c?`<button type="button" class="cp mono" data-v="${v}" data-l="${k}">Copy</button>`:''}</li>`).join('')}</ul><div class="dr"><span class="mono">Follow</span>${soc()}</div></div></div></div></div>
<div class="ft"><div class="mm" role="group" aria-label="Map style"><i class="pl"></i><button type="button" class="on" data-m="dark">Night</button><button type="button" data-m="day">Day</button></div><span class="mono">11.58° N · 77.84° E</span><span class="mono">Idappadi · Salem · Tamil Nadu</span><a class="mono" href="${DIR}" target="_blank" rel="noopener">Open in Maps ↗</a></div>`;
clock(el);const fm=$('.fm',el);formWire(fm,f=>{const ok=$('.ok',f);gsap.to($$('.fi',f),{opacity:0,y:-10,duration:.3,stagger:.03,onComplete:()=>{$$('.fi',f).forEach(x=>x.hidden=true);ok.hidden=false;const nm=$('[name=name]',f).value.trim();$('b',ok).textContent=nm?'Thank you, '+nm.split(' ')[0]+'.':'Thank you.';if(!RM){gsap.from(ok.children,{opacity:0,y:16,duration:.6,stagger:.08,ease:'power3.out'});gsap.fromTo($$('.rg',el),{borderColor:'#fff'},{borderColor:'#44E0E2',duration:1.2});gsap.fromTo($('.dot',el),{scale:2.2},{scale:1,duration:1,ease:'elastic.out(1,.4)'})}}})});
$$('.cp',el).forEach(b=>b.addEventListener('click',()=>copy(b.dataset.v,b.dataset.l)));
const pb=$('.prog b',el),pt=$('.pt',el),cc=$('.cc',el),msg=$('[name=msg]',fm);msg.maxLength=280;
const upd=()=>{const n=[$('[name=name]',fm).value.trim(),okEmail($('[name=email]',fm).value.trim())?1:'',$$('.chip.on',fm).length?1:''].filter(Boolean).length;pt.textContent=n+' / 3 done';gsap.to(pb,{scaleX:n/3,duration:.6,ease:'expo.out'});pb.parentNode.classList.toggle('full',n===3);cc.textContent=msg.value.length+' / 280'};
fm.addEventListener('input',upd);fm.addEventListener('click',()=>setTimeout(upd,0));msg.addEventListener('input',()=>{msg.style.height='auto';msg.style.height=Math.min(160,msg.scrollHeight)+'px'});
const mm=$('.mm',el),mb=$$('.mm button',el),mpl=$('.mm .pl',el),ifr=$('.mp iframe',el);const ms=b=>{mb.forEach(x=>x.classList.toggle('on',x===b));gsap.to(mpl,{x:b.offsetLeft-3,width:b.offsetWidth,duration:.5,ease:'expo.out'});el.classList.toggle('day',b.dataset.m==='day');if(!RM)gsap.fromTo(ifr,{opacity:.4},{opacity:1,duration:.8})};mb.forEach(b=>b.addEventListener('click',()=>ms(b)));requestAnimationFrame(()=>ms(mb[0]));
const tb=$$('.tabs button',el),pl=$('.tabs .pl',el),pns=$$('.pn',el),pv=$('.pv',el);
const set=(b,anim)=>{tb.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});gsap.to(pl,{x:b.offsetLeft,width:b.offsetWidth,duration:anim?.6:0,ease:'expo.out'});
 const h0=pv.offsetHeight;pns.forEach(p=>p.hidden=p.dataset.p!==b.dataset.t);if(!anim||RM)return;const h1=pv.offsetHeight,on=pns.find(p=>!p.hidden);
 gsap.fromTo(pv,{height:h0},{height:h1,duration:.6,ease:'expo.inOut',clearProps:'height',onComplete:()=>ScrollTrigger.refresh()});gsap.from(on.querySelectorAll('.fi,.dl li,.dr'),{opacity:0,y:16,duration:.55,stagger:.05,ease:'power3.out',delay:.1})};
tb.forEach((b,k)=>{b.addEventListener('click',()=>set(b,true));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tb[(k+(e.key==='ArrowRight'?1:-1)+tb.length)%tb.length];n.focus();set(n,true)}})});requestAnimationFrame(()=>set(tb[0]));
if(RM)return;
const mp=$('.mp',el),pin=$('.pin',el),cd=$('.cd',el);
const mx=gsap.quickTo(mp,'x',{duration:1.4,ease:'power3'}),my=gsap.quickTo(mp,'y',{duration:1.4,ease:'power3'}),px=gsap.quickTo(pin,'x',{duration:1.1,ease:'power3'}),py=gsap.quickTo(pin,'y',{duration:1.1,ease:'power3'});
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;mx(x*-26);my(y*-18);px(x*-40);py(y*-28)});
const rx=gsap.quickTo(cd,'rotationY',{duration:.9,ease:'power3'}),ry=gsap.quickTo(cd,'rotationX',{duration:.9,ease:'power3'});gsap.set(cd,{transformPerspective:1600});
cd.addEventListener('pointermove',e=>{const r=cd.getBoundingClientRect();rx(((e.clientX-r.left)/r.width-.5)*4);ry(-((e.clientY-r.top)/r.height-.5)*3);cd.style.setProperty('--gx',(e.clientX-r.left)+'px');cd.style.setProperty('--gy',(e.clientY-r.top)+'px')});cd.addEventListener('pointerleave',()=>{rx(0);ry(0)});
$$('.qa .q',el).forEach(q=>{const qx=gsap.quickTo(q,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(q,'y',{duration:.5,ease:'power3'});q.addEventListener('pointermove',e=>{const r=q.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.15);qy((e.clientY-r.top-r.height/2)*.2)});q.addEventListener('pointerleave',()=>{qx(0);qy(0)})});
$$('.rg',el).forEach((r,i)=>gsap.fromTo(r,{scale:.2,opacity:.9},{scale:1,opacity:0,duration:3,ease:'power2.out',repeat:-1,delay:i}));
gsap.fromTo($('.scan',el),{yPercent:-100},{yPercent:100,duration:6,ease:'none',repeat:-1});
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 70%'}});
tl.fromTo(mp,{scale:1.25,filter:'blur(10px)'},{scale:1.04,filter:'blur(0px)',duration:2.2,ease:'expo.out'}).from($('.gr',el),{opacity:0,duration:1.6},.3)
 .from($('.dot',el),{y:-120,opacity:0,duration:1.1,ease:'bounce.out'},.7).from($('.lbl',el),{opacity:0,x:-20,clipPath:'inset(0 100% 0 0)',duration:1,ease:'expo.out'},1.4)
 .from(cd,{x:-80,opacity:0,duration:1.3,ease:'expo.out'},.3).from($$('.ct>*',el),{opacity:0,y:10,duration:.5,stagger:.06},.7);intro(el,tl);
tl.fromTo($('.ul',el),{scaleX:0},{scaleX:1,duration:1,ease:'expo.inOut'},1.1).from($('.lead',el),{opacity:0,y:12,duration:.6},.9).from($$('.qa .q',el),{opacity:0,y:20,rotationX:-30,transformOrigin:'50% 0',duration:.8,stagger:.08,ease:'expo.out'},1)
 .from($$('.tabs,.pn[data-p="0"] .fi',el),{opacity:0,y:14,duration:.6,stagger:.05},1.1).from($$('.ft>*',el),{opacity:0,y:10,duration:.6,stagger:.08},1.3)}

/* D — Big type */
function D(el){el.innerHTML=`<div class="wrap"><div class="hd"><span class="eb">Contact us</span><h1 class="h1">${m('Pick a way')}${m('<span class="w2">to reach us.</span>')}</h1></div>
<div class="bl">${[['01','Write',EM,'mailto:'+EM,'Copy email'],['02','Call','+91 80123 08008',PHH,'Copy number'],['03','Visit','Idappadi, Salem','https://www.google.com/maps/dir/?api=1&destination=Mettu+Street,+Idappadi,+Salem+637101','Directions ↗']].map(([n,k,v,h,c],i)=>`<div class="br"><i class="hl"></i><span class="mono n">${n} · ${k}</span><a class="val" href="${h}"${i===2?' target="_blank" rel="noopener"':''}>${chars(v)}</a><button type="button" class="cp mono" data-i="${i}">${c}</button></div>`).join('')}</div>
<div class="sv"><div class="svh"><span class="mono">Or tell us what you need</span><span class="mono cnt">0 selected</span></div><div class="grid">${SV.map(([s,i],k)=>`<button type="button" class="chip card" aria-pressed="false"><span class="ic"><i data-lucide="${i}"></i></span><span class="mono">${String(k+1).padStart(2,'0')}</span><b>${s}</b><i class="ck"></i></button>`).join('')}</div>
<form class="inl" novalidate><div class="f fi">${'<input name="email" type="email" placeholder=" " autocomplete="off"><label>Your email address</label><i class="bar"></i>'}</div><button class="btn p fi" type="submit">Send enquiry <span class="ar">→</span></button><span class="err mono" role="alert"></span>${OK}</form>${soc()}</div></div>`;
const cnt=$('.cnt',el);formWire($('.inl',el));$$('.card',el).forEach(c=>c.addEventListener('click',()=>setTimeout(()=>{const n=$$('.card.on',el).length;cnt.textContent=n+' selected'},0)));
$$('.br .cp',el).forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;if(i===0)copy(EM,'Email');else if(i===1)copy(PH,'Number');else window.open('https://www.google.com/maps/dir/?api=1&destination=Mettu+Street,+Idappadi,+Salem+637101','_blank','noopener')}));
if(RM)return;const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 75%'}});intro(el,tl);
tl.from($$('.br .hl',el),{scaleX:0,duration:1.3,stagger:.12,ease:'expo.inOut'},.3).from($$('.br .val em',el),{yPercent:110,opacity:0,duration:.8,stagger:.008,ease:'expo.out'},.5).from($$('.br .n,.br .cp',el),{opacity:0,y:10,duration:.5,stagger:.04},.8);
gsap.from($$('.card',el),{opacity:0,y:40,rotationX:-30,transformPerspective:900,duration:.9,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:$('.sv',el),start:'top 80%'}});
$$('.br',el).forEach(r=>{const v=$('.val',r),qx=gsap.quickTo(v,'x',{duration:.6,ease:'power3'});r.addEventListener('pointermove',e=>{const b=r.getBoundingClientRect();qx(((e.clientX-b.left)/b.width-.5)*24)});r.addEventListener('pointerleave',()=>qx(0))})}

gsap.registerPlugin(ScrollTrigger);
[['#ka',A],['#kb',B],['#kc',C],['#kd',D]].forEach(([s,f])=>{const r=$(s);if(r)f(r)});
window.lucide&&lucide.createIcons();
$$('.ph').forEach(h=>gsap.from(h.children,{opacity:0,y:24,stagger:.08,duration:.8,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
ScrollTrigger.refresh();addEventListener('load',()=>ScrollTrigger.refresh());
})();
