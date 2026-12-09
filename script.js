const bg=document.getElementById('bg');
['</>','{ }','#','( )','=>',';','<div>','CSS','JS','[ ]'].forEach((t,n)=>{const e=document.createElement('i');e.textContent=t;e.style.left=(n*37%92)+'%';e.style.top=(n*53%90)+'%';e.style.animationDelay=-n+'s';bg.append(e)});
const o=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');o.unobserve(x.target)}}));
document.querySelectorAll('details,h2,.bento').forEach(e=>o.observe(e));
const c=document.querySelector('.code');if(c){const s=c.dataset.text;let i=0;const t=setInterval(()=>{c.textContent=s.slice(0,++i);if(i>=s.length)clearInterval(t)},45)}