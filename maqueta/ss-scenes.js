// Escenas con guion para "Candidate discovery" (brief -> shortlist) y "Everyday administration" (Jenny prepara, tú decides).
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const all = [...document.querySelectorAll('.sso-vis, .sso-card .ss-visual')];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ARROW = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l15 9-6.5 1.6L9.5 19z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  function kit(v, body) {
    v.dataset.custom = '1'; v.innerHTML = body;
    const q = (s) => v.querySelector(s), qa = (s) => [...v.querySelectorAll(s)];
    const cur = document.createElement('div'); cur.className = 'dm-cursor'; cur.innerHTML = ARROW; v.append(cur);
    const move = (el, dx = .5, dy = .5) => { const a = v.getBoundingClientRect(), b = el.getBoundingClientRect(); const z = a.width / (parseFloat(getComputedStyle(v).width) || a.width) || 1; cur.style.transform = `translate(${(b.left - a.left + b.width * dx) / z}px,${(b.top - a.top + b.height * dy) / z}px)`; };
    const press = async () => { cur.classList.add('press'); await sleep(200); cur.classList.remove('press'); };
    const type = async (el, txt, live, ms = 20) => { for (let i = 1; i <= txt.length; i++) { if (!live()) return false; el.textContent = txt.slice(0, i); await sleep(ms); } return true; };
    const isOn = () => v.classList.contains('on') || !!v.closest('.sso-card.on');
    const start = (script) => { let run = 0, going = false; const check = () => { const on = isOn(); if (on && !going) { going = true; const id = ++run; (async () => { const live = () => id === run && isOn(); while (live()) { await script(live); } })(); } if (!on && going) { going = false; run++; } }; document.addEventListener('ss:change', () => setTimeout(check, 30)); check(); };
    return { q, qa, cur, move, press, type, start };
  }
  const people = [['Emma', 'Software developer · Miami', '92% match', 'recruiter-woman.jpg'], ['Marco', 'Frontend engineer · Miami', '86% match', 'recruiter-man.jpg'], ['Alex', 'Full-stack developer · Remote', '79% match', 'recruiter-senior.jpg']];
  // ---- Escena 1: del brief a la shortlist
  const v1 = all.find((e) => e.querySelector('.ss-brief'));
  if (v1) {
    const BRIEF = 'Find software developers in Miami with JavaScript and React experience.';
    const WHY = 'Frontend development and product teams, as in your brief.';
    const k = kit(v1, `<div class="ss-card bz"><div class="bz-head"><small class="ss-label">YOUR BRIEF</small><span class="bz-count"><b>0</b> on your shortlist</span></div><p class="s-brief"></p><div class="s-search"><i></i><span>Searching your records…</span></div>
      ${people.map(([n, r, m, img]) => `<div class="bz-row bz-h"><img class="bz-av img" src="assets/people/${img}" alt="" width="38" height="38"><div class="bz-main"><b>${n}</b><small>${r}</small></div><em class="bz-chip m" data-t="${m}">${m}</em></div>`).join('')}
      <div class="bz-panel"><div class="bz-in"><div class="bz-draft"><small>WHY EMMA IS ON THE SHORTLIST</small><p class="bz-text s-why"></p></div><div class="bz-actions"><span class="bz-btn bz-edit">See evidence</span><span class="bz-btn bz-ok"><i></i><u>Add to shortlist</u></span></div></div></div></div>`);
    const card = k.q('.bz'), brief = k.q('.s-brief'), search = k.q('.s-search'), rs = k.qa('.bz-row'), why = k.q('.s-why'), ok = k.q('.bz-ok'), count = k.q('.bz-count b'), chip0 = rs[0].querySelector('.bz-chip');
    k.start(async (live) => {
      rs.forEach((r) => { r.classList.add('bz-h'); r.classList.remove('sel'); }); card.classList.remove('open', 'done', 'searching'); brief.textContent = ''; why.textContent = ''; count.textContent = '0'; ok.classList.remove('is-ok'); ok.querySelector('u').textContent = 'Add to shortlist'; chip0.textContent = chip0.dataset.t; chip0.classList.remove('ready'); k.cur.classList.remove('on'); k.cur.style.transform = 'translate(70%,120%)';
      await sleep(600); if (!await k.type(brief, BRIEF, live, 24)) return;
      card.classList.add('searching'); await sleep(1500); if (!live()) return; card.classList.remove('searching');
      for (const r of rs) { if (!live()) return; r.classList.remove('bz-h'); await sleep(280); }
      await sleep(500); k.cur.classList.add('on'); await sleep(200); k.move(rs[0], .3, .5); await sleep(900); if (!live()) return; await k.press();
      rs[0].classList.add('sel'); card.classList.add('open'); await sleep(650);
      if (!await k.type(why, WHY, live, 22)) return;
      await sleep(500); k.move(ok); await sleep(900); if (!live()) return; await k.press();
      ok.classList.add('is-ok'); ok.querySelector('u').textContent = 'Added'; chip0.textContent = 'On shortlist'; chip0.classList.add('ready'); count.textContent = '1'; card.classList.add('done'); setTimeout(() => document.dispatchEvent(new CustomEvent('ss:demo-done')), 900);
      await sleep(2600); if (!live()) return; k.cur.classList.remove('on'); rs.forEach((r) => r.classList.add('bz-h')); card.classList.remove('open'); await sleep(900);
    });
  }
  // ---- Escena 3: Jenny prepara, tú decides
  const v3 = all.find((e) => e.querySelector('.qh-draft'));
  if (v3) {
    const tasks = ['Prepare candidate follow-ups', 'Collect interview feedback', 'Update placement notes'];
    const k = kit(v3, `<div class="ss-card bz"><div class="bz-head"><small class="ss-label">YOUR REVIEW</small><span class="bz-count"><b>0</b> of 3 reviewed</span></div>
      ${tasks.map((t) => `<div class="bz-row bz-h"><i class="s-ck"></i><div class="bz-main"><b>${t}</b></div><em class="bz-chip prep"><s></s><u>Jenny is preparing</u></em></div>`).join('')}
      <div class="bz-panel"><div class="bz-in"><div class="bz-draft"><small>NEEDS YOUR DECISION</small><p class="bz-text">The follow-up for Emma is prepared. Nothing is sent until you decide.</p></div><div class="bz-actions"><span class="bz-btn bz-edit">Snooze</span><span class="bz-btn bz-edit">Hold a week</span><span class="bz-btn bz-ok"><i></i><u>Approve</u></span></div></div></div></div>`);
    const card = k.q('.bz'), rs = k.qa('.bz-row'), ok = k.q('.bz-ok'), count = k.q('.bz-count b');
    const state = (r, label, cls) => { const c = r.querySelector('.bz-chip'); c.className = 'bz-chip ' + cls; c.innerHTML = `<s></s><u>${label}</u>`; };
    k.start(async (live) => {
      rs.forEach((r) => { r.classList.add('bz-h'); r.classList.remove('sel', 'ck'); state(r, 'Jenny is preparing', 'prep'); }); card.classList.remove('open', 'done'); count.textContent = '0'; ok.classList.remove('is-ok'); ok.querySelector('u').textContent = 'Approve'; k.cur.classList.remove('on'); k.cur.style.transform = 'translate(70%,120%)';
      await sleep(600);
      for (const r of rs) { if (!live()) return; r.classList.remove('bz-h'); await sleep(300); }
      await sleep(500);
      for (const r of rs) { if (!live()) return; state(r, 'To review', 'rev'); await sleep(650); }
      await sleep(500); k.cur.classList.add('on'); await sleep(200); k.move(rs[0], .3, .5); await sleep(900); if (!live()) return; await k.press();
      rs[0].classList.add('sel'); card.classList.add('open'); await sleep(900);
      k.move(ok); await sleep(900); if (!live()) return; await k.press();
      ok.classList.add('is-ok'); ok.querySelector('u').textContent = 'Approved'; rs[0].classList.add('ck'); state(rs[0], 'Done', 'ready'); count.textContent = '1'; card.classList.add('done'); setTimeout(() => document.dispatchEvent(new CustomEvent('ss:demo-done')), 900); await sleep(900);
      card.classList.remove('open'); rs[0].classList.remove('sel'); await sleep(2200); if (!live()) return; k.cur.classList.remove('on'); rs.forEach((r) => r.classList.add('bz-h')); await sleep(900);
    });
  }
})();
