#!/usr/bin/env python3
"""New Hindi channel (owner, 17 Nov 2026): Hanuman Chalisa explained, one doha/chaupai per reel, in order.
Text: Tulsidas, Hanuman Chalisa (public domain). Meanings as in the Gita Press commentary. Not in any Lokvara queue,
so it never posts on Lokvara. python3 mythreels/tools/chalisa_batch.py"""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'why_batch.py')).read().split("exec(open(")[0]
src = src.replace("SERIES = 'ऐसा क्यों हुआ?'", "SERIES = 'पूरी हनुमान चालीसा · अर्थ सहित'").replace("int(id[:3]) - 228", "int(id[:3]) - 400")
src = src.replace("standalone 'why' reel (owner approved 15 Nov 2026)", "Hanuman Chalisa explained (new channel, owner 17 Nov 2026)")
src = src.replace("assert 100 <= n <= 145", "assert 60 <= n <= 130")
# owner 17 Nov 2026: keep the 'cinematic epic' camera (more movement) on this channel too
exec(src)
# owner 17 Nov 2026: music and sound effects must be quiet, nothing that distracts from the explanation
MUSIC = {'prompt': 'very soft calm devotional background: gentle tanpura drone and a slow quiet bansuri, no drums, no vocals, peaceful', 'gain': -20, 'tail': 3}
PRE += r"""
  const mirror = (ctx, x, y, s, t, clean) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30 * clean; ctx.beginPath(); ctx.ellipse(0, 0, 110, 140, 0, 0, 7); ctx.fillStyle = '#c48a1c'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.ellipse(0, 0, 90, 118, 0, 0, 7); const g = ctx.createLinearGradient(-90, -118, 90, 118); g.addColorStop(0, '#e8f4ff'); g.addColorStop(1, '#9ac8f0'); ctx.fillStyle = g; ctx.fill();
    ctx.globalAlpha = 1 - clean; ctx.fillStyle = '#6a5a4a'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(Math.sin(i * 7.3) * 70, Math.cos(i * 3.1) * 95, 14 + (i % 4) * 6, 0, 7); ctx.fill(); } ctx.restore(); };
  const dust = (ctx, x, y, t, n = 18) => { ctx.save(); ctx.fillStyle = '#ffd23f'; ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 12; for (let i = 0; i < n; i++) { const a = i * 2.4 + t, r = 30 + ((t * 40 + i * 13) % 120); ctx.globalAlpha = 1 - r / 150; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r, 4, 0, 7); ctx.fill(); } ctx.restore(); };
  // PAPER PUPPET THEATRE look (owner 17 Nov 2026): torn-paper layered scenery, characters as paper cut-outs with a white
  // border and shadow, held up on wooden sticks from below that wobble like hand-held puppets. Original style, no copied characters.
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const torn = (ctx, pts, col, sh = 1) => { ctx.save(); ctx.shadowColor = 'rgba(60,30,10,0.35)'; ctx.shadowBlur = 14 * sh; ctx.shadowOffsetY = 6 * sh; ctx.fillStyle = col; ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const hill = (y0, amp, seed, step = 18) => { const pts = [[-20, 1300]]; for (let x = -20; x <= 740; x += step) pts.push([x, y0 - Math.sin(x * 0.006 + seed) * amp - Math.sin(x * 0.019 + seed * 2) * amp * 0.35 + (rnd(x + seed) - 0.5) * 6]); pts.push([740, 1300]); return pts; };
  const grain = (ctx) => { ctx.save(); for (let k = 0; k < 900; k++) { ctx.fillStyle = k % 2 ? 'rgba(90,60,20,0.05)' : 'rgba(255,255,255,0.06)'; ctx.fillRect(rnd(k) * 720, rnd(k + 9) * 1280, 2 + rnd(k + 3) * 5, 1); } ctx.restore(); };
  const paperBg = (ctx, t, kind = 'hills') => { const sky = { hills: ['#a9c9bf', '#efe2c4'], temple: ['#e8b98a', '#f3e2c2'], heaven: ['#e9d3a0', '#f6ebd0'] }[kind] || ['#a9c9bf', '#efe2c4'];
    const g = ctx.createLinearGradient(0, 0, 0, 1280); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
    torn(ctx, (() => { const pts = []; for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, r = 70 + (k % 2) * 8; pts.push([560 + Math.cos(a) * r, 230 + Math.sin(a) * r]); } return pts; })(), '#e0a040', 0.6);
    [[120, 300, 0], [420, 180, 1], [620, 420, 2]].forEach(([x, y, k]) => { const dx = Math.sin(t * 0.2 + k) * 14; torn(ctx, [0, 1, 2, 3, 4, 5, 6, 7].map((q) => [x + dx + Math.cos(q / 8 * Math.PI * 2) * (60 + (q % 2) * 18), y + Math.sin(q / 8 * Math.PI * 2) * (26 + (q % 3) * 6)]), '#ffffff', 0.5); });
    if (kind === 'temple') { torn(ctx, [[120, 980], [120, 560], [200, 470], [260, 420], [280, 330], [300, 420], [360, 470], [440, 560], [440, 980]], '#c8642e'); torn(ctx, [[210, 980], [210, 720], [280, 650], [350, 720], [350, 980]], '#6a2a18', 0.5); torn(ctx, [[500, 980], [500, 700], [560, 640], [620, 700], [620, 980]], '#d8883e'); }
    torn(ctx, hill(kind === 'temple' ? 1020 : 820, 50, 1.3), kind === 'heaven' ? '#dcb468' : '#9aae6a');
    torn(ctx, hill(kind === 'temple' ? 1080 : 930, 40, 4.1), kind === 'heaven' ? '#c8964e' : '#6f8e4a');
    if (kind === 'hills') [[90, 870], [640, 900]].forEach(([x, y]) => { torn(ctx, [[x - 8, y], [x - 8, y - 110], [x + 8, y - 110], [x + 8, y]], '#8a5a2a', 0.4); torn(ctx, [0, 1, 2, 3, 4, 5, 6, 7].map((q) => [x + Math.cos(q / 8 * Math.PI * 2) * (54 + (q % 2) * 10), y - 150 + Math.sin(q / 8 * Math.PI * 2) * (50 + (q % 2) * 8)]), '#5a7e3e', 0.6); });
    torn(ctx, hill(1060, 22, 7.7, 24), '#a8784a'); ctx.save(); ctx.strokeStyle = 'rgba(90,60,30,0.10)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(240, 0); ctx.lineTo(250, 1280); ctx.moveTo(0, 640); ctx.lineTo(720, 650); ctx.stroke(); ctx.restore(); grain(ctx); };
  const PZ = document.createElement('canvas'); PZ.width = 720; PZ.height = 1280; const pz = PZ.getContext('2d');
  const SL = document.createElement('canvas'); SL.width = 720; SL.height = 1280; const sl = SL.getContext('2d');
  // puppet: draw the character into a layer, cut it out with a thick white paper border + shadow, hang it on a stick, wobble
  const puppet = (ctx, who, x, y, s, t, o = {}, seed = 0) => { pz.clearRect(0, 0, 720, 1280); const lift = 60;
    char(pz, who, 360, 1180 - lift, s, t, o);
    sl.clearRect(0, 0, 720, 1280); sl.globalCompositeOperation = 'source-over'; sl.drawImage(PZ, 0, 0); sl.globalCompositeOperation = 'source-in'; sl.fillStyle = '#fffdf6'; sl.fillRect(0, 0, 720, 1280); sl.globalCompositeOperation = 'source-over';
    const wob = Math.sin(t * 2.1 + seed) * 0.035, hop = Math.abs(Math.sin(t * 2.6 + seed)) * 8;
    ctx.save(); ctx.translate(x, y - hop); ctx.rotate(wob);
    ctx.fillStyle = '#fffdf6'; ctx.fillRect(-15, -lift - 40, 30, 1280); const wg = ctx.createLinearGradient(-10, 0, 10, 0); wg.addColorStop(0, '#8a5a2a'); wg.addColorStop(0.5, '#d4a060'); wg.addColorStop(1, '#8a5a2a'); ctx.fillStyle = wg; ctx.fillRect(-10, -lift - 40, 20, 1280);
    ctx.translate(-360, -1180);
    ctx.save(); ctx.shadowColor = 'rgba(40,20,5,0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 12; ctx.drawImage(SL, 0, 0); ctx.restore();
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ctx.drawImage(SL, Math.cos(a) * 9, Math.sin(a) * 9); }
    ctx.drawImage(PZ, 0, 0); ctx.restore(); };
  // OLD-STYLE PAPER DOLLS (owner 17 Nov 2026): characters built from cut-paper pieces, big round heads, dot eyes, paper cheeks,
  // arms on brass split pins. who: 'hanuman' | 'tulsi' | 'ram'. o: { arms: 'namaste'|'point'|'bless'|'rest'|'wave', talk, eyes: 'open'|'closed'|'wide', flip }
  const cut = (ctx, pts, col, edge = 7) => { ctx.save(); ctx.shadowColor = 'rgba(50,25,5,0.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 4; ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.lineJoin = 'round'; ctx.lineWidth = edge; ctx.strokeStyle = '#fbf3df'; ctx.stroke(); ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const blob = (cx, cy, rx, ry, seed, n = 22, j = 0.04) => { const pts = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, r = 1 + (rnd(seed * 31 + k) - 0.5) * j * 2; pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return pts; };
  const quad = (x0, y0, w0, x1, y1, w1) => [[x0 - w0 / 2, y0], [x0 + w0 / 2, y0], [x1 + w1 / 2, y1], [x1 - w1 / 2, y1]];
  const pin = (ctx, x, y) => { ctx.save(); ctx.fillStyle = '#c89a3a'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#f4dc8a'; ctx.beginPath(); ctx.arc(x - 1.5, y - 1.5, 2.5, 0, 7); ctx.fill(); ctx.restore(); };
  const DOLL = { hanuman: { skin: '#d8643a', face: '#f0d2a0', top: '#d8643a', dhoti: '#c0302a', sash: '#e8b03a' },
                 tulsi: { skin: '#cf9a6a', face: '#cf9a6a', top: '#cf9a6a', dhoti: '#e0782a', sash: '#f4ecd6' },
                 ram: { skin: '#4f88b0', face: '#4f88b0', top: '#4f88b0', dhoti: '#e8b830', sash: '#b8322a' },
                 shiva: { skin: '#8fb2d4', face: '#8fb2d4', top: '#8fb2d4', dhoti: '#e09440', sash: '#8a5a2a' },
                 lakshman: { skin: '#e2b088', face: '#e2b088', top: '#e2b088', dhoti: '#f4c430', sash: '#3a6ad8' },
                 sita: { skin: '#e2b088', face: '#e2b088', top: '#d8283c', dhoti: '#d8283c', sash: '#f4c430' },
                 asura: { skin: '#5a6a3a', face: '#5a6a3a', top: '#5a6a3a', dhoti: '#2a1a2a', sash: '#8a1f12' },
                 guru: { skin: '#c08458', face: '#c08458', top: '#d8642a', dhoti: '#d8642a', sash: '#f4ecd6' } };
  const ARMS = { rest: [0.15, -0.15], namaste: [0.55, 0.55], point: [0.15, -1.75], bless: [0.15, -2.6], wave: [0.2, -2.9] };
  const doll = (ctx, who, x, y, s, t, o = {}, seed = 0) => { const C = Object.assign({}, DOLL[who], o.C || {}); ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
    const sw = Math.sin(t * 2.4 + seed) * 0.08, [aR, aL] = ARMS[o.arms || 'rest'];
    // stick
    ctx.fillStyle = '#fbf3df'; ctx.fillRect(-15, -40, 30, 1400); const wg = ctx.createLinearGradient(-10, 0, 10, 0); wg.addColorStop(0, '#7a4a20'); wg.addColorStop(0.5, '#c08a50'); wg.addColorStop(1, '#7a4a20'); ctx.fillStyle = wg; ctx.fillRect(-10, -40, 20, 1400);
    // tail (hanuman)
    if (who === 'hanuman') { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#fbf3df'; ctx.lineWidth = 34; const tp = () => { ctx.beginPath(); ctx.moveTo(-40, -150); ctx.bezierCurveTo(-170, -120, -190, -330, -120 + Math.sin(t * 2 + seed) * 12, -400); }; tp(); ctx.stroke(); ctx.strokeStyle = C.skin; ctx.lineWidth = 22; tp(); ctx.stroke(); ctx.restore(); }
    // bow (ram), behind
    if (who === 'ram' || who === 'lakshman') { ctx.save(); ctx.strokeStyle = '#fbf3df'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(-40, -330, 150, -2.3, -0.9); ctx.stroke(); ctx.strokeStyle = '#8a4a1a'; ctx.lineWidth = 9; ctx.stroke(); ctx.restore(); }
    // feet + dhoti + torso
    cut(ctx, blob(-34, -12, 34, 16, seed + 1), C.skin); cut(ctx, blob(34, -12, 34, 16, seed + 2), C.skin);
    cut(ctx, quad(0, -250, 150, 0, -20, 180), C.dhoti);
    cut(ctx, [[-36, -250], [36, -250], [20, -30], [-20, -30]], C.sash);
    cut(ctx, quad(0, -420, 150, 0, -245, 130), C.top);
    if (who === 'tulsi' || who === 'guru') { cut(ctx, [[-75, -420], [-20, -420], [70, -250], [20, -250]], C.sash); ctx.save(); ctx.strokeStyle = '#7a3a12'; ctx.setLineDash([2, 9]); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -430, 62, 0.4, 2.7); ctx.stroke(); ctx.restore(); }
    else { cut(ctx, [[-75, -415], [-40, -420], [75, -260], [40, -255]], C.sash); ctx.save(); ctx.fillStyle = '#e8c04a'; ctx.beginPath(); ctx.ellipse(0, -405, 60, 14, 0, 0, 7); ctx.fill(); ctx.restore(); }
    if (o.janeu) { ctx.save(); ctx.strokeStyle = '#f6f1e6'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-55, -418); ctx.lineTo(48, -255); ctx.stroke(); ctx.restore(); }
    // arms on split pins
    [[1, aR], [-1, aL]].forEach(([sd, a0]) => { ctx.save(); ctx.translate(sd * 64, -400); ctx.rotate(sd * (a0 + sw * (sd > 0 ? 1 : -1))); cut(ctx, quad(0, -6, 36, sd * 0, 165, 30), C.skin); cut(ctx, blob(0, 175, 22, 22, seed + sd + 5), C.skin); ctx.restore(); pin(ctx, sd * 64, -400); });
    // head
    const hy = -520 + Math.sin(t * 2.4 + seed + 1) * 3;
    if (who === 'hanuman') { cut(ctx, blob(-88, hy - 4, 26, 30, seed + 8), C.skin); cut(ctx, blob(88, hy - 4, 26, 30, seed + 9), C.skin); }
    if (who === 'ram' || who === 'lakshman') { cut(ctx, blob(0, hy + 15, 98, 92, seed + 11), '#1e1a24'); }
    if (who === 'sita') { cut(ctx, [[-96, hy - 20], [96, hy - 20], [110, hy + 240], [-110, hy + 240]], '#1e1a24', 5); }
    if (who === 'shiva') { cut(ctx, blob(0, hy + 10, 100, 96, seed + 15), '#2a1e1a'); }
    if (who === 'asura') { [-1, 1].forEach((sd) => cut(ctx, [[sd * 40, hy - 70], [sd * 70, hy - 70], [sd * 100, hy - 170]], '#e8e0c8', 4)); }
    cut(ctx, blob(0, hy, 86, 90, seed + 10), C.skin);
    if (who === 'hanuman') cut(ctx, blob(0, hy + 30, 62, 48, seed + 12), C.face, 4);
    if (who === 'tulsi' || who === 'guru') { cut(ctx, [[-70, hy + 20], [70, hy + 20], [44, hy + 90], [0, hy + 150], [-44, hy + 90]], '#f6f1e6', 5); cut(ctx, blob(0, hy - 78, 44, 28, seed + 13), '#f6f1e6', 5); cut(ctx, blob(0, hy - 60, 84, 34, seed + 14), '#f6f1e6', 4); }
    // crowns
    if (who === 'hanuman') { cut(ctx, [[-50, hy - 70], [50, hy - 70], [40, hy - 112], [18, hy - 98], [0, hy - 130], [-18, hy - 98], [-40, hy - 112]], '#e8b830', 5); }
    if (who === 'ram') { cut(ctx, [[-62, hy - 64], [62, hy - 64], [50, hy - 190], [28, hy - 160], [0, hy - 230], [-28, hy - 160], [-50, hy - 190]], '#e8b830', 5); ctx.save(); ctx.fillStyle = '#c0302a'; ctx.beginPath(); ctx.arc(0, hy - 110, 13, 0, 7); ctx.fill(); ctx.restore(); }
    if (who === 'lakshman') { cut(ctx, [[-56, hy - 64], [56, hy - 64], [44, hy - 150], [22, hy - 126], [0, hy - 180], [-22, hy - 126], [-44, hy - 150]], '#e8b830', 5); }
    if (who === 'sita') { cut(ctx, [[-50, hy - 66], [50, hy - 66], [36, hy - 110], [0, hy - 128], [-36, hy - 110]], '#e8b830', 5); ctx.save(); ctx.fillStyle = '#c0302a'; ctx.beginPath(); ctx.arc(0, hy - 40, 7, 0, 7); ctx.fill(); ctx.restore(); }
    if (who === 'shiva') { cut(ctx, blob(0, hy - 110, 50, 56, seed + 16), '#2a1e1a'); ctx.save(); ctx.strokeStyle = '#fbf3df'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(30, hy - 130, 22, 2.2, 5.2); ctx.stroke(); ctx.restore(); }
    if (o.curls) [-60, -30, 0, 30, 60].forEach((cx, q) => cut(ctx, blob(cx, hy - 82 + Math.abs(cx) * 0.3, 20, 18, 40 + q), '#3a2014', 4));
    if (o.kundal) [-92, 92].forEach((cx) => { ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 12; cut(ctx, blob(cx, hy + 32, 14, 18, cx), '#f2c440', 4); ctx.restore(); });
    if (o.flower) cut(ctx, blob(-50, hy - 70, 16, 16, 77), '#f4f0e0', 4);
    // face: dot eyes, paper cheeks, mouth, tilak
    const blink = (Math.sin(t * 1.3 + seed * 3) > 0.985) || o.eyes === 'closed'; ctx.save(); ctx.fillStyle = '#1c120c'; ctx.strokeStyle = '#1c120c'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    [-30, 30].forEach((ex) => { if (blink) { ctx.beginPath(); ctx.arc(ex, hy - 6, 10, 0.2, Math.PI - 0.2); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(ex, hy - 8, o.eyes === 'wide' ? 11 : 8, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 3, hy - 11, 2.5, 0, 7); ctx.fill(); ctx.fillStyle = '#1c120c'; } });
    ctx.fillStyle = 'rgba(232,96,90,0.55)'; [-52, 52].forEach((cx) => { ctx.beginPath(); ctx.arc(cx, hy + 22, 13, 0, 7); ctx.fill(); });
    if (who === 'shiva') { ctx.save(); ctx.strokeStyle = '#f6f1e6'; ctx.lineWidth = 4; [-58, -50, -42].forEach((yy) => { ctx.beginPath(); ctx.moveTo(-26, hy + yy); ctx.lineTo(26, hy + yy); ctx.stroke(); }); ctx.restore(); }
    const open = 0; ctx.fillStyle = '#7a1e1a';
    if (open > 0.2) { ctx.beginPath(); ctx.ellipse(0, hy + 40, 14, 6 + open * 9, 0, 0, 7); ctx.fill(); } else { ctx.beginPath(); ctx.arc(0, hy + 30, 16, 0.3, Math.PI - 0.3); ctx.stroke(); }
    ctx.strokeStyle = (who === 'tulsi' || who === 'guru') ? '#f6f1e6' : '#e8d070'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-8, hy - 60); ctx.lineTo(-4, hy - 34); ctx.moveTo(8, hy - 60); ctx.lineTo(4, hy - 34); ctx.stroke(); ctx.fillStyle = '#c0302a'; ctx.fillRect(-2, hy - 56, 4, 20);
    ctx.restore(); ctx.restore(); };
  // ---- more elements (owner 17 Nov 2026: more movement, a picture for every line) ----
  const ease = (u) => { u = Math.min(1, Math.max(0, u)); return 1 - Math.pow(1 - u, 3); };
  const pop = (t, at) => { const u = Math.min(1, Math.max(0, (t - at) * 3.2)); return u <= 0 ? 0 : u < 1 ? 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2) : 1; };
  const slideIn = (t, at, from, to) => from + (to - from) * ease((t - at) * 1.8);
  const label = (ctx, txt, x, y, at, t, col = '#fff7e2', ink = '#7a2a08', size = 40) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(x) * 0.05); ctx.scale(k, k); ctx.font = `${size}px "Yatra One", serif`; const w = ctx.measureText(txt).width + 50;
    torn(ctx, [[-w / 2, -size * 0.8], [0, -size * 0.85], [w / 2, -size * 0.78], [w / 2 + 3, size * 0.7], [0, size * 0.76], [-w / 2 - 2, size * 0.7]], col, 0.6); tape(ctx, 0, -size * 0.8, 0.08); ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const lotus = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = -3; k <= 3; k++) { ctx.save(); ctx.rotate(k * 0.32 + Math.sin(t * 1.5 + k) * 0.03); cut(ctx, [[0, 0], [-34, -70], [0, -150], [34, -70]], k % 2 ? '#e8869a' : '#f4a8b6', 5); ctx.restore(); } cut(ctx, blob(0, 6, 120, 22, 7), '#6f8e4a', 5); ctx.restore(); };
  const feet = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [-1, 1].forEach((sd) => { cut(ctx, blob(sd * 46, 0, 40, 74, 20 + sd, 18, 0.06), '#c08458', 6); [0, 1, 2, 3, 4].forEach((q) => cut(ctx, blob(sd * (46 + (q - 2) * 14), -78 + Math.abs(q - 2) * 6, 9, 11, 30 + q * sd), '#c08458', 3)); ctx.fillStyle = '#c0302a'; ctx.beginPath(); ctx.arc(sd * 46, 10, 10, 0, 7); ctx.fill(); }); ctx.restore(); };
  const dustUp = (ctx, x, y, t, n = 30, col = '#ffe08a') => { ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 10; for (let k = 0; k < n; k++) { const ph = (t * 0.5 + rnd(k)) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.beginPath(); ctx.arc(x + (rnd(k + 3) - 0.5) * 200 + Math.sin(t + k) * 12, y - ph * 320, 3 + rnd(k + 5) * 4, 0, 7); ctx.fill(); } ctx.restore(); };
  const cloth = (ctx, x, y, t, on = 1) => { if (on <= 0) return; ctx.save(); ctx.translate(x + Math.sin(t * 7) * 90, y + Math.cos(t * 7) * 30); ctx.rotate(Math.sin(t * 7) * 0.3); cut(ctx, [[-60, -40], [55, -46], [62, 38], [-50, 46]], '#f4ecd6', 5); ctx.strokeStyle = 'rgba(190,60,40,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, -20); ctx.lineTo(50, -24); ctx.moveTo(-48, 20); ctx.lineTo(52, 16); ctx.stroke(); ctx.restore(); };
  const notes = (ctx, x, y, t) => { ctx.save(); for (let k = 0; k < 6; k++) { const ph = (t * 0.4 + k / 6) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = k % 2 ? '#7a2a08' : '#b8322a'; ctx.font = '54px serif'; ctx.fillText(k % 2 ? '♪' : '♫', x + Math.sin(t * 2 + k) * 50 + k * 20, y - ph * 300); } ctx.restore(); };
  const icon = (ctx, kind, x, y, s, t, at) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + x) * 5); ctx.scale(s * k, s * k); cut(ctx, blob(0, 0, 78, 78, x), '#fff3d6', 7);
    if (kind === 'dharma') { ctx.strokeStyle = '#7a4a20'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, 40); ctx.moveTo(-44, -30); ctx.lineTo(44, -30); ctx.moveTo(-30, 40); ctx.lineTo(30, 40); ctx.stroke(); [-44, 44].forEach((sx) => { ctx.beginPath(); ctx.arc(sx, -6, 18, 0, Math.PI); ctx.fillStyle = '#e8b830'; ctx.fill(); }); }
    if (kind === 'artha') { [[0, 22], [-22, 4], [22, 4], [0, -14]].forEach(([cx, cy]) => { cut(ctx, blob(cx, cy, 24, 14, cx + cy), '#e8b830', 3); }); ctx.fillStyle = '#7a4a20'; ctx.font = '700 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('₹', 0, -6); }
    if (kind === 'kama') { ctx.fillStyle = '#d8434a'; ctx.beginPath(); ctx.moveTo(0, 38); ctx.bezierCurveTo(-70, -10, -30, -60, 0, -26); ctx.bezierCurveTo(30, -60, 70, -10, 0, 38); ctx.fill(); }
    if (kind === 'moksha') { ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 25; ctx.fillStyle = '#ffd860'; ctx.beginPath(); ctx.arc(0, -6, 22, 0, 7); ctx.fill(); ctx.restore(); ctx.strokeStyle = '#e8b830'; ctx.lineWidth = 4; for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2 + t * 0.5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 32, -6 + Math.sin(a) * 32); ctx.lineTo(Math.cos(a) * 50, -6 + Math.sin(a) * 50); ctx.stroke(); } }
    ctx.restore(); };
  const diya = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.save(); ctx.shadowColor = '#ffb030'; ctx.shadowBlur = 40; ctx.fillStyle = '#ffcf40'; ctx.beginPath(); ctx.moveTo(0, -90 - Math.sin(t * 9) * 6); ctx.quadraticCurveTo(26, -40, 0, -20); ctx.quadraticCurveTo(-26, -40, 0, -90 - Math.sin(t * 9) * 6); ctx.fill(); ctx.restore(); cut(ctx, [[-80, -20], [80, -20], [50, 30], [-50, 30]], '#b8582a', 6); ctx.restore(); };
  const scroll = (ctx, l1, l2, x, y, t, at) => { const u = ease((t - at) * 1.6); if (u <= 0) return; ctx.save(); ctx.translate(x, y); const w = 300 * u; torn(ctx, [[-w, -90], [w, -92], [w + 2, 90], [-w - 2, 92]], '#f6e8c4', 0.8); [-1, 1].forEach((sd) => cut(ctx, [[sd * w - 16, -110], [sd * w + 16, -110], [sd * w + 16, 110], [sd * w - 16, 110]], '#a8784a', 4)); if (u > 0.85) { ctx.globalAlpha = (u - 0.85) * 6.6; ctx.fillStyle = '#5a2a08'; ctx.font = '40px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.fillText(l1, 0, -14); ctx.fillText(l2, 0, 44); } ctx.restore(); };
  const lens = (ctx, x, y, t, at, found) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x + Math.sin(t * 2.5) * 140, y + Math.cos(t * 1.7) * 30); ctx.scale(k, k); ctx.lineWidth = 12; ctx.strokeStyle = '#fbf3df'; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#6a4220'; ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,0.35)'; ctx.fill(); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(92, 92); ctx.stroke(); if (found === false) { ctx.fillStyle = '#c0302a'; ctx.font = '700 60px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✗', 0, 22); } ctx.restore(); };
  const cam2 = (u0 = 1.0, u1 = 1.08, y0 = 640) => [[360, y0, u0], [360, y0 - 10, u1]];
  // ---- part 2 elements ----
  const cup = (ctx, x, y, s, fill, t, spill = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(ctx, [[-70, -110], [70, -110], [52, 40], [-52, 40]], '#f4ecd6', 6); const lv = -110 + (1 - fill) * 150; if (fill > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(70, -110); ctx.lineTo(52, 40); ctx.lineTo(-52, 40); ctx.clip(); ctx.fillStyle = '#c8803a'; ctx.fillRect(-80, lv, 160, 200); ctx.restore(); }
    if (spill > 0) { ctx.fillStyle = '#c8803a'; for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; ctx.beginPath(); ctx.arc(76 + ph * 40, -100 + ph * 160, 9, 0, 7); ctx.fill(); } }
    ctx.restore(); };
  const wind = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { const ph = (t * 0.8 + k * 0.25) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.strokeStyle = '#fbf3df'; ctx.lineWidth = 16; const path = () => { ctx.beginPath(); ctx.moveTo(-260 + ph * 120, -60 + k * 40); ctx.bezierCurveTo(-100 + ph * 120, -120 + k * 40, 0 + ph * 120, 0 + k * 40, 120 + ph * 120, -40 + k * 40); ctx.arc(120 + ph * 120, -10 + k * 40, 30, -Math.PI / 2, Math.PI); }; path(); ctx.stroke(); ctx.strokeStyle = '#9ec8d0'; ctx.lineWidth = 8; path(); ctx.stroke(); } ctx.restore(); };
  const fly = (ctx, x, y, s, t, seed = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.5); doll(ctx, 'hanuman', 0, 0, s, t, { arms: 'wave' }, seed); ctx.restore(); };
  const gloom = (ctx, x, y, s, txt, t, at, gone) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); const dx = gone > 0 ? gone * 900 : 0; ctx.translate(x + dx + Math.sin(t * 1.5 + x) * 8, y); ctx.scale(s * k, s * k); ctx.globalAlpha = Math.max(0, 1 - gone); cut(ctx, blob(0, 0, 130, 70, x, 14, 0.12), '#7a7f88', 6); ctx.fillStyle = '#fbf3df'; ctx.font = '44px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const icon2 = (ctx, kind, x, y, s, t, at) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + x) * 5); ctx.scale(s * k, s * k); cut(ctx, blob(0, 0, 78, 78, x), '#fff3d6', 7);
    if (kind === 'bal') { ctx.save(); ctx.rotate(0.6); cut(ctx, [[-8, 50], [8, 50], [8, -10], [-8, -10]], '#8a5a2a', 3); cut(ctx, blob(0, -34, 30, 34, 3), '#e8b830', 4); ctx.restore(); }
    if (kind === 'buddhi') { ctx.save(); ctx.shadowColor = '#ffb030'; ctx.shadowBlur = 25; ctx.fillStyle = '#ffcf40'; ctx.beginPath(); ctx.moveTo(0, -50); ctx.quadraticCurveTo(20, -14, 0, 0); ctx.quadraticCurveTo(-20, -14, 0, -50); ctx.fill(); ctx.restore(); cut(ctx, [[-40, 4], [40, 4], [26, 34], [-26, 34]], '#b8582a', 4); }
    if (kind === 'vidya') { cut(ctx, [[-50, -30], [0, -18], [0, 40], [-50, 28]], '#f6f1e6', 4); cut(ctx, [[50, -30], [0, -18], [0, 40], [50, 28]], '#efe6d2', 4); ctx.strokeStyle = '#b8322a'; ctx.lineWidth = 3; [-14, -2, 10].forEach((yy) => { ctx.beginPath(); ctx.moveTo(-40, yy - 8); ctx.lineTo(-8, yy); ctx.moveTo(8, yy); ctx.lineTo(40, yy - 8); ctx.stroke(); }); }
    ctx.restore(); };
  const endCards = (ctx, W, H_, t, part, next) => { cardOn('end', 'भाग', `🚩 पूरी हनुमान चालीसा · भाग ${part}/43`, { y: 240, size: 42 })(ctx, W, H_, t); cardOn('end', 'अगले', next, { y: 330, size: 40 })(ctx, W, H_, t); cardOn('end', 'फ़ॉलो', 'फ़ॉलो करें 🙏', { y: 420, size: 46 })(ctx, W, H_, t); };
  // ---- parts 3-7 elements ----
  const ocean = (ctx, t, y0 = 760, txts = []) => { for (let k = 0; k < 4; k++) { const yy = y0 + k * 70; const pts = [[-20, 1400]]; for (let x = -20; x <= 740; x += 20) pts.push([x, yy + Math.sin(x * 0.02 + t * 2 + k) * 14]); pts.push([740, 1400]); torn(ctx, pts, ['#5fa8c0', '#4a92ae', '#3a7e9c', '#2e6a88'][k], 0.6); }
    txts.forEach(([w, x, y, at], q) => { const k2 = pop(t, at); if (k2 <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + q) * 10); ctx.scale(k2, k2); cut(ctx, blob(0, 0, 70, 34, q + 50), '#fff7e2', 5); ctx.fillStyle = '#1e4e6a'; ctx.font = '34px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(w, 0, 3); ctx.restore(); }); };
  const worlds = (ctx, t, at) => { const rows = [['स्वर्ग', '#f4d27a', 380], ['धरती', '#8fb86a', 600], ['पाताल', '#6a4a7a', 820]]; rows.forEach(([w, c, y], q) => { const k = pop(t, at + q * 0.35); if (k <= 0) return; ctx.save(); ctx.translate(360, y); ctx.scale(k, k); torn(ctx, [[-280, -90], [280, -96], [286, 90], [-282, 96]], c, 0.8); ctx.fillStyle = q === 2 ? '#fbf3df' : '#4a2a08'; ctx.font = '50px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(w, -150, 4); ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30; ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(130, 0, 34 + Math.sin(t * 3 + q) * 5, 0, 7); ctx.fill(); ctx.restore(); ctx.restore(); }); };
  const surya = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(t * 0.2); for (let k = 0; k < 14; k++) { ctx.save(); ctx.rotate(k / 14 * Math.PI * 2); cut(ctx, [[-16, -120], [16, -120], [0, -170]], '#f2a83a', 4); ctx.restore(); } ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(ctx, blob(0, 0, 110, 110, 9), '#ffcf40', 6); ctx.fillStyle = '#7a3a08'; [-36, 36].forEach((ex) => { ctx.beginPath(); ctx.arc(ex, -12, 9, 0, 7); ctx.fill(); }); ctx.strokeStyle = '#7a3a08'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 18, 26, 0.3, Math.PI - 0.3); ctx.stroke(); ctx.restore(); };
  const ring = (ctx, x, y, s, t, at) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(Math.sin(t * 2) * 0.2); ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30; ctx.lineWidth = 22; ctx.strokeStyle = '#fbf3df'; ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#e8b830'; ctx.stroke(); ctx.restore(); cut(ctx, blob(0, -62, 22, 18, 3), '#c0302a', 4); ctx.fillStyle = '#7a2a08'; ctx.font = '20px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.fillText('राम', 0, -56); ctx.restore(); };
  const vajra = (ctx, x, y, s, t, at) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.save(); ctx.shadowColor = '#9ad8ff'; ctx.shadowBlur = 40 + Math.sin(t * 6) * 10; cut(ctx, [[-14, -40], [14, -40], [14, 40], [-14, 40]], '#e8b830', 4); [-1, 1].forEach((sd) => cut(ctx, [[0, sd * 40], [-40, sd * 80], [-14, sd * 130], [0, sd * 100], [14, sd * 130], [40, sd * 80]], '#f2c440', 4)); ctx.restore(); ctx.restore(); };
  const flag = (ctx, x, y, s, t, at) => { const k = pop(t, at); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); cut(ctx, [[-6, 0], [6, 0], [6, -300], [-6, -300]], '#8a5a2a', 3); const w = (q) => Math.sin(t * 5 + q) * 10; cut(ctx, [[6, -300], [150, -270 + w(1)], [110, -240 + w(2)], [150, -210 + w(3)], [6, -200]], '#e8642a', 5); ctx.restore(); };
  const shield = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 0.5 + Math.sin(t * 4) * 0.15; ctx.strokeStyle = '#9ad8ff'; ctx.lineWidth = 10; ctx.shadowColor = '#9ad8ff'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.ellipse(0, 0, 200, 300, 0, 0, 7); ctx.stroke(); ctx.restore(); };
  const arrows = (ctx, x, y, t, at) => { if (t < at) return; for (let k = 0; k < 5; k++) { const ph = ((t - at) * 0.9 + k * 0.2) % 1; const ax = x - 300 + ph * 220, ay = y - 200 + k * 90; ctx.save(); ctx.translate(ax, ay); ctx.rotate(0.15); ctx.globalAlpha = ph < 0.8 ? 1 : (1 - ph) * 5; cut(ctx, [[-60, -3], [20, -3], [20, -10], [40, 0], [20, 10], [20, 3], [-60, 3]], '#7a4a20', 2); ctx.restore(); if (ph > 0.75) { ctx.save(); ctx.fillStyle = '#ffe08a'; ctx.globalAlpha = (1 - ph) * 4; ctx.beginPath(); ctx.arc(x - 60, ay, 20, 0, 7); ctx.fill(); ctx.restore(); } } };
  // ---- parts 8-14 elements ----
  const fire = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [['#c0302a', 1], ['#f2832a', 0.75], ['#ffd23f', 0.45]].forEach(([c, k], q) => { ctx.save(); ctx.scale(k, k * (1 + Math.sin(t * 9 + q + x) * 0.08)); cut(ctx, [[-60, 0], [-50, -60], [-20, -40], [0, -130], [20, -40], [50, -70], [60, 0]], c, q ? 0 : 5); ctx.restore(); }); ctx.restore(); };
  const lanka = (ctx, t, burn) => { [[150, 860, 1.0], [340, 820, 1.25], [540, 870, 0.95]].forEach(([x, y, k], q) => { cut(ctx, [[x - 80 * k, y + 200], [x - 80 * k, y - 80 * k], [x - 40 * k, y - 150 * k], [x, y - 230 * k], [x + 40 * k, y - 150 * k], [x + 80 * k, y - 80 * k], [x + 80 * k, y + 200]], q === 1 ? '#c8a040' : '#b89038', 1.2); if (burn > 0) fire(ctx, x, y - 60 * k, 0.9 * k * Math.min(1, burn * 1.5), t + q); }); if (burn > 0) { ctx.save(); ctx.globalAlpha = 0.25 * Math.min(1, burn); ctx.fillStyle = '#e8502a'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); } };
  const mountain = (ctx, x, y, s, t, glow = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(ctx, [[-170, 60], [-120, -60], [-60, -40], [0, -170], [70, -70], [120, -90], [180, 60]], '#7a8a5a', 6); for (let k = 0; k < 9; k++) { const hx = -110 + k * 28, hy2 = -30 - (k % 3) * 30; ctx.save(); ctx.shadowColor = '#b8ff6a'; ctx.shadowBlur = 20 * glow * (0.6 + 0.4 * Math.sin(t * 3 + k)); cut(ctx, blob(hx, hy2, 9, 13, k), '#c8ff7a', 3); ctx.restore(); } ctx.restore(); };
  const heart = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + Math.sin(t * 4) * 0.05), s * (1 + Math.sin(t * 4) * 0.05)); ctx.fillStyle = '#fbf3df'; ctx.beginPath(); ctx.moveTo(0, 44); ctx.bezierCurveTo(-80, -10, -36, -70, 0, -30); ctx.bezierCurveTo(36, -70, 80, -10, 0, 44); ctx.fill(); ctx.scale(0.86, 0.86); ctx.fillStyle = '#d8434a'; ctx.beginPath(); ctx.moveTo(0, 44); ctx.bezierCurveTo(-80, -10, -36, -70, 0, -30); ctx.bezierCurveTo(36, -70, 80, -10, 0, 44); ctx.fill(); ctx.restore(); };
  const ear = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(ctx, [[0, -60], [40, -40], [46, 10], [20, 60], [0, 50], [16, 10], [6, -30]], '#d8643a', 5); ctx.restore(); notes(ctx, x - 160, y + 40, t); };
  const tape = (ctx, x, y, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(255,245,200,0.75)'; ctx.fillRect(-40, -13, 80, 26); ctx.restore(); };
  const verse = (ctx, l1, l2, a, t, y = 250) => { const u = Math.min(1, Math.max(0, (t - a) * 2.4)); if (u <= 0) return; ctx.save(); ctx.translate(360, y + 100); ctx.rotate(-0.025 + (1 - u) * 0.2); ctx.scale(0.7 + 0.3 * u, 0.7 + 0.3 * u); ctx.globalAlpha = u;
    torn(ctx, [[-300, -95], [-150, -101], [0, -96], [150, -102], [300, -94], [304, 0], [298, 96], [140, 101], [0, 95], [-160, 101], [-302, 94], [-296, 0]], '#fffaf0');
    tape(ctx, -270, -92, -0.5); tape(ctx, 270, -92, 0.5);
    ctx.fillStyle = '#7a2a08'; ctx.font = '52px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.fillText(l1, 0, -14); ctx.fillText(l2, 0, 58); ctx.restore(); };
  const lux = (ctx, t) => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(170,110,50,0.38)'; ctx.fillRect(0, 0, 720, 1280); ctx.globalCompositeOperation = 'source-over';
    const v = ctx.createRadialGradient(360, 640, 380, 360, 640, 880); v.addColorStop(0, 'rgba(70,40,10,0)'); v.addColorStop(1, 'rgba(70,40,10,0.42)'); ctx.fillStyle = v; ctx.fillRect(0, 0, 720, 1280);
    const f = Math.floor(t * 12); for (let k = 0; k < 500; k++) { ctx.fillStyle = k % 2 ? 'rgba(40,25,10,0.10)' : 'rgba(255,245,220,0.10)'; ctx.fillRect(rnd(k + f * 7) * 720, rnd(k * 3 + f) * 1280, 1.6, 1.6); }
    if (rnd(f) > 0.8) { ctx.strokeStyle = 'rgba(255,245,220,0.18)'; ctx.lineWidth = 1; const sx = rnd(f + 1) * 720; ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + 8, 1280); ctx.stroke(); }
    ctx.fillStyle = `rgba(30,15,0,${0.03 + rnd(f + 5) * 0.04})`; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };
  const fruits = ['धर्म', 'अर्थ', 'काम', 'मोक्ष'];
"""
TT = ['hanumanchalisa', 'hanuman', 'jaishreeram', 'bajrangbali', 'hanumanji', 'chalisa', 'bhakti', 'sanatandharma', 'hindi', 'reels']
TUL = "{ as: 'tulsidas', style: { skin: '#c88a5a', cloth: '#f4f0e8', cloth2: '#e86a1a', hair: '#e8e8e8' } }"

