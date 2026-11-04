/* lightbox */
const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg');
document.querySelectorAll('[data-full]').forEach(el=>{
  el.tabIndex=0;el.setAttribute('role','button');
  const open=()=>{lbimg.src=el.dataset.full;lbimg.alt=el.querySelector('img')?.alt||'';lb.showModal()};
  el.addEventListener('click',open);
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='BUTTON')lb.close()});

/* page-load reveal */
(()=>{const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')));
  (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,600))]):Promise.resolve()).then(go);})();

/* scroll reveals, counters, parallax */
(()=>{
  if(!document.documentElement.classList.contains('js'))return;
  const add=(sel,cls,step=0)=>document.querySelectorAll(sel).forEach((el,i,arr)=>{el.classList.add(cls);if(step){const sib=[...el.parentElement.children].filter(c=>c.matches(sel));el.style.setProperty('--d',(sib.indexOf(el)*step).toFixed(2)+'s')}});
  add('.hs-head .eyebrow,.chapters>.eyebrow,.ch-head .eyebrow,.statement .eyebrow,.ch-body .eyebrow','rv');
  add('.hs-head h2,.chapters h2,.ch-head h2','rvh');
  add('.ch-head p:not(.eyebrow),.idea>p:not(.eyebrow),.facts>div,.idea .who','rv',.08);
  add('.roles li','rv',.08);
  add('.trio>a','rv',.12);
  add('.media>*','rv',.1);
  add('.ch-card','rvc');
  document.querySelectorAll('.ch-head h2,.hs-head h2,.chapters h2').forEach(h=>h.style.setProperty('--d','.08s'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('.rv,.rvh,.rvc').forEach(el=>io.observe(el));
  // counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
    const b=e.target,m=b.textContent.trim().match(/^([\d,]+)(\D*)$/);if(!m)return;
    const end=parseInt(m[1].replace(/,/g,'')),suf=m[2],t0=performance.now(),dur=1600;
    const tick=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-k,4)));b.textContent=v.toLocaleString('en-US')+suf;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
  }),{threshold:.6});
  document.querySelectorAll('.facts b').forEach(b=>cio.observe(b));
  // parallax on chapter photos
  const imgs=[...document.querySelectorAll('.ch-card img.bg')];let tk=false;
  const par=()=>{tk=false;const vh=innerHeight;imgs.forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const c=(r.top+r.height/2-vh/2)/vh;im.style.setProperty('--py',(c*-60).toFixed(1)+'px')})};
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(par)}},{passive:true});par();
})();

/* animated campaign logo: entrance + mouse parallax */
(()=>{
  const b=document.querySelector('.bts'); if(!b)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){b.classList.add('in');setTimeout(()=>b.classList.add('on'),1700);io.disconnect()}}),{threshold:.35});io.observe(b);
  const card=b.closest('.logo-card'),depth={base:4,lidl:10,ball:22,pencil:18,calc:20,plane:28};
  const ps=[...b.querySelectorAll('.bts-p')].map(el=>[el,depth[[...el.classList].find(c=>c.startsWith('bts-')&&c!=='bts-p').slice(4)]||10]);
  if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      ps.forEach(([el,d])=>{el.style.setProperty('--mx',(x*d).toFixed(1)+'px');el.style.setProperty('--my',(y*d).toFixed(1)+'px')})});
    card.addEventListener('pointerleave',()=>ps.forEach(([el])=>{el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')}));
  }
})();

/* Zadbajmy o siebie logo */
(()=>{
  const z=document.querySelector('.zos'); if(!z)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){z.classList.add('in');setTimeout(()=>z.classList.add('on'),2300);io.disconnect()}}),{threshold:.35});io.observe(z);
  const card=z.closest('.logo-card'),D={'zos-lidl':12,'zos-word':6,'zos-pill':9,'d1':26,'d2':32,'d3':22};
  const els=[...z.children].map(el=>[el,D[[...el.classList].find(c=>D[c])]||8]);
  if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;els.forEach(([el,d])=>{el.style.setProperty('--mx',(x*d).toFixed(1)+'px');el.style.setProperty('--my',(y*d).toFixed(1)+'px')})});
    card.addEventListener('pointerleave',()=>els.forEach(([el])=>{el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')}));
  }
})();

/* Lidl 20 logo */
(()=>{const z=document.querySelector('.l20');if(!z)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){z.classList.add('in');setTimeout(()=>z.classList.add('on'),2700);io.disconnect()}}),{threshold:.3});io.observe(z.parentElement);})();

