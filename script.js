const langButton=document.getElementById('lang');
let language='ms';
try{language=localStorage.getItem('esijil-language')==='en'?'en':'ms'}catch(e){}
function setLanguage(next){
 language=next;document.documentElement.lang=next;
 document.querySelectorAll('[data-ms][data-en]').forEach(el=>{el.innerHTML=el.dataset[next]});
 document.querySelectorAll('[data-ms-placeholder][data-en-placeholder]').forEach(el=>{el.placeholder=el.dataset[next+'Placeholder']});
 langButton.textContent=next==='ms'?'EN':'BM';
 langButton.setAttribute('aria-label',next==='ms'?'Switch to English':'Tukar ke Bahasa Melayu');
 const themeButton=document.getElementById('themeToggle');
 themeButton.setAttribute('aria-label',next==='ms'?(document.body.classList.contains('dark')?'Aktifkan mod cerah':'Aktifkan mod gelap'):(document.body.classList.contains('dark')?'Switch to light mode':'Switch to dark mode'));
 const motionButton=document.getElementById('motionToggle');
 if(motionButton)motionButton.textContent=next==='ms'?`Kurangkan animasi: ${document.body.classList.contains('reduce-motion')?'ON':'OFF'}`:`Reduce motion: ${document.body.classList.contains('reduce-motion')?'ON':'OFF'}`;
 try{localStorage.setItem('esijil-language',next)}catch(e){}
}
langButton.addEventListener('click',()=>{setLanguage(language==='ms'?'en':'ms');runSearch();closeMenu();});
setLanguage(language);

// Mobile navigation: keyboard- and touch-friendly.
const menuToggle=document.getElementById('menuToggle'),siteNav=document.getElementById('siteNav');
function closeMenu(){siteNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';menuToggle.setAttribute('aria-label',language==='ms'?'Buka menu':'Open menu')}
menuToggle.addEventListener('click',()=>{
 const open=!siteNav.classList.contains('open');siteNav.classList.toggle('open',open);
 menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰';
 menuToggle.setAttribute('aria-label',open?(language==='ms'?'Tutup menu':'Close menu'):(language==='ms'?'Buka menu':'Open menu'));
});
siteNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});

// Reveal-on-scroll and staggered cards.
const revealItems=[...document.querySelectorAll('.reveal-section,.feature')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target;
  if(el.classList.contains('feature'))el.style.transitionDelay=`${[...el.parentElement.children].indexOf(el)*75}ms`;
  el.classList.add('is-visible');observer.unobserve(el);
 }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(el=>observer.observe(el));
}else revealItems.forEach(el=>el.classList.add('is-visible'));

// Scroll progress and back-to-top.
const progress=document.querySelector('.scroll-progress'),backTop=document.getElementById('backTop');
let progressQueued=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.transform=`scaleX(${max>0?window.scrollY/max:0})`;
 backTop.classList.toggle('visible',window.scrollY>450);
 progressQueued=false;
}
window.addEventListener('scroll',()=>{if(!progressQueued){requestAnimationFrame(updateScroll);progressQueued=true;}},{passive:true});
updateScroll();
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Toast feedback.
const toast=document.getElementById('toast');let toastTimer;
function showToast(message){
 toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}