def LUX(shots):
    out = {}
    for k, v in shots.items():
        if 'over: (ctx, W, H_, t) => {' in v: v = v.replace('over: (ctx, W, H_, t) => {', 'over: (ctx, W, H_, t) => { lux(ctx, t);', 1)
        elif 'over: (ctx, W, H_, t) => ' in v:
            i = v.index('over: (ctx, W, H_, t) => ') + len('over: (ctx, W, H_, t) => '); v = v[:i] + '{ lux(ctx, t); ' + v[i:].rstrip()[:-1].rstrip() + '; } }'
        else: v = v.rstrip()[:-1].rstrip() + ', over: (ctx, W, H_, t) => { lux(ctx, t); } }'
        out[k] = v
    return out

build('401-chalisa-doha-1', 'पहली लाइन में\nहनुमान जी हैं ही नहीं!', 'हनुमान चालीसा की पहली लाइन में हनुमान जी का नाम ही नहीं है! 🙏 | पूरी चालीसा, भाग 1/43',
 '📿 हम पूरी हनुमान चालीसा, एक एक दोहा और चौपाई, अर्थ के साथ समझाएँगे। ये भाग 1/43 है। फ़ॉलो कीजिए ताकि कोई भाग न छूटे 🙏\n\nउसे भेजिए जो रोज़ हनुमान चालीसा पढ़ता है 🚩\n\nश्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥',
 'जय श्री राम 🚩 लिखिए', TT,
 ['Hanuman Chalisa by Goswami Tulsidas, opening doha (public domain text)', 'Meaning as in Gita Press, Gorakhpur: Shri Hanuman Chalisa with Hindi meaning; the four fruits are dharma, artha, kama and moksha', 'Hanuman ji is first named in the second doha (पवन-कुमार)'],
 [('h1', 'हनुमान चालीसा की पहली लाइन में, हनुमान जी का नाम ही नहीं है।'),
  ('h2', 'तो फिर किसका है?'),
  ('b01', 'तुलसीदास जी चालीसा शुरू करते हैं, अपने गुरु से।'),
  ('b02', 'श्रीगुरु चरन सरोज रज।'),
  ('b03', 'यानी, गुरु के कमल जैसे चरणों की धूल।'),
  ('b04', 'निज मनु मुकुरु सुधारि।'),
  ('b05', 'उस धूल से, वो अपने मन का शीशा साफ़ करते हैं।'),
  ('b06', 'क्यों? क्योंकि धूल वाले शीशे में, अपना चेहरा भी साफ़ नहीं दिखता।'),
  ('b07', 'तो भगवान कैसे दिखेंगे?'),
  ('b08', 'फिर कहते हैं, बरनउँ रघुबर बिमल जसु।'),
  ('b09', 'अब मैं श्री राम का पवित्र यश गाऊँगा,'),
  ('b10', 'जो देता है चार फल। धर्म, अर्थ, काम और मोक्ष।'),
  ('b11', 'तो अगली बार चालीसा से पहले, एक पल रुकिए, और मन साफ़ कीजिए।'),
  ('end', 'हम पूरी चालीसा समझाएँगे। अगले भाग में, तुलसीदास जी ने खुद को बुद्धिहीन क्यों कहा? फ़ॉलो कीजिए।')],
 LUX({
  'h1': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); scroll(ctx, 'श्रीगुरु चरन सरोज रज,', 'निज मनु मुकुरु सुधारि', 360, 640, t, h.first('h1') + 0.3); lens(ctx, 360, 640, t, h.V('h1', 'नाम'), false); doll(ctx, 'hanuman', slideIn(t, h.first('h1'), 900, 560), 1000, 0.5, t, { arms: 'point', flip: true }, 0); } }",
  'h2': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 960, 0.62, t, { arms: 'wave', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => bigQ(ctx, W, H_, t, h.first('h2'), '?') }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'guru', slideIn(t, h.first('b01'), -200, 220), 880, 0.5, t, { arms: 'bless' }, 7); doll(ctx, 'tulsi', slideIn(t, h.first('b01') + 0.3, 900, 500), 900, 0.48, t, { arms: 'namaste', eyes: 'closed', flip: true }, 1); }, over: (ctx, W, H_, t) => { label(ctx, 'गुरु', 220, 330, h.V('b01', 'गुरु'), t); label(ctx, 'तुलसीदास जी', 500, 330, h.first('b01') + 0.6, t); } }",
  'b02': "{ set: 'sky', cam: cam2(1.05, 1.15, 680), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); lotus(ctx, 360, 820, 1.5 * pop(t, h.first('b02')), t); feet(ctx, 360, 760, 0.9 * pop(t, h.first('b02') + 0.3)); dustUp(ctx, 360, 780, t); }, over: (ctx, W, H_, t) => verse(ctx, 'श्रीगुरु चरन', 'सरोज रज', h.first('b02'), t, 140) }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); lotus(ctx, 360, 880, 1.0, t); feet(ctx, 360, 830, 0.6); dustUp(ctx, 360, 840, t, 20); }, over: (ctx, W, H_, t) => { label(ctx, 'चरन = पैर 👣', 360, 260, h.V('b03', 'चरणों'), t); label(ctx, 'सरोज = कमल 🪷', 360, 380, h.V('b03', 'कमल'), t); label(ctx, 'रज = धूल ✨', 360, 500, h.V('b03', 'धूल'), t); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); mirror(ctx, 360, 760, 0.95, t, 0.1); }, over: (ctx, W, H_, t) => { verse(ctx, 'निज मनु मुकुरु', 'सुधारि', h.first('b04'), t, 120); label(ctx, 'मनु = मन ❤️', 190, 420, h.first('b04') + 0.9, t, '#fff7e2', '#7a2a08', 34); label(ctx, 'मुकुरु = शीशा 🪞', 520, 420, h.first('b04') + 1.3, t, '#fff7e2', '#7a2a08', 34); } }",
  'b05': "{ set: 'sky', cam: cam2(1.05, 1.12, 700), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const u = Math.min(1, Math.max(0, (t - h.V('b05', 'शीशा')) * 0.7)); mirror(ctx, 360, 700, 1.05, t, u); cloth(ctx, 360, 700, t, 1 - u); dustUp(ctx, 360, 900, t, 14, '#c8a070'); doll(ctx, 'tulsi', 600, 1060, 0.4, t, { arms: 'point', flip: true }, 1); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); mirror(ctx, 250, 700, 0.85, t, 0.05); ctx.save(); ctx.globalAlpha = 0.35; ctx.filter = 'blur(6px)'; doll(ctx, 'hanuman', 250, 820, 0.22, t, {}, 9); ctx.restore(); doll(ctx, 'hanuman', 520, 980, 0.52, t, { arms: 'point', flip: true, eyes: 'wide' }, 3); }, over: (ctx, W, H_, t) => label(ctx, 'धुंधला 😵', 250, 330, h.V('b06', 'चेहरा'), t) }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.2, 660), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const u = Math.min(1, Math.max(0, (t - h.first('b07')) * 0.9)); mirror(ctx, 360, 680, 1.1, t, u); if (u > 0.5) { ctx.save(); ctx.globalAlpha = (u - 0.5) * 2; dustUp(ctx, 360, 760, t, 24); doll(ctx, 'ram', 360, 790, 0.24, t, { arms: 'bless' }, 4); ctx.restore(); } } }",
  'b08': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 360, 1000, 0.55, t, { arms: 'bless' }, 4); }, over: (ctx, W, H_, t) => { verse(ctx, 'बरनउँ रघुबर', 'बिमल जसु', h.V('b08', 'बरनउँ'), t, 120); label(ctx, 'रघुबर = श्री राम', 360, 410, h.V('b08', 'रघुबर') + 0.6, t, '#fff7e2', '#7a2a08', 36); } }",
  'b09': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 230, 940, 0.45, t, { arms: 'bless' }, 4); doll(ctx, 'tulsi', slideIn(t, h.first('b09'), 900, 500), 980, 0.48, t, { arms: 'wave', flip: true }, 1); notes(ctx, 470, 620, t); } }",
  'b10': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); icon(ctx, 'dharma', 200, 470, 1.1, t, h.V('b10', 'धर्म')); icon(ctx, 'artha', 520, 470, 1.1, t, h.V('b10', 'अर्थ')); icon(ctx, 'kama', 200, 760, 1.1, t, h.V('b10', 'काम')); icon(ctx, 'moksha', 520, 760, 1.1, t, h.V('b10', 'मोक्ष')); }, over: (ctx, W, H_, t) => { label(ctx, 'धर्म', 200, 600, h.V('b10', 'धर्म'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'अर्थ', 520, 600, h.V('b10', 'अर्थ'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'काम', 200, 890, h.V('b10', 'काम'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'मोक्ष', 520, 890, h.V('b10', 'मोक्ष'), t, '#fff7e2', '#7a2a08', 34); label(ctx, '4 फल', 360, 220, h.V('b10', 'चार'), t); } }",
  'b11': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); diya(ctx, 230, 980, 1.0 * pop(t, h.first('b11')), t); doll(ctx, 'hanuman', 480, 960, 0.55, t, { arms: 'namaste', flip: true, eyes: 'closed' }, 6); }, over: (ctx, W, H_, t) => label(ctx, 'एक पल रुकिए 🙏', 360, 300, h.V('b11', 'रुकिए'), t) }",
  'end': "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 280, 960, 0.48, t, { arms: 'bless' }, 5); doll(ctx, 'hanuman', 470, 980, 0.46, t, { arms: 'namaste', flip: true }, 6); }, over: (ctx, W, H_, t) => { cardOn('end', 'पूरी', '🚩 पूरी हनुमान चालीसा · भाग 1/43', { y: 240, size: 42 })(ctx, W, H_, t); cardOn('end', 'बुद्धिहीन', 'अगला भाग: खुद को बुद्धिहीन क्यों कहा?', { y: 330, size: 40 })(ctx, W, H_, t); cardOn('end', 'फ़ॉलो', 'फ़ॉलो करें 🙏', { y: 420, size: 46 })(ctx, W, H_, t); } }"}),
 [{'beat': 'h1', 'word': 'नाम', 'prompt': 'one soft distant temple bell', 'gain': -24}, {'beat': 'b11', 'word': 'रुकिए', 'prompt': 'one soft distant temple bell', 'gain': -24}], ['हनुमान', 'राम', 'गुरु'])

