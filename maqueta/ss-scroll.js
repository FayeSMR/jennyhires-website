// Las tres secciones de Solutions como una sola escena que cambia al hacer scroll.
// Solo en escritorio y sin "reducir movimiento"; en móvil quedan apiladas como estaban.
(() => {
  const mq = matchMedia('(min-width:901px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');
  const secs = [...document.querySelectorAll('main > section.ss')];
  if (secs.length !== 3) return;
  // Si la ventana cambia entre escritorio y móvil, se recarga para usar el diseño correcto.
  mq.addEventListener('change', () => location.reload());
  if (!mq.matches) return;
  const names = ['Candidate discovery', 'Business development', 'Everyday administration'];
  const track = document.createElement('div'); track.className = 'ssp';
  const stick = document.createElement('div'); stick.className = 'ssp-stick';
  const stage = document.createElement('div'); stage.className = 'ssp-stage';
  const rail = document.createElement('nav'); rail.className = 'ssp-rail'; rail.setAttribute('aria-label', 'Solutions');
  secs[0].before(track); track.append(stick); stick.append(stage, rail);
  const anchors = secs.map((s, i) => {
    const a = document.createElement('span'); a.className = 'ssp-anchor'; a.id = s.id; a.style.top = (i * 100 / 3) + '%'; s.removeAttribute('id'); track.append(a);
    stage.append(s); return a;
  });
  const tabs = names.map((n, i) => {
    const b = document.createElement('a'); b.href = '#' + anchors[i].id; b.innerHTML = '<span>' + n + '</span><i></i>';
    rail.append(b); return b;
  });
  let cur = -1, ticking = false;
  const update = () => {
    ticking = false;
    const r = track.getBoundingClientRect(), span = r.height - stick.offsetHeight;
    const p = Math.min(1, Math.max(0, -r.top / span));
    const idx = Math.min(2, Math.floor(p * 3 + 0.0001));
    if (idx !== cur) { cur = idx; secs.forEach((s, i) => { s.classList.toggle('is-on', i === idx); s.classList.toggle('is-past', i < idx); s.setAttribute('aria-hidden', String(i !== idx)); }); tabs.forEach((t, i) => t.classList.toggle('on', i === idx)); document.dispatchEvent(new CustomEvent('ss:change', { detail: idx })); }
    tabs.forEach((t, i) => t.style.setProperty('--f', Math.min(1, Math.max(0, p * 3 - i))));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); update();
  // Un enlace con #ancla (menú, banner) lleva a la parte correcta de la escena.
  if (location.hash) { const a = document.getElementById(location.hash.slice(1)); if (a && a.classList.contains('ssp-anchor')) setTimeout(() => a.scrollIntoView(), 60); }
})();
