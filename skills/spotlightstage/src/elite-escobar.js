//@CARDS
[
    { place: 'COLOMBIA, 1991', lines: ['HE BUILT HIS', 'OWN PRISON'] },
    { place: 'THE DEAL', lines: ['SURRENDER…', 'NO EXTRADITION'] },
    { place: 'LA CATEDRAL', lines: ['HE PICKED', 'THE GUARDS'] },
    { place: 'INSIDE', lines: ['FOOTBALL · BAR', 'JACUZZI · WATERFALL'] },
    { place: '1992', lines: ['HE JUST', 'WALKED OUT'] },
  ]
//@ART
      // green Andes hills on the far flat; the prison on its mountain flies in; the walls part for the walk-out
      const hills = walls((c) => { const g = c.createLinearGradient(0, 8.6, 0, 0); g.addColorStop(0, '#2a3a5a'); g.addColorStop(1, '#6a8a6a'); c.fillStyle = g; c.fillRect(-WALLW, 0, WALLW * 2, 8.6);
        [['#3a6a3a', 3.2, 0.9], ['#2e5a32', 2.2, 1.3], ['#24482a', 1.2, 1.8]].forEach(([col, base, amp], k) => { c.fillStyle = col; c.beginPath(); c.moveTo(-WALLW, 0); for (let x = -WALLW; x <= WALLW; x += 0.1) c.lineTo(x, base + amp * Math.abs(Math.sin(x * (0.8 + k * 0.3) + k))); c.lineTo(WALLW, 0); c.fill(); }); });
      const town = H([{ pts: rect(-1.6, 0, 1.6, 0.8), fill: '#e8d8b8' }, ...[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => ({ pts: rect(x - 0.22, 0.8, x + 0.22, 1.2 + (i % 2) * 0.3), fill: ['#d8a070', '#e8c890', '#c87a5a'][i % 3] })), { draw(c) { label(c, 'MEDELLÍN', 0, 0.4, 0.18, '700 100px "Oswald"', '#5a3a1a'); } }], Z.mid, [], 91);
      const esc = A(1.75, { coat: '#f4f0e6', legs: '#2a3048', hair: '#1a1410', moustache: '#1a1410', mood: 'smile' }, 81);
      const deal = H(P.contract('THE DEAL'), Z.will, [[-0.4, 1.6], [0.4, 1.6]], 92); deal.scale.setScalar(1.3);
      const noUS = H(P.stamp('NO EXTRADITION', '#a8141c'), Z.will + 0.05, [[0, 0.32]], 93); noUS.scale.setScalar(1.5);
      const prisonArt = [{ pts: [[-2.2, 0], [2.2, 0], [1.4, 1.4], [-1.4, 1.4]], fill: '#4a6a3a' }, { pts: rect(-1.3, 1.4, 1.3, 2.4), fill: '#d8d0c0' }, { pts: rect(-1.3, 2.4, 1.3, 2.55), fill: '#8a3a2a' },
        ...[-0.9, -0.3, 0.3, 0.9].map((x) => ({ pts: rect(x - 0.15, 1.7, x + 0.15, 2.1), fill: '#3a4a6a', cut: false })), { draw(c) { label(c, 'LA CATEDRAL', 0, 2.75, 0.24, '700 100px "Oswald"', '#f4f0e6'); } }];
      const prison = H(prisonArt, Z.mid + 0.05, [[-1.0, 2.55], [1.0, 2.55]], 94);
      const guards = [A(1.6, { coat: '#3a4a2a', hat: 'cap', hatCol: '#3a4a2a', mood: 'smile' }, 82, 1), A(1.6, { coat: '#3a4a2a', hat: 'cap', hatCol: '#3a4a2a', mood: 'smile' }, 83, 1)];
      const ball = H([{ pts: ell(0, 0.3, 0.3, 0.3, 24), fill: '#ffffff' }, ...[[0, 0.3], [-0.17, 0.42], [0.17, 0.42], [-0.12, 0.13], [0.12, 0.13]].map(([x, y]) => ({ pts: ell(x, y, 0.07, 0.07, 5), fill: '#1a1a1e', cut: false, ink: 0 }))], Z.bags, [[0, 0.6]], 95);
      const bar = H(P.champagne(), Z.bags, [[0, 0.88]], 96); bar.scale.setScalar(1.4);
      const tub = H([{ pts: [[-0.8, 0.5], [0.8, 0.5], [0.65, 0], [-0.65, 0]], fill: '#f4f0e6' }, { pts: ell(0, 0.5, 0.75, 0.12, 20), fill: '#5ab0e8', cut: false }, { draw(c) { c.fillStyle = 'rgba(255,255,255,0.8)'; [[-0.3, 0.6], [0.1, 0.65], [0.4, 0.58]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 0.06, 0, TAU); c.fill(); }); } }], Z.bags, [[-0.6, 0.5], [0.6, 0.5]], 97);
      const fall = H([{ pts: rect(-0.35, 0, 0.35, 2.2), fill: '#7ac8f0' }, { draw(c) { c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 0.03; for (let x = -0.3; x < 0.35; x += 0.1) { c.beginPath(); c.moveTo(x, 2.2); c.lineTo(x + 0.03, 0); c.stroke(); } } }, { pts: rect(-0.6, 2.1, 0.6, 2.35), fill: '#7a7a7a' }], Z.mid + 0.1, [[-0.4, 2.35], [0.4, 2.35]], 98);
      const free = H(P.sign('FREE FOR OVER A YEAR', '#a8141c', '#ffffff', 2.4).slice(1), Z.will, [[0, 1.45]], 99);
      const ACT = {
        tints: ['#ffd890', '#ffe2bd', '#b8e8b0', '#ffc98a', '#9ab4e8'],
        update(t) {
          hills.part(t, CUE.c4 + 0.4); town.position.set(0, 0.2, town.position.z); town.visible = t < CUE.c2;
          slideX(esc, t, -1.5, -0.6, CUE.c4 + 0.9, -6, 7);
          fly(deal, t, 0, 3.8, CUE.c1 + 0.2, CUE.c2 - 0.3); fly(noUS, t, 0.2, 2.9, CUE.c1 + 1.6, CUE.c2 - 0.3, { ease: E.outBack });
          fly(prison, t, 0.2, 2.2, CUE.c2 + 0.1, null, { dur: 0.9 }); guards.forEach((g, i) => slideX(g, t, -0.6 - i * 0.5, CUE.c2 + 1.2 + i * 0.3, CUE.c3, 6, 6));
          fly(ball, t, -1.0, 4.4, CUE.c3 + 0.2, CUE.c4); fly(bar, t, -0.2, 4.6, CUE.c3 + 0.7, CUE.c4); fly(tub, t, 0.7, 4.3, CUE.c3 + 1.2, CUE.c4); fly(fall, t, 1.2, 4.2, CUE.c3 + 1.7, CUE.c4);
          fly(free, t, 0.1, 5.2, CUE.c4 + 2.0, null, { ease: E.outBack });
        },
        follow: (t) => [esc.position.x + 0.2, 1.4, Z.crowd],
        spot2: (t) => [[0, 3.6, Z.will], seg(t, CUE.c1, CUE.c1 + 0.5) * (1 - seg(t, CUE.c2 - 0.3, CUE.c2)) * 0.7],
        top: (t) => [[0, 4.2, Z.bags], 0.25 + 0.8 * seg(t, CUE.c3, CUE.c3 + 0.6) * (1 - seg(t, CUE.c4, CUE.c4 + 0.6))],
        horizon: (t) => seg(t, CUE.c4 + 0.4, CUE.c4 + 1.4) * 0.7,
      };
//@MUSIC
[['E3', 'B3', 'G4', 'D5'], ['C3', 'G3', 'E4', 'B4']]
//@SOUND
      k.play('stamp', CUE.c1 + 1.7, { gain: 0.5 }); k.play('thud', CUE.c2 + 0.6, { gain: 0.4, f: 90 }); for (let i = 0; i < 2; i++) k.play('tock', CUE.c2 + 1.3 + i * 0.3, { gain: 0.3 });
      [0.3, 0.8, 1.3, 1.8].forEach((d) => k.play('pop', CUE.c3 + d, { gain: 0.35 })); k.noise(CUE.c3 + 1.8, { dur: 2.5, color: 'pink', filter: 'lowpass', f: 1800, gain: 0.08 });
      k.play('roller', CUE.c4 + 0.4, { dur: 1.1, gain: 0.24 }); k.play('whoosh', CUE.c4 + 1.4, { dur: 0.8, gain: 0.25 }); k.play('impact', CUE.c4 + 2.1, { gain: 0.45 });
