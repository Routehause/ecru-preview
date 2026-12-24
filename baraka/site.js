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
const head=()=>{const y=scrollY,h=$('.hero'),edge=h?h.offsetHeight-90:120;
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

/* hero film: scroll scrubs a frame sequence */
const hero=$('.hero');
if(hero&&!calm){
  const cv=$('#film'),cx=cv.getContext('2d'),sp=$('#sparks'),sx=sp.getContext('2d'),dir=small?'m':'d',N=small?49:73,fr=Array(N);
  let W=0,H=0,cur=0,want=0,drawn=-1,live=true;
  const size=()=>{const r=Math.min(devicePixelRatio||1,small?2:1.5);W=innerWidth;H=$('.stage').clientHeight;for(const c of[cv,sp]){c.width=W*r;c.height=H*r}sx.setTransform(r,0,0,r,0,0);drawn=-1};
  const load=i=>new Promise(d=>{if(fr[i])return d();const im=new Image;im.onload=()=>{fr[i]=im;drawn=-1;d()};im.onerror=d;im.src=`frames/${dir}/${String(i+1).padStart(3,'0')}.webp`});
  (async()=>{ /* coarse pass first so scrubbing works early, then fill in */
    for(const step of[12,4,2,1]){const q=[];for(let i=0;i<N;i+=step)if(!fr[i])q.push(i);
      await Promise.all(Array.from({length:6},async()=>{while(q.length)await load(q.shift())}))}})();
  const near=i=>{for(let d=0;d<N;d++){if(fr[i-d])return i-d;if(fr[i+d])return i+d}return -1};
  const A=$('.beat.a'),B=$('.beat.b'),C=$('.beat.c'),cue=$('.cue'),fuse=$('.fuse');
  const show=(el,o,y)=>{el.style.opacity=o;el.style.transform=`translateY(${y}px)`;el.style.visibility=o<.02?'hidden':''};
  const parts=[];let mx=-1e3,my=-1e3,pmx=0;
  const spark=(x,y,b)=>parts.push({x,y,vx:(Math.random()-.5)*b,vy:-1-Math.random()*3.2,l:1,d:.005+Math.random()*.014,s:.7+Math.random()*1.9});
  $('.stage').addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY-$('.stage').getBoundingClientRect().top;const v=Math.abs(mx-pmx);pmx=mx;if(cur<.45)for(let i=0;i<Math.min(4,v/9);i++)spark(mx,my,4)});
  let t0=0;const tick=()=>{if(!live)return;requestAnimationFrame(tick);const t1=performance.now(),dt=Math.min(.1,(t1-t0)/1e3);t0=t1;
    want=clamp(scrollY/(hero.offsetHeight-H));cur+=(want-cur)*(1-Math.exp(-dt*10));if(Math.abs(want-cur)<.0004)cur=want;
    const f=near(Math.round(ramp(cur,.04,.9)*(N-1)));
    if(f>=0&&f!==drawn){const im=fr[f],k=Math.max(cv.width/im.width,cv.height/im.height),w=im.width*k,h=im.height*k;cx.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);drawn=f}
    const a=1-ramp(cur,.1,.24);show(A,a,-(1-a)*90);
    const b=Math.min(ramp(cur,.3,.38),1-ramp(cur,.52,.62));show(B,b,(1-ramp(cur,.3,.38))*40-ramp(cur,.52,.62)*50);
    const c=ramp(cur,.84,.94);show(C,c,(1-c)*50);cue.style.opacity=1-ramp(cur,.7,.8);cue.style.visibility=cur>.8?'hidden':'';fuse.style.transform=`scaleX(${cur})`;
    sx.clearRect(0,0,W,H);const heat=1-ramp(cur,.16,.5);
    if(heat>0&&parts.length<150&&Math.random()<.55*heat)spark(W*(.12+Math.random()*.72),H*(.72+Math.random()*.25),1.6);
    sx.globalCompositeOperation='lighter';
    for(let i=parts.length;i--;){const p=parts[i];p.l-=p.d;if(p.l<=0||p.y<-20){parts.splice(i,1);continue}
      const dx=p.x-mx,dy=p.y-my,q=dx*dx+dy*dy;if(q<16e3){const g=(1-q/16e3)*.9;p.vx+=dx/Math.sqrt(q+1)*g;p.vy+=dy/Math.sqrt(q+1)*g*.5}
      p.vx+=(Math.random()-.5)*.24;p.vx*=.985;p.vy=p.vy*.99-.012;p.x+=p.vx;p.y+=p.vy;
      sx.strokeStyle=`rgba(255,${110+110*p.l|0},${50*p.l|0},${p.l})`;sx.lineWidth=p.s;sx.lineCap='round';sx.beginPath();sx.moveTo(p.x,p.y);sx.lineTo(p.x-p.vx*2.6,p.y-p.vy*2.6);sx.stroke()}
    if(snd)snd.volume=clamp(1-ramp(cur,.2,.6))};
  let snd=null;const sb=$('#snd');
  sb.onclick=()=>{if(!snd){snd=new Audio('img/sizzle.mp3');snd.loop=true}const on=snd.paused;on?snd.play().catch(()=>{}):snd.pause();sb.textContent=on?'Quiet the grill':'Hear the grill';sb.setAttribute('aria-pressed',on)};
  let lastW=0;addEventListener('resize',()=>{if(innerWidth!==lastW||!small)size();lastW=innerWidth});size();
  new IntersectionObserver(([e])=>{const was=live;live=e.isIntersecting;if(live&&!was)tick();if(!live&&snd&&!snd.paused)sb.click()}).observe(hero);tick();
}else if(hero){$('.cue').remove();$('.fuse').remove()}

