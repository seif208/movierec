// Mobile menu
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});

// Home: search + category filter
const search=document.getElementById('search');
if(search){
  const cards=[...document.querySelectorAll('.movie-card')],empty=document.getElementById('empty'),reset=document.getElementById('reset'),cats=[...document.querySelectorAll('.category')];
  let cat='';
  const apply=()=>{const q=search.value.trim().toLowerCase();let n=0;
    cards.forEach(c=>{const ok=c.querySelector('h3').textContent.toLowerCase().includes(q)&&(!cat||c.dataset.category===cat);c.hidden=!ok;if(ok)n++});
    empty.hidden=n>0;reset.hidden=!(q||cat)};
  search.addEventListener('input',apply);
  cats.forEach(b=>b.addEventListener('click',()=>{cat=cat===b.dataset.filter?'':b.dataset.filter;cats.forEach(x=>x.classList.toggle('on',x.dataset.filter===cat));apply();document.getElementById('movies').scrollIntoView()}));
  reset.addEventListener('click',()=>{search.value='';cat='';cats.forEach(x=>x.classList.remove('on'));apply()});
  document.querySelectorAll('.movie-card img').forEach(i=>i.addEventListener('error',()=>{i.style.visibility='hidden'}));
}

// Blog: tag filter
const chips=[...document.querySelectorAll('.chip')];
chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.classList.toggle('on',x===c));
  document.querySelectorAll('.post').forEach(p=>p.hidden=c.dataset.tag!=='All'&&p.dataset.tag!==c.dataset.tag)}));

// Contact: validation (front-end only; connect to a backend or form service to receive messages)
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
  const err=document.getElementById('form-error'),ok=document.getElementById('form-ok');ok.hidden=true;
  const d=new FormData(form);
  if(!d.get('name').trim()||!d.get('message').trim()){err.textContent='Please enter your name and a message.';err.hidden=false;return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.get('email'))){err.textContent='Please enter a valid email address, like name@example.com.';err.hidden=false;return}
  err.hidden=true;ok.hidden=false;form.reset()})}
