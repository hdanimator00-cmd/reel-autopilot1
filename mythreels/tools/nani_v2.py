#!/usr/bin/env python3
"""Nani ki Chalisa v2 (owner's pick, 5 Dec 2026): chaupai 23-31 (parts 25-33 of 43), one week of Ek Chaupai Roz.

Same Nani-and-grandson katha as tools/nani_week.py, with the four upgrades the owner chose:
  1. chant card: the line being recited grows into a big card with a word-by-word glow and its Gita Press meaning (kit/nani.js cfg.v2)
  2. Hanuman-first hook (h1 opens on a Hanuman shot, not the courtyard) and spoken captions back on for the story lines
  3. temple look: marigold toran, a turning gold mandala behind Hanuman, petals
  4. a soft tanpura bed (meta "bed": "tanpura" -> tools/tanpura.py, called by produce.py)
Text: Hanuman Chalisa by Goswami Tulsidas (public domain); meanings as in Gita Press, Gorakhpur.

python tools/nani_v2.py [cno ...]      writes reels/n4NN-nani-chaupai-<cno>/
then: python -X utf8 tools/produce.py reels/<id>
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_META = os.path.join(ROOT, 'reels', '411-chaupai-9', 'meta.json')

B0 = "HOME({ arms: 'bless' }, {}, 'nani')"
WOW = lambda arms='open', jump=False, eyes='wide', mouth='o': "HOME({}, { arms: '%s', jump: %s, face: { eyes: '%s', mouth: '%s' } }, 'boy')" % (arms, 'true' if jump else 'false', eyes, mouth)
LESSON = "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid')"
END = "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide')"


def HERO(set_='heaven', cam='push', o="{ arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }", extra='', setopt='undefined', who='hanuman'):
    """Hanuman, big and centred, with the turning mandala behind him and falling petals."""
    return (f"SCENE('{set_}', '{cam}', (ctx, t) => {{ MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t); {extra} "
            f"char(ctx, '{who}', 360, 1170, 0.84, t, {o}); MYTH.petals(ctx, 720, t, 0, 14); }}, {setopt})")


GADA = "{ arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }"

# each reel: cno, line 1, line 2, meaning 1, meaning 2, hook, next part's first line, lesson card, beats [(id, who, text, shot JS)]
# beats: h1 (boy, over a Hanuman shot), b00 (nani), b01 (recite line 1), b02, b03, b04 (recite line 2), b05, b06, b07, b08 (lesson), end
REELS = [
 dict(cno=23, l1='आपन तेज सम्हारो आपै', l2='तीनों लोक हाँक तें काँपै',
      m1='अपने तेज को आप ही सँभाल सकते हैं।', m2='आपकी एक हाँक से तीनों लोक काँप उठते हैं।',
      hook='एक हुंकार और\\nतीनों लोक काँपे!', next='भूत पिसाच निकट नहिं आवै', lesson='ताक़त के साथ संयम 🙏', tags=['shakti', 'hunkar'], beats=[
  ('h1', 'nati', 'नानी, हनुमान जी कितने ताक़तवर हैं?', HERO('battle', 'push', GADA)),
  ('b00', 'nani', 'इतने, कि उनकी ताक़त सिर्फ़ वही सँभाल सकते हैं। सुन।', B0),
  ('b01', 'nani', 'आपन तेज सम्हारो आपै।', HERO('heaven', 'push', "{ arms: 'up', halo: true, face: { eyes: 'calm', mouth: 'smile' } }")),
  ('b02', 'nani', 'उनका तेज इतना बड़ा है, कि उसे कोई और रोक ही नहीं सकता।', "SCENE('sky', 'wide', (ctx, t) => { MYTH.sun(ctx, 360, 380, 120, t); MYTH.aura(ctx, 360, 760, 300, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); }, { time: 'day' })"),
  ('b03', 'nati', 'फिर क्या हुआ?', WOW()),
  ('b04', 'nani', 'तीनों लोक हाँक तें काँपै।', HERO('battle', 'push', "{ arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }")),
  ('b05', 'nani', 'लंका में जब हनुमान जी ने हुंकार भरी, तो धरती, आकाश और पाताल, तीनों काँप उठे।', "SCENE('battle', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'asura', 190, 1170, 0.66, t, { arms: k > 0.3 ? 'cover' : 'fist', face: { eyes: k > 0.3 ? 'wide' : 'angry', mouth: k > 0.3 ? 'o' : 'frown' } }); char(ctx, 'hanuman', 500, 1170, 0.8, t, { flip: true, arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.shock(ctx, 500, 640, t, h.first('b05')); })"),
  ('b06', 'nati', 'इतनी ताक़त, फिर भी वो इतने शांत!', WOW('namaste')),
  ('b07', 'nani', 'हाँ बेटा, ताक़त उन्होंने सिर्फ़ राम जी के काम में लगाई।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 250, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.66, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); })"),
  ('b08', 'nani', 'सीख यही है। ताक़त हो, तो उसे सँभालना भी सीखो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=24, l1='भूत पिसाच निकट नहिं आवै', l2='महाबीर जब नाम सुनावै',
      m1='भूत और पिशाच पास नहीं आते,', m2='जब महावीर हनुमान जी का नाम सुनाया जाता है।',
      hook='इस नाम के आगे\\nकोई डर नहीं टिकता!', next='नासै रोग हरै सब पीरा', lesson='डर लगे, तो जय हनुमान 🙏', tags=['darnahi', 'mahabir'], beats=[
  ('h1', 'nati', 'नानी, बाहर अँधेरे में कुछ आवाज़ आई!', HERO('village', 'push', GADA, setopt="{ time: 'night' }")),
  ('b00', 'nani', 'डर मत बेटा। ये चौपाई सुन।', B0),
  ('b01', 'nani', 'भूत पिसाच निकट नहिं आवै।', "SCENE('village', 'push', (ctx, t) => { N.mandala(ctx, 360, 700, 255, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'night' })"),
  ('b02', 'nani', 'तुलसीदास जी कहते हैं, जहाँ हनुमान जी का नाम है, वहाँ कोई बुरी शक्ति पास नहीं आती।', "SCENE('village', 'wide', (ctx, t) => { const k = N.u('b02', t); MYTH.dark(ctx, 720, 1280, 0.45 * (1 - k)); MYTH.aura(ctx, 360, 640, 120 + 260 * k, t); char(ctx, 'villager', 220, 1170, 0.72, t, { arms: 'namaste', face: { eyes: k > 0.4 ? 'happy' : 'sad', mouth: k > 0.4 ? 'smile' : 'frown' } }); char(ctx, 'hanuman', 500, 1170, 0.72, t, { flip: true, arms: 'bless', halo: true }); }, { time: 'night' })"),
  ('b03', 'nati', 'बस नाम लेने से?', WOW('cover')),
  ('b04', 'nani', 'महाबीर जब नाम सुनावै।', HERO('heaven', 'push', GADA)),
  ('b05', 'nani', 'हाँ। जब कोई सच्चे मन से महावीर का नाम लेता है, तो मन का डर भाग जाता है।', "SCENE('village', 'mid', (ctx, t) => { const k = N.u('b05', t); N.mandala(ctx, 470, 700, 200 * k + 40, t); char(ctx, 'hanuman', 480, 1170, 0.8, t, { flip: true, arms: 'bless', hold: 'gada', halo: true }); N.nati(ctx, 220, 1170, 0.66, t, { arms: k > 0.5 ? 'namaste' : 'cover', face: { eyes: k > 0.5 ? 'happy' : 'sad', mouth: k > 0.5 ? 'smile' : 'frown' } }); }, { time: 'night' })"),
  ('b06', 'nati', 'जय हनुमान! अब डर गया!', WOW('up', True, 'happy', 'grin')),
  ('b07', 'nani', 'शाबाश। डर बाहर नहीं, मन में होता है। नाम से मन मज़बूत होता है।', "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है बेटा। जब डर लगे, हनुमान जी को याद करो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=25, l1='नासै रोग हरै सब पीरा', l2='जपत निरंतर हनुमत बीरा',
      m1='रोग नष्ट होते हैं और सारी पीड़ा दूर होती है,', m2='जब वीर हनुमान जी का निरंतर जप किया जाता है।',
      hook='तुलसीदास जी की\\nपीड़ा कैसे गई?', next='संकट तें हनुमान छुड़ावै', lesson='जप भी, दवा भी 🙏', tags=['tulsidas', 'hanumanbahuk'], beats=[
  ('h1', 'nati', 'नानी, आपके घुटनों में दर्द है ना?', HERO('heaven', 'push')),
  ('b00', 'nani', 'हाँ बेटा। तभी तो ये चौपाई रोज़ बोलती हूँ। सुन।', B0),
  ('b01', 'nani', 'नासै रोग हरै सब पीरा।', HERO('heaven', 'push', "{ arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }")),
  ('b02', 'nani', 'कहते हैं, एक बार तुलसीदास जी की बाँह में बहुत पीड़ा हुई।', "SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'sage', 360, 1170, 0.82, t, { as: 'tulsidas', arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }); }, { time: 'dusk' })"),
  ('b03', 'nati', 'फिर?', WOW()),
  ('b04', 'nani', 'जपत निरंतर हनुमत बीरा।', HERO('heaven', 'push', GADA)),
  ('b05', 'nani', 'तब उन्होंने हनुमान जी की स्तुति लिखी, हनुमान बाहुक। और जपते रहे, जपते रहे।', "SCENE('forest', 'push', (ctx, t) => { const k = N.u('b05', t); MYTH.aura(ctx, 470, 620, 120 + 220 * k, t); char(ctx, 'sage', 270, 1170, 0.74, t, { as: 'tulsidas', pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'calm' } }); if (k > 0.45) char(ctx, 'hanuman', 470, 1170, 0.7, t, { flip: true, arms: 'bless', halo: true }); }, { time: 'dusk' })"),
  ('b06', 'nati', 'तो मैं भी आपके लिए जप करूँगा!', WOW('namaste', False, 'happy', 'smile')),
  ('b07', 'nani', 'मेरा राजा बेटा। और दवाई भी समय पर दिलाना, ठीक है?', "HOME({ arms: 'bless', face: { eyes: 'happy', mouth: 'grin' } }, { arms: 'up', face: { eyes: 'happy', mouth: 'grin' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है। भरोसा मन को ताक़त देता है, और दवा शरीर को।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=26, l1='संकट तें हनुमान छुड़ावै', l2='मन क्रम बचन ध्यान जो लावै',
      m1='हनुमान जी संकटों से छुड़ा देते हैं,', m2='जो मन, कर्म और वचन से उनका ध्यान करता है।',
      hook='सीता माँ का संकट\\nकैसे कटा?', next='सब पर राम तपस्वी राजा', lesson='मन, काम, बात: तीनों सच्चे 🙏', tags=['sankatmochan', 'ashokvatika'], beats=[
  ('h1', 'nati', 'नानी, हनुमान जी को संकट मोचन क्यों कहते हैं?', HERO('heaven', 'push', GADA)),
  ('b00', 'nani', 'क्योंकि वो संकट से छुड़ाते हैं। सुन।', B0),
  ('b01', 'nani', 'संकट तें हनुमान छुड़ावै।', HERO('heaven', 'push')),
  ('b02', 'nani', 'अशोक वाटिका में सीता माँ बहुत दुखी थीं। तभी हनुमान जी ने राम जी की अँगूठी उनके सामने गिराई।', "SCENE('forest', 'mid', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'sita', 250, 1170, 0.78, t, { pose: 'sit', arms: k > 0.6 ? 'open' : 'cover', face: { eyes: k > 0.6 ? 'wide' : 'sad', mouth: k > 0.6 ? 'o' : 'frown' } }); char(ctx, 'hanuman', 520, 1170, 0.5, t, { flip: true, arms: 'namaste' }); if (k > 0.55) N.ring(ctx, 360, 760, 0.9, t, h.first('b02') + 3.6); }, { time: 'night' })"),
  ('b03', 'nati', 'फिर सीता माँ खुश हो गईं?', WOW()),
  ('b04', 'nani', 'मन क्रम बचन ध्यान जो लावै।', HERO('heaven', 'push', "{ pose: 'sit', arms: 'namaste', halo: true, face: { eyes: 'closed', mouth: 'smile' } }")),
  ('b05', 'nani', 'हाँ। और ये चौपाई कहती है, जो मन से, काम से और बात से उनका ध्यान करे, उसका संकट भी कटता है।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'sita', 250, 1170, 0.78, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.66, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 16); })"),
  ('b06', 'nati', 'मन, काम और बात, तीनों?', WOW('chin', False, 'half', 'calm')),
  ('b07', 'nani', 'हाँ बेटा। सोचो अच्छा, करो अच्छा, और बोलो भी अच्छा।', "HOME({ arms: 'point' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है। जब तीनों सच्चे हों, तो भगवान साथ होते हैं।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=27, l1='सब पर राम तपस्वी राजा', l2='तिन के काज सकल तुम साजा',
      m1='तपस्वी राजा श्री राम सबसे श्रेष्ठ हैं,', m2='उनके सब काम आपने ही सँवारे।',
      hook='राजा होकर भी\\nतपस्वी क्यों?', next='और मनोरथ जो कोई लावै', lesson='सेवा ही सबसे बड़ा काम 🙏', tags=['ramrajya', 'seva'], beats=[
  ('h1', 'nati', 'नानी, राम जी राजा थे, तो जंगल में क्यों रहे?', HERO('forest', 'push', "{ arms: 'namaste', halo: true, face: { eyes: 'calm', mouth: 'smile' } }", setopt="{ time: 'day' }")),
  ('b00', 'nani', 'यही तो इस चौपाई में है। सुन।', B0),
  ('b01', 'nani', 'सब पर राम तपस्वी राजा।', HERO('palace', 'push', "{ arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }", who='rama')),
  ('b02', 'nani', 'राम जी राजा थे, पर पिता का वचन निभाने के लिए, चौदह साल तपस्वी बनकर वन में रहे।', "SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'lakshman', 170, 1170, 0.66, t, { hold: 'bow' }); char(ctx, 'rama', 360, 1170, 0.74, t, { arms: 'rest', hold: 'bow', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'sita', 560, 1170, 0.68, t, { flip: true, arms: 'namaste' }); }, { time: 'day' })"),
  ('b03', 'nati', 'और हनुमान जी?', WOW()),
  ('b04', 'nani', 'तिन के काज सकल तुम साजा।', HERO('heaven', 'push', GADA)),
  ('b05', 'nani', 'सीता माँ की खोज, संजीवनी लाना, भरत जी तक संदेश, राम जी के सारे काम हनुमान जी ने सँवारे।', "SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 200 + 300 * k, 1060 - 260 * k, 0.6, t, { pose: 'fly', lean: -0.4, arms: 'fly', hold: k > 0.45 ? 'mountain' : undefined, face: { eyes: 'happy', mouth: 'smile' } }); }, { time: 'dawn' })"),
  ('b06', 'nati', 'सारे काम? अकेले?', WOW('open', True)),
  ('b07', 'nani', 'हाँ, और हर बार कहा, ये सब राम जी की कृपा है।', "SCENE('court', 'mid', (ctx, t) => { char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.62, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); })"),
  ('b08', 'nani', 'सीख यही है बेटा। अपनों की सेवा, सबसे बड़ा काम है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=28, l1='और मनोरथ जो कोई लावै', l2='सोइ अमित जीवन फल पावै',
      m1='जो कोई भी मनोरथ लेकर आपके पास आता है,', m2='उसे ऐसा फल मिलता है, जिसकी जीवन में कोई सीमा नहीं।',
      hook='मन की सच्ची इच्छा\\nका फल!', next='चारों जुग परताप तुम्हारा', lesson='सच्ची इच्छा + मेहनत 🙏', tags=['manokamna', 'mehnat'], beats=[
  ('h1', 'nati', 'नानी, मेरी परीक्षा है। हनुमान जी से क्या माँगूँ?', HERO('heaven', 'push')),
  ('b00', 'nani', 'पहले ये चौपाई सुन।', B0),
  ('b01', 'nani', 'और मनोरथ जो कोई लावै।', HERO('heaven', 'push', "{ arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }")),
  ('b02', 'nani', 'मनोरथ मतलब मन की इच्छा। जो भी सच्ची इच्छा लेकर हनुमान जी के पास आता है।', "SCENE('palace', 'wide', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'villager', 180, 1170, 0.66, t, { arms: 'namaste' }); char(ctx, 'yashoda', 360, 1170, 0.66, t, { arms: 'namaste' }); char(ctx, 'sage', 540, 1170, 0.66, t, { flip: true, arms: 'namaste' }); MYTH.petals(ctx, 720, t, h.first('b02'), 14); })"),
  ('b03', 'nati', 'उसे क्या मिलता है?', WOW()),
  ('b04', 'nani', 'सोइ अमित जीवन फल पावै।', HERO('heaven', 'push', GADA)),
  ('b05', 'nani', 'अमित मतलब जिसकी कोई सीमा न हो। उसे जीवन में ऐसा फल मिलता है।', "SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 420); MYTH.sun(ctx, 360, 420, 90, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 22); })"),
  ('b06', 'nati', 'तो मैं बिना पढ़े पास हो जाऊँगा?', WOW('up', True, 'happy', 'grin')),
  ('b07', 'nani', 'ना रे! हनुमान जी ने भी सागर ख़ुद लाँघा था। मेहनत तू कर, साथ वो देंगे।', "HOME({ arms: 'point', face: { eyes: 'happy', mouth: 'grin' } }, { arms: 'cover', face: { eyes: 'closed', mouth: 'grin' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है। सच्ची इच्छा रखो, और पूरी मेहनत करो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=29, l1='चारों जुग परताप तुम्हारा', l2='है परसिद्ध जगत उजियारा',
      m1='चारों युगों में आपका प्रताप है,', m2='जो पूरे जगत में प्रसिद्ध है और उसे उजाला देता है।',
      hook='महाभारत में भी\\nहनुमान जी थे!', next='साधु संत के तुम रखवारे', lesson='अच्छाई हर युग में 🙏', tags=['mahabharat', 'chiranjeevi'], beats=[
  ('h1', 'nati', 'नानी, हनुमान जी सिर्फ़ रामायण में थे ना?', HERO('battle', 'push', GADA)),
  ('b00', 'nani', 'नहीं बेटा, हर युग में। सुन।', B0),
  ('b01', 'nani', 'चारों जुग परताप तुम्हारा।', HERO('space', 'push', "{ arms: 'up', halo: true, face: { eyes: 'calm', mouth: 'smile' } }")),
  ('b02', 'nani', 'त्रेता युग में राम जी की सेवा की। और द्वापर में, महाभारत में, वो अर्जुन के रथ के ध्वज पर विराजे।', "SCENE('battle', 'wide', (ctx, t) => { char(ctx, 'arjuna', 300, 1170, 0.78, t, { hold: 'bow', arms: 'rest', face: { eyes: 'calm', mouth: 'calm' } }); MYTH.aura(ctx, 530, 420, 140, t); char(ctx, 'hanuman', 530, 640, 0.34, t, { flip: true, arms: 'hips', halo: true }); })"),
  ('b03', 'nati', 'अर्जुन के रथ पर?', WOW()),
  ('b04', 'nani', 'है परसिद्ध जगत उजियारा।', HERO('heaven', 'push', "{ arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }", extra='MYTH.sun(ctx, 360, 360, 80, t);')),
  ('b05', 'nani', 'हाँ। और वन में भीम से भी मिले, उनके बड़े भाई बनकर। उनका यश पूरे जग में उजाला करता है।', "SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'hanuman', 240, 1170, 0.78, t, { pose: 'sit', arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'bhima', 510, 1170, 0.78, t, { flip: true, arms: 'namaste', hold: 'gada', face: { eyes: 'wide', mouth: 'smile' } }); }, { time: 'day' })"),
  ('b06', 'nati', 'और आज, कलियुग में?', WOW('chin', False, 'half', 'calm')),
  ('b07', 'nani', 'माना जाता है, जहाँ राम कथा होती है, वहाँ हनुमान जी आज भी सुनने आते हैं।', "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'wide', mouth: 'o' } }, 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 520, 160, t); })"),
  ('b08', 'nani', 'सीख यही है बेटा। अच्छाई का उजाला, हर युग में रहता है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=30, l1='साधु संत के तुम रखवारे', l2='असुर निकंदन राम दुलारे',
      m1='आप साधु और संतों के रक्षक हैं,', m2='असुरों का नाश करने वाले, और श्री राम के दुलारे हैं।',
      hook='नकली साधु बना\\nराक्षस पकड़ा गया!', next='अष्ट सिद्धि नौ निधि के दाता', lesson='सच्चाई पहचानो 🙏', tags=['kalanemi', 'ramdulare'], beats=[
  ('h1', 'nati', 'नानी, क्या राक्षस साधु बन सकता है?', HERO('forest', 'push', GADA, setopt="{ time: 'dusk' }")),
  ('b00', 'nani', 'बन सकता है, पर हनुमान जी से छिप नहीं सकता। सुन।', B0),
  ('b01', 'nani', 'साधु संत के तुम रखवारे।', HERO('forest', 'push', "{ arms: 'bless', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'smile' } }", setopt="{ time: 'day' }")),
  ('b02', 'nani', 'संजीवनी लेने जाते समय, रास्ते में कालनेमि राक्षस, साधु का वेश बनाकर बैठ गया, ताकि हनुमान जी को रोक ले।', "SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'sage', 230, 1170, 0.76, t, { as: 'kalanemi', pose: 'sit', arms: 'bless', face: { eyes: 'half', mouth: 'grin' } }); char(ctx, 'hanuman', 520, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'calm', mouth: 'calm' } }); }, { time: 'dusk' })"),
  ('b03', 'nati', 'फिर हनुमान जी ने पहचान लिया?', WOW()),
  ('b04', 'nani', 'असुर निकंदन राम दुलारे।', HERO('battle', 'push', "{ arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }")),
  ('b05', 'nani', 'हाँ! उसका छल पहचानकर, हनुमान जी ने उसे वहीं ख़त्म कर दिया। निकंदन मतलब जड़ से नाश।', "SCENE('forest', 'mid', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'asura', 230, 1170, 0.72, t, { arms: k > 0.4 ? 'cover' : 'fist', face: { eyes: k > 0.4 ? 'wide' : 'angry', mouth: k > 0.4 ? 'o' : 'grin' } }); char(ctx, 'hanuman', 510, 1170, 0.8, t, { flip: true, arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.shock(ctx, 360, 700, t, h.first('b05') + 1.2); }, { time: 'dusk' })"),
  ('b06', 'nati', 'और राम दुलारे?', WOW('chin', False, 'half', 'calm')),
  ('b07', 'nani', 'मतलब राम जी के सबसे प्यारे। राम जी उन्हें बहुत दुलार करते हैं।', "SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 300, 520); char(ctx, 'rama', 280, 1170, 0.82, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 500, 1170, 0.7, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b07'), 16); })"),
  ('b08', 'nani', 'सीख यही है बेटा। कपड़े नहीं, काम देखकर पहचानो।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),

 dict(cno=31, l1='अष्ट सिद्धि नौ निधि के दाता', l2='अस बर दीन जानकी माता',
      m1='आप आठ सिद्धियाँ और नौ निधियाँ देने वाले हैं,', m2='यह वरदान आपको माता जानकी ने दिया।',
      hook='सीता माँ का\\nसबसे बड़ा वरदान!', next='राम रसायन तुम्हरे पासा', lesson='माँ का आशीर्वाद सबसे बड़ा 🙏', tags=['ashtasiddhi', 'navnidhi', 'sitamata'], beats=[
  ('h1', 'nati', 'नानी, हनुमान जी कभी छोटे, कभी बड़े कैसे हो जाते थे?', HERO('ocean', 'push', "{ arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }")),
  ('b00', 'nani', 'सिद्धियों से, बेटा। सुन।', B0),
  ('b01', 'nani', 'अष्ट सिद्धि नौ निधि के दाता।', HERO('heaven', 'push', "{ arms: 'open', halo: true, face: { eyes: 'calm', mouth: 'smile' } }")),
  ('b02', 'nani', 'आठ सिद्धियाँ हैं, जैसे अणिमा, यानी बहुत छोटा होना, और महिमा, यानी बहुत बड़ा होना। और नौ निधियाँ, मतलब नौ ख़ज़ाने।', "SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b02', t), s = k < 0.45 ? 0.3 : 0.3 + Math.min(1, (k - 0.45) * 3) * 0.6; char(ctx, 'hanuman', 360, 1170, s, t, { arms: 'hips', halo: true, face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'day' })"),
  ('b03', 'nati', 'ये सब उन्हें किसने दिया?', WOW()),
  ('b04', 'nani', 'अस बर दीन जानकी माता।', HERO('forest', 'push', "{ arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }", who='sita', setopt="{ time: 'night' }")),
  ('b05', 'nani', 'अशोक वाटिका में, सीता माँ ने हनुमान जी को आशीर्वाद दिया, कि वो ये सिद्धियाँ और निधियाँ भक्तों को दे सकें।', "SCENE('forest', 'mid', (ctx, t) => { MYTH.aura(ctx, 260, 620, 220, t); char(ctx, 'sita', 250, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.62, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 20); }, { time: 'night' })"),
  ('b06', 'nati', 'माँ का आशीर्वाद!', WOW('namaste', False, 'happy', 'smile')),
  ('b07', 'nani', 'हाँ। जैसे माँ का आशीर्वाद तेरे साथ रहता है, वैसे सीता माँ का हनुमान जी के साथ।', "HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid')"),
  ('b08', 'nani', 'सीख यही है बेटा। माँ का आशीर्वाद, सबसे बड़ी सिद्धि है।', LESSON),
  ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।', END)]),
]


def cfg(r, r2, v2=True):
    base = f"cno: {r['cno']}, part: {r['cno'] + 2}, l1: '{r['l1']}', l2: '{r['l2']}', r1: 'b01', r2: '{r2}', r3: 'b08'"
    return '{ ' + base + (", v2: " + json.dumps({'m1': r['m1'], 'm2': r['m2']}, ensure_ascii=False) if v2 else '') + ' }'


def story(r):
    r2 = next(b[0] for b in r['beats'] if b[2].startswith(r['l2']))
    shots = ',\n    '.join(f"{i}: {js}" for i, _, _, js in r['beats'])
    return f"""// n4{r['cno'] + 2:02d}-nani-chaupai-{r['cno']}: Nani ki Chalisa v2, chaupai {r['cno']} (part {r['cno'] + 2}/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {{
  const N = NANI(h, {cfg(r, r2)});
  const {{ A, HOME, SCENE, char }} = N;
  const S = {{
    {shots},
  }};
  N.label(S.b08, 'b08', '{r['lesson']}', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: {r['next']}', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => {{ o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', {{ y: 450, size: 60 }})(ctx, W, H_, t); }};
  return N.wrap(S);
}}, {{ gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '{r['cno'] + 2}/43', hook: '{r['hook']}', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "{r2}"], sound: (k, h) => NANI(h, {cfg(r, r2, False)}).sound(k) }});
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
                 caption=f"{r['l1']}।\n{r['l2']}॥\n\nअर्थ: {r['m1']} {r['m2']}\n\nनानी से सुनिए इस चौपाई की कथा। भाग {r['cno'] + 2}/43",
                 first_comment='जय श्री राम 🚩', series='पूरी हनुमान चालीसा · नानी की कहानी', part=r['cno'] + 2, format='nani-chalisa-v2', bed='tanpura',
                 cover_t=1.2, standalone=True, libs=['kit/myth.js', 'kit/katha.js', 'kit/nani.js'],
                 sources=[f"Hanuman Chalisa by Goswami Tulsidas, chaupai {r['cno']} (public domain text)", 'Meaning as in Gita Press, Gorakhpur: Shri Hanuman Chalisa with Hindi meaning'])
        m['hashtags'] = r['tags'] + ['hanumanchalisa', 'hanuman', 'jaishreeram', 'bajrangbali', 'nani', 'chalisa', 'bhakti', 'ramayan', 'hindi']
        json.dump(m, open(os.path.join(d, 'meta.json'), 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
        print('wrote', rid)


if __name__ == '__main__':
    main()
