// Intro: logo builds, then the square zooms to fill the screen and fades into the hero
const intro=document.getElementById('intro');
let introGone=false;
const endIntro=()=>{if(introGone)return;introGone=true;intro.classList.add('exit');setTimeout(()=>{intro.classList.add('done');document.body.classList.add('ready')},950)};
if(matchMedia('(prefers-reduced-motion: reduce)').matches){intro.classList.add('done');document.body.classList.add('ready')}
else{setTimeout(endIntro,3200);intro.addEventListener('click',endIntro)}

// Empty image slots -> dashed placeholder with label
document.querySelectorAll('.slot img').forEach(img=>{
  const mark=()=>img.closest('.slot').classList.add('empty');
  if(img.complete && img.naturalWidth===0) mark();
  img.addEventListener('error',mark);
});


// Full KV reused in the format mosaic (one copy of the image in the file)
(function(){var a=document.getElementById('kvmain'),b=document.getElementById('kvfull');if(a&&b){var go=function(){b.src=a.src};if(a.complete)go();else a.addEventListener('load',go)}})();
// Video spots: click-to-load YouTube player
document.querySelectorAll('.vid').forEach(function(v){
  v.querySelector('.play').addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+v.dataset.yt+'?autoplay=1&rel=0&modestbranding=1';
    f.title=v.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
    f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    v.innerHTML='';v.appendChild(f);v.classList.add('on');
  });
});

// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
