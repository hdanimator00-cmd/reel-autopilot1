(function () {
  const F = window.FLAT;
  const { SET, P, rr, circ, oval, poly, line, critter, tag } = F;
  const { pop } = F.kit;

  function person(c, x, y, s, t, appearance, pose = {}) {
    const { skin, hair, shirt, trousers, longHair } = appearance;
    const stride = pose.stride || 0;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    oval(c, 0, 4, 60, 10, 'rgba(60,33,50,.22)');
    for (const side of [-1, 1]) {
      const ankle = side * (20 + stride * 12);
      const lift = Math.max(0, side * stride) * 13;
      const knee = pose.seated ? side * 29 : side * 21 + stride * 9;
      line(c, [[side * 19, -83], [knee, pose.seated ? -54 : -44], [ankle, -9 - lift]], 25, trousers);
      rr(c, ankle - 15, -17 - lift, 32, 17, 7, '#303345');
    }
    if (longHair) rr(c, -56, -244, 112, 154, 39, hair);
    rr(c, -43, -157, 86, 83, 21, shirt);
    for (const side of [-1, 1]) {
      const handY = pose.raised ? -176 : -104 - stride * side * 15;
      line(c, [[side * 36, -145], [side * 55, -122]], 20, shirt);
      line(c, [[side * 55, -122], [side * 60, handY]], 14, skin);
      circ(c, side * 60, handY, 9, skin);
    }
    rr(c, -14, -183, 28, 34, 10, skin);
    c.translate(0, Math.sin(t * 2) * 1.6);
    for (const side of [-1, 1]) circ(c, side * 48, -203, 11, skin);
    oval(c, 0, -207, 48, 51, skin);
    c.beginPath();
    c.moveTo(-47, -207);
    c.bezierCurveTo(-65, -275, 53, -284, 49, -215);
    c.quadraticCurveTo(26, -228, 15, -246);
    c.quadraticCurveTo(-9, -224, -37, -228);
    c.closePath();
    c.fillStyle = hair;
    c.fill();
    for (const side of [-1, 1]) {
      const eyeX = side * 18;
      const gaze = (pose.look || 0) * 2.5;
      circ(c, eyeX, -208, 8.5, '#fff9ed');
      circ(c, eyeX + gaze, -208, 4, '#28223b');
      if (pose.raised) line(c, [[eyeX - 7, -225], [eyeX + 7, -227]], 3, hair);
    }
    if (pose.raised) oval(c, 0, -182, 10, 9, '#873d4b');
    else {
      c.beginPath();
      c.moveTo(-10, -184);
      c.quadraticCurveTo(0, -175, 10, -184);
      c.strokeStyle = '#873d4b';
      c.lineWidth = 3.5;
      c.stroke();
    }
    c.restore();
  }

  const boy = { skin: '#bb774f', hair: '#312640', shirt: '#13d2b8', trousers: '#394762' };
  const friend = { skin: '#e4a77a', hair: '#593445', shirt: '#ff783e', trousers: '#54496f' };
  const mother = { skin: '#c98761', hair: '#392745', shirt: '#ee5795', trousers: '#644378', longHair: true };

  function shell(c, x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    poly(c, [[-86, -21], [-66, -35], [-44, -14], [-16, -31], [6, -14],
      [34, -34], [56, -17], [82, -31], [68, 15], [46, 40], [10, 54],
      [-28, 50], [-63, 26]], '#f8e4bf');
    line(c, [[-86, -21], [-66, -35], [-44, -14], [-16, -31], [6, -14],
      [34, -34], [56, -17], [82, -31]], 5, '#fff3d6');
    oval(c, -38, 20, 13, 6, '#e3bc92', .42);
    c.restore();
  }

  function chick(c, x, y, t, cap) {
    c.save();
    c.translate(x, y);
    for (const side of [-1, 1]) {
      line(c, [[side * 24, 25], [side * 24, 51], [side * 37, 53]], 10, '#e98e36');
      oval(c, side * 56, -19, 25, 13, '#f0a631', side * (.4 + .2 * Math.sin(t * 9)));
    }
    oval(c, 0, -17, 61, 52, '#ffc544');
    circ(c, 0, -77, 53, '#ffd25b');
    for (const side of [-1, 1]) {
      circ(c, side * 20, -84, 10, P.white);
      circ(c, side * 20, -84, 5, P.ink);
      circ(c, side * 29, -66, 7, '#ff9b79');
    }
    poly(c, [[-14, -66], [14, -66], [0, -50]], '#ed8a30');
    if (cap > 0) shell(c, 4 + (1 - cap) * 88, -138 - Math.sin(cap * Math.PI) * 92, .61);
    else line(c, [[-6, -126], [-14, -141], [3, -133]], 7, '#eeae40');
    c.restore();
  }

  function yard(c, t) {
    SET.warm(c, t);
    rr(c, 0, 665, 720, 615, 0, '#bd946a');
    for (let i = 0; i < 10; i++) {
      const x = 30 + i * 76;
      oval(c, x, 940 + (i * 43) % 182, 15, 5, '#ac7d55', (i % 3 - 1) * .4);
    }
  }

  function crowd(c, t, u, celebration) {
    const lean = pop(u, .45, 1.1);
    const mood = celebration ? 'happy' : 'think';
    person(c,143 + lean * 34,734,.82,t,friend,{look:1,raised:celebration});
    person(c,361,695,.88,t,boy,{raised:celebration});
    person(c,581 - lean * 34,734,.87,t,mother,{look:-1,raised:celebration});
  }

  function nest(c, y) {
    oval(c, 360, y + 27, 215, 52, '#9b5d3d');
    oval(c, 360, y, 209, 61, '#dfaa64');
    oval(c, 360, y, 169, 36, '#ac6a44');
    for (let i = 0; i < 22; i++) {
      const x = 173 + i * 18;
      const dy = 20 + 25 * Math.sin(i * Math.PI / 21);
      line(c, [[x - 12, y + dy], [x + 7, y + dy - 9]], 5, i % 2 ? '#f7cd84' : '#ba7a47');
    }
  }

  const scoreBase = F.scoreBase;
  F.scoreBase = (kit, timing) => scoreBase(kit, {
    ...timing, win: timing.end - 14.5, cta: timing.end - 1
  });

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'joke'],
    min: { hook: 4.4, s1: 8.4, r1: 7.5, joke: 6.6 },
    think: ['*मेरा घर क्या था?*', 'ज़रा सोचो'],
    caps: {
      hook: ['मेरा घर टूटा… और सबने *ताली बजाई!*', 47],
      s1: ['दरवाज़ा नहीं था। मैंने *अंदर से* चोट मारी।', 44],
      r1: ['*अंडा!*', 96],
      joke: ['घर गया… *टोपी मिल गई!*', 53]
    },
    scene(c, t, id, u) {
      yard(c, t);
      if (id === 'r1' || id === 'joke') {
        const y = 929;
        const crack = id === 'joke' ? 1 : pop(u, .38, .7);
        crowd(c, t, u, true);
        nest(c, y);
        if (crack === 0) {
          oval(c, 360, y - 83, 86, 112, '#fff0d7', -.1);
          line(c, [[336, y - 139], [351, y - 118], [341, y - 104], [367, y - 86]], 5, '#b98564');
        } else {
          chick(c, 360, y + 4 - crack * 82, t, id === 'joke' ? Math.max(.01, pop(u, .28, .85)) : 0);
          if (id === 'r1') shell(c, 435 + crack * 25, y - 54 - 100 * Math.sin(crack * Math.PI), .52);
          shell(c, 360, y - 9, .96);
        }
      } else {
        crowd(c, t, id === 'think' ? 2 : u, id === 'hook');
        // The foreground rim hides the object until the answer shot.
        const impact = id === 's1' ? Math.max(...[2.5, 4.7, 6.5].map((hit) => Math.max(0, 1 - Math.abs(u - hit) * 4))) : 0;
        const y = 1005 - impact * 15;
        oval(c, 360, y + 78, 378, 185, '#b47947');
        oval(c, 360, y + 55, 368, 155, '#db9b57');
        for (let i = 0; i < 13; i++) {
          const x = 38 + 54 * i;
          line(c, [[x, y + 33], [x + 29, y + 7 - 15 * Math.sin(i * 2)]], 7, '#f7c781');
        }
        if (impact > .25) tag(c, 360, 928, 'ठक!', P.navy, 1, { size: 40 });
      }
    }
  });
})();
