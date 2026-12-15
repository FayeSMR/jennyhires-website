// La cabeza de Ask Jenny cobra vida: los ojos siguen el cursor, parpadea, la cabeza se inclina hacia donde miras y saluda al pasar por encima.
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let svgText = null;
  const load = async () => svgText || (svgText = await (await fetch('assets/brand/jenny-mark.svg')).text());
  const heads = [];
  const wire = async (mark) => {
    if (mark.dataset.alive || mark.dataset.three==='1') return; mark.dataset.alive = '1';
    let txt; try { txt = await load(); } catch { return; }
    mark.innerHTML = txt; const svg = mark.querySelector('svg'); svg.style.cssText = 'width:100%;height:100%;overflow:visible;transform-style:preserve-3d;transition:transform .25s ease-out';
    const eyes = [...svg.querySelectorAll('g')].filter((g) => g.querySelector('path[fill="#010828"]') && /scale\(162/.test(g.getAttribute('transform') || ''));
    const base = eyes.map((g) => { const m = g.getAttribute('transform').match(/translate\(([\d.]+) ([\d.]+)\)/); return [parseFloat(m[1]), parseFloat(m[2])]; });
    heads.push({ mark, svg, eyes, base, blink: 1 });
  };
  const scan = () => document.querySelectorAll('.ad-launch .ad-mark,.ad-head .ad-mark').forEach(wire);
  scan(); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  let mx = innerWidth / 2, my = innerHeight / 2, raf = 0;
  const draw = () => {
    raf = 0;
    heads.forEach((h) => {
      if (h.mark.dataset.three==='1') return;
      const r = h.mark.getBoundingClientRect(); if (!r.width) return;
      const dx = Math.max(-1, Math.min(1, (mx - (r.left + r.width / 2)) / 420)), dy = Math.max(-1, Math.min(1, (my - (r.top + r.height / 2)) / 420));
      h.eyes.forEach((g, i) => g.setAttribute('transform', `translate(${h.base[i][0] + dx * 11} ${h.base[i][1] + dy * 8 + (1 - h.blink) * 12}) scale(162 ${162 * h.blink})`));
      h.svg.style.transform = `perspective(500px) rotateY(${dx * 14}deg) rotateX(${-dy * 10}deg) translate(${dx * 2}px,${dy * 2}px)`;
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; ask(); }, { passive: true });
  const blink = () => { heads.forEach((h) => { h.blink = .08; }); ask(); setTimeout(() => { heads.forEach((h) => { h.blink = 1; }); ask(); }, 130); setTimeout(blink, 2600 + Math.random() * 3200); };
  setTimeout(blink, 2000);
  document.addEventListener('pointerover', (e) => { const l = e.target.closest && e.target.closest('.ad-launch'); if (l) { const m = l.querySelector('.ad-mark'); m.classList.remove('ak-wave'); void m.offsetWidth; m.classList.add('ak-wave'); } });
})();
