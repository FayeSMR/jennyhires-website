// Ask Jenny con el Jenny 3D (modelo de Blender v2 de jennyos). Monta un canvas en el lanzador y en la cabecera del panel:
// mira al cursor, saluda al pasar por encima y piensa mientras se escribe. Sin WebGL queda la cabeza 2D de ask-head.js.
import { mountJennyBlender } from './ask-jenny-3d-model.js';
if (!matchMedia('(max-width:600px)').matches && !navigator.connection?.saveData) {
  const done = () => { if (![...document.querySelectorAll('.ad-launch .ad-mark')].some((m) => m.dataset.three === 'pending')) document.documentElement.classList.remove('ak-wait'); };
  const mount = async (mark) => {
    if (mark.dataset.three) return; mark.dataset.three = 'pending';
    const canvas = document.createElement('canvas'); canvas.className = 'ak3d';
    try {
      const api = await mountJennyBlender(canvas, { follow: true, framing: mark.closest('.ad-launch') ? 'full' : 'head', cancelled: () => !mark.isConnected });
      mark.replaceChildren(canvas); mark.dataset.three = '1'; mark._jenny = api;
      api.play('wave'); setTimeout(() => api.play('idle'), 3400);
      if (mark.closest('.ad-launch')) setInterval(() => { if (api.action === 'idle' && !document.hidden) { api.play('wave'); setTimeout(() => api.play('idle'), 2600); } }, 9000);
    } catch { delete mark.dataset.three; }
    done();
  };
  const scan = () => document.querySelectorAll('.ad-launch .ad-mark,.ad-head .ad-mark').forEach(mount);
  scan(); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('pointerover', (e) => { const m = e.target.closest?.('.ad-launch')?.querySelector('.ad-mark'); if (m?._jenny && m._jenny.action === 'idle') { m._jenny.play('wave'); setTimeout(() => m._jenny.play('idle'), 1800); } });
  document.addEventListener('input', (e) => { if (e.target.closest?.('.ad-panel')) document.querySelectorAll('.ad-head .ad-mark').forEach((m) => { m._jenny?.play('think'); clearTimeout(m._t); m._t = setTimeout(() => m._jenny?.play('idle'), 1600); }); });
}
