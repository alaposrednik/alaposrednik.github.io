(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

  var rows=[].slice.call(document.querySelectorAll('.row'));
  function openRow(r){rows.forEach(function(x){var on=x===r;x.classList.toggle('open',on);x.setAttribute('aria-expanded',on)})}
  rows.forEach(function(r){
    r.addEventListener('click',function(){openRow(r)});
    r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openRow(r)}});
    r.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches)openRow(r)});
  });
  var imgs=[].slice.call(document.querySelectorAll('.g img')),lb=document.getElementById('lb'),big=lb.querySelector('img'),cnt=lb.querySelector('.cnt'),i=0;
  function show(n){i=(n+imgs.length)%imgs.length;big.src=imgs[i].src;big.alt=imgs[i].alt;cnt.textContent=(i+1)+' / '+imgs.length;lb.classList.add('on');document.body.style.overflow='hidden'}
  function close(){lb.classList.remove('on');document.body.style.overflow=''}
  imgs.forEach(function(im,n){im.parentNode.addEventListener('click',function(){show(n)})});
  lb.querySelector('.x').onclick=close;
  lb.querySelector('.p').onclick=function(e){e.stopPropagation();show(i-1)};
  lb.querySelector('.nx').onclick=function(e){e.stopPropagation();show(i+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
