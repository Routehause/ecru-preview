(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:820px)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ramp=(v,a,b)=>clamp((v-a)/(b-a));

/* Christmas shows from 1 November to 2 January only */
const now=new Date(),festive=now.getMonth()>=10||(now.getMonth()===0&&now.getDate()<=2);
$$('#fest,.noel').forEach(x=>x.hidden=!festive);
if(!festive)$$('a[href*="#christmas"],#t-christmas').forEach(a=>(a.closest('li')||a).hidden=true);

/* header */
const top=$('.top');let last=0;
const head=()=>{const y=scrollY,h=$('.wheel'),edge=h?h.offsetHeight-90:120;
  top.classList.toggle('solid',y>edge);top.classList.toggle('away',y>last&&y>edge+200);last=y};
addEventListener('scroll',head,{passive:true});head();
const over=$('.over');
$('.burger').onclick=()=>{$$('.pic img',over).forEach((i,n)=>{i.src=i.dataset.src;i.classList.toggle('on',!n)});over.showModal();document.documentElement.style.overflow='hidden'};
over.addEventListener('close',()=>document.documentElement.style.overflow='');
$('.close',over).onclick=()=>over.close();
$$('.big a',over).forEach(a=>{const f=()=>$$('.pic img',over).forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.p));a.onpointerenter=f;a.onfocus=f});
$$('a',over).forEach(a=>a.addEventListener('click',()=>over.close()));

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(e=>io.observe(e));

/* turntable */
const wh=$('.wheel');
if(wh){
  const D=[["pirzola", "Pirzola", "Lamb chops, sauteed potatoes, grilled pepper and tomato, gravy.", "28.50"], ["humus", "Humus", "Chickpeas, tahini, olive oil, lemon juice and garlic, with bread.", "8.95"], ["kofte", "Yogurtlu Kofte", "Charcoal lamb skewers, tomato sauce, yoghurt, peppers, tomato.", "25.50"], ["kalamari", "Kalamari", "Deep fried squid, rocket, tartar sauce.", "10.95"], ["tavuk", "Tavuk Shish", "Chicken breast cubes, grilled peppers and tomato, cacik.", "24.50"], ["kazandibi", "Kazandibi", "Caramelised mastic milk pudding, cinnamon, vanilla ice cream.", "8.95"], ["mousakka", "Mousakka", "Aubergine, peppers, potato, courgette and minced lamb under a bechamel and cheddar gratin.", "24.00"], ["falafel", "Falafel", "Chickpea, broad bean and mixed vegetable fritters with humus.", "8.95"], ["sucuk", "Grilled Sucuk", "Charcoal grilled Turkish beef sausage.", "9.95"], ["lentil", "Lentil Soup", "Traditional Anatolian spiced red lentil soup, with bread.", "8.45"]];
  const n=D.length,dish=$('.dish'),lead=$('.lead'),els=D.map(([k,t])=>{const p=document.createElement('div');p.className='plate';p.innerHTML=`<img src="img/plate-${k}${small?"-s":""}.webp" alt="" width="1200" height="1200" draggable="false">`;wh.insertBefore(p,lead);return p});
  let pos=calm?0:-2.4,to=0,at=0,W,H,S,run=false;
  const step=.62;
  const lay=()=>{const nar=W<=820,R=nar?W*1.02:H*.98,cx=nar?W*.5:W*.72+R,cy=nar?70+S/2+R:H*.5+42,base=nar?-Math.PI/2:Math.PI;
    els.forEach((p,i)=>{let d=((i-pos)%n+n*1.5)%n-n/2;const a=base+(nar?1:-1)*d*step,k=1-Math.min(1,Math.abs(d))*.44;
      const x=cx+Math.cos(a)*R-S/2,y=cy+Math.sin(a)*R-S/2;p.style.visibility=Math.abs(d)>3?'hidden':'';p.style.zIndex=Math.abs(d)<.5?2:1;
      p.style.transform=`translate(${x}px,${y}px) scale(${k}) rotate(${d*(nar?36:-36)}deg)`})};
  const size=()=>{W=wh.clientWidth;H=wh.clientHeight;S=W<=820?Math.min(W*.86,H*.5-55):Math.min(H*.89,W*.53);wh.style.setProperty('--s',S+'px');lay()};
  const go=()=>{if(run)return;run=true;let t0=performance.now();const f=()=>{const t1=performance.now();pos+=(to-pos)*(calm?1:1-Math.exp(-Math.max(8,t1-t0)/170));t0=t1;lay();if(Math.abs(to-pos)>.001||drag)requestAnimationFrame(f);else{pos=to;lay();run=false}};f()};
  const set=v=>{to=v;const i=((Math.round(to)%n)+n)%n;if(i!==at){at=i;const[,t,d,p]=D[i];dish.innerHTML=`<h2>${t}</h2><p>${d}</p><b>${p}</b>`;dish.classList.remove('swap');void dish.offsetWidth;dish.classList.add('swap');}go()};
  let drag=null;
  wh.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||e.button)return;drag={x:e.clientX,y:e.clientY,v:to,id:e.pointerId,on:false}});
  addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const nar=W<=820,dx=e.clientX-drag.x,dy=e.clientY-drag.y,m=nar?dx:(Math.abs(dy)>Math.abs(dx)?dy:dx);
    if(!drag.on&&Math.abs(m)>6){drag.on=true;wh.classList.add('drag')}if(drag.on)set(drag.v-m/(S*.62))});
  const up=()=>{if(!drag)return;const o=drag.on;drag=null;wh.classList.remove('drag');if(o)set(Math.round(to))};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  $('#next').onclick=()=>set(Math.round(to)+1);$('#prev').onclick=()=>set(Math.round(to)-1);
  wh.addEventListener('keydown',e=>{if(e.key==='ArrowRight')set(Math.round(to)+1);if(e.key==='ArrowLeft')set(Math.round(to)-1)});
  addEventListener('resize',size);size();
  /* the table turns by itself until the visitor touches it */
  let auto=!calm,seen=true;const mine=()=>{auto=false;dish.setAttribute('aria-live','polite')};
  ['pointerdown','keydown','focusin'].forEach(k=>wh.addEventListener(k,mine));
  new IntersectionObserver(([e])=>seen=e.isIntersecting,{threshold:.5}).observe(wh);
  const first=els[0].firstChild;Promise.race([first.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(()=>{go();setInterval(()=>{if(auto&&seen&&!document.hidden)set(Math.round(to)+1)},5200)});
}

/* arrow keys inside any tab list */
$$('[role=tablist]').forEach(l=>{const b=()=>$$('[role=tab]',l).filter(x=>!x.hidden);const rove=()=>b().forEach(x=>x.tabIndex=x.getAttribute('aria-selected')==='true'?0:-1);rove();l.addEventListener('click',rove);
  l.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const q=b(),t=q[(q.indexOf(document.activeElement)+d+q.length)%q.length];t.click();t.focus();rove();e.preventDefault()})});

