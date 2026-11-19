(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  const pen = (c, x, y) => { c.save(); c.translate(x, y); c.rotate(-0.5); rr(c, -90, -12, 180, 24, 8, '#2f6bd8'); poly(c, [[90, -12], [120, 0], [90, 12]], '#f4e6c8'); c.restore(); };
  const copy = (c, x, y) => { rr(c, x - 80, y - 100, 160, 200, 10, '#e8a03a'); rr(c, x - 60, y - 70, 120, 40, 6, '#fff6ea'); txt(c, 'COPY', x, y - 50, 24, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 4.5, s1: 4, r1: 3, r2: 12 },
    think: ['*Pen kitne ka?*', '₹ comment karo'], cta: ['₹10 bola tha?', 'Comment karo'],
    caps: { hook: ['Pen + copy = *₹110*', 58], s1: ['Copy, pen se *₹100 mehngi*', 52], r1: ['*₹5!* ₹10 nahi', 62], r2: ['₹5 + ₹105 = *₹110* ✓', 56] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); pen(c, 230, 620); copy(c, 500, 620); critter(c, 'monkey', 360, 1060, 0.5, t, { mood: id === 'think' ? 'think' : id === 'r1' || id === 'r2' ? 'happy' : 'ok', seed: 1 });
      if (id === 'hook') tag(c, 360, 830, 'PEN + COPY = ₹110', P.navy, pop(u, 0.5), { size: 34 });
      if (id === 's1') tag(c, 360, 830, 'COPY = PEN + ₹100', P.navy, pop(u, 0.3), { size: 34 });
      if (id === 'r1' || id === 'r2') { tag(c, 230, 760, '₹5', '#0f6b58', 1, { size: 40 }); tag(c, 500, 760, '₹105', '#0f6b58', pop(u, 0.3), { size: 40 }); }
      if (id === 'r2') { tag(c, 360, 450, '₹10 + ₹110 = ₹120 ✗', '#d12f52', pop(u, 1), { size: 30 }); tag(c, 360, 900, '₹5 + ₹105 = ₹110 ✓', '#0f6b58', pop(u, 6), { size: 32 }); }
    },
  });
})();
