// 237-dhritarashtra-andhe: shock-hook reel (week to 5 Dec 2026), narrator Anuj, ends on its own reveal
KATHA((h) => {
  const { V, at, char, CAM } = h;
  const INK = '#2a1206';
  const stroke = (ctx, w = 4) => { ctx.strokeStyle = INK; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); };
  const E = (ctx, x, y, rx, ry, col, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); stroke(ctx); };
  const swan = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 5); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-120, 80, 30, 70); ctx.quadraticCurveTo(140, 60, 150, -20); ctx.quadraticCurveTo(60, 10, -150, 0); ctx.fillStyle = '#fbf8f0'; ctx.fill(); stroke(ctx);
    ctx.beginPath(); ctx.moveTo(-60, 10); ctx.quadraticCurveTo(10, -50, 90, 20); stroke(ctx, 3);
    ctx.beginPath(); ctx.moveTo(-130, 10); ctx.bezierCurveTo(-200, -60, -110, -150, -150, -200); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 26; ctx.strokeStyle = '#fbf8f0'; ctx.stroke();
    E(ctx, -150, -205, 26, 22, '#fbf8f0'); ctx.beginPath(); ctx.moveTo(-172, -210); ctx.lineTo(-215, -198); ctx.lineTo(-170, -194); ctx.closePath(); ctx.fillStyle = '#f08a20'; ctx.fill(); stroke(ctx, 3);
    E(ctx, -150, -212, 4, 4, '#1a0a04'); ctx.strokeStyle = 'rgba(80,140,200,0.7)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, 75 + i * 14, 170 + i * 30 + Math.sin(t * 2 + i) * 8, 10, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore(); };
  const palki = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7a3a14'; ctx.fillRect(-240, -10, 480, 16); ctx.fillStyle = '#c8402a'; ctx.fillRect(-110, -150, 220, 140); ctx.strokeStyle = '#e2a83a'; ctx.lineWidth = 6; ctx.strokeRect(-110, -150, 220, 140);
    ctx.beginPath(); ctx.moveTo(-130, -150); ctx.quadraticCurveTo(0, -230, 130, -150); ctx.closePath(); ctx.fillStyle = '#e2a83a'; ctx.fill(); stroke(ctx); ctx.restore(); };
  const temple = (ctx, x, y, s, col = '#e8d8b8') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.fillRect(-120, -160, 240, 160); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-120, -160, 240, 160);
    ctx.beginPath(); ctx.moveTo(-100, -160); ctx.quadraticCurveTo(-80, -360, 0, -420); ctx.quadraticCurveTo(80, -360, 100, -160); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); stroke(ctx, 5);
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 6, -160 - i * 45); ctx.lineTo(100 - i * 6, -160 - i * 45); stroke(ctx, 3); }
    ctx.fillStyle = '#5a2a10'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-40, -90); ctx.quadraticCurveTo(0, -130, 40, -90); ctx.lineTo(40, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -480); stroke(ctx, 4); ctx.beginPath(); ctx.moveTo(0, -480); ctx.lineTo(50, -465); ctx.lineTo(0, -450); ctx.fillStyle = '#e8601a'; ctx.fill(); ctx.restore(); };
  const linga = (ctx, x, y, s, col = '#3a3a44', glow = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40 * glow; }
    ctx.beginPath(); ctx.ellipse(0, 0, 120, 26, 0, 0, Math.PI * 2); ctx.fillStyle = '#5a5a64'; ctx.fill(); stroke(ctx); ctx.beginPath(); ctx.moveTo(-55, 0); ctx.lineTo(-55, -120); ctx.quadraticCurveTo(0, -190, 55, -120); ctx.lineTo(55, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); stroke(ctx);
    ctx.strokeStyle = '#f4f0e8'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-40, -80 - i * 14); ctx.lineTo(40, -80 - i * 14); ctx.stroke(); } ctx.restore(); };
  const cave = (ctx, k = 1) => { ctx.save(); ctx.fillStyle = `rgba(10,4,2,${0.55 * k})`; ctx.fillRect(0, 0, 720, 1280); const g = ctx.createRadialGradient(360, 900, 60, 360, 900, 520); g.addColorStop(0, 'rgba(255,190,110,0.35)'); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };
  const glowAt = (ctx, x, y, r, col = 'rgba(255,214,120,0.55)') => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  const F = (a, b) => Object.assign({}, a, b);
  const CW = [[360, 700, 1.0], [360, 692, 1.07]], UP = [[360, 810, 1.0], [360, 800, 1.05]];
  const calm = { eyes: 'calm', mouth: 'calm' }, sad = { eyes: 'sad', mouth: 'frown' }, happy = { eyes: 'happy', mouth: 'smile' }, wide = { eyes: 'wide', mouth: 'o' }, angry = { eyes: 'angry', mouth: 'shout' };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const flash = (ctx, a) => { if (a > 0) { ctx.fillStyle = `rgba(255,236,190,${a})`; ctx.fillRect(-200, -200, 1120, 1680); } };
  const coin = (ctx, x, y, r) => { E(ctx, x, y, r, r * 0.55, '#ffd23f'); E(ctx, x, y, r * 0.55, r * 0.3, '#e8a81c'); };
  const coins = (ctx, x, y, n, w = 70) => { let k = 0; for (let row = 0; k < n; row++) { const m = Math.max(2, 7 - row); for (let i = 0; i < m && k < n; i++, k++) coin(ctx, x + (i - (m - 1) / 2) * w * 0.82, y - row * 30, w * 0.5); } };
  const coinRain = (ctx, x, t, n = 14, spread = 420, y0 = 500, y1 = 1120) => { for (let i = 0; i < n; i++) { const u = (t * 0.55 + i * 0.137) % 1; coin(ctx, x + ((i * 97) % spread) - spread / 2, y0 + (y1 - y0) * u, 22); } };
  const label = (ctx, txt, x, y, size = 38) => { ctx.save(); ctx.font = `700 ${size}px "Noto Sans Devanagari", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(txt).width / 2 + 18; ctx.fillStyle = 'rgba(50,10,6,0.92)'; ctx.strokeStyle = '#f4c03e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - w, y - size * 0.8, w * 2, size * 1.6, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff0a8'; ctx.fillText(txt, x, y + 3); ctx.restore(); };
  const card = (beat, word, txt, y = 330, size = 64, n = 1) => (ctx, W, H_, t) => { const a = V(beat, word, n); MYTH.card(ctx, W, H_, t, a, txt, { y, size }); };
  const cards = (...list) => (ctx, W, H_, t) => list.forEach((f) => f(ctx, W, H_, t));
  const lamp = (ctx, x, y, t, a) => { E(ctx, x, y, 34, 14, '#a8541c'); if (a > 0) MYTH.flame(ctx, x, y - 8, 0.5 * a, t); };
  const family = (ctx, t, a) => { swan(ctx, 400, 730, 1.0, t); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 14; i++) swan(ctx, 90 + (i % 5) * 135 + (Math.floor(i / 5) % 2) * 50, 820 + Math.floor(i / 5) * 55, 0.22, t + i); ctx.restore(); };
  const scales = (ctx, x, y, t, k) => { const a = -0.22 + 0.44 * k; ctx.save(); ctx.translate(x, y - 40); ctx.strokeStyle = '#8a5a10'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-115, 0); ctx.lineTo(115, 0); ctx.stroke(); ctx.restore(); [[-1, 'पुण्य', '#2a8a4a'], [1, 'पाप', '#8a1f12']].forEach(([d, txt, c]) => { const px = x + d * 115 * Math.cos(a), py = y - 40 + d * 115 * Math.sin(a); ctx.strokeStyle = '#8a5a10'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + 70); ctx.stroke(); E(ctx, px, py + 92, 74, 28, c); label(ctx, txt, px, py + 92, 32); }); };
  const wheel = (ctx, x, y, r, t) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.8); ctx.strokeStyle = '#f4c03e'; ctx.lineWidth = 14; ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30; [r, r * 0.25].forEach((q) => { ctx.beginPath(); ctx.arc(0, 0, q, 0, 7); ctx.stroke(); }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); } ctx.restore(); };

  return {
    h1: { set: 'palace', setOpt: { time: 'night' }, cam: CW, draw: (ctx, t) => { MYTH.dark(ctx, 720, 1280, 0.35); for (let i = 0; i < 7; i++) lamp(ctx, 70 + i * 97, 1180, t + i, 1 - clamp((t - V('h1', 'खोए') - i * 0.12) * 2)); char(ctx, 'dhritarashtra', 360, 1130, 0.76, t, { arms: 'open', face: { eyes: 'closed', mouth: 'frown', tears: true } }); } },
    b1: { set: 'palace', cam: CW, draw: (ctx, t) => { char(ctx, 'dhritarashtra', 215, 1150, 0.72, t, { arms: 'namaste', face: { eyes: 'closed', mouth: 'open' } }); char(ctx, 'krishna', 515, 1150, 0.72, t, { flip: true, arms: 'rest', halo: true, face: calm }); }, over: card('b1', 'लोककथा', 'एक लोककथा', 330, 66) },
    b2: { set: 'palace', setOpt: { throne: 360 }, cam: CW, draw: (ctx, t) => { if (t < V('b2', 'तब')) { MYTH.aura(ctx, 360, 820, 300, t); char(ctx, 'krishna', 360, 1150, 0.82, t, { arms: 'bless', halo: true, face: calm }); } else { ctx.save(); ctx.filter = 'sepia(0.7)'; char(ctx, 'jarasandha', 360, 1130, 0.76, t, { as: 'raja', arms: 'hips', face: { eyes: 'angry', mouth: 'grin' } }); ctx.restore(); } }, over: card('b2', 'तब', 'पिछला जन्म', 330, 76) },
    b3: { set: 'river', cam: UP, draw: (ctx, t) => { family(ctx, t, 1); }, over: card('b3', 'सौ', 'हंस और 100 बच्चे', 330, 62) },
    b4: { set: 'river', setOpt: { night: true }, cam: UP, shake: V('b4', 'आँखें'), draw: (ctx, t) => { const u = clamp((t - V('b4', 'बच्चे') + 0.4) / 1.6); family(ctx, t, 1 - u); MYTH.dark(ctx, 720, 1280, 0.25 + 0.35 * clamp((t - V('b4', 'आँखें')) * 2)); for (let i = 0; i < 12; i++) { const k = clamp(u * 1.4 - i * 0.03); if (k > 0 && k < 1) E(ctx, 120 + (i * 53) % 480, 1050 - k * 420, 9 * (1 - k) + 3, 9 * (1 - k) + 3, '#fff6d0'); } } },
    b5: { set: 'palace', cam: CW, draw: (ctx, t) => { char(ctx, 'dhritarashtra', 360, 1140, 0.8, t, { arms: 'open', face: { eyes: 'closed', mouth: 'open' } }); }, over: card('b5', 'बाद', 'इतने जन्म बाद क्यों?', 330, 56) },
    b6: { set: 'heaven', cam: CW, draw: (ctx, t) => { char(ctx, 'krishna', 205, 1150, 0.66, t, { arms: 'bless', halo: true, face: calm }); scales(ctx, 440, 720, t, clamp((t - V('b6', 'पाप')) * 1.5)); }, over: cards(card('b6', 'पुण्य', 'पहले पुण्य', 230, 52), card('b6', 'पाप', 'फिर पाप का फल', 330, 46)) },
    end: { set: 'palace', setOpt: { time: 'night' }, cam: CW, draw: (ctx, t) => { if (t < V('end', 'कर्म')) { char(ctx, 'dhritarashtra', 360, 1150, 0.76, t, { arms: 'cover', face: { eyes: 'closed', mouth: 'frown', tears: true } }); swan(ctx, 600, 1120, 0.42, t); } else { MYTH.aura(ctx, 360, 850, 300, t); wheel(ctx, 360, 850, 200, t); } }, over: cards(card('end', 'अंधे', 'आँखों का दंड', 260, 56), card('end', 'कर्म', 'कर्म कभी नहीं भूलता', 370, 48)) }
  };
}, {"series": "ऐसा क्यों हुआ?", "hook": "सौ बेटे\nक्यों खोए?\nपिछले जन्म का पाप!", "gold": ["धृतराष्ट्र", "पाप", "हंस", "पुण्य", "कर्म"], "gentle": true});