/* editorial layer: fig numbers, progress pill, cursor label, chapter numeral parallax */
(()=>{
  document.querySelectorAll('.chapter').forEach(ch=>{let k=0;ch.querySelectorAll('.media .fig-chip').forEach(c=>{k++;const n=document.createElement('span');n.className='fig-no';n.textContent='Fig. '+String(k).padStart(2,'0');c.after(n)})});
  const pp=document.querySelector('.pp'),no=pp.querySelector('.pp-no'),nm=pp.querySelector('.pp-name'),bar=pp.querySelector('.pp-bar i');
  const secs=[['role','02','My role'],['chapters','03','The campaigns'],['schools','C1','Szkoły pełne talentów'],['care','C2','Zadbajmy o siebie'],['slovakia','C3','Lidl plní vaše sny']].map(([id,n,t])=>[document.getElementById(id),n,t]).filter(x=>x[0]);
  const bigs=[...document.querySelectorAll('.ch-big')];let tk=false;
  const upd=()=>{tk=false;const y=scrollY,vh=innerHeight,H=document.documentElement.scrollHeight-vh;
    let cur=null;secs.forEach(s=>{if(s[0].getBoundingClientRect().top<vh*.5)cur=s});
    pp.classList.toggle('show',!!cur&&y<H-40);if(cur){no.textContent=cur[1];nm.textContent=cur[2]}
    bar.style.width=(Math.min(1,y/H)*100)+'%';
    bigs.forEach(b=>{const r=b.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh)return;b.style.transform=`translateY(${((r.top-vh*.3)*.12).toFixed(1)}px)`});};
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();

})();

/* fit big words to the blue field */
(()=>{const fit=()=>document.querySelectorAll('.hs-big').forEach(el=>{el.style.fontSize='';const art=el.parentElement,cs=getComputedStyle(art);
  const avail=art.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const w=el.scrollWidth;if(w>avail){const f=parseFloat(getComputedStyle(el).fontSize);el.style.fontSize=(f*avail/w*0.98)+'px'}});
  fit();(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);addEventListener('resize',fit);})();

/* statement: words light up as you scroll */
(()=>{
  const sec=document.querySelector('.statement'); if(!sec)return;
  const ws=[...sec.querySelectorAll('.w')];
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){ws.forEach(w=>w.classList.add('on'));return}
  let t=false;
  const upd=()=>{t=false;const r=sec.getBoundingClientRect(),vh=innerHeight;
    const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height*.9)));
    const k=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<k));};
  addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
})();

/* photo notches: one smooth shape (tab + inverted corners) */
(()=>{
  const NS='http://www.w3.org/2000/svg';
  const draw=el=>{
    let svg=el.querySelector(':scope>svg.nb');
    if(!svg){svg=document.createElementNS(NS,'svg');svg.classList.add('nb');svg.setAttribute('aria-hidden','true');svg.appendChild(document.createElementNS(NS,'path'));el.prepend(svg)}
    const r=parseFloat(getComputedStyle(el).getPropertyValue('--r'))||30;
    const W=el.offsetWidth,H=el.offsetHeight+1,rb=Math.min(r,H/2),rt=Math.min(r,H-rb),T=W+2*r;
    const d=`M0 ${H}A${rb} ${rb} 0 0 0 ${r-r+rb} ${H-rb}`.replace(/^/, '');
    const path=[`M${r-rb} ${H}`,`A${rb} ${rb} 0 0 0 ${r} ${H-rb}`,`V${rt}`,`A${rt} ${rt} 0 0 1 ${r+rt} 0`,`H${r+W-rt}`,`A${rt} ${rt} 0 0 1 ${r+W} ${rt}`,`V${H-rb}`,`A${rb} ${rb} 0 0 0 ${r+W+rb} ${H}`,`Z`].join('');
    svg.setAttribute('width',T);svg.setAttribute('viewBox',`0 0 ${T} ${H}`);svg.firstChild.setAttribute('d',path);
  };
  const els=document.querySelectorAll('.notch');
  els.forEach(draw);(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>els.forEach(draw));
  if('ResizeObserver' in window){const ro=new ResizeObserver(es=>es.forEach(e=>draw(e.target)));els.forEach(e=>ro.observe(e))}
})();

