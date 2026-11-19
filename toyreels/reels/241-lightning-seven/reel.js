// 241 toy true story: Roy Sullivan, struck by lightning 7 times (Guinness; NWS odds). Scroll stopper: a bolt hits the toy ranger, counter 1/7 ... 7/7, he gets up every time.
STORY((k) => {
  const { T, PI } = k; const pk = k.LIB.place.park({}); k.place(pk); const rm = k.LIB.place.room({ wall: '#2a2f3a' }); k.place(rm);
  const roy = k.add(k.LIB.human({ body: 'm', top: '#8a7a3a', bottom: '#4a4030', shoes: '#2a2018', hair: '#3b2414', hairStyle: 'short' }), [0, 0, 0], 0, pk);
  const hatM = new T.MeshStandardMaterial({ color: '#7a5a2a', roughness: 0.7 }); const hat = new T.Group(); const br = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.02, 24), hatM); hat.add(br); const cr = new T.Mesh(new T.CylinderGeometry(0.1, 0.12, 0.12, 16), hatM); cr.position.y = 0.07; hat.add(cr);
  hat.position.set(0, (roy.userData.headH || 1.4) + 0.02, 0); roy.add(hat);
  // a museum stand for the twist
  const ped = k.add(new T.Mesh(new T.BoxGeometry(0.7, 1.0, 0.7), new T.MeshStandardMaterial({ color: '#e8e4dc', roughness: 0.5 })), [0, 0.5, -0.6], 0, rm); const h2 = hat.clone(); h2.position.set(0, 1.06, -0.6); h2.scale.setScalar(1.6); rm.add(h2);
  const glass = new T.Mesh(new T.BoxGeometry(0.75, 0.6, 0.75), new T.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.18, roughness: 0.05 })); glass.position.set(0, 1.3, -0.6); rm.add(glass);
  // lightning bolt: zigzag of glowing segments from the sky to Roy's head
  const boltM = new T.MeshStandardMaterial({ color: '#fff6a8', emissive: '#fff2a0', emissiveIntensity: 4 }); const bolt = new T.Group(); pk.add(bolt);
  { let x = 0.3, y = 9; const pts = [[x, y]]; for (let i = 0; i < 9; i++) { y -= 0.85; x += (i % 2 ? -1 : 1) * 0.35; pts.push([x, y]); } pts.push([0, 1.6]);
    for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; const l = Math.hypot(x2 - x1, y2 - y1); const s = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, l, 6), boltM); s.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0); s.rotation.z = Math.atan2(x1 - x2, y2 - y1); bolt.add(s); } }
  const flashL = new T.PointLight('#e8f0ff', 0, 30); flashL.position.set(0, 5, 2); pk.add(flashL);
  let ov = null; const hitAt = [];
  const strike = (t, kk, times) => { // returns true while a bolt is on; Roy falls for a beat after each hit, then stands
    let on = false, down = false; times.forEach((a) => { if (kk > a && kk < a + 0.06) on = true; if (kk > a + 0.04 && kk < a + 0.2) down = true; });
    bolt.visible = on; flashL.intensity = on ? 40 : 0; roy.pose(down ? 'death' : 'idle', t); hat.visible = !down; return on; };
  const flash = (ctx, on) => { if (!on) return; ctx.save(); ctx.fillStyle = 'rgba(255,255,240,0.55)'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };
  const counter = (ctx, n) => k.counter(ctx, 'LIGHTNING STRIKES', `${n} / 7 ⚡`, { y: 170 });
  const storm = () => k.cam([0.4, 1.4, 4.2], [0, 1.2, 0], 44, { dark: true });
  const shots = {
    hook: (t, kk) => { k.only(pk); const on = strike(t, kk, [0.15, 0.55]); const n = kk < 0.15 ? 0 : kk < 0.55 ? 1 : 7; ov = (ctx) => { flash(ctx, on); counter(ctx, n); }; return storm(); },
    odds: (t, kk) => { k.only(pk); bolt.visible = false; flashL.intensity = 0; roy.pose('idle', t); ov = (ctx) => k.card(ctx, 'ODDS: ABOUT 1 IN A MILLION A YEAR', { y: 300, bg: '#2a6ae0', size: 32 }); return k.cam([2.2, 1.6, 5.5], [0, 1.0, 0], 46, { dark: true }); },
    ranger: (t, kk) => { k.only(pk); bolt.visible = false; flashL.intensity = 0; roy.pose('talk', t); ov = (ctx) => k.card(ctx, 'ROY SULLIVAN · PARK RANGER · VIRGINIA', { y: 300, bg: '#5a7a2a', size: 30 }); return k.cam([0.2, 1.5, 2.6], [0, 1.25, 0], 40); },
    strikes: (t, kk) => { k.only(pk); const on = strike(t, kk, [0.05, 0.38, 0.7]); const n = kk < 0.05 ? 0 : kk < 0.38 ? 1 : kk < 0.7 ? 2 : 3; const lab = ['1942 · TOENAIL', '1969 · EYEBROWS', '1972 · HAIR ON FIRE 🔥'][Math.max(0, n - 1)];
      ov = (ctx) => { flash(ctx, on); counter(ctx, n); if (n) k.card(ctx, lab, { y: 300, bg: '#d8402a', size: 34 }); }; return storm(); },
    more: (t, kk) => { k.only(pk); const on = strike(t, kk, [0.05, 0.3, 0.55, 0.78]); const n = 3 + [0.05, 0.3, 0.55, 0.78].filter((a) => kk > a).length; ov = (ctx) => { flash(ctx, on); counter(ctx, n); if (n === 7) k.card(ctx, '1977 · STILL ALIVE', { y: 300, bg: '#2a9d4a', size: 36 }); }; return k.cam([-1.6, 1.2, 3.8], [0, 1.2, 0], 46, { dark: true }); },
    twist: (t, kk) => { k.only(rm); bolt.visible = false; ov = (ctx) => { k.card(ctx, '🏆 GUINNESS WORLD RECORDS', { y: 200, bg: '#c8901a', size: 40 }); if (kk > 0.45) k.card(ctx, 'HIS BURNED HATS → MUSEUM', { y: 300, bg: '#1a1a1a', size: 34 }); }; return k.cam([0.6, 1.5, 2.4], [0, 1.1, -0.6], 42); },
    outro: (t, kk) => { k.only(pk); const on = strike(t, kk, [0.3]); ov = (ctx) => { flash(ctx, on); k.big(ctx, '7 / 7 ⚡ STILL STANDING', { y: 240, size: 52, col: '#ffd23f' }); k.card(ctx, 'SEND TO THE UNLUCKIEST PERSON 👇', { y: 1185, bg: '#d8504a', size: 30 }); }; return storm(); },
  };
  return { shots, lens: 28, minDist: 2.2, sky: '#3a4258', over: (ctx) => { if (ov) ov(ctx); ov = null; },
    score: (kit, at) => { [['hook', 0.15], ['hook', 0.55]].forEach(() => {}); ['hook', 'strikes', 'more', 'outro'].forEach((s) => kit.play('impact', at(s, 0.6), { gain: 0.5 })); kit.play('ding', at('twist', 0.4), { gain: 0.5 }); } };
}, { assets: ['mini/male-a', 'humans/ual1'] });
