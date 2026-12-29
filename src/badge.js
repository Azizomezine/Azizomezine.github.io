// The event pass next to the awards: drag it and it swings, click it and it turns to the next win.

// One step of the pendulum. Angles in degrees, time in seconds.
export const swing = ({ angle, speed }, dt) => {
  speed += (-45 * angle - 2.4 * speed) * dt;
  return { angle: angle + speed * dt, speed };
};

export function startBadge(root, still) {
  const hanger = root.querySelector('.hanger'), pass = root.querySelector('.pass'), cards = [...pass.children];
  let current = 0, turn = 0;

  const picks = [...root.closest('.awards').querySelectorAll('[data-card]')].map((row) => {
    const title = row.querySelector('h4'), pick = document.createElement('button');
    pick.className = 'pick';
    pick.append(...title.childNodes);
    title.append(pick);
    pick.addEventListener('click', () => {
      show(+row.dataset.card);
      root.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    });
    return [pick, +row.dataset.card];
  });

  function show(next) {
    if (next === current) return;
    turn += 180;
    cards.forEach((card, i) => {
      card.hidden = i !== next && i !== current; // the old side stays until it has turned away
      card.ariaHidden = i === next ? null : 'true';
    });
    cards[next].classList.toggle('back', turn % 360 !== 0);
    pass.style.transform = `rotateY(${turn}deg)`;
    current = next;
    for (const [pick, card] of picks) pick.ariaCurrent = card === current ? 'true' : null;
  }
  const following = () => show((current + 1) % cards.length);
  root.querySelector('.turn').addEventListener('click', following);
  root.querySelector('.controls').hidden = false;
  if (still) root.querySelector('.controls p').remove(); // nothing swings

  let state = { angle: 0, speed: 0 }, held = null, moved = false, frame = 0, last = 0;
  const paint = () => { hanger.style.transform = `rotate(${state.angle}deg)`; };
  const tick = (now) => {
    state = swing(state, Math.min((now - last) / 1000, 0.03));
    last = now;
    const resting = Math.abs(state.angle) < 0.05 && Math.abs(state.speed) < 0.5;
    if (resting) state = { angle: 0, speed: 0 };
    paint();
    frame = resting ? 0 : requestAnimationFrame(tick);
  };
  const release = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };

  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    pass.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); // ready before the first turn
    if (!still) { state.speed = 55; release(); }
  }, { threshold: 0.4 }).observe(root);

  pass.addEventListener('click', () => { if (!moved) following(); });
  pass.addEventListener('pointerdown', (event) => {
    moved = false;
    if (still || event.button) return;
    held = { x: event.clientX, angle: state.angle };
  });
  pass.addEventListener('pointermove', (event) => {
    if (!held) return;
    const shift = event.clientX - held.x;
    if (!moved && Math.abs(shift) < 6) return;
    if (!moved) { moved = true; pass.setPointerCapture(event.pointerId); cancelAnimationFrame(frame); frame = 0; }
    const angle = Math.max(-38, Math.min(38, held.angle - shift / 6));
    state = { angle, speed: (angle - state.angle) * 30 };
    paint();
  });
  const drop = () => { if (held && moved) release(); held = null; };
  for (const end of ['pointerup', 'pointercancel', 'pointerleave']) pass.addEventListener(end, drop);
}