build('402-chalisa-doha-2', 'खुद को बुद्धिहीन\nक्यों कहा?', 'तुलसीदास जी ने खुद को बुद्धिहीन क्यों कहा? 🙏 | पूरी चालीसा, भाग 2/43',
 '📿 पूरी हनुमान चालीसा, अर्थ सहित। ये भाग 2/43 है। फ़ॉलो कीजिए ताकि कोई भाग न छूटे 🙏\n\nउसे भेजिए जो रोज़ हनुमान चालीसा पढ़ता है 🚩\n\nबुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।\nबल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥',
 'जय बजरंगबली 🚩 लिखिए', TT,
 ['Hanuman Chalisa by Goswami Tulsidas, second opening doha (public domain text)', 'Meaning as in Gita Press, Gorakhpur: Shri Hanuman Chalisa with Hindi meaning (bal, buddhi, vidya; kalesh = troubles, vikar = faults of the mind)', 'Hanuman ji is first named here, as पवन-कुमार (son of the wind god)'],
 [('h1', 'हनुमान चालीसा के दूसरे दोहे में, इतने बड़े कवि तुलसीदास जी ने, खुद को बुद्धिहीन क्यों कहा?'),
  ('h2', 'और यहीं, पहली बार, हनुमान जी आते हैं।'),
  ('b01', 'बुद्धिहीन तनु जानिके।'),
  ('b02', 'यानी, मैं खुद को बिना बुद्धि वाला मानता हूँ।'),
  ('b03', 'क्योंकि भरे हुए कप में, और पानी नहीं आता। जो सोचता है उसे सब पता है, वो कुछ नहीं सीखता।'),
  ('b04', 'सुमिरौं पवन-कुमार।'),
  ('b05', 'इसलिए मैं याद करता हूँ, पवनपुत्र हनुमान जी को।'),
  ('b06', 'बल बुधि बिद्या देहु मोहिं।'),
  ('b07', 'मुझे तीन चीज़ें दीजिए। बल, बुद्धि और विद्या।'),
  ('b08', 'हरहु कलेस बिकार।'),
  ('b09', 'और मेरे दुख, और मन की बुराइयाँ, दूर कर दीजिए।'),
  ('b10', 'यानी पहले घमंड छोड़ो, फिर माँगो। हनुमान जी सब देते हैं।'),
  ('end', 'ये था भाग दो। अगले भाग में, पहली चौपाई, जय हनुमान ज्ञान गुन सागर। फ़ॉलो कीजिए।')],
 LUX({
  'h1': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'tulsi', 360, 980, 0.62, t, { arms: 'namaste', eyes: 'closed' }, 1); }, over: (ctx, W, H_, t) => bigQ(ctx, W, H_, t, h.V('h1', 'क्यों'), '?') }",
  'h2': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 360, 600, 1.2, t); fly(ctx, slideIn(t, h.first('h2'), 900, 380), slideIn(t, h.first('h2'), 200, 900), 0.55, t, 0); }, over: (ctx, W, H_, t) => label(ctx, 'पहली बार: हनुमान जी!', 360, 300, h.V('h2', 'हनुमान'), t) }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'tulsi', 360, 1000, 0.55, t, { arms: 'namaste', eyes: 'closed' }, 1); }, over: (ctx, W, H_, t) => verse(ctx, 'बुद्धिहीन', 'तनु जानिके', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'tulsi', 360, 1020, 0.55, t, { arms: 'rest', eyes: 'closed' }, 1); }, over: (ctx, W, H_, t) => { label(ctx, 'बुद्धिहीन = बिना बुद्धि', 360, 260, h.first('b02') + 0.3, t); label(ctx, 'तनु = खुद', 360, 380, h.V('b02', 'खुद'), t); label(ctx, 'जानिके = मानकर', 360, 500, h.V('b02', 'मानता'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); cup(ctx, 220, 700, 1.3, 1, t, 1); cup(ctx, 500, 700, 1.3, Math.min(1, Math.max(0, (t - h.V('b03', 'सीखता')) * 0.7)) * 0.7, t); }, over: (ctx, W, H_, t) => { label(ctx, 'भरा कप ❌', 220, 420, h.first('b03') + 0.5, t, '#fff7e2', '#7a2a08', 36); label(ctx, 'खाली कप ✅', 500, 420, h.V('b03', 'जो'), t, '#fff7e2', '#7a2a08', 36); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 360, 640, 1.3, t); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { verse(ctx, 'सुमिरौं', 'पवन-कुमार', h.first('b04'), t, 120); label(ctx, 'पवन = हवा 🌬️', 200, 410, h.first('b04') + 0.9, t, '#fff7e2', '#7a2a08', 34); label(ctx, 'कुमार = बेटा', 520, 410, h.first('b04') + 1.3, t, '#fff7e2', '#7a2a08', 34); } }",
  'b05': "{ set: 'sky', cam: cam2(1.05, 1.15, 660), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 300, 500, 1.0, t); fly(ctx, slideIn(t, h.first('b05'), 800, 430), 820, 0.4, t, 0); doll(ctx, 'tulsi', 170, 1060, 0.4, t, { arms: 'namaste', eyes: 'closed' }, 1); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.58, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'बल बुधि बिद्या', 'देहु मोहिं', h.first('b06'), t, 140) }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); icon2(ctx, 'bal', 150, 560, 1.0, t, h.V('b07', 'बल')); icon2(ctx, 'buddhi', 360, 500, 1.0, t, h.V('b07', 'बुद्धि')); icon2(ctx, 'vidya', 570, 560, 1.0, t, h.V('b07', 'विद्या')); doll(ctx, 'hanuman', 360, 1080, 0.42, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'बल 💪', 150, 680, h.V('b07', 'बल'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'बुद्धि 🧠', 360, 620, h.V('b07', 'बुद्धि'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'विद्या 📖', 570, 680, h.V('b07', 'विद्या'), t, '#fff7e2', '#7a2a08', 34); label(ctx, '3 चीज़ें', 360, 260, h.V('b07', 'तीन'), t); } }",
  'b08': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); gloom(ctx, 220, 640, 0.9, 'दुख', t, h.first('b08'), 0); gloom(ctx, 500, 720, 0.9, 'गुस्सा', t, h.first('b08') + 0.3, 0); }, over: (ctx, W, H_, t) => { verse(ctx, 'हरहु', 'कलेस बिकार', h.first('b08'), t, 140); label(ctx, 'कलेस = दुख', 200, 420, h.first('b08') + 0.9, t, '#fff7e2', '#7a2a08', 34); label(ctx, 'बिकार = मन की बुराई', 500, 420, h.first('b08') + 1.3, t, '#fff7e2', '#7a2a08', 32); } }",
  'b09': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); const g = Math.max(0, (t - h.V('b09', 'दूर')) * 0.8); gloom(ctx, 200, 520, 0.85, 'दुख', t, h.first('b09'), g); gloom(ctx, 470, 600, 0.85, 'गुस्सा', t, h.first('b09'), g); gloom(ctx, 260, 760, 0.85, 'लालच', t, h.first('b09') + 0.4, g); gloom(ctx, 520, 820, 0.85, 'डर', t, h.first('b09') + 0.6, g); if (g > 0) wind(ctx, 300, 650, 1.3, t); doll(ctx, 'hanuman', 600, 1080, 0.4, t, { arms: 'point', flip: true }, 0); } }",
  'b10': "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 460, 980, 0.46, t, { arms: 'bless', flip: true }, 0); doll(ctx, 'tulsi', 250, 1000, 0.44, t, { arms: 'namaste', eyes: 'closed' }, 1); }, over: (ctx, W, H_, t) => { label(ctx, 'पहले घमंड छोड़ो 🙏', 360, 260, h.V('b10', 'घमंड'), t); label(ctx, 'फिर माँगो ✨', 360, 380, h.V('b10', 'माँगो'), t); } }",
  'end': "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 280, 960, 0.48, t, { arms: 'bless' }, 5); doll(ctx, 'hanuman', 470, 980, 0.46, t, { arms: 'namaste', flip: true }, 6); }, over: (ctx, W, H_, t) => endCards(ctx, W, H_, t, 2, 'अगला भाग: जय हनुमान ज्ञान गुन सागर') }"}),
 [{'beat': 'h1', 'word': 'बुद्धिहीन', 'prompt': 'one soft distant temple bell', 'gain': -24}, {'beat': 'b10', 'word': 'घमंड', 'prompt': 'one soft distant temple bell', 'gain': -24}], ['हनुमान', 'बल', 'बुद्धि', 'विद्या'])

