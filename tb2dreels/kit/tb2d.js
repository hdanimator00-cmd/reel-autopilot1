// Thought Bubble 2D kit: "Life is a game" reels (tb2dreels/), doodle look (a comic look is kept for tests: window.LOOK = 'comic').
// A battle scene, not POV: YOU (player 1, left) face the boss (Mum, Dad, the boss... right), full bodies, with extras reacting
// behind. Fighting-game VS card as the hook, game HUD (level, wallet, quest, your hearts, the boss meter), your options in a
// thought cloud from your head, GAME OVER + RESPAWN on wrong picks, the secret option wins, LEVEL COMPLETE, next-level teaser.
// A reel calls TB2D(spec). tools/tb2d_make.py voices script.json and writes window.TIMING = {lines: [{kind, who, t0, t1, env...}], duration}.
// Every frame is a pure function of t (seeded noise, no Math.random), so render workers agree.
(function () {
  const W = 720, HH = 1280, TAU = Math.PI * 2, PI = Math.PI;
  const LOOKS = {
    doodle: { name: 'doodle', paper: '#f7f2e6', ink: '#23262d', w: 4.2, jit: 2.1, boil: 8, off: [5, 4], bgA: 0.5,
      hand: '"Ink Free","Segoe Print","Comic Sans MS",cursive', head: '"Ink Free","Segoe Print","Comic Sans MS",cursive',
      red: '#e2453c', gold: '#f2b632', green: '#3fae5a', blue: '#4f86d9', hl: 'rgba(255,212,0,0.6)', bubble: '#fffdf7', hud: '#fffdf7', muted: '#6d6f78' },
    comic: { name: 'comic', paper: '#ffe7a3', ink: '#121212', w: 6.5, jit: 0, boil: 0, off: [0, 0], bgA: 1,
      hand: '"Comic Sans MS",cursive', head: 'Impact,"Arial Black",sans-serif',
      red: '#ef2b2b', gold: '#ffc61a', green: '#22b24c', blue: '#2b78ef', hl: '#ffe02e', bubble: '#ffffff', hud: '#ffe02e', muted: '#444' },
  };
  let TH = LOOKS.doodle, NZ = null, BF = 0, PAPER = null, DOTS = null, HATCH = null, DOTBG = null, LWS = 1;

  function setLook(name) {
    TH = LOOKS[name] || LOOKS.doodle; NZ = H.makeNoise(17);
    const pat = (w, h, draw) => { const c = H.layer(w, h), g = c.getContext('2d'); draw(g); return c; };
    const tmp = H.layer(4, 4).getContext('2d');
    DOTS = tmp.createPattern(pat(11, 11, (g) => { g.fillStyle = 'rgba(0,0,0,0.42)'; g.beginPath(); g.arc(5.5, 5.5, 2.6, 0, TAU); g.fill(); }), 'repeat');
    DOTBG = tmp.createPattern(pat(16, 16, (g) => { g.fillStyle = 'rgba(0,0,0,0.07)'; g.beginPath(); g.arc(8, 8, 3.2, 0, TAU); g.fill(); }), 'repeat');
    HATCH = tmp.createPattern(pat(12, 12, (g) => { g.strokeStyle = 'rgba(35,38,45,0.45)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-2, 14); g.lineTo(14, -2); g.stroke(); }), 'repeat');
    if (TH.name === 'doodle') { // notebook paper, cached once
      PAPER = H.layer(W, HH); const g = PAPER.getContext('2d');
      H.paper(g, W, HH, TH.paper, 5, 0.035);
      g.strokeStyle = 'rgba(100,145,205,0.22)'; g.lineWidth = 2;
      for (let y = 150; y < HH; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      g.strokeStyle = 'rgba(222,96,96,0.35)'; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, HH); g.stroke();
    }
  }

  // ---------- geometry ----------
  function ell(cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 0) {
    n = n || Math.max(10, Math.round(Math.abs(a1 - a0) * (rx + ry) / 20));
    const p = [];
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    return p;
  }
  function rr(x, y, w, h, r, notch) { // rounded rect, optional speech tail: notch = {side: 't'|'b', at, half, tip: [x, y]}
    r = Math.max(1, Math.min(r, w / 2, h / 2));
    const p = [], arc = (cx, cy, a0, a1) => ell(cx, cy, r, r, a0, a1, 6).forEach((q) => p.push(q));
    arc(x + r, y + r, PI, PI * 1.5);
    if (notch && notch.side === 't') p.push([notch.at - notch.half, y], notch.tip, [notch.at + notch.half, y]);
    arc(x + w - r, y + r, PI * 1.5, TAU);
    arc(x + w - r, y + h - r, 0, PI / 2);
    if (notch && notch.side === 'b') p.push([notch.at + notch.half, y + h], notch.tip, [notch.at - notch.half, y + h]);
    arc(x + r, y + h - r, PI / 2, PI);
    return p;
  }
  function sub(pts, step = 10) {
    const o = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let j = 0; j < n; j++) o.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n]);
    }
    o.push(pts[pts.length - 1]);
    return o;
  }
  function wob(pts, k, amt = 1) { // hand-drawn wobble that "boils" 8 times a second
    if (!TH.jit) return pts;
    const a = TH.jit * amt * 2.3 * LWS, z = BF * 0.71 + 0.37 + k * 0.13;
    return sub(pts).map(([x, y]) => [x + NZ.n3(x * 0.012 + k * 1.37, y * 0.012, z) * a, y + NZ.n3(x * 0.012, y * 0.012 + k * 0.91, z + 9.1) * a]);
  }
  const mv = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
  function trace(ctx, p, closed) { ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); if (closed) ctx.closePath(); }
  // shape: fill (doodle = marker fill a little off the outline), optional shadow crescent (hatching / dots), ink outline
  function shape(ctx, pts, o = {}) {
    const k = o.k || 0, closed = o.closed !== false, base = ctx.globalAlpha * (o.alpha == null ? 1 : o.alpha);
    ctx.save();
    if (o.fill) {
      const m = (o.off == null ? 1 : o.off) * LWS, fp = TH.jit ? mv(wob(pts, k + 40, 0.8), TH.off[0] * m, TH.off[1] * m) : pts;
      ctx.beginPath(); trace(ctx, fp, true); ctx.fillStyle = o.fill; ctx.globalAlpha = base * (TH.jit ? (o.fa == null ? 0.93 : o.fa) : 1); ctx.fill();
      if (o.shade) {
        const [dx, dy] = o.shadeOff || [-18, -12];
        ctx.save(); ctx.beginPath(); trace(ctx, pts, true); ctx.clip();
        ctx.beginPath(); ctx.rect(-3000, -3000, 6000, 6000); trace(ctx, mv(pts, dx, dy), true);
        ctx.fillStyle = TH.jit ? HATCH : DOTS; ctx.globalAlpha = base * (TH.jit ? 0.5 : 0.75); ctx.fill('evenodd'); ctx.restore();
      }
    }
    if (o.stroke !== false) {
      ctx.beginPath(); trace(ctx, wob(pts, k, 1), closed);
      ctx.strokeStyle = o.stroke || TH.ink; ctx.lineWidth = (o.w == null ? 1 : o.w) * TH.w * LWS; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.globalAlpha = base; ctx.stroke();
    }
    ctx.restore();
  }
  const line = (ctx, pts, o = {}) => shape(ctx, pts, Object.assign({ closed: false }, o));
  function limb(ctx, pts, width, color, k) {
    const sp = TH.jit ? wob(pts, k, 0.5) : pts;
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); trace(ctx, sp, false); ctx.strokeStyle = TH.ink; ctx.lineWidth = width + TH.w * 2 * LWS; ctx.stroke();
    ctx.beginPath(); trace(ctx, sp, false); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    ctx.restore();
  }

  // ---------- text ----------
  const DEV = '"Yatra One","Nirmala UI","Noto Sans Devanagari",sans-serif';
  const fnt = (size, head, f) => f === 'dev' ? size + 'px ' + DEV : (head && TH.name === 'comic' ? '' : 'bold ') + size + 'px ' + (head ? TH.head : TH.hand);
  const up = (s) => (TH.name === 'comic' ? String(s).toUpperCase() : String(s));
  function wrap(ctx, s, maxW) {
    const out = [];
    String(s).split('\n').forEach((para) => {
      let cur = '';
      para.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; });
      out.push(cur);
    });
    return out;
  }
  function measure(ctx, s, size, maxW, head, f) { ctx.save(); ctx.font = fnt(size, head, f); const ls = wrap(ctx, up(s), maxW); const w = Math.max(...ls.map((l) => ctx.measureText(l).width)); ctx.restore(); return { lines: ls, w, h: ls.length * size * 1.15 }; }
  const fit = (ctx, s, size, maxW, head, f) => Math.min(size, Math.floor(size * maxW / Math.max(1, measure(ctx, s, size, 4000, head, f).w)));
  function text(ctx, s, x, y, size, o = {}) {
    ctx.save(); ctx.font = fnt(size, o.head, o.font); ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
    const ls = o.maxW ? wrap(ctx, up(s), o.maxW) : up(s).split('\n'), lh = size * 1.15, y0 = y - (ls.length - 1) * lh / 2;
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ls.forEach((ln, i) => {
      const yy = y0 + i * lh;
      if (o.outline) { ctx.lineWidth = o.outline; ctx.strokeStyle = o.oc || TH.ink; ctx.lineJoin = 'round'; ctx.strokeText(ln, x, yy); }
      ctx.fillStyle = o.color || TH.ink; ctx.fillText(ln, x, yy);
    });
    ctx.restore();
  }

  // ---------- bubbles and game shapes ----------
  function speech(ctx, s, a, tip, p, o = {}) { // anchor = {cx, top} or {cx, bottom}; p = pop-in 0..1
    const size = o.size || 40, pad = 26, maxW = o.maxW || 560, m = measure(ctx, s, size, maxW, false, o.font);
    const w = Math.max(m.w + pad * 2, o.minW || 0), h = m.h + pad * 1.6, cx = H.clamp(a.cx, w / 2 + 14, W - w / 2 - 14), x = cx - w / 2;
    const y = a.top != null ? a.top : a.bottom - h;
    const side = tip[1] > y + h ? 'b' : 't', at = H.clamp(tip[0], x + 44, x + w - 44);
    const pts = rr(x, y, w, h, 30, { side, at, half: 20, tip });
    ctx.save();
    const sc = 0.55 + 0.45 * H.ease.back(H.clamp(p)), cy = y + h / 2;
    ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); ctx.globalAlpha *= H.clamp(p * 3);
    shape(ctx, pts, { fill: o.fill || TH.bubble, k: o.k || 60, off: 0.5, w: 1 });
    if (o.label) {
      const lw = measure(ctx, o.label, 22, 4000, true).w + 28;
      shape(ctx, rr(x + 18, y - 20, lw, 38, 14), { fill: o.labelFill || TH.ink, k: 61, off: 0, w: 0.6 });
      text(ctx, o.label, x + 18 + lw / 2, y - 1, 22, { head: true, color: '#fff' });
    }
    text(ctx, s, cx, cy, size, { maxW, color: o.color, font: o.font });
    ctx.restore();
  }
  function cloudPts(cx, cy, rx, ry, bumps, bh) {
    const p = [];
    for (let i = 0; i < bumps; i++) for (let j = 0; j <= 8; j++) {
      const u = j / 8, a = (i + u) / bumps * TAU, nx = Math.cos(a), ny = Math.sin(a), b = bh * Math.sin(PI * u);
      p.push([cx + nx * (rx + b), cy + ny * (ry + b)]);
    }
    return p;
  }
  function cloud(ctx, cx, cy, rx, ry, tip, p, k = 70) { // thought cloud with a trail of puffs to tip (the thinker's head)
    const sc = 0.5 + 0.5 * H.ease.back(H.clamp(p));
    ctx.save(); ctx.translate(tip[0], tip[1]); ctx.scale(sc, sc); ctx.translate(-tip[0], -tip[1]); ctx.globalAlpha *= H.clamp(p * 3);
    const edge = [cx + (tip[0] - cx) * 0.5, tip[1] < cy ? cy - ry : cy + ry];
    for (let i = 3; i >= 1; i--) {
      const u = i / 4, x = H.lerp(edge[0], tip[0], u), y = H.lerp(edge[1], tip[1], u), r = 22 - i * 4.5;
      shape(ctx, ell(x, y, r, r * 0.85), { fill: TH.bubble, k: k + i, off: 0.4, w: 0.8 });
    }
    shape(ctx, cloudPts(cx, cy, rx, ry, 14, 16), { fill: TH.bubble, k, off: 0.5, w: 1 });
    ctx.restore();
  }
  function heart(cx, cy, s) { const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; p.push([cx + 16 * Math.pow(Math.sin(a), 3) * s, cy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s]); } return p; }
  function burst(cx, cy, r0, r1, n, seed, ys = 0.8) { const r = H.rng(seed), p = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, rad = i % 2 ? r0 * (0.85 + r() * 0.2) : r1 * (0.85 + r() * 0.3); p.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * ys]); } p.push(p[0]); return p; }
  function star(cx, cy, r0, r1) { const p = []; for (let i = 0; i <= 10; i++) { const a = -PI / 2 + i / 10 * TAU, r = i % 2 ? r0 : r1; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
  function flame(ctx, x, y, s, t, k) { // a flickering teardrop flame (diya, fire)
    const f = 1 + 0.12 * Math.sin(t * 17 + k) + 0.06 * Math.sin(t * 29 + k * 2), lean = Math.sin(t * 7 + k) * 4 * s;
    const p = (h, w) => [[x - w * s, y], [x - w * 0.7 * s, y - h * 0.45 * s * f], [x + lean, y - h * s * f], [x + w * 0.7 * s, y - h * 0.45 * s * f], [x + w * s, y], [x, y + w * 0.6 * s]];
    shape(ctx, p(46, 16), { fill: '#f08a2c', k, w: 0.6, off: 0 }); shape(ctx, p(28, 9), { fill: '#ffe36b', stroke: false, k: k + 1, off: 0 });
  }
  function note(ctx, x, y, rot, k) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); shape(ctx, rr(-36, -20, 72, 40, 5), { fill: '#b8c7a6', k, w: 0.7, off: 0.3 }); text(ctx, '₹500', 0, 1, 17, { head: true }); ctx.restore(); }

  // ---------- characters: full body, turned toward each other ----------
  // look: {skin, hair: bun|long|short|spiky|bald|curly, hairColor, outfit: saree|kurta|shirt|tee|suit, top, pants, shoes, trim, pallu,
  //        bindi, earrings, glasses, stache, blush, print}
  // st: {x, y (head centre), s, turn (-1 faces left, 1 faces right), mood, mouth 0..1, blink, arms: [left, right], prop, tilt, squash}
  const R = 104, FEET = R + 690;
  const POSE = {
    down: (sx) => [[sx * 150, R + 92], [sx * 182, R + 290], [sx * 172, R + 450]],
    hip: (sx) => [[sx * 150, R + 92], [sx * 236, R + 240], [sx * 160, R + 340]],
    hold: (sx) => [[sx * 150, R + 92], [sx * 226, R + 236], [sx * 216, R + 46]],
    wag: (sx) => [[sx * 150, R + 92], [sx * 228, R + 226], [sx * 222, R + 20]],
    give: (sx) => [[sx * 150, R + 92], [sx * 156, R + 300], [sx * 70, R + 318]],
    offer: (sx) => [[sx * 150, R + 92], [sx * 236, R + 230], [sx * 318, R + 196]],
    clasp: (sx) => [[sx * 150, R + 92], [sx * 128, R + 282], [sx * 30, R + 246]],
    cross: (sx) => [[sx * 150, R + 92], [sx * 132, R + 278], [-sx * 92, R + 244]],
    up: (sx) => [[sx * 150, R + 92], [sx * 250, R + 40], [sx * 262, -R * 0.75]],
    shrug: (sx) => [[sx * 150, R + 92], [sx * 250, R + 200], [sx * 280, R + 90]],
    scrub: (sx) => [[sx * 150, R + 92], [sx * 128, R + 270], [sx * 44, R + 236]],
    face: (sx) => [[sx * 150, R + 92], [sx * 150, R + 220], [sx * 52, R * 0.1]],
    sneak: (sx) => [[sx * 150, R + 92], [sx * 222, R + 176], [sx * 168, R + 58]],
    point: (sx) => [[sx * 150, R + 92], [sx * 250, R + 150], [sx * 342, R + 112]],
    guard: (sx) => [[sx * 150, R + 92], [sx * 196, R + 236], [sx * 84, R + 70]],
    chin: (sx) => [[sx * 150, R + 92], [sx * 156, R + 250], [sx * 36, R + 96]],
  };
  const PROP_POSES = ['hold', 'give', 'up', 'offer', 'wag', 'point'];
  function prop(ctx, name, x, y, sx, t) {
    if (!name) return;
    if (name === 'ladle') { limb(ctx, [[x, y + 40], [x + sx * 8, y - 150]], 12, '#c3ccd5', 90); shape(ctx, ell(x + sx * 12, y - 176, 38, 26), { fill: '#c3ccd5', k: 91, shade: true, shadeOff: [-8, -8] }); }
    if (name === 'chappal') { ctx.save(); ctx.translate(x, y - 70); ctx.rotate(sx * 0.25 + Math.sin(t * 12) * 0.08); shape(ctx, rr(-30, -75, 60, 150, 28), { fill: '#3d7be0', k: 92 }); line(ctx, [[-22, -10], [0, -48], [22, -10]], { stroke: '#fff', w: 1.4, k: 93 }); ctx.restore(); }
    if (name === 'money') [-0.35, -0.12, 0.12].forEach((a, i) => { ctx.save(); ctx.translate(x, y - 20); ctx.rotate(a * sx); shape(ctx, rr(-20, -110, 72, 130, 8), { fill: '#b8c7a6', k: 94 + i }); text(ctx, '₹500', 16, -50, 20, { head: true }); ctx.restore(); });
    if (name === 'phone') shape(ctx, rr(x - 26, y - 110, 56, 104, 12), { fill: '#2c3440', k: 97 });
    if (name === 'chips') { shape(ctx, rr(x - 40, y - 120, 80, 120, 10), { fill: '#f2b632', k: 98 }); text(ctx, 'CHIPS', x, y - 60, 20, { head: true, color: TH.red }); }
    if (name === 'cup') shape(ctx, rr(x - 26, y - 62, 52, 54, 10), { fill: '#f3e3c3', k: 98 });
    if (name === 'file') shape(ctx, rr(x - 60, y - 120, 110, 140, 6), { fill: '#f1c94b', k: 99 });
    if (name === 'jalebi') { shape(ctx, rr(x - 56, y - 90, 112, 80, 10), { fill: '#fff3d6', k: 105 }); for (let i = 0; i < 3; i++) line(ctx, ell(x - 30 + i * 30, y - 52, 12, 10, 0, TAU * 1.6, 20).map(([a, b], j) => [x - 30 + i * 30 + (a - x + 30 - i * 30) * (0.3 + j / 30), y - 52 + (b - y + 52) * (0.3 + j / 30)]), { stroke: '#f08a2c', w: 1.4, k: 106 + i }); }
    if (name === 'report') { ctx.save(); ctx.translate(x, y - 70); ctx.rotate(sx * 0.12); shape(ctx, rr(-52, -70, 104, 140, 6), { fill: '#fff', k: 107 }); text(ctx, 'REPORT', 0, -44, 18, { head: true, color: TH.blue }); text(ctx, '61%', 0, 8, 40, { head: true, color: TH.red }); ctx.restore(); }
    if (name === 'samosa') shape(ctx, [[x - 40, y - 10], [x + 40, y - 10], [x, y - 80]], { fill: '#e8b04a', k: 108, shade: true, shadeOff: [-8, -6] });
    if (name === 'trimmer') { ctx.save(); ctx.translate(x + Math.sin(t * 60) * 2, y - 60); shape(ctx, rr(-18, -70, 36, 110, 12), { fill: '#3a3f47', k: 109 }); shape(ctx, rr(-22, -84, 44, 18, 4), { fill: '#c3ccd5', k: 110 }); [-1, 1].forEach((d) => line(ctx, [[d * 34, -90], [d * 48, -104]], { w: 0.8, k: 111 + d })); ctx.restore(); }
    if (name === 'bag') { shape(ctx, rr(x - 50, y - 110, 100, 116, 8), { fill: '#f6d27a', k: 114 }); line(ctx, ell(x, y - 110, 26, 26, PI, TAU), { w: 1, k: 115 }); text(ctx, '👕', x, y - 50, 40); }
    if (name === 'laddoo') { shape(ctx, rr(x - 60, y - 70, 120, 64, 10), { fill: '#e2453c', k: 116 }); [-30, 0, 30].forEach((d, i) => shape(ctx, ell(x + d, y - 74, 15, 15), { fill: '#f2b632', k: 117 + i, w: 0.6, off: 0 })); }
    if (name === 'tupper') { shape(ctx, rr(x - 58, y - 84, 116, 74, 12), { fill: '#7cc4ff', k: 120, fa: 0.85 }); shape(ctx, rr(x - 64, y - 96, 128, 20, 8), { fill: '#4f86d9', k: 121 }); }
    if (name === 'ball') shape(ctx, ell(x, y - 34, 26, 26), { fill: '#e2453c', k: 122, shade: true, shadeOff: [-6, -6] });
    if (name === 'jacket') { shape(ctx, [[x - 60, y - 140], [x + 60, y - 140], [x + 70, y + 30], [x - 70, y + 30]], { fill: '#7a5c3e', k: 123 }); line(ctx, [[x, y - 140], [x, y + 30]], { w: 0.8, k: 124 }); }
    if (name === 'veggies') { shape(ctx, rr(x - 56, y - 100, 112, 110, 10), { fill: '#f3e3c3', k: 125 }); [[-24, -100, '#e2453c'], [10, -108, '#e2453c'], [30, -96, '#3fae5a']].forEach(([dx, dy, c], i) => shape(ctx, ell(x + dx, y + dy, 18, 16), { fill: c, k: 126 + i, w: 0.6, off: 0 })); }
    if (name === 'gada') { limb(ctx, [[x, y + 50], [x + sx * 10, y - 120]], 14, '#b8862e', 140); shape(ctx, ell(x + sx * 14, y - 170, 52, 58), { fill: TH.gold, k: 141, shade: true, shadeOff: [-12, -10] }); [-1, 0, 1].forEach((j) => line(ctx, ell(x + sx * 14 + j * 18, y - 170, 8, 52, -PI / 2, PI / 2), { w: 0.6, k: 142 + j })); shape(ctx, ell(x + sx * 14, y - 232, 12, 14), { fill: TH.gold, k: 145 }); }
    if (name === 'book') { ctx.save(); ctx.translate(x, y - 30); ctx.rotate(-sx * 0.15); shape(ctx, rr(-62, -78, 124, 112, 8), { fill: '#c0392b', k: 146 }); shape(ctx, rr(-52, -68, 104, 92, 6), { fill: '#e2453c', k: 147, w: 0.5 }); text(ctx, 'हनुमान', 0, -40, 22, { color: TH.gold, font: 'dev' }); text(ctx, 'चालीसा', 0, -8, 22, { color: TH.gold, font: 'dev' }); ctx.restore(); }
    if (name === 'ring') { shape(ctx, ell(x, y - 34, 16, 16), { stroke: TH.gold, w: 2.2, k: 148 }); shape(ctx, ell(x, y - 50, 7, 7), { fill: '#7cc4ff', k: 149, w: 0.6, off: 0 }); }
    if (name === 'tickets') [-0.2, 0.15].forEach((a, i) => { ctx.save(); ctx.translate(x, y - 40); ctx.rotate(a); shape(ctx, rr(-50, -24, 100, 48, 6), { fill: '#f2b632', k: 130 + i }); text(ctx, '🎬', -26, 0, 24); text(ctx, 'ADMIT 1', 14, 0, 14, { head: true }); ctx.restore(); });
    if (name === 'scissors') { line(ctx, [[x - 18, y - 120], [x + 10, y - 20]], { w: 1.6, k: 100 }); line(ctx, [[x + 18, y - 120], [x - 10, y - 20]], { w: 1.6, k: 101 }); }
  }
  function arms(ctx, c, st, t) {
    const sleeve = c.sleeve || c.top || '#4f86d9', skin = c.skin || '#c98b62';
    const pose = st.arms || ['down', 'down'], prev = st.armsPrev || pose, u = H.ease.out(H.clamp(st.armT == null ? 1 : st.armT));
    const order = pose[0] === 'cross' ? [1, 0] : [0, 1];
    const propArm = st.prop ? [1, 0].find((i) => PROP_POSES.includes(pose[i])) : undefined;
    order.forEach((i) => {
      const sx = i === 0 ? -1 : 1, a = (POSE[pose[i]] || POSE.down)(sx), b = (POSE[prev[i]] || POSE.down)(sx);
      const pts = a.map((q, j) => [H.lerp(b[j][0], q[0], u), H.lerp(b[j][1], q[1], u)]);
      if (pose[i] === 'scrub') { const w = Math.sin(t * 13 + i) * 22; pts[2] = [pts[2][0] + w * (i ? 1 : -1) * 0.5, pts[2][1] + Math.cos(t * 13 + i) * 12]; }
      if (pose[i] === 'up') { pts[2] = [pts[2][0] + Math.sin(t * 10 + i * 2) * 14, pts[2][1]]; }
      const [hx, hy] = pts[2];
      if (i === propArm) prop(ctx, st.prop, hx, hy, sx, t);
      limb(ctx, pts, 54, sleeve, 80 + i);
      if (pose[i] === 'wag') { const ang = Math.sin(t * 13) * 0.35; line(ctx, [[hx, hy], [hx + Math.sin(ang) * 46, hy - Math.cos(ang) * 46]], { w: 4.2, stroke: skin, k: 84 + i }); }
      shape(ctx, ell(hx, hy, 27, 25), { fill: skin, k: 86 + i, off: 0.4, w: 0.9 });
    });
    if (pose[0] === 'scrub' && st.prop === 'plate') { // a plate between both hands, a sponge going round
      const cx = st.turn * 20, cy = R + 236;
      shape(ctx, ell(cx, cy, 78, 30), { fill: '#ffffff', k: 102, w: 0.9 }); shape(ctx, ell(cx, cy, 46, 16), { fill: '#e8f3ff', k: 103, w: 0.5, off: 0 });
      shape(ctx, rr(cx - 22 + Math.sin(t * 13) * 26, cy - 20 + Math.cos(t * 13) * 6, 44, 26, 8), { fill: '#f2d14b', k: 104, w: 0.7, off: 0 });
    }
  }
  function body(ctx, c, st) {
    const top = c.top || '#4f86d9', skin = c.skin || '#c98b62', o = c.outfit || 'tee';
    if (o === 'saree') {
      [-1, 1].forEach((sx) => shape(ctx, ell(sx * 46, FEET - 14, 44, 18), { fill: c.shoes || '#8a5a3c', k: 20 + sx, off: 0.4 }));
      shape(ctx, [[-150, R + 300], [150, R + 300], [205, FEET - 22], [-205, FEET - 22]], { fill: c.skirt || top, k: 22, shade: true, shadeOff: [-26, -6] });
      line(ctx, [[-205, FEET - 40], [205, FEET - 40]], { stroke: c.trim || TH.gold, w: 1.6, k: 23 });
      [[-60, 1], [10, 2], [80, 3]].forEach(([x, i]) => line(ctx, [[x * 0.6, R + 340], [x, FEET - 50]], { w: 0.6, k: 23 + i, alpha: 0.6 }));
    } else if (o === 'frock') {
      [-1, 1].forEach((sx) => { limb(ctx, [[sx * 50, R + 480], [sx * 54, FEET - 40]], 52, skin, 24 + sx); shape(ctx, ell(sx * 66, FEET - 22, 50, 22), { fill: c.shoes || '#e2453c', k: 27 + sx, off: 0.3 }); });
      shape(ctx, [[-150, R + 250], [150, R + 250], [230, R + 520], [-230, R + 520]], { fill: c.skirt || top, k: 22, shade: true, shadeOff: [-26, -6] });
      line(ctx, [[-226, R + 500], [226, R + 500]], { stroke: c.trim || '#fff', w: 1.4, k: 23 });
    } else if (o === 'dhoti') {
      [-1, 1].forEach((sx) => { limb(ctx, [[sx * 70, R + 330], [sx * 84, FEET - 40]], 120, c.pants || '#e2453c', 24 + sx); shape(ctx, ell(sx * 90, FEET - 20, 54, 22), { fill: skin, k: 27 + sx, off: 0.3 }); });
    } else {
      [-1, 1].forEach((sx) => { limb(ctx, [[sx * 66, R + 330], [sx * 72, FEET - 40]], 88, c.pants || '#3b4a6b', 24 + sx); shape(ctx, ell(sx * 86, FEET - 22, 62, 26), { fill: c.shoes || '#2c3440', k: 27 + sx, off: 0.3 }); });
    }
    shape(ctx, rr(-30, R - 34, 60, 90, 12), { fill: skin, k: 5, off: 0 });
    shape(ctx, rr(-170, R + 36, 340, o === 'saree' ? 300 : (o === 'kurta' ? 520 : o === 'frock' ? 240 : 340), 80), { fill: o === 'dhoti' ? skin : top, k: 6, shade: true, shadeOff: [-26, -10] });
    if (o === 'dhoti') { // bare chest, a sash, a gold necklace and a red waist cloth
      shape(ctx, rr(-176, R + 300, 352, 80, 30), { fill: c.pants || '#e2453c', k: 7 });
      shape(ctx, [[-150, R + 60], [-110, R + 40], [160, R + 320], [120, R + 340]], { fill: top, k: 8 });
      line(ctx, ell(0, R + 40, 70, 70, 0.15 * PI, 0.85 * PI), { stroke: TH.gold, w: 2, k: 9 });
    }
    const trim = c.trim || TH.gold;
    if (o === 'saree') {
      shape(ctx, ell(0, R + 44, 64, 46, 0, PI), { fill: skin, k: 110, off: 0, w: 0.8 });
      shape(ctx, [[-150, R + 70], [-70, R + 46], [170, R + 300], [205, FEET - 120], [140, FEET - 140]], { fill: c.pallu || trim, k: 111, fa: 0.9 });
      line(ctx, [[-70, R + 46], [170, R + 300]], { stroke: trim, w: 1.6, k: 112 });
    } else if (o === 'kurta') {
      line(ctx, [[0, R + 44], [0, R + 240]], { w: 0.9, k: 113 }); [100, 150, 200].forEach((y, i) => shape(ctx, ell(0, R + y, 6, 6), { fill: trim, k: 114 + i, off: 0, w: 0.5 }));
      shape(ctx, ell(0, R + 40, 46, 22, 0, PI), { fill: skin, k: 117, off: 0, w: 0.8 });
    } else if (o === 'shirt' || o === 'suit') {
      if (o === 'suit') { shape(ctx, [[-60, R + 40], [0, R + 210], [60, R + 40]], { fill: c.inner || '#fff', k: 118 }); shape(ctx, [[-10, R + 60], [10, R + 60], [18, R + 200], [0, R + 226], [-18, R + 200]], { fill: c.tie || TH.red, k: 119 }); }
      shape(ctx, [[-56, R + 36], [-8, R + 70], [-38, R + 104]], { fill: c.collar || '#fff', k: 120 }); shape(ctx, [[56, R + 36], [8, R + 70], [38, R + 104]], { fill: c.collar || '#fff', k: 121 });
      if (o === 'shirt') line(ctx, [[0, R + 70], [0, R + 370]], { w: 0.8, k: 122 });
    } else if (o !== 'dhoti') {
      shape(ctx, ell(0, R + 40, 52, 30, 0, PI), { fill: skin, k: 124, off: 0, w: 0.8 });
      if (c.print) text(ctx, c.print, 0, R + 210, 64);
    }
  }
  function hairFront(ctx, c, fx) {
    const hc = c.hairColor || '#2a1e18', h = c.hair || 'short';
    if (h === 'bun' || h === 'long') {
      const p = ell(0, 0, R + 9, R * 1.05 + 10, PI * 0.93, PI * 2.07);
      [[R + 3, 26], [R * 0.8, -R * 0.26], [R * 0.44 + fx, -R * 0.62], [8 + fx, -R * 0.76], [fx, -R * 0.64], [-8 + fx, -R * 0.76], [-R * 0.44 + fx, -R * 0.62], [-R * 0.8, -R * 0.26], [-R - 3, 26]].forEach((q) => p.push(q));
      shape(ctx, p, { fill: hc, k: 130, shade: true, shadeOff: [-10, -8] });
    } else if (h === 'short' || h === 'spiky' || h === 'curly') {
      let p = h === 'curly' ? cloudPts(0, -R * 0.42, R * 0.98, R * 0.62, 11, 12).filter((q) => q[1] < -R * 0.12) : ell(0, 0, R + 7, R * 1.05 + 10, PI * 1.04, PI * 1.96);
      if (h === 'spiky') { const s = []; p.forEach((q, i) => { s.push(q); if (i % 4 === 2 && i < p.length - 2) s.push([q[0] * 1.1, q[1] * 1.16 - 10]); }); p = s; }
      if (h === 'curly') p.push([R * 0.9, -R * 0.2], [-R * 0.9, -R * 0.2]);
      else [[R * 0.96, -R * 0.16], [R * 0.62 + fx, -R * 0.48], [R * 0.2 + fx, -R * 0.54], [-R * 0.18 + fx, -R * 0.7], [-R * 0.62 + fx, -R * 0.52], [-R * 0.96, -R * 0.16]].forEach((q) => p.push(q));
      shape(ctx, p, { fill: hc, k: 131, shade: true, shadeOff: [-10, -8] });
    } else if (h === 'mukut') { // a gold crown with a red stone (Hanuman ji)
      shape(ctx, ell(0, 0, R + 7, R * 1.05 + 8, PI * 1.04, PI * 1.96).concat([[R * 0.9, -R * 0.3], [-R * 0.9, -R * 0.3]]), { fill: hc, k: 136 });
      const cr = [[-R * 0.86, -R * 0.42], [-R * 0.8, -R * 1.2], [-R * 0.4, -R * 0.95], [0, -R * 1.55], [R * 0.4, -R * 0.95], [R * 0.8, -R * 1.2], [R * 0.86, -R * 0.42]];
      shape(ctx, cr, { fill: TH.gold, k: 137, shade: true, shadeOff: [-8, -6] }); line(ctx, [[-R * 0.86, -R * 0.56], [R * 0.86, -R * 0.56]], { w: 1, k: 138 });
      shape(ctx, ell(0, -R * 0.82, 14, 16), { fill: TH.red, k: 139, off: 0, w: 0.6 });
    } else if (h === 'bald') {
      [-1, 1].forEach((sx) => shape(ctx, ell(sx * (R - 8), -16, 16, 32), { fill: hc, k: 132 + sx }));
      line(ctx, ell(-28, -R * 0.66, 30, 14, PI * 1.1, PI * 1.6), { stroke: '#fff', w: 1.2, k: 135, alpha: 0.7 });
    }
  }
  const BROWS = { neutral: [[0, 0], [0, 0]], happy: [[-4, 2], [-4, 2]], angry: [[13, -6], [13, -6]], suspicious: [[-15, -9], [8, 0]],
    smug: [[-3, -8], [-3, -8]], shock: [[-17, -12], [-17, -12]], sad: [[-11, 6], [-11, 6]], proud: [[-7, -2], [-7, -2]], joy: [[-7, -2], [-7, -2]],
    laugh: [[-6, -2], [-6, -2]], bored: [[2, 2], [2, 2]], dizzy: [[-10, 4], [-10, 4]], nervous: [[-12, 4], [-12, 4]], confident: [[4, -6], [4, -6]] };
  const LIDS = { suspicious: [0.5, 0.12], smug: [0.45, 0.45], angry: [0.28, 0.28], bored: [0.55, 0.55], confident: [0.3, 0.3] };
  function face(ctx, c, st, t) {
    const m = st.mood || 'neutral', bl = st.blink || 0, turn = st.turn || 0, fx = turn * 16, skin = c.skin || '#c98b62';
    let open = st.mouth || 0;
    if (m === 'laugh') open = Math.max(open, 0.45 + 0.35 * Math.abs(Math.sin(t * 16)));
    const lk = st.look || [turn * 0.7, 0], EX = 38, EY = -8, joy = (m === 'joy' || m === 'proud' || m === 'laugh');
    if (c.muzzle) shape(ctx, ell(fx, 46, 64, 44), { fill: c.muzzle, k: 139, off: 0.3, w: 0.8 });
    [-1, 1].forEach((sx, i) => {
      const x = sx * EX + fx;
      if (m === 'dizzy') { const a = t * 9 * sx; line(ctx, ell(x, EY, 14, 14, a, a + TAU * 1.6, 30).map(([px, py], j) => [x + (px - x) * (0.3 + j / 50), EY + (py - EY) * (0.3 + j / 50)]), { w: 0.8, k: 140 + i }); }
      else if (joy) line(ctx, ell(x, EY + 10, 17, 15, PI * 1.12, PI * 1.88), { w: 1.1, k: 140 + i });
      else {
        const ry = 22 * (1 - 0.92 * bl), eye = ell(x, EY, 18, Math.max(1.5, ry));
        shape(ctx, eye, { fill: '#fff', k: 140 + i, off: 0, w: 0.65 });
        const pr = m === 'shock' ? 5.5 : 9;
        if (bl < 0.6) { shape(ctx, ell(x + lk[0] * 6, EY + 3 + lk[1] * 5, pr, pr * 1.1), { fill: TH.ink, stroke: false, k: 142 + i, off: 0 }); if (TH.name === 'comic') shape(ctx, ell(x + lk[0] * 6 + 3, EY - 1, 2.6, 2.6), { fill: '#fff', stroke: false, off: 0 }); }
        const L = Math.max((LIDS[m] || [0, 0])[i], bl);
        if (L > 0.03 && bl < 0.6) {
          ctx.save(); ctx.beginPath(); trace(ctx, eye, true); ctx.clip(); ctx.fillStyle = skin; ctx.fillRect(x - 24, EY - 26, 48, 4 + 44 * L); ctx.restore();
          line(ctx, [[x - 19, EY - 22 + 44 * L], [x + 19, EY - 22 + 44 * L]], { w: 0.8, k: 144 + i });
        }
      }
      const b = (BROWS[m] || BROWS.neutral)[i], inner = [x - sx * 18, EY - 36 + b[0]], outer = [x + sx * 20, EY - 36 + b[1]];
      line(ctx, [outer, [(inner[0] + outer[0]) / 2, Math.min(inner[1], outer[1]) - 3], inner], { w: 1.35, k: 146 + i, stroke: c.browColor || TH.ink });
    });
    if (c.glasses) { [-1, 1].forEach((sx) => line(ctx, ell(sx * 38 + fx, -8, 28, 26), { w: 0.75, k: 150 + sx })); line(ctx, [[-10 + fx, -10], [10 + fx, -10]], { w: 0.75, k: 152 }); }
    const nd = turn || 1;
    line(ctx, [[fx - 2 * nd, 6], [fx + 12 * nd, 26], [fx - 4 * nd, 30]], { w: 0.8, k: 153 });
    if (c.blush || joy || m === 'happy') [-1, 1].forEach((sx) => shape(ctx, ell(sx * 60 + fx, 30, 17, 9), { fill: '#f08a9a', stroke: false, alpha: 0.45, k: 154 + sx, off: 0 }));
    if (m === 'nervous') shape(ctx, ell(-turn * 70, -40 + ((t * 0.8) % 1) * 30, 7, 11), { fill: '#7cc4ff', k: 172, off: 0, w: 0.5 });
    if (c.bindi) shape(ctx, ell(fx, -52, 6, 6), { fill: TH.red, k: 156, off: 0, w: 0.4 });
    if (c.stache) [-1, 1].forEach((sx) => shape(ctx, ell(sx * 17 + fx, 41, 21, 8), { fill: c.hairColor || '#2a1e18', k: 157 + sx, off: 0, w: 0.6 }));
    const MY = 56;
    if (open > 0.07) {
      const w = 22 + 16 * open + (m === 'angry' || m === 'shock' ? 6 : 0), h = 10 + 34 * open, mouth = ell(fx, MY + h * 0.18, w, h / 2 + 3);
      shape(ctx, mouth, { fill: '#6e2632', k: 160, off: 0, w: 0.75 });
      ctx.save(); ctx.beginPath(); trace(ctx, mouth, true); ctx.clip(); ctx.fillStyle = '#e46e7c'; ctx.beginPath(); ctx.ellipse(fx, MY + h * 0.18 + h * 0.42, w * 0.62, h * 0.3, 0, 0, TAU); ctx.fill(); ctx.restore();
    } else if (m === 'happy' || joy || m === 'confident') shape(ctx, ell(fx, MY - 8, 34, 26, 0, PI), { fill: '#6e2632', k: 161, off: 0, w: 0.8 });
    else if (m === 'angry' || m === 'sad' || m === 'nervous') line(ctx, ell(fx, MY + 18, 24, 15, PI * 1.18, PI * 1.82), { w: 1.1, k: 163 });
    else if (m === 'suspicious' || m === 'bored') line(ctx, [[fx - 22, MY + 4], [fx + 20, MY - 3]], { w: 1.1, k: 164 });
    else if (m === 'smug') line(ctx, ell(fx + 12 * nd, MY - 12, 26, 14, PI * 0.08, PI * 0.72), { w: 1.1, k: 165 });
    else if (m === 'shock') shape(ctx, ell(fx, MY + 6, 12, 16), { fill: '#6e2632', k: 166, off: 0, w: 0.8 });
    else if (m === 'dizzy') line(ctx, [[fx - 24, MY], [fx - 12, MY - 6], [fx, MY], [fx + 12, MY - 6], [fx + 24, MY]], { w: 1.1, k: 167 });
    else line(ctx, ell(fx, MY - 14, 22, 14, PI * 0.2, PI * 0.8), { w: 1.1, k: 167 });
    if (m === 'proud') [-1, 1].forEach((sx) => { const f = (t * 1.3 + (sx > 0 ? 0.5 : 0)) % 1; shape(ctx, ell(sx * 46 + fx, EY + 26 + f * 40, 6, 9), { fill: '#7cc4ff', k: 168 + sx, off: 0, w: 0.5, alpha: 1 - f }); });
    if (m === 'angry') [-1, 1].forEach((sx) => line(ctx, [[sx * 70, -R * 0.95], [sx * 84, -R * 1.18]], { w: 1, k: 170 + sx, stroke: TH.red }));
    if (m === 'dizzy') for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; shape(ctx, star(Math.cos(a) * 90, -R * 1.15 + Math.sin(a) * 18, 7, 17), { fill: TH.gold, k: 174 + i, w: 0.6, off: 0 }); }
  }
  function person(ctx, c, st, t) {
    const skin = c.skin || '#c98b62', sq = st.squash || 0, s = st.s || 1, turn = st.turn || 0, fx = turn * 16;
    const lws = LWS; LWS = 0.82 / s;
    ctx.save(); ctx.translate(st.x, st.y + FEET * s); ctx.rotate(st.tilt || 0); ctx.scale(s * (1 + sq * 0.05), s * (1 - sq * 0.04)); ctx.translate(0, -FEET);
    shape(ctx, ell(0, FEET - 12, 190, 30), { fill: 'rgba(0,0,0,0.12)', stroke: false, k: 1, off: 0 });
    if (c.hair === 'long') shape(ctx, rr(-R - 22, -R * 0.45, 2 * R + 44, R * 2.7, 60), { fill: c.hairColor || '#2a1e18', k: 3 });
    if (c.hair === 'bun') shape(ctx, ell(fx * 0.5 - turn * 30, -R - 10, 48, 42), { fill: c.hairColor || '#2a1e18', k: 4, shade: true });
    if (c.pigtails) [-1, 1].forEach((sx) => { shape(ctx, ell(sx * (R + 30), 10, 30, 52), { fill: c.hairColor || '#2a1e18', k: 15 + sx }); shape(ctx, ell(sx * (R + 6), -20, 12, 12), { fill: TH.red, k: 17 + sx, off: 0, w: 0.5 }); });
    if (c.tail) { // a long curled tail from behind the hip; fire at the tip when st.fire
      const sx = -(turn || 1), w = Math.sin(t * 2.4) * 30;
      const pts = [[sx * 60, R + 360], [sx * 220, R + 420], [sx * 300, R + 260], [sx * 280 + w, R + 40], [sx * 210 + w, -R * 0.4]];
      limb(ctx, pts, 30, c.skin || '#d9772e', 19);
      if (st.fire) flame(ctx, sx * 210 + w, -R * 0.4 - 10, 2.6, t, 20); else shape(ctx, ell(sx * 210 + w, -R * 0.4 - 6, 22, 28), { fill: c.skin || '#d9772e', k: 21, w: 0.8 });
    }
    ctx.save(); ctx.scale(0.86, 1); body(ctx, c, st); arms(ctx, c, st, t); ctx.restore(); // slimmer bodies, so a pair fits side by side
    [-1, 1].forEach((sx) => { if (turn && sx === turn) return; shape(ctx, ell(sx * (R - 2) + (turn ? -turn * 6 : 0), 8, 18, 26), { fill: skin, k: 8 + sx, off: 0 }); });
    shape(ctx, ell(0, 0, R, R * 1.05), { fill: skin, k: 12, shade: true, shadeOff: [-16 * (turn || 1), -10] });
    hairFront(ctx, c, fx);
    if (c.earrings) [-1, 1].forEach((sx) => { if (turn && sx === turn) return; shape(ctx, ell(sx * (R + 2), 42, 8, 8), { fill: TH.gold, k: 14 + sx, off: 0, w: 0.6 }); });
    face(ctx, c, st, t);
    ctx.restore(); LWS = lws;
  }

  // ---------- rooms (full-body framing: back wall to y 1000, floor below) ----------
  function floor(ctx, col, k = 190) {
    shape(ctx, rr(-30, 1000, 780, 320, 0), { fill: col, fa: TH.bgA * 0.8, k });
    [1045, 1100, 1170, 1250].forEach((y, i) => line(ctx, [[-10, y], [W + 10, y]], { w: 0.4, k: k + 1 + i, alpha: 0.5 }));
    for (let i = -6; i <= 6; i++) line(ctx, [[360 + i * 70, 1000], [360 + i * 190, 1290]], { w: 0.4, k: k + 6 + i, alpha: 0.5 });
  }
  const wash = (ctx, col) => { if (TH.name === 'comic') { ctx.fillStyle = col; ctx.fillRect(-200, 0, W + 400, HH); } else { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = col; ctx.fillRect(-200, 0, W + 400, 1000); ctx.restore(); } };
  const win = (ctx, x, y, w, h, k, curtain) => { shape(ctx, rr(x, y, w, h, 10), { fill: '#bfe3ff', fa: TH.bgA, k }); line(ctx, [[x + w / 2, y + 4], [x + w / 2, y + h - 4]], { k: k + 1 }); line(ctx, [[x + 4, y + h / 2], [x + w - 4, y + h / 2]], { k: k + 2 }); if (curtain) { shape(ctx, [[x - 16, y - 10], [x + 36, y - 10], [x + 20, y + h + 16], [x - 16, y + h + 20]], { fill: curtain, fa: TH.bgA, k: k + 3 }); shape(ctx, [[x + w + 16, y - 10], [x + w - 36, y - 10], [x + w - 20, y + h + 16], [x + w + 16, y + h + 20]], { fill: curtain, fa: TH.bgA, k: k + 4 }); } };
  const plant = (ctx, x, y, k) => { shape(ctx, rr(x - 40, y, 80, 90, 12), { fill: '#d07a4c', fa: TH.bgA, k }); [[-0.6, 0], [0, 1], [0.6, 2]].forEach(([a, i]) => shape(ctx, ell(x + a * 38, y - 54, 20, 56), { fill: '#3fae5a', fa: TH.bgA, k: k + 1 + i })); };
  const frame = (ctx, x, y, w, h, k, col = '#f6d27a') => { shape(ctx, rr(x, y, w, h, 6), { fill: col, fa: TH.bgA, k }); shape(ctx, rr(x + 10, y + 10, w - 20, h - 20, 4), { fill: '#fff', fa: TH.bgA, k: k + 1, w: 0.6 }); };
  const sign = (ctx, x, y, w, h, s, k, col = '#fff6c8', tc) => { shape(ctx, rr(x, y, w, h, 8), { fill: col, fa: 0.9, k }); text(ctx, s, x + w / 2, y + h / 2 + 1, fit(ctx, s, 26, w - 16, true), { head: true, color: tc || TH.ink }); };
  const ROOMS = {
    kitchen(ctx, t, s) {
      const fa = TH.bgA; wash(ctx, '#ffc95e');
      win(ctx, 252, 240, 216, 196, 200, '#f07f5a');
      [[-24, 226], [524, 226]].forEach(([x, y], i) => { shape(ctx, rr(x, y, 220, 240, 10), { fill: '#7fbf8e', fa, k: 205 + i, shade: true }); line(ctx, [[x + 110, y + 6], [x + 110, y + 234]], { k: 207 + i }); line(ctx, [[x + 96, y + 190], [x + 96, y + 222]], { w: 1.4, k: 209 + i }); line(ctx, [[x + 124, y + 190], [x + 124, y + 222]], { w: 1.4, k: 211 + i }); });
      shape(ctx, rr(-24, 470, 768, 290, 0), { fill: '#e9f0f3', fa: fa * 0.8, k: 213 });
      for (let x = 36; x < W; x += 64) line(ctx, [[x, 474], [x, 756]], { w: 0.35, k: 214 + x, alpha: 0.5 });
      for (let y = 534; y < 756; y += 64) line(ctx, [[-10, y], [W + 10, y]], { w: 0.35, k: 215 + y, alpha: 0.5 });
      line(ctx, [[250, 520], [470, 520]], { w: 1.2, k: 216 });
      [272, 316, 360, 404, 448].forEach((x, i) => { line(ctx, [[x, 520], [x, 576 + (i % 2) * 18]], { w: 0.9, k: 217 + i }); shape(ctx, ell(x, 586 + (i % 2) * 18, 11 + (i % 2) * 4, 8), { fill: '#c3ccd5', k: 222 + i, off: 0 }); });
      shape(ctx, rr(-24, 756, 768, 34, 6), { fill: '#b88653', fa, k: 228 });
      shape(ctx, rr(-24, 790, 768, 212, 0), { fill: '#8cc39f', fa, k: 229 });
      [160, 360, 560].forEach((x, i) => { line(ctx, [[x, 800], [x, 996]], { k: 230 + i }); line(ctx, [[x - 18, 860], [x - 18, 900]], { w: 1.2, k: 233 + i }); });
      shape(ctx, rr(40, 742, 150, 22, 8), { fill: '#9fb2c2', k: 236 }); limb(ctx, [[150, 744], [150, 690], [118, 690]], 10, '#c3ccd5', 237);
      shape(ctx, rr(586, 640, 110, 118, 26), { fill: '#c3ccd5', k: 238, shade: true }); shape(ctx, rr(620, 614, 42, 28, 8), { fill: '#3a3f47', k: 239 }); shape(ctx, rr(632, 586, 18, 30, 6), { fill: '#3a3f47', k: 240 });
      for (let i = 0; i < 3; i++) { const f = (t * 0.55 + i / 3) % 1; shape(ctx, ell(641 + Math.sin(f * 6 + i) * 12, 566 - f * 140, 12 + f * 22, 10 + f * 16), { fill: '#fff', fa: 0.7, w: 0.6, alpha: 1 - f, k: 241 + i, off: 0 }); }
      [[230, 700, '#e2453c'], [268, 690, '#f2b632'], [306, 704, '#3fae5a']].forEach(([x, y, col], i) => { shape(ctx, rr(x - 15, y, 30, 756 - y, 7), { fill: col, fa, k: 244 + i }); shape(ctx, rr(x - 17, y - 10, 34, 14, 5), { fill: '#3a3f47', k: 247 + i }); });
      const n = (s && s.plates) || 0; for (let i = 0; i < n; i++) shape(ctx, ell(115, 736 - i * 11, 58, 13), { fill: '#ffffff', k: 250 + i, w: 0.7, off: 0 });
      floor(ctx, '#e8d9bf');
    },
    living(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#a9dcc4');
      win(ctx, 30, 250, 170, 300, 260, '#e87fa8');
      frame(ctx, 540, 260, 130, 100, 263); frame(ctx, 560, 390, 92, 120, 265);
      shape(ctx, rr(330, 560, 150, 100, 8), { fill: '#2c3440', k: 268 }); shape(ctx, rr(342, 572, 126, 76, 4), { fill: '#7cc4ff', fa: 0.8, k: 269 });
      shape(ctx, rr(120, 720, 480, 160, 50), { fill: '#5b6fe0', fa, k: 270, shade: true }); shape(ctx, rr(100, 840, 520, 150, 30), { fill: '#4a5bc4', fa, k: 271 });
      line(ctx, [[660, 600], [660, 1000]], { w: 1, k: 272 }); shape(ctx, [[616, 600], [704, 600], [684, 540], [636, 540]], { fill: '#ffd56b', fa, k: 273 });
      plant(ctx, 73, 900, 274);
      floor(ctx, '#d9c3a0'); shape(ctx, ell(360, 1150, 330, 70), { fill: '#e2453c', fa: 0.35, k: 278, w: 0.6 });
    },
    office(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#bcd3ee');
      shape(ctx, rr(180, 250, 360, 220, 8), { fill: '#ffffff', fa, k: 280, shade: true }); line(ctx, [[210, 430], [270, 400], [330, 420], [420, 330], [510, 300]], { stroke: TH.red, w: 1.2, k: 281 });
      text(ctx, 'Q4 TARGETS', 360, 282, 24, { head: true, color: TH.blue });
      shape(ctx, rr(-30, 760, 780, 240, 0), { fill: '#8fa3bf', fa, k: 282 }); line(ctx, [[-10, 770], [740, 770]], { k: 283 });
      shape(ctx, rr(26, 610, 160, 120, 10), { fill: '#2c3440', k: 284 }); shape(ctx, rr(90, 730, 30, 34, 4), { fill: '#2c3440', k: 285 });
      plant(ctx, 630, 680, 286);
      shape(ctx, ell(620, 300, 40, 40), { fill: '#fff', fa, k: 290 }); line(ctx, [[620, 300], [620, 274]], { w: 0.9, k: 291 }); line(ctx, [[620, 300], [640, 310]], { w: 0.9, k: 292 });
      sign(ctx, 40, 300, 150, 60, 'DEADLINE: FRIDAY', 293, '#ffd0c8', TH.red);
      floor(ctx, '#c9ced6');
    },
    wedding(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#f6b7c8');
      for (let i = 0; i < 9; i++) shape(ctx, [[i * 90 - 20, 220], [i * 90 + 70, 220], [i * 90 + 50, 760], [i * 90, 760]], { fill: i % 2 ? '#e2453c' : '#f2b632', fa: 0.35, k: 300 + i, w: 0.5 });
      for (let r = 0; r < 2; r++) { const y0 = 250 + r * 120; line(ctx, ell(360, y0 - 160, 420, 200, PI * 0.15, PI * 0.85), { w: 0.6, k: 310 + r }); for (let i = 0; i < 12; i++) { const a = PI * (0.17 + i * 0.06), x = 360 + Math.cos(a) * 420, y = y0 - 160 + Math.sin(a) * 200, on = (Math.floor(t * 4) + i + r) % 3; shape(ctx, ell(x, y + 10, 8, 10), { fill: on ? '#ffe36b' : '#fff6c8', k: 312 + i + r * 12, w: 0.5, off: 0 }); } }
      for (let i = 0; i < 7; i++) { const x = 40 + i * 106; for (let j = 0; j < 5; j++) shape(ctx, ell(x, 236 + j * 22, 11, 11), { fill: '#f08a2c', k: 340 + i * 5 + j, w: 0.5, off: 0 }); }
      shape(ctx, rr(200, 640, 320, 140, 30), { fill: '#b8322f', fa, k: 380, shade: true }); [[260], [460]].forEach(([x], i) => shape(ctx, rr(x - 46, 600, 92, 110, 30), { fill: '#f2b632', fa, k: 381 + i }));
      [[-20, 820], [600, 820]].forEach(([x, y], i) => { shape(ctx, rr(x, y, 140, 90, 10), { fill: '#fff', fa, k: 384 + i }); shape(ctx, ell(x + 70, y - 6, 50, 14), { fill: '#e8b04a', k: 386 + i, w: 0.6 }); });
      floor(ctx, '#e9c9a8');
    },
    street(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#9fd3f5');
      [[-20, 300, 180, '#f6d27a'], [170, 380, 150, '#e87fa8'], [330, 260, 160, '#8cc39f'], [500, 340, 240, '#bfa6e0']].forEach(([x, y, w, c], i) => { shape(ctx, rr(x, y, w, 520, 6), { fill: c, fa, k: 400 + i }); for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) shape(ctx, rr(x + 24 + q * (w / 2 - 6), y + 30 + r * 100, w / 2 - 50, 60, 4), { fill: '#bfe3ff', fa, k: 410 + i * 8 + r * 2 + q, w: 0.5 }); });
      shape(ctx, rr(-30, 820, 780, 180, 0), { fill: '#9a9ea6', fa, k: 450 });
      for (let i = 0; i < 5; i++) shape(ctx, rr(i * 170 - 20, 900, 90, 14, 4), { fill: '#fff', k: 451 + i, w: 0.4, off: 0 });
      // the auto-rickshaw, parked behind the driver
      shape(ctx, [[430, 640], [690, 640], [730, 760], [730, 940], [410, 940], [410, 760]], { fill: '#3fae5a', fa: 0.85, k: 460, shade: true });
      shape(ctx, [[420, 600], [700, 600], [740, 660], [400, 660]], { fill: '#2c3440', k: 461 });
      shape(ctx, rr(430, 760, 300, 60, 6), { fill: '#f2b632', k: 462 });
      [[470, 950], [690, 950]].forEach(([x, y], i) => { shape(ctx, ell(x, y, 46, 46), { fill: '#2c3440', k: 463 + i }); shape(ctx, ell(x, y, 18, 18), { fill: '#c3ccd5', k: 465 + i, off: 0 }); });
      sign(ctx, 470, 676, 200, 54, 'METER ➜ 😴', 467, '#fff6c8', TH.red);
      floor(ctx, '#c9c1b3');
    },
    dining(ctx, t, s) {
      const fa = TH.bgA; wash(ctx, '#ffd9a8');
      win(ctx, 40, 260, 170, 260, 470, '#7fbf8e'); frame(ctx, 520, 280, 150, 120, 476, '#e87fa8');
      line(ctx, [[360, 200], [360, 330]], { k: 478 }); shape(ctx, [[300, 330], [420, 330], [400, 380], [320, 380]], { fill: '#f2b632', fa, k: 479 });
      shape(ctx, rr(120, 790, 480, 40, 10), { fill: '#b88653', k: 480, shade: true }); [[150], [570]].forEach(([x], i) => line(ctx, [[x, 830], [x, 1000]], { w: 2.2, k: 481 + i }));
      shape(ctx, ell(360, 782, 90, 20), { fill: '#fff', k: 483 }); if (!(s && s.taken)) shape(ctx, [[322, 778], [398, 778], [360, 712]], { fill: '#e8b04a', k: 484, shade: true, shadeOff: [-8, -6] });
      floor(ctx, '#e2cfae');
    },
    salon(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#c9e7ef');
      [[40, 260], [270, 260], [500, 260]].forEach(([x, y], i) => { shape(ctx, rr(x, y, 180, 300, 70), { fill: '#e7f6ff', fa, k: 500 + i, w: 1.2 }); line(ctx, [[x + 40, y + 60], [x + 80, y + 30]], { stroke: '#fff', w: 1.4, k: 503 + i }); });
      shape(ctx, rr(-30, 600, 780, 30, 6), { fill: '#b88653', fa, k: 507 }); [80, 130, 330, 380, 560, 610].forEach((x, i) => shape(ctx, rr(x - 12, 560, 24, 44, 6), { fill: ['#e2453c', '#4f86d9', '#3fae5a'][i % 3], fa, k: 508 + i }));
      shape(ctx, rr(280, 700, 160, 200, 30), { fill: '#e2453c', fa, k: 515, shade: true }); shape(ctx, rr(260, 850, 200, 60, 20), { fill: '#b8322f', fa, k: 516 }); line(ctx, [[360, 910], [360, 1000]], { w: 2, k: 517 });
      shape(ctx, rr(670, 300, 30, 220, 14), { fill: '#fff', k: 518 }); for (let i = 0; i < 5; i++) line(ctx, [[672, 300 + i * 46 + ((t * 60) % 46)], [698, 320 + i * 46 + ((t * 60) % 46)]], { stroke: TH.red, w: 1.6, k: 519 + i });
      sign(ctx, 40, 680, 170, 56, 'NO REFUNDS 💇', 525);
      floor(ctx, '#f0f0f0'); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) shape(ctx, rr(i * 92 - 10, 1000 + j * 95, 92, 95, 0), { fill: '#2c3440', fa: 0.12, stroke: false, k: 526, off: 0 });
    },
    shop(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#f6d27a');
      for (let r = 0; r < 3; r++) { shape(ctx, rr(-20, 300 + r * 150, 760, 18, 4), { fill: '#b88653', fa, k: 530 + r }); for (let i = 0; i < 9; i++) shape(ctx, rr(i * 84 + 4, 236 + r * 150, 70, 62, 6), { fill: ['#e2453c', '#4f86d9', '#3fae5a', '#f2b632', '#bfa6e0', '#e87fa8'][(i + r * 2) % 6], fa, k: 533 + r * 9 + i, w: 0.6 }); }
      sign(ctx, 200, 690, 320, 64, '❌ NO BILL, NO REFUND ❌', 570, '#fff', TH.red);
      shape(ctx, rr(400, 800, 340, 200, 8), { fill: '#b88653', fa, k: 571, shade: true });
      floor(ctx, '#d9c3a0');
    },
    classroom(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#d6e9c6');
      shape(ctx, rr(120, 240, 480, 270, 8), { fill: '#2f5a43', k: 580, shade: true }); text(ctx, 'PTM TODAY', 360, 300, 40, { head: true, color: '#fff' }); text(ctx, '2 + 2 = 5 ?', 300, 380, 30, { color: '#fff' }); line(ctx, [[420, 420], [560, 440]], { stroke: '#fff', w: 0.8, k: 581 });
      shape(ctx, rr(110, 506, 500, 16, 4), { fill: '#b88653', k: 582 });
      shape(ctx, ell(640, 300, 40, 40), { fill: '#fff', fa, k: 583 }); line(ctx, [[640, 300], [640, 274]], { w: 0.9, k: 584 }); line(ctx, [[640, 300], [660, 310]], { w: 0.9, k: 585 });
      frame(ctx, 20, 560, 150, 110, 586, '#4f86d9'); text(ctx, 'A B C', 95, 615, 26, { head: true, color: TH.red });
      shape(ctx, rr(220, 820, 280, 30, 6), { fill: '#b88653', fa, k: 588 }); [240, 480].forEach((x, i) => line(ctx, [[x, 850], [x, 1000]], { w: 2, k: 589 + i }));
      floor(ctx, '#e6dcc6');
    },
    cafe(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#e8c9a8');
      shape(ctx, rr(30, 240, 300, 220, 8), { fill: '#2f3a33', k: 600 }); text(ctx, 'MENU', 180, 280, 32, { head: true, color: '#fff' }); text(ctx, 'Cold coffee ₹80\nMaggi ₹60\nBrownie ₹90', 180, 380, 24, { color: '#fff' });
      win(ctx, 420, 250, 260, 220, 601, '#e87fa8');
      shape(ctx, rr(-30, 700, 780, 300, 0), { fill: '#b88653', fa, k: 606 }); shape(ctx, rr(-30, 690, 780, 26, 6), { fill: '#7a5c3e', fa, k: 607 });
      shape(ctx, rr(560, 600, 90, 96, 10), { fill: '#c3ccd5', k: 608 }); plant(ctx, 80, 590, 609);
      for (let i = 0; i < 6; i++) { const x = 60 + i * 120, on = Math.floor(t * 2 + i) % 2; line(ctx, [[x, 200], [x, 230]], { w: 0.6, k: 613 + i }); shape(ctx, ell(x, 240, 12, 14), { fill: on ? '#ffe36b' : '#fff6c8', k: 619 + i, w: 0.5, off: 0 }); }
      floor(ctx, '#d9c3a0');
    },
    corridor(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#e6e0d4');
      shape(ctx, rr(400, 250, 220, 750, 8), { fill: '#a0663d', fa, k: 630, shade: true }); shape(ctx, ell(590, 640, 12, 12), { fill: TH.gold, k: 631 });
      sign(ctx, 440, 300, 140, 50, 'SHARMA', 632, '#f2b632');
      shape(ctx, rr(80, 250, 220, 750, 8), { fill: '#4f86d9', fa, k: 633 }); shape(ctx, ell(270, 640, 12, 12), { fill: TH.gold, k: 634 }); sign(ctx, 120, 300, 140, 50, 'YOU', 635, '#fff');
      shape(ctx, rr(420, 1000, 180, 40, 6), { fill: '#e2453c', fa: 0.6, k: 636 }); text(ctx, 'WELCOME', 510, 1020, 22, { head: true, color: '#fff' });
      shape(ctx, rr(640, 880, 90, 120, 6), { fill: '#b88653', fa, k: 637 }); plant(ctx, 690, 790, 638);
      floor(ctx, '#d6d0c4');
    },
    market(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#9fd3f5');
      [[-20, 300, 260, '#e87fa8'], [230, 260, 260, '#f6d27a'], [480, 320, 260, '#8cc39f']].forEach(([x, y, w, c], i) => shape(ctx, rr(x, y, w, 500, 6), { fill: c, fa, k: 650 + i }));
      shape(ctx, [[340, 440], [760, 440], [720, 520], [380, 520]], { fill: '#e2453c', k: 655 }); for (let i = 0; i < 6; i++) shape(ctx, [[380 + i * 64, 520], [444 + i * 64, 520], [412 + i * 64, 550]], { fill: '#fff', k: 656 + i, w: 0.6 });
      shape(ctx, rr(380, 760, 360, 140, 10), { fill: '#b88653', k: 663, shade: true }); [[430, 950], [690, 950]].forEach(([x, y], i) => shape(ctx, ell(x, y, 40, 40), { fill: '#2c3440', k: 664 + i }));
      const pile = (cx, col, k) => { for (let j = 0; j < 9; j++) shape(ctx, ell(cx - 40 + (j % 4) * 26 + (Math.floor(j / 4) % 2) * 13, 752 - Math.floor(j / 4) * 20, 15, 13), { fill: col, k: k + j, w: 0.5, off: 0 }); };
      pile(450, '#e2453c', 666); pile(560, '#c98a5e', 676); pile(670, '#3fae5a', 686);
      sign(ctx, 400, 600, 150, 46, 'TOMATO ₹40', 697); sign(ctx, 570, 600, 150, 46, 'ONION ₹30', 698);
      floor(ctx, '#c9c1b3');
    },
    gate(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#9fd3f5');
      shape(ctx, ell(600, 360, 160, 150), { fill: '#3fae5a', fa, k: 700 }); line(ctx, [[600, 480], [600, 760]], { w: 3, k: 701 });
      shape(ctx, rr(-30, 640, 780, 360, 0), { fill: '#e8b0a0', fa, k: 702 }); for (let i = 0; i < 8; i++) line(ctx, [[i * 100, 640], [i * 100, 1000]], { w: 0.5, k: 703 + i, alpha: 0.6 });
      shape(ctx, rr(240, 560, 240, 440, 6), { fill: '#5c6670', fa, k: 712 }); for (let i = 0; i < 6; i++) line(ctx, [[260 + i * 40, 570], [260 + i * 40, 990]], { w: 1, k: 713 + i });
      sign(ctx, 40, 680, 170, 60, '⚠️ BEWARE OF UNCLE', 720, '#fff6c8', TH.red);
      shape(ctx, ell(560, 700, 20, 20), { fill: '#e2453c', k: 721 });
      floor(ctx, '#c9c1b3');
    },
    doorway(ctx, t) {
      const fa = TH.bgA; wash(ctx, '#f3e3c3');
      shape(ctx, rr(470, 240, 220, 760, 8), { fill: '#a0663d', fa, k: 730, shade: true }); shape(ctx, ell(660, 640, 12, 12), { fill: TH.gold, k: 731 }); sign(ctx, 500, 290, 160, 50, 'EXIT 🚪', 732, '#3fae5a', '#fff');
      win(ctx, 40, 270, 180, 240, 733, '#e87fa8'); sign(ctx, 50, 520, 160, 44, 'EXIT 🪟', 738, '#3fae5a', '#fff');
      line(ctx, [[300, 300], [300, 700]], { w: 1.4, k: 739 }); shape(ctx, ell(300, 300, 30, 12), { fill: '#b88653', k: 740 });
      shape(ctx, [[262, 320], [338, 320], [350, 520], [250, 520]], { fill: '#7a5c3e', k: 741 }); text(ctx, 'JACKET', 300, 420, 20, { head: true, color: '#fff' });
      shape(ctx, rr(220, 880, 200, 120, 8), { fill: '#b88653', fa, k: 742 });
      floor(ctx, '#d9c3a0');
    },
  };

  // ---------- the reel ----------
  // spec: {room, dark, level, quest, lives, hook, next, boss: <id>, cast: [...],
  //        meter: {label, start, max (1), unit ('%' | '₹'), good ('low' | 'high')}, hp: {<id>: 1, ...} (fighting mode),
  //        goal: {icon, unit, from, to, win} (wallet) | slot: {type: 'timer', wr} | {type: 'counter', icon, label, total, start} | {type: 'score', names}}
  // cast item: {id, name, look, x, s, feet, turn, mood, arms, prop, hide, role: 'player'|'boss'|'extra', title, emoji}
  // script kinds: quest (VS card + hook), choose (opts, pick, secret, prompt, style: 'items'), you, npc (who, attack, meter),
  //   fail (why), respawn, act (text, plates), banner (text, sub, at), qte (text, btn), plan (title, steps), win (badge, title),
  //   lose (badge), cliff (text), share (text).
  //   Any line may carry: mood/arms/prop (its speaker, else the boss), set: {id: {mood, arms, prop, x, hide, fx}}, meter, hp: {id: v},
  //   count, score: [a, b], room, dark.
  const BTN = [['A', '#3fae5a'], ['B', '#e2453c'], ['X', '#4f86d9'], ['Y', '#f2b632']];
  window.TB2DK = { setLook, th: () => TH, paper: () => PAPER, boil: (t) => { BF = TH.boil ? Math.floor(t * TH.boil) : 0; }, noise: () => NZ,
    ell, rr, shape, line, limb, text, fit, measure, speech, cloud, cloudPts, heart, burst, star, flame, person, prop, ROOMS, floor, plant, frame, sign, win, R, FEET, W, HH };
  window.TB2D = function (spec) {
    setLook(window.LOOK || spec.look || 'doodle');
    const T = window.TIMING || { lines: [], duration: 12 }, L = T.lines.map((l, i) => Object.assign({ i }, l)), D = T.duration;
    const comic = TH.name === 'comic', panel = comic ? '#ffe02e' : '#fff6c8';
    const cast = spec.cast.map((c) => Object.assign({ s: c.role === 'extra' ? 0.5 : 0.68, feet: c.role === 'extra' ? 1036 : 1170, turn: 0, mood: 'neutral', arms: ['down', 'down'], prop: null }, c));
    const byId = {}; cast.forEach((c) => { byId[c.id] = c; c.y = c.feet - FEET * c.s; });
    const bosses = cast.filter((c) => c.role === 'boss'), boss = byId[spec.boss] || bosses[0], you = cast.find((c) => c.role === 'player'), extras = cast.filter((c) => c.role === 'extra');
    const MT = Object.assign({ max: 1, unit: '%', good: 'low', start: 0.3 }, spec.meter || {}), M0 = MT.start, LIVES = spec.lives || 3;
    const nextT = (i, skip) => { for (let j = i + 1; j < L.length; j++) if (!skip || !skip.includes(L[j].kind)) return L[j].t0; return D; };
    const intro = L.find((l) => l.kind === 'quest'), introEnd = intro ? intro.t1 : 0;
    const endL = L.find((l) => l.kind === 'win' || l.kind === 'lose' || l.kind === 'cliff');
    // character states over time
    const ch = {}; cast.forEach((c) => { ch[c.id] = [{ t: -9, mood: c.mood, arms: c.arms, prop: c.prop, fx: null, x: c.x, hide: !!c.hide }]; });
    const push = (id, t, o) => { if (ch[id]) ch[id].push(Object.assign({ t }, o)); };
    const hpNow = Object.assign({}, spec.hp || {});
    L.forEach((l) => {
      if (l.kind === 'respawn') cast.forEach((c) => push(c.id, l.t0, { mood: c.mood, arms: c.arms, prop: c.prop, fx: null, x: c.x, hide: !!c.hide }));
      if (l.kind === 'fail') { bosses.forEach((b) => push(b.id, l.t0, { mood: 'smug', arms: ['cross', 'cross'] })); if (you) push(you.id, l.t0, { mood: 'dizzy', fx: 'knock' }); extras.forEach((c) => push(c.id, l.t0, { mood: 'laugh', fx: 'haha' })); }
      if (l.kind === 'lose') { bosses.forEach((b) => push(b.id, l.t0, { mood: 'smug' })); if (you) push(you.id, l.t0, { mood: 'sad', arms: ['down', 'down'], fx: null }); extras.forEach((c) => push(c.id, l.t0, { mood: 'laugh', fx: 'haha' })); }
      if (l.kind === 'win') { bosses.forEach((b) => push(b.id, l.t0, { mood: 'proud' })); if (you) push(you.id, l.t0, { mood: 'joy', arms: ['up', 'up'], prop: null, fx: 'jump' }); extras.forEach((c) => push(c.id, l.t0, { mood: 'shock', fx: null })); }
      if (l.hp) Object.keys(l.hp).forEach((id) => { if (hpNow[id] != null && l.hp[id] < hpNow[id] - 0.01) push(id, l.t0 + 0.05, { fx: 'hit' }); hpNow[id] = l.hp[id]; });
      const o = {}; ['mood', 'arms', 'prop'].forEach((k) => { if (l[k] !== undefined) o[k] = l[k]; });
      if (Object.keys(o).length) push(byId[l.who] ? l.who : boss.id, l.t0, o);
      if (l.set) Object.keys(l.set).forEach((id) => push(id, l.t0, l.set[id]));
    });
    function stateAt(c, t) {
      const s = Object.assign({}, ch[c.id][0]); let armsPrev = s.arms, armT0 = -9, moodT = -9, fxT = -9, xPrev = s.x, xT = -9;
      for (const k of ch[c.id]) if (k.t <= t) {
        if (k.arms && JSON.stringify(k.arms) !== JSON.stringify(s.arms)) { armsPrev = s.arms; armT0 = k.t; }
        if (k.mood && k.mood !== s.mood) moodT = k.t; if ('fx' in k) fxT = k.t;
        if (k.x != null && k.x !== s.x) { xPrev = s.x; xT = k.t; }
        Object.assign(s, k);
      }
      const u = H.clamp((t - xT) / 0.55);
      s.armsPrev = armsPrev; s.armT = (t - armT0) / 0.18; s.squash = Math.max(0, 1 - (t - moodT) / 0.25) * Math.sin(Math.min(1, (t - moodT) / 0.25) * PI * 2); s.fxT = fxT;
      s.px = H.lerp(xPrev, s.x, H.ease.inOut(u)); s.walking = u > 0 && u < 1;
      return s;
    }
    const posX = (c, t) => stateAt(c, t).px;
    // meter (boss bar), hp bars, slot counters
    const keys = (init, f) => { const k = [{ t: -9, v: init }]; L.forEach((l) => f(l, k)); return k; };
    const valAt = (k, t, dur = 0.55) => { let prev = k[0].v, cur = k[0]; for (const q of k) if (q.t <= t) { prev = cur.v; cur = q; } return H.lerp(prev, cur.v, H.ease.inOut(H.clamp((t - cur.t) / dur))); };
    const pops = [];
    const mk = keys(0, (l, k) => {
      if (k.length === 1) k.push({ t: Math.max(0.05, introEnd), v: M0 });
      const prev = k[k.length - 1].v;
      if (l.meter != null) { k.push({ t: l.t0, v: l.meter }); const dv = l.meter - prev; if (Math.abs(dv) > 0.001) { const bad = (dv > 0) === (MT.good === 'low'); pops.push({ t: l.t0, x: 600, y: 240, s: (dv > 0 ? '+' : '-') + (MT.unit === '%' ? Math.round(Math.abs(dv) / MT.max * 100) + '%' : MT.unit + Math.round(Math.abs(dv))), c: bad ? TH.red : TH.green }); } }
      if (l.kind === 'respawn') k.push({ t: l.t0 + 0.3, v: M0 });
    });
    const hpK = {}; Object.keys(spec.hp || {}).forEach((id) => { hpK[id] = keys(spec.hp[id], (l, k) => { if (l.hp && l.hp[id] != null) { const prev = k[k.length - 1].v; k.push({ t: l.t0 + 0.05, v: l.hp[id] }); if (l.hp[id] < prev) pops.push({ t: l.t0, x: id === (you && you.id) ? 190 : 540, y: 244, s: '-' + Math.round((prev - l.hp[id]) * 100), c: TH.red }); } if (l.kind === 'respawn') k.push({ t: l.t0 + 0.3, v: spec.hp[id] }); }); });
    const countK = keys(spec.slot && spec.slot.start || 0, (l, k) => { if (l.count != null) k.push({ t: l.t0, v: l.count }); });
    const scoreK = [0, 1].map((j) => keys(0, (l, k) => { if (l.score) { const prev = k[k.length - 1].v; k.push({ t: l.t0, v: l.score[j] }); if (l.score[j] !== prev) pops.push({ t: l.t0 + 0.1, x: j ? 470 : 250, y: 110, s: (l.score[j] > prev ? '+' : '') + (l.score[j] - prev), c: l.score[j] > prev ? TH.green : TH.red }); } }));
    const fails = L.filter((l) => l.kind === 'fail'), winL = L.find((l) => l.kind === 'win');
    const blinkAt = (c, t) => { const br = H.rng('blink' + c.id); for (let x = 1 + br() * 2; x < D; x += 2.4 + br() * 2.2) { const d = t - x; if (d >= 0 && d < 0.16) return 1 - Math.abs(d - 0.08) / 0.08; if (d < 0) break; } return 0; };
    function mouthAt(c, t) { const l = L.find((q) => q.who === c.id && q.env && t >= q.t0 && t < q.t1); if (!l) return 0; const f = (t - l.t0) * 30, i = Math.floor(f), e = l.env; return H.clamp(H.lerp(e[i] || 0, e[i + 1] || 0, f - i) * 1.15); }
    const dead = {}; let picked = [];
    L.forEach((l) => { if (l.kind === 'choose') { dead[l.i] = picked.slice().concat(l.dead || []); if (l.pick != null && l.pick >= 0) picked.push(l.opts[l.pick]); } });
    const roomAt = (t) => { let r = spec.room, d = !!spec.dark, rt = -9; L.forEach((l) => { if (l.t0 <= t) { if (l.room) { r = l.room; rt = l.t0; } if (l.dark != null) d = l.dark; } }); return { r, d, rt }; };
    // camera: wide on the group, pushes in on whoever talks
    const WIDE = { x: 360, y: 640, z: 1 };
    function camFor(l, t) {
      if (!l) return WIDE;
      const who = l.kind === 'npc' ? byId[l.who] || boss : (l.kind === 'you' || l.kind === 'act') ? you : null;
      if (!who || l.wide) return WIDE;
      return { x: H.lerp(360, posX(who, t), 0.55), y: 660, z: 1.13 };
    }
    function camAt(t) {
      let i = -1; L.forEach((l, j) => { if (l.t0 <= t) i = j; });
      const a = camFor(L[i - 1], t), b = camFor(L[i], t), u = i < 0 ? 1 : H.ease.inOut(H.clamp((t - L[i].t0) / 0.35));
      return { x: H.lerp(a.x, b.x, u), y: H.lerp(a.y, b.y, u), z: H.lerp(a.z, b.z, u) };
    }
    const toScreen = (cam, x, y) => [(x - cam.x) * cam.z + 360, (y - cam.y) * cam.z + 640];
    const headTop = (c) => c.y - (R * 1.05 + 22) * c.s;

    function drawCast(ctx, t, list) {
      list.forEach((c) => {
        const st = stateAt(c, t); if (st.hide) return;
        let x = st.px, y = c.y + Math.sin(t * 2.1 + c.x) * 3, tilt = 0;
        const d = t - st.fxT;
        if (st.walking) y -= Math.abs(Math.sin(t * 13)) * 10;
        if (st.fx === 'knock') { const u = H.ease.out(H.clamp(d / 0.25)); x -= 46 * u * (c.turn || 1); tilt = -0.13 * u * (c.turn || 1) + Math.sin(d * 9) * 0.03; }
        if (st.fx === 'hit' && d < 0.5) { x -= Math.sin(d * 50) * 10 * (1 - d / 0.5); tilt = -0.08 * (c.turn || 1) * (1 - d / 0.5); }
        if (st.fx === 'jump') y -= Math.abs(Math.sin(d * 7)) * 34 * Math.max(0, 1 - d / 2.4);
        if (st.fx === 'haha') y -= Math.abs(Math.sin(d * 14)) * 6;
        if (st.fx === 'shake') x += Math.sin(t * 40) * 4;
        person(ctx, c.look, Object.assign(st, { x, y, s: c.s, turn: st.turn != null ? st.turn : c.turn, tilt, mouth: mouthAt(c, t), blink: blinkAt(c, t) }), t);
        if (st.fx === 'hit' && d < 0.4) shape(ctx, burst(x, c.y - 10, 30, 70, 9, 'hit' + c.id), { fill: TH.gold, k: 760, w: 0.8, alpha: 1 - d / 0.4 });
        if (st.fx === 'haha' && d < 1.8) text(ctx, 'HAHA 😂', x, headTop(c) + 4 - d * 22, 34, { head: true, color: TH.red, alpha: H.clamp(2 - d / 0.9), outline: 7, oc: TH.paper });
      });
    }
    function bar(ctx, x, w, v, col, label, k) {
      shape(ctx, rr(x, 178, w, 36, 12), { fill: comic ? '#fff' : TH.hud, k, w: 0.8 });
      if (v > 0.005) shape(ctx, rr(x + 4, 182, (w - 8) * H.clamp(v), 28, 10), { fill: col, stroke: false, k: k + 1, off: 0 });
      text(ctx, label, x + w / 2, 197, fit(ctx, label, 20, w - 20, true), { head: true });
    }
    function hud(ctx, t) {
      shape(ctx, rr(22, 30, 168, 56, 14), { fill: TH.hud, k: 300, w: 0.9 });
      text(ctx, 'LEVEL ' + spec.level, 106, 59, 30, { head: true, color: comic ? TH.ink : TH.red });
      const sl = spec.slot || (spec.goal ? { type: 'wallet' } : null);
      if (sl) {
        let s = '', hot = false;
        if (sl.type === 'wallet') { const g = spec.goal, u = winL ? H.clamp((t - winL.t0 - 0.3) / 1.0) : 0, v = Math.round(H.lerp(g.from || 0, g.win == null ? g.to : g.win, u)); hot = v >= g.to; s = (g.icon || '💰') + ' ' + (g.unit || '') + v + ' / ' + (g.unit || '') + g.to + (v > g.to ? ' ⭐' : ''); }
        if (sl.type === 'timer') { const t1 = endL ? endL.t0 : D, e = Math.max(0, Math.min(t, t1) - introEnd); s = '⏱ 0:' + String(Math.floor(e)).padStart(2, '0') + '.' + String(Math.floor((e % 1) * 100)).padStart(2, '0'); hot = t >= t1; }
        if (sl.type === 'counter') { s = (sl.icon || '📝') + ' ' + (sl.label || '') + ' ' + Math.round(valAt(countK, t, 0.01)) + '/' + sl.total; hot = Math.round(valAt(countK, t, 0.01)) >= sl.total; }
        if (sl.type === 'score') { s = sl.names[0] + ' ' + Math.round(valAt(scoreK[0], t, 0.4)) + ' : ' + Math.round(valAt(scoreK[1], t, 0.4)) + ' ' + sl.names[1]; }
        shape(ctx, rr(202, 30, 330, 56, 14), { fill: hot ? TH.gold : TH.hud, k: 302, w: 0.9 });
        text(ctx, s, 367, 59, fit(ctx, s, 28, 300, true), { head: true });
        if (sl.type === 'timer' && sl.wr) text(ctx, 'WR ' + sl.wr, 610, 58, 22, { head: true, color: TH.muted });
      }
      if (!(spec.slot && spec.slot.type === 'timer')) text(ctx, '🎮', 610, 58, 40);
      shape(ctx, rr(22, 96, 676, 62, 14), { fill: comic ? '#fff' : TH.hud, k: 301, w: 0.9 });
      const q = 'QUEST: ' + spec.quest;
      text(ctx, q, 44, 128, fit(ctx, q, 32, 630, true), { head: true, align: 'left' });
      if (spec.hp) { // fighting game: two health bars
        const ids = Object.keys(spec.hp), yid = ids.find((id) => you && id === you.id), bid = ids.find((id) => id !== yid);
        if (yid) bar(ctx, 22, 290, valAt(hpK[yid], t, 0.3), H.rgba(H.mix(TH.red, TH.green, valAt(hpK[yid], t, 0.3))), 'YOU ' + Math.round(valAt(hpK[yid], t, 0.3) * 100), 760);
        text(ctx, 'VS', 360, 197, 30, { head: true, color: TH.red });
        if (bid) bar(ctx, 408, 290, valAt(hpK[bid], t, 0.3), H.rgba(H.mix(TH.red, TH.green, valAt(hpK[bid], t, 0.3))), byId[bid].name + ' ' + Math.round(valAt(hpK[bid], t, 0.3) * 100), 764);
      } else {
        text(ctx, (you ? you.name : 'YOU'), 30, 196, 28, { head: true, align: 'left', color: TH.blue });
        const lost = fails.filter((f) => t >= f.t0 + 0.15).length;
        for (let i = 0; i < LIVES; i++) {
          const x = 126 + i * 50, isLost = i >= LIVES - lost, idx = LIVES - 1 - i, d = isLost ? t - fails[idx].t0 - 0.15 : -1;
          if (isLost && d < 0.9) text(ctx, '-1 ❤️', x, 236 + d * 60, 30, { head: true, color: TH.red, alpha: 1 - d / 0.9, outline: 6, oc: '#fff' });
          if (isLost && d > 0.45) { line(ctx, heart(x, 196, 1.05), { w: 0.7, k: 310 + i, alpha: 0.35 }); continue; }
          ctx.save(); if (isLost) { ctx.translate(x, 196); ctx.scale(1 + d * 1.5, 1 + d * 1.5); ctx.rotate(d * 1.2); ctx.translate(-x, -196); ctx.globalAlpha *= 1 - d / 0.45; }
          shape(ctx, heart(x, 196, 1.05), { fill: TH.red, k: 310 + i, w: 0.8 }); ctx.restore();
        }
        if (spec.meter) {
          text(ctx, 'VS', 300, 196, 26, { head: true, color: TH.muted });
          const v = valAt(mk, t, 0.6), f = H.clamp(v / MT.max), col = H.rgba(MT.good === 'low' ? H.mix(TH.green, TH.red, f) : H.mix(TH.red, TH.green, f));
          const name = (bosses.length > 1 ? bosses.map((b) => b.name).join(' + ') : boss.name) + ' · ' + MT.label;
          bar(ctx, 334, 290, f, col, name, 320);
          text(ctx, MT.unit === '%' ? Math.round(f * 100) + '%' : MT.unit + Math.round(v), 670, 197, MT.unit === '%' ? 26 : 24, { head: true, color: col });
        }
      }
      pops.forEach((p) => { const d = t - p.t; if (d >= 0 && d < 1) text(ctx, p.s, p.x, p.y + d * 30, 34, { head: true, color: p.c, alpha: 1 - d, outline: 7, oc: '#fff' }); });
    }
    function menu(ctx, l, t, tip) {
      const d = t - l.t0, Dl = l.t1 - l.t0, out = H.clamp((l.t1 - t) / 0.14);
      if (d < 0 || out <= 0) return;
      const items = l.style === 'items', n = l.opts.length, c0 = Dl * 0.2, c1 = Dl * 0.66, selT = Dl * 0.7, sel = d > selT;
      const alive = l.opts.map((o, i) => i).filter((i) => !(dead[l.i] || []).includes(l.opts[i]) && (l.secret !== i || d > Dl * 0.3));
      const steps = alive.slice(0, alive.indexOf(l.pick) + 1);
      const ci = steps[Math.min(steps.length - 1, Math.floor(H.clamp((d - c0) / Math.max(0.01, c1 - c0)) * steps.length))];
      const tu = 1 - H.clamp((d - 0.15) / (selT - 0.15));
      ctx.save(); ctx.globalAlpha *= out;
      if (items) { // RPG inventory: a 2 x 2 grid of item slots
        const p = H.ease.back(H.clamp(d / 0.25));
        ctx.save(); ctx.translate(360, 1020); ctx.scale(p, p); ctx.translate(-360, -1020);
        shape(ctx, rr(40, 800, 640, 420, 26), { fill: TH.hud, k: 800, w: 1.1 });
        text(ctx, l.prompt || 'INVENTORY 🎒 · USE AN ITEM', 360, 838, 28, { head: true, color: TH.muted });
        shape(ctx, rr(210, 862, 300, 14, 7), { fill: '#fff', k: 801, w: 0.5 }); if (tu > 0.01) shape(ctx, rr(213, 865, 294 * tu, 8, 4), { fill: H.rgba(H.mix(TH.red, TH.green, tu)), stroke: false, k: 802, off: 0 });
        l.opts.forEach((o, i) => {
          const x = 70 + (i % 2) * 300, y = 890 + Math.floor(i / 2) * 160, isDead = (dead[l.i] || []).includes(o), isSecret = l.secret === i, hid = isSecret && d < Dl * 0.3;
          const [ic, ...rest] = o.split(' '), lab = rest.join(' ');
          const hl = sel && i === l.pick ? (Math.floor((d - selT) * 14) % 2 ? TH.hl : TH.gold) : (ci === i && d > c0 ? '#ffe9e6' : '#fff');
          shape(ctx, rr(x, y, 280, 140, 18), { fill: isDead ? '#ddd' : hl, k: 803 + i, w: ci === i && d > c0 ? 1.4 : 0.8, stroke: ci === i && d > c0 ? TH.red : undefined });
          const [bl, bc] = BTN[i % 4]; shape(ctx, ell(x + 30, y + 30, 18, 18), { fill: isDead ? '#9a9a9a' : bc, k: 808 + i, w: 0.6, off: 0 }); text(ctx, bl, x + 30, y + 31, 20, { head: true, color: bl === 'Y' ? TH.ink : '#fff' });
          if (hid) { text(ctx, '🔒', x + 140, y + 60, 54); text(ctx, '? ? ?', x + 140, y + 116, 26, { head: true, color: TH.muted }); return; }
          text(ctx, ic, x + 140, y + 58, 60, { alpha: isDead ? 0.4 : 1 });
          text(ctx, lab, x + 140, y + 116, fit(ctx, lab, 26, 250, true), { head: true, color: isSecret ? TH.red : TH.ink, alpha: isDead ? 0.5 : 1 });
          if (isDead) { line(ctx, [[x + 30, y + 20], [x + 250, y + 120]], { stroke: TH.red, w: 1.4, k: 812 + i }); line(ctx, [[x + 250, y + 20], [x + 30, y + 120]], { stroke: TH.red, w: 1.4, k: 816 + i }); }
          if (isSecret) text(ctx, '✨ UNLOCKED', x + 196, y + 26, 18, { head: true, color: TH.red });
        });
        ctx.restore(); ctx.restore(); return;
      }
      const rowH = 62, cy = 1010, ry = 78 + n * 30, rx = 322, y0 = cy - (n - 1) * rowH / 2 + 34;
      cloud(ctx, 372, cy, rx, ry, tip, H.clamp(d / 0.24));
      if (d > 0.12) {
        text(ctx, l.prompt || 'PICK ONE', 372, y0 - 78, 26, { head: true, color: TH.muted });
        shape(ctx, rr(226, y0 - 54, 300, 18, 9), { fill: comic ? '#fff' : TH.hud, k: 330, w: 0.6 });
        if (tu > 0.01) shape(ctx, rr(230, y0 - 50, 292 * tu, 10, 5), { fill: H.rgba(H.mix(TH.red, TH.green, tu)), stroke: false, k: 331, off: 0 });
        text(ctx, '⏱', 202, y0 - 45, 26);
        l.opts.forEach((o, i) => {
          const y = y0 + i * rowH, ap = H.clamp((d - 0.12 - i * 0.07) / 0.15), isDead = (dead[l.i] || []).includes(o), isSecret = l.secret === i;
          if (isSecret && d < Dl * 0.3) { text(ctx, '🔒 ? ? ?', 372, y, 34, { head: true, color: TH.muted, alpha: ap * 0.7 }); return; }
          const sp = isSecret ? H.ease.back(H.clamp((d - Dl * 0.3) / 0.25)) : 1;
          ctx.save(); ctx.globalAlpha *= ap * (isDead ? 0.42 : 1); ctx.translate(372, y); ctx.scale(sp, sp); ctx.translate(-372, -y);
          if (sel && i === l.pick) { const fl = Math.floor((d - selT) * 14) % 2; shape(ctx, rr(104, y - 27, 556, 54, 16), { fill: fl ? TH.hl : TH.gold, stroke: false, k: 340, off: 0 }); }
          if (ci === i && d > c0 && !sel) shape(ctx, [[74, y - 16], [100, y], [74, y + 16]], { fill: TH.red, k: 341, off: 0, w: 0.7 });
          const press = sel && i === l.pick ? 1 - 0.18 * Math.max(0, 1 - (d - selT) / 0.12) : 1, [lab, col] = BTN[i % 4];
          ctx.save(); ctx.translate(134, y); ctx.scale(press, press);
          shape(ctx, ell(0, 0, 23, 23), { fill: isDead ? '#9a9a9a' : col, k: 342 + i, off: 0, w: 0.75, shade: true, shadeOff: [-5, -5] });
          text(ctx, lab, 0, 1, 26, { head: true, color: lab === 'Y' ? TH.ink : '#fff' });
          ctx.restore();
          text(ctx, o, 170, y, fit(ctx, o, 32, 470), { align: 'left', color: isSecret ? (comic ? '#c0392b' : TH.red) : TH.ink });
          if (isDead) line(ctx, [[158, y + 4], [392, y - 6], [632, y + 2]], { stroke: TH.red, w: 1.3, k: 346 + i });
          if (isSecret) { text(ctx, '✨', 652, y - 18, 30); text(ctx, 'SECRET OPTION UNLOCKED', 532, y - 38, 18, { head: true, color: TH.red }); }
          ctx.restore();
        });
      }
      ctx.restore();
    }
    function vsCard(ctx, t) { // the hook: a fighting-game VS card, from the first frame of the quest line
      const u = H.clamp((t - (intro.t1 - 0.35)) / 0.35), wipe = H.ease.in(u) * W, lt = intro.i === 0 ? t : t - intro.t0;
      const panelP = (side) => side < 0 ? [[-wipe, 0], [430 - wipe, 0], [290 - wipe, HH], [-wipe, HH]] : [[430 + wipe, 0], [W + wipe, 0], [W + wipe, HH], [290 + wipe, HH]];
      [[-1, you ? [you] : [], '#cfe0ff'], [1, bosses, '#ffd6cf']].forEach(([side, list, col]) => {
        const p = panelP(side);
        ctx.save(); ctx.beginPath(); trace(ctx, p, true); ctx.clip();
        if (PAPER) ctx.drawImage(PAPER, 0, 0); ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillRect(-W, 0, W * 3, HH); ctx.globalAlpha = 1;
        ctx.fillStyle = HATCH; ctx.globalAlpha = 0.25; ctx.fillRect(-W, 0, W * 3, HH); ctx.globalAlpha = 1;
        const slide = (1 - H.ease.out(H.clamp(lt / 0.3))) * 160 * side, two = list.length > 1;
        list.forEach((c, j) => {
          const st = stateAt(c, intro.t0), x = side < 0 ? 190 : (two ? 470 + j * 150 : 540), y = side < 0 ? 600 : (two ? 640 + j * 70 : 650);
          person(ctx, c.look, Object.assign(st, { x: x + slide + side * wipe, y, s: two ? 0.95 : 1.22, turn: -side, tilt: 0, mouth: 0, blink: blinkAt(c, t), arms: side < 0 ? ['hip', 'up'] : (c.arms || ['hip', 'hold']), armsPrev: null, armT: 1, mood: side < 0 ? 'confident' : 'smug', squash: 0, hide: false }), t);
        });
        ctx.restore();
        line(ctx, p, { w: 1.4, k: 700 + side });
      });
      if (u < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - u;
        const s = 1 + 0.8 * (1 - H.ease.out(H.clamp((lt - 0.15) / 0.2)));
        ctx.save(); ctx.translate(360, 560); ctx.rotate(-0.08); ctx.scale(s, s);
        shape(ctx, burst(0, 0, 70, 120, 12, 'vs', 1), { fill: TH.gold, k: 710, w: 1 });
        text(ctx, 'VS', 0, 4, 110, { head: true, color: TH.red, outline: 14, oc: TH.paper });
        text(ctx, 'VS', 0, 4, 110, { head: true, color: TH.red });
        ctx.restore();
        shape(ctx, rr(24, 30, 672, 132, 18), { fill: TH.hud, k: 711, w: 1 });
        text(ctx, '⚔️ ' + (spec.mode || 'BOSS FIGHT') + ' · LEVEL ' + spec.level, 360, 70, fit(ctx, '⚔️ ' + (spec.mode || 'BOSS FIGHT') + ' · LEVEL ' + spec.level, 40, 630, true), { head: true, color: TH.red });
        text(ctx, 'QUEST: ' + spec.quest, 360, 124, fit(ctx, 'QUEST: ' + spec.quest, 34, 620, true), { head: true });
        const tags = [[you, 150, 236, TH.blue, 'PLAYER 1']].concat(bosses.map((b, j) => [b, bosses.length > 1 ? 556 : 556, 236 + j * 84, TH.red, 'BOSS']));
        tags.forEach(([c, x, y, col, tag]) => {
          if (!c) return;
          shape(ctx, rr(x - 128, y - 36, 256, 72, 14), { fill: col, k: 712 + y, w: 0.9 });
          text(ctx, tag + ': ' + c.name, x, y - 6, fit(ctx, tag + ': ' + c.name, 32, 236, true), { head: true, color: '#fff' });
          if (c.title) text(ctx, c.title, x, y + 22, fit(ctx, c.title, 18, 236, true), { head: true, color: '#fff' });
        });
        if (spec.hook) {
          const p = 1 + 0.05 * Math.abs(Math.sin(t * 5));
          ctx.save(); ctx.translate(360, 1150); ctx.rotate(0.03 + Math.sin(t * 7) * 0.02); ctx.scale(p, p);
          shape(ctx, rr(-310, -66, 620, 132, 24), { fill: comic ? '#ffe02e' : '#ffe36b', fa: 1, k: 690, w: 1.2 });
          const hk = spec.hook.split('\n'), hs = Math.min(...hk.map((q) => fit(ctx, q, hk.length > 1 ? 48 : 52, 570, true))); // two-line hooks
          hk.forEach((q, j) => text(ctx, q, 0, 2 + (j - (hk.length - 1) / 2) * 54, hs, { head: true }));
          ctx.restore();
        }
        ctx.restore();
      }
    }
    function stamp(ctx, txt, sub, d, y, col, k, size = 96) { // big slammed title with a burst behind
      const s = 1 + 0.9 * (1 - H.ease.out(H.clamp(d / 0.18)));
      ctx.save(); ctx.translate(360, y); ctx.rotate(-0.05); ctx.scale(s, s);
      shape(ctx, burst(0, 0, 150, 300, 14, 'st' + k, 0.42), { fill: comic ? '#ffe02e' : '#fff6c8', k, w: 1 });
      text(ctx, txt, 0, sub ? -14 : 0, fit(ctx, txt, size, 520, true), { head: true, color: col, outline: 14, oc: comic ? TH.ink : TH.paper });
      text(ctx, txt, 0, sub ? -14 : 0, fit(ctx, txt, size, 520, true), { head: true, color: col });
      if (sub) text(ctx, sub, 0, 52, fit(ctx, sub, 30, 480, true), { head: true });
      ctx.restore();
    }
    function explainer(ctx, Wd, Hd, t) {
      BF = TH.boil ? Math.floor(t * TH.boil) : 0;
      if (PAPER) ctx.drawImage(PAPER, 0, 0); else { ctx.fillStyle = TH.paper; ctx.fillRect(0, 0, W, HH); }
      const cam = camAt(t), rm = roomAt(t);
      let shake = 0, punch = 0;
      L.forEach((f) => { if (f.kind !== 'fail' && f.kind !== 'lose' && !(f.kind === 'banner' && f.shake)) return; const d = t - f.t0; if (d >= 0 && d < 0.6) { shake += (1 - d / 0.6) * 15; punch += Math.max(0, 1 - d / 0.4); } });
      const sx = shake ? NZ.n2(t * 40, 1) * shake : 0, sy = shake ? NZ.n2(1, t * 40) * shake : 0, z = cam.z * (1 + punch * 0.04);
      const roomState = { plates: 0 }, actL = L.find((l) => l.kind === 'act' && l.plates);
      if (actL && t > actL.t0) roomState.plates = Math.min(actL.plates, Math.floor((t - actL.t0) / ((actL.t1 - actL.t0) / actL.plates)) + 1);
      roomState.taken = L.some((l) => l.taken && t >= l.t0);
      ctx.save(); ctx.translate(360 + sx, 640 + sy); ctx.scale(z, z); ctx.translate(-cam.x, -cam.y);
      (ROOMS[rm.r] || ROOMS.living)(ctx, t, roomState);
      if (comic) { ctx.fillStyle = DOTBG; ctx.fillRect(-200, 0, W + 400, HH); }
      drawCast(ctx, t, extras);
      drawCast(ctx, t, cast.filter((c) => c.role !== 'extra'));
      L.forEach((l) => { if (l.kind !== 'act' || t < l.t0 || t > l.t1 + 0.4 || !you) return; const r = H.rng('bub' + l.i), yx = posX(you, t); for (let j = 0; j < 10; j++) { const f = ((t - l.t0) * 0.9 + r()) % 1; shape(ctx, ell(yx - 120 + r() * 240, 860 - f * 300, 7 + r() * 11, 7 + r() * 11), { fill: '#dff3ff', w: 0.5, alpha: 1 - f, k: 560 + j, off: 0 }); } });
      if (winL && spec.goal && t > winL.t0 + 0.25) { const d = t - winL.t0 - 0.25, r = H.rng('rain'); for (let j = 0; j < 14; j++) { const x0 = 60 + r() * 600, v = 300 + r() * 220, y = -60 + d * v - r() * 400; if (y < -60 || y > 1100) continue; note(ctx, x0 + Math.sin(d * 3 + j) * 30, y, Math.sin(d * 4 + j) * 0.6, 720 + j); } }
      L.forEach((l) => { if (l.kind !== 'banner' || !l.at || t < l.t0 || t > l.t1 + 0.4) return; const c = byId[l.at], d = t - l.t0; if (!c) return; text(ctx, l.text, posX(c, t), c.feet - 30 - d * 30, 40, { head: true, color: TH.red, outline: 8, oc: TH.paper, alpha: H.clamp(1.4 - d / (l.t1 - l.t0 + 0.4)) }); });
      ctx.restore();
      if (rm.d) { // night: dark room, lit by the TV / a lamp near the boss
        const gx = boss ? toScreen(cam, posX(boss, t), boss.y)[0] : 520, g = ctx.createRadialGradient(gx, 620, 60, gx, 620, 560);
        g.addColorStop(0, 'rgba(20,26,70,0.05)'); g.addColorStop(1, 'rgba(18,22,60,0.66)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
        ctx.save(); ctx.globalAlpha = 0.12 + 0.04 * Math.sin(t * 9); ctx.fillStyle = '#7cc4ff'; ctx.beginPath(); ctx.ellipse(gx, 640, 260, 420, 0, 0, TAU); ctx.fill(); ctx.restore();
      }
      if (t - rm.rt < 0.18) { ctx.save(); ctx.globalAlpha = 1 - (t - rm.rt) / 0.18; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, HH); ctx.restore(); }
      L.forEach((l) => {
        if (l.kind !== 'fail' && l.kind !== 'win' && l.kind !== 'lose' && !(l.kind === 'banner' && !l.at)) return; const d = t - l.t0; if (d < 0 || d > l.t1 - l.t0 + 0.3) return;
        const r = H.rng('sp' + l.i);
        ctx.save(); ctx.globalAlpha = comic ? 0.85 : 0.55;
        for (let i = 0; i < 26; i++) { const a = r() * TAU, r0 = 380 + r() * 80 - Math.min(1, d * 4) * 30, r1 = r0 + 160 + r() * 200; line(ctx, [[360 + Math.cos(a) * r0, 700 + Math.sin(a) * r0 * 1.2], [360 + Math.cos(a) * r1, 700 + Math.sin(a) * r1 * 1.2]], { w: 0.6 + r() * 0.8, k: 400 + i, stroke: l.kind === 'fail' || l.kind === 'lose' ? TH.red : TH.ink }); }
        ctx.restore();
      });
      // bubbles (speakers' heads in screen space)
      const nextFail = (t0) => { const f = L.find((q) => (q.kind === 'fail' || q.kind === 'lose') && q.t0 > t0); return f ? f.t0 + 0.05 : 1e9; };
      L.forEach((l, i) => {
        if (t < l.t0) return;
        const sp = l.kind === 'npc' ? byId[l.who] || boss : l.kind === 'you' ? you : null;
        if (sp) {
          const end = l.kind === 'npc' ? Math.min(nextT(i, ['fail', 'lose']), l.t1 + 2.2, nextFail(l.t0)) : Math.min(nextT(i), l.t1 + 0.6);
          if (t >= end) return;
          const [hx, hy] = toScreen(cam, posX(sp, t), headTop(sp)), tn = stateAt(sp, t).turn != null ? stateAt(sp, t).turn : (sp.turn || 0);
          const lab = l.kind === 'you' ? (sp.name + ' (PLAYER 1)') : (l.attack ? sp.name + ' USED: ' + l.attack : sp.name);
          speech(ctx, l.bubble || l.say, { cx: hx + tn * 40, bottom: Math.max(380, Math.min(hy - 22, 520)) }, [hx + tn * 24, hy + 6], (t - l.t0) / 0.2,
            { size: 38, maxW: 470, label: lab, labelFill: l.kind === 'you' ? TH.blue : (l.attack ? TH.red : TH.ink), k: 500 + i });
        }
        if (l.kind === 'choose' && you) { const [hx, hy] = toScreen(cam, posX(you, t), headTop(you)); menu(ctx, l, t, [hx + 60, hy + 30]); }
        if (l.kind === 'act' && t < l.t1 + 0.2) speech(ctx, l.text, { cx: 360, bottom: 1230 }, [360, 1300], (t - l.t0) / 0.2, { size: 36, fill: comic ? '#fff3b0' : '#fff6c8', k: 540 + i });
      });
      hud(ctx, t);
      // overlays
      L.forEach((l) => {
        const d = t - l.t0;
        if ((l.kind === 'fail' || l.kind === 'lose') && d >= 0 && (l.kind === 'lose' || d < l.t1 - l.t0 + 0.25)) {
          const s = 1 + 0.9 * (1 - H.ease.out(H.clamp(d / 0.18)));
          ctx.save(); ctx.translate(360 + sx * 0.6, 370 + sy * 0.6); ctx.rotate(-0.05); ctx.scale(s, s);
          if (comic) shape(ctx, burst(0, 0, 210, 300, 14, 'b' + l.i, 0.5), { fill: '#ffe02e', k: 600, w: 1 });
          else { line(ctx, [[-260, 64], [260, 52]], { stroke: TH.red, w: 1.6, k: 601 }); line(ctx, [[-240, 80], [250, 74]], { stroke: TH.red, w: 1.2, k: 602 }); }
          const go = l.title || 'GAME OVER';
          text(ctx, go, 0, -6, fit(ctx, go, 104, 600, true), { head: true, color: TH.red, outline: 16, oc: comic ? TH.ink : TH.paper });
          text(ctx, go, 0, -6, fit(ctx, go, 104, 600, true), { head: true, color: TH.red });
          ctx.restore();
          if (l.why && d > 0.25) { const p = H.clamp((d - 0.25) / 0.2); ctx.save(); ctx.globalAlpha *= p; shape(ctx, rr(100, 454, 520, 62, 10), { fill: comic ? '#fff' : '#fff6c8', k: 603, w: 0.8 }); text(ctx, l.why, 360, 485, fit(ctx, l.why, 30, 490, true), { head: true }); ctx.restore(); }
          if (l.kind === 'lose' && l.badge && d > 0.5) { const p = H.ease.back(H.clamp((d - 0.5) / 0.3)); ctx.save(); ctx.translate(360, 560); ctx.scale(p, p); shape(ctx, rr(-280, -34, 560, 68, 16), { fill: TH.ink, k: 604, w: 0.8 }); const b = '🏅 ACHIEVEMENT: ' + l.badge; text(ctx, b, 0, 1, fit(ctx, b, 30, 520, true), { head: true, color: '#fff' }); ctx.restore(); }
        }
        if (l.kind === 'respawn' && d >= 0 && d < l.t1 - l.t0) {
          const u = d / (l.t1 - l.t0), r = H.rng('rw' + Math.floor(d * 24));
          for (let j = 0; j < 12; j++) { const y = r() * HH, h = 20 + r() * 70, dx = (r() - 0.5) * 120 * Math.sin(u * PI); ctx.drawImage(ctx.canvas, 0, y, W, h, dx, y, W, h); }
          if (!comic) { ctx.save(); ctx.globalAlpha = 0.55 * Math.sin(u * PI); for (let j = 0; j < 6; j++) line(ctx, [[-20, 200 + j * 170], [W + 20, 230 + j * 170]], { stroke: TH.paper, w: 9, k: 640 + j }); ctx.restore(); }
          ctx.save(); ctx.globalAlpha *= Math.min(1, Math.sin(u * PI) * 1.4);
          shape(ctx, rr(130, 580, 460, 120, 20), { fill: TH.ink, k: 650, w: 0.6 });
          text(ctx, '◀◀ RESPAWN', 360, 622, 52, { head: true, color: '#fff' });
          if (!spec.hp) text(ctx, 'TRY ' + (fails.filter((f) => f.t0 < l.t0).length + 1) + ' OF ' + LIVES, 360, 672, 26, { head: true, color: TH.gold });
          ctx.restore();
        }
        if (l.kind === 'banner' && !l.at && d >= 0 && d < l.t1 - l.t0 + 0.2) stamp(ctx, l.text, l.sub, d, l.y || 400, l.color === 'green' ? TH.green : l.color === 'blue' ? TH.blue : TH.red, 900 + l.i, l.size || 96);
        if (l.kind === 'qte' && d >= 0 && d < l.t1 - l.t0) {
          ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, HH); ctx.restore();
          const fl = Math.floor(d * 8) % 2, [bl, bc] = BTN.find((b) => b[0] === (l.btn || 'X')) || BTN[2], p = 1 + 0.12 * Math.abs(Math.sin(d * 14));
          ctx.save(); ctx.translate(360, 700); ctx.scale(p, p); shape(ctx, ell(0, 0, 90, 90), { fill: bc, k: 920, w: 1.4, shade: true, shadeOff: [-12, -12] }); text(ctx, bl, 0, 4, 96, { head: true, color: '#fff' }); ctx.restore();
          text(ctx, l.text || 'PRESS ' + bl + ' NOW!', 360, 860, 60, { head: true, color: fl ? TH.gold : '#fff', outline: 10, oc: TH.ink });
        }
        if (l.kind === 'plan' && d >= 0 && d < l.t1 - l.t0 + 0.2) {
          const p = H.ease.back(H.clamp(d / 0.3));
          ctx.save(); ctx.translate(360, 700); ctx.rotate(-0.02); ctx.scale(p, p);
          shape(ctx, rr(-300, -230, 600, 460, 18), { fill: '#fff6c8', k: 930, w: 1.1 }); line(ctx, [[-80, -250], [80, -250]], { stroke: '#e8c9a8', w: 6, k: 931 });
          text(ctx, l.title || 'THE PLAN 📋', 0, -176, 48, { head: true, color: TH.red });
          (l.steps || []).forEach((s, j) => { const sp = H.clamp((d - 0.3 - j * 0.25) / 0.2); text(ctx, (j + 1) + '. ' + s, -250, -90 + j * 80, fit(ctx, (j + 1) + '. ' + s, 38, 500), { align: 'left', alpha: sp }); });
          ctx.restore();
        }
        if (l.kind === 'win' && d >= 0) {
          const r = H.rng('cf' + l.i), cols = [TH.red, TH.gold, TH.green, TH.blue];
          for (let j = 0; j < 40; j++) { const x0 = r() * W, vy = 260 + r() * 260, y = -40 + d * vy, rot = r() * TAU + d * (r() * 6 - 3); if (y > HH + 40) continue; ctx.save(); ctx.translate(x0 + Math.sin(d * 3 + j) * 20, y); ctx.rotate(rot); shape(ctx, rr(-7, -12, 14, 24, 3), { fill: cols[j % 4], w: 0.4, k: 620 + j, off: 0 }); ctx.restore(); }
          const p = H.ease.back(H.clamp(d / 0.35)), title = l.title || 'LEVEL COMPLETE!', nst = l.stars == null ? 3 : l.stars;
          ctx.save(); ctx.translate(360, 370); ctx.scale(p, p);
          shape(ctx, rr(-300, -118, 600, 236, 26), { fill: panel, k: 610, w: 1.1 });
          text(ctx, title, 0, -74, fit(ctx, title, 54, 560, true), { head: true, color: comic ? TH.ink : TH.green });
          for (let j = 0; j < 3; j++) { const q = H.ease.back(H.clamp((d - 0.35 - j * 0.22) / 0.25)); line(ctx, star((j - 1) * 100, 2, 18, 40), { w: 0.6, k: 612 + j, alpha: 0.35 }); if (q > 0 && j < nst) shape(ctx, star((j - 1) * 100, 2, 18 * q, 40 * q), { fill: TH.gold, k: 615 + j, w: 0.9 }); }
          const b = '🏆 ' + (l.badge || '');
          text(ctx, b, 0, 80, fit(ctx, b, 34, 540, true), { head: true, color: TH.red });
          ctx.restore();
        }
        if (l.kind === 'cliff' && d >= 0) {
          const p = H.ease.back(H.clamp(d / 0.35));
          ctx.save(); ctx.globalAlpha = 0.3 * p; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, HH); ctx.restore();
          ctx.save(); ctx.translate(360, 420); ctx.scale(p, p);
          shape(ctx, rr(-300, -130, 600, 260, 26), { fill: panel, k: 940, w: 1.1 });
          text(ctx, 'TO BE CONTINUED…', 0, -76, 52, { head: true, color: TH.red });
          text(ctx, l.text || '', 0, 4, fit(ctx, l.text || '', 36, 540, true), { head: true });
          text(ctx, 'PART 2 TOMORROW 👀', 0, 76, 34, { head: true, color: TH.blue });
          ctx.restore();
        }
        if (l.kind === 'share' && d >= 0) {
          const p = H.clamp(d / 0.25), bob = Math.sin(d * 6) * 6;
          if (spec.next) { const s = '🔒 NEXT: LEVEL ' + (spec.level + 1) + ' · ' + spec.next; ctx.save(); ctx.globalAlpha *= p; shape(ctx, rr(70, 990, 580, 58, 14), { fill: TH.ink, k: 665, w: 0.6 }); text(ctx, s, 360, 1020, fit(ctx, s, 28, 540, true), { head: true, color: '#fff' }); ctx.restore(); }
          ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 60 + bob);
          shape(ctx, rr(40, 1070, 640, 150, 24), { fill: panel, k: 660, w: 1.1 });
          text(ctx, l.text, 360, 1145, 38, { head: true, maxW: 580 });
          ctx.restore();
        }
      });
      if (intro && t >= (intro.i === 0 ? 0 : intro.t0) && t < intro.t1) vsCard(ctx, t);
      if (comic) { ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#fff'; ctx.strokeRect(0, 0, W, HH); ctx.lineWidth = 6; ctx.strokeStyle = TH.ink; ctx.strokeRect(14, 14, W - 28, HH - 28); ctx.restore(); }
    }
    window.LESSON = { DURATION: D, explainer };
    window.scoreSound = function (k) {
      if (intro) { k.play('impact', intro.t0); k.play('whoosh', intro.t0 + 0.02, { dur: 0.3 }); k.play('stamp', intro.t0 + 0.18); k.play('powerup', intro.t0 + 0.3); k.play('swish', intro.t1 - 0.3); }
      L.forEach((l) => {
        const d = l.t1 - l.t0;
        if (l.kind === 'choose') {
          k.play('pop', l.t0); l.opts.forEach((_, i) => k.play('blip', l.t0 + 0.14 + i * 0.07, { minor: true }));
          if (l.secret != null) k.play('sparkle', l.t0 + d * 0.3);
          for (let x = l.t0 + 0.2; x < l.t0 + d * 0.7; x += 0.25) k.play('tick', x, { minor: true });
          k.play('select', l.t0 + d * 0.7);
        }
        if (l.kind === 'npc' || l.kind === 'you') k.play('pop', l.t0, { minor: true });
        if (l.kind === 'npc' && l.attack) k.play('thud', l.t0 + 0.05, { minor: true });
        if (l.hp) k.play('slap', l.t0 + 0.05);
        if (l.room) k.play('whoosh', l.t0, { dur: 0.35 });
        if (l.set && Object.values(l.set).some((s) => s.x != null)) for (let j = 0; j < 4; j++) k.play('tock', l.t0 + j * 0.13, { minor: true });
        if (l.kind === 'act') { k.play('swish', l.t0); for (let j = 0; j < (l.plates || 0); j++) k.play('tock', l.t0 + (j + 0.5) * d / l.plates, { minor: true }); }
        if (l.kind === 'fail' || l.kind === 'lose') { k.play('hurt', l.t0); k.play('impact', l.t0 + 0.02); if (extras.length) k.play('jump', l.t0 + 0.3, { minor: true }); }
        if (l.kind === 'respawn') { k.play('glitch', l.t0); k.play('whoosh', l.t0 + 0.08, { dur: 0.4 }); }
        if (l.kind === 'banner') { if (l.at) k.play('click', l.t0); else { k.play('impact', l.t0); k.play('stamp', l.t0 + 0.05); } }
        if (l.kind === 'qte') { for (let x = l.t0; x < l.t1; x += 0.125) k.play('blip', x, { minor: true }); }
        if (l.kind === 'plan') { k.play('paper', l.t0); (l.steps || []).forEach((_, j) => k.play('tick', l.t0 + 0.3 + j * 0.25, { minor: true })); }
        if (l.kind === 'win') {
          k.play('success', l.t0); for (let j = 0; j < (l.stars == null ? 3 : l.stars); j++) k.play('ding', l.t0 + 0.35 + j * 0.22, { f: ['C6', 'E6', 'G6'][j] });
          if (spec.goal) for (let j = 0; j < 6; j++) k.play('coin', l.t0 + 0.35 + j * 0.16, { minor: true });
        }
        if (l.kind === 'cliff') { k.play('riser', l.t0); k.play('impact', l.t0 + 0.6); }
        if (l.kind === 'share') k.play('select', l.t0);
      });
    };
  };
})();