/* scroll scenes: hand draw() a smoothed progress from 0 to 1 while the section is on screen */
const scene=(sec,draw)=>{let cur=0,on=false,t0=0,first=true;
  const want=()=>{const r=sec.getBoundingClientRect(),d=r.height-innerHeight;return clamp(-r.top/Math.max(1,d))};
  const f=t=>{if(!on)return;const dt=Math.min(.1,(t-t0)/1e3);t0=t;const w=want();cur=first?w:cur+(w-cur)*(1-Math.exp(-dt*10));if(Math.abs(w-cur)<1e-5)cur=w;first=false;draw(cur);requestAnimationFrame(f)};
  new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was){first=true;t0=performance.now();requestAnimationFrame(f)}},{rootMargin:'10% 0px'}).observe(sec)};
const goto=(sec,p,smooth)=>scrollTo({top:scrollY+sec.getBoundingClientRect().top+p*(sec.offsetHeight-innerHeight),behavior:smooth?'smooth':'instant'});

/* the long table */
const sp=$('.spread');
if(sp&&calm)sp.classList.add('still');
else if(sp){const st=$('.stage',sp),tr=$('.track',sp),pl=$$('.pl',tr).map(a=>({i:$('img',a),a})),btn=$$('.courses button',sp),line=$('.courses i',sp),RATE=.58;let W,L,u,marks=[];
  if(small){const a=pl[0].a;a.className='pl r';a.style.setProperty('--x',50);a.style.setProperty('--y',61);a.style.setProperty('--w',44)}
  const size=()=>{W=st.clientWidth;u=st.clientHeight/100;L=tr.offsetWidth-W;sp.style.height=st.clientHeight+L*RATE+'px';pl.forEach(p=>p.x=p.a.offsetLeft+p.a.offsetWidth/2);
    marks=btn.map(b=>{const a=$(`[data-c=${b.dataset.c}]`,tr);return clamp((a.offsetLeft-(b.dataset.c==='meze'?W*.12:0))/L)})};
  size();addEventListener('resize',size);
  scene(sp,p=>{const x=p*L;tr.style.transform=`translate3d(${-x}px,0,0)`;pl.forEach(o=>{const d=(o.x-x-W/2)/W;if(Math.abs(d)<1.6)o.i.style.transform=`rotate(${d*26}deg)`});line.style.transform=`scaleX(${p})`;
    let k=-1;marks.forEach((m,i)=>{if(x>=m*L-W*.45)k=i});if(p>.995)k=marks.length-1;btn.forEach((b,i)=>{b.classList.toggle('on',i===k);i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})});
  btn.forEach((b,i)=>b.onclick=()=>goto(sp,marks[i],true));
  tr.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const a=e.target.closest('.pl,.pn');goto(sp,a?clamp((a.offsetLeft+a.offsetWidth/2-W/2)/L):0)});
  /* sideways swipes and drags travel along the table too */
  let g=null,moved=false;
  st.addEventListener('pointerdown',e=>{if(e.button)return;g={x:e.clientX,y:e.clientY,t:e.timeStamp,v:0,on:false};moved=false});
  addEventListener('pointermove',e=>{if(!g)return;const dx=e.clientX-g.x;if(!g.on){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-g.y))return;g.on=moved=true}g.v=dx/Math.max(1,e.timeStamp-g.t);g.x=e.clientX;g.t=e.timeStamp;scrollBy({top:-dx*RATE,behavior:'instant'})});
  const end=()=>{if(g&&g.on&&Math.abs(g.v)>.25)scrollBy({top:-g.v*260*RATE,behavior:'smooth'});g=null};addEventListener('pointerup',end);addEventListener('pointercancel',()=>g=null);
  st.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}

