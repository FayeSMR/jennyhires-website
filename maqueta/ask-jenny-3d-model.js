// Jenny 3D v2 (la mascota de la app) modelada en Blender (v2/jenny.glb), animada por código.
// Misma API que ../jenny-blender.js (v1) y ../../jenny-fiel/jenny-fiel.js:
//   import { mountJennyBlender } from './jenny-blender.js';
//   const api = await mountJennyBlender(canvas, { follow: true, framing: 'full' });
//   api.play('wave'); api.setExpression('happy'); api.lookAt(0.4, 0.2); api.setFraming('head');
// Devuelve { play, setExpression, lookAt, setFraming, jenny, camera, scene, renderer,
//            animations, expressions, advance, action, dispose }.
// Lanza Error con code 'JENNY_NO_WEBGL' si no hay WebGL y 'JENNY_GLB' si el modelo no carga.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ANIMATIONS = ['idle', 'wave', 'think', 'happy', 'open', 'headset'];
const EXPRESSIONS = ['neutral', 'happy', 'thinking', 'surprised'];
const MORPHS = ['happy', 'thinking', 'surprised', 'blink'];
const GLB_URL = 'assets/jenny-3d/jenny-v2.glb';

const buffers = new Map();
function loadBuffer(url) {
  if (!buffers.has(url)) {
    const p = fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); });
    p.catch(() => buffers.delete(url));
    buffers.set(url, p);
  }
  return buffers.get(url);
}
function fail(code, message, cause) { const e = new Error(message); e.code = code; if (cause) e.cause = cause; return e; }

// Ejes de Blender vistos desde three (glTF, Y arriba): X=(1,0,0), Y=(0,0,-1), Z=(0,1,0)
const BX = new THREE.Vector3(1, 0, 0), BY = new THREE.Vector3(0, 0, -1), BZ = new THREE.Vector3(0, 1, 0);
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
const RAD = Math.PI / 180;
function setBlenderEuler(node, rx, ry, rz) {   // grados, orden XYZ de Blender
  node.quaternion.setFromAxisAngle(BZ, rz * RAD).multiply(qa.setFromAxisAngle(BY, ry * RAD)).multiply(qb.setFromAxisAngle(BX, rx * RAD));
}

function radialTexture(stops, size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function studioEnvironment(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x8f9bd0);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const panel = (color, k, x, y, z, sx, sy, sz) => {
    const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
    m.position.set(x, y, z); m.scale.set(sx, sy, sz); s.add(m);
  };
  panel(0xffffff, 3.0, -3, 6, 4, 6, 0.2, 6);
  panel(0xffffff, 1.6, 0, 1, 8, 8, 5, 0.2);
  panel(0xaebcff, 1.4, 7, 1, 0, 0.2, 5, 6);
  panel(0xdfe6ff, 1.0, -7, 1, 0, 0.2, 5, 6);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.04).texture; pm.dispose(); box.dispose();
  return env;
}

// Poses por brazo en el convenio de Blender para el lado +x; el otro lado se refleja.
// [hombro rx, ry, rz, codo rx, ry, rz, subida del hombro]
const ARM = {
  rest:    [0, -28, 0, 0, 20, 0, 0],
  wave:    [6.2, -75.6, -22.0, -44.1, -72.5, 23.7, 0],
  think:   [9.5, -40.7, -29.4, -82.4, -73.8, 1.8, 0],
  happy:   [0, -68, 0, 0, -12, 0, 0],
  open:    [0, -78, -12, 0, -6, 0, 0],
  headset: [-52.0, -85.8, 19.9, -6.3, -90.4, -0.6, 0.025],
};
const VIA = 0.3;   // s que un brazo pasa volviendo al reposo antes de ir de una pose a otra (evita cruzar el casco)
const LOOK_YAW = 0.24, LOOK_PITCH = 0.10, LOOK_ROLL = 0.03;   // cuánto gira la cabeza con el puntero (igual que build_jenny_v2.py)
// brazo -x (el de la izquierda de la pantalla, lejos de la esfera verde) y brazo +x.
// lk: cuánto sigue la cabeza al puntero (menos cuando hay una mano cerca del casco, para no tocarla).
// Las tablas ARM y POSES son las de build_jenny_v2.py, que comprueba que ninguna pose cruza mallas.
const POSES = {
  idle:    { a: 'rest', b: 'rest', hx: 0, hy: 0, hz: 0, lk: 1 },
  wave:    { a: 'wave', b: 'rest', hx: 0, hy: 0, hz: 0.04, lk: 0.4 },
  think:   { a: 'think', b: 'rest', hx: -0.05, hy: -0.08, hz: 0.05, lk: 0.3 },
  happy:   { a: 'happy', b: 'happy', hx: -0.04, hy: 0, hz: 0, lk: 1 },
  open:    { a: 'open', b: 'open', hx: 0, hy: 0, hz: 0, lk: 1 },
  headset: { a: 'headset', b: 'headset', hx: 0, hy: 0, hz: 0, lk: 0.15 },
};
// El modelo mide 4,30 de alto (suelo en y = 0) y 3,5 de ancho con los brazos en reposo.
const FRAMES = { full: { cy: 2.12, h: 4.95, w: 4.3 }, bust: { cy: 2.80, h: 3.3, w: 3.9 }, head: { cy: 3.18, h: 2.65, w: 3.45 } };

