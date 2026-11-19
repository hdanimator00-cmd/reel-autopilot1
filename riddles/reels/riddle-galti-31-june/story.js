(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 7 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Kitne second lage?', 'Comment karo'],
    caps: { hook: ['Classroom mein ek *galti*. *5 second!*', 46], s1: ['Board, ghadi, naksha, *sab dekho*', 48], r1: ['*Tareekh!*', 70], r2: ['June mein *sirf 30 din!*', 54] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 300, 420, 260, 12, '#1f4a3a'); rr(c, 50, 290, 440, 280, 14, 'rgba(0,0,0,0)');
      txt(c, 'Tareekh: 31 June', 270, 350, 34, hot ? '#ffd23f' : '#f4f4f4'); txt(c, '7 x 8 = 56', 270, 420, 34, '#f4f4f4'); txt(c, 'Aaj: Paheli', 270, 490, 30, '#f4f4f4');
      if (hot) glow(c, 270, 350, 160, P.pink, 0.45);
      circ(c, 600, 330, 60, '#fff6ea'); line(c, [[600, 330], [630, 310]], 6, P.ink); line(c, [[600, 330], [600, 290]], 4, P.ink);
      rr(c, 520, 420, 160, 120, 8, '#8ac4e8'); oval(c, 580, 480, 40, 26, '#5aa860'); circ(c, 600, 630, 46, '#3a8ad8'); oval(c, 590, 620, 22, 16, '#5aa860');
      [['rabbit', 130], ['monkey', 330], ['owl', 530]].forEach(([k, x], i) => { rr(c, x - 80, 960, 160, 20, 6, '#7a4a2a'); critter(c, k, x, 1060, 0.44, t, { mood: id === 'think' ? 'think' : 'happy', seed: i }); });
      if (id === 'r2') tag(c, 270, 600, 'JUNE = 30 DIN', '#d12f52', pop(u, 1), { size: 32 });
    },
  });
})();
