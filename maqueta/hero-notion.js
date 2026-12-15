// Tarjetas con foto que flotan junto a la plataforma, y giro de la plataforma que se endereza al hacer scroll.
(() => {
  const stage = document.querySelector('.qh-stage'); const plane = document.querySelector('.qh-plane');
  if (!stage || !plane || !matchMedia('(min-width:1001px)').matches) return;
  const people = [['recruiter-woman.jpg', 'Emma', 'Software developer · Miami', 92, 'qh-fc1'], ['recruiter-man.jpg', 'Marco', 'Frontend engineer · Miami', 86, 'qh-fc2'], ['recruiter-senior.jpg', 'Alex', 'Full-stack developer · Remote', 79, 'qh-fc3']];
  const box = document.createElement('div'); box.className = 'qh-float'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = people.map(([img, n, r, p, c]) => `<div class="qh-fc ${c}"><img src="assets/people/${img}" alt="" width="46" height="46"><div><b>${n}</b><small>${r}</small></div><span class="qh-ring" style="--p:${p}"><b>${p}</b></span></div>`).join('');
  stage.append(box);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let t = 0;
  const upd = () => {
    t = 0; const p = Math.min(1, Math.max(0, scrollY / 620)); const e = 1 - Math.pow(1 - p, 3);
    stage.style.setProperty('--p', e.toFixed(3));
  };
  addEventListener('scroll', () => { if (!t) t = requestAnimationFrame(upd); }, { passive: true }); upd();
})();
