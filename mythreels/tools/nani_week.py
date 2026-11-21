#!/usr/bin/env python3
"""Nani ki Chalisa, chaupai 10-22 (parts 12-24 of 43): one week of Ek Chaupai Roz at 2 a day, with chaupai 9 (tools/nani_chalisa.py).

Every reel: Nani's courtyard at night, the grandson asks (hook card), Nani recites each line of the chaupai and tells its katha with a
new picture for every sentence, the boy reacts, Nani's lesson, goodnight with the next part. Shared look in kit/nani.js.
Text: Hanuman Chalisa by Goswami Tulsidas (public domain); meanings as in Gita Press, Gorakhpur.

python tools/nani_week.py [cno ...]      writes reels/n4NN-nani-chaupai-<cno>/
then: python -X utf8 tools/produce.py reels/<id>
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_META = os.path.join(ROOT, 'reels', '411-chaupai-9', 'meta.json')

# each reel: cno, line 1, line 2, hook, next part's first line, lesson card, beats [(id, who, text, shot JS)]
# beats always: h1 (boy), b00 (nani), b01 (recite line 1), b02 (katha), b03 (boy), b04 (recite line 2), b05, b06 (katha), b07 (boy), b08 (lesson), end
H = "HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide')"
B0 = "HOME({ arms: A(t0, [[0, 'rest']]) }, {}, 'nani')".replace("A(t0, [[0, 'rest']])", "'bless'")
WOW = lambda arms='open', jump=False: "HOME({}, { arms: '%s', jump: %s, face: { eyes: 'wide', mouth: 'o' } }, 'boy')" % (arms, 'true' if jump else 'false')
LESSON = "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid')"
END = "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide')"
HAN = lambda set_, cam, o, extra='', setopt='undefined': f"SCENE('{set_}', '{cam}', (ctx, t) => {{ {extra} char(ctx, 'hanuman', 360, 1170, 0.82, t, {o}); }}, {setopt})"

REELS = [
 dict(cno=10, l1='भीम रूप धरि असुर सँहारे', l2='रामचंद्र के काज सँवारे', hook='हनुमान जी का\\nभीम रूप!', next='लाय सजीवन लखन जियाये', lesson='काम बड़ा, घमंड नहीं 🙏', beats=[
  ('h1', 'nati', 'नानी, हनुमान जी लड़ते भी थे?', H),
  ('b00', 'nani', 'हाँ बेटा, बहुत बहादुरी से। सुन।', B0),
  ('b01', 'nani', 'भीम रूप धरि असुर सँहारे।', HAN('battle', 'push', "{ arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }", "MYTH.aura(ctx, 360, 620, 260, t);")),
  ('b02', 'nani', 'लंका के युद्ध में हनुमान जी ने विशाल रूप लिया, और बड़े-बड़े राक्षसों को हरा दिया।', "SCENE('battle', 'wide', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'asura', 560, 1170, 0.7, t, { flip: true, arms: k > 0.5 ? 'cover' : 'fist', face: { eyes: k > 0.5 ? 'wide' : 'angry', mouth: 'o' } }); char(ctx, 'hanuman', 230, 1170, 0.6 + 0.3 * Math.min(1, k * 2), t, { arms: k > 0.5 ? 'up' : 'hips', hold: 'gada', face: { eyes: 'angry', mouth: 'shout' } }); if (k > 0.5) MYTH.shock(ctx, 420, 760, t, h.first('b02') + 1); })"),
  ('b03', 'nati', 'सबको अकेले?', WOW()),
  ('b04', 'nani', 'रामचंद्र के काज सँवारे।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.7, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b05', 'nani', 'श्री राम का हर काम, हनुमान जी ने पूरा किया।', "SCENE('court', 'wide', (ctx, t) => { char(ctx, 'lakshman', 160, 1170, 0.66, t, { arms: 'rest', hold: 'bow' }); char(ctx, 'rama', 360, 1170, 0.74, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 570, 1170, 0.66, t, { flip: true, arms: 'namaste' }); })"),
  ('b06', 'nani', 'पर सारा श्रेय, हमेशा राम जी को दिया।', "SCENE('heaven', 'push', (ctx, t) => { char(ctx, 'rama', 300, 1170, 0.82, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 520, 1170, 0.55, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 18); })"),
  ('b07', 'nati', 'इतना बड़ा काम, फिर भी घमंड नहीं!', WOW('namaste')),
  ('b08', 'nani', 'यही सीख है बेटा। बड़ा काम करो, पर घमंड मत करो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=11, l1='लाय सजीवन लखन जियाये', l2='श्रीरघुबीर हरषि उर लाये', hook='पूरा पहाड़ ही\\nउठा लाए!', next='रघुपति कीन्ही बहुत बड़ाई', lesson='अपनों के लिए कुछ भी 🙏', beats=[
  ('h1', 'nati', 'नानी, लक्ष्मण जी को क्या हुआ था?', H),
  ('b00', 'nani', 'युद्ध में उन्हें शक्ति बाण लगा था। सुन।', B0),
  ('b01', 'nani', 'लाय सजीवन लखन जियाये।', "SCENE('sky', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1100 + Math.sin(t * 2) * 20, 0.8, t, { pose: 'fly', lean: 0.2, arms: 'carry', hold: 'mountain', face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'night' })"),
  ('b02', 'nani', 'लक्ष्मण जी बेहोश थे, और सुबह से पहले संजीवनी बूटी चाहिए थी।', "SCENE('battle', 'mid', (ctx, t) => { char(ctx, 'lakshman', 470, 1170, 0.72, t, { lean: -1.45, face: { eyes: 'closed', mouth: 'calm' } }); char(ctx, 'rama', 230, 1170, 0.78, t, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown', tears: true } }); }, { time: 'night' })"),
  ('b03', 'nani', 'बूटी पहचान में नहीं आई, तो हनुमान जी पूरा पर्वत ही उठा लाए!', "SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b03', t); char(ctx, 'hanuman', 120 + 480 * k, 1000 - Math.sin(k * Math.PI) * 200, 0.62, t, { pose: 'fly', lean: 0.5, arms: 'carry', hold: 'mountain', face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'night' })"),
  ('b04', 'nati', 'पूरा पहाड़!', WOW('up', True)),
  ('b05', 'nani', 'श्रीरघुबीर हरषि उर लाये।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'rama', 300, 1170, 0.8, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 450, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b06', 'nani', 'लक्ष्मण जी उठ गए, और राम जी ने खुश होकर हनुमान जी को गले लगा लिया।', "SCENE('battle', 'wide', (ctx, t) => { char(ctx, 'lakshman', 160, 1170, 0.7, t, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'rama', 380, 1170, 0.76, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.7, t, { flip: true, arms: 'open' }); MYTH.petals(ctx, 720, t, h.first('b06'), 20); })"),
  ('b07', 'nati', 'हनुमान जी ने जान बचा ली!', WOW('namaste')),
  ('b08', 'nani', 'सीख यही है बेटा। अपनों के लिए, कोई काम मुश्किल नहीं।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=12, l1='रघुपति कीन्ही बहुत बड़ाई', l2='तुम मम प्रिय भरतहि सम भाई', hook='राम जी ने कहा,\\nतुम मेरे भाई हो!', next='सहस बदन तुम्हरो जस गावैं', lesson='सेवा से प्यार मिलता है 🙏', beats=[
  ('h1', 'nati', 'नानी, राम जी हनुमान जी से क्या कहते थे?', H),
  ('b00', 'nani', 'बहुत प्यारी बात, बेटा। सुन।', B0),
  ('b01', 'nani', 'रघुपति कीन्ही बहुत बड़ाई।', "SCENE('court', 'push', (ctx, t) => { char(ctx, 'rama', 360, 1170, 0.84, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b02', 'nani', 'राम जी ने सबके सामने, हनुमान जी की बहुत तारीफ़ की।', "SCENE('court', 'wide', (ctx, t) => { char(ctx, 'vali', 130, 1170, 0.62, t, { as: 'sugriva', arms: 'namaste', style: { cloth: '#3a8a5a' } }); char(ctx, 'rama', 360, 1170, 0.76, t, { arms: 'point', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 590, 1170, 0.62, t, { flip: true, arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); })"),
  ('b03', 'nati', 'सबके सामने?', WOW()),
  ('b04', 'nani', 'तुम मम प्रिय भरतहि सम भाई।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 510, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile', tears: true } }); })"),
  ('b05', 'nani', 'बोले, तुम मुझे भरत जैसे प्यारे हो।', "SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'rama', 280, 1170, 0.78, t, { arms: 'open', halo: true, face: { eyes: 'happy' } }); char(ctx, 'lakshman', 470, 1170, 0.74, t, { as: 'bharat', flip: true, arms: 'open', style: { cloth: '#3a8a5a', cloth2: '#f4c430' }, face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b06', 'nani', 'और भरत, राम जी के सबसे प्यारे भाई थे।', "SCENE('palace', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 620, 240, t); char(ctx, 'rama', 320, 1170, 0.8, t, { arms: 'open', halo: true }); char(ctx, 'lakshman', 420, 1170, 0.76, t, { as: 'bharat', flip: true, arms: 'open', style: { cloth: '#3a8a5a', cloth2: '#f4c430' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 16); })"),
  ('b07', 'nati', 'हनुमान जी भाई बन गए!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। सच्चे मन से सेवा करो, तो प्यार अपने आप मिलता है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=13, l1='सहस बदन तुम्हरो जस गावैं', l2='अस कहि श्रीपति कंठ लगावैं', hook='हज़ार मुँह भी\\nकम पड़ जाएँ!', next='सनकादिक ब्रह्मादि मुनीसा', lesson='अच्छे काम की तारीफ़ आती है 🙏', beats=[
  ('h1', 'nati', 'नानी, हज़ार मुँह वाला कौन है?', H),
  ('b00', 'nani', 'शेषनाग जी, बेटा। सुन।', B0),
  ('b01', 'nani', 'सहस बदन तुम्हरो जस गावैं।', "SCENE('ocean', 'push', (ctx, t) => { N.shesh(ctx, 360, 1160, 1.0, t); })"),
  ('b02', 'nani', 'राम जी बोले, हज़ार मुँह वाले शेषनाग भी तुम्हारा यश गाते हैं।', "SCENE('heaven', 'wide', (ctx, t) => { N.shesh(ctx, 560, 1100, 0.7, t); char(ctx, 'rama', 250, 1170, 0.8, t, { arms: 'point', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b03', 'nati', 'इतनी तारीफ़!', WOW()),
  ('b04', 'nani', 'अस कहि श्रीपति कंठ लगावैं।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'rama', 310, 1170, 0.8, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 440, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'closed', mouth: 'smile', tears: true } }); })"),
  ('b05', 'nani', 'ऐसा कहकर, राम जी ने हनुमान जी को गले से लगा लिया।', "SCENE('court', 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'rama', 320, 1170, 0.8, t, { arms: 'open', halo: true }); char(ctx, 'hanuman', 420, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 22); })"),
  ('b06', 'nani', 'उस दिन पूरी सभा ने जय हनुमान कहा।', "SCENE('court', 'wide', (ctx, t) => { char(ctx, 'vali', 140, 1170, 0.6, t, { as: 'sugriva', arms: 'up', style: { cloth: '#3a8a5a' } }); char(ctx, 'hanuman', 360, 1170, 0.7, t, { arms: 'namaste', halo: true }); char(ctx, 'lakshman', 580, 1170, 0.6, t, { flip: true, arms: 'up' }); })"),
  ('b07', 'nati', 'जय हनुमान!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। अच्छे काम की तारीफ़, खुद चलकर आती है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=14, l1='सनकादिक ब्रह्मादि मुनीसा', l2='नारद सारद सहित अहीसा', hook='देवता और ऋषि भी\\nगुण गाते हैं!', next='जम कुबेर दिगपाल जहाँ ते', lesson='सेवा करो, आदर मिलेगा 🙏', beats=[
  ('h1', 'nati', 'नानी, हनुमान जी के गुण और कौन गाता है?', H),
  ('b00', 'nani', 'बड़े-बड़े देवता और ऋषि, बेटा। सुन।', B0),
  ('b01', 'nani', 'सनकादिक ब्रह्मादि मुनीसा।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'brahma', 360, 1170, 0.82, t, { arms: 'bless', halo: true }); })"),
  ('b02', 'nani', 'सनक जैसे ऋषि, ब्रह्मा जी, और बड़े-बड़े मुनि, सब उनकी महिमा गाते हैं।', "SCENE('heaven', 'wide', (ctx, t) => { char(ctx, 'kumara', 150, 1170, 0.6, t, { arms: 'namaste' }); char(ctx, 'brahma', 360, 1170, 0.74, t, { arms: 'bless', halo: true }); char(ctx, 'sage', 580, 1170, 0.66, t, { flip: true, arms: 'namaste', face: { eyes: 'closed' } }); })"),
  ('b03', 'nati', 'ब्रह्मा जी भी!', WOW()),
  ('b04', 'nani', 'नारद सारद सहित अहीसा।', "SCENE('heaven', 'push', (ctx, t) => { char(ctx, 'saraswati', 360, 1170, 0.82, t, { arms: 'bless', halo: true }); })"),
  ('b05', 'nani', 'नारद मुनि, माँ सरस्वती, और शेषनाग जी भी, उनके गुण गाते हैं।', "SCENE('heaven', 'wide', (ctx, t) => { N.shesh(ctx, 600, 1080, 0.55, t); char(ctx, 'sage', 170, 1170, 0.66, t, { as: 'narad', arms: 'up', style: { cloth: '#f4c430' }, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'saraswati', 400, 1170, 0.72, t, { arms: 'bless', halo: true }); })"),
  ('b06', 'nani', 'पूरा स्वर्ग, जय हनुमान गाता है।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'namaste', halo: true, face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 22); })"),
  ('b07', 'nati', 'सब के सब!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। जो सबकी सेवा करे, उसका आदर सब करते हैं।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=15, l1='जम कुबेर दिगपाल जहाँ ते', l2='कबि कोबिद कहि सके कहाँ ते', hook='यमराज भी\\nगुण गाते हैं!', next='तुम उपकार सुग्रीवहिं कीन्हा', lesson='कुछ बातें मन से मानो 🙏', beats=[
  ('h1', 'nati', 'नानी, यमराज भी हनुमान जी को मानते हैं?', H),
  ('b00', 'nani', 'हाँ बेटा, और कुबेर जी भी। सुन।', B0),
  ('b01', 'nani', 'जम कुबेर दिगपाल जहाँ ते।', "SCENE('underworld', 'push', (ctx, t) => { char(ctx, 'yama', 360, 1170, 0.82, t, { arms: 'namaste' }); })"),
  ('b02', 'nani', 'यमराज, कुबेर, और दसों दिशाओं के रक्षक, सब उनकी महिमा गाते हैं।', "SCENE('heaven', 'wide', (ctx, t) => { char(ctx, 'yama', 150, 1170, 0.62, t, { arms: 'namaste' }); char(ctx, 'kubera', 360, 1170, 0.7, t, { arms: 'namaste' }); char(ctx, 'indra', 580, 1170, 0.64, t, { flip: true, arms: 'namaste' }); })"),
  ('b03', 'nati', 'इतने बड़े देवता!', WOW()),
  ('b04', 'nani', 'कबि कोबिद कहि सके कहाँ ते।', "SCENE('forest', 'push', (ctx, t) => { char(ctx, 'sage', 360, 1170, 0.82, t, { pose: 'sit', arms: 'chin', face: { eyes: 'open', mouth: 'o' } }); }, { time: 'dusk' })"),
  ('b05', 'nani', 'तो बड़े-बड़े कवि और विद्वान, उनकी पूरी महिमा कैसे लिख पाएँगे?', "SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'sage', 220, 1170, 0.66, t, { pose: 'sit', arms: 'chin', face: { eyes: 'closed' } }); char(ctx, 'sage', 500, 1170, 0.66, t, { as: 'kavi', flip: true, pose: 'sit', arms: 'open', style: { cloth: '#3a6ad8' }, face: { eyes: 'wide', mouth: 'o' } }); MYTH.stars(ctx, 720, 1280, t); }, { time: 'night' })"),
  ('b06', 'nani', 'उनकी महिमा, शब्दों से कहीं बड़ी है।', "SCENE('space', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 600, 300, t); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); })"),
  ('b07', 'nati', 'मतलब, कोई पूरी नहीं लिख सकता!', WOW('open')),
  ('b08', 'nani', 'हाँ बेटा। कुछ बातें शब्दों से बड़ी होती हैं, उन्हें बस मन से मानो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=16, l1='तुम उपकार सुग्रीवहिं कीन्हा', l2='राम मिलाय राज पद दीन्हा', hook='एक दोस्ती ने\\nराजा बना दिया!', next='तुम्हरो मंत्र बिभीषन माना', lesson='अच्छे लोगों से मिलाओ 🙏', beats=[
  ('h1', 'nati', 'नानी, सुग्रीव कौन थे?', H),
  ('b00', 'nani', 'वानरों के राजा, बेटा। पर पहले बहुत दुखी थे। सुन।', B0),
  ('b01', 'nani', 'तुम उपकार सुग्रीवहिं कीन्हा।', "SCENE('forest', 'push', (ctx, t) => { char(ctx, 'vali', 360, 1170, 0.82, t, { as: 'sugriva', arms: 'chin', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'sad', mouth: 'frown' } }); }, { time: 'dusk' })"),
  ('b02', 'nani', 'बाली ने उनका राज्य छीन लिया था, और वो जंगल में छिपकर रहते थे।', "SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'vali', 200, 1170, 0.8, t, { arms: 'fist', face: { eyes: 'angry', mouth: 'shout' } }); char(ctx, 'vali', 540, 1170, 0.6, t, { as: 'sugriva', flip: true, arms: 'cover', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'sad' } }); }, { time: 'dusk' })"),
  ('b03', 'nati', 'बेचारे सुग्रीव!', WOW('cover')),
  ('b04', 'nani', 'राम मिलाय राज पद दीन्हा।', "SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'rama', 180, 1170, 0.74, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 380, 1170, 0.66, t, { arms: 'point' }); char(ctx, 'vali', 570, 1170, 0.66, t, { as: 'sugriva', flip: true, arms: 'namaste', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'happy' } }); })"),
  ('b05', 'nani', 'हनुमान जी ने सुग्रीव को श्री राम से मिलाया।', "SCENE('forest', 'push', (ctx, t) => { char(ctx, 'rama', 300, 1170, 0.78, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'vali', 440, 1170, 0.72, t, { as: 'sugriva', flip: true, arms: 'open', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b06', 'nani', 'राम जी की मदद से, सुग्रीव फिर से राजा बने।', "SCENE('palace', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'vali', 360, 1170, 0.82, t, { as: 'sugriva', arms: 'up', style: { cloth: '#3a8a5a', crown: 'small' }, face: { eyes: 'happy', mouth: 'grin' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 22); })"),
  ('b07', 'nati', 'हनुमान जी ने दोस्ती करवा दी!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। किसी को अच्छे लोगों से मिलाना, सबसे बड़ा उपकार है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=17, l1='तुम्हरो मंत्र बिभीषन माना', l2='लंकेस्वर भए सब जग जाना', hook='रावण का भाई\\nबना लंका का राजा!', next='जुग सहस्र जोजन पर भानू', lesson='अच्छी सलाह मानो 🙏', beats=[
  ('h1', 'nati', 'नानी, विभीषण रावण के भाई थे ना?', H),
  ('b00', 'nani', 'हाँ बेटा, पर वो हमेशा सच के साथ थे। सुन।', B0),
  ('b01', 'nani', 'तुम्हरो मंत्र बिभीषन माना।', "SCENE('palace', 'push', (ctx, t) => { char(ctx, 'kubera', 360, 1170, 0.82, t, VIB({ arms: 'namaste' })); })"),
  ('b02', 'nani', 'हनुमान जी ने उन्हें सलाह दी, कि श्री राम की शरण में जाओ।', "SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'hanuman', 230, 1170, 0.72, t, { arms: 'point', face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'kubera', 500, 1170, 0.74, t, VIB({ flip: true, arms: 'chin' })); })"),
  ('b03', 'nati', 'और उन्होंने बात मानी?', WOW()),
  ('b04', 'nani', 'लंकेस्वर भए सब जग जाना।', "SCENE('palace', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'kubera', 360, 1170, 0.84, t, VIB({ arms: 'up', face: { eyes: 'happy', mouth: 'smile' } })); })"),
  ('b05', 'nani', 'हाँ, वो राम जी के पास गए, और रावण के बाद लंका के राजा बने।', "SCENE('palace', 'wide', (ctx, t) => { char(ctx, 'rama', 220, 1170, 0.78, t, { arms: 'bless', halo: true }); char(ctx, 'kubera', 500, 1170, 0.74, t, VIB({ flip: true, arms: 'namaste', face: { eyes: 'happy' } })); MYTH.petals(ctx, 720, t, h.first('b05'), 18); })"),
  ('b06', 'nani', 'ये बात पूरी दुनिया जानती है।', "SCENE('sky', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'kubera', 360, 1170, 0.82, t, VIB({ arms: 'bless', halo: true })); }, { time: 'day' })"),
  ('b07', 'nati', 'अच्छी सलाह मानी, तो राजा बन गए!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। अच्छी सलाह मानना भी बड़ी समझदारी है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=18, l1='जुग सहस्र जोजन पर भानू', l2='लील्यो ताहि मधुर फल जानू', hook='सूरज को\\nफल समझ लिया!', next='प्रभु मुद्रिका मेलि मुख माहीं', lesson='हिम्मत हो, तो कुछ दूर नहीं 🙏', beats=[
  ('h1', 'nati', 'नानी, हनुमान जी ने सूरज खा लिया था?', H),
  ('b00', 'nani', 'हाँ बेटा, बचपन में! सुन।', B0),
  ('b01', 'nani', 'जुग सहस्र जोजन पर भानू।', "SCENE('space', 'push', (ctx, t) => { MYTH.sun(ctx, 360, 600, 180, t); })"),
  ('b02', 'nani', 'सूरज तो धरती से बहुत, बहुत दूर है।', "SCENE('sky', 'wide', (ctx, t) => { MYTH.sun(ctx, 560, 300, 80, t); char(ctx, 'balhanuman', 230, 1170, 0.8, t, { arms: 'point', face: { eyes: 'wide', mouth: 'o', look: [0.6, -0.6] } }); }, { time: 'dawn' })"),
  ('b03', 'nati', 'फिर?', WOW()),
  ('b04', 'nani', 'लील्यो ताहि मधुर फल जानू।', "SCENE('sky', 'push', (ctx, t) => { MYTH.sun(ctx, 540, 360, 110, t); char(ctx, 'balhanuman', 300, 1100, 0.7, t, { pose: 'fly', lean: -0.4, arms: 'fly', face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'dawn' })"),
  ('b05', 'nani', 'नन्हे हनुमान जी ने उसे मीठा लाल फल समझा, और उड़कर मुँह में रख लिया!', "SCENE('space', 'wide', (ctx, t) => { const k = N.u('b05', t); if (k < 0.8) MYTH.sun(ctx, 560 - 160 * k, 320 + 200 * k, 90 * (1 - k * 0.9), t); char(ctx, 'balhanuman', 160 + 260 * k, 1150 - 500 * k, 0.6, t, { pose: 'fly', lean: -0.6, arms: 'fly', face: { eyes: 'happy', mouth: k > 0.8 ? 'puff' : 'grin' } }); })"),
  ('b06', 'nati', 'हा हा! सूरज को फल!', WOW('belly', True)),
  ('b07', 'nani', 'इतनी शक्ति थी, बचपन से ही।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'balhanuman', 360, 1170, 0.86, t, { arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); })"),
  ('b08', 'nani', 'सीख यही है बेटा। हिम्मत हो, तो कोई चीज़ दूर नहीं।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=19, l1='प्रभु मुद्रिका मेलि मुख माहीं', l2='जलधि लाँघि गये अचरज नाहीं', hook='मुँह में अँगूठी,\\nएक छलाँग में समुद्र!', next='दुर्गम काज जगत के जेते', lesson='भरोसा हो, तो सब आसान 🙏', beats=[
  ('h1', 'nati', 'नानी, हनुमान जी समुद्र कैसे पार कर गए?', H),
  ('b00', 'nani', 'राम जी की अँगूठी लेकर, बेटा। सुन।', B0),
  ('b01', 'nani', 'प्रभु मुद्रिका मेलि मुख माहीं।', "SCENE('forest', 'push', (ctx, t) => { char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'point', halo: true }); char(ctx, 'hanuman', 500, 1170, 0.74, t, { flip: true, arms: 'namaste' }); N.ring(ctx, 380, 880, 0.8, t, h.first('b01') + 0.3); })"),
  ('b02', 'nani', 'हनुमान जी ने राम जी की अँगूठी, संभालकर मुँह में रख ली।', "SCENE('forest', 'push', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'namaste', face: { eyes: 'closed', mouth: k > 0.6 ? 'puff' : 'smile' } }); if (k < 0.6) N.ring(ctx, 360, 560 + 160 * k, 0.7, t); })"),
  ('b03', 'nati', 'मुँह में!', WOW()),
  ('b04', 'nani', 'जलधि लाँघि गये अचरज नाहीं।', "SCENE('ocean', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1000 + Math.sin(t * 2) * 20, 0.78, t, { pose: 'fly', lean: 0.4, arms: 'fly', face: { eyes: 'calm', mouth: 'puff' } }); })"),
  ('b05', 'nani', 'और एक छलाँग में, पूरा समुद्र पार कर गए।', "SCENE('ocean', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 100 + 520 * k, 980 - Math.sin(k * Math.PI) * 300, 0.55, t, { pose: 'fly', lean: 0.5, arms: 'fly' }); })"),
  ('b06', 'nani', 'उनके लिए, ये कोई अचरज की बात नहीं थी।', "SCENE('sky', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'day' })"),
  ('b07', 'nati', 'एक ही छलाँग में!', WOW('up', True)),
  ('b08', 'nani', 'सीख यही है बेटा। भगवान पर भरोसा हो, तो बड़ा काम भी आसान लगता है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=20, l1='दुर्गम काज जगत के जेते', l2='सुगम अनुग्रह तुम्हरे तेते', hook='हर मुश्किल काम\\nआसान हो जाए!', next='राम दुआरे तुम रखवारे', lesson='कृपा + मेहनत 🙏', beats=[
  ('h1', 'nati', 'नानी, मेरा होमवर्क बहुत मुश्किल है।', "HOME({}, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }, 'wide')"),
  ('b00', 'nani', 'तो सुन, चालीसा क्या कहती है।', B0),
  ('b01', 'nani', 'दुर्गम काज जगत के जेते।', "SCENE('kailash', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.8, t, { arms: 'carry', hold: 'mountain', face: { eyes: 'calm', mouth: 'calm' } }); })"),
  ('b02', 'nani', 'दुनिया में जितने भी कठिन काम हैं,', "SCENE('ocean', 'wide', (ctx, t) => { char(ctx, 'villager', 360, 1170, 0.78, t, { arms: 'chin', face: { eyes: 'sad', mouth: 'frown' } }); }, undefined)"),
  ('b03', 'nati', 'जैसे मेरा होमवर्क!', WOW('point')),
  ('b04', 'nani', 'सुगम अनुग्रह तुम्हरे तेते।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); })"),
  ('b05', 'nani', 'हनुमान जी की कृपा से, वो सब आसान हो जाते हैं।', "SCENE('village', 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 640, 240, t); char(ctx, 'villager', 360, 1170, 0.8, t, { arms: 'up', face: { eyes: 'happy', mouth: 'grin' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 18); }, { time: 'day' })"),
  ('b06', 'nati', 'तो मैं भी जय हनुमान बोलूँगा!', WOW('namaste')),
  ('b07', 'nani', 'ज़रूर बोल। और मेहनत भी पूरी करना।', "HOME({ arms: 'point' }, { arms: 'namaste' }, 'nani')"),
  ('b08', 'nani', 'सीख यही है बेटा। कृपा, मेहनत करने वालों पर होती है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=21, l1='राम दुआरे तुम रखवारे', l2='होत न आज्ञा बिनु पैसारे', hook='राम जी के द्वार के\\nरखवाले!', next='सब सुख लहै तुम्हारी सरना', lesson='पहले हनुमान जी 🙏', beats=[
  ('h1', 'nati', 'नानी, राम जी के घर का दरवाज़ा कौन संभालता है?', H),
  ('b00', 'nani', 'हनुमान जी, बेटा। सुन।', B0),
  ('b01', 'nani', 'राम दुआरे तुम रखवारे।', "SCENE('palace', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', face: { eyes: 'calm', mouth: 'calm' } }); })"),
  ('b02', 'nani', 'राम जी के दरबार के द्वार पर, हनुमान जी पहरा देते हैं।', "SCENE('palace', 'wide', (ctx, t) => { char(ctx, 'rama', 520, 1100, 0.6, t, { pose: 'sit', arms: 'bless', halo: true }); char(ctx, 'hanuman', 220, 1170, 0.78, t, { arms: 'hips', hold: 'gada' }); })"),
  ('b03', 'nati', 'पहरेदार!', WOW()),
  ('b04', 'nani', 'होत न आज्ञा बिनु पैसारे।', "SCENE('palace', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'point', hold: 'gada', face: { eyes: 'angry', mouth: 'calm' } }); })"),
  ('b05', 'nani', 'उनकी आज्ञा के बिना, कोई अंदर नहीं जा सकता।', "SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'hanuman', 230, 1170, 0.8, t, { arms: 'point', hold: 'gada', face: { eyes: 'angry' } }); char(ctx, 'asura', 540, 1170, 0.68, t, { flip: true, arms: 'cover', face: { eyes: 'wide', mouth: 'o' } }); })"),
  ('b06', 'nati', 'तो राम जी तक जाना है, तो पहले हनुमान जी!', WOW('point')),
  ('b07', 'nani', 'बिल्कुल। इसीलिए पहले हनुमान जी को याद करते हैं।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 480, 520); char(ctx, 'rama', 500, 1170, 0.76, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 240, 1170, 0.72, t, { arms: 'namaste', halo: true }); })"),
  ('b08', 'nani', 'सीख यही है बेटा। भक्ति का रास्ता, सेवा से होकर जाता है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=22, l1='सब सुख लहै तुम्हारी सरना', l2='तुम रच्छक काहू को डर ना', hook='जिसके रक्षक हनुमान,\\nउसे किसका डर?', next='आपन तेज सम्हारो आपै', lesson='जय हनुमान, डर नहीं 🙏', beats=[
  ('h1', 'nati', 'नानी, मुझे रात में अँधेरे से डर लगता है।', "HOME({}, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }, 'wide')"),
  ('b00', 'nani', 'तो ये चौपाई याद कर ले, बेटा। सुन।', B0),
  ('b01', 'nani', 'सब सुख लहै तुम्हारी सरना।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); })"),
  ('b02', 'nani', 'जो हनुमान जी की शरण में आता है, उसे सब सुख मिलते हैं।', "SCENE('village', 'wide', (ctx, t) => { MYTH.aura(ctx, 360, 560, 260, t); char(ctx, 'villager', 220, 1170, 0.74, t, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'yashoda', 500, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b02'), 18); }, { time: 'day' })"),
  ('b03', 'nati', 'और डर?', WOW('cover')),
  ('b04', 'nani', 'तुम रच्छक काहू को डर ना।', "SCENE('village', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 560, 300, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true }); }, { time: 'night' })"),
  ('b05', 'nani', 'जब रक्षक हनुमान जी हों, तो किसी से डरने की ज़रूरत नहीं।', "SCENE('village', 'mid', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 470, 1170, 0.84, t, { arms: 'bless', hold: 'gada', halo: true }); N.nati(ctx, 230, 1170, 0.66, t, { arms: k > 0.5 ? 'up' : 'cover', face: { eyes: k > 0.5 ? 'happy' : 'sad', mouth: k > 0.5 ? 'smile' : 'frown' } }); MYTH.dark(ctx, 720, 1280, 0.3 * (1 - k)); }, { time: 'night' })"),
  ('b06', 'nati', 'अब मुझे डर नहीं लगेगा!', WOW('up', True)),
  ('b07', 'nani', 'शाबाश! जय हनुमान बोल, और आराम से सो जा।', "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है बेटा। जिसके साथ भगवान हों, उसे किसी का डर नहीं।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),
]


def story(r):
    ids = [b[0] for b in r['beats']]
    # line 1 is recited at b01; line 2 at the beat whose text is line 2; the lesson is b08
    r2 = next(b[0] for b in r['beats'] if b[2].startswith(r['l2']))
    shots = ',\n    '.join(f"{i}: {js}" for i, _, _, js in r['beats'])
    return f"""// n4{r['cno'] + 2:02d}-nani-chaupai-{r['cno']}: Nani ki Chalisa, chaupai {r['cno']} (part {r['cno'] + 2}/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {{
  const N = NANI(h, {{ cno: {r['cno']}, part: {r['cno'] + 2}, l1: '{r['l1']}', l2: '{r['l2']}', r1: 'b01', r2: '{r2}', r3: 'b08' }});
  const {{ A, HOME, SCENE, char }} = N;
  const VIB = (o) => Object.assign({{ as: 'vibhishana', style: {{ cloth: '#2a5aaa', cloth2: '#f4c430', belly: false }} }}, o);
  const S = {{
    {shots},
  }};
  N.label(S.b08, 'b08', '{r['lesson']}', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: {r['next']}', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => {{ o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', {{ y: 450, size: 60 }})(ctx, W, H_, t); }};
  return N.wrap(S);
}}, {{ series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '{r['cno'] + 2}/43', hook: '{r['hook']}', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: {json.dumps(ids)}, sound: (k, h) => NANI(h, {{ cno: {r['cno']}, part: {r['cno'] + 2}, l1: '', l2: '', r1: 'b01', r2: '{r2}', r3: 'b08' }}).sound(k) }});
"""


def main():
    want = {int(x) for x in sys.argv[1:]}
    base = json.load(open(SRC_META, encoding='utf-8'))
    for r in REELS:
        if want and r['cno'] not in want:
            continue
        rid = f"n4{r['cno'] + 2:02d}-nani-chaupai-{r['cno']}"
        d = os.path.join(ROOT, 'reels', rid); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'story.js'), 'w', encoding='utf-8', newline='\n').write(story(r))
        json.dump([{'id': i, 'who': w, 'phrases': [p]} for i, w, p, _ in r['beats']], open(os.path.join(d, 'script.json'), 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
        m = dict(base)
        m.update(title=r['hook'].replace('\\n', ' ').replace('!', '') + ' | हनुमान चालीसा, भाग ' + str(r['cno'] + 2),
                 caption=f"{r['l1']}।\n{r['l2']}॥\n\nनानी से सुनिए इस चौपाई की कथा। भाग {r['cno'] + 2}/43",
                 first_comment='जय श्री राम 🚩', series='पूरी हनुमान चालीसा · नानी की कहानी', part=r['cno'] + 2, format='nani-chalisa',
                 libs=['kit/myth.js', 'kit/katha.js', 'kit/nani.js'],
                 sources=[f"Hanuman Chalisa by Goswami Tulsidas, chaupai {r['cno']} (public domain text)", 'Meaning as in Gita Press, Gorakhpur: Shri Hanuman Chalisa with Hindi meaning'])
        m['hashtags'] = ['hanumanchalisa', 'hanuman', 'jaishreeram', 'bajrangbali', 'nani', 'chalisa', 'bhakti', 'ramayan', 'hindi']
        json.dump(m, open(os.path.join(d, 'meta.json'), 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
        print('wrote', rid)


if __name__ == '__main__':
    main()
