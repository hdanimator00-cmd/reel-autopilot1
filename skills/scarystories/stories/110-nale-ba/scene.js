// 110 "Nale Ba" — indigo village night, amber lamps. hook: a long-haired woman at your door, knocking | village: she walks the lane |
// chalk: a hand chalks two marks on the door | read: she reads them, turns, leaves | knock: inside, the door shakes | mum: Mum in the dark behind you |
// end: the marks are wiped, the door swings open, she is there.
Object.assign(C, { sky0: '#ffe8b8', sky1: '#6a4a9a', sky2: '#1c1440', sky3: '#06040f', rim: '#ffb870', ink: '#05030a', ink2: '#140e28' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#fff6e8', WOOD = '#4a2c1c', WALL = '#2c2244';
  const witch = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: 1, claws: 1, eyes: 1, eyeCol: WHT, rim: '#e8d8ff', ...o });
  const lamp = (x, y, a = 1) => { g.save(); const rg = g.createRadialGradient(x, y, 4, x, y, 150); rg.addColorStop(0, `rgba(255,180,90,${0.5 * a})`); rg.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = rg; g.fillRect(x - 160, y - 160, 320, 320); g.fillStyle = C.lit; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.restore(); };
  const lane = (mx = 400, my = 270, mr = 62) => { sky(t, { x: mx, y: my, r: mr }); hills(530, C.ink2, 18, 4); [[-30, 130], [150, 110], [330, 140], [500, 120]].forEach(([x, h], i) => house(x, 620, 160, h, { windows: [[0.18, 0.35, 0.18, 0.3, false], [0.62, 0.35, 0.18, 0.3, i === 1]], rim: C.rim })); ground(618); };
  // two chalk marks (drawn as strokes, never text)
  const marks = (x, y, s, a = 1, wipe = 0) => { g.save(); g.globalAlpha = a; g.strokeStyle = '#f4efe6'; g.lineWidth = 5 * s; g.lineCap = 'round';
    const L = []; const G = { N: [[[0, 1], [0, 0], [1, 1], [1, 0]]], A: [[[0, 1], [0.5, 0], [1, 1]], [[0.22, 0.6], [0.78, 0.6]]], L: [[[0, 0], [0, 1], [0.9, 1]]], E: [[[0.9, 0], [0, 0], [0, 1], [0.9, 1]], [[0, 0.5], [0.7, 0.5]]], B: [[[0, 1], [0, 0], [0.7, 0], [0.9, 0.22], [0.65, 0.48], [0, 0.48], [0.75, 0.5], [1, 0.74], [0.75, 1], [0, 1]]] };
    const word = (w, ox, oy) => [...w].forEach((ch, k) => G[ch].forEach((p) => L.push(p.map(([a, b]) => [ox + k * 29 + a * 19, oy + b * 38])))); word('NALE', 0, 2); word('BA', 29, 60);
    const n = Math.ceil(L.length * clamp(a)); L.slice(0, n).forEach((p) => { g.beginPath(); p.forEach(([px, py], i) => (i ? g.lineTo(x + px * s, y + py * s) : g.moveTo(x + px * s, y + py * s))); g.stroke(); });
    if (wipe > 0) { g.globalAlpha = 1; g.fillStyle = WOOD; g.fillRect(x - 8, y - 8, 124 * s * wipe, 116 * s); g.fillStyle = 'rgba(244,239,230,0.18)'; for (let i = 0; i < 4; i++) g.fillRect(x - 8, y + 10 + i * 26 * s, 124 * s * wipe, 6); } g.restore(); };
  const hits = (times) => times.map((d) => Math.max(0, 1 - Math.abs(t - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0);

  if (shot === 'hook') { const tK = c.wt('hook', 'knocks'), tD = c.wt('hook', 'don'), h = hits([0.2, 0.6, tK, tK + 0.35, tK + 0.7]); g.save(); zoomAt(270, 460, 1 + ez(u) * 0.2);
    lane(); path('M250 250 L520 250 L520 700 L250 700 Z', '#1a1230', { rim: C.rim, rimA: 0.4 }); g.save(); g.translate(h * 3, 0); doorway(300, 330, 180, 370, WOOD); g.restore(); lamp(270, 330);
    witch(lerp(110, 190, ez(u)) + h * 10, 730, 1.5, { face: 1, reach: 0.35 + h * 0.6, eyes: 0.5 + 0.5 * seg(t, tD - 0.3, tD + 0.2), front: seg(t, tD - 0.3, tD + 0.4) }); sparks(t, 0, 200, 540, 700, '#cbb8ff', 26, 0.1); g.restore(); }

  if (shot === 'village') { const tA = c.wt('village', 'answer'); g.save(); zoomAt(270, 520, 1.05 + ez(u) * 0.1); lane(130, 270, 60); lamp(470, 500, 0.8);
    witch(lerp(60, 420, u), 720, 1.25, { face: 1, walk: 2, float: 1, front: seg(t, tA, tA + 0.8) }); sparks(t, 0, 250, 540, 720, '#cbb8ff', 30, 0.1); g.restore(); }

  if (shot === 'chalk') { const tN = c.wt('chalk', 'nale'), tM = c.wt('chalk', 'come'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.12); g.fillStyle = '#120c22'; g.fillRect(0, 0, W, BAND);
    doorway(110, 150, 320, 580, WOOD); lamp(60, 300); const a = seg(t, tN - 1.2, tM); marks(168, 280, 1.9, 0.05 + a * 0.95);
    const hx = 190 + a * 170 + Math.sin(t * 14) * 10 * (a < 1 ? 1 : 0), hy = 330 + Math.floor(a * 2) * 90; g.save(); g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = 46; g.beginPath(); g.moveTo(hx + 190, 820); g.lineTo(hx + 20, hy + 70); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(hx + 18, hy + 56, 30, 0, TAU); g.fill(); g.fillStyle = '#f4efe6'; g.translate(hx, hy + 30); g.rotate(-0.6); g.fillRect(-6, -18, 12, 34); g.restore(); path('M0 730 L540 730 L540 800 L0 800 Z', '#0a0616', { shadow: false }); g.restore(); }

  if (shot === 'read') { const tL = c.wt('read', 'leaves'), tA = c.wt('read', 'next'); const back = seg(t, tA - 0.2, tA + 0.8), away = seg(t, tL - 0.3, tA - 0.2) * (1 - back); g.save(); zoomAt(300, 460, 1.05 + ez(u) * 0.12);
    lane(120, 260, 56); path('M250 230 L540 230 L540 710 L250 710 Z', '#1a1230', { rim: C.rim, rimA: 0.4 }); doorway(310, 320, 180, 390, WOOD); marks(345, 420, 1.0, 1); lamp(265, 320);
    witch(lerp(215, -60, away), 735, 1.5, { face: away > 0.05 ? -1 : 1, walk: away > 0.05 && away < 0.95 ? 2.4 : 0, headRot: Math.sin(t * 2) * 0.12, reach: 0 }); sparks(t, 0, 220, 540, 700, '#cbb8ff', 22, 0.1); g.restore(); }

  if (shot === 'knock') { const tK = c.wt('knock', 'three'), tM = c.wt('knock', "mum's"), h = hits([tK, tK + 0.4, tK + 0.8]); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.18); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND);
    g.save(); g.translate(h * 5, 0); doorway(160, 170, 230, 540, WOOD); g.restore(); g.save(); g.globalAlpha = seg(t, tM, tM + 0.6) * 0.8; g.strokeStyle = '#e8d8ff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = 40 + ((t * 70 + i * 50) % 150); g.beginPath(); g.arc(400, 400, r, -0.6, 0.6); g.stroke(); } g.restore();
    path('M0 710 L540 710 L540 800 L0 800 Z', '#0c0818', { shadow: false }); lamp(70, 280, 0.7 + 0.3 * (hash(Math.floor(t * 8)) > 0.2)); g.restore(); }

  if (shot === 'mum') { const tR = c.wt('mum', 'behind'), tD = c.wt('mum', "don't"); g.save(); zoomAt(270, 450, 1 + ez(u) * 0.15); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); doorway(300, 190, 200, 520, WOOD);
    path('M0 710 L540 710 L540 800 L0 800 Z', '#0c0818', { shadow: false }); lamp(520, 260, 0.5);
    wolfman(240, 760, 1.45, { t, face: 1, reach: 0.9, headRot: -0.35 * seg(t, tD - 0.2, tD + 0.3), eyes: 0, shake: seg(t, tD, tD + 0.2) * 0.8 });
    g.save(); wolfman(lerp(-120, 80, seg(t, tR - 0.6, tR + 0.5)), 775, 1.65, { t, face: 1, hair: 'long', robe: 1, eyes: 0, reach: 0.5 }); g.restore(); g.restore(); }

  if (shot === 'end') { const tS = c.wt('end', 'someone'), tW = c.wt('end', 'wiped'), tDr = c.wt('end', 'door'), op = seg(t, tDr - 0.45, tDr + 0.35); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.22); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND);
    if (op <= 0) { doorway(120, 170, 300, 540, WOOD); marks(180, 300, 1.7, 1, seg(t, tS, tW + 0.4)); }
    else doorway(120, 170, 300, 540, WOOD, op, () => { sky(t, { x: 340, y: 270, r: 70 }); witch(290, 760, 1.9, { front: 1, grin: 0.6 * op, reach: 0 }); });
    path('M0 710 L540 710 L540 800 L0 800 Z', '#0c0818', { shadow: false }); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 300, r: 170 }); witch(250, 1030, 3.0, { front: 1, grin: 0.9, reach: 0 }); });
  dips(t, c);
};
