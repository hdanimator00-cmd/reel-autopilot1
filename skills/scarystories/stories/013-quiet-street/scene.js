// 013 "The quiet street" — ashen dusk, a sick yellow moon. hook: a street of houses, a still figure on every lawn |
// gardens: from your window — they all stand facing you | mum: Mum pulls the curtains shut | silent: night; Mum stands in the dark kitchen, back to you, swaying |
// garden: through the curtain gap — Mum among them, turning to face the window | end: Mum's face at the glass, white eyes.
Object.assign(C, { sky0: '#f4ecb8', sky1: '#9a925a', sky2: '#2e2c1e', sky3: '#070604', rim: '#f0e0a0', ink: '#040402', ink2: '#16150e' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#f6f8f0', WALL = '#3a3624';
  const z = (x, y, s, o = {}) => wolfman(x, y, s, { t, slump: 0.35, reach: 0, eyes: 0, eyeCol: WHT, ...o });
  const mum = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: 1, eyes: 0, eyeCol: WHT, ...o });
  const street = (mx, my, mr, people, o = {}) => { sky(t, { x: mx, y: my, r: mr }); hills(520, C.ink2, 20, 9);
    [[-20, 150], [170, 170], [360, 150]].forEach(([x, h], i) => house(x, 600, 190, h, { chimney: i === 1, windows: [[0.15, 0.3, 0.2, 0.28, false], [0.62, 0.3, 0.2, 0.28, i === 2 && o.lit]], rim: C.rim }));
    fence(0, 540, 610, 26, C.ink2); ground(600); people.forEach(([x, s, fr], i) => z(x, 690, s, { front: fr, slump: 0.3 + 0.08 * Math.sin(t * 0.5 + i), eyes: o.eyes || 0 })); };
  const crowd = [[60, 0.75], [150, 0.82], [250, 0.78], [350, 0.84], [450, 0.76]];

  if (shot === 'hook') { g.save(); zoomAt(270, 560, 1 + ez(u) * 0.08); street(270, 200, 90, crowd.map(([x, s], i) => [x, s, 0.15 * (i % 2)]), {}); g.restore(); }

  if (shot === 'gardens') { const tF = c.wt('gardens', 'facing'), fr = seg(t, tF - 1.2, tF + 0.6); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.15);
    room(t, WALL, 80, 120, 460, 560, () => { g.save(); g.translate(0, -160); street(270, 330, 70, crowd.map(([x, s]) => [x, s * 0.95, fr]), { eyes: seg(t, tF, tF + 1) * 0.7 }); g.restore(); }, { glass: true, curtain: '#2a2616' }); g.restore(); }

  if (shot === 'mum') { const tS = c.wt('mum', 'shut'), cl = seg(t, tS - 1.6, tS + 0.1); g.save(); zoomAt(270, 460, 1 + ez(u) * 0.08);
    room(t, WALL, 80, 120, 460, 560, () => { g.save(); g.translate(0, -160); street(270, 330, 70, crowd.map(([x, s]) => [x, s * 0.95, 1]), { eyes: 0.7 }); g.restore(); }, { glass: true, curtain: '#2a2616' });
    path(`M80 100 L${80 + 190 * cl} 100 L${80 + 190 * cl + Math.sin(t * 3) * 4} 600 L80 600 Z`, '#4a3a22', { rim: C.rim, rimA: 0.3 }); path(`M460 100 L${460 - 190 * cl} 100 L${460 - 190 * cl - Math.sin(t * 3) * 4} 600 L460 600 Z`, '#4a3a22', { rim: C.rim, rimA: 0.3 });
    mum(lerp(150, 270, cl), 790, 1.5, { face: 1, reach: 0.6 + 0.2 * cl, front: 0.2 }); g.restore(); }

  if (shot === 'silent') { const fl = hash(Math.floor(t * 9)) > 0.85 ? 0.4 : 1; g.save(); zoomAt(300, 480, 1 + ez(u) * 0.18); g.fillStyle = '#1e1c12'; g.fillRect(0, 0, W, BAND);
    g.save(); const rg = g.createRadialGradient(330, 200, 10, 330, 200, 380); rg.addColorStop(0, `rgba(255,230,150,${0.45 * fl})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND); g.restore();
    g.fillStyle = C.ink; g.fillRect(328, 0, 4, 150); g.save(); g.fillStyle = `rgba(255,230,150,${fl})`; g.shadowColor = '#ffe696'; g.shadowBlur = 30 * fl; g.beginPath(); g.moveTo(300, 150); g.lineTo(360, 150); g.lineTo(345, 175); g.lineTo(315, 175); g.fill(); g.restore();
    path('M0 650 L540 650 L540 800 L0 800 Z', '#14120a', { shadow: false }); path('M380 470 L540 470 L540 650 L380 650 Z', '#2a2616', { rim: C.rim, rimA: 0.25 });
    mum(320, 720, 1.6, { face: 1, front: 0, slump: 0.35 + 0.05 * Math.sin(t * 0.8), headRot: Math.sin(t * 0.7) * 0.06 }); g.restore(); }

  if (shot === 'garden') { const tF = c.wt('garden', 'facing'), fr = seg(t, tF - 0.6, tF + 1.4); g.save(); zoomAt(270, 400, 1.15 + ez(u) * 0.3); g.fillStyle = '#0c0a06'; g.fillRect(0, 0, W, BAND);
    g.save(); g.beginPath(); g.rect(210, 0, 120, BAND); g.clip(); sky(t, { x: 270, y: 180, r: 60 }); g.translate(0, -60); hills(520, C.ink2, 20, 9); ground(600); crowd.forEach(([x, s], i) => z(x, 690, s * 0.8, { front: 1, eyes: 0.6 }));
      mum(270, 720, 1.15, { front: fr, eyes: seg(t, tF + 0.6, tF + 1.4) }); g.restore();
    path('M0 0 L215 0 Q205 400 215 800 L0 800 Z', '#3a2e1a', { rim: C.rim, rimA: 0.3 }); path('M540 0 L325 0 Q335 400 325 800 L540 800 Z', '#3a2e1a', { rim: C.rim, rimA: 0.3 }); g.restore(); }

  if (shot === 'end') { const tM = c.wt('end', 'me'), jump = seg(t, tM - 0.15, tM + 0.05); g.save(); zoomAt(270, 380, lerp(1.0, 1.25, jump) + ez(u) * 0.05); g.fillStyle = '#0c0a06'; g.fillRect(0, 0, W, BAND);
    g.save(); g.beginPath(); g.rect(60, 60, 420, 640); g.clip(); sky(t, { x: 330, y: 200, r: 110 }); mum(250, 1080, 2.9, { front: 1, eyes: 1, grin: 0.15 + jump * 0.2, slump: 0.15 }); g.fillStyle = 'rgba(220,230,210,0.08)'; g.fillRect(60, 60, 420, 640); g.restore();
    g.fillStyle = '#1e1c12'; g.fillRect(266, 60, 8, 640); g.fillRect(60, 376, 420, 8); g.strokeStyle = '#2a2616'; g.lineWidth = 16; g.strokeRect(60, 60, 420, 640);
    g.save(); g.globalAlpha = 0.5; [[180, 420], [330, 430]].forEach(([x, y]) => { g.fillStyle = 'rgba(30,26,16,0.7)'; g.beginPath(); g.ellipse(x, y, 26, 34, 0, 0, TAU); g.fill(); }); g.restore(); g.restore(); } // her palms on the glass

  dips(t, c);
};
