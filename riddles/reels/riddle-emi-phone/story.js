(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const phone = (c, x, y) => { rr(c, x - 70, y - 130, 140, 260, 22, '#24242e'); rr(c, x - 58, y - 110, 116, 210, 12, '#7ab8ff'); txt(c, '₹10,000', x, y - 10, 26, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6.5, s1: 5, r1: 2.5, r2: 9 },
    think: ['*Kitna zyada?*', '₹ comment karo'], cta: ['Jodkar dekha tha?', 'Comment karo'],
    caps: { hook: ['₹10,000 phone. *₹1,000 × 12 mahine*', 46], s1: ['Khargosh: *itna sasta!*', 54], r1: ['*₹2,000 zyada!*', 62], r2: ['₹1,000 × 12 = *₹12,000*', 56] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); phone(c, 360, 560);
      critter(c, 'fox', 170, 1060, 0.5, t, { mood: 'sly', seed: 1 }); tag(c, 170, 1085, 'Dukaandar', P.navy, 1, { size: 24 });
      critter(c, 'rabbit', 550, 1060, 0.5, t, { mood: id === 'r1' || id === 'r2' ? 'shock' : 'happy', seed: 2, hop: id === 's1' }); tag(c, 550, 1085, 'Khargosh', P.navy, 1, { size: 24 });
      if (id === 'hook') bubble(c, 250, 820, 'Sirf ₹1,000|mahina!', 170, 900, pop(u, 2), { size: 28 });
      if (id === 'r2') { for (let i = 0; i < 12; i++) tag(c, 120 + (i % 6) * 96, 790 + Math.floor(i / 6) * 56, '₹1,000', '#0f6b58', pop(u, 0.2 + i * 0.15), { size: 20 }); tag(c, 360, 380, '₹12,000 − ₹10,000 = ₹2,000', '#d12f52', pop(u, 3), { size: 30 }); }
    },
  });
})();
