import {
  BoxGeometry, Color, DirectionalLight, Group, HemisphereLight, InstancedMesh, Mesh, MeshStandardMaterial,
  Object3D, OctahedronGeometry, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShadowMaterial, Vector3, WebGLRenderer,
} from 'three';
import { breathe } from './breathe.js';

// Requests drift in from the left without order, cross the gate at x = 0, and leave as a regular lattice.
// Attacks (red) reach the gate and are thrown back.
const small = matchMedia('(max-width: 56rem)').matches;
const ROWS = 6, DEPTH = small ? 4 : 6, LAYERS = 22, STEP = 0.62;
const COUNT = ROWS * DEPTH * LAYERS;
const LENGTH = LAYERS * STEP;
const ATTACKS = 48;
const GATE = { h: 5.2, d: 5.2, t: 0.12 };
const FIGURE = { size: 1.15, turn: -1.05 }; // turned towards the incoming data, half towards the visitor

const PENDING = new Color('#9fb3aa'), PASSED = new Color('#0f5c4c');
const FRAME = new Color('#0e2a25'), ALERT = new Color('#d8412f');

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rand = (min, max) => min + Math.random() * (max - min);

export async function createScene(canvas, { onBlocked, still }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // the shadows come in a second step
  await breathe();

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  scene.add(new HemisphereLight('#ffffff', '#b9cbc2', 2.2));
  const sun = new DirectionalLight('#ffffff', 2.6);
  sun.position.set(-5, 11, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 512 : 1024);
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7 });
  scene.add(sun);

  const floor = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.13 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -GATE.h / 2 - 0.02;
  floor.receiveShadow = true;
  scene.add(floor);

  const cubes = new InstancedMesh(new BoxGeometry(0.27, 0.27, 0.27), new MeshStandardMaterial({ roughness: 0.55 }), COUNT);
  cubes.castShadow = true;
  cubes.frustumCulled = false;
  scene.add(cubes);
  const noise = Array.from({ length: COUNT }, () => [rand(-1, 1), rand(-1, 1), rand(-1, 1), rand(0, 6.28), rand(0.6, 1.4)]);

  const shots = new InstancedMesh(new OctahedronGeometry(0.27), new MeshStandardMaterial({ color: ALERT, roughness: 0.4 }), ATTACKS);
  shots.castShadow = true;
  shots.frustumCulled = false;
  scene.add(shots);
  const attacks = Array.from({ length: ATTACKS }, () => ({ live: false }));

  const frameMaterial = new MeshStandardMaterial({ color: FRAME, roughness: 0.35 });
  const gate = new Group();
  for (const [h, d, y, z] of [
    [GATE.t, GATE.d, GATE.h / 2, 0], [GATE.t, GATE.d, -GATE.h / 2, 0],
    [GATE.h, GATE.t, 0, GATE.d / 2], [GATE.h, GATE.t, 0, -GATE.d / 2],
  ]) {
    const bar = new Mesh(new BoxGeometry(GATE.t, h, d), frameMaterial);
    bar.position.set(0, y, z);
    bar.castShadow = true;
    gate.add(bar);
  }
  const paneMaterial = new MeshStandardMaterial({ color: PASSED, transparent: true, opacity: 0.09, depthWrite: false });
  gate.add(new Mesh(new BoxGeometry(0.02, GATE.h, GATE.d), paneMaterial));
  scene.add(gate);

  const dummy = new Object3D(), tint = new Color();

  function placeCubes(time) {
    for (let i = 0; i < COUNT; i++) {
      const row = i % ROWS, col = Math.floor(i / ROWS) % DEPTH, layer = Math.floor(i / (ROWS * DEPTH));
      const [nx, ny, nz, phase, spin] = noise[i];
      const x = ((layer * STEP + time * 0.42) % LENGTH) - LENGTH / 2;
      const chaos = 1 - smooth(-3.4, -0.15, x);
      dummy.position.set(
        x + nx * chaos * 0.9,
        (row - (ROWS - 1) / 2) * STEP + (ny + Math.sin(time * 0.7 + phase) * 0.25) * chaos,
        (col - (DEPTH - 1) / 2) * STEP + (nz + Math.cos(time * 0.6 + phase) * 0.25) * chaos,
      );
      dummy.rotation.set(chaos * (phase + time * 0.5 * spin), chaos * (phase * 2 + time * 0.4 * spin), 0);
      // Both ends shrink to nothing so the loop has no visible jump.
      dummy.scale.setScalar(smooth(-LENGTH / 2 + 1, -LENGTH / 2 + 2.8, x) * (1 - smooth(LENGTH / 2 - 1.6, LENGTH / 2, x)));
      dummy.updateMatrix();
      cubes.setMatrixAt(i, dummy.matrix);
      cubes.setColorAt(i, tint.lerpColors(PASSED, PENDING, smooth(-0.1, 0.5, -x)));
    }
    cubes.instanceMatrix.needsUpdate = true;
    cubes.instanceColor.needsUpdate = true;
  }

  let heat = 0;
  function moveAttacks(dt) {
    attacks.forEach((a, i) => {
      if (a.live) {
        if (a.hit) { a.vy -= 7 * dt; a.life -= dt * 0.7; }
        a.x += a.vx * dt; a.y += a.vy * dt; a.z += a.vz * dt; a.spin += dt * 5;
        if (!a.hit && a.x > -0.3) {
          Object.assign(a, { hit: true, x: -0.3, vx: rand(-4.2, -2), vy: rand(0.5, 3), vz: rand(-1.6, 1.6) });
          heat = 1;
          onBlocked();
        }
        if (a.life <= 0) a.live = false;
      }
      dummy.position.set(a.x || 0, Math.max(a.y || 0, -GATE.h / 2 + 0.2), a.z || 0);
      dummy.rotation.set(a.spin || 0, (a.spin || 0) * 0.7, 0);
      dummy.scale.setScalar(a.live ? Math.min(1, a.life * 1.6) : 0);
      dummy.updateMatrix();
      shots.setMatrixAt(i, dummy.matrix);
    });
    shots.instanceMatrix.needsUpdate = true;
    heat = Math.max(0, heat - dt * 1.8);
    frameMaterial.color.lerpColors(FRAME, ALERT, heat);
    paneMaterial.color.lerpColors(PASSED, ALERT, heat);
    paneMaterial.opacity = 0.09 + heat * 0.2;
  }

  function attack(n) {
    for (const a of attacks.filter((s) => !s.live).slice(0, n)) {
      Object.assign(a, { live: true, hit: false, life: 1, spin: rand(0, 6), x: rand(-6.2, -4.8), y: rand(-1.9, 1.9), z: rand(-1.9, 1.9), vx: rand(4, 6.5), vy: 0, vz: 0 });
    }
  }

  // Aziz in 3D, beside the gate: watches the visitor, and raises a hand while attacks are being stopped.
  let aziz, head, arm, age = 0, raised = 0;
  const hinge = new Vector3(), outward = new Quaternion();
  async function addFigure() {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    const { scene: figure } = await new GLTFLoader().loadAsync('/assets/aziz.glb');
    figure.traverse((o) => { o.castShadow = o.receiveShadow = true; });
    figure.position.set(-0.9, -GATE.h / 2, 4.7);
    figure.rotation.y = FIGURE.turn;
    head = figure.getObjectByName('head');
    head.rotation.order = 'YXZ'; // turn first, then tip
    arm = figure.getObjectByName('arm_right');
    hinge.fromArray(arm.userData.axis).normalize();
    await renderer.compileAsync(figure, camera, scene);
    aziz = figure;
    moveFigure(still ? 10 : 0);
    scene.add(aziz);
    draw();
  }
  function moveFigure(dt) {
    if (!aziz) return;
    age += dt;
    aziz.scale.setScalar(FIGURE.size * smooth(-0.01, 0.6, age)); // grows into place, like the cubes
    const look = Math.max(-0.7, Math.min(0.7, view.yaw + view.drag - FIGURE.turn + view.x * 0.35));
    head.rotation.y += (look - head.rotation.y) * Math.min(1, dt * 5);
    head.rotation.x += (view.y * 0.06 - 0.06 - head.rotation.x) * Math.min(1, dt * 5); // the neck allows 7 degrees
    const alarm = heat > 0 || attacks.some((a) => a.live && !a.hit && a.x > -3.5);
    raised = Math.max(0, Math.min(1, raised + (alarm ? dt / 0.35 : -dt / 0.8)));
    const lift = smooth(0, 1, raised); // the arm rises out to the side, never straight ahead
    outward.setFromAxisAngle(Object3D.DEFAULT_UP, -0.8 * Math.sin(Math.PI * lift));
    arm.quaternion.setFromAxisAngle(hinge, 2.62 * lift).premultiply(outward);
  }

  const view = { yaw: -0.62, drag: 0, px: 0, py: 0, x: 0, y: 0 };
  function aim(ease) {
    view.x += (view.px - view.x) * ease;
    view.y += (view.py - view.y) * ease;
    const yaw = view.yaw + view.drag + view.x * 0.14;
    const r = camera.aspect < 1 ? 25 : 20 * Math.max(1, 1.6 / camera.aspect); // further away on squarer screens, clear of the text
    camera.position.set(Math.sin(yaw) * r, 5.2 - view.y * 1.3, Math.cos(yaw) * r);
    camera.lookAt(0, 0, 0);
  }

  const draw = () => renderer.render(scene, camera);
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Wide layout: slide the scene right, clear of the text.
    if (w >= 896) camera.setViewOffset(w, h, -w * (w < 1280 ? 0.25 : 0.22), -h * 0.07, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    aim(1);
    draw();
  }

  let time = 6, last = 0, next = 2.5;
  function tick(now) {
    // The first frame can be stamped before run() was called, so dt is clamped at both ends.
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    time += dt;
    if ((next -= dt) < 0) { attack(1); next = rand(3, 5); }
    placeCubes(time);
    moveAttacks(dt);
    moveFigure(dt);
    aim(0.06);
    draw();
  }

  placeCubes(time);
  if (still) attacks.slice(0, 7).forEach((a) => Object.assign(a, { live: true, hit: true, life: 1, spin: rand(0, 6), x: rand(-1.6, -0.4), y: rand(-1.9, 1.9), z: rand(-1.9, 1.9) }));
  moveAttacks(0);
  await breathe();
  await renderer.compileAsync(scene, camera); // keeps the page responsive while shaders compile
  await breathe();
  resize();
  await breathe();
  renderer.shadowMap.autoUpdate = true;
  draw();
  new ResizeObserver(resize).observe(canvas);
  // The figure comes once the cubes are on screen, and the scene works without it.
  addFigure().catch((error) => console.warn('3D figure unavailable', error));

  if (!still) {
    addEventListener('pointermove', (e) => { view.px = (e.clientX / innerWidth) * 2 - 1; view.py = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
    let from = null;
    canvas.addEventListener('pointerdown', (e) => { from = e.clientX - view.drag * 300; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (from !== null) { view.drag = Math.max(-0.7, Math.min(1.7, (e.clientX - from) / 300)); if (!running) { aim(1); draw(); } } });
    for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { from = null; });
  }

  let running = false;
  return {
    attack,
    run(on) {
      if (still || on === running) return;
      running = on;
      last = performance.now();
      renderer.setAnimationLoop(on ? tick : null);
    },
  };
}