NUM = {3: 'तीन', 4: 'चार', 5: 'पाँच', 6: 'छह', 7: 'सात', 8: 'आठ'}
def CH(id, hook2, title, verse_txt, comment, sources, beats, shots, sfx, gold, part, nxt, nxt_say):
    beats = list(beats) + [('end', f'ये था भाग {NUM[part]}। अगले भाग में, {nxt_say}। फ़ॉलो कीजिए।')]
    cap = f'📿 पूरी हनुमान चालीसा, अर्थ सहित। ये भाग {part}/43 है। फ़ॉलो कीजिए ताकि कोई भाग न छूटे 🙏\n\nउसे भेजिए जो रोज़ हनुमान चालीसा पढ़ता है 🚩\n\n' + verse_txt
    shots = dict(shots)
    shots['end'] = "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 280, 960, 0.48, t, { arms: 'bless' }, 5); doll(ctx, 'hanuman', 470, 980, 0.46, t, { arms: 'namaste', flip: true }, 6); }, over: (ctx, W, H_, t) => endCards(ctx, W, H_, t, %d, '%s') }" % (part, nxt)
    build(id, hook2, title + f' | पूरी चालीसा, भाग {part}/43', cap, comment, TT, sources, beats, LUX(shots), sfx, gold)

GP = 'Meaning as in Gita Press, Gorakhpur: Shri Hanuman Chalisa with Hindi meaning'
BELL = lambda b, w: {'beat': b, 'word': w, 'prompt': 'one soft distant temple bell', 'gain': -24}

