const form = document.querySelector('#contact-form');
const enquiryDialog = document.querySelector('#demo-enquiry');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function setEnquiryHeading(text) {
  const heading = document.querySelector('#enquiry-title');
  heading.textContent = text;
  heading.setAttribute('aria-label', text);
}
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
let audience = 'agencies';

function setAudience(next) {
  if (['agencies', 'employers', 'jobseekers'].includes(next)) audience = next;
}

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  mobileNav.hidden = true;
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !expanded;
});
document.querySelectorAll('[data-audience-link]').forEach(link => link.addEventListener('click', () => setAudience(link.dataset.audienceLink)));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); }
});
window.matchMedia('(min-width: 1101px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

function alignDropdownList(panel) {
  const trigger = document.querySelector('.nav-trigger');
  const text = document.createRange();
  text.selectNodeContents(trigger);
  const labelLeft = text.getBoundingClientRect().left;
  const border = parseFloat(getComputedStyle(panel).borderLeftWidth) || 0;
  panel.style.setProperty('--menu-list-inset', `${Math.max(0, labelLeft - panel.getBoundingClientRect().left - border)}px`);
}
window.addEventListener('resize', () => requestAnimationFrame(() => {
  document.querySelectorAll('.nav-panel:not([hidden])').forEach(alignDropdownList);
}));
const navItems = [...document.querySelectorAll('.nav-item')];
const navDropdowns = new Map();
function closeDropdowns(except, immediate = false) {
  navItems.forEach(item => {
    if (item !== except) navDropdowns.get(item)?.close(immediate);
  });
}
navItems.forEach(item => {
  const trigger = item.querySelector('.nav-trigger');
  const panel = item.querySelector('.nav-panel');
  const collapsed = { clipPath: 'inset(0 0 100% 0 round 0 0 18px 18px)', transform: 'translateY(-4px)' };
  const expanded = { clipPath: 'inset(0 0 0% 0 round 0 0 18px 18px)', transform: 'translateY(0px)' };
  let openedByHover = false;
  let animation = null;
  let leaveTimer = null;
  let contentAnimations = [];
  let revision = 0;
  panel.inert = true;
  panel.setAttribute('aria-hidden', 'true');
  function currentFrame() {
    const style = getComputedStyle(panel);
    return { clipPath: style.clipPath === 'none' ? expanded.clipPath : style.clipPath, transform: style.transform === 'none' ? expanded.transform : style.transform };
  }
  function animate(frames, duration, finish) {
    const request = ++revision;
    animation?.cancel();
    animation = null;
    if (motionPreference.matches || !window.matchMedia('(min-width: 1101px)').matches) { finish(); return; }
    animation = panel.animate(frames, { duration, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
    animation.finished.then(() => {
      if (request !== revision) return;
      animation.cancel(); animation = null; finish();
    }).catch(() => {});
  }
  function open(fromHover = false) {
    clearTimeout(leaveTimer);
    if (trigger.getAttribute('aria-expanded') === 'true') { openedByHover = fromHover; return; }
    const switching = navItems.some(other => other !== item && other.querySelector('.nav-trigger').getAttribute('aria-expanded') === 'true');
    const from = panel.hidden ? (switching ? expanded : collapsed) : currentFrame();
    closeDropdowns(item, true);
    panel.hidden = false; panel.inert = false; panel.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true'); openedByHover = fromHover;
    alignDropdownList(panel);
    animate([from, expanded], switching ? 200 : 520, () => {});
    contentAnimations.forEach(a => a.cancel());
    contentAnimations = [];
    if (switching && !motionPreference.matches) {
      contentAnimations = [...panel.querySelectorAll('.mega-column')].map(column => column.animate(
        [{ opacity: 0, transform: 'translateY(-3px)' }, { opacity: 1, transform: 'translateY(0px)' }],
        { duration: 200, easing: 'cubic-bezier(.4,0,.2,1)' }
      ));
    }
  }
  function close(immediate = false) {
    clearTimeout(leaveTimer);
    contentAnimations.forEach(a => a.cancel());
    contentAnimations = [];
    const wasOpen = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', 'false'); openedByHover = false;
    panel.inert = true; panel.setAttribute('aria-hidden', 'true');
    if (immediate || panel.hidden) {
      revision++; animation?.cancel(); animation = null; panel.hidden = true; return;
    }
    if (!wasOpen) return;
    animate([currentFrame(), collapsed], 360, () => { panel.hidden = true; });
  }
  navDropdowns.set(item, { close });
  item.addEventListener('pointerenter', event => {
    clearTimeout(leaveTimer);
    if (event.pointerType !== 'touch' && trigger.getAttribute('aria-expanded') !== 'true') open(true);
  });
  item.addEventListener('pointerleave', () => {
    if (openedByHover && !item.contains(document.activeElement)) {
      leaveTimer = setTimeout(() => { if (!item.matches(':hover') && !item.contains(document.activeElement)) close(); }, 140);
    }
  });
  trigger.addEventListener('click', () => { if (trigger.getAttribute('aria-expanded') !== 'true' || openedByHover) open(); else close(); });
  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); open(); panel.querySelector('a').focus({ preventScroll: true }); }
  });
  item.addEventListener('focusout', event => { if (!item.contains(event.relatedTarget)) close(); });
  item.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); trigger.focus({ preventScroll: true }); } });
  panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
});
document.addEventListener('click', event => { if (!event.target.closest('.nav-item')) closeDropdowns(); });
window.matchMedia('(max-width: 1100px)').addEventListener('change', () => closeDropdowns(undefined, true));
motionPreference.addEventListener('change', () => closeDropdowns(undefined, true));

