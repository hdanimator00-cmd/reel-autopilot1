#!/usr/bin/env python3
"""Thought Bubble 2D, batch 1 (levels 8-22): writes tb2dreels/reels/<id>/ (script.json, voice.json, reel.js, meta.json).

python tools/tb2d_gen/batch1.py [id ...]     then: python tools/tb2d_make.py <id> --sheet  /  python tools/tb2d_make.py <id>
Each level is a different game mode (owner, 21 Nov 2026: "same type always?"). Same YOU, MUM, DAD... in every reel.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REELS = os.path.join(ROOT, 'tb2dreels', 'reels')
V = {'narr': 'a33f7a4c-100f-41cf-a1fd-5822e8fc253f', 'girl': '8d8ce8c9-44a4-46c4-b10f-9a927b99a853', 'woman': 'd79d2b77-9192-4e10-9407-5d43ca034803',
     'guy': '9fa83ce3-c3a8-4523-accc-173904582ced', 'dad': '0ad65e7f-006c-47cf-bd31-52279d487913', 'waiter': '49743b08-0f5d-4741-839c-b12933853780',
     'uncle': 'db69127a-dbaf-4fa9-b425-2fe67680c348', 'grandma': '26403c37-80c1-4a1a-8692-540551ca2ae5', 'grandpa': 'a892d232-f705-40d7-bc8d-e368b295ec2a',
     'bride': '57dcab65-68ac-45a6-8480-6c4c52ec1cd1', 'vil': '9fb269e7-70fe-4cbe-aa3f-28bdb67e3e84', 'trav': '3d5ce2fb-e56c-42f0-9ed9-4662484063b4'}
# the recurring cast: (look, voice)
LOOK = {
    'you': ({'skin': '#c68a5e', 'hair': 'spiky', 'hairColor': '#1f1a17', 'outfit': 'tee', 'top': '#4f86d9', 'print': '🎮', 'pants': '#3b4a6b', 'shoes': '#e2453c'}, 'guy'),
    'mum': ({'skin': '#c98a5e', 'hair': 'bun', 'hairColor': '#2b1d17', 'outfit': 'saree', 'top': '#d6455d', 'pallu': '#f2b632', 'trim': '#b8322f', 'bindi': True, 'earrings': True}, 'woman'),
    'dad': ({'skin': '#b97f56', 'hair': 'bald', 'hairColor': '#3a2e28', 'outfit': 'kurta', 'top': '#f1ead8', 'trim': '#b88653', 'glasses': True, 'stache': True, 'pants': '#e2dccb', 'shoes': '#8a5a3c'}, 'dad'),
    'didi': ({'skin': '#c98b62', 'hair': 'long', 'hairColor': '#2a1e18', 'outfit': 'tee', 'top': '#a98ee0', 'pants': '#3b4a6b', 'shoes': '#e87fa8', 'earrings': True}, 'girl'),
    'bro': ({'skin': '#c98b62', 'hair': 'short', 'hairColor': '#2a1e18', 'outfit': 'tee', 'top': '#3fae5a', 'pants': '#5a4a3b', 'shoes': '#2c3440'}, 'guy'),
    'aunty': ({'skin': '#c68a5e', 'hair': 'bun', 'hairColor': '#8a8a8a', 'outfit': 'saree', 'top': '#2f9e5a', 'pallu': '#e87fa8', 'trim': '#f2b632', 'bindi': True, 'earrings': True}, 'grandma'),
    'cousin': ({'skin': '#c98b62', 'hair': 'short', 'hairColor': '#2a1e18', 'outfit': 'kurta', 'top': '#f2b632', 'pants': '#f1ead8'}, 'guy'),
    'boss': ({'skin': '#d9a17a', 'hair': 'short', 'hairColor': '#2a2a2a', 'outfit': 'suit', 'top': '#3a3f47', 'tie': '#e2453c', 'glasses': True, 'pants': '#3a3f47', 'shoes': '#1d1f24'}, 'vil'),
    'coworker': ({'skin': '#b97f56', 'hair': 'curly', 'hairColor': '#2a1e18', 'outfit': 'shirt', 'top': '#f6d27a', 'pants': '#5a4a3b'}, 'guy'),
    'driver': ({'skin': '#a8714c', 'hair': 'short', 'hairColor': '#2a1e18', 'outfit': 'shirt', 'top': '#c9a86a', 'stache': True, 'pants': '#c9a86a', 'shoes': '#5a4a3b'}, 'waiter'),
    'barber': ({'skin': '#b97f56', 'hair': 'curly', 'hairColor': '#2a1e18', 'outfit': 'shirt', 'top': '#ffffff', 'stache': True, 'pants': '#3b4a6b'}, 'uncle'),
    'shop': ({'skin': '#c68a5e', 'hair': 'bald', 'hairColor': '#3a2e28', 'outfit': 'kurta', 'top': '#e87fa8', 'stache': True, 'glasses': True, 'pants': '#f1ead8'}, 'trav'),
    'teacher': ({'skin': '#c98b62', 'hair': 'bun', 'hairColor': '#2a1e18', 'outfit': 'saree', 'top': '#4f86d9', 'pallu': '#f1ead8', 'trim': '#2c3440', 'glasses': True, 'bindi': True}, 'grandma'),
    'crush': ({'skin': '#d9a17a', 'hair': 'long', 'hairColor': '#3a2418', 'outfit': 'tee', 'top': '#f2b632', 'pants': '#4f86d9', 'shoes': '#ffffff', 'earrings': True}, 'bride'),
    'bf': ({'skin': '#b97f56', 'hair': 'spiky', 'hairColor': '#2a1e18', 'outfit': 'tee', 'top': '#e2453c', 'print': '💪', 'pants': '#2c3440'}, 'guy'),
    'neighbour': ({'skin': '#d9a17a', 'hair': 'bun', 'hairColor': '#2a1e18', 'outfit': 'saree', 'top': '#e87fa8', 'pallu': '#a98ee0', 'trim': '#ffffff', 'bindi': True, 'earrings': True}, 'grandma'),
    'sabzi': ({'skin': '#a8714c', 'hair': 'short', 'hairColor': '#6a6a6a', 'outfit': 'kurta', 'top': '#f1ead8', 'stache': True, 'pants': '#3fae5a'}, 'grandpa'),
    'uncle': ({'skin': '#b97f56', 'hair': 'bald', 'hairColor': '#d8d8d8', 'outfit': 'tee', 'top': '#ffffff', 'stache': True, 'glasses': True, 'pants': '#c3ccd5'}, 'uncle'),
}
NAMES = {'you': 'YOU', 'mum': 'MUM', 'dad': 'DAD', 'didi': 'DIDI', 'bro': 'BRO', 'aunty': 'AUNTY', 'cousin': 'COUSIN', 'boss': 'BOSS', 'coworker': 'RAJ',
         'driver': 'AUTO BHAIYA', 'barber': 'BARBER', 'shop': 'UNCLE', 'teacher': "MA'AM", 'crush': 'PRIYA', 'bf': 'ROHAN', 'neighbour': 'SHARMA AUNTY', 'sabzi': 'SABZI BHAIYA', 'uncle': 'UNCLE'}


def cast(i, role, x, **kw):
    d = {'id': i, 'role': role, 'name': NAMES[i], 'x': x, 'turn': 1 if role == 'player' else -1, 'look': LOOK[i][0]}
    d.update(kw)
    return d


def full(**kw):  # an extra at full size, standing in the front row
    return dict(s=0.68, feet=1170, **kw)


# ---- line helpers ----
def Q(say): return {'kind': 'quest', 'who': 'host', 'say': say, 'emotion': 'excited'}
def C(opts, pick, hold=1.4, **kw): return dict({'kind': 'choose', 'opts': opts, 'pick': pick, 'hold': hold}, **kw)
def Y(say, bubble=None, **kw): return dict({'kind': 'you', 'who': 'you', 'say': say, 'bubble': bubble or say}, **kw)
def N(who, say, bubble=None, **kw): return dict({'kind': 'npc', 'who': who, 'say': say, 'bubble': bubble or say}, **kw)
def F(why, **kw): return dict({'kind': 'fail', 'who': 'host', 'say': 'Game over.', 'why': why, 'hold_after': 0.2}, **kw)
def RS(): return {'kind': 'respawn', 'hold': 0.55}
def A(text, hold=1.3, **kw): return dict({'kind': 'act', 'text': text, 'hold': hold}, **kw)
def B(text, sub=None, hold=0.9, say=None, **kw):
    d = {'kind': 'banner', 'text': text, 'hold': hold}
    if sub: d['sub'] = sub
    if say: d.update(who='host', say=say, hold_after=0.15); d.pop('hold')
    d.update(kw)
    return d
def QTE(text='PRESS X NOW!', btn='X', hold=0.9, **kw): return dict({'kind': 'qte', 'text': text, 'btn': btn, 'hold': hold}, **kw)
def PLAN(steps, title='THE PLAN 📋', hold=2.2): return {'kind': 'plan', 'title': title, 'steps': steps, 'hold': hold}
def WIN(say, badge, **kw): return dict({'kind': 'win', 'who': 'host', 'say': say, 'badge': badge, 'emotion': 'excited', 'hold_after': 0.35}, **kw)
def LOSE(badge, why=None, say='Game over.', **kw): return dict({'kind': 'lose', 'who': 'host', 'say': say, 'badge': badge, 'hold_after': 0.6, **({'why': why} if why else {})}, **kw)
def CLIFF(text, say): return {'kind': 'cliff', 'who': 'host', 'say': say, 'text': text, 'hold_after': 0.5}
def SH(text, hold=2.0): return {'kind': 'share', 'text': text, 'hold': hold}


REELS_DEF = [
 dict(id='tb2d-002-sneak-home', level=8, mode='STEALTH MISSION', quest='REACH YOUR ROOM UNSEEN', hook="DON'T GET CAUGHT 👀", next='TELL DAD YOU GOT 61%',
      room='living', dark=True, meter={'label': 'DETECTION 👁️', 'start': 0.1},
      cast=[cast('you', 'player', 130, mood='nervous', arms=['sneak', 'sneak'], title='OUT PAST CURFEW'),
            cast('dad', 'boss', 560, mood='bored', arms=['down', 'hold'], prop='phone', title='HAS NOT SLEPT SINCE 1994'),
            cast('mum', 'extra', 380, mood='suspicious')],
      lines=[Q('Stealth mission! Get to your room. Dad is still awake.'),
             C(['🦶 Tiptoe past him', "🗣️ \"I was at Rahul's\"", '🏃 Run for it'], 0, prompt='PICK ONE · COMMENT YOURS 👇'),
             B('*CREAK*', at='you', hold=0.7, set={'you': {'x': 250}}, meter=0.65),
             N('dad', 'Good evening.', 'Good evening. 🙂', attack='SARCASM 🙂', mood='smug', meter=1.0),
             F('THE FLOOR SNITCHED'), RS(),
             C(['🦶 Tiptoe past him', "🗣️ \"I was at Rahul's\"", '🏃 Run for it'], 1, hold=1.2),
             Y("I was at Rahul's. Studying.", "I was at Rahul's. Studying. 📚", mood='nervous', arms=['shrug', 'shrug']),
             N('dad', 'Rahul called. He was looking for you.', 'Rahul called. He was looking for YOU. 📞', attack='ALIBI CHECK 📞', mood='suspicious', meter=1.0),
             F('RAHUL SOLD YOU OUT'), RS(),
             C(['🦶 Tiptoe past him', "🗣️ \"I was at Rahul's\"", '🏃 Run for it', '🍯 Walk in with his favourite jalebi'], 3, hold=1.9, secret=3, prompt='LAST LIFE ❤️'),
             A('🍯 *opens the box. the smell hits.*', hold=1.3, meter=0.4, set={'you': {'x': 280, 'arms': ['down', 'offer'], 'prop': 'jalebi', 'mood': 'confident'}, 'dad': {'mood': 'shock'}}),
             N('dad', 'Why so late? Are they still hot?', 'Why so late? …Are they still HOT? 🤤', mood='joy', meter=0.0),
             WIN('Mission complete! Dad has been bribed.', 'BRIBERY EXPERT 🍯', title='MISSION COMPLETE!'),
             SH("SEND THIS TO THE FRIEND WHO'S ALWAYS 'ALMOST HOME' 👇")],
      meta=('Level 8: sneak home after 11 p.m. 🌙🎮', 'Dad is awake. Only one move works 🍯', ['pov', 'dad', 'relatable', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'Which button would YOU press? 👇')),

 dict(id='tb2d-003-sixty-one', level=9, mode='BOSS FIGHT', quest='TELL DAD YOU GOT 61%', hook='ONLY 1 WAY OUT 👀', next='DODGE THE WEDDING AUNTY',
      room='living', meter={'label': 'ANGER', 'start': 0.25},
      cast=[cast('you', 'player', 172, mood='nervous', arms=['down', 'hold'], prop='report', title='SCORED 61%'),
            cast('dad', 'boss', 548, mood='neutral', arms=['cross', 'cross'], title='WANTED 95%'),
            cast('mum', 'extra', 360, mood='nervous')],
      lines=[Q('Boss fight! Tell Dad you got sixty-one percent. Survive.'),
             C(["🤷 \"Marks don't matter\"", '😰 "The paper was tough"', '📄 Just show the report'], 0, prompt='PICK ONE · COMMENT YOURS 👇'),
             Y("Dad, marks don't really matter.", "Dad… marks don't really matter. 🤷", mood='confident', arms=['shrug', 'shrug']),
             N('dad', "Then your phone doesn't matter either.", "Then your phone doesn't matter either. 📵", attack='PHONE CONFISCATION 📵', mood='angry', arms=['point', 'down'], meter=0.75),
             F('-1 PHONE'), RS(),
             C(["🤷 \"Marks don't matter\"", '😰 "The paper was tough"', '📄 Just show the report'], 1, hold=1.2),
             Y('The paper was really tough.', 'The paper was really tough. 😰', mood='nervous'),
             N('dad', 'Tough for everyone? Or just for you?', 'Tough for everyone… or just for YOU? 🧐', attack='THE FOLLOW-UP 🧐', mood='suspicious', meter=0.95),
             F('THERE IS NO GOOD ANSWER'), RS(),
             C(["🤷 \"Marks don't matter\"", '😰 "The paper was tough"', '📄 Just show the report', "📊 First say Sharma ji's son got 54"], 3, hold=1.9, secret=3, prompt='LAST LIFE ❤️'),
             Y("Sharma ji's son got fifty-four.", "Sharma ji's son got 54. 📊", mood='smug', set={'dad': {'mood': 'shock'}}),
             N('dad', 'Fifty-four? My son got sixty-one! Order pizza!', '54?! HA! My son got 61! 🍕 Order pizza!', mood='joy', arms=['up', 'up'], meter=0.0),
             WIN("Level complete! Sharma ji's son defeated.", "SHARMA JI'S SON DEFEATED"),
             SH("SEND THIS TO SOMEONE WHO HAS A SHARMA JI'S SON 👇")],
      meta=('Level 9: tell Dad you got 61% 📄🎮', "Two options fail. The third one is Sharma ji's son 📊", ['pov', 'dad', 'exams', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'What would YOU have said? 👇')),

 dict(id='tb2d-004-wedding-aunty', level=10, mode='FIGHTING GAME', quest='SURVIVE THE WEDDING AUNTY', hook='ROUND 1 · FIGHT! 🥊', next='GET FRIDAY OFF',
      room='wedding', hp={'you': 1, 'aunty': 1},
      cast=[cast('you', 'player', 172, mood='confident', arms=['guard', 'guard'], title='SINGLE. HAPPY. HUNGRY.'),
            cast('aunty', 'boss', 548, mood='happy', arms=['hip', 'down'], title='ASKS EVERYONE, EVERY TIME'),
            cast('cousin', 'extra', 360, mood='happy')],
      lines=[Q('Round one! Survive the wedding aunty.'),
             N('aunty', 'Beta! When are you getting married?', 'Beta! When are you getting MARRIED? 💍', attack='THE QUESTION 💍', arms=['point', 'hip'], hp={'you': 0.7}),
             C(["💼 \"I'm focusing on my career\"", '🍰 Hide at the dessert counter', '📞 Fake a phone call'], 0, hold=1.3, prompt='COUNTER-ATTACK!'),
             Y("I'm focusing on my career, Aunty.", "I'm focusing on my career, Aunty. 💼"),
             N('aunty', "Career won't make you rotis!", "Career won't make you rotis! 🫓", attack='COMBO x2', mood='smug', hp={'you': 0.4}),
             C(["💼 \"I'm focusing on my career\"", '🍰 Hide at the dessert counter', '📞 Fake a phone call'], 1, hold=1.1),
             A('🍰 *hides behind the dessert counter*', hold=1.0, set={'you': {'x': 110, 'arms': ['face', 'face'], 'mood': 'nervous'}}),
             N('aunty', 'Found you! I was waiting here.', 'Found you! I was WAITING here. 😏', attack='AMBUSH 🍰', hp={'you': 0.1}, set={'aunty': {'x': 360}}),
             B('DANGER!', 'HP 10% 😰', hold=0.8),
             C(["💼 \"I'm focusing on my career\"", '🍰 Hide at the dessert counter', '📞 Fake a phone call', '🔄 "When is YOUR son getting married?"'], 3, hold=1.9, secret=3, prompt='FINAL MOVE'),
             Y('Aunty, when is your son getting married?', 'Aunty… when is YOUR son getting married? 🔄', mood='smug', arms=['down', 'point'], hp={'aunty': 0.0}),
             N('aunty', 'Oh look! Gulab jamun!', 'Oh look! Gulab jamun! 🏃‍♀️', mood='shock', set={'aunty': {'x': 980, 'turn': 1}}),
             B('K.O.!', 'UNO REVERSE 🔄', say='K.O.!', color='green'),
             WIN('Flawless victory!', 'UNO REVERSE MASTER 🔄', title='FLAWLESS VICTORY!'),
             SH("SEND THIS TO THE COUSIN WHO'S NEXT 👇")],
      meta=('Level 10: survive the wedding aunty 💍🥊', 'She has one move. You have one counter 🔄', ['pov', 'wedding', 'aunty', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'What do YOU say when she asks? 👇')),

 dict(id='tb2d-005-friday-off', level=11, mode='SPEEDRUN', quest='GET FRIDAY OFF', hook='WORLD RECORD: 12 SECONDS ⏱', next='MAKE THE AUTO GO BY METER',
      room='office', slot={'type': 'timer', 'wr': '0:12.00'}, meter={'label': 'ANNOYANCE', 'start': 0.3},
      cast=[cast('you', 'player', 172, mood='confident', title='NEEDS A LONG WEEKEND'),
            cast('boss', 'boss', 548, mood='bored', arms=['cross', 'cross'], title='SEES LEAVE AS A CRIME'),
            cast('coworker', 'extra', 360, mood='bored')],
      lines=[Q('Speedrun! Get Friday off from the boss. World record: twelve seconds.'),
             C(['👵 "My grandma is sick"', '🤒 "I have a fever"', '🙏 Just ask'], 0, hold=1.2, prompt='GO GO GO!'),
             Y('Sir, my grandmother is sick.', 'Sir, my grandmother is sick. 👵', mood='sad'),
             N('boss', "That's your fourth grandmother this year.", "That's your 4th grandmother this year. 👵👵👵👵", attack='HR RECORDS 📁', mood='suspicious', meter=0.7),
             F('GRANDMA COUNT: 4'), RS(),
             C(['👵 "My grandma is sick"', '🤒 "I have a fever"', '🙏 Just ask'], 1, hold=1.0),
             Y('I have a fever, sir.', 'I have a fever, sir. 🤒', mood='nervous'),
             N('boss', 'Every Friday?', 'Every Friday? 🤨', attack='CALENDAR CHECK 📅', meter=0.95),
             F('FEVER ONLY ON FRIDAYS'), RS(),
             C(['👵 "My grandma is sick"', '🤒 "I have a fever"', '🙏 Just ask', '🏏 Mention his team won last night'], 3, hold=1.7, secret=3, prompt='LAST LIFE ❤️'),
             Y('Sir, did you see that last over?', 'Sir… did you see that LAST OVER? 🏏', mood='confident', arms=['down', 'up']),
             N('boss', 'That six! Take Friday! Take Monday too!', 'THAT SIX!! 🏏 Take Friday! Take MONDAY too!', mood='joy', arms=['up', 'up'], meter=0.0),
             WIN('New world record!', '3-DAY WEEKEND UNLOCKED', title='NEW WORLD RECORD!'),
             SH('SEND THIS TO YOUR WORK BESTIE 👇')],
      meta=('Level 11: get Friday off (speedrun) ⏱🎮', 'Grandma excuses: patched. Cricket: still works 🏏', ['pov', 'office', 'boss', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'corporate'], 'What excuse would YOU use? 👇')),

 dict(id='tb2d-006-auto-meter', level=12, mode='BARGAIN MODE', quest='GET THE FARE UNDER ₹150', hook='HE SAID ₹300 😐', next='WIN THE LAST SAMOSA',
      room='street', meter={'label': 'FARE', 'start': 300, 'max': 300, 'unit': '₹'},
      cast=[cast('you', 'player', 172, mood='confident', title='KNOWS THE UBER PRICE'),
            cast('driver', 'boss', 520, mood='bored', arms=['cross', 'cross'], title='METER ASLEEP SINCE 2009')],
      lines=[Q('Bargain mode! Get the auto fare under one fifty.'),
             N('driver', 'Three hundred. Fixed.', '₹300. Fixed. 😐', attack='OPENING BID'),
             C(['📟 "Go by the meter, please"', '📱 Show him the Uber price', '🚶 Walk away'], 0, hold=1.2, prompt='YOUR MOVE · COMMENT YOURS 👇'),
             Y('Bhaiya, go by the meter, please.', 'Bhaiya, go by the meter please. 📟'),
             N('driver', 'Meter is sleeping.', 'Meter is sleeping. 😴', attack='EXCUSE 😴'),
             F('THE METER IS ALWAYS SLEEPING'), RS(),
             C(['📟 "Go by the meter, please"', '📱 Show him the Uber price', '🚶 Walk away'], 1, hold=1.0),
             Y('Uber is showing one-forty.', 'Uber is showing ₹140. 📱', arms=['down', 'hold'], prop='phone'),
             N('driver', 'Then take Uber.', 'Then take Uber. 🙂', attack='CALLED YOUR BLUFF'),
             F('HE KNEW UBER HAD NO CARS'), RS(),
             C(['📟 "Go by the meter, please"', '📱 Show him the Uber price', '🚶 Walk away', '😎 "I\'m local, I know the route"'], 3, hold=1.7, secret=3, prompt='LAST LIFE ❤️'),
             Y("I'm local. I know the route.", "I'm local. I know the route. 😎", mood='confident', arms=['cross', 'cross']),
             N('driver', 'Okay okay. One-twenty.', 'Okay okay… ₹120. 🤝', mood='happy', arms=['offer', 'down'], meter=120),
             B('DEAL!', '₹300 ➜ ₹120 🤝', hold=0.9, color='green'),
             B('PLOT TWIST', 'HE TOOK THE LONGEST ROUTE IN THE CITY 🗺️', say='Plot twist. He took the longest route in the city.', y=700),
             LOSE('WON THE BATTLE, LOST THE WAR', why='3 HOURS FOR A 10-MINUTE RIDE', set={'driver': {'mood': 'smug'}}),
             SH('SEND THIS TO THE FRIEND WHO ALWAYS BARGAINS 👇')],
      meta=('Level 12: make the auto go by meter 🛺🎮', 'You won the bargain. Then the twist 🗺️', ['pov', 'auto', 'bargain', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'Has this happened to YOU? 👇')),

 dict(id='tb2d-007-last-samosa', level=13, mode='REFLEX DUEL', quest='WIN THE LAST SAMOSA', hook='1 SAMOSA. 2 SIBLINGS. 🥟', next='GET "JUST A LITTLE TRIM"',
      room='dining', meter={'label': 'GRIP ON SAMOSA', 'start': 0.5},
      cast=[cast('you', 'player', 160, mood='confident', arms=['guard', 'guard'], title='HAS NOT EATEN IN 2 HOURS'),
            cast('didi', 'boss', 560, mood='smug', arms=['guard', 'guard'], title='HAS NEVER SHARED ANYTHING'),
            cast('mum', 'extra', 360, mood='neutral')],
      lines=[Q('Reflex duel! One samosa. Two siblings. Grab it first.'),
             C(['🫵 Call dibs', '🦎 "Look, a lizard!"', '⚡ Just grab it'], 0, hold=1.2, prompt='DRAW! · COMMENT YOURS 👇'),
             Y('Dibs!', 'DIBS! 🫵', arms=['down', 'point']),
             N('didi', 'Dibs expired at nine p.m.', 'Dibs expired at 9 p.m. ⌛', attack='TERMS & CONDITIONS 📜', meter=0.8),
             F('DIBS HAS AN EXPIRY DATE'), RS(),
             C(['🫵 Call dibs', '🦎 "Look, a lizard!"', '⚡ Just grab it'], 1, hold=1.0),
             Y('Look! A lizard!', 'LOOK! A LIZARD! 🦎', arms=['down', 'point'], mood='shock'),
             N('didi', "I'm not looking.", "I'm not looking. 🙂", attack='ZERO REACTION', meter=0.95),
             F('SHE HAS NO FEAR'), RS(),
             C(['🫵 Call dibs', '🦎 "Look, a lizard!"', '⚡ Just grab it', '👩 "Mum said it\'s for the guests"'], 3, hold=1.8, secret=3, prompt='LAST LIFE ❤️'),
             Y("Mum said it's for the guests.", "Mum said it's for the guests. 😇", mood='smug'),
             N('didi', 'Fine. Take it.', '…Fine. 😒', mood='sad', arms=['cross', 'cross'], meter=0.0, set={'mum': {'mood': 'suspicious'}}),
             QTE(hold=0.8),
             A('🥟 *grabs it in 0.2 seconds*', hold=1.0, taken=True, set={'you': {'prop': 'samosa', 'arms': ['down', 'up'], 'mood': 'joy'}}),
             WIN('Level complete!', 'LAST SAMOSA LEGEND 🥟'),
             SH("SEND THIS TO YOUR SIBLING. THEY KNOW. 👇")],
      meta=('Level 13: win the last samosa 🥟🎮', 'Dibs failed. The lizard failed. Then… 👩', ['pov', 'siblings', 'samosa', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'Who wins the last samosa in YOUR house? 👇')),

 dict(id='tb2d-008-barber-trim', level=14, mode='DAMAGE CONTROL', quest='GET "JUST A LITTLE TRIM"', hook='SAVE YOUR HAIR ✂️', next='RETURN A SHIRT WITHOUT THE BILL',
      room='salon', meter={'label': 'HAIR LEFT', 'start': 1.0, 'good': 'high'},
      cast=[cast('you', 'player', 172, mood='nervous', title='LOVES HIS HAIR'),
            cast('barber', 'boss', 548, mood='confident', arms=['down', 'hold'], prop='scissors', title='SAYS "SAY NO MORE"')],
      lines=[Q('Damage control! Get just a little trim. Save your hair.'),
             C(['✂️ "Just a little trim"', '📸 Show him a photo', '🤐 Say nothing'], 0, hold=1.2, prompt='PICK ONE · COMMENT YOURS 👇'),
             Y('Just a little trim, please.', 'Just a LITTLE trim, please. ✂️'),
             N('barber', 'Say no more.', 'Say no more. ✂️✂️✂️', attack='SNIP COMBO ✂️', meter=0.7, set={'barber': {'fx': 'shake'}}),
             B('-30% HAIR', hold=0.7),
             C(['✂️ "Just a little trim"', '📸 Show him a photo', '🤐 Say nothing'], 1, hold=1.0),
             Y('Can you make it like this?', 'Can you make it like THIS? 📸', arms=['down', 'hold'], prop='phone'),
             N('barber', "Yes. I'll make you look like him.", "Yes. I'll make you look like HIM. 😏", attack='PHASE 2 🔌', meter=0.4, set={'barber': {'prop': 'trimmer', 'fx': 'shake'}}),
             B('PHASE 2', 'THE TRIMMER IS OUT 😱', hold=1.0, shake=True),
             C(['✂️ "Just a little trim"', '📸 Show him a photo', '🤐 Say nothing', '💍 "I\'m getting married tomorrow"'], 3, hold=1.7, secret=3, prompt='LAST CHANCE'),
             Y("I'm getting married tomorrow.", "I'm getting married TOMORROW. 💍", mood='nervous'),
             N('barber', "Oh! Then I'll be very careful.", "Oh! Then I'll be VERY careful. 🙏", mood='shock', set={'barber': {'prop': 'scissors', 'fx': None}}),
             WIN('Level complete. Barely.', 'HAIR LEFT: 40%', title='SURVIVED (BARELY)', stars=1),
             SH("SEND THIS TO THE FRIEND WHO SAYS 'JUST A LITTLE TRIM' 👇")],
      meta=('Level 14: get "just a little trim" ✂️🎮', 'Hair left: 40%. It could have been worse 💍', ['pov', 'haircut', 'barber', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'relatable'], 'What does YOUR barber always do? 👇')),

 dict(id='tb2d-009-return-shirt', level=15, mode='RPG INVENTORY', quest='RETURN A SHIRT WITHOUT THE BILL', hook='NO BILL. NO PROBLEM? 🧾', next='SURVIVE THE PARENT-TEACHER MEETING',
      room='shop', meter={'label': 'REFUND CHANCE', 'start': 0.2, 'good': 'high'},
      cast=[cast('you', 'player', 172, mood='nervous', arms=['down', 'hold'], prop='bag', title='LOST THE BILL'),
            cast('shop', 'boss', 548, mood='bored', arms=['cross', 'cross'], title='NO BILL, NO MERCY'),
            cast('mum', 'extra', 980, hide=True, turn=1, mood='smug', arms=['hip', 'hip'], **full())],
      lines=[Q('RPG mode! Return a shirt without the bill.'),
             C(['🥺 Puppy eyes', '🛍️ The shop bag', '🧾 The bill (lost)', '❓ ???'], 0, hold=1.4, style='items', dead=['🧾 The bill (lost)']),
             Y("Please, Uncle. It doesn't fit.", "Please Uncle… it doesn't fit. 🥺", mood='sad', arms=['clasp', 'clasp'], prop=None),
             N('shop', 'No bill, no refund.', 'No bill, no refund. 🙅', attack='THE RULES 📜', meter=0.1),
             F('PUPPY EYES: NOT EFFECTIVE'), RS(),
             C(['🥺 Puppy eyes', '🛍️ The shop bag', '🧾 The bill (lost)', '❓ ???'], 1, hold=1.2, style='items', dead=['🧾 The bill (lost)']),
             Y("Look, it's your shop's bag.", "Look! It's YOUR shop's bag. 🛍️", arms=['down', 'offer']),
             N('shop', 'This bag is from the shop next door.', 'This bag is from the shop NEXT DOOR. 🙂', attack='FACT CHECK 🔍', meter=0.05),
             F('WRONG BAG'), RS(),
             C(['🥺 Puppy eyes', '🛍️ The shop bag', '🧾 The bill (lost)', '👩 Mum'], 3, hold=1.7, style='items', secret=3, dead=['🧾 The bill (lost)'], prompt='LAST LIFE ❤️ · USE AN ITEM'),
             B('USE ITEM: MUM 👩', hold=1.1, color='blue', set={'mum': {'hide': False, 'x': 380}}),
             N('mum', 'Bhaiya. Refund.', 'Bhaiya. Refund. 😐'),
             N('shop', 'Full refund, Aunty ji! Sorry!', 'Full refund, Aunty ji! 🙏 Sorry!', mood='shock', arms=['clasp', 'clasp'], meter=1.0),
             WIN('Level complete!', 'SUMMONED THE FINAL BOSS 👩', set={'mum': {'mood': 'smug', 'fx': None}}),
             SH('SEND THIS TO SOMEONE WHOSE MUM IS UNDEFEATED 👇')],
      meta=('Level 15: return a shirt without the bill 🧾🎮', 'Your inventory had one legendary item 👩', ['pov', 'mum', 'shopping', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'Which item would YOU use? 👇')),

 dict(id='tb2d-010-ptm', level=16, mode='DOUBLE BOSS', quest='SURVIVE THE PARENT-TEACHER MEETING', hook='2 BOSSES. 1 YOU. 😰', next='ASK YOUR CRUSH TO THE MOVIES',
      room='classroom', meter={'label': 'RAGE', 'start': 0.3},
      cast=[cast('you', 'player', 150, mood='nervous', title='ATTENDANCE: 40%'),
            cast('teacher', 'boss', 420, mood='suspicious', arms=['down', 'hold'], prop='file', title='KNOWS YOUR ROLL NUMBER'),
            cast('mum', 'boss', 596, mood='neutral', arms=['cross', 'cross'], title='ALREADY DISAPPOINTED')],
      lines=[Q('Double boss! Survive the parent-teacher meeting.'),
             N('teacher', 'His attendance is forty percent.', 'His attendance is 40%. 📉', attack='THE REGISTER 📒', meter=0.5),
             C(['📈 "I\'m improving!"', '🤒 "I was sick"', '🤫 Stay quiet'], 0, hold=1.2, prompt='PICK ONE · COMMENT YOURS 👇'),
             Y("But I'm improving!", "But I'm IMPROVING! 📈", mood='confident'),
             N('mum', 'Improving? In what?', 'Improving? In WHAT? 😤', attack='DOUBLE TEAM 👥', mood='angry', meter=0.9),
             F('2 BOSSES, 0 MERCY'), RS(),
             C(['📈 "I\'m improving!"', '🤒 "I was sick"', '🤫 Stay quiet'], 1, hold=1.0),
             Y("I was sick, ma'am.", "I was sick, ma'am. 🤒", mood='sad'),
             N('teacher', 'Sick? I saw you at the mall.', 'Sick? I saw you at the MALL. 🛍️', attack='EYEWITNESS 👀', meter=1.0),
             F('SHE WAS AT THE MALL TOO'), RS(),
             C(['📈 "I\'m improving!"', '🤒 "I was sick"', '🤫 Stay quiet', '🍬 "Ma\'am, Mum made laddoos for you"'], 3, hold=1.8, secret=3, prompt='LAST LIFE ❤️'),
             Y("Ma'am, Mum made laddoos for you.", "Ma'am, Mum made laddoos for you! 🍬", mood='happy', arms=['down', 'offer'], prop='laddoo'),
             N('teacher', "Oh! He's such a bright boy!", "Oh! He's such a BRIGHT boy! 🌟", mood='joy', meter=0.0),
             N('mum', 'I made laddoos?', '…I made laddoos? 🤨', mood='suspicious'),
             WIN('Level complete!', 'DOUBLE BOSS DEFEATED'),
             SH('SEND THIS TO YOUR BACKBENCH PARTNER 👇')],
      meta=('Level 16: survive the parent-teacher meeting 📒🎮', 'Two bosses. One box of laddoos 🍬', ['pov', 'school', 'ptm', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'What did YOUR teacher always say at PTM? 👇')),

 dict(id='tb2d-011-crush-movie', level=17, mode='DATING SIM', quest='ASK YOUR CRUSH TO THE MOVIES', hook='GET A YES 💘', next='WHOSE TURN FOR THE DISHES?',
      room='cafe', meter={'label': 'AFFECTION ❤', 'start': 0.4, 'good': 'high'},
      cast=[cast('you', 'player', 172, mood='nervous', title='PRACTISED THIS 40 TIMES'),
            cast('crush', 'boss', 548, mood='neutral', title='SITS NEXT TO YOU IN CLASS'),
            cast('bf', 'extra', 980, hide=True, mood='happy', **full())],
      lines=[Q('Dating sim! Ask your crush to the movies.'),
             C(['😎 Act cool', '📒 Compliment her', '🎟️ Just ask her'], 0, hold=1.2, prompt='PICK ONE · COMMENT YOURS 👇'),
             Y("Hey. Didn't see you there.", "Hey. Didn't see you there. 😎", mood='confident', arms=['cross', 'cross']),
             N('crush', 'We sit next to each other. Every day.', 'We sit next to each other. Every day. 🙂', mood='bored', meter=0.2),
             C(['😎 Act cool', '📒 Compliment her', '🎟️ Just ask her'], 1, hold=1.0, prompt='❤ 20% · TRY AGAIN'),
             Y('Your notes are really neat.', 'Your notes are… really neat. 📒', mood='nervous', arms=['down', 'down']),
             N('crush', 'Aww, thanks!', 'Aww, thanks! 😊', mood='happy', meter=0.75),
             C(['😎 Act cool', '📒 Compliment her', '🎟️ Just ask her'], 2, hold=1.2, prompt='❤ 75% · GO FOR IT?'),
             Y('Want to watch a movie on Saturday?', 'Movie on Saturday? 🎟️', mood='nervous', arms=['down', 'offer'], prop='tickets'),
             N('crush', 'Sure! Can I bring my boyfriend?', 'Sure! Can I bring my BOYFRIEND? 😊', mood='happy', set={'bf': {'hide': False, 'x': 690}}),
             LOSE('FRIEND-ZONED 💔', why='YOU NEED 3 TICKETS NOW 🎟️'),
             SH("SEND THIS TO THE FRIEND WHO'S ALWAYS 'JUST A FRIEND' 👇")],
      meta=('Level 17: ask your crush to the movies 💘🎮', 'Affection 75%. Then the plot twist 💔', ['pov', 'crush', 'friendzone', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'relatable'], 'Has this happened to YOU? 👇')),

 dict(id='tb2d-012-dishes-debate', level=18, mode='ARGUMENT BATTLE', quest="PROVE IT'S DIDI'S TURN FOR THE DISHES", hook='JUDGE: MUM ⚖️', next='GET YOUR TUPPERWARE BACK',
      room='kitchen', slot={'type': 'score', 'names': ['YOU', 'DIDI']},
      cast=[cast('you', 'player', 172, mood='confident', title='WASHED ONE SPOON (2023)'),
            cast('didi', 'boss', 548, mood='smug', arms=['cross', 'cross'], title='HAS NEVER LOST AN ARGUMENT'),
            cast('mum', 'extra', 360, mood='bored', arms=['down', 'hold'], prop='ladle')],
      lines=[Q("Argument battle! Whose turn is it to wash the dishes? Judge: Mum."),
             N('didi', 'I did them yesterday.', 'I did them YESTERDAY. 🙄', attack='OPENING STATEMENT', score=[0, 10]),
             C(['📅 "No, I did!"', '📋 "Show me proof"', '🤝 "Let\'s split it"'], 0, hold=1.2, prompt='YOUR ARGUMENT · COMMENT YOURS 👇'),
             Y('No, I did them yesterday!', 'No, I did them yesterday! 📅'),
             N('didi', 'You washed one spoon.', 'You washed ONE spoon. 🥄', attack='RECEIPTS 🧾', score=[0, 30]),
             C(['📅 "No, I did!"', '📋 "Show me proof"', '🤝 "Let\'s split it"'], 1, hold=1.0),
             Y('Show me proof!', 'Show me PROOF! 📋'),
             N('didi', "Here's the video.", "Here's the video. 📱", attack='VIDEO EVIDENCE 📹', arms=['down', 'hold'], prop='phone', score=[0, 60]),
             B('DIDI LEADS', '60 - 0 😰', hold=0.8),
             C(['📅 "No, I did!"', '📋 "Show me proof"', '🤝 "Let\'s split it"', '🍽️ Start washing. Slowly. Badly.'], 3, hold=1.8, secret=3, prompt='FINAL ROUND'),
             A('🍽️ *washes one plate for 3 minutes. drops a spoon.*', hold=1.4, plates=1, set={'you': {'arms': ['scrub', 'scrub'], 'prop': 'plate', 'mood': 'confident'}}),
             N('mum', 'Leave it! Didi will do it!', 'Leave it! Didi will do it! 😤', score=[100, 60], set={'didi': {'mood': 'shock', 'arms': ['down', 'down'], 'prop': None}, 'you': {'arms': ['down', 'down'], 'prop': None}}),
             WIN('Flawless victory!', 'STRATEGIC INCOMPETENCE 🧠', title='FLAWLESS VICTORY!'),
             SH("SEND THIS TO YOUR SIBLING. IT'S THEIR TURN. 👇")],
      meta=('Level 18: whose turn for the dishes? 🍽️🎮', 'Didi had the video. You had a strategy 🧠', ['pov', 'siblings', 'dishes', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'Whose turn is it in YOUR house? 👇')),

 dict(id='tb2d-013-tupperware', level=19, mode='HEIST', quest="GET MUM'S TUPPERWARE BACK", hook='OPERATION: TUPPERWARE 🥡', next="BUY VEGETABLES EXACTLY AS MUM SAID",
      room='corridor', meter={'label': 'SUSPICION', 'start': 0.2},
      cast=[cast('you', 'player', 172, mood='confident', title="MUM'S SECRET AGENT"),
            cast('neighbour', 'boss', 548, mood='happy', title='HAS 47 OF YOUR BOXES')],
      lines=[Q("Heist mode! Get Mum's Tupperware back from the neighbour."),
             PLAN(['Ring the bell 🔔', 'Ask politely 🙏', 'Grab the box 🥡', 'Escape before halwa 🏃'], title='OPERATION TUPPERWARE 📋', hold=2.1),
             C(['🔔 Ring and ask politely', '🕵️ Sneak in', '📞 Call her'], 0, hold=1.1, prompt='STEP 1 · COMMENT YOURS 👇'),
             Y('Aunty, Mum wants her box back.', 'Aunty, Mum wants her box back. 🥡'),
             N('neighbour', 'Which box? I have many boxes.', 'Which box? I have MANY boxes. 🙂', attack='PLAYING DUMB', mood='smug', meter=0.6),
             F("SHE HAS 47 OF MUM'S BOXES"), RS(),
             C(['🔔 Ring and ask politely', '🕵️ Sneak in', '📞 Call her'], 1, hold=1.0),
             A('🕵️ *tiptoes past her door*', hold=1.0, set={'you': {'x': 330, 'arms': ['sneak', 'sneak'], 'mood': 'nervous'}}),
             N('neighbour', 'Beta! Come in! Have some halwa!', 'Beta! Come in! Have some halwa! 🍮', attack='HOSPITALITY TRAP 🍮', mood='joy', meter=0.9),
             F('TRAPPED FOR 2 HOURS 🍮'), RS(),
             C(['🔔 Ring and ask politely', '🕵️ Sneak in', '📞 Call her', '🍮 Bring her a box of halwa first'], 3, hold=1.8, secret=3, prompt='LAST LIFE ❤️'),
             Y('Aunty, Mum sent you halwa.', 'Aunty, Mum sent you halwa! 🍮', mood='happy', arms=['down', 'offer'], prop='tupper'),
             N('neighbour', 'So sweet! Here, take your box back.', 'So sweet! 😍 Here, take your box back!', mood='joy', arms=['offer', 'down'], prop='tupper', meter=0.0),
             WIN('Mission complete!', 'BOX RETRIEVED 🥡', title='MISSION COMPLETE!'),
             B('NEW QUEST UNLOCKED', 'SHE FILLED IT WITH LADDOOS. RETURN IT FULL. 🔁', say='New quest unlocked. Return it full.', y=720),
             SH('SEND THIS TO THE MUM WHO NEVER GETS HER BOXES BACK 👇')],
      meta=('Level 19: get Mum\'s Tupperware back 🥡🎮', 'Mission complete. Or is it? 🔁', ['pov', 'neighbour', 'tupperware', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'How many boxes does YOUR neighbour have? 👇')),

 dict(id='tb2d-014-sabzi', level=20, mode='COLLECTION QUEST', quest="BUY EXACTLY WHAT'S ON MUM'S LIST", hook='NO MISTAKES ALLOWED 📝', next='GET YOUR CRICKET BALL BACK',
      room='market', slot={'type': 'counter', 'icon': '📝', 'label': 'LIST', 'total': 3},
      cast=[cast('you', 'player', 172, mood='confident', arms=['down', 'hold'], prop='veggies', title='HAS THE LIST'),
            cast('sabzi', 'boss', 548, mood='happy', title='KEEPS THE SOFT ONES FOR YOU'),
            cast('mum', 'extra', 548, hide=True, mood='angry', arms=['hip', 'hold'], prop='ladle', **full())],
      lines=[Q("Collection quest! Buy exactly what's on Mum's list."),
             PLAN(['Tomatoes (the GOOD ones) 🍅', 'Onions (NOT the small ones) 🧅', 'Free coriander 🌿'], title="MUM'S LIST 📝", hold=2.0),
             C(['🙋 "Give me good tomatoes"', '🍅 Pick them yourself', '💸 Pay first'], 0, hold=1.2, prompt='ITEM 1 · COMMENT YOURS 👇'),
             Y('Bhaiya, give me good tomatoes.', 'Bhaiya, give me GOOD tomatoes. 🍅'),
             N('sabzi', 'All are good!', 'All are good! 😊 *picks the soft ones*', attack='SOFT TOMATO TRAP 🍅', count=1),
             C(['🧅 "One kilo onions"', '🌿 "Free coriander?"', '💸 Pay and leave'], 0, hold=1.0, prompt='ITEM 2'),
             Y('And one kilo onions.', 'And one kilo onions. 🧅'),
             N('sabzi', 'Done!', 'Done! 🧅', count=2),
             C(['🧅 "One kilo onions"', '🌿 "Free coriander?"', '💸 Pay and leave', '😇 "Mum sent me"'], 3, hold=1.6, secret=3, prompt='ITEM 3: THE HARDEST ONE'),
             Y('Mum sent me.', 'Mum sent me. 😇', mood='smug'),
             N('sabzi', 'Oh! Free coriander for Aunty ji!', 'Oh! FREE coriander for Aunty ji! 🌿', mood='joy', count=3),
             B('QUEST COMPLETE?', hold=0.8, color='green'),
             N('mum', 'Why are these tomatoes so soft?', 'Why are these tomatoes so SOFT? 😤', room='kitchen', attack='TOMATO INSPECTION 🍅', set={'mum': {'hide': False}, 'sabzi': {'hide': True}, 'you': {'mood': 'shock'}}),
             LOSE('TOMATO INSPECTOR FAILED 🍅', why='MUM CHECKED EVERY TOMATO', set={'mum': {'mood': 'angry', 'fx': None}}),
             SH('SEND THIS TO THE ONE WHO ALWAYS BUYS THE WRONG VEGETABLES 👇')],
      meta=("Level 20: buy exactly what's on Mum's list 📝🎮", 'Free coriander unlocked. Tomatoes failed 🍅', ['pov', 'mum', 'vegetables', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'What does YOUR mum always check first? 👇')),

 dict(id='tb2d-015-cricket-ball', level=21, mode='BOSS FIGHT', quest='GET YOUR CRICKET BALL BACK', hook='HE HAS 47 BALLS 🏏', next='LEAVE HOME WITHOUT A JACKET',
      room='gate', meter={'label': 'ANGER', 'start': 0.4},
      cast=[cast('you', 'player', 172, mood='nervous', title='HIT A SIX. REGRETS IT.'),
            cast('uncle', 'boss', 548, mood='angry', arms=['down', 'hold'], prop='ball', title='KEEPS EVERY BALL SINCE 1998'),
            cast('bro', 'extra', 360, mood='nervous')],
      lines=[Q('Boss fight! Get your cricket ball back from Uncle.'),
             C(['🙏 "Sorry Uncle, ball please"', '🧗 Climb the wall', '🏃 Ring and run'], 0, hold=1.2, prompt='PICK ONE · COMMENT YOURS 👇'),
             Y('Sorry Uncle! Ball, please?', 'Sorry Uncle! Ball, please? 🙏', arms=['clasp', 'clasp']),
             N('uncle', 'This is the forty-seventh ball this year.', 'This is the 47th ball this year. 😤', attack='THE COLLECTION 🏏', arms=['down', 'wag'], meter=0.85),
             F('UNCLE KEEPS COUNT'), RS(),
             C(['🙏 "Sorry Uncle, ball please"', '🧗 Climb the wall', '🏃 Ring and run', '🚗 Offer to wash his car'], 3, hold=1.7, secret=3, prompt='LAST LIFE ❤️'),
             Y("Uncle, I'll wash your car.", "Uncle… I'll wash your car. 🚗", mood='happy'),
             N('uncle', 'And my scooter. And walk my dog. For one month.', 'And my scooter. And walk my dog. For ONE MONTH. 🐕', attack='COUNTER-OFFER 📜', mood='smug', meter=0.5),
             C(['✅ Accept the deal', '🧗 Climb the wall anyway'], -1, hold=1.8, prompt='WHAT SHOULD I DO? COMMENT A OR B 👇'),
             CLIFF('COMMENT A OR B 👇', 'What should I do? Comment A or B. Part two tomorrow.'),
             SH('SEND THIS TO YOUR CRICKET GANG 👇', hold=1.6)],
      meta=('Level 21: get your cricket ball back 🏏🎮', 'A or B? You decide. Part 2 tomorrow 👀', ['pov', 'cricket', 'neighbour', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'desi'], 'A or B? Comment and I\'ll make Part 2 👇')),

 dict(id='tb2d-016-jacket-escape', level=22, mode='ESCAPE ROOM', quest='LEAVE HOME WITHOUT A JACKET', hook='ESCAPE THE JACKET 🧥', next='PART 2: THE CRICKET BALL',
      room='doorway', slot={'type': 'counter', 'icon': '🚪', 'label': 'EXITS LEFT', 'total': 3, 'start': 3}, meter={'label': 'WORRY', 'start': 0.5},
      cast=[cast('you', 'player', 172, mood='confident', title='IT IS 25 DEGREES'),
            cast('mum', 'boss', 548, mood='neutral', arms=['down', 'hold'], prop='jacket', title='GUARDS THE DOOR')],
      lines=[Q('Escape room! Leave the house without a jacket.'),
             N('mum', 'Take a jacket!', 'Take a jacket! 🧥', attack='THE JACKET 🧥', arms=['offer', 'down'], meter=0.7),
             C(['🌡️ "It\'s 25 degrees!"', '🪟 Escape through the window', '🏃 Run for the door'], 0, hold=1.2, prompt='EXIT 1 · COMMENT YOURS 👇'),
             Y("Mum, it's twenty-five degrees!", "Mum, it's 25 DEGREES! 🌡️", arms=['shrug', 'shrug']),
             N('mum', 'It will get cold at night.', 'It will get cold at NIGHT. 🌙', attack='WEATHER FORECAST 🌙', meter=0.9, count=2),
             F('SHE HAS A WEATHER APP'), RS(),
             C(['🌡️ "It\'s 25 degrees!"', '🪟 Escape through the window', '🏃 Run for the door'], 1, hold=1.0, prompt='EXIT 2'),
             A('🪟 *climbs out of the window*', hold=1.0, set={'you': {'x': 110, 'arms': ['up', 'up'], 'mood': 'nervous'}}, count=1),
             N('mum', 'Jacket.', 'Jacket. 🧥', attack='ALREADY OUTSIDE', set={'mum': {'x': 300}}, mood='smug', meter=1.0),
             F('SHE WAS ALREADY THERE'), RS(),
             C(['🌡️ "It\'s 25 degrees!"', '🪟 Escape through the window', '🏃 Run for the door', '🧥 Wear it. Remove it at the corner.'], 3, hold=1.8, secret=3, prompt='LAST EXIT'),
             A('🧥 *wears it… for 4 seconds*', hold=1.3, count=0, meter=0.1, set={'you': {'prop': 'jacket', 'arms': ['down', 'hold'], 'mood': 'smug'}, 'mum': {'mood': 'happy', 'arms': ['down', 'down'], 'prop': None}}),
             WIN('Escaped!', 'JACKET WORN: 4 SECONDS', title='ESCAPED!'),
             B('📞 MUM IS CALLING…', '"IS THE JACKET ON?"', hold=1.2, y=720, color='blue'),
             SH("SEND THIS TO SOMEONE WHOSE MUM ALWAYS SAYS 'TAKE A JACKET' 👇")],
      meta=('Level 22: leave home without a jacket 🧥🎮', 'Three exits. One very smart mum 🧥', ['pov', 'mum', 'jacket', 'funny', 'lifeisagame', 'thoughtbubble', 'animation', 'relatable'], 'Does YOUR mum do this? 👇')),
]


# What actually gets posted (title, caption, hashtags, first comment). Owner, 21 Nov 2026: no template feel, no AI fingerprint.
# Short, specific, mostly lowercase captions; no "send this to..." formula (the reel already shows its share line); few emojis.
TAGS = ['animation', 'comedy', 'shorts']
COPY = {
 'tb2d-002-sneak-home': ('Level 8: sneak home after 11 🌙', "dad was 'just watching tv' at 11:47 pm", ['funny', 'dad', 'relatable', 'desi', 'curfew'] + TAGS, 'what time is your curfew'),
 'tb2d-003-sixty-one': ('Level 9: tell dad you got 61%', "sharma ji's son comes in clutch for once", ['funny', 'exams', 'relatable', 'desi', 'sharmajikabeta'] + TAGS, 'what did you get in 10th, be honest'),
 'tb2d-004-wedding-aunty': ('Level 10: the wedding aunty', 'she will ask. every single wedding.', ['funny', 'wedding', 'relatable', 'desi', 'aunty'] + TAGS, 'what do you actually say when she asks'),
 'tb2d-005-friday-off': ('Level 11: get friday off', 'my grandmother has been sick 4 times this year', ['funny', 'office', 'relatable', 'corporate', 'weekend'] + TAGS, "best excuse you've ever used for leave"),
 'tb2d-006-auto-meter': ('Level 12: make the auto go by meter', 'won the bargain. lost 3 hours.', ['funny', 'auto', 'relatable', 'desi', 'bargain'] + TAGS, 'how much was your last auto ride'),
 'tb2d-007-last-samosa': ('Level 13: the last samosa', "mum said it's for the guests (she did not)", ['funny', 'siblings', 'relatable', 'desi', 'samosa'] + TAGS, 'who gets the last one in your house'),
 'tb2d-008-barber-trim': ('Level 14: "just a little trim"', 'the second he said "say no more" I knew', ['funny', 'haircut', 'relatable', 'barber', 'desi'] + TAGS, "worst haircut you've ever had"),
 'tb2d-009-return-shirt': ('Level 15: return a shirt with no bill', 'mum walked in and the rules stopped existing', ['funny', 'mum', 'relatable', 'desi', 'shopping'] + TAGS, 'has your mum ever done this'),
 'tb2d-010-ptm': ('Level 16: parent-teacher meeting', 'two bosses. one box of laddoos.', ['funny', 'school', 'relatable', 'desi', 'ptm'] + TAGS, 'what did your teachers always say about you'),
 'tb2d-011-crush-movie': ('Level 17: ask your crush out', 'affection was at 75% too', ['funny', 'crush', 'relatable', 'friendzone', 'college'] + TAGS, 'has this happened to you or is it just me'),
 'tb2d-012-dishes-debate': ('Level 18: whose turn for the dishes', 'doing it badly on purpose is a skill', ['funny', 'siblings', 'relatable', 'desi', 'dishes'] + TAGS, 'whose turn is it in your house today'),
 'tb2d-013-tupperware': ("Level 19: get mum's tupperware back", 'it came back full so now I have to return it again', ['funny', 'neighbours', 'relatable', 'desi', 'tupperware'] + TAGS, 'how many of your boxes does your neighbour have'),
 'tb2d-014-sabzi': ("Level 20: mum's vegetable list", 'free dhaniya unlocked. tomatoes failed.', ['funny', 'mum', 'relatable', 'desi', 'sabzi'] + TAGS, 'what does your mum check first'),
 'tb2d-015-cricket-ball': ('Level 21: get the cricket ball back', 'part 2 depends on you. A or B?', ['funny', 'cricket', 'relatable', 'desi', 'neighbours'] + TAGS, 'A or B? whichever gets more comments is part 2'),
 'tb2d-016-jacket-escape': ('Level 22: leave home without a jacket', 'wore it for 4 seconds. counts.', ['funny', 'mum', 'relatable', 'desi', 'winter'] + TAGS, 'does your mum still say this'),
}


def write(r):
    d = os.path.join(REELS, r['id']); os.makedirs(d, exist_ok=True)
    who = {l['who'] for l in r['lines'] if l.get('who') and l['who'] != 'host'}
    vcast = {'host': V['narr']}
    for w in who:
        vcast[w] = V[LOOK[w][1]]
    json.dump({'provider': 'cartesia', 'model_id': 'sonic-3.6-2026-08-27', 'speed': 1.15, 'cast': vcast}, open(os.path.join(d, 'voice.json'), 'w'), indent=1)
    json.dump({'lines': r['lines']}, open(os.path.join(d, 'script.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    spec = {k: r[k] for k in ('room', 'level', 'mode', 'quest', 'hook', 'next', 'meter', 'hp', 'slot', 'goal', 'dark') if k in r}
    boss = next(c['id'] for c in r['cast'] if c['role'] == 'boss')
    spec.update(boss=boss, cast=r['cast'])
    open(os.path.join(d, 'reel.js'), 'w', encoding='utf-8').write(f"// {r['id']}: Life is a game, level {r['level']} ({r['mode']}): {r['quest']}. Generated by tools/tb2d_gen/batch1.py.\nTB2D({json.dumps(spec, ensure_ascii=False, indent=1)});\n")
    title, cap, tags, comment = COPY.get(r['id'], r['meta'])  # COPY: the posted words, written to read like a person, not a template
    json.dump({'title': title, 'caption': cap, 'hashtags': tags, 'first_comment': comment, 'format': 'tb2d',
               'look': 'doodle', 'cover_t': 1.0, 'sources': ['Original story (Thought Bubble: Life is a game).']},
              open(os.path.join(d, 'meta.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print('wrote', r['id'])


if __name__ == '__main__':
    pick = set(sys.argv[1:])
    for r in REELS_DEF:
        if not pick or r['id'] in pick:
            write(r)
