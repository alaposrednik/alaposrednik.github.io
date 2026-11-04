(function(){
  try{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){}
  if(!('IntersectionObserver' in window)) return;
  var els=[].slice.call(document.querySelectorAll('.spread,.chapter-break,.statement,.colophon'));
  els.forEach(function(el){ if(el.getBoundingClientRect().top>innerHeight*0.85) el.classList.add('pre'); });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting) e.target.classList.remove('pre');
      else if(e.boundingClientRect.top>0) e.target.classList.add('pre');
    });
  },{threshold:0.18});
  els.forEach(function(el){ io.observe(el); });
})();
