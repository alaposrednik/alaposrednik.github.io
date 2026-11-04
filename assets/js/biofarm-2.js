(function(){
window.PHOTO={};var SRC=window.IMG||{};function src(k){return SRC[k]||('img/'+k)}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var P=[
 {id:'mermaid',b:'sand',ar:0.691,name:'Warsaw Mermaid',pl:'Syrenka Warszawska',city:'Warszawa',lat:52.2497,lon:21.0122,fmt:'Square',
  d:'The guardian of the capital, raising her sword over the Old Town. I kept only the silhouette, the blade and the shield, and gave the metal the green of old copper so it reads from across a desk.'},
 {id:'cloth-hall',b:'sand',ar:2.273,name:'Cloth Hall',pl:'Sukiennice',city:'Kraków',lat:50.0617,lon:19.9373,fmt:'Panorama',
  d:'The Renaissance market hall on Kraków’s Main Square. Its repeating arcades became one long rhythm, with the bright red centre holding the composition together.'},
 {id:'gdansk',b:'sand',ar:0.312,name:'Main Town Hall',pl:'Ratusz Głównego Miasta',city:'Gdańsk',lat:54.3486,lon:18.6531,fmt:'Portrait',
  d:'The northernmost stop on the route. The Gothic tower called for a tall format, and the brick is broken into flat planes to suggest light without gradients.'},
 {id:'poznan',b:'sky',ar:0.567,name:'Poznań Town Hall',pl:'Ratusz poznański',city:'Poznań',lat:52.4085,lon:16.9341,fmt:'Portrait',
  d:'Biofarm’s home city. The Renaissance town hall on the Old Market is a nod to where the company started, and its loggias echo the arches of the Cloth Hall.'},
 {id:'bridge',b:'teal',ar:1.206,name:'Grunwaldzki Bridge',pl:'Most Grunwaldzki',city:'Wrocław',lat:51.1097,lon:17.0498,fmt:'Square, tight crop',
  d:'A suspension bridge over the Oder, cropped close on one pylon. At this scale the cables turn into pure graphic lines on a flat green sky.'},
 {id:'observatory',b:'sky',ar:1.386,name:'Śnieżka Observatory',pl:'Obserwatorium na Śnieżce',city:'Śnieżka, 1603 m',lat:50.7359,lon:15.7398,fmt:'Square',
  d:'The disc-shaped observatory on the highest peak of the Karkonosze. Its stacked rings are flattened into sandstone planes with a band of green glass.'},
 {id:'folk',b:'teal',ar:0.949,name:'Folk Costumes',pl:'Stroje ludowe',city:'Polish tradition',lat:null,lon:null,fmt:'Square',
  d:'The only piece with people in it. Two dancers in striped skirts and flower crowns bring movement into a set of buildings and carry the whole palette in one place.'}
];
var DISP=[0,4,3,1,6,5,2];
var TBC={sand:'#FFEFD8',sky:'#8BD6F4',teal:'#007B70',navy:'#22295C'};
var BOARD={sand:'Sand',sky:'Sky',teal:'Patina green',navy:'Navy'};
function fmt(v,a,b){return v==null?'':Math.abs(v).toFixed(2)+'°'+(v>=0?a:b)}
function $(id){return document.getElementById(id)}
var arrow='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12 12 4M5 4h7v7"/></svg>';

/* ---------- feature ---------- */
var cur=-1,F=$('feature');
function fill(i){
  var p=P[i];
  $('fBoard').style.setProperty('--tb',TBC[p.b]);$('fImg').src=src(p.id==='bridge'?'bridge-full.webp':p.id+'.svg');$('fImg').classList.toggle('full',p.id==='bridge');$('fImg').alt=p.name;$('fSq').src=src('sq-'+p.id+'.svg');$('fSq').alt=p.name+' on its board';$('fSw').style.backgroundImage='url('+src('sq-'+p.id+'.svg')+')';$('fSwT').textContent=BOARD[p.b]+' board';
  $('fName').textContent=p.name;$('fNum').textContent=String(DISP.indexOf(i)+1).padStart(2,'0')+' / 07';
  $('fPl').textContent=p.pl;$('fDesc').textContent=p.d;$('fPlace').textContent=p.city;$('fFmt').textContent=p.fmt;$('fCol').textContent=BOARD[p.b];
  $('fCoord').innerHTML=p.lat?'<small>Coordinates</small>'+fmt(p.lat,'N','S')+' '+fmt(p.lon,'E','W'):'<small>Coordinates</small>All of Poland';
}
function select(i,scroll){
  if(i===cur){if(scroll&&window.jyGo)jyGo(i);return}
  document.querySelectorAll('.piece').forEach(function(x){x.classList.toggle('on',+x.dataset.i===i)});
  if(cur<0||reduce){fill(i);cur=i;return}
  cur=i;F.classList.add('swap');
  setTimeout(function(){fill(i);requestAnimationFrame(function(){F.classList.remove('swap')})},260);
  if(scroll&&window.jyGo)jyGo(i)
}
function step(d){select(DISP[(DISP.indexOf(cur)+d+7)%7])}
$('fPrev').onclick=function(){step(-1)};$('fNext').onclick=function(){step(1)};
select(0);

/* ---------- lightbox (hero tiles) ---------- */
var lb=$('lb');
document.querySelectorAll('.tile[data-i]').forEach(function(t){t.addEventListener('click',function(){
  var p=P[+t.dataset.i];$('lbBoard').className='board '+p.b;$('lbImg').src=src(p.id+'.svg');$('lbImg').alt=p.name;$('lbCap').textContent=p.name+(p.lat?' · '+p.city:'');if(lb.showModal)lb.showModal();
})});
$('lbX').onclick=function(){lb.close()};lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});

