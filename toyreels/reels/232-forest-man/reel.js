// 232-forest-man Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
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

  const jp = k.add(J({ top: '#3a8a4a', bottom: '#d8d0b8', hair: '#1a0a04', h: 1.65, skin: '#b07a50' }), [0, 0, 0.6], -0.3, park);
  const saps = []; for (let i = 0; i < 24; i++) saps.push(sapling(park, -2.6 + (i % 6) * 1.0, -2.4 + Math.floor(i / 6) * 0.8, 1));
  const trees = []; for (let i = 0; i < 14; i++) trees.push(bigTree(park, -3 + (i % 7) * 1.0, -3.2 + Math.floor(i / 7) * 1.2, 0.8 + (i % 3) * 0.15));
  const deer = k.LIB.animal('deer', { h: 1.1 }); deer.position.set(1.6, 0, -0.6); deer.rotation.y = -1.2; park.add(deer);
  const grow = (u) => { saps.forEach((s, i) => { s.visible = u > i / 30; s.scale.setScalar(0.6 + u); }); trees.forEach((g, i) => { g.visible = u > 0.6 + i * 0.02; }); };
  const shots = {
    hook: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'ONE MAN PLANTED A\nWHOLE *FOREST*.'); }; return k.cam([2.4 - kk, 2.2, 4.6], [0, 1.0, -1.4], 46); },
    sand: (t, kk) => { k.only(park); grow(0); deer.visible = false; jp.pose('walk', t); ov = (ctx) => { k.card(ctx, '1979 · ASSAM 🇮🇳', { y: 200, bg: '#e8a03a', size: 36 }); if (kk > 0.45) k.card(ctx, 'A BARE SANDBAR', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([0, 2.6, 5.0 - kk], [0, 0.6, -1.0], 46); },
    snakes: (t, kk) => { k.only(park); grow(0); deer.visible = false; jp.pose('kneel', 0.6); ov = (ctx) => { k.card(ctx, '🐍 NO SHADE', { y: 200, bg: '#c8202a', size: 38 }); k.vignette(ctx, 0.6); }; return k.close(jp, { d: 3.2, side: 0.4 }); },
    start: (t, kk) => { k.only(park); grow(kk * 0.15); deer.visible = false; jp.pose('pickup', t); ov = (ctx) => { k.counter(ctx, 'TREES', `${Math.round(1 + kk * 30)}`, { y: 200 }); }; return k.cam([1.6, 1.4, 2.6], [0, 0.6, -0.6], 42); },
    years: (t, kk) => { k.only(park); grow(0.15 + kk * 0.4); deer.visible = false; jp.pose('walk', t); ov = (ctx) => { k.counter(ctx, 'YEAR', `${Math.round(1979 + kk * 30)}`, { y: 200 }); if (kk > 0.5) k.card(ctx, '💧 WATER BY HAND', { y: 330, bg: '#2a5aaa', size: 34 }); }; return k.cam([-2.0, 2.0, 3.6], [0, 0.8, -1.2], 46); },
    forest: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('celebrate', t); ov = (ctx) => { k.card(ctx, '> 1,000 FOOTBALL FIELDS', { y: 200, bg: '#2a8a2a', size: 32 }); if (kk > 0.4) k.card(ctx, '🐘 🦌 🐅 LIVE HERE', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([0, 3.4, 6.4 - kk], [0, 0.8, -1.6], 48); },
    award: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('idle', t); ov = (ctx) => { k.card(ctx, '2015 · PADMA SHRI 🏅', { y: 200, bg: '#c8a020', size: 36 }); if (kk > 0.45) k.big(ctx, 'THE FOREST MAN', { y: 340, size: 64, col: '#7aff3a' }); }; return k.close(jp, { d: 3.6, side: 0.3 }); },
    cta: (t, kk) => { k.only(park); grow(1); deer.visible = true; ov = (ctx) => { k.big(ctx, 'ONE TREE A DAY.', { y: 300, size: 60 }); k.card(ctx, 'COULD YOU? COMMENT 👇', { y: 1000, bg: '#1a1d22', size: 34 }); }; return k.cam([2.4, 2.4, 5.0], [0, 1.0, -1.4], 46); },
  };
  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer'] });
