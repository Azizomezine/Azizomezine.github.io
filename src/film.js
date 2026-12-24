// The film is a set of pictures, and the scroll chooses which one is drawn.
const SETS = { d: { n: 236, w: 1600, h: 900, near: 8 }, m: { n: 118, w: 720, h: 960, near: 5 } };

// Every 16th picture first, then every 8th, 4th, 2nd, then the rest: the film can be watched long before it is all there.
export const order = (n) => [...new Set([16, 8, 4, 2, 1].flatMap((step) => Array.from({ length: Math.ceil(n / step) }, (_, i) => i * step)))];
export const frameAt = (progress, n) => Math.min(n - 1, Math.max(0, Math.floor(progress * n)));
export const nearest = (ready, wanted) => ready.reduce((best, i) => (best < 0 || Math.abs(i - wanted) < Math.abs(best - wanted) ? i : best), -1);

export function createFilm(canvas, name, onFail) {
  const { n, w, h, near } = SETS[name], context = canvas.getContext('2d'), queue = order(n);
  const files = [], pictures = new Map(); // a picture is null while it is being decoded
  let wanted = 0, shown = -1, room = near, failed = 0;
  Object.assign(canvas, { width: w, height: h });

  // Only the pictures around the current one stay decoded: all of them would need more than a gigabyte.
  const decode = () => {
    for (const [i, picture] of pictures) if (Math.abs(i - wanted) > room) { picture?.close(); pictures.delete(i); }
    for (let i = Math.max(0, wanted - room); i <= Math.min(n - 1, wanted + room); i++) {
      if (!files[i] || pictures.has(i)) continue;
      pictures.set(i, null);
      createImageBitmap(files[i]).then((picture) => { if (pictures.get(i) === null) pictures.set(i, picture); else picture.close(); }, () => {});
    }
  };
  const load = async (count) => {
    const next = async () => {
      while (queue.length && count-- > 0) {
        const i = queue.shift();
        try {
          const answer = await fetch(`/assets/film/${name}/${String(i + 1).padStart(3, '0')}.webp`);
          if (!answer.ok) throw new Error(answer.status);
          files[i] = await answer.blob();
          if (Math.abs(i - wanted) <= room) decode();
        } catch {
          if (++failed * 10 > n && queue.length) { queue.length = 0; onFail(); }
        }
      }
    };
    await Promise.all(Array.from({ length: 6 }, next));
  };
  return {
    load,
    show(progress) { const i = frameAt(progress, n); if (i !== wanted) { wanted = i; decode(); } },
    // Away from the film, one decoded picture is enough.
    rest(away) { room = away ? 0 : near; decode(); },
    draw() {
      if (shown === wanted) return;
      const i = nearest([...pictures.keys()].filter((k) => pictures.get(k)), wanted);
      if (i < 0 || i === shown) return;
      context.drawImage(pictures.get(i), 0, 0);
      shown = i;
    },
  };
}
