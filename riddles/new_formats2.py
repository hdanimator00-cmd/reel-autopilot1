#!/usr/bin/env python3
"""Socho Zara batch 2 (owner said yes, 15 Nov 2026): 12 more riddles in the 4 new formats. Every answer checked below.
python3 riddles/new_formats2.py"""
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'new_formats.py')).read().split('# 1. DESI DETECTIVE')[0])

HEAD = "(function () {\n  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;\n"
TAIL = "\n})();\n"
def S(body): return HEAD + body + TAIL

# D1. Only the thief lies. The library board on screen says it closes at 8; the owl says he was there till 9. Owl.
make('riddle-paper-leak', 'det', 'Exam ka paper leak! Sirf chor jhooth bol raha hai 📝', 'Teen bayaan. Ek jhooth. Saboot screen par hai 🕵️', 'Chor ka naam likho 👇', [
 ('hook', 'रात साढ़े आठ बजे, जंगल स्कूल से कल का पेपर गायब हो गया! तीन में से सिर्फ़ चोर झूठ बोल रहा है।'),
 ('s1', 'बंदर बोला: मैं नौ बजे तक मैदान में क्रिकेट खेल रहा था। खरगोश बोला: मैं तो आठ बजे ही सो गया था।'),
 ('s2', 'उल्लू बोला: मैं नौ बजे तक लाइब्रेरी में पढ़ रहा था।'),
 ('think', 'चोर कौन है?'),
 ('r1', 'उल्लू! बोर्ड देखो।'),
 ('r2', 'लाइब्रेरी तो आठ बजे ही बंद हो जाती है। तो उल्लू नौ बजे तक अंदर कैसे पढ़ रहा था? झूठ पकड़ा गया!'),
 ('cta', 'आपने बोर्ड देखा था? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 8, s2: 5, r1: 3, r2: 8.5 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Board dekha tha?', 'Comment karo'],
    caps: { hook: ['Paper leak! *Sirf chor jhooth* bolta hai', 44], s1: ['Bandar: *cricket*. Khargosh: *8 baje so gaya*', 40], s2: ['Ullu: *9 baje tak library*', 48], r1: ['*Ullu!* Board dekho', 56], r2: ['Library *8 baje band*. 9 tak kaise?', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 420, 300, 260, 230, 14, '#24305e'); txt(c, 'LIBRARY', 550, 340, 34, '#ffd23f'); rr(c, 450, 370, 200, 90, 10, hot ? '#d12f52' : '#fff6ea'); txt(c, 'BAND: 8 BAJE', 550, 415, 30, hot ? '#fff' : P.ink);
      if (hot) glow(c, 550, 415, 150, P.yellow, 0.5);
      rr(c, 50, 330, 200, 130, 12, '#fff6ea'); txt(c, 'PAPER', 150, 370, 28, P.ink); if (id === 'hook') tag(c, 150, 430, 'GAYAB!', '#d12f52', pop(u, 1), { size: 30 });
      [['monkey', 'Bandar', 130], ['rabbit', 'Khargosh', 360], ['owl', 'Ullu', 590]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 900, 220, P.pink, 0.45);
        critter(c, k, x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's1') { bubble(c, 150, 780, '9 baje tak|cricket', 130, 900, pop(u, 0.3), { size: 26 }); bubble(c, 370, 760, '8 baje|so gaya', 360, 900, pop(u, 3.8), { size: 26 }); }
      if (id === 's2') bubble(c, 520, 760, '9 baje tak|library mein', 590, 880, pop(u, 0.3), { size: 26 });
    },
  });"""))

# D2. The monkey says he never eats sweets, but chashni drips from his hands (on screen from the start). Goat has grass on her
# mouth (she was grazing), bear is asleep on the bench. Only the monkey's words clash with what we see. Monkey.
make('riddle-rasgulla-chor', 'det', 'Rasgulle kisne churaye? Saboot haath par hai 🍮', 'Mithai ki dukaan, teen shaqi, ek chipchipa saboot 🕵️', 'Chor ka naam likho 👇', [
 ('hook', 'हलवाई भालू की दुकान से पूरा डिब्बा रसगुल्ले गायब! तीन लोग पास में थे।'),
 ('s1', 'बकरी बोली: मैं पीछे घास खा रही थी। भालू का बेटा बोला: मैं बेंच पर सो रहा था।'),
 ('s2', 'बंदर बोला: मैं तो मिठाई खाता ही नहीं। मुझे तो रसगुल्ले पसंद भी नहीं।'),
 ('think', 'चोर कौन है?'),
 ('r1', 'बंदर! उसके हाथ देखो।'),
 ('r2', 'जो मिठाई खाता ही नहीं, उसके हाथों से चाशनी क्यों टपक रही है? चोर बंदर!'),
 ('cta', 'आपने चाशनी देखी थी? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 7.5, s2: 6.5, r1: 3, r2: 7 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Chashni dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Rasgulle gayab!* Teen shaqi', 50], s1: ['Bakri: *ghaas*. Bhalu ka beta: *so raha tha*', 40], s2: ['Bandar: *mithai khaata hi nahi*', 46], r1: ['*Bandar!* Haath dekho', 56], r2: ['Mithai nahi khaata? *Chashni kyun?*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 560, 600, 130, 16, '#c98a3a'); txt(c, 'HALWAI', 360, 600, 32, '#7a4a2a'); rr(c, 290, 620, 140, 60, 10, '#fff6ea'); txt(c, 'KHAALI', 360, 652, 24, '#d12f52');
      critter(c, 'goat', 140, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); for (let i = 0; i < 4; i++) line(c, [[110 + i * 12, 935], [104 + i * 12, 955]], 5, '#3a9a3a'); tag(c, 140, 1085, 'Bakri', P.navy, 1, { size: 26 });
      rr(c, 270, 990, 180, 22, 8, '#7a4a2a'); critter(c, 'bear', 360, 1060, 0.4, t, { mood: 'ok', seed: 2 }); tag(c, 360, 960, 'Zzz', P.navy, 1, { size: 26 }); tag(c, 360, 1085, 'Bhalu Jr.', P.navy, 1, { size: 26 });
      if (hot) glow(c, 580, 930, 200, P.pink, 0.45); critter(c, 'monkey', 580, 1060, 0.5, t, { mood: hot ? 'scared' : id === 'think' ? 'think' : 'sly', seed: 3 });
      for (const hx of [530, 630]) for (let i = 0; i < 3; i++) { const yy = 960 + ((t * 60 + i * 25) % 60); circ(c, hx + i * 8 - 8, yy, 6, '#ffd36a'); }
      tag(c, 580, 1085, 'Bandar', hot ? '#d12f52' : P.navy, 1, { size: 26 });
      if (id === 's1') { bubble(c, 150, 800, 'Peeche|ghaas kha rahi thi', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 380, 820, 'Bench par|so raha tha', 360, 940, pop(u, 3.5), { size: 24 }); }
      if (id === 's2') bubble(c, 520, 780, 'Main mithai|khaata hi nahi!', 580, 880, pop(u, 0.3), { size: 26 });
      if (hot) tag(c, 580, 800, 'CHASHNI!', '#d12f52', pop(u, 0.4), { size: 32 });
    },
  });"""))

