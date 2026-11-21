(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;
  const COL = ['#e2453c', '#f2b632', '#4f86d9', '#3fae5a', '#e87fa8'];
  const A = [{ k: 'monkey', n: 'Bandar', x: 140, s: 'Khargosh ne|liye!' }, { k: 'rabbit', n: 'Khargosh', x: 360, s: 'Bakri ne|liye!' }, { k: 'goat', n: 'Bakri', x: 580, s: 'Maine nahi|liye!' }];
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6.5, s1: 9, r1: 2.5, r2: 12 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Kiska naam socha tha?', 'Comment karo'],
    caps: { hook: ['*Gubbare chori!* Sirf *ek jhootha*', 46], r1: ['*Khargosh!*', 64], r2: ['Sirf tab *ek hi jhootha* bachta hai', 44] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      for (let i = 0; i < 5; i++) { const x = 120 + i * 120, y = 640 - (id === 'hook' ? ((t * 40 + i * 30) % 300) : 0); line(c, [[x, y + 60], [x, y + 160]], 3, '#555'); circ(c, x, y, 46, COL[i]); }
      tag(c, 360, 520, 'MELA', '#7a4a2a', 1, { size: 32 });
      A.forEach((a, i) => { if (hot && i === 1) glow(c, a.x, 940, 210, P.pink, 0.45);
        critter(c, a.k, a.x, 1060, 0.5, t, { mood: hot && i === 1 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, a.x, 1085, a.n, hot && i === 1 ? '#d12f52' : P.navy, 1, { size: 26 });
        if (id === 's1' || id === 'think') bubble(c, a.x, 800, a.s, a.x, 900, pop(u, 0.3 + i * 2.6), { size: 24 }); });
      if (hot) tag(c, 360, 760, '1 JHOOTHA = KHARGOSH', '#d12f52', pop(u, 0.5), { size: 30 });
    },
  });
})();
