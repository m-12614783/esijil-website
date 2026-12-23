const langButton=document.getElementById('lang');let language='ms';
function setLanguage(next){language=next;document.documentElement.lang=next;document.querySelectorAll('[data-ms][data-en]').forEach(el=>{el.innerHTML=el.dataset[next]});langButton.textContent=next==='ms'?'EN':'BM';}
langButton.addEventListener('click',()=>setLanguage(language==='ms'?'en':'ms'));