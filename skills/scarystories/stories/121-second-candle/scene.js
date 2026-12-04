(() => {
const DATA = {"prop": "candle", "palette": {"sky0": "#ffc58c", "sky1": "#793d4d", "sky2": "#40253b", "sky3": "#170c22", "rim": "#de8a92", "lit": "#ffcb71", "ink": "#0a0814", "ink2": "#170c22"}, "outside": false};
Object.assign(C, DATA.palette);
window.SCENE = (t) => {
  const { shot, u } = clock(t);
  const stage = ['hook', 'setup', 'clue', 'turn', 'end'].indexOf(shot);
  const end = stage === 4, near = stage === 0 || stage === 2 || end;
  const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x,y,w,h); };
  const oval = (x,y,a,b,col) => { g.fillStyle=col; g.beginPath(); g.ellipse(x,y,a,b,0,0,TAU); g.fill(); };
  const stroke = (pts, width, col) => { g.strokeStyle=col; g.lineWidth=width; g.lineCap='round'; g.beginPath(); pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)); g.stroke(); };
  const light = (x,y,r) => {
    const gr=g.createRadialGradient(x,y,5,x,y,r); gr.addColorStop(0,C.lit+'83'); gr.addColorStop(1,C.lit+'00');
    g.fillStyle=gr; g.fillRect(x-r,y-r,r*2,r*2);
  };
  const face = (x,y,s) => wolfman(x,y,s,{t, front: 1, eyes: 1, eyeCol: '#fff1bf', grin: end ? .7 : 0, thin: true, rim: C.rim});
  g.save();
  zoomAt(270,440,1+ez(u)*(end?.16:near?.09:.055));
  if(DATA.outside) {
    sky(t,{x:401,y:260,r:61});
    hills(552,C.ink2,20,5);
    for(let i=0;i<7;i++) {
      const x=i*96-12;
      if (DATA.prop==='ferry' || DATA.prop==='snow') house(x,585,83,92+(i%3)*24,{rim:C.rim,windows:[[.31,.29,.19,.23,i===4]]});
      else stroke([[x+13,580],[x,411+(i%3)*28],[x+15,381+(i%3)*28]],9,C.ink);
    }
    ground(578);
    if (DATA.prop==='ferry') {
      box(0,594,540,240,'#111f32');
      for(let i=0;i<11;i++) stroke([[0,604+i*18],[540,612+i*18+Math.sin(t+i)*7]],2,'#365167');
    }
  } else {
    const wall=g.createLinearGradient(0,175,540,795); wall.addColorStop(0,C.sky2); wall.addColorStop(1,C.sky3);
    g.fillStyle=wall; g.fillRect(0,0,540,800);
    box(0,680,540,125,C.ink);
    for(let i=0;i<9;i++) stroke([[270,682],[i*110-150,800]],2,C.ink2);
    doorway(378,240,115,437,C.ink2);
    if (stage===3 || end) {
      box(389,262,93,417,C.ink);
      if(end) face(434,672,1.16);
    }
    light(92,324,181); oval(92,324,8,7,C.lit);
  }
  if(!near) wolfman(132+u*25,747,1.2,{t,face:1,walk:.8,reach:stage===3?.72:.24,eyes:.1,rim:C.rim});
  const x=near?274:332,y=near?485:527;
  const scale=near?1.16:.86;
  g.save();g.translate(x,y);g.scale(scale,scale);
  const col=C.rim;
  const rect=(x,y,w,h)=>{box(x-3,y-3,w+6,h+6,col); box(x,y,w,h,C.ink2);};
  switch(DATA.prop) {
    case 'ferry':
      path('M-128 44 L132 44 L102 90 L-96 90 Z',C.ink,{rim:col}); rect(-44,-30,91,74);
      box(-29,-19,25,19,stage>=3?C.lit:'#47364e'); box(7,-19,25,19,C.ink);
      stroke([[0,-31],[0,-91]],5,col); if(end) light(0,68,100); break;
    case 'radio': case 'tape':
      rect(-113,-53,226,105);
      for(let i=0;i<8;i++) stroke([[-98,-37+i*10],[-13,-37+i*10]],2,col);
      oval(64,-3,32,32,col); oval(64,-3,27,27,C.ink);
      if(stage>=2) light(64,-3,80); stroke([[68,-55],[106,-123]],4,col); break;
    case 'snow': case 'shadow':
      if(DATA.prop==='snow') {
        box(-139,-110,278,244,'#9cb0c3'); rect(-109,-123,218,151); box(-96,-110,192,125,'#526783');
        stroke([[0,-110],[0,15]],4,col);
        for(let i=0;i<5;i++) oval(i%2?14:-19,116-i*30-Math.sin(t)*4,10,17,stage<3?'#4b5368':C.ink);
      } else { oval(0,92,139,31,C.ink); g.save();g.translate(117,48);g.rotate(.55);g.scale(.7,.26);face(-40,0,1.7);g.restore();face(-22,94,1.04); }
      break;
    case 'box': case 'book': case 'photo': case 'ticket':
      if(DATA.prop==='box') {rect(-118,-69,236,162); box(-128,-83,256,25,col); box(-49,-59,98,12,C.ink);}
      else if(DATA.prop==='book') {rect(-124,-74,248,149);box(-111,-63,222,120,'#d2aa81');stroke([[0,-63],[0,57]],4,C.ink);}
      else if(DATA.prop==='ticket') {box(-127,-58,254,116,'#d3a784'); for(let i=0;i<12;i++) box(-83+i*13,15,4,27,C.ink);}
      else {box(-103,-110,206,221,'#d6b28e');box(-92,-96,184,170,'#492b46');}
      if(stage!==1) {g.save();g.beginPath();g.rect(-85,-67,170,126);g.clip();face(end?12:-8,135,1.03);g.restore();}
      break;
    case 'candle':
      rect(-42,12,82,118); stroke([[0,13],[1,-9]],4,col);
      if(stage!==2||end) {light(0,-30,131); oval(0,-29,10,23,C.lit);}
      if(stage>=2) {rect(68,-115,98,210); face(117,100,.8);} break;
    case 'screen': case 'washer': case 'frame': case 'rain':
      rect(-127,-110,254,228);
      if(DATA.prop==='washer') {
        oval(0,12,89,89,col);oval(0,12,83,83,C.ink);g.save();g.rotate(t*2.2);box(-14,-56,27,51,'#b53156');box(-14,-13,49,19,'#b53156');g.restore();
      } else {
        box(-110,-94,220,191,'#2f233e'); g.save();g.beginPath();g.rect(-109,-94,218,189);g.clip();
        if (stage!==1) face(end?9:0,end?135:101,end?1.48:.82);
        if(DATA.prop==='rain') for(let i=0;i<21;i++) stroke([[i*19%216-107,((t*(end?-83:65)+i*123)%210+210)%210-107],[i*19%216-107,((t*(end?-83:65)+i*123)%210+210)%210-94]],2,col);
        g.restore(); if(DATA.prop==='rain') stroke([[0,-98],[0,96]],5,col);
      } break;
    case 'bus':
      rect(-151,-77,302,152); oval(-92,78,27,27,C.ink);oval(105,78,27,27,C.ink);
      for(let i=0;i<4;i++) {box(-137+i*68,-58,58,59,'#55415c'); if(i===2&&stage>=2) {g.save();g.beginPath();g.rect(-1,-58,58,59);g.clip();face(25,53,.43);g.restore();}}
      break;
    case 'well':
      oval(0,38,124,54,col);oval(0,39,105,43,C.ink);box(-110,46,220,63,C.ink2);oval(0,45,98,37,C.ink);
      stroke([[0,-157],[0,-15+Math.sin(t)*8]],5,col);rect(-26,-20,52,44);
      light(0,14,stage>=2?126:55); break;
    case 'clock':
      oval(0,0,105,105,col);oval(0,0,95,95,C.ink2);
      for(let i=0;i<12;i++) oval(Math.sin(i*TAU/12)*77,Math.cos(i*TAU/12)*77,3,4,col);
      stroke([[0,0],[Math.sin(-t)*63,Math.cos(-t)*63]],5,C.lit);stroke([[0,0],[0,-47]],7,col); break;
    case 'coat':
      path('M-36 -88 L36 -88 L110 -40 L133 54 L91 60 L63 14 L69 108 L-69 108 L-63 14 L-91 60 L-133 54 L-110 -40 Z',C.ink2,{rim:col});
      stroke([[0,-87],[0,104]],3,col); if(end) {oval(-107,66,12,21,C.lit); oval(108,66,12,21,C.lit);} break;
    case 'key':
      rect(-113,-119,227,251);oval(43,-4,17,21,col);box(40,-12,6,16,C.ink);
      g.save();g.translate(7,22);g.rotate(stage>=3?u*1.4:-.4);
      oval(-34,0,25,25,col);oval(-34,0,14,14,C.ink2);stroke([[-10,0],[65,0],[65,21]],10,col);g.restore(); break;
  }
  g.restore();
  if(end && DATA.outside && DATA.prop!=='shadow') face(430,743,1.45);
  g.restore();
};

})();
