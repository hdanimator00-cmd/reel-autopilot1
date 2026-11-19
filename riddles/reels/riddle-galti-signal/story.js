(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const light = (c, x, y, hot) => { if (hot) glow(c, x, y, 160, P.pink, 0.5); rr(c, x - 6, y + 120, 12, 260, 4, '#4a4a5a'); rr(c, x - 44, y - 130, 88, 250, 18, '#24242e'); circ(c, x, y - 85, 30, '#3ee08a'); circ(c, x, y - 5, 30, '#ffd23f'); circ(c, x, y + 75, 30, '#ff3a3a'); };
  const car = (c, x, y, col) => { rr(c, x - 80, y - 40, 160, 60, 16, col); rr(c, x - 50, y - 75, 100, 44, 12, col); rr(c, x - 40, y - 68, 36, 28, 6, '#cfe8ff'); circ(c, x - 50, y + 24, 18, P.ink); circ(c, x + 50, y + 24, 18, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 11 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Aapne pakda?', 'Comment karo'],
    caps: { hook: ['Chauraahe par *galti*. *5 second!*', 48], s1: ['Gaadiyan, zebra, *signal*, police', 48], r1: ['*Signal!*', 70], r2: ['*Laal hamesha upar* hoti hai', 52] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 0, 760, 720, 520, 0, '#4a4a56'); for (let i = 0; i < 7; i++) rr(c, 40 + i * 95, 1000, 60, 140, 4, '#f4f4f4');
      light(c, 600, 480, hot); car(c, 200, 900, '#d12f52'); car(c, 420, 880, '#2f6bd8');
      critter(c, 'elephant', 110, 1150, 0.4, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 110, 1170, 'Police', P.navy, 1, { size: 22 });
      if (id === 'r2') { tag(c, 470, 395, 'HARA UPAR ✗', '#d12f52', pop(u, 0.8), { size: 28 }); tag(c, 470, 555, 'LAAL NEECHE ✗', '#d12f52', pop(u, 2), { size: 28 }); }
    },
  });
})();
