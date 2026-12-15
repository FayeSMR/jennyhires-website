// Show each selected period's total (month, quarter or year); retain the existing draft monthly rates.
const periods=[...document.querySelectorAll('[data-period]')];
const UNIT={1:'month',3:'quarter',12:'year'};
periods.forEach(button=>button.addEventListener('click',()=>{
 const n=Number(button.dataset.period),key=n===12?'annual':n===3?'quarter':'';
 periods.forEach(item=>{const active=item===button;item.classList.toggle('on',active);item.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('[data-price]').forEach(price=>{
  const discounted=key&&price.dataset[key];
  const total=Number(discounted?price.dataset[key]:price.dataset.price)*n;
  price.textContent=`$${total.toLocaleString('en-US')}`;
  price.dispatchEvent(new CustomEvent('jenny:price-change',{detail:{total}}));
  const was=price.parentElement.querySelector('[data-was]'),tag=price.parentElement.querySelector('[data-save]');
  if(was){was.hidden=tag.hidden=!discounted;was.textContent=`$${(Number(was.dataset.was)*n).toLocaleString('en-US')}`;tag.textContent=`Save ${key==='annual'?tag.dataset.save:tag.dataset.saveQ}%`;}
 });
 document.querySelectorAll('[data-price-period]').forEach(label=>{label.textContent=` per seat / ${UNIT[n]}`;});
}));
