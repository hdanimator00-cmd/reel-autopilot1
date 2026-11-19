  // ==================== The higher powers: hell's gym (owner-approved replacement, 15 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#6a1a1a',
    captions: { keys: { hell: 'r', gym: 'o', forever: 'r', thrilled: 'g', free: 'g', legs: 'r', uphill: 'o', mirrors: 'y', fire: 'r', begging: 'o' } },
    beats: ({ V }) => {
      const bar = (S, x, z, lift) => { S.box((p) => add(p, [x, 0.9 + lift, z]), 0.9, 0.03, 0.03, [80, 80, 90], { bevel: 0.3 }); for (const sx of [-0.45, 0.45]) S.box((p) => add(p, [x + sx, 0.9 + lift, z]), 0.05, 0.16, 0.16, [30, 30, 36], { bevel: 0.3 }); };
      const sinner = (x, z, rot, ex) => ['prisoner', x, z, rot, ex];
      return {
        hook: { set: 'hell', cam: 'mid', shake: V('hook', 'forever'),
          cast: [['devil', 0, -0.2, 0, (t) => ({ hold: 'pitchfork', arms: [t > V('hook', 'gym') ? 2.2 : 0.4, 0.3], mouth: 'grin' })]],
          tags: [[0, 2.45, -0.4, 'HELL GYM', V('hook', 'gym'), 'red'], [0, 0.35, 0.6, 'MEMBERSHIP: FOREVER', V('hook', 'forever'), 'orange', 1.4]], sfx: [['buzz', V('hook', 'forever'), { gain: 0.4 }]] },
        signup: { set: 'hell', cam: 'wide',
          cast: [-1.3, 0, 1.3].map((x, i) => sinner(x, 0.1 + (i % 2) * 0.3, -0.3 * (i - 1), (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 6 + i)) * 0.08 }))),
          tags: [[0, 0.35, 0.6, 'FREE! NO CONTRACT', V('signup', 'free'), 'green', 1.4]], sfx: [['ding', V('signup', 'free'), { f: 'C6', gain: 0.4 }]] },
        legs: { set: 'hell', cam: 'mid', shake: V('legs', 'every'),
          props: (S, t) => bar(S, 0, 0.1, Math.abs(Math.sin(t * 3)) * 0.3),
          cast: [sinner(0, 0.1, 0, (t) => ({ arms: [1.6, 1.6], mouth: 'o', eyes: 'wide', sweat: true, s: 1 - Math.abs(Math.sin(t * 3)) * 0.05 }))],
          tags: [[-0.9, 2.3, -0.3, 'MON: LEGS', V('legs', 'monday'), 'red'], [0.9, 2.3, -0.3, 'TUE: LEGS', V('legs', 'tuesday'), 'red'], [0, 0.35, 0.6, 'EVERY DAY: LEGS', V('legs', 'every'), 'orange', 1.4]] },
        tread: { set: 'hell', cam: 'low',
          props: (S) => S.box((p) => add(rotX(p, -0.35), [0, 0.3, 0]), 0.8, 0.06, 1.6, [40, 40, 46], { bevel: 0.3 }),
          cast: [sinner(0, 0.1, 0, (t) => ({ walk: t * 12, arms: [0.9, -0.9], mouth: 'o', sweat: true }))],
          tags: [[0, 2.4, -0.4, 'UPHILL ↗', V('tread', 'uphill'), 'orange'], [0, 0.35, 0.6, 'BOTH WAYS', V('tread', 'both'), 'red']] },
        mirror: { set: 'hell', cam: 'mid',
          props: (S) => S.box((p) => add(p, [0.9, 1.3, -0.4]), 0.8, 1.6, 0.04, [180, 210, 230], { bevel: 0.2 }),
          cast: [sinner(-0.5, 0.1, 0.5, { mouth: 'frown', eyes: 'angry' }), [null, 0.9, -0.35, Math.PI, { mouth: 'grin', hold: 'torch', suit: true }]],
          tags: [[0.9, 2.45, -0.5, 'THE YOU WHO SKIPPED', V('mirror', 'version'), 'yellow', 1.6]] },
        twist: { set: 'hell', cam: 'wide',
          cast: [-1.2, 0, 1.2].map((x, i) => sinner(x, 0.2, 0, { arms: [2.6, 2.6], mouth: 'o', eyes: 'wide', sweat: true })).concat([['devil', 0.2, -1.2, 0, { arms: [0.4, 1.4], mouth: 'evil' }]]),
          tags: [[0, 0.35, 0.6, 'BACK TO THE FIRE, PLEASE', V('twist', 'begging'), 'red', 1.7]], sfx: [['error', V('twist', 'begging'), { gain: 0.4 }]],
          over: (ctx, W, H_) => { ctx.fillStyle = 'rgba(255,40,20,0.10)'; ctx.fillRect(0, 0, W, H_); } },
        cta: { set: 'hell', cam: 'wide',
          cast: [['devil', 0, -0.4, 0, (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.06 })]],
          tags: [[0, 0.35, 0.6, 'COMMENT ↓', V('cta', 'choose'), 'red']] },
      };
    },
  });
