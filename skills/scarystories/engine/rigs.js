// Scary engine rigs: 2D cut-out characters with real joints (hip/knee/ankle, shoulder/elbow), drawn twice — a rim pass in the
// light colour nudged toward the light, then the ink pass — so every shape has a clean lit edge and reads clearly.
// Angles are measured from straight down; + swings toward the way the character faces.
const lerp = (a, b, u) => a + (b - a) * u;
const P = (p, a, l) => [p[0] + Math.sin(a) * l, p[1] + Math.cos(a) * l];
function bone(a, b, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
function chain(pts, ws, col) { for (let i = 0; i < pts.length - 1; i++) bone(pts[i], pts[i + 1], ws[i], col); }
function blob(pts, col) { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); }
function twice(o, s, draw) { const L = o.light || [-0.7, -0.7], k = (o.rimPx || 2.4) / s; g.save(); g.translate(L[0] * k * (o.face || 1), L[1] * k); draw(o.rim || C.rim, true); g.restore(); draw(o.ink || C.ink, false); }
const BONEC = '#f2e4cc', EYE = '#ffe23a', MOUTH = '#4a0008', SHIRT = '#0c0507', CLOTH = '#0f0408'; // owner: characters are black, clothes dark (never colourful)

// wolfman: a man who becomes a werewolf. o: t, w (0 man .. 1 wolf), kneel, walk (cycle speed), push, clutch, arch, long (arm growth,
// defaults to w), shred (shirt tearing 0..1), front (head turned to camera 0..1), eyes, grin, wave (0..1), howl (0..1), shake, face (1 right, -1 left)
// returns the near hand's position in canvas space (for the mower handle).
// costume options (any character): cape (colour), robe (colour: a long dress over the legs), hat ('witch'), nose ('hook'), hair ('long'),
// fangs (0..1), slump (0..1: a zombie's dropped head and reaching arms), eyeCol, shirt (colour), headS (head size, 1.3 for a child),
// float (feet hang down), hold ('pen' | 'book' | 'lantern' in the near hand), reach (0..1 both arms forward)
function wolfman(x, y, s, o = {}) {
  const t = o.t || 0, w = o.w || 0, kn = o.kneel || 0, f = o.face || 1, lg = o.long == null ? w : o.long, fr = o.front || 0;
  const ph = o.walk ? t * o.walk : 0, sw = o.walk ? Math.sin(ph) : 0, bob = o.walk ? Math.abs(Math.cos(ph)) * 2 : 0;
  const sh = o.shake ? (Math.sin(t * 9.3) * 0.6 + Math.sin(t * 14.7 + 1.3) * 0.4) * o.shake * 4 : 0; // smooth tremble, not jitter
  // legs (local, hip at 0,0)
  const L1 = lerp(46, 50, w), L2 = lerp(46, 40, w), MT = 26 * w;
  const legs = [-1, 1].map((side) => {
    let a1 = lerp(0.02, 0.5, w) + sw * 0.45 * side, a2 = lerp(0.04 + (o.walk ? Math.max(0, -sw * side) * 0.7 : 0), 1.05, w);
    a1 = lerp(a1, 0.35 + side * 0.08, kn); a2 = lerp(a2, 1.92 + side * 0.08, kn);
    const hip = [0, 0], knee = P(hip, a1, L1), ank = P(knee, a1 - a2, L2), meta = P(ank, lerp(0.22, -1.57, kn), MT);
    const toe = P(meta, o.float ? 0.35 : lerp(lerp(1.5, 1.3, w), -1.45, kn), lerp(17, 12, w)); return [hip, knee, ank, meta, toe]; });
  let low = 0; legs.forEach((L) => L.forEach((p) => { low = Math.max(low, p[1]); }));
  const tilt = lerp(0.04, 0.45, w) + (o.arch || 0) * 0.35 + kn * 0.12 + (o.clutch || 0) * 0.35 + (o.push ? 0.14 : 0) - (o.howl || 0) * 0.3 + (o.slump || 0) * 0.22 + (o.hunch || 0) * 0.42;
  const T = lerp(70, 80, w), hip = [0, 0], neck = [Math.sin(tilt) * T, -Math.cos(tilt) * T], n = [Math.cos(tilt), Math.sin(tilt)];
  const at = (p, k) => [p[0] + n[0] * k, p[1] + n[1] * k], mid = [(hip[0] + neck[0]) / 2, (hip[1] + neck[1]) / 2];
  const wa = lerp(13, 16, w) * (o.thin ? 0.7 : 1), shw = lerp(17, 27, w) * (o.thin ? 0.8 : 1), back = 6 + (o.arch || 0) * 12 + w * 10, chest = 6 + w * 9 + Math.sin(t * 1.5) * 2.5 * w;
  const sp = [lerp(neck[0], hip[0], 0.1), lerp(neck[1], hip[1], 0.1)];
  // arms: far (-1) and near (+1)
  const U = lerp(36, 52, lg), F = lerp(34, 54, lg);
  const arm = (side) => { let ua = lerp(0.08, 0.3, w) - sw * 0.4 * side, fa = ua + lerp(0.25, 0.05, w);
    if (o.push) { ua = 1.05; fa = 1.3; }
    const c = o.clutch || 0; ua = lerp(ua, 0.75, c); fa = lerp(fa, -1.1, c);
    if (kn > 0.5 && !o.clutch) { ua = lerp(ua, 0.5, kn); fa = lerp(fa, 0.2, kn); }
    if (side < 0 && o.wave) { const v = o.wave; ua = lerp(ua, 2.3, v); fa = lerp(fa, 3.0 + Math.sin(t * 2.2) * 0.32 * ez(v * 2 - 1), v); }
    const rc = o.reach != null ? o.reach : (o.slump || 0) * (side > 0 ? 1 : 0.35); if (rc) { ua = lerp(ua, 1.35 + side * 0.08 + Math.sin(t * 1.1 + side) * 0.05, rc); fa = lerp(fa, 1.5 + Math.sin(t * 1.3 + side) * 0.06, rc); }
    if (o.howl) { ua = lerp(ua, side > 0 ? 0.2 : -0.1, o.howl); fa = lerp(fa, side > 0 ? 0.3 : 0.0, o.howl); }
    const e = P(sp, ua, U), h = P(e, fa, F); return [sp, e, h, fa]; };
  const arms = [arm(-1), arm(1)];
  // head
  const hc = [neck[0] + Math.sin(tilt * 0.5) * 18 + w * 12 * (1 - fr), neck[1] - Math.cos(tilt * 0.5) * 18 + w * 4];
  const headRot = (o.howl || 0) * -1.1 + (o.headRot || 0) + (o.slump || 0) * (0.45 + Math.sin(t * 0.9) * 0.08);
  const shirtOn = w < 1 && (o.shred || 0) < 1;
  g.save(); g.translate(x + sh, y - low * s + sh * 0.5 + bob * s); g.scale(s * f, s); const breath = Math.sin(t * 1.5) * w;
  // ground shadow
  g.save(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.ellipse(0, low, 46 + w * 10, 6, 0, 0, TAU); g.fill(); g.restore();
  const tw = o.thin ? 0.55 : 1;
  const body = (col, rim) => {
    const dim = rim ? col : '#050103';
    if (o.cape) { const fl = Math.sin(t * 1.7) * 6, a0 = at(neck, -shw - 2), gnd = [hip[0] - 30, low]; g.fillStyle = rim ? col : CLOTH;
      g.beginPath(); g.moveTo(a0[0], a0[1] - 4); g.quadraticCurveTo(a0[0] - 34, (a0[1] + low) / 2 + fl, gnd[0] - 30 + fl, low - 4); for (let i = 0; i <= 6; i++) g.lineTo(gnd[0] - 30 + fl + i * 14, low - 4 - (i % 2) * 12); g.lineTo(neck[0] + 4, neck[1] + 10); g.closePath(); g.fill();
      if (!rim) { g.fillStyle = col; blob([[neck[0] - 12, neck[1] + 4], [neck[0] - 18, neck[1] - 22], [neck[0] - 2, neck[1] - 6]], col); } }
    // far arm and far leg (darker, behind)
    if (!o.robe) chain(legs[0].slice(0, 5), [lerp(15, 18, w) * tw, lerp(12, 13, w) * tw, lerp(9, 10, w) * tw * (w > 0.05 ? 1 : 0.01), lerp(8, 8, w) * tw], dim);
    { const [a, e, h] = arms[0]; chain([a, e, h], [lerp(12, 14, w) * tw, lerp(10, 12, w) * tw], dim); hand(h, arms[0][3], dim, rim, true); }
    // tail
    if (w > 0.2) { const b0 = at(hip, -wa + 2), sway = Math.sin(t * 2.3) * 8; g.fillStyle = col; g.beginPath(); g.moveTo(b0[0], b0[1] - 6); g.quadraticCurveTo(b0[0] - 44 * w, b0[1] - 22 + sway, b0[0] - 62 * w, b0[1] + 26 + sway); g.quadraticCurveTo(b0[0] - 24 * w, b0[1] + 30, b0[0], b0[1] + 12); g.fill(); }
    // torso
    const hB = at(hip, -wa), hF = at(hip, wa), sB = at(neck, -shw), sF = at(neck, shw), mB = at(mid, -wa - back), mF = at(mid, wa + chest);
    g.fillStyle = col; g.beginPath(); g.moveTo(hF[0], hF[1]); g.quadraticCurveTo(mF[0], mF[1], sF[0], sF[1]); g.quadraticCurveTo(neck[0], neck[1] - 14, sB[0], sB[1]); g.quadraticCurveTo(mB[0], mB[1], hB[0], hB[1]); g.closePath(); g.fill();
    if (w > 0.45) { const k = (w - 0.45) * 2, bz = (u) => [(1 - u) ** 2 * hF[0] + 2 * u * (1 - u) * mF[0] + u * u * sF[0], (1 - u) ** 2 * hF[1] + 2 * u * (1 - u) * mF[1] + u * u * sF[1]], N = 9; // shaggy chest: one jagged strip rooted inside the chest outline
      g.fillStyle = col; g.beginPath(); const s0 = bz(0.08); g.moveTo(s0[0] - n[0] * 4, s0[1] - n[1] * 4);
      for (let i = 0; i <= N; i++) { const u = 0.08 + 0.86 * i / N, q = bz(u), q2 = bz(Math.min(0.96, u + 0.43 / N)), L = k * (5 + 4 * hash(i * 5.1));
        g.lineTo(q[0] + n[0] * L * 0.8 - Math.sin(tilt) * L * 0.4, q[1] + n[1] * L * 0.8 + Math.cos(tilt) * L * 0.6); g.lineTo(q2[0] - n[0] * 1, q2[1] - n[1] * 1); }
      const s1 = bz(0.96); g.lineTo(s1[0] - n[0] * 4, s1[1] - n[1] * 4); g.closePath(); g.fill(); }
    // fur spikes along the back and the neck
    if (w > 0.02) { // one continuous mane: a jagged strip whose roots sit just inside the real back outline (the same curve as the torso), so it grows out of the body
      const bz = (u) => [(1 - u) ** 2 * hB[0] + 2 * u * (1 - u) * mB[0] + u * u * sB[0], (1 - u) ** 2 * hB[1] + 2 * u * (1 - u) * mB[1] + u * u * sB[1]], N = 12;
      const nrm = (u) => { const a = bz(Math.max(0, u - 0.01)), b = bz(Math.min(1, u + 0.01)), dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [dy / d, -dx / d]; };
      g.fillStyle = col; g.beginPath(); const in0 = bz(0.04), nn = nrm(0.04); g.moveTo(in0[0] - nn[0] * 5, in0[1] - nn[1] * 5);
      for (let i = 0; i <= N; i++) { const u = 0.04 + 0.94 * i / N, q = bz(u), m = nrm(u), L = w * (7 + 7 * hash(i * 3.3)) * (1 + (o.arch || 0) * 0.3) * Math.sin(Math.PI * (0.15 + 0.85 * u));
        const tip = [q[0] + m[0] * L - Math.sin(tilt) * L * 0.45, q[1] + m[1] * L + Math.cos(tilt) * L * 0.45]; const u2 = Math.min(0.98, u + 0.94 / N / 2), q2 = bz(u2);
        g.quadraticCurveTo(q[0] + m[0] * L * 0.4, q[1] + m[1] * L * 0.4, tip[0], tip[1]); g.quadraticCurveTo(q2[0] + m[0] * 1, q2[1] + m[1] * 1, q2[0] - m[0] * 1.5, q2[1] - m[1] * 1.5); }
      const e1 = bz(0.98), ne = nrm(0.98); g.lineTo(e1[0] - ne[0] * 6, e1[1] - ne[1] * 6); g.closePath(); g.fill(); }
    // legs (near)
    if (o.robe) { const top = at(hip, 0), hem = low - 2, fl = Math.sin(t * 1.4) * 4; g.fillStyle = rim ? col : (o.robeCol || CLOTH); g.beginPath(); g.moveTo(hB[0] - 2, hB[1] - 10); g.lineTo(hF[0] + 2, hF[1] - 10);
      g.lineTo(top[0] + 34 + fl, hem); for (let i = 0; i <= 8; i++) g.lineTo(top[0] + 34 + fl - i * 9.5, hem - (i % 2) * 8); g.closePath(); g.fill();
      if (o.backFeet) { g.fillStyle = col; [-6, 10].forEach((fx) => { g.beginPath(); g.moveTo(top[0] + fx + 6, hem - 4); g.lineTo(top[0] + fx - 22, hem + 1); g.quadraticCurveTo(top[0] + fx - 26, hem + 4, top[0] + fx - 20, hem + 5); g.lineTo(top[0] + fx + 8, hem + 5); g.closePath(); g.fill(); }); } }
    else chain(legs[1].slice(0, 5), [lerp(16, 19, w) * tw, lerp(13, 14, w) * tw, lerp(10, 10, w) * tw * (w > 0.05 ? 1 : 0.01), 8 * tw], col);
    if (!rim && shirtOn && !o.robe) { // shirt (comes apart as the fur tears through)
      const a = 1 - (o.shred || 0); g.save(); g.globalAlpha = a; g.fillStyle = SHIRT; g.beginPath(); const hb = at(hip, -wa + 2), hf = at(hip, wa - 2), ms = at(mid, wa + chest - 3), mb = at(mid, -wa - back + 3);
      g.moveTo(hf[0], hf[1] - 4); g.quadraticCurveTo(ms[0], ms[1], sF[0] - n[0] * 3, sF[1] + 2); g.lineTo(sB[0] + n[0] * 3, sB[1] + 2); g.quadraticCurveTo(mb[0], mb[1], hb[0], hb[1] - 4); g.closePath(); g.fill();
      g.fillStyle = '#1a0a0e'; [0.3, 0.55, 0.8].forEach((u) => { const q = [lerp(hip[0], neck[0], u) + n[0] * (wa + 1), lerp(hip[1], neck[1], u) + n[1] * (wa + 1)]; g.beginPath(); g.arc(q[0], q[1], 1.6, 0, TAU); g.fill(); }); g.restore(); }
    // head
    g.save(); g.translate(hc[0], hc[1]); g.rotate(headRot); head(col, rim); g.restore();
    // near arm
    { const [a, e, h] = arms[1]; chain([a, e, h], [lerp(13, 15, w) * tw, lerp(11, 13, w) * tw], col); hand(h, arms[1][3], col, rim, false); }
  };
  function hand(h, ang, col, rim, far) { g.fillStyle = col; g.beginPath(); g.arc(h[0], h[1], lerp(6, 8.5, w), 0, TAU); g.fill();
    const cw = Math.max(w, o.claws ? 0.75 : 0); if (cw > 0.25) { for (let i = -1.5; i <= 1.5; i++) { const b = P(h, ang + i * 0.28, 7), c = P(h, ang + i * 0.32 + 0.25, 7 + 14 * cw); g.strokeStyle = rim ? col : (o.claws && w < 0.25 ? (far ? '#0a0406' : C.ink) : (far ? '#b8a890' : BONEC)); g.lineWidth = o.claws && w < 0.25 ? 2.4 : 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(b[0], b[1]); g.quadraticCurveTo(P(b, ang, 8)[0], P(b, ang, 8)[1], c[0], c[1]); g.stroke(); } } }
  function head(col, rim) {
    const hs = o.headS || 1; g.scale(hs, hs); const ft = ez(fr); // ft: 0 profile .. 1 facing you; every part slides smoothly between the two (no flip)
    const mz = lerp(5, 30, w) * (1 - ft * 0.85), ear = lerp(4, 24, w), sx = lerp(15, 18, w), sy = lerp(18, 16, w);
    g.fillStyle = col;
    if (o.hair === 'long') { const sw2 = Math.sin(t * 1.2) * 4; for (let i = 0; i < 7; i++) blob([[-sx * 0.2 - i * 2, -sy * 0.8], [-sx - 8 - i * 3 + sw2 + hash(i) * 4, 30 + i * 8], [-sx * 0.1 - i * 2 + 4, -sy * 0.3]], col);
      if (ft > 0.3) for (let i = 0; i < 5; i++) blob([[sx * 0.2 + i * 2, -sy * 0.8], [sx + 8 + i * 3 - sw2, 30 + i * 8], [sx * 0.1 + i * 2 - 4, -sy * 0.3]], col); }
    if (w > 0.12 || o.ears) [[-6, 0.85, -11], [-1, 1, 11]].forEach(([px, k, fx]) => { const ex = lerp(px, fx, ft), bk = lerp(-9, Math.sign(fx) * 6, ft); blob([[ex - 6, -sy * 0.55], [ex + bk * 0.4 - 6 * (1 - ft), -sy - ear * k], [ex + 6, -sy * 0.7]], col); });
    if (w < 0.6 && !o.hat) { g.save(); g.globalAlpha = 1 - w / 0.6; g.beginPath(); g.ellipse(-3 * (1 - ft), -sy * 0.45, sx + 1, sy * 0.62, 0, Math.PI, TAU); g.fill(); g.restore(); }
    g.beginPath(); g.ellipse(0, 0, sx, sy, 0, 0, TAU); g.fill();
    if (mz > 3) { const op = (o.mouth || 0) + (o.howl || 0) * 0.8; blob([[sx * 0.4, -7], [sx * 0.4 + mz, -2], [sx * 0.4 + mz + 2, 4], [sx * 0.4 + 2, 6]], col);
      g.save(); g.translate(sx * 0.4, 6); g.rotate(op * 0.5); blob([[0, -1], [mz * 0.9, 0], [mz * 0.85, 5], [0, 7]], col); if (!rim && w > 0.5 && ft < 0.6) { g.save(); g.globalAlpha = 1 - ft / 0.6; [[0.35, 3, 1], [0.6, 3.5, 1]].forEach(([q, l]) => tooth(mz * q, 0, l, 2.6, -1, 0)); tooth(mz * 0.5, 0, 6, 3.4, -1, 0.6); g.restore(); } g.restore();
      if (!rim && w > 0.5 && ft < 0.6) { g.save(); g.globalAlpha = 1 - ft / 0.6; const b0 = sx * 0.4 + 4; [0.12, 0.3, 0.48, 0.82, 0.95].forEach((q) => tooth(b0 + mz * q * 0.9, 4, 3, 2.6, 1, 0)); tooth(b0 + mz * 0.66 * 0.9, 4, 8.5, 3.6, 1, -0.8); g.restore(); } }
    else if (ft < 0.5 && o.nose === 'hook') { blob([[sx - 3, -7], [sx + 16, 3], [sx + 13, 7], [sx + 6, 12], [sx + 1, 6], [sx - 2, 5]], col); blob([[0, sy - 3], [9, sy + 9], [13, sy + 7], [11, sy - 4]], col); blob([[sx + 13, 7], [sx + 15, 9], [sx + 12, 10]], col); } // a witch's long hooked nose, a wart, a jutting chin
    else if (ft < 0.5) blob([[sx - 1, -4], [sx + 5, 3], [sx - 1, 5]], col);
    if (o.nose === 'hook' && ft >= 0.5) { blob([[-3, -4], [3, -4], [5, 12], [0, 15], [-5, 12]], col); blob([[-7, sy - 2], [7, sy - 2], [0, sy + 9]], col); }
    if (o.antlers) { g.save(); g.strokeStyle = col; g.lineCap = 'round'; [-1, 1].forEach((sd) => { const bx = sd * 6; g.lineWidth = 3.2; g.beginPath(); g.moveTo(bx, -sy + 3); g.quadraticCurveTo(bx + sd * 10, -sy - 20, bx + sd * 24, -sy - 46); g.stroke(); g.lineWidth = 2.2;
      [[0.35, 14, -10], [0.6, 18, -6], [0.85, 12, -14]].forEach(([q, l, a]) => { const px = bx + sd * 24 * q * q, py = -sy + 3 - 49 * q; g.beginPath(); g.moveTo(px, py); g.lineTo(px + sd * l * 0.4 - sd * 2, py + a - l * 0.6); g.stroke(); }); }); g.restore(); }
    if (o.hat === 'witch') { const tip = Math.sin(t * 0.8) * 3; blob([[-sx - 18, -sy * 0.5], [sx + 18, -sy * 0.5], [sx + 12, -sy * 0.3], [-sx - 12, -sy * 0.3]], col);
      g.beginPath(); g.moveTo(-sx * 0.95, -sy * 0.45); g.quadraticCurveTo(-8, -sy - 20, -6, -sy - 40); g.quadraticCurveTo(2, -sy - 58, 22 + tip, -sy - 52); g.quadraticCurveTo(6, -sy - 44, 6, -sy - 30); g.quadraticCurveTo(10, -sy - 16, sx * 0.95, -sy * 0.45); g.closePath(); g.fill();
      if (!rim) { g.fillStyle = '#2a0a14'; g.fillRect(-sx * 0.95, -sy * 0.75, sx * 1.9, 4); g.fillStyle = '#8a7a3a'; g.fillRect(-3, -sy * 0.77, 6, 6); g.fillStyle = col; } }
    if (w > 0.4 && ft > 0.02) { blob([[-10 * ft, 1], [10 * ft, 1], [7 * ft, 1 + 14 * ft], [0, 1 + 18 * ft], [-7 * ft, 1 + 14 * ft]], col);
      [-1, 1].forEach((sd) => { g.fillStyle = col; g.beginPath(); g.moveTo(sd * (sx - 6), -4); for (let k = 0; k < 4; k++) { g.lineTo(sd * (sx + (5 + k * 2.2) * ft), 3 + k * 5.5); g.lineTo(sd * (sx - 1 - k * 0.6), 5 + k * 5.5); } g.lineTo(sd * (sx - 10), 22); g.closePath(); g.fill(); }); }
    if (w > 0.4 && !rim && ft > 0.02) { blob([[-15 * ft, -10], [-2, -4], [-3, -8], [-14 * ft, -13]], col); blob([[15 * ft, -10], [2, -4], [3, -8], [14 * ft, -13]], col); }
    if (rim) return;
    const e = o.eyes || 0; if (e > 0) { const EC = o.eyeCol || EYE; const bl = ((t + 0.7) % 3.4) > 3.28 ? 0.12 : 1, nearX = lerp(lerp(5, 8, w), 7.5, ft), farX = lerp(lerp(5, 8, w) - 7, -7.5, ft);
      [[nearX, 1, 1], [farX, ft > 0.5 ? -1 : 1, ft]].forEach(([ex, sd, a]) => { if (a <= 0.01) return; g.save(); g.fillStyle = EC; g.shadowColor = EC; g.shadowBlur = 14 * e; g.globalAlpha = Math.min(1, e * 1.2) * a;
        g.beginPath(); g.moveTo(ex - 5 * sd, -4); g.lineTo(ex + 5 * sd, -6 * bl - 1); g.lineTo(ex + 3 * sd, -1); g.closePath(); g.fill(); g.restore(); }); }
    if (o.fangs && w < 0.3) { const fg = o.fangs; if (ft > 0.5) { g.fillStyle = MOUTH; g.beginPath(); g.moveTo(-7, 9); g.quadraticCurveTo(0, 8, 7, 9); g.quadraticCurveTo(0, 12 + 3 * fg, -7, 9); g.fill(); [-1.2, 1.2].forEach((x) => tooth(x, 9, 1.8, 2.2, 1, 0)); [-4, 4].forEach((x) => tooth(x, 9, 3 + 4.5 * fg, 2.6, 1, -Math.sign(x) * 0.5)); }
      else tooth(sx - 3, 5.5, 3 + 4 * fg, 2.6, 1, -0.5); }
    const gr = o.grin || 0; if (gr > 0 && ft > 0.5) grin(gr);
  }
  // one tooth: a curved ivory blade from a base point, len long, wd wide, dir 1 down / -1 up, cv bends the tip; outlined so it reads clearly
  function tooth(x, y, len, wd, dir, cv) { g.beginPath(); g.moveTo(x - wd / 2, y); g.quadraticCurveTo(x - wd * 0.45, y + dir * len * 0.65, x + cv, y + dir * len); g.quadraticCurveTo(x + wd * 0.45, y + dir * len * 0.65, x + wd / 2, y); g.closePath();
    const gd = g.createLinearGradient(x, y, x, y + dir * len); gd.addColorStop(0, '#9a8466'); gd.addColorStop(0.35, '#e2d6bc'); gd.addColorStop(1, '#fffaf0'); g.fillStyle = gd; g.fill(); g.strokeStyle = 'rgba(30,0,4,0.55)'; g.lineWidth = 0.35; g.stroke(); }
  // the grin seen from the front: a dark mouth, gums, two long upper canines, small incisors, lower fangs pointing up
  function grin(gr) { const wd = lerp(7, 17, gr), ht = lerp(1.5, 8, gr), y0 = 9, up = (x) => y0 - 1.6 * (1 - (x / wd) ** 2), lo = (x) => y0 + ht * (1 - (x / wd) ** 2);
    const mg = g.createRadialGradient(0, y0 + ht * 0.4, 0.5, 0, y0 + ht * 0.4, wd); mg.addColorStop(0, '#0a0002'); mg.addColorStop(0.7, '#2a0208'); mg.addColorStop(1, '#5a0a14');
    g.fillStyle = mg; g.beginPath(); g.moveTo(-wd, y0 - 2); g.quadraticCurveTo(0, y0 - 3.2, wd, y0 - 2); g.quadraticCurveTo(0, y0 + ht * 2, -wd, y0 - 2); g.fill();
    [-0.5, 0.5].forEach((q) => tooth(q * wd, lo(q * wd) + 0.6, 2.4 + 4 * gr, 3.2, -1, -Math.sign(q) * 0.5));
    g.fillStyle = '#6a0e1a'; g.beginPath(); g.moveTo(-wd, y0 - 2); g.quadraticCurveTo(0, y0 - 3.2, wd, y0 - 2); g.quadraticCurveTo(0, y0 - 0.8, -wd, y0 - 2); g.fill();
    [-0.27, -0.09, 0.09, 0.27].forEach((q) => tooth(q * wd, up(q * wd) - 0.4, 1.8 + 1.2 * gr, 3.2, 1, 0));
    [-0.6, 0.6].forEach((q) => tooth(q * wd, up(q * wd) - 0.4, 3.5 + 7 * gr, 4.2, 1, Math.sign(q) * -1.0));
    [-0.84, 0.84].forEach((q) => tooth(q * wd, up(q * wd) - 0.2, 1.4 + gr, 2.6, 1, 0)); }
  twice(o, s, body);
  if (o.hold) { const h = arms[1][2]; g.save(); g.translate(h[0], h[1]);
    if (o.hold === 'pen') { g.rotate(-0.6); g.fillStyle = '#e8d8b0'; g.fillRect(-1.5, -26, 3, 30); g.fillStyle = '#1a0a06'; blob([[-1.5, -26], [0, -32], [1.5, -26]], '#1a0a06'); }
    if (o.hold === 'book') { g.rotate(0.2); g.fillStyle = '#3a1410'; g.fillRect(-16, -4, 32, 24); g.fillStyle = '#e8dcc0'; g.fillRect(-14, -2, 13, 20); g.fillRect(1, -2, 13, 20); }
    if (o.hold === 'broom') { g.rotate(0.35); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 70); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.moveTo(-4, 66); g.lineTo(-16, 110); g.lineTo(16, 110); g.lineTo(4, 66); g.fill(); }
    if (o.hold === 'rifle') { g.rotate(-1.2); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(-30, 0); g.lineTo(70, 0); g.stroke(); g.fillStyle = C.ink; g.fillRect(-40, -3, 18, 10); }
    if (o.hold === 'lantern') { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 10); g.stroke(); g.save(); g.shadowColor = '#ffd27a'; g.shadowBlur = 30; g.fillStyle = '#ffd27a'; g.fillRect(-6, 10, 12, 16); g.restore(); g.fillStyle = C.ink; g.fillRect(-8, 8, 16, 3); g.fillRect(-8, 25, 16, 3); }
    g.restore(); }
  // shirt scraps flying off
  if (o.shred > 0 && o.shred < 1) { for (let i = 0; i < 10; i++) { const u = o.shred, a = hash(i * 7.1) * TAU, v = 40 + 60 * hash(i * 2.3), q = [mid[0] + Math.cos(a) * v * u, mid[1] - 20 + Math.sin(a) * v * u * 0.6 + 90 * u * u];
    g.save(); g.translate(q[0], q[1]); g.rotate(u * 9 * (hash(i) - 0.5)); g.globalAlpha = 1 - u; g.fillStyle = SHIRT; g.fillRect(-6, -4, 12 + 6 * hash(i * 9), 8); g.restore(); } }
  const nh = arms[1][2]; g.restore(); return [x + sh + nh[0] * s * f, y - low * s + sh * 0.5 + bob * s + nh[1] * s];
}

