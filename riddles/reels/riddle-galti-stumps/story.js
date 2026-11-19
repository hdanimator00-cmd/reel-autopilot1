(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const stumps = (c, x, y, n, hot) => { if (hot) glow(c, x, y - 50, 110, P.pink, 0.5); for (let i = 0; i < n; i++) rr(c, x - (n - 1) * 9 + i * 18 - 4, y - 110, 8, 110, 3, '#f4e6c8'); rr(c, x - (n - 1) * 9 - 6, y - 116, (n - 1) * 18 + 12, 6, 3, '#e0a020'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 8 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Stumps gine the?', 'Comment karo'],
    caps: { hook: ['Cricket mein ek *galti*. *5 second!*', 48], s1: ['Batsman, bowler, umpire, *wicket*', 48], r1: ['*Wicket!*', 70], r2: ['Wicket mein *sirf 3 stump!*', 54] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      poly(c, [[300, 640], [420, 640], [520, 1100], [200, 1100]], '#d8c088');
      stumps(c, 360, 690, 3, false); stumps(c, 360, 1080, 4, hot);
      critter(c, 'monkey', 450, 760, 0.36, t, { mood: 'happy', seed: 1 }); tag(c, 450, 780, 'Batsman', P.navy, 1, { size: 20 });
      critter(c, 'lion', 240, 1060, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: 2 }); tag(c, 240, 1085, 'Bowler', P.navy, 1, { size: 22 });
      critter(c, 'owl', 560, 1040, 0.4, t, { mood: 'ok', seed: 3 }); tag(c, 560, 1085, 'Umpire', P.navy, 1, { size: 22 });
      for (let i = 0; i < 6; i++) critter(c, ['rabbit', 'goat', 'fox'][i % 3], 70 + i * 116, 560, 0.2, t, { mood: 'happy', seed: i, hop: true });
      if (id === 'r2') tag(c, 360, 900, '4 STUMP ✗', '#d12f52', pop(u, 0.8), { size: 32 });
    },
  });
})();
