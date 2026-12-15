// Local design interactions. No uploads, AI requests, emails, or bookings are sent.
const localMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if(!localMotion.matches&&'IntersectionObserver' in window){
 document.documentElement.classList.add('js-rv');
 const localReveals=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');localReveals.unobserve(entry.target);}}),{threshold:.04});
 document.querySelectorAll('.qh-copy>*,.ss-copy>*').forEach((el,index)=>{el.classList.add('rv');el.style.setProperty('--d',`${index%4*.09}s`);localReveals.observe(el);});
 document.querySelectorAll('.ss-visual').forEach(el=>{el.classList.add('rv-img');localReveals.observe(el);});
}
const localTabs=[...document.querySelectorAll('[data-local-tab]')];
const localCandidateMarkup=document.querySelector('.qh-lbody').innerHTML;
const tabContent={overview:['This search','Software developer · Miami','Brief received','Shortlist ready for your review'],pipeline:['Your pipeline','Search','4 profiles to review','You decide who to meet'],interviews:['Interviews','Prepare your conversations','Availability to verify','Choose the next step'],history:['Search history','Brief received','Shortlist prepared','Nothing sent yet']};
function localTab(tab){localTabs.forEach(el=>el.classList.toggle('on',el===tab));const name=tab.dataset.localTab,body=document.querySelector('.qh-lbody');if(name==='candidates'){body.innerHTML=localCandidateMarkup;return;}const c=tabContent[name];body.replaceChildren();const heading=document.createElement('div');heading.className='qh-listhead';const title=document.createElement('b');title.textContent=c[0];heading.append(title);body.append(heading);c.slice(1).forEach(text=>{const row=document.createElement('div');row.className='qh-line';row.textContent=text;body.append(row);});}
localTabs.forEach(tab=>{tab.setAttribute('role','button');tab.addEventListener('click',()=>localTab(tab));tab.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();localTab(tab);}});});
const askLaunch=document.querySelector('.ad-launch'),askPanel=document.querySelector('.ad-panel');
function toggleLocalAsk(open){askLaunch.setAttribute('aria-expanded',String(open));askPanel.classList.toggle('open',open);if(open)askPanel.querySelector('input[type=text]').focus();}
askLaunch.addEventListener('click',()=>toggleLocalAsk(askLaunch.getAttribute('aria-expanded')!=='true'));
askPanel.querySelector('.ad-x').addEventListener('click',()=>toggleLocalAsk(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape')toggleLocalAsk(false);});
function localReply(text){const p=document.createElement('p');p.className='ad-msg';p.textContent=text;askPanel.querySelector('.ad-log').append(p);}
askPanel.querySelector('.ad-form').addEventListener('submit',event=>{event.preventDefault();const input=event.target.querySelector('input');if(!input.value.trim())return;localReply(input.value.trim());localReply('This is the local design preview. Your message has not been sent.');input.value='';});
askPanel.querySelectorAll('[data-cv],[data-vac]').forEach(button=>button.addEventListener('click',()=>localReply('File uploads are available in the connected product. No files are uploaded from this local design preview.')));

const localDecisions=[...document.querySelectorAll('[data-local-decision]')];
localDecisions.forEach(button=>button.addEventListener('click',()=>{
 localDecisions.forEach(item=>{const selected=item===button;item.setAttribute('aria-pressed',String(selected));item.classList.toggle('on',selected);});
 document.querySelector('.ss-decision-status').textContent=`${button.dataset.localDecision} · local preview`;
}));
