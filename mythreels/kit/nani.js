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
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 24px ' + DEVF; ctx.fillStyle = '#7a1414'; ctx.fillText('🚩 श्री हनुमान चालीसा · ' + (cfg.label || ('चौपाई ' + cfg.cno)), W / 2, 88);
      [[cfg.l1 + '।', 1, 146], [cfg.l2 + '॥', 2, 214]].forEach(([s, n, y]) => { const hl = on === n || on === 3; let fs = hl ? 46 : 40; ctx.font = fs + 'px ' + YAT; const w = ctx.measureText(s).width; if (w > W - 150) { fs = Math.floor(fs * (W - 150) / w); ctx.font = fs + 'px ' + YAT; }
        if (hl && on !== 3) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 18 + 8 * Math.sin(t * 5); } ctx.fillStyle = hl ? '#b8240f' : 'rgba(90,40,20,0.5)'; ctx.fillText(s, W / 2, y); ctx.shadowBlur = 0; });
      ctx.restore(); };
    const progress = (ctx, W, H_, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x0 = 70, w = W - 140, y = H_ - 96, sw = w / TOTAL;
      ctx.font = '700 26px ' + DEVF; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(40,6,6,0.9)'; ctx.fillStyle = '#ffe7b0'; const lab = 'पूरी हनुमान चालीसा · भाग ' + cfg.part + '/' + TOTAL; ctx.strokeText(lab, W / 2, y - 30); ctx.fillText(lab, W / 2, y - 30);
      for (let i = 0; i < TOTAL; i++) { const cur = i === cfg.part - 1, done = i < cfg.part - 1; ctx.fillStyle = cur ? `rgba(255,${Math.round(210 + 40 * Math.sin(t * 6))},70,1)` : done ? '#f4a020' : 'rgba(255,240,210,0.35)'; ctx.fillRect(x0 + i * sw + 1, y - (cur ? 6 : 0), sw - 2, cur ? 22 : 14); }
      ctx.restore(); };
    // ---------- V2 (owner pick, Dec 2026), opt-in with cfg.v2 = { m1, m2 } (the Gita Press meaning of line 1 and line 2):
    // the line being chanted grows into a big card with a word-by-word glow and its meaning underneath; between chants a slim strip;
    // a marigold toran on top; N.mandala() for a turning gold halo behind Hanuman.
    const V2 = cfg.v2, WT = h.WORDS, RAWW = h.RAW;
    const span = (b) => { const [a, e] = spanOf(b); return [a - 0.15, e + 1.1]; };
    const toran = (ctx, W, t) => { ctx.save(); const n = 4, sw = W / n;
      for (let s = 0; s < n; s++) for (let i = 0; i <= 14; i++) { const k = i / 14, x = s * sw + k * sw, y = 8 + Math.sin(k * Math.PI) * 46 + Math.sin(t * 1.6 + s) * 2; ctx.fillStyle = i % 2 ? '#ff9a1a' : '#ffc62a'; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(120,40,0,0.6)'; ctx.lineWidth = 2; ctx.stroke(); }
      for (let s = 1; s < n; s++) { const x = s * sw, sw2 = Math.sin(t * 2 + s) * 4; for (let j = 0; j < 4; j++) { ctx.fillStyle = j % 2 ? '#ffc62a' : '#ff8a10'; ctx.beginPath(); ctx.arc(x + sw2 * j / 3, 16 + j * 20, 10, 0, 7); ctx.fill(); } ctx.fillStyle = '#2f8a3a'; ctx.beginPath(); ctx.ellipse(x + sw2, 104, 8, 16, 0, 0, 7); ctx.fill(); }
      ctx.restore(); };
    const mandala = (ctx, x, y, r, t) => { ctx.save(); ctx.translate(x, y); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.25); g.addColorStop(0, 'rgba(255,220,130,0.75)'); g.addColorStop(0.55, 'rgba(255,160,40,0.32)'); g.addColorStop(1, 'rgba(255,120,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, 7); ctx.fill();
      ctx.rotate(t * 0.18); ctx.strokeStyle = 'rgba(255,214,110,0.9)'; ctx.lineWidth = 4;
      [1, 0.82, 0.62].forEach((f) => { ctx.beginPath(); ctx.arc(0, 0, r * f, 0, 7); ctx.stroke(); });
      for (let i = 0; i < 24; i++) { ctx.save(); ctx.rotate(i * Math.PI / 12); ctx.beginPath(); ctx.moveTo(0, -r * 0.62); ctx.quadraticCurveTo(r * 0.09, -r * 0.72, 0, -r * 0.82); ctx.quadraticCurveTo(-r * 0.09, -r * 0.72, 0, -r * 0.62); ctx.fillStyle = 'rgba(255,190,70,0.55)'; ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,240,190,0.95)'; ctx.beginPath(); ctx.arc(0, -r * 0.91, 5, 0, 7); ctx.fill(); ctx.restore(); }
      ctx.rotate(-t * 0.4); for (let i = 0; i < 36; i++) { ctx.save(); ctx.rotate(i * Math.PI / 18); ctx.fillStyle = 'rgba(255,230,160,0.8)'; ctx.fillRect(-2, -r * 1.1, 4, r * 0.12); ctx.restore(); }
      ctx.restore(); };
    const wrapText = (ctx, words, maxW) => { const sp = ctx.measureText(' ').width, lines = []; let ln = [], lw = 0; words.forEach((w, i) => { const ww = ctx.measureText(w).width; if (ln.length && lw + sp + ww > maxW) { lines.push([ln, lw]); ln = []; lw = 0; } lw += (ln.length ? sp : 0) + ww; ln.push([w, i]); }); lines.push([ln, lw]); return { lines, sp }; };
    const chantCard = (ctx, W, t, beat, m, n) => { const [a, e] = span(beat), k = Math.min(1, (t - a) / 0.3, (e - t) / 0.3); if (k <= 0) return false;
      const ws = RAWW[beat], tm = WT[beat], s = 0.9 + 0.1 * k; ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 300); ctx.scale(s, s); ctx.translate(-W / 2, -300);
      ctx.font = '66px ' + YAT; const fw = ctx.measureText(ws.join(' ')).width, FS = Math.max(50, Math.min(66, Math.floor(66 * (W - 150) / fw))); ctx.font = FS + 'px ' + YAT; const L = wrapText(ctx, ws, W - 150); ctx.font = '600 33px ' + DEVF; const M = wrapText(ctx, ('अर्थ: ' + m).split(/\s+/), W - 170);
      const hgt = 74 + L.lines.length * 80 + 22 + M.lines.length * 46 + 30, y0 = 150;
      const bg = ctx.createLinearGradient(0, y0, 0, y0 + hgt); bg.addColorStop(0, 'rgba(120,14,10,0.94)'); bg.addColorStop(1, 'rgba(60,6,4,0.94)'); ctx.fillStyle = bg; ctx.strokeStyle = MYTH.GOLD; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(44, y0, W - 88, hgt, 26); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(244,192,62,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(56, y0 + 12, W - 112, hgt - 24, 18); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 25px ' + DEVF; ctx.fillStyle = '#ffd98a'; ctx.fillText('🚩 ' + (cfg.label || ('चौपाई ' + cfg.cno)) + ' · पंक्ति ' + n, W / 2, y0 + 40);
      ctx.textAlign = 'left'; ctx.font = FS + 'px ' + YAT; L.lines.forEach(([ln, lw], li) => { let x = W / 2 - lw / 2; const y = y0 + 106 + li * 80; ln.forEach(([w, i]) => { const on = tm[i] && t >= tm[i].t - 0.05, now = tm[i] && t >= tm[i].t - 0.05 && t <= tm[i].e + 0.1;
        ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(30,4,2,0.9)'; ctx.strokeText(w, x, y); if (now) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 26; } ctx.fillStyle = on ? '#ffd23f' : 'rgba(255,240,215,0.42)'; ctx.fillText(w, x, y); ctx.shadowBlur = 0; x += ctx.measureText(w).width + L.sp; }); });
      ctx.font = '600 33px ' + DEVF; const ma = Math.min(1, Math.max(0, (t - (tm[tm.length - 1] ? tm[tm.length - 1].e : a) + 0.4) / 0.35)); ctx.globalAlpha = k * (0.25 + 0.75 * ma);
      M.lines.forEach(([ln, lw], li) => { const y = y0 + 106 + L.lines.length * 80 - 4 + li * 46; ctx.textAlign = 'center'; ctx.fillStyle = '#fff3d6'; ctx.fillText(ln.map(([w]) => w).join(' '), W / 2, y); });
      ctx.restore(); return true; };
    const slim = (ctx, W, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; const on = lineOn(t); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(40,6,4,0.78)'; ctx.strokeStyle = 'rgba(244,192,62,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(70, 120, W - 140, 104, 16); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; [[cfg.l1 + '।', 1, 152], [cfg.l2 + '॥', 2, 196]].forEach(([s, n, y]) => { const hl = on === n || on === 3; let fs = 34; ctx.font = fs + 'px ' + YAT; const w = ctx.measureText(s).width; if (w > W - 180) { fs = Math.floor(fs * (W - 180) / w); ctx.font = fs + 'px ' + YAT; } ctx.fillStyle = hl ? '#ffd23f' : 'rgba(255,236,205,0.6)'; ctx.fillText(s, W / 2, y); }); ctx.restore(); };
    const top2 = (ctx, W, t) => { toran(ctx, W, t); if (!chantCard(ctx, W, t, cfg.r1, V2.m1, 1) && !chantCard(ctx, W, t, cfg.r2, V2.m2, 2)) slim(ctx, W, t); };
    const wrap = (S) => { Object.keys(S).forEach((k) => { const o = S[k].over; S[k].over = (ctx, W, H_, t) => { grade(ctx, W, H_, t); if (o) o(ctx, W, H_, t); if (V2) top2(ctx, W, t); else strip(ctx, W, t); progress(ctx, W, H_, t); }; }); return S; };
    const sound = (k) => { k.play('bell', 0.05, { minor: true }); [cfg.r1, cfg.r2].forEach((b) => k.play('bell', first(b) - 0.1, { minor: true })); k.play('ding', first(cfg.r3), { minor: true }); k.play('bell', first('end'), { minor: true }); };
    return { A, F, INK, nani, nati, home, diya, glow, ring, fires, u, shesh, HOME, SCENE, label, wrap, sound, char, cam, mandala };
  };
