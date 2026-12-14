// Interactive product walkthrough. Example data stays in this tab; no services are called.
const tour = document.querySelector('#product');
const tourBrief = document.querySelector('#tour-brief-input');
const tourTabs = [...document.querySelectorAll('.tour-tab')];
const tourProfiles = { emma: ['Emma', 'Software developer · Miami'], marco: ['Marco', 'Frontend engineer · Miami'], alex: ['Alex', 'Full-stack developer · Remote'] };
let activeTourStage = 'brief';
let tourProgrammaticFocus = false;
const tourCopy = {
  brief: { title: 'Your brief', jenny: 'Help with candidate discovery, business research and the details around each placement.', you: 'Bring your recruitment knowledge. Set the task and tell Jenny what matters.', outcome: 'Less time on tasks. More time for people.', detail: 'A new role, unanswered follow-ups, a growing to-do list. Start with the work you need to move forward.', status: 'Your brief sets the direction.' },
  candidates: { title: 'Candidates', jenny: 'Surface relevant experience and potential matches, including talent you might otherwise miss.', you: 'Review the background, assess suitability and decide who you want to meet.', outcome: 'A stronger starting point for your next shortlist.', detail: 'Explore experience instead of starting from a blank search. The decision about the right fit stays with you.', status: 'Example profiles are ready for your review.' },
  business: { title: 'Client opportunities', jenny: 'Help uncover potential business opportunities and prepare the research behind a conversation.', you: 'Apply your market knowledge, qualify the opportunity and build the client relationship.', outcome: 'Turn research into your next client conversation.', detail: 'Prepare the questions and context that help you start a useful conversation. Your relationships remain personal.', status: 'Open a conversation outline and make the notes your own.' },
  admin: { title: 'Everyday admin', jenny: 'Support follow-up preparation, candidate updates and the routine work around each hire.', you: 'Check the details, edit the draft and choose what to share. Nothing is sent for you here.', outcome: 'Make room in your day for candidates and clients.', detail: 'Keep the details moving while protecting time for interviews, feedback and the conversations behind a placement.', status: 'Review the tasks and edit the example follow-up.' },
  review: { title: 'Your review', jenny: 'Bring preparation, discovery and administration together to support your next step.', you: 'Bring your expertise, relationships and judgment. You choose who to meet and what happens next.', outcome: 'Built around the work of recruitment.', detail: 'Jenny supports the groundwork. People lead every hire, from the first conversation to the final decision.', status: 'Review your selection. The next decision is yours.' }
};
function selectTourStage(stage, focusPanel = false) {
  if (!tourCopy[stage]) stage = 'brief';
  activeTourStage = stage;
  const copy = tourCopy[stage];
  tourTabs.forEach(tab => {
    const selected = tab.dataset.tourStep === stage;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('.tour-panel').forEach(panel => { panel.hidden = panel.id !== `tour-panel-${stage}`; });
  document.querySelector('.tour-panels').scrollTop = 0;
  document.querySelector('#tour-breadcrumb').textContent = copy.title;
  document.querySelector('#tour-guide-jenny').textContent = copy.jenny;
  document.querySelector('#tour-guide-you').textContent = copy.you;
  document.querySelector('#tour-status').textContent = copy.status;
  if (focusPanel) document.querySelector(`#tour-panel-${stage}`).focus({ preventScroll: true });
}
function scrollToTour() {
  tour.scrollIntoView({ behavior: motionPreference.matches ? 'instant' : 'smooth', block: 'start' });
}
document.querySelectorAll('[data-tour-step]').forEach(control => control.addEventListener('click', event => {
  event.preventDefault();
  stopTourDemo(true);
  selectTourStage(control.dataset.tourStep, control.hasAttribute('data-focus-panel'));
  closeMenu(); closeDropdowns();
  if (!tour.contains(control)) scrollToTour();
}));
document.querySelectorAll('[data-get-started]').forEach(control => control.addEventListener('click', event => {
  event.preventDefault();
  stopTourDemo(); tourDemoUserPaused = false;
  selectTourStage('brief'); closeMenu(); closeDropdowns(); scrollToTour();
  document.querySelector('.tour-tablist').scrollTo({ left: 0, behavior: 'instant' });
  tourProgrammaticFocus = true;
  tourBrief.focus({ preventScroll: true });
  tourProgrammaticFocus = false;
  startTourDemo();
}));
const compactTour = window.matchMedia('(max-width: 700px)');
function setTourOrientation() { document.querySelector('.tour-tablist').setAttribute('aria-orientation', compactTour.matches ? 'horizontal' : 'vertical'); }
setTourOrientation(); compactTour.addEventListener('change', setTourOrientation);
document.querySelector('.tour-tablist').addEventListener('keydown', event => {
  const current = tourTabs.indexOf(document.activeElement);
  if (current < 0) return;
  let index;
  if (['ArrowDown', 'ArrowRight'].includes(event.key)) index = (current + 1) % tourTabs.length;
  else if (['ArrowUp', 'ArrowLeft'].includes(event.key)) index = (current - 1 + tourTabs.length) % tourTabs.length;
  else if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = tourTabs.length - 1;
  else return;
  event.preventDefault(); selectTourStage(tourTabs[index].dataset.tourStep); tourTabs[index].focus({ preventScroll: true });
  if (compactTour.matches) tourTabs[index].scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
});
function updateTourBrief() {
  document.querySelectorAll('.tour-current-brief').forEach(element => { element.textContent = tourBrief.value.trim() || 'Add your recruitment brief to begin.'; });
}
tourBrief.addEventListener('input', () => { updateTourBrief(); document.querySelector('#tour-brief-error').hidden = true; });
document.querySelector('#tour-brief-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!tourBrief.value.trim()) {
    const error = document.querySelector('#tour-brief-error'); error.textContent = 'Add a role or a few words to begin.'; error.hidden = false; tourBrief.focus({ preventScroll: true }); return;
  }
  updateTourBrief(); selectTourStage('candidates', true);
});
function updateProfileSelection() {
  const selected = [...document.querySelectorAll('[data-candidate]:checked')].map(input => input.dataset.candidate);
  document.querySelectorAll('[data-candidate]').forEach(input => {
    input.closest('.tour-candidate').classList.toggle('is-selected', input.checked);
    input.nextElementSibling.textContent = input.checked ? 'Added' : 'Add to review';
  });
  document.querySelector('#tour-selection-count').textContent = selected.length ? `${selected.length} profile${selected.length === 1 ? '' : 's'} selected` : 'No profiles selected';
  const list = document.querySelector('#tour-review-profiles'); list.replaceChildren();
  if (!selected.length) { const note = document.createElement('p'); note.textContent = 'No profiles selected yet. Explore Candidates to build your example review list.'; note.className = 'tour-empty-state'; list.append(note); }
  selected.forEach(key => {
    const profile = document.createElement('div'); profile.className = 'tour-review-person';
    const name = document.createElement('strong'); name.textContent = tourProfiles[key][0];
    const role = document.createElement('span'); role.textContent = tourProfiles[key][1];
    profile.append(name, role); list.append(profile);
  });
}
document.querySelectorAll('[data-candidate]').forEach(input => input.addEventListener('change', updateProfileSelection));
document.querySelectorAll('.tour-task input').forEach(input => input.addEventListener('change', () => {
  const task = input.closest('.tour-task'); task.classList.toggle('is-done', input.checked);
  task.querySelector('small').textContent = input.checked ? 'Reviewed' : 'To review';
  document.querySelector('#tour-status').textContent = input.checked ? 'Marked as reviewed by you. Changes stay in this preview.' : 'Returned to your review list.';
}));
document.querySelector('#tour-followup').addEventListener('input', () => { document.querySelector('#tour-status').textContent = 'Your draft is edited in this preview. Nothing has been sent.'; });
document.querySelectorAll('.tour-review-checks input').forEach(input => input.addEventListener('change', () => {
  const done = [...document.querySelectorAll('.tour-review-checks input')].every(item => item.checked);
  document.querySelector('#tour-status').textContent = done ? 'Your review checklist is complete. You choose the next conversation.' : 'Your review is in progress.';
}));
document.querySelectorAll('a[href="#client-access"]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault(); selectTourStage('brief'); scrollToTour();
  document.querySelector('#tour-status').textContent = 'This is a local product preview. Your Jenny account is not connected here.';
}));
const tourHashRoutes = { '#capabilities': 'brief', '#approach': 'brief', '#candidate-search': 'candidates', '#talent-discovery': 'candidates', '#business-development': 'business', '#administration': 'admin' };
function followTourHash() {
  const stage = tourHashRoutes[location.hash];
  if (!stage) return;
  selectTourStage(stage);
  requestAnimationFrame(() => tour.scrollIntoView({ behavior: 'instant', block: 'start' }));
}
updateTourBrief(); updateProfileSelection(); selectTourStage('brief');
window.addEventListener('hashchange', followTourHash); followTourHash();
const testimonialCards = [...document.querySelectorAll('.testimonial-card')];
testimonialCards.forEach(card => card.addEventListener('pointerup', event => {
  if (event.pointerType !== 'touch') return;
  const activate = !card.classList.contains('is-active');
  testimonialCards.forEach(item => item.classList.remove('is-active'));
  if (activate) card.classList.add('is-active');
}));

