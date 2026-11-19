(function () {
  const F = window.FLAT, { P, SET, tag, critter, glow, oval, circ, tree, hut } = F, { pop } = F.kit;
  const sh = (c, x, y, w, dir) => oval(c, x + dir * w * 0.7, y, w, 16, 'rgba(20,30,10,.38)');
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 3, r2: 10 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Kitne second lage?', 'Comment karo'],
    caps: { hook: ['Ek cheez *galat* hai. *5 second!*', 50], s1: ['Har cheez *dhyaan se* dekho', 50], r1: ['*Ped ki parchhai!*', 56], r2: ['Sooraj baayein. Parchhai *daayein* girti hai', 42] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); glow(c, 90, 330, 150, P.yellow, 0.9); circ(c, 90, 330, 60, '#ffd23f');
      const bad = id === 'r1' || id === 'r2';
      const shd = (x, y, w, dir) => { c.save(); c.translate(x, y); c.scale(dir, 1); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.beginPath(); c.moveTo(-20, -6); c.lineTo(w, -16); c.lineTo(w + 30, 22); c.lineTo(-20, 26); c.closePath(); c.fillStyle = 'rgba(15,35,8,.6)'; c.fill(); c.restore(); };
      [[110, 1], [290, 1], [620, -1]].forEach(([x, dir], i) => { if (bad && dir < 0) glow(c, x - 70, 1000, 150, P.pink, 0.55); tree(c, x, 990, 0.6, t, '#179669', i); shd(x, 990, 130, dir); });
      shd(560, 1100, 120, 1); hut(c, 560, 1100, 0.5);
      [['monkey', 120], ['elephant', 330]].forEach(([k, x], i) => { shd(x, 1102, 110, 1); critter(c, k, x, 1100, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: i }); });
      if (bad) tag(c, 500, 880, 'ULTI PARCHHAI!', '#d12f52', pop(u, 0.4), { size: 30 });
      if (id === 'r2') { tag(c, 90, 430, 'SOORAJ', P.navy, pop(u, 0.3), { size: 26 }); tag(c, 300, 1040, 'SAHI →', '#0f6b58', pop(u, 1.5), { size: 24 }); tag(c, 500, 1040, '← GALAT', '#d12f52', pop(u, 2.5), { size: 24 }); }
    },
  });
})();
