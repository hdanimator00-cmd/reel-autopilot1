#!/usr/bin/env python3
"""Toy channel: the true stories for the week to 5 Dec 2026 (out/week_topics_5dec.md), shock hook in the first line,
20-40 s, twist ending, share line. Same cinestory3d builder as new7.py. python tools/toy_batch/new5.py"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, 'new10.py'), encoding='utf-8').read()
g = {'__file__': os.path.join(HERE, 'new10.py')}
exec(SRC.split("# ---------------------------------------------------------------- 1-3")[0], g)   # imports, ROOT, REELS, write()
exec('GEN = ' + SRC.split('GEN = ', 1)[1].split("story('228", 1)[0], g)
_story = g['story']
def story(id, *a, **kw):  # pass ids on the command line to rewrite only those reels
    if not sys.argv[1:] or id in sys.argv[1:]: _story(id, *a, **kw)
g['X'] = g['X'] + r"""
  const mat = (c, r = 0.6, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const glow = (c, i = 1.6) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i });
  const mesh = (pl, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pl.add(o); return o; };
  const box = (pl, w, h, d, c, x, y, z) => mesh(pl, new T.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c, x, y, z);
  const cyl = (pl, r1, r2, h, c, x, y, z, n = 24) => mesh(pl, new T.CylinderGeometry(r1, r2, h, n), typeof c === 'string' ? mat(c) : c, x, y, z);
  const ball = (pl, r, c, x, y, z) => mesh(pl, new T.SphereGeometry(r, 24, 18), typeof c === 'string' ? mat(c) : c, x, y, z);
  const grp = (pl, x = 0, y = 0, z = 0) => { const o = new T.Group(); o.position.set(x, y, z); pl.add(o); return o; };
  const sign = (pl, txt, w, h, bg, col, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: k.tex(512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; let s = H * 0.6; c.font = '900 ' + s + 'px sans-serif'; const tw = c.measureText(txt).width; if (tw > W * 0.92) c.font = '900 ' + (s * W * 0.92 / tw) + 'px sans-serif'; c.fillText(txt, W / 2, H / 2); }) })); m.position.set(x, y, z); pl.add(m); return m; };
  const flash = (ctx, u, col = '#fffbe8') => { if (u <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, u); ctx.fillStyle = col; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };
  const c1 = (ctx, txt, bg = '#1a1d22', size = 36) => k.card(ctx, txt, { y: 210, bg, size });
  const c2 = (ctx, txt, bg = '#c8202a', size = 34) => k.card(ctx, txt, { y: 305, bg, size });
  const send = (ctx, a, b) => { k.big(ctx, 'SEND THIS TO', { y: 240, size: 56 }); k.big(ctx, a, { y: 325, size: 46, col: '#ffd23f' }); if (b) k.big(ctx, b, { y: 390, size: 46, col: '#ffd23f' }); };
  const clamp = (u) => Math.max(0, Math.min(1, u));
