(function(){
 var b=document.querySelector('.burger'),m=document.getElementById('menu');
 if(b)b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));m.hidden=o;});
 document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&m&&!m.hidden){m.hidden=true;b.setAttribute('aria-expanded','false');b.focus();}});
 /* service tabs */
 var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
 function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(ev){if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){var n=tabs[(i+(ev.key==='ArrowRight'?1:tabs.length-1))%tabs.length];pick(n);n.focus();ev.preventDefault();}});});
 /* gallery: drag the handle to compare before and after */
 var st=document.querySelector('.stage');
 if(st){var A=st.querySelector('.st-after'),B=st.querySelector('.st-before'),R=st.querySelector('.st-range'),cap=st.querySelector('.st-cap'),num=st.querySelector('.st-n'),ths=[].slice.call(st.querySelectorAll('.th')),drag=false,pend=null;
  function setPos(p){p=Math.max(0,Math.min(100,p));st.style.setProperty('--pos',p+'%');st.classList.toggle('lo',p<14);st.classList.toggle('hi',p>86);R.value=Math.round(p);R.setAttribute('aria-valuetext',Math.round(p)+'% before photo showing');}
  function fromX(x){var r=st.getBoundingClientRect();setPos((x-r.left)/r.width*100);}
  function skip(t){return t.closest('.thumbs,figcaption');}
  /* mouse: grab at once. touch/pen: wait until the finger clearly moves sideways, so an up-down swipe still scrolls the page */
  function start(ev){drag=true;pend=null;try{st.setPointerCapture(ev.pointerId)}catch(_){}fromX(ev.clientX);}
  st.addEventListener('pointerdown',function(ev){if(skip(ev.target)||ev.button>0)return;if(ev.pointerType==='mouse')start(ev);else pend={x:ev.clientX,y:ev.clientY};});
  st.addEventListener('pointermove',function(ev){if(pend){var dx=Math.abs(ev.clientX-pend.x),dy=Math.abs(ev.clientY-pend.y);if(dx>8&&dx>dy)start(ev);else if(dy>8)pend=null;}if(drag){fromX(ev.clientX);ev.preventDefault();}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){st.addEventListener(n,function(){drag=false;pend=null;});});
  R.addEventListener('input',function(){setPos(+R.value);});
  function show(i){var t=ths[i];ths.forEach(function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',String(x===t))});
   A.src=t.dataset.a;A.alt='After: '+t.dataset.altA;B.src=t.dataset.b;B.alt='Before: '+t.dataset.altB;cap.textContent=t.dataset.cap;num.textContent=('0'+(i+1)).slice(-2);R.setAttribute('aria-label','Compare before and after: '+t.dataset.cap);setPos(50);}
  ths.forEach(function(t,i){t.addEventListener('click',function(){show(i)});});
  setPos(50);
  /* a fan card opens its own door in the slider */
  [].slice.call(document.querySelectorAll('.fc[data-pair]')).forEach(function(c){c.addEventListener('click',function(ev){ev.preventDefault();show(+c.dataset.pair);
   var g=document.getElementById('transformation');g.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});R.focus({preventScroll:true});});});}
 /* fan opens when it scrolls into view (touch screens have no hover) */
 var fan=document.querySelector('.fan');
 if(fan&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  new IntersectionObserver(function(es){es.forEach(function(e){fan.classList.toggle('open',e.intersectionRatio>.6)})},{threshold:[0,.6,1]}).observe(fan);}
})();
