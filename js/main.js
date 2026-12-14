const CONFIG={
  phone:'0531 730 69 47',            // change your phone number here
  email:'theabdoincagency@gmail.com',            // change your email here
  logo:'assets/logo/theabdoinc logo.jpg',
  socials:{Instagram:'https://www.instagram.com/theabdoinc.exe/?hl=tr',YouTube:'',Behance:'',Other:''}, // paste full URLs
  formEndpoint:'https://formsubmit.co/ajax/theabdoincagency@gmail.com'                       // e.g. a Formspree URL. Empty = opens the visitor's email app
};
(()=>{
const R=document.body.dataset.root||'',page=document.body.dataset.page,logo=R+encodeURI(CONFIG.logo);
const L=(h,t,k)=>`<a href="${R}${h}"${page===k?' aria-current="page"':''}>${t}</a>`;
const img=`<img src="${logo}" alt="" width="44" height="44" onerror="this.remove()">`;
document.getElementById('site-header').outerHTML=`<header class="hd" id="hd"><div class="wrap">
<a class="brand" href="${R}index.html" aria-label="THEABDOINC home">${img}<b>THEABDOINC</b></a>
<ul class="nav"><li>${L('index.html','HOME','home')}</li><li>${L('about.html','ABOUT','about')}</li>
<li>${L('portfolio.html','PORTFOLIO','portfolio')}<ul class="sub">${['photo','viewport','renders'].map(x=>`<li>${L('pages/'+x+'.html',x.toUpperCase(),x)}</li>`).join('')}</ul></li>
<li>${L('contact.html','CONTACT','contact')}</li></ul>
<button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div></header>
<nav class="mm" aria-label="Menu">${L('index.html','Home','home')}${L('about.html','About','about')}${L('portfolio.html','Portfolio','portfolio')}
${['photo','viewport','renders'].map(x=>`<a class="s" href="${R}pages/${x}.html">${x.toUpperCase()}</a>`).join('')}${L('contact.html','Contact','contact')}</nav>`;
const soc=Object.entries(CONFIG.socials).map(([k,v])=>v?`<li><a href="${v}" target="_blank" rel="noopener">${k}</a></li>`:'').join('');
document.getElementById('site-footer').outerHTML=`<footer class="ft"><div class="wrap"><h2>Let's create something different.</h2>
<ul>${L('about.html','About')}${L('portfolio.html','Portfolio')}${L('contact.html','Contact')}</ul><ul>${soc}</ul>
<small>THEABDOINC — DIGITAL ART. 3D VISUALIZATION. CINEMATIC PRODUCTION. © ${new Date().getFullYear()} Abdullah Lababidi</small></div></footer>`;
const hd=document.getElementById('hd'),b=document.querySelector('.burger');
const sc=()=>hd.classList.toggle('solid',scrollY>40);sc();addEventListener('scroll',sc,{passive:true});
const tog=o=>{document.body.classList.toggle('menu-open',o);document.body.classList.toggle('lock',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>tog(!document.body.classList.contains('menu-open'));
document.querySelectorAll('.mm a').forEach(a=>a.addEventListener('click',()=>tog(false)));
addEventListener('keydown',e=>e.key==='Escape'&&tog(false));
// loader
const ld=document.createElement('div');ld.id='loader';
const seen=sessionStorage.getItem('tai');
if(!seen){ld.innerHTML=`<div>${img}<i></i></div>`;document.body.prepend(ld)}
const go=()=>{document.body.classList.add('ready');sessionStorage.setItem('tai',1);setTimeout(()=>ld.remove(),1000)};
seen?go():setTimeout(go,1100);
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
window.observeReveal=el=>io.observe(el);document.querySelectorAll('.rv').forEach(observeReveal);
// page transition
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||a.origin!==location.origin||a.pathname===location.pathname)return;
e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location.href=a.href,280)});
addEventListener('pageshow',()=>document.body.classList.remove('leave'));
// cursor
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const c=document.createElement('div');c.className='cur';document.body.append(c);let x=0,y=0,cx=0,cy=0;
addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on')});
document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('.tile,.row,.btn,.filters button')));
(function t(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(t)})()}
// contact
document.querySelectorAll('[data-cfg]').forEach(el=>{const k=el.dataset.cfg;
if(k==='phone'||k==='email'){el.textContent=CONFIG[k];el.href=(k==='phone'?'tel:'+CONFIG.phone.replace(/\s/g,''):'mailto:'+CONFIG.email)}
else{const u=CONFIG.socials[k];if(u){el.href=u;el.target='_blank';el.rel='noopener'}else{el.removeAttribute('href');el.classList.add('off');el.title='Add this link in js/main.js'}}});
const f=document.getElementById('cf');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();let ok=true,first;
[...f.elements].forEach(el=>{if(!el.name)return;let m='';const v=el.value.trim();
if(!v)m='This field is required.';else if(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))m='Enter a valid email address.';
f.querySelector(`[data-err="${el.name}"]`).textContent=m;el.setAttribute('aria-invalid',!!m);if(m){ok=false;first=first||el}});
const st=document.getElementById('st');if(!ok){first.focus();st.textContent='Please fix the highlighted fields.';return}
const d=Object.fromEntries(new FormData(f));
if(CONFIG.formEndpoint){try{const r=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
if(!r.ok)throw 0;f.reset();st.textContent='Message sent. Thank you.'}catch{st.textContent='Sending failed. Please email '+CONFIG.email+' directly.'}}
else{location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent(d.type+' — '+d.name)}&body=${encodeURIComponent(d.message+'\n\n'+d.name+' ('+d.email+')')}`;st.textContent='Your email app should open with the message ready to send.'}});
})();
