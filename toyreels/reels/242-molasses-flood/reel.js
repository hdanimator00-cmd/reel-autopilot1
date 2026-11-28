// 242-molasses-flood Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
STORY((k) => {
  const { T, PI } = k; let ov = null;
  const J = (o = {}) => k.LIB.human(Object.assign({ body: 'm', top: '#16161a', bottom: '#1c1c22', shoes: '#0a0a0c', hair: '#141010', hairStyle: 'short', skin: '#e3ad82', sleeves: true }, o));
  const chip = (s = 1) => { const g = new T.Group(); const b = new T.Mesh(new T.BoxGeometry(0.5, 0.06, 0.5), k.M('#1a1d22', 0.4, 0.4)); g.add(b); const c = new T.Mesh(new T.BoxGeometry(0.3, 0.07, 0.3), new T.MeshStandardMaterial({ color: '#7aff3a', emissive: '#4adf1a', emissiveIntensity: 1.4 })); c.position.y = 0.02; g.add(c);
    for (let i = 0; i < 6; i++) [-1, 1].forEach((sx) => { const p = new T.Mesh(new T.BoxGeometry(0.04, 0.02, 0.08), k.M('#d8c070', 0.3, 0.9)); p.position.set(-0.2 + i * 0.08, -0.01, sx * 0.27); g.add(p); }); g.scale.setScalar(s); return g; };
  const cash = (n = 6) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.BoxGeometry(0.32, 0.06, 0.16), k.M(i % 2 ? '#3a8a4a' : '#4a9a5a', 0.6)); m.position.set((i % 3) * 0.05, i * 0.065, (i % 2) * 0.03); m.castShadow = true; g.add(m); } return g; };
  const hide = (...a) => a.forEach((o) => { if (o) o.visible = false; }); const show = (...a) => a.forEach((o) => { if (o) o.visible = true; });
  const tag = (ctx, txt, y = 200, bg = '#1a1d22', size = 36) => k.card(ctx, txt, { y, bg, size });
  const green = (ctx, a = 0.1) => k.tint(ctx, '#4adf1a', a);

  const officeP = k.place(k.LIB.place.office()), street = k.place(k.LIB.place.street({ night: false })), park = k.place(k.LIB.place.park()), court = k.place(k.LIB.place.courtroom()), sky = k.place(k.LIB.place.room({ wall: '#dfe8ff', floor: 'tiles', window: false }));
  const desk = (pl, x, z) => { const t2 = new T.Mesh(new T.BoxGeometry(1.8, 0.08, 0.8), k.M('#6a4420', 0.5)); t2.position.set(x, 0.85, z); pl.add(t2); const f = new T.Mesh(new T.BoxGeometry(1.8, 0.8, 0.06), k.M('#5a3a1a', 0.5)); f.position.set(x, 0.42, z + 0.38); pl.add(f); return t2; };
  const paperStack = (pl, x, y, z, n = 8) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const p = new T.Mesh(new T.BoxGeometry(0.42, 0.02, 0.3), k.M('#f4f4f0', 0.8)); p.position.set((i % 2) * 0.02, i * 0.025, 0); p.rotation.y = (i % 3) * 0.05; g.add(p); } g.position.set(x, y, z); pl.add(g); return g; };
  const award = (pl, x, y, z) => { const g = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(0.12, 0.06, 0.25, 20), new T.MeshStandardMaterial({ color: '#ffd23f', metalness: 0.8, roughness: 0.25 })); c.position.y = 0.2; g.add(c); const b = new T.Mesh(new T.BoxGeometry(0.2, 0.08, 0.2), k.M('#2a2a2a', 0.5)); g.add(b); g.position.set(x, y, z); pl.add(g); return g; };
  const cat = (pl, x, z, s = 1) => { const g = new T.Group(); const M2 = k.M('#e8a03a', 0.7); const b = new T.Mesh(new T.SphereGeometry(0.22, 18, 14), M2); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.2; g.add(b); const h = new T.Mesh(new T.SphereGeometry(0.16, 18, 14), M2); h.position.set(0.28, 0.38, 0); g.add(h);
    [-1, 1].forEach((sz) => { const e = new T.Mesh(new T.ConeGeometry(0.06, 0.12, 8), M2); e.position.set(0.3, 0.55, sz * 0.08); g.add(e); const ey = new T.Mesh(new T.SphereGeometry(0.025, 8, 8), k.M('#1a1a1a', 0.3)); ey.position.set(0.42, 0.42, sz * 0.06); g.add(ey); });
    const tl = new T.Mesh(new T.CylinderGeometry(0.03, 0.02, 0.4, 8), M2); tl.position.set(-0.32, 0.35, 0); tl.rotation.z = 0.6; g.add(tl); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const rock = (pl, x, z, s, col = '#8a7a6a') => { const m = new T.Mesh(new T.DodecahedronGeometry(1, 0), k.M(col, 0.95)); m.position.set(x, s * 0.6, z); m.scale.set(s * 1.3, s, s); m.castShadow = m.receiveShadow = true; pl.add(m); return m; };
  const sapling = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 0.4, 8), k.M('#6a4420', 0.7)); st.position.y = 0.2; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), k.M('#3a9a3a', 0.8)); l.position.y = 0.45; g.add(l); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const bigTree = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.14 * s, 0.2 * s, 1.6 * s, 10), k.M('#6a4420', 0.7)); st.position.y = 0.8 * s; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.8 * s, 14, 12), k.M('#2f8a3a', 0.85)); l.position.y = 2.0 * s; g.add(l); g.position.set(x, 0, z); pl.add(g); return g; };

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
  };
  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer'] });