/* Christmas: fine snow, and one string of lights */
const snow=(c,per)=>{const g=c.getContext('2d');let W,H,F=[],on=false,t0=0;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);F=[...Array(Math.min(150,Math.round(W*H/per)))].map(()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,r:.7+z*z*2.3,v:14+z*30,s:Math.random()*6.3,o:.35+z*.5}})};
  const f=t=>{if(!on)return;requestAnimationFrame(f);const dt=Math.min(.05,(t-t0)/1e3);t0=t;g.clearRect(0,0,W,H);if(c.style.opacity==='0')return;g.fillStyle='#fff';F.forEach(q=>{q.y+=q.v*dt;q.x+=Math.sin(t/2600+q.s)*q.r*5*dt;if(q.y>H+4){q.y=-4;q.x=Math.random()*W}g.globalAlpha=q.o;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()})};
  size();addEventListener('resize',()=>{if(c.clientWidth!==W)size()});new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w){t0=performance.now();requestAnimationFrame(f)}}).observe(c)};
if(festive&&!calm){if($('#fest canvas'))snow($('#fest canvas'),14000);if($('.walk canvas'))snow($('.walk canvas'),9000)}
const lt=$('.lights');
if(lt&&festive){let w=0;const f=()=>{if(w===innerWidth)return;w=innerWidth;const hd=$('header');if(hd)lt.style.top=hd.offsetHeight-1+'px';const n=Math.max(2,Math.round(w/(w<821?200:330))),L=w/n,s=w<1200?20:34;let d='M0 0',b=['','',''],q=0;
    for(let i=0;i<n;i++){d+=`Q${(i+.5)*L} ${s*2} ${(i+1)*L} 0`;const m=w<821?5:7;for(let k=0;k<m;k++){const u=(k+.5)/m,x=(i+u)*L,y=4*s*u*(1-u);b[q++%3]+=`<circle cx="${x}" cy="${y+6}" r="11" fill="url(#gl)"/><circle cx="${x}" cy="${y+6}" r="3.1" fill="#e2a53a"/>`}}
    lt.innerHTML=`<svg><defs><radialGradient id="gl"><stop offset="0" stop-color="#f0b548" stop-opacity=".62"/><stop offset="1" stop-color="#f0b548" stop-opacity="0"/></radialGradient></defs><path d="${d}" fill="none" stroke="#3a352c" stroke-width="1"/>${b.map((x,i)=>`<g style="animation-delay:-${i*1.7}s">${x}</g>`).join('')}</svg>`};f();addEventListener('resize',f)}

