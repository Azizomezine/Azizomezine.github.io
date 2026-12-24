// Everything the scroll moves. Loaded after the 3D scene, and never when the visitor prefers less motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { breathe } from './breathe.js';
import { createFilm } from './film.js';

gsap.registerPlugin(ScrollTrigger);

// Where words wait before they fall into line: right and down in ems, turn in degrees. Fixed, so every visitor sees the same page.
const MESS = [[-0.32, 0.24, -9], [0.22, -0.36, 7], [-0.12, 0.3, 11], [0.3, 0.12, -6], [-0.2, -0.4, 5], [0.12, 0.28, -12], [0.26, -0.24, 10]];
function settle(timeline, block, at, length) {
  const list = block.querySelectorAll('.w'), em = parseFloat(getComputedStyle(list[0]).fontSize);
  list.forEach((word, i) => {
    const [right, down, turn] = MESS[i % MESS.length];
    timeline.fromTo(word, { x: right * em, y: down * em, rotation: turn, fontWeight: 400 },
      { x: 0, y: 0, rotation: 0, fontWeight: 700, ease: 'power3.out', duration: length * 0.6, immediateRender: true }, at + length * 0.4 * i / list.length);
  });
}

// Positions are percentages of the film's scroll. The pictures use the first 86, then the gate line uncovers the real photo.
const PICTURES = 86;
function playFilm(root) {
  const tall = matchMedia('(max-aspect-ratio: 1/1)').matches;
  const [first, second, third] = root.querySelectorAll('.scenes li'), screen = root.querySelector('.screen'), line = root.querySelector('.film-line');
  root.classList.toggle('tall', tall);
  const film = createFilm(root.querySelector('canvas'), tall ? 'm' : 'd', () => {
    root.classList.add('flat');
    scenes.revert();
    ScrollTrigger.refresh();
  });
  const scenes = gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: ({ progress }) => film.show(progress * 100 / PICTURES),
        onToggle: ({ isActive }) => film.rest(!isActive),
      },
    });
    const fade = (block, from, to, at) => timeline.fromTo(block, { opacity: from }, { opacity: to, duration: 3, immediateRender: from === 0 }, at);
    settle(timeline, first, 1, 11); fade(first, 1, 0, 25);
    fade(second, 0, 1, 28); settle(timeline, second, 29, 11); fade(second, 1, 0, 54);
    fade(third, 0, 1, 63); settle(timeline, third, 64, 11);
    // The veil behind the words is dark in the fog, then pale in daylight.
    timeline.fromTo(screen, { '--dark': 1, '--pale': 0 }, { '--dark': 0, '--pale': 1, duration: 7 }, 57);
    timeline.fromTo(line, { opacity: 0 }, { opacity: 1, duration: 1 }, PICTURES);
    timeline.fromTo(screen, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 100%)', duration: 9 }, PICTURES + 1);
    timeline.fromTo(line, { xPercent: 0 }, { xPercent: 100, duration: 9 }, PICTURES + 1);
    timeline.to(line, { opacity: 0, duration: 1 }, PICTURES + 10);
    settle(timeline, root.querySelector('.me'), PICTURES + 4, 8);
    timeline.set({}, {}, 100);
  }, root);

  // A few pictures once the page is idle, the others when the visitor starts to scroll.
  const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 200));
  idle(async () => {
    await film.load(15);
    if (scrollY > 0) film.load(Infinity);
    else addEventListener('scroll', () => film.load(Infinity), { once: true, passive: true });
  });
  return film.draw;
}

export async function startMotion() {
  const media = gsap.matchMedia();
  const step = (run) => breathe().then(() => media.add('(prefers-reduced-motion: no-preference)', run));

  await step(() => {
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const root = document.querySelector('.film');
    // The style sheet decides between the film and its stills.
    const draw = getComputedStyle(root.querySelector('.film-frame')).position === 'sticky' ? playFilm(root) : () => {};
    const tick = (time) => { lenis.raf(time * 1000); draw(); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  });

  await step(() => {
    // Results start as they were before, then shrink to what is left.
    const results = { trigger: '.results ul', start: 'top 75%', once: true };
    gsap.from('.results .after', { attr: { width: '100%' }, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: results });
    gsap.from('.cubes i', { y: -48, rotation: (i) => MESS[i][2] * 5, opacity: 0, duration: 0.6, stagger: 0.09, delay: 0.4, ease: 'power3.out', scrollTrigger: { ...results } });
  });

  await step(() => {
    const statement = document.querySelector('.mission .display');
    settle(gsap.timeline({ scrollTrigger: { trigger: statement, start: 'top 85%', end: 'bottom 50%', scrub: true } }), statement, 0, 1);
  });
}
