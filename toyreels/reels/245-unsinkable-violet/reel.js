// 245-unsinkable-violet Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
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
  };
  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer'] });
