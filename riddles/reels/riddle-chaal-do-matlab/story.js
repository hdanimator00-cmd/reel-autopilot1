(function () {
  const F = window.FLAT;
  const { P, rr, circ, oval, line, poly, bubble, tag } = F;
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
  function room(c) {
    rr(c, -40, -40, 800, 1360, 0, '#392368');
    rr(c, 0, 0, 720, 775, 0, '#4c307e');
    for (let x = 55; x < 720; x += 130) rr(c, x, 0, 3, 775, 1, '#553888');
    rr(c, 456, 398, 212, 20, 5, '#281947');
    for (const [x, height, color] of [[476,68,'#ffbd38'],[511,93,'#19d0bc'],[547,76,'#ff658a'],[583,87,'#82a7ff']]) {
      rr(c, x, 398 - height, 24, height, 4, color);
    }
    rr(c, 67, 305, 114, 113, 12, '#2d1c56');
    circ(c, 124, 361, 33, '#7764b1');
    circ(c, 136, 349, 12, '#ffc952');
    rr(c, 0, 748, 720, 28, 0, '#271944');
    rr(c, 0, 776, 720, 504, 0, '#30224d');
    for (let y = 856; y < 1250; y += 126) rr(c, 0, y, 720, 3, 0, '#3d2c5a');
  }

  function garden(c) {
    rr(c, -40, -40, 800, 1360, 0, '#3976a6');
    rr(c, 0, 272, 720, 528, 0, '#225b78');
    circ(c, 602, 348, 45, '#ffd55c');
    for (const [x, y, r] of [[46,520,114],[179,601,130],[418,573,140],[620,484,125],[725,583,105]]) {
      circ(c, x, y, r, '#16465b');
      circ(c, x - 17, y - 26, r * .79, '#218377');
    }
    rr(c, 0, 680, 720, 116, 0, '#12605e');
  }

  function opening(c, t, u) {
    room(c);
    rr(c, 0, 786, 720, 494, 0, '#30224d');
    oval(c, 291, 977, 133, 15, '#211835');
    rr(c, 149, 584, 157, 282, 24, '#c76d28');
    rr(c, 151, 799, 20, 160, 6, '#8b431f');
    rr(c, 291, 799, 20, 160, 6, '#8b431f');
    rr(c, 150, 805, 161, 30, 10, '#ffbe4e');
    person(c, 229, 880, 1, t, boy, { seated: true, look: 1 });
    person(c, 550, 924, .89, t, friend, { raised: true, look: -1 });
    // Frame the table from the side so its contents stay out of sight.
    rr(c, 335, 820, 137, 34, 8, '#9667c6');
    rr(c, 347, 851, 14, 100, 4, '#684480');
    rr(c, 445, 851, 14, 100, 4, '#684480');
    bubble(c, 506, 541, 'राजा फँस गया!', 544, 687, pop(u, .05, .22), { size: 31 });
  }

  function street(c, t, u, answer) {
    garden(c);
    rr(c, 0, 760, 720, 520, 0, '#265d64');
    rr(c, 0, 754, 720, 13, 5, '#2aae95');
    for (let i = 0; i < 7; i++) oval(c, 48 + i * 101, 966 + (i % 2) * 30, 21, 5, '#34757a');
    const stride = pop(u, .25, 3.2);
    const step = Math.sin(u * 9);
    const x = 128 + stride * 181;
    person(c, x, 948, .86, t, boy, { stride: step * (1 - stride), look: 1 });
    person(c, 556, 884, .97, t, mother, { look: -1 });
    bubble(c, 495, 570, 'पैर में चोट|लगी है क्या?', 543, 672, pop(u, .42, .32), { size: 29 });
    if (answer) tag(c, 360, 1035, 'चलने की चाल', '#96195c', pop(u, .1), { size: 38 });
  }

  function piece(c, x, y, kind, white) {
    const fill = white ? '#fff2d7' : '#24183a';
    const edge = white ? '#a97857' : '#f187a8';
    oval(c, x, y + 21, 27, 7, 'rgba(49,28,42,.24)');
    rr(c, x - 23, y + 11, 46, 13, 5, edge);
    rr(c, x - 19, y + 7, 38, 13, 5, fill);
    poly(c, [[x - 17, y + 10], [x - 12, y - 16], [x + 12, y - 16], [x + 17, y + 10]], fill);
    if (kind === 'king') {
      rr(c, x - 19, y - 27, 38, 14, 6, fill);
      line(c, [[x, y - 48], [x, y - 24]], 6, fill);
      line(c, [[x - 8, y - 39], [x + 8, y - 39]], 5, fill);
    } else {
      poly(c, [[x - 19, y - 17], [x - 22, y - 37], [x - 10, y - 26],
        [x, y - 43], [x + 10, y - 26], [x + 22, y - 37], [x + 19, y - 17]], fill);
      for (const dx of [-20, 0, 20]) circ(c, x + dx, y - (dx === 0 ? 43 : 37), 4, edge);
    }
  }

  function chess(c, t, u) {
    room(c);
    const left = 84;
    const top = 386;
    const cell = 69;
    const center = (i) => (i + .5) * cell;
    rr(c, left - 20, top - 20, cell * 8 + 40, cell * 8 + 40, 20, '#201639');
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        rr(c, left + file * cell, top + rank * cell, cell, cell, 0,
          (file + rank) % 2 ? '#7661ac' : '#fce5b4');
      }
    }
    const move = pop(u, .63, .65);
    const queenY = top + center(2 - move);
    if (move >= 1) {
      for (const [file, rank] of [[6, 0], [7, 1]]) {
        const x = left + center(file);
        const y = top + center(rank);
        circ(c, x, y, 24, '#ffafc1');
        line(c, [[x - 9, y - 9], [x + 9, y + 9]], 5, '#992e55');
        line(c, [[x + 9, y - 9], [x - 9, y + 9]], 5, '#992e55');
      }
      rr(c, left + 7 * cell + 3, top + 3, cell - 6, cell - 6, 8, '#ee5287');
    }
    piece(c, left + center(7), top + center(0) + 9, 'king', false);
    piece(c, left + center(5), top + center(2), 'king', true);
    piece(c, left + center(6), queenY, 'queen', true);
    tag(c, 360, 1020, 'शतरंज की चाल', '#96195c', pop(u, .35), { size: 38 });
  }

  const scoreBase = F.scoreBase;
  let revealTime;
  F.scoreBase = (kit, timing) => scoreBase(kit, { ...timing, win: revealTime, cta: timing.end - 1 });
  const publish = F.publish;
  F.publish = (timeline, ...args) => {
    revealTime = timeline.T.r_r1;
    return publish(timeline, ...args);
  };

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2'],
    min: { hook: 4.5, s1: 8.4, r1: 7.4, r2: 6.4 },
    think: ['*कौन सा शब्द?*', 'ज़रा सोचो'],
    caps: {
      hook: ['कुर्सी से उठे बिना *राजा फँसा दिया!*', 48],
      s1: ['माँ ने दूर से ही *बदलाव पकड़ लिया*', 46],
      r1: ['*चाल!*', 96],
      r2: ['एक शब्द, *दो मतलब*', 55]
    },
    scene(c, t, id, u) {
      if (id === 'hook') {
        opening(c, t, u);
        tag(c, 360, 323, 'एक शब्द, दो मतलब', P.navy, 1, { size: 30 });
      }
      else if (id === 's1') street(c, t, u, false);
      else if (id === 'think') opening(c, t, 1);
      else if (id === 'r1') chess(c, t, u);
      else street(c, t, u, true);
    },
  });
})();