# ---------------- Part 3: chaupai 1 ----------------
CH('403-chaupai-1', 'ज्ञान का सागर\nक्यों कहा?', 'हनुमान जी को ताक़त नहीं, ज्ञान का सागर क्यों कहा? 🌊',
 'जय हनुमान ज्ञान गुन सागर।\nजय कपीस तिहुँ लोक उजागर॥', 'जय हनुमान 🚩 लिखिए',
 ['Hanuman Chalisa by Goswami Tulsidas, chaupai 1 (public domain text)', GP, 'Hanuman learning the scriptures from Surya: Puranic tradition, told as a story'],
 [('h1', 'हनुमान चालीसा की पहली चौपाई, हनुमान जी की ताक़त से नहीं, उनके ज्ञान से शुरू होती है।'),
  ('h2', 'ऐसा क्यों?'),
  ('b01', 'जय हनुमान ज्ञान गुन सागर।'),
  ('b02', 'यानी, हनुमान जी ज्ञान और अच्छे गुणों के सागर हैं।'),
  ('b03', 'सागर इसलिए, क्योंकि उसका कोई अंत नहीं होता।'),
  ('b04', 'कथा है कि हनुमान जी ने, सूर्य देव से पढ़ाई की थी। सूर्य के साथ साथ उड़ते हुए।'),
  ('b05', 'जय कपीस तिहुँ लोक उजागर।'),
  ('b06', 'कपीस यानी वानरों के राजा। और तिहुँ लोक, यानी तीनों लोक।'),
  ('b07', 'स्वर्ग, धरती और पाताल। तीनों में, उनका नाम रोशन है।'),
  ('b08', 'इसीलिए चालीसा सिखाती है, पहले ज्ञान, फिर ताक़त।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 980, 0.6, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'ताक़त 💪 ❌', 220, 300, h.V('h1', 'ताक़त'), t); label(ctx, 'ज्ञान 📖 ✅', 500, 300, h.V('h1', 'ज्ञान'), t); } }",
  'h2': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 960, 0.6, t, { arms: 'wave', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => bigQ(ctx, W, H_, t, h.first('h2'), '?') }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'जय हनुमान', 'ज्ञान गुन सागर', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1000, 0.5, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'ज्ञान = समझ 📖', 360, 260, h.V('b02', 'ज्ञान'), t); label(ctx, 'गुन = अच्छे गुण 🌼', 360, 380, h.V('b02', 'गुणों'), t); label(ctx, 'सागर = समुद्र 🌊', 360, 500, h.V('b02', 'सागर'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.1, 680), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); ocean(ctx, t, 640, [['साहस', 170, 760, h.first('b03') + 0.3], ['भक्ति', 400, 820, h.first('b03') + 0.6], ['बुद्धि', 580, 740, h.first('b03') + 0.9], ['विनम्रता', 300, 960, h.first('b03') + 1.2]]); }, over: (ctx, W, H_, t) => label(ctx, 'कोई अंत नहीं ♾️', 360, 300, h.V('b03', 'अंत'), t) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); surya(ctx, 470, 420, 1.0, t); fly(ctx, 250 + Math.sin(t * 1.5) * 30, 900, 0.42, t, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'गुरु: सूर्य देव ☀️', 360, 640, h.V('b04', 'सूर्य'), t); label(ctx, 'कथा है', 140, 230, h.first('b04'), t, '#fff7e2', '#7a2a08', 32); } }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'जय कपीस', 'तिहुँ लोक उजागर', h.first('b05'), t, 140) }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.5, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'कपि = वानर 🐒', 360, 260, h.V('b06', 'कपीस'), t); label(ctx, 'ईस = राजा 👑', 360, 380, h.V('b06', 'राजा'), t); label(ctx, 'तिहुँ = तीन', 360, 500, h.V('b06', 'तिहुँ'), t); } }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.04), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); worlds(ctx, t, h.first('b07')); } }",
  'b08': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, '1. ज्ञान 📖', 360, 280, h.V('b08', 'ज्ञान'), t); label(ctx, '2. ताक़त 💪', 360, 400, h.V('b08', 'ताक़त'), t); } }"},
 [BELL('h1', 'ज्ञान'), BELL('b08', 'ज्ञान')], ['हनुमान', 'ज्ञान', 'सागर'], 3, 'अगला भाग: राम दूत अतुलित बल धामा', 'राम दूत अतुलित बल धामा')