const motionButton = document.querySelector('.logo-motion-toggle');
motionButton.addEventListener('click', () => {
  const paused = motionButton.getAttribute('aria-pressed') !== 'true';
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.textContent = paused ? 'Resume animation' : 'Pause animation';
  document.querySelector('.logo-marquee').classList.toggle('is-paused', paused);
});

document.querySelector('.offer-dismiss').addEventListener('click', () => {
  document.querySelector('#offer-banner').hidden = true;
  document.querySelector('.header .wordmark').focus({ preventScroll: true });
});

document.querySelectorAll('[data-contact]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  if (link.dataset.contactAudience) setAudience(link.dataset.contactAudience);
  closeMenu();
  closeDropdowns();
  setEnquiryHeading('Book a demo.');
  form.elements.intent.value = audience;
  if (link.dataset.contactAudience === 'jobseekers') {
    setEnquiryHeading('Ask about JennyHires.');
  }
  if (link.hasAttribute('data-offer')) {
    setEnquiryHeading('Claim your free month.');
  }
  if (link.hasAttribute('data-book-demo')) {
    setEnquiryHeading('Book a demo.');
  }
  if (link.dataset.capability) {
    setEnquiryHeading('Book a demo.');
  }
  if (link.hasAttribute('data-pricing')) {
    setEnquiryHeading('Find the right plan for your team.');
  }
  document.querySelector('#enquiry-preview').hidden = true;
  document.querySelector('#form-error').hidden = true;
  if (!enquiryDialog.open) enquiryDialog.showModal();
  enquiryDialog.scrollTop = 0;
}));

form.addEventListener('submit', event => {
  event.preventDefault();
  const error = document.querySelector('#form-error');
  error.hidden = true;
  if (!form.checkValidity()) {
    error.textContent = 'Enter your name and a valid email address.';
    error.hidden = false;
    form.querySelector(':invalid')?.focus({ preventScroll: true });
    return;
  }
  const fields = new FormData(form);
  const intents = { agencies: 'Recruitment agency', employers: 'Employer', jobseekers: 'Jobseeker' };
  document.querySelector('#enquiry-summary').textContent = `${fields.get('name')}\n${fields.get('email')}\n${fields.get('company') || 'No company provided'}\n${intents[fields.get('intent')]}`;
  document.querySelector('#enquiry-preview').hidden = false;
});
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
document.querySelector('#enquiry-close').addEventListener('click', () => enquiryDialog.close());
let enquiryBackdropPress = false;
function outsideEnquiry(event) {
  const bounds = enquiryDialog.getBoundingClientRect();
  return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
}
enquiryDialog.addEventListener('pointerdown', event => { enquiryBackdropPress = event.target === enquiryDialog && outsideEnquiry(event); });
enquiryDialog.addEventListener('click', event => {
  if (enquiryBackdropPress && event.target === enquiryDialog && outsideEnquiry(event)) enquiryDialog.close();
  enquiryBackdropPress = false;
});
const tourHashRoutes = { '#capabilities': 'brief', '#approach': 'brief', '#candidate-search': 'candidates', '#talent-discovery': 'candidates', '#business-development': 'business', '#administration': 'admin' };
function followTourHash() {
  const stage = tourHashRoutes[location.hash];
  if (!stage) return;
  selectTourStage(stage);
  requestAnimationFrame(() => tour.scrollIntoView({ behavior: 'instant', block: 'start' }));
}
updateTourBrief(); updateProfileSelection(); selectTourStage('brief');
window.addEventListener('hashchange', followTourHash); followTourHash();
document.querySelector('#year').textContent = new Date().getFullYear();