# D3. Joota chupai: the hidden shoes are in the cupboard; the footprints in the spilt haldi lead there and they are split
# hooves (two toes). The goat has hooves, the fox and the bear have paws. Goat.
make('riddle-joota-chupai', 'det', 'Dulhe ke joote kisne chhupaye? Pairon ke nishaan dekho 👞', 'Shaadi mein joota chupai! Haldi par nishaan, teen shaqi 🕵️', 'Naam likho 👇', [
 ('hook', 'बंदर की शादी में दूल्हे के जूते गायब! फ़र्श पर गिरी हल्दी पर किसी के पैरों के निशान हैं।'),
 ('s1', 'निशान सीधे अलमारी तक जाते हैं। शक है लोमड़ी, भालू और बकरी पर।'),
 ('s2', 'तीनों बोले, मैं तो अलमारी के पास गया ही नहीं।'),
 ('think', 'जूते किसने छुपाए?'),
 ('r1', 'बकरी!'),
 ('r2', 'निशान दो हिस्सों वाले खुर के हैं। लोमड़ी और भालू के पंजे होते हैं, खुर सिर्फ़ बकरी का है। जूते बकरी ने छुपाए!'),
 ('cta', 'आपने खुर पहचाने? कमेंट करो, और फॉलो करो।')], S(r"""
  const hoof = (x, y, s) => { oval(c0(), x - 7 * s, y, 6 * s, 11 * s, '#e0a020'); oval(c0(), x + 7 * s, y, 6 * s, 11 * s, '#e0a020'); };
  let CC = null; const c0 = () => CC;
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 7, s1: 6, s2: 4, r1: 2.5, r2: 10 },
    think: ['*Kisne chhupaye?*', 'Naam comment karo'], cta: ['Khur pehchaane?', 'Comment karo'],
    caps: { hook: ['Dulhe ke *joote gayab!* Haldi par nishaan', 44], s1: ['Nishaan *almaari* tak. Teen shaqi', 46], s2: ['Teeno: *main gaya hi nahi*', 48], r1: ['*Bakri!*', 70], r2: ['Ye *khur* ke nishaan hain', 50] },
    scene(c, t, id, u, d) {
      CC = c; SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 500, 380, 180, 330, 14, '#8a5a30'); rr(c, 510, 390, 75, 310, 8, '#9a6a3a'); rr(c, 595, 390, 75, 310, 8, '#9a6a3a'); txt(c, 'ALMAARI', 590, 360, 26, '#7a4a2a');
      oval(c, 200, 760, 120, 26, '#ffcc33'); txt(c, 'HALDI', 200, 760, 22, '#7a4a2a');
      for (let i = 0; i < 6; i++) { const x = 250 + i * 45, y = 760 - i * 18; if (hot) glow(c, x, y, 40, P.yellow, 0.4); hoof(x, y, hot && id === 'r2' ? 1.3 : 1); }
      [['fox', 'Lomdi', 130], ['bear', 'Bhalu', 330], ['goat', 'Bakri', 530]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 920, 200, P.pink, 0.45);
        critter(c, k, x, 1060, 0.48, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's2') { bubble(c, 330, 800, 'Main gaya|hi nahi!', 330, 900, pop(u, 0.2), { size: 28 }); }
      if (id === 'r2') { tag(c, 130, 880, 'PANJA', P.navy, pop(u, 1.5), { size: 24 }); tag(c, 330, 880, 'PANJA', P.navy, pop(u, 2.5), { size: 24 }); tag(c, 530, 880, 'KHUR ✓', '#d12f52', pop(u, 3.5), { size: 26 }); }
    },
  });"""))

