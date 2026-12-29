const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Mobile menu
const menu=$('#menu'),nav=$('#nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Затвори':'Меню';}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>e.target.matches('a')&&toggle(false);
addEventListener('keydown',e=>e.key==='Escape'&&toggle(false));
// Before/after sliders
$$('.ba input').forEach(r=>r.oninput=()=>r.parentElement.style.setProperty('--p',r.value+'%'));
// Fade-in
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(l=>l.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));$$('h2').forEach(el=>{el.classList.add('reveal');o.observe(el);});}
// Lightbox
const box=$('#box'),shots=$$('.shot img');let n=0,x=0;
function show(i){n=(i+shots.length)%shots.length;const b=box.querySelector('img');b.src=shots[n].src;b.alt=shots[n].alt;}
$$('.shot').forEach((s,i)=>s.onclick=()=>{show(i);box.showModal();});
box.onclick=e=>{if(e.target===box||e.target.hasAttribute('data-close'))box.close();if(e.target.dataset.step)show(n+Number(e.target.dataset.step));};
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1);};
box.ontouchstart=e=>x=e.touches[0].clientX;
box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(n+(d<0?1:-1));};
// Booking form
const form=$('#booking'),steps=$$('#booking fieldset'),status=$('#status');
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>form.service.value=a.dataset.service));
function step(i){steps.forEach((s,k)=>s.hidden=k!==i);}
$('#next').onclick=()=>{step(1);form.elements.name.focus();};$('#back').onclick=()=>step(0);
const errors={name:'Въведете име.',phone:'Въведете валиден телефон, напр. +359 88 123 4567.',email:'Проверете имейл адреса.',when:'Изберете бъдещи дата и час в работното време.',ok:'Нужно е съгласие с политиката.'};
function open_(v){const d=new Date(v),h=d.getHours()+d.getMinutes()/60,day=d.getDay();return d>new Date()&&day!==0&&(day===6?h>=10&&h<18:h>=9&&h<20);}
form.onsubmit=e=>{e.preventDefault();if(steps[1].hidden){step(1);return;}
let bad;for(const k in errors){const f=form.elements[k],ok=f.checkValidity()&&(k!=='name'||f.value.trim())&&(k!=='when'||open_(f.value));f.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=k;}
if(bad){status.textContent=errors[bad];form.elements[bad].focus();return;}
const v=Object.fromEntries(new FormData(form));
const t=encodeURIComponent(`Заявка за час\nУслуга: ${v.service}\nОплакване: ${v.issue}\nИме: ${v.name}\nТелефон: ${v.phone}\nИмейл: ${v.email}\nДата и час: ${v.when.replace('T',' ')}\n${v.msg}`);
status.innerHTML=`Заявката е готова, но още не е изпратена. Изберете как да я изпратите:<br><a class="btn" href="https://wa.me/359880000000?text=${t}">WhatsApp</a> <a class="btn" href="mailto:hello@example.com?subject=Booking&body=${t}">Имейл</a>`;};