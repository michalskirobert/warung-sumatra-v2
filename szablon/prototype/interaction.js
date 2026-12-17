(()=>{
 const toggle=document.querySelector('.nav-toggle');
 const overlay=document.getElementById('nav-panel');
 const close=document.querySelector('.overlay-close');
 const setMenu=(open)=>{if(!overlay||!toggle)return;overlay.hidden=!open;toggle.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';if(open)close?.focus();else toggle.focus()};
 toggle?.addEventListener('click',()=>setMenu(overlay.hidden));
 close?.addEventListener('click',()=>setMenu(false));
 overlay?.querySelectorAll('a').forEach(el=>el.addEventListener('click',()=>{overlay.hidden=true;toggle?.setAttribute('aria-expanded','false');document.body.style.overflow=''}));
 document.addEventListener('keydown',(e)=>{if(e.key==='Escape'&&!overlay?.hidden)setMenu(false)});
 const header=document.querySelector('.site-header');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let ticking=false;
 function paint(){ticking=false;const y=window.scrollY;header?.classList.toggle('scrolled',y>22);if(!motion.matches){const hero=document.querySelector('.hero-illustration');if(hero){const dy=Math.min(22,y*.024);hero.style.translate=`0 ${dy}px`;}const ritual=document.querySelector('.chapter-ritual');const scene=document.querySelector('.ritual-image');const sun=document.querySelector('.ritual-sun');if(ritual&&scene&&sun){const r=ritual.getBoundingClientRect();const range=Math.max(1,ritual.offsetHeight-window.innerHeight);const progress=Math.min(1,Math.max(0,-r.top/range));scene.style.transform=`scale(${1.08+progress*.06}) translateY(${-progress*2}%)`;sun.style.transform=`translateY(${progress*-90}px) rotate(${progress*14}deg)`;const cont=document.querySelector('.ritual-content');cont?.classList.toggle('is-phase-two',progress>.52);const next=cont?.querySelector('.ritual-next');if(next)next.setAttribute('aria-hidden',String(progress<=.52));const bar=document.querySelector('.progress-track span');if(bar)bar.style.width=`${Math.round(12+progress*88)}%`;}}}
 window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(paint);ticking=true}},{passive:true});paint();
 if('IntersectionObserver' in window){const revealObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');revealObs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.specialty-head,.dish-card,.story-copy,.story-art,.explore-copy,.explore-list,.visit-panels,.menu-section-title').forEach(el=>{if(!motion.matches){el.classList.add('reveal');revealObs.observe(el)}})}
 const search=document.getElementById('menu-search');
 if(search){const cats=Array.from(document.querySelectorAll('.menu-section'));const links=document.querySelectorAll('[data-filter]');const normalize=s=>s.toLocaleLowerCase('pl-PL').normalize('NFD').replace(/[\u0300-\u036f]/g,'');let filter='all';const apply=()=>{const q=normalize(search.value.trim());for(const cat of cats){const rows=Array.from(cat.querySelectorAll('.menu-row'));let visible=0;for(const row of rows){const yes=normalize(row.dataset.name||'').includes(q);row.hidden=!yes;if(yes)visible++;}cat.hidden=!!q&&!visible;} };search.addEventListener('input',apply);document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}});const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(l=>l.classList.toggle('is-active',l.dataset.filter===e.target.dataset.category));}}},{rootMargin:'-28% 0px -58% 0px'});cats.forEach(cat=>observer.observe(cat));}
})();
