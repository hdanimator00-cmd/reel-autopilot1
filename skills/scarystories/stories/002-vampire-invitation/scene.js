// 002 "No reflection" — violet night. hook: grandma at the door, finger raised | knock: the front door shakes | ask: your best friend in the doorway |
// mirror: the hall mirror catches your eye | empty: real doorway (she's there) beside the mirror (no one) | smile: her grin stretches too wide |
// end: your phone, her message arrives.
Object.assign(C, { sky0: '#ff6ad0', sky1: '#8a1a9a', sky2: '#2a0a42', sky3: '#0a0414', rim: '#ff5aa8', ink: '#08020c', ink2: '#1a0628' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, RED = '#ff2a3a', WALL = '#4a2458', WOOD = '#3a1830';
  const friend = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: 1, headS: 1.05, ...o });
  const outside = (mx = 270, my = 220, mr = 90) => { sky(t, { x: mx, y: my, r: mr }); hills(560, C.ink2, 20, 3); ground(640); };
  const hall = () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = 0; x < W; x += 36) g.fillRect(x, 0, 2, 640); path('M0 640 L540 640 L540 800 L0 800 Z', '#1a0a1a', { shadow: false }); };

  if (shot === 'hook') { const tN = c.wt('hook', 'never'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.1); hall(); doorway(300, 300, 170, 340, WOOD); g.save(); g.fillStyle = '#ffd0a0'; g.shadowColor = '#ffb070'; g.shadowBlur = 40; g.fillRect(90, 160, 40, 30); g.restore();
    wolfman(190, 760, 1.35, { t, hunch: 0.6, hair: 'long', robe: 1, face: 1, reach: seg(t, tN - 0.5, tN) * 0.75, front: 0.3 }); g.restore(); }

  if (shot === 'knock') { const tK = c.wt('knock', 'knocked'), hit = [0, 0.4, 0.8].map((d) => Math.max(0, 1 - Math.abs(t - tK - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0);
    g.save(); zoomAt(270, 460, 1 + ez(u) * 0.15); hall(); g.translate(hit * 3, 0); doorway(160, 200, 220, 440, WOOD); g.restore(); }

  if (shot === 'ask') { g.save(); zoomAt(270, 440, 1 + ez(u) * 0.12); hall(); doorway(160, 200, 220, 440, WOOD, 1, () => { outside(270, 300, 110); friend(270, 660, 1.2, { front: 1, eyes: 0 }); }); g.restore(); }

  const scene2 = (mirrorShift) => { hall(); doorway(40, 200, 200, 440, WOOD, 1, () => { outside(140, 300, 90); friend(140, 660, 1.1, { front: 1 }); });
    hallMirror(300 + mirrorShift, 170, 200, 380, () => { g.fillStyle = '#2a1238'; g.fillRect(300, 170, 260, 380); g.save(); g.translate(300 + mirrorShift, 160); g.scale(0.55, 0.55); g.fillStyle = '#060204'; g.fillRect(70, 100, 260, 520); g.save(); g.beginPath(); g.rect(70, 100, 260, 520); g.clip(); outside(200, 300, 120); g.restore(); g.restore(); }); };

  if (shot === 'mirror') { g.save(); zoomAt(400, 400, 1 + ez(u) * 0.25); scene2(0); g.restore(); }
  if (shot === 'empty') { g.save(); zoomAt(lerp(400, 270, ez(u)), 400, lerp(1.25, 1.0, ez(u))); scene2(0); g.restore(); const p = Math.max(0, Math.sin(t * 6)) ** 6; g.fillStyle = `rgba(255,42,58,${0.08 * p})`; g.fillRect(0, 0, W, BAND); }

  if (shot === 'smile') { g.save(); zoomAt(270, 360, 1 + ez(u) * 0.12); outside(270, 260, 150); friend(260, 1050, 2.8, { front: 1, eyes: seg(u, 0.5, 0.8), eyeCol: RED, grin: seg(u, 0.35, 0.8) }); g.restore(); }

  if (shot === 'end') { const tM = c.wt('end', 'why'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.08); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND); g.save(); g.fillStyle = 'rgba(255,220,180,0.08)'; g.fillRect(0, 0, W, 300); g.restore();
    phone(270, 420, 1.55, (w, h) => { g.fillStyle = '#1a1a2a'; g.fillRect(0, 0, w, 26); g.fillStyle = '#fff'; g.font = '700 11px Arial'; g.fillText('Mia', 12, 17); g.fillStyle = '#7a7a9a'; g.font = '9px Arial'; g.fillText('8:02 AM', w - 46, 17);
      bubble(10, 40, 100, 'see u tmrw!! 🖤', '#2a2a3a', '#ddd', 10); if (t > tM - 0.4) { const a = seg(t, tM - 0.4, tM); g.save(); g.globalAlpha = a; bubble(14, 90, 126, "Why didn't you let me in?", '#3a2a5a', '#fff', 11); if (t > tM + 1.4) bubble(14, 140, 126, 'I was so hungry.', '#6a0a1a', '#fff', 11); g.restore(); }
      if (t > c.wt('sister', 'then') - 0.2) { g.save(); g.globalAlpha = seg(t, c.wt('sister', 'then') - 0.2, c.wt('sister', 'then') + 0.2); bubble(14, 190, 126, "It's okay. Your little sister did.", '#6a0a1a', '#fff', 11); g.restore(); }
      else { g.fillStyle = '#5a5a7a'; [0, 1, 2].forEach((i) => { g.globalAlpha = 0.4 + 0.6 * Math.max(0, Math.sin(t * 6 - i)); g.beginPath(); g.arc(24 + i * 9, 100, 3, 0, TAU); g.fill(); }); g.globalAlpha = 1; } }); g.restore(); }

  if (shot === 'sister') { const tS = c.wt('sister', 'little'); if (t < tS) { g.save(); zoomAt(270, 420, 1.1 + ez(u) * 0.1); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND);
      phone(270, 420, 1.55, (w, h) => { g.fillStyle = '#1a1a2a'; g.fillRect(0, 0, w, 26); g.fillStyle = '#fff'; g.font = '700 11px Arial'; g.fillText('Mia', 12, 17); bubble(14, 50, 126, 'I was so hungry.', '#6a0a1a', '#fff', 11); g.save(); g.globalAlpha = seg(t, c.start + 0.2, c.start + 0.6); bubble(14, 100, 126, "It's okay. Your little sister did.", '#6a0a1a', '#fff', 11); g.restore(); }); g.restore(); }
    else { g.save(); zoomAt(270, 460, 1 + ez(seg(t, tS, c.D)) * 0.2); room(t, WALL, 230, 150, 500, 560, () => { sky(t, { x: 400, y: 260, r: 80 }); hills(560, C.ink2, 26, 2); }, { wind: 1, curtain: '#2a0a2a' }); bed(20, 640, 200, '#2a1a4a', { sheet: '#5a3a6a' }); g.save(); g.fillStyle = '#8a0a1a'; [[120, 640], [140, 650], [160, 636]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }); g.restore(); g.restore(); } }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 200, r: 160 }); wolfman(250, 1040, 3.2, { t, hair: 'long', robe: 1, front: 1, eyes: 1, eyeCol: RED, grin: 1 }); });
  dips(t, c);
};