/* subheading chips: pill + joined circle, drawn to each label's width */
(()=>{
  const draw=el=>{
    let svg=el.querySelector(':scope>svg.chip');
    if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('chip');svg.setAttribute('aria-hidden','true');for(const c of ['bg','ic']){const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('class',c);svg.appendChild(pa)}el.prepend(svg)}
    const H=el.offsetHeight,W=el.offsetWidth,r=H/2,d=1.78*r,f=.16*r,Wp=W-d;
    const c1=Wp-r,c2=c1+d,h=Math.sqrt((r+f)**2-(d/2)**2),fx=c1+d/2;
    const k=r/(r+f);
    const t1=[c1+(fx-c1)*k, r-h*k], t2=[c2-(c2-fx)*k, r-h*k];
    const b1=[t1[0],H-t1[1]], b2=[t2[0],H-t2[1]];
    const P=n=>n.toFixed(2);
    const dd=`M${P(r)} 0H${P(c1)}A${P(r)} ${P(r)} 0 0 1 ${P(t1[0])} ${P(t1[1])}A${P(f)} ${P(f)} 0 0 0 ${P(t2[0])} ${P(t2[1])}A${P(r)} ${P(r)} 0 1 1 ${P(b2[0])} ${P(b2[1])}A${P(f)} ${P(f)} 0 0 0 ${P(b1[0])} ${P(b1[1])}A${P(r)} ${P(r)} 0 0 1 ${P(c1)} ${P(H)}H${P(r)}A${P(r)} ${P(r)} 0 0 1 ${P(r)} 0Z`;
    svg.setAttribute('width',W);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.firstChild.setAttribute('d',dd);
    const a=r*.5,q=a*.14,cx=c2,cy=r;
    if(el.classList.contains('chipbtn')){const b=r*.38;svg.lastChild.setAttribute('d',`M${P(cx)} ${P(cy-b)}V${P(cy+b)}M${P(cx-b*.7)} ${P(cy+b*.3)}L${P(cx)} ${P(cy+b)}L${P(cx+b*.7)} ${P(cy+b*.3)}`);return}
    svg.lastChild.setAttribute('d',`M${P(cx)} ${P(cy-a)}Q${P(cx+q)} ${P(cy-q)} ${P(cx+a)} ${P(cy)}Q${P(cx+q)} ${P(cy+q)} ${P(cx)} ${P(cy+a)}Q${P(cx-q)} ${P(cy+q)} ${P(cx-a)} ${P(cy)}Q${P(cx-q)} ${P(cy-q)} ${P(cx)} ${P(cy-a)}Z`);
  };
  const all=()=>document.querySelectorAll('.eyebrow:not(.plain),.chipbtn').forEach(draw);
  all();(document.fonts&&document.fonts.ready||Promise.resolve()).then(all);
  if('ResizeObserver' in window){const ro=new ResizeObserver(es=>es.forEach(e=>draw(e.target)));document.querySelectorAll('.eyebrow:not(.plain),.chipbtn').forEach(e=>ro.observe(e))}
})();

/* horizontal scroll for "My role" */
(()=>{
  const outer=document.querySelector('.hs-outer'); if(!outer)return;
  const track=outer.querySelector('.hs-track'),panels=[...track.children],n=panels.length;
  const bar=outer.querySelector('.hs-line i'),cnt=outer.querySelector('.hs-count'),nm=outer.querySelector('.hs-name');
  const names=panels.map(p=>(p.getAttribute('aria-label')||'').replace(/^Step \d+:\s*/,''));
  const mq=matchMedia('(max-width:820px),(prefers-reduced-motion:reduce)');
  let ticking=false;
  function update(){
    ticking=false;
    if(mq.matches){track.style.transform='';panels.forEach(p=>p.classList.add('active'));return}
    const r=outer.getBoundingClientRect(),total=outer.offsetHeight-innerHeight;
    const raw=-r.top/total,p=Math.min(1,Math.max(0,(raw-.06)/.88));
    const step=panels[0].offsetWidth+parseFloat(getComputedStyle(track).columnGap||20);
    track.style.transform=`translate3d(${-p*(n-1)*step}px,0,0)`;
    const i=Math.min(n-1,Math.round(p*(n-1)));
    bar.style.width=(p*100)+'%';
    cnt.textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
    nm.textContent=names[i];
    panels.forEach((pn,j)=>{pn.classList.toggle('active',Math.abs(p*(n-1)-j)<.55);pn.style.setProperty('--px',((p*(n-1)-j)*-140).toFixed(1)+'px')});
  }
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',update);update();
})();

/* videos: inline on your own site; where YouTube can't be embedded, the card opens YouTube in a new tab */
const canEmbed=!/claude|anthropic/i.test(location.hostname)&&location.protocol.startsWith('http');
document.querySelectorAll('.video').forEach(v=>{
  const id=v.dataset.yt;
  if(!id){(v.closest('[data-video-fig]')||v).remove();return}
  v.addEventListener('click',e=>{
    if(!canEmbed||v.querySelector('iframe'))return;
    e.preventDefault();
    const f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
    f.title='Campaign video';
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen=true;
    v.appendChild(f);
  });
});
