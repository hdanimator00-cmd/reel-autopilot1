(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  const bag = (c, x, y, col) => { line(c, [[x - 22, y - 44], [x, y - 66], [x + 22, y - 44]], 8, '#5a3a20'); rr(c, x - 42, y - 46, 84, 96, 22, col); rr(c, x - 28, y - 4, 56, 38, 10, 'rgba(255,255,255,.35)'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 6, s2: 4, r1: 3, r2: 9 },
    think: ['*Kaise?*', 'Comment karo'], cta: ['Teesra basta dekha?', 'Comment karo'],
    caps: { hook: ['Ek hi din, ek hi maa-baap, ek hi saal, par *judwa nahi*. *Kaise?*', 44], s1: ['Teacher: *judwa ho?* Dono: *nahi!*', 48], s2: ['Aur dono *sach* bol rahe hain', 50], r1: ['*Wo teen hain!*', 64], r2: ['Ek saath teen bacche: *triplets*', 50] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 300, 390, 300, 18, 8, '#7a4a2a'); [['#d12f52', 345], ['#2f6bd8', 450], ['#149c86', 555]].forEach(([col, x], i) => { if (hot && i === 2) glow(c, x, 485, 130, P.yellow, 0.7); bag(c, x, 480, col); });
      rr(c, 80, 590, 190, 120, 14, '#fff6ea'); txt(c, 'JANAM DIN', 175, 622, 24, '#7a4a2a'); txt(c, '5 MARCH', 175, 672, 32, '#d12f52');
      critter(c, 'owl', 590, 840, 0.4, t, { mood: id === 'think' ? 'think' : 'ok', seed: 7 }); tag(c, 590, 860, 'Teacher', P.navy, 1, { size: 22 });
      critter(c, 'rabbit', 150, 1100, 0.52, t, { mood: hot ? 'happy' : 'ok', seed: 1 }); critter(c, 'rabbit', 370, 1100, 0.52, t, { mood: hot ? 'happy' : 'ok', seed: 2 });
      if (hot) { const k = id === 'r1' ? pop(u, 0.2, 0.6) : 1; critter(c, 'rabbit', 820 - 230 * k, 1100, 0.52, t, { mood: 'happy', arms: 'up', hop: true, seed: 3 }); tag(c, 590, 1125, 'Teesra!', '#d12f52', pop(u, 0.6), { size: 26 }); }
      if (id === 's1') { bubble(c, 520, 700, 'Tum dono|judwa ho?', 580, 760, pop(u, 0.2), { size: 26 }); bubble(c, 280, 810, 'Nahi!', 260, 920, pop(u, 2.6), { size: 36 }); }
      if (id === 'r2') { tag(c, 150, 1125, '5 March', P.navy, pop(u, 1), { size: 24 }); tag(c, 370, 1125, '5 March', P.navy, pop(u, 1.5), { size: 24 }); tag(c, 360, 820, 'TRIPLETS = 3', '#d12f52', pop(u, 2.4), { size: 36 }); }
    },
  });
})();
