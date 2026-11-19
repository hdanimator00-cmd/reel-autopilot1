(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const bag = (c, x, y, col) => { rr(c, x - 50, y - 60, 100, 110, 12, col); line(c, [[x - 25, y - 60], [x - 20, y - 90], [x + 20, y - 90], [x + 25, y - 60]], 6, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 4.5, r1: 2.5, r2: 12 },
    think: ['*Kaunsa sasta?*', 'Comment karo'], cta: ['Kaunsa chuna tha?', 'Comment karo'],
    caps: { hook: ['*2 lo 1 free* ya *30% off?*', 54], s1: ['₹100 ki cheez, chahiye *3*', 54], r1: ['*2 lo 1 free!*', 62], r2: ['₹200 vs ₹210. *₹10 bache*', 54] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 60, 300, 280, 140, 16, '#d12f52'); txt(c, '2 LO 1 FREE', 200, 370, 34, '#fff'); rr(c, 380, 300, 280, 140, 16, '#2f6bd8'); txt(c, '30% OFF', 520, 370, 40, '#fff');
      [0, 1, 2].forEach((i) => bag(c, 220 + i * 140, 700, ['#e8a03a', '#7ac46a', '#c7a0e8'][i]));
      critter(c, 'goat', 360, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'happy', seed: 1 });
      if (id === 'r1' || id === 'r2') glow(c, 200, 370, 170, P.yellow, 0.5);
      if (id === 'r2') { tag(c, 200, 480, '₹200', '#0f6b58', pop(u, 1), { size: 40 }); tag(c, 520, 480, '₹210', '#d12f52', pop(u, 4), { size: 40 }); tag(c, 360, 860, '= 33% OFF', '#0f6b58', pop(u, 8), { size: 36 }); }
    },
  });
})();
