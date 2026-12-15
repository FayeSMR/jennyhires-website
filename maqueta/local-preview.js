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
function localTab(tab){localTabs.forEach(el=>el.classList.toggle('on',el===tab));const name=tab.dataset.localTab,body=document.querySelector('.qh-lbody');if(name==='candidates'){body.innerHTML=localCandidateMarkup;bindLocalProfiles();return;}const c=tabContent[name];body.replaceChildren();const heading=document.createElement('div');heading.className='qh-listhead';const title=document.createElement('b');title.textContent=c[0];heading.append(title);body.append(heading);c.slice(1).forEach(text=>{const row=document.createElement('div');row.className='qh-line';row.textContent=text;body.append(row);});}
localTabs.forEach(tab=>{tab.setAttribute('role','button');tab.addEventListener('click',()=>{stopLocalTour();localTab(tab);});tab.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();stopLocalTour();localTab(tab);}});});

function selectLocalProfile(row){
 const name=row.querySelector('b').textContent;
 document.querySelectorAll('.qh-lbody .qh-row').forEach(item=>{const selected=item===row;item.classList.toggle('on',selected);item.classList.toggle('pick',selected);item.setAttribute('aria-pressed',String(selected));});
 const detail=document.querySelector('.qh-detail');
 detail.querySelector('.qh-who img').src=row.querySelector('img').src;
 detail.querySelector('.qh-who b').textContent=name;
 detail.querySelector('.qh-who small').textContent=row.querySelector('p').textContent;
 detail.querySelector('h3').textContent=`Why ${name} is on the shortlist`;
 detail.querySelector('.qh-sw p').textContent=name==='Marco'?'Frontend engineering with React and TypeScript, as in your brief.':'Frontend development and product teams, as in your brief.';
 detail.querySelector('.qh-draft p').textContent=`Hi ${name}, I wanted to follow up on the software development role we discussed. Would you be available for a conversation this week?`;
}
function bindLocalProfiles(){
 document.querySelectorAll('.qh-lbody .qh-row').forEach(row=>{
  row.setAttribute('role','button');row.tabIndex=0;row.setAttribute('aria-pressed',String(row.classList.contains('on')));
  row.addEventListener('click',()=>{stopLocalTour();selectLocalProfile(row);});
  row.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();stopLocalTour();selectLocalProfile(row);}});
 });
 const first=document.querySelector('.qh-lbody .qh-row');if(first)selectLocalProfile(first);
}
bindLocalProfiles();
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

// Guided cursor tour. Its actions only change this example workspace.
const tourStage=document.querySelector('.qh-stage');
const tourCursor=document.createElement('div');
tourCursor.className='qh-cursor';tourCursor.setAttribute('aria-hidden','true');
tourCursor.innerHTML='<svg viewBox="0 0 24 28" fill="none"><path d="M3 2L21 16L13 17L10 25L6 23L9 16L3 19V2Z" fill="#101a32" stroke="white" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const tourToggle=document.createElement('button');tourToggle.type='button';tourToggle.className='qh-tour-toggle';tourToggle.textContent='Pause preview';
tourStage.append(tourCursor,tourToggle);
let tourRevision=0,tourPlaying=true,tourVisible=false;
const tourWait=milliseconds=>new Promise(resolve=>setTimeout(resolve,milliseconds));
function stopLocalTour(){
 tourPlaying=false;tourRevision++;tourCursor.classList.remove('is-visible','click');tourToggle.textContent='Play preview';
 document.querySelector('.qh-actions-top').classList.remove('qh-glow');
}
async function runLocalTour(){
 const revision=++tourRevision;
 const active=()=>revision===tourRevision&&tourPlaying&&tourVisible&&!document.hidden&&!localMotion.matches;
 const steps=[
  ['[data-local-tab=overview]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='overview'))],
  ['[data-local-tab=candidates]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='candidates'))],
  ['.qh-lbody .qh-row:nth-child(3)',target=>selectLocalProfile(target)],
  ['.qh-lbody .qh-row:nth-child(2)',target=>selectLocalProfile(target)],
  ['.qh-actions-top',target=>{target.classList.remove('qh-glow');requestAnimationFrame(()=>{if(active())target.classList.add('qh-glow');});}],
  ['[data-local-tab=pipeline]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='pipeline'))],
  ['[data-local-tab=interviews]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='interviews'))],
  ['[data-local-tab=history]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='history'))],
  ['[data-local-tab=candidates]',()=>localTab(localTabs.find(tab=>tab.dataset.localTab==='candidates'))]
 ];
 await tourWait(1000);
 while(active()){
  for(const [selector,action] of steps){
   if(!active())return;
   const target=tourStage.querySelector(selector);if(!target)continue;
   const area=tourStage.getBoundingClientRect(),box=target.getBoundingClientRect();
   tourCursor.classList.remove('click');
   tourCursor.style.transform=`translate(${box.left-area.left+box.width*.55}px,${box.top-area.top+box.height*.55}px)`;
   tourCursor.classList.add('is-visible');
   await tourWait(950);if(!active())return;
   tourCursor.classList.add('click');action(target);
   await tourWait(selector==='.qh-actions-top'?1800:1300);
  }
  await tourWait(1200);
 }
}
tourToggle.addEventListener('click',()=>{if(tourPlaying){stopLocalTour();}else{tourPlaying=true;tourToggle.textContent='Pause preview';runLocalTour();}});
const tourObserver=new IntersectionObserver(entries=>{
 tourVisible=entries[0].isIntersecting;
 if(tourVisible&&tourPlaying)runLocalTour();else{tourRevision++;tourCursor.classList.remove('is-visible','click');}
},{threshold:.15});
tourObserver.observe(tourStage);
document.addEventListener('visibilitychange',()=>{tourRevision++;tourCursor.classList.remove('is-visible','click');if(!document.hidden&&tourVisible&&tourPlaying)runLocalTour();});
localMotion.addEventListener('change',()=>{if(localMotion.matches)stopLocalTour();else{tourPlaying=true;tourToggle.textContent='Pause preview';if(tourVisible)runLocalTour();}});
