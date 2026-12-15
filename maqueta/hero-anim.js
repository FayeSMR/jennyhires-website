// Animated tour of the hero workspace. When it scrolls into view the cursor moves between the tabs and the text
// types itself. Example data only. It does nothing for people who prefer reduced motion.
(() => {
  const plane = document.querySelector('.qh-plane');
  const tabs = plane && plane.querySelectorAll('.qh-tabs span');
  if (!plane || !tabs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const list = plane.querySelector('.qh-list'), detail = plane.querySelector('.qh-detail'), tabBar = plane.querySelector('.qh-tabs');
  const body = document.createElement('div'); body.className = 'qh-lbody';
  [...list.children].filter((c) => !c.matches('.qh-crumb,.qh-tabs')).forEach((c) => body.append(c)); list.append(body);
  const first = body.innerHTML;
  const detailFirst = { h: detail.querySelector('h3').textContent, ps: [...detail.querySelectorAll('.qh-sw p, .qh-draft p')].map((p) => p.textContent) };
  const ind = document.createElement('i'); ind.className = 'qh-ind'; tabBar.append(ind);
  const place = (tab) => { ind.style.left = tab.offsetLeft + 'px'; ind.style.width = tab.offsetWidth + 'px'; };
  place(plane.querySelector('.qh-tabs .on') || tabs[1]);
  const cursor = document.createElement('div'); cursor.className = 'qh-cursor';
  cursor.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20"><path d="M3 2l12 6.2-5.2 1.6L7.6 15 3 2z" fill="#0a0a0a" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>'; plane.append(cursor);
  const lines = (a) => a.map((r) => `<div class="qh-line"><span><b>${r[0]}</b><br><small>${r[1]}</small></span><small>${r[2] || ''}</small></div>`).join('');
  const T = {
    Overview: { body: '<div class="qh-listhead"><b>This search</b><small>Example data</small></div>' + lines([['Software developer · Miami', 'Brief received', 'Open'], ['Shortlist', 'Prepared by Jenny', '4 profiles'], ['Needs your review', 'Nothing sent yet', '3 items']]), h: 'Where this search stands', ps: ['A shortlist is ready for your review.', 'Check the profiles, decide who to contact.', 'Jenny prepares. You decide what happens next.'] },
    Candidates: { body: first, h: detailFirst.h, ps: detailFirst.ps },
    Pipeline: { body: '<div class="qh-listhead"><b>Pipeline</b><small>Example data</small></div>' + [['Found in your records', 12, 100], ['Shortlisted', 4, 34], ['Contacted', 2, 17], ['Interviewing', 1, 9]].map((s) => `<div class="qh-line qh-stage-row"><span><b>${s[0]}</b> <small>${s[1]}</small></span><div class="qh-bar"><i data-w="${s[2]}"></i></div></div>`).join(''), h: 'Where each person is', ps: ['Four people are on the shortlist and two have been contacted.', 'Nothing is sent until you approve it.', 'Move people forward when you are ready.'] },
    Interviews: { body: '<div class="qh-listhead"><b>Interviews</b><small>Example data</small></div>' + lines([['Emma', 'Software developer · Miami', 'Thu 10:00'], ['Marco', 'Frontend engineer · Miami', 'Fri 14:30'], ['Alex', 'Full-stack developer · Remote', 'To schedule']]), h: 'Prepare the conversation', ps: ['Questions prepared from your brief.', 'Confirm availability with Emma.', 'Your notes stay with the candidate record.'] },
    History: { body: '<div class="qh-listhead"><b>History</b><small>Example data</small></div>' + lines([['Brief added', 'You', '09:12'], ['Shortlist prepared', 'Jenny', '09:14'], ['Outreach drafted for Emma', 'Not sent', '09:20']]), h: 'What has happened so far', ps: ['Every step is recorded.', 'You can see what Jenny prepared and what you decided.', 'Nothing leaves without your approval.'] }
  };
  const order = ['Overview', 'Candidates', 'Pipeline', 'Interviews', 'History'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0, visible = false;
  const pos = (n) => { let x = 0, y = 0; for (let e = n; e && e !== plane; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; };
  const move = async (n, dx = 20, dy = 12) => { const [x, y] = pos(n); cursor.style.transform = `translate(${x + dx}px,${y + dy}px)`; await sleep(1000); };
  const click = async () => { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); await sleep(250); };
  async function type(node, text, id) { node.textContent = ''; node.classList.add('qh-caret'); for (let i = 1; i <= text.length; i++) { if (id !== run) return; node.textContent = text.slice(0, i); await sleep(text[i - 1] === ' ' ? 14 : 22); } node.classList.remove('qh-caret'); }
  async function show(name, id) {
    const t = T[name], tab = [...tabs].find((s) => s.textContent === name);
    await move(tab); await click(); if (id !== run) return;
    tabs.forEach((s) => s.classList.toggle('on', s === tab)); place(tab);
    body.innerHTML = t.body; body.querySelectorAll('.qh-bar i').forEach((b, i) => setTimeout(() => (b.style.width = b.dataset.w + '%'), 250 + i * 150));
    const h = detail.querySelector('h3'), who = detail.querySelector('.qh-who'), targets = [...detail.querySelectorAll('.qh-sw p, .qh-draft p')];
    who.style.visibility = name === 'Candidates' ? '' : 'hidden';
    const hs = detail.querySelectorAll('.qh-sw small, .qh-draft small'); hs.forEach((s) => (s.style.visibility = name === 'Candidates' ? '' : 'hidden'));
    plane.querySelectorAll('.qh-ring').forEach((r, i) => { const to = +r.style.getPropertyValue('--p'); const b = r.querySelector('b'); const t0 = performance.now() + i * 120; const tick = (now) => { const k = Math.min(1, Math.max(0, (now - t0) / 900)), v = Math.round(to * (1 - Math.pow(1 - k, 3))); r.style.setProperty('--p', v); b.textContent = v; if (k < 1 && id === run) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await type(h, t.h, id);
    for (let i = 0; i < targets.length; i++) { if (id !== run) return; await type(targets[i], t.ps[i] || '', id); }
    if (name === 'Candidates' && id === run) {
      const rows = body.querySelectorAll('.qh-row'), marco = rows[1];
      await sleep(900); await move(marco, 60, 20); await click(); if (id !== run) return;
      rows[0].classList.remove('on'); marco.classList.add('pick', 'qh-glow');
      detail.querySelector('.qh-who b').textContent = 'Marco'; detail.querySelector('.qh-who img').src = 'assets/people/recruiter-man.jpg';
      await type(h, 'Why Marco is on the shortlist', id);
      const mp = ['Strong React and TypeScript, as in your brief.', 'Location and notice period.', 'Hi Marco, I wanted to follow up on the frontend role we discussed. Would you have time this week?'];
      for (let i = 0; i < targets.length; i++) { if (id !== run) return; await type(targets[i], mp[i], id); }
      await sleep(1200);
      marco.classList.remove('pick', 'qh-glow'); rows[0].classList.add('on'); detail.querySelector('.qh-who b').textContent = 'Emma'; detail.querySelector('.qh-who img').src = 'assets/people/recruiter-woman.jpg';
    }
    await sleep(1400);
  }
  async function loop(id) { while (id === run) for (const n of order) { if (id !== run) return; await show(n, id); } }
  const start = () => { if (!visible || document.hidden) return; const id = ++run; loop(id); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else run++; }, { threshold: 0.35 }).observe(plane);
  document.addEventListener('visibilitychange', () => { if (document.hidden) run++; else start(); });
})();
