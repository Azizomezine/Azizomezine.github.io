import { fr, en, links, site } from './content.js';
import { mask } from './mask.js';

// Curly apostrophes, and no line break before French punctuation or inside numbers.
const type = (s) => s.replace(/'/g, '’').replace(/ ([:?!;%$])/g, '\u00a0$1').replace(/(\d) (?=\d{3})/g, '$1\u00a0');
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const esc = (s) => html(type(s));
const each = (list, fn) => list.map(fn).join('');
const ext = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
// One box per word, so motion.js can move them. data-w keeps room for the word in bold.
const words = (s) => esc(s).split(' ').map((w) => `<span class="w" data-w="${w}">${w}</span>`).join(' ');
// Pictures of the film: 8 per second for computers, 4 for phones.
const still = (set, second) => `/assets/film/${set}/${String(second * { d: 8, m: 4 }[set] + 1).padStart(3, '0')}.webp`;

export const head = (t) => `
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="alternate" hreflang="fr" href="${site}${fr.path}">
<link rel="alternate" hreflang="en" href="${site}${en.path}">
<link rel="canonical" href="${site}${t.path}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:locale" content="${t.lang === 'fr' ? 'fr_FR' : 'en_GB'}">
<meta property="og:url" content="${site}${t.path}">
<meta property="og:image" content="${site}/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">`;

const arch = (t, d) => `
<figure class="arch arch-${d.id}" data-arch="${esc(JSON.stringify({ edges: d.edges, scenes: d.scenes.map((s) => s[1]), play: t.play, pause: t.pause }))}">
  <figcaption>${esc(d.label)}</figcaption>
  <div class="arch-controls">${each(d.scenes, ([name]) => `<button type="button" class="scene">${esc(name)}</button>`)}<button type="button" class="pause">${esc(t.pause)}</button></div>
  <div><ul class="map">${each(d.nodes, ([id, kind, name, detail]) => `<li class="node ${kind} n-${id}" data-id="${id}"><b>${esc(name)}</b><small>${esc(detail)}</small>${t.legend[kind] ? `<span class="sr"> (${esc(t.legend[kind])})</span>` : ''}</li>`)}</ul>
  <p class="say"></p></div>
  <ul class="legend" aria-hidden="true">${each(Object.entries(t.legend), ([kind, text]) => `<li><i class="${kind}"></i>${esc(text)}</li>`)}</ul>
</figure>`;

const film = (t) => `
<div class="band" aria-hidden="true"></div>
<section id="film" class="film" aria-label="${esc(t.film.name)}">
  <div class="film-frame">
    <a class="film-skip" href="#${t.results.id}">${esc(t.film.skip)}</a>
    <div class="screen">
      <canvas aria-hidden="true"></canvas>
      <p class="label">${esc(t.film.label)}</p>
      <ol class="scenes">${each(t.film.scenes, ([title, text, stills]) => `<li><h2 class="display">${words(title)}</h2><p>${esc(text)}</p><div class="stills">${each(stills, ([second, alt]) => `<figure><picture><source media="(max-aspect-ratio: 1/1)" srcset="${still('m', second)}" width="720" height="960"><img src="${still('d', second)}" width="1600" height="900" alt="${esc(alt)}" loading="lazy"></picture><figcaption class="label">${esc(t.film.still)}</figcaption></figure>`)}</div></li>`)}</ol>
    </div>
    <div class="me">
      <figure><img src="/portrait.webp" width="450" height="450" alt="${esc(t.contact.portrait)}" loading="lazy"><figcaption class="label">${esc(t.film.real)}</figcaption></figure>
      <p class="display">${words(t.film.end)}</p>
    </div>
    <i class="film-line" aria-hidden="true"></i>
  </div>
</section>`;

const results = ({ id, title, legend, items, first }, percent) => `
<section id="${id}" class="results">
  <div class="section-head"><h2>${esc(title)}</h2><p>${esc(legend)}</p></div>
  <ul>
    ${each(items, ([less, text, where]) => `<li><b class="figure">−${less}${percent}</b><svg class="bar" aria-hidden="true"><rect class="before" width="100%" height="100%"/><rect class="after" width="${100 - less}%" height="100%"/></svg><p>${esc(text)}<span class="place">${esc(where)}</span></p></li>`)}
    <li><b class="figure">${first[0]}</b><span class="cubes" aria-hidden="true">${'<i></i>'.repeat(first[0])}</span><p>${esc(first[1])}<span class="place">${esc(first[2])}</span></p></li>
  </ul>
</section>`;

const mission = ({ title, text, caption, pillars }) => `
<section class="mission">
  <h2 class="display">${words(title)}</h2>
  <p class="lead">${esc(text)}</p>
  <p class="place">${esc(caption)}</p>
  <ul class="pillars">${each(pillars, ([name, what, proof, href, second]) => `<li><img src="${still('d', second)}" width="1600" height="900" alt="" loading="lazy"><h3>${esc(name)}</h3><p>${esc(what)}</p><p class="links">${ext(href, proof)}</p></li>`)}</ul>
</section>`;

const demo = (d) => {
  // The demo masks exactly the text shown in its box, so the first result is already in the page.
  const text = type(d.text), { parts } = mask(text), count = parts.filter((p) => p.kind).length;
  return `
<div class="demo" data-demo="${esc(JSON.stringify({ order: d.order, hidden: d.hidden, found: d.found, none: d.none, trap: d.trapText }))}">
  <h4>${esc(d.title)}</h4>
  <div class="panes">
    <label>${esc(d.typed)}<textarea rows="7" maxlength="2000" spellcheck="false" autocomplete="off" data-lenis-prevent>${html(text)}</textarea></label>
    <div class="seen">${esc(d.seen)}<p class="masked">${each(parts, (p) => p.kind ? `<mark>${html(p.alias)}</mark>` : html(p.text))}</p></div>
  </div>
  <div class="controls"><button type="button" class="trap">${esc(d.trap)}</button><button type="button" class="quiet again">${esc(d.again)}</button><output class="found">${count} ${esc(d.found[1])}</output></div>
  <p class="note">${esc(d.note)}</p>
</div>`;
};

const actions = (t) => `<p class="actions"><a class="button" href="${t.cv}" download>${esc(t.hero.cv)}</a><a class="button quiet" href="${links.email}">${esc(t.hero.mail)}</a></p>`;

const team = (t) => `
<section class="team">
  <h2>${esc(t.team.title)}</h2>
  <div class="lists">
    <div><h3>${esc(t.team.done[0])}</h3><ul>${each(t.team.done[1], ([what, where]) => `<li>${esc(what)}<span class="place">${esc(where)}</span></li>`)}</ul></div>
    <div class="learn"><h3>${esc(t.team.learn[0])}</h3><ul>${each(t.team.learn[1], (what) => `<li>${esc(what)}</li>`)}</ul></div>
  </div>
  <p class="community">${esc(t.team.community)}</p>
  ${actions(t)}
</section>`;

const project = (t) => (p) => `
<article class="project${p.diagram ? ' wide' : ''}">
  <div class="project-text">
    <h3>${esc(p.name)}</h3>
    <p class="meta">${esc(p.meta)}</p>
    <p class="lead">${esc(p.text)}</p>
    ${p.model ? `<dl class="split"><div><dt>${esc(t.projects.model)}</dt><dd>${esc(p.model)}</dd></div><div class="control"><dt>${esc(t.projects.control)}</dt><dd>${esc(p.control)}</dd></div></dl>` : ''}
    <ul>${each(p.points, (x) => `<li>${esc(x)}</li>`)}</ul>
    <p class="meta">${esc(p.stack)}</p>
    ${p.links ? `<p class="links">${each(p.links, ([text, href]) => ext(href, text))}</p>` : ''}
    ${p.note ? `<p class="links"><span>${esc(p.note)}</span></p>` : ''}
  </div>
  ${p.diagram ? arch(t.diagrams, p.diagram) : ''}
  ${p.demo ? demo(p.demo) : ''}
  ${p.image ? `<img src="${p.image[0]}" width="${p.image[1]}" height="${p.image[2]}" alt="${esc(p.image[3])}" loading="lazy">` : ''}
</article>`;

const job = (t) => (j) => `
<article class="job" id="${j.id}">
  <div class="job-text">
    <p class="date">${esc(j.date)}</p>
    <h4>${esc(j.company)}</h4>
    <p class="role">${esc(j.role)}</p>
    <p class="place">${esc(j.context)}</p>
    <p>${esc(j.text)}</p>
    <ul>${each(j.points, (x) => `<li>${esc(x)}</li>`)}</ul>
  </div>
  <div class="job-view"><details class="fold" open><summary>${esc(t.background.open)}</summary>${arch(t.diagrams, j.diagram)}</details><p class="meta">${esc(j.stack)}</p></div>
</article>`;

const rows = (list) => `<ol class="rows">${each(list, ([date, role, place, text]) => `<li><span class="date">${esc(date)}</span><div><h4>${esc(role)}</h4><p class="place">${esc(place)}</p>${text ? `<p>${esc(text)}</p>` : ''}</div></li>`)}</ol>`;

export const page = (t) => {
  const b = t.background;
  const wins = b.awardList.filter((prize) => prize[3]); // those with a picture go on the badge
  return `
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="top">
  <a class="name" href="${t.path}">Aziz Omezine</a>
  <nav>${each(t.nav, ([href, text]) => `<a href="${href}">${esc(text)}</a>`)}<a href="${t.other.path}" hreflang="${t.other.lang}" lang="${t.other.lang}">${t.other.label}</a></nav>
</header>
<main id="main">
  <section class="hero">
    <div class="pitch">
      <h1>${esc(t.hero.h1).replace(/\S+-\S+/, '<span class="whole">$&</span>')}</h1>
      <p class="lead">${esc(t.hero.intro)}</p>
      ${actions(t)}
      <p class="links">${ext(links.github, 'GitHub')}${ext(links.linkedin, 'LinkedIn')}</p>
    </div>
    <figure class="stage" data-count='${JSON.stringify(t.scene.count)}' data-pause="${esc(t.scene.pause)}" data-play="${esc(t.scene.play)}">
      <canvas aria-hidden="true"></canvas>
      <figcaption>
        <p>${esc(t.scene.caption)}</p>
        <div class="controls" hidden>
          <button type="button" class="attack">${esc(t.scene.attack)}</button>
          <button type="button" class="pause">${esc(t.scene.pause)}</button>
          <output></output>
        </div>
      </figcaption>
    </figure>
  </section>
  <dl class="facts">${each(t.facts, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl>
  ${film(t)}
  ${results(t.results, t.lang === 'fr' ? '\u00a0%' : '%')}
  ${mission(t.mission)}

  <section id="${t.projects.id}">
    <div class="section-head"><h2>${esc(t.projects.title)}</h2><p class="lead">${esc(t.projects.intro)}</p></div>
    ${each(t.projects.items, project(t))}
  </section>
  ${team(t)}

  <section id="${b.id}">
    <h2>${esc(b.title)}</h2>
    <div class="story"><h3>${esc(b.story[0])}</h3><ol>${each(b.story[1], ([year, title, text]) => `<li><span class="date">${year}</span><h4>${esc(title)}</h4><p>${esc(text)}</p></li>`)}</ol></div>
    <h3 class="work">${esc(b.work)}</h3>
    ${each(b.jobs, job(t))}
    <div class="block"><h3>${esc(b.earlier)}</h3>${rows(b.others)}</div>
    <div class="block"><h3>${esc(b.school)}</h3>${rows(b.degrees)}</div>
    <div class="block"><h3>${esc(b.skills)}</h3><dl class="skills">${each(b.skillGroups, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v.join(', '))}</dd></div>`)}</dl></div>
    <div class="block"><h3>${esc(b.certs)}</h3><ul class="certs">${each(b.certList, ([name, by, href]) => `<li>${ext(href, name)}<span>${esc(by)}</span></li>`)}</ul></div>
    <div class="block"><h3>${esc(b.awards)}</h3><div class="awards">
      <div>
        <ol class="rows">${each(b.awardList, ([year, name, rank, photo]) => `<li${photo ? ` data-card="${wins.findIndex((win) => win[3] === photo) + 1}"` : ''}><span class="date">${year}</span><div><h4>${esc(name)}</h4><p class="place">${esc(rank)}</p></div></li>`)}</ol>
        <p class="paper"><span>${esc(b.paper[0])}</span><cite lang="en">${esc(b.paper[1])}</cite>${ext(links.paper, b.paper[2])}</p>
      </div>
      <div class="badge">
        <div class="hanger"><div class="pass" aria-live="polite">
          <article class="card owner"><img src="/badge-aziz.webp" width="230" height="230" alt="${esc(b.badge.photo)}" loading="lazy" draggable="false"><h4>Aziz Omezine</h4><p><b>${t.results.first[0]}</b> ${esc(b.badge.wins)}</p></article>
          ${each(wins, ([year, name, rank, photo, alt]) => `<article class="card" hidden><img src="/badge-${photo}.webp" width="480" height="600" alt="${esc(alt)}" loading="lazy" draggable="false"><h4>${esc(rank)}</h4><p>${esc(name)}, ${year}</p></article>`)}
        </div></div>
        <div class="controls" hidden><button class="turn quiet" type="button">${esc(b.badge.turn)}</button><p>${esc(b.badge.hint)}</p></div>
      </div>
    </div></div>
  </section>

  <section id="contact" class="contact">
    <img src="/portrait.webp" width="450" height="450" alt="${esc(t.contact.portrait)}" loading="lazy">
    <div>
      <h2>${esc(t.contact.title)}</h2>
      <p class="lead">${esc(t.contact.text)}</p>
      <p class="mail">${ext(links.email, links.emailText)}</p>
      <p class="links">${ext(links.linkedin, 'LinkedIn')}${ext(links.github, 'GitHub')}<a href="${t.cv}" download>${esc(t.hero.cv)}</a></p>
    </div>
  </section>
