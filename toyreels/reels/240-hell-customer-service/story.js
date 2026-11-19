  // ==================== The higher powers: hell's customer service (owner picked, 16 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#6a1a1a',
    captions: { keys: { hell: 'r', billion: 'o', ringtone: 'y', forever: 'r', complain: 'o', louder: 'r', ghosted: 'r', refund: 'g', credit: 'o', survey: 'y', year: 'r', hold: 'o' } },
    beats: ({ V }) => {
      const phone = (S, x, z) => { S.box((p) => add(p, [x, 0.95, z]), 0.5, 0.12, 0.35, [30, 30, 36], { bevel: 0.3 }); S.box((p) => add(p, [x, 1.05, z - 0.05]), 0.5, 0.08, 0.1, [200, 30, 30], { bevel: 0.3 }); };
      const desk = (S, x, z) => S.box((p) => add(p, [x, 0.45, z]), 1.4, 0.9, 0.6, [90, 30, 20], { bevel: 0.2 });
      const sinner = (x, z, rot, ex) => ['prisoner', x, z, rot, ex];
      return {
        hook: { set: 'hell', cam: 'mid', shake: V('hook', 'billion'),
          props: (S) => phone(S, 0.6, 0.2),
          cast: [sinner(-0.2, 0.1, 0.3, (t) => ({ arms: [1.9, 0.3], mouth: 'o', eyes: 'wide' }))],
          tags: [[0, 2.45, -0.4, 'HELL HELPLINE', V('hook', 'hell'), 'red'], [0, 0.35, 0.6, 'CALLER #4,000,000,000', V('hook', 'billion'), 'orange', 1.8]], sfx: [['buzz', V('hook', 'billion'), { gain: 0.4 }]] },
        music: { set: 'hell', cam: 'close', shake: V('music', 'loud'),
          cast: [sinner(0, 0.1, 0, (t) => ({ arms: [2.6, 2.6], mouth: 'frown', eyes: 'angry', bob: Math.abs(Math.sin(t * 9)) * 0.05 }))],
          tags: [[0, 2.3, -0.3, '♪ YOUR RINGTONE ♪', V('music', 'ringtone'), 'yellow', 1.4], [0, 0.35, 0.6, 'ON LOUD. FOREVER.', V('music', 'forever'), 'red', 1.5]] },
        press: { set: 'hell', cam: 'mid',
          cast: [sinner(0, 0.1, 0, { arms: [1.6, 0.3], mouth: 'flat', eyes: 'tired' })],
          tags: [[-0.8, 2.3, -0.3, '1 = COMPLAIN', V('press', 'one'), 'orange', 1.2], [0.8, 2.3, -0.3, '2 = LOUDER', V('press', 'louder'), 'red', 1.1]], sfx: [['ding', V('press', 'one'), { f: 'C6', gain: 0.3 }], ['ding', V('press', 'two'), { f: 'E6', gain: 0.3 }]] },
        agent: { set: 'hell', cam: 'wide',
          props: (S) => { desk(S, 0.9, -0.5); phone(S, 0.9, -0.5); },
          cast: [sinner(-0.9, 0.2, 0.6, { arms: [0.4, 0.4], mouth: 'o', eyes: 'wide', sweat: true }), [null, 0.9, -0.9, Math.PI * 0.95, { mouth: 'grin', suit: true }]],
          tags: [[0.9, 2.45, -0.8, 'THE ONE YOU GHOSTED 👻', V('agent', 'ghosted'), 'red', 1.8]], sfx: [['error', V('agent', 'ghosted'), { gain: 0.35 }]] },
        refund: { set: 'hell', cam: 'mid',
          cast: [['devil', 0.6, -0.2, -0.3, (t) => ({ hold: 'pitchfork', arms: [0.4, 1.8], mouth: 'grin' })], sinner(-0.7, 0.2, 0.4, { arms: [1.2, 1.2], mouth: 'o' })],
          tags: [[-0.7, 2.3, -0.3, 'REFUND?', V('refund', 'refund'), 'green'], [0, 0.35, 0.6, 'STORE CREDIT: MORE HELL', V('refund', 'credit'), 'orange', 1.8]] },
        twist: { set: 'hell', cam: 'close', shake: V('twist', 'year'),
          cast: [sinner(0, 0.1, 0, { arms: [2.6, 2.6], mouth: 'o', eyes: 'wide', sweat: true })],
          tags: [[0, 2.35, -0.3, 'RATE US 1-10 ⭐', V('twist', 'rate'), 'yellow', 1.4], [0, 0.35, 0.6, 'EVERY ANSWER: +1 YEAR', V('twist', 'year'), 'red', 1.8]], sfx: [['error', V('twist', 'year'), { gain: 0.4 }]],
          over: (ctx, W, H_) => { ctx.fillStyle = 'rgba(255,40,20,0.10)'; ctx.fillRect(0, 0, W, H_); } },
        cta: { set: 'hell', cam: 'wide',
          cast: [['devil', 0, -0.4, 0, (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.06 })]],
          tags: [[0, 0.35, 0.6, 'SEND TO SOMEONE ON HOLD 📞', V('cta', 'hold'), 'red', 1.9]] },
      };
    },
  });