export async function mountJennyBlender(canvas, opts = {}) {
  // 1) modelo (antes de crear el contexto: si falla, el canvas queda libre para otra Jenny)
  let gltf;
  try {
    const buf = await loadBuffer(opts.url || GLB_URL);
    gltf = await new GLTFLoader().parseAsync(buf.slice(0), '');
  } catch (e) { throw fail('JENNY_GLB', 'No se pudo cargar el modelo de Jenny (v2/jenny.glb).', e); }
  // Si el montaje ya se canceló (React en desarrollo monta, desmonta y vuelve a montar sobre el mismo canvas), no se crea
  // el renderizador: dos WebGLRenderer sobre un mismo canvas comparten contexto y liberar el primero dejaba el visor negro.
  if (opts.cancelled?.()) throw fail('JENNY_CANCELLED', 'Montaje cancelado.');

  // 2) WebGL
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: opts.background == null, preserveDrawingBuffer: !!opts.preserveDrawingBuffer });
    if (!renderer.getContext()) throw new Error('sin contexto');
  } catch (e) { throw fail('JENNY_NO_WEBGL', 'Este navegador no puede mostrar a Jenny en 3D (WebGL no disponible).', e); }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;       // colores de marca sin alterar

  const scene = new THREE.Scene();
  if (opts.background != null) scene.background = new THREE.Color(opts.background);
  const camera = new THREE.PerspectiveCamera(opts.fov ?? 24, 1, 0.1, 100);
  const env = studioEnvironment(renderer);
  scene.environment = env; scene.environmentIntensity = 0.42;
  scene.add(new THREE.HemisphereLight(0xfff4f6, 0x8f9ae0, 0.82));
  const key = new THREE.DirectionalLight(0xffe2e0, 1.2); key.position.set(-2.6, 8.5, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0x9eb2ff, 0.55); fill.position.set(5.5, 2.5, 2.5); scene.add(fill);
  const rim = new THREE.DirectionalLight(opts.rim ?? 0xb9a8ff, 0.5); rim.position.set(3.2, 3.2, -4.8); scene.add(rim);

  const holder = new THREE.Group(); holder.add(gltf.scene); scene.add(holder);
  const N = (n) => gltf.scene.getObjectByName(n);
  const head = N('Head'), torso = N('Torso');
  const arms = [-1, 1].map(s => { const k = s === 1 ? 'L' : 'R'; const sh = N('Shoulder' + k), el = N('Elbow' + k); return { s, sh, el, y0: sh ? sh.position.y : 0 }; });
  const faceNodes = [N('EyeL'), N('EyeR'), N('Mouth')].filter(Boolean);
  const morphMeshes = [];
  gltf.scene.traverse(o => { if (o.isMesh && o.morphTargetDictionary) morphMeshes.push(o); if (o.isMesh) o.frustumCulled = false; });
  // el visor lleva el degradado en el color y en la emisión: en web se sube la emisión y se bajan los reflejos del entorno
  gltf.scene.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Jenny_Visor') { o.material.emissive.setScalar(1); o.material.emissiveIntensity = 0.72; o.material.color.setScalar(0.4); o.material.envMapIntensity = 0.5; } });
  if (!head || arms.some(a => !a.sh || !a.el) || !morphMeshes.length) { renderer.dispose(); throw fail('JENNY_GLB', 'El modelo de Jenny no tiene la estructura esperada.'); }

  const shadowTex = radialTexture([[0, 'rgba(18,24,70,.5)'], [0.55, 'rgba(18,24,70,.18)'], [1, 'rgba(18,24,70,0)']]);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.004, 0.05); shadow.renderOrder = -1; scene.add(shadow);

  // ---- estado
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CH = ['sx', 'sy', 'sz', 'ex', 'ey', 'ez', 'up'];
  const cur = { hx: 0, hy: 0, hz: 0, lk: 1 }, tgt = { hx: 0, hy: 0, hz: 0, lk: 1 };
  for (const p of ['a', 'b']) CH.forEach((c, i) => { cur[p + c] = tgt[p + c] = ARM.rest[i]; });
  MORPHS.forEach(m => { cur['m_' + m] = tgt['m_' + m] = 0; });
  let userExpr = 'neutral', animExpr = null, action = { name: 'idle', t0: 0, dur: Infinity };
  let lookTx = 0, lookTy = 0, lookX = 0, lookY = 0, followLook = false;
  let blinkV = 0, nextBlink = 1.8, blinkT = -1;
  let framing = FRAMES[opts.framing] ? opts.framing : 'full';
  const fcur = { ...FRAMES[framing] }; let fAspect = 1, needs = true;
  const clock = { elapsedTime: 0, _l: performance.now(), getDelta() { const n = performance.now(), d = (n - this._l) / 1000; this._l = n; return d; } };

  function applyTargets() {
    const pose = POSES[action.name] || POSES.idle;
    for (const p of ['a', 'b']) { const k = via[p] ? 'rest' : pose[p]; CH.forEach((c, i) => { tgt[p + c] = ARM[k][i]; }); }
    tgt.hx = pose.hx; tgt.hy = pose.hy; tgt.hz = pose.hz; tgt.lk = pose.lk;
    const e = animExpr || userExpr;
    MORPHS.forEach(m => { tgt['m_' + m] = m === e ? 1 : 0; });
  }
  const via = { a: null, b: null }, armKey = { a: 'rest', b: 'rest' };
  function play(name) {
    if (!POSES[name]) return;
    for (const p of ['a', 'b']) {
      const k = POSES[name][p];
      via[p] = !reduce && k !== armKey[p] && k !== 'rest' && armKey[p] !== 'rest' ? clock.elapsedTime + VIA : null;
      armKey[p] = k;
    }
    action = { name, t0: clock.elapsedTime, dur: name === 'wave' ? 3.4 : name === 'happy' ? 2.2 : Infinity };
    animExpr = name === 'happy' || name === 'open' ? 'happy' : name === 'think' ? 'thinking' : null;
    applyTargets(); if (reduce) Object.assign(cur, tgt); needs = true;
  }
  function setExpression(name) { if (!EXPRESSIONS.includes(name)) return; userExpr = name; applyTargets(); if (reduce) Object.assign(cur, tgt); needs = true; }
  function lookAt(x, y) { lookTx = Math.max(-1, Math.min(1, +x || 0)); lookTy = Math.max(-1, Math.min(1, +y || 0)); needs = true; }
  function setFraming(name, immediate = false) { if (!FRAMES[name]) return; framing = name; if (immediate || reduce) Object.assign(fcur, FRAMES[name]); needs = true; }
  // con los brazos abiertos el encuadre de cuerpo entero se ensancha para que las manos no se corten
  const frameGoal = (k) => k !== 'w' ? FRAMES[framing][k]
    : framing === 'full' && (action.name === 'open' || action.name === 'happy' || action.name === 'wave') ? 5.5
    : framing === 'bust' && action.name !== 'idle' && action.name !== 'think' ? 4.6 : FRAMES[framing][k];
  const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

  function resize() {
    const w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); fAspect = w / h; needs = true;
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
  function updateCamera() {
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(fcur.h / 2 / t, fcur.w / 2 / (t * fAspect));
    camera.position.set(0, fcur.cy + fcur.h * 0.03, dist); camera.lookAt(0, fcur.cy, 0);
  }

  let raf = 0, visible = true, onPointer = null;
  if (opts.follow) {
    onPointer = (e) => {
      const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
      lookAt(((e.clientX - r.left) / r.width - 0.5) * 2.4, -((e.clientY - r.top) / r.height - 0.5) * 2.4); followLook = true;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }); io.observe(canvas);

  // Rendimiento adaptativo: nada se quita, solo se ajusta el coste. En reposo (sin gesto en curso) 30 fps no se distinguen de 60;
  // y si el equipo va justo (pocos núcleos o fotogramas lentos sostenidos) baja la resolución interna y se queda en 30 fps.
  const lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  let slow = lowEnd, lastRender = 0, slowFrames = 0, ratio = Math.min(devicePixelRatio || 1, lowEnd ? 1.25 : 1.5);
  renderer.setPixelRatio(ratio);
  function govern(ms) {
    if (slow && lowEnd) return;
    if (ms > 26) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
    if (!slow && slowFrames >= 30) { slow = true; ratio = Math.min(ratio, 1.25); renderer.setPixelRatio(ratio); resize(); }
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden || !visible) { clock.getDelta(); lastRender = 0; return; }
    const gap = Math.max(0, now - lastRender);
    const lastGap = lastRender ? gap : 0;
    const interval = reduce ? 0 : (slow || action.name === 'idle') ? 33 : 0;
    if (lastRender && gap < interval - 4) return;   // se salta el fotograma: el tiempo sigue acumulándose en getDelta
    lastRender = now;
    const t0 = performance.now();
    update(Math.min(clock.getDelta(), 0.1));
    // Coste del fotograma + lo que tardó de más respecto a su cadencia (la GPU integrada que va a 25-40 fps no se retrasaba más de 50 ms
    // por hueco y nunca se marcaba como lenta). El primer fotograma tras una pausa (gap enorme) no cuenta.
    const late = lastGap > 0 && lastGap < 400 ? Math.max(0, lastGap - Math.max(interval, 17)) : 0;
    if (!reduce) govern(performance.now() - t0 + late);
  }
  function update(dt) {
    clock.elapsedTime += dt; const t = clock.elapsedTime;
    if (reduce && !needs) return;
    for (const p of ['a', 'b']) if (via[p] !== null && t >= via[p]) { via[p] = null; applyTargets(); }
    if (t - action.t0 > action.dur) { action = { name: 'idle', t0: t, dur: Infinity }; animExpr = null; armKey.a = armKey.b = 'rest'; via.a = via.b = null; applyTargets(); if (reduce) Object.assign(cur, tgt); }

    let delta = 0;
    const rate = reduce ? 40 : 7;
    for (const k of Object.keys(tgt)) { const n = damp(cur[k], tgt[k], k[0] === 'm' ? 12 : rate, dt); delta = Math.max(delta, Math.abs(n - tgt[k]) * (k[0] === 'm' || k[0] === 'h' || k[0] === 'l' ? 1 : 0.02)); cur[k] = n; }
    lookX = damp(lookX, lookTx, 8, dt); lookY = damp(lookY, lookTy, 8, dt);
    delta = Math.max(delta, Math.abs(lookX - lookTx), Math.abs(lookY - lookTy));
    for (const k of Object.keys(FRAMES[framing])) { const goal = frameGoal(k); const n = damp(fcur[k], goal, 5, dt); delta = Math.max(delta, Math.abs(n - goal)); fcur[k] = n; }

    const m = reduce ? 0 : 1, at = t - action.t0;
    const breath = Math.sin(t * 1.7) * m, float = Math.sin(t * 1.25) * m;
    let bounce = 0, squash = 0, waveOsc = 0;
    if (action.name === 'happy' && !reduce) {
      const p = at * 2.6, k = Math.max(0, 1 - at / action.dur), ph = p % 1;
      bounce = Math.sin(ph * Math.PI) * 0.34 * (0.35 + 0.65 * k) * (p < 6 ? 1 : 0);
      squash = ph < 0.1 || ph > 0.92 ? 0.045 : 0;
    }
    if (action.name === 'wave' && !reduce) waveOsc = Math.sin(at * 10.5) * 18 * Math.min(1, at * 2.5);

    holder.position.y = float * 0.07 + bounce;
    holder.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);
    holder.rotation.y = action.name === 'idle' && !followLook ? Math.sin(t * 0.45) * 0.1 * m : 0;
    const sf = 1 - Math.min(0.35, holder.position.y * 0.7);
    shadow.scale.set(sf * (action.name === 'open' ? 1.08 : 1), sf, 1); shadow.material.opacity = 0.5 + 0.5 * sf;
    if (torso) torso.scale.set(1 + breath * 0.006, 1 + breath * 0.012, 1 + breath * 0.008);

    // cabeza (gira alrededor del centro del casco, dentro del aro del cuello)
    const lk = cur.lk;
    head.rotation.set(cur.hx - lookY * LOOK_PITCH * lk + Math.sin(t * 0.8) * 0.010 * m * lk, cur.hy + lookX * LOOK_YAW * lk + Math.sin(t * 0.6) * 0.025 * m * lk, cur.hz - lookX * LOOK_ROLL * lk);

    // brazos
    for (const A of arms) {
      const p = A.s === -1 ? 'a' : 'b', s = A.s;
      const sway = action.name === 'idle' ? Math.sin(t * 1.1 + s) * 1.2 * m : 0;
      const osc = p === 'a' ? waveOsc : 0;
      setBlenderEuler(A.sh, cur[p + 'sx'], s * (cur[p + 'sy'] + sway + osc * 0.25), s * cur[p + 'sz']);
      setBlenderEuler(A.el, cur[p + 'ex'], s * (cur[p + 'ey'] + osc), s * cur[p + 'ez']);
      A.sh.position.y = A.y0 + cur[p + 'up'];
    }

    // parpadeo (no cuando los ojos ya están cerrados por la expresión)
    if (!reduce && opts.blink !== false) {
      if (blinkT < 0 && t > nextBlink) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt; const p = blinkT / 0.18; blinkV = p < 0.5 ? p * 2 : Math.max(0, 2 - p * 2);
        if (p >= 1) { blinkT = -1; blinkV = 0; nextBlink = t + 2.2 + Math.random() * 3.2; if (Math.random() < 0.18) nextBlink = t + 0.28; }
      }
    }
    const b = blinkV * (1 - cur.m_happy);
    for (const mesh of morphMeshes) {
      const d = mesh.morphTargetDictionary, inf = mesh.morphTargetInfluences;
      for (const name of MORPHS) {
        if (d[name] === undefined) continue;
        inf[d[name]] = name === 'blink' ? cur.m_blink * (1 - b) + b : cur['m_' + name] * (1 - b);
      }
    }
    // mirada: los ojos y la boca se deslizan un poco sobre el visor
    const gy = lookX * 0.05, gx = -lookY * 0.04;
    faceNodes.forEach((n, i) => n.rotation.set(gx * (i === 2 ? 0.6 : 1), gy * (i === 2 ? 0.6 : 1), 0));

    updateCamera();
    opts.onFrame?.(t, holder);
    renderer.render(scene, camera);
    needs = reduce ? delta > 0.0005 : false;
  }

  applyTargets(); Object.assign(cur, tgt);
  play(ANIMATIONS.includes(opts.start) ? opts.start : 'idle'); Object.assign(cur, tgt);
  if (opts.expression) { setExpression(opts.expression); Object.assign(cur, tgt); }
  frame(performance.now());

  return {
    play, setExpression, lookAt, setFraming,
    jenny: holder, camera, scene, renderer,
    animations: ANIMATIONS.slice(), expressions: EXPRESSIONS.slice(),
    kind: 'blender-v2',
    advance(seconds = 1) { for (let i = 0; i < Math.round(seconds * 60); i++) update(1 / 60); },
    get action() { return action.name; },
    _debug: { cur, tgt, arms, head, morphMeshes },
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      if (onPointer) window.removeEventListener('pointermove', onPointer);
      gltf.scene.traverse(o => {
        if (!o.isMesh) return;
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => { for (const k of ['map', 'emissiveMap']) mt[k]?.dispose(); mt.dispose(); });
      });
      shadow.geometry.dispose(); shadow.material.dispose(); shadowTex.dispose(); env.dispose();
      renderer.dispose();
    },
  };
}
