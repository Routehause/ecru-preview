(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:820px)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ramp=(v,a,b)=>clamp((v-a)/(b-a));

/* Christmas shows from 1 November to 2 January only */
const now=new Date(),festive=now.getMonth()>=10||(now.getMonth()===0&&now.getDate()<=2);
if($('#fest'))$('#fest').hidden=!festive;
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

/* rooms */
const rm=$('.rooms');
if(rm)$$('[role=tab]',rm).forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-selected')==='true')return;$$('[role=tab]',rm).forEach(x=>x.setAttribute('aria-selected',x===b));$('.foot p',rm).textContent=b.dataset.t;
  const i=new Image;i.alt=b.textContent;i.onload=()=>{if(b.getAttribute('aria-selected')!=='true')return;$$('img.under',rm).forEach(x=>x.remove());const o=$('img.on',rm);o.className='under';i.className='on';rm.insertBefore(i,$('.in',rm))};i.src=`img/${b.dataset.i}.webp`});

/* gallery */
const box=$('.box');
if(box){const g=$$('.strip button');let k=0;const put=i=>{k=(i+g.length)%g.length;const t=$('img',g[k]).alt;$('img',box).src=g[k].dataset.f;$('img',box).alt=t;$('.row>span',box).textContent=t};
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
  const hash=()=>{const t=$('#t-'+(location.hash.slice(1)||'x').replace(/[^a-z-]/g,''));if(t&&!t.hidden){pick(t);requestAnimationFrame(()=>scrollTo({top:$('.mhead').offsetHeight,behavior:'instant'}))}};
  addEventListener('hashchange',hash);hash();run()}
})();