"""
TAGS = ['truestory', 'didyouknow', 'history', 'weird', '3danimation', 'facts', 'mindblown']

# ------------------------------------------------------------------ 242 Great Molasses Flood
story('242-molasses-flood', 'A wave of syrup killed 21 people 🍯😳', "Boston, 1919. A giant tank of molasses burst, and the wave moved faster than people could run.\nSend this to someone with a sweet tooth 🍯",
 'Could you outrun it? 👇', TAGS + ['boston', 'molasses', 'disaster'],
 ['Wikipedia, "Great Molasses Flood" (15 January 1919, North End, Boston; about 2.3 million US gallons; wave up to 25 ft at about 35 mph; 21 dead, about 150 injured; company blamed anarchist bombers; court auditor found United States Industrial Alcohol liable, about $628,000 paid in settlements; the leaking tank had been painted brown)',
  'Stephen Puleo, "Dark Tide" (2003)'],
 'truestory', [
  ('hook', 'In nineteen nineteen, a wave of syrup killed twenty one people in Boston.', 'In 1919 a wave of syrup killed 21 people in Boston.'),
  ('tank', 'A giant steel tank was holding over two million gallons of molasses.', 'A giant steel tank was holding over 2 million gallons of molasses.'),
  ('burst', 'Just after lunch on January fifteenth, it exploded.', 'Just after lunch on January 15th, it exploded.'),
  ('wave', 'A wave as tall as a two storey house rushed down the street, at thirty five miles an hour.', 'A wave as tall as a 2 storey house rushed down the street, at 35 miles an hour.'),
  ('stuck', 'People could not swim in it. The more they fought, the deeper they sank.'),
  ('blame', 'The company blamed bombers. The court blamed the company.'),
  ('twist', 'The tank had been leaking for years. So they just painted it brown, to hide the leaks.'),
  ('cta', 'Send this to someone with a sweet tooth.')],
 r"""
  const st = k.place(k.LIB.place.street({ night: false })), crt = k.place(k.LIB.place.courtroom());
  const SY = new T.MeshPhysicalMaterial({ color: '#2e1204', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.1 });
  const tank = grp(st, 0, 0, -9); cyl(tank, 2.6, 2.6, 4.4, mat('#6e6a64', 0.5, 0.6), 0, 2.2, 0, 40);
  [0.5, 1.6, 2.7, 3.8].forEach((y) => cyl(tank, 2.64, 2.64, 0.09, mat('#4a4742', 0.4, 0.7), 0, y, 0, 40)); cyl(tank, 0.2, 2.62, 0.7, '#57534d', 0, 4.75, 0, 40);
  sign(tank, 'MOLASSES', 3.0, 0.7, '#f0e6c8', '#3a1a06', 0, 2.2, 2.68);
  const drips = grp(tank); [-1.5, -0.6, 0.4, 1.3, 1.9].forEach((x, i) => { const z = Math.sqrt(2.66 * 2.66 - x * x); const d = cyl(drips, 0.06, 0.1, 0.8 + (i % 3) * 0.5, SY, x, 3.0 - (i % 2) * 0.9, z); ball(drips, 0.11, SY, x, d.position.y - 0.45 - (i % 3) * 0.25, z); });
  const paint = grp(tank); const pm = cyl(paint, 2.65, 2.65, 4.42, new T.MeshStandardMaterial({ color: '#4a2410', roughness: 0.55 }), 0, 2.2, 0, 40);
  const painter = k.add(J({ top: '#5a6a7a', bottom: '#2a2a30', hair: '#3a2a1a', h: 1.7 }), [2.4, 0, -5.6], PI + 0.5, st);
  const wave = grp(st); const lumps = []; for (let i = 0; i < 26; i++) { const r = 0.9 + (i % 5) * 0.22; const b = ball(wave, r, SY, -3.6 + (i % 7) * 1.2, 0, -(i % 4) * 0.9); b.scale.set(1.2, 1, 1); b.userData.i = i; lumps.push(b); }
  const sheet = box(wave, 9, 0.22, 9, SY, 0, 0.08, -4);
  const surge = (t, z, h) => { wave.position.z = z; lumps.forEach((b) => { const i = b.userData.i; b.position.y = (i % 4 === 0 ? 0.1 : (i % 4) * 0.45) * h + Math.sin(t * 7 + i) * 0.18 * h; b.scale.set(1.2, h * (0.8 + (i % 3) * 0.15), 1); }); };
  const boss = k.add(J({ top: '#1a1d22', bottom: '#1a1d22', hair: '#8a8a8a', h: 1.76 }), [-0.1, 0, -2.1], 0.1, crt); const judge = k.add(J({ top: '#101014', bottom: '#101014', hair: '#d8d8d8', h: 1.8 }), [0.35, 1.0, -3.5], 0, crt);
  const P = [0, 1, 2].map((i) => k.add(J({ body: i === 1 ? 'f' : 'm', top: ['#7a3a2a', '#2a4a6a', '#5a5a3a'][i], bottom: '#2a2a30', hair: '#3a2a1a', h: 1.7 }), [0, 0, 0], 0, st));
  const flee = (t, z) => P.forEach((p, i) => { show(p); p.position.set(-1.4 + i * 1.4, 0, z + (i % 2) * 0.8); p.rotation.y = 0; p.pose('run', t + i * 0.2); });
  const reset = () => { k.only(st); sheet.position.set(0, 0.08, -4); sheet.scale.set(1, 1, 1); show(tank); tank.scale.set(1, 1, 1); hide(wave, paint, drips, painter, ...P); };
  const shots = {
    hook: (t, kk) => { reset(); hide(tank); show(wave); surge(t, -4.2 + kk * 2.4, 1.25); flee(t, 0.4 + kk * 1.6); ov = (ctx) => { k.hookText(ctx, 'A WAVE OF *SYRUP*\nKILLED *21* PEOPLE.'); }; return k.cam([0.9, 1.5, 7.0], [0, 1.3, -1.0], 46); },
    tank: (t, kk) => { reset(); show(P[0]); P[0].position.set(2.4, 0, -5.4); P[0].rotation.y = -0.4; P[0].pose('idle', t); ov = (ctx) => { c1(ctx, 'BOSTON · 1919', '#2a5aaa'); if (kk > 0.4) c2(ctx, '2,300,000 GALLONS', '#6a3a10'); }; return k.cam([3.2 - kk, 1.8, 2.6], [0.2, 2.4, -9], 46); },
    burst: (t, kk) => { reset(); const u = clamp((kk - 0.55) / 0.45); tank.scale.set(1 + u * 0.35 + (kk < 0.55 ? Math.sin(t * 40) * 0.015 : 0), 1 - u * 0.85, 1 + u * 0.35); if (u > 0) { show(wave); surge(t, -9 + u * 4, u); } ov = (ctx) => { c1(ctx, '15 JANUARY · LUNCHTIME', '#1a1d22', 32); k.boom(ctx, clamp((kk - 0.55) / 0.45), 360, 620, 'BOOM!'); }; return k.cam([2.0, 2.0, 2.2], [0, 2.0, -9], 48); },
    wave: (t, kk) => { reset(); hide(tank); show(wave); surge(t, -9 + kk * 7, 1.6); flee(t, -1.2 + kk * 4.2); ov = (ctx) => { c1(ctx, '25 FEET HIGH', '#6a3a10', 40); if (kk > 0.55) c2(ctx, '35 MPH 💨', '#c8202a', 40); }; return k.cam([5.2, 2.6, 6.6], [-0.4, 1.4, -0.6], 46); },
    stuck: (t, kk) => { reset(); hide(tank); show(wave); surge(t, -5.2, 0.55); sheet.position.set(0, 0.3, 4); sheet.scale.set(1.4, 1, 1.6); P.forEach((p, i) => { show(p); p.position.set(-1.1 + i * 1.1, -0.08 - kk * 0.28 - i * 0.05, 0.6 + (i % 2) * 0.5); p.rotation.y = 0.2 - i * 0.2; p.pose('hit', t * 0.6 + i); }); box; ov = (ctx) => { k.counter(ctx, 'KILLED', `${Math.round(clamp(kk * 1.6) * 21)}`, { y: 210 }); if (kk > 0.55) k.card(ctx, 'ABOUT 150 INJURED', { y: 345, bg: '#1a1d22', size: 32 }); k.vignette(ctx, 0.55); }; const c = k.cam([1.8 - kk * 0.5, 2.6, 5.0], [0, 0.6, 0.4], 42); return c; },
    blame: (t, kk) => { k.only(crt); boss.pose(kk < 0.5 ? 'talk' : 'headlow', t); judge.pose(kk > 0.5 ? 'attack' : 'idle', t); ov = (ctx) => { c1(ctx, 'THE COMPANY: "BOMBERS!"', '#1a1d22', 32); if (kk > 0.5) { c2(ctx, 'THE COURT: YOUR FAULT', '#c8202a'); k.stamp(ctx, 'LIABLE', (kk - 0.5) * 3, 360, 880); } }; return k.cam([0.4 - kk * 0.3, 2.1, 0.15], [0, 1.25, -2.6], 54); },
    twist: (t, kk) => { reset(); show(drips, painter); painter.pose('interact', t); const u = clamp((kk - 0.45) / 0.4); paint.visible = u > 0; paint.scale.set(1, Math.max(0.02, u), 1); paint.position.y = (1 - u) * 4.4; drips.visible = u < 0.9; ov = (ctx) => { c1(ctx, 'IT LEAKED FOR YEARS 💧', '#6a3a10', 34); if (kk > 0.5) c2(ctx, 'FIX: BROWN PAINT 🖌️', '#c8202a', 36); }; return k.cam([3.4 - kk * 0.8, 1.7, 1.8], [0.4, 2.2, -8], 46); },
    cta: (t, kk) => { reset(); hide(tank); show(wave); surge(t, -6, 0.8); show(P[1]); P[1].position.set(0, 0, 1.2); P[1].rotation.y = 0.1; P[1].pose('talk', t); sheet.position.set(0, 0.08, -4); ov = (ctx) => send(ctx, 'SOMEONE WITH', 'A SWEET TOOTH 🍯'); return k.close(P[1], { d: 3.6, side: 0.2 }); },
  };""", potential=10)

# ------------------------------------------------------------------ 243 Radium Girls
story('243-radium-girls', 'Their boss told them to lick the paint ☢️', "The Radium Girls painted glowing watch dials, and were told it was safe. Their fight changed worker safety.\nSend this to someone who trusts their boss too much 👀",
 'Would you have sued? 👇', TAGS + ['radiumgirls', 'radium', 'science', 'dark'],
 ['Wikipedia, "Radium Girls" (United States Radium Corporation, Orange, New Jersey, from 1917; painters told to point brushes with their lips; Amelia Maggia died 1922 after losing her jaw; Grace Fryer and four others sued, settled in 1928; the cases helped establish workers\' right to sue for occupational disease)',
  'Kate Moore, "The Radium Girls" (2017): company chemists used lead screens, masks and tongs; radium-226 half-life about 1,600 years'],
 'truestory', [
  ('hook', 'Their boss told them to lick the glowing paint. Their jaws fell off.'),
  ('job', 'In nineteen seventeen, young women in New Jersey painted watch dials with radium.', 'In 1917, young women in New Jersey painted watch dials with radium.'),
  ('lick', 'To get a sharp tip, they put the brush between their lips. Hundreds of times a day.'),
  ('safe', 'They were told it was safe. But the company scientists used lead shields.'),
  ('jaw', 'Then their teeth fell out. One dentist pulled a tooth, and part of the jaw came with it.'),
  ('sue', 'Five of them sued, while they were dying. And they won.'),
  ('twist', 'Radium lasts over a thousand years. Their bones are still radioactive in their graves.', 'Radium lasts over 1,000 years. Their bones are still radioactive in their graves.'),
  ('cta', 'Send this to someone who trusts their boss too much.')],
 r"""
  const lab = k.place(k.LIB.place.room({ w: 8, d: 6, wall: '#2c3a34', floor: 'wood', window: false, kind: 'office' })), crt = k.place(k.LIB.place.courtroom()), yard = k.place(k.LIB.place.park({ trees: 6 }));
  const GL = '#7dff5a';
  const bench = grp(lab, 0, 0, 0.55); box(bench, 3.2, 0.08, 0.8, '#6a4420', 0, 0.78, 0); [-1.5, 1.5].forEach((x) => box(bench, 0.08, 0.78, 0.7, '#4a3018', x, 0.39, 0));
  const dials = []; for (let i = 0; i < 8; i++) { const d = grp(bench, -1.3 + i * 0.37, 0.84, 0.05 + (i % 2) * 0.18); cyl(d, 0.13, 0.13, 0.04, mat('#c8a850', 0.3, 0.8), 0, 0, 0); cyl(d, 0.105, 0.105, 0.045, '#101810', 0, 0.002, 0); const r = mesh(d, new T.TorusGeometry(0.075, 0.012, 8, 24), glow(GL, 2), 0, 0.03, 0); r.rotation.x = PI / 2; box(d, 0.012, 0.01, 0.08, glow(GL, 2), 0, 0.032, -0.025); dials.push(d); }
  const pot = cyl(bench, 0.11, 0.09, 0.16, mat('#3a3a44', 0.4, 0.5), 0.1, 0.9, -0.22); cyl(bench, 0.095, 0.095, 0.02, glow(GL, 3), 0.1, 0.99, -0.22);
  const girls = [0, 1, 2].map((i) => k.add(J({ body: 'f', top: ['#d8c8b0', '#b8c0d8', '#c8a8a0'][i], bottom: '#3a3040', hair: ['#3a2010', '#141010', '#a86a30'][i], hairStyle: i === 1 ? 'bun' : 'short', h: 1.62 }), [-1.1 + i * 1.1, 0, -0.15], 0, lab));
  const lips = girls.map((p) => { const m = ball(p, 0.032, glow(GL, 3), 0, 0, 0); return m; });
  const placeLips = (p, m, u) => { const bb = new T.Box3().setFromObject(p); const h = 1.62; m.position.set(0.02, 0.60, 0.20); m.parent.updateMatrixWorld(true); };
  const brush = grp(girls[1], 0, 0, 0); const stick = cyl(brush, 0.012, 0.012, 0.3, '#c8a070', 0.13, -0.05, 0); stick.rotation.z = 1.15; ball(brush, 0.028, glow(GL, 4), 0, 0, 0);
  const lead = grp(lab, 1.95, 0, 0.6); const boss = k.add(J({ top: '#3a3a40', bottom: '#2a2a30', hair: '#8a8a8a', h: 1.76 }), [1.9, 0, 0.1], -0.5, lab);
  const shield = box(lead, 0.9, 1.15, 0.08, mat('#7a828c', 0.35, 0.8), -0.45, 0.62, 0.1); sign(lead, 'LEAD', 0.6, 0.22, '#7a828c', '#101418', -0.45, 0.9, 0.15);
  const L = new T.PointLight(GL, 1.2, 5); L.position.set(0, 1.4, 1.0); lab.add(L);
  const graves = [0, 1, 2, 3, 4].map((i) => { const gv = grp(yard, -2.2 + i * 1.1, 0, -1.0 - (i % 2) * 0.8); box(gv, 0.6, 0.85, 0.16, '#9a9a94', 0, 0.42, 0); const top = cyl(gv, 0.3, 0.3, 0.16, '#9a9a94', 0, 0.85, 0); top.rotation.x = PI / 2; sign(gv, 'R.I.P.', 0.45, 0.18, '#9a9a94', '#2a2a2a', 0, 0.7, 0.09); const g2 = mesh(gv, new T.CircleGeometry(0.55, 28), new T.MeshBasicMaterial({ color: GL, transparent: true, opacity: 0.55 }), 0, 0.02, 0.55); g2.rotation.x = -PI / 2; gv.userData.g = g2; gv.traverse((m) => { if (m.isMesh && m.material.emissive) { m.material = m.material.clone(); m.material.emissive.set(GL); m.material.emissiveIntensity = 0; gv.userData.m = gv.userData.m || []; gv.userData.m.push(m.material); } }); return gv; });
  const reset = () => { k.only(lab); show(bench, ...girls); hide(boss, lead, brush, ...lips); girls.forEach((p, i) => { p.position.set(-1.1 + i * 1.1, 0, -0.15); p.rotation.y = 0; }); L.intensity = 1.2; };
  const dim = (ctx, a = 0.7) => { k.vignette(ctx, a); k.tint(ctx, '#2aff6a', 0.05); };
  const shots = {
    hook: (t, kk) => { reset(); hide(girls[0], girls[2]); show(brush); girls[1].position.set(0, 0, 0.4); girls[1].pose('idle', t); brush.position.set(0.02, 1.0 + Math.sin(t * 5) * 0.012, 0.25); show(lips[1]); lips[1].position.set(0, 1.0, 0.225); hide(bench); ov = (ctx) => { dim(ctx); k.hookText(ctx, '"*LICK* THE\nGLOWING PAINT."'); if (kk > 0.62) k.card(ctx, 'THEIR JAWS FELL OFF', { y: 900, bg: '#c8202a', size: 38 }); }; return k.close(girls[1], { d: 2.8 - kk * 0.35, side: 0.12 }); },
    job: (t, kk) => { reset(); girls.forEach((p, i) => p.pose('interact', t * 0.7 + i)); ov = (ctx) => { dim(ctx, 0.5); c1(ctx, 'NEW JERSEY · 1917', '#2a5aaa'); if (kk > 0.5) c2(ctx, 'GLOW-IN-THE-DARK WATCHES', '#1f7a2f', 28); }; return k.cam([1.6 - kk * 1.0, 2.0, 3.6 - kk * 0.4], [0, 0.95, 0.2], 44); },
    lick: (t, kk) => { reset(); show(brush); girls.forEach((p) => p.pose('idle', t)); const u = (Math.sin(t * 4) + 1) / 2; brush.position.set(0.02 + u * 0.07, 0.9 + u * 0.1, 0.27); show(lips[1]); lips[1].position.set(0, 1.0, 0.225); ov = (ctx) => { dim(ctx, 0.55); c1(ctx, 'LIP · DIP · PAINT', '#1f7a2f', 42); if (kk > 0.55) k.counter(ctx, 'TIMES A DAY', `${Math.round(clamp((kk - 0.55) * 3) * 300)}+`, { y: 335 }); }; return k.close(girls[1], { d: 2.6, side: -0.35 }); },
    safe: (t, kk) => { reset(); show(boss, lead); hide(girls[2]); boss.pose('talk', t); girls[0].pose('idle', t); girls[1].pose('idle', t); const u = clamp((kk - 0.45) * 4); lead.visible = u > 0; lead.position.x = 1.95 + (1 - u) * 1.5; ov = (ctx) => { dim(ctx, 0.45); c1(ctx, '"IT IS SAFE." 🙂', '#2a5aaa', 40); if (kk > 0.55) c2(ctx, 'SCIENTISTS: LEAD SHIELDS', '#c8202a', 30); }; return k.cam([0.6, 1.7, 5.0], [0.9, 0.95, 0], 44); },
    jaw: (t, kk) => { reset(); hide(girls[0], girls[2], bench); girls[1].position.set(0, 0, 0.4); girls[1].pose('headlow', t); ov = (ctx) => { c1(ctx, '🦷 TEETH FALLING OUT', '#1a1d22', 34); if (kk > 0.5) { c2(ctx, 'THEN THE JAW 💀', '#c8202a', 38); } dim(ctx, 0.85); flash(ctx, Math.max(0, 0.45 - Math.abs(kk - 0.52) * 4), '#7dff5a'); }; return k.close(girls[1], { d: 2.8 - kk * 0.5, side: 0.35 }); },
    sue: (t, kk) => { k.only(crt); show(...girls); girls.forEach((p, i) => { crt.add(p); p.position.set(-0.46 + i * 0.46, 0, -1.8 - (i === 1 ? 0 : 0.25)); p.rotation.y = 0.12 - i * 0.12; p.pose('idle', t); }); hide(...lips, brush); ov = (ctx) => { c1(ctx, '1927 · 5 WOMEN SUE', '#1a1d22', 36); if (kk > 0.6) { c2(ctx, '1928: THEY WIN ✅', '#2a8a2a', 38); } }; return k.cam([0.2, 1.8, 0.15 - kk * 0.1], [0, 0.95, -1.9], 54); },
    twist: (t, kk) => { k.only(yard); graves.forEach((gv, i) => { gv.userData.m.forEach((m) => { m.emissiveIntensity = clamp(kk * 1.6) * (0.16 + Math.sin(t * 3 + i) * 0.06); }); gv.userData.g.material.opacity = 0.25 + clamp(kk * 1.6) * (0.35 + Math.sin(t * 3 + i) * 0.12); }); ov = (ctx) => { k.vignette(ctx, 0.9); k.tint(ctx, '#06281a', 0.35); k.counter(ctx, 'RADIUM HALF-LIFE', '1,600 YEARS', { y: 210 }); if (kk > 0.5) k.card(ctx, 'STILL RADIOACTIVE ☢️', { y: 345, bg: '#1f7a2f', size: 36 }); }; return k.cam([1.8 - kk * 1.4, 1.7, 4.4 - kk * 0.6], [0, 0.6, -1.0], 44); },
    cta: (t, kk) => { reset(); lab.add(...girls); girls.forEach((p, i) => { p.position.set(-1.1 + i * 1.1, 0, -0.15); p.rotation.y = 0; p.pose('idle', t); }); hide(bench); ov = (ctx) => { dim(ctx, 0.5); send(ctx, 'SOMEONE WHO TRUSTS', 'THEIR BOSS 👀'); }; return k.cam([0, 1.6, 4.4], [0, 1.0, -0.15], 44); },
  };""", potential=10)

# ------------------------------------------------------------------ 244 Phineas Gage
story('244-iron-rod', 'An iron rod went through his skull. He talked. 😳', "Phineas Gage, 1848. His accident taught doctors that your brain holds your personality 🧠\nSend this to your most hard headed friend 👇",
 'Was he still the same person? 👇', TAGS + ['phineasgage', 'brain', 'psychology', 'science'],
 ['Wikipedia, "Phineas Gage" (13 September 1848, Cavendish, Vermont; tamping iron about 1.1 m long and 6 kg passed through his left cheek and out the top of his head, found some 25 m away; spoke within minutes and rode to town sitting up; friends said he was "no longer Gage"; later drove stagecoaches in Chile; died 1860; skull and iron kept at Harvard\'s Warren Anatomical Museum)',
  'J.M. Harlow, "Recovery from the passage of an iron bar through the head" (1868)'],
 'truestory', [
  ('hook', 'An iron rod went straight through his skull. He stood up and talked.'),
  ('job', 'Eighteen forty eight. Phineas Gage was blasting rock for a new railway in Vermont.', '1848. Phineas Gage was blasting rock for a new railway in Vermont.'),
  ('blast', 'One spark. The powder exploded, and fired a metre long iron rod through his head.', 'One spark. The powder exploded, and fired a metre long iron rod through his head.'),
  ('far', 'It went in under his cheek, out the top, and landed about twenty five metres away.', 'It went in under his cheek, out the top, and landed about 25 metres away.'),
  ('doc', 'Minutes later he was talking. He told the doctor, here is business enough for you.', 'Minutes later he was talking. He told the doctor, "Here is business enough for you."'),
  ('change', 'He lived. But his friends said something was wrong. He was no longer Gage.', 'He lived. But his friends said something was wrong. He was "no longer Gage."'),
  ('twist', 'Today his skull, and the rod, sit side by side in a museum at Harvard.'),
  ('cta', 'Send this to your most hard headed friend.')],
 r"""
  const pk = k.place(k.LIB.place.park({ trees: 7 })), hall = k.place(k.LIB.place.room({ w: 8, d: 6, wall: '#3a2a30', floor: 'wood', window: false }));
  [-1, 1].forEach((s) => box(pk, 0.09, 0.09, 14, mat('#8a8a90', 0.3, 0.8), 2.4 + s * 0.45, 0.1, -3)); for (let i = 0; i < 18; i++) box(pk, 1.4, 0.07, 0.22, '#5a3a1e', 2.4, 0.04, -9 + i * 0.75);
  const rk = [[-2.2, -1.8, 0.8], [-3.2, -0.6, 0.5], [-1.4, -2.8, 0.6]].map(([x, z, s]) => rock(pk, x, z, s));
  const gage = k.add(J({ top: '#8a5a3a', bottom: '#3a3228', hair: '#2a1a10', h: 1.7 }), [0, 0, 0.5], 0, pk);
  const IRON = mat('#8b9099', 0.28, 0.9);
  const mkRod = () => { const r = new T.Group(); cyl(r, 0.032, 0.032, 1.25, IRON, 0, 0, 0, 14); cyl(r, 0.003, 0.032, 0.2, IRON, 0, 0.72, 0, 14); return r; };
  const stuck = mkRod(); gage.add(stuck); stuck.position.set(0.02, 1.27, 0.05); stuck.rotation.set(-0.45, 0, 0.3);
  const free = mkRod(); pk.add(free);
  const patch = box(gage, 0.11, 0.075, 0.025, '#1a1a1a', 0.082, 1.142, 0.218);
  const doc = k.add(J({ top: '#1a1d22', bottom: '#1a1d22', hair: '#9a9a9a', h: 1.75 }), [1.2, 0, 0.9], -1.0, pk);
  const friends = [0, 1].map((i) => k.add(J({ body: i ? 'f' : 'm', top: ['#3a5a4a', '#6a3a5a'][i], bottom: '#2a2a30', hair: '#4a2a14', h: 1.66 }), [-1.2 + i * 2.4, 0, -0.5], i ? -0.6 : 0.6, pk));
  const case1 = grp(hall, 0, 0, -0.2); box(case1, 2.0, 0.9, 0.9, '#4a2a18', 0, 0.45, 0); box(case1, 2.05, 0.06, 0.95, mat('#c8a850', 0.35, 0.7), 0, 0.93, 0);
  const bone = mat('#e8dcc0', 0.6); const sk = grp(case1, -0.45, 1.25, 0.05); ball(sk, 0.27, bone, 0, 0, 0).scale.set(1, 1.05, 1.1); box(sk, 0.26, 0.16, 0.2, bone, 0, -0.24, 0.12); [-1, 1].forEach((s) => ball(sk, 0.07, '#1a120a', s * 0.1, -0.04, 0.26)); ball(sk, 0.03, '#1a120a', 0, -0.14, 0.28); ball(sk, 0.075, '#1a120a', -0.07, 0.27, 0.09).scale.set(1, 0.4, 1);
  const shown = mkRod(); case1.add(shown); shown.position.set(0.42, 1.04, 0.05); shown.rotation.set(0, 0, PI / 2 - 0.05);
  sign(case1, 'P. GAGE · 1848', 1.2, 0.24, '#f0e6c8', '#2a1a10', 0, 0.5, 0.47);
  case1.add(new T.PointLight('#fff2d0', 1.0, 4)); case1.children[case1.children.length - 1].position.set(0, 2.2, 1.0);
  const reset = () => { k.only(pk); show(gage, stuck); hide(free, doc, patch, ...friends); gage.position.set(0, 0, 0.5); gage.rotation.y = 0; };
  const shots = {
    hook: (t, kk) => { reset(); gage.pose(kk < 0.55 ? 'idle' : 'talk', t); ov = (ctx) => { k.hookText(ctx, 'AN IRON ROD WENT\n*THROUGH* HIS SKULL.'); if (kk > 0.6) k.card(ctx, 'HE STOOD UP AND TALKED', { y: 920, bg: '#c8202a', size: 34 }); }; return k.cam([1.2 - kk * 0.2, 1.5, 3.9 - kk * 0.5], [0, 1.38, 0.5], 36); },
    job: (t, kk) => { reset(); hide(stuck); show(free); free.position.set(-0.5, 0.65, 0.75); free.rotation.set(0.2, 0, -0.5 + Math.sin(t * 7) * 0.12); gage.position.set(-0.9, 0, 0.1); gage.rotation.y = -0.7; gage.pose('interact', t); ov = (ctx) => { c1(ctx, 'VERMONT · 1848', '#2a5aaa'); if (kk > 0.45) c2(ctx, '🧨 BLASTING ROCK', '#5a3a1a'); }; return k.cam([1.8 - kk * 0.8, 1.9, 4.6], [-0.9, 0.8, -0.4], 44); },
    blast: (t, kk) => { reset(); const u = clamp((kk - 0.22) / 0.78); hide(stuck); show(free); gage.position.set(-0.6, 0, 0.3); gage.pose(u > 0.05 ? 'death' : 'interact', u > 0.05 ? u * 1.5 : t); free.position.set(-0.55 + u * 2.6, 0.8 + u * 3.4, 0.5); free.rotation.set(0, 0, -0.5 - u * 5); ov = (ctx) => { flash(ctx, kk > 0.22 ? Math.max(0, 1 - (kk - 0.22) * 4) : 0); k.boom(ctx, clamp((kk - 0.22) / 0.55), 360, 820, 'BOOM!'); c1(ctx, 'ONE SPARK ⚡', '#c8202a', 40); }; return k.cam([0.8, 1.2, 5.6], [0, 1.8, 0], 48); },
    far: (t, kk) => { reset(); hide(gage); show(free); const u = clamp(kk / 0.75); free.position.set(-2.2 + u * 3.4, u < 1 ? 1.2 + Math.sin(u * PI) * 2.0 : 0.62, 0.6); free.rotation.set(0, 0, u < 1 ? -u * 9.4 : -0.12); ov = (ctx) => { c1(ctx, '1.1 METRES · 6 KG', '#1a1d22', 36); if (kk > 0.6) c2(ctx, 'LANDED ~25 M AWAY', '#c8202a', 36); }; return k.cam([1.0, 1.3, 5.2], [0.2, 1.5, 0], 46); },
    doc: (t, kk) => { reset(); hide(stuck); show(doc, patch); gage.position.set(-0.4, 0, 0.5); gage.rotation.y = 0.55; gage.pose('talk', t); doc.position.set(0.9, 0, 0.9); doc.rotation.y = -0.9; doc.pose('idle', t); ov = (ctx) => { c1(ctx, 'AWAKE. TALKING. 😳', '#2a8a2a', 38); if (kk > 0.5) { c2(ctx, '"HERE IS BUSINESS', '#1a1d22', 34); k.card(ctx, 'ENOUGH FOR YOU."', { y: 395, bg: '#1a1d22', size: 34 }); } }; return k.cam([0.2, 1.5, 4.4 - kk * 0.5], [0.15, 1.0, 0.5], 44); },
    change: (t, kk) => { reset(); hide(stuck); show(patch, ...friends); gage.pose(kk > 0.45 ? 'attack' : 'idle', t); friends.forEach((f, i) => f.pose(kk > 0.5 ? 'hithead' : 'idle', t + i)); ov = (ctx) => { c1(ctx, 'ANGRY. RUDE. RECKLESS.', '#1a1d22', 32); if (kk > 0.6) k.card(ctx, '"NO LONGER GAGE."', { y: 305, bg: '#c8202a', size: 40 }); k.vignette(ctx, 0.65); }; return k.cam([0.4, 1.7, 4.8], [0, 0.95, 0.2], 44); },
    twist: (t, kk) => { k.only(hall); ov = (ctx) => { c1(ctx, '🏛️ HARVARD MUSEUM', '#c8a020', 38); if (kk > 0.5) c2(ctx, 'SKULL + ROD, TOGETHER', '#1a1d22', 32); k.vignette(ctx, 0.7); }; return k.cam([0.6 - kk * 0.6, 1.85, 4.6 - kk * 0.4], [-0.05, 1.05, -0.2], 40); },
    cta: (t, kk) => { reset(); gage.pose('talk', t); ov = (ctx) => send(ctx, 'YOUR MOST', 'HARD HEADED FRIEND'); return k.cam([-0.7, 1.5, 4.0], [0, 1.4, 0.5], 36); },
  };""", potential=10)

# ------------------------------------------------------------------ 245 Violet Jessop
story('245-unsinkable-violet', 'She survived the Titanic. Then it happened again 🚢', "Violet Jessop was on the Olympic when it crashed, the Titanic when it sank, and the Britannic when it went down. And she kept working at sea 🌊\nSend this to a friend who is never getting on a boat with her 👇",
 'Would you ever sail again? 👇', TAGS + ['titanic', 'violetjessop', 'ship', 'survivor'],
 ['Wikipedia, "Violet Jessop" (1887-1971; stewardess on RMS Olympic when it collided with HMS Hawke in 1911; on RMS Titanic in April 1912, left in lifeboat 16 holding a baby; nurse on HMHS Britannic, sunk by a mine in November 1916, where she jumped from a lifeboat being pulled toward the propellers and struck her head; returned to work at sea and retired in 1950)',
  'John Maxtone-Graham (ed.), "Titanic Survivor: The Memoirs of Violet Jessop" (1997)'],
 'truestory', [
  ('hook', 'She survived the Titanic sinking.'),
  ('again', 'Four years later, she was on its sister ship when that sank too.'),
  ('baby', 'Her name was Violet Jessop. On the Titanic, someone handed her a baby in a lifeboat, and they both made it.'),
  ('brit', 'Four years on, she was a nurse on the Britannic. It hit a mine.', '4 years on, she was a nurse on the Britannic. It hit a mine.'),
  ('head', 'The propellers pulled her lifeboat in. She jumped, cracked her head, and still survived.'),
  ('olympic', 'And there is a third one. Before the Titanic, she was on the Olympic when it crashed into a warship.'),
  ('twist', 'And then? She went back to work at sea, for decades.'),
  ('cta', 'Send this to the friend you would never get on a boat with.')],
 r"""
  const sea = k.place(new T.Group()), deck = k.place(new T.Group());
  const water = k.water(200, 200, '#17506e'); sea.add(water);
  const moon = new T.PointLight('#dfeaff', 0.7, 60); moon.position.set(6, 12, 8); sea.add(moon);
  const ship = (name, hull = '#14161c', cross = false) => { const s = new T.Group(); box(s, 6.0, 0.9, 1.5, hull, 0, 0.45, 0); box(s, 6.0, 0.18, 1.52, '#a8282a', 0, 0.08, 0);
    const bow = cyl(s, 0.75, 0.55, 0.9, hull, 3.0, 0.45, 0, 4); bow.rotation.y = PI / 4; bow.scale.set(1.2, 1, 1); box(s, 4.6, 0.5, 1.2, cross ? '#f4f4f0' : '#f0ece0', -0.2, 1.15, 0);
    for (let i = 0; i < 22; i++) box(s, 0.1, 0.1, 0.02, glow('#ffd878', 1.4), -2.7 + i * 0.25, 0.62, 0.76);
    [-1.7, -0.6, 0.5, 1.6].forEach((x) => { const f = cyl(s, 0.2, 0.22, 0.95, '#e0a040', x, 1.85, 0); const c = cyl(s, 0.21, 0.21, 0.22, '#14161c', x, 2.4, 0); f.rotation.z = c.rotation.z = 0.1; });
    if (cross) [-1.2, 1.2].forEach((x) => { box(s, 0.5, 0.15, 0.03, '#c8202a', x, 1.15, 0.62); box(s, 0.15, 0.45, 0.03, '#c8202a', x, 1.15, 0.62); });
    sign(s, name, 1.7, 0.26, hull, cross ? '#1a1a1a' : '#ffffff', 1.5, 0.35, 0.77); sea.add(s); return s; };
  const oly = ship('OLYMPIC'), tit = ship('TITANIC'), bri = ship('BRITANNIC', '#e8e8e4', true);
  const war = grp(sea); box(war, 3.2, 0.6, 1.0, '#70767e', 0, 0.3, 0); box(war, 1.4, 0.5, 0.7, '#8a9098', -0.2, 0.85, 0); [-0.6, 0.3].forEach((x) => cyl(war, 0.1, 0.12, 0.5, '#50565e', x, 1.3, 0));
  const berg = grp(sea, 4.4, 0, 0.2); [[0, 0.8, 0, 1.2], [0.6, 0.3, 0.6, 0.8], [-0.2, 1.6, -0.2, 0.6]].forEach(([x, y, z, r]) => { const m = mesh(berg, new T.DodecahedronGeometry(r, 0), mat('#dff2fa', 0.35), x, y, z); m.scale.y = 1.25; });
  const mine = grp(sea); ball(mine, 0.4, '#1a1d22', 0, 0, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; const c = cyl(mine, 0.03, 0.08, 0.3, '#2a2d32', Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0); c.rotation.z = a - PI / 2; }
  const prop = grp(sea); for (let i = 0; i < 3; i++) { const b = grp(prop); b.rotation.z = i * PI * 2 / 3; const bl = ball(b, 0.34, mat('#b88a40', 0.3, 0.85), 0, 0.46, 0); bl.scale.set(0.55, 1.3, 0.16); } ball(prop, 0.18, mat('#8a6a30', 0.3, 0.85), 0, 0, 0);
  const boat = grp(sea); const hb = ball(boat, 0.8, '#b8864a', 0, 0.18, 0); hb.scale.set(1.5, 0.4, 0.8); box(boat, 2.2, 0.08, 0.95, '#8a5a2a', 0, 0.4, 0); const rim = mesh(boat, new T.TorusGeometry(1, 0.09, 10, 40), mat('#d8a868'), 0, 0.46, 0); rim.rotation.x = PI / 2; rim.scale.set(1.18, 0.56, 1);
  const vio = k.add(J({ body: 'f', top: '#1a2440', bottom: '#1a2440', hair: '#8a3a1a', hairStyle: 'bun', h: 1.6 }), [0, 0, 0], 0, sea);
  const cap = grp(vio); box(cap, 0.28, 0.09, 0.2, '#ffffff', 0, 1.3, 0.09); box(cap, 0.08, 0.025, 0.02, '#c8202a', 0, 1.3, 0.2); box(cap, 0.025, 0.065, 0.02, '#c8202a', 0, 1.3, 0.202);
  const baby = grp(vio, 0.02, 0.72, 0.24); const wr = ball(baby, 0.11, '#f4f0e0', 0, 0, 0); wr.scale.set(1.4, 0.9, 0.9); ball(baby, 0.065, '#f2c9a4', 0.13, 0.05, 0.02);
  const reset = () => { k.only(sea); hide(oly, tit, bri, war, berg, mine, prop, boat, vio, cap, baby); [oly, tit, bri].forEach((s) => { s.position.set(0, 0, -1.5); s.rotation.set(0, 0, 0); }); vio.position.set(0, 0, 0); vio.rotation.set(0, 0, 0); boat.position.set(0, 0, 1.6); };
  const onBoat = (t, z = 1.6) => { show(boat, vio); const y = Math.sin(t * 2) * 0.06; boat.position.set(0, y, z); vio.position.set(0, y + 0.4, z); };
  const night = (ctx) => { k.tint(ctx, '#04102a', 0.22); k.vignette(ctx, 0.55); };
  const day = '#8fbfe0', dark = '#0b1530';
  const sk = (c, col) => { c.sky = col; return c; };
  const shots = {
    hook: (t, kk) => { reset(); show(tit); tit.position.set(-0.6, -0.15 - kk * 0.4, -2.6); tit.rotation.z = -0.22 - kk * 0.18; onBoat(t, 1.8); vio.pose('idle', t); ov = (ctx) => { night(ctx); k.hookText(ctx, 'SHE SURVIVED THE\n*TITANIC* SINKING.'); }; return sk(k.cam([0.9 - kk * 0.3, 2.1, 6.0], [0, 1.1, 0], 44), dark); },
    again: (t, kk) => { reset(); show(bri); bri.position.set(-0.6, -0.1 - kk * 0.6, -1.4); bri.rotation.z = -0.08 - kk * 0.26; ov = (ctx) => { c1(ctx, '4 YEARS LATER…', '#1a1d22', 40); if (kk > 0.45) c2(ctx, 'ITS SISTER SHIP SANK TOO', '#c8202a', 32); k.vignette(ctx, 0.5); }; return sk(k.cam([1.6 - kk * 0.5, 2.8, 7.8 - kk * 0.6], [0.3, 0.9, -0.8], 46), day); },
    olympic: (t, kk) => { reset(); show(oly, war); const u = clamp(kk / 0.6); oly.position.set(-0.8, 0, -1.2); war.position.set(2.6 + (1 - u) * 3, 0, 0.8 - (1 - u) * 0.2 - u * 1.0); war.rotation.y = 2.5; ov = (ctx) => { c1(ctx, 'BONUS: 1911 · OLYMPIC', '#2a5aaa', 34); if (kk > 0.6) { k.boom(ctx, clamp((kk - 0.6) / 0.4), 470, 760, 'CRUNCH!'); c2(ctx, 'VIOLET: FINE ✅', '#2a8a2a'); } }; return sk(k.cam([2.4, 3.6, 8.2], [0.4, 0.9, -0.8], 46), day); },
    baby: (t, kk) => { reset(); show(tit); tit.position.set(-1.0, -0.3 - kk * 1.2, -4.2); tit.rotation.z = -0.3 - kk * 0.5; onBoat(t, 1.8); vio.pose('idle', t); baby.visible = kk > 0.52; ov = (ctx) => { night(ctx); c1(ctx, kk < 0.4 ? 'VIOLET JESSOP' : 'TITANIC · LIFEBOAT 16', '#2a5aaa', 36); if (kk > 0.55) c2(ctx, '👶 "HOLD THIS BABY"', '#c87a20', 34); }; return sk(k.cam([1.2, 1.8, 5.4 - kk * 0.8], [0, 1.1, 1.0], 42), dark); },
    brit: (t, kk) => { reset(); show(bri); const u = clamp((kk - 0.65) / 0.35); bri.position.set(-0.6, -u * 0.6, -1.2); bri.rotation.z = -u * 0.25; mine.visible = kk < 0.65; mine.position.set(6.0 - clamp(kk / 0.65) * 3.2, 0.25, -0.4); ov = (ctx) => { c1(ctx, '1916 · HMHS BRITANNIC', '#2a5aaa', 34); if (kk > 0.65) { flash(ctx, Math.max(0, 1 - (kk - 0.65) * 5)); k.boom(ctx, u, 480, 760, 'BOOM!'); } }; return sk(k.cam([1.8, 3.0, 8.0], [0.3, 0.9, -0.8], 46), day); },
    head: (t, kk) => { reset(); show(prop, cap); prop.position.set(-1.9, 0.5, 0.6); prop.rotation.set(0, 0.5, -t * 9); const u = clamp((kk - 0.4) / 0.35); show(boat, vio); boat.position.set(0.7 - kk * 1.9, 0.05, 1.0); boat.rotation.z = Math.sin(t * 8) * 0.08; if (u <= 0) { vio.position.set(boat.position.x, 0.45, 1.0); vio.pose('idle', t); } else { vio.position.set(boat.position.x + u * 0.45, 0.45 + Math.sin(u * PI) * 1.1 - u * 0.7, 1.0 + u * 1.1); vio.rotation.z = -u * 1.0; vio.pose('jump', t); } ov = (ctx) => { c1(ctx, '⚠️ PROPELLERS', '#c8202a', 40); if (kk > 0.45) c2(ctx, 'SHE JUMPS', '#1a1d22', 38); flash(ctx, Math.max(0, 0.45 - Math.abs(kk - 0.75) * 6)); }; return sk(k.cam([0.8, 2.2, 6.4], [-0.5, 0.8, 0.8], 44), day); },
    twist: (t, kk) => { reset(); show(oly); oly.position.set(-2.0 + kk * 1.6, 0, -4.0); onBoat(t, 1.6); vio.pose('talk', t); show(cap); cap.visible = false; ov = (ctx) => { c1(ctx, 'BACK TO WORK. AT SEA. 🌊', '#2a8a4a', 32); if (kk > 0.45) k.counter(ctx, 'RETIRED IN', '1950', { y: 345 }); }; return sk(k.cam([-1.0, 1.9, 5.2 - kk * 0.5], [0, 1.2, 1.2], 42), day); },
    cta: (t, kk) => { reset(); show(tit); tit.position.set(0.4, -0.2, -3.6); tit.rotation.z = -0.18; onBoat(t, 1.6); vio.pose('idle', t); ov = (ctx) => { night(ctx); send(ctx, 'A FRIEND YOU WOULD', 'NEVER SAIL WITH 🚢'); }; return sk(k.cam([0.6, 1.9, 5.8], [0, 1.2, 1.0], 44), dark); },
  };""", potential=10)

# ------------------------------------------------------------------ 246 Operation Northwoods
story('246-northwoods-plan', 'The plan to attack America and blame Cuba 🕵️', "1962. America's top military chiefs put it in writing. It was rejected, and stayed secret for 35 years.\nSend this to your friend who loves secret files 📁",
 'Did you know this one? 👇', TAGS + ['northwoods', 'declassified', 'coldwar', 'cuba'],
 ['Wikipedia, "Operation Northwoods" (memo of 13 March 1962 from Chairman of the Joint Chiefs Gen. Lyman Lemnitzer to Defense Secretary McNamara; proposals included blowing up a US ship at Guantanamo Bay and blaming Cuba, a terror campaign in the Miami area and Washington, and faking the shoot-down of a civilian airliner with a drone; rejected by the Kennedy administration; declassified in 1997 by the Assassination Records Review Board)',
  'National Security Archive, George Washington University: "Justification for US Military Intervention in Cuba"'],
 'truestory', [
  ('hook', 'The U S military once planned to attack its own people, and blame Cuba.', 'The US military once planned to attack its own people and blame Cuba.'),
  ('when', 'Nineteen sixty two. The top generals wanted a reason to invade.', '1962. The top generals wanted a reason to invade.'),
  ('name', 'Code name? Operation Northwoods.'),
  ('ship', 'Idea one. Blow up an American ship, and say Cuba did it.', 'Idea 1. Blow up an American ship, and say Cuba did it.'),
  ('terror', 'Idea two. Stage a terror campaign in Miami, and even in Washington.', 'Idea 2. Stage a terror campaign in Miami, and even in Washington.'),
  ('plane', 'Idea three. Fake the shooting down of a passenger plane, using an empty drone.', 'Idea 3. Fake the shooting down of a passenger plane, using an empty drone.'),
  ('no', 'The top general signed it. President Kennedy\'s government said no.'),
  ('twist', 'It stayed secret for thirty five years. Today, anyone can read it.', 'It stayed secret for 35 years. Today, anyone can read it.'),
  ('cta', 'Send this to your friend who loves secret files.')],
 r"""
  const war = k.place(k.LIB.place.office({ wall: '#3a4438', window: false })), sea = k.place(new T.Group()), city = k.place(k.LIB.place.street({ night: true })), oval = k.place(k.LIB.place.room({ w: 8, d: 6, wall: '#e8d8a8', floor: 'wood' }));
  const water = k.water(200, 200, '#17506e'); sea.add(water);
  const table = grp(war, 0, 0, 0.7); box(table, 2.6, 0.08, 1.1, '#4a2a18', 0, 0.78, 0); [-1.2, 1.2].forEach((x) => box(table, 0.1, 0.78, 0.9, '#3a2010', x, 0.39, 0));
  const map = sign(table, 'CUBA', 1.4, 0.7, '#7ab0c8', '#2a5a2a', -0.3, 0.83, 0); map.rotation.x = -PI / 2;
  const folder = grp(table, 0.75, 0.86, 0.15); box(folder, 0.55, 0.05, 0.4, '#c8a050', 0, 0, 0); const fl = sign(folder, 'TOP SECRET', 0.45, 0.14, '#c8a050', '#b8101e', 0, 0.03, 0); fl.rotation.x = -PI / 2;
  const big = grp(war, 0, 1.25, 1.5); box(big, 1.15, 0.78, 0.04, '#c8a050', 0, 0, 0); sign(big, 'OPERATION', 0.95, 0.2, '#c8a050', '#1a1208', 0, 0.2, 0.025); sign(big, 'NORTHWOODS', 1.05, 0.22, '#c8a050', '#1a1208', 0, -0.02, 0.025); sign(big, 'TOP SECRET', 0.8, 0.17, '#f4ecd0', '#b8101e', 0, -0.25, 0.025);
  const gen = [0, 1, 2].map((i) => { const p = k.add(J({ top: '#3f4a2c', bottom: '#333c24', hair: ['#9a9a9a', '#3a2a1a', '#5a5a5a'][i], h: 1.76 }), [-1.2 + i * 1.2, 0, -0.15], 0, war); const cp = grp(p); cyl(cp, 0.24, 0.225, 0.1, '#3f4a2c', 0, 1.4, -0.01); box(cp, 0.28, 0.025, 0.14, '#14160c', 0, 1.35, 0.23); ball(cp, 0.035, mat('#ffd23f', 0.3, 0.8), 0, 1.41, 0.23); [-0.1, 0, 0.1].forEach((x, j) => box(p, 0.06, 0.04, 0.02, ['#c8202a', '#2a5aaa', '#ffd23f'][j], x - 0.02, 0.72, 0.13)); return p; });
  const usn = grp(sea, 0, 0, -0.6); box(usn, 4.6, 0.8, 1.2, '#6a7078', 0, 0.4, 0); const bw = cyl(usn, 0.6, 0.45, 0.8, '#6a7078', 2.3, 0.4, 0, 4); bw.rotation.y = PI / 4; box(usn, 2.0, 0.6, 0.9, '#8a9098', -0.3, 1.1, 0); cyl(usn, 0.18, 0.2, 0.7, '#50565e', -0.6, 1.7, 0); cyl(usn, 0.03, 0.03, 1.5, '#3a3a40', 0.5, 2.0, 0); sign(usn, 'U.S. NAVY', 1.6, 0.3, '#6a7078', '#ffffff', 0.6, 0.45, 0.62);
  const jet = (pl, col, label) => { const p = grp(pl); const b = cyl(p, 0.28, 0.28, 2.6, col, 0, 0, 0); b.rotation.z = PI / 2; ball(p, 0.28, col, 1.3, 0, 0).scale.x = 1.5; box(p, 0.55, 0.06, 3.0, col, 0.05, -0.05, 0); box(p, 0.35, 0.05, 1.1, col, -1.15, 0.05, 0); box(p, 0.45, 0.65, 0.07, '#c8202a', -1.15, 0.45, 0); for (let i = 0; i < 8; i++) box(p, 0.1, 0.1, 0.02, '#203050', -0.7 + i * 0.22, 0.08, 0.285); return p; };
  const liner = jet(sea, '#f4f4f4'), drone = jet(sea, '#e8e8e8'); liner.scale.setScalar(0.65); drone.scale.setScalar(0.65);
  const cars = [0, 1].map((i) => k.add(k.car({ color: i ? '#2a4a8a' : '#8a2a2a' }), [i ? 1.6 : -1.5, 0, -2 - i * 2], i ? 0.3 : -0.2, city));
  const crowd = [0, 1, 2].map((i) => k.add(J({ body: i === 1 ? 'f' : 'm', top: ['#c8a050', '#7a3a6a', '#3a6a7a'][i], bottom: '#2a2a30', hair: '#2a1a10', h: 1.68 }), [-1.2 + i * 1.2, 0, 0.8], 0, city));
  const pres = k.add(J({ top: '#1d2a48', bottom: '#1d2a48', hair: '#7a4a22', h: 1.8 }), [0, 0, 0.3], 0, oval);
  const pdesk = grp(oval, 0, 0, 1.0); box(pdesk, 1.7, 0.75, 0.6, '#5a3418', 0, 0.38, 0); const sh = box(pdesk, 0.4, 0.02, 0.3, '#f4f4f0', 0.2, 0.77, 0);
  [-1.9, 1.9].forEach((x, i) => { cyl(oval, 0.03, 0.03, 2.2, mat('#c8a050', 0.3, 0.8), x, 1.1, -1.4); box(oval, 0.7, 0.45, 0.04, i ? '#1d2a68' : '#b8202a', x + 0.36, 1.95, -1.4); });
  const inWar = () => { k.only(war); show(...gen, table, folder); hide(big); gen.forEach((p) => p.pose('idle', 0)); };
  const day = '#8fbfe0';
  const sk = (c, col) => { c.sky = col; return c; };
  const shots = {
    hook: (t, kk) => { inWar(); gen[1].pose('talk', t); gen[0].pose('idle', t); gen[2].pose('idle', t); ov = (ctx) => { k.vignette(ctx, 0.65); k.hookText(ctx, 'A PLAN TO ATTACK\nITS *OWN* PEOPLE.'); if (kk > 0.55) k.card(ctx, 'AND BLAME CUBA', { y: 920, bg: '#c8202a', size: 40 }); }; return k.cam([1.0 - kk * 0.6, 1.8, 4.6 - kk * 0.6], [0, 1.15, 0.2], 44); },
    when: (t, kk) => { inWar(); gen[0].pose('interact', t); gen[1].pose('talk', t); gen[2].pose('idle', t); ov = (ctx) => { c1(ctx, 'THE PENTAGON · 1962', '#2a5aaa', 34); if (kk > 0.45) c2(ctx, 'WANTED: A REASON FOR WAR', '#c8202a', 28); k.vignette(ctx, 0.5); }; return k.cam([-2.2 + kk * 0.6, 2.7, 3.6], [0, 0.85, 0.4], 44); },
    name: (t, kk) => { inWar(); show(big); const u = clamp(kk * 2.5); big.scale.setScalar(0.5 + u * 0.5); big.rotation.z = (1 - u) * 0.5; ov = (ctx) => { c1(ctx, '📁 CODE NAME', '#1a1d22', 36); k.vignette(ctx, 0.75); }; return k.cam([0.2, 1.35, 5.8 - kk * 0.4], [0, 1.25, 1.4], 36); },
    ship: (t, kk) => { k.only(sea); show(usn); hide(liner, drone); const u = clamp((kk - 0.45) / 0.55); usn.position.y = -u * 0.45; usn.rotation.z = -u * 0.12; ov = (ctx) => { c1(ctx, 'IDEA 1: SINK OUR SHIP 🚢', '#c8202a', 30); if (kk > 0.45) { flash(ctx, Math.max(0, 1 - (kk - 0.45) * 5)); k.boom(ctx, clamp((kk - 0.45) / 0.45), 380, 700, 'BOOM!'); } if (kk > 0.65) c2(ctx, 'BLAME: CUBA', '#1a1d22', 36); }; return sk(k.cam([1.6 - kk * 0.6, 2.6, 7.0], [0.2, 1.1, -0.4], 46), day); },
    terror: (t, kk) => { k.only(city); show(...crowd, ...cars); crowd.forEach((p, i) => { p.position.set(-1.2 + i * 1.2, 0, 0.8 + kk * 1.4); p.rotation.y = 0; p.pose(kk > 0.3 ? 'run' : 'walk', t + i * 0.3); }); ov = (ctx) => { c1(ctx, 'IDEA 2: FAKE TERROR 💣', '#c8202a', 32); if (kk > 0.5) c2(ctx, 'MIAMI + WASHINGTON', '#1a1d22', 34); flash(ctx, Math.max(0, 0.6 - Math.abs(kk - 0.3) * 5), '#ffb040'); k.vignette(ctx, 0.6); }; return k.cam([1.0, 1.9, 6.6], [0, 1.0, -0.4], 46); },
    plane: (t, kk) => { k.only(sea); hide(usn); show(drone); const u = clamp((kk - 0.62) / 0.38); liner.visible = kk < 0.45; liner.position.set(-1.0 + kk * 2.4, 2.4, 0); drone.visible = kk >= 0.4 && kk < 0.78; drone.position.set(-1.6 + kk * 2.8, 1.7 + clamp((kk - 0.4) * 4) * 0.7, 0); ov = (ctx) => { c1(ctx, 'IDEA 3: SWAP THE PLANE ✈️', '#c8202a', 30); if (kk > 0.42) c2(ctx, 'EMPTY DRONE', '#1a1d22', 36); if (kk > 0.78) { flash(ctx, Math.max(0, 1 - (kk - 0.78) * 6)); k.boom(ctx, clamp((kk - 0.78) / 0.22), 420, 640, 'BOOM!'); } }; return sk(k.cam([0.4, 2.0, 6.6], [0, 2.1, 0], 46), day); },
    no: (t, kk) => { if (kk < 0.42) { inWar(); gen[1].pose('interact', t); ov = (ctx) => { c1(ctx, '✍️ SIGNED: 13 MARCH 1962', '#1a1d22', 30); c2(ctx, 'GEN. LEMNITZER', '#3f4a2c', 34); }; return k.cam([0.9, 1.8, 3.8], [0, 1.1, 0.3], 40); } k.only(oval); pres.pose('hithead', t); ov = (ctx) => { c1(ctx, "KENNEDY'S GOVERNMENT:", '#2a5aaa', 34); k.stamp(ctx, 'REJECTED', (kk - 0.55) * 3, 360, 880); }; return k.cam([0.7, 1.8, 4.2 - kk * 0.4], [0, 1.1, 0.4], 42); },
    twist: (t, kk) => { inWar(); hide(...gen); show(big); big.scale.setScalar(1); big.rotation.z = Math.sin(t * 1.5) * 0.02; ov = (ctx) => { k.counter(ctx, 'SECRET FOR', `${Math.round(clamp(kk * 2) * 35)} YEARS`, { y: 210 }); if (kk > 0.55) { k.card(ctx, '1997: DECLASSIFIED 🔓', { y: 345, bg: '#2a8a2a', size: 36 }); } k.vignette(ctx, 0.7); }; return k.cam([-0.5 + kk * 0.5, 1.4, 5.8 - kk * 0.5], [0, 1.25, 1.4], 38); },
    cta: (t, kk) => { inWar(); gen.forEach((p) => p.pose('idle', t)); ov = (ctx) => { k.vignette(ctx, 0.5); send(ctx, 'YOUR SECRET FILES', 'FRIEND 📁'); }; return k.cam([0, 1.9, 5.0], [0, 1.1, 0.2], 44); },
  };""", potential=10)
print('made', g['OUT'])
