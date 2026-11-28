#!/usr/bin/env python3
"""Thought Bubble 2D, batch 2 (ids tb2d-017..020 = levels 23-26, week to 5 Dec 2026). Same cast and helpers as batch1.py.

python tools/tb2d_gen/batch2.py [id ...]     then: python tools/tb2d_make.py <id> --sheet  /  python tools/tb2d_make.py <id>
The first spoken line of each is the hook from out/week_topics_5dec.md.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, 'batch1.py'), encoding='utf-8').read()
exec(SRC.split('REELS_DEF = [')[0])  # imports, cast, voices, line helpers
NAMES['uncle'] = 'SHARMA UNCLE'
exec('def write(r):' + SRC.split('def write(r):')[1].split("if __name__ == '__main__':")[0].replace('batch1.py', 'batch2.py'))

C17 = ['🤐 "Enough to survive"', '🔢 Tell the truth', '🏃 "Mum is calling me"']
C18 = ['⏳ Wait quietly', '👉 "Mum, can we go?"', '🛵 Start the scooter']
C19 = ['🔢 Guess 12345678', '👀 Peek at her router', '🙏 Just ask']
C20 = ['📶 "The website crashed"', '😭 Cry first', '📄 Show it quickly']
PICK = 'PICK ONE · COMMENT YOURS 👇'
TAGS = ['animation', 'comedy', 'shorts']

REELS_DEF = [
 dict(id='tb2d-017-salary-boss', level=23, mode='BOSS FIGHT', quest='DODGE THE SALARY QUESTION', hook="FINAL BOSS UNLOCKED:\n'BETA, SALARY KITNI HAI?'", next="SURVIVE MUM'S 'ONE MINUTE'",
      room='living', meter={'label': 'CURIOSITY', 'start': 0.5},
      cast=[cast('you', 'player', 172, mood='nervous', title='FIRST JOB, FIRST WEEK'),
            cast('uncle', 'boss', 548, mood='happy', arms=['down', 'hold'], prop='cup', title="KNOWS EVERYONE'S SALARY"),
            cast('mum', 'extra', 360, mood='happy')],
      lines=[Q("Final boss unlocked: Beta, salary kitni hai?"),
             N('uncle', 'So beta. Salary kitni hai?', 'So beta… SALARY KITNI HAI? 💰', attack='THE QUESTION 💰', mood='smug', meter=0.65),
             C(C17, 0, hold=1.2, prompt=PICK),
             Y('Enough to survive, uncle.', 'Enough to survive, uncle. 🤐', mood='happy'),
             N('uncle', 'In hand, or C T C?', 'In hand… or CTC? 🧾', attack='THE FOLLOW-UP 🧾', mood='suspicious', meter=0.85),
             F('HE KNOWS WHAT CTC MEANS'), RS(),
             C(C17, 1, hold=1.0),
             Y('Forty thousand, uncle.', 'Forty thousand, uncle. 🔢', mood='nervous'),
             N('uncle', 'Only? My son gets that as a bonus!', 'ONLY? My son gets that as a BONUS! 🥇', attack='SON COMBO 🥇', mood='joy', meter=1.0),
             F("SHARMA JI'S SON. AGAIN."), RS(),
             C(C17 + ['🔄 "Uncle, how much is your pension?"'], 3, hold=1.9, secret=3, prompt='LAST LIFE ❤️'),
             Y('Uncle, how much is your pension?', 'Uncle… how much is YOUR pension? 🔄', mood='smug', arms=['down', 'point'], set={'uncle': {'mood': 'shock'}}),
             N('uncle', 'Arre! I left the milk on the gas!', 'Arre! I left the MILK on the gas! 🏃', mood='shock', meter=0.0, set={'uncle': {'x': 600}}),
             WIN('Boss defeated!', 'UNO REVERSE 🔄', title='BOSS DEFEATED!'),
             B('BOSS RETURNS', 'WITH A RISHTA 💍', say='Boss returns. With a rishta.', y=720),
             SH('SEND THIS TO THE FRIEND WHO JUST GOT A JOB 👇')],
      meta=('Level 23: salary kitni hai? 💰🎮', 'Only one counter works 🔄', [], '')),

 dict(id='tb2d-018-ek-minute', level=24, mode='TIME TRIAL', quest="OUTLAST MUM'S 'ONE MINUTE'", hook="MUMMY SAID 'BAS EK MINUTE'.\nTIMER: 3 HOURS ⏱", next="GET THE NEIGHBOUR'S WIFI",
      room='market', slot={'type': 'counter', 'icon': '⏱', 'label': 'HOURS', 'total': 3},
      cast=[cast('you', 'player', 150, mood='confident', title='LEFT THE SCOOTER ON'),
            cast('mum', 'boss', 548, mood='happy', title="'BAS EK MINUTE'"),
            cast('aunty', 'extra', 360, mood='happy'),
            cast('dad', 'extra', 345, hide=True, mood='angry', arms=['down', 'point'], **full())],
      lines=[Q("Mummy said, bas ek minute. Timer: three hours."),
             N('mum', 'Bas ek minute, beta!', 'Bas ek minute, beta! ☝️', attack='ONE MINUTE ☝️', arms=['down', 'wag']),
             C(C18, 0, hold=1.1, prompt=PICK),
             A('⏳ *1 hour later*', hold=1.1, count=1, set={'you': {'mood': 'bored', 'arms': ['cross', 'cross']}}),
             N('aunty', "And did you hear about Pinky's wedding?", "And did you HEAR about Pinky's wedding? 🗣️", attack='NEW TOPIC 🗣️', mood='joy'),
             F('NEW TOPIC UNLOCKED'), RS(),
             C(C18, 1, hold=1.0),
             Y('Mum, can we go?', 'Mum, can we GO? 👉', mood='sad'),
             N('mum', 'See how tall he is! Tell Aunty your marks.', 'See how TALL he is! Tell Aunty your marks. 📏', attack='YOU ARE THE TOPIC 📏', mood='joy', count=2),
             F('NOW YOU ARE THE TOPIC'), RS(),
             C(C18 + ['📱 Tell Dad she is buying gold'], 3, hold=1.9, secret=3, prompt='LAST LIFE ❤️'),
             Y('Papa, Mum is looking at gold.', 'Papa, Mum is looking at GOLD. 📱', mood='smug', prop='phone', arms=['down', 'hold']),
             N('dad', 'Stop everything! I am coming!', 'STOP EVERYTHING! I am coming! 😱', mood='shock', count=3, set={'dad': {'hide': False}, 'aunty': {'hide': True}, 'mum': {'mood': 'shock'}}),
             N('mum', 'Okay okay, chalo.', 'Okay okay… chalo. 🙄', mood='bored', set={'dad': {'hide': True}}),
             WIN('Time trial complete!', 'MUM IS WALKING 🏁', title='FINALLY!'),
             B('AT THE CORNER…', '"RUKO!" ⏱', say='At the corner. Bas ek minute.', y=720),
             SH("SEND THIS TO THE MUM WHOSE 'ONE MINUTE' IS A MOVIE 👇")],
      meta=('Level 24: bas ek minute ⏱🎮', 'It was not one minute', [], '')),

 dict(id='tb2d-019-wifi-stealth', level=25, mode='STEALTH MISSION', quest="GET SHARMA AUNTY'S WIFI PASSWORD", hook="MISSION: GET THE WIFI PASSWORD\nWITHOUT THEM KNOWING 📶", next='SURVIVE RESULT DAY',
      room='corridor', dark=True, meter={'label': 'DETECTION 👁️', 'start': 0.15},
      cast=[cast('you', 'player', 150, mood='nervous', arms=['down', 'hold'], prop='phone', title='DATA OVER AT 9 AM'),
            cast('neighbour', 'boss', 560, mood='suspicious', title='HAS 200 MBPS'),
            cast('bro', 'extra', 360, mood='nervous')],
      lines=[Q("Mission: get the neighbour's wifi password, without them knowing."),
             C(C19, 0, hold=1.2, prompt=PICK),
             A('⌨️ *types 12345678*', hold=1.0, meter=0.5, set={'you': {'mood': 'confident'}}),
             N('neighbour', "Who is Bunty's phone, and why is it trying my wifi?", "Who is 'BUNTY'S PHONE'? 👁️", attack='DEVICE ALERT 📱', mood='angry', arms=['point', 'hip'], meter=1.0),
             F("YOUR PHONE IS NAMED 'BUNTY'"), RS(),
             C(C19, 1, hold=1.0),
             A('👀 *peeks through her window*', hold=1.0, meter=0.7, set={'you': {'x': 280, 'arms': ['sneak', 'sneak']}}),
             N('neighbour', 'Beta, I can see you on the doorbell camera.', 'I can SEE you on the doorbell camera. 📹', attack='DOORBELL CAM 📹', mood='smug', meter=1.0),
             F('CAUGHT IN FULL HD'), RS(),
             C(C19 + ['🍮 Return her box and wait'], 3, hold=1.8, secret=3, prompt='LAST LIFE ❤️'),
             Y('Aunty, your box. I will wait.', 'Aunty, your box. I will wait. 🍮', mood='happy', arms=['down', 'offer'], prop='tupper'),
             N('neighbour', 'Pinky! The password is still, padhai karo, one two three!', "PINKY! Password is still 'padhaikaro123'! 📢", mood='angry', meter=0.2),
             WIN('Mission complete!', 'PASSWORD ACQUIRED 📶', title='MISSION COMPLETE!'),
             B('NEW WIFI NAME:', 'BUNTY PAY ₹200 💸', say='New wifi name: Bunty, pay two hundred rupees.', y=720, color='blue'),
             SH("SEND THIS TO WHOEVER USES THE NEIGHBOUR'S WIFI 👇")],
      meta=("Level 25: the neighbour's wifi 📶🎮", 'She knows. She always knew.', [], '')),

 dict(id='tb2d-020-result-day', level=26, mode='SURVIVAL', quest='STAY ALIVE TILL DINNER', hook="RESULT DAY. PAPA'S MOOD BAR\nIS ALREADY IN THE RED 🔴",
      room='living', meter={'label': 'MOOD 😡', 'start': 0.84},
      cast=[cast('you', 'player', 150, mood='nervous', arms=['down', 'hold'], prop='report', title='KNOWS THE MARKS'),
            cast('dad', 'boss', 548, mood='angry', arms=['cross', 'cross'], title='REFRESHING SINCE 6 AM'),
            cast('mum', 'extra', 360, mood='nervous')],
      lines=[Q("Result day. Papa's mood bar is already in the red."),
             N('dad', 'Result. Show me.', 'RESULT. Show me. 📄', attack='THE DEMAND 📄', meter=0.9),
             C(C20, 0, hold=1.2, prompt=PICK),
             Y('Papa, the website crashed.', 'Papa, the website crashed. 📶', set={'you': {'arms': ['shrug', 'shrug'], 'prop': None}}),
             N('dad', 'I already checked. Two times.', 'I already checked. TWO times. 😐', attack='FAST WIFI 📶', mood='smug', meter=1.0),
             F('DAD REFRESHED FIRST'), RS(),
             C(C20, 1, hold=1.0),
             A('😭 *cries before saying anything*', hold=1.0, set={'you': {'mood': 'sad', 'arms': ['face', 'face'], 'prop': None}}),
             N('dad', 'Good. Now cry with the marks.', 'Good. Now cry WITH the marks. 📉', attack='NO MERCY 📉', meter=1.0),
             F('TEARS: NOT EFFECTIVE'), RS(),
             C(C20 + ["📜 Show DAD'S old result"], 3, hold=1.9, secret=3, prompt='LAST LIFE ❤️'),
             Y('Papa, I found your tenth result.', 'Papa… I found YOUR 10th result. 📜', mood='smug', prop='book', arms=['down', 'offer'], set={'dad': {'mood': 'shock'}}),
             N('dad', 'Where did you get that?', 'WHERE did you get that? 😰', mood='shock', arms=['shrug', 'shrug'], meter=0.35),
             N('mum', 'Forty two percent! With grace marks!', '42%! With GRACE MARKS! 😂', mood='joy', meter=0.0),
             WIN('You survived result day!', 'ANCIENT WEAPON: 42% 📜', title='SURVIVED!'),
             B('DAD HAS A NEW QUEST', 'WHO LEAKED IT? 👀', say='Dad has a new quest. Who gave you that file?', y=720),
             SH('SEND THIS TO SOMEONE WHO SURVIVED RESULT DAY 👇')],
      meta=('Level 26: result day 📄🎮', 'Every dad has a weak point 📜', [], '')),
]

# What actually gets posted (title, caption, hashtags, first comment), same voice as batch1's COPY.
COPY = {
 'tb2d-017-salary-boss': ('Level 23: salary kitni hai?', 'the CTC follow-up was personal', ['funny', 'salary', 'relatable', 'desi', 'sharmauncle'] + TAGS, 'what do you say when relatives ask'),
 'tb2d-018-ek-minute': ("Level 24: mum's one minute", 'one minute is a unit nobody has measured', ['funny', 'mum', 'relatable', 'desi', 'basekminute'] + TAGS, "longest 'bas ek minute' you survived?"),
 'tb2d-019-wifi-stealth': ("Level 25: the neighbour's wifi password", 'got the password. lost my dignity.', ['funny', 'wifi', 'relatable', 'desi', 'neighbours'] + TAGS, 'be honest, whose wifi are you on'),
 'tb2d-020-result-day': ('Level 26: result day', 'found the one file he never wanted found', ['funny', 'results', 'relatable', 'desi', 'dad'] + TAGS, 'what did your dad get in 10th'),
}

if __name__ == '__main__':
    pick = set(sys.argv[1:])
    for r in REELS_DEF:
        if not pick or r['id'] in pick:
            write(r)
