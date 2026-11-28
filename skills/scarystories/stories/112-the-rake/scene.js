// 112 "The Rake" — cold green bedroom night. hook: a bed, a pale thing rising at its foot | look: close on claws and hollow eyes |
// watch: crouched beside the sleeper | crawl: onto the bed, then down the hall | girl: the child sitting up, the thing's shadow |
// whisper: dark, the face leans to an ear | end: your own bed, it rises at the foot.
Object.assign(C, { sky0: '#dfffee', sky1: '#3a8a72', sky2: '#0e2e2a', sky3: '#030a09', rim: '#a8ffd8', ink: '#020605', ink2: '#0b1e1a' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#14332d', PALE = '#aebcb0';
  // the creature: pale, thin, hunched; hollow black eyes drawn over the head
  const rake = (x, y, s, o = {}) => wolfman(x, y, s, { t, thin: 1, claws: 1, long: 1, shred: 1, hunch: 1, eyes: 1, eyeCol: '#050a08', ink: PALE, rim: '#effff6', reach: 0.35, ...o });
  // the face, front on, for close shots
  const face = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0); path('M-60 -20 C-62 -100 62 -100 60 -20 C58 40 30 90 0 96 C-30 90 -58 40 -60 -20 Z', PALE, { rim: '#effff6', rimA: 0.7, shadow: true });
    [-26, 26].forEach((ex) => { g.fillStyle = '#030605'; g.beginPath(); g.ellipse(ex, -16, 18, 24, ex < 0 ? 0.25 : -0.25, 0, TAU); g.fill(); g.fillStyle = `rgba(220,255,235,${o.eyes || 0})`; g.beginPath(); g.arc(ex, -14, 2.6, 0, TAU); g.fill(); });
    g.fillStyle = '#08100d'; g.beginPath(); g.ellipse(0, 46, 18 + 8 * (o.mouth || 0), 3 + 20 * (o.mouth || 0), 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(40,60,50,0.5)'; g.lineWidth = 2; [[-52, 10, -30, 36], [52, 10, 30, 36]].forEach(([a, b, d, e]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); }); g.restore(); };
  const bedroom = (my = 300) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); room(t, WALL, 150, 200, 390, 440, () => { sky(t, { x: 310, y: my, r: 44 }); }, { curtain: '#0c2420', sill: '#0c2420', glass: true }); path('M0 690 L540 690 L540 800 L0 800 Z', '#071411', { shadow: false }); };
  const sleeper = (x, y, up = 0) => { wolfman(x, y, 0.8, { t, hair: 'long', eyes: up, eyeCol: '#fff', reach: 0 }); };
  const claws = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = PALE; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const dx = i * 26, cur = Math.sin(t * 3 + i) * 5; g.lineWidth = 13; g.beginPath(); g.moveTo(dx, 0); g.quadraticCurveTo(dx + 6, 40, dx + 2 + cur, 66); g.stroke(); g.lineWidth = 4; g.strokeStyle = '#effff6'; g.beginPath(); g.moveTo(dx + 2 + cur, 66); g.quadraticCurveTo(dx + cur - 4, 90, dx + 10 + cur, 108); g.stroke(); g.strokeStyle = PALE; } g.restore(); };

  if (shot === 'hook') { const tS = c.wt('hook', 'standing'), rise = seg(t, 0.2, tS + 0.4); g.save(); zoomAt(270, 460, 1 + ez(u) * 0.2); bedroom(); rake(390, lerp(860, 690, rise), 1.6, { face: -1, front: seg(t, tS - 0.4, tS + 0.4), hunch: lerp(1, 0.35, rise) }); bed(40, 640, 290, '#1d453c', { lump: 1, lumpCol: '#2a5a4e' }); g.restore(); }

  if (shot === 'look') { const tC = c.wt('look', 'claws'), tE = c.wt('look', 'eyes'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.2); g.fillStyle = '#061411'; g.fillRect(0, 0, W, BAND); sky(t, { x: 410, y: 270, r: 60 });
    face(270, 360, 2.0, { eyes: seg(t, tE, tE + 0.8), rot: Math.sin(t * 1.3) * 0.08 }); g.save(); g.globalAlpha = seg(t, tC - 0.2, tC + 0.3); claws(80, lerp(760, 600, seg(t, tC - 0.2, tC + 0.5)), 1.3); claws(350, lerp(780, 620, seg(t, tC, tC + 0.7)), 1.3); g.restore(); g.restore(); }

  if (shot === 'watch') { const tC = c.wt('watch', 'crouched'); g.save(); zoomAt(300, 500, 1.05 + ez(u) * 0.2); bedroom(280); bed(40, 640, 300, '#1d453c', { lump: 1, lumpCol: '#2a5a4e' }); sleeper(96, 700, 0);
    rake(410, 730, 1.5, { face: -1, kneel: 1, front: 0.15, headRot: Math.sin(t * 1.1) * 0.2, eyes: seg(t, tC - 0.4, tC + 0.4) }); g.restore(); }

  if (shot === 'crawl') { const tSt = c.wt('crawl', 'stared'), tR = c.wt('crawl', 'ran'), r = seg(t, tR, c.end - 0.4); g.save(); zoomAt(270, 480, 1.05 + ez(u) * 0.1);
    if (t < tR) { bedroom(280); bed(20, 650, 380, '#1d453c', { lump: 1, lumpCol: '#2a5a4e' }); const k = seg(t, c.start, tSt); rake(lerp(470, 250, k), lerp(720, 650, k), 1.4, { face: -1, kneel: 1, front: seg(t, tSt - 0.3, tSt + 0.4), walk: k < 1 ? 3 : 0 }); }
    else { g.fillStyle = '#0a201b'; g.fillRect(0, 0, W, BAND); path('M0 0 L180 240 L180 540 L0 800 Z', '#133029', { shadow: false }); path('M540 0 L360 240 L360 540 L540 800 Z', '#133029', { shadow: false }); path('M0 800 L180 540 L360 540 L540 800 Z', '#061310', { shadow: false });
      doorway(220, 300, 100, 240, '#1a3a30', r, () => { g.fillStyle = '#ffd890'; g.fillRect(0, 0, W, BAND); }); rake(lerp(130, 275, r), lerp(790, 560, r), lerp(1.7, 0.7, r), { face: 1, walk: 9, hunch: 1 }); }
    g.restore(); }

  if (shot === 'girl') { const tR = c.wt('girl', 'rake'), tH = c.wt('girl', 'he'); g.save(); zoomAt(270, 480, 1 + ez(u) * 0.25); g.fillStyle = '#0d2823'; g.fillRect(0, 0, W, BAND); path('M0 690 L540 690 L540 800 L0 800 Z', '#071411', { shadow: false });
    g.save(); g.globalAlpha = 0.55 * seg(t, tH - 0.8, tR); rake(380, 700, 2.1, { face: -1, front: 1, ink: '#020605', rim: '#1a3a30', eyeCol: '#effff6' }); g.restore(); bed(60, 620, 400, '#245246', {}); wolfman(190, 690, 0.95, { t, headS: 1.35, hair: 'long', robe: 1, front: seg(t, tH - 0.2, tH + 0.4), eyes: 0.8, eyeCol: '#fff', reach: 0 }); g.restore(); }

  if (shot === 'whisper') { const tW = c.wt('whisper', 'whispers'), lean = seg(t, c.start, c.end - 0.3); g.save(); zoomAt(270, 430, 1.05 + ez(u) * 0.1); g.fillStyle = '#04100d'; g.fillRect(0, 0, W, BAND);
    g.fillStyle = '#245246'; g.beginPath(); g.ellipse(150, 720, 240, 90, 0, 0, TAU); g.fill(); g.fillStyle = '#020605'; g.beginPath(); g.ellipse(150, 560, 110, 130, -0.4, 0, TAU); g.fill(); g.strokeStyle = '#a8ffd8'; g.lineWidth = 3; g.beginPath(); g.ellipse(205, 550, 20, 32, -0.2, 0, TAU); g.stroke();
    face(lerp(520, 345, lean), lerp(230, 440, lean), 1.5, { rot: -0.5 * lean, eyes: seg(t, tW - 0.5, tW + 0.3), mouth: t > tW ? 0.3 * Math.abs(Math.sin(t * 8)) : 0 }); g.restore(); }

  if (shot === 'end') { const tD = c.wt('end', "don't"), tB = c.wt('end', 'bed'), rise = seg(t, tD - 0.3, tB + 0.3); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.22); bedroom(280);
    rake(270, lerp(900, 650, rise), 1.8, { front: 1, hunch: 0.5, eyeCol: '#050a08' }); path(`M-10 ${690} Q270 ${630 + Math.sin(t * 1.6) * 6} 550 690 L550 800 L-10 800 Z`, '#245246', { rim: C.rim, rimA: 0.4 });
    [[170, 662], [370, 662]].forEach(([x, y]) => { g.fillStyle = '#2f6656'; g.beginPath(); g.ellipse(x, y, 34, 22, 0, Math.PI, TAU); g.fill(); }); if (rise > 0.7) { claws(70, 610, 0.7); claws(390, 610, 0.7); } g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { g.fillStyle = '#04100d'; g.fillRect(-100, -100, 740, 1000); face(270, 400, 3.3, { eyes: 1, mouth: 0.9 }); });
  dips(t, c);
};
