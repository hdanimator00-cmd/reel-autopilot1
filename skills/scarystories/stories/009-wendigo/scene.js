// 009 "Wendigo" — frozen blue-white night. hook: snowy forest, antlers between the trees | uncle: a hunter walks into the snow alone |
// call: the cabin window — a voice from the dark trees | phone: Dad with the rifle, the phone lights up | hospital: the call screen: Uncle Joe |
// end: the wendigo steps out of the trees — tall, thin, antlers, white eyes.
Object.assign(C, { sky0: '#eaf6ff', sky1: '#6a9ac8', sky2: '#1a2a48', sky3: '#04060e', rim: '#cfe8ff', ink: '#020306', ink2: '#0e1626' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#f4fbff', WALL = '#3a2a1e';
  const snow = (n = 90, sp = 0.12) => { g.save(); for (let i = 0; i < n; i++) { const q = (t * sp * (0.6 + hash(i) * 0.8) + hash(i * 3.1)) % 1; g.fillStyle = `rgba(240,248,255,${0.5 + 0.5 * hash(i * 7)})`; g.beginPath(); g.arc((hash(i * 5.3) * W + Math.sin(t + i) * 14) % W, q * BAND, 1 + hash(i * 2) * 1.8, 0, TAU); g.fill(); } g.restore(); };
  const forest = (mx = 300, my = 200, mr = 90) => { sky(t, { x: mx, y: my, r: mr }); hills(600, C.ink2, 30, 6); for (let i = 0; i < 9; i++) pine(30 + i * 62 + hash(i) * 20, 700, 0.8 + hash(i * 2) * 0.6); path('M0 690 Q270 670 540 690 L540 800 L0 800 Z', '#cfdcec', { shadow: false }); };
  const pine = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; g.beginPath(); g.moveTo(0, -230); for (let k = 0; k < 6; k++) { g.lineTo(28 + k * 8, -190 + k * 36); g.lineTo(8, -196 + k * 36); } g.lineTo(6, 0); g.lineTo(-6, 0); for (let k = 5; k >= 0; k--) { g.lineTo(-8, -196 + k * 36); g.lineTo(-28 - k * 8, -190 + k * 36); } g.closePath(); g.fill(); g.restore(); };
  const wendigo = (x, y, s, o = {}) => wolfman(x, y, s, { t, thin: 1, antlers: 1, long: 1, claws: 1, eyes: 1, eyeCol: WHT, ...o });

  if (shot === 'hook') { g.save(); zoomAt(270, 520, 1 + ez(u) * 0.12); forest(); g.save(); g.globalAlpha = 0.85; wendigo(390, 700, 1.25, { face: -1, eyes: seg(u, 0.4, 0.8), front: 0.6, reach: 0 }); g.restore(); pine(330, 710, 1.4); snow(); g.restore(); }

  if (shot === 'uncle') { g.save(); zoomAt(270, 560, 1 + ez(u) * 0.08); forest(150, 180, 70); wolfman(lerp(120, 330, ez(u)), 760, 1.15, { t, walk: 2.5, hold: 'rifle', face: 1, eyes: 0 }); snow(110); g.restore(); }

  if (shot === 'call') { g.save(); zoomAt(320, 420, 1 + ez(u) * 0.15); room(t, WALL, 120, 120, 470, 560, () => { forest(380, 220, 60); snow(70); }, { curtain: '#2a1a12', sill: '#2a1a12' });
    wolfman(110, 820, 1.7, { t, face: 1, eyes: 0 }); g.restore(); }

  if (shot === 'phone') { const tP = c.wt('phone', 'phone'), ring = t > tP ? Math.sin(t * 40) * 2 : 0; g.save(); zoomAt(270, 520, 1 + ez(u) * 0.1); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 700 L540 700 L540 800 L0 800 Z', '#1a120c', { shadow: false });
    wolfman(200, 780, 1.6, { t, face: 1, hold: 'rifle', eyes: 0 }); g.save(); g.translate(380 + ring, 640); g.fillStyle = '#05070c'; g.fillRect(-26, -10, 52, 12); if (t > tP) { g.fillStyle = '#cfe4ff'; g.shadowColor = '#cfe4ff'; g.shadowBlur = 30; g.fillRect(-24, -9, 48, 9); } g.restore(); g.restore(); }

  if (shot === 'hospital') { g.save(); zoomAt(270, 420, 1 + ez(u) * 0.1); g.fillStyle = '#05070c'; g.fillRect(0, 0, W, BAND);
    phone(270, 420, 1.6, (w, h) => { g.fillStyle = '#16243a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 16px Arial'; g.fillText('Uncle Joe', w / 2, 80); g.font = '11px Arial'; g.fillStyle = '#9ab'; g.fillText('mobile  ·  ' + Math.floor(t - c.start) + 's', w / 2, 100);
      g.fillStyle = '#3a4a6a'; g.beginPath(); g.arc(w / 2, 150, 28, 0, TAU); g.fill(); g.fillStyle = '#8aa'; g.beginPath(); g.arc(w / 2, 142, 10, 0, TAU); g.fill(); g.beginPath(); g.ellipse(w / 2, 168, 16, 9, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#c8202a'; g.beginPath(); g.arc(w / 2, 250, 18, 0, TAU); g.fill(); g.textAlign = 'left'; }); g.restore(); }

  if (shot === 'end') { const tL = c.wt('end', 'laughed'); g.save(); zoomAt(270, 400, 1 + ez(u) * 0.25); forest(270, 210, 120); wendigo(270, 760, 1.9, { front: seg(t, tL - 0.6, tL + 0.4), reach: 0.3 + 0.1 * Math.sin(t), mouth: seg(t, tL, tL + 0.3) * Math.abs(Math.sin(t * 9)) * 0.5 }); pine(60, 720, 1.5); pine(490, 720, 1.4); snow(110); g.restore(); }

  if (shot === 'knock') { const tK = c.wt('knock', 'knocked'), hit = [0, 0.45, 0.9].map((d) => Math.max(0, 1 - Math.abs(t - tK - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0);
    g.save(); zoomAt(270, 420, 1 + ez(u) * 0.15); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.translate(hit * 3, 0); doorway(150, 160, 240, 520, '#4a3020'); path('M0 680 L540 680 L540 800 L0 800 Z', '#1a120c', { shadow: false }); g.restore(); }
  if (shot === 'window') { g.save(); zoomAt(300, 400, 1.1 + ez(u) * 0.35); room(t, WALL, 120, 120, 470, 560, () => { forest(300, 200, 70); wolfman(320, 640, 0.95, { t, face: -1, front: 1, hold: 'rifle', eyes: 0, headRot: Math.sin(t * 3.2) * 0.25 }); snow(70); }, { curtain: '#2a1a12', sill: '#2a1a12' }); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { forest(270, 160, 120); wendigo(250, 1000, 3.0, { front: 1, eyes: 1, grin: 0.8, reach: 0 }); });
  dips(t, c);
};
