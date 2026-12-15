// Match the reference page's billing toggle without changing its draft prices.
const periods=[...document.querySelectorAll('[data-period]')];
periods.forEach(button=>button.addEventListener('click',()=>{
 const yearly=button.dataset.period==='12';
 periods.forEach(item=>{const active=item===button;item.classList.toggle('on',active);item.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('[data-billed]').forEach(label=>{
  const annual=(Number(label.dataset.billed)*12).toLocaleString('en-US');
  label.textContent=yearly?`Billed yearly, $${annual} per seat`:'Billed monthly';
 });
}));
