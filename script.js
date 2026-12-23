const langButton=document.getElementById('lang');let language='ms';
function setLanguage(next){language=next;document.documentElement.lang=next;document.querySelectorAll('[data-ms][data-en]').forEach(el=>{el.innerHTML=el.dataset[next]});langButton.textContent=next==='ms'?'EN':'BM';}
langButton.addEventListener('click',()=>setLanguage(language==='ms'?'en':'ms'));

// Reveal-on-scroll with staggered feature cards.
const revealItems=[...document.querySelectorAll('.reveal-section,.feature')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target;
  if(el.classList.contains('feature')){
   const siblings=[...el.parentElement.children];
   el.style.transitionDelay=`${siblings.indexOf(el)*75}ms`;
  }
  el.classList.add('is-visible');observer.unobserve(el);
 }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(el=>observer.observe(el));
}else revealItems.forEach(el=>el.classList.add('is-visible'));

// Reading progress at the top of the page.
const progress=document.querySelector('.scroll-progress');
let progressQueued=false;
function updateProgress(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.transform=`scaleX(${max>0?window.scrollY/max:0})`;
 progressQueued=false;
}
window.addEventListener('scroll',()=>{if(!progressQueued){requestAnimationFrame(updateProgress);progressQueued=true;}},{passive:true});
updateProgress();

// Soft click ripple for primary actions.
document.querySelectorAll('.btn').forEach(button=>{
 button.addEventListener('pointerdown',event=>{
  const rect=button.getBoundingClientRect();const size=Math.max(rect.width,rect.height)*.65;
  const ripple=document.createElement('span');ripple.className='ripple';
  ripple.style.width=ripple.style.height=`${size}px`;
  ripple.style.left=`${event.clientX-rect.left-size/2}px`;
  ripple.style.top=`${event.clientY-rect.top-size/2}px`;
  button.appendChild(ripple);ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
 });
});

// Gentle magnetic response on desktop only; no effect on touch screens.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.btn').forEach(button=>{
  button.classList.add('magnetic');
  button.addEventListener('pointermove',event=>{
   const r=button.getBoundingClientRect();const x=event.clientX-r.left-r.width/2;const y=event.clientY-r.top-r.height/2;
   button.style.transform=`translate(${x*.07}px,${y*.12-2}px)`;
  });
  button.addEventListener('pointerleave',()=>{button.style.transform='';});
 });
}