# ---------------- Part 4: chaupai 2 ----------------
CH('404-chaupai-2', 'पिता केसरी, फिर\nपवनसुत क्यों?', 'पिता केसरी थे, फिर हनुमान जी पवनसुत क्यों? 🌬️',
 'राम दूत अतुलित बल धामा।\nअंजनि-पुत्र पवनसुत नामा॥', 'जय पवनपुत्र 🚩 लिखिए',
 ['Hanuman Chalisa by Goswami Tulsidas, chaupai 2 (public domain text)', GP, 'Valmiki Ramayana, Kishkindha Kanda 66: Anjana, wife of the vanara Kesari; Vayu, the wind god, is Hanuman\'s divine father'],
 [('h1', 'हनुमान चालीसा उन्हें पवनसुत कहती है। पर पिता तो केसरी थे। फिर पवनसुत क्यों?'),
  ('b01', 'राम दूत अतुलित बल धामा।'),
  ('b02', 'राम दूत, यानी श्री राम के संदेशवाहक। जो लंका में, सीता माता तक राम जी की अंगूठी लेकर गए।'),
  ('b03', 'अतुलित बल धामा, यानी ऐसी ताक़त का घर, जिसे तौला ही न जा सके।'),
  ('b04', 'अंजनि-पुत्र पवनसुत नामा।'),
  ('b05', 'माँ का नाम अंजना। पिता वानर राज केसरी।'),
  ('b06', 'और रामायण कहती है, पवन देव के आशीर्वाद से उनका जन्म हुआ। इसलिए वो पवनसुत भी हैं।'),
  ('b07', 'इसीलिए हनुमान जी हवा जितनी तेज़ी से उड़ते हैं।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 360, 520, 1.1, t); doll(ctx, 'hanuman', 360, 990, 0.58, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'पिता: केसरी', 200, 300, h.V('h1', 'केसरी'), t); label(ctx, 'पवनसुत?', 520, 300, h.V('h1', 'पवनसुत'), t); bigQ(ctx, W, H_, t, h.V('h1', 'क्यों'), '?'); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 230, 980, 0.5, t, { arms: 'bless' }, 4); doll(ctx, 'hanuman', 480, 1000, 0.5, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'राम दूत', 'अतुलित बल धामा', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); ring(ctx, 360, 520, 1.6, t, h.V('b02', 'अंगूठी')); fly(ctx, slideIn(t, h.first('b02'), -200, 360), 1000, 0.4, t, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'दूत = संदेशवाहक ✉️', 360, 240, h.V('b02', 'संदेशवाहक'), t); label(ctx, 'लंका 🏝️ → सीता माता', 360, 760, h.V('b02', 'लंका'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); const tip = Math.min(1, Math.max(0, (t - h.V('b03', 'तौला')) * 1.2)); ctx.save(); ctx.translate(360, 700); ctx.rotate(-0.35 * tip); cut(ctx, [[-260, -8], [260, -8], [260, 8], [-260, 8]], '#7a4a20', 3); doll(ctx, 'hanuman', -200, -10, 0.3, t, { arms: 'namaste' }, 0); [0, 1, 2].forEach((q) => cut(ctx, blob(170 + q * 30, -40 - q * 10, 28, 28, q), '#8a8a90', 4)); ctx.restore(); cut(ctx, [[340, 700], [380, 700], [400, 900], [320, 900]], '#7a4a20', 4); }, over: (ctx, W, H_, t) => { label(ctx, 'अतुलित = जो तौला न जाए ⚖️', 360, 260, h.V('b03', 'अतुलित'), t, '#fff7e2', '#7a2a08', 36); label(ctx, 'धामा = घर 🏠', 360, 380, h.V('b03', 'घर'), t); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'अंजनि-पुत्र', 'पवनसुत नामा', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 230, 980, 0.46, t, { arms: 'namaste', C: { dhoti: '#d8343a', sash: '#f4c430', top: '#d8643a' }, flower: true }, 8); doll(ctx, 'hanuman', 490, 980, 0.48, t, { arms: 'bless', flip: true, C: { dhoti: '#6a4a2a', sash: '#c8a040' } }, 9); doll(ctx, 'hanuman', 360, 1070, 0.3, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'माँ: अंजना', 230, 330, h.V('b05', 'अंजना'), t); label(ctx, 'पिता: केसरी', 490, 330, h.V('b05', 'केसरी'), t); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 360, 520, 1.3, t); dustUp(ctx, 360, 900, t, 24); doll(ctx, 'hanuman', 360, 1060, 0.32, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'पवन देव का आशीर्वाद 🌬️', 360, 260, h.V('b06', 'आशीर्वाद'), t); label(ctx, 'पवनसुत = हवा के पुत्र', 360, 380, h.V('b06', 'पवनसुत'), t); label(ctx, 'वाल्मीकि रामायण', 360, 720, h.V('b06', 'रामायण'), t, '#fff7e2', '#7a2a08', 30); } }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); wind(ctx, 360, 620, 1.4, t); fly(ctx, 300 + ((t * 300) % 900) - 300, 760 + Math.sin(t * 2) * 30, 0.45, t, 0); } }"},
 [BELL('h1', 'पवनसुत'), BELL('b07', 'हवा')], ['हनुमान', 'राम', 'पवनसुत'], 4, 'अगला भाग: महाबीर बिक्रम बजरंगी', 'महाबीर बिक्रम बजरंगी')

# ---------------- Part 5: chaupai 3 ----------------
CH('405-chaupai-3', 'बजरंगी का असली\nमतलब पता है?', 'बजरंगी का असली मतलब पता है? 💎',
 'महाबीर बिक्रम बजरंगी।\nकुमति निवार सुमति के संगी॥', 'जय बजरंगी 🚩 लिखिए',
 ['Hanuman Chalisa by Goswami Tulsidas, chaupai 3 (public domain text)', GP + ' (बजरंगी = वज्र जैसे अंग वाले)'],
 [('h1', 'हनुमान चालीसा में बजरंगी लिखा है। हम रोज़ बजरंगबली बोलते हैं। पर इसका असली मतलब क्या है?'),
  ('b01', 'महाबीर बिक्रम बजरंगी।'),
  ('b02', 'महाबीर, यानी सबसे बड़े वीर। बिक्रम, यानी पराक्रमी।'),
  ('b03', 'और बजरंगी, यानी वज्र अंगी। जिनका शरीर वज्र जैसा मज़बूत हो।'),
  ('b04', 'वज्र, यानी इंद्र देव का हथियार। जिसे कोई तोड़ नहीं सकता।'),
  ('b05', 'कुमति निवार सुमति के संगी।'),
  ('b06', 'कुमति, यानी बुरी सोच। हनुमान जी उसे दूर करते हैं।'),
  ('b07', 'और सुमति, यानी अच्छी सोच। उसके वो साथी हैं।'),
  ('b08', 'यानी असली ताक़त सिर्फ़ शरीर की नहीं, सोच की भी होती है।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.6, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'बजरंगी = ?', 360, 300, h.V('h1', 'बजरंगी'), t); bigQ(ctx, W, H_, t, h.V('h1', 'क्या'), '?'); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'महाबीर बिक्रम', 'बजरंगी', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.52, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'महा + बीर = सबसे बड़े वीर 🦸', 360, 280, h.V('b02', 'महाबीर'), t, '#fff7e2', '#7a2a08', 36); label(ctx, 'बिक्रम = पराक्रमी ⚡', 360, 400, h.V('b02', 'बिक्रम'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); shield(ctx, 360, 760, 1.0, t); doll(ctx, 'hanuman', 360, 1000, 0.52, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'बजरंगी = वज्र + अंगी 💎', 360, 260, h.V('b03', 'वज्र'), t); label(ctx, 'अंग = शरीर', 360, 380, h.V('b03', 'शरीर'), t); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); vajra(ctx, 360, 650, 1.6, t, h.first('b04')); }, over: (ctx, W, H_, t) => { label(ctx, 'इंद्र देव का हथियार', 360, 300, h.V('b04', 'इंद्र'), t); label(ctx, 'कभी न टूटे 💥', 360, 960, h.V('b04', 'तोड़'), t); } }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'point' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'कुमति निवार', 'सुमति के संगी', h.first('b05'), t, 140) }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); const g = Math.max(0, (t - h.V('b06', 'दूर')) * 0.8); gloom(ctx, 220, 560, 0.9, 'आलस', t, h.first('b06'), g); gloom(ctx, 480, 640, 0.9, 'जलन', t, h.first('b06') + 0.3, g); gloom(ctx, 300, 780, 0.9, 'झूठ', t, h.first('b06') + 0.6, g); if (g > 0) wind(ctx, 300, 650, 1.2, t); doll(ctx, 'hanuman', 590, 1080, 0.4, t, { arms: 'point', flip: true }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'कुमति = बुरी सोच 😠', 360, 260, h.V('b06', 'कुमति'), t) }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); diya(ctx, 240, 820, 1.1 * pop(t, h.first('b07')), t); doll(ctx, 'hanuman', 480, 980, 0.5, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'सुमति = अच्छी सोच 💡', 360, 260, h.V('b07', 'सुमति'), t); label(ctx, 'संगी = साथी 🤝', 360, 380, h.V('b07', 'साथी'), t); } }",
  'b08': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'शरीर की ताक़त 💪', 360, 280, h.V('b08', 'शरीर'), t); label(ctx, '+ सोच की ताक़त 🧠', 360, 400, h.V('b08', 'सोच'), t); } }"},
 [BELL('h1', 'बजरंगबली'), BELL('b08', 'असली')], ['बजरंगी', 'हनुमान', 'सुमति'], 5, 'अगला भाग: कंचन बरन बिराज सुबेसा', 'कंचन बरन बिराज सुबेसा')

# ---------------- Part 6: chaupai 4 ----------------
CH('406-chaupai-4', 'चालीसा में हनुमान जी\nका रंग सोने जैसा!', 'हम उन्हें नारंगी देखते हैं, पर चालीसा कहती है सोने जैसा रंग! ✨',
 'कंचन बरन बिराज सुबेसा।\nकानन कुंडल कुंचित केसा॥', 'जय हनुमान 🚩 लिखिए',
 ['Hanuman Chalisa by Goswami Tulsidas, chaupai 4 (public domain text)', GP + ' (कंचन बरन = सोने जैसा रंग)', 'Sindoor on Hanuman ji: popular tradition, told as a story'],
 [('h1', 'हनुमान चालीसा के हिसाब से, हनुमान जी का रंग लाल नारंगी नहीं, कुछ और है।'),
  ('b01', 'कंचन बरन बिराज सुबेसा।'),
  ('b02', 'कंचन यानी सोना। बरन यानी रंग। उनका रंग सोने जैसा चमकता है।'),
  ('b03', 'और सुबेसा, यानी सुंदर कपड़े पहने हुए।'),
  ('b04', 'कानन कुंडल कुंचित केसा।'),
  ('b05', 'कानों में कुंडल, और घुंघराले बाल।'),
  ('b06', 'तो नारंगी रंग कहाँ से आया? कथा है, उन्होंने राम जी के लिए, पूरे शरीर पर सिंदूर लगा लिया था।'),
  ('b07', 'यानी तुलसीदास जी ने, हनुमान जी की पूरी तस्वीर, शब्दों में बना दी।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.6, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'लाल नारंगी? 🧡', 360, 300, h.V('h1', 'नारंगी'), t); bigQ(ctx, W, H_, t, h.V('h1', 'और'), '?'); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste', C: { skin: '#e2b03a' }, kundal: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'कंचन बरन', 'बिराज सुबेसा', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const u = Math.min(1, Math.max(0, (t - h.V('b02', 'सोने')) * 1.2)); const mix = (a, b) => a; ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40 * u; doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless', C: u > 0.5 ? { skin: '#e2b03a', top: '#e2b03a' } : {} }, 0); ctx.restore(); dustUp(ctx, 360, 900, t, Math.round(24 * u)); }, over: (ctx, W, H_, t) => { label(ctx, 'कंचन = सोना 🪙', 200, 260, h.V('b02', 'कंचन'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'बरन = रंग 🎨', 520, 260, h.V('b02', 'बरन'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'wave', C: { skin: '#e2b03a', top: '#e2b03a', dhoti: '#f4c430', sash: '#c0302a' }, kundal: true }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'सुबेसा = सुंदर कपड़े 👘', 360, 280, h.V('b03', 'सुबेसा'), t) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste', C: { skin: '#e2b03a' }, kundal: true, curls: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'कानन कुंडल', 'कुंचित केसा', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.1, 1.35, 560), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1100, 0.7, t, { arms: 'namaste', C: { skin: '#e2b03a' }, kundal: true, curls: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'कानन = कान 👂', 180, 260, h.V('b05', 'कानों'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'कुंडल = बाली ✨', 540, 260, h.V('b05', 'कुंडल'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'कुंचित केसा = घुंघराले बाल', 360, 1000, h.V('b05', 'घुंघराले'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); const u = Math.min(1, Math.max(0, (t - h.V('b06', 'सिंदूर')) * 1.0)); doll(ctx, 'hanuman', 470, 1000, 0.5, t, { arms: 'namaste', flip: true, C: u > 0.5 ? {} : { skin: '#e2b03a', top: '#e2b03a' } }, 0); doll(ctx, 'ram', 220, 980, 0.46, t, { arms: 'bless' }, 4); if (u > 0) dustUp(ctx, 470, 900, t, 18, '#e8502a'); }, over: (ctx, W, H_, t) => { label(ctx, 'कथा: सिंदूर 🧡', 360, 260, h.V('b06', 'सिंदूर'), t); } }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'tulsi', 220, 1000, 0.46, t, { arms: 'wave', eyes: 'closed' }, 1); doll(ctx, 'hanuman', 480, 990, 0.5, t, { arms: 'namaste', flip: true, C: { skin: '#e2b03a' }, kundal: true, curls: true }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'शब्दों में तस्वीर 🖼️', 360, 280, h.V('b07', 'तस्वीर'), t) }"},
 [BELL('h1', 'नारंगी'), BELL('b07', 'तस्वीर')], ['कंचन', 'हनुमान', 'सोने'], 6, 'अगला भाग: हाथ बज्र औ ध्वजा बिराजै', 'हाथ बज्र औ ध्वजा बिराजै')

# ---------------- Part 7: chaupai 5 ----------------
CH('407-chaupai-5', 'चालीसा में गदा\nनहीं, बज्र लिखा है!', 'हनुमान चालीसा में गदा नहीं, बज्र लिखा है! 🚩',
 'हाथ बज्र औ ध्वजा बिराजै।\nकाँधे मूँज जनेऊ साजै॥', 'जय श्री राम 🚩 लिखिए',
 ['Hanuman Chalisa by Goswami Tulsidas, chaupai 5 (public domain text)', GP + ' (बज्र is read as vajra or a mace-like weapon; ध्वजा = flag; मूँज = munja grass)'],
 [('h1', 'हनुमान चालीसा में, गदा शब्द कहीं नहीं है। हाथ में बज्र लिखा है।'),
  ('b01', 'हाथ बज्र औ ध्वजा बिराजै।'),
  ('b02', 'बज्र, यानी वज्र जैसा मज़बूत हथियार। कई लोग इसे ही, उनकी गदा मानते हैं।'),
  ('b03', 'और दूसरे हाथ में ध्वजा, यानी झंडा। श्री राम की जीत का झंडा।'),
  ('b04', 'काँधे मूँज जनेऊ साजै।'),
  ('b05', 'कंधे पर, मूँज घास से बना जनेऊ।'),
  ('b06', 'मूँज, एक साधारण घास है। यानी इतने बड़े वीर, फिर भी इतने सादे।'),
  ('b07', 'हाथ में ताक़त, और मन में सादगी। यही हनुमान जी हैं।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.6, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'गदा ❌', 220, 300, h.V('h1', 'गदा'), t); label(ctx, 'बज्र ✅', 500, 300, h.V('h1', 'बज्र'), t); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'हाथ बज्र औ', 'ध्वजा बिराजै', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); vajra(ctx, 240, 660, 1.2, t, h.V('b02', 'बज्र')); icon2(ctx, 'bal', 500, 660, 1.3, t, h.V('b02', 'गदा')); }, over: (ctx, W, H_, t) => { label(ctx, 'बज्र', 240, 420, h.V('b02', 'बज्र'), t); label(ctx, '= गदा?', 500, 420, h.V('b02', 'गदा'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); flag(ctx, 520, 1000, 1.3, t, h.V('b03', 'ध्वजा')); doll(ctx, 'hanuman', 330, 1000, 0.52, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'ध्वजा = झंडा 🚩', 360, 260, h.V('b03', 'झंडा'), t); label(ctx, 'राम जी की जीत', 360, 380, h.V('b03', 'जीत'), t); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste', janeu: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'काँधे मूँज', 'जनेऊ साजै', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.1, 1.3, 600), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1060, 0.66, t, { arms: 'rest', janeu: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'काँधे = कंधे पर', 360, 260, h.V('b05', 'कंधे'), t); label(ctx, 'जनेऊ = पवित्र धागा 🧵', 360, 380, h.V('b05', 'जनेऊ'), t); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); for (let k = 0; k < 9; k++) { ctx.save(); ctx.translate(140 + k * 55, 900); ctx.rotate(Math.sin(t * 2 + k) * 0.1); cut(ctx, [[-4, 0], [4, 0], [10 - (k % 3) * 6, -180 - (k % 4) * 30], [6, -170]], '#b8a050', 3); ctx.restore(); } }, over: (ctx, W, H_, t) => { label(ctx, 'मूँज = साधारण घास 🌾', 360, 280, h.V('b06', 'घास'), t); label(ctx, 'बड़े वीर, फिर भी सादे 🙏', 360, 420, h.V('b06', 'सादे'), t); } }",
  'b07': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'bless', janeu: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'हाथ में ताक़त 💪', 360, 280, h.V('b07', 'ताक़त'), t); label(ctx, 'मन में सादगी 🙏', 360, 400, h.V('b07', 'सादगी'), t); } }"},
 [BELL('h1', 'गदा'), BELL('b07', 'सादगी')], ['बज्र', 'हनुमान', 'जनेऊ'], 7, 'अगला भाग: शंकर सुवन केसरी नंदन', 'शंकर सुवन केसरी नंदन')

NUM.update({8: 'आठ', 9: 'नौ', 10: 'दस', 11: 'ग्यारह', 12: 'बारह', 13: 'तेरह', 14: 'चौदह'})
SRC = lambda n, extra=None: ['Hanuman Chalisa by Goswami Tulsidas, chaupai %d (public domain text)' % n, GP] + ([extra] if extra else [])
D = lambda who, x, y, s, extra='': f"doll(ctx, '{who}', {x}, {y}, {s}, t, {{ {extra} }}, 0);"

