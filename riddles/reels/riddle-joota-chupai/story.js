(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const hoof = (x, y, s) => { oval(c0(), x - 7 * s, y, 6 * s, 11 * s, '#e0a020'); oval(c0(), x + 7 * s, y, 6 * s, 11 * s, '#e0a020'); };
  let CC = null; const c0 = () => CC;
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 6, s2: 4, r1: 2.5, r2: 10 },
    think: ['*Kisne chhupaye?*', 'Naam comment karo'], cta: ['Khur pehchaane?', 'Comment karo'],
    caps: { hook: ['Dulhe ke *joote gayab!* Haldi par nishaan', 44], s1: ['Nishaan *almaari* tak. Teen shaqi', 46], s2: ['Teeno: *main gaya hi nahi*', 48], r1: ['*Bakri!*', 70], r2: ['Ye *khur* ke nishaan hain', 50] },
    scene(c, t, id, u, d) {
      CC = c; SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 500, 380, 180, 330, 14, '#8a5a30'); rr(c, 510, 390, 75, 310, 8, '#9a6a3a'); rr(c, 595, 390, 75, 310, 8, '#9a6a3a'); txt(c, 'ALMAARI', 590, 360, 26, '#7a4a2a');
      oval(c, 200, 760, 120, 26, '#ffcc33'); txt(c, 'HALDI', 200, 760, 22, '#7a4a2a');
      for (let i = 0; i < 6; i++) { const x = 250 + i * 45, y = 760 - i * 18; if (hot) glow(c, x, y, 40, P.yellow, 0.4); hoof(x, y, hot && id === 'r2' ? 1.3 : 1); }
      [['fox', 'Lomdi', 130], ['bear', 'Bhalu', 330], ['goat', 'Bakri', 530]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 920, 200, P.pink, 0.45);
        critter(c, k, x, 1060, 0.48, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's2') { bubble(c, 330, 800, 'Main gaya|hi nahi!', 330, 900, pop(u, 0.2), { size: 28 }); }
      if (id === 'r2') { tag(c, 130, 880, 'PANJA', P.navy, pop(u, 1.5), { size: 24 }); tag(c, 330, 880, 'PANJA', P.navy, pop(u, 2.5), { size: 24 }); tag(c, 530, 880, 'KHUR ✓', '#d12f52', pop(u, 3.5), { size: 26 }); }
    },
  });
})();
