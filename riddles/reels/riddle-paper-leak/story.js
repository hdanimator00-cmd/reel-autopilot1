(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 8, s2: 5, r1: 3, r2: 8.5 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Board dekha tha?', 'Comment karo'],
    caps: { hook: ['Paper leak! *Sirf chor jhooth* bolta hai', 44], s1: ['Bandar: *cricket*. Khargosh: *8 baje so gaya*', 40], s2: ['Ullu: *9 baje tak library*', 48], r1: ['*Ullu!* Board dekho', 56], r2: ['Library *8 baje band*. 9 tak kaise?', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 420, 300, 260, 230, 14, '#24305e'); txt(c, 'LIBRARY', 550, 340, 34, '#ffd23f'); rr(c, 450, 370, 200, 90, 10, hot ? '#d12f52' : '#fff6ea'); txt(c, 'BAND: 8 BAJE', 550, 415, 30, hot ? '#fff' : P.ink);
      if (hot) glow(c, 550, 415, 150, P.yellow, 0.5);
      rr(c, 50, 330, 200, 130, 12, '#fff6ea'); txt(c, 'PAPER', 150, 370, 28, P.ink); if (id === 'hook') tag(c, 150, 430, 'GAYAB!', '#d12f52', pop(u, 1), { size: 30 });
      [['monkey', 'Bandar', 130], ['rabbit', 'Khargosh', 360], ['owl', 'Ullu', 590]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 900, 220, P.pink, 0.45);
        critter(c, k, x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's1') { bubble(c, 150, 780, '9 baje tak|cricket', 130, 900, pop(u, 0.3), { size: 26 }); bubble(c, 370, 760, '8 baje|so gaya', 360, 900, pop(u, 3.8), { size: 26 }); }
      if (id === 's2') bubble(c, 520, 760, '9 baje tak|library mein', 590, 880, pop(u, 0.3), { size: 26 });
    },
  });
})();
