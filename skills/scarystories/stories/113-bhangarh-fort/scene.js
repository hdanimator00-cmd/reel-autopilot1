// 113 "Bhangarh" — blood-orange dusk over ruins. hook: the sun drops behind the fort, the gate closing | board: the notice board at the gate |
// magic: the magician and the glowing perfume bottle | rock: the bottle breaks on a rock, it rolls | curse: his hand raised, the sky turns |
// empty: roofless streets | end: you walk the dark ruins, a veiled shape follows.
Object.assign(C, { sky0: '#ffd070', sky1: '#e0481c', sky2: '#5a1030', sky3: '#10040c', rim: '#ff9a50', ink: '#0a0305', ink2: '#26080e' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c;
  const NIGHT = { c0: '#cfd8ff', c1: '#43408a', c2: '#161236', c3: '#05040e' };
  const arch = (x, y, w, h, col = C.ink) => path(`M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} L${x + w * 0.74} ${y} L${x + w * 0.74} ${y - h * 0.45} Q${x + w * 0.5} ${y - h * 0.85} ${x + w * 0.26} ${y - h * 0.45} L${x + w * 0.26} ${y} Z`, col, { rim: C.rim, rimA: 0.4 });
  const dome = (x, y, r, col = C.ink) => { path(`M${x - r} ${y} Q${x - r * 1.15} ${y - r * 1.3} ${x} ${y - r * 1.6} Q${x + r * 1.15} ${y - r * 1.3} ${x + r} ${y} Z`, col, { rim: C.rim, rimA: 0.4 }); g.fillStyle = col; g.fillRect(x - 2, y - r * 2, 4, r * 0.5); };
  const fort = (by = 560) => { hills(by - 50, C.ink2, 90, 2); const X = [[60, 120, 130], [180, 180, 180], [360, 130, 120]]; X.forEach(([x, w, h], i) => { arch(x, by, w, h); for (let k = x; k < x + w - 8; k += 18) path(`M${k} ${by - h} L${k} ${by - h - 14} L${k + 10} ${by - h - 14} L${k + 10} ${by - h} Z`, C.ink, { shadow: false }); if (i === 1) dome(x + w / 2, by - h - 12, 44); }); dome(60, by - 130, 24); dome(480, by - 124, 22); };
  const gate = (shut) => { arch(40, 740, 140, 330, '#14060a'); arch(360, 740, 140, 330, '#14060a'); g.save(); g.strokeStyle = C.ink; g.lineWidth = 7; const w = 90 * shut; for (let i = 0; i <= 5; i++) { [[180 + w * i / 5, 1], [360 - w * i / 5, -1]].forEach(([x]) => { g.beginPath(); g.moveTo(x, 740); g.lineTo(x, 500); g.stroke(); }); } [530, 640].forEach((y) => { g.fillStyle = C.ink; g.fillRect(180, y, w, 8); g.fillRect(360 - w, y, w, 8); }); g.restore(); };
  const ruin = (x, y, w, h, seed) => { let d = `M${x} ${y} L${x} ${y - h}`; for (let i = 1; i <= 6; i++) d += ` L${x + w * i / 6} ${y - h + hash(seed + i) * 50}`; d += ` L${x + w} ${y} Z`; path(d, C.ink, { rim: C.rim, rimA: 0.35 }); g.fillStyle = 'rgba(255,150,80,0.22)'; g.fillRect(x + w * 0.2, y - h * 0.55, w * 0.18, h * 0.28); g.fillRect(x + w * 0.62, y - h * 0.55, w * 0.18, h * 0.28); };
  const bottle = (x, y, s, rot = 0, glow = 1) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.shadowColor = '#ff70c0'; g.shadowBlur = 30 * glow; g.fillStyle = '#ff8ad0'; g.beginPath(); g.ellipse(0, 0, 18, 22, 0, 0, TAU); g.fill(); g.fillRect(-6, -34, 12, 16); g.fillStyle = '#ffd27a'; g.fillRect(-9, -40, 18, 7); g.restore(); };
  const mage = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, cape: 1, eyes: 0.8, eyeCol: '#ff70c0', ...o });
  const rock = (x, y, r, rot) => { g.save(); g.translate(x, y); g.rotate(rot); let d = ''; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, q = r * (0.82 + 0.3 * hash(i * 4.2)); d += (i ? ' L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } path(d + ' Z', '#2a0c10', { rim: C.rim, rimA: 0.6 }); g.restore(); };

  if (shot === 'hook') { const tS = c.wt('hook', 'forbids'), k = ez(u); g.save(); zoomAt(270, 480, 1 + k * 0.18); sky(t, { x: 270, y: lerp(250, 520, k), r: 72 }); fort(560); ground(640); gate(seg(t, tS - 0.2, c.end)); sparks(t, 0, 250, 540, 740, '#ffb060', 30, 0.12);
    wolfman(270, 780, 0.85, { t, eyes: 0 }); g.restore(); }

  if (shot === 'board') { const tN = c.wt('board', 'no'); g.save(); zoomAt(270, 450, 1 + ez(u) * 0.22); sky(t, { x: 420, y: 440, r: 60 }); fort(560); ground(660); [150, 390].forEach((x) => { g.fillStyle = C.ink; g.fillRect(x - 7, 380, 14, 330); });
    path('M100 260 L440 260 L440 520 L100 520 Z', '#1c3a8a', { rim: '#fff', rimA: 0.4 }); g.strokeStyle = '#e8ecff'; g.lineWidth = 5; g.strokeRect(112, 272, 316, 236); g.fillStyle = '#e8ecff'; [0, 1, 2].forEach((i) => g.fillRect(140, 296 + i * 22, 260 - i * 40, 7));
    // a setting and a rising sun, crossed out in red (the picture carries no words)
    [[185, 0], [355, 1]].forEach(([x]) => { g.fillStyle = '#ffc23a'; g.beginPath(); g.arc(x, 440, 30, Math.PI, TAU); g.fill(); g.fillRect(x - 44, 442, 88, 6); }); const a = seg(t, tN - 0.1, tN + 0.5); g.strokeStyle = '#ff2a2a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(220, 380); g.lineTo(220 + 100 * a, 380 + 100 * a); g.stroke(); g.beginPath(); g.moveTo(320, 380); g.lineTo(320 - 100 * a, 380 + 100 * a); g.stroke(); g.restore(); }

  if (shot === 'magic') { const tP = c.wt('magic', 'perfume'), gl = seg(t, tP - 1.4, tP); g.save(); zoomAt(270, 470, 1 + ez(u) * 0.15); sky(t, { x: 130, y: 270, r: 56 }); fort(540); path('M0 650 L540 650 L540 800 L0 800 Z', '#1a070c', { shadow: false });
    mage(140, 750, 1.55, { face: 1, reach: 0.65 + 0.2 * Math.sin(t * 2) }); wolfman(445, 750, 1.35, { t, face: -1, hair: 'long', robe: 1, robeCol: '#4a0a2a', eyes: 0 });
    path('M290 640 L380 640 L380 760 L290 760 Z', '#3a1410', { rim: C.rim, rimA: 0.4 }); bottle(335, 612, 1.2, 0, gl); sparks(t, 250, 380, 420, 620, '#ff9ad8', Math.round(36 * gl), 0.5); g.restore(); }

  if (shot === 'rock') { const tTh = c.wt('rock', 'threw'), tR = c.wt('rock', 'rolled'), tCr = c.wt('rock', 'crushed'), fly = seg(t, tTh, tTh + 0.6), roll = seg(t, tR - 0.1, tCr + 0.1), hit = seg(t, tCr, tCr + 0.25); g.save(); g.translate(hit > 0 && hit < 1 ? Math.sin(t * 60) * 8 : 0, 0); zoomAt(270, 480, 1.05); sky(t, { x: 420, y: 280, r: 56 }); fort(540); path('M0 440 L540 700 L540 800 L0 800 Z', '#1a070c', { rim: C.rim, rimA: 0.4 });
    wolfman(50, 450, 0.8, { t, face: 1, hair: 'long', robe: 1, robeCol: '#4a0a2a', reach: 1 - fly, eyes: 0 });
    if (hit < 0.5) mage(440, 680, 1.0, { face: -1, reach: roll });
    const rx = lerp(220, 470, roll * roll), ry = lerp(450, 590, roll * roll) + hit * 40; rock(rx, ry, 78, roll * 7);
    if (fly > 0 && fly < 1) bottle(lerp(100, 210, fly), lerp(300, 410, fly) - Math.sin(fly * Math.PI) * 80, 0.9, fly * 6); if (fly >= 1) sparks(t, 160, 300, 300, 500, '#ff9ad8', 24, 0.7); if (hit > 0) sparks(t, 380, 450, 540, 660, '#ffb080', 40, 0.9); g.restore(); }

  if (shot === 'curse') { const tC = c.wt('curse', 'cursed'), k = seg(t, tC - 0.3, tC + 1.4); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.2); sky(t, { x: 270, y: 290, r: 90 }); fort(560);
    g.fillStyle = `rgba(30,0,40,${0.5 * k})`; g.fillRect(0, 0, W, BAND); for (let i = 0; i < 6; i++) cloud(((t * 40 + i * 130) % 760) - 100, 190 + (i % 3) * 60, 60 * k + 5); ground(660); mage(270, 770, 1.8, { front: 1, wave: k, howl: 0.4 * k, eyes: 1, shake: k * 0.4 }); sparks(t, 80, 150, 460, 700, '#ff60d0', Math.round(60 * k), 0.6); g.restore(); }

  if (shot === 'empty') { const tRo = c.wt('empty', 'roof'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.14); sky(t, { x: 390, y: 270, r: 55 }); fort(520); ruin(-30, 690, 190, 250, 3); ruin(390, 690, 190, 280, 11); ruin(150, 610, 100, 130, 7); ruin(290, 610, 100, 150, 19); path('M0 690 L190 590 L350 590 L540 690 L540 800 L0 800 Z', '#2a0e10', { shadow: false });
    // loose roof stones falling
    const f = seg(t, tRo, tRo + 1.2); if (f > 0) for (let i = 0; i < 9; i++) rock(40 + hash(i * 3) * 150 + (i % 2) * 330, lerp(380, 700, clamp(f * (1 + hash(i)))), 8 + hash(i * 5) * 10, f * 6 + i); sparks(t, 0, 300, 540, 720, '#ffc890', 22, 0.08); g.restore(); }

  if (shot === 'end') { const tA = c.wt('end', 'anklets'), tB = c.wt('end', 'behind'), her = seg(t, tA - 0.2, tB + 0.5); g.save(); zoomAt(270, 500, 1.05 + ez(u) * 0.18); sky(t, { x: 270, y: 270, r: 70 }, NIGHT); fort(530); ruin(-40, 700, 170, 300, 23); ruin(420, 700, 170, 270, 31); ground(670, C.ink, 5);
    g.save(); wolfman(lerp(-90, 150, her), 770, lerp(1.2, 1.75, her), { t, hair: 'long', robe: 1, robeCol: '#4a0a2a', float: 1, face: 1, eyes: her, eyeCol: '#fff', reach: her * 0.8 }); g.restore();
    wolfman(370, 775, 1.45, { t, face: t > tB + 0.2 ? -1 : 1, walk: t > tB ? 0 : 2.2, hold: 'lantern', eyes: 0, shake: seg(t, tB, tB + 0.3) * 0.6 }); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 300, r: 170 }, NIGHT); wolfman(250, 1030, 3.0, { t, hair: 'long', robe: 1, front: 1, eyes: 1, eyeCol: '#fff', grin: 0.8 }); });
  dips(t, c);
};
