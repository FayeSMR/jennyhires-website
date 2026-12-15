// Dos formas de presentar las tres secciones de Solutions dentro de la escena con scroll.
//   ?cards=list  -> lista de títulos a la izquierda e imagen que cambia a la derecha (por defecto)
//   ?cards=stack -> pila de tarjetas: la activa se abre y las otras quedan como píldoras
(() => {
  const stage = document.querySelector('.ssp-stage');
  const secs = stage ? [...stage.querySelectorAll(':scope > .ss')] : [];
  const anchors = [...document.querySelectorAll('.ssp-anchor')];
  if (secs.length !== 3 || anchors.length !== 3) return;
  const mode = new URLSearchParams(location.search).get('cards') === 'stack' ? 'stack' : 'list';
  document.documentElement.classList.add('sso-' + mode);
  const parts = secs.map((s) => ({ s, copy: s.querySelector('.ss-copy'), vis: s.querySelector('.ss-visual'), h: s.querySelector('h2') }));
  const go = (i) => anchors[i].scrollIntoView({ behavior: 'smooth' });
  const wrap = document.createElement('div'); wrap.className = 'sso sso-' + mode;
  const left = document.createElement('div'); left.className = 'sso-left';
  const right = document.createElement('div'); right.className = 'sso-right';
  wrap.append(left, right); stage.prepend(wrap);
  secs.forEach((s) => s.classList.add('sso-src'));
  const items = parts.map(({ copy, vis, h }, i) => {
    const title = h.textContent;
    if (mode === 'list') {
      const item = document.createElement('div'); item.className = 'sso-item';
      const head = document.createElement('h2'); head.className = 'sso-title'; head.id = h.id;
      const b = document.createElement('button'); b.type = 'button'; b.textContent = title; b.addEventListener('click', () => go(i)); head.append(b);
      const body = document.createElement('div'); body.className = 'sso-body'; const inner = document.createElement('div'); inner.append(copy.querySelector('.ss-intro'), copy.querySelector('.ss-feats')); body.append(inner);
      item.append(head, body); left.append(item); right.append(vis); vis.classList.add('sso-vis');
      return [item, vis];
    }
    // pila: el texto activo a la izquierda y una tarjeta por sección a la derecha
    copy.classList.add('sso-copy'); left.append(copy);
    const card = document.createElement('div'); card.className = 'sso-card';
    const pill = document.createElement('button'); pill.type = 'button'; pill.className = 'sso-pill'; pill.innerHTML = '<i></i><span></span>'; pill.lastChild.textContent = title; pill.addEventListener('click', () => go(i));
    const body = document.createElement('div'); body.className = 'sso-body'; const inner = document.createElement('div'); inner.append(vis); body.append(inner);
    card.append(pill, body); right.append(card);
    return [card, copy];
  });
  const set = (idx) => items.forEach(([a, b], i) => { a.classList.toggle('on', i === idx); b.classList.toggle('on', i === idx); a.classList.toggle('before', i < idx); a.classList.toggle('after', i > idx); });
  document.addEventListener('ss:change', (e) => set(e.detail));
  set(Math.max(0, secs.findIndex((s) => s.classList.contains('is-on'))));
})();
