  // ==================== NANI: Ek Chaupai Roz "Nani ki Chalisa" (owner 21 Nov 2026) ====================
  // Nani tells her grandson the katha of one chaupai. Same figures and sets as Lokvara (kit/myth.js), but its own warm temple grade,
  // the full chaupai on top for the whole reel (the line being told glows), and a 43-part progress bar, so it reads as the Chalisa.
  // No spoken-line captions; the hook card, labels and the next-part card stay.
  // NANI(h, cfg): cfg = { cno, part, l1, l2, r1 (beat where line 1 is recited), r2 (line 2), r3 (the lesson) }.
  const NANI = (h, cfg) => {
    const { char, first, spanOf, CAM, cardOn } = h, A = MYTH.armsAt, INK = '#1a0c06', TOTAL = 43;
    const F = (o, e) => Object.assign({}, o, e);
    const NANI_S = { as: 'nani', style: { skin: '#c98a5e', sh: '#a86e46', hair: '#ecebe6', cloth: '#f4efe2', cloth2: '#c8283c', bun: true, tilak: 'dot' } };
    const NATI_S = { as: 'nati', style: { skin: '#d9a070', sh: '#bb8256', hair: '#16121e', cloth: '#3a6ad8', cloth2: '#f4c430', feather: false, curls: true, tilak: 'dot' } };
    const nani = (ctx, x, y, s, t, o = {}) => char(ctx, 'yashoda', x, y, s, t, F(NANI_S, o));
    const nati = (ctx, x, y, s, t, o = {}) => char(ctx, 'balkrishna', x, y, s, t, F(NATI_S, o));
    const diya = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 46, 16, 0, 0, Math.PI); ctx.fillStyle = '#b8582a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); MYTH.flame(ctx, x, y - 6 * s, 0.5 * s, t); };
    const home = (ctx, t) => { diya(ctx, 120, 1150, 1.1, t); diya(ctx, 610, 1160, 1.0, t + 1); };
    const glow = (ctx, x, y, r, a = 0.5) => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(255,214,120,${a})`); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
    const ring = (ctx, x, y, s, t, a = 0) => { const k = Math.min(1, Math.max(0, (t - a) * 3)); if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 6); ctx.scale(s * k, s * k); ctx.rotate(Math.sin(t * 2) * 0.25);
      ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40; ctx.lineWidth = 16; ctx.strokeStyle = MYTH.GOLD; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#d8283c'; ctx.beginPath(); ctx.arc(0, -48, 16, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
    const fires = (ctx, t, k, n = 9) => { for (let i = 0; i < n; i++) { const f = Math.min(1, Math.max(0, k * n - i)); if (f > 0) MYTH.flame(ctx, 60 + ((i * 263) % 600), 760 + ((i * 137) % 260), (1.2 + (i % 3) * 0.5) * f, t + i); } };
    const u = (b, t) => { const [a, e] = spanOf(b); return Math.min(1, Math.max(0, (t - a) / Math.max(0.1, e - a))); };
    // Sheshnag: a fan of serpent hoods
    const shesh = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = -3; i <= 3; i++) { const a = i * 0.32 + Math.sin(t * 1.5 + i) * 0.03; ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, -330, 58, 90, 0, 0, 7); ctx.fillStyle = i % 2 ? '#2f7a6a' : '#3a8e7a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
        ctx.fillStyle = '#f4c03e'; ctx.beginPath(); ctx.arc(0, -350, 12, 0, 7); ctx.fill(); ctx.fillStyle = INK; [-18, 18].forEach((ex) => { ctx.beginPath(); ctx.arc(ex, -390, 6, 0, 7); ctx.fill(); }); ctx.restore(); }
      ctx.beginPath(); ctx.ellipse(0, -40, 120, 260, 0, 0, 7); ctx.fillStyle = '#2f7a6a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); };
    // shot builders
    const cams = { wide: CAM.wide, mid: CAM.mid, push: CAM.push, nani: CAM.close(470), boy: CAM.close(250) };
    const cam = (c) => (typeof c === 'string' ? cams[c] : c) || CAM.mid;
    const HOME = (na = {}, nt = {}, c = 'wide', extra) => ({ set: 'village', setOpt: { time: 'night' }, cam: cam(c), draw: (ctx, t) => { home(ctx, t);
      nati(ctx, 210, 1170 - (nt.jump ? Math.abs(Math.sin(t * 6)) * 30 : 0), 0.78, t, F({ arms: 'namaste', face: { eyes: 'open' } }, nt)); nani(ctx, 500, 1170, 0.78, t, F({ flip: true, arms: 'rest', face: { eyes: 'happy', mouth: 'smile' } }, na)); if (extra) extra(ctx, t); } });
    const SCENE = (set, c, draw, setOpt) => ({ set, setOpt, cam: cam(c), draw });
    const label = (shot, beat, txt, y = 340, size = 54) => { const o = shot.over; shot.over = (ctx, W, H_, t) => { if (o) o(ctx, W, H_, t); cardOn(beat, 0, txt, { y, size })(ctx, W, H_, t); }; return shot; };
    // the Chalisa identity: grade, chaupai strip, progress bar (after the hook card has gone)
    const HE = spanOf(Object.keys(h.RAW)[0])[1] + 0.7;
    const lineOn = (t) => (t >= first(cfg.r3) - 0.1 ? 3 : t >= first(cfg.r2) - 0.1 ? 2 : t >= first(cfg.r1) - 0.1 ? 1 : 0);
    const DEVF = '"Noto Sans Devanagari", sans-serif', YAT = '"Yatra One", "Noto Sans Devanagari", serif';
    const grade = (ctx, W, H_, t) => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, 'rgba(140,20,30,0.6)'); g.addColorStop(0.5, 'rgba(255,140,40,0.35)'); g.addColorStop(1, 'rgba(90,10,20,0.65)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H_); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; const d = ctx.createRadialGradient(360, 1150, 20, 360, 1150, 560); d.addColorStop(0, `rgba(255,170,60,${0.22 + 0.05 * Math.sin(t * 7)})`); d.addColorStop(1, 'rgba(255,170,60,0)'); ctx.fillStyle = d; ctx.fillRect(0, 0, W, H_); ctx.restore(); };
    const strip = (ctx, W, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; const on = lineOn(t);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(250,236,205,0.96)'; ctx.strokeStyle = '#7a1414'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(56, 58, W - 112, 206, 18); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 24px ' + DEVF; ctx.fillStyle = '#7a1414'; ctx.fillText('🚩 श्री हनुमान चालीसा · चौपाई ' + cfg.cno, W / 2, 88);
      [[cfg.l1 + '।', 1, 146], [cfg.l2 + '॥', 2, 214]].forEach(([s, n, y]) => { const hl = on === n || on === 3; let fs = hl ? 46 : 40; ctx.font = fs + 'px ' + YAT; const w = ctx.measureText(s).width; if (w > W - 150) { fs = Math.floor(fs * (W - 150) / w); ctx.font = fs + 'px ' + YAT; }
        if (hl && on !== 3) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 18 + 8 * Math.sin(t * 5); } ctx.fillStyle = hl ? '#b8240f' : 'rgba(90,40,20,0.5)'; ctx.fillText(s, W / 2, y); ctx.shadowBlur = 0; });
      ctx.restore(); };
    const progress = (ctx, W, H_, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x0 = 70, w = W - 140, y = H_ - 96, sw = w / TOTAL;
      ctx.font = '700 26px ' + DEVF; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(40,6,6,0.9)'; ctx.fillStyle = '#ffe7b0'; const lab = 'पूरी हनुमान चालीसा · भाग ' + cfg.part + '/' + TOTAL; ctx.strokeText(lab, W / 2, y - 30); ctx.fillText(lab, W / 2, y - 30);
      for (let i = 0; i < TOTAL; i++) { const cur = i === cfg.part - 1, done = i < cfg.part - 1; ctx.fillStyle = cur ? `rgba(255,${Math.round(210 + 40 * Math.sin(t * 6))},70,1)` : done ? '#f4a020' : 'rgba(255,240,210,0.35)'; ctx.fillRect(x0 + i * sw + 1, y - (cur ? 6 : 0), sw - 2, cur ? 22 : 14); }
      ctx.restore(); };
    const wrap = (S) => { Object.keys(S).forEach((k) => { const o = S[k].over; S[k].over = (ctx, W, H_, t) => { grade(ctx, W, H_, t); if (o) o(ctx, W, H_, t); strip(ctx, W, t); progress(ctx, W, H_, t); }; }); return S; };
    const sound = (k) => { k.play('bell', 0.05, { minor: true }); [cfg.r1, cfg.r2].forEach((b) => k.play('bell', first(b) - 0.1, { minor: true })); k.play('ding', first(cfg.r3), { minor: true }); k.play('bell', first('end'), { minor: true }); };
    return { A, F, INK, nani, nati, home, diya, glow, ring, fires, u, shesh, HOME, SCENE, label, wrap, sound, char, cam };
  };
