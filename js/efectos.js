"use strict";
/* =========================================================
   EFECTOS: confeti, estrellas, toast
   ========================================================= */
function confetti(n){
  if(REDUCED) n=Math.min(n,20);
  const fx=$('#fx'), cols=['#FF5F9E','#FFD23F','#2E9BFF','#22B573','#7B5CFF','#FF9230'];
  for(let i=0;i<n;i++){
    const s=document.createElement('span'); s.className='confetti';
    s.style.left=Math.random()*100+'vw';
    s.style.background=cols[i%cols.length];
    s.style.animationDuration=(2.6+Math.random()*2.4)+'s';
    s.style.animationDelay=(Math.random()*1.2)+'s';
    if(i%3===0) s.style.borderRadius='50%';
    fx.appendChild(s);
    setTimeout(()=>s.remove(),6000);
  }
}
function burst(el){
  const r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
  const items=['⭐','✨','🌟','⭐','✨','🌟','⭐','✨'];
  items.forEach((ch,i)=>{
    const s=document.createElement('span'); s.className='burst'; s.textContent=ch;
    const a=i/items.length*Math.PI*2, d=90+Math.random()*40;
    s.style.left=cx+'px'; s.style.top=cy+'px';
    s.style.setProperty('--dx',Math.cos(a)*d+'px'); s.style.setProperty('--dy',Math.sin(a)*d+'px');
    document.body.appendChild(s); setTimeout(()=>s.remove(),1000);
  });
}
let toastTimer=null;
function toast(msg){
  let t=$('.toast'); if(t) t.remove();
  t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent=msg;
  document.body.appendChild(t); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.remove(),2600);
}
function restartAnim(el,cls){ el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

