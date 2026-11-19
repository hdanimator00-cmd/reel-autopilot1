//@CARDS
[
    { place: 'NEW YORK, 2008', lines: ['HIS OWN SONS', 'TURNED HIM IN'] },
    { place: 'WALL STREET', lines: ['A LEGEND', 'EX-NASDAQ CHAIR'] },
    { place: 'THE TRICK', lines: ['NEW MONEY', 'PAYS OLD'] },
    { place: 'DECEMBER 2008', lines: ['"IT\'S ALL', 'ONE BIG LIE"'] },
    { place: 'THE END', count: [[65, 'BILLION', 'BILLION']], sub: '150 YEARS' },
  ]
//@ART
      // a Manhattan office: windows on the skyline; then a family dining room (walls part)
      const office = walls((c) => { c.fillStyle = '#1e2a3a'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); for (let x = -WALLW + 0.2; x < WALLW; x += 1.2) { c.fillStyle = '#2a4a7a'; c.fillRect(x, 1.6, 1.0, 5.4); c.fillStyle = '#1a2438';
        for (let b = 0; b < 4; b++) c.fillRect(x + b * 0.25, 1.6, 0.2, 1.4 + ((x * 7 + b * 3) % 3)); c.fillStyle = '#ffd890'; for (let i = 0; i < 10; i++) c.fillRect(x + 0.05 + (i * 0.09) % 0.9, 1.8 + (i * 0.37) % 2.5, 0.04, 0.06); } label(c, 'BERNARD L. MADOFF INVESTMENT SECURITIES', 0, 7.6, 0.14, '700 100px "Oswald"', '#c8d4e8'); });
      const dining = flat([{ pts: rect(-WALLW, 0, WALLW, 8.6), fill: '#4a3a2a' }, { draw(c) { c.fillStyle = 'rgba(255,220,160,0.1)'; for (let x = -WALLW; x < WALLW; x += 0.5) c.fillRect(x, 0, 0.25, 8.6); c.fillStyle = '#f4d070'; c.beginPath(); c.arc(0, 6.8, 0.35, 0, TAU); c.fill(); } }], Z.far - 0.05, 160);
      const bernie = A(1.7, { coat: '#1a1a24', tie: '#2a4a8a', hair: '#c8c8c8', glasses: true, mood: 'smile' }, 96);
      const sons = [A(1.75, { coat: '#3a3a44', hair: '#5a3418', mood: 'shock' }, 97, 1), A(1.72, { coat: '#2a3a4a', hair: '#3a2416', mood: 'shock' }, 98, 1)];
      const nasdaq = H(P.sign('NASDAQ', '#2a4ab8', '#ffffff', 1.6).slice(1), Z.will, [[0, 1.45]], 161); const chart = H(P.chart(true), Z.will + 0.05, [[-0.8, 1.5], [0.8, 1.5]], 162);
      const oldI = [0, 1, 2].map((i) => A(1.45, { coat: ['#5a4a3a', '#4a5a4a', '#6a4a5a'][i], hair: '#d8d8d8' }, 170 + i, -1)), newI = [0, 1, 2].map((i) => A(1.5, { coat: ['#2a6ae0', '#e85a5a', '#2a9a4a'][i], hair: '#3a2416', hold: 'cash' }, 175 + i, 1));
      const notes = Array.from({ length: 8 }, (_, i) => H(P.banknote(), Z.plane, [], 180 + i)); notes.forEach((n) => n.scale.setScalar(0.6));
      const lie = H([{ pts: rect(-1.25, 0, 1.25, 0.8), fill: '#f4ecd8' }, { draw(c) { label(c, '"IT\'S ALL JUST', 0, 0.56, 0.17, '700 100px "Oswald"', '#1a1a1a'); label(c, 'ONE BIG LIE."', 0, 0.25, 0.2, '700 100px "Oswald"', CRIMSON); } }], Z.will, [[-1.0, 0.8], [1.0, 0.8]], 190);
      const cuffs = H(P.handcuffs(), Z.will, [[0, 0.38]], 191); cuffs.scale.setScalar(1.5); const yrs = H(P.stamp('150 YEARS', '#a8141c'), Z.will + 0.06, [[0, 0.32]], 192); yrs.scale.setScalar(1.6);
      const ACT = {
        tints: ['#9ab4e8', '#ffd890', '#b8e8b0', '#ffc98a', '#d0d4dc'],
        update(t) {
          office.part(t, CUE.c3 - 0.6); dining.visible = t > CUE.c3 - 0.8;
          slideX(bernie, t, -1.7, -0.6, null, -6);
          sons.forEach((g, i) => slideX(g, t, -1.0 + i * 0.55, i ? CUE.c3 + 0.4 : 0.2, i ? null : CUE.c1 - 0.3, 6, 6)); if (t > CUE.c3) slideX(sons[0], t, -1.0, CUE.c3 + 0.2, null, 6);
          fly(nasdaq, t, 0.3, 3.9, CUE.c1 + 0.2, CUE.c2 - 0.2); fly(chart, t, 0.3, 2.2, CUE.c1 + 0.8, CUE.c2 - 0.2);
          oldI.forEach((g, i) => slideX(g, t, -1.2 + i * 0.45, CUE.c2 + 0.1 + i * 0.15, CUE.c3 - 0.5, -6, -6)); newI.forEach((g, i) => slideX(g, t, 0.9 + i * 0.4, CUE.c2 + 0.3 + i * 0.15, CUE.c3 - 0.5, 6, 6));
          notes.forEach((n, i) => { const u = ((t - CUE.c2 - 1.2) * 0.45 + i / notes.length) % 1, on = t > CUE.c2 + 1.2 && t < CUE.c3 - 0.5; n.visible = on; n.position.set(1.2 - u * 2.6, 2.4 + Math.sin(u * Math.PI) * 1.4, n.position.z); n.rotation.z = Math.sin(t * 3 + i) * 0.3; });
          fly(lie, t, 0.2, 4.2, CUE.c3 + 0.8, CUE.c4 + 0.2, { ease: E.outBack });
          fly(cuffs, t, -0.6, 3.0, CUE.c4 + 1.4, null, { ease: E.outBack }); fly(yrs, t, 0.5, 4.2, CUE.c4 + 2.6, null, { ease: E.outBack });
        },
        follow: (t) => [bernie.position.x + 0.2, 1.4, Z.crowd],
        spot2: (t) => [[sons[0].position.x, 1.4, Z.crowd], seg(t, CUE.c3 + 0.3, CUE.c3 + 0.8) * 0.8],
        top: (t) => [[0, 3.4, Z.plane], 0.2 + 0.8 * seg(t, CUE.c2 + 1.0, CUE.c2 + 1.5) * (1 - seg(t, CUE.c3 - 0.5, CUE.c3))],
        horizon: (t) => (1 - seg(t, CUE.c3 - 0.6, CUE.c3)) * 0.5,
      };
//@MUSIC
[['A2', 'E3', 'C4', 'G4'], ['F2', 'C3', 'A3', 'E4']]
//@SOUND
      k.play('ding', CUE.c1 + 0.3, { gain: 0.35 }); k.play('typing', CUE.c1 + 0.8, { n: 16, rate: 0.08, gain: 0.25 }); for (let i = 0; i < 6; i++) k.play('coin', CUE.c2 + 1.3 + i * 0.5, { gain: 0.2 });
      k.play('thud', CUE.c3 + 0.9, { gain: 0.4, f: 80 }); k.noise(CUE.c3 + 1.2, { dur: 2.0, color: 'pink', filter: 'lowpass', f: 600, gain: 0.08 }); k.play('key', CUE.c4 + 1.5, { gain: 0.45 }); k.play('stamp', CUE.c4 + 2.7, { gain: 0.6 });
