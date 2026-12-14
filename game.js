/* Kiss Me, Killer: game engine and screens. */
(() => {
  'use strict';
  const K = window.KMK;
  const N = window.Native || { haptic() {} };
  const $screen = document.getElementById('screen');
  const $toast = document.getElementById('toast');
  const SAVE = 'kmk-save-v1', GENDERS = 'kmk-genders-v1', PLAYER = 'kmk-player-v1';

  /* ---------- helpers ---------- */
  const rand = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = (list, id) => list.find(x => x.id === id);
  const sus = id => byId(K.SUSPECTS, id);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  let S = null; // game state
  let sheet = null; // which accusation choice sheet is open: 'suspect' | 'weapon' | 'room'
  let flirtOpen = false; // the flirt-style sheet on a suspect's screen
  const FLIRT_WAIT = 5 * 60 * 1000; // one flirt with each suspect every five real minutes
  const flirtWait = id => Math.max(0, ((S.flirtAt && S.flirtAt[id]) || 0) + FLIRT_WAIT - Date.now());
  const clock = ms => { const t = Math.ceil(ms / 1000); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  let cardAt = null; // which conversation card is showing (null = the newest)
  let armed = null; // an answer tapped once: tap it again to say it
  let armedPage = null; // a diary page aimed at a category: tap again to use it
  const FOUND_CANDLES = 3; // a bundle of spare candles hidden in a room or a private place
  const LOOKS = 2; // hiding spots you can search per room: one look, and one second chance
  const NOTHING = ['Nothing but dust and old wax.', 'Nothing. Someone had been through it before you.', 'Only cobwebs, and the smell of dead roses.', 'Nothing there but a dropped hairpin, and it meant nothing.'];
  /* which of a room's three spots hides the clue, the candles (or a diary page), and nothing; set once per game */
  const roomDone = r => S.searched[r] || ((S.picks || {})[r] || []).length >= LOOKS; // ✓ on the map
  function spotsOf(r) {
    S.spots = S.spots || {}; S.picks = S.picks || {};
    return S.spots[r] = S.spots[r] || shuffle(['clue', S.stash && S.stash[r] === 'page' ? 'page' : 'candles', 'nothing']);
  }
  let lastView = '', revealCard = false;
  let genders = loadGenders();

  /* ---------- how each suspect feels about you: 0 (they kill you) to 100 (yours), 50 to start ---------- */
  const M = {
    start: 50, confide: 70, love: 80, tryst: 100,
    soft: 70,                     // above this, flirting alone moves them less: the rest is earned
    // one flirt per suspect every 5 minutes: with the style they love, about 30 minutes from 50 to 100
    liked: 10, likedHigh: 6, neutral: 5, neutralHigh: 3, hated: 12,
    right: 10, wrong: 15,         // answering when they question you back
    deepTest: 85,                 // crossing this, they ask you something serious
    killer: 1.5,                  // the killer's losses hit harder: a shorter fuse
    danger: 30,                   // below this, they're dangerous
  };
  const ARC_AT = { 1: 60, 3: 80, 5: 100 }; // story beats as they open up
  const STAGES = [[100, 'Yours'], [85, 'Smitten'], [70, 'Warm'], [55, 'Curious'], [45, 'Neutral'], [30, 'Wary'], [15, 'Hostile'], [0, 'Murderous']];
  const stage = v => STAGES.find(([at]) => v >= at)[1];
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  let player = loadPlayer();

  function loadGenders() {
    try { const g = JSON.parse(localStorage.getItem(GENDERS)); if (g) return g; } catch (e) {}
    const g = {}; K.SUSPECTS.forEach(s => g[s.id] = rand(['m', 'f', 'nb'])); return g;
  }
  function saveGenders() { localStorage.setItem(GENDERS, JSON.stringify(genders)); }

  /* ---------- the Black Book: chapters you've unlocked, kept across games ----------
     key = kind:suspect:gender. A page stores the text as you read it, so it reads back the same. */
  const BOOK = 'kmk-book-v1';
  const BOOK_KINDS = [
    { kind: 'tryst', label: 'Stolen nights', hint: 'Win their heart all the way to 100, then take them to the place they love most.' },
    { kind: 'love', label: 'Happy endings', hint: 'Solve the case with an innocent at 80 or more.' },
    { kind: 'death', label: 'Last dances', hint: 'Push them all the way down to 0.' },
    { kind: 'runaway', label: 'Runaway hearts', hint: 'Fall for the killer (80 or more), catch them, and run away together anyway.' },
  ];
  function loadBook() { try { return JSON.parse(localStorage.getItem(BOOK)) || {}; } catch (e) { return {}; } }
  /* true if this is a new page (or a better version of one: a full chapter beats a stolen hour) */
  function unlockPage(key, page) {
    const b = loadBook(), old = b[key];
    if (old && (old.rank || 0) >= (page.rank || 0)) return false;
    b[key] = Object.assign({ at: Date.now() }, page);
    try { localStorage.setItem(BOOK, JSON.stringify(b)); } catch (e) { return false; }
    return true;
  }
  const newPageNote = () => '<div class="book-note"><small>The Black Book</small>A new page has been written. Read it again any time from the title screen.</div>';
  function save() { if (S) localStorage.setItem(SAVE, JSON.stringify(S)); }
  function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE)); return s && migrate(s); } catch (e) { return null; } }
  /* saves from before the 0–100 meter: hearts and temper become one number */
  function migrate(s) {
    if ((s.v || 1) < 2) {
      s.meter = {};
      K.SUSPECTS.forEach(q => s.meter[q.id] = clamp(M.start + ((s.hearts || {})[q.id] || 0) * 10 - ((s.anger || {})[q.id] || 0) * M.wrong, 1, 100));
      delete s.hearts; delete s.anger;
      s.logs = {}; if (s.with && s.line) s.logs[s.with] = [s.line];
      s.v = 2;
    }
    s.logs = s.logs || {}; s.stash = s.stash || {}; s.pages = s.pages || 0;
    return s;
  }

  function who(id) {
    const s = sus(id), g = (S ? S.genders : genders)[id];
    return Object.assign({}, K.PRONOUNS[g], s.variants[g], { g });
  }

  /* Fill {tokens}. Suspect pronouns come from `id`; `extra` adds anything else. */
  function fill(text, id, extra) {
    const p = id ? who(id) : {};
    const map = Object.assign({}, p, extra || {});
    return text.replace(/\{(\w+)\}/g, (m, key) => {
      if (key in map) return map[key];
      const low = key.charAt(0).toLowerCase() + key.slice(1);
      if (low in map) return cap(String(map[low]));
      return m;
    });
  }

  /* The player: their pronouns and who they're into. */
  function loadPlayer() {
    try { const p = JSON.parse(localStorage.getItem(PLAYER)); if (p && p.pr && p.into && p.into.length) { if (!p.look) p.look = p.pr + '1'; return p; } } catch (e) {}
    return { pr: 'f', into: ['m', 'f', 'nb'], look: 'f1' };
  }
  function savePlayer() { localStorage.setItem(PLAYER, JSON.stringify(player)); }
  const playerPr = () => (S && S.player ? S.player.pr : player.pr);

  /* Pick a suspect's line for this pairing, then fill its tokens.
     A line can be a string, a list (one is picked at random), or an object keyed by
     'suspect>player' gender ('f>m'), by suspect gender ('f'), by player gender ('>m') or '*'. */
  function T(val, id) {
    const sg = (S ? S.genders : genders)[id], pg = playerPr();
    let v = val;
    for (let i = 0; i < 4 && v && typeof v === 'object' && !Array.isArray(v); i++) {
      v = v[sg + '>' + pg] ?? v[sg] ?? v['>' + pg] ?? v['*'];
    }
    if (Array.isArray(v)) v = rand(v);
    return fill(v || '', id);
  }

  /* pop-ups queue, so "New note" and "Sage wanders in" from one action both get seen */
  const toasts = [];
  function toast(msg) { toasts.push(msg); if (toasts.length === 1) showToast(); }
  function showToast() {
    if (!toasts.length) return;
    $toast.textContent = toasts[0]; $toast.classList.add('show');
    setTimeout(() => { $toast.classList.remove('show'); setTimeout(() => { toasts.shift(); showToast(); }, 300); }, 2600);
  }

  /* ---------- UI icons: emoji in rendered text become the custom icons in art/ui ---------- */
  const UI = { '🏰': 'manor', '📓': 'notes', '📖': 'notes', '⚖': 'accuse', '🕯': 'candle', '♥': 'heart', '♡': 'heart-empty', '🔪': 'knife', '🤍': 'sweet', '🔥': 'bold', '🖤': 'wicked', '❓': 'question', '🔒': 'lock', '🗝': 'key', '☾': 'moon', '🔎': 'search', '🌅': 'dawn', '⚠': 'warning' };
  const UI_RE = new RegExp('(' + Object.keys(UI).join('|') + ')\uFE0F?', 'gu');
  const ui = (name, cls = '') => `<img class="ui ${cls}" src="art/ui/ui-${name}.png" alt="">`;
  /* text between tags only (never attributes), and never inside a suspect's sigil badge */
  const iconize = html => html.replace(/(<(?:span class="sigil"[^>]*|i)>[^<]*)|>([^<]+)(?=<)/g, (m, keep, text) => keep !== undefined ? keep : '>' + text.replace(UI_RE, (e, k) => ui(UI[k])));

  /* ---------- art (falls back to sigil / gradient until real art is dropped in) ---------- */
  function portrait(id, cls) {
    const s = sus(id), g = (S ? S.genders : genders)[id], small = cls === 'xs' || cls === 'sm';
    return `<div class="portrait ${cls || ''}" style="--c:${s.color}">
      <span class="sigil">${s.sigil}</span>
      ${small ? faceImg(id, g) : `<img src="art/suspects/${id}-${g}.jpg" alt="" onerror="this.remove()">`}
    </div>`;
  }
  /* the player's own portrait (art/player), with a mask when the art isn't there yet */
  function playerFace(cls, look) {
    const l = look || (S && S.player ? S.player.look : player.look) || (playerPr() + '1');
    return `<div class="portrait ${cls || 'sm'} you-face"><span class="sigil you-sigil">${ui('mask')}</span><img src="art/player/${l}.jpg" alt="" onerror="this.remove()"></div>`;
  }
  /* you, on the map: a token like the guests', with "You" in place of a name */
  function youToken() {
    const l = (S && S.player ? S.player.look : player.look) || (playerPr() + '1');
    return `<span class="guest you-token" style="--c:var(--you)"><span class="token"><img src="art/player/${l}.jpg" alt=""></span><b>You</b></span>`;
  }
  /* small spaces use a close-up of the face (art/faces), falling back to the full portrait */
  /* a suspect's painted icon in a ring of their colour, for lists and notes */
  const miniFace = (id, size = '') => `<span class="mini-face ${size}" style="--c:${sus(id).color}">${faceImg(id, (S ? S.genders : genders)[id])}</span>`;
  function faceImg(id, g) {
    return `<img src="art/faces/${id}-${g}.jpg" alt="" onerror="this.onerror=()=>this.remove();this.src='art/suspects/${id}-${g}.jpg'">`;
  }
  const roomBg = id => `style="background-image:linear-gradient(180deg,rgba(11,5,6,.72),rgba(11,5,6,.6) 40%,rgba(11,5,6,.95)),url(art/rooms/${id}.jpg)"`;

  /* ---------- new mystery ---------- */
  function newGame() {
    const solution = { suspect: rand(K.SUSPECTS).id, weapon: rand(K.WEAPONS).id, room: rand(K.ROOMS).id };
    const innocents = K.SUSPECTS.map(s => s.id).filter(id => id !== solution.suspect);
    const deck = [
      ...innocents.map(id => ({ kind: 'suspect', id })),
      ...K.WEAPONS.filter(w => w.id !== solution.weapon).map(w => ({ kind: 'weapon', id: w.id })),
      ...K.ROOMS.filter(r => r.id !== solution.room).map(r => ({ kind: 'room', id: r.id })),
    ];
    let roomCards, susCards;
    for (let tries = 0; tries < 500; tries++) {
      const d = shuffle(deck), order = shuffle(innocents);
      roomCards = {}; susCards = {};
      K.ROOMS.forEach((r, i) => roomCards[r.id] = d[i]);
      let k = K.ROOMS.length;
      order.forEach((id, i) => { const n = i < 4 ? 2 : 1; susCards[id] = d.slice(k, k + n); k += n; });
      const okRooms = K.ROOMS.every(r => !(roomCards[r.id].kind === 'room' && roomCards[r.id].id === r.id));
      const okSus = innocents.every(id => susCards[id].every(c => !(c.kind === 'suspect' && c.id === id)));
      if (okRooms && okSus) break;
    }
    // the killer lies: they "clear" the real weapon and the real room
    susCards[solution.suspect] = shuffle([{ kind: 'weapon', id: solution.weapon }, { kind: 'room', id: solution.room }]);

    const meter = {}; K.SUSPECTS.forEach(s => meter[s.id] = M.start);
    S = {
      v: 2, genders: Object.assign({}, genders), player: Object.assign({}, player), solution, roomCards, susCards,
      candles: K.CANDLES, searched: {}, questioned: {}, confided: {}, meter, logs: {}, tryst: {},
      clues: [], marks: {}, positions: {}, here: null, with: null, line: null, screen: 'prologue', page: 0, ending: null,
      stash: {}, spaceStash: K.SPACES ? rand(K.SPACES).id : null, pages: 0,
    };
    shuffle(K.ROOMS.map(r => r.id)).slice(0, 2).forEach(r => S.stash[r] = 'page');
    S.spots = {}; S.picks = {};
    scatter();
    save();
  }

  function scatter() {
    const count = {};
    K.SUSPECTS.forEach(s => {
      let r; do { r = rand(K.ROOMS).id; } while ((count[r] || 0) >= 2);
      count[r] = (count[r] || 0) + 1; S.positions[s.id] = r;
    });
  }

  function spend() {
    S.candles--;
    if (S.candles <= 0) { S.candles = 0; S.screen = 'dawn'; return; }
    if (S.candles % 2 === 0) drift();
  }

  /* each guest may slip through a door into a neighbouring room (never mid-conversation) */
  function drift() {
    const count = {}; K.SUSPECTS.forEach(s => { const r = S.positions[s.id]; count[r] = (count[r] || 0) + 1; });
    const arrivals = [];
    K.SUSPECTS.forEach(s => {
      if (s.id === S.with || Math.random() < .5) return;
      const from = S.positions[s.id], to = rand(K.MANOR.doors[from].filter(r => (count[r] || 0) < 2));
      if (!to) return;
      count[from]--; count[to] = (count[to] || 0) + 1; S.positions[s.id] = to;
      if (to === S.here && S.screen === 'room') arrivals.push(who(s.id).short);
    });
    if (arrivals.length) { toast(arrivals.join(' and ') + (arrivals.length > 1 ? ' wander in.' : ' wanders in.')); N.haptic('light'); }
  }

  /* ---------- clues ---------- */
  function itemName(c) {
    if (c.kind === 'suspect') return who(c.id).name;
    if (c.kind === 'weapon') return byId(K.WEAPONS, c.id).name;
    return byId(K.ROOMS, c.id).name;
  }
  function otherTokens(c) {
    if (c.kind !== 'suspect') return {};
    const o = who(c.id);
    return { other: o.short, other_they: o.they, other_is: o.is, keepsake: sus(c.id).keepsake };
  }
  function clueFromRoom(roomId, c) {
    const room = byId(K.ROOMS, roomId).name;
    const tpl = c.kind === 'suspect' ? K.CLUES.roomSuspect : c.kind === 'weapon' ? K.CLUES.roomWeapon : K.CLUES.roomRoom;
    const text = fill(tpl, null, Object.assign({ room, weapon: c.kind === 'weapon' ? itemName(c) : '', room2: c.kind === 'room' ? itemName(c) : '' }, otherTokens(c)));
    return { kind: c.kind, id: c.id, src: 'room:' + roomId, evidence: true, text };
  }
  function clueFromSuspect(susId, c) {
    const tpl = c.kind === 'suspect' ? K.CLUES.saySuspect : c.kind === 'weapon' ? K.CLUES.sayWeapon : K.CLUES.sayRoom;
    const text = fill(tpl, null, Object.assign({ weapon: c.kind === 'weapon' ? itemName(c) : '', room2: c.kind === 'room' ? itemName(c) : '' }, otherTokens(c)));
    return { kind: c.kind, id: c.id, src: 'sus:' + susId, evidence: false, text };
  }
  /* trysts: their heart at 100, enough night left, once per suspect */
  function canTryst(id) {
    return K.TRYST && K.TRYST[id] && S.meter[id] >= M.tryst && !(S.tryst && S.tryst[id]) && S.candles > K.TRYST_COST;
  }
  /* what they whisper afterwards: innocents share something true; the killer repeats a lie */
  function pillowTalk(id, isKiller) {
    const known = c => S.clues.some(x => x.kind === c.kind && x.id === c.id);
    let c;
    if (isKiller) c = S.susCards[id].find(x => !S.clues.some(y => y.src === 'sus:' + id && y.kind === x.kind && y.id === x.id)) || S.susCards[id][0];
    else {
      const pool = K.ROOMS.map(r => S.roomCards[r.id]).filter(x => !known(x) && !(x.kind === 'suspect' && x.id === id));
      c = rand(pool.length ? pool : K.ROOMS.map(r => S.roomCards[r.id]).filter(x => !(x.kind === 'suspect' && x.id === id)));
    }
    return clueFromSuspect(id, c);
  }
  /* a new clue goes in your notes, with a pop-up saying what was crossed off (and the bubble on Notes) */
  function addClue(cl) {
    if (S.clues.some(x => x.src === cl.src && x.kind === cl.kind && x.id === cl.id)) return;
    S.clues.push(cl);
    const name = cl.kind === 'suspect' ? who(cl.id).short : 'the ' + itemName(cl);
    toast(cl.evidence ? `New note: ${cap(name)} is ruled out.` : `New note: ${who(cl.src.slice(4)).short} vouches for ${name}.`);
  }
  function itemStatus(kind, id) {
    const cs = S.clues.filter(c => c.kind === kind && c.id === id);
    if (cs.some(c => c.evidence)) return { st: 'cleared', by: [] };
    if (cs.length) return { st: 'claimed', by: cs.map(c => c.src.slice(4)) };
    return { st: 'open', by: [] };
  }

  /* ---------- the meter ---------- */
  const hurts = (id, n) => -Math.round(n * (id === S.solution.suspect ? M.killer : 1)); // the killer has the shorter fuse
  /* move how they feel about you; true if that hit 0 and they killed you (the ending is already set) */
  function shift(id, d) {
    S.meter[id] = clamp(S.meter[id] + d, 0, 100);
    if (S.meter[id] > 0) return false;
    S.test = null;
    S.ending = { dead: true, by: id, win: false, right: 0 };
    S.screen = 'ending'; N.haptic('heavy'); save();
    return true;
  }
  /* final warning: one more flirt they hate would finish it */
  const warnLevel = id => S.meter[id] <= -hurts(id, M.hated) ? 2 : 1;
  const warnBeat = (id, text) => { const l = warnLevel(id); return `<div class="warn-beat lvl${l}"><small>${l === 2 ? '🔪 Final warning' : '🔪 Warning'}</small>${text}</div>`; };
  const change = d => `<div class="gain ${d > 0 ? '' : 'bad'}">${d > 0 ? `♥ +${d}` : d < 0 ? `🔪 −${-d}` : 'no change'}</div>`;
  /* story beats: each suspect opens up a little more as their heart warms */
  function beats(id, before) {
    const s = sus(id); let out = '';
    for (const t of [1, 3, 5]) if (s.arc && s.arc[t] && before < ARC_AT[t] && S.meter[id] >= ARC_AT[t]) out += `<div class="beat"><small>♥ ${stage(ARC_AT[t])}</small>${T(s.arc[t], id)}</div>`;
    return out;
  }
  /* the conversation with a suspect is a stack of cards you can page back through, but never change */
  function addCard(id, html) {
    (S.logs[id] = S.logs[id] || []).push(html);
    cardAt = null; revealCard = true;
  }
  /* turning the tables: after questions and secrets they ask you something back */
  function startTest(id) {
    const all = K.TESTS && K.TESTS[id]; if (!all) return;
    S.tested = S.tested || {};
    const used = S.tested[id] || [], left = all.map((_, i) => i).filter(i => !used.includes(i));
    if (!left.length) return;
    const i = rand(left);
    S.tested[id] = used.concat(i);
    S.test = { id, i, order: [0, 1, 2].sort(() => Math.random() - .5) };
  }
  const pendingTest = id => S.test && S.test.id === id ? S.test : null;

  /* ---------- actions ---------- */
  const A = {
    continue() { S = loadSave(); if (S) render(); },
    begin() { newGame(); render(); },
    nextPage() { S.page++; if (S.page >= K.PROLOGUE.length) S.screen = 'manor'; save(); render(); },
    prevPage() { if (S.page > 0) S.page--; save(); render(); },
    map() { S.screen = 'manor'; S.with = null; S.line = null; save(); render(); },
    room(el) { S.here = el.dataset.id; S.screen = 'room'; S.line = null; save(); render(); },
    /* search one hiding spot: each look burns a candle, and you get two looks per room */
    search(el) {
      const r = S.here, i = +el.dataset.i, spots = spotsOf(r), picks = S.picks[r] = S.picks[r] || [];
      if (picks.length >= LOOKS || picks.includes(i)) return;
      picks.push(i);
      const where = K.SPOTS[r][i], what = spots[i];
      if (what === 'clue') {
        S.searched[r] = true;
        const cl = clueFromRoom(r, S.roomCards[r]);
        addClue(cl); S.line = `<b class="spot-name">${where}</b>${cl.text}`; N.haptic('medium');
      } else if (what === 'candles') {
        S.candles += FOUND_CANDLES;
        S.line = `<b class="spot-name">${where}</b>Wedged out of sight, you found a bundle of fresh candles.<div class="found">🕯️ <b>+${FOUND_CANDLES} candles added to your night.</b>The look cost one, so you're up ${FOUND_CANDLES - 1}: ${S.candles - 1} until dawn.</div>`;
        toast(`+${FOUND_CANDLES} candles: ${S.candles - 1} until dawn.`); N.haptic('heavy');
      } else if (what === 'page') {
        S.pages++;
        S.line = `<b class="spot-name">${where}</b>Folded into a crack in the wood, you found a torn page from the Count's diary, in his cramped hand.<div class="found">📖 <b>A diary page. Use it from your Notes to rule out one more suspect, weapon, or room.</b></div>`;
        toast('Found a page from the Count\'s diary.'); N.haptic('heavy');
      } else {
        S.line = `<b class="spot-name">${where}</b>${rand(NOTHING)}`; N.haptic('light');
      }
      spend(); save(); render();
    },
    talk(el) {
      S.with = el.dataset.id; S.screen = 'suspect'; S.line = null; cardAt = null;
      if (!(S.logs[S.with] || []).length) addCard(S.with, T(sus(S.with).greet, S.with));
      save(); render();
    },
    question() {
      const id = S.with; if (S.questioned[id] || pendingTest(id)) return;
      S.questioned[id] = true;
      const cl = clueFromSuspect(id, S.susCards[id][0]);
      addClue(cl);
      addCard(id, T(sus(id).question, id) + '<br><br>' + cl.text);
      startTest(id);
      spend(); save(); render();
    },
    cardPrev() { const n = (S.logs[S.with] || []).length; cardAt = Math.max(0, (cardAt ?? n - 1) - 1); render(); },
    cardNext() { const n = (S.logs[S.with] || []).length; cardAt = Math.min(n - 1, (cardAt ?? n - 1) + 1); if (cardAt === n - 1) cardAt = null; render(); },
    flirt(el) {
      const id = S.with, s = sus(id), style = el.dataset.style;
      flirtOpen = false;
      if (pendingTest(id) || flirtWait(id)) return;
      (S.flirtAt = S.flirtAt || {})[id] = Date.now();
      const f = K.FLIRTS[style], tag = `<div class="flirt-tag ${style}">${f.icon} ${f.label}</div>`;
      const before = S.meter[id], high = before >= M.soft;
      // flirting is free: the style they love warms them, the one they hate cuts deep.
      // Past 70, words alone move them slowly; the rest is earned with candles and honest answers.
      const d = style === s.likes ? (high ? M.likedHigh : M.liked) : style === s.hates ? hurts(id, M.hated) : (high ? M.neutralHigh : M.neutral);
      if (shift(id, d)) return render();
      // the closer you are, the further the flirt goes
      const tier = before >= 85 ? 2 : before >= 65 ? 1 : 0, more = K.FLIRT_MORE && K.FLIRT_MORE[id] && K.FLIRT_MORE[id][style] && K.FLIRT_MORE[id][style][tier];
      let line = tag + T(more || s.flirt[style], id) + change(d) + beats(id, before);
      if (style === s.hates) line += warnBeat(id, T(K.DANGER[id].warn[warnLevel(id)], id));
      addCard(id, line);
      // once they're at 85, they want to know who you really are before it goes further (once each)
      S.deep = S.deep || {};
      if (S.meter[id] >= M.deepTest && d > 0 && !S.deep[id]) { S.deep[id] = true; startTest(id); }
      N.haptic(style === s.likes && !high ? 'heavy' : style === s.hates ? 'heavy' : 'light');
      save(); render();
    },
    /* they turned the question back on you: tap an answer once to choose it, again to say it */
    answer(el) {
      const id = S.with, t = pendingTest(id); if (!t) return;
      const i = +el.dataset.i;
      if (armed !== i) { armed = i; N.haptic('light'); return render(); }
      armed = null;
      const a = K.TESTS[id][t.i].answers[i], before = S.meter[id];
      const d = a.fx === 'love' ? M.right : a.fx === 'hurt' ? hurts(id, M.wrong) : 0;
      S.test = null;
      if (shift(id, d)) return render();
      let line = `<div class="you-said">${fill(a.say, id)}</div>${T(a.react, id)}${change(d)}`;
      if (a.fx === 'love') { line += beats(id, before); N.haptic('medium'); }
      else if (a.fx === 'hurt') { line += warnBeat(id, warnLevel(id) === 2 ? 'One more wrong move and it\'s over.' : 'You\'ve hit a nerve.'); N.haptic('heavy'); }
      else N.haptic('light');
      addCard(id, line);
      save(); render();
    },
    confide() {
      const id = S.with; if (S.confided[id] || S.meter[id] < M.confide || pendingTest(id)) return;
      S.confided[id] = true;
      let c = S.susCards[id][1];
      if (!c) c = S.roomCards[rand(K.ROOMS).id]; // only one secret of their own: they share a true rumor
      const cl = clueFromSuspect(id, c);
      addClue(cl);
      addCard(id, T(sus(id).confide, id) + '<br><br>' + cl.text);
      startTest(id);
      N.haptic('heavy');
      spend(); save(); render();
    },
    slipAway() {
      const id = S.with;
      if (!canTryst(id)) return;
      S.screen = 'tryst'; S.line = null; N.haptic('light'); save(); render();
    },
    trystGo(el) {
      const id = S.with, s = sus(id), t = K.TRYST[id], sp = byId(K.SPACES, el.dataset.space);
      if (!canTryst(id)) return;
      const fav = sp.id === t.fav, ch = t.chapter, isKiller = id === S.solution.suspect;
      S.tryst[id] = sp.id;
      let title, paras;
      if (fav && ch) {
        title = T(ch.title, id);
        paras = [T(ch.open, id), T(ch.turn, id), T(ch.close, id)].join('\n\n').split(/\n\n+/);
      } else {
        title = 'A Stolen Hour';
        paras = fav ? [T(t.scene, id)] : [T(t.elsewhere, id).replace('{space}', sp.name.replace(/^The /, '').toLowerCase()), fill(sp.scene, id)];
      }
      const cl = pillowTalk(id, isKiller); addClue(cl);
      const fresh = unlockPage(`tryst:${id}:${S.genders[id]}`, { kind: 'tryst', id, g: S.genders[id], rank: fav && ch ? 2 : 1, space: sp.id,
        title, paras, after: T(t.after, id) });
      S.line = `<img class="space-hero" src="art/spaces/${sp.id}.jpg" alt="" onerror="this.remove()"><p class="kicker">${sp.icon} ${sp.name}</p><h2>${title}</h2>`
        + paras.map(p => `<p>${p}</p>`).join('')
        + '<div class="fade-black"><span>❦</span></div>'
        + `<div class="afterglow"><small>Afterwards</small>${T(isKiller ? t.afterKiller : t.after, id)}<div class="line">${cl.text}</div></div>`
        + (sp.id === S.spaceStash ? `<div class="found">🕯️ Gathering your clothes, you found a bundle of candles someone had hidden there long ago. The night felt a little longer. <b>+${FOUND_CANDLES} candles</b></div>` : '')
        + (fresh ? newPageNote() : '');
      S.screen = 'trystScene'; N.haptic('heavy');
      if (sp.id === S.spaceStash) { S.candles += FOUND_CANDLES; S.spaceStash = null; toast(`+${FOUND_CANDLES} candles: ${S.candles - K.TRYST_COST} until dawn.`); }
      for (let i = 0; i < K.TRYST_COST; i++) spend();
      if (S.screen === 'dawn') S.screen = 'trystScene';
      save(); render();
    },
    trystDone() { S.screen = S.candles > 0 ? 'suspect' : 'dawn'; S.line = null; save(); render(); },
    usePage(el) {
      const kind = el.dataset.kind;
      if (!S.pages || !pageTargets(kind).length) return;
      if (armedPage !== kind) { armedPage = kind; N.haptic('light'); return render(); }
      armedPage = null;
      const pool = pageTargets(kind), open = pool.filter(x => itemStatus(kind, x).st === 'open'), id = rand(open.length ? open : pool);
      const name = kind === 'suspect' ? who(id).short : byId(kind === 'weapon' ? K.WEAPONS : K.ROOMS, id).name;
      const text = kind === 'suspect' ? `The Count's diary placed ${name} far from him at midnight, in his own hand. ${name} couldn't have done it.`
        : kind === 'weapon' ? `The Count's diary noted that the ${name} had been locked away all evening. It wasn't used.`
        : `The Count's diary said the ${name} had been locked since dusk. Nobody died there.`;
      S.pages--;
      addClue({ kind, id, src: 'diary', evidence: true, text });
      N.haptic('heavy'); save(); render();
    },
    notebook() { S.screen = 'notebook'; render(); save(); }, // render marks the clues as seen
    mark(el) {
      const key = el.dataset.key, cycle = [undefined, 'x', 'q', 'star'];
      S.marks[key] = cycle[(cycle.indexOf(S.marks[key]) + 1) % cycle.length];
      if (!S.marks[key]) delete S.marks[key];
      N.haptic('light'); save(); render();
    },
    accuse() { S.screen = 'accuse'; S.pick = S.pick || {}; save(); render(); },
    pick(el) { S.pick[el.dataset.kind] = el.dataset.id; sheet = null; N.haptic('light'); save(); render(); },
    openSheet(el) { sheet = el.dataset.kind; render(); const on = document.querySelector('.sheet .pick.on') || document.querySelector('.sheet .pick'); on && on.focus(); },
    closeSheet() { sheet = null; render(); },
    openFlirt() { if (pendingTest(S.with) || flirtWait(S.with)) return; flirtOpen = true; render(); const b = document.querySelector('.flirt-sheet .flirt-pick'); b && b.focus(); },
    closeFlirt() { flirtOpen = false; render(); },
    confirmAccuse() {
      const p = S.pick || {};
      if (!p.suspect || !p.weapon || !p.room) return toast('Choose a suspect, a weapon, and a room.');
      S.ending = judge(p); S.screen = 'ending'; N.haptic('heavy'); save(); render();
    },
    again() { genders = Object.assign({}, S.genders); newGame(); S.page = K.PROLOGUE.length; S.screen = 'manor'; save(); render(); },
    back() { S.screen = S.with ? 'suspect' : S.here ? 'room' : 'manor'; S.line = null; save(); render(); },
  };

  function judge(p) {
    const sol = S.solution;
    const right = ['suspect', 'weapon', 'room'].filter(k => p[k] === sol[k]).length;
    const innocents = K.SUSPECTS.map(s => s.id).filter(id => id !== sol.suspect);
    // everyone innocent who loves you (80+), warmest first; with two or more, the player chooses at dawn
    const loves = innocents.filter(id => S.meter[id] >= M.love).sort((a, b) => S.meter[b] - S.meter[a]);
    return {
      win: right === 3, right, accused: p,
      love: loves.length === 1 ? loves[0] : null,
      choose: right === 3 && loves.length > 1 ? loves : null,
      lovedKiller: S.meter[sol.suspect] >= M.love,
    };
  }

  /* ---------- screens ---------- */
  let menuScreen = 'title', bookKey = null;

  /* what a diary page can still rule out: anything not the truth and not already proven */
  const pageTargets = kind => (kind === 'suspect' ? K.SUSPECTS : kind === 'weapon' ? K.WEAPONS : K.ROOMS).map(x => x.id)
    .filter(id => id !== S.solution[kind] && itemStatus(kind, id).st !== 'cleared');
  const clueSource = c => c.src === 'diary' ? '📖 The Count\'s diary'
    : c.evidence ? ico('room', byId(K.ROOMS, c.src.slice(5)), 'tiny') + byId(K.ROOMS, c.src.slice(5)).name
    : miniFace(c.src.slice(4), 'tiny') + who(c.src.slice(4)).short;

  /* clues found since you last opened your notes: shown as a bubble on the Notes button */
  const unseen = () => Math.max(0, S.clues.length - (S.notesSeen || 0));

  function hud() {
    setTimeout(() => { hud.last = S && S.candles; });
    const pct = S.candles / K.CANDLES;
    return `<header class="hud">
      <div class="candles${S.candles > (hud.last ?? S.candles) ? ' up' : ''}" title="Actions left before dawn"><span class="flame">🕯️</span><b>${S.candles}</b><button class="music-btn" data-act="music">${musicIcon()}</button><small>until dawn</small>
        <i class="bar"><i style="width:${pct * 100}%"></i></i></div>
      <nav>
        ${S.candles > 0 ? `<button data-act="map" class="${S.screen === 'manor' ? 'on' : ''}">🏰<span>Manor</span></button>` : ''}
        <button data-act="notebook" class="${S.screen === 'notebook' ? 'on' : ''}"${unseen() ? ` aria-label="Notes, ${unseen()} new"` : ''}>📓<span>Notes</span>${unseen() && S.screen !== 'notebook' ? `<em class="badge" aria-hidden="true">${unseen()}</em>` : ''}</button>
        <button data-act="accuse" class="accent ${S.screen === 'accuse' ? 'on' : ''}">⚖️<span>Accuse</span></button>
      </nav>
    </header>`;
  }

  function renderMenu() {
    let h = '';
    if (menuScreen === 'title') {
      const saved = loadSave();
      h = `<section class="title-screen">
        <div class="title-art"></div>
        <div class="title-inner">
          <p class="kicker">A Blood Moon Masquerade</p>
          <h1>Kiss Me,<br><span>Killer</span></h1>
          <p class="tag">Every suspect wants you.<br>One of them wants you dead.</p>
          <div class="stack">
            ${saved && saved.screen !== 'ending' ? '<button class="btn primary" data-act="continue">Continue the night</button>' : ''}
            <button class="btn ${saved && saved.screen !== 'ending' ? '' : 'primary'}" data-act="newCase">New mystery</button>
            <button class="btn ghost" data-act="book">📖 The Black Book${Object.keys(loadBook()).length ? ` · ${Object.keys(loadBook()).length}` : ''}</button>
            <button class="btn ghost" data-act="howto">How to play</button>
          </div>
        </div>
      </section>`;
    } else if (menuScreen === 'book') {
      const b = loadBook(), total = BOOK_KINDS.length * K.SUSPECTS.length * 3, have = Object.keys(b).length;
      h = `<section class="page book">
        <p class="kicker">Kept under lock and key</p>
        <h2>The Black Book</h2>
        <p class="muted">Every chapter you've lived through, to read again. <b>${have} of ${total}</b> pages written.</p>
        ${BOOK_KINDS.map(k => `<h3>${k.label} <small>${K.SUSPECTS.reduce((n, s) => n + ['f', 'm', 'nb'].filter(g => b[`${k.kind}:${s.id}:${g}`]).length, 0)} / ${K.SUSPECTS.length * 3}</small></h3>
          <p class="muted small">${k.hint}</p>
          <div class="book-grid">${K.SUSPECTS.map(s => ['f', 'm', 'nb'].map(g => {
            const key = `${k.kind}:${s.id}:${g}`, p = b[key], name = s.variants[g].short || s.variants[g].name;
            return p ? `<button class="book-page" data-act="readPage" data-key="${key}" style="--c:${s.color}">${faceImg(s.id, g)}<b>${name}</b></button>`
              : `<div class="book-page locked" style="--c:${s.color}" aria-label="Locked page">${faceImg(s.id, g)}<b>???</b></div>`;
          }).join('')).join('')}</div>`).join('')}
        <button class="btn back" data-act="title">Back</button>
      </section>`;
    } else if (menuScreen === 'page') {
      const p = loadBook()[bookKey], s = p && sus(p.id);
      if (!p) { menuScreen = 'book'; return renderMenu(); }
      const kind = BOOK_KINDS.find(k => k.kind === p.kind), name = s.variants[p.g].name;
      h = `<section class="page book-read ${p.kind}" style="--c:${s.color}">
        ${p.space ? `<img class="space-hero" src="art/spaces/${p.space}.jpg" alt="" onerror="this.remove()">` : `<div class="portrait lg" style="--c:${s.color}"><img src="art/suspects/${p.id}-${p.g}.jpg" alt="" onerror="this.remove()"></div>`}
        <p class="kicker">${kind.label} · ${name}</p>
        <h2>${p.title}</h2>
        <div class="death-chapter">${p.paras.map(x => `<p>${x}</p>`).join('')}</div>
        ${p.after ? `<div class="${p.kind === 'death' ? 'fade-red' : 'fade-black'}" aria-hidden="true"><span>❦</span></div>
          <div class="afterglow ${p.kind === 'death' ? 'dawn-after' : ''}"><small>Afterwards</small>${p.after}</div>` : ''}
        <button class="btn primary" data-act="book">Back to the Black Book</button>
      </section>`;
    } else if (menuScreen === 'howto') {
      h = `<section class="page">
        <h2>How to play</h2>
        <ol class="howto">
          <li><b>Someone killed the Count.</b> The killer, the weapon and the room are different every game.</li>
          <li><b>Explore the manor.</b> Tap a room on the map to go there. Guests wander from room to room as the candles burn, so check who's where.</li>
          <li><b>Search rooms</b> for physical evidence. Evidence never lies. Each room has three hiding spots: one hides the clue, one hides spare candles (or a page of the Count's diary), and one hides nothing. Pick one. For another candle, you get a second chance.</li>
          <li><b>Question suspects.</b> Innocents tell the truth. <em>The killer lies</em>, and sounds exactly like everyone else.</li>
          <li><b>Their heart.</b> Every suspect has a meter from 0 to 100, and everyone starts at 50: neutral. At 0, they kill you. At 100, they're yours.</li>
          <li><b>Flirt</b> to warm them up. It's free, but each suspect loves one style and hates another (their bio hints which). The style they hate cuts deep, and some fuses are shorter than others. You get one flirt with each suspect every five minutes, so choose well.</li>
          <li><b>Closeness is earned.</b> Past 70, flirting alone moves them slowly. Honest answers and shared secrets do the rest.</li>
          <li><b>They ask questions too.</b> When you question someone, ask for a secret, or grow close, they may turn it around on you. Tap an answer to choose it, then tap it again to say it. The right one warms them; the wrong one hurts.</li>
          <li>At 70, they'll <b>confide</b> a second secret.</li>
          <li>Searching, questioning, and asking for secrets burn a <b>candle</b>. At dawn you must accuse.</li>
          <li><b>Diary pages</b> rule out one more suspect, weapon, or room, for certain. Use them from your Notes. One of the private places you can slip away to hides candles too.</li>
          <li>If testimony ever clears <em>every</em> weapon or <em>every</em> room, someone lied, and the liar is your killer.</li>
          <li><b>Slip away.</b> At 100, you can steal away somewhere private. It costs ${K.TRYST_COST} candles. Afterwards they'll whisper something, but the killer whispers lies.</li>
          <li>Solve it with an innocent at 80 or more, and you leave together. If more than one loves you, you choose who. Fall for the killer, and at dawn you choose: turn them in, or run away together.</li>
          <li><b>Look back.</b> Each conversation is a stack of cards. Swipe or use Earlier and Later to reread what was said. What's said can't be unsaid.</li>
          <li><b>The Black Book.</b> Every stolen night, happy ending, runaway and death you live through is written down. Read them again from the title screen. There are ${BOOK_KINDS.length * K.SUSPECTS.length * 3} pages to find.</li>
        </ol>
        <button class="btn primary" data-act="title">Back</button>
      </section>`;
    } else if (menuScreen === 'you') {
      const PR = { f: 'She / her', m: 'He / him', nb: 'They / them' };
      const INTO = { f: 'Women', m: 'Men', nb: 'Non-binary folks' };
      h = `<section class="page you">
        <h2>Who are you?</h2>
        <p class="muted">The suspects will flirt with <em>you</em>, so tell them who they're talking to.</p>
        <h3>Your pronouns</h3>
        <div class="choice-row">${Object.entries(PR).map(([g, l]) =>
          `<button class="choice ${player.pr === g ? 'on' : ''}" data-act="myPr" data-g="${g}">${l}</button>`).join('')}</div>
        <h3>Your look</h3>
        <div class="look-row" role="group" aria-label="Your look">${K.LOOKS.slice().sort((a, b) => (b.g === player.pr) - (a.g === player.pr)).map(l =>
          `<button class="look ${player.look === l.id ? 'on' : ''}" data-act="myLook" data-id="${l.id}">${playerFace('sm', l.id)}<span>${l.label}</span></button>`).join('')}</div>
        <h3>Who catches your eye?</h3>
        <p class="muted small">Pick any. Your suspects start out as people you're into, and you can still change any of them.</p>
        <div class="choice-row">${Object.entries(INTO).map(([g, l]) =>
          `<button class="choice ${player.into.includes(g) ? 'on' : ''}" data-act="myInto" data-g="${g}">${player.into.includes(g) ? '♥ ' : ''}${l}</button>`).join('')}</div>
        <button class="btn primary" data-act="matchType">Meet the suspects</button>
        <button class="btn back" data-act="title">Back</button>
      </section>`;
    } else if (menuScreen === 'cast') {
      h = `<section class="page cast">
        <h2>Your suspects</h2>
        <p class="muted">Choose who they are. Names, pronouns and portraits change with your pick. <button class="linkish you-link" data-act="newCase">${playerFace('xs')}You: ${K.PRONOUNS[player.pr].they}/${K.PRONOUNS[player.pr].them} ✎</button></p>
        <div class="all-row">All:
          <button class="chip" data-act="allCast" data-g="f">Female</button>
          <button class="chip" data-act="allCast" data-g="m">Male</button>
          <button class="chip" data-act="allCast" data-g="nb">Non-binary</button>
          <button class="chip" data-act="shuffleCast">🎲 Mix</button>
        </div>
        <div class="cast-list">
          ${K.SUSPECTS.map(s => {
            const g = genders[s.id], v = s.variants[g];
            return `<div class="cast-card" style="--c:${s.color}">
              ${portrait(s.id, 'sm')}
              <div class="cast-info">
                <small>${s.role} · ${s.colorName}</small>
                <b>${v.name}</b>
                <small class="muted">${K.PRONOUNS[g].they}/${K.PRONOUNS[g].them}</small>
                <div class="seg">
                  ${['f', 'm', 'nb'].map(x => `<button data-act="gender" data-id="${s.id}" data-g="${x}" class="${x === g ? 'on' : ''}">${x === 'nb' ? 'NB' : x.toUpperCase()}</button>`).join('')}
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
        <div class="sticky-bar"><button class="btn primary" data-act="begin">Enter the masquerade</button></div>
      </section>`;
    }
    // every screen but the title gets a bar along the top: a back arrow on the left, the music button on the right
    const back = { book: ['title', 'Back'], page: ['book', 'Black Book'], howto: ['title', 'Back'], you: ['title', 'Back'], cast: ['newCase', 'Back'] }[menuScreen];
    if (back) h = h.replace(/^\s*<section class="page[^"]*"[^>]*>/, m => m + `<div class="menu-bar"><button class="back-arrow" data-act="${back[0]}" aria-label="Back"><span aria-hidden="true">‹</span> ${back[1]}</button></div>`);
    paint(h, 'menu:' + menuScreen + ':' + (bookKey || ''));
  }

  function render() {
    if (!S) return renderMenu();
    const scr = S.screen;
    let h = '';

    if (scr === 'prologue') {
      const n = K.PROLOGUE.length, last = S.page === n - 1;
      h = `<section class="prologue swipe" data-prev="prevPage" data-next="nextPage">
        <div class="title-art${S.page ? ' inside' : ''}"></div>
        <p class="pro-text">${K.PROLOGUE[S.page]}</p>
        <div class="pro-nav">
          <button class="btn ghost" data-act="prevPage" ${S.page ? '' : 'disabled'} aria-label="Previous page">←</button>
          <span class="dots" role="img" aria-label="Page ${S.page + 1} of ${n}">${'•'.repeat(S.page + 1)}${'◦'.repeat(n - S.page - 1)}</span>
          <button class="btn primary" data-act="nextPage">${last ? 'Enter the manor' : 'Next →'}</button>
        </div>
      </section>`;
    }

    else if (scr === 'manor') {
      h = hud() + `<section class="page">
        <h2>Hollowheart Manor</h2>
        <p class="muted">Tap a room to go there. Guests wander as the candles burn.</p>
        <button class="notes-tip${unseen() ? ' has-new' : ''}" data-act="notebook">📓<span><b>${unseen() ? `${unseen()} new ${unseen() === 1 ? 'clue' : 'clues'} in your Notes` : 'Your Notes'}</b><small>Every clue you find is written there, with what's been ruled out. A red bubble on Notes means something new.</small></span></button>
        <div class="floorplan">
          <div class="hall${S.here ? '' : ' you'}" style="background-image:linear-gradient(rgba(11,5,6,.45),rgba(11,5,6,.7)),url(art/rooms/hall.jpg)"><span>Grand Hall</span>${S.here ? '' : `<span class="tokens">${youToken()}</span>`}</div>
          ${K.ROOMS.map(r => {
            const here = K.SUSPECTS.filter(s => S.positions[s.id] === r.id);
            return `<button class="map-room ${r.id}${roomDone(r.id) ? ' searched' : ''}${S.here === r.id ? ' you' : ''}" data-act="room" data-id="${r.id}" style="grid-area:${K.MANOR.grid[r.id]};background-image:linear-gradient(rgba(11,5,6,.82),rgba(11,5,6,.5) 45%,rgba(11,5,6,.8)),url(art/rooms/${r.id}.jpg)">
              <span class="mr-name">${ico('room', r)}${r.name}</span>
              <span class="tokens">${S.here === r.id ? youToken() : ''}${here.map(s => `<span class="guest" style="--c:${s.color}"><span class="token"><i>${s.sigil}</i>${faceImg(s.id, S.genders[s.id])}</span><b>${who(s.id).short}</b></span>`).join('')}</span>
              ${roomDone(r.id) ? '<small class="done" title="Searched">✓</small>' : ''}
            </button>`;
          }).join('')}
        </div>
      </section>`;
    }

    else if (scr === 'room') {
      const r = byId(K.ROOMS, S.here);
      const here = K.SUSPECTS.filter(s => S.positions[s.id] === r.id);
      h = hud() + `<section class="page room-view" ${roomBg(r.id)}>
        <h2>${ico('room', r, 'lg')}${r.name}</h2>
        <p class="desc">${r.desc}</p>
        ${S.line ? `<div class="line evidence">${S.line}</div>` : ''}
        ${(() => {
          const spots = spotsOf(r.id), picks = S.picks[r.id] || [], left = LOOKS - picks.length;
          const label = { clue: '🔎 Clue', candles: '🕯️ Candles', page: '📖 Diary page', nothing: 'Nothing' };
          return `<div class="search-spots">
            <h3>${left === LOOKS ? 'Search one spot' : left ? 'A second chance' : 'Searched'}</h3>
            <p class="muted small">${left === LOOKS ? 'One hides a clue, one hides something useful, and one hides nothing. Each look burns a candle.'
              : left ? 'You have time for one more look. It burns another candle.' : 'You\'ve searched all you have time for here.'}</p>
            ${K.SPOTS[r.id].map((name, i) => { const done = picks.includes(i);
              return `<button class="btn spot${done ? ' done ' + spots[i] : ''}" data-act="search" data-i="${i}" ${done || !left ? 'disabled' : ''}>${name}<small>${done ? label[spots[i]] : left ? '1 🕯️' : '·'}</small></button>`; }).join('')}
          </div>`; })()}
        <h3>${here.length ? 'Here with you' : 'Nobody is here'}</h3>
        <div class="here">
          ${here.map(s => `<button class="here-card" data-act="talk" data-id="${s.id}" style="--c:${s.color}">
            ${portrait(s.id, 'sm')}<span><b>${who(s.id).short}</b><small>${s.role} · ${s.colorName}</small>${meter(s.id)}</span></button>`).join('')}
        </div>
        <button class="btn ghost" data-act="map">← Back to the map</button>
      </section>`;
    }

    else if (scr === 'suspect') {
      const id = S.with, s = sus(id), w = who(id), v = S.meter[id];
      h = hud() + `<section class="page suspect-view" style="--c:${s.color}">
        ${portrait(id, 'lg')}
        <div class="nameplate"><small>${s.role} · ${s.colorName}</small><h2>${w.name}</h2>${meter(id, true)}</div>
        <p class="bio">${T(s.bio, id)}</p>
        ${cardStack(id)}
        ${pendingTest(id) ? (() => { const t = pendingTest(id), q = K.TESTS[id][t.i]; return `<div class="test" role="group" aria-label="Your answer">
          <div class="test-ask">${T(q.ask, id)}</div>
          ${t.order.map(i => `<button class="btn answer${armed === i ? ' armed' : ''}" data-act="answer" data-i="${i}" aria-pressed="${armed === i}">${fill(q.answers[i].say, id)}${armed === i ? '<small>Tap again to say it</small>' : ''}</button>`).join('')}
          <small class="muted">Tap an answer to choose it, then tap it again to say it. You can't take it back.</small></div>`; })() : `
        <div class="actions">
          <button class="btn" data-act="question" ${S.questioned[id] ? 'disabled' : ''}>${S.questioned[id] ? 'Already questioned' : '❓ Question · 1 🕯️'}</button>
          ${flirtWait(id) ? `<button class="btn flirt-open" data-act="openFlirt" disabled>♥ Flirt<small data-wait="${id}">Again in ${clock(flirtWait(id))}</small></button>`
            : '<button class="btn flirt-open" data-act="openFlirt">♥ Flirt</button>'}
          <button class="btn primary" data-act="confide" ${S.confided[id] || v < M.confide ? 'disabled' : ''}>
            ${S.confided[id] ? 'Secret shared' : v < M.confide ? `🔒 Ask for a secret<small>Unlocks at ${M.confide}</small>` : '🗝️ Ask for a secret · 1 🕯️'}</button>
          ${K.TRYST && K.TRYST[id] ? `<button class="btn tryst-btn" data-act="slipAway" ${canTryst(id) ? '' : 'disabled'}>${
            S.tryst && S.tryst[id] ? '☾ A night to remember' : v < M.tryst ? `🔒 Slip away together<small>Unlocks at ${M.tryst}</small>` : S.candles <= K.TRYST_COST ? '🕯️ Not enough night left' : `☾ Slip away together · ${K.TRYST_COST} 🕯️`}</button>` : ''}
        </div>
        <button class="btn ghost" data-act="room" data-id="${S.here}">← Back to the ${byId(K.ROOMS, S.here).name}</button>`}
        ${flirtOpen && !pendingTest(id) ? `<div class="sheet-back" data-act="closeFlirt"></div>
          <div class="sheet flirt-sheet" role="dialog" aria-modal="true" aria-label="How do you flirt?">
            <div class="sheet-head"><h3>How do you flirt?</h3><button class="sheet-x" data-act="closeFlirt" aria-label="Close">✕</button></div>
            <p class="muted small">Flirting is free, but you only get one pick, then five minutes before you can flirt with them again. The style they love warms them most. The one they hate cuts deep.</p>
            ${Object.entries(K.FLIRTS).map(([k, f]) => `<button class="flirt-pick" data-act="flirt" data-style="${k}">${f.icon}<span><b>${f.label}</b><small>${f.hint}</small></span></button>`).join('')}
          </div>` : ''}
      </section>`;
    }

    else if (scr === 'tryst') {
      const id = S.with, s = sus(id), t = K.TRYST[id];
      h = hud() + `<section class="page tryst-view" style="--c:${s.color}">
        <div class="tryst-head"><div class="pair">${playerFace('sm')}${portrait(id, 'sm')}</div><div class="line romance">${T(t.invite, id)}</div></div>
        <h3>Where will you go?</h3>
        <div class="spaces">${K.SPACES.map(sp => `<button class="space-card" data-act="trystGo" data-space="${sp.id}" style="background-image:linear-gradient(rgba(11,5,6,.35),rgba(11,5,6,.92) 70%),url(art/spaces/${sp.id}.jpg)">
          <span class="sp-icon">${sp.icon}</span><b>${sp.name}</b><small>${sp.desc}</small></button>`).join('')}</div>
        <button class="btn ghost" data-act="back">← Not yet</button>
      </section>`;
    }

    else if (scr === 'trystScene') {
      const id = S.with, s = sus(id);
      h = hud() + `<section class="page tryst-scene" style="--c:${s.color}">${S.line || ''}
        <button class="btn primary" data-act="trystDone">${S.candles > 0 ? 'Return to the masquerade' : 'Dawn breaks…'}</button>
      </section>`;
    }

    else if (scr === 'notebook') {
      const contradictions = ['weapon', 'room', 'suspect'].filter(kind => {
        const list = kind === 'suspect' ? K.SUSPECTS : kind === 'weapon' ? K.WEAPONS : K.ROOMS;
        return list.every(x => itemStatus(kind, x.id).st !== 'open');
      });
      const fresh = S.clues.slice(S.notesSeen || 0).reverse(), firstLook = !S.notesHelp;
      const clueCard = (c, isNew) => {
        const src = clueSource(c);
        return `<div class="clue ${c.evidence ? 'ev' : 'ts'}"><small>${src}${c.evidence ? ' · evidence' : ' · testimony'}${isNew ? '<b class="new-tag">New</b>' : ''}</small>${c.text}</div>`;
      };
      h = hud() + `<section class="page notebook">
        <h2>Detective's notebook</h2>
        ${fresh.length ? `<div class="fresh"><h3>New since you last looked</h3><div class="clues">${fresh.map(c => clueCard(c, true)).join('')}</div></div>` : ''}
        ${S.pages ? `<div class="diary"><h3>📖 Diary pages · ${S.pages}</h3>
          <p class="small">Tear out a page to rule out one more, for certain. Tap a choice, then tap it again to use it.</p>
          <div class="diary-row">${['suspect', 'weapon', 'room'].map(k => { const n = pageTargets(k).length, on = armedPage === k;
            return `<button class="btn${on ? ' armed' : ''}" data-act="usePage" data-kind="${k}" ${n ? '' : 'disabled'}>${on ? 'Tap again' : 'A ' + k}<small>${n ? (on ? 'to use a page' : n + ' left to rule out') : 'nothing left'}</small></button>`; }).join('')}</div>
        </div>` : ''}
        <details class="notes-help"${firstLook ? ' open' : ''}>
          <summary>How your notes work</summary>
          <ul>
            <li><b>The goal.</b> One suspect, one weapon, and one room are guilty. Rule out everything else, and what's left is your answer.</li>
            <li><span class="key"><i class="cleared">Green line</i></span> <b>Evidence</b>, found by searching a room. Evidence never lies, so that one is ruled out for certain.</li>
            <li><span class="key"><i class="claimed">Dashed amber line</i></span> <b>Testimony</b>, something a suspect told you. Innocents tell the truth, but the killer lies, so you'll see whose word it was.</li>
            <li><b>No line</b> means it hasn't been ruled out yet. The truth is somewhere in there.</li>
            <li><b>Your own marks.</b> Tap any entry to mark it ✗ ruled out, ? suspicious, or ★ my pick. They're only for you.</li>
            <li><b>Catch the liar.</b> If every weapon or every room ends up ruled out, someone lied. Whoever vouched for the real one is your killer.</li>
            <li><b>Diary pages.</b> Some rooms hide torn pages from the Count's diary. Each one rules out one more suspect, weapon, or room, for certain.</li>
            <li><b>Clues</b> are listed at the bottom, newest first. When you find something new, the Notes button shows a bubble.</li>
          </ul>
        </details>`;
      S.notesSeen = S.clues.length; S.notesHelp = true;
      h += `
        ${contradictions.length ? `<div class="line warn">⚠️ Every ${contradictions.join(' and every ')} has been cleared. That's impossible. Someone lied to you, and whoever vouched for the real one is your killer.</div>` : ''}
        ${section('Suspects', 'suspect', K.SUSPECTS, x => `${miniFace(x.id)}${who(x.id).name}`)}
        ${section('Weapons', 'weapon', K.WEAPONS, x => `${ico('weapon', x)}${x.name}`)}
        ${section('Rooms', 'room', K.ROOMS, x => `${ico('room', x)}${x.name}`)}
        <h3>Clues (${S.clues.length})</h3>
        <div class="clues">${S.clues.length ? S.clues.slice().reverse().map(c => clueCard(c, fresh.includes(c))).join('') : '<p class="muted">Nothing yet. Search a room or question a guest.</p>'}</div>
      </section>`;
    }

    else if (scr === 'accuse' || scr === 'dawn') {
      const p = S.pick = S.pick || {};
      const dawn = scr === 'dawn' || S.candles === 0;
      h = (dawn ? '' : hud()) + `<section class="page accuse">
        ${dawn ? '<h2>🌅 Dawn</h2><p class="muted">The last candle guttered out. The doors unlocked. Name the killer before they walk free.</p>' : '<h2>Make your accusation</h2><p class="muted">You only get one. Choose carefully.</p>'}
        <div class="verdict-build">
          ${slot('suspect', 'Who did it?', p.suspect && `${portrait(p.suspect, 'xs')}<b style="color:color-mix(in srgb, ${sus(p.suspect).color} 72%, #fff)">${who(p.suspect).short}</b>`)}
          <span class="joiner">with the</span>
          ${slot('weapon', 'Which weapon?', p.weapon && `${ico('weapon', byId(K.WEAPONS, p.weapon), 'lg')}<b>${byId(K.WEAPONS, p.weapon).name}</b>`)}
          <span class="joiner">in the</span>
          ${slot('room', 'Which room?', p.room && `${ico('room', byId(K.ROOMS, p.room), 'lg')}<b>${byId(K.ROOMS, p.room).name}</b>`)}
        </div>
        <button class="btn primary" data-act="confirmAccuse">⚖️ I accuse</button>
        <button class="btn ghost" data-act="notebook">Check my notes first</button>
      </section>`;
      if (sheet) {
        const kinds = {
          suspect: ['Who did it?', K.SUSPECTS, x => `${portrait(x.id, 'xs')}<span style="color:color-mix(in srgb, ${x.color} 72%, #fff)">${who(x.id).short}</span>`],
          weapon: ['With which weapon?', K.WEAPONS, x => `${ico('weapon', x, 'xl')}<span>${x.name}</span>`],
          room: ['In which room?', K.ROOMS, x => `${ico('room', x, 'xl')}<span>${x.name}</span>`],
        };
        const [q, list, label] = kinds[sheet];
        h += `<div class="sheet-back" data-act="closeSheet"></div>
          <div class="sheet" role="dialog" aria-modal="true" aria-label="${q}">
            <div class="sheet-head"><h3>${q}</h3><button class="sheet-x" data-act="closeSheet" aria-label="Close">✕</button></div>
            <div class="sheet-grid">${list.map(x => `<button class="pick ${S.pick[sheet] === x.id ? 'on' : ''}" data-act="pick" data-kind="${sheet}" data-id="${x.id}">${label(x)}</button>`).join('')}</div>
          </div>`;
      }
    }

    else if (scr === 'ending') {
      const e = S.ending, sol = S.solution, k = sol.suspect, ks = sus(k);
      const solTxt = `${who(k).name}, with the ${byId(K.WEAPONS, sol.weapon).name}, in the ${byId(K.ROOMS, sol.room).name}.`;
      let title, body, fresh = false;
      if (e.dead) {
        const by = e.by, real = by === k;
        const d = K.DANGER[by].death;
        title = d ? T(d.title, by) : 'You didn\'t survive the night';
        if (d) fresh = unlockPage(`death:${by}:${S.genders[by]}`, { kind: 'death', id: by, g: S.genders[by], title, paras: T(d.scene, by).split(/\n\n+/), after: T(d.after, by) });
        body = `<p class="muted">You pushed ${who(by).short} too far.</p>${portrait(by, 'lg')}`
          + (d ? `<div class="death-chapter">${T(d.scene, by).split(/\n\n+/).map(p => `<p>${p}</p>`).join('')}</div>
              <div class="fade-red" aria-hidden="true"><span>❦</span></div>
              <div class="afterglow dawn-after"><small>Afterwards</small>${T(d.after, by)}</div>`
            : `<div class="line doom">${T(K.DANGER[by].kill, by)}</div>`)
          + `<div class="line">${real ? `It was ${who(k).short} all along: ${solTxt} You found the killer. It just found you first.` : `${who(by).short} wasn't even the killer. It was ${solTxt} They slipped out at dawn.`}</div>`;
      } else if (e.win) {
        body = `<div class="line">${T(ks.reveal, k)}</div>`;
        if (e.lovedKiller && !e.fate) {
          // you fell for the killer: turn them in, or run
          title = 'At dawn, a choice';
          body += `<div class="pair big">${playerFace('lg')}${portrait(k, 'lg')}</div>
            <div class="line">You loved ${who(k).short}. You caught ${who(k).them} anyway. The irons were waiting in the hall, and the garden door stood open on the grey morning.</div>
            <div class="choice-row dawn-choice">
              <button class="choice" data-act="fate" data-fate="turn">⚖️ Turn ${who(k).them} in</button>
              <button class="choice" data-act="fate" data-fate="run">🌅 Run away with ${who(k).them}</button>
            </div>`;
        } else if (e.fate === 'run') {
          const R = K.RUNAWAY && K.RUNAWAY[k], g = S.genders[k];
          title = R ? R.title[g] : 'Gone before dawn';
          const paras = R ? R.scene[g].split(/\n\n+/) : [`You took ${who(k).short}'s hand and ran.`];
          body += `<div class="pair big">${playerFace('lg')}${portrait(k, 'lg')}</div>
            <div class="death-chapter love-chapter">${paras.map(p => `<p>${p}</p>`).join('')}</div>`;
          fresh = unlockPage(`runaway:${k}:${g}`, { kind: 'runaway', id: k, g, title, paras, after: '' });
        } else if (e.choose && !e.love) {
          title = 'Who do you leave with at dawn?';
          body += `<div class="line">The doors opened on a pale gold morning. More than one heart in this house had fallen for you tonight, and each of them was waiting to see which way you'd walk.</div>
            <div class="choice-row dawn-choice">${e.choose.map(id => `<button class="choice love-pick" data-act="chooseLove" data-id="${id}">${portrait(id, 'sm')}<span><b>${who(id).name}</b><small>${sus(id).role}</small></span></button>`).join('')}</div>`;
        } else if (e.love) {
          const L = e.love, ch = K.ENDING && K.ENDING[L], romance = T(sus(L).romance, L);
          title = ch ? T(ch.title, L) : 'A love that survived the night';
          body += `<div class="pair big">${playerFace('lg')}${portrait(L, 'lg')}</div><div class="line romance">${romance}</div>`;
          const paras = ch ? T(ch.scene, L).split(/\n\n+/) : [];
          if (ch) body += `<div class="death-chapter love-chapter">${paras.map(p => `<p>${p}</p>`).join('')}</div>
              <div class="fade-black" aria-hidden="true"><span>❦</span></div>
              <div class="afterglow"><small>Afterwards</small>${T(ch.after, L)}</div>`;
          fresh = unlockPage(`love:${L}:${S.genders[L]}`, { kind: 'love', id: L, g: S.genders[L], rank: ch ? 2 : 1,
            title: ch ? title : 'A Love That Survived the Night', paras: [romance].concat(paras), after: ch ? T(ch.after, L) : '' });
          if (S.tryst && S.tryst[e.love]) body += `<div class="line">Neither of you ever told anyone about ${byId(K.SPACES, S.tryst[e.love]).name.replace(/^The /, 'the ')}. Neither of you ever forgot it.</div>`;
        } else if (e.lovedKiller) {
          title = 'Justice, alone';
          body += `<div class="line">You loved ${who(k).short}. You caught ${who(k).them} anyway. It didn't feel like winning.${S.tryst && S.tryst[k] ? ` Only hours before, you had been in ${byId(K.SPACES, S.tryst[k]).name.replace(/^The /, 'the ')} together. You would be thinking about that for a long time.` : ''}</div>`;
        } else {
          title = 'Case closed';
          body += `<div class="line">The doors opened on a grey morning. You walked out alone, the case solved, your heart unclaimed. Next masquerade, perhaps.</div>`;
        }
      } else {
        title = 'The killer walks free';
        body = `<p class="muted">You got ${e.right} of 3 right. It was ${solTxt}</p>${portrait(k, 'lg')}<div class="line doom">${T(ks.doom, k)}</div>`;
      }
      h = `<section class="page ending ${e.win ? 'win' : 'lose'}">
        <p class="kicker">${e.dead ? 'Killed' : e.fate === 'run' ? 'Fled' : e.win ? 'Solved' : 'Unsolved'}</p>
        <h2>${title}</h2>
        ${body}
        <p class="muted small">${e.win && !e.dead ? 'The truth: ' + solTxt : ''}</p>
        ${fresh ? newPageNote() : ''}
        ${e.win && ((e.lovedKiller && !e.fate) || (e.fate !== 'run' && e.choose && !e.love)) ? '' : `<button class="btn primary" data-act="again">New mystery, same suspects</button>
        <button class="btn ghost" data-act="newCase">Recast the suspects</button>
        <button class="btn ghost" data-act="book">📖 The Black Book</button>`}
      </section>`;
      localStorage.removeItem(SAVE);
    }

    paint(h, [scr, S.with, S.here, scr === 'prologue' ? S.page : ''].join(':'));
  }

  /* Draw a screen. Re-drawing the same screen (a gender toggle, a notebook mark, a flirt) keeps your place;
     a new screen starts at the top. A new conversation card is scrolled into view if it landed off screen. */
  function paint(h, key) {
    const y = key === lastView ? $screen.scrollTop : 0;
    lastView = key;
    // the score follows the story: a death gets its own music, and so do stolen nights and happy endings
    const kind = S ? (S.screen === 'ending' ? (S.ending.dead ? 'death' : S.ending.love || S.ending.fate === 'run' ? 'love' : 'main') : ['tryst', 'trystScene'].includes(S.screen) ? 'love' : 'main')
      : menuScreen === 'page' && loadBook()[bookKey] ? ({ death: 'death', tryst: 'love', love: 'love' })[loadBook()[bookKey].kind] : 'main';
    Music.mood(kind);
    $screen.innerHTML = iconize(h); $screen.scrollTop = y; a11y(); if (typeof drawMute === 'function') drawMute();
    if (revealCard) {
      revealCard = false;
      const c = $screen.querySelector('.card-stack'), hud = $screen.querySelector('.hud');
      if (c) {
        const top = c.getBoundingClientRect().top - $screen.getBoundingClientRect().top - (hud ? hud.offsetHeight : 0) - 8;
        if (top < 0) $screen.scrollTop += top;
      }
    }
  }

  /* a speaker, with sound waves when the music is on and a cross when it's muted */
  const musicIcon = () => '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none"/>'
    + (window.Music && Music.muted() ? '<path d="M17 9l5 6M22 9l-5 6"/>' : '<path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/>') + '</svg>';

  /* screen readers: say which toggles are on, and what the gender letters mean */
  function a11y() {
    const words = { f: 'Female', m: 'Male', nb: 'Non-binary' };
    $screen.querySelectorAll('[data-act=gender],[data-act=pick],[data-act=myPr],[data-act=myInto],[data-act=myLook]').forEach(b => b.setAttribute('aria-pressed', b.classList.contains('on')));
    $screen.querySelectorAll('[data-act=gender]').forEach(b => b.setAttribute('aria-label', words[b.dataset.g]));
  }
  /* how they feel about you: a bar from the knife (0, they kill you) to the heart (100, yours), 50 marked as neutral */
  function meter(id, big) {
    const v = S.meter[id], word = stage(v), zone = v < M.danger ? 'danger' : v >= M.confide ? 'warm' : 'mid';
    return `<span class="meter ${zone}${big ? ' big' : ''}" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" aria-label="Their heart: ${v} of 100, ${word}">
      ${big ? '<small aria-hidden="true">Their heart</small>' : ''}
      <span class="m-row" aria-hidden="true">${big ? '🔪' : ''}<span class="m-bar"><i style="width:${v}%"></i><em></em></span>${big ? '♥' : ''}</span>
      <span class="m-read" aria-hidden="true"><b>${v}</b><span>/100</span> <strong>${word}</strong></span>
    </span>`;
  }
  /* the conversation: the newest card on top, older ones stacked behind, read-only */
  function cardStack(id) {
    const log = S.logs[id] || [], n = log.length;
    if (!n) return '';
    const i = cardAt == null ? n - 1 : clamp(cardAt, 0, n - 1), behind = Math.min(2, i);
    return `<div class="card-stack swipe depth${behind}" data-prev="cardPrev" data-next="cardNext">
      <div class="line card${i < n - 1 ? ' past' : ''}" aria-live="polite">${i < n - 1 ? `<small class="card-tag">Earlier · ${i + 1} of ${n}</small>` : ''}${log[i]}</div>
      ${n > 1 ? `<div class="card-nav">
        <button class="btn ghost" data-act="cardPrev" ${i === 0 ? 'disabled' : ''}>‹ Earlier</button>
        <span>${i + 1} / ${n}</span>
        <button class="btn ghost" data-act="cardNext" ${i === n - 1 ? 'disabled' : ''}>${i < n - 1 ? 'Later ›' : 'Latest'}</button>
      </div>` : ''}
    </div>`;
  }

  function section(title, kind, list, label) {
    return `<h3>${title}</h3><div class="nb-list">${list.map(x => {
      const st = itemStatus(kind, x.id), key = kind + ':' + x.id, m = S.marks[key];
      const by = st.st === 'claimed' ? `<small>per ${st.by.map(b => miniFace(b, 'tiny')).join('')}</small>` : '';
      return `<button class="nb ${st.st} ${m ? 'm-' + m : ''}" data-act="mark" data-key="${key}">
        <span>${label(x)}</span>${by}<b>${m === 'x' ? '✗' : m === 'q' ? '?' : m === 'star' ? '★' : ''}</b></button>`;
    }).join('')}</div>`;
  }

  /* painted weapon and room icons (art/icons), falling back to the emoji if an image is missing */
  function ico(kind, x, size = '') {
    return `<img class="ico ${size}" src="art/icons/${kind}-${x.id}.jpg" alt="" onerror="this.outerHTML='${x.icon}'">`;
  }
  function slot(kind, empty, chosen) {
    return `<button class="slot ${chosen ? 'set' : ''}" data-act="openSheet" data-kind="${kind}">${chosen || `<i>?</i><span>${empty}</span>`}<small aria-hidden="true">▾</small></button>`;
  }
  function pickRow(kind, list, label) {
    return `<div class="pick-row">${list.map(x => `<button class="pick ${S.pick[kind] === x.id ? 'on' : ''}" data-act="pick" data-kind="${kind}" data-id="${x.id}">${label(x)}</button>`).join('')}</div>`;
  }

  /* ---------- wiring ---------- */
  A.title = () => { S = null; menuScreen = 'title'; renderMenu(); };
  A.newCase = () => { S = null; menuScreen = 'you'; renderMenu(); };
  A.toCast = () => { menuScreen = 'cast'; renderMenu(); };
  A.myPr = el => {
    const was = player.pr; player.pr = el.dataset.g;
    if (!player.look || player.look === was + '1') player.look = player.pr + '1';
    savePlayer(); N.haptic('light'); renderMenu();
  };
  A.myLook = el => { player.look = el.dataset.id; savePlayer(); N.haptic('light'); renderMenu(); };
  A.myInto = el => {
    const g = el.dataset.g, i = player.into.indexOf(g);
    if (i >= 0) { if (player.into.length > 1) player.into.splice(i, 1); } else player.into.push(g);
    savePlayer(); N.haptic('light'); renderMenu();
  };
  A.matchType = () => {
    K.SUSPECTS.forEach(s => { if (!player.into.includes(genders[s.id])) genders[s.id] = rand(player.into); });
    saveGenders(); menuScreen = 'cast'; renderMenu();
  };
  A.howto = () => { S = null; menuScreen = 'howto'; renderMenu(); };
  // dawn, with more than one love: the one you pick gets the happy ending
  A.chooseLove = el => {
    if (!S || !S.ending || !S.ending.choose || !S.ending.choose.includes(el.dataset.id)) return;
    S.ending.love = el.dataset.id; N.haptic('medium'); render();
  };
  // dawn, in love with the killer: turn them in, or run away together
  A.fate = el => {
    if (!S || !S.ending || !S.ending.lovedKiller || S.ending.fate || !['turn', 'run'].includes(el.dataset.fate)) return;
    S.ending.fate = el.dataset.fate; N.haptic(el.dataset.fate === 'run' ? 'medium' : 'heavy'); render();
  };
  A.book = () => { S = null; menuScreen = 'book'; renderMenu(); };
  A.readPage = el => { bookKey = el.dataset.key; menuScreen = 'page'; renderMenu(); };
  A.gender = el => { genders[el.dataset.id] = el.dataset.g; saveGenders(); N.haptic('light'); renderMenu(); };
  A.shuffleCast = () => { K.SUSPECTS.forEach(s => genders[s.id] = rand(['m', 'f', 'nb'])); saveGenders(); renderMenu(); };
  A.allCast = el => { K.SUSPECTS.forEach(s => genders[s.id] = el.dataset.g); saveGenders(); renderMenu(); };

  $screen.addEventListener('click', ev => {
    const el = ev.target.closest('[data-act]');
    if (!el || el.disabled) return;
    if (S && S.candles <= 0 && ['map', 'room', 'talk', 'search', 'question', 'flirt', 'confide'].includes(el.dataset.act)) { S.screen = 'dawn'; return render(); }
    const fn = A[el.dataset.act];
    if (!['openFlirt', 'flirt'].includes(el.dataset.act)) flirtOpen = false;
    if (el.dataset.act !== 'answer') armed = null;
    if (el.dataset.act !== 'usePage') armedPage = null;
    // a happy ending, and the player has finished reading it: a good moment to ask for a rating
    const happy = S && S.screen === 'ending' && S.ending && S.ending.win && (S.ending.love || S.ending.fate === 'run');
    if (fn) fn(el);
    if (happy && ['again', 'newCase', 'book'].includes(el.dataset.act) && N.askForRating) N.askForRating();
  });

  /* swipe left for the next page or a later card, right for the one before */
  let touch = null;
  $screen.addEventListener('touchstart', ev => { const t = ev.touches[0]; touch = { x: t.clientX, y: t.clientY, el: ev.target.closest('.swipe') }; }, { passive: true });
  $screen.addEventListener('touchend', ev => {
    if (!touch || !touch.el) return;
    const t = ev.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y, el = touch.el; touch = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const act = dx < 0 ? el.dataset.next : el.dataset.prev, btn = el.querySelector(`[data-act=${act}]`);
    if (btn && btn.disabled) return;
    if (A[act]) { N.haptic('light'); A[act](); }
  }, { passive: true });

  /* the music toggle: in the top bar during play, in the corner everywhere else */
  const $mute = document.getElementById('mute');
  const drawMute = () => {
    document.querySelectorAll('#mute, .music-btn').forEach(b => { b.innerHTML = musicIcon() + (b.id === 'mute' && Music.muted() ? '<span>Play music</span>' : ''); b.setAttribute('aria-label', Music.muted() ? 'Music is off. Play music.' : 'Music is on. Mute it.'); b.setAttribute('aria-pressed', String(!Music.muted())); });
    document.body.classList.toggle('hud-on', !!$screen.querySelector('.hud'));
  };
  A.music = () => { Music.toggle(); drawMute(); N.haptic('light'); };
  $mute.addEventListener('click', A.music);
  // sound may only start from a completed tap on iOS (not a finger-down), so try on every tap and touch end
  ['click', 'touchend'].forEach(ev => document.addEventListener(ev, () => Music.start(), { capture: true, passive: true }));
  drawMute();
  setInterval(() => {
    const el = document.querySelector('[data-wait]'); if (!el || !S) return;
    const left = flirtWait(el.dataset.wait);
    if (left) el.textContent = 'Again in ' + clock(left);
    else if (!document.querySelector('.sheet')) render();
  }, 1000);

  window.KMKDebug = { state: () => S }; // handy while testing in a browser
  renderMenu();
})();
