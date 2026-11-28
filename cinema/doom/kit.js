// Doctor Doom film kit: 3D primitives (lit boxes, ridges, forests, rooms, skies, weather) and the jointed, costumed cast.
// Every character is an original design. Heroes and villains he fought are shown as power-suggesting silhouettes, never
// their comic costumes, masks or logos. Loaded before ch<n>.js; everything hangs on window.K.
(() => {
  const S = FILM, { P, glow, hash, clamp, lerp, ez, TAU } = S, g = () => S.g;
  const shade = (hex, k) => { const [r, gg, b] = rgbOf(hex), f = (v) => Math.round(clamp(v * k, 0, 255));
    return `rgb(${f(r)},${f(gg)},${f(b)})`; };

  // ---------------------------------------------------------------- colour helpers
  const rgbOf = (col) => { if (col.startsWith('#')) { const n = parseInt(col.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; } const m = col.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [40, 40, 40]; };
  const mix = (a, b, u, al = 1) => { const A = rgbOf(a), B = rgbOf(b), f = (i) => Math.round(A[i] + (B[i] - A[i]) * u); return al === 1 ? `rgb(${f(0)},${f(1)},${f(2)})` : `rgba(${f(0)},${f(1)},${f(2)},${al})`; };
  const lum = (col) => { const [r, gg, b] = rgbOf(col); return (r * 0.3 + gg * 0.59 + b * 0.11) / 255; };
  let PAT = null; const stonePat = (c) => PAT || (PAT = c.createPattern(S.STONE, 'repeat'));
  const tile = (c, q, a, comp = 'multiply') => { c.save(); c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); c.globalCompositeOperation = comp; c.globalAlpha = a; c.fillStyle = stonePat(c); c.fillRect(0, 0, S.W, S.H); c.restore(); };

  // ---------------------------------------------------------------- 3D primitives
  function quad(pts, fill, o = {}) { const c = g(), q = pts.map(([x, y, z]) => P(x, y, z)); if (q.some((p) => p[3] < 5)) return;
    c.save(); if (o.alpha != null) c.globalAlpha = o.alpha; if (o.blur) c.filter = `blur(${o.blur}px)`; c.beginPath(); q.forEach(([sx, sy], i) => (i ? c.lineTo(sx, sy) : c.moveTo(sx, sy))); c.closePath();
    c.fillStyle = fill; c.fill(); if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.lw || 1; c.stroke(); } c.restore(); if (o.tex) tile(c, q, o.tex); return q; }
  // an axis-aligned box with the faces the camera can see, lit from a direction, stone-textured, with framed glowing windows
  function box(x0, x1, y0, y1, z0, z1, col, o = {}) { const L = o.light || { x: -0.6, y: -0.8 }, cam = S.cam, base = o.k || 1, c = g();
    const F = [], b = o.blur ? { blur: o.blur } : {}, ta = o.texA ?? 0.22;
    if (cam.x < x0) F.push([[[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], 0.55 + 0.45 * Math.max(0, -L.x)]);
    if (cam.x > x1) F.push([[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], 0.55 + 0.45 * Math.max(0, L.x)]);
    if (cam.y < y0) F.push([[[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], 0.9 + 0.35 * Math.max(0, -L.y)]);
    if (cam.z < z0) F.push([[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], 0.8]);
    F.forEach(([pts, k]) => { const q = quad(pts, shade(col, k * base), b); if (!q) return;
      // light falls off down the wall, a little ambient occlusion at the foot
      const top = Math.min(...q.map((p) => p[1])), bot = Math.max(...q.map((p) => p[1])); if (bot - top > 6) { c.save(); c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
        const gr = c.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, 'rgba(255,236,210,0.07)'); gr.addColorStop(0.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = gr; c.fillRect(0, top, S.W, bot - top); c.restore(); }
      if (o.tex !== 0 && bot - top > 14) tile(c, q, ta); });
    if (o.windows && S.cam.z < z0) o.windows.forEach(([wx, wy, ww, wh, on]) => { const X0 = lerp(x0, x1, wx), Y0 = lerp(y0, y1, wy);
      const fr = Math.max(4, ww * 0.12); quad([[X0 - fr, Y0 - fr, z0 - 1], [X0 + ww + fr, Y0 - fr, z0 - 1], [X0 + ww + fr, Y0 + wh + fr * 1.6, z0 - 1], [X0 - fr, Y0 + wh + fr * 1.6, z0 - 1]], shade(col, 0.45), b);
      const q = quad([[X0, Y0, z0 - 2], [X0 + ww, Y0, z0 - 2], [X0 + ww, Y0 + wh, z0 - 2], [X0, Y0 + wh, z0 - 2]], on ? (o.lit || '#ffc278') : '#0b0d12', b);
      if (q) { const [a1, a2] = q[0], [b1, b2] = q[2]; if (on) { const gr = c.createLinearGradient(0, a2, 0, b2); gr.addColorStop(0, 'rgba(255,250,220,0.55)'); gr.addColorStop(1, 'rgba(200,90,30,0.25)'); c.fillStyle = gr; c.fillRect(a1, a2, b1 - a1, b2 - a2); }
        if (b1 - a1 > 8) { c.strokeStyle = shade(col, 0.4); c.lineWidth = Math.max(1, (b1 - a1) * 0.08); c.beginPath(); c.moveTo((a1 + b1) / 2, a2); c.lineTo((a1 + b1) / 2, b2); c.moveTo(a1, (a2 + b2) / 2); c.lineTo(b1, (a2 + b2) / 2); c.stroke(); } }
      if (on) { const [sx, sy, k] = P(X0 + ww / 2, Y0 + wh / 2, z0); glow(sx, sy, ww * k * 2.6, 'rgba(255,180,100,A)', 0.3 * (o.glowK ?? 1)); } }); }
  // a gabled roof on a box, with shingle rows
  function roof(x0, x1, y0, z0, z1, h, col, o = {}) { const xm = (x0 + x1) / 2, c = g();
    const a = quad([[x0, y0, z0], [xm, y0 - h, z0], [xm, y0 - h, z1], [x0, y0, z1]], shade(col, 0.95), o), b = quad([[xm, y0 - h, z0], [x1, y0, z0], [x1, y0, z1], [xm, y0 - h, z1]], shade(col, 0.6), o);
    if (S.cam.z < z0) { const q = quad([[x0, y0, z0], [x1, y0, z0], [xm, y0 - h, z0]], shade(col, 0.8), o); if (q) { c.save(); c.strokeStyle = shade(col, 0.45); c.lineWidth = 1.2; for (let i = 1; i < 6; i++) { const u = i / 6, l = P(lerp(x0, xm, u), y0 - h * u, z0), r = P(lerp(x1, xm, u), y0 - h * u, z0); c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(r[0], r[1]); c.stroke(); } c.restore(); } }
    [a, b].forEach((q) => q && tile(c, q, 0.25)); }
  // a far mountain range at depth z: noise profile, sunlit and shadowed faces, gullies, snowfields, haze at the foot
  function ridge(z, yBase, amp, seed, col, o = {}) { const c = g(), pts = [], span = 6000 + z * 2, N = 140, lx = o.lightX ?? -1;
    for (let i = 0; i <= N; i++) { const u = i * 60 / N, x = -span / 2 + span * i / N, n = S.fbm(u * 0.18 + seed, seed), d = S.fbm(u * 1.1 + seed * 3, seed + 5);
      pts.push([x, yBase - amp * (0.3 + n * 1.1 + (d - 0.5) * 0.22 + (o.sharp ? Math.pow(Math.abs(Math.sin(u * 0.42 + seed) * Math.sin(u * 0.17 + seed * 2)), 1.6) * 0.75 : 0))]); }
    const q = pts.map(([x, y]) => P(x, y, z)), top = Math.min(...q.map((p) => p[1])), by = P(0, yBase, z)[1], H = Math.max(10, by - top);
    c.save(); if (o.blur) c.filter = `blur(${o.blur}px)`;
    c.beginPath(); c.moveTo(q[0][0], S.H); q.forEach(([sx, sy]) => c.lineTo(sx, sy)); c.lineTo(q[N][0], S.H); c.closePath();
    const haze = o.haze || mix(col, '#c6cfdc', 0.4), gr = c.createLinearGradient(0, top, 0, by); gr.addColorStop(0, shade(col.startsWith('#') ? col : '#303030', 1.05)); gr.addColorStop(0.65, col); gr.addColorStop(1, haze); c.fillStyle = gr; c.fill(); c.clip();
    // faces: every peak gets a sunlit slope and a shadowed slope, meeting along a spine that runs down from the summit
    const lit = new Path2D(), dark = new Path2D(), D = H * 0.75, ext = [0];
    for (let i = 1; i < N; i++) { const a = q[i - 1][1], b = q[i][1], cc = q[i + 1][1]; if ((b < a && b <= cc) || (b > a && b >= cc)) ext.push(i); } ext.push(N);
    if (!o.blur) for (let e = 0; e < ext.length; e++) { const pk = ext[e]; if (pk === 0 || pk === N) continue; const L0 = ext[e - 1], R0 = ext[e + 1]; if (!(q[pk][1] < q[L0][1] && q[pk][1] < q[R0][1])) continue;
      const sp = [q[pk][0] + (q[R0][0] - q[L0][0]) * 0.06, Math.min(by, q[pk][1] + D)], side = (from, to) => { const pth = new Path2D(); pth.moveTo(q[from][0], q[from][1]); for (let k = from + Math.sign(to - from); k !== to + Math.sign(to - from); k += Math.sign(to - from)) pth.lineTo(q[k][0], q[k][1]); pth.lineTo(q[to][0], by); pth.lineTo(sp[0], sp[1]); pth.closePath(); return pth; };
      (lx < 0 ? lit : dark).addPath(side(pk, L0)); (lx < 0 ? dark : lit).addPath(side(pk, R0)); }
    const lg = c.createLinearGradient(0, top, 0, top + D * 1.2); lg.addColorStop(0, mix(col, o.lightCol || '#ffe6c8', 0.32, 0.7)); lg.addColorStop(1, mix(col, o.lightCol || '#ffe6c8', 0.2, 0)); c.fillStyle = lg; c.fill(lit);
    const dg = c.createLinearGradient(0, top, 0, top + D * 1.2); dg.addColorStop(0, 'rgba(8,10,24,0.32)'); dg.addColorStop(1, 'rgba(8,10,24,0)'); c.fillStyle = dg; c.fill(dark);
    if (o.snow) { const sg = c.createLinearGradient(0, top, 0, top + H * 0.6); sg.addColorStop(0, o.snow); sg.addColorStop(0.55, o.snow.replace(/[\d.]+\)$/, (m) => (parseFloat(m) * 0.35) + ')')); sg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sg; c.fill(lit); c.globalAlpha = 0.5; c.fill(dark); c.globalAlpha = 1;
      c.strokeStyle = o.snow; c.lineWidth = 1.6; c.beginPath(); q.forEach(([sx, sy], i) => (i ? c.lineTo(sx, sy + 1) : c.moveTo(sx, sy + 1))); c.stroke(); }
    // haze at the foot, tinted like the sky low down
    const hg = c.createLinearGradient(0, top + H * 0.35, 0, by); hg.addColorStop(0, mix(haze, haze, 0, 0)); hg.addColorStop(1, mix(haze, haze, 0, 0.75)); c.fillStyle = hg; c.fillRect(0, top, S.W, by - top + 2);
    c.restore(); }
  // a fir: drooping, ragged tiers, sunlit on one side, snow on the shelves
  function pine(x, y, z, h, col = '#07100c', o = {}) { const [sx, sy, k] = P(x, y, z); const H = h * k; if (H < 1.5 || sx < -H || sx > S.W + H) return; const c = g();
    c.save(); if (o.blur) c.filter = `blur(${o.blur}px)`; const r0 = S.hash(x * 0.013 + z * 0.007), lt = o.lit || mix(col, '#7a9a5a', 0.28), lx = o.lightX ?? -1;
    if (H < 14) { c.fillStyle = col; c.beginPath(); c.moveTo(sx - H * 0.3, sy); c.lineTo(sx, sy - H); c.lineTo(sx + H * 0.3, sy); c.fill(); c.restore(); return; }
    c.fillStyle = mix(col, '#2a1a10', 0.5); c.fillRect(sx - H * 0.025, sy - H * 0.18, H * 0.05, H * 0.18);
    const dk = mix(col, '#000008', 0.45), T = 6;
    for (let i = 0; i < T; i++) { const w = H * (0.37 - i * 0.053) * (0.85 + 0.3 * S.hash(r0 * 9 + i)), yy = sy - H * (0.1 + i * 0.145), tp = yy - H * 0.27, lean = (S.hash(r0 + i * 3) - 0.5) * w * 0.15;
      const side = (sg) => { const P2 = []; for (let j = 1; j <= 6; j++) { const u = j / 6, dr = H * 0.02 * (0.6 + S.hash(i * 5 + j * sg + r0 * 11)); P2.push([sx + lean + sg * w * u, tp + (yy - tp) * u + dr]); if (j < 6) P2.push([sx + lean + sg * w * u * 0.86, tp + (yy - tp) * u - H * 0.008]); } return P2; };
      const R = side(1), Lf = side(-1); c.beginPath(); c.moveTo(sx, tp); R.forEach(([a, b]) => c.lineTo(a, b));
      for (let j = 0; j <= 8; j++) { const u = j / 8, xx = sx + lean + w * (1 - 2 * u); c.lineTo(xx, yy + H * 0.012 * Math.sin(u * 19 + r0 * 7) - H * 0.03 * Math.sin(u * Math.PI)); }
      Lf.slice().reverse().forEach(([a, b]) => c.lineTo(a, b)); c.closePath();
      const gx = c.createLinearGradient(sx - w * lx, 0, sx + w * lx, 0); gx.addColorStop(0, lt); gx.addColorStop(0.45, col); gx.addColorStop(1, dk); c.fillStyle = gx; c.fill();
      c.strokeStyle = mix(col, '#000000', 0.5, 0.5); c.lineWidth = Math.max(0.6, H * 0.004); c.stroke();
      if (o.snow) { c.fillStyle = o.snow; [R, Lf].forEach((sd) => { c.beginPath(); c.moveTo(sx, tp + H * 0.01); sd.forEach(([a, b], m) => { if (m % 2 === 0) c.lineTo(a, b - H * 0.016); }); sd.slice().reverse().forEach(([a, b], m) => { if (m % 2 === 0) c.lineTo(sx + (a - sx) * 0.7, b - H * 0.04); }); c.closePath(); c.fill(); }); } }
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(sx, sy, H * 0.3, H * 0.035, 0, 0, TAU); c.fill();
    c.restore(); }
  const Q = []; const put = (z, fn) => Q.push([z, fn]); const flush = () => { Q.sort((a, b) => b[0] - a[0]).forEach(([, fn]) => fn()); Q.length = 0; };
  function forest(n, x0, x1, z0, z1, y, seed, o = {}) { const L = []; for (let i = 0; i < n; i++) L.push([lerp(x0, x1, hash(i + seed)), lerp(z0, z1, hash(i * 3.1 + seed)), i]);
    const base = o.col || '#16301e', haze = o.haze || '#6a7888', clear = o.clear || [];
    L.filter(([x, z]) => !clear.some(([a, b, c2, d]) => x > a && x < b && z > c2 && z < d)).sort((a, b) => b[1] - a[1]).forEach(([x, z, i]) => { const d = z - S.cam.z; if (d < 40) return; const far = clamp((d - 2500) / 16000, 0, 0.5) * (o.hazeK ?? 1), col = mix(base, haze, far);
      const draw = () => pine(x, y, z, (o.h || 420) * (0.65 + hash(i + seed * 2) * 0.7), col, { snow: o.snow, lit: mix(o.lit || mix(base, '#9ab86a', 0.35), haze, far), blur: o.focus ? S.depthBlur(d, o.focus, 0.5) : 0 });
      if (o.queue) put(z, draw); else draw(); }); }
  // a grassy hill at depth z: a rounded mound, lit on its upper slope
  function hill(x, y, z, w, h, col) { const c = g(), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, xx = x - w + 2 * w * u, b = Math.pow(Math.sin(u * Math.PI), 0.7) * (1 + 0.06 * Math.sin(u * 23)); pts.push(P(xx, y - h * b, z)); }
    const [, gy] = P(x, y, z); if (pts[0][3] < 5) return; c.save(); c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath();
    const top = Math.min(...pts.map((p) => p[1])), gr = c.createLinearGradient(0, top, 0, gy); gr.addColorStop(0, mix(col, '#c8c090', 0.25)); gr.addColorStop(1, shade(col, 0.7)); c.fillStyle = gr; c.fill(); c.clip();
    c.fillStyle = 'rgba(80,80,70,0.5)'; for (let i = 0; i < 14; i++) { const u = 0.15 + hash(i * 7) * 0.7, [rx, ry, k] = P(x - w + 2 * w * u, y - h * Math.pow(Math.sin(u * Math.PI), 0.7) * (0.3 + hash(i) * 0.5), z); c.beginPath(); c.ellipse(rx, ry, 50 * k, 22 * k, 0, 0, TAU); c.fill(); }
    c.restore(); }
  // a timber-framed cottage: plaster walls, dark beams, door, shuttered windows, tiled roof, smoking chimney
  function cottage(x, y, z, o = {}) { const w = o.w || 300, d = o.d || 260, h = o.h || 200, wall = o.wall || '#cdbb98', beam = o.beam || '#3a2618', rc = o.roof || '#6a2e22', lit = o.lit ?? 1, c = g();
    box(x - 10, x + w + 10, y - 24, y, z - 10, z + d + 10, '#6a645c', { texA: 0.35 });
    box(x, x + w, y - h, y - 24, z, z + d, wall, { texA: 0.1, windows: [[0.14, 0.28, w * 0.17, h * 0.26, lit], [0.66, 0.28, w * 0.17, h * 0.26, lit && o.lit2 !== 0]], lit: '#ffc070' });
    const bm = (pts) => quad(pts, beam); const zf = z - 1.5;
    if (S.cam.z < z) { [x, x + w * 0.5 - 8, x + w - 16].forEach((bx) => bm([[bx, y - h, zf], [bx + 16, y - h, zf], [bx + 16, y - 24, zf], [bx, y - 24, zf]])); bm([[x, y - h, zf], [x + w, y - h, zf], [x + w, y - h + 14, zf], [x, y - h + 14, zf]]); bm([[x, y - h * 0.5, zf], [x + w, y - h * 0.5, zf], [x + w, y - h * 0.5 + 10, zf], [x, y - h * 0.5 + 10, zf]]);
      bm([[x + 8, y - h * 0.5, zf], [x + 20, y - h * 0.5, zf], [x + w * 0.5 - 8, y - h + 14, zf], [x + w * 0.5 - 20, y - h + 14, zf]]);
      quad([[x + w * 0.38, y - h * 0.46, zf - 1], [x + w * 0.56, y - h * 0.46, zf - 1], [x + w * 0.56, y - 24, zf - 1], [x + w * 0.38, y - 24, zf - 1]], '#2a1a10'); }
    if (S.cam.x < x) { [z, z + d * 0.5, z + d - 14].forEach((bz) => quad([[x - 1.5, y - h, bz], [x - 1.5, y - h, bz + 14], [x - 1.5, y - 24, bz + 14], [x - 1.5, y - 24, bz]], beam)); }
    if (S.cam.x > x + w) { [z, z + d * 0.5, z + d - 14].forEach((bz) => quad([[x + w + 1.5, y - h, bz + 14], [x + w + 1.5, y - h, bz], [x + w + 1.5, y - 24, bz], [x + w + 1.5, y - 24, bz + 14]], beam)); }
    const sideX = S.cam.x < x ? x - 2 : S.cam.x > x + w ? x + w + 2 : null;
    if (sideX != null) { const nw = Math.max(2, Math.round(d / 220)), ww = d / nw * 0.42, wh = Math.min(h * 0.24, 150); for (let r = 0; r < (h > 500 ? 2 : 1); r++) for (let k = 0; k < nw; k++) { const zc = z + d * (k + 0.5) / nw, yt = y - h * (r ? 0.5 : 0.82), on = lit && S.hash(x * 0.37 + k * 3.1 + r * 7) > 0.45;
      quad([[sideX, yt - 10, zc - ww / 2 - 10], [sideX, yt - 10, zc + ww / 2 + 10], [sideX, yt + wh + 16, zc + ww / 2 + 10], [sideX, yt + wh + 16, zc - ww / 2 - 10]], beam);
      quad([[sideX, yt, zc - ww / 2], [sideX, yt, zc + ww / 2], [sideX, yt + wh, zc + ww / 2], [sideX, yt + wh, zc - ww / 2]], on ? '#ffc070' : '#141820');
      if (on) { const [gx, gy, gk] = P(sideX, yt + wh / 2, zc); glow(gx, gy, ww * gk * 2.2, 'rgba(255,180,100,A)', 0.25); } } }
    roof(x - 26, x + w + 26, y - h, z - 22, z + d + 22, o.roofH || h * 0.8, rc);
    const ch = o.roofH || h * 0.8, cx = x + w * 0.72; box(cx, cx + 34, y - h - ch * 1.2, y - h - ch * 0.3, z + d * 0.45, z + d * 0.6, '#5a4c44', { texA: 0.3 });
    if (o.t != null) smoke(cx + 17, y - h - ch * 1.2, z + d * 0.5, o.t + Math.abs(x) * 0.01, 50, 'rgba(150,140,140,A)', 0.18); }
  // sky: graded dome, horizon glow, painted cloud banks lit from below, stars, moon or sun
  const CLOUD = S.tex(1024, 320, (c, w, h) => { const id = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = S.fbm(x / 150 + (x > w - 150 ? 0 : 0), y / 55), v = clamp((n - 0.46) * 3.2, 0, 1) * Math.sin(Math.PI * y / h), k = (y * w + x) * 4;
    id.data[k] = id.data[k + 1] = id.data[k + 2] = 255; id.data[k + 3] = v * 255; } c.putImageData(id, 0, 0); });
  const CB = document.createElement('canvas'), cb = CB.getContext('2d');
  function sky(top, mid, bot, o = {}) { const c = g(), y0 = S.BAR, y1 = S.H - S.BAR, gr = c.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, top); gr.addColorStop(0.5, mid); gr.addColorStop(1, bot); c.fillStyle = gr; c.fillRect(0, 0, S.W, S.H);
    const hy = P(S.cam.x, S.cam.y, 60000)[1], hz = c.createLinearGradient(0, hy - S.H * 0.3, 0, hy + 40); hz.addColorStop(0, mix(bot, bot, 0, 0)); hz.addColorStop(1, mix(bot, '#fff2e0', 0.3, 0.45)); c.fillStyle = hz; c.fillRect(0, hy - S.H * 0.3, S.W, S.H * 0.3 + 40);
    if (o.stars) { c.save(); for (let i = 0; i < o.stars; i++) { const big = hash(i + 7) > 0.93; c.globalAlpha = (0.3 + hash(i + 2) * 0.7) * (0.7 + 0.3 * Math.sin((o.t || 0) * 2 + i)); c.fillStyle = ['#e8f0ff', '#fff2d8', '#d8e4ff', '#ffe0d0'][i % 4]; const sx = hash(i) * S.W, sy = S.BAR + hash(i + 9) * S.PH * 0.62;
      c.fillRect(sx, sy, big ? 2.6 : 1.5, big ? 2.6 : 1.5); if (big) glow(sx + 1, sy + 1, 9, 'rgba(210,225,255,A)', 0.4); } c.restore(); }
    if (o.moon) { const [mx, my, r] = o.moon; glow(mx, my, r * 7, o.moonGlow || 'rgba(200,215,255,A)', 0.4); const mg = c.createRadialGradient(mx - r * 0.3, my - r * 0.3, r * 0.1, mx, my, r); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, o.moonCol || '#d8e0ee'); c.fillStyle = mg; c.beginPath(); c.arc(mx, my, r, 0, TAU); c.fill();
      c.fillStyle = 'rgba(120,130,160,0.25)'; [[0.3, -0.2, 0.22], [-0.25, 0.25, 0.16], [0.1, 0.4, 0.12]].forEach(([a, b, rr]) => { c.beginPath(); c.arc(mx + a * r, my + b * r, rr * r, 0, TAU); c.fill(); }); }
    if (o.sun) { const [mx, my, r] = o.sun; glow(mx, my, r * 10, o.sunGlow || 'rgba(255,190,120,A)', 0.6); glow(mx, my, r * 2.2, 'rgba(255,240,210,A)', 0.9); c.fillStyle = '#fff6e4'; c.beginPath(); c.arc(mx, my, r * 0.55, 0, TAU); c.fill(); }
    // two cloud banks drifting at different speeds, dark bellies, edges lit by the sun / moon / horizon
    if (o.clouds !== 0) { const amt = o.clouds ?? 0.6, W = S.W, Hc = Math.round(S.PH * 0.55); if (CB.width !== W) { CB.width = W; CB.height = Hc; } const t = o.t || 0;
      const L = o.sun || o.moon, litC = o.sun ? '#ffd2a0' : o.moon ? '#c8d4f0' : mix(bot, '#ffffff', 0.35), bodyC = mix(mid, top, 0.45);
      [[0.0, 1.0, 0.012, 0.55], [0.22, 0.75, 0.025, 1]].forEach(([oy, sc, sp, a], li) => { cb.globalCompositeOperation = 'source-over'; cb.clearRect(0, 0, W, Hc); const tw = 1024 * 2.2 * sc, off = -(((t * sp * 900 + S.cam.x * 0.05 * (li + 1) + li * 377) % tw) + tw) % tw;
        for (let x = off; x < W; x += tw) cb.drawImage(CLOUD, x, oy * Hc, tw, Hc * sc);
        cb.globalCompositeOperation = 'source-in'; const cg = cb.createLinearGradient(0, 0, 0, Hc); cg.addColorStop(0, mix(bodyC, litC, li ? 0.35 : 0.15)); cg.addColorStop(0.6, bodyC); cg.addColorStop(1, mix(bodyC, litC, 0.55)); cb.fillStyle = cg; cb.fillRect(0, 0, W, Hc);
        if (L) { cb.globalCompositeOperation = 'source-atop'; const lg2 = cb.createRadialGradient(L[0], L[1] - S.BAR, 0, L[0], L[1] - S.BAR, W * 0.45); lg2.addColorStop(0, mix(litC, litC, 0, 0.8)); lg2.addColorStop(1, mix(litC, litC, 0, 0)); cb.fillStyle = lg2; cb.fillRect(0, 0, W, Hc); }
        c.save(); c.globalAlpha = amt * a; c.drawImage(CB, 0, S.BAR + 10); c.restore(); }); } }
  // the ground: graded to the horizon, broken up with patches, tufts and stones (or snow drifts and glints)
  function ground(y, col, z0 = S.cam.z + 30, z1 = 30000) { const c = g(), snowy = lum(col) > 0.55, p = P(S.cam.x, y, z1), hy = p[1];
    const gr = c.createLinearGradient(0, hy, 0, S.H); gr.addColorStop(0, mix(col, snowy ? '#c8d4ec' : '#8a96a8', 0.3)); gr.addColorStop(0.25, col); gr.addColorStop(1, shade(col.startsWith('#') ? col : '#202020', snowy ? 0.86 : 0.7));
    S.plane(y, -40000, 40000, z0, z1, gr);
    c.save(); const zEnd = Math.min(z1, S.cam.z + 7000);
    for (let r = 0; r < 26; r++) { const z = lerp(Math.max(z0, S.cam.z + 120), zEnd, Math.pow(r / 26, 1.6)), [, py, k] = P(0, y, z); if (py > S.H) continue; const span = S.W / 2 / k + 300;
      for (let j = 0; j < 7; j++) { const hx = hash(r * 17 + j * 3.3) , wx = S.cam.x + (hx - 0.5) * span * 2, [qx, qy, kk] = P(wx, y, z + hash(r + j) * 200), R = (300 + hash(r * 3 + j) * 700) * kk;
        c.globalAlpha = 0.07; c.fillStyle = snowy ? (j % 2 ? '#ffffff' : '#9aa8c8') : (j % 2 ? mix(col, '#a0a060', 0.25) : 'rgba(0,0,0,0.6)'); c.beginPath(); c.ellipse(qx, qy, R, R * 0.12, 0, 0, TAU); c.fill(); } }
    for (let r = 0; r < 40; r++) { const z = lerp(Math.max(z0, S.cam.z + 80), Math.min(zEnd, S.cam.z + 3500), Math.pow(r / 40, 1.7)), [, , k] = P(0, y, z), span = S.W / 2 / k + 100;
      for (let j = 0; j < 10; j++) { const wx = Math.round((S.cam.x + (hash(r * 31 + j) - 0.5) * span * 2) / 40) * 40, [qx, qy, kk] = P(wx, y, z); if (qx < -20 || qx > S.W + 20 || qy > S.H) continue; const s = (10 + hash(j + r * 7) * 18) * kk;
        if (snowy) { c.globalAlpha = 0.5 + 0.5 * Math.sin(r * 3 + j + S.cam.x * 0.01); c.fillStyle = '#ffffff'; c.fillRect(qx, qy, Math.max(1, s * 0.12), Math.max(1, s * 0.12)); }
        else if (j % 3) { c.globalAlpha = 0.5; c.strokeStyle = mix(col, j % 2 ? '#b8b070' : '#000000', 0.35); c.lineWidth = Math.max(0.6, s * 0.08); c.beginPath(); for (let b = -1; b <= 1; b++) { c.moveTo(qx + b * s * 0.2, qy); c.lineTo(qx + b * s * 0.45, qy - s * (0.7 + 0.3 * (b === 0))); } c.stroke(); }
        else { c.globalAlpha = 0.55; c.fillStyle = mix(col, '#9a9488', 0.35); c.beginPath(); c.ellipse(qx, qy - s * 0.12, s * 0.35, s * 0.18, 0, 0, TAU); c.fill(); } } }
    c.restore(); }
  // a room: back wall at z1, side walls at x0/x1, floor y1, ceiling y0; pooled light on the back wall, dark corners, skirting, boards
  function room(x0, x1, y0, y1, z1, wall, floor, o = {}) { const z0 = S.cam.z + 20, c = g(), wb = wall.startsWith('#') ? wall : '#202020';
    const bq = quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], wall);
    const lq = quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], shade(wb, 0.7)), rq = quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], shade(wb, 0.6));
    const fq = S.plane(y1, x0, x1, z0, z1, floor); S.plane(y0, x0, x1, z0, z1, o.ceil || '#050505');
    [bq, lq, rq].forEach((q) => q && tile(c, q, o.tex ? (o.texA || 0.35) : 0.16));
    if (fq) { c.save(); c.beginPath(); fq.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.clip(); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1.2;
      for (let x = Math.ceil(x0 / 70) * 70; x < x1; x += 70) { const a = P(x, y1, z0 + 40), b = P(x, y1, z1); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
      const [, fy] = P(0, y1, z1), fg = c.createLinearGradient(0, fy, 0, S.H); fg.addColorStop(0, 'rgba(255,220,170,0.10)'); fg.addColorStop(1, 'rgba(0,0,0,0.45)'); c.fillStyle = fg; c.fillRect(0, fy, S.W, S.H - fy); c.restore(); }
    if (bq) { const cx = (bq[0][0] + bq[1][0]) / 2, cy = lerp(bq[0][1], bq[2][1], 0.45), R = Math.abs(bq[1][0] - bq[0][0]) * 0.65; c.save(); c.beginPath(); bq.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.clip();
      const lg = c.createRadialGradient(cx, cy, 0, cx, cy, R); lg.addColorStop(0, o.pool || 'rgba(255,214,160,0.16)'); lg.addColorStop(0.5, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(0,0,0,0.5)'); c.fillStyle = lg; c.fillRect(0, 0, S.W, S.H);
      const sk = P(x0, y1 - 22, z1), sk2 = P(x1, y1, z1); c.fillStyle = shade(wb, 0.45); c.fillRect(sk[0], sk[1], sk2[0] - sk[0], sk2[1] - sk[1]); c.restore(); }
    if (!o.plain) { const wd = x1 - x0, n = Math.max(2, Math.round(wd / 420)), st = wd / n, pc = shade(wb, 1.18);
      for (let i = 1; i < n; i++) { const xp = x0 + i * st; box(xp - 34, xp + 34, y0, y1, z1 - 46, z1 - 1, pc, { texA: 0.18, light: { x: -0.6, y: -0.8 } }); box(xp - 46, xp + 46, y1 - 40, y1, z1 - 58, z1 - 1, shade(wb, 0.9), { tex: 0 }); box(xp - 44, xp + 44, y0 + 50, y0 + 80, z1 - 56, z1 - 1, shade(wb, 1.05), { tex: 0 }); }
      const dy = y1 - Math.min(140, (y1 - y0) * 0.22); quad([[x0, dy, z1 - 2], [x1, dy, z1 - 2], [x1, dy + 12, z1 - 2], [x0, dy + 12, z1 - 2]], shade(wb, 1.25)); quad([[x0, dy + 12, z1 - 2], [x1, dy + 12, z1 - 2], [x1, y1 - 22, z1 - 2], [x0, y1 - 22, z1 - 2]], mix(wb, '#000000', 0.25, 0.5));
      if (S.cam.y > y0 + 60) for (let z = z1 - 60; z > S.cam.z + 200; z -= 380) box(x0, x1, y0, y0 + 36, z - 40, z, shade(wb, 0.5), { tex: 0 }); }
    [lq, rq].forEach((q, i) => { if (!q) return; c.save(); c.beginPath(); q.forEach(([a, b], j) => (j ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.clip(); const xs = q.map((p) => p[0]), xa = Math.min(...xs), xb = Math.max(...xs);
      const sg = c.createLinearGradient(i ? xb : xa, 0, i ? xa : xb, 0); sg.addColorStop(0, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sg; c.fillRect(xa, 0, xb - xa, S.H); c.restore(); }); }
  // weather + air
  const snow = (t, n, z1, wind = 1, o = {}) => S.motes(n, { x0: -1800, x1: 1800, y0: -1400, y1: 400, z0: S.cam.z + 40, z1 }, t, { speed: 0.05 * wind, fall: 0.6, size: o.size || 3.2, alpha: o.alpha || 0.8, col: 'rgba(235,242,255,A)' });
  const embers = (t, n, box, o = {}) => S.motes(n, box, t, { speed: 0.06, fall: -0.35, size: o.size || 2.4, alpha: 0.9, col: o.col || 'rgba(255,160,80,A)' });
  function smoke(x, y, z, t, s, col = 'rgba(60,60,60,A)', a = 0.35) { const [sx, sy, k] = P(x, y, z), c = g(); c.save(); c.filter = 'blur(20px)';
    for (let i = 0; i < 9; i++) { const u = (t * 0.12 + i / 9) % 1, r = s * k * (0.4 + u * 1.4); c.fillStyle = col.replace('A', a * (1 - u)); c.beginPath(); c.arc(sx + Math.sin(i * 2 + t * 0.4) * r * 0.6, sy - u * s * k * 3, r, 0, TAU); c.fill(); } c.restore(); }
  function candle(x, y, z, t, s = 1, seed = 0) { const [sx, sy, k] = P(x, y, z), c = g(); c.fillStyle = '#d9cfb2'; c.fillRect(sx - 6 * k * s, sy - 40 * k * s, 12 * k * s, 40 * k * s); S.flame(sx, sy - 40 * k * s, 10 * k * s, t, seed); }
  function title(text, t, t0, t1, o = {}) { const a = Math.min(S.seg(t, t0, t0 + 1.2), 1 - S.seg(t, t1 - 1, t1)); if (a <= 0) return; const c = g(); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = a;
    c.font = `600 ${o.size || 86}px "Cormorant Garamond", Georgia, serif`; c.textAlign = 'center'; c.fillStyle = o.col || '#e9e2d4'; c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 30;
    c.letterSpacing = '6px'; c.fillText(text, S.W / 2, o.y || S.CY + 20); c.restore(); }
  function fadeIn(t, t0, d = 0.8) { const a = 1 - S.seg(t, t0, t0 + d); if (a > 0) { const c = g(); c.fillStyle = `rgba(0,0,0,${a})`; c.fillRect(0, 0, S.W, S.H); } }
  function flash(t, t0, col = '255,255,255', d = 0.6) { const a = t < t0 ? 0 : Math.exp(-(t - t0) / d * 3); if (a > 0.01) { const c = g(); c.fillStyle = `rgba(${col},${a})`; c.fillRect(0, 0, S.W, S.H); } }

  // ---------------------------------------------------------------- the jointed, costumed actor
  // Local units: 100 = shoulder height of an adult ~ standing figure 170 tall, feet at 0, up is negative y.
  const BUF = document.createElement('canvas'), bx = BUF.getContext('2d');
  const R = (a) => [Math.sin(a), Math.cos(a)];
  function pose(o, t) {
    const w = o.walk ? (t * o.walk) % TAU : 0, sw = o.walk ? Math.sin(w) : 0, bob = o.walk ? Math.abs(Math.cos(w)) * 2.5 : 0, br = Math.sin(t * 1.3 + (o.seed || 0)) * 0.8;
    const kn = o.kneel || 0, sit = o.sit || 0, lean = (o.lean || 0) + kn * 0.25 + (o.hunch || 0) * 0.3;
    const hipY = -92 + bob + kn * 38 + sit * 36, hip = [0, hipY], L = 46;
    const leg = (side) => { let a1 = sw * 0.5 * side, a2 = Math.max(0, -sw * side) * 0.9;
      a1 = lerp(a1, side > 0 ? 1.2 : -0.1, kn); a2 = lerp(a2, side > 0 ? 1.4 : 1.47, kn); a1 = lerp(a1, 1.5, sit); a2 = lerp(a2, 1.5, sit);
      const knee = [hip[0] + Math.sin(a1) * L, hip[1] + Math.cos(a1) * L], ank = [knee[0] + Math.sin(a1 - a2) * L, knee[1] + Math.cos(a1 - a2) * L]; return [hip, knee, ank]; };
    const neck = [Math.sin(lean) * 70, hipY - Math.cos(lean) * 70 + br * 0.3];
    const arm = (side, reach, up, swing) => { const sh = [neck[0] + side * 15, neck[1] + 8]; let a1 = (o.walk ? -sw * 0.45 * side : 0) + swing;
      a1 = lerp(a1, 1.45, reach); a1 = lerp(a1, 2.7, up); const a2 = lerp(0.25, 0.1, reach) + lerp(0, -0.2, up);
      const el = [sh[0] + Math.sin(a1) * 38, sh[1] + Math.cos(a1) * 38], ha = [el[0] + Math.sin(a1 + a2) * 36, el[1] + Math.cos(a1 + a2) * 36]; return [sh, el, ha]; };
    const near = arm(1, o.reach ?? o.point ?? 0, o.raise || 0, (o.carry ? 0.9 : 0) + (o.armOut || 0)), far = arm(-1, o.reach2 ?? (o.reach || 0) * 0.6, o.raise2 || 0, o.carry ? 0.7 : 0);
    return { hip, neck, head: [neck[0] + Math.sin(lean) * 8 + (o.nod || 0) * 4, neck[1] - 20], legs: [leg(-1), leg(1)], near, far, lean, br };
  }
  // draw one actor into the buffer (local units * sc), then onto the frame with rim light, key light and depth blur
  function actor(x, y, z, o, t) {
    const [sx, sy, k, d] = P(x, y, z); if (d < 30) return; const hgt = (o.h || 175) * k; if (hgt < 3 || sx < -hgt || sx > S.W + hgt) return;
    const sc = hgt / 175, pad = 1.2, W = Math.ceil(hgt * 1.4 * pad), H = Math.ceil(hgt * 1.25 * pad); BUF.width = Math.min(W, 2600); BUF.height = Math.min(H, 2600);
    const c = bx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, BUF.width, BUF.height); c.translate(BUF.width / 2, BUF.height * 0.92); c.scale(sc * (o.face || 1), sc);
    const p = pose(o, t), cs = o.cos || {}; c.lineCap = 'round'; c.lineJoin = 'round';
    const limb = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.stroke(); };
    const body = cs.body || '#121212', skin = cs.skin || '#3a2c24', cloth = cs.cloth || body;
    // far arm, far leg, cloak back
    if (cs.cape) { c.fillStyle = cs.cape; const sway = Math.sin(t * 1.1 + (o.seed || 0)) * 6 + (o.walk ? -8 : 0) + (o.wind || 0) * Math.sin(t * 3) * 10;
      c.beginPath(); c.moveTo(p.neck[0] - 20, p.neck[1] + 4); c.lineTo(p.neck[0] + 20, p.neck[1] + 4); c.quadraticCurveTo(p.hip[0] + 40 + sway, p.hip[1] + 30, 30 + sway * 1.5, -4 * (1 - (o.kneel || 0))); c.lineTo(-38 + sway * 1.5, -2); c.quadraticCurveTo(p.hip[0] - 40 + sway, p.hip[1] + 30, p.neck[0] - 20, p.neck[1] + 4); c.fill(); }
    limb(p.far, 13 * (cs.bulk || 1), shade(cloth.startsWith('#') ? cloth : '#121212', 0.7)); limb(p.legs[0], 15 * (cs.bulk || 1), shade((cs.legs || body), 0.75));
    limb(p.legs[1], 15 * (cs.bulk || 1), cs.legs || body);
    if (cs.boots) [p.legs[0][2], p.legs[1][2]].forEach(([ax, ay]) => { c.fillStyle = cs.boots; c.beginPath(); c.ellipse(ax + 5, ay - 2, 11, 6, 0, 0, TAU); c.fill(); });
    // torso
    c.fillStyle = cloth; c.beginPath(); const bw = 20 * (cs.bulk || 1); c.moveTo(p.neck[0] - bw, p.neck[1] + 4); c.lineTo(p.neck[0] + bw, p.neck[1] + 4); c.lineTo(p.hip[0] + bw * 0.8, p.hip[1]); c.lineTo(p.hip[0] - bw * 0.8, p.hip[1]); c.closePath(); c.fill();
    if (cs.dress) { c.fillStyle = cs.dress; c.beginPath(); c.moveTo(p.hip[0] - 18, p.hip[1] - 10); c.lineTo(p.hip[0] + 18, p.hip[1] - 10); c.quadraticCurveTo(34 + (o.walk ? Math.sin(t * o.walk) * 6 : 0), -40, 30, 0); c.lineTo(-30, 0); c.quadraticCurveTo(-34, -40, p.hip[0] - 18, p.hip[1] - 10); c.fill(); }
    if (cs.robe) { c.fillStyle = cs.robe; c.beginPath(); c.moveTo(p.neck[0] - 22, p.neck[1] + 6); c.lineTo(p.neck[0] + 22, p.neck[1] + 6); c.lineTo(34, -2); c.lineTo(-34, -2); c.closePath(); c.fill(); }
    if (cs.coat) { c.fillStyle = cs.coat; c.beginPath(); c.moveTo(p.neck[0] - 22, p.neck[1] + 4); c.lineTo(p.neck[0] + 22, p.neck[1] + 4); c.lineTo(p.hip[0] + 28, p.hip[1] + 34); c.lineTo(p.hip[0] - 28, p.hip[1] + 34); c.closePath(); c.fill(); }
    if (cs.armor) { const gr = c.createLinearGradient(p.neck[0] - 20, p.neck[1], p.neck[0] + 20, p.hip[1]); gr.addColorStop(0, cs.armorHi || '#7c8584'); gr.addColorStop(0.5, cs.armor); gr.addColorStop(1, '#0a0c0c');
      c.fillStyle = gr; c.beginPath(); c.moveTo(p.neck[0] - 19, p.neck[1] + 6); c.lineTo(p.neck[0] + 19, p.neck[1] + 6); c.lineTo(p.hip[0] + 15, p.hip[1] - 6); c.lineTo(p.hip[0] - 15, p.hip[1] - 6); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1.5; for (let i = 1; i < 4; i++) { const yy = lerp(p.neck[1] + 6, p.hip[1] - 6, i / 4); c.beginPath(); c.moveTo(p.neck[0] - 17 + i, yy); c.lineTo(p.neck[0] + 17 - i, yy); c.stroke(); }
      if (cs.tunic) { c.fillStyle = cs.tunic; c.beginPath(); c.moveTo(p.hip[0] - 17, p.hip[1] - 8); c.lineTo(p.hip[0] + 17, p.hip[1] - 8); c.lineTo(p.hip[0] + 22, p.hip[1] + 30); c.lineTo(p.hip[0] - 22, p.hip[1] + 30); c.closePath(); c.fill(); }
      [p.near[0], p.far[0]].forEach(([qx, qy], i) => { c.fillStyle = i ? shade('#3c4342', 0.7) : (cs.armorHi || '#5d6564'); c.beginPath(); c.ellipse(qx, qy - 2, 15, 10, 0, Math.PI, 0); c.lineTo(qx + 15, qy + 4); c.lineTo(qx - 15, qy + 4); c.fill(); }); }
    if (cs.sash) { c.strokeStyle = cs.sash; c.lineWidth = 5; c.beginPath(); c.moveTo(p.neck[0] - 16, p.neck[1] + 8); c.lineTo(p.hip[0] + 15, p.hip[1] - 4); c.stroke(); }
    // head
    const [hx, hy] = p.head, hr = 11 * (cs.headS || 1);
    c.fillStyle = skin; c.beginPath(); c.ellipse(hx + 1, hy, hr * 0.85, hr, 0, 0, TAU); c.fill();
    if (cs.hair) { c.fillStyle = cs.hair; c.beginPath(); c.ellipse(hx - 1, hy - hr * 0.35, hr * 0.95, hr * 0.75, 0, Math.PI * 0.95, Math.PI * 2.08); c.fill();
      if (cs.longHair) { c.beginPath(); c.moveTo(hx - hr, hy - hr * 0.3); c.quadraticCurveTo(hx - hr * 1.6, hy + hr * 2, hx - hr * 0.8, hy + hr * 3.4); c.lineTo(hx + hr * 0.2, hy + hr * 1.2); c.closePath(); c.fill(); } }
    if (cs.beard) { c.fillStyle = cs.beard; c.beginPath(); c.ellipse(hx + 3, hy + hr * 0.55, hr * 0.7, hr * 0.6, 0, 0, Math.PI); c.fill(); }
    if (cs.bandage) { c.strokeStyle = cs.bandage; c.lineWidth = 3; for (let i = -2; i <= 3; i++) { c.beginPath(); c.moveTo(hx - hr, hy + i * 3.2); c.lineTo(hx + hr, hy + i * 3.2 + 1.5); c.stroke(); } }
    if (cs.hat) { c.fillStyle = cs.hat; c.fillRect(hx - hr * 1.5, hy - hr * 0.9, hr * 3, hr * 0.35); c.fillRect(hx - hr * 0.85, hy - hr * 1.9, hr * 1.7, hr * 1.1); }
    if (cs.cap) { c.fillStyle = cs.cap; c.beginPath(); c.ellipse(hx, hy - hr * 0.6, hr * 1.05, hr * 0.55, 0, Math.PI, 0); c.fill(); c.fillRect(hx, hy - hr * 0.7, hr * 1.3, hr * 0.22); }
    if (cs.helmet) { c.fillStyle = cs.helmet; c.beginPath(); c.ellipse(hx, hy - hr * 0.3, hr * 1.12, hr * 0.95, 0, Math.PI, 0); c.lineTo(hx + hr * 1.1, hy + hr * 0.2); c.lineTo(hx - hr * 1.1, hy + hr * 0.2); c.fill(); c.fillRect(hx - 1.5, hy - hr * 1.3, 3, hr * 1.4); }
    if (cs.hood) { c.fillStyle = cs.hood; c.beginPath(); c.moveTo(hx - hr * 1.45, hy + hr * 1.3); c.quadraticCurveTo(hx - hr * 1.6, hy - hr * 1.2, hx, hy - hr * 1.9); c.quadraticCurveTo(hx + hr * 1.6, hy - hr * 1.2, hx + hr * 1.45, hy + hr * 1.3); c.lineTo(hx + hr * 0.9, hy + hr * 1.1); c.quadraticCurveTo(hx, hy - hr * 1.2, hx - hr * 0.9, hy + hr * 1.1); c.closePath(); c.fill(); }
    if (cs.mask) { const gr = c.createLinearGradient(hx - hr, hy - hr, hx + hr, hy + hr); gr.addColorStop(0, cs.maskHi || '#8a9291'); gr.addColorStop(0.5, cs.mask); gr.addColorStop(1, '#0d0f10');
      c.fillStyle = gr; c.beginPath(); c.moveTo(hx - hr * 0.8, hy - hr * 0.55); c.quadraticCurveTo(hx, hy - hr * 1.05, hx + hr * 0.8, hy - hr * 0.55); c.lineTo(hx + hr * 0.7, hy + hr * 0.85); c.quadraticCurveTo(hx, hy + hr * 1.2, hx - hr * 0.7, hy + hr * 0.85); c.closePath(); c.fill();
      c.fillStyle = o.eyes ? `rgba(170,255,200,${o.eyes})` : 'rgba(0,0,0,0.85)'; if (o.eyes) { c.shadowColor = '#7dffb0'; c.shadowBlur = 6; } [-0.38, 0.38].forEach((dx) => c.fillRect(hx + dx * hr - hr * 0.22, hy - hr * 0.12, hr * 0.44, hr * 0.13)); c.shadowBlur = 0; }
    // near arm on top, hands, held prop
    limb(p.near, 13 * (cs.bulk || 1), cs.arms || cloth); const [hx2, hy2] = p.near[2];
    c.fillStyle = cs.gloves || skin; c.beginPath(); c.arc(hx2, hy2, 5.5 * (cs.bulk || 1), 0, TAU); c.fill();
    if (o.prop === 'torch') { c.strokeStyle = '#2a1a0e'; c.lineWidth = 4; c.beginPath(); c.moveTo(hx2, hy2 + 10); c.lineTo(hx2 + 4, hy2 - 26); c.stroke(); }
    if (o.prop === 'case') { c.fillStyle = '#2a1c12'; c.fillRect(hx2 - 14, hy2, 28, 20); }
    if (o.prop === 'spear') { c.strokeStyle = '#1b1510'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx2, hy2 + 60); c.lineTo(hx2 + 3, hy2 - 110); c.stroke(); c.fillStyle = '#8a8f90'; c.beginPath(); c.moveTo(hx2 - 3, hy2 - 108); c.lineTo(hx2 + 3, hy2 - 128); c.lineTo(hx2 + 9, hy2 - 108); c.fill(); }
    if (o.prop === 'book') { c.fillStyle = '#4a2a18'; c.fillRect(hx2 - 16, hy2 - 10, 32, 22); c.fillStyle = '#d8cba8'; c.fillRect(hx2 - 14, hy2 - 8, 28, 3); }
    if (o.prop === 'baby' || o.carry) { c.fillStyle = o.carry ? (o.carryCol || '#2a2420') : '#d9d0bf'; c.beginPath(); c.ellipse(p.neck[0] + 14, p.neck[1] + 34, o.carry ? 18 : 13, o.carry ? 30 : 9, -0.5, 0, TAU); c.fill(); }
    // lighting on the figure only (source-atop): key light from one side, shadow on the other, optional colour wash
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop';
    const key = o.key || { side: -1, col: 'rgba(255,170,100,A)', a: 0.35 }, kx = key.side < 0 ? 0 : BUF.width, gr = c.createLinearGradient(kx, 0, BUF.width - kx, 0);
    gr.addColorStop(0, key.col.replace('A', key.a)); gr.addColorStop(0.55, key.col.replace('A', 0)); gr.addColorStop(1, 'rgba(0,0,0,0.45)'); c.fillStyle = gr; c.fillRect(0, 0, BUF.width, BUF.height);
    if (o.wash) { c.fillStyle = o.wash; c.fillRect(0, 0, BUF.width, BUF.height); } c.globalCompositeOperation = 'source-over';
    // onto the frame: rim glow behind (drop-shadow of the silhouette), depth blur, contact shadow
    const m = g(); m.save(); if (o.shadow !== false) { m.globalAlpha = 0.5; m.fillStyle = '#000'; m.filter = `blur(${Math.max(2, hgt * 0.03)}px)`; m.beginPath(); m.ellipse(sx, sy, hgt * 0.22, hgt * 0.04, 0, 0, TAU); m.fill(); m.globalAlpha = 1; }
    const blur = o.blur || 0, rim = o.rim; m.filter = (rim ? `drop-shadow(0 0 ${Math.max(1, hgt * 0.004).toFixed(1)}px ${rim}) drop-shadow(0 0 ${Math.max(1.5, hgt * 0.012).toFixed(1)}px ${rim})` : '') + (blur > 0.4 ? ` blur(${blur.toFixed(1)}px)` : '') || 'none';
    if (o.alpha != null) m.globalAlpha = o.alpha; m.drawImage(BUF, sx - BUF.width / 2, sy - BUF.height * 0.92); m.restore();
  }

  // ---------------------------------------------------------------- the cast (original designs)
  const CAST = {
    boy: { h: 112, cos: { cloth: '#2b2420', legs: '#1e1915', skin: '#6b5040', hair: '#120c08', headS: 1.25, boots: '#0e0a08' } },
    teen: { h: 158, cos: { cloth: '#1d1a18', legs: '#151210', skin: '#6b5040', hood: '#14110f', cape: '#17130f', boots: '#0c0a08' } },
    student: { h: 172, cos: { cloth: '#23252a', legs: '#17181b', skin: '#6b5040', hair: '#100b08', boots: '#0c0c0c' } },
    bandaged: { h: 172, cos: { cloth: '#1a1b1e', legs: '#121315', skin: '#6b5040', hair: '#100b08', bandage: '#d8d2c4', boots: '#0c0c0c' } },
    traveler: { h: 172, cos: { cloth: '#2a241d', robe: '#2f2820', skin: '#6b5040', hood: '#251f19', cape: '#2a231b', bandage: '#bdb3a0' } },
    ruler: { h: 186, cos: { cloth: '#1a1d1d', legs: '#1c2020', armor: '#3b4242', armorHi: '#8b9493', tunic: '#123f2c', cape: '#0f3524', hood: '#0f3726', mask: '#4b5353', maskHi: '#a3abaa', gloves: '#3e4545', boots: '#2a2f2f', bulk: 1.15, skin: '#3b4242' } },
    armorSuit: { h: 1.92, top: '#3b4242', bottom: '#2a2f2f', shoes: '#2a2f2f', skin: '#7a8282', metal: 0.8, parts: { pauldrons: '#4a5252', tunic: '#0b2a1d' } },
    armorLight: { h: 1.92, top: '#a8b0b8', bottom: '#8a9298', shoes: '#8a9298', skin: '#c0c6cc', metal: 0.7, parts: { mask: '#c8ced4', pauldrons: '#d0d6dc', cape: '#1e4a34', eyes: '#9affc8' } },
    godking: { h: 200, cos: { cloth: '#cfd3d8', legs: '#bfc4ca', armor: '#d8dde2', armorHi: '#ffffff', tunic: '#b49a52', cape: '#e9e4d6', hood: '#efeadc', mask: '#c9ced4', maskHi: '#ffffff', gloves: '#d0d5da', boots: '#b9bec4', bulk: 1.2, skin: '#c9ced4' } },
    werner: { h: 176, cos: { cloth: '#3a2f24', legs: '#2a221a', skin: '#8a6a52', hair: '#3a3028', beard: '#4a4036', boots: '#1a140f' } },
    cynthia: { h: 168, cos: { cloth: '#2c1418', dress: '#3a1118', skin: '#8a6a56', hair: '#0e0808', longHair: 1, cape: '#1c0c10' } },
    boris: { h: 170, cos: { cloth: '#3b3026', legs: '#2c241c', skin: '#8a6a52', hair: '#bcb4a6', beard: '#bcb4a6', cap: '#2b241e', bulk: 1.15, boots: '#1a140f' } },
    officer: { h: 180, cos: { cloth: '#2a2f3a', legs: '#1a1d24', skin: '#7a5e4a', cap: '#1a1d24', sash: '#8a1c1c', boots: '#0c0c0c', gloves: '#111' } },
    soldier: { h: 176, cos: { cloth: '#2c3138', legs: '#1c1f24', skin: '#6e5442', helmet: '#3a4046', boots: '#0c0c0c' } },
    suitman: { h: 176, cos: { cloth: '#1d1f24', legs: '#16171a', skin: '#8a6a52', hat: '#111214', boots: '#0b0b0b' } },
    woman: { h: 164, cos: { cloth: '#3b2a30', dress: '#4a2632', skin: '#8a6a56', hair: '#2a1a12', longHair: 1 } },
    rival: { h: 182, cos: { cloth: '#2a3442', legs: '#1d232b', skin: '#8a6a52', hair: '#3b2e24', boots: '#0c0c0c' } },
    monk: { h: 166, cos: { cloth: '#6a2a14', robe: '#7a3416', skin: '#7a5a44', hair: null, headS: 1.05 } },
    villager: { h: 168, cos: { cloth: '#3a3128', legs: '#2a241c', skin: '#7a5e4a', hair: '#1a120c' } },
    oldwoman: { h: 150, cos: { cloth: '#2e2a26', dress: '#35302b', skin: '#8a6e5a', hood: '#3a342e', hunch: 1 } },
    child: { h: 104, cos: { cloth: '#4a3a2a', legs: '#2c241c', skin: '#8a6a52', hair: '#1a120c', headS: 1.25 } },
    sorcerer: { h: 182, cos: { cloth: '#1c2a4a', robe: '#1d2440', cape: '#7a1a1a', skin: '#7a5e4a', hair: '#1a1410', gloves: '#c8a050' } },
    guard: { h: 196, cos: { cloth: '#2f3536', legs: '#262b2c', armor: '#3a4142', armorHi: '#7d8786', skin: '#2f3536', mask: '#2c3233', maskHi: '#6d7675', bulk: 1.2, boots: '#1d2122' } },
    delegate: { h: 172, cos: { cloth: '#20222a', legs: '#15161a', skin: '#7a5e4a', hair: '#1a1410' } },
  };
  function cast(name, x, y, z, t, o = {}) { const c = CAST[name]; actor(x, y, z, { ...o, h: (o.h || c.h) * (o.scale || 1), cos: { ...c.cos, ...(o.cos || {}) }, hunch: o.hunch ?? c.cos.hunch }, t); }

  // the hero silhouettes he fought: original, power-suggesting figures (no comic costumes)
  function powerFigure(kind, x, y, z, t, o = {}) {
    const base = { h: o.h || 182, cos: { cloth: '#0b0c0e', legs: '#0b0c0e', skin: '#0b0c0e', hair: '#0b0c0e', boots: '#0b0c0e' }, rim: o.rim, face: o.face, key: { side: 1, col: 'rgba(255,255,255,A)', a: 0 }, ...o };
    const [sx, sy, k] = P(x, y, z), H = base.h * k;
    if (kind === 'flame') { glow(sx, sy - H * 0.55, H * 1.2, 'rgba(255,130,40,A)', 0.45); S.flame(sx, sy - H * 0.2, H * 0.32, t, 3); actor(x, y, z, { ...base, rim: 'rgba(255,150,60,0.95)', wash: 'rgba(255,120,40,0.25)' }, t); S.flame(sx, sy - H * 0.75, H * 0.22, t, 7); }
    else if (kind === 'stone') actor(x, y, z, { ...base, h: base.h * 1.15, cos: { ...base.cos, bulk: 1.9, cloth: '#3a2c20', legs: '#33271c', skin: '#3a2c20', hair: null, headS: 0.85 }, rim: o.rim || 'rgba(255,170,90,0.7)' }, t);
    else if (kind === 'stretch') actor(x, y, z, { ...base, h: base.h * 1.08, reach: 1, armOut: -0.4, cos: { ...base.cos, cloth: '#1a2b4a', legs: '#162440' } }, t);
    else if (kind === 'shimmer') actor(x, y, z, { ...base, alpha: 0.35 + 0.15 * Math.sin(t * 3), cos: { ...base.cos, longHair: 1, dress: '#0b0c0e', hair: '#0b0c0e' }, rim: 'rgba(160,210,255,0.9)' }, t);
    else actor(x, y, z, base, t);
  }
  // the red demon: smoke and two burning eyes, larger than anything in the frame
  function demon(x, y, z, t, s = 1, a = 1) { const [sx, sy, k] = P(x, y, z), H = 900 * s * k, c = g(); c.save(); c.globalAlpha = a; c.filter = 'blur(14px)';
    for (let i = 0; i < 14; i++) { const u = i / 14, r = H * (0.18 + 0.22 * Math.sin(u * Math.PI)), xx = sx + Math.sin(t * 0.6 + i * 1.7) * H * 0.08, yy = sy - H * u;
      const gr = c.createRadialGradient(xx, yy, 1, xx, yy, r); gr.addColorStop(0, 'rgba(150,10,10,0.55)'); gr.addColorStop(1, 'rgba(60,0,0,0)'); c.fillStyle = gr; c.beginPath(); c.arc(xx, yy, r, 0, TAU); c.fill(); }
    c.filter = 'none'; c.fillStyle = 'rgba(20,0,0,0.85)'; [-1, 1].forEach((sd) => { c.beginPath(); c.moveTo(sx + sd * H * 0.12, sy - H * 0.82); c.quadraticCurveTo(sx + sd * H * 0.3, sy - H * 1.05, sx + sd * H * 0.2, sy - H * 1.18); c.quadraticCurveTo(sx + sd * H * 0.2, sy - H * 0.98, sx + sd * H * 0.05, sy - H * 0.86); c.fill(); });
    c.restore(); [-1, 1].forEach((sd) => { glow(sx + sd * H * 0.07, sy - H * 0.78, H * 0.09, 'rgba(255,90,30,A)', 0.9 * a); glow(sx + sd * H * 0.07, sy - H * 0.78, H * 0.025, 'rgba(255,230,160,A)', 1 * a); }); }

  // ---------------------------------------------------------------- the 3D cast (real rigged bodies + costume pieces; all original looks)
  const ASSETS = [];   // the film now uses the 2D cast (cast2d.js); no 3D models are loaded
  const C3 = {
    boy: { h: 1.22, child: 1, top: '#2e3a4c', bottom: '#2a221a', shoes: '#120c08', hair: '#120c08', parts: {} },
    youth: { h: 1.58, top: '#2e3a4c', bottom: '#1a1a1c', hair: '#120c08' },
    teen: { h: 1.7, top: '#1d1a18', bottom: '#151210', parts: { hood: '#17130f', cloak: '#17130f' } },
    student: { h: 1.8, top: '#2e3440', bottom: '#17181b', hair: '#100b08', parts: {} },
    bandaged: { h: 1.8, top: '#26282c', bottom: '#121315', parts: { bandage: '#d8d2c4' } },
    traveler: { h: 1.8, top: '#2a241d', bottom: '#2a241d', parts: { hood: '#2a231b', cloak: '#2a231b', bandage: '#bdb3a0' } },
    ruler: { h: 1.92, top: '#3b4242', bottom: '#2a2f2f', shoes: '#2a2f2f', skin: '#7a8282', metal: 0.75, parts: { hood: '#0a2116', cloak: '#091d14', mask: '#6a7272', pauldrons: '#4a5252', tunic: '#0b2a1d', eyes: '#7dffb0' } },
    armorSuit: { h: 1.92, top: '#3b4242', bottom: '#2a2f2f', shoes: '#2a2f2f', skin: '#7a8282', metal: 0.8, parts: { pauldrons: '#4a5252', tunic: '#0b2a1d' } },
    armorLight: { h: 1.92, top: '#a8b0b8', bottom: '#8a9298', shoes: '#8a9298', skin: '#c0c6cc', metal: 0.7, parts: { mask: '#c8ced4', pauldrons: '#d0d6dc', cape: '#1e4a34', eyes: '#9affc8' } },
    godking: { h: 2.02, top: '#d8dde2', bottom: '#c8cdd2', shoes: '#c8cdd2', skin: '#d0d5da', metal: 0.6, parts: { hood: '#efeadc', cloak: '#e9e4d6', mask: '#dfe3e6', pauldrons: '#eef0f2', tunic: '#b49a52', eyes: '#ffe9a0' } },
    werner: { h: 1.76, top: '#2f3d33', bottom: '#1a1a1c', hair: '#3a3028', parts: { beard: '#4a4036' } },
    cynthia: { body: 'f', h: 1.68, top: '#1a0c14', bottom: '#1a0c14', hair: '#0e0808', parts: { dress: '#2a0c16', longHair: '#0e0808' } },
    boris: { h: 1.72, top: '#4a1e1a', bottom: '#2c241c', hair: '#bcb4a6', parts: { beard: '#bcb4a6', cap: '#2b241e' } },
    officer: { h: 1.84, top: '#2a2f3a', bottom: '#1a1d24', parts: { cap: '#1a1d24', cape: '#3a0e0e' } },
    soldier: { h: 1.8, top: '#2c3138', bottom: '#1c1f24', parts: { helmet: '#4a5056' } },
    suitman: { h: 1.78, top: '#22252b', bottom: '#16171a', parts: { hat: '#111214' } },
    woman: { body: 'f', h: 1.66, top: '#4a2632', bottom: '#4a2632', hair: '#2a1a12', parts: { dress: '#4a2632', longHair: '#2a1a12' } },
    rival: { h: 1.86, top: '#d8dcde', bottom: '#1d232b', hair: '#3b2e24' },
    monk: { h: 1.7, top: '#7a3416', bottom: '#7a3416', hairStyle: 'none', parts: { robe: '#7a3416' } },
    villager: { h: 1.75, top: '#3a4450', bottom: '#2a241c', hair: '#1a120c', parts: {} },
    villagerF: { body: 'f', h: 1.64, top: '#3b2a30', bottom: '#3b2a30', hair: '#2a1a12', parts: { dress: '#3b2a30', longHair: '#2a1a12' } },
    oldwoman: { body: 'f', h: 1.55, top: '#35302b', bottom: '#35302b', parts: { dress: '#35302b', hood: '#3a342e' } },
    child: { h: 1.15, child: 1, top: '#4a3a5a', bottom: '#2c241c', hair: '#1a120c', parts: {} },
    sorcerer: { h: 1.84, top: '#1d2440', bottom: '#1d2440', hair: '#1a1410', parts: { robe: '#1d2440', cape: '#7a1a1a', collar: '#7a1a1a' } },
    guard: { h: 1.96, top: '#3a4142', bottom: '#2a3031', skin: '#3a4142', metal: 0.8, parts: { mask: '#3a4142', helmet: '#3a4142', pauldrons: '#4a5252', eyes: '#ff5a3a' } },
    delegate: { h: 1.78, top: '#1e2128', bottom: '#15161a', hair: '#1a1410', parts: {} },
    horse: { animal: 'horse', h: 1.75 },
    // the rival's three allies: original figures that suggest a power, never a costume
    stoneman: { h: 2.25, top: '#7a4a28', bottom: '#6a3e20', shoes: '#5a3418', skin: '#8a5a32', hairStyle: 'none' },
    flameman: { h: 1.8, top: '#ff7a20', bottom: '#ff6a10', shoes: '#ff5a10', skin: '#ffa040', hairStyle: 'none' },
    shimmer: { body: 'f', h: 1.7, top: '#9ac8ff', bottom: '#9ac8ff', skin: '#c8e0ff', hair: '#c8e0ff', parts: { longHair: '#c8e0ff' } },
  };
  // one actor: K.c3('ruler', x, y, z, t, { move: 'walk', turn: 0, id, eyes, key: [col, i, side], rim: [col, i], amb, blur, fog, wind })
  // ---------------------------------------------------------------- the 2D cast in the world (replaces the 3D actor layer)
  // scene names -> 2D cast names
  const MAP2 = { boy: 'victorBoy', youth: 'victorTeen', teen: 'victorTeen', student: 'victorStudent', bandaged: 'victorScarred', traveler: 'traveler', ruler: 'ruler', godking: 'godking',
    werner: 'werner', cynthia: 'cynthia', boris: 'boris', officer: 'officer', soldier: 'soldier', suitman: 'suitman', woman: 'valeria', rival: 'reed', monk: 'monk', villager: 'villager',
    villagerF: 'villagerF', oldwoman: 'oldwoman', child: 'child', sorcerer: 'sorcerer', guard: 'guard', delegate: 'delegate', horse: 'horse', armorSuit: 'armorSuit', armorLight: 'heroArmor',
    stoneman: 'stoneman', flameman: 'flameman', shimmer: 'shimmer' };
  // a scene "move" -> a 2D pose at time t
  function pose2(move, t, sp = 1) { const w = t * 6 * sp, s1 = Math.sin(t * 2.2);
    switch (move) {
      case 'walk': case 'formalwalk': case 'crouchwalk': return { walk: w };
      case 'run': case 'sprint': return { walk: w * 1.7, lean: 0.22 };
      case 'talk': case 'sittalk': return { armR: [0.55 + 0.25 * s1, 1.0 + 0.2 * Math.sin(t * 3.1)], armL: [0.2, 0.4], ...(move === 'sittalk' ? { sit: 1 } : {}) };
      case 'interact': case 'pickup': case 'push': return { armR: [1.25 + 0.15 * s1, 0.35], armL: [0.9, 0.5], lean: 0.12 };
      case 'spell': return { armL: [1.9 + 0.15 * s1, 0.2], armR: [1.9 - 0.15 * s1, 0.2] };
      case 'torch': return { armR: [2.5, 0.15] };
      case 'kneel': return { kneel: 1, armR: [0.9, 0.6], armL: [0.6, 0.6] };
      case 'crouch': return { kneel: 1, lean: 0.35, armR: [0.6, 0.9], armL: [0.6, 0.9] };
      case 'sit': case 'sitdown': return { sit: 1, armR: [0.6, 1.2], armL: [0.6, 1.2] };
      case 'pistol': return { armR: [1.55, 0.02] };
      case 'sitpistol': return { sit: 1, armR: [1.55, 0.02], armL: [0.6, 1.2] };
      case 'hit': case 'hithead': return { lean: -0.22, armL: [0.9, 1.4], armR: [0.7, 1.6] };
      case 'sword': return { armR: [1.2 + Math.sin(t * 7) * 1.0, 0.3], lean: 0.1 };
      default: return {};
    } }
  // draw one cast member at world (x, y, z): lit by the scene (key side + colour, rim colour, ambient), depth-blurred, contact shadow
  const BUF2 = document.createElement('canvas'), b2 = BUF2.getContext('2d'), RIMB = document.createElement('canvas'), rb = RIMB.getContext('2d');
  function c3(name, x, y, z, t, o = {}) { const n = MAP2[name] || name, B = C2.CAST[n]; if (!B) return; const [sx, sy, k, d] = P(x, y, z); if (d < 25) return;
    const hgt0 = (B.h || 180) * k * 1.25; if (hgt0 < 3 || sx < -hgt0 * 1.5 || sx > S.W + hgt0 * 1.5) return; if (S.actors) S.actors.push([sx, sy, (B.h || 180) * k, S.actors.length]);
    const ts = clamp(g().getTransform().a, 1, 3.2), hgt = hgt0 * ts, kk = k * ts;
    const turn = o.turn || 0, sn = Math.sin(turn), cs = Math.cos(turn), back = cs < -0.35, view = Math.min(1, Math.abs(sn) * 1.15), face = sn >= 0 ? 1 : -1;
    const W2 = Math.min(4096, Math.ceil(hgt * 2.2)), H2 = Math.min(4096, Math.ceil(hgt * 1.4)); BUF2.width = W2; BUF2.height = H2; b2.clearRect(0, 0, W2, H2);
    const key = o.key || ['#ffd8b0', 1.6, -1], rimC = (o.rim && o.rim[0]) || '#ffe0c0', L = [(key[2] || -1) * 0.6, -0.8];
    const pose = pose2(o.move || 'idle', (t || 0) + (o.seed || 0), o.speed || 1), death = o.move === 'death';
    b2.save(); if (death) { b2.translate(W2 / 2, H2 * 0.9); b2.rotate(-Math.PI / 2 * face); b2.translate(-W2 / 2, -H2 * 0.9); }
    C2.draw(b2, n, W2 / 2, H2 * 0.9, kk, { view, face, pose, t: (t || 0) + (o.seed || 0), light: L, rim: rimC, eyes: o.eyes, expr: o.expr, back, wind: o.wind, alpha: 1 }); b2.restore();
    // scene light on the figure: darken by the ambient level, wash with the key colour from its side, warm/cool rim from the back light
    b2.globalCompositeOperation = 'source-atop'; const amb = o.amb ?? 0.3, dk = Math.max(0, 0.55 - amb * 0.7); b2.fillStyle = `rgba(8,6,14,${dk})`; b2.fillRect(0, 0, W2, H2);
    const kx = key[2] < 0 ? 0 : W2, gr = b2.createLinearGradient(kx, 0, W2 - kx, 0); const kc = key[0], ki = Math.min(1, (key[1] || 1) * 0.16);
    gr.addColorStop(0, hexA(kc, ki)); gr.addColorStop(0.6, hexA(kc, 0)); b2.fillStyle = gr; b2.fillRect(0, 0, W2, H2); b2.globalCompositeOperation = 'source-over';
    { const ri0 = (o.rim && o.rim[1]) || 2, rs = Math.max(1, hgt * 0.0032 * Math.min(2, ri0 / 2)), rx = -(key[2] || -1) * rs, ry = rs * 0.6;
      if (RIMB.width !== W2 || RIMB.height !== H2) { RIMB.width = W2; RIMB.height = H2; } else rb.clearRect(0, 0, W2, H2);
      rb.globalCompositeOperation = 'source-over'; rb.drawImage(BUF2, 0, 0); rb.globalCompositeOperation = 'source-in'; rb.fillStyle = rimC; rb.fillRect(0, 0, W2, H2);
      rb.globalCompositeOperation = 'destination-out'; rb.drawImage(BUF2, -rx, ry); rb.globalCompositeOperation = 'source-over';
      b2.globalCompositeOperation = 'source-atop'; b2.globalAlpha = Math.min(0.6, 0.2 + ri0 * 0.08); b2.drawImage(RIMB, 0, 0); b2.globalAlpha = 1; b2.globalCompositeOperation = 'source-over'; }
    const m = g(); m.save(); if (o.shadow !== false && !death) { m.globalAlpha = 0.45; m.fillStyle = '#000'; m.filter = `blur(${Math.max(2, hgt0 * 0.02 * ts).toFixed(1)}px)`; m.beginPath(); m.ellipse(sx, sy, hgt0 * 0.2, hgt0 * 0.035, 0, 0, TAU); m.fill(); m.globalAlpha = 1; }
    const ri = (o.rim && o.rim[1]) || 2, rr = Math.max(1, hgt0 * ts * 0.004 * Math.min(2.5, ri / 2));
    m.filter = ((ri > 3 ? `drop-shadow(0 0 ${rr.toFixed(1)}px ${rimC}) ` : '') + ((o.blur || 0) > 0.4 ? `blur(${o.blur.toFixed(1)}px)` : '')) || 'none'; if (o.alpha != null) m.globalAlpha = o.alpha;
    m.drawImage(BUF2, sx - W2 / 2 / ts, sy - H2 * 0.9 / ts, W2 / ts, H2 / ts); m.restore(); }
  const hexA = (h, a) => { if (!h.startsWith('#')) return h; const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  // a group in one pass: list of [name, x, z, { move, turn, seed, id }] standing on floor y
  function crowd3(list, y, t, o = {}) { list.slice().sort((a, b) => b[2] - a[2]).forEach(([name, x, z, a = {}], i) => c3(name, x, a.y ?? y, z, t, { ...o, ...a, seed: a.seed ?? i * 1.7 })); }

  // word time in a scene, and a scene's own end
  const wt = (s, w) => { const x = s.words.find((q) => q.word.toLowerCase().replace(/[^a-z']/g, '').startsWith(w)); return x ? x.start : s.start; };
  // a small wooden wagon (Romani caravan) at x, z, facing the camera side; lit window optional
  function wagon(x, y, z, col = '#3a2416', lit = 1) { box(x - 160, x + 160, y - 230, y - 50, z, z + 420, col, { windows: lit ? [[0.35, 0.3, 80, 60, 1]] : [], glowK: 0.8 }); roof(x - 175, x + 175, y - 230, z - 10, z + 430, 70, shade(col, 0.7));
    [x - 120, x + 120].forEach((wx) => { const [sx, sy, k] = P(wx, y - 50, z - 5), c = g(); c.strokeStyle = '#1a0f08'; c.lineWidth = 8 * k; c.beginPath(); c.arc(sx, sy, 48 * k, 0, TAU); c.stroke(); }); }
  function tent(x, y, z, col = '#4a3a2a', h = 220) { quad([[x - 160, y, z], [x, y - h, z + 80], [x + 160, y, z]], shade(col, 1)); quad([[x + 160, y, z], [x, y - h, z + 80], [x + 150, y, z + 300]], shade(col, 0.7)); }
  // a castle on a hill: keep, towers with conical roofs, curtain wall; lit windows
  function castle(x, y, z, s = 1, col = '#3a3d44', lit = 1) { const W = (a) => a * s;
    box(x - W(500), x + W(500), y - W(500), y, z, z + W(500), shade(col, 0.9), { windows: lit ? [[0.2, 0.3, W(40), W(70), 1], [0.7, 0.4, W(40), W(70), 1]] : [] });
    box(x - W(220), x + W(220), y - W(1050), y - W(500), z + W(120), z + W(380), col, { windows: lit ? [[0.4, 0.2, W(40), W(80), 1]] : [] }); roof(x - W(240), x + W(240), y - W(1050), z + W(110), z + W(390), W(260), '#1d1f24');
    [-1, 1].forEach((sd) => { const tx = x + sd * W(520); box(tx - W(110), tx + W(110), y - W(820), y, z - W(40), z + W(180), shade(col, 0.95));
      const [a1] = P(tx - W(125), y - W(820), z - W(40)), [a2, b2, k2] = P(tx + W(125), y - W(820), z - W(40)), c = g(), cg = c.createLinearGradient(a1, 0, a2, 0); cg.addColorStop(0, '#4a5868'); cg.addColorStop(0.5, '#2a3440'); cg.addColorStop(1, '#141a22');
      c.fillStyle = cg; c.beginPath(); c.moveTo(a1, b2); c.lineTo(a2, b2); c.lineTo((a1 + a2) / 2, b2 - W(380) * k2); c.closePath(); c.fill();
      c.strokeStyle = '#2a2a2a'; c.lineWidth = Math.max(1, 3 * k2); const ax = (a1 + a2) / 2, ay = b2 - W(380) * k2; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax, ay - W(160) * k2); c.stroke();
      c.fillStyle = '#1e6a3a'; c.beginPath(); c.moveTo(ax, ay - W(160) * k2); c.quadraticCurveTo(ax + W(80) * k2, ay - W(170) * k2, ax + W(150) * k2 * sd * -1 * -1, ay - W(130) * k2); c.lineTo(ax, ay - W(100) * k2); c.closePath(); c.fill(); });
    for (let i = 0; i < 12; i++) { const cx = x - W(500) + i * W(1000) / 12 + W(10); box(cx, cx + W(46), y - W(560), y - W(500), z - W(10), z + W(30), shade(col, 0.95), { tex: 0 }); }
    [-1, 1].forEach((sd) => { const tx = x + sd * W(520); for (let i = 0; i < 4; i++) { const cx = tx - W(120) + i * W(64); box(cx, cx + W(36), y - W(870), y - W(820), z - W(50), z - W(20), shade(col, 0.95), { tex: 0 }); } });
    if (S.cam.z < z) { const [g1, g2, gk] = P(x - W(70), y, z - 2), [g3] = P(x + W(70), y, z - 2), c = g(); c.fillStyle = '#120c08'; c.beginPath(); c.moveTo(g1, g2); c.lineTo(g1, g2 - W(140) * gk); c.arc((g1 + g3) / 2, g2 - W(140) * gk, (g3 - g1) / 2, Math.PI, 0); c.lineTo(g3, g2); c.closePath(); c.fill(); } }
  function campfire(x, y, z, t, s = 1) { const [sx, sy, k] = P(x, y, z); S.flame(sx, sy, 70 * k * s, t, 1); S.flame(sx - 20 * k, sy, 50 * k * s, t, 4); glow(sx, sy - 40 * k, 900 * k * s, 'rgba(255,140,60,A)', 0.3); embers(t, 40, { x0: x - 100, x1: x + 100, y0: y - 600, y1: y, z0: z - 60, z1: z + 60 }); }

  // a city block: a tall glass-and-steel tower with a grid of windows (some lit)
  function tower(x, z, w, h, col = '#2a3240', seed = 0, litK = 0.35) { const win = []; for (let r = 0; r < Math.min(40, h / 120); r++) for (let c = 0; c < Math.max(2, w / 110); c++) win.push([0.08 + c * (0.84 / Math.max(2, w / 110)), 0.04 + r * (0.92 / Math.min(40, h / 120)), w * 0.5 / Math.max(2, w / 110), 60, hash(r * 31 + c + seed) < litK]);
    box(x - w / 2, x + w / 2, 300 - h, 300, z, z + w, col, { windows: win, lit: '#cfe4ff', glowK: 0.15 }); }
  function hand(c, x, y, sc, rot = 0, skin = '#c8946a', o = {}) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc * (o.flip ? -1 : 1), sc);
    const dk = mix(skin, '#2a1408', 0.45), lt = mix(skin, '#ffe8d0', 0.3), ol = mix(skin, '#000000', 0.6);
    c.fillStyle = o.sleeve || '#2a2a34'; c.beginPath(); c.moveTo(-58, 10); c.lineTo(58, 10); c.lineTo(66, 260); c.lineTo(-66, 260); c.closePath(); c.fill(); c.fillStyle = mix(o.sleeve || '#2a2a34', '#ffffff', 0.12); c.fillRect(-58, 4, 116, 16);
    const cap = (x0, y0, x1, y1, w) => { c.lineCap = 'round'; c.strokeStyle = ol; c.lineWidth = w + 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = skin; c.lineWidth = w; c.stroke(); c.strokeStyle = lt; c.lineWidth = w * 0.3; c.beginPath(); c.moveTo(x0 - w * 0.18, y0); c.lineTo(x1 - w * 0.18, y1 + w * 0.2); c.stroke(); };
    const curl = o.curl || 0; [[-33, 0.86], [-11, 1], [11, 0.95], [32, 0.78]].forEach(([fx, L]) => { const len = 78 * L * (1 - curl * 0.55); cap(fx, -80, fx * 1.08, -80 - len, 21); });
    const gr = c.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, lt); gr.addColorStop(0.5, skin); gr.addColorStop(1, dk); c.fillStyle = gr; c.strokeStyle = ol; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-42, 8); c.quadraticCurveTo(-52, -50, -46, -88); c.quadraticCurveTo(0, -100, 46, -86); c.quadraticCurveTo(52, -40, 40, 8); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = mix(skin, '#000000', 0.3, 0.5); c.lineWidth = 2; [-22, 0, 22].forEach((k) => { c.beginPath(); c.moveTo(k, -86); c.lineTo(k * 0.9, -70); c.stroke(); });
    cap(-44, -26, -84, -76 + curl * 20, 23); c.restore(); }
  // ---------------------------------------------------------------- action kit shared by every chapter
  // a scene as action beats cut on narration words: defs = [[word or null, fn(S, t, lt, D), offset]]; words are matched in order
  function beats(S, t, s, defs) { if (!s._bt || s._btN !== defs.length) { let wi = 0; s._btN = defs.length; s._bt = defs.map(([w, fn, off]) => { let st = s.start;
      if (w) { const key = w.toLowerCase(); for (let i = wi; i < s.words.length; i++) if (s.words[i].word.toLowerCase().replace(/[^a-z']/g, '') === key) { st = s.words[i].start + (off ?? -0.25); wi = i + 1; break; } }
      return [st, fn]; }); }
    const B = s._bt, end = s.end + 0.45; let i = 0; for (let j = 0; j < B.length; j++) if (t >= B[j][0]) i = j; const t0 = i === 0 ? s.start - 0.2 : B[i][0], t1 = (B[i + 1] || [end])[0];
    return B[i][1](S, t, t - t0, Math.max(0.3, t1 - t0)) || {}; }
  const old = (id) => (S, t) => { const s = S.sceneAt(t), f = S.get(id); return f ? f(S, t, S.clamp((t - s.start) / Math.max(1, s.end - s.start)), s) : {}; };
  function bolt(c, x0, y0, x1, y1, seed, w, col, glowCol) { const n = 14, pts = [[x0, y0]], Lh = Math.hypot(x1 - x0, y1 - y0);
    for (let i = 1; i < n; i++) { const u = i / n, j = (1 - Math.abs(u - 0.5) * 2) * Lh * 0.09; pts.push([x0 + (x1 - x0) * u + (hash(seed + i) - 0.5) * j * 2, y0 + (y1 - y0) * u + (hash(seed * 3 + i) - 0.5) * j]); } pts.push([x1, y1]);
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
    [[w * 5, glowCol, 0.22], [w * 2, glowCol, 0.55], [w * 0.7, col, 1]].forEach(([lw, cc, a]) => { c.globalAlpha = a; c.strokeStyle = cc; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }); c.restore(); }
  function ring(x, y, z, r, a, col) { if (a <= 0) return; const [sx, sy, k] = P(x, y, z), c = g(); c.save(); c.globalCompositeOperation = 'lighter'; c.filter = 'blur(4px)';
    c.strokeStyle = col.replace('A', a); c.lineWidth = Math.max(2, 26 * k * a); c.beginPath(); c.ellipse(sx, sy, r * k, r * k * 0.3, 0, 0, TAU); c.stroke(); c.restore(); }
  const kick = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.exp(-(t - t0) / d * 3));
  function shake(t, hits, amt) { let a = 0; hits.forEach((h) => { a += kick(t, h, 0.45); }); S.cam.x += Math.sin(t * 71) * a * amt; S.cam.y += Math.cos(t * 57) * a * amt * 0.7; }
  const pop = (t, t0, col, amp = 0.45, d = 0.35) => { const a = t < t0 ? 0 : Math.exp(-(t - t0) / d * 3) * amp; if (a > 0.01) { const c = g(); c.fillStyle = `rgba(${col},${a})`; c.fillRect(0, 0, S.W, S.H); } };
  const along = (t, t0, t1, a, b) => lerp(a, b, ez(S.seg(t, t0, t1)));
  // a glowing spirit: the figure drawn translucent with a soft halo
  function ghost(name, x, y, z, t, col = '125,255,176', a = 0.55, o = {}) { const c = g(); c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'screen'; c3(name, x, y, z, t, { key: [`rgb(${col})`, 2, -1], rim: [`rgb(${col})`, 5], amb: 0.8, shadow: false, ...o }); c.restore();
    const [sx, sy, k] = P(x, y - 100, z); glow(sx, sy, 260 * k, `rgba(${col},A)`, a * 0.6); }
  // the Romani camp at night: wagons in a ring, tents, a fire, forest behind
  function camp(t, o = {}) { sky('#06080e', '#141a2a', '#2a2a36', { stars: 160, t, clouds: 0.5, moon: o.moon }); ridge(12000, 300, 1600, 6, '#141824', { sharp: 1 }); ground(300, '#1c2018');
    forest(120, -6000, 6000, 3200, 9000, 300, 4, { h: 800, col: '#0e1a12', haze: '#1a2230' });
    [[-900, 2600, '#6a3a1c'], [700, 2700, '#2e4a5a'], [-1500, 1900, '#7a2a22'], [1400, 2000, '#5a4a2a']].forEach(([x, z, col]) => wagon(x, 300, z, col)); tent(-300, 300, 2900, '#8a5a32', 200); tent(1100, 300, 3100, '#6a3a4a', 180);
    campfire(o.fx ?? 0, 300, o.fz ?? 1900, t, 1); }
  window.K = { beats, old, bolt, ring, kick, shake, pop, along, ghost, camp, wt, hand, tile, tower, wagon, tent, castle, cottage, hill, put, flush, campfire, ASSETS, C3, c3, crowd3, shade, quad, box, roof, ridge, pine, forest, sky, ground, room, snow, embers, smoke, candle, title, fadeIn, flash, actor, cast, CAST, powerFigure, demon };
})();