/* ---------- stops list ---------- */
var pvCur=-1,pvT;
function pv(i){if(i<0||i===pvCur)return;pvCur=i;var p=P[i];

  var ol=$('pvOl');ol.innerHTML='';var RA={gdansk:'ol-gdansk.png',poznan:'ol-poznan.png',mermaid:'ol-mermaid.png',folk:'ol-folk.png','cloth-hall':'ol-cloth-hall.png',observatory:'ol-observatory.png',bridge:'ol-bridge.png'};var t=RA[p.id]?null:document.getElementById('ol-'+p.id);if(RA[p.id]){var ri=document.createElement('img');ri.className='olr';ri.alt='';ri.src=src(RA[p.id]);ol.appendChild(ri);requestAnimationFrame(function(){requestAnimationFrame(function(){ol.classList.add('on')})})}if(t){ol.appendChild(t.content.cloneNode(true));var ps=ol.querySelectorAll('path'),n=ps.length;ps.forEach(function(q,k){q.setAttribute('pathLength','1');q.style.transitionDelay=(k/n*1.1)+'s'});requestAnimationFrame(function(){requestAnimationFrame(function(){ol.classList.add('on')})})}
  ol.classList.remove('on');var ph=window.PHOTO&&PHOTO[p.id];$('pvPh').style.backgroundImage=ph?'url('+src(ph)+')':'';ol.style.display=ph?'none':'';$('pv').classList.toggle('photo',!!ph);var L=$('pvPhl');L.classList.remove('on');L.style.backgroundImage=ph?'url('+src(ph.replace('base','lines'))+')':'';if(ph)requestAnimationFrame(function(){requestAnimationFrame(function(){L.classList.add('on')})});
  $('pvName').textContent=p.name;$('pvCity').textContent=p.city;$('pvCo').innerHTML=p.lat?fmt(p.lat,'N','S')+'<br>'+fmt(p.lon,'E','W'):'Polish<br>tradition';
  document.querySelectorAll('#pvDots button').forEach(function(x){x.classList.toggle('on',+x.dataset.i===i)})}
DISP.forEach(function(i){var b=document.createElement('button');b.dataset.i=i;b.setAttribute('aria-label',P[i].name);b.onmouseenter=b.onclick=function(){pv(i);hl(i)};$('pvDots').appendChild(b)});

