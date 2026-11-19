(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const track = (c) => { rr(c, 0, 900, 720, 110, 0, '#9a8a70'); for (let x = 6; x < 720; x += 40) rr(c, x, 905, 18, 100, 3, '#6a4428'); rr(c, 0, 925, 720, 12, 0, '#4a4a5a'); rr(c, 0, 975, 720, 12, 0, '#4a4a5a'); };
  const train = (c, x) => { glow(c, x + 10, 880, 120, P.yellow, 0.5); rr(c, x, 780, 320, 190, 22, '#2f6bd8'); rr(c, x + 24, 805, 84, 62, 8, '#cfe8ff'); circ(c, x + 18, 880, 24, '#ffd23f'); circ(c, x + 70, 975, 26, P.ink); circ(c, x + 250, 975, 26, P.ink); };
  const car = (c, x, y) => { rr(c, x - 110, y - 50, 220, 80, 20, '#e8a03a'); rr(c, x - 70, y - 100, 140, 60, 16, '#e8a03a'); rr(c, x - 60, y - 90, 55, 42, 8, '#cfe8ff'); circ(c, x - 70, y + 34, 24, P.ink); circ(c, x + 70, y + 34, 24, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 7, r1: 4, r2: 13 },
    think: ['*Kis taraf bhaagoge?*', 'Comment karo'], cta: ['Ulta bhaagte?', 'Comment karo'],
    caps: { hook: ['Gaadi *patri par*, train aa rahi hai!', 46], s1: ['Train se *door*... ya train ki *taraf?*', 46], r1: ['Train ki taraf, *tircha!*', 54], r2: ['Tukde *aage* udte hain. *Peeche* raho.', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); track(c);
      const tx = id === 'hook' ? 760 - Math.min(1, u / 5) * 120 : 640; train(c, tx);
      car(c, 300, 945);
      const run = id === 'r1' || id === 'r2';
      const ex = run ? 250 + pop(u, 0.5, 2.5) * 240 : id === 's1' ? 250 : 360, ey = run ? 1080 - pop(u, 0.5, 2.5) * 0 : 1080;
      critter(c, 'elephant', ex, ey, 0.42, t, { mood: run ? 'happy' : 'scared', seed: 1 });
      if (id === 's1' || id === 'think') { tag(c, 130, 720, '← DOOR?', P.navy, pop(u, 0.3), { size: 30 }); tag(c, 520, 720, 'TRAIN KI TARAF? →', P.navy, pop(u, 1.6), { size: 28 }); }
      if (run) { line(c, [[250, 1060], [520, 1075]], 8, '#0f6b58'); tag(c, 420, 720, 'TRAIN KI TARAF, TIRCHA ✓', '#0f6b58', pop(u, 1), { size: 28 }); }
      if (id === 'r2') { const k = pop(u, 3, 3); for (let i = 0; i < 8; i++) { const x = 300 - k * (160 + i * 30), y = 900 - Math.sin(k * 3 + i) * 60 + i * 8; rr(c, x, y, 26, 18, 4, '#e8a03a'); } tag(c, 180, 640, '← TUKDE AAGE UDTE', '#d12f52', pop(u, 3), { size: 28 }); }
    },
  });
})();
