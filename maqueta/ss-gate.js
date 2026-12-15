// Compuerta de la escena de Solutions: no se pasa a la siguiente sección hasta que la demo de la actual llega a su resultado
// (o pasan 14 s, por si algo falla). Solo hacia abajo y solo la primera vez; subir siempre es libre. Solo escritorio.
(() => {
  const track = document.querySelector('.ssp');
  if (!track || innerWidth < 901 || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const stick = track.querySelector('.ssp-stick'), done = new Set(); let idx = 0, timer = 0;
  const arm = () => { clearTimeout(timer); timer = setTimeout(() => done.add(idx), 14000); };
  document.addEventListener('ss:change', (e) => { idx = e.detail; arm(); });
  document.addEventListener('ss:demo-done', () => done.add(idx));
  arm();
  const limit = () => {
    const r = track.getBoundingClientRect(), span = track.offsetHeight - stick.offsetHeight;
    for (let j = idx; j < 3; j++) if (!done.has(j)) return r.top + scrollY + span * (j + 1) / 3 - 8;
    return Infinity;
  };
  addEventListener('wheel', (e) => { if (e.deltaY > 0 && scrollY >= limit() - 1) e.preventDefault(); }, { passive: false });
  let ty = 0;
  addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', (e) => { if (e.touches[0].clientY < ty && scrollY >= limit() - 1) e.preventDefault(); }, { passive: false });
  addEventListener('keydown', (e) => { if ([' ', 'PageDown', 'ArrowDown', 'End'].includes(e.key) && scrollY >= limit() - 1 && track.getBoundingClientRect().top < 1) e.preventDefault(); });
  addEventListener('scroll', () => { const l = limit(); if (scrollY > l) scrollTo(0, l); }, { passive: true });
})();