// a push mower; hand = [x, y] canvas point the handle reaches (from wolfman's return)
function mower(x, y, s, t, run, hand) { g.save(); g.translate(x + (run ? Math.sin(t * 40) * 0.6 : 0), y);
  const hx = hand ? (hand[0] - x) : -60 * s, hy = hand ? (hand[1] - y) : -80 * s; const dir = Math.sign(-hx) || 1;
  const draw = (col, rim) => { g.save(); g.scale(s * dir, s); blob([[-30, -6], [30, -6], [26, -26], [-24, -26]], col); g.beginPath(); g.ellipse(2, -30, 14, 9, 0, 0, TAU); g.fillStyle = col; g.fill();
    [-22, 22].forEach((wx) => { g.save(); g.translate(wx, -6); g.fillStyle = col; g.beginPath(); g.arc(0, 0, 8, 0, TAU); g.fill(); if (!rim) { g.rotate(run ? t * 14 : 0); g.strokeStyle = '#5a1a14'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.moveTo(0, -6); g.lineTo(0, 6); g.stroke(); } g.restore(); }); g.restore();
    g.strokeStyle = col; g.lineWidth = 4 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(-24 * s * dir, -22 * s); g.lineTo(hx, hy); g.stroke(); };
  g.save(); g.translate(-2, -2); draw(C.rim, true); g.restore(); draw(C.ink, false);
  if (run) for (let i = 0; i < 6; i++) { const u = ((t * 2.2 + i / 6) % 1); g.fillStyle = `rgba(60,30,20,${1 - u})`; g.fillRect((-34 - u * 30) * s * dir, (-6 - Math.sin(u * 3) * 24) * s, 3 * s, 2 * s); }
  g.restore(); }