/* walking in: look across a room (data-a to data-b), then move through data-x,data-y into the next */
const wk=$('.walk');
if(wk){const im=$$('.stage>img',wk),b=$$('.stops button',wk),h=$('h2',wk),say=$('.foot p',wk),n=im.length,END=n-1+.45;let idx=0,W,H,B=[];const sn=$('canvas',wk);
  const ease=t=>t*t*(3-2*t);
  const mark=i=>{if(i===idx)return;idx=i;h.textContent=b[i].dataset.h;h.classList.remove('in2');void h.offsetWidth;h.classList.add('in2');say.textContent=b[i].dataset.t};
  const size=()=>{W=wk.clientWidth;H=$('.stage',wk).clientHeight;B=im.map(i=>{const a=i.getAttribute('width')/i.getAttribute('height'),w=Math.max(W,H*a)*1.02,h=w/a,d=i.dataset;i.style.width=w+'px';i.style.height=h+'px';i.style.transformOrigin=`${d.x*w}px ${d.y*h}px`;return{w,h,a:+d.a,b:+d.b,x:+d.x,y:+d.y}})};
  const draw=v=>{sn.style.opacity=1-ramp(v,1.3,1.75);im.forEach((i,k)=>{const d=v-k;if(d<-.5||d>=1){i.style.opacity=0;i.style.visibility='hidden';return}
      const o=B[k],p=o.a+(o.b-o.a)*ease(ramp(d,-.25,.5)),z=ramp(d,.4,1),s=1+z*z*2.6;i.style.visibility='';i.style.zIndex=n-k;i.style.opacity=k<n-1?1-ramp(d,.72,.93):1;
      i.style.transform=`translate(${-(o.w-W)*p}px,${-(o.h-H)/2}px) scale(${s})`});
    mark(Math.min(n-1,Math.floor(v+.2)));b.forEach((x,k)=>{x.style.setProperty('--f',k===n-1?ramp(v,k-.2,END):ramp(v,k-.2,k+.8));k===idx?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')})};
  size();let v=0;addEventListener('resize',()=>{size();if(calm)draw(v)});
  if(calm){wk.classList.add('still');const o=k=>{v=k+.3;draw(v)};o(0);b.forEach((x,i)=>x.onclick=()=>o(i))}
  else{scene(wk,p=>draw(p*END));b.forEach((x,i)=>x.onclick=()=>goto(wk,(i+.12)/END,true))}}

/* gallery wall: columns drift past each other */
const wl=$('.wall');
if(wl){const all=$$('button',wl);let cols=[],n=0,R=[],hh=0;
  const lay=()=>{const m=innerWidth<=820?2:4;if(m!==n){n=m;cols.forEach(c=>c.remove());cols=[...Array(m)].map(()=>wl.appendChild(document.createElement('div')));const h=Array(m).fill(0);all.forEach(b=>{const i=$('img',b),k=h.indexOf(Math.min(...h));cols[k].appendChild(b);h[k]+=i.getAttribute('height')/i.getAttribute('width')})}
    const H=cols.map(c=>c.offsetHeight);hh=Math.min(...H)-(calm?0:Math.min(170,innerHeight*.18));wl.style.height=calm?'':hh+'px';R=H.map(h=>h-hh)};
  lay();addEventListener('resize',lay);
  if(!calm){let on=false;const f=()=>{if(!on)return;const r=wl.getBoundingClientRect(),p=clamp((innerHeight-r.top)/(innerHeight+r.height));cols.forEach((c,i)=>c.style.transform=`translate3d(0,${-R[i]*(i%2?1-p:p)}px,0)`);requestAnimationFrame(f)};
    new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w)f()}).observe(wl)}}

/* event enquiry, written as a sentence */
const ev=$('#ev');
if(ev){const s=ev.elements.w,fit=()=>{const c=document.createElement('span');c.style.cssText='position:absolute;visibility:hidden;white-space:nowrap';c.textContent=s.value;s.parentNode.appendChild(c);s.style.width=c.offsetWidth+parseFloat(getComputedStyle(s).fontSize)*1.05+'px';c.remove()};fit();s.onchange=fit;addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)}
if(ev)ev.onsubmit=e=>{e.preventDefault();const f=ev.elements,d=f.d.value?new Date(f.d.value+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';location.href='mailto:info@barakarestaurant.co.uk?subject='+encodeURIComponent(`Event enquiry for ${f.n.value}`)+'&body='+encodeURIComponent(`Hello,\n\nWe are ${f.n.value} people, planning ${f.w.value}${d?' on '+d:'. We do not have a date yet'}.\n\nMy name and number: `);$('.hint',ev).textContent='Your enquiry is in your email app. Press send there to finish.'};

/* links such as #feedback open their fold */
const fold=()=>{const d=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}};addEventListener('hashchange',fold);fold();

/* gallery */
const box=$('.box');
if(box){const g=$$('.wall button');let k=0;const put=i=>{k=(i+g.length)%g.length;const t=$('img',g[k]).alt;$('img',box).src=g[k].dataset.f;$('img',box).alt=t;$('.row>span',box).textContent=t};
  g.forEach((b,i)=>b.onclick=()=>{put(i);box.showModal()});$$('[data-d]',box).forEach(b=>b.onclick=()=>put(k+ +b.dataset.d));$('[data-x]',box).onclick=()=>box.close();
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(k+1);if(e.key==='ArrowLeft')put(k-1)});box.addEventListener('click',e=>{if(e.target===box)box.close()})}

