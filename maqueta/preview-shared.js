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
  const trigger = document.querySelector('.nav-page-link, .nav-trigger');
  if (!trigger) return;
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
motionButton?.addEventListener('click', () => {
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
let scrollEffectFrame = 0;

function updateScrollEffects() {
  scrollEffectFrame = 0;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 8 && siteHeader.getBoundingClientRect().top <= 1);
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
  const revealTargets = [...document.querySelectorAll('.hero h1, .hero-description, .hero-actions, .tour-before-after, .product-tour, .audience-heading-row, .audience-grid, .about, .testimonials, .closing-intro, .footer-top, .solutions-hero-copy, .solution-detail, .solution-showcase')];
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
  }
  queueScrollEffects();
});

// Opt-in width studies for the menu design review.
const menuPreview = new URLSearchParams(location.search).get('menu-preview');
if (['compact', 'balanced', 'wide'].includes(menuPreview) && document.querySelector('.nav-trigger')) {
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