/* story: words ignite as they pass */
const say=$('.say');
if(say){say.innerHTML=say.textContent.trim().split(/\s+/).map(w=>w[0]==='*'?`<w class="hot">${w.slice(1)}</w>`:`<w>${w}</w>`).join(' ');
  const ws=$$('w',say);if(calm)ws.forEach(w=>w.classList.add('lit'));else{const f=()=>{const r=say.getBoundingClientRect(),k=clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.32))*ws.length;ws.forEach((w,i)=>w.classList.toggle('lit',i<k))};addEventListener('scroll',f,{passive:true});f()}}

/* turntable */
const wh=$('.wheel');
if(wh){
  const D=[['pirzola','Pirzola','Lamb chops, sauteed potatoes, grilled pepper and tomato, gravy.','28.50','#c6d0ab'],['baklava','Baklava','Traditional Turkish pastry, honey syrup, pistachio, a scoop of vanilla ice cream.','9.45','#dcc684'],['seabass','Seabass','Grilled wild sea bass fillet, spiced new potatoes, broccoli.','27.50','#b9cdc6'],['tavuk','Tavuk Shish','Chicken breast cubes, grilled peppers and tomato, cacik.','24.50','#e5b78d'],['humus','Humus','Chickpeas, tahini, olive oil, lemon juice and garlic, with bread.','8.95','#e4d7b2'],['kofte','Yogurtlu Kofte','Charcoal lamb skewers, tomato sauce, yoghurt, peppers, tomato.','25.50','#dda084'],['kalamari','Kalamari','Deep fried squid, rocket, tartar sauce.','10.95','#c9d8b4'],['mousakka','Mousakka','Aubergine, peppers, potato, courgette and minced lamb under a bechamel and cheddar gratin.','24.00','#e3b36f'],['falafel','Falafel','Chickpea, broad bean and mixed vegetable fritters with humus.','8.95','#d3cf9b'],['lentil','Lentil Soup','Traditional Anatolian spiced red lentil soup, with bread.','8.45','#e9c879'],['kazandibi','Kazandibi','Caramelised mastic milk pudding, cinnamon, vanilla ice cream.','8.95','#cfc2ae']];
  const n=D.length,dish=$('.dish'),els=D.map(([k,t])=>{const p=document.createElement('div');p.className='plate';p.innerHTML=`<img src="img/plate-${k}.webp" alt="" width="1000" height="1000" draggable="false">`;wh.insertBefore(p,dish);return p});
  let pos=calm?0:-1.4,to=0,at=0,W,H,S,run=false;
  const step=.62;
  const lay=()=>{const nar=W<=820,R=nar?W*1.02:H*.98,cx=nar?W*.5:W*.735+R,cy=nar?64+S/2+R:H*.52,base=nar?-Math.PI/2:Math.PI;
    els.forEach((p,i)=>{let d=((i-pos)%n+n*1.5)%n-n/2;const a=base+(nar?1:-1)*d*step,k=1-Math.min(1,Math.abs(d))*.44;
      const x=cx+Math.cos(a)*R-S/2,y=cy+Math.sin(a)*R-S/2;p.style.visibility=Math.abs(d)>3?'hidden':'';p.style.zIndex=Math.abs(d)<.5?2:1;
      p.style.transform=`translate(${x}px,${y}px) scale(${k}) rotate(${d*(nar?120:-120)}deg)`})};
  const size=()=>{W=wh.clientWidth;H=wh.clientHeight;S=W<=820?Math.min(W*.8,H*.45):Math.min(H*.84,W*.5);wh.style.setProperty('--s',S+'px');lay()};
  const go=()=>{if(run)return;run=true;let t0=performance.now();const f=()=>{const t1=performance.now();pos+=(to-pos)*(calm?1:1-Math.exp(-Math.max(8,t1-t0)/170));t0=t1;lay();if(Math.abs(to-pos)>.001||drag)requestAnimationFrame(f);else{pos=to;lay();run=false}};f()};
  const set=v=>{to=v;const i=((Math.round(to)%n)+n)%n;if(i!==at){at=i;const[,t,d,p,c]=D[i];dish.innerHTML=`<h3>${t}</h3><p>${d}</p><b>${p}</b>`;dish.classList.remove('swap');void dish.offsetWidth;dish.classList.add('swap');wh.style.setProperty('--tint',c)}go()};
  let drag=null;
  wh.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||e.button)return;drag={x:e.clientX,y:e.clientY,v:to,id:e.pointerId,on:false}});
  addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const nar=W<=820,dx=e.clientX-drag.x,dy=e.clientY-drag.y,m=nar?dx:(Math.abs(dy)>Math.abs(dx)?dy:dx);
    if(!drag.on&&Math.abs(m)>6){drag.on=true;wh.classList.add('drag')}if(drag.on)set(drag.v-m/(S*.62))});
  const up=()=>{if(!drag)return;const o=drag.on;drag=null;wh.classList.remove('drag');if(o)set(Math.round(to))};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  $('#next').onclick=()=>set(Math.round(to)+1);$('#prev').onclick=()=>set(Math.round(to)-1);
  wh.addEventListener('keydown',e=>{if(e.key==='ArrowRight')set(Math.round(to)+1);if(e.key==='ArrowLeft')set(Math.round(to)-1)});
  addEventListener('resize',size);size();
  new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();go()}},{threshold:.25}).observe(wh);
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
