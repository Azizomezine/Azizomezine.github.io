// Draws the lines between the HTML nodes of each .arch diagram and plays its scenes.
const NS = 'http://www.w3.org/2000/svg';
const PERIOD = 1100; // ms for a dot to cross a line
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg = (name, attrs, parent) => {
  const el = document.createElementNS(NS, name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return parent.appendChild(el);
};
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

// The smaller box keeps its centre, the larger one lines up with it.
function align(a0, a1, b0, b1) {
  const ca = (a0 + a1) / 2, cb = (b0 + b1) / 2, pad = 14;
  return a1 - a0 > b1 - b0 + 8 ? [clamp(cb, a0 + pad, a1 - pad), cb] : b1 - b0 > a1 - a0 + 8 ? [ca, clamp(ca, b0 + pad, b1 - pad)] : [ca, cb];
}
function curve(a, b) {
  if (a.right <= b.left || b.right <= a.left) {
    const [y1, y2] = align(a.top, a.bottom, b.top, b.bottom);
    const [x1, x2] = a.right <= b.left ? [a.right, b.left] : [a.left, b.right];
    const m = (x1 + x2) / 2;
    return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
  }
  const [x1, x2] = align(a.left, a.right, b.left, b.right);
  const [y1, y2] = a.bottom <= b.top ? [a.bottom, b.top] : [a.top, b.bottom];
  const m = (y1 + y2) / 2;
  return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
}

function start(root) {
  const { edges, scenes, play, pause } = JSON.parse(root.dataset.arch);
  const map = root.querySelector('.map'), say = root.querySelector('.say'), pauseButton = root.querySelector('.pause');
  const buttons = [...root.querySelectorAll('.scene')];
  const nodes = Object.fromEntries([...map.querySelectorAll('.node')].map((n) => [n.dataset.id, n]));
  const lines = svg('svg', { class: 'lines', 'aria-hidden': 'true' }, map);
  const paths = Object.fromEntries(edges.split(' ').map((e) => [e, svg('path', { class: 'line' }, lines)]));
  const dots = Array.from({ length: 9 }, () => svg('circle', { r: 5, class: 'dot' }, lines));
  const tags = Array.from({ length: 3 }, () => Object.assign(document.createElement('span'), { className: 'tag', hidden: true, ariaHidden: 'true' }));
  map.append(...tags);

  const box = (n) => ({ left: n.offsetLeft, top: n.offsetTop, right: n.offsetLeft + n.offsetWidth, bottom: n.offsetTop + n.offsetHeight });
  const place = () => tags.forEach((tag) => {
    if (tag.hidden) return;
    const n = box(tag.node);
    tag.style.left = `${clamp((n.left + n.right - tag.offsetWidth) / 2, 0, map.clientWidth - tag.offsetWidth)}px`;
    tag.style.top = `${n.top - tag.offsetHeight * 0.7}px`;
  });
  new ResizeObserver(() => {
    for (const e in paths) paths[e].setAttribute('d', curve(...e.split('>').map((id) => box(nodes[id]))));
    place();
  }).observe(map);

  let scene = 0, hop = 0, time = 0, last = 0, frame = 0, paused = false, visible = false, routes = [];
  const reset = () => {
    Object.values(paths).forEach((p) => p.removeAttribute('data-tone'));
    Object.values(nodes).forEach((n) => n.classList.remove('on'));
    tags.forEach((t) => { t.hidden = true; });
  };
  const show = () => {
    const [route, tone, text, caption] = scenes[scene][hop];
    reset();
    routes = route.split(' ').map((edge, i) => {
      const [from, to] = edge.split('>'), back = !paths[edge];
      const path = paths[edge] ?? paths[`${to}>${from}`];
      path.dataset.tone = tone;
      nodes[from].classList.add('on');
      nodes[to].classList.add('on');
      const tag = tags.find((t) => !t.hidden && t.node === nodes[to]) ?? tags[i];
      Object.assign(tag, { node: nodes[to], hidden: false, textContent: text });
      tag.dataset.tone = tone;
      return { path, back };
    });
    dots.forEach((d) => { d.dataset.tone = tone; });
    place();
    say.textContent = caption;
  };
  const tick = (now) => {
    const dt = Math.min(now - last, 50);
    last = now;
    time += dt;
    // Each step stays long enough to read its sentence.
    if (time > 1300 + 24 * scenes[scene][hop][3].length) {
      time = 0;
      hop = (hop + 1) % scenes[scene].length;
      show();
    }
    dots.forEach((dot, i) => {
      const r = routes[Math.floor(i / 3)], t = time / PERIOD - (i % 3) / 3;
      dot.style.opacity = r && t > 0 ? 1 : 0;
      if (!r || t <= 0) return;
      const p = r.path.getPointAtLength(r.path.getTotalLength() * (r.back ? 1 - (t % 1) : t % 1));
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
    });
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    const run = visible && !paused && !document.hidden && !still;
    root.classList.toggle('running', run);
    cancelAnimationFrame(frame);
    if (run) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };
  const choose = (i) => {
    scene = i; hop = 0; time = 0;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    if (!still) return show();
    // Without motion: light the whole path and give the full story.
    reset();
    for (const [route, tone] of scenes[i]) for (const edge of route.split(' ')) {
      const [from, to] = edge.split('>');
      (paths[edge] ?? paths[`${to}>${from}`]).dataset.tone = tone;
      nodes[from].classList.add('on'); nodes[to].classList.add('on');
    }
    say.textContent = scenes[i].map((h) => h[3]).join(' ');
  };
  const setPaused = (value) => { paused = value; pauseButton.textContent = value ? play : pause; update(); };
  buttons.forEach((b, i) => b.addEventListener('click', () => { choose(i); setPaused(false); }));
  pauseButton.addEventListener('click', () => setPaused(!paused));
  pauseButton.hidden = still;
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.15 }).observe(map);
  root.classList.add('ready');
  choose(0);
}

// Each diagram is set up just before it scrolls into view.
const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (isIntersecting) { near.unobserve(target); start(target); }
}), { rootMargin: '500px' });
document.querySelectorAll('.arch').forEach((el) => near.observe(el));
