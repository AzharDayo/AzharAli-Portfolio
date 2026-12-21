'use strict';
// Resolve the scene before CSS requests the artwork. Storage may be blocked.
(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false;
  try {
    if(localStorage.sky==='day') root.dataset.sky='day';
    paused=localStorage.motion==='paused';
  } catch {}
  function apply(){
    root.classList.toggle('no-motion',paused || reduced.matches);
    document.dispatchEvent(new Event('motionchange'));
  }
  reduced.addEventListener?.('change',apply);
  document.addEventListener('togglemotion',()=>{
    paused=!paused;
    try {localStorage.motion=paused?'paused':'play'} catch {}
    apply();
  });
  apply();
})();
// A second navigation may interrupt a cross-document animation.
for (const type of ['pageswap','pagereveal']) {
  window.addEventListener(type,event=>{
    const transition=event.viewTransition;
    if(!transition)return;
    transition.ready.catch(()=>{});
    if(window.self!==window.top||document.documentElement.classList.contains('no-motion'))transition.skipTransition();
  });
}
