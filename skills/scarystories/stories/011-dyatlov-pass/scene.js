// 011 "Dyatlov Pass" (true story, told plainly, no monster) — icy blue snow under a white moon. hook: a slashed tent on a dark slope, nine
// small figures running down into the dark, footprints behind | trip: the nine crossing a ridge with packs | tent: the tent close, half
// buried, cut open from inside, boots still in it | bodies: the whole slope, the tent far up, a lone cedar far down, frost | injuries: three
// investigators with a lantern; a faint glow pulses in the sky | twist: a snow slab slides onto the tent; then the footprints lead into the
// black trees and the camera follows them in. No jump scare: real people died here.
Object.assign(C, { sky0: '#f2f8ff', sky1: '#6a88c0', sky2: '#16203a', sky3: '#03050a', rim: '#cfe6ff', ink: '#03050a', ink2: '#0c1426', moon: '#ffffff' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, SNOW = '#9fb2cc', SNOW2 = '#6f84a4', CANVAS = '#2a3246';
  const snowfall = (n = 90, sp = 1) => { g.save(); g.fillStyle = 'rgba(235,245,255,0.75)'; for (let i = 0; i < n; i++) { const k = (t * 0.12 * sp * (0.6 + hash(i) * 0.8) + hash(i * 3.3)) % 1; g.beginPath(); g.arc((hash(i * 7.1) * W + Math.sin(t + i) * 14 - k * 60 + W) % W, k * BAND, 1 + hash(i * 2.2) * 1.6, 0, TAU); g.fill(); } g.restore(); };
  const slope = (y0, drop, col = SNOW) => { const gr = g.createLinearGradient(0, y0, 0, BAND); gr.addColorStop(0, col); gr.addColorStop(1, SNOW2); path(`M0 ${y0} Q270 ${y0 + drop * 0.4} 540 ${y0 + drop} L540 800 L0 800 Z`, gr, { rim: C.rim, rimA: 0.5, shadow: false }); };
  const peaks = (y, col, seed) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, BAND); for (let x = 0; x <= W; x += 45) g.lineTo(x, y - (hash(x + seed) * 120) * (x % 90 ? 0.4 : 1)); g.lineTo(W, BAND); g.fill(); };
  const tent = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); path('M-100 0 L-78 -44 L78 -44 L100 0 Z', CANVAS, { rim: C.rim, rimA: 0.5 }); g.strokeStyle = '#1a2030'; g.lineWidth = 2; g.beginPath(); g.moveTo(-78, -44); g.lineTo(78, -44); g.stroke();
    (o.cuts || 0) && [[-40, 0.9], [-5, 1], [30, 0.8]].forEach(([cx, h], i) => { const a = clamp(o.cuts * 3 - i); if (a <= 0) return; g.fillStyle = '#05070c'; g.beginPath(); g.moveTo(cx, -40); g.lineTo(cx + 9, -40 + 38 * h * a); g.lineTo(cx - 2, -40 + 38 * h * a); g.closePath(); g.fill(); });
    if (o.boots) { g.fillStyle = '#1a120a'; [[-62, -6], [-48, -6], [52, -6], [64, -6]].forEach(([bx, by]) => { g.fillRect(bx, by - 10, 7, 10); g.fillRect(bx, by - 3, 13, 4); }); }
    if (o.buried) path(`M-20 4 Q30 ${-10 - 44 * o.buried} 70 ${-14 - 30 * o.buried} Q100 ${-20 * o.buried} 118 4 Z`, SNOW, { rim: C.rim, rimA: 0.4, shadow: false }); g.restore(); };
  const hiker = (x, y, s, o = {}) => { const h = wolfman(x, y, s, { t, eyes: 0, shirt: '#0e1424', ...o }); g.fillStyle = C.ink; const f = o.face || 1; g.fillRect(x - f * 26 * s - 10 * s, y - 150 * s, 20 * s, 44 * s); return h; };
  const prints = (pts, k = 1) => { g.save(); g.fillStyle = 'rgba(20,28,48,0.7)'; const n = Math.floor(pts.length * k); for (let i = 0; i < n; i++) { const [px, py] = pts[i]; g.beginPath(); g.ellipse(px + (i % 2 ? 5 : -5), py, 4, 2.2, 0, 0, TAU); g.fill(); } g.restore(); };
  const trail = (x0, y0, x1, y1, n) => Array.from({ length: n }, (_, i) => [lerp(x0, x1, i / n) + Math.sin(i * 0.7) * 10, lerp(y0, y1, i / n)]);
  const cedar = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; g.fillRect(-6, -40, 12, 40); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-50 + i * 7, -30 - i * 28); g.lineTo(0, -80 - i * 30); g.lineTo(50 - i * 7, -30 - i * 28); g.fill(); } g.restore(); };
  const forest = (y, n = 14) => { for (let i = 0; i < n; i++) cedar(hash(i * 5.1) * W, y + hash(i) * 30, 0.8 + hash(i * 2) * 0.6); };

  if (shot === 'hook') { g.save(); zoomAt(330, 420, 1 + ez(u) * 0.25); sky(t, { x: 120, y: 150, r: 50 }); peaks(330, C.ink2, 3); slope(300, 260); tent(420, 380, 0.9, { cuts: 1 }); prints(trail(380, 400, 60, 720, 40));
    for (let i = 0; i < 9; i++) { const k = (u * 0.9 + i * 0.08) % 1, x = lerp(370, 40, k), y = lerp(410, 740, k); hiker(x, y, 0.32, { face: -1, walk: 9, shirt: '#0a0e18' }); } snowfall(); g.restore(); }

  if (shot === 'trip') { g.save(); zoomAt(270, 560, 1.08 - ez(u) * 0.08); sky(t, { x: 430, y: 160, r: 44 }, { c0: '#ffe8d0', c1: '#b07a8a', c2: '#2a3050' }); peaks(420, '#1a2238', 7); peaks(520, '#0e1424', 11);
    path('M0 640 Q270 600 540 630 L540 800 L0 800 Z', SNOW, { rim: C.rim, rimA: 0.5, shadow: false }); for (let i = 0; i < 9; i++) { const x = ((u * 120 + i * 58) % 640) - 60; hiker(x, 630 - Math.sin(x / 540 * Math.PI) * 20, 0.5, { face: 1, walk: 5 }); } snowfall(40, 0.5); g.restore(); }

  if (shot === 'tent') { const tS = c.wt('tent', 'slashed'), tB = c.wt('tent', 'boots'); g.save(); zoomAt(270, 590, 1.15 + ez(u) * 0.25); sky(t, { x: 440, y: 140, r: 46 }); slope(480, 40); tent(270, 610, 2.2, { buried: 1 - seg(t, c.start, tS) * 0.6, cuts: seg(t, tS - 0.3, tS + 0.6), boots: t > tB - 0.3 });
    if (t > tB - 0.3) { g.save(); g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5); g.strokeStyle = '#ffd23a'; g.lineWidth = 3; g.beginPath(); g.ellipse(270, 600, 190, 40, 0, 0, TAU); g.stroke(); g.restore(); } snowfall(60, 0.7); g.restore(); }

  if (shot === 'bodies') { const tM = c.wt('bodies', 'mile'), tZ = c.wt('bodies', 'minus'); g.save(); zoomAt(270, 400, 1.05 - ez(u) * 0.05); sky(t, { x: 270, y: 110, r: 36 }); peaks(260, C.ink2, 5); slope(230, 300);
    tent(470, 270, 0.3, { cuts: 1 }); cedar(80, 700, 0.9); g.save(); g.setLineDash([10, 10]); g.lineDashOffset = -t * 30; g.strokeStyle = `rgba(255,210,58,${seg(t, tM - 0.4, tM + 0.2)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(470, 280); g.quadraticCurveTo(300, 420, 90, 690); g.stroke(); g.restore();
    [[350, 420], [260, 520], [150, 640], [110, 690]].forEach(([x, y], i) => { g.fillStyle = C.ink; g.beginPath(); g.ellipse(x, y, 10, 4, 0.3, 0, TAU); g.fill(); });
    const fz = seg(t, tZ - 0.2, tZ + 0.8); if (fz > 0) { const fr = g.createRadialGradient(270, 400, 120, 270, 400, 520); fr.addColorStop(0, 'rgba(220,240,255,0)'); fr.addColorStop(1, `rgba(220,240,255,${0.55 * fz})`); g.fillStyle = fr; g.fillRect(0, 0, W, BAND); }
    snowfall(120, 1.6); g.restore(); }

  if (shot === 'injuries') { const tF = c.wt('injuries', 'unknown'), glow = seg(t, tF - 0.3, tF + 0.6) * (0.6 + 0.4 * Math.sin(t * 3)); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.12); sky(t, { x: 270, y: 150, r: 40 }, { noMoon: glow > 0.3 }); peaks(380, C.ink2, 13);
    if (glow > 0) { const gl = g.createRadialGradient(300, 180, 5, 300, 180, 260); gl.addColorStop(0, `rgba(235,250,255,${0.85 * glow})`); gl.addColorStop(0.3, `rgba(160,200,255,${0.4 * glow})`); gl.addColorStop(1, 'rgba(100,140,220,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, BAND); }
    slope(600, 30); [[150, 1], [270, -1], [390, -1]].forEach(([x, f], i) => wolfman(x, 690, 1.15, { t, eyes: 0, shirt: '#0c1220', face: f, front: seg(t, tF, tF + 0.8) * 0.3, hold: i === 0 ? 'lantern' : null })); snowfall(50, 0.6); g.restore(); }

  if (shot === 'twist') { const tB = c.wt('twist', 'but'), tD = c.wt('twist', 'dark'); g.save();
    if (t < tB) { const k = seg(t, c.start + 0.3, tB - 0.2); zoomAt(320, 380, 1.4); sky(t, { x: 110, y: 120, r: 40 }); peaks(240, C.ink2, 3); slope(260, 220); tent(400, 400, 1.1, { cuts: 1, buried: k * 0.8 });
      const sy = (x) => { const q = x / 540; return (1 - q) * (1 - q) * 260 + 2 * q * (1 - q) * 370 + q * q * 480; }, xa = lerp(20, 250, k), xb = lerp(220, 430, k);
      g.beginPath(); for (let x = xa; x <= xb; x += 10) g.lineTo(x, sy(x) - 34 * Math.sin((x - xa) / (xb - xa) * Math.PI) - 4); for (let x = xb; x >= xa; x -= 10) g.lineTo(x, sy(x) + 3); g.closePath(); g.save(); g.fillStyle = '#dbe8f8'; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 14; g.fill(); g.restore();
      g.save(); g.fillStyle = 'rgba(230,240,255,0.5)'; for (let i = 0; i < 30; i++) { const x = lerp(xa, xb, hash(i)); g.beginPath(); g.arc(x + Math.sin(t * 3 + i) * 6, sy(x) - 30 - hash(i * 3) * 40, 2 + hash(i * 5) * 3, 0, TAU); g.fill(); } g.restore(); snowfall(140, 2); }
    else { const k = ez(seg(t, tB, c.end)); zoomAt(270, 560, 1 + k * 1.6); sky(t, { x: 270, y: 120, r: 34 }); slope(520, 10); prints(trail(270, 790, 270, 600, 22)); forest(600, 16); g.fillStyle = `rgba(0,0,0,${seg(t, tD - 0.5, tD + 1.5) * 0.85})`; g.fillRect(0, 0, W, BAND); snowfall(70, 0.8); }
    g.restore(); }
  dips(t, c);
};
