//@CARDS
[
    { place: 'ROME, 1973', lines: ['RICHEST MAN', 'SAYS NO'] },
    { place: 'THE KIDNAP', count: [[17, 'MILLION', 'MILLION']], sub: 'RANSOM' },
    { place: 'J. PAUL GETTY', lines: ['"NOT ONE', 'PENNY"'] },
    { place: 'THE NEWSPAPER', lines: ['AN ENVELOPE', 'ARRIVES'] },
    { place: 'THE DEAL', lines: ['$2.2M PAID', 'THE REST: A LOAN'] },
  ]
//@ART
      // Rome: ochre house fronts; then Getty's panelled study (walls part into it)
      const rome = walls((c) => { c.fillStyle = '#d89a5a'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); for (let x = -WALLW + 0.2; x < WALLW; x += 0.9) for (let y = 1.6; y < 7.5; y += 1.4) { c.fillStyle = '#3a2a1a'; c.fillRect(x, y, 0.45, 0.8); c.fillStyle = '#4a7a4a'; c.fillRect(x - 0.08, y, 0.08, 0.8); c.fillRect(x + 0.45, y, 0.08, 0.8); }
        c.fillStyle = '#b8783a'; c.fillRect(-WALLW, 0, WALLW * 2, 1.2); label(c, 'ROMA', 0, 7.9, 0.2, '700 100px "Oswald"', '#5a2a1a'); });
      const study = flat([{ pts: rect(-WALLW, 0, WALLW, 8.6), fill: '#3a2414' }, { draw(c) { c.strokeStyle = 'rgba(20,10,4,0.6)'; c.lineWidth = 0.03; for (let x = -WALLW + 0.1; x < WALLW; x += 0.7) for (let y = 0.3; y < 8; y += 1.2) c.strokeRect(x, y, 0.55, 1.0); label(c, 'SUTTON PLACE', 0, 7.6, 0.18, '700 100px "Oswald"', GOLD); } }], Z.far - 0.05, 130);
      const boy = A(1.6, { coat: '#c8a050', legs: '#3a4a6a', hairBack: '#c87a3a', hair: '#c87a3a', mood: 'shock' }, 87);
      const kids = [A(1.75, { coat: '#1a1a1e', hat: 'cap', hatCol: '#1a1a1e' }, 88, 1), A(1.7, { coat: '#2a2a30', hat: 'cap', hatCol: '#1a1a1e' }, 89, 1)];
      const car = H(P.carVintage('#1a1a1e'), Z.plane, [], 131); car.scale.setScalar(1.3);
      const getty = A(1.7, { coat: '#1a1a24', tie: '#a8141c', hair: '#d8d8d8', glasses: true, mood: 'sad' }, 90, -1);
      const quote = H([{ pts: rect(-1.3, 0, 1.3, 0.9), fill: '#f4ecd8' }, { draw(c) { label(c, '"IF I PAY ONE PENNY,', 0, 0.62, 0.13, '700 100px "Oswald"', '#1a1a1a'); label(c, "I'LL HAVE 14 KIDNAPPED GRANDCHILDREN.\"", 0, 0.3, 0.1, '700 100px "Oswald"', CRIMSON); } }], Z.will, [[-1.0, 0.9], [1.0, 0.9]], 132);
      const no = H(P.stamp('DENIED', '#a8141c'), Z.will + 0.06, [[0, 0.32]], 133); no.scale.setScalar(1.6);
      const paper = H(P.newspaper('IL MESSAGGERO', 'GETTY', 'KIDNAP', 'AN ENVELOPE ARRIVES'), Z.will, [[-0.9, 1.8], [0.9, 1.8]], 134);
      const env = H([{ pts: rect(-0.55, 0, 0.55, 0.7), fill: '#e8dcb8' }, { line: [[-0.55, 0.7], [0, 0.3], [0.55, 0.7]], w: 0.02 }, { pts: ell(0, 0.3, 0.08, 0.08, 12), fill: CRIMSON, cut: false }], Z.plane, [[0, 0.7]], 135);
      const cheque = H(P.cheque('PAY TO THE KIDNAPPERS', '$2,200,000'), Z.will, [[-0.7, 0.75], [0.7, 0.75]], 136); cheque.scale.setScalar(1.2);
      const loan = H([{ pts: rect(-0.9, 0, 0.9, 0.7), fill: '#f4f4ee' }, { draw(c) { label(c, 'LOAN TO MY SON', 0, 0.5, 0.13, '700 100px "Oswald"', '#1a1a1a'); label(c, 'INTEREST: 4%', 0, 0.22, 0.16, '700 100px "Oswald"', CRIMSON); } }], Z.will + 0.05, [[0, 0.7]], 137);
      const bags = [-1.2, -0.4, 0.4].map((x, i) => { const g = H(P.moneyBag(), Z.bags, [[0, 0.9]], 140 + i); g.userData.x = x; return g; });
      const ACT = {
        tints: ['#ffd890', '#ffc98a', '#d0d4dc', '#9ab4e8', '#ffe2bd'],
        update(t) {
          rome.part(t, CUE.c2 - 0.6); study.visible = t > CUE.c2 - 0.8;
          slideX(boy, t, -1.6, -0.6, CUE.c1 + 1.6, -6, 6); kids.forEach((g, i) => slideX(g, t, -0.8 + i * 0.5, CUE.c1 + 0.3 + i * 0.2, CUE.c1 + 1.7, 6, 6));
          const cr = seg(t, CUE.c1 + 1.6, CUE.c1 + 3.2, E.in); car.position.set(-4 + cr * 9, 0.3, car.position.z); car.visible = cr > 0 && cr < 1;
          slideX(getty, t, -1.6, CUE.c2 - 0.4, null, -6);
          fly(quote, t, 0.1, 4.4, CUE.c2 + 0.3, CUE.c3); fly(no, t, 0.4, 3.4, CUE.c2 + 2.4, CUE.c3, { ease: E.outBack });
          fly(paper, t, 0.1, 3.0, CUE.c3 + 0.2, CUE.c4); fly(env, t, 0.9, 2.5, CUE.c3 + 1.6, CUE.c4, { ease: E.outBack });
          bags.forEach((g, i) => fly(g, t, g.userData.x, 4.6 + (i % 2) * 0.3, CUE.c4 + 0.2 + i * 0.3, null));
          fly(cheque, t, 0.5, 3.3, CUE.c4 + 0.8, null); fly(loan, t, 0.3, 2.3, CUE.c4 + 2.6, null, { ease: E.outBack });
        },
        follow: (t) => [t < CUE.c2 ? boy.position.x + 0.2 : getty.position.x + 0.2, 1.4, Z.crowd],
        spot2: (t) => [[0.3, 2.6, Z.will], seg(t, CUE.c4 + 2.6, CUE.c4 + 3.0) * 0.8],
        top: (t) => [[-0.4, 4.6, Z.bags], 0.2 + 0.9 * seg(t, CUE.c4, CUE.c4 + 0.6)],
        horizon: (t) => seg(t, CUE.c3, CUE.c3 + 0.5) * (1 - seg(t, CUE.c4, CUE.c4 + 0.5)) * 0.6,
      };
//@MUSIC
[['C3', 'G3', 'Eb4', 'Bb4'], ['Ab2', 'Eb3', 'C4', 'G4']]
//@SOUND
      k.play('whoosh', CUE.c1 + 1.6, { dur: 1.2, gain: 0.3 }); k.play('impact', CUE.c1 + 1.0, { gain: 0.35 }); k.play('stamp', CUE.c2 + 2.5, { gain: 0.55 });
      k.play('paper', CUE.c3 + 0.3, { dur: 0.5, gain: 0.7 }); k.play('thud', CUE.c3 + 1.8, { gain: 0.4, f: 90 }); for (let i = 0; i < 3; i++) k.play('coin', CUE.c4 + 0.4 + i * 0.3, { gain: 0.3 }); k.play('typing', CUE.c4 + 2.6, { n: 8, rate: 0.1, gain: 0.3 });
