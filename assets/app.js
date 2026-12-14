/* MoneyMitra v1.1.0 */
const WA='919999999999'; // TODO: replace with the client's WhatsApp number (country code + number, no +)
const $=(s,r=document)=>r.querySelector(s);
const nav=$('nav ul');$('.burger').onclick=()=>{nav.classList.toggle('open')};
nav.addEventListener('click',e=>{if(e.target.closest('a'))nav.classList.remove('open')});
addEventListener('scroll',()=>$('header').classList.toggle('sc',scrollY>20),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.grid>.rv,.steps>.rv,.stats>.rv').forEach((el,i)=>el.style.setProperty('--d',(i%5)*.08+'s'));
const f=$('#inq');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
const t=`Hello MoneyMitra, I'd like to make an inquiry.%0AName: ${d.get('n')}%0APhone: ${d.get('p')}%0AInterested in: ${d.get('i')}%0AMessage: ${d.get('m')||'-'}`;
open(`https://wa.me/${WA}?text=${t}`,'_blank','noopener')};
const c=$('#sip');if(c){const u=()=>{const a=+$('#a').value||0,y=+$('#y').value||1,r=+$('#r').value/1200,n=y*12;
const v=r?a*((Math.pow(1+r,n)-1)/r)*(1+r):a*n;$('#o').textContent='₹ '+Math.round(v).toLocaleString('en-IN');
$('#iv').textContent='Invested: ₹ '+(a*n).toLocaleString('en-IN')};c.oninput=u;u()}
/* v1.1.0 effects */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bar=$('.bar'),hb=$('.hero-bg');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;
if(hb&&!calm&&scrollY<innerHeight)hb.style.translate=`0 ${scrollY*.2}px`},{passive:true});
/* count-up */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.c,s=el.dataset.s;
if(calm){el.textContent=n+s;return}const t0=performance.now(),D=1800;
(function f(t){const p=Math.min(1,(t-t0)/D),v=Math.round(n*(1-Math.pow(1-p,4)));el.textContent=v+(p<1?'':s);if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
document.querySelectorAll('[data-c]').forEach(el=>co.observe(el));
if(fine&&!calm){
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
if(!c.matches('form,.calc')){c.style.setProperty('--ry',(x-.5)*8+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg')}});
c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
document.querySelectorAll('.btn.gold').forEach(b=>{b.classList.add('mag');b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25-3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}
/* page transition */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||calm||a.target||e.metaKey||e.ctrlKey)return;const u=new URL(a.href,location);
if(u.origin===location.origin&&u.pathname!==location.pathname){e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,280)}});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('out')});
