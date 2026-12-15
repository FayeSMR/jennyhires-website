(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const prices=[...document.querySelectorAll('[data-price]')];
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
const num=t=>Number(t.replace(/[^0-9.]/g,''))||0;
const tween=(el,from,to,dur)=>{cancelAnimationFrame(el._raf);el._busy=true;const t0=performance.now();
 const tick=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)el._raf=requestAnimationFrame(tick);else{el._busy=false;el._val=to;el.classList.remove('pm-pop');void el.offsetWidth;el.classList.add('pm-pop')}};
 el._raf=requestAnimationFrame(tick)};
prices.forEach(el=>{el._val=num(el.textContent);
 new MutationObserver(()=>{if(el._busy)return;const to=num(el.textContent);if(to===el._val)return;const from=el._val;el.textContent=fmt(from);tween(el,from,to,650)}).observe(el,{childList:true,characterData:true,subtree:true})});
// Al entrar en pantalla, el precio sube desde 0 y las tarjetas escalan al aparecer
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('pm-in');const p=e.target.querySelector('[data-price]');if(p){const to=p._val;p.textContent=fmt(0);setTimeout(()=>tween(p,0,to,1100),250)}}),{threshold:.25});
document.querySelectorAll('.pr-card').forEach((c,i)=>{c.classList.add('pm');c.style.setProperty('--pd',i*120+'ms');io.observe(c)});
})();
