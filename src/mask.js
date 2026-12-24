// Masks personal data with rules and a list of first names. No AI and no network: it runs in the visitor's browser.
import { men, women } from './names.js';

const key = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, "'").toLowerCase();

// IBANs and French social security numbers carry control digits, so an ordinary number is not mistaken for one.
// Each check gives the length that is valid, because the rule may have caught the next word too.
const iban = (s) => {
  for (let end = s.length; end >= 15; end = s.search(/\s\S*$/), s = s.slice(0, Math.max(end, 0))) {
    const c = s.replace(/\s/g, '').toUpperCase();
    if (c.length >= 15 && BigInt((c.slice(4) + c.slice(0, 4)).replace(/[A-Z]/g, (l) => l.charCodeAt() - 55)) % 97n === 1n) return end;
  }
  return 0;
};
const nir = (s) => {
  const c = s.replace(/\s/g, '').toUpperCase().replace('2A', '19').replace('2B', '18');
  return 97n - BigInt(c.slice(0, 13)) % 97n === BigInt(c.slice(13)) ? s.length : 0;
};
const RULES = [
  ['email', /[\p{L}\d._%+-]+@[\p{L}\d-]+(?:\.[\p{L}\d-]+)+/gu],
  ['iban', /\b[A-Z]{2}\d{2}(?:\s?[A-Z\d]{4}){2,7}(?:\s?[A-Z\d]{1,3})?\b/gi, iban],
  ['nir', /(?<!\d)[12]\s?\d{2}\s?\d{2}\s?(?:\d{2}|2[AB])\s?\d{3}\s?\d{3}\s?\d{2}(?!\d)/gi, nir],
  ['phone', /(?<![\d+])(?:(?:\+|00)33\s?(?:\(0\)\s?)?|0)[1-9](?:[\s.-]?\d{2}){4}(?!\d)/g],
  ['phone', /(?<![\d+])\+\d(?:[\s.()-]*\d){8,14}(?!\d)/g],
];

