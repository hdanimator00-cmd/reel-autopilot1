(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;
  const X = [120, 240, 360, 480, 600], OUT = [1, 3];
  const candle = (c, x, h, lit, t, k) => { rr(c, x - 26, 1000 - h, 52, h, 10, '#f6efe0'); rr(c, x - 30, 1000, 60, 18, 8, '#c98a3a');
    if (lit) { glow(c, x, 1000 - h - 40, 90, P.yellow, 0.5); circ(c, x, 1000 - h - 30 - Math.sin(t * 9 + k) * 4, 16, '#ffb020'); circ(c, x, 1000 - h - 24, 9, '#fff1a8'); }
    else line(c, [[x, 1000 - h - 10], [x + 8, 1000 - h - 60 - (t * 30) % 40]], 4, 'rgba(120,120,120,0.6)'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 5.5, r1: 2.5, r2: 9 },
    think: ['*Kitni bachi?*', 'Number comment karo'], cta: ['3 bola tha?', 'Comment karo'],
    caps: { hook: ['*5 jal rahi*, hawa aayi, *2 bujh gayi*', 46], s1: ['Baaki 3 *raat bhar jali*', 50], r1: ['Sirf *2!*', 64], r2: ['Jalne wali *pighal gayi*', 50] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t); const morning = id === 'r1' || id === 'r2';
      X.forEach((x, i) => { const out = OUT.includes(i) && id !== 'hook'; const melt = morning && !OUT.includes(i);
        if (melt) { rr(c, x - 34, 990, 68, 18, 8, '#f6efe0'); rr(c, x - 30, 1000, 60, 18, 8, '#c98a3a'); return; }
        candle(c, x, 240, !out && !morning, t, i); if (morning && OUT.includes(i)) glow(c, x, 880, 120, P.pink, 0.4); });
      if (id === 'hook' && u > 0.5) for (let i = 0; i < 4; i++) line(c, [[-40 + ((t * 500 + i * 120) % 800), 620 + i * 30], [40 + ((t * 500 + i * 120) % 800), 610 + i * 30]], 6, 'rgba(160,190,230,0.7)');
      if (morning) tag(c, 360, 700, 'SUBAH', P.navy, 1, { size: 34 });
    },
  });
})();
