//@CARDS
[
    { place: 'ANTWERP, 2003', lines: ['THE SAFEST', 'VAULT ON EARTH'] },
    { place: 'THE VAULT', lines: ['10 LAYERS', 'OF SECURITY'] },
    { place: 'THE TRICKS', lines: ['HAIRSPRAY', '& A COPIED KEY'] },
    { place: 'THE HAUL', count: [[100, 'MILLION', 'MILLION']], sub: 'IN DIAMONDS' },
    { place: 'A FOREST', lines: ['ONE HALF-EATEN', 'SANDWICH'] },
  ]
//@ART
      // the vault: a steel wall with a round door; sawn into two flats that part for the forest
      function paintVault(c) { c.fillStyle = '#5a6068'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(255,255,255,0.06)'; for (let x = -WALLW; x < WALLW; x += 0.5) c.fillRect(x, 0, 0.03, 8.6);
        for (let y = 0.4; y < 8.6; y += 0.8) for (let x = -WALLW + 0.25; x < WALLW; x += 0.5) { c.fillStyle = 'rgba(20,20,24,0.5)'; c.beginPath(); c.arc(x, y, 0.035, 0, TAU); c.fill(); }
        c.fillStyle = '#8a9098'; c.beginPath(); c.arc(-0.2, 4.4, 1.9, 0, TAU); c.fill(); c.fillStyle = '#6a7078'; c.beginPath(); c.arc(-0.2, 4.4, 1.55, 0, TAU); c.fill();
        c.strokeStyle = '#2a2e34'; c.lineWidth = 0.06; for (let i = 0; i < 6; i++) { const a = i * TAU / 6; c.beginPath(); c.moveTo(-0.2, 4.4); c.lineTo(-0.2 + Math.cos(a) * 1.2, 4.4 + Math.sin(a) * 1.2); c.stroke(); }
        c.fillStyle = '#c8ccd2'; c.beginPath(); c.arc(-0.2, 4.4, 0.35, 0, TAU); c.fill(); label(c, 'DIAMOND CENTRE · VAULT', -0.2, 7.2, 0.2, '700 100px "Oswald"', '#e8e4dc'); }
      const wallL = cutout([{ draw: paintVault }, { pts: rect(-WALLW, 0, SPLIT, 8.6) }], { res: 150, seed: 2 }); wallL.position.z = Z.far;
      const wallR = cutout([{ draw: paintVault }, { pts: rect(SPLIT, 0, WALLW, 8.6) }], { res: 150, seed: 3 }); wallR.position.z = Z.far + 0.004;
      // the forest behind: dark pines on the sky cloth
      const pine = (x, h) => [{ pts: [[x - 0.5 * h / 3, 0.3], [x + 0.5 * h / 3, 0.3], [x, h]], fill: '#1e3a2a' }, { pts: rect(x - 0.05, 0, x + 0.05, 0.32), fill: '#4a3020' }];
      const forest = flat([].concat(...[-2.6, -1.8, -1.0, -0.2, 0.6, 1.4, 2.2, 3.0].map((x, i) => pine(x, 3.2 + (i % 3) * 0.8))), Z.far - 0.3, 11);
      // security: three signs and a giant lock flown in
      const sec = [['HEAT SENSORS', -1.0, 3.9], ['RADAR', 1.0, 4.2], ['100,000,000 COMBINATIONS', 0.0, 3.2]].map(([t, x, y], i) => { const g = hung(cutout(P.sign(t, '#1a1a1e', '#ffd040', 1.5 + (i === 2) * 0.9).slice(1).map((o) => o), { seed: 40 + i, res: 260 }), Z.will, [[0, 1.45]]); g.userData.home = [x, y]; return g; });
      const lock = hung(cutout(P.padlock(false), { seed: 45, res: 300 }), Z.bags, [[0, 0.75]]); lock.scale.setScalar(1.6);
      // the tricks: a hairspray can with a mist, a key
      const can = hung(cutout([{ pts: round(rect(-0.14, 0, 0.14, 0.7), 1), fill: '#e8508a' }, { pts: rect(-0.08, 0.7, 0.08, 0.82), fill: '#c8ccd2' }, { draw(c) { label(c, 'HAIRSPRAY', 0, 0.38, 0.06, '700 100px "Oswald"', '#ffffff'); } }], { seed: 46, res: 300 }), Z.plane, [[0, 0.82]]);
      const mist = hung(cutout([{ pts: ell(0, 0, 0.5, 0.25, 20), fill: 'rgba(240,240,255,0.55)', ink: 0 }], { seed: 47, res: 200, thick: 0.005 }), Z.plane + 0.02, []);
      const key = hung(cutout(P.key(), { seed: 48, res: 300 }), Z.plane, [[0.05, 0.3]]); key.scale.setScalar(1.4);
      // the haul: diamonds flown in, a velvet tray
      const gems = [[-1.2, 3.2], [-0.4, 3.6], [0.4, 3.3], [1.2, 3.7], [-0.8, 4.5], [0.0, 4.8], [0.8, 4.5]].map(([x, y], i) => { const g = hung(cutout(P.diamond(['#bfe6ff', '#e8f4ff', '#cfe0ff'][i % 3]), { seed: 50 + i, res: 260 }), Z.bags + (i % 2) * 0.03, [[0, 0.6]]); g.userData.home = [x, y]; g.scale.setScalar(0.9); return g; });
      // the thieves (two, in black, with bags) and the police
      const thief = (seed) => onSlot(cutout(fig(1.6, { coat: '#1a1a1e', legs: '#141418', hat: 'cap', hatCol: '#1a1a1e', hold: 'bag', mood: 'smile' }), { seed, res: 300 }), Z.crowd, -1, 0.45);
      const th1 = thief(61), th2 = thief(62);
      const cop = onSlot(cutout(fig(1.7, { coat: '#1e2a4a', hat: 'cap', hatCol: '#1e2a4a', badge: true, point: true }), { seed: 63, res: 300 }), Z.crowd, -1, 0.45);
      // the forest finds: a bin bag and the sandwich
      const bag = flat([{ pts: round([[-0.5, 0], [0.5, 0], [0.55, 0.6], [0.2, 0.9], [0.05, 1.05], [-0.1, 0.9], [-0.5, 0.65]], 2), fill: '#1a1a1e' }, { line: [[-0.1, 0.9], [0.15, 1.0]], w: 0.03, color: '#3a3a40' }], Z.plane, 70); bag.position.x = 1.3;
      const sandArt = [{ pts: round([[-0.7, 0], [0.7, 0], [0.75, 0.18], [-0.75, 0.18]], 1), fill: '#d8a060' }, { pts: rect(-0.68, 0.16, 0.68, 0.24), fill: '#e85a4a', cut: false }, { pts: rect(-0.66, 0.22, 0.6, 0.3), fill: '#8ac04a', cut: false },
        { pts: round([[-0.72, 0.28], [0.72, 0.28], [0.7, 0.5], [0.3, 0.52], [0.2, 0.42], [0.08, 0.5], [-0.72, 0.5]], 1), fill: '#e0a868' }, { draw(c) { label(c, 'SALAMI', -0.2, 0.39, 0.09, '700 100px "Oswald"', '#7a3a1a'); } }];
      const sand = hung(cutout(sandArt, { seed: 71, res: 320 }), Z.will, [[-0.5, 0.5], [0.5, 0.5]]); sand.scale.setScalar(1.7);
      const ACT = {
        tints: ['#c8d4e8', '#d0d4dc', '#ffd890', '#e8f4ff', '#b8e8b0'],
        update(t) {
          const part = seg(t, CUE.c4, CUE.c4 + 1.1, E.inOut); wallL.position.x = -4.2 * part; wallR.position.x = 4.2 * part; forest.visible = part > 0.02;
          sec.forEach((g, i) => { const [x, y] = g.userData.home, tin = CUE.c1 + 0.2 + i * 0.5, out = seg(t, CUE.c3 - 0.3, CUE.c3 + 0.3, E.in); g.position.set(x, y + 7 * (1 - seg(t, tin, tin + 0.6, E.out)) + 8 * out, g.position.z); g.rotation.z = 0.03 * Math.sin(t * 1.3 + i); });
          const lk = seg(t, CUE.c1 + 1.6, CUE.c1 + 2.2, E.outBack) * (1 - seg(t, CUE.c2 + 2.6, CUE.c2 + 3.2, E.in)); lock.position.set(0.9, 1.6 + 7 * (1 - lk), lock.position.z); lock.rotation.z = 0.04 * Math.sin(t * 1.5);
          const cn = seg(t, CUE.c2 + 0.2, CUE.c2 + 0.8, E.out) * (1 - seg(t, CUE.c3 - 0.2, CUE.c3 + 0.4, E.in)); can.position.set(-1.6, 3.8 + 7 * (1 - cn), can.position.z); can.rotation.z = -0.5;
          const ms = seg(t, CUE.c2 + 0.9, CUE.c2 + 1.6); mist.visible = false; mist.position.set(-1.1 + ms * 0.5, 5.3, mist.position.z); mist.scale.setScalar(0.4 + ms);
          const ky = seg(t, CUE.c2 + 2.0, CUE.c2 + 2.6, E.out) * (1 - seg(t, CUE.c3 - 0.2, CUE.c3 + 0.4, E.in)); key.position.set(0.9, 2.6 + 7 * (1 - ky), key.position.z); key.rotation.z = 0.15 * Math.sin(t * 2);
          gems.forEach((g, i) => { const [x, y] = g.userData.home, tin = CUE.c3 + 0.3 + i * 0.3, out = seg(t, CUE.c4 - 0.2 + i * 0.05, CUE.c4 + 0.5, E.in); g.position.set(x, y + 7 * (1 - seg(t, tin, tin + 0.5, E.outBack)) + 8 * out, g.position.z); g.rotation.z = 0.08 * Math.sin(t * 2 + i); });
          const tIn = seg(t, CUE.c2 - 0.6, CUE.c2 + 0.6, E.outQuint), tOut = seg(t, CUE.c4 + 0.2, CUE.c4 + 1.2, E.in);
          th1.position.x = -2.05 - 5 * (1 - tIn) - 6 * tOut; th2.position.x = -1.4 - 5.5 * (1 - tIn) - 6 * tOut; [th1, th2].forEach((g, i) => { g.userData.card.rotation.z = 0.02 * Math.sin(t * 2 + i); });
          bag.visible = part > 0.3; const sd = seg(t, CUE.c4 + 1.4, CUE.c4 + 2.0, E.outBack); sand.position.set(0, 3.0 + 7 * (1 - sd) - (t < 3.6 ? 0 : 0), sand.position.z);
          const hookS = seg(t, 1.8, 2.4, E.outBack) * (1 - seg(t, CUE.c1 - 0.4, CUE.c1, E.in)); if (t < CUE.c1) sand.position.set(0.3, 3.4 + 7 * (1 - hookS), sand.position.z); sand.rotation.z = 0.03 * Math.sin(t * 1.4);
          cop.position.x = -1.5 - 5 * (1 - seg(t, CUE.c4 + 2.6, CUE.c4 + 3.6, E.outQuint));
        },
        follow: (t) => [t < CUE.c4 ? th1.position.x + 0.3 : cop.position.x, 1.4, Z.crowd],
        spot2: (t) => [[sand.position.x, sand.position.y + 0.3, Z.will], (t < CUE.c1 ? seg(t, 1.8, 2.4) : seg(t, CUE.c4 + 1.4, CUE.c4 + 2.0)) * 0.8],
        top: (t) => [[0, 3.8, Z.bags], 0.25 + 0.8 * seg(t, CUE.c3, CUE.c3 + 0.6) * (1 - seg(t, CUE.c4, CUE.c4 + 0.6))],
        horizon: (t) => seg(t, CUE.c4, CUE.c4 + 1.0) * 0.6,
      };
//@MUSIC
[['D3', 'A3', 'F4', 'C5'], ['G3', 'D4', 'Bb4', 'F5']]
//@SOUND
      k.play('stamp', 0.4, { gain: 0.4 }); k.play('bell', CUE.c1 + 1.7, { gain: 0.3 }); for (let i = 0; i < 3; i++) k.play('thud', CUE.c1 + 0.4 + i * 0.5, { gain: 0.25, f: 120 });
      k.noise(CUE.c2 + 0.9, { dur: 0.8, color: 'white', filter: 'highpass', f: 3000, gain: 0.12 }); k.play('key', CUE.c2 + 2.1, { gain: 0.4 });
      for (let i = 0; i < 7; i++) k.play('sparkle', CUE.c3 + 0.4 + i * 0.3, { gain: 0.3, n: 3 }); k.play('roller', CUE.c4, { dur: 1.1, gain: 0.24 }); k.play('thud', CUE.c4 + 1.9, { gain: 0.35 }); k.play('stamp', CUE.c4 + 3.0, { gain: 0.5 });