/* ---------- map ---------- */
var LON0=13.6,LON1=24.6,LAT0=55.1,LAT1=48.8,K=60,C=Math.cos(52*Math.PI/180);
function X(lon){return (lon-LON0)*C*K}function Y(lat){return (LAT0-lat)*K}
var W=X(LON1),H=Y(LAT1),svg=$('map'),NS='http://www.w3.org/2000/svg';
svg.setAttribute('viewBox','-10 -10 '+(W+60)+' '+(H+30));
function el(n,a,parent){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(parent||svg).appendChild(e);return e}
var g=el('g',{'class':'grid'});
for(var la=49;la<=55;la++){el('line',{x1:0,x2:W,y1:Y(la),y2:Y(la)},g);var t=el('text',{x:W+8,y:Y(la)+3,'class':'axis'});t.textContent=la+'°N'}
for(var lo=14;lo<=24;lo+=2){el('line',{x1:X(lo),x2:X(lo),y1:0,y2:H},g);var t2=el('text',{x:X(lo)-10,y:H+18,'class':'axis'});t2.textContent=lo+'°E'}
var land=el('path',{'class':'land'});
var order=[2,3,0,4,5,1];
var pts=order.map(function(i){return X(P[i].lon)+','+Y(P[i].lat)}).join(' ');
var route=el('polyline',{points:pts,'class':'path'});
var pinsG=el('g',{}),popsG=el('g',{}),pins=[];
order.forEach(function(i,k){
  var p=P[i],x=X(p.lon),y=Y(p.lat),left=(p.id==='observatory');
  var pg=el('g',{'class':'pin','data-i':i,tabindex:0,role:'button','aria-label':p.name+', '+p.city},pinsG);
  el('circle',{cx:x,cy:y,r:13,'class':'halo',style:'animation-delay:'+(k*.5)+'s'},pg);
  el('circle',{cx:x,cy:y,r:5,'class':'dot'},pg);
  var tx=el('text',{x:left?x-14:x+14,y:y+4,'text-anchor':left?'end':'start','class':'city'},pg);tx.textContent=p.city.split(',')[0];
  // hover pop: cut-out illustration (no board) + coordinates
  var h=150,w=Math.min(h*p.ar,230);h=w/p.ar;
  var pop=el('g',{'class':'pop'},pg);
  var below=(y-h-36)<-10;if(below)pop.style.transformOrigin='center top';
  var im=el('image',{href:src(p.id+'.svg'),x:x-w/2,y:below?y+40:y-h-36,width:w,height:h},pop);
  var lbl=fmt(p.lat,'N','S')+'  '+fmt(p.lon,'E','W'),lw=lbl.length*6.4+16;
  var ry=below?y+14:y-30;el('rect',{x:x-lw/2,y:ry,width:lw,height:18,rx:9},pop);
  var lt=el('text',{x:x,y:ry+12.5,'text-anchor':'middle'},pop);lt.textContent=lbl;
  pg.addEventListener('mouseenter',function(){hl(i)});pg.addEventListener('mouseleave',function(){hl(-1)});
  pg.addEventListener('focus',function(){hl(i)});pg.addEventListener('blur',function(){hl(-1)});
  pg.addEventListener('click',function(){select(i,true)});
  pg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i,true)}});
  pins.push(pg);
});
function hl(i){
  pins.forEach(function(x){var on=+x.getAttribute('data-i')===i;x.classList.toggle('on',on);if(on)pinsG.appendChild(x)});
  svg.classList.toggle('dim',i>=0);
  var mp=$('mpop');
  if(i>=0){var pn=pins.filter(function(x){return +x.getAttribute('data-i')===i})[0],p=P[i];
    if(pn){var c=pn.querySelector('.dot').getBoundingClientRect(),m=$('mapCard').getBoundingClientRect();
      $('mpImg').src=src(p.id+'.svg');$('mpName').textContent=p.name;$('mpCo').textContent=fmt(p.lat,'N','S')+'  '+fmt(p.lon,'E','W');
      mp.classList.remove('on');void mp.offsetWidth;
      var x=c.left-m.left+c.width/2+18,y=c.top-m.top+c.height/2-46,w=mp.offsetWidth;
      if(x+w>m.width-10)x=c.left-m.left-w-18+c.width/2;
      mp.style.left=Math.max(8,x)+'px';mp.style.top=Math.max(8,y)+'px';mp.classList.add('on')}}
  else mp.classList.remove('on');
  if(i>=0)pv(i);
  document.querySelectorAll('.stop').forEach(function(x){x.classList.toggle('on',+x.dataset.i===i)});
}
var len=0;try{len=route.getTotalLength()}catch(e){}
if(len&&!reduce&&'IntersectionObserver' in window){
  var mask=el('polyline',{points:pts,fill:'none',stroke:'#F6F5F1','stroke-width':4,'stroke-dasharray':len,'stroke-dashoffset':0});
  svg.insertBefore(mask,pinsG);
  var io0=new IntersectionObserver(function(es){if(es[0].isIntersecting){io0.disconnect();mask.style.transition='stroke-dashoffset 2.4s cubic-bezier(.6,0,.2,1)';mask.style.strokeDashoffset=-len}},{threshold:.4});
  io0.observe(svg);
}
if(window.topojson){
  fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json').then(function(r){return r.json()}).then(function(w){
    var f=topojson.feature(w,w.objects.countries).features.filter(function(f){return f.id==='616'})[0];if(!f)return;
    var polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates,d='';
    polys.forEach(function(poly){poly.forEach(function(ring){ring.forEach(function(c,j){d+=(j?'L':'M')+X(c[0]).toFixed(1)+' '+Y(c[1]).toFixed(1)});d+='Z'})});
    land.setAttribute('d',d);requestAnimationFrame(function(){land.classList.add('on')});
  }).catch(function(){});
}

pv(DISP[0]);

