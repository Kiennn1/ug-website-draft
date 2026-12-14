// Shared site behaviour: search overlay, mobile menu, reveal-on-scroll, counters, back-to-top
function toggleSearch(o){const el=document.getElementById('search');if(!el)return;el.classList.toggle('open',o);if(o)setTimeout(()=>document.getElementById('searchInput').focus(),50)}
function toggleMenu(o){const el=document.getElementById('mnav');if(el)el.classList.toggle('open',o)}
document.querySelectorAll('.mnav a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleSearch(false);toggleMenu(false);if(window.closePopup)closePopup()}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.count,t0=performance.now();
 (function step(t){const p=Math.min((t-t0)/1800,1),v=Math.floor(end*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-US')+(p===1?el.dataset.suffix:'');if(p<1)requestAnimationFrame(step)})(t0);co.unobserve(el)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
const tb=document.getElementById('totop');if(tb)addEventListener('scroll',()=>tb.classList.toggle('show',scrollY>600));
