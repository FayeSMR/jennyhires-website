// Ask Jenny en pixel art: astronauta de 20x22 píxeles dibujado en código. Parpadea, los ojos siguen al cursor,
// flota un poco y saluda de vez en cuando. En el panel solo se ve la cabeza.
if (document.documentElement.dataset.ask === 'pixel') (() => {
  const W = 20, H = 22, S = 4;
  const C = { o: '#2a2560', h: '#e6e0fb', H: '#b9aeea', w: '#ffffff', v: '#f3a367', V: '#e9807f', r: '#6c5fc4', k: '#1b1233', y: '#f5c542', R: '#e5484d', g: '#a3a9d3' };
  const inset = [7, 5, 4, 3, 3, 2, 2, 2, 2, 3, 3, 4, 5, 6];
  const visor = { 3: 6, 4: 5, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, 10: 5, 11: 6 };
  const make = (dx, dy, blink, wave, head) => {
    const c = document.createElement('canvas'); c.width = W; c.height = head ? 15 : H; c.style.cssText = `width:${W * S}px;height:${(head ? 15 : H) * S}px;image-rendering:pixelated;display:block`;
    const g = c.getContext('2d'); const px = (x, y, k) => { g.fillStyle = C[k]; g.fillRect(x, y, 1, 1); };
    const rect = (x, y, w, h, k) => { g.fillStyle = C[k]; g.fillRect(x, y, w, h); };
    g.clearRect(0, 0, W, H);
    // casco
    inset.forEach((ins, y) => { for (let x = ins; x < W - ins; x++) { const edge = x === ins || x === W - ins - 1 || y === 0 || y === 13; px(x, y, edge ? 'o' : (x >= W - ins - 3 || y >= 11) ? 'H' : 'h'); } });
    px(7, 2, 'w'); px(8, 2, 'w'); px(6, 3, 'w'); // brillo
    // auriculares
    rect(1, 6, 2, 4, 'g'); rect(17, 6, 2, 4, 'g'); rect(1, 6, 1, 4, 'o'); rect(18, 6, 1, 4, 'o');
    // visor
    Object.entries(visor).forEach(([y, ins]) => { y = +y; for (let x = ins; x < W - ins; x++) px(x, y, (x === ins || x === W - ins - 1 || y === 3 || y === 11) ? 'r' : (y > 7 ? 'V' : 'v')); });
    px(7, 4, 'w'); px(8, 4, 'w'); px(7, 5, 'w'); // reflejo
    // cara
    const ex = [7, 11]; ex.forEach((x) => { const X = x + dx, Y = 6 + dy; blink ? rect(X, Y + 1, 2, 1, 'k') : rect(X, Y, 2, 2, 'k'); });
    rect(9 + dx, 9 + dy, 2, 1, 'k');
    if (head) return c;
    // cuerpo
    rect(7, 14, 6, 1, 'o'); rect(7, 14, 6, 1, 'g');
    rect(4, 15, 12, 7, 'h'); rect(4, 15, 12, 1, 'o'); rect(4, 15, 1, 7, 'o'); rect(15, 15, 1, 7, 'o'); rect(12, 16, 3, 6, 'H');
    rect(7, 17, 6, 4, 'g'); rect(7, 17, 6, 1, 'o'); px(8, 18, 'y'); px(11, 18, 'R'); rect(8, 20, 4, 1, 'o');
    // brazo izquierdo (reposo) y derecho (saluda o reposo)
    rect(2, 16, 2, 5, 'h'); rect(2, 16, 1, 5, 'o'); rect(2, 20, 2, 1, 'y');
    if (wave) { rect(16, 9, 2, 7, 'h'); rect(18, 9, 1, 7, 'o'); rect(16, 8, 2, 1, 'o'); rect(16, 8 + (wave === 2 ? 0 : 1), 2, 1, 'y'); rect(16, 15, 2, 1, 'o'); }
    else { rect(16, 16, 2, 5, 'h'); rect(17, 16, 1, 5, 'o'); rect(16, 20, 2, 1, 'y'); }
    return c;
  };
  const marks = [];
  const mount = (mark) => {
    if (mark.dataset.three) return; mark.dataset.three = '1';
    const head = !mark.closest('.ad-launch'); const box = document.createElement('div'); box.className = 'akpx';
    mark.replaceChildren(box); const h = { mark, box, head, dx: 0, dy: 0, blink: false, wave: 0 }; marks.push(h); render(h);
    if (!head) setInterval(() => { if (!document.hidden) { waveOnce(h); } }, 9000), setTimeout(() => waveOnce(h), 1200);
  };
  const render = (h) => { h.box.replaceChildren(make(h.dx, h.dy, h.blink, h.wave, h.head)); };
  const waveOnce = (h) => { let n = 0; const t = setInterval(() => { h.wave = n % 2 ? 1 : 2; render(h); if (++n > 7) { clearInterval(t); h.wave = 0; render(h); } }, 260); };
  const scan = () => { document.querySelectorAll('.ad-launch .ad-mark,.ad-head .ad-mark').forEach(mount); document.documentElement.classList.remove('ak-wait'); };
  scan(); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  addEventListener('pointermove', (e) => marks.forEach((h) => { const r = h.mark.getBoundingClientRect(); if (!r.width) return; const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2); const dx = Math.abs(x) < 60 ? 0 : Math.sign(x), dy = Math.abs(y) < 60 ? 0 : Math.sign(y) > 0 ? 1 : 0; if (dx !== h.dx || dy !== h.dy) { h.dx = Math.max(-1, Math.min(1, dx)); h.dy = dy; render(h); } }), { passive: true });
  const blink = () => { marks.forEach((h) => { h.blink = true; render(h); }); setTimeout(() => marks.forEach((h) => { h.blink = false; render(h); }), 140); setTimeout(blink, 2400 + Math.random() * 3000); };
  setTimeout(blink, 1800);
  document.addEventListener('pointerover', (e) => { const l = e.target.closest?.('.ad-launch'); if (!l) return; const h = marks.find((m) => m.mark.closest('.ad-launch') === l); if (h && !h.wave) waveOnce(h); });
})();
