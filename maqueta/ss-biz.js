// Escena de "Business development": un cliente lleva días en silencio, Jenny deja preparado el seguimiento y tú lo revisas y apruebas.
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const v = [...document.querySelectorAll('.sso-vis, .sso-card .ss-visual')].find((e) => e.querySelector('.ss-opp'));
  if (!v) return;
  v.dataset.custom = '1';
  const DRAFT = 'Hi Anna, it has been a few weeks since we talked about your frontend hiring. Would you like a quick catch-up this week?';
  const rows = [['recruiter-woman', 'Product studio', 'Quiet for 14 days', 'Follow-up due'], ['recruiter-man', 'Growing software team', 'Asked about two new roles', 'Reply waiting'], ['recruiter-senior', 'Retail group', 'Placement ends next month', 'Plan ahead']];
  v.innerHTML = `<div class="ss-card bz"><div class="bz-head"><small class="ss-label">CLIENTS</small><span class="bz-count"><b>0</b> follow-up ready</span></div>
    ${rows.map(([a, n, s, c]) => `<div class="bz-row"><img class="bz-av img" src="assets/people/${a}.jpg" alt="" width="38" height="38"><div class="bz-main"><b>${n}</b><small>${s}</small></div><em class="bz-chip" data-t="${c}">${c}</em></div>`).join('')}
    <div class="bz-panel"><div class="bz-in"><div class="bz-draft"><small>PREPARED BY JENNY · EXAMPLE DRAFT · NOTHING SENT</small><p class="bz-text"></p></div><div class="bz-actions"><span class="bz-btn bz-edit">Edit</span><span class="bz-btn bz-ok"><i></i><u>Approve</u></span></div></div></div></div>`;
  const q = (s) => v.querySelector(s), qa = (s) => [...v.querySelectorAll(s)];
  const card = q('.bz'), rs = qa('.bz-row'), panel = q('.bz-panel'), text = q('.bz-text'), ok = q('.bz-ok'), count = q('.bz-count b'), chip0 = rs[0].querySelector('.bz-chip');
  const cur = document.createElement('div'); cur.className = 'dm-cursor';
  cur.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l15 9-6.5 1.6L9.5 19z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'; v.append(cur);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const move = (el, dx = .5, dy = .5) => { const a = v.getBoundingClientRect(), b = el.getBoundingClientRect(); const z = a.width / (parseFloat(getComputedStyle(v).width) || a.width) || 1; cur.style.transform = `translate(${(b.left - a.left + b.width * dx) / z}px,${(b.top - a.top + b.height * dy) / z}px)`; };
  const press = async () => { cur.classList.add('press'); await sleep(200); cur.classList.remove('press'); };
  const reset = () => { rs.forEach((r) => { r.classList.add('bz-h'); r.classList.remove('sel'); }); card.classList.remove('open', 'done'); text.textContent = ''; ok.classList.remove('is-ok'); ok.querySelector('u').textContent = 'Approve'; count.textContent = '0'; chip0.textContent = chip0.dataset.t; chip0.classList.remove('ready'); cur.classList.remove('on'); cur.style.transform = 'translate(70%,120%)'; };
  const isOn = () => v.classList.contains('on') || !!v.closest('.sso-card.on');
  let run = 0, going = false;
  async function play(id) {
    const live = () => id === run && isOn();
    while (live()) {
      reset(); await sleep(500);
      for (const r of rs) { if (!live()) return; r.classList.remove('bz-h'); await sleep(260); }
      await sleep(500); cur.classList.add('on'); await sleep(200);
      move(rs[0], .3, .5); await sleep(900); if (!live()) return; await press();
      rs[0].classList.add('sel'); card.classList.add('open'); await sleep(650);
      for (let i = 1; i <= DRAFT.length; i++) { if (!live()) return; text.textContent = DRAFT.slice(0, i); await sleep(20); }
      await sleep(600); move(ok, .5, .5); await sleep(900); if (!live()) return; await press();
      ok.classList.add('is-ok'); ok.querySelector('u').textContent = 'Approved'; chip0.textContent = 'Follow-up ready'; chip0.classList.add('ready'); count.textContent = '1'; card.classList.add('done'); setTimeout(() => document.dispatchEvent(new CustomEvent('ss:demo-done')), 900);
      await sleep(2600); if (!live()) return;
      cur.classList.remove('on'); rs.forEach((r) => r.classList.add('bz-h')); card.classList.remove('open'); await sleep(900);
    }
  }
  const check = () => { const on = isOn(); if (on && !going) { going = true; play(++run); } if (!on && going) { going = false; run++; } };
  document.addEventListener('ss:change', () => setTimeout(check, 30)); check();
})();
