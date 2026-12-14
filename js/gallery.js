(()=>{
const R=document.body.dataset.root||'',type=document.body.dataset.gallery,A=(d,f)=>R+'assets/'+d+'/'+encodeURI(f);
const PHOTOS=[['14514.png','Off-road','Cinematic off-road vehicle photography.'],['14515.png','Light and fog','Atmospheric landscape with dramatic light rays and fog.'],['16024.png','BMW front','Front-facing BMW visual against an urban architectural background.']];
const VIEWPORT=[['15089.mp4','Viewport recording 15089'],['15274.mp4','Viewport recording 15274']];
// [file, category, title]. Edit categories and titles freely.
const RENDERS=[
  ['1.mp4','Other','BMW'],
  ['3.mp4','Other','landscape x BMW'],
  ['4.mp4','Other'],
  ['14617.mp4','Other','e30 x cinematic'],
  ['15097.mp4','Other','viewport'],
  ['15204.mp4','Other','BMW race'],
  ['15325.mp4','Other','hyperealism x BMW'],
  ['15777.mp4','Other','viewport'],
  ['15843.mp4','Other','Bmw x sakura'],
  ['17815 (1).mp4','Other','collaboration with lyzootx3d'],
  ['24292.mp4','Other','Gta vı room design'],
  ['27826.mp4','Other','italia x Ferrari'],
  ['27942 (1).mp4','Other','BMW x realistic'],
  ['best94.mp4','Other','audi x realistic'],
  ['bmw00.mp4','Automotive'],
  ['bmw10.mp4','Automotive','best trio in hangar'],
  ['Comp 1_1.mp4','Other','Theabdoinc x jx.nisa'],
  ['Comp 1_2 (2).mp4','Other','Mafia clip'],
  ['Comp 1_3.mp4','Other','FORD X FARM'],
  ['Comp 1_5.mp4','Other','Bmw x realistic'],
  ['Comp 1_12.mp4','Other','g class x desert'],
  ['Comp 1_14.mp4','Other',''],
  ['finaş.mp4','Other','cinematic x horror style'],
  ['gkhkh.mp4','Other',''],
  ['m3bmw.mp4','Automotive'],
  ['new.mp4','Other'],
  ['thelastofus.mp4','Cinematic','hyperealism x thelastofus style'],
  ['trend77 - Kopya.mp4','Other',''],
  ['zblock.mp4','3D Art']
];
const items=type==='photo'?PHOTOS.map(([f,t,d])=>({k:'img',src:A('Photo',f),t,d,c:'Photo'})):
 type==='renders'?RENDERS.map(([f,c,t])=>({k:'vid',src:A('renders',f),t:t!==undefined?t:f.replace(/\.mp4$/,''),c})):[];
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button><figure></figure>';
document.body.append(lb);const fig=lb.querySelector('figure');let list=[],i=0,last;
function show(n){i=(n+list.length)%list.length;const it=list[i];fig.innerHTML='';
const m=document.createElement(it.k==='img'?'img':'video');m.src=it.src;
if(it.k==='img')m.alt=it.d||it.t;else{m.controls=true;m.autoplay=true;m.playsInline=true}
const c=document.createElement('figcaption');c.textContent=(it.t+(it.d?' — '+it.d:'')).toUpperCase();fig.append(m,c)}
function open(l,n){list=l;last=document.activeElement;show(n);lb.classList.add('open');document.body.classList.add('lock');lb.querySelector('.x').focus()}
function close(){lb.classList.remove('open');document.body.classList.remove('lock');fig.innerHTML='';last&&last.focus()}
lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>show(i-1);lb.querySelector('.nx').onclick=()=>show(i+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
const lazy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const v=e.target;v.preload='metadata';v.src=v.dataset.src+'#t=0.5';lazy.unobserve(v)}}),{rootMargin:'300px'});
const host=document.getElementById('gallery');
if(host&&items.length){
 const tiles=items.map((it,n)=>{const b=document.createElement('button');b.type='button';b.className='tile rv';b.dataset.cat=it.c;b.setAttribute('aria-label','Open '+(it.t||it.c));
  b.innerHTML=it.k==='img'?`<img loading="lazy" src="${it.src}" alt="${it.d}">`:`<video muted loop playsinline preload="none" data-src="${it.src}" aria-hidden="true"></video>`;
  b.insertAdjacentHTML('beforeend',`<div class="cap"><b>${it.t}</b><span>${it.c.toUpperCase()}</span></div>`);
  const v=b.querySelector('video');if(v){lazy.observe(v);if(matchMedia('(hover:hover)').matches){b.onmouseenter=()=>v.src&&v.play().catch(()=>{});b.onmouseleave=()=>{v.pause();v.currentTime=.5}}}
  b.onclick=()=>open(items,n);host.append(b);observeReveal(b);return b});
 const bar=document.getElementById('filters');
 const place=()=>tiles.filter(t=>!t.hidden).forEach((t,n)=>t.classList.toggle('w',type==='renders'&&n%5===0));place();
 if(bar){const cats=['All',...new Set(items.map(x=>x.c))];
  cats.forEach((c,n)=>{const b=document.createElement('button');b.textContent=c.toUpperCase();b.setAttribute('aria-pressed',n===0);
   b.onclick=()=>{bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));tiles.forEach(t=>t.hidden=c!=='All'&&t.dataset.cat!==c);place()};bar.append(b)})}
}
const vp=document.getElementById('vp');
if(vp)vp.innerHTML=VIEWPORT.map(([f,t])=>`<article class="rv"><video controls preload="none" playsinline src="${A('viewport',f)}#t=0.5"></video><h3>${t}</h3><p>Work-in-progress recording. The creative process, not a finished render.</p></article>`).join('');
document.querySelectorAll('#vp .rv').forEach(observeReveal);
document.addEventListener('play',e=>document.querySelectorAll('#vp video').forEach(v=>v!==e.target&&v.pause()),true);
})();
