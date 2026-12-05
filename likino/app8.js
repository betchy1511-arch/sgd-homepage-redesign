(function(){
 var b=document.querySelector('.burger'),m=document.getElementById('menu');
 if(b)b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));m.hidden=o;});
 document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&m&&!m.hidden){m.hidden=true;b.setAttribute('aria-expanded','false');b.focus();}});
 /* service tabs */
 var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
 function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(ev){if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){var n=tabs[(i+(ev.key==='ArrowRight'?1:tabs.length-1))%tabs.length];pick(n);n.focus();ev.preventDefault();}});});
 /* gallery */
 var st=document.querySelector('.stage');
 if(st){var A=st.querySelector('.st-after'),B=st.querySelector('.st-before'),f=st.querySelector('.flip'),cap=st.querySelector('.st-cap'),num=st.querySelector('.st-n');
  function flip(on){st.classList.toggle('flipped',on);A.setAttribute('aria-hidden',String(on));B.setAttribute('aria-hidden',String(!on));}
  f.addEventListener('click',function(){flip(!st.classList.contains('flipped'))});
  [].slice.call(st.querySelectorAll('.th')).forEach(function(t,i,all){t.addEventListener('click',function(){
   all.forEach(function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',String(x===t))});
   A.src=t.dataset.a;A.alt=t.dataset.altA;B.src=t.dataset.b;B.alt=t.dataset.altB;cap.textContent=t.dataset.cap;num.textContent=('0'+(i+1)).slice(-2);flip(false);});});}
 /* fan opens when it scrolls into view (touch screens have no hover) */
 var fan=document.querySelector('.fan');
 if(fan&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  new IntersectionObserver(function(es){es.forEach(function(e){fan.classList.toggle('open',e.intersectionRatio>.6)})},{threshold:[0,.6,1]}).observe(fan);}
})();
