  // ==================== The higher powers: heaven's dating app (owner-approved replacement, 15 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#4a2a7a',
    captions: { keys: { heaven: 'y', dating: 'o', good: 'g', clouds: 'y', nobody: 'r', zero: 'r', tall: 'o', scythe: 'r', every: 'g', empty: 'r' } },
    beats: ({ V }) => {
      const phone = (S, x, z, on) => S.box((p) => add(p, [x, 1.35, z]), 0.22, 0.4, 0.03, [30, 30, 36], { bevel: 0.3, paint: (c, w, h) => { c.fillStyle = on ? '#ff5a8a' : '#cfe0ff'; c.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.88); } });
      return {
        hook: { set: 'heaven', cam: 'mid',
          props: (S) => phone(S, 0.55, 0.3, true),
          cast: [['angel', -0.2, 0, 0.3, (t) => ({ arms: [0.15, 1.2], mouth: 'grin' })]],
          tags: [[0.6, 2.45, -0.4, 'HEAVENLY MATCH 💘', V('hook', 'dating'), 'red', 1.4]], sfx: [['pop', V('hook', 'dating'), { gain: 0.5 }]] },
        profiles: { set: 'heaven', cam: 'wide',
          cast: [-1.3, 0, 1.3].map((x, i) => ['angel', x, 0.1 + (i % 2) * 0.3, -0.3 * (i - 1), { arms: [0.15, 0.15], mouth: 'smile' }]),
          tags: [[-1.3, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good'), 'green'], [0, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good') + 0.3, 'green'], [1.3, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good') + 0.6, 'green'], [0, 0.35, 0.6, 'LOVES WALKS ON CLOUDS', V('profiles', 'clouds'), 'yellow', 1.6]] },
        swipe: { set: 'heaven', cam: 'close',
          cast: [['angel', 0, 0, 0, { arms: [0.15, 1.3], mouth: 'frown', eyes: 'sleepy' }]],
          tags: [[0, 0.35, 0.6, 'MATCHES: 0', V('swipe', 'zero'), 'red']], sfx: [['error', V('swipe', 'zero'), { gain: 0.4 }]] },
        death: { set: 'graveyard', cam: 'low', shake: V('death', 'scythe'),
          cast: [['death', 0, 0, 0, (t) => ({ hold: 'scythe', arms: [0.3, 1.0], mouth: 'grin' })]],
          tags: [[0, 2.5, -0.4, 'TALL', V('death', 'tall'), 'orange'], [0, 0.35, 0.6, 'OWNS A SCYTHE', V('death', 'scythe'), 'red']] },
        twist: { set: 'heaven', cam: 'wide',
          cast: [-1.2, 1.2].map((x) => ['angel', x, 0.2, x > 0 ? -0.5 : 0.5, (t) => ({ walk: t * 8, x: x + Math.min(1, t / 2) * (x > 0 ? 2.5 : -2.5), mouth: 'grin' })]),
          tags: [[0, 2.45, -0.4, 'MATCHES: ∞', V('twist', 'every'), 'green'], [0, 0.35, 0.6, 'HEAVEN: EMPTY', V('twist', 'empty'), 'red']], sfx: [['ding', V('twist', 'every'), { f: 'C6', gain: 0.4 }]] },
        cta: { set: 'graveyard', cam: 'mid',
          cast: [['death', 0, -0.2, 0, (t) => ({ hold: 'scythe', arms: [0.3, 2.2], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.05 })]],
          tags: [[0, 0.35, 0.6, 'SWIPE? COMMENT ↓', V('cta', 'comment'), 'red', 1.4]] },
      };
    },
  });
