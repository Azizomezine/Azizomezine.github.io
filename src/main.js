import './arch.js';

const stage = document.querySelector('.stage');
const canvas = stage.querySelector('canvas');
const controls = stage.querySelector('.controls');
const output = stage.querySelector('output');
const pause = stage.querySelector('.pause');
const [one, many] = JSON.parse(stage.dataset.count);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

// Text and links come first; three.js loads once the page is done.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
