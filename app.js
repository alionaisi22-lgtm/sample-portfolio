'use strict';
const cfg = window.APEX;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  wrench:'<path d="M14 6.6a5 5 0 0 0-6.3 6.1l-5 5a2.4 2.4 0 1 0 3.5 3.3l5-5a5.2 5.2 0 0 0 6.4-6.5l-3.2 3.1-3-3z" transform="translate(1 -2)"/><path d="m5 17 1 1"/>',
  engine:'<path d="M3 10h3l3-4h6l3 3h3v9h-4l-2 2H9l-3-4H3zM1 10v6m4-3H1m10-9h5m-2.5 0v2m8 6h2v5h-2"/>',
  oil:'<path d="m4 11 4-3h5l3 3 5-2 1 3-6 5H5l-2-2v-4zm5-5h5m-2.5 0v2M3 10 1 8v5l2 2m17 1c-.6 1-2 2.5-2 3.7a2 2 0 0 0 4 0c0-1.2-1.4-2.7-2-3.7z"/>',
  disc:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.7"/><path d="M12 3a9 9 0 0 1 9 9h-4a5 5 0 0 0-5-5zM7 10l1-1m1 7 1 1m4-1 1-1"/>',
  battery:'<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M6 7V4h4v3m5 0V4h3v3M5 12h5m-2.5-2.5v5M15 12h4"/>',
  snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17m5.6-13 3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4"/>',
  gear:'<path d="m10 3 4 0 1 3 3-1 2 3-2 3 3 2-1 4-4 0-1 3h-4l-2-3-3 1-2-3 2-3-2-2 2-4 3 0z"/><circle cx="12" cy="12" r="3"/>',
  shield:'<path d="m12 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5zM8 12l3 3 5-6"/>',
  route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7"/>',
  message:'<path d="M3 3h18v13H8l-5 5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  pulse:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v1"/>',
  left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m10 5 7 7-7 7"/>',
  whatsapp:'<path d="M21 11.5a9 9 0 0 1-13.4 7.9L2 21l1.6-5.1A9 9 0 1 1 21 11.5z"/><path d="M8.2 7c-1.4.8-.7 3.2.9 5.1 1.6 2 4.8 4 6.4 3.2.8-.3 1.3-1.3 1.1-1.8l-2.4-1.2-1 1c-1.4-.5-2.8-1.8-3.4-3l.8-1.1L9.4 7z"/>'
};
const icon = key => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+paths[key]+'</svg>';
const tile = key => '<span class="icon-tile">'+icon(key)+'</span>';
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
for(const key of ['company','wordmark','descriptor','slogan']){
  $$('[data-'+key+']').forEach(el => el.textContent = key === 'descriptor' ? cfg[key].toUpperCase() : cfg[key]);
}
document.title = cfg.company + ' | ' + cfg.slogan;
$('.brand').ariaLabel = cfg.company + ' home';
const dialog = $('#modal');
const modalBody = $('#modal-body');
function showModal(html, photo = false){
  modalBody.innerHTML = html;
  dialog.classList.toggle('photo-dialog', photo);
  if(!dialog.open) dialog.showModal();
  $('.modal-close').focus({preventScroll:true});
}
$('.modal-close').onclick = () => dialog.close();
dialog.addEventListener('click',e => {
  if(e.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dialog.close();
});
const menu = $('#menu'), toggle = $('#menu-toggle');
function setMenu(open){
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  toggle.innerHTML=icon(open?'close':'menu');
}
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!menu.classList.contains('open') || e.composedPath().includes(toggle)) return;
  if(!menu.contains(e.target) || e.target.closest('#menu a')) setMenu(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}});
