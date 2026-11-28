// 244-iron-rod Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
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
  };
  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer'] });
