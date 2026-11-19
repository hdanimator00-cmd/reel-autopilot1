// p3d-049 Musclyth premium 3D (converted from pulsereels 049, Why #12): why muscles cramp. Calf cramp with electric zaps in the
// dark gym, salt + water on pedestals ("weaker than you think"), inside the muscle: the ON nerve gets louder, the OFF nerve fades,
// fibres lock up, a pickle jar vs water timer (Miller 2010: ~85 s vs ~134 s), a taste reflex running from the mouth down to the calf,
// and the stretch that brings the OFF signal back. Kit: pulse3d.js.
STORY((k) => {
  const P = PULSE3D(k), C = P.C;
  const gym = P.gym(), man = gym.man;
  const mid = (a, b) => a.map((x, i) => x * 0.55 + b[i] * 0.45);
  const calf = () => mid(P.bonePos(man, 'calf_l', gym), P.bonePos(man, 'foot_l', gym));
  // inside the muscle: two nerves come in, ON (orange) and OFF (blue)
  const mus = P.fibreWorld();
  const on = P.nerve(mus, [[-1.5, 3.1, 7], [-0.9, 2.7, 2], [-0.4, 2.35, -3], [-0.1, 2.1, -10]], '#ffb21a', 22, 0.12);
  const off = P.nerve(mus, [[1.5, 1.4, 7], [0.9, 1.6, 2], [0.4, 1.8, -3], [0.1, 1.95, -10]], '#3ad0ff', 22, 0.12);
  // studio: salt + water, then pickle jar + water bottle
  const st = P.studio();
  const salt = P.pedestals(st, [[C.red, P.shaker()], [C.cyan, P.bottle()]], 1.15);
  const race = P.pedestals(st, [[C.gold, P.jar()], [C.cyan, P.bottle()]], 1.15);
  const show = (arr, v) => arr.forEach((p) => { p.visible = v; });
  // the reflex path: mouth -> brain -> spine -> calf (built once the pose is set)
  let reflexPts = null;
  const path = () => { const hd = P.bonePos(man, 'Head', gym), sp = P.bonePos(man, 'spine_03', gym), pe = P.bonePos(man, 'pelvis', gym), th = P.bonePos(man, 'thigh_l', gym), ca = calf();
    return [[hd[0] + 0.03, hd[1] + 0.04, hd[2] + 0.12], [hd[0], hd[1] + 0.16, hd[2] + 0.02], [sp[0], sp[1], sp[2] + 0.06], [pe[0], pe[1], pe[2] + 0.06], [th[0], th[1] - 0.15, th[2] + 0.06], [ca[0], ca[1], ca[2] + 0.06]]; };
  let ov = null;
  const fx = (ctx, t, a) => { const [x, y] = P.screen(gym, calf()); P.glow2d(ctx, x, y, 120 * (0.9 + 0.15 * Math.sin(t * 14)), '255,40,20', a); P.zap2d(ctx, x, y, 140, t, a); };
  const shots = {
    hook: (t, kk) => { k.only(gym); man.pose('kneel', 0.6);
      ov = (ctx) => { fx(ctx, t, 1); P.hook(ctx, 'WHY DO MUSCLES\n*CRAMP*?', kk > 0.35 ? 'WHY DOES THIS HAPPEN? #12' : null); }; return k.cam([2.0 - kk * 0.4, 0.75, 3.4 - kk * 0.4], [0, 0.95, 0], 42, { blur: 4, tight: true }); },
    salt: (t, kk) => { k.only(st); show(salt, true); show(race, false); salt.forEach((p, i) => { p.ic.rotation.y = t * 0.9 + i; p.ic.position.y = 0.6 + Math.sin(t * 2 + i) * 0.04; });
      ov = (ctx) => { k.card(ctx, 'SALT? WATER?', { y: 200, bg: C.deep, size: 44 }); if (kk > 0.45) k.card(ctx, 'EVIDENCE: WEAKER THAN YOU THINK', { y: 300, bg: '#2a2d36', size: 30, at: 0, t: (kk - 0.45) * 8 }); k.vignette(ctx, 0.55); };
      return k.cam([0, 1.5 - kk * 0.2, 5.0 - kk * 0.5], [0, 0.95, 0], 44, { blur: 2, tight: true }); },
    signal: (t, kk) => { k.only(mus); mus.update(t, { contract: kk * 0.35 }); on.update(t, 0.35 + kk * 0.65, 0.5 + kk); off.update(t, 1 - kk * 0.8, 1 - kk * 0.75);
      ov = (ctx) => { k.card(ctx, 'ON SIGNAL ↑ LOUDER', { y: 190, bg: '#d0501a', size: 34 }); if (kk > 0.4) k.card(ctx, 'OFF SIGNAL ↓ WEAKER', { y: 285, bg: '#1a6a9a', size: 34, at: 0, t: (kk - 0.4) * 8 }); k.vignette(ctx, 0.6); };
      return k.cam([0.6, 2.4, 9 - kk * 1.5], [0, 2, -4], 46, { blur: 3, tight: true }); },
    stuck: (t, kk) => { k.only(mus); const u = Math.min(1, kk * 2.5); mus.update(t, { contract: 0.35 + u * 0.65, shake: u }); on.update(t, 1, 2); off.update(t, 0.15, 0.2);
      ov = (ctx) => { k.big(ctx, 'STUCK ON', { y: 250, col: '#ff3a2a', size: 110 }); k.counter(ctx, 'MUSCLE CONTRACTION', `${Math.round(35 + u * 65)}%`, { y: 420 }); k.vignette(ctx, 0.7); };
      const sh = u * 0.05; return k.cam([0.4 + Math.sin(t * 41) * sh, 2.3 + Math.cos(t * 37) * sh, 6.8 - kk * 0.8], [0, 2, -4], 46, { blur: 3, tight: true }); },
    pickle: (t, kk) => { k.only(st); show(salt, false); show(race, true); race.forEach((p, i) => { p.ic.rotation.y = t * 0.8 + i * 2; p.ic.position.y = 0.55 + Math.sin(t * 2 + i) * 0.04; });
      const c = Math.min(1, kk * 1.6);
      ov = (ctx) => { k.counter(ctx, 'CRAMP STOPPED IN', kk < 0.1 ? '…' : `${Math.round(c * 85)} s`, { y: 190 }); if (kk > 0.68) { P.label(ctx, 'PICKLE JUICE', 215, 330, C.gold, 34); P.label(ctx, '~85 s', 215, 385, '#ffffff', 50); P.label(ctx, 'WATER', 505, 330, C.cyan, 34); P.label(ctx, '~134 s', 505, 385, '#ffffff', 50); } k.vignette(ctx, 0.55); };
      return k.cam([0, 1.6, 5.0 - kk * 0.4], [0, 0.95, 0], 44, { blur: 2, tight: true }); },
    reflex: (t, kk) => { k.only(gym); man.pose('idle', t); const pts = path(); const [cx, cy] = P.screen(gym, pts[pts.length - 1]);
      ov = (ctx) => { P.path2d(ctx, gym, pts, t, '#ffd23f', Math.min(1, kk * 4)); P.glow2d(ctx, cx, cy, 90, '60,190,255', Math.min(1, kk * 2)); k.card(ctx, 'TOO FAST FOR SALT', { y: 190, bg: C.deep, size: 34 }); if (kk > 0.4) k.card(ctx, 'TASTE → NERVE REFLEX', { y: 285, bg: '#b8861a', size: 34, at: 0, t: (kk - 0.4) * 8 }); k.vignette(ctx, 0.5); };
      return k.cam([1.3 - kk * 0.3, 1.25, 3.1 - kk * 0.3], [0, 1.0, 0], 40, { blur: 3 }); },
    stretch: (t, kk) => { k.only(mus); const u = Math.min(1, kk * 1.8); mus.update(t, { contract: 0.4 * (1 - u), relax: u, shake: 0.3 * (1 - u) }); on.update(t, 0.6 - u * 0.4, 1 - u * 0.6); off.update(t, 0.3 + u * 0.7, 0.4 + u * 1.2);
      ov = (ctx) => { k.card(ctx, 'GENTLY STRETCH IT', { y: 190, bg: '#1a6a9a', size: 40 }); if (kk > 0.45) k.card(ctx, 'OFF SIGNAL BACK ON ✓', { y: 290, bg: '#1f8a4c', size: 34, at: 0, t: (kk - 0.45) * 8 }); k.vignette(ctx, 0.6); };
      return k.cam([-1.2, 3.0, 8.5 - kk], [0, 2, -4], 46, { blur: 3, tight: true }); },
    next: (t, kk) => { k.only(gym); gym.curl(t);
      ov = (ctx) => { k.card(ctx, 'NEXT: WHY SORENESS HITS 2 DAYS LATER', { y: 240, bg: C.deep, size: 28 }); k.vignette(ctx, 0.5); }; return k.cam([1.2, 1.5, 3.4], [0, 1.25, 0], 40, { blur: 4 }); },
  };
  const score = (kit, at) => { kit.play('buzz', at('hook', 0.1), { gain: 0.18 }); kit.play('pop', at('salt', 0.2), { gain: 0.3 }); kit.play('riser', at('stuck', -0.9), { gain: 0.25 }); kit.play('impact', at('stuck', 0.05), { gain: 0.35 });
    for (let i = 0; i < 6; i++) kit.play('tick', at('pickle', 0.4 + i * 0.4), { gain: 0.22 }); kit.play('ding', at('stretch', 1.6), { gain: 0.3 }); kit.play('pop', at('next', 0.1), { gain: 0.3 }); };
  return Object.assign({ shots, score, over: (ctx) => { if (ov) ov(ctx); ov = null; } }, P.look);
}, { assets: P3D_ASSETS });