const slides = [
  ['hero','Red performance coupe in a dark automotive workshop'],
  ['workshop','A performance car in the workshop service bay'],
  ['technician','Technician inspecting an engine']
];
const slideControls=$('#slide-controls');
slides.forEach(([file,alt],i)=>{
  const btn=document.createElement('button');
  btn.type='button';btn.setAttribute('aria-label','Show image '+(i+1)+', '+alt);
  btn.setAttribute('aria-pressed',i===0);slideControls.append(btn);
  btn.onclick=()=>{const shot=$('#hero-shot');shot.src='assets/'+file+'.webp';shot.alt=alt;
    $$('#slide-controls button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#slide-num').textContent='0'+(i+1)};
});
const services=cfg.services, grid=$('#service-grid'), select=$('#service-select');
function showService(i){
 const s=services[i];
 showModal(tile(s.icon)+'<h2 id="modal-title">'+esc(s.full)+'</h2><p>'+esc(s.detail)+'</p><ul>'+s.items.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><button class="btn primary" id="choose-service">'+icon('calendar')+'Request this service</button>');
 $('#choose-service').onclick=()=>chooseService(i);
}
function chooseService(i){
 if(dialog.open)dialog.close();
 select.value=services[i].full;location.hash='booking';$('#booking').scrollIntoView();
 $('#booking-form input').focus({preventScroll:true});
}
services.forEach((s,i)=>{
 const btn=document.createElement('button');btn.className='service-card';btn.type='button';btn.hidden=i>=4;btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML=tile(s.icon)+'<span class="card-plus" aria-hidden="true">+</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.summary)+'</p>';
 btn.onclick=()=>showService(i);grid.append(btn);select.add(new Option(s.full,s.full));
});
$('#more-services').onclick=function(){
 const expanded=this.getAttribute('aria-expanded')!=='true';
 this.setAttribute('aria-expanded',expanded);
 this.innerHTML=(expanded?'Show fewer services':'View all '+services.length+' services')+' '+icon('grid');
 $$('.service-card').forEach((el,i)=>el.hidden=i>=4&&!expanded);
};
$('#journey').innerHTML=cfg.journey.map(([name,copy])=>'<li><h3>'+esc(name)+'</h3><p>'+esc(copy)+'</p></li>').join('');
function pickHotspot(i){
 const s=services[cfg.hotspots[i].service];
 $$('.spot').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#explorer-detail').innerHTML=tile(s.icon)+'<h3>'+esc(s.full)+'</h3><p>'+esc(s.summary)+'</p><button class="text-btn" id="explore-service">Explore this service '+icon('info')+'</button>';
 $('#explore-service').onclick=()=>showService(cfg.hotspots[i].service);
}
cfg.hotspots.forEach((h,i)=>{
 const b=document.createElement('button');b.className='spot';b.style.left=h.x+'%';b.style.top=h.y+'%';
 b.textContent='+';b.title=h.label;b.setAttribute('aria-label','Explore '+h.label);b.setAttribute('aria-controls','explorer-detail');
 b.onclick=()=>pickHotspot(i);$('#hotspots').append(b);
});pickHotspot(0);
function openPhoto(i){
 const g=cfg.gallery[i];
 showModal('<h2 id="modal-title">'+esc(g.name)+'</h2><img src="assets/'+g.file+'.webp" alt="'+esc(g.alt)+'"><div class="photo-nav"><button class="icon-btn" data-dir="-1" aria-label="Previous photograph">'+icon('left')+'</button><button class="icon-btn" data-dir="1" aria-label="Next photograph">'+icon('right')+'</button></div>',true);
 $$('.photo-nav button').forEach(btn=>btn.onclick=()=>{
   const delta=Number(btn.dataset.dir);
   openPhoto((i+delta+cfg.gallery.length)%cfg.gallery.length);
   $('.photo-nav [data-dir="'+delta+'"]').focus();
 });
}
cfg.gallery.forEach((g,i)=>{
 const b=document.createElement('button');b.setAttribute('aria-haspopup','dialog');
 b.innerHTML='<img loading="lazy" src="assets/'+g.file+'.webp" alt="'+esc(g.alt)+'"><span class="gallery-label">'+esc(g.name)+icon('expand')+'</span>';
 b.onclick=()=>openPhoto(i);$('#gallery').append(b);
});
$('#compare-range').oninput=function(){$('#comparison').style.setProperty('--split',this.value+'%');this.setAttribute('aria-valuetext',this.value+' percent of the before image visible')};
$('#why-grid').innerHTML=cfg.reasons.map(([key,t,d])=>'<section>'+icon(key)+'<h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></section>').join('');
let quoteIndex=0;
function setQuote(delta){
 quoteIndex=(quoteIndex+delta+cfg.quotes.length)%cfg.quotes.length;const [q,label]=cfg.quotes[quoteIndex];
 $('#quote-body').innerHTML='<blockquote>“'+esc(q)+'”</blockquote><p>'+esc(label)+' · Demo '+(quoteIndex+1)+' of '+cfg.quotes.length+'</p>';
}
setQuote(0);$('#quote-prev').onclick=()=>setQuote(-1);$('#quote-next').onclick=()=>setQuote(1);
const bookingDate=$('#booking-date'),form=$('#booking-form');
function updateMinDate(){
 const now=new Date();bookingDate.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
}
updateMinDate();bookingDate.addEventListener('focus',updateMinDate);
const phone=form.elements.phone;
function validatePhone(){
 const valid=/^[+\d ().-]+$/.test(phone.value)&&phone.value.replace(/\D/g,'').length>=6;
 phone.setCustomValidity(phone.value&&!valid?'Enter a phone number with at least six digits.':'');
}
phone.addEventListener('input',validatePhone);
form.onsubmit=e=>{
 e.preventDefault();updateMinDate();validatePhone();if(!form.reportValidity())return;
 const values=new FormData(form);
 const date=new Date(values.get('date')+'T12:00:00').toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
 const rows=[['Name',values.get('customer')],['Phone',values.get('phone')],['Vehicle',values.get('vehicle')],['Service',values.get('service')],['Preferred date',date]];
 if(values.get('notes').trim())rows.push(['Notes',values.get('notes')]);
 showModal(tile('calendar')+'<h2 id="modal-title">Request preview</h2><p>Your sample request is ready to review. These details stay on this page. No request has been sent and no appointment has been reserved.</p><dl>'+rows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><button class="btn outline" id="edit-request">Edit request</button>');
 $('#edit-request').onclick=()=>{dialog.close();form.elements.customer.focus({preventScroll:true})};
};
function contactURL(url){try{const u=new URL(url);return ['https:','tel:','mailto:'].includes(u.protocol)?u.href:''}catch{return ''}}
$('#contacts').innerHTML=cfg.contacts.map(c=>{const url=contactURL(c.url);return '<article><strong>'+esc(c.label)+'</strong><p>'+(url?'<a href="'+esc(url)+'">'+esc(c.value)+'</a>':esc(c.value))+'</p></article>'}).join('');
$('#whatsapp').onclick=()=>{
 const channel=cfg.contacts.find(c=>c.label==='WhatsApp');const url=contactURL(channel?.url);
 if(url){window.open(url,'_blank','noopener,noreferrer');return}
 showModal(tile('whatsapp')+'<h2 id="modal-title">WhatsApp contact</h2><p>This demo has a placeholder for the workshop’s WhatsApp number. You can try the appointment form with sample details.</p><button class="btn primary" id="try-booking">Try the appointment form</button>');
 $('#try-booking').onclick=()=>{dialog.close();location.hash='booking';form.elements.customer.focus({preventScroll:true})};
};
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ready');observer.unobserve(e.target)}}),{threshold:.1});
 $$('.section-top,.section-copy,.journey,.gallery,.quote-card').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 const active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$('#menu a').forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id))}}),{rootMargin:'-10% 0px -55% 0px'});
 $$('main>section').forEach(s=>active.observe(s));
}
