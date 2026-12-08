/* Gentle Family Dentistry — small, dependency-free interactions */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// mobile menu
const mob=$('.mob');const setM=o=>{mob.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';$('.burger').setAttribute('aria-expanded',o);(o?$('.mob button'):$('.burger')).focus()};
$('.burger')?.addEventListener('click',()=>setM(true));$('.mob button')?.addEventListener('click',()=>setM(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&mob?.classList.contains('open'))setM(false)});
// reveal
if(calm||!('IntersectionObserver'in window))$$('.rv').forEach(e=>e.classList.add('on'));
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});$$('.rv').forEach(e=>io.observe(e))}
// hero video pause
const hv=$('.hero video'),vt=$('.vt');if(hv){if(calm){hv.removeAttribute('autoplay');hv.pause()}const s=()=>{vt.textContent=hv.paused?'▶':'❚❚';vt.setAttribute('aria-label',hv.paused?'Play background video':'Pause background video')};vt.onclick=()=>hv.paused?hv.play():hv.pause();hv.onplay=hv.onpause=s;s()}
// opening hours — Arizona is UTC-7 all year
const now=new Date(Date.now()-7*36e5),d=now.getUTCDay(),h=now.getUTCHours()+now.getUTCMinutes()/60,H=[null,[8,17],[7,18],[7,18],[7,18],[7,17],[8,14]];
const f=x=>(x%12||12)+(x<12?' am':' pm'),open=H[d]&&h>=H[d][0]&&h<H[d][1];
let msg;if(open)msg='Open now until '+f(H[d][1]);else{let n=d,k=0;if(!(H[d]&&h<H[d][0])){do{n=(n+1)%7;k++}while(!H[n])}msg='Closed now. Opens '+(k===0?'today':k===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][n])+' at '+f(H[n][0])}
$$('[data-open]').forEach(e=>{e.textContent=msg;e.previousElementSibling?.classList.toggle('on',!!open)});$$(`[data-day="${d}"]`).forEach(e=>e.classList.add('now'));
// video player
const pl=$('#player');$$('.vid').forEach(b=>b.addEventListener('click',()=>{const box=$('div',pl);box.replaceChildren();if(b.dataset.vimeo){const i=document.createElement('iframe');i.src=`https://player.vimeo.com/video/${b.dataset.vimeo}&autoplay=1&title=0&byline=0`;i.allow='autoplay; fullscreen; picture-in-picture';i.allowFullscreen=true;i.title=b.getAttribute('aria-label');box.append(i)}else{const v=document.createElement('video');v.src=b.dataset.src;v.controls=v.autoplay=v.playsInline=true;box.append(v)}pl.showModal()}));
pl?.addEventListener('close',()=>$('div',pl).replaceChildren());
// lightbox
const lb=$('#lightbox'),shots=$$('[data-full]');let at=0;const show=i=>{at=(i+shots.length)%shots.length;const m=$('img',lb);m.src=shots[at].dataset.full;m.alt=$('img',shots[at])?.alt||''};
shots.forEach((b,i)=>b.addEventListener('click',()=>{show(i);lb.showModal()}));
$('.dlg-n.p')?.addEventListener('click',()=>show(at-1));$('.dlg-n.n')?.addEventListener('click',()=>show(at+1));
lb?.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
$$('dialog').forEach(g=>g.addEventListener('click',e=>{if(e.target===g||e.target.closest('.dlg-x'))g.close()}));
// appointment request: opens the visitor's own email app with the details filled in (no server needed)
$('[data-appt]')?.addEventListener('submit',e=>{e.preventDefault();const x=e.target,m=$('.msg',x);const v=new FormData(x);const body=[...v].filter(([,b])=>b).map(([a,b])=>a+': '+b).join('\n');location.href='mailto:info@gentlefamilydentistryaz.com?subject='+encodeURIComponent('Appointment request: '+v.get('Name'))+'&body='+encodeURIComponent(body);m.textContent='Your email app should now be open with the request filled in. Press send there to finish. If nothing opened, call 623-848-0100.'});
// blog filter
const grid=$('[data-posts]');if(grid){const cards=$$('.card',grid),q=$('#q'),btn=$('#morep'),none=$('#none');let t='',n=12;const run=()=>{const s=q.value.trim().toLowerCase();const hit=cards.filter(c=>(!t||c.dataset.t===t)&&(!s||c.textContent.toLowerCase().includes(s)));cards.forEach(c=>c.hidden=true);hit.slice(0,n).forEach(c=>c.hidden=false);btn.hidden=hit.length<=n;none.hidden=hit.length>0};q.oninput=()=>{n=12;run()};btn.onclick=()=>{n+=12;run()};$$('.chip').forEach(c=>c.onclick=()=>{t=c.dataset.t;n=12;$$('.chip').forEach(k=>k.setAttribute('aria-pressed',k===c));run()});run()}
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
})();