// scenery
function ground(y, col = C.ink, seed = 1) { g.fillStyle = col; g.beginPath(); g.moveTo(XL, BAND); g.lineTo(XL, y); for (let x = XL; x <= XR + 5; x += 5) { const h = hash(x * 0.37 + seed) > 0.55 ? 3 + 6 * hash(x + seed) : 0; g.lineTo(x, y - h); g.lineTo(x + 2.5, y); } g.lineTo(XR, BAND); g.closePath(); g.fill(); }
function fence(x0, x1, y, h, col = C.ink) { g.fillStyle = col; for (let x = x0; x < x1; x += 16) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.lineTo(x + 5, y - h - 6); g.lineTo(x + 10, y - h); g.lineTo(x + 10, y); g.fill(); } g.fillRect(x0, y - h * 0.75, x1 - x0, 4); g.fillRect(x0, y - h * 0.3, x1 - x0, 4); }
function tree(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; blob([[-8, 0], [-5, -120], [5, -120], [8, 0]], C.ink); [[-1, -90, -60, -150], [1, -70, 55, -140], [-1, -115, -30, -185], [1, -110, 25, -190]].forEach(([d, y0, x1, y1]) => { g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, y0); g.quadraticCurveTo(x1 * 0.4, y0 - 20, x1, y1); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.moveTo(x1 * 0.7, y1 + 15); g.lineTo(x1 * 0.7 + d * 18, y1 - 4); g.stroke(); }); g.restore(); }
// your window, seen from inside the dark room (the camera is you); outside is whatever was drawn before
function windowPOV(t, x0 = 70, y0 = 110, x1 = 470, y1 = 650) {
  path(`M0 0 L${W} 0 L${W} ${BAND} L0 ${BAND} Z M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1} Z`, '#0c0206', { shadow: false, rule: 'evenodd' });
  g.fillStyle = 'rgba(255,220,200,0.04)'; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0 + 120, y0); g.lineTo(x0 + 170, y0); g.lineTo(x0 + 50, y1); g.fill();
  g.fillStyle = '#1e0810'; g.fillRect((x0 + x1) / 2 - 5, y0, 10, y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - 5, x1 - x0, 10); g.fillStyle = '#3a1a1a'; g.fillRect(x0 - 16, y0 - 12, x1 - x0 + 32, 12); g.fillRect(x0 - 26, y1, x1 - x0 + 52, 16);
  g.strokeStyle = 'rgba(255,90,58,0.5)'; g.lineWidth = 2; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
  path(`M0 ${y0 - 30} L${x0 + 30 + Math.sin(t * 0.9) * 6} ${y0 - 30} Q${x0 + 10 + Math.sin(t * 1.1) * 10} ${(y0 + y1) / 2} ${x0 + 40 + Math.sin(t * 1.3) * 8} ${BAND} L0 ${BAND} Z`, '#2a0a12', { shadow: false, rim: C.rim, rimW: 3, rimA: 0.4, rimX: 3 });
  path(`M${W} ${y0 - 30} L${x1 - 30 + Math.sin(t * 0.8) * 6} ${y0 - 30} Q${x1 - 10 + Math.sin(t * 1.2) * 10} ${(y0 + y1) / 2} ${x1 - 40 + Math.sin(t * 1.4) * 8} ${BAND} L${W} ${BAND} Z`, '#2a0a12', { shadow: false, rim: C.rim, rimW: 3, rimA: 0.4 });
}