// Ripple and magnetic buttons (desktop only).
document.querySelectorAll('.btn,.outline-btn').forEach(button=>{
 button.addEventListener('pointerdown',event=>{
  const rect=button.getBoundingClientRect(),size=Math.max(rect.width,rect.height)*.65;
  const ripple=document.createElement('span');ripple.className='ripple';
  ripple.style.width=ripple.style.height=`${size}px`;
  ripple.style.left=`${event.clientX-rect.left-size/2}px`;
  ripple.style.top=`${event.clientY-rect.top-size/2}px`;
  button.appendChild(ripple);ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
 });
});
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.btn').forEach(button=>{
  button.addEventListener('pointermove',event=>{
   if(document.body.classList.contains('reduce-motion'))return;
   const r=button.getBoundingClientRect(),x=event.clientX-r.left-r.width/2,y=event.clientY-r.top-r.height/2;
   button.style.transform=`translate(${x*.07}px,${y*.12-2}px)`;
  });
  button.addEventListener('pointerleave',()=>button.style.transform='');
 });
 document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('pointermove',event=>{
   if(document.body.classList.contains('reduce-motion'))return;
   const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
   card.style.transform=`perspective(850px) rotateX(${-y*7}deg) rotateY(${x*8}deg) translateY(-3px)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
 });
}

// Lightweight celebration particles; created only after a user action.
function celebrate(){
 if(document.body.classList.contains('reduce-motion'))return;
 const colors=['#8060b5','#c5a9ec','#d6ad5b','#8ab9a2'];
 for(let i=0;i<22;i++){
  const bit=document.createElement('i');bit.className='confetti-bit';
  bit.style.left=(50+(Math.random()*34-17))+'%';bit.style.setProperty('--drift',(Math.random()*180-90)+'px');
  bit.style.setProperty('--spin',(Math.random()*720-360)+'deg');bit.style.background=colors[i%colors.length];
  document.body.appendChild(bit);bit.addEventListener('animationend',()=>bit.remove(),{once:true});
 }
}

// Small live playground.
let demoProgress=68;
document.getElementById('demoProgress').style.width=demoProgress+'%';
document.getElementById('progressDemo').addEventListener('click',()=>{
 demoProgress=demoProgress>=100?68:Math.min(100,demoProgress+8);document.getElementById('demoProgress').style.width=demoProgress+'%';
 document.getElementById('progressValue').textContent=demoProgress+'%';
 showToast(demoProgress===100?(language==='ms'?'Tahniah! Demo mencapai 100%.':'Congratulations! Demo reached 100%.'):(language==='ms'?'Progress demo dikemas kini.':'Demo progress updated.'));
 if(demoProgress===100)celebrate();
 document.getElementById('progressDemo').textContent=demoProgress===100?(language==='ms'?'Ulang demo':'Replay demo'):(language==='ms'?'Tambah progress':'Add progress');
});
document.getElementById('toastDemo').addEventListener('click',()=>showToast(language==='ms'?'Berjaya! Ini contoh notifikasi eSijil.':'Success! This is an eSijil notification preview.'));
document.getElementById('cardDemo').addEventListener('click',()=>{
 const card=document.querySelector('.tilt-card');
 if(!document.body.classList.contains('reduce-motion')){card.classList.remove('pop-demo');void card.offsetWidth;card.classList.add('pop-demo')}
 showToast(language==='ms'?'Animasi kad dimainkan.':'Card animation played.');
});

// Dark mode preference.
const themeToggle=document.getElementById('themeToggle');
function setTheme(dark){
 document.body.classList.toggle('dark',dark);themeToggle.textContent=dark?'☀':'☾';
 themeToggle.title=dark?'Light mode':'Dark mode';
 themeToggle.setAttribute('aria-pressed',String(dark));
 themeToggle.setAttribute('aria-label',language==='ms'?(dark?'Aktifkan mod cerah':'Aktifkan mod gelap'):(dark?'Switch to light mode':'Switch to dark mode'));
 try{localStorage.setItem('esijil-theme',dark?'dark':'light')}catch(e){}
}
let savedTheme='light';try{savedTheme=localStorage.getItem('esijil-theme')||'light'}catch(e){}
setTheme(savedTheme==='dark');
themeToggle.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));

// Search across feature cards, FAQ answers and help links.
const searchInput=document.getElementById('siteSearch'),clearSearch=document.getElementById('clearSearch'),searchStatus=document.getElementById('searchStatus');
function runSearch(){
 const q=searchInput.value.trim().toLocaleLowerCase();
 let count=0;
 document.querySelectorAll('.feature,.faq-wrap details,.help-links a,.timeline article,.steps article,.studio-card').forEach(item=>{
  const match=!q||item.textContent.toLocaleLowerCase().includes(q);
  item.hidden=!match;if(match)count++;
 });
 searchStatus.textContent=q?(count?(language==='ms'?`${count} hasil ditemui.`:`${count} results found.`):(language==='ms'?'Tiada hasil. Cuba kata kunci lain.':'No results. Try another keyword.')):'';
}
searchInput.addEventListener('input',runSearch);
clearSearch.addEventListener('click',()=>{searchInput.value='';runSearch();searchInput.focus()});
document.addEventListener('keydown',event=>{
 if(event.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){event.preventDefault();searchInput.focus();document.getElementById('help').scrollIntoView({behavior:'smooth'});}
 if(event.key==='Escape'&&document.activeElement===searchInput){searchInput.value='';runSearch();searchInput.blur();}
});

// Share current public website URL.
document.getElementById('shareSite').addEventListener('click',async()=>{
 try{
  if(navigator.share)await navigator.share({title:'eSijil — Laman Web Rasmi',url:location.href});
  else{await navigator.clipboard.writeText(location.href);showToast('Pautan website disalin.');}
 }catch(e){if(e.name!=='AbortError')showToast('Tidak dapat berkongsi. Salin URL dari address bar.');}
});

// User-controlled reduced motion.
const motionToggle=document.getElementById('motionToggle');
function setReducedMotion(on){
 document.body.classList.toggle('reduce-motion',on);
 motionToggle.textContent=language==='ms'?`Kurangkan animasi: ${on?'ON':'OFF'}`:`Reduce motion: ${on?'ON':'OFF'}`;
 motionToggle.setAttribute('aria-pressed',String(on));
 try{localStorage.setItem('esijil-reduced-motion',on?'on':'off')}catch(e){}
}
let reducePref=matchMedia('(prefers-reduced-motion: reduce)').matches;try{const storedMotion=localStorage.getItem('esijil-reduced-motion');if(storedMotion!==null)reducePref=storedMotion==='on'}catch(e){}
setReducedMotion(reducePref);
motionToggle.addEventListener('click',()=>setReducedMotion(!document.body.classList.contains('reduce-motion')));

// Animated FAQ open/close state, preserving native keyboard accessibility.
document.querySelectorAll('.faq-wrap details').forEach(detail=>{
 detail.addEventListener('toggle',()=>{if(detail.open)detail.scrollIntoView({block:'nearest',behavior:'smooth'});});
});

