(() => {
const EP = {"prop": "shirt", "hook": "दर्जी ने नई कमीज़ सिलते ही उसे उलटा कर दिया। ग्राहक ने खुश होकर पैसे दे दिए!", "question": "दर्जी ने कमीज़ क्यों पलटी?", "ask": "उसने ऐसा क्यों किया?", "badge": "उसने ऐसा क्यों किया?", "answer": "सिलाई छिपाने", "last": "तुम्हें जवाब सूझा था?", "palette": 9, "bubble": "तुम बताओ!"};
const F = window.FLAT;
const { P, rr, circ, oval, line, tag, bubble } = F;
const { pop, txt } = F.kit;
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

const palettes = [
  ['#4c307e', '#30224d', '#13d2b8', '#ffbc44', '#f773a1'],
  ['#165c7a', '#143c62', '#ff8950', '#53ecce', '#ffcc6a'],
  ['#356657', '#193e48', '#fbd25e', '#ff8b91', '#74e4d0'],
  ['#973c60', '#532843', '#6de2cf', '#ffc86b', '#eaaeff']
];
const [wall, floor, accent, gold, pink] = palettes[EP.palette % palettes.length];
const choice = { ...boy, shirt: accent };
const partner = { ...mother, shirt: pink };
const props = {
  book: ['📕', '🧾', '💵'], comb: ['💈', '➰', '🪮'], fruit: ['🏆','🌳','🍎'],
  calendar: ['🌧️','📅','☀️'], needle: ['🪡','🧵','👕'], salt: ['🥛','🧂','🥛'],
  card: ['🍃','🂡','🏆'], alarm: ['🛏️','⏰','💤'], soap: ['🫧','🧼','💧'],
  shirt: ['🧵','👕','✂️'], mango: ['🥭','🍽️','👥'], mill: ['🌾','⚙️','🫓'],
  paper: ['💧','⠓','📄'], ticket: ['✉️','📮','📬'], glasses: ['🔎','👓','📖'],
  fan: ['💨','●','🏠'], notebook: ['📖','📚','📕']
};
function icon(c, g, x, y, size) {
  c.save();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = size + 'px "Segoe UI Emoji","Noto Color Emoji",sans-serif';
  c.fillStyle = '#ffefd1'; c.fillText(g, x, y);
  c.restore();
}
function fan(c, x, y, t) {
  c.save(); c.translate(x,y); c.rotate(t*4);
  for (let i=0;i<3;i++) { c.rotate(Math.PI*2/3); oval(c, 40, 0, 42, 15, accent, .2); }
  circ(c,0,0,18,gold); c.restore();
}
function comb(c,x,y) {
  rr(c,x-53,y-22,106,13,5,pink);
  for(let i=0;i<11;i++) rr(c,x-51+i*10,y-13,6,32,3,pink);
}
const sets = {
  book:'shop',comb:'room',fruit:'contest',calendar:'outdoor',needle:'shop',
  salt:'room',card:'room',alarm:'room',soap:'room',shirt:'shop',
  mango:'shop',mill:'shop',paper:'school',ticket:'outdoor',glasses:'room',fan:'room',notebook:'school'
};
const clueProps = {
  book:'📕',fruit:'🏃',calendar:'🌦️',salt:'🥛',card:'🍃',
  shirt:'🧵',mango:'🍽️',mill:'🌾',paper:'📄',ticket:'✉️',glasses:'📖'
};
function stage(c) {
  const set = sets[EP.prop];
  rr(c,-45,-50,810,1400,0,wall);
  rr(c,0,795,720,560,0,floor);
  if (set === 'outdoor' || set === 'contest') {
    rr(c,0,335,720,480,0,set==='contest'?'#29507e':'#307188');
    circ(c,592,395,55,gold);
    for(const [x,y,r] of [[83,624,116],[296,676,139],[518,630,107],[670,652,105]]) {
      circ(c,x,y,r,'#184e51'); circ(c,x-12,y-25,r*.78,'#258576');
    }
    if(set==='contest') {
      rr(c,39,661,642,122,22,'#7c4968');
      for(let i=0;i<12;i++) for(let row=0;row<2;row++) circ(c,69+i*51,690+row*48,12,[gold,pink,accent][(i+row)%3]);
    }
  } else if(set==='shop') {
    rr(c,52,396,616,272,25,floor);
    rr(c,68,412,584,238,14,wall);
    for(let i=0;i<11;i++) {
      const x=91+i*45;
      rr(c,x,459+(i%3)*13,31,106-(i%3)*13,5,[gold,pink,accent][i%3]);
    }
    rr(c,63,565,590,16,4,floor);
    rr(c,62,646,596,19,5,floor);
  } else {
    rr(c,495,377,166,184,12,floor);
    rr(c,509,390,138,158,7,set==='school'?'#259b86':'#367ca6');
    if(set!=='school') {
      circ(c,607,435,20,gold);
      line(c,[[577,390],[577,548]],7,floor);
      line(c,[[509,469],[647,469]],7,floor);
    }
    rr(c,50,602,190,18,8,floor);
    for(let i=0;i<4;i++) rr(c,65+i*42,531+i%2*15,30,71-i%2*15,4,[gold,pink,accent][i%3]);
  }
  rr(c,0,780,720,22,0,accent);
  for(let i=0;i<6;i++) line(c,[[0,842+i*75],[720,842+i*75]],2,'rgba(255,255,255,.08)');
  oval(c,361,1013,262,57,'rgba(15,12,36,.25)');
}
const score = F.scoreBase;
F.scoreBase = (kit, timing) => score(kit, {...timing, cta: timing.end - 1});
F.runRiddle('r', {
  ids: ['hook','s1','think','r1','r2'],
  min: { hook: 5.0, s1: 8.8, r1: 7.1, r2: 5.5 },
  think: ['*'+EP.ask+'*','ज़रा सोचो'],
  caps: { hook: [EP.hook, 44], s1:[EP.question,44], r1:['*'+EP.answer+'*',73], r2:[EP.last,43] },
  scene(c, t, id, u) {
    stage(c,t);
    const reveal = id === 'r1' || id === 'r2';
    const second = id === 'r2';
    const [left, mid, right] = props[EP.prop];
    if (id === 'hook') tag(c,360,314,EP.badge,P.navy,1,{size:29});
    if (reveal) {
      const y=586-22*pop(u, 0, .55);
      const icons = second ? [mid,right] : [left,mid];
      for(let i=0;i<2;i++) {
        const x=226+i*268;
        const rise=pop(u,.08+i*.27,.5);
        circ(c,x,y+14*(1-rise),98,'rgba(20,14,41,.25)');
        circ(c,x,y+10*(1-rise),88,i?pink:gold);
        if(EP.prop==='fan' && icons[i]===mid) fan(c,x,y,t);
        else if(EP.prop==='comb' && icons[i]===right) comb(c,x,y);
        else icon(c,icons[i],x,y,94);
      }
    } else {
      const dy = 10*Math.sin(t*3.6);
      const clue = id === 's1' && u > 1 ? clueProps[EP.prop] : null;
      const y = 658 + dy;
      circ(c,360,y,77,floor);
      if(clue) icon(c,clue,360,y,85);
      else txt(c,'?',360,y,97,gold);
      if(id==='s1') {
        // A question mark carries the beat while the spoken clue stays the puzzle.
        tag(c,359,752,EP.badge,P.navy,pop(u,.4),{size:27});
      }
    }
    const lean=Math.sin(t*2)*8;
    const shift=(id==='hook'?pop(u,.08,1.15):1)*23;
    person(c,196+shift+lean,1003,1.03,t,choice,{look:1,raised:id==='hook'&&u<2.3});
    person(c,521-shift-lean,1003,1.13,t,partner,{look:-1,raised:reveal&&u<2.2});
    if(id==='hook') bubble(c,493,699,EP.bubble,498,741,pop(u,.13,.45),{size:25});
    if(reveal) for(let i=0;i<9;i++) {
      const x=102+i*63;
      const y=720+(i*43+u*88)%310;
      circ(c,x+17*Math.sin(t+i),y,4+(i%3),i%2?gold:pink);
    }
  }
});

})();
