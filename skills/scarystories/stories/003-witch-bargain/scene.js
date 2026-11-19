// 003 "The hair doll" — poison-green night. hook: a hunched witch at her cauldron, claw held out | wish: your hair drops in the pot, green smoke |
// gone: a classroom, one empty desk | doll: a stick doll on your pillow, wrapped in hair | walk: it climbs down and walks to the woods |
// end: you follow it, sleepwalking, into the trees — her green eyes wait.
Object.assign(C, { sky0: '#c8ff6a', sky1: '#2a9a3a', sky2: '#0a3a1a', sky3: '#020c06', rim: '#8aff6a', ink: '#020804', ink2: '#0a1a0c' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, GRN = '#8aff5a', WALL = '#24452a';
  const witch = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, hat: 'witch', nose: 'hook', hair: 'long', hunch: 0.8, claws: 1, eyes: 1, eyeCol: GRN, ...o });
  const woods = (mx = 270, my = 220, mr = 100) => { sky(t, { x: mx, y: my, r: mr }); hills(600, C.ink2, 30, 5); [[30, 0.95], [130, 0.7], [420, 0.8], [520, 1.05], [250, 0.55]].forEach(([x, s2]) => tree(x, 690, s2 * 1.6)); ground(690); };
  const cauldron = (x, y, s, boil) => { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.shadowColor = GRN; g.shadowBlur = 40; g.fillStyle = GRN; g.beginPath(); g.ellipse(0, -52, 46, 10, 0, 0, TAU); g.fill(); g.restore();
    path('M-52 -50 Q-60 10 -20 14 L20 14 Q60 10 52 -50 Z', C.ink, { rim: C.rim, rimA: 0.5 }); for (let i = 0; i < 5; i++) { const q = (t * 0.7 + i / 5) % 1; g.fillStyle = `rgba(138,255,90,${(1 - q) * 0.5 * boil})`; g.beginPath(); g.arc(-30 + i * 15, -60 - q * 80, 6 + q * 10, 0, TAU); g.fill(); }
    g.fillStyle = '#ff7a2a'; g.save(); g.shadowColor = '#ff7a2a'; g.shadowBlur = 20; [-20, 0, 20].forEach((fx, i) => blob([[fx - 10, 16], [fx + Math.sin(t * 8 + i) * 3, -6 - Math.abs(Math.sin(t * 6 + i)) * 8], [fx + 10, 16]], '#ff7a2a')); g.restore(); g.restore(); };

  if (shot === 'hook') { const tH = c.wt('hook', 'hair'); g.save(); zoomAt(270, 560, 1 + ez(u) * 0.12); woods(); cauldron(360, 700, 1.2, 1); witch(200, 720, 1.3, { face: 1, reach: seg(t, tH - 0.8, tH) * 0.9, front: seg(u, 0.6, 0.9) * 0.4 });
    if (t > tH - 0.4) { g.save(); g.strokeStyle = '#3a2412'; g.lineWidth = 1.2; g.beginPath(); const yy = 470 + Math.sin(t * 2) * 6; g.moveTo(300, yy); g.quadraticCurveTo(320, yy - 14, 340, yy + 4); g.stroke(); g.restore(); } g.restore(); }

  if (shot === 'wish') { const tD = c.wt('wish', 'disappear'), fl = Math.max(0, 1 - Math.abs(t - tD - 0.3) / 0.5); g.save(); zoomAt(320, 560, 1.15 + ez(u) * 0.1); woods(); cauldron(330, 700, 1.5, 1 + fl * 2);
    g.save(); g.globalAlpha = (1 - seg(t, tD, tD + 1.4)) * seg(t, tD - 0.6, tD); wolfman(330, 560 - seg(t, tD, tD + 1.4) * 60, 0.8, { t, eyes: 0 }); g.restore(); // the bully, rising out of the smoke and fading
    witch(150, 740, 1.3, { face: 1, reach: 0.5 }); g.restore(); if (fl > 0) { g.fillStyle = `rgba(138,255,90,${fl * 0.25})`; g.fillRect(0, 0, W, BAND); } }

  if (shot === 'gone') { g.save(); zoomAt(370, 560, 1 + ez(u) * 0.25); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = '#16301a'; g.fillRect(60, 120, 420, 200); path('M0 700 L540 700 L540 800 L0 800 Z', '#0e1e10', { shadow: false });
    [[90, 1], [230, 1], [370, 0]].forEach(([x, kid]) => { path(`M${x - 50} 640 L${x + 50} 640 L${x + 50} 650 L${x - 50} 650 Z`, C.ink, { shadow: false }); g.fillStyle = C.ink; g.fillRect(x - 46, 650, 6, 50); g.fillRect(x + 40, 650, 6, 50); if (kid) wolfman(x, 700, 0.9, { t, headS: 1.2, eyes: 0 }); });
    g.save(); g.fillStyle = `rgba(200,255,180,${0.18 + 0.08 * Math.sin(t * 2)})`; g.beginPath(); g.moveTo(330, 0); g.lineTo(410, 0); g.lineTo(450, 700); g.lineTo(290, 700); g.fill(); g.restore(); g.restore(); }

  const bedroom = (inner) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); room(t, WALL, 300, 120, 500, 380, () => woods(400, 220, 50), { curtain: '#0a1a0c' }); inner(); };
  if (shot === 'doll') { g.save(); zoomAt(200, 560, 1.2 + ez(u) * 0.45); bedroom(() => { bed(40, 640, 330, '#0c1a10'); stickDoll(110, 620, 1.1, t, 0); }); g.restore(); }

  if (shot === 'walk') { const x = lerp(140, 470, ez(u)); g.save(); zoomAt(300, 600, 1.3); bedroom(() => { bed(-120, 640, 300, '#0c1a10'); g.save(); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 760, W, 40); g.restore(); stickDoll(x, 770, 1.1, t, 1); }); g.restore(); }

  if (shot === 'end') { const tM = c.wt('end', 'mine'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.12); woods(270, 200, 80); stickDoll(lerp(330, 420, u), 720, 0.8, t, 1);
    wolfman(lerp(130, 230, u), 740, 1.3, { t, face: 1, reach: 1, walk: 1.6, eyes: 0, slump: 0.2 }); // sleepwalking, arms out
    g.save(); g.globalAlpha = seg(t, tM, tM + 0.6); [[470, 440], [495, 438]].forEach(([ex, ey]) => { g.fillStyle = GRN; g.shadowColor = GRN; g.shadowBlur = 16; g.beginPath(); g.ellipse(ex, ey, 6, 2.5, 0, 0, TAU); g.fill(); }); g.restore(); g.restore(); }

  dips(t, c);
};
