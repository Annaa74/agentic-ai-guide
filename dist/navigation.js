/* One motion boundary for navigation. Superseded callbacks never replace a newer view. */
let navigationRevision=0,activeTransition=null,entranceAnimation=null;
function changeView(update,{scope='page',direction='forward',animate=true}={}){
  const revision=++navigationRevision,root=document.documentElement;
  activeTransition?.skipTransition();activeTransition=null;
  entranceAnimation?.cancel();entranceAnimation=null;
  const current=()=>revision===navigationRevision;
  const cleanup=()=>{if(current()){delete root.dataset.motionScope;delete root.dataset.motionDirection;activeTransition=null;}};
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let applied=false;
  const apply=()=>{if(!current()||applied)return;applied=true;update();};
  if(!animate||reduce){apply();cleanup();return;}
  root.dataset.motionScope=scope;root.dataset.motionDirection=direction;
  const fallback=()=>{apply();if(!current())return;const selector={page:'#main',chapter:'#main',lesson:'#lesson-body',question:'#question-results',deck:'#recall-deck-host',science:'#science-workbench',readings:'#reading-results'}[scope]||'#main';const region=document.querySelector(selector);const x=direction==='backward'?-28:28,offset=['chapter','lesson','question','deck'].includes(scope)?`translateX(${x}px)`:'translateY(16px)';if(region?.animate){entranceAnimation=region.animate([{opacity:0,transform:offset},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'});entranceAnimation.finished.then(cleanup,cleanup);}else cleanup();};
  if(typeof document.startViewTransition!=='function'){fallback();return;}
  try{const transition=document.startViewTransition(apply);activeTransition=transition;transition.ready.catch(()=>{});transition.finished.then(cleanup,cleanup);transition.updateCallbackDone.catch(()=>{if(current()&&!applied)fallback();});}catch(error){if(applied){cleanup();throw error;}fallback();}
}
function routeMotion(event){const target=location.hash||'#home',from=document.body.dataset.routeHash||'#home';const fromChapter=/^#lesson\/(\d+)$/.exec(from),toChapter=/^#lesson\/(\d+)$/.exec(target);const sequential=Boolean(fromChapter&&toChapter);changeView(()=>{renderRoute(event,target);document.body.dataset.routeHash=target;},{scope:sequential?'chapter':'page',direction:sequential&&+toChapter[1]<+fromChapter[1]?'backward':'forward',animate:event?.type==='hashchange'&&from!==target});}
function changeLesson({stage,tab}){const stages=['understand','see','try','recall'],tabs=['guide','source','notes'];const backwards=stage?stages.indexOf(stage)<stages.indexOf(lessonStage):tabs.indexOf(tab)<tabs.indexOf(lessonTab);const id=+location.hash.split('/')[1];changeView(()=>{if(stage)lessonStage=stage;if(tab)lessonTab=tab;lessonView(id);updateShell();const control=stage?`[data-stage="${stage}"]`:`[data-tab="${tab}"]`;if(stage&&document.body.classList.contains('focus-mode'))document.querySelector('#lesson-body')?.focus({preventScroll:true});else document.querySelector(control)?.focus({preventScroll:true});},{scope:'lesson',direction:backwards?'backward':'forward'});}
