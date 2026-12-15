// Cada visual de las secciones se reproduce en bucle como un pequeño vídeo: aparece el contenido, un cursor entra y pulsa.
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const vis = [...document.querySelectorAll('.sso-vis, .sso-card .ss-visual')].filter((e) => !e.dataset.custom);
  if (!vis.length) return;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ARROW = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l15 9-6.5 1.6L9.5 19z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const SEL = '.ss-brief,.ss-row,.ss-opp,.mini-row,.mini-note,.qh-draft,.ss-float';
  const tween = (ring, to) => new Promise((res) => { const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / 800); ring.style.setProperty('--p', (to * (1 - Math.pow(1 - k, 3))).toFixed(1)); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
  vis.forEach((v) => {
    const cur = document.createElement('div'); cur.className = 'dm-cursor'; cur.innerHTML = ARROW; v.append(cur);
    const all = [...v.querySelectorAll(SEL)].filter((e) => !e.parentElement.closest('.ss-float') || e.classList.contains('ss-float'));
    const items = all.filter((e) => !all.some((o) => o !== e && o.contains(e)));
    const rings = new Map([...v.querySelectorAll('.qh-ring')].map((r) => [r, parseFloat(getComputedStyle(r).getPropertyValue('--p')) || 80]));
    const brief = v.querySelector('.ss-brief'); const briefText = brief ? brief.textContent : '';
    const acts = [...v.querySelectorAll('.ss-a')];
    let run = 0;
    const move = (el, dx = .5, dy = .5) => { const a = v.getBoundingClientRect(), b = el.getBoundingClientRect(); const z = a.width / (parseFloat(getComputedStyle(v).width) || a.width) || 1; cur.style.transform = `translate(${(b.left - a.left + b.width * dx) / z}px,${(b.top - a.top + b.height * dy) / z}px)`; };
    const press = async (el) => { cur.classList.add('press'); el.classList.remove('dm-hit'); void el.offsetWidth; el.classList.add('dm-hit'); await sleep(180); cur.classList.remove('press'); };
    async function play(id) {
      const live = () => id === run && v.classList.contains('on') || id === run && v.closest('.sso-card.on');
      items.forEach((e) => { e.classList.remove('dm-in'); e.classList.add('dm-h'); });
      rings.forEach((_, r) => r.style.setProperty('--p', 0));
      if (brief) brief.textContent = '';
      cur.classList.remove('on'); cur.style.transform = 'translate(80%,110%)';
      await sleep(500);
      while (live()) {
        for (const e of items) {
          if (!live()) return;
          e.classList.add('dm-in'); e.classList.remove('dm-h');
          if (e === brief) { brief.classList.add('dm-caret'); for (let i = 1; i <= briefText.length; i++) { if (!live()) return; brief.textContent = briefText.slice(0, i); await sleep(22); } brief.classList.remove('dm-caret'); continue; }
          e.querySelectorAll('.qh-ring').forEach((r) => tween(r, rings.get(r)));
          if (!e.classList.contains('ss-float')) { cur.classList.add('on'); await sleep(120); move(e, .35, .5); await sleep(650); await press(e); }
          await sleep(220);
        }
        for (const a of acts) { if (!live()) return; move(a); await sleep(900); await press(a); }
        await sleep(2400);
        if (!live()) return;
        cur.classList.remove('on');
        items.forEach((e) => { e.classList.add('dm-h'); });
        rings.forEach((_, r) => r.style.setProperty('--p', 0));
        if (brief) brief.textContent = '';
        await sleep(900);
      }
    }
    const check = () => { const on = v.classList.contains('on') || !!v.closest('.sso-card.on'); if (on && !v.__p) { v.__p = true; play(++run); } if (!on && v.__p) { v.__p = false; run++; items.forEach((e) => e.classList.remove('dm-h')); rings.forEach((p, r) => r.style.setProperty('--p', p)); if (brief) brief.textContent = briefText; cur.classList.remove('on'); } };
    document.addEventListener('ss:change', () => setTimeout(check, 30)); check();
  });
})();
