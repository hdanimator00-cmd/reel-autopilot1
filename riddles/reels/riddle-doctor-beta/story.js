(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 6, r1: 3, r2: 9 },
    think: ['*Doctor kaun hai?*', 'Comment karo'], cta: ['Pehli baar mein socha?', 'Sach batao, comment karo'],
    caps: { hook: ["Doctor boli *'main operation nahi karungi, yeh mera beta hai'*. Par uske *papa* toh *bahar khade* the.", 38], s1: ['Na *sauteli* kahaani, na *jhooth*', 50], r1: ['*Uski mummy!*', 66], r2: ['Papa *bahar*, mummy *andar*: doctor', 48] },
    scene(c, t, id, u, d) {
      SET.office(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 470, 640, 24, 480, 4, '#128a9f'); rr(c, 468, 600, 190, 46, 8, '#d12f52'); txt(c, 'BAHAR', 563, 624, 26, '#fff');
      rr(c, 60, 960, 300, 40, 14, '#fff6ea'); rr(c, 75, 1000, 20, 110, 4, '#8b86a8'); rr(c, 325, 1000, 20, 110, 4, '#8b86a8');
      critter(c, 'rabbit', 150, 975, 0.34, t, { mood: hot ? 'happy' : 'ok', seed: 4, noShadow: true }); rr(c, 180, 925, 170, 50, 20, '#58c6e6'); tag(c, 190, 1035, 'Beta', P.navy, 1, { size: 24 });
      if (hot) glow(c, 330, 900, 230, P.yellow, 0.55); critter(c, 'rabbit', 360, 1110, 0.56, t, { mood: hot ? 'happy' : id === 'think' ? 'think' : 'ok', seed: 1, hat: hatOn('#ffffff', '+') }); tag(c, 360, 1135, hot ? 'Doctor = MUMMY' : 'Doctor', hot ? '#d12f52' : P.navy, 1, { size: 26 });
      critter(c, 'rabbit', 600, 1110, 0.58, t, { mood: id === 'think' ? 'think' : 'ok', seed: 2 }); tag(c, 600, 1135, 'Papa', P.navy, 1, { size: 26 });
      if (id === 'hook') bubble(c, 330, 640, 'Yeh mera|beta hai!', 350, 800, pop(u, 2.5), { size: 30 });
      if (id === 's1') bubble(c, 600, 760, 'Main toh|bahar hi tha!', 600, 900, pop(u, 0.4), { size: 26 });
      if (id === 'r2') tag(c, 360, 520, 'Doctor sunte hi aadmi socha? 🤔', P.navy, pop(u, 4), { size: 30 });
    },
  });
})();
