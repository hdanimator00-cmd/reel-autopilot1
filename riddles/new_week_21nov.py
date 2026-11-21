#!/usr/bin/env python3
"""Socho Zara, 5 new riddles (21 Nov 2026), written to riddles/reels/<id>/ (lines.json, story.js) and riddles/meta/<id>.json.
Every answer is proved in the comment above its reel. python riddles/new_week_21nov.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))

R = {}
# 1. The fox says she just ran in through the rain, yet she is dry (the rain and the dry fox are on screen from the start).
#    Owl: in the tree in the rain -> wet, consistent. Rabbit: inside the cave -> dry, consistent. Fox: came through the rain -> must be wet, is dry -> lying.
R['riddle-baarish-sukhi'] = dict(
 title='Tez baarish mein chori. Jhooth kaun bol raha hai? 🌧️', caption='teen bayaan, ek jhooth. clue shuru se screen par hai', comment='chor ka naam likho', tags=['detective', 'riddle', 'paheli', 'hindi', 'mystery', 'puzzle', 'dimaag', 'reels'],
 lines=[('hook', 'तेज़ बारिश में, मूँगफली की दुकान से चोरी हो गई। तीन शक्की।'),
        ('s1', 'उल्लू बोला: मैं सुबह से पेड़ पर भीग रहा था। खरगोश बोली: मैं तो गुफा के अंदर थी।'),
        ('s2', 'लोमड़ी बोली: मैं अभी-अभी बारिश में भागकर आई हूँ।'),
        ('think', 'झूठ कौन बोल रहा है?'), ('r1', 'लोमड़ी! उसे देखो।'),
        ('r2', 'उल्लू भीगा हुआ है। खरगोश गुफा में थी, तो सूखी है। पर लोमड़ी बारिश में भागकर आई, फिर भी एकदम सूखी? चोर लोमड़ी!'),
        ('cta', 'आपने सूखी लोमड़ी देखी थी? कमेंट करो, और फॉलो करो।')],
 js=r"""
  const rain = (c, t) => { for (let i = 0; i < 70; i++) { const x = (i * 97) % 760 - 20, y = ((t * 900 + i * 173) % 1400) - 100; line(c, [[x, y], [x - 16, y + 56]], 5, 'rgba(225,240,255,0.85)'); } };
  const drops = (c, x, y, t) => { for (let i = 0; i < 8; i++) circ(c, x - 50 + (i * 23) % 100, y + ((t * 80 + i * 30) % 110), 10, '#7fc0ff'); };
  const A = [{ k: 'owl', n: 'Ullu', x: 140, wet: true }, { k: 'rabbit', n: 'Khargosh', x: 360 }, { k: 'fox', n: 'Lomdi', x: 580 }];
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 8, s2: 4.5, r1: 3, r2: 10 },
    think: ['*Jhooth kaun?*', 'Naam comment karo'], cta: ['Sookhi lomdi dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Baarish mein chori!* Teen shaqi', 48], s1: ['Ullu: *ped par bheeg raha tha*. Khargosh: *gufa mein*', 38], s2: ['Lomdi: *abhi baarish mein bhaag kar aayi*', 42], r1: ['*Lomdi!* Use dekho', 56], r2: ['Baarish se aayi? *Phir sookhi kaise?*', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2'; c.fillStyle = 'rgba(25,35,70,0.42)'; c.fillRect(0, 0, 720, 1280);
      rr(c, 40, 560, 220, 180, 16, '#c98a3a'); tag(c, 150, 585, 'MOONGFALI', '#7a4a2a', 1, { size: 22 });
      rr(c, 300, 820, 140, 120, 60, '#5a4a40'); tag(c, 370, 800, 'GUFA', P.navy, 1, { size: 22 });
      A.forEach((a, i) => { if (hot && i === 2) glow(c, a.x, 940, 210, P.pink, 0.45);
        critter(c, a.k, a.x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i });
        if (a.wet) drops(c, a.x, 900, t); tag(c, a.x, 1085, a.n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      rain(c, t);
      if (id === 's1') { bubble(c, 170, 780, 'Ped par|bheeg raha tha', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 400, 760, 'Gufa ke|andar thi', 360, 900, pop(u, 3.6), { size: 24 }); }
      if (id === 's2') bubble(c, 540, 780, 'Abhi baarish mein|bhaag kar aayi!', 580, 900, pop(u, 0.3), { size: 24 });
      if (hot) tag(c, 580, 820, 'EKDUM SOOKHI!', '#d12f52', pop(u, 0.4), { size: 30 });
    },
  });""")

# 2. Drops of melting kulfi run from the cart straight up the tree trunk to the monkey, who says he never came down (drops on screen from the start).
R['riddle-kulfi-boond'] = dict(
 title='Kulfi kisne churayi? Boondein dekho 🍦', caption='kulfi pighal rahi thi. clue zameen par hai', comment='chor kaun? naam likho', tags=['detective', 'riddle', 'paheli', 'hindi', 'mystery', 'puzzle', 'dimaag', 'reels'],
 lines=[('hook', 'कुल्फ़ी वाले की एक कुल्फ़ी चोरी! और ज़मीन पर पिघली कुल्फ़ी की बूँदें।'),
        ('s1', 'बकरी बोली: मैं घास चर रही थी। लोमड़ी बोली: मैं नदी पर पानी पी रही थी।'),
        ('s2', 'बंदर बोला: मैं सुबह से पेड़ पर हूँ, नीचे उतरा ही नहीं।'),
        ('think', 'चोर कौन?'), ('r1', 'बंदर! बूँदें देखो।'),
        ('r2', 'बूँदें ठेले से शुरू होकर, सीधे पेड़ के तने पर ऊपर जाती हैं, बंदर तक। जो नीचे उतरा ही नहीं, उस तक बूँदें कैसे पहुँचीं? चोर बंदर!'),
        ('cta', 'आपने बूँदें देखी थीं? कमेंट करो, और फॉलो करो।')],
 js=r"""
  const PINK = '#f08ab0';
  const trail = [[150, 1010], [210, 1000], [270, 1012], [330, 1000], [390, 1006], [450, 998], [500, 960], [505, 900], [500, 840], [508, 780], [502, 720]];
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 7.5, s2: 5, r1: 3, r2: 10 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Boondein dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Kulfi chori!* Zameen par *boondein*', 46], s1: ['Bakri: *ghaas*. Lomdi: *nadi par*', 44], s2: ['Bandar: *neeche utra hi nahi*', 48], r1: ['*Bandar!* Boondein dekho', 54], r2: ['Neeche nahi utra? *Boondein kaise?*', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 900, 170, 110, 14, '#f4e0c0'); tag(c, 145, 880, 'KULFI', '#d12f52', 1, { size: 26 }); for (let i = 0; i < 3; i++) rr(c, 90 + i * 40, 860, 22, 46, 10, PINK);
      rr(c, 480, 560, 50, 470, 12, '#7a4a2a'); circ(c, 505, 540, 130, '#3f9a4a');
      trail.forEach(([x, y], i) => { if (hot) glow(c, x, y, 36, P.yellow, 0.5); circ(c, x, y, 13, PINK); });
      critter(c, 'goat', 160, 1150, 0.42, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 160, 1180, 'Bakri', P.navy, 1, { size: 24 });
      critter(c, 'fox', 330, 1150, 0.42, t, { mood: 'ok', seed: 2 }); tag(c, 330, 1180, 'Lomdi', P.navy, 1, { size: 24 });
      if (hot) glow(c, 520, 640, 170, P.pink, 0.45); critter(c, 'monkey', 520, 700, 0.4, t, { mood: hot ? 'scared' : id === 'think' ? 'think' : 'sly', seed: 3 }); tag(c, 600, 620, 'Bandar', hot ? '#d12f52' : P.navy, 1, { size: 24 });
      if (id === 's1') { bubble(c, 150, 960, 'Ghaas|char rahi thi', 160, 1050, pop(u, 0.3), { size: 22 }); bubble(c, 330, 940, 'Nadi par|thi', 330, 1050, pop(u, 3.4), { size: 22 }); }
      if (id === 's2') bubble(c, 330, 560, 'Ped se neeche|utra hi nahi!', 480, 660, pop(u, 0.3), { size: 24 });
      if (hot) tag(c, 360, 760, 'BOONDEIN UPAR TAK!', '#d12f52', pop(u, 0.4), { size: 28 });
    },
  });""")

# 3. Five candles burn all night; wind blows out two. The three that kept burning melt away; the two blown out stay. Answer: 2.
R['riddle-mombatti'] = dict(
 title='5 mombattiyan jal rahi thi, 2 bujh gayi. Subah kitni bachi? 🕯️', caption='jaldi jawab mat dena', comment='aapka jawab kya tha?', tags=['paheli', 'riddle', 'trick', 'hindi', 'puzzle', 'dimaag', 'challenge', 'reels'],
 lines=[('hook', 'कमरे में पाँच मोमबत्तियाँ जल रही थीं। हवा आई, और दो बुझ गईं।'),
        ('s1', 'किसी ने दोबारा नहीं जलाईं। बाकी तीन रात भर जलती रहीं।'),
        ('think', 'सुबह कितनी मोमबत्तियाँ बचीं?'), ('r1', 'सिर्फ़ दो!'),
        ('r2', 'जो तीन रात भर जलीं, वो पिघलकर खत्म हो गईं। जो दो बुझ गई थीं, वही पूरी बचीं। जवाब, दो!'),
        ('cta', 'आपने तीन बोला था? कमेंट करो, और फॉलो करो।')],
 js=r"""
  const X = [120, 240, 360, 480, 600], OUT = [1, 3];
  const candle = (c, x, h, lit, t, k) => { rr(c, x - 26, 1000 - h, 52, h, 10, '#f6efe0'); rr(c, x - 30, 1000, 60, 18, 8, '#c98a3a');
    if (lit) { glow(c, x, 1000 - h - 40, 90, P.yellow, 0.5); circ(c, x, 1000 - h - 30 - Math.sin(t * 9 + k) * 4, 16, '#ffb020'); circ(c, x, 1000 - h - 24, 9, '#fff1a8'); }
    else line(c, [[x, 1000 - h - 10], [x + 8, 1000 - h - 60 - (t * 30) % 40]], 4, 'rgba(120,120,120,0.6)'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 5.5, r1: 2.5, r2: 9 },
    think: ['*Kitni bachi?*', 'Number comment karo'], cta: ['3 bola tha?', 'Comment karo'],
    caps: { hook: ['*5 jal rahi*, hawa aayi, *2 bujh gayi*', 46], s1: ['Baaki 3 *raat bhar jali*', 50], r1: ['Sirf *2!*', 64], r2: ['Jalne wali *pighal gayi*', 50] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t); const morning = id === 'r1' || id === 'r2';
      X.forEach((x, i) => { const out = OUT.includes(i) && id !== 'hook'; const melt = morning && !OUT.includes(i);
        if (melt) { rr(c, x - 34, 990, 68, 18, 8, '#f6efe0'); rr(c, x - 30, 1000, 60, 18, 8, '#c98a3a'); return; }
        candle(c, x, 240, !out && !morning, t, i); if (morning && OUT.includes(i)) glow(c, x, 880, 120, P.pink, 0.4); });
      if (id === 'hook' && u > 0.5) for (let i = 0; i < 4; i++) line(c, [[-40 + ((t * 500 + i * 120) % 800), 620 + i * 30], [40 + ((t * 500 + i * 120) % 800), 610 + i * 30]], 6, 'rgba(160,190,230,0.7)');
      if (morning) tag(c, 360, 700, 'SUBAH', P.navy, 1, { size: 34 });
    },
  });""")

# 4. Fresh snow. Footprints go INTO the bakery and none come out. The three outside can't be the thief; it's still inside (a tail under the table).
R['riddle-barf-nishaan'] = dict(
 title='Barf mein nishaan andar jaate hain, bahar nahi aate 🐾❄️', caption='teen shaqi bahar khade hain. par nishaan kuch aur keh rahe hain', comment='chor kahan hai? likho', tags=['detective', 'riddle', 'paheli', 'hindi', 'mystery', 'puzzle', 'dimaag', 'reels'],
 lines=[('hook', 'रात भर बर्फ़ गिरी। सुबह बेकरी से सारे बिस्किट गायब!'),
        ('s1', 'बेकरी के बाहर, खरगोश, बकरी और बंदर खड़े हैं। तीनों कहते हैं, हमने कुछ नहीं लिया।'),
        ('s2', 'और बर्फ़ पर पैरों के निशान, सिर्फ़ बेकरी के अंदर की तरफ़ जाते हैं।'),
        ('think', 'चोर कहाँ है?'), ('r1', 'अभी भी अंदर!'),
        ('r2', 'निशान अंदर जाते हैं, पर बाहर एक भी नहीं आता। मतलब चोर बाहर निकला ही नहीं। मेज़ के नीचे देखो, लोमड़ी!'),
        ('cta', 'आपने निशानों की दिशा देखी थी? कमेंट करो, और फॉलो करो।')],
 js=r"""
  const SNOW = '#f4f8ff';
  const prints = (c, hot) => { for (let i = 0; i < 7; i++) { const x = 360 + Math.sin(i) * 14, y = 1220 - i * 70; circ(c, x - 12, y, 11, hot ? '#d12f52' : '#9aa8c0'); circ(c, x + 12, y - 20, 11, hot ? '#d12f52' : '#9aa8c0'); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 7, s2: 6, r1: 2.5, r2: 10 },
    think: ['*Chor kahan hai?*', 'Comment karo'], cta: ['Nishaan ki disha dekhi?', 'Comment karo'],
    caps: { hook: ['*Barf* aur *biscuit gayab!*', 50], s1: ['Teeno bahar: *humne nahi liya*', 46], s2: ['Nishaan *sirf andar* jaate hain', 48], r1: ['*Abhi bhi andar!*', 58], r2: ['Bahar aaya hi nahi. *Mez ke neeche!*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      c.fillStyle = SNOW; c.fillRect(0, 900, 720, 380);
      rr(c, 230, 520, 260, 400, 14, '#c98a3a'); rr(c, 300, 700, 120, 220, 10, '#7a4a2a'); tag(c, 360, 545, 'BAKERY', '#7a4a2a', 1, { size: 30 });
      if (hot) { rr(c, 300, 700, 120, 220, 10, '#3a2a20'); rr(c, 310, 840, 100, 16, 4, '#c98a3a'); line(c, [[350, 900], [330 - Math.sin(t * 6) * 10, 880]], 14, '#e8742a'); glow(c, 360, 860, 120, P.pink, 0.5); }
      prints(c, hot);
      [['rabbit', 'Khargosh', 110], ['goat', 'Bakri', 600]].forEach(([k, n, x], i) => { critter(c, k, x, 1080, 0.42, t, { mood: id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1110, n, P.navy, 1, { size: 24 }); });
      critter(c, 'monkey', 610, 870, 0.36, t, { mood: 'ok', seed: 5 }); tag(c, 610, 895, 'Bandar', P.navy, 1, { size: 22 });
      for (let i = 0; i < 40; i++) circ(c, (i * 131) % 720, ((t * 60 + i * 97) % 900), 4, '#ffffff');
      if (id === 's2') tag(c, 470, 1060, 'SIRF ANDAR ↑', '#d12f52', pop(u, 0.4), { size: 28 });
      if (hot) tag(c, 360, 640, 'LOMDI ANDAR!', '#d12f52', pop(u, 0.6), { size: 30 });
    },
  });""")

# 5. Exactly one of the three lies. Monkey: "Khargosh ne liye." Rabbit: "Bakri ne liye." Goat: "Maine nahi liye."
#    Thief monkey -> monkey and rabbit lie (2). Thief goat -> monkey and goat lie (2). Thief rabbit -> only rabbit lies (1). Unique: rabbit.
R['riddle-ek-jhootha'] = dict(
 title='Teen mein se sirf ek jhooth bol raha hai. Chor kaun? 🎈', caption='har bayaan dhyaan se padho. jawab ek hi hai', comment='chor ka naam likho', tags=['logic', 'riddle', 'paheli', 'hindi', 'puzzle', 'dimaag', 'challenge', 'reels'],
 lines=[('hook', 'मेले से सारे गुब्बारे चोरी! तीन शक्की, और इनमें से सिर्फ़ एक झूठ बोल रहा है।'),
        ('s1', 'बंदर बोला: खरगोश ने लिए। खरगोश बोला: बकरी ने लिए। बकरी बोली: मैंने नहीं लिए।'),
        ('think', 'चोर कौन है?'), ('r1', 'खरगोश!'),
        ('r2', 'बंदर चोर होता, तो बंदर और खरगोश, दोनों झूठे। बकरी चोर होती, तो बंदर और बकरी, दोनों झूठे। सिर्फ़ खरगोश चोर हो, तभी एक ही झूठा बचता है, खरगोश खुद!'),
        ('cta', 'आपने किसका नाम सोचा था? कमेंट करो, और फॉलो करो।')],
 js=r"""
  const COL = ['#e2453c', '#f2b632', '#4f86d9', '#3fae5a', '#e87fa8'];
  const A = [{ k: 'monkey', n: 'Bandar', x: 140, s: 'Khargosh ne|liye!' }, { k: 'rabbit', n: 'Khargosh', x: 360, s: 'Bakri ne|liye!' }, { k: 'goat', n: 'Bakri', x: 580, s: 'Maine nahi|liye!' }];
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6.5, s1: 9, r1: 2.5, r2: 12 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Kiska naam socha tha?', 'Comment karo'],
    caps: { hook: ['*Gubbare chori!* Sirf *ek jhootha*', 46], r1: ['*Khargosh!*', 64], r2: ['Sirf tab *ek hi jhootha* bachta hai', 44] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      for (let i = 0; i < 5; i++) { const x = 120 + i * 120, y = 640 - (id === 'hook' ? ((t * 40 + i * 30) % 300) : 0); line(c, [[x, y + 60], [x, y + 160]], 3, '#555'); circ(c, x, y, 46, COL[i]); }
      tag(c, 360, 520, 'MELA', '#7a4a2a', 1, { size: 32 });
      A.forEach((a, i) => { if (hot && i === 1) glow(c, a.x, 940, 210, P.pink, 0.45);
        critter(c, a.k, a.x, 1060, 0.5, t, { mood: hot && i === 1 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, a.x, 1085, a.n, hot && i === 1 ? '#d12f52' : P.navy, 1, { size: 26 });
        if (id === 's1' || id === 'think') bubble(c, a.x, 800, a.s, a.x, 900, pop(u, 0.3 + i * 2.6), { size: 24 }); });
      if (hot) tag(c, 360, 760, '1 JHOOTHA = KHARGOSH', '#d12f52', pop(u, 0.5), { size: 30 });
    },
  });""")

HEAD = "(function () {\n  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;"
for rid, r in R.items():
    d = os.path.join(HERE, 'reels', rid); os.makedirs(d, exist_ok=True)
    json.dump([{'id': f'r_{i}', 'text': x} for i, x in r['lines']], open(os.path.join(d, 'lines.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=0)
    open(os.path.join(d, 'story.js'), 'w', encoding='utf-8', newline='\n').write(HEAD + r['js'] + '\n})();\n')
    json.dump({'title': r['title'], 'caption': r['caption'], 'hashtags': r['tags'], 'first_comment': r['comment']}, open(os.path.join(HERE, 'meta', rid + '.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
    print('wrote', rid)
