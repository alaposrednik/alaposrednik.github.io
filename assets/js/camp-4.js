/* language switch EN / PL (headings stay in English) */
(()=>{
  const els=[...document.querySelectorAll('.tr')];els.forEach(e=>e.dataset.en=e.innerHTML);
  const btns=[...document.querySelectorAll('.lang button')];
  const set=l=>{els.forEach(e=>e.innerHTML=l==='pl'?e.dataset.pl:e.dataset.en);document.documentElement.lang=l;
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));try{localStorage.setItem('lang',l)}catch(_){}
    dispatchEvent(new Event('resize'))};
  btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  let l='en';try{l=localStorage.getItem('lang')||'en'}catch(_){} if(l==='pl')set('pl');
})();
