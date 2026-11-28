// Cinema engine: painted 2.5D. Every element has a real (x, y, z) position; a camera dollies through the space and the
// projection gives true parallax. Post: bloom, grade, vignette, grain, 2.39:1 letterbox with subtitles in the bottom bar.
// A film registers shots with FILM.shot(id, fn(S, t, u)); S is the drawing kit below. window.render(t) draws one frame.
(() => {
  const W = 1920, H = 1080, BAR = Math.round((H - W / 2.39) / 2), PH = H - 2 * BAR, CY = H / 2, F = 1150;
  const cv = document.getElementById('c'), g = cv.getContext('2d');
  const off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d');           // the picture
  const small = document.createElement('canvas'); small.width = W / 4; small.height = H / 4; const sm = small.getContext('2d'); // bloom
  const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const ez = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, ezo = (u) => 1 - Math.pow(1 - clamp(u), 3), seg = (t, a, b) => ez((t - a) / (b - a));
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, s = (a, b) => hash(a * 57 + b * 131),
    u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(s(xi, yi), s(xi + 1, yi), u), lerp(s(xi, yi + 1), s(xi + 1, yi + 1), u), v); };
  const fbm = (x, y) => vnoise(x, y) * 0.5 + vnoise(x * 2.1, y * 2.1) * 0.27 + vnoise(x * 4.3, y * 4.3) * 0.15 + vnoise(x * 8.7, y * 8.7) * 0.08;

  // painted textures, made once: stone (blocks + grime), cloth, grain
  const tex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
  const STONE = tex(512, 512, (c, w, h) => { const id = c.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = fbm(x / 40, y / 40), k = (y * w + x) * 4, v = 40 + n * 70;
      id.data[k] = v * 0.92; id.data[k + 1] = v * 0.97; id.data[k + 2] = v; id.data[k + 3] = 255; }
    c.putImageData(id, 0, 0); c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 3;
    for (let r = 0; r < 8; r++) { const y = r * 64; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); for (let k = 0; k < 4; k++) { const x = ((k + (r % 2) * 0.5) * 128) % w; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 64); c.stroke(); } }
    c.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 900; i++) c.fillRect(hash(i) * w, hash(i + 9) * h, 2 + hash(i + 3) * 5, 1); });
  const GRAIN = Array.from({ length: 6 }, (_, f) => tex(480, 270, (c, w, h) => { const id = c.createImageData(w, h);
    for (let i = 0; i < w * h; i++) { const v = hash(i * 1.37 + f * 9973) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } c.putImageData(id, 0, 0); }));

  // ---------------------------------------------------------------- camera + projection
  const cam = { x: 0, y: 0, z: 0, tilt: 0, sx: 0 };   // sx: horizontal lens shift in pixels   // tilt > 0 looks up
  const P = (x, y, z) => { let dy = y - cam.y, dz = z - cam.z; if (cam.tilt) { const c = Math.cos(cam.tilt), s = Math.sin(cam.tilt), y2 = dy * c + dz * s; dz = dz * c - dy * s; dy = y2; }
    const d = Math.max(1, dz), k = F / d; return [W / 2 + (cam.sx || 0) + (x - cam.x) * k, CY + dy * k, k, d]; };
  const depthBlur = (d, focus, amt = 1) => clamp(Math.abs(d - focus) / focus * 6 * amt, 0, 14);
  // a flat painted card standing at depth z (x0..x1, y0..y1 in world units): fn draws in card space (w, h)
  function card(x0, y0, x1, y1, z, fn, opt = {}) {
    const [a, b, k, d] = P(x0, y0, z), [c2, e] = P(x1, y1, z); if (d < 20) return;
    o.save(); if (opt.blur) o.filter = `blur(${opt.blur.toFixed(1)}px)`; if (opt.alpha != null) o.globalAlpha = opt.alpha;
    o.translate(a, b); o.scale((c2 - a) / (x1 - x0), (e - b) / (y1 - y0)); fn(o, x1 - x0, y1 - y0, k); o.restore(); }
  // a quad on the floor or ceiling plane (y fixed), x0..x1, z0..z1
  function plane(y, x0, x1, z0, z1, fill) { const p = [P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)];
    o.beginPath(); p.forEach(([sx, sy], i) => (i ? o.lineTo(sx, sy) : o.moveTo(sx, sy))); o.closePath(); o.fillStyle = fill; o.fill(); return p; }

  // ---------------------------------------------------------------- light
  function glow(x, y, r, col, a = 1, comp = 'lighter') { o.save(); o.globalCompositeOperation = comp; const gr = o.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); o.fillStyle = gr; o.fillRect(x - r, y - r, 2 * r, 2 * r); o.restore(); }
  // god rays: a fan of soft quads from a source towards a target area, slowly breathing
  function rays(sx, sy, tx, ty, spread, col, a, t, n = 9) { o.save(); o.globalCompositeOperation = 'lighter'; o.filter = 'blur(18px)';
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, w0 = 26 + hash(i) * 40, br = (0.55 + 0.45 * Math.sin(t * (0.3 + hash(i + 5) * 0.4) + i * 2)) * a;
      const ex = tx + u * spread, gr = o.createLinearGradient(sx, sy, ex, ty); gr.addColorStop(0, col.replace('A', br)); gr.addColorStop(1, col.replace('A', 0));
      o.fillStyle = gr; o.beginPath(); o.moveTo(sx + u * 160 - w0 * 0.3, sy); o.lineTo(sx + u * 160 + w0 * 0.3, sy); o.lineTo(ex + w0 * 3, ty); o.lineTo(ex - w0 * 3, ty); o.closePath(); o.fill(); }
    o.restore(); }
  function flame(x, y, s, t, seed = 0) { o.save(); o.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) { const fl = 0.75 + 0.25 * Math.sin(t * (9 + i) + seed * 3 + i), h = s * (1.6 - i * 0.22) * fl, w = s * (0.55 - i * 0.07);
      const gr = o.createRadialGradient(x, y - h * 0.4, 1, x, y - h * 0.3, h); gr.addColorStop(0, `rgba(255,${200 - i * 25},${120 - i * 20},${0.5 - i * 0.07})`); gr.addColorStop(1, 'rgba(255,90,20,0)');
      o.fillStyle = gr; o.beginPath(); o.ellipse(x + Math.sin(t * 7 + i + seed) * s * 0.08, y - h * 0.35, w, h * 0.6, 0, 0, TAU); o.fill(); }
    o.restore(); glow(x, y - s * 0.6, s * 9, 'rgba(255,140,60,A)', 0.16 * (0.85 + 0.15 * Math.sin(t * 11 + seed)), 'lighter'); }
  // drifting dust or snow in a 3D box; lit (brighter) where lightFn(x, y, z) says so
  function motes(n, box, t, opt = {}) { o.save(); o.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const ph = t * (opt.speed || 0.04);
      const x = box.x0 + (box.x1 - box.x0) * ((hash(i) + Math.sin(ph * 2 + i) * 0.02) % 1), y = box.y0 + (box.y1 - box.y0) * ((hash(i + 7) + ph * (opt.fall || 0.15) * (0.5 + hash(i + 3))) % 1), z = box.z0 + (box.z1 - box.z0) * hash(i + 13);
      const [sx, sy, k, d] = P(x, y, z); if (d < 30 || sx < -50 || sx > W + 50) continue; const lit = opt.light ? opt.light(x, y, z) : 1, r = Math.max(0.6, (opt.size || 2.2) * k);
      o.fillStyle = (opt.col || 'rgba(200,255,220,A)').replace('A', (0.15 + 0.85 * lit) * (opt.alpha || 0.5) * clamp(1 - d / 4000)); o.beginPath(); o.arc(sx, sy, r, 0, TAU); o.fill(); }
    o.restore(); }
  function fog(y, z, t, col, a, drift = 1) { const [, sy, k] = P(0, y, z); o.save(); o.globalAlpha = a; o.filter = 'blur(30px)';
    for (let i = 0; i < 6; i++) { const x = ((hash(i) * W + t * 18 * drift * (0.5 + hash(i + 2))) % (W + 800)) - 400, w = 500 + hash(i + 4) * 600;
      const gr = o.createRadialGradient(x, sy, 10, x, sy, w * 0.6); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = gr; o.fillRect(x - w, sy - w * 0.3, 2 * w, w * 0.6); }
    o.restore(); }

  // ---------------------------------------------------------------- post + frame
  const STILL = new URLSearchParams(location.search).get('still') === '1';   // thumbnails: full frame, no subtitles
  let TL = null, SHOTS = {}, CHAP = null; const shot = (id, fn) => { SHOTS[id] = fn; };
  function post(t, f, grade) {
    sm.clearRect(0, 0, small.width, small.height); sm.filter = 'blur(6px) brightness(1.4)'; sm.drawImage(off, 0, 0, small.width, small.height); sm.filter = 'none';
    g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = `saturate(${grade.sat ?? 1.3}) contrast(${grade.contrast ?? 1.08})`; g.drawImage(off, 0, 0); g.filter = 'none';
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = grade.bloom ?? 0.45; g.drawImage(small, 0, 0, W, H); g.globalAlpha = 1;
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.6; g.fillStyle = grade.shadow || '#c8d4d0'; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
    g.globalCompositeOperation = 'soft-light'; g.globalAlpha = grade.tone ?? 0.22; const tg = g.createLinearGradient(0, 0, W, H); tg.addColorStop(0, '#ffb070'); tg.addColorStop(1, '#3a8a9a'); g.fillStyle = tg; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
    g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(10,26,34,0.5)'; g.fillRect(0, 0, W, H);                     // grade: cool the shadows
    g.globalCompositeOperation = 'source-over'; const vg = g.createRadialGradient(W / 2, CY, H * 0.35, W / 2, CY, H * 0.95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${grade.vignette ?? 0.7})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = (grade.grain ?? 0.16) * 0.35; g.drawImage(GRAIN[f % GRAIN.length], (hash(f) - 0.5) * 40, (hash(f + 1) - 0.5) * 40, W + 40, H + 40); g.restore();
    if (!STILL) { g.fillStyle = '#000'; g.fillRect(0, 0, W, BAR); g.fillRect(0, H - BAR, W, BAR); }                                     // letterbox (not on stills)
  }
  // subtitles in the bottom bar: the sentence being spoken, faded in and out
  function subtitle(t) { if (!TL || STILL) return; let line = null;
    for (const s of TL.scenes) for (const sen of s._sentences) if (t >= sen.t0 - 0.15 && t <= sen.t1 + 0.35) line = sen;
    if (!line) return; const a = Math.min(seg(t, line.t0 - 0.15, line.t0 + 0.1), 1 - seg(t, line.t1 + 0.1, line.t1 + 0.35));
    g.save(); g.globalAlpha = a; g.font = '400 34px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.fillStyle = '#e9e2d4'; g.textBaseline = 'middle';
    const words = line.text.split(' '), rows = [[]]; let w = 0; words.forEach((x) => { const ww = g.measureText(x + ' ').width; if (w + ww > W * 0.7 && rows[rows.length - 1].length) { rows.push([]); w = 0; } rows[rows.length - 1].push(x); w += ww; });
    rows.forEach((r, i) => g.fillText(r.join(' '), W / 2, H - BAR / 2 + (i - (rows.length - 1) / 2) * 40)); g.restore(); }
  function sentences(s) { const out = []; let cur = null; s.words.forEach((w) => { if (!cur) cur = { words: [], t0: w.start }; cur.words.push(w.word); cur.t1 = w.end; if (/[.!?]$/.test(w.word)) { out.push(cur); cur = null; } });
    if (cur) out.push(cur); return out.map((c) => ({ text: c.words.join(' '), t0: c.t0, t1: c.t1 })); }

  window.FILM = { W, H, BAR, PH, CY, F, g: o, cam, P, card, plane, glow, rays, flame, motes, fog, depthBlur, tex, STONE, hash, fbm, clamp, lerp, ez, ezo, seg, TAU, shot,
    setTiming(tl) { TL = tl; tl.scenes.forEach((s) => { s._sentences = sentences(s); }); },
    get(id) { return SHOTS[id]; },
    sceneAt(t) { let cur = TL.scenes[0]; for (const s of TL.scenes) if (t >= s.start - 0.2) cur = s; return cur; } };
  const FORCE = new URLSearchParams(location.search).get('shot');
  // ---------------------------------------------------------------- coverage: every scene is cut into 2-4 s shots on the narration's phrase breaks,
  // framed wide / medium / close on whoever is on screen (found by a dry pass), with the camera always moving inside each shot
  const COVER = new URLSearchParams(location.search).get('cover') !== '0';
  function cutsOf(s, end) { if (s._cuts) return s._cuts; const W2 = s.words || [], pts = [s.start]; let last = s.start;
    for (let i = 0; i < W2.length - 1; i++) { const w = W2[i], nx = W2[i + 1], tc = (w.end + nx.start) / 2, brk = /[.,;:!?]$/.test(w.word) || nx.start - w.end > 0.28;
      if ((brk && tc - last >= 2.0) || tc - last >= 4.2) { pts.push(tc); last = tc; } }
    if (pts.length > 1 && end - pts[pts.length - 1] < 1.6) pts.pop(); return (s._cuts = pts); }
  const KINDS = ['wide', 'medium', 'close', 'medium', 'wide', 'close', 'medium'];
  function framing(s, k, t0, t1, t, actors, grade) { const sid = hash(s.start * 7.3), kind = k === 0 ? 'wide' : KINDS[(k + Math.floor(sid * 5)) % KINDS.length], p = clamp((t - t0) / Math.max(0.5, t1 - t0)), dir = hash(sid * 9 + k) > 0.5 ? 1 : -1;
    const big = actors.filter((a) => a[2] > PH * 0.05).sort((a, b) => a[3] - b[3]); let z = 1, cx = W / 2, cy = CY;
    if (big.length && kind !== 'wide') { const a = big[k % Math.min(big.length, 2)], [ax, ay, ah] = a;
      if (kind === 'medium') { z = clamp(0.72 * PH / ah, 1.2, 2.1); cy = ay - ah * 0.52; } else { z = clamp(0.8 * PH / (ah * 0.36), 1.6, 3.0); cy = ay - ah * 0.8; }
      cx = ax + (ax < W / 2 ? 1 : -1) * W / z * 0.14; }
    else if (kind === 'medium') { z = 1.3; cx = W * (0.4 + 0.2 * hash(sid + k)); cy = CY + (hash(sid * 3 + k) - 0.5) * PH * 0.1; }
    else if (kind === 'close') { z = 1.6; cx = W * (0.35 + 0.3 * hash(sid + k * 2)); cy = CY - PH * 0.05; }
    else { z = 1.04; }
    if (grade && grade.cover === 'soft') z = 1 + (z - 1) * 0.4;
    z *= 1 + 0.07 * (dir > 0 ? p : 1 - p); cx += dir * (p - 0.5) * W * 0.04 / z;   // keep moving: a slow push or pull and a drift
    const hw = W / (2 * z), hh = PH / (2 * z); cx = clamp(cx, hw, W - hw); cy = clamp(cy, BAR + hh, H - BAR - hh); return [z, cx, cy]; }
  window.render = (t, f = 0) => { const s = FILM.sceneAt(t), fn = (FORCE && SHOTS[FORCE]) || SHOTS[s.id] || SHOTS.default, idx = TL.scenes.indexOf(s), end = (TL.scenes[idx + 1] || { start: TL.duration }).start;
    const u = clamp((t - s.start) / (end - s.start)); const pass = (tf) => { o.save(); o.fillStyle = '#000'; o.fillRect(0, 0, W, H); cam.x = cam.y = cam.z = cam.tilt = cam.sx = 0; if (tf) o.setTransform(tf[0], 0, 0, tf[0], W / 2 - tf[1] * tf[0], CY - tf[2] * tf[0]);
      FILM.overlay = null; const gr = (fn && fn(FILM, t, u, s)) || {}; o.restore(); return gr; };
    let grade, tf = null;
    if (COVER && !STILL) { FILM.actors = []; const g0 = pass(null); const acts = FILM.actors; FILM.actors = null;
      if (g0.cover !== 0) { const C = cutsOf(s, end); let k = 0; for (let i = 0; i < C.length; i++) if (t >= C[i]) k = i; tf = framing(s, k, C[k], C[k + 1] || end, t, acts, g0); }
      grade = tf ? pass(tf) : g0; } else grade = pass(null);
    post(t, f, grade); subtitle(t); if (FILM.overlay) FILM.overlay(g); };   // overlay: drawn on the finished frame (thumbnail titles)
})();
