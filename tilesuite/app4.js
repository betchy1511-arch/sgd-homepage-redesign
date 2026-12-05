// SGD v4 mockup: menu, doors rail arrows, service tabs, before/after tap, floating CTA after the hero.
(() => {
  const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); menu.hidden = !open;
    if (open) menu.querySelector('.m-close').focus();
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.addEventListener('click', ev => { if (ev.target.closest('a')) burger.click(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !menu.hidden) { burger.click(); burger.focus(); } });
  menu.querySelector('.m-close').addEventListener('click', () => { burger.click(); burger.focus(); });

  const rail = document.querySelector('.rail');
  const step = () => (rail.querySelector('.card')?.offsetWidth || 400) + 14;
  document.querySelector('.prev').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.querySelector('.next').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));

  const tabs = [...document.querySelectorAll('[role=tab]')];
  const pick = t => tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, k) => {
    t.tabIndex = k === 0 ? 0 : -1;
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', ev => {
      const d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      const n = tabs[(k + d + tabs.length) % tabs.length]; pick(n); n.focus(); ev.preventDefault();
    });
  });

  document.querySelectorAll('.flip').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on);
    b.querySelector('.before').setAttribute('aria-hidden', !on);
    b.querySelector('.after').setAttribute('aria-hidden', on);
    b.querySelector('.hint').textContent = on ? 'Tap to see the after' : 'Tap to see the before';
  }));

  const float = document.querySelector('.float'), hero = document.querySelector('.hero'), foot = document.querySelector('.contact');
  let pastHero = false, atEnd = false;
  const upd = () => float.classList.toggle('on', pastHero && !atEnd);
  new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; upd(); }).observe(hero);
  new IntersectionObserver(([en]) => { atEnd = en.isIntersecting; upd(); }).observe(foot);
})();

// ===== Motion modelled on tilesuite.lu =====
(() => {
  const root = document.documentElement;
  const mark = document.querySelector('.mark'), l1 = mark.querySelector('.l1'), l2 = mark.querySelector('.l2');
  // split wordmark letters
  let n = 0;
  mark.querySelectorAll('.lt').forEach(lt => {
    const t = lt.textContent; lt.textContent = '';
    [...t].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch === ' ' ? ' ' : ch; s.style.transitionDelay = (0.35 + n++ * 0.045) + 's'; lt.appendChild(s); });
  });
  const star = l1.querySelector('img'); if (star) star.style.transitionDelay = (0.4 + n * 0.045) + 's';
  // desktop: one line across the hero; phone (760px and below): SELECT + star on top, GARAGE DOORS below at the same width
  const fit = () => {
    const W = mark.clientWidth, phone = matchMedia('(max-width:760px)').matches;
    l1.style.fontSize = l2.style.fontSize = '100px';
    if (!phone) {            // one line across the hero: SELECT GARAGE DOORS + star
      const span = l2.getBoundingClientRect().right - l1.getBoundingClientRect().left;
      const fs = 100 * (W - 2) / span;
      l1.style.fontSize = l2.style.fontSize = fs + 'px';
      return;
    }
    const fs1 = 100 * W / l1.scrollWidth;      // phone: SELECT + star fills the width, GARAGE DOORS matches it
    l1.style.fontSize = fs1 + 'px';
    const target = l1.scrollWidth;
    l2.style.fontSize = '100px';
    l2.style.fontSize = (100 * target / l2.scrollWidth) + 'px';
  };
  const placeStar = () => { const phone = matchMedia('(max-width:760px)').matches; (phone ? l1 : l2).appendChild(star); };
  let rz = 0;
  placeStar(); fit();
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { placeStar(); fit(); }); }); document.fonts && document.fonts.ready.then(fit);

  if (!root.classList.contains('anim')) return;
  if (!('IntersectionObserver' in window)) { root.classList.remove('anim'); return; }
  window.__sgdMotion = true;
  try {

  // word-by-word split
  const split = el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const parts = c.textContent.split(/(\s+)/); const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const wi = document.createElement('span'); wi.className = 'wi'; wi.style.setProperty('--i', i++); wi.textContent = p;
            w.appendChild(wi); frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(el);
  };
  const words = document.querySelectorAll('.hero h1, .intro .big p, main h2:not(.tabs h2), .rev.big blockquote, .card.end p');
  words.forEach(split);

  const mark2 = (sel, cls, stagger) => document.querySelectorAll(sel).forEach((el, k) => { el.classList.add(cls); if (stagger) el.style.setProperty('--d', k % stagger); });
  mark2('.intro .side > *, .doors .head > *, .services .side > *, .tabs, .rv-text > .small, .rv-two .rev, .work .head > *, .fin > *, .faq .side > p, .faq .side > .btn, .c-in > .small, .contact .row, .foot .wrap > div', 'rv', 4);
  mark2('.card', 'rv', 0); document.querySelectorAll('.card').forEach((c, k) => c.style.setProperty('--d', k));
  mark2('.rv-img, .ba .flip', 'rv-im', 2);
  document.querySelectorAll('.card:not(.end)').forEach(c => c.classList.add('rv-im'));
  document.querySelectorAll('.q').forEach((q, k) => { q.classList.add('rv'); q.style.setProperty('--d', k); });
  document.querySelectorAll('.list ul').forEach(ul => ul.querySelectorAll('li').forEach((li, k) => li.style.setProperty('--d', k)));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv, .rv-im, .list ul').forEach(el => { if (!el.closest('.rail')) io.observe(el); });
  // the slider reveals all its cards (staggered) once the row is on screen, so off-screen cards are never left hidden
  const rail = document.querySelector('.rail');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { rail.querySelectorAll('.card, .card.end p').forEach(c => c.classList.add('in')); o.disconnect(); } }), { threshold: 0.15 }).observe(rail);
  words.forEach(el => { if (!el.closest('.hero') && !el.closest('.rail')) io.observe(el); });

  // hero entrance after fonts are ready, or after 1.5s at most
  let started = false;
  const go = () => { if (started) return; started = true; requestAnimationFrame(() => { root.classList.add('loaded'); document.querySelector('.hero h1').classList.add('in'); }); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(go, 60));
  setTimeout(go, 1500);
  // once an image reveal has finished, drop its clipping so focus rings and shadows show
  document.querySelectorAll('.rv-im').forEach(el => el.addEventListener('transitionend', ev => { if (ev.target === el && ev.propertyName === 'clip-path') el.classList.add('done'); }));

  // gentle drift on the contact photo
  const cimg = document.querySelector('.contact > img'), cs = document.querySelector('.contact');
  let ticking = false;
  const drift = () => { ticking = false; const r = cs.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) cimg.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.08}px) scale(1.12)`; };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true }); drift();
  } catch (err) { root.classList.remove('anim'); console.error('motion off:', err); }
})();
