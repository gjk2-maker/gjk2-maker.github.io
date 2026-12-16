// Shared: reveal-on-scroll, stat count-ups (once), copy-email button. Everything is readable without it.
(function(){
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io='IntersectionObserver' in window;
  if(!still&&io){
    document.documentElement.classList.add('js');
    var rv=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    [].forEach.call(document.querySelectorAll('.reveal'),function(el,i){el.style.transitionDelay=(el.dataset.d||0)+'ms';rv.observe(el)});
    var cu=new IntersectionObserver(function(en){en.forEach(function(e){
      if(!e.isIntersecting)return;cu.unobserve(e.target);
      var el=e.target,end=+el.dataset.count,t0=null,dur=1400;
      (function step(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/dur),k=1-Math.pow(1-p,4);el.textContent=Math.round(end*k);if(p<1)requestAnimationFrame(step)})(performance.now());
    })},{threshold:.5});
    [].forEach.call(document.querySelectorAll('[data-count]'),function(el){el.textContent='0';cu.observe(el)});
  }
  var cb=document.getElementById('copy-btn');
  if(cb)cb.addEventListener('click',function(){
    var txt=document.getElementById('mail').textContent;
    function sel(){var r=document.createRange();r.selectNodeContents(document.getElementById('mail'));var s=getSelection();s.removeAllRanges();s.addRange(r);cb.textContent='Selected'}
    try{navigator.clipboard.writeText(txt).then(function(){cb.textContent='Copied'},sel)}catch(e){sel()}
  });
})();
