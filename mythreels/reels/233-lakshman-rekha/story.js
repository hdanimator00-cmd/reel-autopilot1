// 233-lakshman-rekha: shock-hook reel (week to 5 Dec 2026), narrator Anuj, ends on its own reveal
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
  const rekha = (ctx, u) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = '#ffb030'; ctx.shadowColor = '#ff7a1a'; ctx.shadowBlur = 26; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, 1165); ctx.lineTo(60 + 600 * Math.min(1, u), 1165 - 20 * Math.min(1, u)); ctx.stroke(); ctx.restore(); };
  const deer = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glowAt(ctx, 0, -40, 190); const g = Math.sin(t * 7) * 0.25;
    [[-55, g], [-30, -g], [40, -g], [65, g]].forEach(([lx, a]) => { ctx.save(); ctx.translate(lx, 10); ctx.rotate(a); ctx.fillStyle = '#e8a820'; ctx.fillRect(-6, 0, 12, 95); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-6, 0, 12, 95); ctx.restore(); });
    E(ctx, 0, 0, 90, 42, '#f4c03e'); ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(-108, -96); ctx.lineTo(-76, -104); ctx.lineTo(-40, -28); ctx.closePath(); ctx.fillStyle = '#f4c03e'; ctx.fill(); stroke(ctx);
    E(ctx, -104, -110, 30, 22, '#f4c03e', 0.3); E(ctx, -112, -114, 4, 4, '#1a0a04'); [-1, 1].forEach((d) => { ctx.beginPath(); ctx.moveTo(-96 + d * 8, -128); ctx.lineTo(-96 + d * 34, -176); ctx.moveTo(-96 + d * 22, -153); ctx.lineTo(-96 + d * 48, -152); stroke(ctx, 6); });
    [[-30, -8], [5, 10], [35, -12], [55, 12], [-5, -22]].forEach(([a, b]) => E(ctx, a, b, 7, 7, '#fff6c8')); ctx.restore(); };

  return {
    h1: { set: 'forest', cam: CW, draw: (ctx, t) => { rekha(ctx, 1 - clamp((t - V('h1', 'नहीं')) * 2.2)); char(ctx, 'sita', 360, 1130, 0.72, t, { arms: 'namaste', face: wide }); flash(ctx, 0.5 * clamp(1 - (t - V('h1', 'नहीं')) * 3) * (t > V('h1', 'नहीं') ? 1 : 0)); }, shake: V('h1', 'नहीं') },
    b1: { set: 'forest', cam: UP, draw: (ctx, t) => { deer(ctx, 530 + Math.sin(t * 2) * 24, 960, 0.95, t); char(ctx, 'rama', 220, 1130, 0.7, t, { arms: 'draw', hold: 'bow', face: calm }); if (t > V('b1', 'हा')) for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; ctx.strokeStyle = `rgba(255,240,200,${1 - u})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(640, 780, 40 + u * 170, 2.2, 4.1); ctx.stroke(); } }, over: card('b1', 'हा', 'हा लक्ष्मण!', 270, 76) },
    b2: { set: 'forest', setOpt: { hut: 600 }, cam: CW, draw: (ctx, t) => { char(ctx, 'lakshman', 240, 1150, 0.72, t, { arms: 'rest', hold: 'bow', face: sad }); char(ctx, 'sita', 490, 1150, 0.72, t, { flip: true, arms: 'point', face: { eyes: 'sad', mouth: 'open', tears: true } }); } },
    b3: { set: 'forest', setOpt: { hut: 600 }, cam: CW, draw: (ctx, t) => { const u = clamp((t - V('b3', 'चले')) / 2); char(ctx, 'lakshman', 300 - u * 220, 1140, 0.72, t, { arms: 'namaste', face: calm }); char(ctx, 'sita', 530, 1140, 0.68, t, { flip: true, arms: 'rest', face: sad }); glowAt(ctx, 360, 560, 190); }, over: card('b3', 'कोई', 'कोई रेखा नहीं', 330, 80) },
    b4: { set: 'palace', cam: CW, draw: (ctx, t) => { char(ctx, 'mandodari', 165, 1150, 0.7, t, { arms: 'point', face: { eyes: 'angry', mouth: 'open' } }); char(ctx, 'ravana', 515, 1150, 0.6, t, { flip: true, arms: 'hips', face: { eyes: 'wide', mouth: 'frown' } }); }, over: card('b4', 'रामचरितमानस', 'रामचरितमानस, लंका कांड', 330, 54) },
    b5: { set: 'palace', cam: CW, draw: (ctx, t) => { char(ctx, 'mandodari', 360, 1150, 0.82, t, { arms: 'open', face: { eyes: 'angry', mouth: 'open' } }); }, over: cards(card('b5', 'लक्ष्मण', 'रामानुज लघु रेख खचाई', 250, 54), card('b5', 'तुम', 'सोउ नहिं नाघेहु', 360, 54)) },
    b6: { set: 'village', setOpt: { time: 'night', hut: 600 }, cam: CW, draw: (ctx, t) => { ctx.fillStyle = '#7a1a10'; ctx.fillRect(60, 1090, 600, 90); [90, 630].forEach((x) => { ctx.fillStyle = '#c8402a'; ctx.fillRect(x - 30, 560, 60, 540); }); char(ctx, 'lakshman', 250, 1110, 0.66, t, { arms: 'point', hold: 'bow', face: calm }); char(ctx, 'sita', 500, 1110, 0.64, t, { flip: true, arms: 'namaste', face: calm }); rekha(ctx, clamp((t - V('b6', 'रेखा')) * 1.4)); for (let i = 0; i < 6; i++) MYTH.flame(ctx, 110 + i * 100, 1200, 0.55, t + i); }, over: card('b6', 'रामलीलाओं', 'रामलीला से घर घर', 330, 64) },
    end: { set: 'forest', setOpt: { time: 'dusk', hut: 600 }, cam: CW, draw: (ctx, t) => { const w = V('end', 'साधु'); if (t < w) { glowAt(ctx, 360, 800, 300); char(ctx, 'sita', 360, 1140, 0.78, t, { arms: 'namaste', halo: true, face: happy }); } else { char(ctx, 'sita', 220, 1140, 0.72, t, { arms: 'carry', hold: 'pot', face: calm }); char(ctx, 'sage', 520, 1140, 0.72, t, { flip: true, arms: 'bless', hold: 'kamandal', face: { eyes: t > V('end', 'रावण') ? 'angry' : 'calm', mouth: 'calm' } }); } }, over: cards(card('end', 'रावण', 'साधु के वेश में रावण', 260, 52), card('end', 'धर्म', 'अतिथि धर्म', 370, 58)) }
  };
}, {"series": "ऐसा क्यों हुआ?", "hook": "वाल्मीकि रामायण में\nलक्ष्मण रेखा\nहै ही नहीं!", "gold": ["वाल्मीकि", "रेखा", "रावण", "धर्म"], "gentle": true});
