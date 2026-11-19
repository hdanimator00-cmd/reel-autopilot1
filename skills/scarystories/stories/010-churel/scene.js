// 010 "Churel" — saffron moon over an Indian village road. hook: a lonely road, a banyan tree, a lantern | road: a woman waits alone, long hair, sari |
// ask: she holds out her hand | feet: the camera slides down her sari | back: her feet point backwards | end: you walk her home — to the graveyard gate.
Object.assign(C, { sky0: '#ffe08a', sky1: '#e0701a', sky2: '#5a1a0a', sky3: '#120402', rim: '#ffb84a', ink: '#060202', ink2: '#2a0e06' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#fff6e8';
  const banyan = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; g.beginPath(); g.ellipse(0, -250, 170, 90, 0, 0, TAU); g.fill(); g.fillRect(-26, -250, 52, 250);
    g.strokeStyle = C.ink; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const x0 = -150 + i * 12; g.beginPath(); g.moveTo(x0, -200); g.quadraticCurveTo(x0 + Math.sin(t * 0.8 + i) * 4, -100, x0 + Math.sin(i) * 6, -20 - hash(i) * 60); g.stroke(); } g.restore(); };
  const road = (mx = 270, my = 230, mr = 120) => { sky(t, { x: mx, y: my, r: mr }); hills(600, C.ink2, 18, 4); g.fillStyle = '#3a1a0c'; g.beginPath(); g.moveTo(230, 640); g.lineTo(310, 640); g.lineTo(520, 800); g.lineTo(20, 800); g.fill(); ground(640); g.fillStyle = '#3a1a0c'; g.beginPath(); g.moveTo(232, 642); g.lineTo(308, 642); g.lineTo(520, 800); g.lineTo(20, 800); g.fill(); };
  const lampPost = (x, y) => { g.fillStyle = C.ink; g.fillRect(x - 3, y - 160, 6, 160); g.save(); g.fillStyle = '#ffcf7a'; g.shadowColor = '#ffcf7a'; g.shadowBlur = 30; g.globalAlpha = 0.7 + 0.3 * Math.sin(t * 5 + x); g.fillRect(x - 8, y - 176, 16, 18); g.restore(); };
  const churel = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, hair: 'long', backFeet: 1, eyes: 0, ...o });

  if (shot === 'hook') { g.save(); zoomAt(270, 520, 1 + ez(u) * 0.12); road(); banyan(110, 660, 0.9); lampPost(420, 660); g.restore(); }
  if (shot === 'road') { g.save(); zoomAt(270, 560, 1.05 + ez(u) * 0.2); road(); banyan(90, 660, 0.9); lampPost(430, 660); churel(270, 700, 1.0, { face: -1, front: seg(u, 0.4, 0.9) }); g.restore(); }
  if (shot === 'ask') { const tW = c.wt('ask', 'walk'); g.save(); zoomAt(270, 440, 1.4); road(); lampPost(430, 660); churel(270, 700, 1.0, { front: 1, reach: seg(t, tW - 0.6, tW) * 0.8 }); g.restore(); }
  if (shot === 'feet') { g.save(); zoomAt(270, lerp(460, 700, ez(u)), lerp(1.4, 3.0, ez(u))); road(); churel(270, 700, 1.0, { front: 1, reach: 0.6 }); g.restore(); }
  if (shot === 'back') { const tB = c.wt('back', 'backwards'), p = Math.max(0, Math.sin((t - tB) * 5)) ** 8 * seg(t, tB, tB + 0.3); g.save(); zoomAt(260, 700, 3.4); road(); churel(270, 700, 1.0, { front: 1, reach: 0.6 }); g.restore(); g.fillStyle = `rgba(255,60,20,${0.18 * p})`; g.fillRect(0, 0, W, BAND); }
  if (shot === 'end') { const tG = c.wt('end', 'graveyard'), x = lerp(150, 230, ez(u)); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.1); sky(t, { x: 380, y: 230, r: 110 }); hills(600, C.ink2, 18, 7); ground(700);
    path('M330 700 L330 470 L350 450 L370 470 L370 700 Z', C.ink, { rim: C.rim, rimA: 0.4 }); path('M470 700 L470 470 L490 450 L510 470 L510 700 Z', C.ink, { rim: C.rim, rimA: 0.4 }); g.strokeStyle = C.ink; g.lineWidth = 4; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(375 + i * 13, 700); g.lineTo(375 + i * 13, 520); g.stroke(); }
    [[400, 690, 0.8], [450, 695, 0.7], [520, 690, 0.9], [300, 705, 0.75]].forEach(([gx, gy, gs]) => grave(gx, gy, gs));
    wolfman(x - 60, 760, 1.15, { t, walk: t < tG ? 2.2 : 0, face: 1, eyes: 0 }); churel(x, 760, 1.15, { face: 1, front: seg(t, tG + 0.4, tG + 1.4), eyes: seg(t, tG + 1.0, tG + 1.6), eyeCol: WHT, grin: seg(t, tG + 1.2, tG + 2.0) * 0.4 }); g.restore(); }
  if (shot === 'mine') { g.save(); zoomAt(270, 560, 1 + ez(u) * 0.15); g.fillStyle = '#3a1a0c'; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * W, hash(i * 3) * BAND, 4, 3);
      [[200, 1], [330, 1]].forEach(([x]) => { path(`M${x - 30} 0 L${x + 30} 0 L${x + 26} 520 L${x - 26} 520 Z`, C.ink, { rim: C.rim, rimA: 0.3 }); path(`M${x + 24} 500 L${x - 110} 520 Q${x - 126} 540 ${x - 104} 556 L${x + 26} 556 Z`, C.ink, { rim: C.rim, rimA: 0.4 }); }); g.restore(); } // your legs — feet pointing back
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 200, r: 160 }); churel(250, 1060, 3.2, { front: 1, eyes: 1, eyeCol: WHT, grin: 0.8 }); });
  dips(t, c);
};