# ---------------- Part 8: chaupai 6 ----------------
CH('408-chaupai-6', 'हनुमान जी, शिव जी\nके अवतार?', 'हनुमान चालीसा कहती है: हनुमान जी शंकर सुवन हैं 🔱',
 'शंकर सुवन केसरी नंदन।\nतेज प्रताप महा जग बंदन॥', 'हर हर महादेव 🔱 जय हनुमान 🚩 लिखिए',
 SRC(6, 'Hanuman as an avatar of Shiva (Rudra): Puranic tradition (e.g. Shiva Purana); some Chalisa editions read शंकर स्वयं'),
 [('h1', 'हनुमान चालीसा में हनुमान जी को, शंकर सुवन कहा गया है। यानी, शिव जी से जुड़े हुए।'),
  ('b01', 'शंकर सुवन केसरी नंदन।'),
  ('b02', 'मान्यता है कि हनुमान जी, भगवान शिव का ही एक रूप हैं। राम जी की सेवा के लिए, वो वानर बनकर आए।'),
  ('b03', 'और केसरी नंदन, यानी वानर राज केसरी के बेटे।'),
  ('b04', 'तेज प्रताप महा जग बंदन।'),
  ('b05', 'उनका तेज, यानी चमक, और प्रताप, यानी शक्ति, इतनी बड़ी है, कि पूरा जग उन्हें प्रणाम करता है।'),
  ('b06', 'सोचिए, भगवान खुद सेवक बनकर आए। सबसे बड़ा वही, जो सेवा करे।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'shiva', 240, 980, 0.5, t, { arms: 'bless' }, 3); doll(ctx, 'hanuman', 480, 990, 0.52, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'शंकर सुवन = ?', 360, 300, h.V('h1', 'सुवन'), t) }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'शंकर सुवन', 'केसरी नंदन', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const u = Math.min(1, Math.max(0, (t - h.V('b02', 'वानर')) * 0.9)); ctx.save(); ctx.globalAlpha = 1 - u; doll(ctx, 'shiva', 360, 1000, 0.55, t, { arms: 'bless' }, 3); ctx.restore(); ctx.save(); ctx.globalAlpha = u; doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'namaste' }, 0); ctx.restore(); dustUp(ctx, 360, 900, t, 20); }, over: (ctx, W, H_, t) => { label(ctx, 'मान्यता 🙏', 150, 230, h.first('b02'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'शिव जी का रूप 🔱', 360, 330, h.V('b02', 'शिव'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 240, 980, 0.46, t, { arms: 'bless', C: { dhoti: '#6a4a2a', sash: '#c8a040' } }, 9); doll(ctx, 'hanuman', 470, 1050, 0.34, t, { arms: 'wave', flip: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'नंदन = बेटा', 360, 280, h.V('b03', 'नंदन'), t); label(ctx, 'पिता: केसरी', 240, 400, h.V('b03', 'केसरी'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'तेज प्रताप', 'महा जग बंदन', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); surya(ctx, 360, 560, 0.9, t); [120, 240, 480, 600].forEach((x, q) => doll(ctx, q % 2 ? 'tulsi' : 'guru', x, 1100, 0.3, t, { arms: 'namaste', eyes: 'closed' }, q)); }, over: (ctx, W, H_, t) => { label(ctx, 'तेज = चमक ✨', 200, 260, h.V('b05', 'तेज'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'प्रताप = शक्ति ⚡', 520, 260, h.V('b05', 'प्रताप'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'जग बंदन = सब प्रणाम करें 🙏', 360, 800, h.V('b05', 'प्रणाम'), t, '#fff7e2', '#7a2a08', 32); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 240, 980, 0.48, t, { arms: 'bless' }, 4); doll(ctx, 'hanuman', 470, 1000, 0.46, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'सबसे बड़ा = सेवक 🙏', 360, 300, h.V('b06', 'सेवा'), t) }"},
 [BELL('h1', 'शंकर'), BELL('b06', 'सेवा')], ['शंकर', 'हनुमान', 'शिव'], 8, 'अगला भाग: बिद्यावान गुनी अति चातुर', 'बिद्यावान गुनी अति चातुर')

# ---------------- Part 9: chaupai 7 ----------------
CH('409-chaupai-7', 'सबसे बुद्धिमान,\nफिर भी सेवक!', 'हनुमान जी सबसे बुद्धिमान थे, फिर भी हमेशा सेवा को तैयार 🙏',
 'बिद्यावान गुनी अति चातुर।\nराम काज करिबे को आतुर॥', 'जय श्री राम 🚩 लिखिए', SRC(7),
 [('h1', 'हनुमान चालीसा कहती है, हनुमान जी सबसे बुद्धिमान थे। फिर भी वो हमेशा, किसी और का काम करने को बेचैन रहते थे।'),
  ('b01', 'बिद्यावान गुनी अति चातुर।'),
  ('b02', 'बिद्यावान, यानी हर विद्या जानने वाले। गुनी, यानी अच्छे गुणों वाले। और अति चातुर, यानी बहुत चतुर।'),
  ('b03', 'राम काज करिबे को आतुर।'),
  ('b04', 'और फिर भी, वो श्री राम का काम करने के लिए, हमेशा आतुर रहते थे। यानी बेचैन, तैयार।'),
  ('b05', 'सीता माता को ढूँढना हो, समुद्र पार करना हो, या लंका जाना हो, हनुमान जी सबसे पहले आगे आए।'),
  ('b06', 'यानी असली समझदारी, सिर्फ़ जानने में नहीं, काम आने में है।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.58, t, { arms: 'point' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'सबसे बुद्धिमान 🧠', 360, 280, h.V('h1', 'बुद्धिमान'), t); label(ctx, 'फिर भी सेवक? 🤔', 360, 400, h.V('h1', 'बेचैन'), t); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'बिद्यावान गुनी', 'अति चातुर', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); icon2(ctx, 'vidya', 160, 560, 1.0, t, h.V('b02', 'बिद्यावान')); icon2(ctx, 'buddhi', 360, 500, 1.0, t, h.V('b02', 'गुनी')); icon(ctx, 'moksha', 560, 560, 1.0, t, h.V('b02', 'चातुर')); doll(ctx, 'hanuman', 360, 1080, 0.4, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'विद्या 📖', 160, 690, h.V('b02', 'बिद्यावान'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'गुण 🌼', 360, 630, h.V('b02', 'गुनी'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'चतुर 💡', 560, 690, h.V('b02', 'चातुर'), t, '#fff7e2', '#7a2a08', 32); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 240, 980, 0.48, t, { arms: 'bless' }, 4); doll(ctx, 'hanuman', 480, 1000, 0.46, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'राम काज', 'करिबे को आतुर', h.first('b03'), t, 140) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360 + Math.sin(t * 8) * 6, 1000, 0.52, t, { arms: 'wave', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'काज = काम', 200, 280, h.V('b04', 'काम'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'आतुर = बेचैन, तैयार 🏃', 360, 400, h.V('b04', 'आतुर'), t); } }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); ocean(ctx, t, 860); fly(ctx, slideIn(t, h.V('b05', 'समुद्र'), -100, 420), 700, 0.4, t, 0); }, over: (ctx, W, H_, t) => { label(ctx, '🔍 सीता माता की खोज', 360, 250, h.V('b05', 'सीता'), t, '#fff7e2', '#7a2a08', 34); label(ctx, '🌊 समुद्र पार', 360, 360, h.V('b05', 'समुद्र'), t, '#fff7e2', '#7a2a08', 34); label(ctx, '🏝️ लंका', 360, 470, h.V('b05', 'लंका'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'जानना 📖', 360, 280, h.V('b06', 'जानने'), t); label(ctx, '+ काम आना 🤝', 360, 400, h.V('b06', 'काम'), t); } }"},
 [BELL('h1', 'बुद्धिमान'), BELL('b06', 'समझदारी')], ['हनुमान', 'राम', 'आतुर'], 9, 'अगला भाग: प्रभु चरित्र सुनिबे को रसिया', 'प्रभु चरित्र सुनिबे को रसिया')

# ---------------- Part 10: chaupai 8 ----------------
CH('410-chaupai-8', 'हनुमान जी के दिल\nमें कौन रहता है?', 'हनुमान जी के दिल में कौन रहता है? ❤️',
 'प्रभु चरित्र सुनिबे को रसिया।\nराम लखन सीता मन बसिया॥', 'जय सिया राम 🙏 लिखिए', SRC(8, 'Hanuman opening his chest to show Ram and Sita: popular tradition (folk Ramayana tellings)'),
 [('h1', 'हनुमान चालीसा बताती है, हनुमान जी को सबसे ज़्यादा क्या पसंद है। और उनके दिल में कौन रहता है।'),
  ('b01', 'प्रभु चरित्र सुनिबे को रसिया।'),
  ('b02', 'रसिया, यानी जिसे बहुत मज़ा आता हो। हनुमान जी को, श्री राम की कथा सुनना सबसे प्यारा है।'),
  ('b03', 'इसीलिए मान्यता है, जहाँ भी राम कथा होती है, हनुमान जी वहाँ ज़रूर आते हैं।'),
  ('b04', 'राम लखन सीता मन बसिया।'),
  ('b05', 'और उनके मन में, राम जी, लक्ष्मण जी, और सीता माता बसते हैं।'),
  ('b06', 'कथा है, एक बार हनुमान जी ने अपना सीना खोलकर दिखाया था। अंदर, राम और सीता थे।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.58, t, { arms: 'namaste' }, 0); heart(ctx, 360, 640, 0.9 * pop(t, h.V('h1', 'दिल')), t); }, over: (ctx, W, H_, t) => bigQ(ctx, W, H_, t, h.V('h1', 'कौन'), '?') }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste', eyes: 'closed' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'प्रभु चरित्र', 'सुनिबे को रसिया', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'tulsi', 220, 990, 0.46, t, { arms: 'wave' }, 1); doll(ctx, 'hanuman', 480, 1010, 0.46, t, { arms: 'namaste', flip: true, eyes: 'closed' }, 0); notes(ctx, 300, 640, t); }, over: (ctx, W, H_, t) => { label(ctx, 'चरित्र = कथा 📜', 200, 260, h.V('b02', 'कथा'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'रसिया = बहुत प्रेमी 😊', 500, 260, h.V('b02', 'रसिया'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); [140, 260, 460, 580].forEach((x, q) => doll(ctx, q % 2 ? 'guru' : 'tulsi', x, 1100, 0.3, t, { arms: 'namaste', eyes: 'closed' }, q)); fly(ctx, slideIn(t, h.V('b03', 'हनुमान'), 900, 380), 620, 0.36, t, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'मान्यता 🙏', 150, 230, h.first('b03'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'राम कथा = हनुमान जी हाज़िर', 360, 340, h.V('b03', 'हनुमान'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'राम लखन सीता', 'मन बसिया', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'lakshman', 160, 990, 0.42, t, { arms: 'rest' }, 2); doll(ctx, 'ram', 360, 970, 0.46, t, { arms: 'bless' }, 4); doll(ctx, 'sita', 560, 990, 0.42, t, { arms: 'namaste', flip: true }, 5); }, over: (ctx, W, H_, t) => { label(ctx, 'लक्ष्मण जी', 160, 330, h.V('b05', 'लक्ष्मण'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'राम जी', 360, 290, h.V('b05', 'राम'), t, '#fff7e2', '#7a2a08', 32); label(ctx, 'सीता माता', 560, 330, h.V('b05', 'सीता'), t, '#fff7e2', '#7a2a08', 32); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.15, 660), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 1100, 0.66, t, { arms: 'rest' }, 0); const u = pop(t, h.V('b06', 'अंदर')); if (u > 0) { heart(ctx, 360, 860, 1.4 * u, t); doll(ctx, 'ram', 330, 900, 0.1 * u, t, { arms: 'bless' }, 4); doll(ctx, 'sita', 392, 900, 0.1 * u, t, { arms: 'namaste' }, 5); } }, over: (ctx, W, H_, t) => label(ctx, 'कथा ❤️', 150, 230, h.first('b06'), t, '#fff7e2', '#7a2a08', 32) }"},
 [BELL('h1', 'दिल'), BELL('b06', 'सीना')], ['हनुमान', 'राम', 'सीता'], 10, 'अगला भाग: सूक्ष्म रूप धरि सियहिं दिखावा', 'सूक्ष्म रूप धरि सियहिं दिखावा')

# ---------------- Part 11: chaupai 9 ----------------
CH('411-chaupai-9', 'छोटे भी, विशाल भी.\nपर क्यों?', 'हनुमान जी कभी छोटे बने, कभी विशाल. क्यों? 🔥',
 'सूक्ष्म रूप धरि सियहिं दिखावा।\nबिकट रूप धरि लंक जरावा॥', 'जय हनुमान 🔥 लिखिए', SRC(9, 'Valmiki Ramayana, Sundara Kanda: Hanuman meets Sita in the Ashoka grove and sets Lanka on fire'),
 [('h1', 'हनुमान चालीसा में, एक ही चौपाई में, हनुमान जी बहुत छोटे भी बनते हैं, और बहुत विशाल भी। पर क्यों?'),
  ('b01', 'सूक्ष्म रूप धरि सियहिं दिखावा।'),
  ('b02', 'अशोक वाटिका में, हनुमान जी बहुत छोटा रूप लेकर, सीता माता के सामने आए। ताकि वो डरें नहीं।'),
  ('b03', 'बिकट रूप धरि लंक जरावा।'),
  ('b04', 'और रावण के सामने, उन्होंने विशाल रूप लिया, और अपनी जलती पूँछ से पूरी लंका जला दी।'),
  ('b05', 'यानी माँ के सामने, विनम्र। और बुराई के सामने, विकराल।'),
  ('b06', 'सही जगह, सही रूप। यही असली ताक़त है।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const k = 0.4 + 0.25 * Math.sin(t * 1.6); doll(ctx, 'hanuman', 360, 1000, k, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'छोटे 🐜', 200, 280, h.V('h1', 'छोटे'), t); label(ctx, 'विशाल ⛰️', 520, 280, h.V('h1', 'विशाल'), t); bigQ(ctx, W, H_, t, h.V('h1', 'क्यों'), '?'); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 360, 1000, 0.5, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'सूक्ष्म रूप धरि', 'सियहिं दिखावा', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'sita', 250, 990, 0.5, t, { arms: 'rest', eyes: 'closed' }, 5); doll(ctx, 'hanuman', 500, 860, 0.14, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'सूक्ष्म = बहुत छोटा 🐜', 360, 260, h.V('b02', 'छोटा'), t); label(ctx, 'अशोक वाटिका 🌳', 360, 380, h.V('b02', 'अशोक'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); lanka(ctx, t, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'बिकट रूप धरि', 'लंक जरावा', h.first('b03'), t, 140) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); const b = Math.max(0, (t - h.V('b04', 'लंका')) * 0.7); lanka(ctx, t, b); doll(ctx, 'hanuman', 360, 1220, 0.95, t, { arms: 'wave' }, 0); fire(ctx, 160, 820, 0.6, t); }, over: (ctx, W, H_, t) => { label(ctx, 'बिकट = विशाल, विकराल', 360, 250, h.V('b04', 'विशाल'), t); label(ctx, '🔥 जलती पूँछ', 360, 370, h.V('b04', 'पूँछ'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); doll(ctx, 'hanuman', 200, 1060, 0.28, t, { arms: 'namaste' }, 0); doll(ctx, 'hanuman', 500, 1060, 0.62, t, { arms: 'wave', flip: true, eyes: 'wide' }, 7); }, over: (ctx, W, H_, t) => { label(ctx, 'माँ के सामने: विनम्र 🙏', 360, 260, h.V('b05', 'विनम्र'), t); label(ctx, 'बुराई के सामने: विकराल 🔥', 360, 380, h.V('b05', 'विकराल'), t); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'सही जगह, सही रूप ✨', 360, 300, h.V('b06', 'रूप'), t) }"},
 [BELL('h1', 'छोटे'), BELL('b06', 'ताक़त')], ['हनुमान', 'सीता', 'लंका'], 11, 'अगला भाग: भीम रूप धरि असुर सँहारे', 'भीम रूप धरि असुर सँहारे')

# ---------------- Part 12: chaupai 10 ----------------
CH('412-chaupai-10', 'भीम रूप का मतलब\nभीम नहीं!', 'हनुमान चालीसा का भीम रूप, महाभारत का भीम नहीं है! 💥',
 'भीम रूप धरि असुर सँहारे।\nरामचंद्र के काज सँवारे॥', 'जय बजरंगबली 💥 लिखिए', SRC(10),
 [('h1', 'हनुमान चालीसा में भीम रूप लिखा है। पर यहाँ भीम, महाभारत वाले भीम नहीं हैं।'),
  ('b01', 'भीम रूप धरि असुर सँहारे।'),
  ('b02', 'भीम का मतलब है, भयानक, डरावना। यानी हनुमान जी ने भयानक रूप लेकर, असुरों का नाश किया।'),
  ('b03', 'लंका की लड़ाई में, बड़े बड़े राक्षस, उनके सामने टिक नहीं पाए।'),
  ('b04', 'रामचंद्र के काज सँवारे।'),
  ('b05', 'और इस तरह, उन्होंने श्री राम के हर काम को, सँवार दिया। यानी पूरा कर दिया, अच्छे से।'),
  ('b06', 'हनुमान जी ने अपनी ताक़त, कभी अपने लिए नहीं लगाई। हमेशा राम काज के लिए।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'hanuman', 360, 990, 0.58, t, { arms: 'wave' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'भीम रूप = ?', 360, 280, h.V('h1', 'भीम'), t); label(ctx, 'महाभारत वाले भीम ❌', 360, 400, h.V('h1', 'महाभारत'), t); } }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.56, t, { arms: 'wave', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'भीम रूप धरि', 'असुर सँहारे', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); fire(ctx, 160, 900, 0.8, t); fire(ctx, 560, 900, 0.8, t + 1); doll(ctx, 'hanuman', 360, 1150, 0.82, t, { arms: 'wave', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'भीम = भयानक 💥', 360, 260, h.V('b02', 'भयानक'), t); label(ctx, 'सँहारे = नाश किया', 360, 380, h.V('b02', 'नाश'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); const u = Math.max(0, (t - h.V('b03', 'टिक')) * 0.8); [160, 560].forEach((x, q) => { ctx.save(); ctx.translate(x, 0); ctx.rotate(u * (q ? 0.6 : -0.6)); ctx.translate(-x, 0); doll(ctx, 'asura', x, 1000, 0.48, t, { arms: 'wave', eyes: u > 0 ? 'wide' : 'open', flip: !!q }, q + 10); ctx.restore(); }); doll(ctx, 'hanuman', 360, 1000, 0.5, t, { arms: 'point' }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'राक्षस टिक नहीं पाए 💨', 360, 280, h.V('b03', 'टिक'), t) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 240, 980, 0.48, t, { arms: 'bless' }, 4); doll(ctx, 'hanuman', 480, 1000, 0.46, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'रामचंद्र के', 'काज सँवारे', h.first('b04'), t, 140) }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); ['🔍', '🌊', '🔥', '⚔️'].forEach((e, q) => label(ctx, e + ' ✅', 160 + (q % 2) * 400, 520 + Math.floor(q / 2) * 160, h.first('b05') + q * 0.5, t)); doll(ctx, 'hanuman', 360, 1080, 0.38, t, { arms: 'bless' }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'सँवारे = अच्छे से पूरा किया', 360, 280, h.V('b05', 'सँवार'), t, '#fff7e2', '#7a2a08', 34) }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'hanuman', 360, 1000, 0.55, t, { arms: 'namaste' }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'अपने लिए ❌', 360, 280, h.V('b06', 'अपने'), t); label(ctx, 'राम काज के लिए ✅', 360, 400, h.V('b06', 'राम'), t); } }"},
 [BELL('h1', 'भीम'), BELL('b06', 'हमेशा')], ['हनुमान', 'असुर', 'राम'], 12, 'अगला भाग: लाय सजीवन लखन जियाये', 'लाय सजीवन लखन जियाये')

# ---------------- Part 13: chaupai 11 ----------------
CH('413-chaupai-11', 'एक जड़ी बूटी के लिए\nपूरा पहाड़!', 'एक जड़ी बूटी के लिए, पूरा पहाड़ उठा लाए हनुमान जी! ⛰️',
 'लाय सजीवन लखन जियाये।\nश्रीरघुबीर हरषि उर लाये॥', 'जय हनुमान 🙏 लिखिए', SRC(11, 'Valmiki Ramayana, Yuddha Kanda: Hanuman brings the herb mountain to revive Lakshmana'),
 [('h1', 'हनुमान चालीसा की ये चौपाई, उस रात की है, जब लक्ष्मण जी की जान खतरे में थी।'),
  ('b01', 'लाय सजीवन लखन जियाये।'),
  ('b02', 'युद्ध में लक्ष्मण जी बेहोश हो गए। वैद्य ने कहा, सुबह से पहले, संजीवनी बूटी चाहिए।'),
  ('b03', 'हनुमान जी उड़कर पहाड़ पर पहुँचे। पर उन्हें बूटी पहचान में नहीं आई।'),
  ('b04', 'तो उन्होंने क्या किया? पूरा पहाड़ ही उठा लाए।'),
  ('b05', 'संजीवनी से लक्ष्मण जी जाग उठे।'),
  ('b06', 'श्रीरघुबीर हरषि उर लाये। और खुशी से, श्री राम ने हनुमान जी को गले लगा लिया।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.35)'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); doll(ctx, 'ram', 360, 990, 0.52, t, { arms: 'rest', eyes: 'closed' }, 4); }, over: (ctx, W, H_, t) => label(ctx, 'लक्ष्मण जी खतरे में 😟', 360, 300, h.V('h1', 'खतरे'), t) }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); mountain(ctx, 360, 900, 1.2, t); }, over: (ctx, W, H_, t) => verse(ctx, 'लाय सजीवन', 'लखन जियाये', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); ctx.save(); ctx.fillStyle = 'rgba(20,20,60,0.35)'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); ctx.save(); ctx.translate(360, 1000); ctx.rotate(-Math.PI / 2); doll(ctx, 'lakshman', 0, 0, 0.36, t, { arms: 'rest', eyes: 'closed' }, 2); ctx.restore(); doll(ctx, 'guru', 580, 1060, 0.36, t, { arms: 'point', flip: true }, 7); }, over: (ctx, W, H_, t) => { label(ctx, 'बेहोश 😔', 200, 280, h.V('b02', 'बेहोश'), t); label(ctx, '⏰ सुबह से पहले!', 480, 280, h.V('b02', 'सुबह'), t); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'hills'); mountain(ctx, 360, 900, 1.3, t); doll(ctx, 'hanuman', 360, 790, 0.3, t, { arms: 'point', eyes: 'wide' }, 0); }, over: (ctx, W, H_, t) => label(ctx, 'कौन सी बूटी? 🤔', 360, 300, h.V('b03', 'पहचान'), t) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.12), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); const u = Math.min(1, Math.max(0, (t - h.V('b04', 'पहाड़')) * 0.9)); mountain(ctx, 380 - u * 40, 640 - u * 120, 0.9, t, 1.5); fly(ctx, 360, 1060 - u * 100, 0.42, t, 0); }, over: (ctx, W, H_, t) => label(ctx, 'पूरा पहाड़! ⛰️', 360, 260, h.V('b04', 'पहाड़'), t) }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); dustUp(ctx, 360, 900, t, 30, '#c8ff7a'); doll(ctx, 'lakshman', 360, 1000, 0.5, t, { arms: 'wave', eyes: 'wide' }, 2); }, over: (ctx, W, H_, t) => label(ctx, 'लक्ष्मण जी जाग उठे ✨', 360, 280, h.V('b05', 'जाग'), t) }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 300, 990, 0.5, t, { arms: 'namaste' }, 4); doll(ctx, 'hanuman', 430, 1000, 0.48, t, { arms: 'namaste', flip: true }, 0); heart(ctx, 365, 560, 0.7 * pop(t, h.V('b06', 'गले')), t); }, over: (ctx, W, H_, t) => { verse(ctx, 'श्रीरघुबीर हरषि', 'उर लाये', h.first('b06'), t, 120); label(ctx, 'उर लाये = गले लगाया 🤗', 360, 410, h.V('b06', 'गले'), t, '#fff7e2', '#7a2a08', 34); } }"},
 [BELL('h1', 'रात'), BELL('b06', 'गले')], ['संजीवनी', 'हनुमान', 'लक्ष्मण'], 13, 'अगला भाग: रघुपति कीन्ही बहुत बड़ाई', 'रघुपति कीन्ही बहुत बड़ाई')