/* feedback goes out through the guest's own email */
const fb=$('#fb');
if(fb)fb.onsubmit=e=>{e.preventDefault();const f=fb.elements;location.href='mailto:info@barakarestaurant.co.uk?subject='+encodeURIComponent('Feedback from '+f.name.value)+'&body='+encodeURIComponent(f.message.value+'\n\n'+f.name.value+'\n'+f.email.value);$('.hint',fb).textContent='Your message is in your email app. Press send there to finish.'};

/* menu page */
const tl=$('.mtabs');
if(tl){const tabs=$$('[role=tab]',tl),fs=new Set,q=$('#q'),none=$('.none');
  const cur=()=>tabs.find(t=>t.getAttribute('aria-selected')==='true');
  const run=()=>{const p=$('#'+cur().getAttribute('aria-controls')),drinks=p.id==='drinks',s=q.value.trim().toLowerCase();let any=0;
    $$('.filt button').forEach(b=>b.hidden=drinks);
    $$('.sec',p).forEach(sec=>{let c=0;const whole=s&&$('h2',sec).textContent.toLowerCase().includes(s);$$('li',sec).forEach(li=>{const t=li.dataset.t.split(' ');
      const ok=(!s||whole||li.dataset.s.includes(s))&&(drinks||!fs.size||(t[0]!=='?'&&[...fs].every(f=>f==='veg'?t.includes('V')||t.includes('VF'):f==='VF'?t.includes('VF'):!t.includes(f))));li.hidden=!ok;c+=ok});sec.hidden=!c;any+=c});none.hidden=!!any};
  const pick=(t,h)=>{tabs.forEach(x=>{const o=x===t;x.setAttribute('aria-selected',o);x.tabIndex=o?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!o});t.scrollIntoView({block:'nearest',inline:'center'});run();
    if(h){history.replaceState(null,'','#'+t.id.slice(2));const y=$('.tools').offsetTop;const m=$('.mhead').offsetHeight;if(scrollY>m)scrollTo({top:m,behavior:'instant'})}};
  tabs.forEach(t=>t.onclick=()=>pick(t,true));q.oninput=run;
  $$('.filt button').forEach(b=>b.onclick=()=>{const f=b.dataset.f,on=!fs.has(f);on?fs.add(f):fs.delete(f);b.setAttribute('aria-pressed',on);run()});
  const hash=()=>{const li=/^#d-[a-z]+$/.test(location.hash)&&$(location.hash);if(li){pick($('#t-'+li.closest('[role=tabpanel]').id));requestAnimationFrame(()=>{scrollTo({top:scrollY+li.getBoundingClientRect().top-$('.tools').offsetHeight-40,behavior:'instant'});li.classList.add('hit')});return}
    const t=$('#t-'+(location.hash.slice(1)||'x').replace(/[^a-z-]/g,''));if(t&&!t.hidden){pick(t);requestAnimationFrame(()=>scrollTo({top:$('.mhead').offsetHeight,behavior:'instant'}))}};
  addEventListener('hashchange',hash);hash();run();
  const lk=$('.look');$$('.th').forEach(b=>b.onclick=()=>{const li=b.closest('li');$('img',lk).src=`img/${b.dataset.p}.webp`;$('img',lk).alt=$('h3',li).firstChild.textContent;$('h2',lk).textContent=$('h3',li).firstChild.textContent;$('p',lk).textContent=$('.pr',li).textContent;lk.showModal()});$('[data-x]',lk).onclick=()=>lk.close();lk.onclick=e=>{if(e.target===lk)lk.close()}}
})();
