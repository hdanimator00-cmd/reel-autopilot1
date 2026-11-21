// 012 "Hinterkaifeck" (true case, told plainly; no violence shown) — grey Bavarian winter. hook: footprints appear in the snow from the
// forest to the farm, none lead back | signs: the farmhouse cut open: footprints on the attic floor, an empty key hook, a newspaper on the
// table | maid: the maid walks away with her bundle, looking back | night: six lit windows go dark one by one | after: days pass, smoke
// from the chimney, someone carrying hay to the cattle | twist: inside the attic, a gap in the boards over the lit room — and two eyes.
Object.assign(C, { sky0: '#f4ece0', sky1: '#8e8c9c', sky2: '#2a2a38', sky3: '#060608', rim: '#eadcc6', ink: '#050506', ink2: '#121218', lit: '#ffc878' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, SNOW = '#c4c2c8', SNOW2 = '#8a8894', WOOD = '#3a2a20', WALL = '#4a3a2c', LIT = '#ffc878', WHT = '#fff4e0';
  const pine = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; g.fillRect(-5, -30, 10, 30); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-42 + i * 8, -24 - i * 30); g.lineTo(0, -78 - i * 32); g.lineTo(42 - i * 8, -24 - i * 30); g.fill(); } g.restore(); };
  const field = (y = 620) => { const gr = g.createLinearGradient(0, y, 0, BAND); gr.addColorStop(0, SNOW); gr.addColorStop(1, SNOW2); g.fillStyle = gr; g.fillRect(0, y, W, BAND - y); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, y, W, 3); };
  const farm = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); house(0, 0, 150, 100, { chimney: 1, windows: o.windows || [[0.12, 0.25, 0.18, 0.22, 1], [0.45, 0.25, 0.18, 0.22, 1], [0.75, 0.25, 0.14, 0.22, 0]] });
    path('M150 0 L150 -80 L170 -110 L300 -110 L300 0 Z', C.ink, { rim: C.rim, rimA: 0.3 }); g.fillStyle = '#0c0a0a'; g.fillRect(200, -60, 50, 60); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(0, -101, 150, 4); g.fillRect(160, -113, 140, 4); g.restore(); };
  const prints = (x0, y0, x1, y1, n, k) => { g.save(); g.fillStyle = 'rgba(24,20,28,0.9)'; for (let i = 0; i < Math.floor(n * k); i++) { const q = i / n, px = lerp(x0, x1, q) + Math.sin(q * 9) * 14, py = lerp(y0, y1, q) + (i % 2 ? 5 : -5); g.beginPath(); g.ellipse(px, py, 7 + q * 2, 3.4 + q, 0, 0, TAU); g.fill(); } g.restore(); };
  const snowfall = (n = 60) => { g.save(); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < n; i++) { const k = (t * 0.09 * (0.6 + hash(i) * 0.8) + hash(i * 3.3)) % 1; g.beginPath(); g.arc(hash(i * 7.1) * W + Math.sin(t + i) * 12, k * BAND, 1 + hash(i * 2.2) * 1.4, 0, TAU); g.fill(); } g.restore(); };
  const cow = (x, y, s, f = 1) => { g.save(); g.translate(x, y); g.scale(s * f, s); g.fillStyle = C.ink; g.beginPath(); g.ellipse(0, -40, 46, 22, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(50 + Math.sin(t * 1.5) * 2, -46, 14, 11, 0.3, 0, TAU); g.fill(); [-30, -18, 22, 34].forEach((lx) => g.fillRect(lx, -24, 7, 24)); g.restore(); };
  const smoke = (x, y, k = 1) => { g.save(); for (let i = 0; i < 12; i++) { const q = (t * 0.25 + i / 12) % 1; g.fillStyle = `rgba(200,196,206,${0.35 * (1 - q) * k})`; g.beginPath(); g.arc(x + Math.sin(q * 5 + i) * 14 + q * 40, y - q * 220, 8 + q * 26, 0, TAU); g.fill(); } g.restore(); };
  const ring = (x, y, r, on) => { if (on <= 0) return; g.save(); g.globalAlpha = on * (0.55 + 0.45 * Math.sin(t * 6)); g.strokeStyle = '#ffd23a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };

  if (shot === 'hook') { const tF = c.wt('hook', 'footprints'), tN = c.wt('hook', 'none'); g.save(); zoomAt(230, 640, 1.3 + ez(u) * 0.25); sky(t, { x: 400, y: 200, r: 50 }); hills(560, C.ink2, 10, 2); field(600);
    for (let i = 0; i < 6; i++) pine(20 + i * 26, 640 + (i % 2) * 8, 0.9 + hash(i) * 0.4); farm(300, 660, 0.75); prints(110, 700, 330, 680, 34, seg(t, tF - 0.5, tN - 0.3));
    if (t > tN - 0.3) { g.save(); g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6); g.strokeStyle = '#ff4a3a'; g.lineWidth = 3; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(330, 720); g.lineTo(110, 740); g.stroke(); g.restore(); } snowfall(); g.restore(); }

  if (shot === 'signs') { const tF = c.wt('signs', 'footsteps'), tK = c.wt('signs', 'keys'), tN = c.wt('signs', 'newspaper'); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.06); sky(t, { x: 270, y: 110, r: 50 }, { noMoon: true }); field(700);
    path('M40 720 L40 330 L270 150 L500 330 L500 720 Z', '#1a1412', { shadow: false }); g.fillStyle = '#26201c'; g.beginPath(); g.moveTo(80, 330); g.lineTo(270, 185); g.lineTo(460, 330); g.closePath(); g.fill(); // attic
    g.fillStyle = WALL; g.fillRect(70, 350, 400, 360); const rg = g.createRadialGradient(270, 380, 10, 270, 380, 320); rg.addColorStop(0, 'rgba(255,200,120,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(70, 350, 400, 360);
    g.fillStyle = '#16100c'; g.fillRect(60, 330, 420, 18); g.strokeStyle = '#120c0a'; g.lineWidth = 6; [[150, 330, 270, 200], [390, 330, 270, 200]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); });
    const fk = seg(t, tF - 0.2, tF + 1.2); g.fillStyle = 'rgba(200,180,150,0.6)'; for (let i = 0; i < Math.floor(8 * fk); i++) { g.beginPath(); g.ellipse(140 + i * 30, 322 - (i % 2) * 5, 6, 3, 0, 0, TAU); g.fill(); } ring(250, 318, 70, seg(t, tF, tF + 0.4) * (t < tK ? 1 : 0));
    path('M200 710 L200 600 L360 600 L360 710 Z', '#2a1c12', { shadow: false }); g.fillStyle = '#1a120c'; g.fillRect(190, 592, 180, 12); g.fillStyle = '#e8e0d0'; g.save(); g.globalAlpha = seg(t, tN - 0.3, tN); g.translate(300, 588); g.rotate(-0.1); g.fillRect(-26, -6, 52, 8); g.fillStyle = '#8a8478'; g.fillRect(-22, -4, 30, 2); g.restore(); ring(300, 585, 50, seg(t, tN, tN + 0.4));
    g.fillStyle = '#c8a050'; [[110, 420], [130, 420], [150, 420]].forEach(([x, y], i) => { g.fillRect(x - 2, y, 4, 10); if (i !== 1) { g.beginPath(); g.arc(x, y + 18, 6, 0, TAU); g.fill(); } }); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.setLineDash([3, 3]); g.beginPath(); g.arc(130, 438, 6, 0, TAU); g.stroke(); g.setLineDash([]); ring(130, 430, 40, seg(t, tK, tK + 0.4) * (t < tN ? 1 : 0));
    wolfman(420, 710, 1.0, { t, eyes: 0, face: -1, front: 0.4 }); snowfall(30); g.restore(); }

  if (shot === 'maid') { g.save(); zoomAt(270, 600, 1 + ez(u) * 0.1); sky(t, { x: 120, y: 200, r: 44 }); hills(560, C.ink2, 10, 6); field(600); farm(250, 650, 0.8, { windows: [[0.12, 0.25, 0.18, 0.22, 1], [0.45, 0.25, 0.18, 0.22, 0], [0.75, 0.25, 0.14, 0.22, 0]] });
    const x = lerp(220, 60, ez(u)); wolfman(x, 760, 1.2, { t, hair: 'long', robe: '#141016', eyes: 0, face: -1, walk: 3, front: seg(u, 0.5, 0.8) * 0.5 }); g.fillStyle = C.ink; g.beginPath(); g.ellipse(x - 30, 640, 18, 14, 0, 0, TAU); g.fill(); snowfall(); g.restore(); }

  if (shot === 'night') { const tK = c.wt('night', 'killed'), tO = c.wt('night', 'one'); g.save(); zoomAt(270, 560, 1.1 + ez(u) * 0.15); sky(t, { x: 430, y: 170, r: 46 }, { c0: '#d8d0d8', c1: '#4a4a62', c2: '#14141e' }); hills(560, C.ink2, 10, 6); field(640);
    const off = (i) => t > lerp(tO, tK + 0.6, i / 6); const wins = [0, 1, 2, 3, 4, 5].map((i) => [0.08 + (i % 3) * 0.3, i < 3 ? 0.18 : 0.55, 0.16, 0.2, off(i) ? 0 : 1]);
    g.save(); g.translate(150, 680); g.scale(1.3, 1.3); house(0, 0, 170, 130, { chimney: 1, windows: wins }); g.restore(); snowfall(40); g.restore(); }

  if (shot === 'after') { const day = (Math.sin(u * TAU * 2 - 1.2) + 1) / 2, tH = c.wt('after', 'fed'); g.save(); zoomAt(270, 560, 1 + ez(u) * 0.1);
    sky(t, { x: lerp(80, 460, (u * 2) % 1), y: 200 - day * 60, r: 46 }, day > 0.5 ? { c0: '#ffffff', c1: '#b8b8c8', c2: '#6a6a7a', c3: '#2a2a34' } : {}); hills(560, C.ink2, 10, 6); field(620);
    farm(140, 690, 1.0, { windows: [[0.12, 0.25, 0.18, 0.22, 0], [0.45, 0.25, 0.18, 0.22, 1], [0.75, 0.25, 0.14, 0.22, 0]] }); smoke(140 + 150 * 0.76, 690 - 160, 1);
    g.save(); g.beginPath(); g.rect(340, 630, 50, 60); g.clip(); g.fillStyle = 'rgba(255,200,120,0.25)'; g.fillRect(340, 630, 50, 60); cow(372, 690, 0.45, -1); g.restore(); cow(470, 735, 0.6, -1);
    if (t > tH - 1.5) { const x = lerp(300, 420, seg(t, tH - 1.5, tH + 1)); wolfman(x, 760, 0.95, { t, eyes: 0, face: 1, walk: t < tH + 1 ? 3 : 0, reach: 0.5 }); g.fillStyle = '#8a7a40'; g.fillRect(x + 18, 640, 26, 16); } snowfall(30); g.restore(); }

  if (shot === 'twist') { const tA = c.wt('twist', 'attic'), tW = c.wt('twist', 'watching'); const k = ez(seg(t, tA - 0.4, c.end)); g.save(); zoomAt(270, 380, 1 + k * 0.9);
    g.fillStyle = '#0c0a0a'; g.fillRect(0, 0, W, BAND); g.strokeStyle = '#1e1814'; g.lineWidth = 16; for (let i = -2; i < 7; i++) { g.beginPath(); g.moveTo(i * 110, 0); g.lineTo(270, -200); g.stroke(); g.beginPath(); g.moveTo(i * 110 - 40, BAND); g.lineTo(i * 110, 0); g.stroke(); }
    g.fillStyle = '#16100c'; g.fillRect(0, 560, W, 240); g.save(); g.fillStyle = LIT; g.shadowColor = LIT; g.shadowBlur = 30; g.fillRect(150, 600, 240, 10); g.restore(); const up = g.createLinearGradient(0, 600, 0, 300); up.addColorStop(0, 'rgba(255,200,120,0.35)'); up.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = up; g.beginPath(); g.moveTo(150, 600); g.lineTo(390, 600); g.lineTo(440, 300); g.lineTo(100, 300); g.fill();
    const e = seg(t, tW - 0.6, tW + 0.2), blink = Math.abs(Math.sin(t * 0.9)) < 0.05 ? 0.1 : 1; if (e > 0) { g.save(); g.globalAlpha = e; g.fillStyle = WHT; g.shadowColor = WHT; g.shadowBlur = 14; [-14, 14].forEach((dx) => { g.beginPath(); g.ellipse(270 + dx, 380, 6, 3.6 * blink, 0, 0, TAU); g.fill(); }); g.fillStyle = C.ink; [-14, 14].forEach((dx) => { g.beginPath(); g.arc(270 + dx, 381, 1.8, 0, TAU); g.fill(); }); g.restore(); }
    g.restore(); }
  dips(t, c);
};
