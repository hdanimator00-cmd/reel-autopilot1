//@CARDS
[
    { place: 'LONDON, 1983', lines: ['CAME FOR £3M', 'FOUND £26M'] },
    { place: 'HEATHROW', lines: ['AN INSIDE', 'MAN'] },
    { place: 'THE VAULT', count: [[6800, 'BAR', 'BARS']], pre: '', sub: 'OF GOLD · 3 TONNES' },
    { place: 'THE GETAWAY', lines: ['ONE VAN', 'THREE TONNES'] },
    { place: 'TODAY', lines: ['MOST OF IT', 'NEVER FOUND'] },
  ]
//@ART
      // a night warehouse: corrugated steel and a company sign; walls part to a smelting furnace
      const shed = walls((c) => { c.fillStyle = '#4a525c'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = -WALLW; x < WALLW; x += 0.18) c.fillRect(x, 0, 0.06, 8.6);
        c.fillStyle = '#1a2a4a'; c.fillRect(-1.6, 6.4, 3.2, 0.8); label(c, "BRINK'S-MAT · UNIT 7", 0, 6.8, 0.26, '700 100px "Oswald"', '#f4f0e6'); c.fillStyle = '#2a2a30'; c.fillRect(-1.2, 0, 2.4, 3.2); label(c, 'HEATHROW TRADING ESTATE', 0, 7.7, 0.13, '700 100px "Oswald"', '#c8d4e8'); });
      const furnace = flat([{ pts: rect(-WALLW, 0, WALLW, 8.6), fill: '#2a1a14' }, { pts: rect(-1.0, 0, 1.0, 2.4), fill: '#4a4a52' }, { pts: ell(0, 1.4, 0.55, 0.45, 24), fill: '#ff8a2a', cut: false }, { pts: ell(0, 1.4, 0.3, 0.25, 20), fill: '#ffe070', cut: false }], Z.far - 0.05, 200);
      const jet = H(P.jet(), Z.far + 0.1, [], 201); jet.scale.setScalar(0.8);
      const guard = A(1.7, { coat: '#3a4a6a', hat: 'cap', hatCol: '#2a3a5a', badge: true, mood: 'smile' }, 99, 1);
      const robbers = [0, 1, 2].map((i) => A(1.65 + (i % 2) * 0.08, { coat: '#1a1a1e', legs: '#141418', skin: '#1a1a1e', hat: 'cap', hatCol: '#1a1a1e' }, 210 + i));
      const cash = H(P.sign('EXPECTED: £3M CASH', '#f4ead0', '#1a1a1a', 2.2).slice(1), Z.will, [[0, 1.45]], 202);
      const gold = [[-1.0, 2.4], [0.1, 2.6], [1.1, 2.4], [-0.5, 3.4], [0.6, 3.5], [0.05, 4.4]].map(([x, y], i) => { const g = H(P.goldPile(), Z.bags + (i % 2) * 0.03, [[0, 0.6]], 220 + i); g.userData.home = [x, y]; g.scale.setScalar(0.55); return g; });
      const vanArt = [{ pts: rect(-1.1, 0.2, 0.5, 1.3), fill: '#e8e4dc' }, { pts: [[0.5, 0.2], [1.1, 0.2], [1.1, 0.8], [0.8, 1.1], [0.5, 1.1]], fill: '#e8e4dc' }, { pts: [[0.6, 0.75], [0.95, 0.75], [0.78, 1.0], [0.6, 1.0]], fill: '#2a3a4a', cut: false },
        ...[-0.7, 0.75].flatMap((x) => [{ pts: ell(x, 0.2, 0.2, 0.2, 18), fill: '#14110e' }, { pts: ell(x, 0.2, 0.08, 0.08, 10), fill: '#c0c4c8', cut: false }])];
      const van = H(vanArt, Z.plane, [], 230); van.scale.setScalar(1.3);
      const qm = H(P.sign('???', '#1a1a1e', '#e8c060', 1.2).slice(1), Z.will, [[0, 1.45]], 231);
      const ACT = {
        tints: ['#9ab4e8', '#9ab4e8', '#ffd890', '#d0d4dc', '#ffc98a'],
        update(t) {
          shed.part(t, CUE.c4 - 0.2); furnace.visible = t > CUE.c4 - 0.4;
          const jx = seg(t, CUE.c1, CUE.c1 + 4, (u) => u); jet.position.set(-5 + jx * 10, 6.0 + jx * 0.6, jet.position.z); jet.rotation.z = 0.06; jet.visible = jx > 0 && jx < 1;
          slideX(guard, t, -0.3, CUE.c1 + 0.1, CUE.c2 + 0.5, 6, 6); robbers.forEach((g, i) => slideX(g, t, -1.9 + i * 0.5, CUE.c1 + 1.4 + i * 0.25, CUE.c4 - 0.3, -6, 6));
          fly(cash, t, 0.2, 3.6, 0.6, CUE.c1 - 0.2);
          gold.forEach((g, i) => { const [x, y] = g.userData.home, tin = (t < CUE.c1 ? 1.2 : CUE.c2 + 0.3) + i * 0.25; g.visible = true; const a = seg(t, tin, tin + 0.5, E.outBack) * (t < CUE.c1 - 0.3 || t > CUE.c2 ? 1 : 0), out = seg(t, CUE.c3 + 0.8 + i * 0.08, CUE.c3 + 1.4 + i * 0.08, E.in);
            g.position.set(x + out * (1.0 - x), y + 7 * (1 - a) - out * (y - 0.6), g.position.z); g.scale.setScalar(0.55 * (1 - out * 0.8)); g.visible = a > 0.01 && out < 0.98; });
          const vin = seg(t, CUE.c3 + 0.1, CUE.c3 + 1.0, E.outQuint), vout = seg(t, CUE.c3 + 2.2, CUE.c3 + 3.4, E.in); van.position.set(-5 + 6.2 * vin + 6 * vout, 0.25, van.position.z); van.visible = vin > 0 && vout < 1;
          fly(qm, t, 0.1, 3.9, CUE.c4 + 1.8, null, { ease: E.outBack });
        },
        follow: (t) => [t < CUE.c2 ? guard.position.x + 0.2 : robbers[0].position.x + 0.3, 1.4, Z.crowd],
        spot2: (t) => [[van.position.x, 1.0, Z.plane], seg(t, CUE.c3, CUE.c3 + 0.5) * (1 - seg(t, CUE.c3 + 2.4, CUE.c3 + 3)) * 0.8],
        top: (t) => [[0, 3.4, Z.bags], 0.2 + 0.9 * Math.max(seg(t, 1.0, 1.6) * (1 - seg(t, CUE.c1 - 0.4, CUE.c1)), seg(t, CUE.c2, CUE.c2 + 0.6) * (1 - seg(t, CUE.c3 + 1.2, CUE.c3 + 1.8)))],
        horizon: (t) => (1 - seg(t, CUE.c4 - 0.2, CUE.c4 + 0.6)) * 0.6,
      };
//@MUSIC
[['E2', 'B2', 'G3', 'D4'], ['C2', 'G2', 'E3', 'B3']]
//@SOUND
      for (let i = 0; i < 6; i++) k.play('coin', 1.3 + i * 0.25, { gain: 0.25 }); k.noise(CUE.c1, { dur: 4, color: 'brown', filter: 'lowpass', f: 400, gain: 0.15, a: 1.0, hold: 2 }); k.play('key', CUE.c1 + 0.8, { gain: 0.4 });
      for (let i = 0; i < 6; i++) { k.play('thud', CUE.c2 + 0.5 + i * 0.25, { gain: 0.25, f: 140 }); k.play('sparkle', CUE.c2 + 0.5 + i * 0.25, { gain: 0.2, n: 2 }); }
      k.play('roller', CUE.c3 + 0.1, { dur: 0.9, gain: 0.25 }); k.play('whoosh', CUE.c3 + 2.3, { dur: 1.2, gain: 0.3 }); k.noise(CUE.c4, { dur: 3, color: 'pink', filter: 'bandpass', f: 300, gain: 0.12 }); k.play('impact', CUE.c4 + 1.9, { gain: 0.4 });