# ---------------- Part 14: chaupai 12 ----------------
CH('414-chaupai-12', 'राम जी ने हनुमान\nको क्या कहा?', 'श्री राम ने हनुमान जी को, अपने भाई जैसा क्यों कहा? 🤗',
 'रघुपति कीन्ही बहुत बड़ाई।\nतुम मम प्रिय भरतहि सम भाई॥', 'जय श्री राम 🙏 लिखिए', SRC(12),
 [('h1', 'हनुमान चालीसा में, श्री राम खुद हनुमान जी की तारीफ़ करते हैं। और जो कहते हैं, वो सुनकर आँखें भर आती हैं।'),
  ('b01', 'रघुपति कीन्ही बहुत बड़ाई।'),
  ('b02', 'रघुपति, यानी श्री राम। उन्होंने हनुमान जी की बहुत बड़ाई की। यानी बहुत तारीफ़।'),
  ('b03', 'तुम मम प्रिय भरतहि सम भाई।'),
  ('b04', 'राम जी बोले, तुम मुझे उतने ही प्यारे हो, जितना मेरा भाई भरत।'),
  ('b05', 'भरत, जिन्होंने चौदह साल, राम जी की खड़ाऊँ को राजगद्दी पर रखकर, उनका इंतज़ार किया।'),
  ('b06', 'यानी सेवा करने वाला, भगवान का सेवक नहीं रहता। भगवान का भाई बन जाता है।')],
 {'h1': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 240, 980, 0.5, t, { arms: 'bless' }, 4); doll(ctx, 'hanuman', 480, 1000, 0.46, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => bigQ(ctx, W, H_, t, h.V('h1', 'जो'), '?') }",
  'b01': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 360, 1000, 0.56, t, { arms: 'bless' }, 4); }, over: (ctx, W, H_, t) => verse(ctx, 'रघुपति कीन्ही', 'बहुत बड़ाई', h.first('b01'), t, 140) }",
  'b02': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); doll(ctx, 'ram', 240, 980, 0.48, t, { arms: 'wave' }, 4); doll(ctx, 'hanuman', 480, 1000, 0.46, t, { arms: 'namaste', flip: true, eyes: 'closed' }, 0); dustUp(ctx, 480, 900, t, 18); }, over: (ctx, W, H_, t) => { label(ctx, 'रघुपति = श्री राम', 200, 270, h.V('b02', 'रघुपति'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'बड़ाई = तारीफ़ 👏', 500, 270, h.V('b02', 'तारीफ़'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b03': "{ set: 'sky', cam: cam2(1.0, 1.05), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'ram', 300, 990, 0.5, t, { arms: 'namaste' }, 4); doll(ctx, 'hanuman', 430, 1000, 0.48, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => verse(ctx, 'तुम मम प्रिय', 'भरतहि सम भाई', h.first('b03'), t, 140) }",
  'b04': "{ set: 'sky', cam: cam2(1.0, 1.1), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'ram', 300, 990, 0.5, t, { arms: 'namaste' }, 4); doll(ctx, 'hanuman', 430, 1000, 0.48, t, { arms: 'namaste', flip: true }, 0); heart(ctx, 365, 560, 0.8 * pop(t, h.V('b04', 'प्यारे')), t); }, over: (ctx, W, H_, t) => { label(ctx, 'मम = मेरे', 200, 270, h.V('b04', 'मुझे'), t, '#fff7e2', '#7a2a08', 34); label(ctx, 'सम = बराबर', 520, 270, h.V('b04', 'उतने'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b05': "{ set: 'sky', cam: cam2(1.0, 1.06), draw: (ctx, t) => { paperBg(ctx, t, 'temple'); cut(ctx, [[220, 900], [500, 900], [470, 980], [250, 980]], '#e8b830', 6); [-1, 1].forEach((sd) => cut(ctx, blob(360 + sd * 50, 880, 36, 14, sd + 20), '#8a5a2a', 4)); doll(ctx, 'lakshman', 590, 1060, 0.36, t, { arms: 'namaste', flip: true, C: { dhoti: '#f4ecd6', sash: '#e8b830' } }, 8); }, over: (ctx, W, H_, t) => { label(ctx, 'भरत जी', 590, 560, h.V('b05', 'भरत'), t, '#fff7e2', '#7a2a08', 34); label(ctx, '14 साल · खड़ाऊँ 🩴 · राजगद्दी', 360, 300, h.V('b05', 'खड़ाऊँ'), t, '#fff7e2', '#7a2a08', 34); } }",
  'b06': "{ set: 'sky', cam: cam2(1.0, 1.08), draw: (ctx, t) => { paperBg(ctx, t, 'heaven'); doll(ctx, 'ram', 300, 990, 0.5, t, { arms: 'namaste' }, 4); doll(ctx, 'hanuman', 430, 1000, 0.48, t, { arms: 'namaste', flip: true }, 0); }, over: (ctx, W, H_, t) => { label(ctx, 'सेवक 🙏', 360, 260, h.V('b06', 'सेवक'), t); label(ctx, '→ भगवान का भाई 🤗', 360, 380, h.V('b06', 'भाई'), t); } }"},
 [BELL('h1', 'तारीफ़'), BELL('b06', 'भाई')], ['राम', 'हनुमान', 'भरत'], 14, 'अगला भाग: सहस बदन तुम्हरो जस गावैं', 'सहस बदन तुम्हरो जस गावैं')

# quiet effects: the effect beds are loudness-levelled in render_reel.py, so turn them down after that (owner 17 Nov 2026)
import json as _j
for _r in [d for d in os.listdir(os.path.join(HERE, '..', 'reels')) if d[:3].isdigit() and 400 < int(d[:3]) < 500]:
    _p = os.path.join(HERE, '..', 'reels', _r, 'audio.json'); _a = _j.load(open(_p)); _a.update({'sfx_gain': -14, 'fx_gain': -14}); _j.dump(_a, open(_p, 'w'), indent=1, ensure_ascii=False)