// An animated cursor demonstrates only local example actions. Real input pauses it.
const tourDemoWindow = document.querySelector('.tour-window');
const tourDemoCursor = document.querySelector('.tour-demo-cursor');
const tourDemoToggle = document.querySelector('#tour-demo-toggle');
let tourDemoController = null;
let tourDemoVisible = false;
let tourDemoUserPaused = false;
function updateTourDemoControl() {
  const playing = !!tourDemoController;
  tourDemoToggle.hidden = compactTour.matches;
  tourDemoToggle.disabled = motionPreference.matches;
  tourDemoToggle.setAttribute('aria-pressed', String(playing));
  tourDemoToggle.setAttribute('aria-label', playing ? 'Pause animated preview' : 'Play animated preview');
  tourDemoToggle.querySelector('.tour-demo-toggle-label').textContent = playing ? 'Pause preview' : 'Play preview';
  tourDemoToggle.querySelector('.tour-demo-toggle-icon').textContent = playing ? 'Ⅱ' : '▷';
}
function stopTourDemo(userPaused = false) {
  if (userPaused) tourDemoUserPaused = true;
  const controller = tourDemoController; tourDemoController = null;
  controller?.abort();
  tourDemoCursor.hidden = true;
  tourDemoCursor.classList.remove('is-tapping');
  document.querySelector('#tour-status').setAttribute('aria-live', 'polite');
  updateTourDemoControl();
}
function demoWait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) { reject(new DOMException('Preview stopped', 'AbortError')); return; }
    const timer = setTimeout(() => { signal.removeEventListener('abort', cancel); resolve(); }, ms);
    function cancel() { clearTimeout(timer); reject(new DOMException('Preview stopped', 'AbortError')); }
    signal.addEventListener('abort', cancel, { once: true });
  });
}
async function demoTap(selector, action, signal) {
  if (signal.aborted) throw new DOMException('Preview stopped', 'AbortError');
  const target = tourDemoWindow.querySelector(selector);
  if (!target || !target.getClientRects().length) return;
  const panel = document.querySelector('.tour-panels');
  if (panel.contains(target)) {
    const bounds = panel.getBoundingClientRect();
    const item = target.getBoundingClientRect();
    if (item.bottom > bounds.bottom - 12) panel.scrollTop += item.bottom - bounds.bottom + 18;
    else if (item.top < bounds.top + 10) panel.scrollTop -= bounds.top - item.top + 15;
  }
  const box = tourDemoWindow.getBoundingClientRect();
  const item = target.getBoundingClientRect();
  tourDemoCursor.hidden = false;
  tourDemoCursor.style.left = `${Math.max(12, Math.min(box.width - 26, item.left - box.left + item.width * .55))}px`;
  tourDemoCursor.style.top = `${Math.max(12, Math.min(box.height - 30, item.top - box.top + item.height * .5))}px`;
  await demoWait(650, signal);
  tourDemoCursor.classList.add('is-tapping');
  await demoWait(140, signal);
  action?.(target);
  await demoWait(250, signal);
  tourDemoCursor.classList.remove('is-tapping');
}
async function runTourDemo(signal) {
  document.querySelector('#tour-status').setAttribute('aria-live', 'off');
  await demoWait(1000, signal);
  while (!signal.aborted) {
    selectTourStage('brief');
    await demoTap('#tour-brief-input', null, signal);
    await demoWait(700, signal);
    await demoTap('#tour-brief-form button', () => selectTourStage('candidates'), signal);
    await demoWait(1400, signal);
    await demoTap('.tour-candidate details summary', target => { target.parentElement.open = true; }, signal);
    await demoWait(1600, signal);
    await demoTap('[data-candidate="emma"]', target => { target.checked = true; updateProfileSelection(); }, signal);
    await demoWait(700, signal);
    await demoTap('#tour-panel-candidates [data-tour-step="review"]', () => selectTourStage('review'), signal);
    await demoWait(2200, signal);
    await demoTap('#tour-tab-business', () => selectTourStage('business'), signal);
    await demoWait(1000, signal);
    await demoTap('.tour-opportunity summary', target => { target.parentElement.open = true; }, signal);
    await demoWait(1800, signal);
    await demoTap('#tour-tab-admin', () => selectTourStage('admin'), signal);
    await demoWait(1200, signal);
    await demoTap('.tour-task input', target => { target.checked = true; target.dispatchEvent(new Event('change', { bubbles: true })); }, signal);
    await demoWait(1200, signal);
    await demoTap('#tour-tab-review', () => selectTourStage('review'), signal);
    await demoWait(2600, signal);
  }
}
function startTourDemo() {
  if (tourDemoController || tourDemoUserPaused || !tourDemoVisible || compactTour.matches || motionPreference.matches || document.hidden) return;
  const controller = new AbortController(); tourDemoController = controller; updateTourDemoControl();
  runTourDemo(controller.signal).catch(error => {
    if (error.name !== 'AbortError') { console.error('Product preview stopped:', error); stopTourDemo(); }
  }).finally(() => {
    if (tourDemoController === controller) { tourDemoController = null; tourDemoCursor.hidden = true; updateTourDemoControl(); }
  });
}
tourDemoToggle.addEventListener('click', () => {
  if (tourDemoController) stopTourDemo(true);
  else { tourDemoUserPaused = false; startTourDemo(); }
});
function pauseForTourInput(event) {
  if (tourProgrammaticFocus || event.target.closest('#tour-demo-toggle')) return;
  stopTourDemo(true);
}
tourDemoWindow.addEventListener('pointerdown', pauseForTourInput, true);
tourDemoWindow.addEventListener('keydown', pauseForTourInput, true);
tourDemoWindow.addEventListener('focusin', pauseForTourInput);
tourDemoWindow.addEventListener('wheel', event => {
  // Page scrolling into the preview must not disable playback.
  const scroller = event.target.closest('.tour-panels, .tour-guide');
  if (scroller && scroller.scrollHeight > scroller.clientHeight + 1) pauseForTourInput(event);
}, { passive: true });
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    tourDemoVisible = entries[0].isIntersecting;
    if (tourDemoVisible) startTourDemo(); else stopTourDemo();
  }, { threshold: 0 }).observe(tourDemoWindow);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopTourDemo(); else startTourDemo(); });