</main>
<p class="cta"><a class="button" href="${t.cv}" download>CV (PDF)</a><a class="button quiet" href="${links.email}">${esc(t.hero.mail)}</a></p>
<footer><p>${esc(t.honest)}</p><details><summary>${esc(t.legal[0])}</summary><p>${esc(t.legal[1])}</p><p>${ext('/licences.txt', t.legal[2])}</p></details></footer>`;
};

// The CV follows the design and rules agreed with the CY Tech adviser: one page, sober, security terms in bold.
const strong = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
export const cv = (t, phone) => {
  const r = t.resume, h = r.headings;
  const section = (title) => `<h2>${esc(title)}</h2>`;
  const table = (list) => each(list, ([k, v]) => `<div class="line"><b>${esc(k)}</b><span>${strong(v)}</span></div>`);
  return `
<header>
  <img class="face" src="./photo.webp" alt="">
  <div><h1>Aziz <b>OMEZINE</b></h1>
  <p class="aim">${esc(r.aim)}</p>
  <p>${esc(r.start)}</p>
  <p class="contact">${[phone, ext(links.email, links.emailText), ext(links.linkedin, 'linkedin.com/in/mohamedaziz-omezine'), ext(links.github, 'github.com/Azizomezine')].filter(Boolean).join(' | ')}</p></div>
  <img class="cfa" src="./logo-afi24.png" alt="AFi24">
</header>
${section(h.work)}${each(r.jobs, (j) => `<div class="job"><p><b>${esc(j.company)}</b><i>${esc(j.context)}</i></p><p><span>${esc(j.role)}</span><i>${esc(j.date)}</i></p><ul>${each(j.points, (x) => `<li>${strong(x)}</li>`)}</ul></div>`)}
${section(h.project)}<div class="job"><p><b>${esc(r.project.name)}</b><i>${esc(r.project.date)}</i></p><ul>${each(r.project.points, (x) => `<li>${strong(x)}</li>`)}</ul></div>
${section(h.school)}${each(r.school, ([place, city, title, date]) => `<div class="job"><p><b>${esc(place)}</b><i>${esc(city)}</i></p><p><span>${esc(title)}</span><i>${esc(date)}</i></p></div>`)}
${section(h.skills)}${table(r.skills)}
${section(h.awards)}${table(r.awards)}
${section(h.certs)}${table(r.certs)}
${section(h.languages)}${table(r.languages)}`;
};
