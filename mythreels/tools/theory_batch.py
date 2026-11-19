#!/usr/bin/env python3
"""Lokvara: "अनसुनी कथा" series (shown as untold stories, no theory label; owner 16 Nov), our own invented stories (owner picked 16 Nov 2026). Each is labelled a theory, never
scripture; the known part of each story is sourced, the twist is ours. Respectful, twist ending, made to be shared.
23:00 IST slot (schedule.json reserved). python3 mythreels/tools/theory_batch.py"""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'why_batch.py')).read().split("exec(open(")[0]
src = src.replace("SERIES = 'ऐसा क्यों हुआ?'", "SERIES = 'अनसुनी कथा'").replace("int(id[:3]) - 228", "int(id[:3]) - 300")
src = src.replace("standalone 'why' reel (owner approved 15 Nov 2026)", "invented theory, labelled as a theory (owner picked 16 Nov 2026)")
src = src.replace("assert 100 <= n <= 145", "assert 70 <= n <= 130")
exec(src)
PRE += r"""
  const dog = (ctx, x, y, s, t, col = '#c8a070', glow = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40 * glow; }
    [-35, -15, 25, 45].forEach((lx) => { ctx.fillStyle = col; ctx.fillRect(lx - 7, 10, 14, 50); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(lx - 7, 10, 14, 50); });
    const E2 = (x2, y2, rx, ry, c2, r2 = 0) => { ctx.beginPath(); ctx.ellipse(x2, y2, rx, ry, r2, 0, 7); ctx.fillStyle = c2; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); };
    E2(0, 0, 62, 30, col); E2(62, -38, 30, 26, col); E2(88, -32, 16, 11, col); E2(100, -34, 5, 5, '#1a0a04'); E2(50, -55, 10, 22, '#8a5a30', 0.4); E2(66, -44, 4, 4, '#1a0a04');
    ctx.save(); ctx.translate(-58, -10); ctx.rotate(-0.8 + Math.sin(t * 8) * 0.4); ctx.fillStyle = col; ctx.fillRect(-4, -36, 9, 36); ctx.restore(); ctx.restore(); };
  const roti = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 40, 30, 0, 0, 7); ctx.fillStyle = '#e8c070'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#b8803a'; [[-12, -6], [10, 4], [2, -12]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 4, 0, 7); ctx.fill(); }); ctx.restore(); };
  const book = (ctx, x, y, s, t, txt = '') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30 + Math.sin(t * 3) * 10; ctx.fillStyle = '#8a1f12'; ctx.fillRect(-120, -80, 240, 160); ctx.shadowBlur = 0; ctx.fillStyle = '#f4ecd8'; ctx.fillRect(-108, -70, 104, 140); ctx.fillRect(4, -70, 104, 140); ctx.strokeStyle = '#c8a070'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-98, -50 + i * 20); ctx.lineTo(-14, -50 + i * 20); ctx.stroke(); ctx.beginPath(); ctx.moveTo(14, -50 + i * 20); ctx.lineTo(98, -50 + i * 20); ctx.stroke(); } if (txt) { ctx.fillStyle = '#8a1f12'; ctx.font = '700 24px "Noto Sans Devanagari", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, 56, 60); } ctx.restore(); };
  const clock = (ctx, x, y, r, t, speed = 1) => { ctx.save(); ctx.translate(x, y); ctx.shadowColor = '#ff6a3a'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = '#2a1206'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#f4c03e'; ctx.stroke(); ctx.shadowBlur = 0;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95); ctx.lineWidth = 5; ctx.stroke(); }
    ctx.rotate(t * speed); ctx.strokeStyle = '#ff5a3a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.78); ctx.stroke(); ctx.restore(); };
  const stone = (ctx, x, y, s, t, lit = 1) => { ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + x) * 6); ctx.scale(s, s); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 25 * lit; ctx.beginPath(); ctx.ellipse(0, 0, 70, 34, 0, 0, 7); ctx.fillStyle = '#8a8a90'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#f4c03e'; ctx.font = '40px "Yatra One", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('राम', 0, 2); ctx.restore(); };
  const pot = (ctx, x, y, s, t, lit = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40 * lit; ctx.beginPath(); ctx.moveTo(-70, -30); ctx.quadraticCurveTo(-90, 60, 0, 70); ctx.quadraticCurveTo(90, 60, 70, -30); ctx.closePath(); ctx.fillStyle = '#c48a1c'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.shadowBlur = 0; ctx.beginPath(); ctx.ellipse(0, -30, 72, 16, 0, 0, 7); ctx.fillStyle = '#f4f0e0'; ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-20 + i * 20, -50 - ((t * 30 + i * 15) % 40)); ctx.quadraticCurveTo(-10 + i * 20, -70 - ((t * 30 + i * 15) % 40), -20 + i * 20, -90 - ((t * 30 + i * 15) % 40)); ctx.stroke(); } ctx.restore(); };
  const sea = (ctx, t) => { ctx.save(); ctx.fillStyle = 'rgba(20,70,140,0.55)'; ctx.fillRect(0, 980, 720, 300); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 0; x <= 720; x += 40) ctx.lineTo(x, 1000 + i * 60 + Math.sin(t * 2 + x * 0.02 + i) * 8); ctx.stroke(); } ctx.restore(); };
"""
SH = lambda txt: f"cardOn('{{b}}', 0, '{txt}', {{ y: 300, size: 66 }})"
exec(open(os.path.join(HERE, 'theory_reels.py')).read())