# G1. The blackboard says 31 June; June has only 30 days.
make('riddle-galti-31-june', 'galti', 'Is classroom mein ek galti hai. 5 second! 📚', 'Board, ghadi, naksha, globe... ek cheez galat hai 👀', 'Kitne second lage? 👇', [
 ('hook', 'इस क्लासरूम में एक चीज़ गलत है। पाँच सेकंड में ढूँढो!'),
 ('s1', 'ब्लैकबोर्ड, घड़ी, नक्शा, ग्लोब, बच्चे... हर चीज़ ध्यान से देखो।'),
 ('think', 'गलती क्या है?'),
 ('r1', 'तारीख़!'),
 ('r2', 'बोर्ड पर लिखा है इकतीस जून। पर जून में सिर्फ़ तीस दिन होते हैं!'),
 ('cta', 'आपको कितने सेकंड लगे? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 7 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Kitne second lage?', 'Comment karo'],
    caps: { hook: ['Classroom mein ek *galti*. *5 second!*', 46], s1: ['Board, ghadi, naksha, *sab dekho*', 48], r1: ['*Tareekh!*', 70], r2: ['June mein *sirf 30 din!*', 54] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 300, 420, 260, 12, '#1f4a3a'); rr(c, 50, 290, 440, 280, 14, 'rgba(0,0,0,0)');
      txt(c, 'Tareekh: 31 June', 270, 350, 34, hot ? '#ffd23f' : '#f4f4f4'); txt(c, '7 x 8 = 56', 270, 420, 34, '#f4f4f4'); txt(c, 'Aaj: Paheli', 270, 490, 30, '#f4f4f4');
      if (hot) glow(c, 270, 350, 160, P.pink, 0.45);
      circ(c, 600, 330, 60, '#fff6ea'); line(c, [[600, 330], [630, 310]], 6, P.ink); line(c, [[600, 330], [600, 290]], 4, P.ink);
      rr(c, 520, 420, 160, 120, 8, '#8ac4e8'); oval(c, 580, 480, 40, 26, '#5aa860'); circ(c, 600, 630, 46, '#3a8ad8'); oval(c, 590, 620, 22, 16, '#5aa860');
      [['rabbit', 130], ['monkey', 330], ['owl', 530]].forEach(([k, x], i) => { rr(c, x - 80, 960, 160, 20, 6, '#7a4a2a'); critter(c, k, x, 1060, 0.44, t, { mood: id === 'think' ? 'think' : 'happy', seed: i }); });
      if (id === 'r2') tag(c, 270, 600, 'JUNE = 30 DIN', '#d12f52', pop(u, 1), { size: 32 });
    },
  });"""))

# G2. A cricket match with 4 stumps at the bowler's end; a wicket has 3 stumps.
make('riddle-galti-stumps', 'galti', 'Is cricket match mein ek galti dhoondo! 🏏', 'Batsman, bowler, umpire... ek cheez galat hai. 5 second 👀', 'Kitne second lage? 👇', [
 ('hook', 'इस क्रिकेट मैच में एक चीज़ गलत है। पाँच सेकंड में ढूँढो!'),
 ('s1', 'बल्लेबाज़, गेंदबाज़, अंपायर, विकेट, दर्शक... सब ध्यान से देखो।'),
 ('think', 'गलती क्या है?'),
 ('r1', 'विकेट!'),
 ('r2', 'एक तरफ़ चार स्टंप लगे हैं। क्रिकेट में विकेट में सिर्फ़ तीन स्टंप होते हैं!'),
 ('cta', 'आपने गिने थे? कमेंट करो, और फॉलो करो।')], S(r"""
  const stumps = (c, x, y, n, hot) => { if (hot) glow(c, x, y - 50, 110, P.pink, 0.5); for (let i = 0; i < n; i++) rr(c, x - (n - 1) * 9 + i * 18 - 4, y - 110, 8, 110, 3, '#f4e6c8'); rr(c, x - (n - 1) * 9 - 6, y - 116, (n - 1) * 18 + 12, 6, 3, '#e0a020'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 8 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Stumps gine the?', 'Comment karo'],
    caps: { hook: ['Cricket mein ek *galti*. *5 second!*', 48], s1: ['Batsman, bowler, umpire, *wicket*', 48], r1: ['*Wicket!*', 70], r2: ['Wicket mein *sirf 3 stump!*', 54] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      poly(c, [[300, 640], [420, 640], [520, 1100], [200, 1100]], '#d8c088');
      stumps(c, 360, 690, 3, false); stumps(c, 360, 1080, 4, hot);
      critter(c, 'monkey', 450, 760, 0.36, t, { mood: 'happy', seed: 1 }); tag(c, 450, 780, 'Batsman', P.navy, 1, { size: 20 });
      critter(c, 'lion', 240, 1060, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: 2 }); tag(c, 240, 1085, 'Bowler', P.navy, 1, { size: 22 });
      critter(c, 'owl', 560, 1040, 0.4, t, { mood: 'ok', seed: 3 }); tag(c, 560, 1085, 'Umpire', P.navy, 1, { size: 22 });
      for (let i = 0; i < 6; i++) critter(c, ['rabbit', 'goat', 'fox'][i % 3], 70 + i * 116, 560, 0.2, t, { mood: 'happy', seed: i, hop: true });
      if (id === 'r2') tag(c, 360, 900, '4 STUMP ✗', '#d12f52', pop(u, 0.8), { size: 32 });
    },
  });"""))

# G3. The traffic light has green on top and red at the bottom; red is always at the top (so it can be read by position too).
make('riddle-galti-signal', 'galti', 'Is chauraahe par ek galti hai. 5 second! 🚦', 'Gaadiyan, zebra crossing, signal... ek cheez ulti hai 👀', 'Kitne second lage? 👇', [
 ('hook', 'इस चौराहे पर एक चीज़ गलत है। पाँच सेकंड में ढूँढो!'),
 ('s1', 'गाड़ियाँ, ज़ेबरा क्रॉसिंग, सिग्नल, पुलिस वाला... सब ध्यान से देखो।'),
 ('think', 'गलती क्या है?'),
 ('r1', 'सिग्नल!'),
 ('r2', 'इस सिग्नल में हरी बत्ती सबसे ऊपर है। असली सिग्नल में लाल बत्ती हमेशा सबसे ऊपर होती है, ताकि रंग न पहचानने वाले भी जगह से समझ जाएँ।'),
 ('cta', 'आपने पकड़ा? कमेंट करो, और फॉलो करो।')], S(r"""
  const light = (c, x, y, hot) => { if (hot) glow(c, x, y, 160, P.pink, 0.5); rr(c, x - 6, y + 120, 12, 260, 4, '#4a4a5a'); rr(c, x - 44, y - 130, 88, 250, 18, '#24242e'); circ(c, x, y - 85, 30, '#3ee08a'); circ(c, x, y - 5, 30, '#ffd23f'); circ(c, x, y + 75, 30, '#ff3a3a'); };
  const car = (c, x, y, col) => { rr(c, x - 80, y - 40, 160, 60, 16, col); rr(c, x - 50, y - 75, 100, 44, 12, col); rr(c, x - 40, y - 68, 36, 28, 6, '#cfe8ff'); circ(c, x - 50, y + 24, 18, P.ink); circ(c, x + 50, y + 24, 18, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 11 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Aapne pakda?', 'Comment karo'],
    caps: { hook: ['Chauraahe par *galti*. *5 second!*', 48], s1: ['Gaadiyan, zebra, *signal*, police', 48], r1: ['*Signal!*', 70], r2: ['*Laal hamesha upar* hoti hai', 52] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 0, 760, 720, 520, 0, '#4a4a56'); for (let i = 0; i < 7; i++) rr(c, 40 + i * 95, 1000, 60, 140, 4, '#f4f4f4');
      light(c, 600, 480, hot); car(c, 200, 900, '#d12f52'); car(c, 420, 880, '#2f6bd8');
      critter(c, 'elephant', 110, 1150, 0.4, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 110, 1170, 'Police', P.navy, 1, { size: 22 });
      if (id === 'r2') { tag(c, 470, 395, 'HARA UPAR ✗', '#d12f52', pop(u, 0.8), { size: 28 }); tag(c, 470, 555, 'LAAL NEECHE ✗', '#d12f52', pop(u, 2), { size: 28 }); }
    },
  });"""))

# P1. pen + copy = 110, copy = pen + 100: 2 pen + 100 = 110, pen = 5, copy = 105. (Not 10: then copy 110, total 120.)
make('riddle-pen-copy', 'paisa', 'Pen aur copy ₹110. Copy ₹100 mehngi. Pen kitne ka? ✏️', 'Jaldi mein jawab mat dena. Ek baar jodkar dekho 🤔', 'Pen ka daam likho 👇', [
 ('hook', 'एक पेन और एक कॉपी, दोनों मिलाकर एक सौ दस रुपये।'),
 ('s1', 'कॉपी, पेन से पूरे सौ रुपये महँगी है।'),
 ('think', 'पेन कितने का है?'),
 ('r1', 'पाँच रुपये! दस नहीं।'),
 ('r2', 'अगर पेन दस का होता, तो कॉपी एक सौ दस की, और दोनों एक सौ बीस। पेन पाँच, कॉपी एक सौ पाँच। फ़र्क सौ, जोड़ एक सौ दस।'),
 ('cta', 'आपने दस बोला था? कमेंट करो, और फॉलो करो।')], S(r"""
  const pen = (c, x, y) => { c.save(); c.translate(x, y); c.rotate(-0.5); rr(c, -90, -12, 180, 24, 8, '#2f6bd8'); poly(c, [[90, -12], [120, 0], [90, 12]], '#f4e6c8'); c.restore(); };
  const copy = (c, x, y) => { rr(c, x - 80, y - 100, 160, 200, 10, '#e8a03a'); rr(c, x - 60, y - 70, 120, 40, 6, '#fff6ea'); txt(c, 'COPY', x, y - 50, 24, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 4.5, s1: 4, r1: 3, r2: 12 },
    think: ['*Pen kitne ka?*', '₹ comment karo'], cta: ['₹10 bola tha?', 'Comment karo'],
    caps: { hook: ['Pen + copy = *₹110*', 58], s1: ['Copy, pen se *₹100 mehngi*', 52], r1: ['*₹5!* ₹10 nahi', 62], r2: ['₹5 + ₹105 = *₹110* ✓', 56] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); pen(c, 230, 620); copy(c, 500, 620); critter(c, 'monkey', 360, 1060, 0.5, t, { mood: id === 'think' ? 'think' : id === 'r1' || id === 'r2' ? 'happy' : 'ok', seed: 1 });
      if (id === 'hook') tag(c, 360, 830, 'PEN + COPY = ₹110', P.navy, pop(u, 0.5), { size: 34 });
      if (id === 's1') tag(c, 360, 830, 'COPY = PEN + ₹100', P.navy, pop(u, 0.3), { size: 34 });
      if (id === 'r1' || id === 'r2') { tag(c, 230, 760, '₹5', '#0f6b58', 1, { size: 40 }); tag(c, 500, 760, '₹105', '#0f6b58', pop(u, 0.3), { size: 40 }); }
      if (id === 'r2') { tag(c, 360, 450, '₹10 + ₹110 = ₹120 ✗', '#d12f52', pop(u, 1), { size: 30 }); tag(c, 360, 900, '₹5 + ₹105 = ₹110 ✓', '#0f6b58', pop(u, 6), { size: 32 }); }
    },
  });"""))

# P2. ₹1,000 x 12 = ₹12,000 for a ₹10,000 phone: ₹2,000 extra (20% more).
make('riddle-emi-phone', 'paisa', '₹10,000 ka phone, "sirf ₹1,000 mahina"... asli keemat kitni? 📱', 'EMI ka chhota number, bada khel. Jodkar dekho 🤔', 'Kitna zyada diya? Likho 👇', [
 ('hook', 'दस हज़ार रुपये का फ़ोन। दुकानदार बोला: सिर्फ़ एक हज़ार रुपये महीना, बस बारह महीने!'),
 ('s1', 'खरगोश खुश हो गया। इतना सस्ता! उसने साइन कर दिया।'),
 ('think', 'उसने कितने रुपये ज़्यादा दिए?'),
 ('r1', 'दो हज़ार रुपये!'),
 ('r2', 'एक हज़ार गुणा बारह, यानी बारह हज़ार। फ़ोन था दस हज़ार का। यानी दो हज़ार ज़्यादा, पूरे बीस प्रतिशत!'),
 ('cta', 'आपने जोड़ा था? कमेंट करो, और फॉलो करो।')], S(r"""
  const phone = (c, x, y) => { rr(c, x - 70, y - 130, 140, 260, 22, '#24242e'); rr(c, x - 58, y - 110, 116, 210, 12, '#7ab8ff'); txt(c, '₹10,000', x, y - 10, 26, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6.5, s1: 5, r1: 2.5, r2: 9 },
    think: ['*Kitna zyada?*', '₹ comment karo'], cta: ['Jodkar dekha tha?', 'Comment karo'],
    caps: { hook: ['₹10,000 phone. *₹1,000 × 12 mahine*', 46], s1: ['Khargosh: *itna sasta!*', 54], r1: ['*₹2,000 zyada!*', 62], r2: ['₹1,000 × 12 = *₹12,000*', 56] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); phone(c, 360, 560);
      critter(c, 'fox', 170, 1060, 0.5, t, { mood: 'sly', seed: 1 }); tag(c, 170, 1085, 'Dukaandar', P.navy, 1, { size: 24 });
      critter(c, 'rabbit', 550, 1060, 0.5, t, { mood: id === 'r1' || id === 'r2' ? 'shock' : 'happy', seed: 2, hop: id === 's1' }); tag(c, 550, 1085, 'Khargosh', P.navy, 1, { size: 24 });
      if (id === 'hook') bubble(c, 250, 820, 'Sirf ₹1,000|mahina!', 170, 900, pop(u, 2), { size: 28 });
      if (id === 'r2') { for (let i = 0; i < 12; i++) tag(c, 120 + (i % 6) * 96, 790 + Math.floor(i / 6) * 56, '₹1,000', '#0f6b58', pop(u, 0.2 + i * 0.15), { size: 20 }); tag(c, 360, 380, '₹12,000 − ₹10,000 = ₹2,000', '#d12f52', pop(u, 3), { size: 30 }); }
    },
  });"""))

# P3. Items cost ₹100 each and you need 3. "Buy 2 get 1 free": pay ₹200 for ₹300 of goods = 33.3% off. "30% off": pay ₹210.
make('riddle-offer-sasta', 'paisa', '"2 lo 1 free" ya "30% off"? Kaunsa sasta? 🛍️', 'Dono offer ek jaise lagte hain. Ek mein ₹10 bachte hain 🤔', 'Kaunsa offer? Likho 👇', [
 ('hook', 'एक दुकान पर दो ऑफ़र। दो लो एक फ़्री, या हर चीज़ पर तीस प्रतिशत छूट।'),
 ('s1', 'हर चीज़ सौ रुपये की है, और आपको तीन चाहिए।'),
 ('think', 'कौन सा ऑफ़र सस्ता है?'),
 ('r1', 'दो लो एक फ़्री!'),
 ('r2', 'दो लो एक फ़्री में तीन चीज़ें दो सौ में मिलीं। तीस प्रतिशत छूट में तीन सौ के दो सौ दस। दस रुपये बचे, क्योंकि ये असल में तैंतीस प्रतिशत छूट है।'),
 ('cta', 'आपने कौन सा चुना था? कमेंट करो, और फॉलो करो।')], S(r"""
  const bag = (c, x, y, col) => { rr(c, x - 50, y - 60, 100, 110, 12, col); line(c, [[x - 25, y - 60], [x - 20, y - 90], [x + 20, y - 90], [x + 25, y - 60]], 6, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 4.5, r1: 2.5, r2: 12 },
    think: ['*Kaunsa sasta?*', 'Comment karo'], cta: ['Kaunsa chuna tha?', 'Comment karo'],
    caps: { hook: ['*2 lo 1 free* ya *30% off?*', 54], s1: ['₹100 ki cheez, chahiye *3*', 54], r1: ['*2 lo 1 free!*', 62], r2: ['₹200 vs ₹210. *₹10 bache*', 54] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 60, 300, 280, 140, 16, '#d12f52'); txt(c, '2 LO 1 FREE', 200, 370, 34, '#fff'); rr(c, 380, 300, 280, 140, 16, '#2f6bd8'); txt(c, '30% OFF', 520, 370, 40, '#fff');
      [0, 1, 2].forEach((i) => bag(c, 220 + i * 140, 700, ['#e8a03a', '#7ac46a', '#c7a0e8'][i]));
      critter(c, 'goat', 360, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'happy', seed: 1 });
      if (id === 'r1' || id === 'r2') glow(c, 200, 370, 170, P.yellow, 0.5);
      if (id === 'r2') { tag(c, 200, 480, '₹200', '#0f6b58', pop(u, 1), { size: 40 }); tag(c, 520, 480, '₹210', '#d12f52', pop(u, 4), { size: 40 }); tag(c, 360, 860, '= 33% OFF', '#0f6b58', pop(u, 8), { size: 36 }); }
    },
  });"""))

# K1. Gas smell at home: a switch can make a spark and light the gas. Don't touch switches; turn off the regulator, open doors
# and windows, go out, call for help from outside. (Standard LPG safety advice.)
make('riddle-gas-leak', 'kya', 'Ghar mein gas ki smell! Light jalaoge? 🔥', 'Andhera hai, smell aa rahi hai. Pehla kaam kya? Galat jawab khatarnak hai 🤔', 'Aap kya karoge? Likho 👇', [
 ('hook', 'रात को घर लौटे, और रसोई से गैस की तेज़ बदबू आ रही है! अंधेरा है।'),
 ('s1', 'हाथी का हाथ सीधा बत्ती के स्विच पर गया। रुको!'),
 ('think', 'तुम क्या करोगे?'),
 ('r1', 'स्विच मत छूना!'),
 ('r2', 'स्विच दबाने से एक छोटी सी चिंगारी निकलती है, और गैस भड़क सकती है। रेगुलेटर बंद करो, खिड़की दरवाज़े खोलो, बाहर निकलो, और बाहर से मदद बुलाओ।'),
 ('cta', 'आप पहले क्या करते? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 4.5, r1: 2.5, r2: 13 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Pehle kya karte?', 'Comment karo'],
    caps: { hook: ['Raat. Andhera. *Gas ki smell!*', 52], s1: ['Haath *switch* par... *ruko!*', 54], r1: ['*Switch mat chhoona!*', 58], r2: ['Regulator band → *khidki kholo* → bahar', 42] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t); c.fillStyle = 'rgba(6,4,24,.55)'; c.fillRect(0, 0, 720, 1280);
      rr(c, 420, 520, 260, 200, 12, '#9aa0a8'); rr(c, 470, 470, 70, 50, 8, '#d12f52'); txt(c, 'GAS', 505, 600, 30, P.ink);
      for (let i = 0; i < 6; i++) { const k = ((t * 0.4 + i / 6) % 1); oval(c, 480 - k * 260, 560 - k * 140, 30 + k * 40, 16 + k * 20, `rgba(190,230,120,${0.5 * (1 - k)})`); }
      rr(c, 120, 520, 70, 100, 10, '#f4f0e8'); rr(c, 140, 540, 30, 40, 6, id === 's1' ? '#ffd23f' : '#d8d8e0'); if (id === 's1' || id === 'r1') glow(c, 155, 570, 110, P.pink, 0.5);
      critter(c, 'elephant', 250, 1060, 0.55, t, { mood: id === 'r1' ? 'shock' : 'scared', seed: 1 });
      if (id === 'r1' || id === 'r2') tag(c, 155, 470, 'CHINGAARI = KHATRA', '#d12f52', pop(u, 0.3), { size: 26 });
      if (id === 'r2') { tag(c, 520, 760, '1. REGULATOR BAND', '#0f6b58', pop(u, 5), { size: 24 }); tag(c, 520, 820, '2. KHIDKI KHOLO', '#0f6b58', pop(u, 6.5), { size: 24 }); tag(c, 520, 880, '3. BAHAR NIKLO', '#0f6b58', pop(u, 8), { size: 24 }); }
    },
  });"""))

