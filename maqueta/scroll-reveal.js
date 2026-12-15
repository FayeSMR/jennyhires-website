// Scroll motion for the inner pages: sections and cards rise in as they arrive, photos ease in, and a thin
// progress line follows the page. Content stays visible without JavaScript or with reduced motion.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'scroll-reveal.css?v=4'; document.head.append(css);
  document.documentElement.classList.add('js-rv');
  const SEL = ['main .ss-copy>*', 'main .ss-visual', 'main .ws-copy>*', 'main .ws-photo', 'main .pr>h1', 'main .pr-sub', 'main .pr>.button', 'main .pr-toggle', 'main .pr-card', 'main .rs>h1', 'main .rs-sub', 'main .rs-item', 'main .rs-foot', 'main .tour-copy>*', 'main .tour-video', '.tour-closing .section-wrap>*', 'main .qh-copy>*', 'main .iv>*', 'main .iv-block h2', 'main .iv-stat', 'main .iv-note', 'main .iv-src', 'main .iv-founder', 'main .iv-way'];
  const els = [...new Set(SEL.flatMap((s) => [...document.querySelectorAll(s)]))];
  const groups = new Map();
  els.forEach((e) => { const p = e.parentElement; const i = groups.get(p) || 0; groups.set(p, i + 1); e.style.setProperty('--d', Math.min(i, 5) * 0.09 + 's'); e.classList.add(e.matches('.ws-photo,.ss-visual,.tour-video') ? 'rv-img' : 'rv'); });
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((e) => io.observe(e));
  const bar = document.createElement('div'); bar.className = 'sr-bar'; document.body.append(bar);
  let t = 0; const upd = () => { t = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener('scroll', () => { if (!t) t = requestAnimationFrame(upd); }, { passive: true }); upd();

  // Numbers on the investor page count up once, when they scroll into view.
  const nums = [...document.querySelectorAll('.iv-stat b:not([data-nocount])')];
  if (nums.length) {
    const co = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; co.unobserve(en.target);
      const m = en.target.textContent.match(/^([^\d]*)([\d.]+)(.*)$/); if (!m) return;
      const end = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, t0 = performance.now(), dur = 1100;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); en.target.textContent = m[1] + (end * e).toFixed(dec) + m[3]; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    nums.forEach((n) => co.observe(n));
  }
})();
