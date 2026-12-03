/* Kiss Me, Killer: the score. A slow gothic piece played live with Web Audio, so there's no file and
   no licence to worry about: a low organ drone, minor-key organ chords in D minor, church bells, and a
   music-box melody drifting over the top, all in a stone-hall reverb. It runs about five minutes
   (intro, theme, second theme, a dark turn, a tender part, the theme again) before it loops.

   To use a recorded track instead, put it in the project (e.g. music/theme.mp3), add "music" to DIRS in
   scripts/build.mjs, and set TRACK below. It must be free to use (CC0, or a licence you've checked). */
window.Music = (() => {
  'use strict';
  const TRACK = null; // e.g. 'music/theme.mp3'
  const KEY = 'kmk-music-v1';
  let muted = localStorage.getItem(KEY) === 'off';
  let ctx = null, out = null, timer = null, started = false, audio = null, nextBar = 0, bar = 0;

  const hz = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI note to frequency
  const BAR = 8, BEAT = BAR / 8; // seconds

  /* Chords as MIDI notes, with the drone's root. D minor, plus its relative major for the tender part. */
  const C = {
    Dm: [[50, 53, 57, 62], 38], Bb: [[46, 50, 53, 58], 34], Gm: [[43, 50, 55, 58], 31], A: [[45, 49, 52, 57], 33],
    C: [[48, 52, 55, 60], 36], Eb: [[46, 51, 55, 58], 39], F: [[48, 53, 57, 60], 41],
  };
  /* Music-box phrases: one [beat, note] list per bar, sparse, so it feels half-remembered. */
  const MEL = {
    theme: [[[0, 74], [2, 77], [3, 76], [4, 74], [6, 69]], [[0, 70], [2, 74], [4, 77], [5, 76], [6, 74]],
            [[0, 67], [1, 70], [2, 74], [4, 72], [6, 70]], [[0, 69], [2, 73], [4, 76], [6, 73], [7, 69]]],
    themeHigh: [[[0, 86], [2, 81], [4, 77], [6, 74]], [[0, 82], [2, 77], [3, 79], [4, 82], [6, 86]],
                [[0, 79], [2, 82], [4, 86], [5, 84], [6, 82]], [[0, 81], [2, 85], [4, 88], [6, 81]]],
    second: [[[0, 69], [2, 74], [3, 72], [4, 69], [6, 65]], [[0, 67], [2, 72], [4, 76], [6, 74]],
             [[0, 74], [1, 72], [2, 70], [4, 65], [6, 62]], [[0, 64], [2, 69], [4, 73], [6, 76]]],
    tender: [[[0, 72], [2, 77], [4, 81], [6, 79]], [[0, 76], [2, 79], [4, 72], [6, 74]],
             [[0, 77], [2, 74], [3, 76], [4, 77], [6, 81]], [[0, 79], [2, 77], [4, 74], [6, 70]]],
  };
  /* The piece: 38 bars of 8 seconds, about five minutes, then it starts again.
     Each section is 4 bars: [chords, melody or null, tolling bell?]. */
  const SECTIONS = [
    [['Dm', 'Bb', 'Gm', 'A'], null, true],          // midnight: organ and a bell, no tune yet
    [['Dm', 'Bb', 'Gm', 'A'], 'theme'],
    [['Dm', 'Bb', 'Gm', 'A'], 'themeHigh'],
    [['Dm', 'C', 'Bb', 'A'], 'second'],
    [['Gm', 'Dm', 'Eb', 'A'], null, true],          // the dark turn: bells in the crypt
    [['F', 'C', 'Dm', 'Bb'], 'tender'],              // something like hope
    [['F', 'C', 'Dm', 'Bb'], 'tender'],
    [['Dm', 'C', 'Bb', 'A'], 'second'],
    [['Dm', 'Bb', 'Gm', 'A'], 'theme'],
    [['Dm', 'A'], null],                              // fading out to begin again
  ];
  const SONG = SECTIONS.flatMap(([chords, mel, bell]) => chords.map((c, i) => ({ chord: C[c], tune: mel && MEL[mel][i], bell: bell && i % 2 === 0 })));

  function reverb() {
    const len = ctx.sampleRate * 3.5, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const r = ctx.createConvolver(); r.buffer = buf; return r;
  }

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain(); out.gain.value = 0;
    const dry = ctx.createGain(); dry.gain.value = .55;
    const wet = ctx.createGain(); wet.gain.value = .75;
    const rv = reverb();
    out.connect(dry).connect(ctx.destination);
    out.connect(rv).connect(wet).connect(ctx.destination);
  }

  /* an organ note: a few sine partials with a slow swell, through a soft filter */
  function organ(n, t, dur, vol) {
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1400;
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
  function drone(n, t, dur) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = hz(n);
    f.type = 'lowpass'; f.frequency.value = 260; f.Q.value = 2;
    lfo.frequency.value = .09; lg.gain.value = 120; lfo.connect(lg).connect(f.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.14, t + 2); g.gain.setValueAtTime(.14, t + dur - 1.5); g.gain.linearRampToValueAtTime(0, t + dur + .5);
    o.connect(f).connect(g).connect(out);
    o.start(t); lfo.start(t); o.stop(t + dur + .6); lfo.stop(t + dur + .6);
  }

  /* a music-box pluck: bright, quick to fade */
  function pluck(n, t) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = hz(n);
    o2.type = 'sine'; o2.frequency.value = hz(n) * 4.01;
    const g2 = ctx.createGain(); g2.gain.value = .12;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + 2.2);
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

  function scheduleBar(t) {
    const b = SONG[bar % SONG.length], [notes, root] = b.chord;
    notes.forEach(n => organ(n, t, BAR, .045));
    drone(root, t, BAR);
    if (b.bell) bell(62, t);
    if (b.tune) b.tune.forEach(([beat, n]) => pluck(n, t + beat * BEAT + (Math.random() - .5) * .04));
    bar++;
  }

  function tick() {
    while (nextBar < ctx.currentTime + BAR) { scheduleBar(nextBar); nextBar += BAR; }
  }

  function fade(to) {
    if (audio) { audio.volume = to ? .5 : 0; if (to) audio.play().catch(() => {}); else audio.pause(); return; }
    if (!ctx) return;
    const t = ctx.currentTime;
    out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t);
    out.gain.linearRampToValueAtTime(to ? .9 : 0, t + (to ? 3 : .6));
  }

  function play() {
    if (TRACK) {
      if (!audio) { audio = new Audio(TRACK); audio.loop = true; }
      return fade(1);
    }
    if (!ctx) setup();
    if (ctx.state === 'suspended') ctx.resume();
    if (!timer) { nextBar = ctx.currentTime + .1; tick(); timer = setInterval(tick, 1000); }
    fade(1);
  }
  function stop() {
    fade(0);
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx) setTimeout(() => { if (!timer && ctx.state === 'running') ctx.suspend(); }, 800);
  }

  // quiet when the app goes to the background, back when it returns
  document.addEventListener('visibilitychange', () => {
    if (!started || muted) return;
    document.hidden ? stop() : play();
  });

  return {
    /* call from a tap: browsers and iOS only allow sound to start from one */
    start() { if (started) return; started = true; if (!muted) play(); },
    toggle() {
      muted = !muted; localStorage.setItem(KEY, muted ? 'off' : 'on');
      started = true; muted ? stop() : play();
    },
    muted: () => muted,
  };
})();
