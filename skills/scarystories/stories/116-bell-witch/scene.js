// 116 "Bell Witch" — candle-gold farmhouse. hook: a shape with no body over a sleeping child | noise: chains under the bed |
// voice: the family at the candle, sound rings from empty air | betsy: an unseen hand | john: the father alone, the shadow behind |
// bottle: John asleep, the strange bottle | dose: the shadow laughs | end: the grave, something sings.
Object.assign(C, { sky0: '#fff0c0', sky1: '#a8761c', sky2: '#33200a', sky3: '#0a0602', rim: '#ffc868', ink: '#070401', ink2: '#1a1006' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#33210f';
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
  const candle = (x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); const rg = g.createRadialGradient(0, -34, 3, 0, -34, 150); rg.addColorStop(0, `rgba(255,200,100,${0.55 * fl})`); rg.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = rg; g.fillRect(-150, -184, 300, 300); g.fillStyle = '#e8dcc0'; g.fillRect(-6, -22, 12, 26); g.fillStyle = '#ffd27a'; g.shadowColor = '#ffd27a'; g.shadowBlur = 20; g.beginPath(); g.moveTo(0, -48 - 4 * Math.sin(t * 11)); g.quadraticCurveTo(9, -30, 0, -24); g.quadraticCurveTo(-9, -30, 0, -48 - 4 * Math.sin(t * 11)); g.fill(); g.restore(); };
  const cabin = () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.35)'; for (let y = 60; y < 690; y += 56) g.fillRect(0, y, W, 4); room(t, WALL, 330, 200, 470, 380, () => { sky(t, { x: 400, y: 270, r: 34 }); }, { curtain: '#2a1206', sill: '#1a0e04' }); path('M0 690 L540 690 L540 800 L0 800 Z', '#140c04', { shadow: false }); };
  // the spirit has no body: a cloud of dark smoke with two pale points
  const spirit = (x, y, s, a = 1, e = 1) => { g.save(); g.globalAlpha = a * 0.55; for (let i = 0; i < 14; i++) { const ph = t * (0.5 + hash(i)) + i * 2, dx = Math.cos(ph) * 40 * hash(i * 3), dy = (hash(i * 5) - 0.35) * 150 + Math.sin(ph * 1.3) * 12; g.fillStyle = '#050200'; g.beginPath(); g.ellipse(x + dx * s, y + dy * s, (26 + 26 * hash(i * 7)) * s * (1 - Math.max(0, dy) / 200), 30 * s, 0, 0, TAU); g.fill(); }
    g.globalAlpha = a * e; g.fillStyle = '#fff4c8'; g.shadowColor = '#fff4c8'; g.shadowBlur = 20; [-1, 1].forEach((sd) => { g.beginPath(); g.ellipse(x + sd * 15 * s, y - 28 * s, 6 * s, 3.2 * s, sd * 0.35, 0, TAU); g.fill(); }); g.restore(); };
  const rings = (x, y, a, col = '#fff0c0') => { g.save(); g.strokeStyle = col; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i / 4) % 1; g.globalAlpha = a * (1 - k); g.beginPath(); g.arc(x, y, 20 + k * 130, 0, TAU); g.stroke(); } g.restore(); };
  const hand = (x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = 'rgba(5,2,0,0.82)'; g.shadowColor = '#000'; g.shadowBlur = 20; g.beginPath(); g.ellipse(0, 0, 30, 26, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(5,2,0,0.82)'; g.lineCap = 'round'; g.lineWidth = 11; [-18, -6, 6, 18].forEach((fx, i) => { g.beginPath(); g.moveTo(fx, -14); g.lineTo(fx * 1.5, -56 - (i % 3 === 1 ? 10 : 0)); g.stroke(); }); g.beginPath(); g.moveTo(24, 6); g.lineTo(52, -12); g.stroke(); g.restore(); };
  const father = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const girl = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: 1, robeCol: '#4a2a10', headS: 1.25, eyes: 0.7, eyeCol: '#fff', ...o });
  const bottle = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.shadowColor = '#9cff6a'; g.shadowBlur = 26; path('M-14 0 L-14 -34 L-6 -42 L-6 -54 L6 -54 L6 -42 L14 -34 L14 0 Z', '#4a7a2a', { rim: '#caff9a', rimA: 0.8, shadow: false }); g.fillStyle = '#c8a050'; g.fillRect(-7, -62, 14, 9); g.restore(); };

  if (shot === 'hook') { const tS = c.wt('hook', 'slapped'), tK = c.wt('hook', 'swore'), hit = Math.max(0, 1 - Math.abs(t - tS - 0.15) / 0.2); g.save(); g.translate(hit * Math.sin(t * 60) * 8, 0); zoomAt(270, 460, 1 + ez(u) * 0.2); cabin(); candle(70, 600, 1.1);
    spirit(lerp(380, 290, ez(u)), 390, 1.6 + seg(t, tK, c.end) * 0.5, 0.55 + 0.45 * seg(t, 0, 1), 1); girl(170, 700, 1.15, { face: 1, shake: seg(t, tS - 0.3, tS) * 0.8, headRot: -hit * 0.5 }); if (hit > 0) hand(235, 520, 1.3, -0.9 + hit * 0.5); bed(250, 650, 260, '#5a3a14', {}); g.restore(); }

  if (shot === 'noise') { const tG = c.wt('noise', 'gnawing'), tC = c.wt('noise', 'chains'), sh = t > tG ? Math.sin(t * 34) * 3 : 0; g.save(); zoomAt(270, 520, 1.05 + ez(u) * 0.15); cabin(); candle(70, 500, 0.9); g.save(); g.translate(sh, 0); bed(90, 540, 360, '#5a3a14', { lump: 1, lumpCol: '#6a4a1e' }); g.restore(); g.fillStyle = '#030100'; g.fillRect(100, 604, 340, 90); [150, 190, 340, 380].forEach((x, i) => { if (t > tG + (i > 1 ? 0.5 : 0)) { g.fillStyle = '#fff4c8'; g.beginPath(); g.arc(x, 640 + (i > 1 ? 12 : 0), 3, 0, TAU); g.fill(); } });
    const a = seg(t, tC - 0.2, c.end); if (a > 0) chainLinks(lerp(-120, 200, a), 735, lerp(80, 480, a), 720, 14, '#d8c8a0'); g.restore(); }

  if (shot === 'voice') { const tV = c.wt('voice', 'voice'), tH = c.wt('voice', 'hymns'), tK = c.wt('voice', 'knew'); g.save(); zoomAt(270, 440, 1 + ez(u) * 0.15); cabin(); spirit(270, 330, 1.2 + seg(t, tK, c.end) * 0.6, seg(t, tV - 0.2, tK), seg(t, tK - 0.2, tK + 0.4)); rings(270, 320, seg(t, tV - 0.2, tH));
    path('M170 610 L370 610 L370 630 L170 630 Z', '#1a0e04', { rim: C.rim, rimA: 0.4 }); g.fillStyle = '#1a0e04'; g.fillRect(190, 630, 14, 80); g.fillRect(336, 630, 14, 80); candle(270, 606); father(80, 735, 1.25, { face: 1, headRot: -0.3 }); girl(465, 735, 1.05, { face: -1, headRot: -0.3, shake: 0.2 }); g.restore(); }

  if (shot === 'betsy') { const tP = c.wt('betsy', 'pulled'), tS = c.wt('betsy', 'slapped'), pull = seg(t, tP - 0.1, tP + 0.3) * (1 - seg(t, tS - 0.5, tS - 0.2)), hit = Math.max(0, 1 - Math.abs(t - tS - 0.15) / 0.2) + Math.max(0, 1 - Math.abs(t - tS - 0.8) / 0.2), red = seg(t, tS, tS + 0.9); g.save(); g.translate(hit * Math.sin(t * 60) * 12, 0); zoomAt(270, 420, 1.05 + ez(u) * 0.15); cabin(); candle(60, 620);
    girl(270, 880, 2.3, { front: 1, headRot: pull * 0.35 - hit * 0.45, shake: 0.35 }); g.fillStyle = `rgba(255,40,20,${0.65 * red})`; [-28, 28].forEach((dx) => { g.beginPath(); g.ellipse(270 + dx - hit * 20, 470, 15, 10, 0, 0, TAU); g.fill(); });
    if (pull > 0) hand(lerp(480, 400, pull), lerp(300, 380, pull), 1.5, -1.6); if (hit > 0) hand(lerp(100, 190, hit), 465, 2.0, 1.2); g.restore(); }

  if (shot === 'john') { const tH = c.wt('john', 'hated'), tP = c.wt('john', 'promised'); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.22); cabin(); spirit(150, 360, lerp(0.9, 2.1, seg(t, tH - 0.4, tP + 0.4)), 1, 1); candle(470, 600); father(310, 760, 1.65, { face: 1, hunch: 0.3, shake: seg(t, tP, tP + 0.4) * 0.8, headRot: -0.45 * seg(t, tP, tP + 0.4) }); rings(150, 340, seg(t, tP, tP + 0.5), '#ff8040'); g.restore(); }

  if (shot === 'bottle') { const tW = c.wt('bottle', 'wake'), tB = c.wt('bottle', 'bottle'), pan = seg(t, tW, tB - 0.2); g.save(); zoomAt(lerp(200, 400, pan), 540, 1.15 + pan * 0.35); cabin(); bed(60, 600, 320, '#5a3a14', { lump: 1, lumpCol: '#6a4a1e' });
    path('M400 580 L500 580 L500 600 L400 600 Z', '#1a0e04', { rim: C.rim, rimA: 0.4 }); g.fillStyle = '#1a0e04'; g.fillRect(412, 600, 10, 100); g.fillRect(478, 600, 10, 100); candle(480, 578, 0.8); bottle(432, 580, 1.2); g.restore(); }

  if (shot === 'dose') { const tL = c.wt('dose', 'laughed'), tM = c.wt('dose', 'morning'), out = seg(t, tM - 0.1, tM + 0.8), lau = t > tL ? Math.abs(Math.sin(t * 8)) * (1 - out) : 0; g.save(); zoomAt(270, 420, 1 + ez(u) * 0.2); cabin(); spirit(270, 350 - lau * 10, 2.0 + lau * 0.15, 1, 1);
    g.save(); g.globalAlpha = seg(t, tL - 0.2, tL + 0.2) * (1 - out); g.fillStyle = '#fff4c8'; g.beginPath(); g.moveTo(215, 368); g.quadraticCurveTo(270, 385 + lau * 40, 325, 368); g.quadraticCurveTo(270, 430 + lau * 50, 215, 368); g.fill(); g.restore(); bottle(420, 640, 1.5); bed(60, 640, 300, '#5a3a14', { lump: 1, lumpCol: '#6a4a1e' }); candle(500, 650, 1 - out * 0.99); g.fillStyle = `rgba(0,0,0,${out * 0.6})`; g.fillRect(0, 0, W, BAND); g.restore(); }

  if (shot === 'end') { const tW = c.wt('end', 'walked'), tS = c.wt('end', 'sing'), a = seg(t, tW, tS + 0.2); g.save(); zoomAt(290, 500, 1 + ez(u) * 0.25); sky(t, { x: 390, y: 270, r: 65 }); hills(560, C.ink2, 30, 5); tree(70, 660, 1.7); ground(640);
    grave(330, 690, 2.4); grave(120, 650, 0.9); grave(470, 640, 0.8); spirit(330, 440, 1.6, a, a); rings(330, 420, seg(t, tS - 0.2, tS + 0.3));
    [0, 1, 2].forEach((i) => { const go = seg(t, c.start, c.end); father(lerp(190 - i * 55, 20 - i * 70, go), 770 - i * 12, 0.9 - i * 0.07, { face: -1, walk: 1.8, headRot: 0.3 }); }); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 300, r: 180 }); spirit(270, 460, 4.2, 1, 1); g.fillStyle = '#fff4c8'; g.beginPath(); g.moveTo(150, 520); g.quadraticCurveTo(270, 560, 390, 520); g.quadraticCurveTo(270, 690, 150, 520); g.fill(); });
  dips(t, c);
};
