(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const clock = (c, x, y, r, hot) => { if (hot) glow(c, x, y, r + 90, P.pink, 0.5); circ(c, x, y, r + 8, P.navy); circ(c, x, y, r, '#fff6ea');
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2, n = i === 9 ? 3 : i; txt(c, String(n), x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, r * 0.2, hot && (i === 9 || i === 3) ? '#d12f52' : P.ink); }
    line(c, [[x, y], [x + r * 0.45, y - r * 0.2]], 6, P.ink); line(c, [[x, y], [x - r * 0.1, y - r * 0.62]], 4, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 9 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Ghadi dekhi thi?', 'Comment karo'],
    caps: { hook: ['Station par ek *galti*. *5 second!*', 50], s1: ['Train, bench, chai, *ghadi*, board...', 46], r1: ['*Ghadi!*', 70], r2: ['*3 do baar*, aur *9 gayab!*', 52] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 0, 760, 720, 40, 0, '#8a8ba7'); rr(c, 0, 800, 720, 480, 0, '#c9b48c');
      rr(c, 220, 230, 280, 70, 12, '#ffd23f'); txt(c, 'JUNGLE JN.', 360, 266, 38, P.ink);
      for (let k = 0; k < 3; k++) { const x = -40 + k * 260 + (id === 'hook' ? -u * 10 : 0); rr(c, x, 540, 240, 210, 18, k ? '#2f6bd8' : '#d12f52'); for (let w = 0; w < 3; w++) rr(c, x + 20 + w * 72, 570, 56, 56, 8, '#cfe8ff'); circ(c, x + 50, 755, 22, P.ink); circ(c, x + 190, 755, 22, P.ink); }
      clock(c, 590, 420, 92, id === 'r1' || id === 'r2');
      rr(c, 60, 940, 240, 24, 8, '#7a4a2a'); rr(c, 70, 964, 16, 60, 4, '#5a3a20'); rr(c, 274, 964, 16, 60, 4, '#5a3a20');
      critter(c, 'monkey', 180, 940, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: 1 });
      critter(c, 'elephant', 520, 1080, 0.5, t, { mood: 'happy', seed: 2 }); rr(c, 420, 1000, 120, 60, 10, '#c98a3a'); tag(c, 480, 1000, 'CHAI', '#7a4a2a', 1, { size: 22 });
      if (id === 'r2') { tag(c, 470, 300, '9 KI JAGAH 3!', '#d12f52', pop(u, 0.4), { size: 30 }); }
    },
  });
})();
