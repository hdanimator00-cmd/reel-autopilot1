(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  const report = (c, k, hot) => { rr(c, 190, 370, 340, 270, 18, '#fff6ea'); rr(c, 190, 370, 340, 62, 18, '#2b4fb8'); txt(c, 'BLOOD REPORT', 360, 402, 30, '#fff'); [['MAA', 'AB'], ['PAPA', 'AB'], ['BACHCHA', 'O']].forEach(([a, b], i) => { const y = 470 + i * 62; if (hot && i === 2) rr(c, 210, y - 28, 300, 56, 12, '#ffe066'); txt(c, a, 290, y, 34, P.ink); txt(c, b, 455, y, 44, i === 2 ? '#d12f52' : P.ink); }); };
  const grid = (c, u) => { rr(c, 150, 360, 420, 330, 18, '#fff6ea'); txt(c, 'MAA →   PAPA ↓', 360, 395, 26, P.ink); [['', 'A', 'B'], ['A', 'AA', 'AB'], ['B', 'AB', 'BB']].forEach((row, i) => row.forEach((v, j) => { if (!v) return; const x = 250 + j * 110, y = 450 + i * 80; const head = !i || !j; if (!head && u < 0.6 + (i * 2 + j) * 0.35) return; rr(c, x - 48, y - 32, 96, 64, 10, head ? '#2b4fb8' : '#ffe066'); txt(c, v, x, y, 34, head ? '#fff' : P.ink); })); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 6, r1: 3, r2: 13 },
    think: ['*Police kyun?*', 'Comment karo'], cta: ['Aapko pata tha?', 'Comment karo'],
    caps: { hook: ['Report: maa *AB*, papa *AB*, bachcha *O*. Doctor ne *police* bula li. Kyun?', 42], s1: ['Report *teen baar* check. Koi chhapai galti nahi', 44], r1: ['*Bachcha badal gaya!*', 58], r2: ['AB + AB se sirf *A, B ya AB*. O *nahi*', 46] },
    scene(c, t, id, u, d) {
      SET.office(c, t); const hot = id === 'r1' || id === 'r2';
      if (id === 'r2') grid(c, u); else report(c, 1, id !== 'hook' || u > 2);
      critter(c, 'bear', 110, 1090, 0.5, t, { mood: hot ? 'shock' : 'ok', seed: 1 }); tag(c, 110, 1115, 'Papa AB', P.navy, 1, { size: 24 });
      critter(c, 'bear', 290, 1090, 0.46, t, { mood: hot ? 'shock' : 'ok', seed: 2, hat: F.kit.bows('#ef3f80') }); tag(c, 290, 1115, 'Maa AB', P.navy, 1, { size: 24 });
      critter(c, 'bear', 440, 1090, 0.27, t, { mood: 'happy', seed: 4 }); tag(c, 440, 1115, 'O', '#d12f52', 1, { size: 26 });
      critter(c, 'owl', 610, 1090, 0.5, t, { mood: id === 'think' ? 'think' : 'shock', seed: 3, hat: hatOn('#ffffff', '+') }); tag(c, 610, 1115, 'Doctor', P.navy, 1, { size: 24 });
      if (id === 's1') bubble(c, 520, 800, 'Report|bilkul sahi!', 610, 920, pop(u, 0.4), { size: 28 });
      if (id === 'r1') tag(c, 360, 780, 'POLICE + DNA TEST 🚨', '#d12f52', pop(u, 0.5), { size: 34 });
      if (id === 'r2') { tag(c, 360, 750, 'O: KISI DABBE MEIN NAHI', '#d12f52', pop(u, 4), { size: 32 }); tag(c, 360, 830, '(Bombay group jaise durlabh case chhodkar)', P.navy, pop(u, 6), { size: 22 }); }
    },
  });
})();
