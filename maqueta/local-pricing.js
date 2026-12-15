// Show each selected period's total; retain the existing draft monthly rates.
const periods=[...document.querySelectorAll('[data-period]')];
periods.forEach(button=>button.addEventListener('click',()=>{
 const yearly=button.dataset.period==='12';
 periods.forEach(item=>{const active=item===button;item.classList.toggle('on',active);item.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('[data-price]').forEach(price=>{
  const total=Number(yearly&&price.dataset.annual?price.dataset.annual:price.dataset.price)*(yearly?12:1);
  price.textContent=`$${total.toLocaleString('en-US')}`;
  price.dispatchEvent(new CustomEvent('jenny:price-change',{detail:{total}}));
  const was=price.parentElement.querySelector('[data-was]'),tag=price.parentElement.querySelector('[data-save]');
  if(was){const show=yearly&&price.dataset.annual;was.hidden=!show;tag.hidden=!show;was.textContent=`$${(Number(was.dataset.was)*12).toLocaleString('en-US')}`;}
 });
 document.querySelectorAll('[data-price-period]').forEach(label=>{label.textContent=yearly?' per seat / year':' per seat / month';});
}));
