import './arch.js';
import { startBadge } from './badge.js';

const stage = document.querySelector('.stage');
const canvas = stage.querySelector('canvas');
const controls = stage.querySelector('.controls');
const output = stage.querySelector('output');
const pause = stage.querySelector('.pause');
const [one, many] = JSON.parse(stage.dataset.count);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const warn = (error) => console.warn(error);

// Still pictures instead of the film for reduced motion, data savers and slow connections.
const { saveData, effectiveType } = navigator.connection ?? {};
if (still || saveData || /2g|3g/.test(effectiveType)) document.querySelector('.film').classList.add('flat');

let blocked = 0, paused = false, visible = true;

async function start() {
  let scene;
  try {
    const { createScene } = await import('./scene.js');
    scene = await createScene(canvas, {
      still,
      onBlocked() {
        blocked++;
        output.textContent = `${blocked} ${blocked === 1 ? one : many}`;
      },
    });
  } catch (error) {
    // No WebGL: the page works without the scene.
    console.warn('3D scene unavailable', error);
    stage.remove();
    return;
  }
  stage.classList.add('ready');
  if (still) return;

  const update = () => scene.run(visible && !paused && !document.hidden);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  const setPaused = (value) => {
    paused = value;
    pause.textContent = paused ? stage.dataset.play : stage.dataset.pause;
    update();
  };
  pause.addEventListener('click', () => setPaused(!paused));
  stage.querySelector('.attack').addEventListener('click', () => { setPaused(false); scene.attack(14); });
  controls.hidden = false;
  update();
}

// Text and links come first, then the 3D scene, then the film and the rest of the motion.
const begin = async () => {
  await start();
  if (!still) import('./motion.js').then((motion) => motion.startMotion()).catch(warn);
};
if (document.readyState === 'complete') begin();
else addEventListener('load', begin, { once: true });

// The CV and the email follow the visitor, except where the page already shows them.
const cta = document.querySelector('.cta'), shown = new Map();
const watch = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) shown.set(target, isIntersecting);
  cta.classList.toggle('on', ![...shown.values()].includes(true));
});
document.querySelectorAll('.hero .actions, .contact').forEach((el) => watch.observe(el));

// On small screens the diagrams of the jobs start folded.
const wide = matchMedia('(min-width: 56rem)');
const fold = () => document.querySelectorAll('.fold').forEach((el) => { el.open = wide.matches; });
wide.addEventListener('change', fold);
fold();

startBadge(document.querySelector('.badge'), still);

// The names are only loaded once someone tries the demo.
const demo = document.querySelector('.demo'), message = demo.querySelector('textarea');
const show = () => import('./mask.js').then(({ showMask }) => showMask(demo)).catch(warn);
const write = (text) => { message.value = text; show(); };
message.addEventListener('focus', () => import('./mask.js').catch(warn), { once: true });
message.addEventListener('input', show);
demo.querySelector('.trap').addEventListener('click', () => write(`${message.value.trimEnd()} ${JSON.parse(demo.dataset.demo).trap}`.trim()));
demo.querySelector('.again').addEventListener('click', () => write(message.defaultValue));
