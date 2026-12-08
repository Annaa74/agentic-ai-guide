/* One bounded reveal + scroll depth. No animation loop when the page is idle. */
(()=>{
  const footer=document.querySelector('.curiosity-footer');
  if(!footer)return;
  const stage=footer.querySelector('.footer-stage');
  const preference=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let observer=null,frame=0,visible=false;
  const reduced=()=>Boolean(preference?.matches);
  function paint(){
    frame=0;
    if(!visible||reduced())return;
    const rect=stage.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
    footer.style.setProperty('--footer-drift',`${(1-progress)*32}px`);
    footer.style.setProperty('--footer-turn',`${(1-progress)*-5}deg`);
    footer.style.setProperty('--spark-turn',`${progress*55}deg`);
  }
  function schedule(){if(!frame&&visible)frame=requestAnimationFrame(paint);}
  function reset(){
    observer?.disconnect();observer=null;
    window.removeEventListener('scroll',schedule);
    window.removeEventListener('resize',schedule);
    window.removeEventListener('hashchange',schedule);
    if(frame)cancelAnimationFrame(frame);frame=0;visible=false;
    footer.classList.remove('footer-motion-ready');
    ['--footer-drift','--footer-turn','--spark-turn'].forEach(name=>footer.style.removeProperty(name));
  }
  function setup(){
    reset();
    if(reduced()||!window.IntersectionObserver||!window.requestAnimationFrame)return;
    footer.classList.add('footer-motion-ready');
    observer=new IntersectionObserver(entries=>{
      visible=entries.some(entry=>entry.isIntersecting);
      if(visible){footer.classList.add('footer-entered');schedule();}
    },{rootMargin:'0px 0px 40px 0px',threshold:0});
    observer.observe(stage);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    window.addEventListener('hashchange',schedule);
  }
  footer.querySelector('#footer-back-top')?.addEventListener('click',()=>{
    document.querySelector('#main')?.focus({preventScroll:true});
    window.scrollTo({top:0,left:0,behavior:reduced()?'instant':'smooth'});
  });
  preference?.addEventListener?.('change',setup);
  window.addEventListener('pagehide',reset);
  window.addEventListener('pageshow',setup);
  setup();
})();
