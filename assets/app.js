/* MoneyMitra v1.0.0 */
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