// ---------------------------------------------------------------- story helpers shared by every scene.js
// clock(t): which shot we are in (one shot per voice line), its progress u, and wt(shot, word) = when that word is spoken
function clock(t) { const S = Object.fromEntries(TL.lines.map((l) => [l.shot, l.t0])), D = TL.duration, order = TL.lines.map((l) => l.shot), at = (k) => S[k] - 0.25;
  let shot = order[0]; order.forEach((k) => { if (t >= at(k)) shot = k; }); const nx = order[order.indexOf(shot) + 1], end = nx ? at(nx) : D, u = clamp((t - at(shot)) / (end - at(shot)));
  const wt = (k, word) => { const L = TL.lines.find((l) => l.shot === k), ws = L.say.split(' '), tot = ws.reduce((a, x) => a + x.length + 1, 0); let acc = 0;
    if (L.words && L.words.length === ws.length) { const j = ws.findIndex((x) => x.toLowerCase().replace(/[^a-z']/g, '').startsWith(word)); if (j >= 0) return L.words[j][1]; }
    for (const x of ws) { if (x.toLowerCase().replace(/[^a-z']/g, '').startsWith(word)) return L.t0 + (L.t1 - L.t0) * acc / tot; acc += x.length + 1; } return L.t0; };
  return { shot, u, at, wt, D, order, end, start: at(shot) }; }
function zoomAt(cx, cy, z) { g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); }
// slow dips to black at every cut (and any extra cut times), a fade in and a fade out
function dips(t, c, extra = []) { torn(); // owner 19 Nov 2026: no dips to black — the next scene appears instantly
  /* no fade-in: frame 1 is already the moving picture (owner 19 Nov 2026, hook at 0 s) */
  if (t > c.D - 0.6) { g.fillStyle = `rgba(0,0,0,${(t - c.D + 0.6) / 0.6})`; g.fillRect(0, 0, W, BAND); } }
// a bedroom wall seen from inside, with a window at (x0,y0,x1,y1); outside(…) draws the night through the glass
function room(t, wall, x0, y0, x1, y1, outside, o = {}) { g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); outside(); g.restore();
  path(`M0 0 L${W} 0 L${W} ${BAND} L0 ${BAND} Z M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1} Z`, wall, { shadow: false, rule: 'evenodd' });
  const sl = o.open || 0; g.fillStyle = '#1e0810'; g.fillRect((x0 + x1) / 2 - 4, y0, 8, y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - 4, x1 - x0, 8);
  if (o.glass) { g.fillStyle = 'rgba(200,220,255,0.06)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); }
  g.strokeStyle = C.rim; g.globalAlpha = 0.5; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.globalAlpha = 1; g.fillStyle = o.sill || '#2a1018'; g.fillRect(x0 - 14, y1, x1 - x0 + 28, 12);
  const sway = o.wind ? Math.sin(t * 2.1) * 26 * o.wind : Math.sin(t) * 4; path(`M${x0 - 40} ${y0 - 20} L${x0 + 20 + sway * 0.4} ${y0 - 20} Q${x0 + 10 + sway} ${(y0 + y1) / 2} ${x0 + 30 + sway * 1.4} ${y1 + 60} L${x0 - 40} ${y1 + 60} Z`, o.curtain || '#2a0a1a', { shadow: false, rim: C.rim, rimW: 3, rimA: 0.35, rimX: 3 });
  path(`M${x1 + 40} ${y0 - 20} L${x1 - 20 + sway * 0.4} ${y0 - 20} Q${x1 - 10 + sway} ${(y0 + y1) / 2} ${x1 - 30 + sway * 1.4} ${y1 + 60} L${x1 + 40} ${y1 + 60} Z`, o.curtain || '#2a0a1a', { shadow: false, rim: C.rim, rimW: 3, rimA: 0.35 }); }
function bed(x, y, w, col, o = {}) { path(`M${x} ${y} L${x + w} ${y} L${x + w} ${y + 60} L${x} ${y + 60} Z`, col, { rim: C.rim, rimA: 0.3 }); path(`M${x - 6} ${y - 50} L${x + 8} ${y - 50} L${x + 8} ${y + 80} L${x - 6} ${y + 80} Z`, C.ink, { shadow: false });
  path(`M${x + 14} ${y - 14} Q${x + 40} ${y - 28} ${x + 66} ${y - 14} L${x + 66} ${y} L${x + 14} ${y} Z`, '#e8dcd0', { shadow: false });
  if (o.lump) path(`M${x + 60} ${y} Q${x + w * 0.5} ${y - 40} ${x + w - 10} ${y} Z`, o.lumpCol || col, { shadow: false }); else path(`M${x + 70} ${y} Q${x + w * 0.55} ${y - 10} ${x + w - 10} ${y} Z`, o.sheet || '#3a1a2a', { shadow: false }); }
function sparks(t, x0, y0, x1, y1, col, n = 30, sp = 0.15) { g.save(); for (let i = 0; i < n; i++) { const u = (t * sp + hash(i * 3.1)) % 1; g.globalAlpha = Math.sin(u * Math.PI) * 0.6; g.fillStyle = col;
  g.fillRect(lerp(x0, x1, hash(i * 7.7)) + Math.sin(t + i) * 8, lerp(y1, y0, u), 1.6, 1.6); } g.restore(); }

// ---------------------------------------------------------------- props
// a phone held in the dark: screen(lit) draws the screen content in local coords (0..w, 0..h)
function phone(x, y, s, screen, o = {}) { const w = 150, h = 300; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.save(); g.shadowColor = o.glow || 'rgba(200,220,255,0.6)'; g.shadowBlur = 50; g.fillStyle = '#0a0a0e'; roundRect(-w / 2 - 8, -h / 2 - 12, w + 16, h + 24, 18); g.fill(); g.restore();
  g.save(); roundRect(-w / 2, -h / 2, w, h, 10); g.clip(); g.translate(-w / 2, -h / 2); g.fillStyle = '#0e1220'; g.fillRect(0, 0, w, h); screen(w, h); g.restore();
  if (o.hand !== false) { g.fillStyle = C.ink; g.beginPath(); g.ellipse(-w / 2 - 6, 60, 22, 70, -0.2, 0, TAU); g.fill(); g.beginPath(); g.ellipse(w / 2 + 4, 40, 14, 30, 0.3, 0, TAU); g.fill(); g.fillRect(-w / 2 - 30, 110, 70, 200); } g.restore(); }
function roundRect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function bubble(x, y, w, txt, col = '#2a3a5a', fg = '#ffffff', size = 12) { g.save(); g.font = `600 ${size}px Arial`; const words = txt.split(' '), lines = [['']]; let L = '';
  const out = []; words.forEach((wd) => { const tt = L ? L + ' ' + wd : wd; if (g.measureText(tt).width > w - 16) { out.push(L); L = wd; } else L = tt; }); out.push(L);
  const h = out.length * (size + 4) + 12; g.fillStyle = col; roundRect(x, y, w, h, 8); g.fill(); g.fillStyle = fg; out.forEach((l, i) => g.fillText(l, x + 8, y + 8 + size + i * (size + 4) - 2)); g.restore(); return h; }
function doorway(x, y, w, h, wood, open = 0, inside = null) { // a front door from inside or outside; open swings it away (0..1)
  g.save(); g.fillStyle = '#060204'; g.fillRect(x, y, w, h); if (inside && open > 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); inside(); g.restore(); }
  const dw = w * (1 - open * 0.85); path(`M${x} ${y} L${x + dw} ${y} L${x + dw} ${y + h} L${x} ${y + h} Z`, wood, { rim: C.rim, rimW: 3, rimA: 0.3 });
  if (open < 0.3) { g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 5; [[0.12, 0.06, 0.34, 0.36], [0.54, 0.06, 0.34, 0.36], [0.12, 0.5, 0.34, 0.44], [0.54, 0.5, 0.34, 0.44]].forEach(([a, b, c2, d]) => g.strokeRect(x + a * dw, y + b * h, c2 * dw, d * h));
    g.fillStyle = '#c8a050'; g.beginPath(); g.arc(x + dw * 0.88, y + h * 0.5, 7, 0, TAU); g.fill(); }
  g.strokeStyle = '#1a0a0a'; g.lineWidth = 10; g.strokeRect(x - 5, y - 5, w + 10, h + 5); g.restore(); }
function chainLinks(x0, y0, x1, y1, k = 10, col = '#8a8a90', broken = -1) { g.save(); g.strokeStyle = col; g.lineWidth = 3; for (let i = 0; i < k; i++) { if (i === broken) continue; const u = (i + 0.5) / k, cx = lerp(x0, x1, u), cy = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 18;
  g.beginPath(); g.ellipse(cx, cy, 8, 4.5, Math.atan2(y1 - y0, x1 - x0) + (i % 2 ? 0 : 0), 0, TAU); g.stroke(); } g.restore(); }
function stickDoll(x, y, s, t, walk = 0, hairCol = '#2a1a10') { g.save(); g.translate(x, y); g.scale(s, s); const lg = walk ? Math.sin(t * 6) * 0.5 : 0; g.strokeStyle = '#3a2412'; g.lineCap = 'round'; g.lineWidth = 3.4;
  [[-1, lg], [1, -lg]].forEach(([sd, a]) => { g.beginPath(); g.moveTo(0, -20); g.lineTo(Math.sin(a) * 20 + sd * 3, 0); g.stroke(); }); g.beginPath(); g.moveTo(0, -20); g.lineTo(0, -52); g.stroke();
  g.beginPath(); g.moveTo(-16, -42 + lg * 6); g.lineTo(0, -46); g.lineTo(16, -42 - lg * 6); g.stroke(); g.fillStyle = '#4a2c14'; g.beginPath(); g.arc(0, -60, 9, 0, TAU); g.fill();
  g.strokeStyle = hairCol; g.lineWidth = 1.1; for (let i = 0; i < 26; i++) { const a = hash(i) * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 5, -46 + Math.sin(a) * 18); g.lineTo(Math.cos(a + 2) * 7, -24 + Math.sin(a * 2) * 8); g.stroke(); } // wrapped in hair
  g.restore(); }
function grave(x, y, s, col = C.ink) { g.save(); g.translate(x, y); g.scale(s, s); path('M-20 0 L-20 -44 Q0 -64 20 -44 L20 0 Z', col, { rim: C.rim, rimW: 2, rimA: 0.35 }); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(-8, -40, 16, 3); g.fillRect(-2, -48, 4, 20); g.restore(); }
function hallMirror(x, y, w, h, inside) { g.save(); path(`M${x - 12} ${y - 12} L${x + w + 12} ${y - 12} L${x + w + 12} ${y + h + 12} L${x - 12} ${y + h + 12} Z`, '#3a2a14', { rim: '#c8a050', rimW: 3, rimA: 0.5 });
  g.beginPath(); g.rect(x, y, w, h); g.clip(); inside(); g.fillStyle = 'rgba(200,220,255,0.12)'; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + w * 0.4, y); g.lineTo(x + w * 0.6, y); g.lineTo(x + w * 0.2, y + h); g.fill(); g.restore(); }
// a jump scare after the last line: a hard cut to a face that lunges at the camera, a white flash, then it holds and shakes
function jumpScare(t, t0, face) { if (t < t0) return; const k = t - t0; g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, BAND); const z = 1.6 - 0.5 * Math.exp(-k * 6), sh = Math.exp(-k * 3) * 10;
  g.translate(Math.sin(k * 60) * sh, Math.cos(k * 47) * sh); zoomAt(270, 380, z); face(); g.restore(); if (k < 0.1) { g.fillStyle = `rgba(255,255,255,${1 - k / 0.1})`; g.fillRect(0, 0, W, BAND); } }