const newsletterForm = document.querySelector('#newsletter-form');
newsletterForm.addEventListener('submit', event => {
  event.preventDefault();
  const status = document.querySelector('#footer-status');
  status.hidden = false;
  status.textContent = newsletterForm.checkValidity()
    ? 'Local preview — your email has not been sent or saved.'
    : 'Enter a valid email address.';
  if (!newsletterForm.checkValidity()) newsletterForm.elements.email.focus({ preventScroll: true });
});
const footerInfo = document.querySelector('#footer-info');
const footerMessages = {
  disclaimer: 'This is a local website mockup. Contact JennyHires to discuss the product and terms.',
  privacy: 'This local mockup does not send or store form entries. A production privacy policy will be added before launch.',
  cookies: 'This mockup does not use analytics or tracking cookies.',
  legal: 'Legal information will be added before the website launches.',
  whistleblower: 'A whistleblower policy has not been provided for this mockup.',
  disclosures: 'The logos in this mockup are visual references, not verified JennyHires clients.',
  licenses: 'Company names and logos belong to their respective owners. They are included as visual references in this local mockup.'
};
document.querySelectorAll('[data-footer-info]').forEach(button => button.addEventListener('click', () => {
  footerInfo.hidden = false;
  footerInfo.textContent = footerMessages[button.dataset.footerInfo];
}));
document.querySelectorAll('[data-social]').forEach(button => button.addEventListener('click', () => {
  const status = document.querySelector('#footer-status');
  status.hidden = false;
  status.textContent = `JennyHires’ ${button.dataset.social} profile hasn’t been connected to this mockup.`;
}));

// Solid sticky navigation and simultaneous reveals of complete content blocks.
const siteHeader = document.querySelector('.header');
const heroVisual = document.querySelector('.hero-visual');
const heroPhoto = heroVisual.querySelector('.team-image');
let scrollEffectFrame = 0;

function updateScrollEffects() {
  scrollEffectFrame = 0;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 8 && siteHeader.getBoundingClientRect().top <= 1);
  if (motionPreference.matches) return;

  const heroBounds = heroVisual.getBoundingClientRect();
  if (heroBounds.bottom > 0 && heroBounds.top < window.innerHeight) {
    const shift = Math.max(-12, Math.min(12, (window.innerHeight * .45 - heroBounds.top) * .035));
    heroPhoto.style.setProperty('--hero-shift', `${shift.toFixed(2)}px`);
  }


}
function queueScrollEffects() {
  if (!scrollEffectFrame) scrollEffectFrame = requestAnimationFrame(updateScrollEffects);
}
window.addEventListener('scroll', queueScrollEffects, { passive: true });
window.addEventListener('resize', queueScrollEffects, { passive: true });
document.querySelector('.offer-dismiss').addEventListener('click', queueScrollEffects);
updateScrollEffects();

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  // Animate complete headings and information groups together, with no word or column staggering.
  const revealTargets = [...document.querySelectorAll('.hero h1, .hero-description, .hero-actions, .hero-visual, .tour-before-after, .product-tour, .audience-heading-row, .audience-grid, .about, .testimonials, .closing-intro, .footer-top')];
  revealTargets.forEach(target => target.classList.add('motion-reveal'));
  function reveal(target) {
    target.classList.add('is-revealed');
    target.querySelectorAll('.audience-card, .step').forEach(child => child.classList.add('is-revealed'));
  }
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .05, rootMargin: '0px 0px -3% 0px' });
  revealTargets.forEach(target => {
    revealObserver.observe(target);
    target.addEventListener('focusin', () => { reveal(target); revealObserver.unobserve(target); });
  });
  document.documentElement.classList.add('motion-ready');
}

motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) {
    document.documentElement.classList.remove('motion-ready');
    heroPhoto.style.removeProperty('--hero-shift');
  }
  queueScrollEffects();
});

// Touch selects the same highlight that a mouse hover or keyboard focus reveals.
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


// Fast crossfade with the same photo position; no carousel movement.
const comparisonButtons = [...document.querySelectorAll('[data-comparison]')];
const comparisonSlides = [...document.querySelectorAll('.reference-comparison-card')];
function showComparison(index) {
  comparisonButtons.forEach((button, item) => button.setAttribute('aria-pressed', String(item === index)));
  comparisonSlides.forEach((slide, item) => {
    const active = item === index;
    slide.classList.toggle('is-active', active);
    slide.inert = !active;
    slide.setAttribute('aria-hidden', String(!active));
  });
}
comparisonButtons.forEach((button, index) => {
  button.addEventListener('click', () => showComparison(index));
  button.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'ArrowLeft' || event.key === 'Home' ? 0 : 1;
    comparisonButtons[next].focus(); showComparison(next);
  });
});

// Opt-in width studies for the menu design review.
const menuPreview = new URLSearchParams(location.search).get('menu-preview');
if (['compact', 'balanced', 'wide'].includes(menuPreview)) {
  const previewHeader = document.querySelector('.header');
  previewHeader.dataset.menuPreview = menuPreview;
  function alignMenuPreview() {
    const headerBox = previewHeader.getBoundingClientRect();
    const triggerBox = document.querySelector('.nav-trigger').getBoundingClientRect();
    previewHeader.style.setProperty('--menu-preview-left', `${Math.max(0, triggerBox.left - headerBox.left)}px`);
  }
  alignMenuPreview();
  window.addEventListener('resize', alignMenuPreview);
  requestAnimationFrame(() => document.querySelector('[aria-controls="nav-solutions"]').click());
}
