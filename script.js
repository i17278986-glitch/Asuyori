
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'× 閉じる':'☰ メニュー';});}
document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{document.body.classList.remove('large','xlarge');if(b.dataset.size!=='normal')document.body.classList.add(b.dataset.size);document.querySelectorAll('[data-size]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
const contrast=document.querySelector('#contrast');if(contrast)contrast.addEventListener('click',()=>{document.body.classList.toggle('high-contrast');contrast.setAttribute('aria-pressed',String(document.body.classList.contains('high-contrast')));});
const motion=document.querySelector('#motion');if(motion)motion.addEventListener('click',()=>{document.body.classList.toggle('reduce-motion');motion.setAttribute('aria-pressed',String(document.body.classList.contains('reduce-motion')));});
const observer=('IntersectionObserver'in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}),{threshold:.08}):null;
document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('shown'));
