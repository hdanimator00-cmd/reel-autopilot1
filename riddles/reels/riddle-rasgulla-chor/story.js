(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 7.5, s2: 6.5, r1: 3, r2: 7 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Chashni dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Rasgulle gayab!* Teen shaqi', 50], s1: ['Bakri: *ghaas*. Bhalu ka beta: *so raha tha*', 40], s2: ['Bandar: *mithai khaata hi nahi*', 46], r1: ['*Bandar!* Haath dekho', 56], r2: ['Mithai nahi khaata? *Chashni kyun?*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 560, 600, 130, 16, '#c98a3a'); txt(c, 'HALWAI', 360, 600, 32, '#7a4a2a'); rr(c, 290, 620, 140, 60, 10, '#fff6ea'); txt(c, 'KHAALI', 360, 652, 24, '#d12f52');
      critter(c, 'goat', 140, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); for (let i = 0; i < 4; i++) line(c, [[110 + i * 12, 935], [104 + i * 12, 955]], 5, '#3a9a3a'); tag(c, 140, 1085, 'Bakri', P.navy, 1, { size: 26 });
      rr(c, 270, 990, 180, 22, 8, '#7a4a2a'); critter(c, 'bear', 360, 1060, 0.4, t, { mood: 'ok', seed: 2 }); tag(c, 360, 960, 'Zzz', P.navy, 1, { size: 26 }); tag(c, 360, 1085, 'Bhalu Jr.', P.navy, 1, { size: 26 });
      if (hot) glow(c, 580, 930, 200, P.pink, 0.45); critter(c, 'monkey', 580, 1060, 0.5, t, { mood: hot ? 'scared' : id === 'think' ? 'think' : 'sly', seed: 3 });
      for (const hx of [530, 630]) for (let i = 0; i < 3; i++) { const yy = 960 + ((t * 60 + i * 25) % 60); circ(c, hx + i * 8 - 8, yy, 6, '#ffd36a'); }
      tag(c, 580, 1085, 'Bandar', hot ? '#d12f52' : P.navy, 1, { size: 26 });
      if (id === 's1') { bubble(c, 150, 800, 'Peeche|ghaas kha rahi thi', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 380, 820, 'Bench par|so raha tha', 360, 940, pop(u, 3.5), { size: 24 }); }
      if (id === 's2') bubble(c, 520, 780, 'Main mithai|khaata hi nahi!', 580, 880, pop(u, 0.3), { size: 26 });
      if (hot) tag(c, 580, 800, 'CHASHNI!', '#d12f52', pop(u, 0.4), { size: 32 });
    },
  });
})();
