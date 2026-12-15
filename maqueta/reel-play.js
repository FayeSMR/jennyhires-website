// El vídeo de Jenny arranca solo (sin sonido) cuando la persona llega a su sección y se pausa al irse.
// Si la persona lo pausa ella misma, no se vuelve a arrancar. Sin autoplay con "reducir movimiento".
(() => {
  const v = document.querySelector('.reel video');
  if (!v || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  v.muted = true;
  let byUser = false, auto = false, mine = false;
  v.addEventListener('pause', () => { if (mine) { mine = false; return; } if (!v.ended) byUser = true; });
  v.addEventListener('play', () => { if (!auto) byUser = false; });
  new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= 0.6 && !byUser && v.paused && !v.ended) { auto = true; v.play().catch(() => {}).finally(() => { auto = false; }); }
    else if (e.intersectionRatio < 0.25 && !v.paused) { mine = true; v.pause(); }
  }, { threshold: [0, 0.25, 0.6] }).observe(v);
})();
