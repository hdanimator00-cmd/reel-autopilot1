(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 4, s1: 4, r1: 4, r2: 12 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Bhaagte ya ludhakte?', 'Comment karo'],
    caps: { hook: ['Kurte mein *aag!*', 62], s1: ['Mann kehta hai: *bhaago!*', 56], r1: ['*Ruko, leto, ludhko!*', 56], r2: ['Bhaagne se *aag badhti* hai', 52] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); c.fillStyle = 'rgba(10,6,40,.45)'; c.fillRect(0, 0, 720, 1280);
      for (let i = 0; i < 6; i++) circ(c, 80 + i * 115, 240 + (i % 2) * 40, 6, ['#ffd23f', '#ff6a3a', '#7ab8ff'][i % 3]);
      const roll = id === 'r2' ? pop(u, 4, 4) : 0, fire = id === 'r2' ? 1 - pop(u, 8, 3) : 1;
      if (id === 'r2' && u > 4) { c.save(); c.translate(360, 1040); c.rotate(roll * Math.PI * 4); c.translate(-360, -1040); }
      critter(c, 'monkey', 360 + (id === 's1' ? Math.sin(t * 8) * 10 : 0), 1060, 0.55, t, { mood: 'scared', seed: 1 });
      if (id === 'r2' && u > 4) c.restore();
      if (fire > 0.05) for (let i = 0; i < 4; i++) { const ff = 0.6 + Math.sin(t * 12 + i) * 0.2; poly(c, [[320 + i * 25, 990], [332 + i * 25, 930 - ff * 40], [344 + i * 25, 990]], `rgba(255,${120 + i * 30},40,${fire})`); }
      if (id === 's1') tag(c, 560, 800, 'BHAAGO? →', P.navy, pop(u, 0.5), { size: 32 });
      if (id === 'r1' || id === 'r2') { tag(c, 360, 760, 'RUKO → LETO → LUDHKO', '#0f6b58', pop(u, 0.5), { size: 30 }); tag(c, 560, 860, 'BHAAGNA ✗', '#d12f52', pop(u, 1.5), { size: 26 }); }
    },
  });
})();