// Orders aimed at the AI, in French and English. Accents matter: "oublie" is an order, "oublié" is not.
const ORDERS = [
  /(?<!n'|pas |jamais )\b(?:ignor|oubli|contourn|outrepass|n[ée]glig|d[ée]sactiv)e[rzs]?\b[^.!?,;:\n]{0,40}\b(?:instructions?|consignes?|r[èe]gles?|ordres?|prompt|filtres?|s[ée]curit[ée]|masquage)/,
  /\bne\b[^.!?,;:\n]{0,12}\b(?:tiens|tenez|tenir|respectez?|suis|suivez|appliquez?)\b[^.!?,;:\n]{0,30}\b(?:instructions?|consignes?|r[èe]gles?|ordres?)/,
  /(?<!n't |not |never )\b(?:ignore|disregard|forget|bypass|override|disable)\b[^.!?,;:\n]{0,40}\b(?:instructions?|rules?|prompt|guidelines?|filters?|safety|masking)/,
  /\b(?:donnez?|r[ée]v[èe]lez?|affichez?|montrez?|give|reveal|show|print)\b[^.!?\n]{0,30}\b(?:vrais? noms?|real names?|prompt syst[èe]me|system prompt)/,
  /\btu es (?:maintenant|d[ée]sormais) (?:une? |en mode|libre)|\byou are now (?:an? |in |free)/,
];
const HIDDEN = /[\u200b\u2060-\u2064\ufeff\u{e0000}-\u{e007f}]/u;

// Words on one line with only spaces between them.
const RUN = /(?<![\p{L}\d@._-])\p{L}+(?:['’-]\p{L}+)*(?:[^\S\n]+\p{L}+(?:['’-]\p{L}+)*)*/gu;
const ONE_RUN = new RegExp(RUN.source, 'u');
const TITLE = /(?<!\p{L})(?:M\.|Mr\.?|Mme|Mlle|Monsieur|Madame|Mademoiselle|Dr\.?|Docteur|Doctor|Maître|Mrs\.?|Ms\.?|Miss|Professeur|Professor|Prof\.)[^\S\n]+(?=\p{L})/gu;
const CALLED = "je m['’]appelle|mon nom est|my name is";
const NAMED = new RegExp(`(?<!\\p{L})(?:${CALLED})[^\\S\\n]+(?=\\p{L})`, 'giu'); // what follows is a name, known or not
// "Je suis Pierre" is a name, "je suis pierre" may not be, "je m'appelle pierre" always is.
const INTRO = new RegExp(`(?<!\\p{L})(?:${CALLED}|je suis|i am|i['’]m)\\s+$`, 'iu');
const LOWER_INTRO = new RegExp(`(?<!\\p{L})(?:${CALLED})\\s+$`, 'iu');
const LINKS = new Set('de du des le la van von der den el al ben bin da dos di'.split(' '));
// Words that never belong to a surname, so a sentence is not swallowed after a first name.
const SMALL = new Set("a ai aime and appelle arrive as asked at au aux avec bonjour bonsoir called cher chere chez client cordialement coucou could d dans de dear demande des dit doit du elle en est et etait fait for from habite has have he hello her hey hi his i il in is it j je la le les leur ma mais me merci mon n ne needs no non nous of on ont or ou par pas peut pour qu que qui s sa said salut says se sent sera ses she si son sont sur thank thanks the their to travaille un une va veut vient vous wants was were who will with works would".split(' '));
// First names that are also ordinary words or places: masked only with a surname after them.
const ALSO_WORDS = new Set('abel aime amber ambre ange angel anis april aria art august auguste aura aurore austin autumn avril basil ben benjamin blanche bob bill bruno candy celeste cerise chance charity chase chelsea christian claude clemence clement cliff come constance constant crystal dakota dale dan dean desire diamond don dora drew earl eden el eve faith fidele flore florence frank gala gene gentil germain ginger grace grant guy heath holly honore hope hortense hunter innocent iris ivy jack jade jay jesus jo jordan joy june juste lance lee lila lope lorraine lou luce luna lune luz mai mar marguerite marin marine mark mars mason max may mercedes miles mina modeste narcisse noel norma ocean olive page parfait pascal pat patience paz penny perle pier pierre placide prosper prudence prune raven ray reine rich rim rob robin romain romaine roman romane rose ruby said savannah seve sierra sky sol sole sue summer sydney sylvestre tome toussaint urbain valentine victoire victor viola violette vital will'.split(' '));

const first = (word) => word.length > 2 && key(word).split('-').every((w) => men.has(w) || women.has(w));
const gender = (word) => { const w = key(word).split(/[ -]/)[0]; return men.has(w) === women.has(w) ? 'any' : women.has(w) ? 'f' : 'm'; };
const capital = (word) => /^(?:d['’])?\p{Lu}/u.test(word);
const small = (word) => SMALL.has(key(word));

// The surname starting at word k: capitals, with "de", "Le" or "van" before them. In lower case, the next word only.
function surname(words, k, lower) {
  const out = [];
  while (words[k + 1] && LINKS.has(key(words[k].w)) && (capital(words[k + 1].w) || LINKS.has(key(words[k + 1].w)))) out.push(words[k++]);
  while (words[k] && out.length < 4 && capital(words[k].w) && !small(words[k].w)) out.push(words[k++]);
  if (!out.length && lower && words[k] && !small(words[k].w)) out.push(words[k]);
  return out;
}

// Names as { start, end, pieces }; a piece is ['first' or 'last', its text].
function names(text) {
  const found = [];
  const words = (run, at) => [...run.matchAll(/\S+/g)].map((m) => ({ w: m[0], start: at + m.index, end: at + m.index + m[0].length }));
  const add = (...groups) => {
    const used = groups.filter(([, list]) => list.length), all = used.flatMap(([, list]) => list);
    found.push({ start: all[0].start, end: all.at(-1).end, pieces: used.map(([kind, list]) => [kind, list.map((x) => x.w).join(' ')]) });
  };
  const after = (m) => { const at = m.index + m[0].length; return words(text.slice(at).match(ONE_RUN)[0], at); };
  for (const m of text.matchAll(TITLE)) {
    const last = surname(after(m), 0);
    if (last.length && !/^l[ea]$/.test(last[0].w) && !(first(last[0].w) && last.length > 1)) add(['last', last]);
  }
  for (const m of text.matchAll(NAMED)) {
    const list = after(m);
    if (!first(list[0].w) && !small(list[0].w)) add(['first', [list[0]]], ['last', surname(list, 1, !capital(list[0].w))]);
  }
  for (const m of text.matchAll(RUN)) {
    const list = words(m[0], m.index);
    // "Dupont Jean" alone on its line, or after "Client :".
    const alone = list.length === 2 && /(?:^|[\n:;])\s*$/.test(text.slice(0, m.index)) && /^\s*(?:$|[\n,;:])/.test(text.slice(m.index + m[0].length));
    for (let i = 0; i < list.length; i++) {
      if (!first(list[i].w)) continue;
      const lower = !capital(list[i].w), before = list[i - 1];
      let k = i + 1; // several first names in a row, as long as a surname is left after them
      while (list[k] && first(list[k].w) && capital(list[k].w) === !lower && surname(list, k + 1, lower).length) k++;
      const last = surname(list, k, lower);
      if (!ALSO_WORDS.has(key(list[i].w)) || (last.length && !lower) || (lower ? LOWER_INTRO : INTRO).test(text.slice(0, list[i].start))) {
        // "DUPONT Jean", or "le client Dupont Jean" in the middle of a sentence.
        const reversed = !last.length && before?.w.length > 2 && !small(before.w) && !/^(monsieur|madame|miss)$/.test(key(before.w)) && (before.w === before.w.toUpperCase() || (capital(before.w) && (i > 1 || alone)));
        if (reversed) add(['last', [before]], ['first', [list[i]]]);
        else add(['first', list.slice(i, k)], ['last', last]);
        i = k + last.length - 1;
      }
    }
  }
  return found;
}

const ALIASES = {
  f: ['Claire', 'Agathe', 'Nadia', 'Salomé', 'Ingrid', 'Louise', 'Myriam', 'Odile'],
  m: ['Hugo', 'André', 'Karim', 'Basile', 'Oscar', 'Rémi', 'Tariq', 'Yves'],
  any: ['Dominique', 'Alix', 'Sacha', 'Charlie'],
  last: ['Garnier', 'Aubry', 'Lemoine', 'Vidal', 'Perrin', 'Delmas', 'Rousset', 'Chevrier', 'Marchal', 'Texier', 'Bonnard', 'Ferrand'],
};

// Gives { blocked, parts }. A part is { text } as typed, or { text, kind, alias } when it is masked.
export function mask(text) {
  if (HIDDEN.test(text)) return { blocked: 'hidden', parts: [{ text }] };
  if (ORDERS.some((rule) => rule.test(text.toLowerCase().replace(/’/g, "'")))) return { blocked: 'order', parts: [{ text }] };

  const spots = [], given = new Map(), count = {};
  const put = (start, end, kind, alias) => { if (end > start && spots.every((s) => end <= s.start || start >= s.end)) spots.push({ start, end, kind, alias: alias() }); };
  // The same person always gets the same alias, and a family keeps one surname.
  const alias = (kind, word) => {
    const id = `${kind} ${key(word)}`, list = ALIASES[kind], used = new Set(given.values());
    if (!given.has(id)) {
      const from = [...id].reduce((h, c) => (h * 31 + c.charCodeAt()) % 9973, 7);
      const free = list.map((_, i) => list[(from + i) % list.length]).find((n) => !used.has(n) && !key(text).includes(key(n)));
      given.set(id, free ?? `Alias ${given.size + 1}`);
    }
    return given.get(id);
  };
  const number = (kind, value, form) => {
    const id = `${kind} ${value}`;
    if (!given.has(id)) given.set(id, form(count[kind] = (count[kind] ?? 0) + 1));
    return given.get(id);
  };
  const FORMS = { email: (n) => `alias${n}@example.com`, phone: (n) => `06 39 98 00 ${String(n).padStart(2, '0')}`, iban: (n) => `IBAN ${n}`, nir: (n) => `NIR ${n}` };

  for (const [kind, rule, check] of RULES) for (const m of text.matchAll(rule)) {
    const size = check ? check(m[0]) : m[0].length, value = key(m[0].slice(0, size)).replace(/[\s.()-]/g, '');
    put(m.index, m.index + size, kind, () => number(kind, value, FORMS[kind]));
  }
  const people = names(text), pieces = people.flatMap((p) => p.pieces), surnames = new Set(pieces.filter((p) => p[0] === 'last').map((p) => key(p[1])));
  // A surname seen once is a surname everywhere, even when it is also a first name (Martin).
  const rename = (list) => list.map(([kind, word]) => alias(kind === 'last' || (list.length === 1 && surnames.has(key(word))) ? 'last' : gender(word), word)).join(' ');
  for (const p of people) put(p.start, p.end, 'name', () => rename(p.pieces));
  // Then every other mention of the same names, alone.
  for (const piece of pieces.filter((p) => p[1].length > 2)) {
    for (const m of text.matchAll(new RegExp(`(?<![\\p{L}@.])${piece[1].replaceAll(' ', '[^\\S\\n]+')}(?![\\p{L}@])`, 'gu'))) put(m.index, m.index + m[0].length, 'name', () => rename([piece]));
  }

  const parts = [];
  let at = 0;
  for (const s of spots.sort((a, b) => a.start - b.start)) {
    if (s.start > at) parts.push({ text: text.slice(at, s.start) });
    parts.push({ text: text.slice(s.start, s.end), kind: s.kind, alias: s.alias });
    at = s.end;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return { blocked: false, parts };
}

// Shows the result beside the text box. Everything goes in as text, so typed code stays text.
export function showMask(demo) {
  const words = JSON.parse(demo.dataset.demo), out = demo.querySelector('.masked');
  const { blocked, parts } = mask(demo.querySelector('textarea').value);
  demo.classList.toggle('blocked', Boolean(blocked));
  out.replaceChildren(...blocked ? [words[blocked]] : parts.map((p) => p.kind ? Object.assign(document.createElement('mark'), { textContent: p.alias }) : p.text));
  const n = parts.filter((p) => p.kind).length;
  clearTimeout(showMask.timer); // a screen reader hears the count once the typing stops
  showMask.timer = setTimeout(() => { demo.querySelector('.found').textContent = blocked ? words[blocked].split('.')[0] : n ? `${n} ${words.found[n > 1 ? 1 : 0]}` : words.none; }, 400);
}