/* ---------- sketch -> vector animation ---------- */
var stage=$('stage'),steps=$('steps').children,tag=$('stageTag'),timers=[];
var TAGS=['<b>Sketch</b> · pencil on paper','<b>Vector</b> · Adobe Illustrator','<b>Colour</b> · six flat colours'];
var paths=stage.querySelectorAll('svg path');
paths.forEach(function(p,k){p.style.transitionDelay=(k*0.06)+'s'});
function setStep(n){
  stage.className='stage'+(n>=1?' s1':'')+(n>=2?' s2':'')+(n>=3?' s3':'');
  for(var k=0;k<steps.length;k++){steps[k].className=k===n-1?'on':(k<n-1?'done':'')}
  if(n>=1)tag.innerHTML=TAGS[n-1];
}
function play(){
  timers.forEach(clearTimeout);timers=[];
  if(reduce){setStep(3);return}
  setStep(0);stage.classList.add('nt');void stage.offsetWidth;stage.classList.remove('nt');
  [[60,1],[2600,2],[6400,3]].forEach(function(s){timers.push(setTimeout(function(){setStep(s[1])},s[0]))});
}
setStep(3); // complete at rest
if('IntersectionObserver' in window){
  var io1=new IntersectionObserver(function(es){if(es[0].isIntersecting){io1.disconnect();play()}},{threshold:.45});io1.observe(stage);
}
$('replay').onclick=play;
for(var k=0;k<steps.length;k++)(function(k){steps[k].style.cursor='pointer';steps[k].onclick=function(){timers.forEach(clearTimeout);setStep(k+1)}})(k);

/* ---------- count-up ---------- */
if(!reduce&&'IntersectionObserver' in window){
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);
    var n=e.target,end=+n.dataset.count,pre=n.dataset.pre||'',start=end>1000?end-60:0,s=performance.now();
    (function st(t){var q=Math.min((t-s)/1300,1),v=Math.round(start+(end-start)*(1-Math.pow(1-q,3)));n.textContent=pre+v;if(q<1)requestAnimationFrame(st)})(s);
  })},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(x){io2.observe(x)});
}


/* ---------- kinetic intro ---------- */
(function(){
  var K=$('kin'),T=[];
  function play(){
    T.forEach(clearTimeout);T=[];
    if(reduce){K.dataset.p='5';return}
    K.dataset.p='0';
    [[150,'1'],[1700,'2'],[3500,'4'],[5000,'6'],[6600,'5']].forEach(function(x){T.push(setTimeout(function(){K.dataset.p=x[1]},x[0]))});
  }
  $('kReplay').onclick=play;
  play();
})();

/* ---------- feature: board toggle + zoom lens ---------- */
(function(){
  var box=$('fBoard'),lens=$('lens'),Z=2.6;
  box.querySelectorAll('.f-tog button').forEach(function(b){b.onclick=function(e){e.stopPropagation();box.querySelectorAll('.f-tog button').forEach(function(x){x.classList.toggle('on',x===b)});box.classList.toggle('board-on',b.dataset.v==='board')}});
  box.addEventListener('mousemove',function(e){
    var board=box.classList.contains('board-on'),img=board?$('fSq'):$('fImg'),r=img.getBoundingClientRect(),b=box.getBoundingClientRect();
    var x=e.clientX-r.left,y=e.clientY-r.top,inside=x>=0&&y>=0&&x<=r.width&&y<=r.height;
    lens.classList.toggle('on',inside);if(!inside)return;
    var L=lens.offsetWidth/2;
    lens.style.left=(e.clientX-b.left-L)+'px';lens.style.top=(e.clientY-b.top-L)+'px';
    lens.style.backgroundImage='url('+img.currentSrc+')';
    lens.style.backgroundSize=(r.width*Z)+'px '+(r.height*Z)+'px';
    lens.style.backgroundPosition=(-x*Z+L)+'px '+(-y*Z+L)+'px';
  });
  box.addEventListener('mouseleave',function(){lens.classList.remove('on')});
})();

/* ---------- grid paper: whole cells, equal margins ---------- */
(function(){var st=$('stage'),pp=st.querySelector('.paper'),C=28;
 function fit(){var w=st.clientWidth,h=st.clientHeight,nw=Math.floor((w-2*C)/C),nh=Math.floor((h-2*C)/C);
  pp.style.width=(nw*C+1)+'px';pp.style.height=(nh*C+1)+'px';pp.style.left=Math.round((w-nw*C-1)/2)+'px';pp.style.top=Math.round((h-nh*C-1)/2)+'px';pp.style.backgroundPosition='0 0'}
 fit();addEventListener('resize',fit)})();




/* ---------- notes toggle (preview only) ---------- */
var nb=$('noteBtn');nb.onclick=function(){var c=document.body.classList.toggle('clean');nb.textContent=c?'Pokaż notatki':'Ukryj notatki'};
})();
