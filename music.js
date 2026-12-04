/* Kiss Me, Killer: the score. Played live with Web Audio, so there are no files and no licence to worry
   about. Three pieces, crossfaded as the screen changes:
   - main:  the masquerade. Organ drone and minor-key chords in D minor, church bells, a music-box tune.
            About five minutes (intro, theme, second theme, a dark turn, a tender part, the theme again).
   - death: when they kill you. A heartbeat that slows and stops, a low bell, dissonant chords, the
            music box falling apart.
   - love:  stolen nights and happy endings. F major, warm organ, a soft heartbeat, a sweet music-box tune.

   To use recorded tracks instead, put them in the project (e.g. music/main.mp3), add "music" to DIRS in
   scripts/build.mjs, and fill in TRACKS below. They must be free to use (CC0, or a licence you've checked). */
window.Music = (() => {
  'use strict';
  const TRACKS = {}; // e.g. { main: 'music/main.mp3', death: 'music/death.mp3', love: 'music/love.mp3' }
  const KEY = 'kmk-music-v1';
  let muted = localStorage.getItem(KEY) !== 'on'; // off until the player turns it on
  let ctx = null, master = null, out = null, timer = null, started = false, nextBar = 0, bar = 0, loops = 0;
  let mood = 'main', audio = null;

  const hz = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI note to frequency

  /* ---------- the pieces: each bar is { chord: [[notes], droneRoot], tune, bell, heart } ---------- */
  const C = {
    Dm: [[50, 53, 57, 62], 38], Bb: [[46, 50, 53, 58], 34], Gm: [[43, 50, 55, 58], 31], A: [[45, 49, 52, 57], 33],
    C: [[48, 52, 55, 60], 36], Eb: [[46, 51, 55, 58], 39], F: [[48, 53, 57, 60], 41],
    // death: low and close, with a Phrygian E-flat and a diminished chord grinding against the D
    dDm: [[38, 45, 50, 53], 38], dEb: [[39, 46, 51, 55], 38], dDim: [[37, 43, 46, 52], 38], dGm: [[43, 46, 50, 55], 31],
    // love: F major, voiced warm and open
    lF: [[53, 57, 60, 65], 41], lAm: [[52, 57, 60, 64], 45], lBb: [[50, 53, 58, 62], 46], lC: [[52, 55, 60, 64], 48], lDm: [[50, 53, 57, 62], 38],
  };
  const MEL = {
    theme: [[[0, 74], [2, 77], [3, 76], [4, 74], [6, 69]], [[0, 70], [2, 74], [4, 77], [5, 76], [6, 74]],
            [[0, 67], [1, 70], [2, 74], [4, 72], [6, 70]], [[0, 69], [2, 73], [4, 76], [6, 73], [7, 69]]],
    themeHigh: [[[0, 86], [2, 81], [4, 77], [6, 74]], [[0, 82], [2, 77], [3, 79], [4, 82], [6, 86]],
                [[0, 79], [2, 82], [4, 86], [5, 84], [6, 82]], [[0, 81], [2, 85], [4, 88], [6, 81]]],
    second: [[[0, 69], [2, 74], [3, 72], [4, 69], [6, 65]], [[0, 67], [2, 72], [4, 76], [6, 74]],
             [[0, 74], [1, 72], [2, 70], [4, 65], [6, 62]], [[0, 64], [2, 69], [4, 73], [6, 76]]],
    tender: [[[0, 72], [2, 77], [4, 81], [6, 79]], [[0, 76], [2, 79], [4, 72], [6, 74]],
             [[0, 77], [2, 74], [3, 76], [4, 77], [6, 81]], [[0, 79], [2, 77], [4, 74], [6, 70]]],
    // death: the main theme's first notes, slowing and sliding down a semitone, like a wound-down music box
    fall: [[[0, 74], [3, 73]], [[0, 70], [4, 69]], [[0, 65], [5, 64]], [[0, 62]]],
    // love
    loveA: [[[0, 72], [2, 77], [3, 76], [4, 77], [6, 81]], [[0, 76], [2, 72], [4, 76], [6, 79]],
            [[0, 77], [2, 74], [4, 77], [5, 79], [6, 81]], [[0, 79], [2, 76], [4, 72], [6, 79]]],
    loveB: [[[0, 81], [2, 84], [4, 81], [6, 77]], [[0, 77], [2, 81], [4, 74], [6, 77]],
            [[0, 74], [2, 77], [3, 79], [4, 82], [6, 81]], [[0, 79], [3, 76], [6, 72]]],
  };
  /* a section is [chords, melody or null, extras] for 4 (or fewer) bars */
  const build = sections => sections.flatMap(([chords, mel, x = {}]) => chords.map((c, i) => ({
    chord: C[c], tune: mel && MEL[mel][i], bell: x.bell && (x.everyBar || i % 2 === 0) ? x.bell : 0, heart: x.heart ? x.heart[i] || 0 : 0, firstOnly: x.firstOnly,
  })));
  const SONGS = {
    main: { bar: 8, organ: .045, warm: 1400, drone: .14, pluck: .09, bars: build([
      [['Dm', 'Bb', 'Gm', 'A'], null, { bell: 62 }],          // midnight: organ and a bell, no tune yet
      [['Dm', 'Bb', 'Gm', 'A'], 'theme'],
      [['Dm', 'Bb', 'Gm', 'A'], 'themeHigh'],
      [['Dm', 'C', 'Bb', 'A'], 'second'],
      [['Gm', 'Dm', 'Eb', 'A'], null, { bell: 62 }],          // the dark turn: bells in the crypt
      [['F', 'C', 'Dm', 'Bb'], 'tender'],                      // something like hope
      [['F', 'C', 'Dm', 'Bb'], 'tender'],
      [['Dm', 'C', 'Bb', 'A'], 'second'],
      [['Dm', 'Bb', 'Gm', 'A'], 'theme'],
      [['Dm', 'A']],                                           // fading out to begin again
    ]) },
    // about 80 seconds; the heartbeat only plays the first time through, and stops for good
    death: { bar: 10, organ: .03, warm: 700, drone: .13, pluck: .06, bars: build([
      [['dDm', 'dEb', 'dDm', 'dDim'], null, { bell: 50, heart: [5, 3, 2, 1], firstOnly: true }],
      [['dDm', 'dEb', 'dGm', 'dDim'], 'fall', { bell: 50 }],
    ]) },
    // about two and a half minutes, slow and close
    love: { bar: 9, organ: .04, warm: 900, drone: .07, pluck: .075, bars: build([
      [['lF', 'lAm', 'lBb', 'lC'], 'loveA'],
      [['lF', 'lDm', 'lBb', 'lC'], 'loveB'],
      [['lF', 'lAm', 'lBb', 'lC'], null, { heart: [2, 2, 2, 2] }], // just the two of you, breathing
      [['lF', 'lDm', 'lBb', 'lC'], 'loveB'],
    ]) },
  };

  /* ---------- the instruments ---------- */
  function reverb() {
    const len = ctx.sampleRate * 3.5, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const r = ctx.createConvolver(); r.buffer = buf; return r;
  }
  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; // mute fades this
    const dry = ctx.createGain(); dry.gain.value = .55;
    const wet = ctx.createGain(); wet.gain.value = .75;
    master.connect(dry).connect(ctx.destination);
    master.connect(reverb()).connect(wet).connect(ctx.destination);
  }
  /* each piece plays into its own gain, so one can fade out under the next */
  function newOut() { const g = ctx.createGain(); g.gain.value = 0; g.connect(master); return g; }

  /* an organ note: a few sine partials with a slow swell, through a soft filter */
  function organ(n, t, dur, vol, warm) {
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = warm;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 1.8);
    g.gain.setValueAtTime(vol, t + dur - 1.6);
    g.gain.linearRampToValueAtTime(0, t + dur + .4);
    [[1, 1], [2, .45], [3, .18], [4, .12]].forEach(([m, a]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.frequency.value = hz(n) * m; o.detune.value = (Math.random() - .5) * 6; og.gain.value = a;
      o.connect(og).connect(f); o.start(t); o.stop(t + dur + .5);
    });
    f.connect(g).connect(out);
  }
  /* the drone under everything: a dark sawtooth, its filter breathing slowly */
  function drone(n, t, dur, vol) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = hz(n);
    f.type = 'lowpass'; f.frequency.value = 260; f.Q.value = 2;
    lfo.frequency.value = .09; lg.gain.value = 120; lfo.connect(lg).connect(f.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 2); g.gain.setValueAtTime(vol, t + dur - 1.5); g.gain.linearRampToValueAtTime(0, t + dur + .5);
    o.connect(f).connect(g).connect(out);
    o.start(t); lfo.start(t); o.stop(t + dur + .6); lfo.stop(t + dur + .6);
  }
  /* a music-box pluck: bright, quick to fade */
  function pluck(n, t, vol) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = hz(n);
    o2.type = 'sine'; o2.frequency.value = hz(n) * 4.01; g2.gain.value = .12;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + 2.2);
    o.connect(g); o2.connect(g2).connect(g); g.connect(out);
    o.start(t); o2.start(t); o.stop(t + 2.3); o2.stop(t + 2.3);
  }
  /* a church bell: inharmonic partials and a long, slow decay */
  function bell(n, t) {
    [[1, .5], [2.76, .22], [5.4, .12], [8.93, .06], [.5, .3]].forEach(([m, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = hz(n) * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * .12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 7 / Math.sqrt(m));
      o.connect(g).connect(out); o.start(t); o.stop(t + 7.5);
    });
  }
  /* a heartbeat: lub-dub, two soft low thumps */
  function heartbeat(t) {
    [[0, .32], [.28, .22]].forEach(([dt, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), s = t + dt;
      o.type = 'sine'; o.frequency.setValueAtTime(70, s); o.frequency.exponentialRampToValueAtTime(38, s + .18);
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(a, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + .3);
      o.connect(g).connect(out); o.start(s); o.stop(s + .35);
    });
  }

  /* ---------- playing ---------- */
  function scheduleBar(t) {
    const song = SONGS[mood], b = song.bars[bar % song.bars.length], [notes, root] = b.chord, len = song.bar;
    notes.forEach(n => organ(n, t, len, song.organ, song.warm));
    drone(root, t, len, song.drone);
    if (b.bell) bell(b.bell, t);
    if (b.heart && !(b.firstOnly && loops)) for (let i = 0; i < b.heart; i++) heartbeat(t + i * len / b.heart);
    if (b.tune) b.tune.forEach(([beat, n]) => pluck(n, t + beat * len / 8 + (Math.random() - .5) * .04, song.pluck));
    bar++;
    if (bar % song.bars.length === 0) loops++;
    return len;
  }
  function tick() { while (nextBar < ctx.currentTime + 10) nextBar += scheduleBar(nextBar); }
  function ramp(g, to, secs) { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(to, t + secs); }

  function trackFor(m) { return TRACKS[m] || null; }
  function playTrack() {
    const src = trackFor(mood);
    if (!src) { if (audio) audio.pause(); return false; }
    if (!audio || !audio.src.endsWith(src)) { if (audio) audio.pause(); audio = new Audio(src); audio.loop = true; audio.volume = .5; }
    audio.play().catch(() => {});
    return true;
  }

  /* iOS: let the music play as music (not muted by the silent switch while it's on), or step aside when muted */
  function session(type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) {} }

  function play() {
    session('playback');
    if (playTrack()) return;
    if (!ctx) setup();
    // iOS only wakes audio inside a completed tap, and needs a sound played there to unlock it
    if (ctx.state !== 'running') ctx.resume();
    const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0);
    if (!out) { out = newOut(); ramp(out, 1, .1); }
    if (!timer) { nextBar = ctx.currentTime + .1; tick(); timer = setInterval(tick, 1000); }
    ramp(master, .9, 3);
  }
  function stop() {
    session('ambient');
    if (audio) audio.pause();
    if (!ctx) return;
    ramp(master, 0, .6);
    if (timer) { clearInterval(timer); timer = null; }
    setTimeout(() => { if (!timer && ctx.state === 'running') ctx.suspend(); }, 800);
  }
  /* switch pieces: the old one fades out under the new one */
  function setMood(m) {
    if (!SONGS[m] || m === mood) return;
    mood = m; bar = 0; loops = 0;
    if (!started || muted) return;
    if (playTrack()) return;
    if (!ctx) return play();
    const old = out; out = newOut();
    if (old) { ramp(old, 0, 2.5); setTimeout(() => old.disconnect(), 9000); }
    ramp(out, 1, m === 'main' ? 4 : 2);
    if (ctx.state !== 'running') ctx.resume();
    nextBar = ctx.currentTime + .15; tick();
    if (!timer) timer = setInterval(tick, 1000);
  }

  // quiet when the app goes to the background, back when it returns
  document.addEventListener('visibilitychange', () => {
    if (!started || muted) return;
    document.hidden ? stop() : play();
  });

  return {
    /* call from a tap: browsers and iOS only allow sound to start from one */
    /* call on every tap: the first one starts the music, later ones wake it if iOS suspended it */
    start() {
      started = true;
      if (muted || document.hidden) return;
      if (!ctx || ctx.state !== 'running' || !timer) play();
    },
    toggle() {
      muted = !muted; localStorage.setItem(KEY, muted ? 'off' : 'on');
      started = true; muted ? stop() : play();
    },
    mood: setMood,
    muted: () => muted,
    now: () => mood,
  };
})();