# K2. Clothes on fire: running fans the flames. Stop, drop and roll, covering your face. (Standard fire-safety advice.)
make('riddle-kapde-aag', 'kya', 'Kapdon mein aag lag gayi! Bhaagoge? 🔥', 'Sabse pehle dimaag kehta hai: bhaago! Par sahi jawab ulta hai 🤔', 'Aap kya karoge? Likho 👇', [
 ('hook', 'दिवाली की रात, बंदर के कुर्ते में आग लग गई!'),
 ('s1', 'उसका मन कहता है, भागो! पानी की तरफ़ दौड़ो!'),
 ('think', 'तुम क्या करोगे?'),
 ('r1', 'भागना नहीं! रुको, लेटो, लुढ़को!'),
 ('r2', 'भागने से हवा लगती है, और आग और तेज़ होती है। रुको, ज़मीन पर लेट जाओ, चेहरा हाथों से ढको, और लुढ़को, जब तक आग बुझ न जाए।'),
 ('cta', 'आप भागते या लुढ़कते? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 4, s1: 4, r1: 4, r2: 12 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Bhaagte ya ludhakte?', 'Comment karo'],
    caps: { hook: ['Kurte mein *aag!*', 62], s1: ['Mann kehta hai: *bhaago!*', 56], r1: ['*Ruko, leto, ludhko!*', 56], r2: ['Bhaagne se *aag badhti* hai', 52] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); c.fillStyle = 'rgba(10,6,40,.45)'; c.fillRect(0, 0, 720, 1280);
      for (let i = 0; i < 6; i++) circ(c, 80 + i * 115, 240 + (i % 2) * 40, 6, ['#ffd23f', '#ff6a3a', '#7ab8ff'][i % 3]);
      const roll = id === 'r2' ? pop(u, 4, 4) : 0, fire = id === 'r2' ? 1 - pop(u, 8, 3) : 1;
      if (id === 'r2' && u > 4) { c.save(); c.translate(360, 1040); c.rotate(roll * Math.PI * 4); c.translate(-360, -1040); }
      critter(c, 'monkey', 360 + (id === 's1' ? Math.sin(t * 8) * 10 : 0), 1060, 0.55, t, { mood: 'scared', seed: 1 });
      if (id === 'r2' && u > 4) c.restore();
      if (fire > 0.05) for (let i = 0; i < 4; i++) { const ff = 0.6 + Math.sin(t * 12 + i) * 0.2; poly(c, [[320 + i * 25, 990], [332 + i * 25, 930 - ff * 40], [344 + i * 25, 990]], `rgba(255,${120 + i * 30},40,${fire})`); }
      if (id === 's1') tag(c, 560, 800, 'BHAAGO? →', P.navy, pop(u, 0.5), { size: 32 });
      if (id === 'r1' || id === 'r2') { tag(c, 360, 760, 'RUKO → LETO → LUDHKO', '#0f6b58', pop(u, 0.5), { size: 30 }); tag(c, 560, 860, 'BHAAGNA ✗', '#d12f52', pop(u, 1.5), { size: 26 }); }
    },
  });"""))

# K3. Stuck in a lift: press the alarm / call button and wait for help; never force the doors or climb out (the lift can move).
make('riddle-lift-atak', 'kya', 'Lift beech mein atak gayi! Darwaza khologe? 🛗', 'Phone mein signal nahi, lift ruki hui. Sahi kaam kya hai? 🤔', 'Aap kya karoge? Likho 👇', [
 ('hook', 'दसवीं मंज़िल जाते हुए लिफ़्ट बीच में अटक गई! बत्ती भी झपक रही है।'),
 ('s1', 'भालू बोला: चलो, दरवाज़ा ज़ोर से खोलकर बाहर कूद जाते हैं!'),
 ('think', 'तुम क्या करोगे?'),
 ('r1', 'अलार्म का बटन दबाओ!'),
 ('r2', 'लिफ़्ट के अंदर अलार्म या कॉल का बटन होता है। उसे दबाओ और मदद का इंतज़ार करो। दरवाज़ा ज़बरदस्ती मत खोलो, लिफ़्ट कभी भी चल सकती है।'),
 ('cta', 'आप क्या करते? कमेंट करो, और फॉलो करो।')], S(r"""
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 5, r1: 3, r2: 12 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Aap kya karte?', 'Comment karo'],
    caps: { hook: ['Lift *beech mein atak gayi!*', 54], s1: ['Bhalu: *darwaza kholo, koodo!*', 48], r1: ['*Alarm button dabao!*', 56], r2: ['Darwaza *zabardasti mat* kholo', 50] },
    scene(c, t, id, u, d) {
      SET.office(c, t); const flick = (Math.sin(t * 17) > 0.6) ? 0.5 : 0.25; c.fillStyle = `rgba(6,4,24,${flick})`; c.fillRect(0, 0, 720, 1280);
      rr(c, 80, 300, 560, 820, 16, 'rgba(160,170,190,.35)'); rr(c, 300, 300, 4, 820, 0, P.ink);
      rr(c, 560, 520, 60, 200, 10, '#d8d8e0'); for (let i = 0; i < 4; i++) circ(c, 590, 550 + i * 40, 12, '#9aa0a8'); circ(c, 590, 700, 16, '#ffd23f');
      if (id === 'r1' || id === 'r2') { glow(c, 590, 700, 100, P.yellow, 0.7); tag(c, 470, 760, 'ALARM', '#0f6b58', 1, { size: 26 }); }
      critter(c, 'bear', 220, 1060, 0.5, t, { mood: id === 's1' ? 'sly' : 'scared', seed: 1 }); critter(c, 'rabbit', 440, 1060, 0.45, t, { mood: id === 'think' ? 'think' : 'scared', seed: 2 });
      if (id === 's1') bubble(c, 230, 800, 'Darwaza kholo,|kood jaate hain!', 220, 900, pop(u, 0.3), { size: 26 });
      if (id === 'r2') tag(c, 300, 560, 'ZABARDASTI ✗', '#d12f52', pop(u, 5), { size: 28 });
    },
  });"""))
