// p3d-058 Musclyth premium 3D (converted from pulsereels 058, Muscle Building part 14): does cardio kill your gains?
// The lifter running on a neon treadmill in the dark gym, muscle fibres "under attack" (interference effect), a 3D chart
// (Schumann 2022: lifting alone vs lifting + cardio, same growth), a jump with the power meter dipping, a draining battery,
// four tip pedestals, and a beating heart. Kit: pulse3d.js.
STORY((k) => {
  const { T, PI } = k; const P = PULSE3D(k), C = P.C;
  const gym = P.gym({ dumbbell: false }), man = gym.man;
  const tm = k.add(P.treadmill(), [-0.9, 0, 0], PI, gym);
  const onTread = () => { man.position.set(-0.9, 0.18, 0); man.rotation.y = 0; }, offTread = () => { man.position.set(0.7, 0, 0.2); man.rotation.y = -0.35; };
  const mus = P.fibreWorld(); const attack = P.cloud(mus, 150, '#ff8a1a', 0.2);
  const swarm = (t, a) => { for (let i = 0; i < attack.n; i++) { const u = (t * 0.45 + i / attack.n) % 1, an = i * 2.399, r = 0.4 + (i % 7) * 0.3; attack.put(i, Math.cos(an + u) * r, 2 + Math.sin(an + u) * r, 7 - u * 16); } attack.flush(); attack.material.opacity = a; };
  const st = P.studio();
  const bars = P.bars(st, ['#3ad0ff', '#ff6a1a'], 1.4, 0.8);
  const clock = new T.Group(); { const r = new T.Mesh(new T.TorusGeometry(0.22, 0.04, 10, 40), P.EM('#cfe0ff', 0.8)); clock.add(r); const h1 = new T.Mesh(new T.BoxGeometry(0.03, 0.15, 0.03), P.EM('#ffffff', 1)); h1.position.y = 0.07; clock.add(h1); const h2 = new T.Mesh(new T.BoxGeometry(0.11, 0.03, 0.03), P.EM('#ffffff', 1)); h2.position.x = 0.05; clock.add(h2); }
  const egg = new T.Mesh(new T.SphereGeometry(0.2, 24, 16), k.M('#f4f0e4', 0.4)); egg.scale.set(0.8, 1, 0.8);
  const mini = P.heart(); mini.scale.setScalar(0.32);
  const peds = P.pedestals(st, [[C.orange, P.dumbbell(1.5)], [C.red, mini], [C.blue, clock], [C.green, egg]], 0.95);
  peds[0].ic.rotation.z = PI / 2;
  const heart = P.heart(); heart.position.set(0, 1.2, 0); heart.scale.setScalar(0.8); st.add(heart);
  const heartL = new T.PointLight('#ff2a40', 1, 6); heartL.position.set(0, 1.2, 1.6); st.add(heartL);
  const showStudio = (b, p, h) => { bars.show(b); peds.forEach((x) => { x.visible = p; }); heart.visible = heartL.visible = h; };
  let ov = null;
  const shots = {
    hook: (t, kk) => { k.only(gym); onTread(); man.pose('run', t); tm.update(t, 1.2);
      ov = (ctx) => P.hook(ctx, 'DOES CARDIO\n*KILL* YOUR GAINS?', kk > 0.4 ? 'MUSCLE BUILDING • PART 14' : null); return k.cam([1.6 - kk * 0.3, 1.25, 2.4 - kk * 0.3], [-0.9, 1.15, 0], 42, { blur: 4, tight: true }); },
    fear: (t, kk) => { k.only(mus); mus.update(t, { tear: Math.min(1, kk * 2), shake: 0.25 }); swarm(t, 1);
      ov = (ctx) => { k.card(ctx, 'CARDIO EATS MUSCLE?', { y: 190, bg: C.deep, size: 40 }); if (kk > 0.4) k.card(ctx, '"THE INTERFERENCE EFFECT"', { y: 290, bg: '#2a2d36', size: 32, at: 0, t: (kk - 0.4) * 8 }); k.vignette(ctx, 0.6); };
      return k.cam([0.6, 2.4, 9 - kk * 1.2], [0, 2, -4], 46, { blur: 3, tight: true }); },
    review: (t, kk) => { k.only(st); showStudio(true, false, false); const g = Math.min(1, kk * 1.8); bars.grow([1.6, 1.6], g); const lp = bars.map((b) => P.screen(st, [b.position.x, b.scale.y + 0.3, 0]));
      ov = (ctx) => { k.card(ctx, 'BIG 2022 REVIEW', { y: 190, bg: '#1a6a9a', size: 40 }); P.label(ctx, 'LIFT ONLY', lp[0][0], lp[0][1], C.cyan, 34); P.label(ctx, 'LIFT + CARDIO', lp[1][0], lp[1][1] - 40, C.orange, 34);
        if (kk > 0.6) k.card(ctx, 'SAME MUSCLE GROWTH ✓', { y: 300, bg: '#1f8a4c', size: 36, at: 0, t: (kk - 0.6) * 8 }); k.vignette(ctx, 0.5); };
      return k.cam([0, 1.8, 6.4 - kk * 0.4], [0, 1.3, 0], 44, { blur: 2, tight: true }); },
    power: (t, kk) => { k.only(gym); offTread(); man.pose('jump', t * 0.9); tm.update(t, 0);
      ov = (ctx) => { const v = 100 - Math.min(1, kk * 2) * 12; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.roundRect(160, 120, 400, 120, 22); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.font = '900 28px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('EXPLOSIVE POWER', 360, 160);
        ctx.fillStyle = '#2a2d36'; ctx.fillRect(195, 185, 330, 26); ctx.fillStyle = kk > 0.3 ? '#ff6a1a' : '#3ee08a'; ctx.fillRect(195, 185, 330 * v / 100, 26); ctx.restore();
        P.label(ctx, '↓ A LITTLE', 360, 290, '#ff6a1a', 44); if (kk > 0.55) k.card(ctx, 'MOSTLY WITH RUNNING', { y: 390, bg: C.deep, size: 34, at: 0, t: (kk - 0.55) * 8 }); k.vignette(ctx, 0.5); };
      return k.cam([2.4, 1.1, 3.8], [0.5, 1.45, 0], 44, { blur: 3, tight: true }); },
    much: (t, kk) => { k.only(gym); onTread(); man.pose('sprint', t); tm.update(t, 2); const lv = 1 - Math.min(1, kk * 1.3) * 0.9;
      ov = (ctx) => { P.battery2d(ctx, 590, 560, lv, 'ENERGY'); k.card(ctx, 'TOO TIRED?', { y: 190, bg: C.deep, size: 40 }); if (kk > 0.45) k.card(ctx, 'EATING TOO LITTLE?', { y: 290, bg: '#b8861a', size: 36, at: 0, t: (kk - 0.45) * 8 }); k.vignette(ctx, 0.5); };
      return k.cam([2.3, 1.2, 3.0 - kk * 0.3], [-0.2, 1.0, 0], 42, { blur: 3, tight: true }); },
    plan: (t, kk) => { k.only(st); showStudio(false, true, false); peds.forEach((p, i) => { p.visible = kk > i * 0.2; if (p.ic) { p.ic.rotation.y = t * 1.2; p.ic.position.y = 0.95 + Math.sin(t * 2 + i) * 0.05; } });
      ov = (ctx) => { ['1. LIFT FIRST', '2. CARDIO: MODERATE', '3. ANOTHER DAY / HOURS APART', '4. EAT ENOUGH'].forEach((s, i) => { if (kk > i * 0.2) k.card(ctx, s, { y: 170 + i * 78, bg: ['#ff6a1a', '#c8101e', '#2a5aaa', '#1f8a4c'][i], size: 32 }); }); };
      return k.cam([0, 2.7, 7.4], [0, 0.55, 0], 50, { blur: 2, tight: true }); },
    bonus: (t, kk) => { k.only(st); showStudio(false, false, true); heart.rotation.y = Math.sin(t * 0.8) * 0.5; const b = heart.beat(t, 72); heartL.intensity = 0.6 + b * 2;
      ov = (ctx) => { k.card(ctx, 'BONUS: STRONGER HEART', { y: 190, bg: C.deep, size: 38 }); if (kk > 0.45) k.card(ctx, 'BETTER RECOVERY BETWEEN SETS', { y: 290, bg: '#1a6a9a', size: 30, at: 0, t: (kk - 0.45) * 8 }); k.vignette(ctx, 0.6); };
      return k.cam([0, 1.5, 5.0 - kk * 0.5], [0, 1.45, 0], 44, { blur: 2, tight: true }); },
    next: (t, kk) => { k.only(gym); offTread(); man.rotation.y = 0.25; man.pose('idle', t); tm.update(t, 0);
      ov = (ctx) => { k.card(ctx, 'NEXT: DOES THE MIND-MUSCLE CONNECTION WORK?', { y: 240, bg: C.deep, size: 25 }); k.vignette(ctx, 0.5); }; return k.cam([1.9, 1.5, 3.6], [0.6, 1.2, 0], 40, { blur: 4 }); },
  };
  const score = (kit, at) => { kit.play('pop', at('hook', 1.6), { gain: 0.25 }); kit.play('buzz', at('fear', 0.3), { gain: 0.15 }); kit.play('riser', at('review', 0.2), { gain: 0.2 }); kit.play('ding', at('review', 3.2), { gain: 0.3 });
    kit.play('jump', at('power', 0.3), { gain: 0.25 }); kit.play('error', at('much', 2.4), { gain: 0.18 }); for (let i = 0; i < 4; i++) kit.play('pop', at('plan', 0.1 + i * 1.2), { gain: 0.25 });
    for (let i = 0; i < 5; i++) kit.play('thud', at('bonus', i * 60 / 72), { gain: 0.3 }); kit.play('pop', at('next', 0.1), { gain: 0.3 }); };
  return Object.assign({ shots, score, over: (ctx) => { if (ov) ov(ctx); ov = null; } }, P.look);
}, { assets: P3D_ASSETS });
