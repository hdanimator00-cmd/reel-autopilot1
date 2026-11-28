// Doctor Doom film, chapter 1 "Cold open". Units: world space, camera eye at y 0, floor at y 300, ceiling at y -1150.
// The ruler is always a hooded, armoured silhouette lit from behind (no comic costume, no logo).
(() => {
  const { shot } = FILM, PI = Math.PI;
  const GREEN = 'rgba(120,255,170,A)', WARM = 'rgba(255,150,70,A)';

  // ---------------------------------------------------------------- the throne hall (shared by 1.1 and later shots)
  function hall(S, t, o2 = {}) {
    const { g, P, card, plane, glow, rays, flame, motes, fog, STONE, depthBlur, hash, TAU } = S;
    const ZW = 3300, ZT = 2900, focus = ZT - S.cam.z;
    // back wall with the arched window
    card(-2000, -1700, 2000, 300, ZW, (c, w, h) => { c.fillStyle = c.createPattern(STONE, 'repeat'); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(6,10,12,0.78)'; c.fillRect(0, 0, w, h);
      const wx = w / 2 - 300, wy = 520, ww = 600, wh = 1100, arch = new Path2D(); arch.moveTo(wx, wy + wh); arch.lineTo(wx, wy + 300); arch.quadraticCurveTo(wx, wy - 40, wx + ww / 2, wy - 120); arch.quadraticCurveTo(wx + ww, wy - 40, wx + ww, wy + 300); arch.lineTo(wx + ww, wy + wh); arch.closePath();
      const gl = c.createRadialGradient(w / 2, wy + 500, 40, w / 2, wy + 450, 900); gl.addColorStop(0, '#f2fff4'); gl.addColorStop(0.18, '#8affb8'); gl.addColorStop(0.6, '#1d8a5a'); gl.addColorStop(1, '#06261c');
      c.fillStyle = gl; c.fill(arch); c.save(); c.clip(arch); c.strokeStyle = '#04100c'; c.lineWidth = 26;
      [w / 2 - 100, w / 2 + 100].forEach((x) => { c.beginPath(); c.moveTo(x, wy - 200); c.lineTo(x, wy + wh); c.stroke(); }); [wy + 260, wy + 620].forEach((y) => { c.beginPath(); c.moveTo(wx, y); c.lineTo(wx + ww, y); c.stroke(); });
      c.restore(); c.strokeStyle = '#020605'; c.lineWidth = 60; c.stroke(arch); }, { blur: depthBlur(ZW - S.cam.z, focus, 0.4) });
    const [wsx, wsy] = P(0, -650, ZW), [fx, fy] = P(0, 300, 600);
    rays(wsx, wsy - 60, fx, fy + 120, 1500, GREEN, 0.11 * (o2.light ?? 1), t, 11);
    // floor and the long carpet; green light pooled in front of the throne
    plane(300, -2000, 2000, S.cam.z + 40, ZW, '#0c0f0f');
    const rug = plane(300, -190, 190, S.cam.z + 40, ZT - 200, '#2c0d11');
    const [gx, gy, gk] = P(0, 300, ZT - 300); g.save(); g.translate(gx, gy); g.scale(1, 0.16); glow(0, 0, 2400 * gk, GREEN, 0.2); g.restore();
    // ceiling vaults between the pillar pairs
    plane(-1150, -2000, 2000, S.cam.z + 40, ZW, '#030505');
    // pillars, far to near; braziers on the inner faces; a banner on every other pillar
    const Z = []; for (let z = 450; z <= 2650; z += 340) Z.push(z);
    Z.slice().reverse().forEach((z, ri) => [-1, 1].forEach((side) => {
      const d = z - S.cam.z; if (d < 60) return; const x = side * 560, bl = depthBlur(d, focus, 0.8), near = S.clamp(1 - d / 2600);
      card(x - 85, -1150, x + 85, 300, z, (c, w, h) => { c.fillStyle = c.createPattern(STONE, 'repeat'); c.fillRect(0, 0, w, h);
        const sh = c.createLinearGradient(0, 0, w, 0); const inner = side < 0 ? 1 : 0; sh.addColorStop(inner ? 0 : 1, 'rgba(0,0,0,0.85)'); sh.addColorStop(inner ? 1 : 0, 'rgba(0,0,0,0.25)'); c.fillStyle = sh; c.fillRect(0, 0, w, h);
        const vt = c.createLinearGradient(0, 0, 0, h); vt.addColorStop(0, 'rgba(0,0,0,0.85)'); vt.addColorStop(0.5, 'rgba(0,0,0,0.1)'); vt.addColorStop(1, 'rgba(0,0,0,0.6)'); c.fillStyle = vt; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = 'lighter'; const rim = c.createLinearGradient(inner ? w : 0, 0, inner ? w - 26 : 26, 0); rim.addColorStop(0, 'rgba(90,255,160,0.55)'); rim.addColorStop(1, 'rgba(90,255,160,0)'); c.fillStyle = rim; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = 'source-over'; c.fillStyle = '#050707'; c.fillRect(-14, 0, w + 28, 70); c.fillRect(-18, h - 60, w + 36, 60);                          // capital and base
        if ((Z.length - 1 - ri) % 2 === 0) { const bx = inner ? w - 10 : -110, sway = Math.sin(t * 0.8 + z) * 4;                                                      // banner
          c.fillStyle = '#0d2a1c'; c.beginPath(); c.moveTo(bx, 160); c.lineTo(bx + 120, 160); c.lineTo(bx + 120 + sway, 760); c.lineTo(bx + 60 + sway, 700); c.lineTo(bx + sway, 760); c.closePath(); c.fill();
          c.strokeStyle = 'rgba(200,170,90,0.35)'; c.lineWidth = 4; c.stroke(); c.fillStyle = 'rgba(200,170,90,0.28)'; c.beginPath(); c.arc(bx + 60 + sway * 0.6, 380, 34, 0, TAU); c.fill(); } },
        { blur: bl });
      const [tx, ty, tk] = P(x - side * 95, -120, z - 10); if (tx > -200 && tx < S.W + 200) {                                                                            // brazier
        g.save(); if (bl > 1) g.filter = `blur(${bl.toFixed(1)}px)`; g.fillStyle = '#050505'; g.beginPath(); g.moveTo(tx - 26 * tk, ty); g.lineTo(tx + 26 * tk, ty); g.lineTo(tx + 12 * tk, ty + 40 * tk); g.lineTo(tx - 12 * tk, ty + 40 * tk); g.fill(); g.restore();
        flame(tx, ty, 34 * tk, t, z + side); }
      if (o2.fogEvery && ri % 2 === 0) fog(240, z, t, 'rgba(70,120,100,0.5)', 0.08 + near * 0.06);
    }));
    // the throne and its ruler
    ruler(S, t, ZT, o2.eyes ?? 0, focus);
    fog(280, ZT - 400, t, 'rgba(90,200,140,0.6)', 0.16); fog(260, 1400, t * 0.7, 'rgba(60,110,95,0.6)', 0.1, -1);
    motes(260, { x0: -500, x1: 500, y0: -1000, y1: 300, z0: Math.max(S.cam.z + 80, 200), z1: ZW - 100 }, t, { speed: 0.03, fall: 0.08, size: 2.4, alpha: 0.55,
      light: (x, y, z) => S.clamp(1 - Math.abs(x) / (260 + (ZW - z) * 0.25)) * S.clamp((z - 300) / 2000) });
  }

  // the throne (lit stone, green rim from the window) and the ruler seated on it, modelled with warm brazier light from both sides
  function ruler(S, t, z, eyes, focus) {
    const { card, glow, P, depthBlur, STONE } = S, br = Math.sin(t * 1.15) * 2.5, SH = 470 + br;
    card(-300, -860, 300, 300, z, (c, w, h) => {
      const throne = new Path2D(); throne.moveTo(100, 1000); throne.lineTo(100, 330); throne.lineTo(150, 250); throne.lineTo(185, 290); throne.lineTo(240, 120); throne.lineTo(300, 20); throne.lineTo(360, 120);
      throne.lineTo(415, 290); throne.lineTo(450, 250); throne.lineTo(500, 330); throne.lineTo(500, 1000); throne.closePath();
      throne.moveTo(60, 820); throne.lineTo(170, 800); throne.lineTo(170, 1000); throne.lineTo(60, 1000); throne.closePath(); throne.moveTo(430, 800); throne.lineTo(540, 820); throne.lineTo(540, 1000); throne.lineTo(430, 1000); throne.closePath();
      const dais = new Path2D(); dais.moveTo(0, 1160); dais.lineTo(600, 1160); dais.lineTo(580, 1080); dais.lineTo(20, 1080); dais.closePath(); dais.moveTo(40, 1080); dais.lineTo(560, 1080); dais.lineTo(545, 1000); dais.lineTo(55, 1000); dais.closePath();
      c.save(); c.filter = 'blur(12px)'; c.fillStyle = 'rgba(110,255,170,0.85)'; c.fill(throne); c.restore();                                                       // window light around the throne
      [throne, dais].forEach((p) => { c.save(); c.clip(p); c.fillStyle = c.createPattern(STONE, 'repeat'); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(3,6,6,0.82)'; c.fillRect(0, 0, w, h);
        const side = c.createLinearGradient(0, 0, w, 0); side.addColorStop(0, 'rgba(255,140,60,0.16)'); side.addColorStop(0.3, 'rgba(0,0,0,0)'); side.addColorStop(0.7, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(255,140,60,0.16)');
        c.globalCompositeOperation = 'lighter'; c.fillStyle = side; c.fillRect(0, 0, w, h); c.restore(); });
      c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 6; [230, 300, 370].forEach((x) => { c.beginPath(); c.moveTo(x, 260); c.lineTo(x, 780); c.stroke(); });            // carved grooves
      // the figure
      const fig = new Path2D(); fig.moveTo(190, 1000); fig.lineTo(205, 880); fig.lineTo(160, 760); fig.quadraticCurveTo(140, SH + 30, 205, SH); fig.lineTo(258, SH - 14);
      fig.quadraticCurveTo(236, 380, 300, 300 + br * 0.4); fig.quadraticCurveTo(364, 380, 342, SH - 14); fig.lineTo(395, SH); fig.quadraticCurveTo(460, SH + 30, 440, 760); fig.lineTo(395, 880); fig.lineTo(410, 1000); fig.closePath();
      c.save(); c.filter = 'blur(5px)'; c.fillStyle = 'rgba(255,150,70,0.55)'; c.fill(fig); c.restore();                                                             // warm rim from the braziers
      c.save(); c.translate(300, 650); c.scale(0.985, 0.99); c.translate(-300, -650); c.fillStyle = '#0a0b0c'; c.fill(fig); c.clip(fig);
      c.globalCompositeOperation = 'lighter'; [[150, 'rgba(255,140,60,0.2)'], [450, 'rgba(255,140,60,0.2)'], [300, 'rgba(110,255,170,0.06)']].forEach(([x, col]) => { const gr = c.createRadialGradient(x, 640, 10, x, 640, 220); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
      c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(0,0,0,0.65)'; c.lineWidth = 5; [[235, 560, 215, 990], [270, 600, 262, 995], [330, 600, 338, 995], [365, 560, 385, 990]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d) / 2 + 8, (b + e) / 2, d, e); c.stroke(); }); // cloak folds
      c.restore();
      [[212, SH + 6], [388, SH + 6]].forEach(([x, y]) => { const gr = c.createLinearGradient(x, y - 30, x, y + 30); gr.addColorStop(0, '#59605f'); gr.addColorStop(0.5, '#1b1f20'); gr.addColorStop(1, '#0a0c0c');  // pauldrons
        c.fillStyle = gr; c.beginPath(); c.ellipse(x, y, 46, 30, 0, Math.PI, 0); c.lineTo(x + 46, y + 10); c.lineTo(x - 46, y + 10); c.fill(); c.strokeStyle = 'rgba(255,170,90,0.35)'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 46, 30, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); });
      [[175, 745], [425, 745]].forEach(([x, y]) => { const gr = c.createLinearGradient(x, y - 20, x, y + 20); gr.addColorStop(0, '#4c5352'); gr.addColorStop(1, '#0c0e0e'); c.fillStyle = gr; c.beginPath(); c.roundRect(x - 26, y - 18, 52, 36, 8); c.fill(); }); // gauntlets
      c.fillStyle = '#000'; c.beginPath(); c.ellipse(300, 420 + br * 0.4, 46, 62, 0, 0, Math.PI * 2); c.fill();                                                          // the dark inside the hood
      const mk = c.createLinearGradient(270, 380, 330, 470); mk.addColorStop(0, '#6e7574'); mk.addColorStop(0.45, '#2a2f30'); mk.addColorStop(1, '#0d0f10');               // the iron mask
      c.fillStyle = mk; c.beginPath(); c.moveTo(268, 392 + br * 0.4); c.quadraticCurveTo(300, 372 + br * 0.4, 332, 392 + br * 0.4); c.lineTo(326, 452 + br * 0.4); c.quadraticCurveTo(300, 476 + br * 0.4, 274, 452 + br * 0.4); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.9)'; [[-14, 0], [14, 0]].forEach(([dx]) => c.fillRect(300 + dx - 9, 412 + br * 0.4, 18, 4)); c.fillRect(288, 446 + br * 0.4, 24, 3);
      if (eyes > 0) { c.save(); c.shadowColor = '#7dffb0'; c.shadowBlur = 16; c.fillStyle = `rgba(170,255,200,${eyes})`; [-14, 14].forEach((dx) => c.fillRect(300 + dx - 8, 412.5 + br * 0.4, 16, 3)); c.restore(); }
    }, { blur: depthBlur(z - S.cam.z, focus, 0.3) });
    if (eyes > 0) { const [ex, ey, ek] = P(0, -860 + 414 * 1160 / 1160, z); glow(ex, ey, 420 * ek, 'rgba(120,255,170,A)', 0.14 * eyes); }
  }

  // 1.1 — slow push through the hall toward the throne
  // ---------------------------------------------------------------- 1.1, cut on the narration: the city he rules, the power he took, the heroes he beat
  const TAU2 = PI * 2;
  function bolt(g, x0, y0, x1, y1, seed, w, col, glowCol) { const n = 14, pts = [[x0, y0]], H = FILM.hash, L = Math.hypot(x1 - x0, y1 - y0);
    for (let i = 1; i < n; i++) { const u = i / n, j = (1 - Math.abs(u - 0.5) * 2) * L * 0.09; pts.push([x0 + (x1 - x0) * u + (H(seed + i) - 0.5) * j * 2, y0 + (y1 - y0) * u + (H(seed * 3 + i) - 0.5) * j]); } pts.push([x1, y1]);
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
    [[w * 5, glowCol, 0.22], [w * 2, glowCol, 0.55], [w * 0.7, col, 1]].forEach(([lw, c, a]) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); });
    g.restore(); }
  function ring(S, x, y, z, r, a, col) { if (a <= 0) return; const [sx, sy, k] = S.P(x, y, z), g = S.g; g.save(); g.globalCompositeOperation = 'lighter'; g.filter = 'blur(4px)';
    g.strokeStyle = col.replace('A', a); g.lineWidth = Math.max(2, 26 * k * a); g.beginPath(); g.ellipse(sx, sy, r * k, r * k * 0.3, 0, 0, TAU2); g.stroke(); g.restore(); }
  const kick = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.exp(-(t - t0) / d * 3));
  function shake(S, t, hits, amt) { let a = 0; hits.forEach((h) => { a += kick(t, h, 0.45); }); S.cam.x += Math.sin(t * 71) * a * amt; S.cam.y += Math.cos(t * 57) * a * amt * 0.7; }
  const DOOM = { eyes: 0.9, wind: 1 };
  const pop = (S, t, t0, col, amp = 0.45, d = 0.35) => { const a = t < t0 ? 0 : Math.exp(-(t - t0) / d * 3) * amp; if (a > 0.01) { S.g.fillStyle = `rgba(${col},${a})`; S.g.fillRect(0, 0, S.W, S.H); } };

  // A: the capital at night, robot guards marching down the street towards us, searchlights sweeping from the castle
  function beatCity(S, t, lt, D) { const { cam, lerp, ez, g, P } = S, k = ez(lt / D);
    cam.y = lerp(60, -120, k); cam.z = lerp(-300, -1100, k); cam.tilt = lerp(-0.02, 0.07, k); cam.x = Math.sin(t * 0.7) * 20;
    K.sky('#04060c', '#0c1424', '#1c2838', { stars: 160, moon: [S.W * 0.8, S.BAR + 120, 30], t, clouds: 0.55 });
    K.hill(0, 300, 9200, 3400, 1500, '#16201c'); K.castle(0, -1150, 10000, 2.8, '#6a6c76');
    const [cx, cy] = P(0, -2400, 10000);                                                                       // searchlights
    g.save(); g.globalCompositeOperation = 'lighter'; [0, 1].forEach((i) => { const a = Math.sin(t * 0.9 + i * 2.2) * 0.55 + (i ? 0.25 : -0.25), [tx, ty] = P(Math.sin(a) * 5000, 300, 3000 + Math.cos(a) * 1500);
      const gr = g.createLinearGradient(cx, cy, tx, ty); gr.addColorStop(0, 'rgba(170,255,210,0.28)'); gr.addColorStop(1, 'rgba(170,255,210,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx - 6, cy); g.lineTo(tx - 150, ty); g.lineTo(tx + 150, ty); g.lineTo(cx + 6, cy); g.closePath(); g.fill(); }); g.restore();
    K.ground(300, '#1c1e22'); const rq = S.plane(301, -520, 520, cam.z + 30, 9000, '#2a2a2e'); if (rq) K.tile(g, rq, 0.5);
    const walls = ['#b8a888', '#a89078', '#9aa0a0', '#b09a7a'];
    for (let i = 8; i >= 0; i--) [-1, 1].forEach((sd) => { const z = 200 + i * 900, x = sd < 0 ? -1240 : 560;
      K.cottage(x, 300, z, { w: 680, d: 800, h: 760 + (i % 3) * 150, roofH: 240, wall: walls[(i + (sd > 0)) % 4], roof: '#4a2a22', lit: 1, beam: '#24180e' });
      const bx = sd < 0 ? -555 : 555, bz = z + 380, wv = (y) => Math.sin(t * 3 + i + y * 0.01) * 18;                        // a long green banner on every house
      const q = [[bx, -300, bz - 90], [bx, -300, bz + 90], [bx + sd * 0 + wv(1), 140, bz + 90], [bx + wv(1), 220, bz], [bx + wv(1), 140, bz - 90]].map(([x2, y2, z2]) => P(x2 + (sd < 0 ? 0 : 0), y2, z2));
      if (q.every((p) => p[3] > 20)) { g.fillStyle = '#1a5a36'; g.beginPath(); q.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); g.strokeStyle = '#c8a850'; g.lineWidth = 2; g.stroke(); } });
    const L = []; for (let r = 0; r < 6; r++) [-230, 230].forEach((x) => L.push(['guard', x, 900 + r * 520 - lt * 180, { move: 'walk', seed: 0, turn: 0, eyes: 0.9 }]));
    L.push(['villagerF', lerp(-300, -620, S.seg(lt, 0.2, 1.6)), 700, { move: S.seg(lt, 0.2, 1.6) < 1 ? 'run' : 'idle', turn: -PI / 2 }]);
    K.crowd3(L, 300, t, { key: ['#c8ffe0', 1.4, -1], rim: ['#8affc0', 2], amb: 0.3 });
    return { bloom: 0.55, shadow: '#c6d0dc', vignette: 0.7, cover: 0 }; }

  // B1: on a crag in a storm he rises into the air, arms open, and the sky's lightning pours into him
  function beatGods(S, t, lt, s0) { const { cam, lerp, ez, g, P } = S, hits = [4.62, 5.18].map((x) => x - s0);
    cam.y = 80; cam.z = lerp(-200, 200, ez(lt / 2.5)); cam.tilt = 0.1; shake(S, lt, hits, 26);
    K.sky('#0c0614', '#2a1838', '#6a3a40', { t, clouds: 0.9 });
    const [mx, my] = P(-200, -4000, 9000); S.glow(mx, my, 900, 'rgba(255,200,120,A)', 0.4 + 0.4 * kick(lt, hits[0]) + 0.4 * kick(lt, hits[1]));
    K.ridge(14000, 300, 2600, 5, '#1a1424', { sharp: 1, blur: 2 }); K.ridge(6000, 300, 900, 8, '#120e18', { sharp: 1 });
    S.plane(300, -40000, 40000, cam.z + 30, 30000, '#0e0a10');
    const lift = 300 * ez(S.seg(lt, 0.15, 2.0)), x = -100, z = 1050, [hx, hy] = P(x, 300 - lift - 160, z);
    hits.forEach((h, i) => { const a = S.seg(lt, h - 0.08, h) * (1 - S.seg(lt, h + 0.25, h + 0.7)); if (a > 0) { g.save(); g.globalAlpha = a; bolt(g, hx + (i ? 500 : -600), S.BAR, hx, hy, 11 + i * 7, 9, '#fffbe8', '#ffc860'); bolt(g, hx + (i ? -300 : 380), S.BAR - 50, hx, hy, 19 + i * 5, 6, '#fffbe8', '#ffd890'); g.restore(); } });
    const a2 = 0.5 + 0.5 * (kick(lt, hits[0], 0.9) + kick(lt, hits[1], 0.9)); S.glow(hx, hy, 380, 'rgba(255,210,120,A)', 0.55 * a2);
    for (let i = 0; i < 3; i++) ring(S, x, 300 - lift * 0.15, z, 200 + ((lt * 400 + i * 260) % 900), 0.4 * (1 - ((lt * 400 + i * 260) % 900) / 900), 'rgba(255,200,120,A)');
    K.embers(t, 120, { x0: -900, x1: 700, y0: -1200, y1: 300, z0: 900, z1: 2400 }, { col: 'rgba(255,200,110,A)' });
    K.c3('ruler', x, 300 - lift, z, t, { ...DOOM, move: 'spell', turn: 0.15, key: ['#ffd890', 2, 1], rim: ['#ffe0a0', 4], amb: 0.35, shadow: false, eyes: 0.9 + a2 * 0.1 });
    pop(S, t, hits[0] + s0, '255,230,170'); pop(S, t, hits[1] + s0, '255,230,170');
    return { bloom: 0.75, shadow: '#e8d8d0', vignette: 0.7, cover: 0 }; }

  // B2: close, low: golden power streams into his chest, the eyes flare
  function beatAbsorb(S, t, lt, D) { const { cam, lerp, ez, g, P } = S; cam.y = -120; cam.z = lerp(1050, 1160, ez(lt / D)); cam.x = lerp(-40, 30, ez(lt / D)); cam.tilt = 0.12;
    K.sky('#0c0614', '#2a1838', '#5a3040', { t, clouds: 0.9 });
    const x = -100, z = 1500, [hx, hy] = P(x, 300 - 380 - 110, z);
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 110; i++) { const ph = (S.hash(i) + lt * 0.8) % 1, an = S.hash(i + 5) * PI * 2, r = (1 - ph) * 900; g.fillStyle = `rgba(255,${200 + (i % 50)},110,${ph * 0.9})`;
      g.beginPath(); g.arc(hx + Math.cos(an) * r, hy + Math.sin(an) * r * 0.75, 2 + ph * 4, 0, PI * 2); g.fill(); } g.restore();
    S.glow(hx, hy, 520, 'rgba(255,200,110,A)', 0.5 + 0.2 * Math.sin(t * 14));
    K.c3('ruler', x, 300 - 380, z, t, { ...DOOM, move: 'spell', turn: 0.1, key: ['#ffd890', 2.2, 1], rim: ['#ffe0a0', 4], amb: 0.3, shadow: false, eyes: 1 });
    return { bloom: 0.8, shadow: '#e8d8d0', vignette: 0.75, cover: 0 }; }

  // C/D/E: the heroes charge across a ruined square; his shield takes their blows; one blast throws them back; he walks away through the smoke
  const HEROES = [['avSoldier', 0], ['avThunder', 1], ['avGiant', 2], ['avSpy', 3], ['avArcher', 4], ['avInventor', 5]];
  function arena(S, t) { const { g } = S; K.sky('#1a0c10', '#6a2a20', '#d07040', { sun: [S.W * 0.3, S.CY - 40, 60], t, clouds: 0.7 });
    K.ridge(12000, 300, 1400, 3, '#2a1418', { blur: 2 });
    [[-3200, 4200, 520, 1500], [-1800, 5200, 400, 2100], [1400, 4800, 600, 1300], [2900, 3900, 460, 1900], [4200, 5600, 520, 1100]].forEach(([x, z, w, h]) => {
      K.box(x, x + w, 300 - h, 300, z, z + 300, '#4a3a36', { light: { x: -0.7, y: -0.5 } }); K.box(x + w * 0.2, x + w * 0.5, 300 - h - 220, 300 - h, z, z + 300, '#4a3a36', { light: { x: -0.7, y: -0.5 } }); });
    K.ground(300, '#3a2a24'); K.smoke(-1400, 260, 3600, t, 260, 'rgba(60,40,36,A)', 0.4); K.smoke(1800, 260, 3200, t + 3, 300, 'rgba(60,40,36,A)', 0.4);
    K.embers(t, 160, { x0: -2400, x1: 2400, y0: -1400, y1: 300, z0: 600, z1: 3600 }); }
  function beatBattle(S, t, lt, s0, tBlast, tWalk) { const { cam, lerp, ez, g, P } = S, lb = tBlast - s0, lw = tWalk - s0;
    const walking = lt >= lw, blast = S.seg(lt, lb, lb + 0.25);
    if (!walking) { cam.y = 170; cam.z = lerp(380, 560, ez(S.seg(lt, 0, lw))); cam.x = lerp(-260, 60, ez(S.seg(lt, 0, lb))); cam.tilt = 0.02; }
    else { const k = ez(S.seg(lt, lw, lw + 1.6)); cam.y = 150; cam.z = lerp(700, 560, k); cam.x = lerp(-520, -560, k); cam.tilt = 0.04; }
    shake(S, lt, [lb, lb + 0.05], 34); arena(S, t);
    const dx = -560, dz = 1700, shield = S.seg(lt, 0.25, 0.6) * (1 - blast);
    // the heroes: charge from the right, then are thrown back
    const L = HEROES.map(([n, i]) => { const run = S.seg(lt, 0.1 + i * 0.07, lb), x0 = 900 + i * 240, z = 1300 + (i % 3) * 320, archer = n === 'avArcher', fly = n === 'avInventor';
      let x = archer ? x0 + 300 : lerp(x0 + 500, -140 + i * 90, ez(run)), move = archer ? 'interact' : run < 1 ? 'run' : 'push', y = fly ? 300 - 200 - Math.sin(t * 3) * 20 : 300;
      if (lt > lb) { const b = ez(S.seg(lt, lb, lb + 0.8)); x += b * (420 + i * 70); move = b < 0.6 ? 'hit' : 'death'; y = fly ? lerp(y, 300, b) : 300; }
      return [n, x, z, { move, turn: -PI / 2, y, seed: i, shadow: !fly }]; });
    if (walking) L.push(['ruler', dx, lerp(dz, 1250, ez(S.seg(lt, lw, lw + 2.2))), { ...DOOM, move: 'walk', speed: 0.7, turn: 0.05 }]);
    else L.push(['ruler', dx, dz, { ...DOOM, move: lt > lb - 0.15 ? 'push' : 'spell', turn: PI / 2 - 0.2 }]);
    // archer's arrows and the thunder god's lightning, both breaking on the shield
    if (!walking && lt < lb) { const [sx, sy, sk] = P(dx + 120, 140, dz); for (let i = 0; i < 4; i++) { const ph = (lt * 1.6 + i * 0.25) % 1, [ax, ay] = P(lerp(1500, dx + 260, ph), lerp(120, 150, ph), lerp(1600, dz, ph));
        g.strokeStyle = '#f0e4c8'; g.lineWidth = 3; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + 90 * sk, ay - 3); g.stroke(); g.strokeStyle = 'rgba(255,240,200,0.3)'; g.lineWidth = 6; g.beginPath(); g.moveTo(ax + 90 * sk, ay - 3); g.lineTo(ax + 260 * sk, ay - 8); g.stroke(); if (ph > 0.9) S.glow(ax, ay, 60, 'rgba(160,255,200,A)', 0.8); }
      const th = S.seg(lt, 0.9, 1.0) * (1 - S.seg(lt, 1.25, 1.5)); if (th > 0) { const [tx, ty] = P(1140, 80, 1620); g.save(); g.globalAlpha = th; bolt(g, tx, ty, sx + 30, sy, 41, 7, '#f0f6ff', '#90b8ff'); g.restore(); S.glow(sx + 30, sy, 160, 'rgba(160,200,255,A)', th); } }
    K.crowd3(L, 300, t, { key: ['#ffb070', 1.8, -1], rim: ['#ffd0a0', 2.4], amb: 0.45 });
    if (shield > 0) { const [sx, sy, sk] = P(dx, 300, dz); g.save(); g.globalCompositeOperation = 'lighter'; const r = 330 * sk; const gr = g.createRadialGradient(sx, sy - r * 0.6, r * 0.6, sx, sy - r * 0.6, r * 1.15);
      gr.addColorStop(0, 'rgba(90,255,170,0)'); gr.addColorStop(0.85, `rgba(90,255,170,${0.35 * shield})`); gr.addColorStop(1, 'rgba(90,255,170,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy - r * 0.15, r * 1.1, r * 1.25, 0, PI, 0); g.fill();
      g.strokeStyle = `rgba(180,255,210,${0.5 * shield})`; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(sx, sy - r * 0.15, r * 1.1 * (0.3 + i * 0.14), r * 1.25, 0, PI, 0); g.stroke(); } g.restore(); }
    for (let i = 0; i < 3; i++) ring(S, dx, 290, dz, 150 + S.seg(lt, lb + i * 0.07, lb + 0.9 + i * 0.07) * 2600, 0.9 * (1 - S.seg(lt, lb + i * 0.07, lb + 0.9 + i * 0.07)) * (lt > lb + i * 0.07 ? 1 : 0), 'rgba(140,255,190,A)');
    if (lt > lb) { const [sx, sy] = P(dx + 100, 160, dz); S.glow(sx, sy, 600, 'rgba(150,255,190,A)', 0.5 * kick(lt, lb, 0.5)); K.smoke(dx + 700, 260, dz + 200, t, 380, 'rgba(90,70,60,A)', 0.5 * S.seg(lt, lb, lb + 0.6)); }
    pop(S, t, tBlast, '200,255,220', 0.5);
    return { bloom: 0.6, shadow: '#eed6c8', vignette: 0.7, cover: 0 }; }

  shot('1.1', (S, t, u, s) => { 
    const tGods = s.words[10].start - 0.1, tOnce = s.words.find((w) => w.word.startsWith('more')).start - 0.15, tHeroes = s.words.find((w) => w.word === 'stood').start - 0.45;
    const tBlast = s.words.find((w) => w.word.startsWith('Earth')).start + 0.1, tWalk = s.words.find((w) => w.word === 'walked').start - 0.25, lt = t - s.start;
    if (t < tGods) { const r = beatCity(S, t, lt, tGods - s.start); K.fadeIn(t, 0, 1.0); return r; }
    if (t < tOnce) return beatGods(S, t, t - tGods, tGods);
    if (t < tHeroes) return beatAbsorb(S, t, t - tOnce, tHeroes - tOnce);
    return beatBattle(S, t, t - tHeroes, tHeroes, tBlast, tWalk); });

  shot('default', (S, t, u) => { S.cam.z = 1200 + u * 200; hall(S, t, { eyes: 0.6 }); return {}; });

  // test: the whole cast in a studio (render.py doom 1 --sheet --shot cast)
  shot('cast', (S, t, u) => { const { cam } = S; cam.y = 120; cam.z = -250; cam.tilt = 0.02; K.sky('#1a1c20', '#2a2d33', '#3a3d44'); K.ground(300, '#202226');
    const names = Object.keys(K.C3), moves = ['idle', 'walk', 'talk', 'kneel', 'spell', 'torch', 'formalwalk', 'sit', 'pickup', 'crouch'];
    const list = names.map((n, i) => { const row = i < 12 ? 0 : 1, col = i % 12; return [n, -1650 + col * 300 + row * 150, row ? 1450 : 850, { move: n === 'horse' ? 'walk' : moves[(i + Math.floor(u * 3)) % moves.length], turn: (col % 3 - 1) * 0.6 }]; });
    K.crowd3(list.filter((q) => q[2] > 1000), 300, t, { key: ['#ffc090', 2.2, -1], rim: ['#ffd8b0', 3], amb: 0.5 });
    K.crowd3(list.filter((q) => q[2] < 1000), 300, t, { key: ['#ffc090', 2.2, -1], rim: ['#ffd8b0', 3], amb: 0.5 });
    return { bloom: 0.3, vignette: 0.4 }; });

  const wt = (s, w) => { const x = s.words.find((q) => q.word.toLowerCase().replace(/[^a-z']/g, '').startsWith(w)); return x ? x.start : s.start; };

  // 1.2 — three quick images: the scientist's lab, the sorcerer's hand, the king's crown (cuts on the words)
  // ---------------------------------------------------------------- 1.2 the scientist (lab), the sorcerer (rune circle), the king (court), the saviour (the world in his hand)
  function sorcery(S, t, lt, D) { const { cam, lerp, ez, g, P } = S, k = ez(lt / D); cam.x = lerp(-380, 300, k); cam.y = 60; cam.z = lerp(250, 420, k); cam.tilt = 0.04;
    K.room(-1600, 1600, -1100, 300, 2600, '#141a1c', '#0a0d0e', { tex: S.STONE, texA: 0.3 });
    const x = 0, z = 1500, spin = t * 0.6;
    g.save(); g.globalCompositeOperation = 'lighter'; [380, 300, 210].forEach((R, r) => { const pts = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU2 + spin * (r % 2 ? -1 : 1); pts.push(P(x + Math.cos(a) * R, 299, z + Math.sin(a) * R)); }
      g.strokeStyle = `rgba(120,255,180,${0.55 - r * 0.1})`; g.lineWidth = 4 - r; g.shadowColor = '#7dffb0'; g.shadowBlur = 16; g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU2 + spin * (r % 2 ? -1 : 1), [px, py, pk] = P(x + Math.cos(a) * (R - 30), 299, z + Math.sin(a) * (R - 30)); g.fillStyle = 'rgba(160,255,200,0.8)'; g.fillRect(px - 5 * pk, py - 2 * pk, 10 * pk, 4 * pk); } }); g.restore();
    const [fx, fy] = P(x, 300, z); g.save(); g.translate(fx, fy); g.scale(1, 0.3); S.glow(0, 0, 700, 'rgba(90,255,160,A)', 0.4); g.restore();
    // books and scrolls orbiting him
    const books = []; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU2 + t * 0.9, bx = x + Math.cos(a) * 420, bz = z + Math.sin(a) * 300, by = 0 + Math.sin(t * 2 + i) * 40; books.push([bz, () => { const [sx, sy, sk] = P(bx, by, bz); if (sk <= 0) return;
      g.save(); g.translate(sx, sy); g.rotate(Math.sin(t + i) * 0.4); g.fillStyle = ['#5a2a1c', '#2a3a5a', '#4a3a1a'][i % 3]; g.fillRect(-30 * sk, -22 * sk, 60 * sk, 44 * sk); g.fillStyle = '#e8dcc0'; g.fillRect(-26 * sk, -18 * sk, 52 * sk, 36 * sk);
      g.strokeStyle = 'rgba(40,30,20,0.6)'; g.lineWidth = 1; for (let l = 0; l < 4; l++) { g.beginPath(); g.moveTo(-20 * sk, (-10 + l * 7) * sk); g.lineTo(20 * sk, (-10 + l * 7) * sk); g.stroke(); } g.restore(); S.glow(sx, sy, 70 * sk, 'rgba(120,255,180,A)', 0.4); }]); }
    books.filter((b) => b[0] > z).sort((a, b) => b[0] - a[0]).forEach((b) => b[1]());
    for (let i = 0; i < 2; i++) { const [hx, hy] = P(x + (i ? 150 : -150), 300 - 230, z - 20), [tx, ty] = P(x + (i ? 380 : -380) * Math.cos(t * 3 + i), -380 + Math.sin(t * 5 + i) * 90, z - 100); bolt(g, hx, hy, tx, ty, Math.floor(t * 12) + i * 9, 3, '#e8fff0', '#60ffa0'); }
    K.c3('ruler', x, 300, z, t, { ...DOOM, move: 'spell', turn: 0.08, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.2 });
    books.filter((b) => b[0] <= z).sort((a, b) => b[0] - a[0]).forEach((b) => b[1]());
    K.embers(t, 120, { x0: -900, x1: 900, y0: -900, y1: 300, z0: 800, z1: 2200 }, { col: 'rgba(150,255,200,A)', size: 2 });
    return { bloom: 0.7, shadow: '#c4d6cf', vignette: 0.75, cover: 0 }; }
  function court(S, t, lt, D, tTyrant) { const { cam, lerp, ez } = S, k = ez(lt / D); cam.z = lerp(900, 1500, k); cam.y = lerp(-80, -200, k); cam.x = 0;
    shake(S, t, [tTyrant], 14); hall(S, t, { eyes: 0.9 });
    const slam = S.seg(t, tTyrant - 0.15, tTyrant), L = [];
    for (let i = 0; i < 4; i++) [-1, 1].forEach((sd) => L.push(['guard', sd * 360, 1800 + i * 260, { move: slam > 0 && slam < 1 ? 'push' : 'idle', turn: -sd * PI / 2, eyes: 0.9, seed: 0 }]));
    [[-200, 2150], [180, 2250], [-60, 2050]].forEach(([x, z], i) => L.push([['villager', 'delegate', 'villagerF'][i], x, z, { move: 'kneel', turn: PI, seed: i }]));
    K.crowd3(L, 300, t, { key: ['#ffb070', 1.6, -1], rim: ['#7dffb0', 2.5], amb: 0.25 });
    pop(S, t, tTyrant, '200,255,220', 0.18); return { bloom: 0.55, shadow: '#bfd2cb', vignette: 0.75, cover: 0 }; }
  function earthGlobe(g, x, y, r, t, a = 1) { g.save(); g.globalAlpha = a; const sg = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); sg.addColorStop(0, '#5ab0ff'); sg.addColorStop(0.7, '#1a4a9a'); sg.addColorStop(1, '#08183a');
    g.fillStyle = sg; g.beginPath(); g.arc(x, y, r, 0, TAU2); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(90,200,120,0.85)';
    for (let i = 0; i < 26; i++) { const lon = FILM.hash(i) * TAU2 + t * 0.6, lat = (FILM.hash(i + 9) - 0.5) * 2.4, cx2 = Math.sin(lon) * Math.cos(lat), vis = Math.cos(lon); if (vis < 0) continue;
      g.beginPath(); g.ellipse(x + cx2 * r, y + Math.sin(lat) * r * 0.9, r * 0.16 * vis * (0.6 + FILM.hash(i + 3)), r * 0.12 * (0.6 + FILM.hash(i + 5)), 0, 0, TAU2); g.fill(); }
    const sh = g.createLinearGradient(x - r, 0, x + r, 0); sh.addColorStop(0.55, 'rgba(0,0,20,0)'); sh.addColorStop(1, 'rgba(0,0,20,0.6)'); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(140,200,255,0.6)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * 1.02, 0, TAU2); g.stroke();
    g.strokeStyle = 'rgba(125,255,176,0.5)'; g.lineWidth = 1.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(x, y, r * 1.35, r * (0.25 + i * 0.12), t * 0.8 + i, 0, TAU2); g.stroke(); } g.restore(); }
  function saviour(S, t, lt, D, tWorld) { const { cam, lerp, ez, g, P } = S, k = ez(lt / D); cam.x = lerp(160, -120, k); cam.y = 120; cam.z = lerp(380, 520, k); cam.tilt = 0;
    K.sky('#02040a', '#0a1428', '#1a2a48', { stars: 220, t, clouds: 0.25 }); K.ridge(9000, 300, 900, 4, '#0a0e18', { sharp: 1 });
    S.plane(300, -40000, 40000, cam.z + 30, 30000, '#05070c'); for (let i = 0; i < 160; i++) { const [lx, ly, lk] = P((S.hash(i) - 0.5) * 9000, 300, 2600 + S.hash(i + 7) * 5000); S.g.fillStyle = 'rgba(255,200,120,0.8)'; S.g.fillRect(lx, ly, 2.4 * lk + 1, 2 * lk + 1); }
    K.box(-900, 900, 300 - 40, 300, 900, 1500, '#2a2c32');
    const x = 40, z = 1180; K.c3('ruler', x, 260, z, t, { ...DOOM, move: 'interact', turn: -0.35, key: ['#8ac8ff', 2, 1], rim: ['#7dffb0', 3], amb: 0.25 });
    const [hx, hy, hk] = P(x - 75, 260 - 120, z - 10), r = 44 * hk * (1 + 0.25 * S.seg(t, tWorld - 0.3, tWorld + 0.4)); S.glow(hx, hy - r * 0.4, r * 4, 'rgba(120,190,255,A)', 0.4 + 0.3 * S.seg(t, tWorld - 0.3, tWorld + 0.4));
    earthGlobe(g, hx, hy - r * 0.6, r, t); return { bloom: 0.6, shadow: '#c8d2e0', vignette: 0.75, cover: 0 }; }

  shot('1.2', (S, t, u, s) => { const { cam, lerp, ez, g, P, glow, TAU } = S, t2 = wt(s, 'sorcerer') - 0.25, t3 = wt(s, 'king') - 0.25, tAcc = wt(s, 'by') - 0.3, end = s.end + 0.4;
    if (t < t2) { const k = ez((t - s.start) / (t2 - s.start)); cam.x = lerp(-260, 220, k); cam.y = -120; cam.z = 0;               // lab: slide past humming machines
      K.room(-1400, 1400, -900, 300, 1800, '#101418', '#0a0c0e', { tex: S.STONE, texA: 0.25 });
      [[-900, 1500], [-380, 1300], [180, 1450], [760, 1250]].forEach(([x, z], i) => { K.box(x - 140, x + 140, -620, 300, z, z + 160, '#1d2328', { light: { x: 0.5, y: -0.6 } });
        for (let j = 0; j < 4; j++) { const [cx, cy, ck] = P(x, -480 + j * 150, z - 2), on = 0.5 + 0.5 * Math.sin(t * 6 + i * 2 + j); g.strokeStyle = `rgba(120,255,190,${0.35 + 0.5 * on})`; g.lineWidth = 6 * ck; g.beginPath(); g.ellipse(cx, cy, 90 * ck, 26 * ck, 0, 0, TAU); g.stroke(); glow(cx, cy, 160 * ck, 'rgba(90,255,170,A)', 0.12 * on); }
        const [tx, ty, tk] = P(x + 190, -200, z - 60); g.fillStyle = 'rgba(80,220,150,0.35)'; g.fillRect(tx - 18 * tk, ty - 160 * tk, 36 * tk, 300 * tk); });
      K.embers(t, 60, { x0: -800, x1: 800, y0: -600, y1: 200, z0: 600, z1: 1500 }, { col: 'rgba(170,255,220,A)', size: 2 });
      cam.y = 120; K.c3('ruler', 120, 300, 900, t, { move: 'interact', turn: -0.6, eyes: 0.7, key: ['#7dffb0', 1.8, 1], rim: ['#7dffb0', 3], amb: 0.15 }); K.fadeIn(t, s.start, 0.4);
      return { bloom: 0.55, shadow: '#bccfcb' }; }
    if (t < t3) return sorcery(S, t, t - t2, t3 - t2);
    if (t < tAcc) return court(S, t, t - t3, tAcc - t3, wt(s, 'tyrant'));
    return saviour(S, t, t - tAcc, end - tAcc, wt(s, 'world')); });

  // ---------------------------------------------------------------- 1.3 enemies fear him, his people cheer him, and then the name: close on the mask
  function closeDoom(S, t, lt) { const { cam, lerp, ez, g, P } = S; cam.x = lerp(-30, 20, ez(Math.min(1, lt / 3))); cam.y = 150; cam.z = lerp(2930, 2990, ez(Math.min(1, lt / 3))); cam.tilt = 0;
    K.sky('#0a0608', '#2a1214', '#5a2418', { t, clouds: 0.8 }); S.glow(S.W * 0.5, S.CY + 160, 900, 'rgba(255,120,60,A)', 0.35);
    K.embers(t, 160, { x0: -400, x1: 400, y0: -300, y1: 300, z0: 3000, z1: 3800 }, { col: 'rgba(255,170,90,A)' });
    K.c3('ruler', 0, 300, 3330, t, { ...DOOM, move: 'idle', turn: lerp(0.9, 0.05, ez(S.seg(lt, 0, 0.7))), key: ['#ffaa70', 2, -1], rim: ['#ffd0a0', 3], amb: 0.3, eyes: 0.6 + 0.4 * S.seg(lt, 0.5, 0.9) });
    const [ex, ey] = P(0, 300 - 178, 3330); S.glow(ex, ey, 260, 'rgba(125,255,176,A)', 0.5 * S.seg(lt, 0.5, 0.9) * (1 - 0.6 * S.seg(lt, 1.2, 2.5)));
    return { bloom: 0.6, shadow: '#e0d0c8', vignette: 0.8, cover: 0 }; }

  // 1.3 — the ruler on a castle balcony above a crowd: some shrink back, some lift their hands to him
  shot('1.3', (S, t, u, s) => { const { cam, lerp, ez } = S, tD = wt(s, 'doom') - 0.3, cheer = t > wt(s, 'people') - 0.2; if (t >= tD) return closeDoom(S, t, t - tD); cam.z = lerp(-200, 150, ez(u)); cam.y = 150; cam.x = lerp(-100, 60, ez(u)); cam.tilt = lerp(0.2, 0.26, ez(u));
    K.sky('#0b1320', '#3a3a52', '#7a5a52', { t }); K.ridge(14000, 300, 2600, 4, '#1a1f2a', { sharp: 1, snow: 'rgba(200,210,230,0.45)' });
    K.box(-1600, 1600, -2400, 300, 3400, 4000, '#2a2c31', { light: { x: -0.5, y: -0.7 }, windows: [[0.1, 0.25, 140, 220, 1], [0.32, 0.2, 140, 220, 0], [0.62, 0.25, 140, 220, 1], [0.84, 0.2, 140, 220, 1]], glowK: 0.6 });
    K.box(-460, 460, -900, -780, 3160, 3400, '#3a3c42', { light: { x: -0.5, y: -0.8 } }); K.box(-460, 460, -1000, -900, 3170, 3190, '#2a2c30');
    K.c3('ruler', 0, -900, 3300, t, { move: 'idle', turn: 0, eyes: 0.8, wind: 1, key: ['#ffaa70', 1.8, -1], rim: ['#ffd0a0', 3], amb: 0.25 });
    K.ground(300, '#1a1714', S.cam.z + 30, 3400);
    const crowd = []; for (let i = 0; i < 26; i++) { const afraid = i % 3 === 0; crowd.push([['villager', 'villagerF', 'oldwoman', 'child', 'villager'][i % 5], lerp(-1400, 1400, S.hash(i)), lerp(700, 2600, S.hash(i + 40)), { move: afraid ? (cheer ? 'idle' : 'crouch') : (cheer ? (i % 2 ? 'spell' : 'torch') : 'idle'), turn: PI + (S.hash(i + 3) - 0.5) * 0.6, seed: i }]); }
    K.crowd3(crowd.sort((a, b) => b[2] - a[2]), 300, t, { key: ['#ffaa70', 1.6, -1], rim: ['#ffc890', 2], amb: 0.2 });
    K.smoke(-1000, -2600, 3700, t, 140, 'rgba(70,70,80,A)', 0.25); return { bloom: 0.45, shadow: '#d3cdc8', vignette: 0.75 }; });

  // ---------------------------------------------------------------- 1.4 before all that: the mask, the throne and the army fade into snow; the boy, his mother's grave, the hunt, the cold
  function snowWorld(S, t, o = {}) { K.sky(o.top || '#6c7888', '#aab4c2', '#d8dee6', { t, clouds: 0.6 }); K.ridge(14000, 300, 1400, 9, '#8a94a4', { blur: 5 }); K.ridge(7000, 300, 700, 3, '#a4acb8', { blur: 2 });
    K.ground(300, '#e2e6ec'); K.forest(o.n || 60, -7000, 7000, 3000, 12000, 300, o.seed || 5, { col: '#3a4a52', snow: 'rgba(240,244,250,0.85)', h: 620 }); }
  const fgPines = (S, t, z, spacing = 1100, col = '#1e2a30') => { const x0 = Math.floor((S.cam.x - 3000) / spacing) * spacing; for (let x = x0; x < S.cam.x + 3000; x += spacing) K.pine(x + S.hash(x) * 300, 300, S.cam.z + z, 700, col, { snow: 'rgba(240,244,250,0.9)', blur: 6 }); };
  function maskFade(S, t, lt, D) { const { g, lerp, ez } = S, sc = lerp(9.6, 10.6, ez(lt / D)), w = S.seg(lt, D * 0.55, D); g.fillStyle = '#050708'; g.fillRect(0, 0, S.W, S.H);
    C2.draw(g, 'ruler', S.W / 2, S.CY + 182 * sc - 130, sc, { view: 0.1, t, light: [-0.6, -0.8], rim: 'rgba(125,255,176,0.5)', eyes: 0.9, eyeCol: '#7dffb0' });
    K.snow(t, 300, 3000, 1.2, { size: 4 }); g.fillStyle = `rgba(236,240,246,${w})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.5, vignette: 0.8, cover: 0 }; }
  function throneFade(S, t, lt, D) { const { cam, lerp, ez, g } = S; cam.z = lerp(1500, 2000, ez(lt / D)); cam.y = -300; hall(S, t, { eyes: 0.9 }); K.snow(t, 500, 4000, 1.5, { size: 3.6 });
    g.fillStyle = `rgba(236,240,246,${0.25 + 0.75 * S.seg(lt, D * 0.5, D)})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.5, shadow: '#cfd8d6', vignette: 0.7, cover: 0 }; }
  function army(S, t, lt, D, tHes) { const { cam, lerp, ez, g, P } = S; cam.y = 60; cam.z = lerp(-300, -100, ez(lt / D)); cam.tilt = 0.03; snowWorld(S, t, { top: '#4a5262', n: 30 });
    K.castle(0, -300, 12000, 3, '#2a2e36'); const [wx, wy] = P(0, -2400, 12000); S.glow(wx, wy, 300, 'rgba(125,255,176,A)', 0.6);
    const back = ez(S.seg(t, tHes, tHes + 1.2)), L = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const z = 1500 + r * 380 + (t < tHes ? lt * 160 : (tHes - (t - lt)) * 160 - back * 260); L.push(['soldier', -1400 + c * 350 + (r % 2) * 170, z, { move: t < tHes ? 'walk' : back < 1 ? 'walk' : 'idle', speed: t < tHes ? 1 : -0.8, turn: PI, seed: 0 }]); }
    K.crowd3(L, 300, t, { key: ['#c8d8f0', 1.4, -1], rim: ['#e0ecff', 2], amb: 0.45 }); K.snow(t, 500, 6000, 1.2);
    return { bloom: 0.4, shadow: '#d4dae2', vignette: 0.6, cover: 0 }; }
  function lone(S, t, lt, D) { const { cam, lerp, ez } = S; cam.x = 0; cam.y = lerp(-140, -60, ez(lt / D)); cam.z = lerp(-200, 600, ez(lt / D)); snowWorld(S, t);
    K.c3('boy', 0, 300, lerp(2600, 2300, lt / D), t, { move: 'walk', speed: 0.6, turn: 0.1, key: ['#d0dcf0', 1.6, 1], rim: ['#ffffff', 2], amb: 0.6 }); K.snow(t, 520, 6000, 1.2, { alpha: 0.9 });
    return { bloom: 0.35, shadow: '#d7dde6', vignette: 0.55, grain: 0.12, cover: 0 }; }
  function trudge(S, t, lt, D) { const { cam } = S, bx = lt * 95; cam.x = bx + 60; cam.y = 150; cam.z = 1700; cam.tilt = 0.02; snowWorld(S, t, { n: 90, seed: 7 });
    K.c3('boy', bx, 300, 2300, t, { move: 'walk', speed: 0.75, turn: PI / 2, wind: 1, key: ['#d0dcf0', 1.6, -1], rim: ['#ffffff', 2], amb: 0.6 }); K.snow(t, 700, 5000, 2.4, { size: 3.4 }); fgPines(S, t, 950, 1700);
    return { bloom: 0.35, shadow: '#d7dde6', vignette: 0.6, cover: 0 }; }
  function grave(S, t, lt, D) { const { cam, lerp, ez, g, P } = S; cam.x = lerp(-140, -60, ez(lt / D)); cam.y = 160; cam.z = lerp(1500, 1650, ez(lt / D)); snowWorld(S, t, { top: '#5a6474', n: 40, seed: 3 });
    K.hill(160, 300, 2380, 240, 60, '#d8dce4'); K.box(140, 180, 60, 300, 2420, 2440, '#4a3a2c', { tex: 0 }); K.box(80, 240, 120, 150, 2418, 2440, '#4a3a2c', { tex: 0 });
    const [fx, fy, fk] = P(110, 296, 2360); g.fillStyle = '#8a1a24'; [-1, 0, 1].forEach((i) => { g.beginPath(); g.arc(fx + i * 7 * fk, fy - 4 * fk, 5 * fk, 0, TAU2); g.fill(); });
    K.c3('boy', -40, 300, 2300, t, { move: S.seg(lt, 0, 0.6) < 1 ? 'walk' : 'kneel', speed: 0.5, turn: PI / 2 - 0.2, key: ['#c8d4ea', 1.4, -1], rim: ['#ffffff', 2], amb: 0.55 }); K.snow(t, 400, 4000, 1);
    return { bloom: 0.3, shadow: '#d0d6de', vignette: 0.7, cover: 0 }; }
  function hunt(S, t, lt, D) { const { cam, lerp, ez, g, P } = S; cam.x = lerp(-200, 100, ez(lt / D)); cam.y = 130; cam.z = 300;
    K.sky('#04060c', '#0c1424', '#18243a', { stars: 60, t, clouds: 0.6 }); K.ground(300, '#3a4250'); K.forest(160, -5000, 5000, 1600, 7000, 300, 13, { col: '#0e1418', snow: 'rgba(200,210,230,0.5)', h: 900, haze: '#2a3448' });
    const L = []; for (let i = 0; i < 4; i++) L.push(['soldier', 600 + i * 380 - lt * 140, 1900 + (i % 2) * 300, { move: 'walk', speed: 0.8, turn: -PI / 2, seed: i }]);
    K.crowd3(L, 300, t, { key: ['#ffa060', 1.6, 1], rim: ['#ffc080', 2], amb: 0.2 });
    L.forEach(([, x, z]) => { const [sx, sy, sk] = P(x - 40, 300 - 210, z - 10); S.flame(sx, sy, 34 * sk, t, x); S.glow(sx, sy, 520 * sk, 'rgba(255,140,60,A)', 0.4); });
    K.c3('werner', -280, 300, 840, t, { move: 'crouch', turn: PI / 2, key: ['#ffa060', 1.2, 1], rim: ['#ffb070', 2], amb: 0.2 }); K.c3('boy', -380, 300, 860, t, { move: 'crouch', turn: PI / 2, key: ['#ffa060', 1.2, 1], rim: ['#ffb070', 2], amb: 0.2 });
    K.pine(-120, 300, 780, 900, '#121a1e', { snow: 'rgba(200,210,230,0.6)' }); K.snow(t, 300, 4000, 1); return { bloom: 0.5, shadow: '#c8d0dc', vignette: 0.8, cover: 0 }; }
  function nothing(S, t, lt, D) { const { cam, lerp, ez } = S; cam.x = 0; cam.y = lerp(100, -500, ez(lt / D)); cam.z = lerp(1700, 800, ez(lt / D)); cam.tilt = lerp(-0.03, -0.28, ez(lt / D)); snowWorld(S, t, { top: '#5a6474', seed: 11 });
    K.c3('boy', 0, 300, 2300, t, { move: 'sit', turn: 0.4, wind: 1, key: ['#c8d4ea', 1.4, -1], rim: ['#ffffff', 2], amb: 0.55 }); K.snow(t, 900, 4000, 3, { size: 3.6 });
    return { bloom: 0.3, shadow: '#d0d6de', vignette: 0.7, cover: 0 }; }
  function faceBoy(S, t, lt, D) { const { cam, lerp, ez, g, P } = S; cam.x = lerp(-10, 10, ez(lt / D)); cam.y = 205; cam.z = lerp(1985, 2015, ez(lt / D)); snowWorld(S, t, { seed: 4 });
    K.c3('boy', 0, 300, 2300, t, { move: 'idle', turn: lerp(1.1, 0.15, ez(S.seg(lt, 0.3, 1.4))), wind: 1, key: ['#d8e2f2', 1.6, -1], rim: ['#ffffff', 2.5], amb: 0.6 });
    const [mx, my, mk] = P(10, 300 - 128, 2290); for (let i = 0; i < 4; i++) { const ph = (lt * 0.7 + i * 0.25) % 1; g.save(); g.globalAlpha = 0.35 * (1 - ph) * (Math.sin(lt * 4) > -0.2 ? 1 : 0.3); g.filter = 'blur(10px)'; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(mx + ph * 90 * mk, my - ph * 30 * mk, (12 + ph * 40) * mk, 0, TAU2); g.fill(); g.restore(); }
    K.snow(t, 600, 3000, 1.4, { size: 3.6 }); return { bloom: 0.35, shadow: '#d7dde6', vignette: 0.6, cover: 0 }; }
  function intoCold(S, t, lt, D) { const { cam, lerp, ez, g } = S; cam.x = 0; cam.y = 60; cam.z = lerp(1400, 1250, ez(lt / D)); snowWorld(S, t, { seed: 9 });
    K.c3('boy', 0, 300, lerp(1900, 2700, lt / D), t, { move: 'walk', speed: 0.6, turn: PI, wind: 1, key: ['#c8d4ea', 1.4, -1], rim: ['#ffffff', 2], amb: 0.6 }); K.snow(t, 1100, 4000, 3.4, { size: 4 });
    g.fillStyle = `rgba(236,240,246,${S.seg(lt, D * 0.45, D)})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.35, shadow: '#d7dde6', vignette: 0.55, cover: 0 }; }

  shot('1.4', (S, t, u, s) => { const W2 = (w) => wt(s, w), end = s.end + 0.45;
    const b = [[s.start, maskFade], [W2('before') + 1.9, throneFade], [s.words[8].start - 0.2, army], [W2('there') - 0.2, lone], [W2('poor') - 0.25, trudge], [W2('dead') - 0.3, grave],
      [W2('hunted') - 0.3, hunt], [W2('nothing') - 0.4, nothing], [W2('this') - 0.3, faceBoy], [W2('begins') - 0.35, intoCold]];
    let i = 0; for (let j = 0; j < b.length; j++) if (t >= b[j][0]) i = j; const t0 = b[i][0], t1 = (b[i + 1] || [end])[0];
    const r = i === 2 ? army(S, t, t - t0, t1 - t0, W2('hesitate') + 0.2) : b[i][1](S, t, t - t0, t1 - t0);
    if (i === 0) K.fadeIn(t, s.start, 0.5);
    K.title('THE MAN BEHIND THE MASK', t, W2('name') - 0.3, W2('there') - 0.1, { size: 92, col: '#f4f1ea' });
    K.title('VICTOR VON DOOM', t, W2('victor') - 0.1, W2('begins') - 0.4, { size: 84, col: '#f4f1ea' });
    return r; });
})();
// test: the ruler close, walking then standing, backlit (render.py doom 1 --sheet --shot ruler)
FILM.shot('ruler', (S, t, u) => { S.cam.y = 150; S.cam.z = 380; K.sky('#06080a', '#0c1214', '#121a1a'); K.ground(300, '#0b0e0e');
  S.glow(S.W / 2 + 300, S.CY - 200, 900, 'rgba(90,255,160,A)', 0.25);
  K.c3('ruler', -40, 300, 760, t + u * 9, { move: ['walk', 'idle', 'spell'][Math.floor(u * 3) % 3], turn: [0.9, 0, -0.3][Math.floor(u * 3) % 3], eyes: 0.9, key: ['#ffa060', 1.8, -1], rim: ['#7dffb0', 5], amb: 0.15 });
  return { bloom: 0.5 }; });