motionPreference.addEventListener('change', () => { stopTourDemo(); if (!motionPreference.matches) startTourDemo(); });
compactTour.addEventListener('change', () => { stopTourDemo(); if (!compactTour.matches) startTourDemo(); });
updateTourDemoControl();

// White playback controls enhance the native player, which remains the fallback.
const launchVideo = document.querySelector('#jenny-launch-video');
if (launchVideo) {
  const frame = launchVideo.closest('.launch-video-frame');
  const controls = frame.querySelector('.launch-video-controls');
  const play = frame.querySelector('[data-video-play]');
  const sound = frame.querySelector('[data-video-sound]');
  const progress = frame.querySelector('#launch-video-progress');
  const clock = frame.querySelector('[data-video-time]');
  const fullscreen = frame.querySelector('[data-video-fullscreen]');
  const status = frame.querySelector('.launch-video-error');
  const timeLabel = value => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
  function updateLaunchPlayer() {
    const duration = Number.isFinite(launchVideo.duration) ? launchVideo.duration : 35;
    progress.max = duration;
    progress.value = launchVideo.currentTime;
    progress.setAttribute('aria-valuetext', `${timeLabel(launchVideo.currentTime)} of ${timeLabel(duration)}`);
    clock.textContent = `${timeLabel(launchVideo.currentTime)} / ${timeLabel(duration)}`;
    play.setAttribute('aria-label', launchVideo.paused ? 'Play video' : 'Pause video');
    play.querySelector('span').textContent = launchVideo.paused ? '▶' : 'Ⅱ';
    sound.textContent = launchVideo.muted ? 'Sound off' : 'Sound on';
    sound.setAttribute('aria-label', launchVideo.muted ? 'Unmute video' : 'Mute video');
  }
  play.addEventListener('click', async () => {
    status.hidden = true;
    if (!launchVideo.paused) { launchVideo.pause(); return; }
    try { await launchVideo.play(); }
    catch { status.textContent = 'The video could not start. Please try again.'; status.hidden = false; }
  });
  progress.addEventListener('input', () => { launchVideo.currentTime = Number(progress.value); });
  sound.addEventListener('click', () => { launchVideo.muted = !launchVideo.muted; });
  fullscreen.hidden = !frame.requestFullscreen && !launchVideo.webkitEnterFullscreen;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
      else launchVideo.webkitEnterFullscreen?.();
    } catch { /* Playback remains available inline. */ }
  });
  document.addEventListener('fullscreenchange', () => fullscreen.setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen'));
  ['loadedmetadata', 'timeupdate', 'play', 'pause', 'ended', 'volumechange'].forEach(event => launchVideo.addEventListener(event, updateLaunchPlayer));
  controls.hidden = false;
  launchVideo.controls = false;
  updateLaunchPlayer();
}
