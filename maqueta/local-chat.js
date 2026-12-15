// Shared local Ask Jenny preview. Messages and files are not sent.
const askLaunch=document.querySelector('.ad-launch'),askPanel=document.querySelector('.ad-panel');
function toggleLocalAsk(open){askLaunch.setAttribute('aria-expanded',String(open));askPanel.classList.toggle('open',open);if(open)askPanel.querySelector('input[type=text]').focus();}
askLaunch.addEventListener('click',()=>toggleLocalAsk(askLaunch.getAttribute('aria-expanded')!=='true'));
askPanel.querySelector('.ad-x').addEventListener('click',()=>toggleLocalAsk(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape')toggleLocalAsk(false);});
function localReply(text){const p=document.createElement('p');p.className='ad-msg';p.textContent=text;askPanel.querySelector('.ad-log').append(p);}
askPanel.querySelector('.ad-form').addEventListener('submit',event=>{event.preventDefault();const input=event.target.querySelector('input');if(!input.value.trim())return;localReply(input.value.trim());localReply('This is the local design preview. Your message has not been sent.');input.value='';});
askPanel.querySelectorAll('[data-cv],[data-vac]').forEach(button=>button.addEventListener('click',()=>localReply('File uploads are available in the connected product. No files are uploaded from this local design preview.')));
