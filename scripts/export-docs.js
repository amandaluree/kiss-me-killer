// Export all story text to HTML files for Google Docs: one per suspect plus one shared.
// Every passage carries a grey key label (e.g. [SUSPECTS.angel.flirt.sweet.m>f]) so edits can be mapped back to code.
// Usage: node export-docs.js <project dir> <out dir>
const fs = require('fs'), vm = require('vm'), path = require('path');
const [root, out] = process.argv.slice(2);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => !/native|music|game/.test(f));
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext('var KMK = window.KMK = {};', ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const K = ctx.KMK;
fs.mkdirSync(out, { recursive: true });

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// story text: keep <em> as italics, paragraphs on blank lines
const body = s => s.split(/\n\n+/).map(p => `<p>${esc(p).replace(/&lt;em&gt;/g, '<i>').replace(/&lt;\/em&gt;/g, '</i>').replace(/\n/g, '<br>')}</p>`).join('');
const G = { m: 'as a man', f: 'as a woman', nb: 'as non-binary' }, P = { m: 'you he/him', f: 'you she/her', nb: 'you they/them' };
const NAMES = {
  bio: 'Bio', greet: 'Greeting', question: 'When you question them', flirt: 'Flirt', sweet: 'Sweet', bold: 'Bold', wicked: 'Wicked',
  arc: 'Opening up', warn: 'Warning', kill: 'The kill', death: 'Death chapter', title: 'Title', scene: 'Scene', after: 'Afterwards',
  invite: 'Invitation', afterKiller: 'Afterwards, if they are the killer', elsewhere: 'If you take them anywhere but their favourite place',
  chapter: 'Black Book chapter', open: 'Opening', turn: 'The turn', close: 'Closing', ask: 'They ask', say: 'You say', react: 'They react',
  confide: 'Sharing a secret', romance: 'Romance at dawn', reveal: 'Their confession, if they are the killer', doom: 'If you accuse the wrong person and they are the killer',
  name: 'Name', variants: 'Names', answers: '', short: 'Short name', role: 'Role', keepsake: 'Keepsake', desc: 'Description', label: 'Label',
};
function label(keyPath) {
  const parts = keyPath.split('.').slice(2), outp = [];
  parts.forEach((p, i) => {
    const prev = parts[i - 1];
    if (/^(m|f|nb)>(m|f|nb)$/.test(p)) { const [a, b] = p.split('>'); outp.push(`${G[a]}, ${P[b]}`); }
    else if (G[p]) outp.push(G[p]);
    else if (prev === 'arc') outp.push({ 1: 'at 60', 3: 'at 80', 5: 'at 100' }[p] || p);
    else if (prev === 'warn') outp.push({ 1: 'first', 2: 'final' }[p] || p);
    else if (/^(sweet|bold|wicked)$/.test(prev) && keyPath.startsWith('FLIRT_MORE')) outp.push({ 1: 'when Warm (65+)', 2: 'when Smitten (85+)' }[p] || p);
    else if (prev === 'answers') outp.push('answer ' + (+p + 1));
    else if (/^\d+$/.test(p) && keyPath.startsWith('TESTS')) outp.push('question ' + (+p + 1));
    else if (/^\d+$/.test(p)) outp.push('option ' + (+p + 1));
    else outp.push(p in NAMES ? NAMES[p] : p);
  });
  const pre = keyPath.startsWith('FLIRT_MORE') ? ['Deeper flirt'] : keyPath.startsWith('TRYST') ? ['Slipping away'] : keyPath.startsWith('ENDING') ? ['Happy ending'] : [];
  return pre.concat(outp).filter(Boolean).join(' › ');
}
const snapshot = {};
const SKIP = new Set(['id', 'color', 'colorName', 'sigil', 'likes', 'hates', 'fav', 'fx', 'icon', 'g', 'grid', 'doors', 'img']);
function walk(v, key, acc, parent) {
  if (typeof v === 'string') {
    const mark = key.endsWith('.say') && parent && parent.fx ? ` (${parent.fx === 'love' ? 'right +' : parent.fx === 'hurt' ? 'wrong −' : 'neutral'})` : '';
    snapshot[key] = v; acc.push(`<p style="color:#8a8a8a;font-size:9pt;margin-top:14pt">${esc(label(key) + mark)}   [${esc(key)}]</p>${body(v)}`);
  }
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${key}.${x && x.id ? x.id : i}`, acc));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) if (!SKIP.has(k)) walk(v[k], `${key}.${k}`, acc, v);
  return acc;
}
const section = (title, note, parts) => `<h2>${title}</h2>${note ? `<p><i>${note}</i></p>` : ''}${parts.join('')}`;
const intro = who => `<p><b>How to edit.</b> Change any story text you like. Please leave the small grey labels alone: they tell Claude where each passage goes in the game. Add new paragraphs freely; a passage runs until the next grey label.</p>
<p><b>Words in {curly braces}</b> are filled in by the game, so keep the braces: {Short} is ${who}'s short name; {they}, {them}, and {their} are ${who}'s pronouns ({They} and {Their} start a sentence). In clues: {room}, {weapon}, {keepsake}, {other}, and {space} are filled in too.</p>
<p><b>Every passage comes in versions.</b> "As a man / as a woman / as non-binary" is how the suspect is played. "You she/her" (and so on) is the player's pronouns. Italics are kept.</p>`;
const doc = (title, inner) => `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title></head><body style="font-family:Georgia,serif">${inner}</body></html>`;

const written = [], extra = [], runaway = [];
for (const s of K.SUSPECTS) {
  const id = s.id, names = ['m', 'f', 'nb'].map(g => s.variants[g].name).join(' / ');
  const pick = (obj, keys) => keys.filter(k => obj[k] !== undefined).flatMap(k => walk(obj[k], `SUSPECTS.${id}.${k}`, []));
  const space = (K.SPACES.find(x => x.id === K.TRYST[id].fav) || {}).name || K.TRYST[id].fav;
  const inner = `<h1>${esc(names)}</h1><p><b>${esc(s.role)}</b> · loves ${s.likes} flirting · hates ${s.hates}</p>${intro(names.split(' / ')[0])}`
    + section('Who they are', '', pick(s, ['variants', 'role', 'keepsake', 'bio', 'greet']))
    + section('Flirting', `The first lines, then deeper ones as they warm to you. They love ${s.likes} and hate ${s.hates}.`, [...pick(s, ['flirt']), ...walk(K.FLIRT_MORE[id], `FLIRT_MORE.${id}`, [])])
    + section('Opening up', 'Story beats as their heart warms: at 60, 80, and 100.', pick(s, ['arc']))
    + section('When you question them', '', pick(s, ['question']))
    + section('Their secret', 'What they confide when they trust you (70+).', pick(s, ['confide']))
    + section('Their questions for you', 'They turn the tables. Each answer is marked right (+), wrong (−), or neutral in the game.', walk(K.TESTS[id], `TESTS.${id}`, []).map((p, i, a) => p))
    + section('Danger and death', 'Warnings when you push too far, then the scene when they kill you.', walk(K.DANGER[id], `DANGER.${id}`, []))
    + section('Slipping away together', `Their favourite place is ${esc(space)}.`, walk(K.TRYST[id], `TRYST.${id}`, []))
    + section('Happy ending', 'When you solve the case and they love you (80+).', walk(K.ENDING[id], `ENDING.${id}`, []))
    + section('Romance at dawn', 'The last scene with the one you love, after the case is solved.', pick(s, ['romance']))
    + section('If they are the killer', 'Their confession when you catch them, and the scene when you accuse the wrong person and they kill you.', pick(s, ['reveal', 'doom']))
    + section('Running away together', 'If you love them (80+) and catch them, you can run away together instead of turning them in.', walk(K.RUNAWAY[id], `RUNAWAY.${id}`, []));
  runaway.push(`<h1>${esc(names)}</h1><p><b>${esc(s.role)}</b></p>` + walk(K.RUNAWAY[id], `RUNAWAY.${id}`, []).join(''));
  extra.push(`<h1>${esc(names)}</h1><p><b>${esc(s.role)}</b></p>` + section('Their secret', 'What they confide when they trust you (70+).', pick(s, ['confide'])) + section('Romance at dawn', 'The last scene with the one you love, after the case is solved.', pick(s, ['romance'])) + section('If they are the killer', 'Their confession when you catch them, and the scene when you accuse the wrong person and they kill you.', pick(s, ['reveal', 'doom'])));
  const title = `Kiss Me, Killer: ${s.role} (${names})`;
  fs.writeFileSync(path.join(out, `${id}.html`), doc(title, inner)); written.push([id, title]);
}
// the run-away-with-the-killer scenes (1.0.3), all suspects in one doc
fs.writeFileSync(path.join(out, 'runaway.html'), doc('Kiss Me, Killer: running away with the killer', `<h1>Kiss Me, Killer: running away with the killer</h1><p><i>When you love the killer (80+) and catch them, you choose at dawn: turn them in, or run away together. One scene per version of each suspect, plus its Black Book chapter title.</i></p>${intro('each suspect')}` + runaway.join('')));
written.push(['runaway', 'Kiss Me, Killer: running away with the killer']);
// the scenes the first docs (2026-12-04) left out, all suspects in one doc
fs.writeFileSync(path.join(out, 'extra.html'), doc('Kiss Me, Killer: secrets, romance, and confessions', `<h1>Kiss Me, Killer: secrets, romance, and confessions</h1>${intro('each suspect')}` + extra.join('')));
written.push(['extra', 'Kiss Me, Killer: secrets, romance, and confessions']);
const shared = `<h1>Kiss Me, Killer: shared story</h1>${intro('a suspect')}`
  + section('The victim', '', walk(K.VICTIM, 'VICTIM', []))
  + section('Prologue', 'The opening pages, in order.', walk(K.PROLOGUE, 'PROLOGUE', []))
  + section('Rooms', '', walk(K.ROOMS, 'ROOMS', []))
  + section('Hiding spots', 'Three places to search in each room.', walk(K.SPOTS, 'SPOTS', []))
  + section('Weapons', '', walk(K.WEAPONS, 'WEAPONS', []))
  + section('Clues', 'Templates the game fills in with names, rooms, and weapons.', walk(K.CLUES, 'CLUES', []))
  + section('Private places', 'Where you can slip away together.', walk(K.SPACES, 'SPACES', []))
  + section('Your look', 'Labels on the "Who are you?" screen.', walk(K.LOOKS, 'LOOKS', []));
fs.writeFileSync(path.join(out, 'shared.html'), doc('Kiss Me, Killer: shared story', shared)); written.push(['shared', 'Kiss Me, Killer: shared story']);
fs.writeFileSync(path.join(out, 'snapshot.json'), JSON.stringify(snapshot, null, 1));
for (const [id, t] of written) console.log(id.padEnd(8), (fs.statSync(path.join(out, id + '.html')).size / 1024).toFixed(0) + ' KB', t);
console.log('passages', Object.keys(snapshot).length);
