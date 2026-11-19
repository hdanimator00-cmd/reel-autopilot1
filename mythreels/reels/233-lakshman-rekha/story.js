// 233-lakshman-rekha: standalone 'why' reel (owner approved 15 Nov 2026), narrator Anuj, no part teaser
KATHA((h) => {
  const { V, at, char, CAM, cardOn } = h;
  const INK = '#2a1206';
  const VB = { as: 'vibhishana', style: { skin: '#8a5a40', cloth: '#2a5aaa', cloth2: '#f4c430', hair: '#1a0a04' } };
  const YU = { as: 'yudhishthira', style: { cloth: '#f4f0e8', cloth2: '#3a6ad8' } };
  const SK = { as: 'shakuni', style: { skin: '#d8a070', cloth: '#3a2a4a', cloth2: '#8a1f12', hair: '#3a2a1a' } };
  const GA = { as: 'gandhari', style: { cloth: '#f4f0e8', cloth2: '#e2a83a' } };
  const VY = { as: 'vyasa', style: { skin: '#5a3a2a', cloth: '#e86a1a', cloth2: '#f4c430', hair: '#c8c8c8' } };
  const AM = { as: 'ambika', style: { cloth: '#d8203a', cloth2: '#ffd23f' } };
  const F = (o, extra) => Object.assign({}, o, extra);
  const glowAt = (ctx, x, y, r, col = 'rgba(255,214,120,0.55)') => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  const arrowFly = (ctx, x0, y0, x1, y1, u) => { if (u <= 0 || u >= 1) return; const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = '#f4c03e'; ctx.lineWidth = 6; ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(0, 0); ctx.stroke(); ctx.fillStyle = '#fff0a8'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-8, -9); ctx.lineTo(-8, 9); ctx.fill(); ctx.restore(); };
  const dice = (ctx, x, y, s, t, n) => { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3 + x) * 0.3); ctx.scale(s, s); ctx.fillStyle = '#f4ecd8'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-40, -40, 80, 80, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a1f12';
    const P = { 1: [[0, 0]], 2: [[-18, -18], [18, 18]], 3: [[-18, -18], [0, 0], [18, 18]], 4: [[-18, -18], [18, -18], [-18, 18], [18, 18]], 5: [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]], 6: [[-18, -20], [18, -20], [-18, 0], [18, 0], [-18, 20], [18, 20]] };
    (P[n] || P[6]).forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.fill(); }); ctx.restore(); };
  const board = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7a3a14'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-260, -40, 520, 80); ctx.strokeRect(-260, -40, 520, 80);
    ctx.fillStyle = '#c8402a'; ctx.fillRect(-60, -38, 120, 76); ctx.fillStyle = '#f4c43e'; for (let i = -3; i <= 3; i++) { ctx.fillRect(i * 34 - 6, -34, 12, 12); ctx.fillRect(i * 34 - 6, 22, 12, 12); } ctx.restore(); };
  const sword = (ctx, x, y, a, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 16; ctx.fillStyle = '#e8eef4'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-8, -230); ctx.lineTo(0, -260); ctx.lineTo(8, -230); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#c48a1c'; ctx.fillRect(-36, -4, 72, 14); ctx.fillRect(-7, 8, 14, 50); ctx.restore(); };
  const rekha = (ctx, u) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = '#ffb030'; ctx.shadowColor = '#ff7a1a'; ctx.shadowBlur = 26; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(60, 1120); ctx.lineTo(60 + 600 * Math.min(1, u), 1120 - 30 * Math.min(1, u)); ctx.stroke(); ctx.restore(); };
  const tailFire = (ctx, x, y, t, n = 5) => { for (let i = 0; i < n; i++) MYTH.flame(ctx, x + i * 46, y - Math.sin(i * 0.9) * 40, 0.7 + (i % 2) * 0.25, t + i); };
  const bigQ = (ctx, W, H_, t, a, txt = '?') => { const u = Math.min(1, Math.max(0, (t - a) * 3)); if (u <= 0) return; ctx.save(); ctx.globalAlpha = u; ctx.font = '220px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#4a0a06'; ctx.lineWidth = 12; ctx.strokeText(txt, W / 2, 520); ctx.fillText(txt, W / 2, 520); ctx.restore(); };

  return {
    h1: { set: 'forest', cam: CAM.wide, draw: (ctx, t) => { rekha(ctx, 1); char(ctx, 'sita', 360, 1150, 0.8, t, { arms: 'namaste', face: { eyes: 'wide', mouth: 'o' } }); } },
    b1: { set: 'forest', cam: CAM.wide, draw: (ctx, t) => { char(ctx, 'rama', 300, 1170, 0.72, t, { arms: 'draw', hold: 'bow', face: { eyes: 'calm', mouth: 'calm' } }); ctx.save(); ctx.translate(560 - ((t * 60) % 80), 1100); ctx.fillStyle = '#f4c03e'; ctx.strokeStyle = '#2a1206'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 70, 34, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-70, -50, 24, 20, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } },
    b2: { set: 'forest', cam: CAM.mid, draw: (ctx, t) => { rekha(ctx, (t - h.V('b2', 'रेखा')) * 1.2); char(ctx, 'lakshman', 360, 1170, 0.82, t, { arms: 'point', hold: 'bow', face: { eyes: 'calm', mouth: 'calm' } }); } },
    b3: { set: 'forest', cam: CAM.wide, draw: (ctx, t) => { char(ctx, 'lakshman', 230, 1170, 0.72, t, { arms: 'namaste', face: { eyes: 'calm', mouth: 'calm' } }); char(ctx, 'sita', 500, 1170, 0.72, t, { arms: 'rest', flip: true, face: { eyes: 'sad', mouth: 'calm' } }); }, over: (ctx, W, H_, t) => cardOn('b3', 'कोई', 'वाल्मीकि: कोई रेखा नहीं', { y: 300, size: 64 })(ctx, W, H_, t) },
    b4: { set: 'palace', cam: CAM.wide, draw: (ctx, t) => { char(ctx, 'mandodari', 220, 1170, 0.72, t, { arms: 'point', face: { eyes: 'angry', mouth: 'open' } }); char(ctx, 'ravana', 510, 1170, 0.72, t, { arms: 'hips', flip: true, face: { eyes: 'wide', mouth: 'frown' } }); }, over: (ctx, W, H_, t) => cardOn('b4', 'मंदोदरी', 'मंदोदरी का ताना', { y: 300, size: 76 })(ctx, W, H_, t) },
    b5: { set: 'village', setOpt: { time: 'night' }, cam: CAM.wide, draw: (ctx, t) => { for (let i = 0; i < 5; i++) MYTH.flame(ctx, 90 + i * 135, 1180, 0.9, t + i); char(ctx, 'lakshman', 360, 1150, 0.7, t, { arms: 'point', face: { eyes: 'calm', mouth: 'calm' } }); rekha(ctx, 1); }, over: (ctx, W, H_, t) => cardOn('b5', 'रामलीलाओं', 'रामलीला से घर घर', { y: 300, size: 72 })(ctx, W, H_, t) },
    end: { set: 'forest', setOpt: { time: 'dusk' }, cam: CAM.push, draw: (ctx, t) => { rekha(ctx, 1 - Math.max(0, (t - h.first('end')) * 0.3)); char(ctx, 'sita', 360, 1150, 0.8, t, { arms: 'namaste', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); } },
    cta: { set: 'sky', setOpt: { time: 'dusk' }, cam: CAM.wide, draw: (ctx, t) => { MYTH.aura(ctx, 360, 800, 260, t); char(ctx, 'sita', 360, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); } }
  };
}, { series: 'ऐसा क्यों हुआ?', hook: "लक्ष्मण रेखा वाल्मीकि\nरामायण में है ही नहीं!", gold: ["रेखा", "वाल्मीकि"] });
