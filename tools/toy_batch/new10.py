#!/usr/bin/env python3
"""Toy channel: 10 replacement reels in the formats that get the most views (owner said yes, 15 Nov 2026).
3 "Let's fix that" chains (reel.js from the 131-missed-bus-3d engine), 2 heaven/hell comedies (story.js makeComedy, like
13-hitler-hell-queue and 21-zeus-wifi-down), 3 true stories with a twist + 2 emotional Indian true stories (cinestory3d,
like the Jensen reels). python3 tools/toy_batch/new10.py"""
import json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
REELS = os.path.join(ROOT, 'toyreels', 'reels')
OUT = []

def write(id, files):
    d = os.path.join(REELS, id); os.makedirs(d, exist_ok=True)
    for name, content in files.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(content if isinstance(content, str) else json.dumps(content, indent=1, ensure_ascii=False))
    OUT.append(id); print(id)

# ---------------------------------------------------------------- 1-3: "Let's fix that" chains
ENGINE = open(os.path.join(REELS, '131-missed-bus-3d', 'reel.js'), encoding='utf-8').read()
HEAD, REST = ENGINE.split('const SPEC = ', 1)
REST = REST.split(', N = 6;', 1)[1]
REST = REST.replace('shops: [["CAFE", "#9fd0a0", "#2f8f4a"], ["BAKERY", "#f0c870", "#d0643a"], ["GROCERY", "#f0a8a0", "#c8423a"]]', 'shops: SHOPS')

def B(w, h, d, col, x, y, z): return ['b', w, h, d, col, x, y, z]
def C(r, h, col, x, y, z, rx=0, rz=0): return ['c', r, h, col, x, y, z, rx, rz]
def Sp(r, col, x, y, z): return ['s', r, col, x, y, z]
TOAST = lambda y=0.9, x=0: [B(0.9, 0.14, 0.9, '#d9a24a', x, y, 0), B(0.8, 0.04, 0.8, '#ffe066', x, y + 0.09, 0)]
TABLE = lambda h=0.9: [B(1.6, 0.1, 1.0, '#8a5a30', 0, h, 0)] + [C(0.06, h, '#6a4420', sx * 0.7, h / 2, sz * 0.4) for sx in (-1, 1) for sz in (-1, 1)]
PERSON = lambda x, col: [C(0.28, 1.0, col, x, 0.5, 0), Sp(0.25, '#f2c9a0', x, 1.25, 0)]

def fixchain(id, title, caption, comment, hook2, steps, twist, close, spec, shops, cover):
    lines = [{'shot': 'hook', 'cap': hook2[0][0], 'say': hook2[0][1]}, {'shot': 'hook', 'cap': hook2[1][0], 'say': hook2[1][1]},
             {'shot': 'fix', 'cap': "LET'S *FIX THAT.", 'say': "Let's fix that."}]
    for i, (a, b) in enumerate(steps):
        lines += [{'shot': f'b{i + 1}', 'cap': a[0], 'say': a[1]}, {'shot': f'b{i + 1}', 'cap': b[0], 'say': b[1]}]
    lines += [{'shot': 'twist', 'cap': twist[0], 'say': twist[1]}, {'shot': 'close', 'cap': close[0], 'say': close[1]}]
    js = HEAD.replace('131-missed-bus-3d', id) + 'const SHOPS = ' + json.dumps(shops) + ';\n  const SPEC = ' + json.dumps(spec) + ', N = 6;' + REST
    write(id, {'reel.js': js, 'script.json': {'lines': lines},
               'meta.json': {'title': title, 'caption': caption, 'hashtags': ['lifehack', 'funny', 'toys', 'stepbystep', '3danimation', 'relatable', 'comedy'],
                             'first_comment': comment, 'cover_t': cover, 'potential': 8, 'format': 'fix-chain-3d'}})

fixchain('223-fix-butter-toast', 'How To Stop Your Toast Landing Butter Side Down 🍞', "Why does your toast always land butter side down? Let's fix that 🔧\nWait for the last step 💀\nWhich fix would you try? 👇",
 'Which step made it worse? 👇',
 [('WHY DOES YOUR TOAST|ALWAYS LAND *BUTTER', 'Why does your toast always land butter'), ('*SIDE DOWN?', 'side down?')],
 [(('SO BUTTER *BOTH SIDES.', 'So butter both sides.'), ("NOW YOU *CAN'T HOLD IT.", "Now you can't even hold it.")),
  (('SO *GLUE IT|TO THE PLATE.', 'So glue it to the plate.'), ('THE *PLATE BREAKS.', 'The plate breaks instead.')),
  (('SO GIVE IT A|TINY *PARACHUTE.', 'So give it a tiny parachute.'), ('IT FLOATS *UNDER|THE FRIDGE.', 'It floats under the fridge.')),
  (('SO EAT OVER A|*TRAMPOLINE.', 'So eat over a trampoline.'), ('IT BOUNCES INTO|YOUR *FACE.', 'It bounces into your face.')),
  (('SO BUILD A|*TALLER TABLE.', 'So build a taller table.'), ('NOW IT DOES A|*FULL FLIP.', 'Now it does a full flip.')),
  (('SO EAT IT|ON THE *FLOOR.', 'So eat it on the floor.'), ('YOUR *MUM WALKS IN.', 'Your mum walks in.'))],
 ('FINALLY. *BUTTER|SIDE UP!', 'Finally. Butter side up!'), ('THE *DOG GOT IT.', 'The dog got it.'),
 {'shirt': '#d8423a', 'hook': TABLE() + [B(0.9, 0.14, 0.9, '#d9a24a', 0.4, 0.07, 0.5), B(0.8, 0.04, 0.8, '#ffe066', 0.4, 0.02, 0.5)], 'hookT': 'SPLAT!', 'hookCol': '#d8423a',
  'steps': [{'parts': TOAST(1.0) + [B(0.8, 0.04, 0.8, '#ffe066', 0, 0.9, 0)], 'fix': 'BUTTER x2', 'prob': 'SLIPPERY', 'tilt': 0.3},
            {'parts': [C(0.65, 0.06, '#f4f4f4', 0, 0.9, 0)] + TOAST(1.0), 'fix': 'GLUE', 'prob': 'PLATE SMASH', 'tilt': 0.5},
            {'parts': TOAST(0.8) + [Sp(0.7, '#ff8a2a', 0, 2.2, 0), B(0.03, 1.2, 0.03, '#9aa0aa', -0.3, 1.5, 0), B(0.03, 1.2, 0.03, '#9aa0aa', 0.3, 1.5, 0)], 'fix': 'PARACHUTE', 'prob': 'UNDER FRIDGE', 'tilt': 0.4},
            {'parts': [C(0.95, 0.08, '#25252b', 0, 0.45, 0)] + [C(0.05, 0.45, '#9aa0aa', sx * 0.7, 0.22, sz * 0.7) for sx in (-1, 1) for sz in (-1, 1)] + TOAST(1.4), 'fix': 'TRAMPOLINE', 'prob': 'FACE HIT', 'tilt': 0.6},
            {'parts': [B(1.4, 0.1, 0.9, '#8a5a30', 0, 2.8, 0)] + [C(0.06, 2.8, '#6a4420', sx * 0.6, 1.4, sz * 0.35) for sx in (-1, 1) for sz in (-1, 1)] + TOAST(2.95), 'fix': 'TALL TABLE', 'prob': 'FULL FLIP', 'tilt': 0.8},
            {'parts': [B(1.6, 0.04, 1.1, '#d8423a', 0, 0.03, 0), B(1.6, 0.045, 0.2, '#f4f4f4', 0, 0.035, 0)] + TOAST(0.15), 'fix': 'FLOOR PICNIC', 'prob': 'MUM!', 'tilt': 0.2}],
  'tagClose': 'DOG ATE IT'},
 [['CAFE', '#9fd0a0', '#2f8f4a'], ['BAKERY', '#f0c870', '#d0643a'], ['DINER', '#f0a8a0', '#c8423a']], 21.0)

fixchain('224-fix-slow-queue', 'How To Never Be In The Slow Queue Again 🛒', "Why is the other queue always faster? Let's fix that 🔧\nWait for the last step 💀\nWhich queue are you in right now? 👇",
 'Which fix would you try? 👇',
 [('WHY IS THE *OTHER QUEUE', 'Why is the other queue'), ('ALWAYS *FASTER?', 'always faster?')],
 [(('SO *SWITCH QUEUES.', 'So switch queues.'), ('NOW *THAT ONE STOPS.', 'Now that one stops.')),
  (('SO BRING A FRIEND|FOR THE *OTHER ONE.', 'So bring a friend for the other one.'), ('THEY GET SERVED|AND *GO HOME.', 'They get served and go home.')),
  (('SO *CAMP IN LINE|OVERNIGHT.', 'So camp in line overnight.'), ('THEY OPEN A COUNTER|*BEHIND YOU.', 'They open a new counter behind you.')),
  (('SO WEAR A *DISGUISE|AND CUT IN.', 'So wear a disguise and cut in.'), ('THE GUARD KNOWS|YOUR *SHOES.', 'The guard knows your shoes.')),
  (('SO ORDER *ONLINE.', 'So order online.'), ('DELIVERY IN *9 DAYS.', 'Delivery in nine days.')),
  (('SO OPEN YOUR|*OWN SHOP.', 'So open your own shop.'), ('NOW YOU *ARE|THE QUEUE.', 'Now you are the queue.'))],
 ('FINALLY. *NO QUEUE!', 'Finally. No queue!'), ('*NOBODY COMES.', 'Because nobody comes to your shop.'),
 {'shirt': '#3a78d8', 'hook': PERSON(-0.6, '#d8423a') + PERSON(0.0, '#4fa84a') + PERSON(0.6, '#e8a020') + [B(1.2, 1.0, 0.8, '#9aa0aa', 1.4, 0.5, 0)], 'hookT': 'STUCK', 'hookCol': '#d8423a',
  'steps': [{'parts': [C(0.05, 2.0, '#9aa0aa', 0, 1.0, 0), B(0.9, 0.5, 0.05, '#3f7fe0', 0, 2.0, 0)], 'fix': 'QUEUE 2', 'prob': 'STOPPED', 'tilt': 0.2},
            {'parts': PERSON(0, '#c87ad8'), 'fix': 'FRIEND', 'prob': 'GONE HOME', 'tilt': 0.3},
            {'parts': [B(1.6, 1.0, 1.3, '#8a5ac8', 0, 0.5, 0), B(1.6, 0.05, 0.05, '#d8c8f8', 0, 1.2, 0.65)], 'fix': 'TENT', 'prob': 'NEW COUNTER', 'tilt': 0.3},
            {'parts': PERSON(0, '#25252b') + [B(0.5, 0.15, 0.5, '#25252b', 0, 1.5, 0), B(0.3, 0.05, 0.1, '#3a2a1a', 0, 1.2, 0.25)], 'fix': 'DISGUISE', 'prob': 'CAUGHT', 'tilt': 0.6},
            {'parts': [B(0.6, 1.1, 0.08, '#25252b', 0, 1.0, 0), B(0.5, 0.9, 0.09, '#7ab8ff', 0, 1.0, 0)], 'fix': 'ONLINE', 'prob': '9 DAYS', 'tilt': 0.2},
            {'parts': [B(2.0, 1.6, 1.2, '#f0c870', 0, 0.8, 0), B(2.2, 0.15, 1.4, '#d8423a', 0, 1.7, 0.2)], 'fix': 'OWN SHOP', 'prob': 'YOU ARE QUEUE', 'tilt': 0.1}],
  'tagClose': '0 CUSTOMERS'},
 [['SUPERMARKET', '#9fd0a0', '#2f8f4a'], ['BANK', '#c8d8f0', '#3a5aa0'], ['POST OFFICE', '#f0a8a0', '#c8423a']], 21.0)

fixchain('225-fix-charger-cable', 'How To Stop Your Charger Breaking At The Neck 🔌', "Why does your charger cable always break at the neck? Let's fix that 🔧\nWait for the last step 💀\nHow many chargers have you killed? 👇",
 'Be honest. How many chargers this year? 👇',
 [('WHY DOES YOUR CHARGER|ALWAYS *BREAK', 'Why does your charger always break'), ('AT THE *NECK?', 'right at the neck?')],
 [(('SO *STOP BENDING IT.', 'So stop bending it.'), ("NOW IT *WON'T REACH|YOUR BED.", "Now it won't reach your bed.")),
  (('SO *TAPE IT UP.', 'So tape it up.'), ("NOW IT'S A|*STICKY MESS.", "Now it's a sticky mess.")),
  (('SO WRAP IT IN A|*SPRING.', 'So wrap it in a spring.'), ('THE SPRING *SHOOTS OFF.', 'The spring shoots off.')),
  (('SO BUY A|*10 METRE CABLE.', 'So buy a ten metre cable.'), ('YOU *TRIP. THE PHONE|FLIES.', 'You trip. The phone flies.')),
  (('SO GO *WIRELESS.', 'So go wireless.'), ('IT SLIDES OFF|*AT 3 AM.', 'It slides off the pad at three a.m.')),
  (('SO *NEVER UNPLUG IT.', 'So never unplug it.'), ("NOW YOU *LIVE|ON THE FLOOR.", 'Now you live on the floor.'))],
 ('FINALLY. *NO BREAKS!', 'Finally. It never breaks!'), ('THE *PLUG BROKE.', 'The plug broke instead.'),
 {'shirt': '#4fa84a', 'hook': [B(0.5, 0.6, 0.3, '#f4f4f4', 0, 1.2, 0), C(0.05, 1.2, '#f4f4f4', 0, 0.5, 0), B(0.4, 0.8, 0.06, '#25252b', 0.5, 0.4, 0.3)], 'hookT': 'SNAP!', 'hookCol': '#d8423a',
  'steps': [{'parts': [B(0.4, 0.5, 0.3, '#f4f4f4', 0, 1.2, 0), C(0.05, 0.8, '#f4f4f4', 0, 0.7, 0)], 'fix': 'NO BENDING', 'prob': 'TOO SHORT', 'tilt': 0.2},
            {'parts': [C(0.05, 1.2, '#f4f4f4', 0, 0.6, 0), C(0.12, 0.4, '#c8a050', 0, 1.0, 0)], 'fix': 'TAPE', 'prob': 'STICKY', 'tilt': 0.3},
            {'parts': [C(0.05, 1.2, '#f4f4f4', 0, 0.6, 0)] + [C(0.13, 0.04, '#9aa0aa', 0, 0.6 + i * 0.08, 0) for i in range(6)], 'fix': 'SPRING', 'prob': 'BOING!', 'tilt': 0.5},
            {'parts': [C(0.05, 0.08, '#f4f4f4', -1 + i * 0.25, 0.04, (i % 2) * 0.3, 0, 1.5708) for i in range(9)] + [B(0.4, 0.8, 0.06, '#25252b', 0.6, 1.4, 0)], 'fix': '10 METRES', 'prob': 'TRIP!', 'tilt': 0.7},
            {'parts': [C(0.45, 0.06, '#25252b', 0, 0.7, 0), B(0.4, 0.06, 0.8, '#25252b', 0.3, 0.76, 0)], 'fix': 'WIRELESS', 'prob': 'SLID OFF', 'tilt': 0.3},
            {'parts': [B(1.6, 0.3, 0.8, '#8a5ac8', 0, 0.15, 0), B(0.5, 0.2, 0.4, '#f4f4f4', 0.5, 0.4, 0)], 'fix': 'NEVER UNPLUG', 'prob': 'FLOOR LIFE', 'tilt': 0.2}],
  'tagClose': 'PLUG BROKE'},
 [['PHONE SHOP', '#c8d8f0', '#3a5aa0'], ['REPAIRS', '#f0c870', '#d0643a'], ['CAFE', '#9fd0a0', '#2f8f4a']], 21.0)

# ---------------------------------------------------------------- 4-5: heaven / hell comedies (makeComedy)
def comedy(id, title, caption, comment, beats, story, tags):
    write(id, {'story.js': story, 'script.json': [{'chapter': title.split(' 😈')[0], 'beats': [{'id': b, 'phrases': p} for b, p in beats]}],
               'meta.json': {'title': title, 'caption': caption, 'hashtags': tags, 'first_comment': comment, 'cover_t': 6.0, 'potential': 8, 'format': 'random-escalation'}})

comedy('226-hell-gym', "Hell Opened A Gym. Every Day Is Leg Day 😈🏋️", "🔥 Hell's gym: no rest days, no water breaks, no mercy.\nWhich machine would break you first? 👇",
 'Tag the friend who skips leg day 👇',
 [('hook', ['Hell opened a gym.', 'Membership: forever.']), ('signup', ['The sinners were thrilled.', 'Free membership. No contract.']),
  ('legs', ['Then they saw the timetable.', 'Monday: legs. Tuesday: legs.', 'Every day: legs.']),
  ('tread', ['The treadmill only goes uphill.', 'Both ways.']), ('mirror', ['And the mirrors show you', 'the version that skipped the gym.']),
  ('twist', ['By day three,', 'everyone was begging to go back to the fire.']), ('cta', ['Hell gym, or hell fire? Choose.'])],
 r"""  // ==================== The higher powers: hell's gym (owner-approved replacement, 15 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#6a1a1a',
    captions: { keys: { hell: 'r', gym: 'o', forever: 'r', thrilled: 'g', free: 'g', legs: 'r', uphill: 'o', mirrors: 'y', fire: 'r', begging: 'o' } },
    beats: ({ V }) => {
      const bar = (S, x, z, lift) => { S.box((p) => add(p, [x, 0.9 + lift, z]), 0.9, 0.03, 0.03, [80, 80, 90], { bevel: 0.3 }); for (const sx of [-0.45, 0.45]) S.box((p) => add(p, [x + sx, 0.9 + lift, z]), 0.05, 0.16, 0.16, [30, 30, 36], { bevel: 0.3 }); };
      const sinner = (x, z, rot, ex) => ['prisoner', x, z, rot, ex];
      return {
        hook: { set: 'hell', cam: 'mid', shake: V('hook', 'forever'),
          cast: [['devil', 0, -0.2, 0, (t) => ({ hold: 'pitchfork', arms: [t > V('hook', 'gym') ? 2.2 : 0.4, 0.3], mouth: 'grin' })]],
          tags: [[0, 2.45, -0.4, 'HELL GYM', V('hook', 'gym'), 'red'], [0, 0.35, 0.6, 'MEMBERSHIP: FOREVER', V('hook', 'forever'), 'orange', 1.4]], sfx: [['buzz', V('hook', 'forever'), { gain: 0.4 }]] },
        signup: { set: 'hell', cam: 'wide',
          cast: [-1.3, 0, 1.3].map((x, i) => sinner(x, 0.1 + (i % 2) * 0.3, -0.3 * (i - 1), (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 6 + i)) * 0.08 }))),
          tags: [[0, 0.35, 0.6, 'FREE! NO CONTRACT', V('signup', 'free'), 'green', 1.4]], sfx: [['ding', V('signup', 'free'), { f: 'C6', gain: 0.4 }]] },
        legs: { set: 'hell', cam: 'mid', shake: V('legs', 'every'),
          props: (S, t) => bar(S, 0, 0.1, Math.abs(Math.sin(t * 3)) * 0.3),
          cast: [sinner(0, 0.1, 0, (t) => ({ arms: [1.6, 1.6], mouth: 'o', eyes: 'wide', sweat: true, s: 1 - Math.abs(Math.sin(t * 3)) * 0.05 }))],
          tags: [[-0.9, 2.3, -0.3, 'MON: LEGS', V('legs', 'monday'), 'red'], [0.9, 2.3, -0.3, 'TUE: LEGS', V('legs', 'tuesday'), 'red'], [0, 0.35, 0.6, 'EVERY DAY: LEGS', V('legs', 'every'), 'orange', 1.4]] },
        tread: { set: 'hell', cam: 'low',
          props: (S) => S.box((p) => add(rotX(p, -0.35), [0, 0.3, 0]), 0.8, 0.06, 1.6, [40, 40, 46], { bevel: 0.3 }),
          cast: [sinner(0, 0.1, 0, (t) => ({ walk: t * 12, arms: [0.9, -0.9], mouth: 'o', sweat: true }))],
          tags: [[0, 2.4, -0.4, 'UPHILL ↗', V('tread', 'uphill'), 'orange'], [0, 0.35, 0.6, 'BOTH WAYS', V('tread', 'both'), 'red']] },
        mirror: { set: 'hell', cam: 'mid',
          props: (S) => S.box((p) => add(p, [0.9, 1.3, -0.4]), 0.8, 1.6, 0.04, [180, 210, 230], { bevel: 0.2 }),
          cast: [sinner(-0.5, 0.1, 0.5, { mouth: 'frown', eyes: 'angry' }), [null, 0.9, -0.35, Math.PI, { mouth: 'grin', hold: 'torch', suit: true }]],
          tags: [[0.9, 2.45, -0.5, 'THE YOU WHO SKIPPED', V('mirror', 'version'), 'yellow', 1.6]] },
        twist: { set: 'hell', cam: 'wide',
          cast: [-1.2, 0, 1.2].map((x, i) => sinner(x, 0.2, 0, { arms: [2.6, 2.6], mouth: 'o', eyes: 'wide', sweat: true })).concat([['devil', 0.2, -1.2, 0, { arms: [0.4, 1.4], mouth: 'evil' }]]),
          tags: [[0, 0.35, 0.6, 'BACK TO THE FIRE, PLEASE', V('twist', 'begging'), 'red', 1.7]], sfx: [['error', V('twist', 'begging'), { gain: 0.4 }]],
          over: (ctx, W, H_) => { ctx.fillStyle = 'rgba(255,40,20,0.10)'; ctx.fillRect(0, 0, W, H_); } },
        cta: { set: 'hell', cam: 'wide',
          cast: [['devil', 0, -0.4, 0, (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.06 })]],
          tags: [[0, 0.35, 0.6, 'COMMENT ↓', V('cta', 'choose'), 'red']] },
      };
    },
  });
""", ['hell', 'gym', 'legday', 'darkhumor', 'funny', 'toybricks', 'animation', 'memes', 'fitness'])

comedy('227-heaven-dating-app', "Heaven Launched A Dating App. It Went Badly 😇💘", "😇 Heaven's dating app: everyone is 'a good person'. That's the problem.\nWould you swipe right on Death? 👇",
 'Your heaven dating bio in 3 words 👇',
 [('hook', ['Heaven launched a dating app.']), ('profiles', ['Every single profile said the same thing.', 'Good person. Loves long walks on clouds.']),
  ('swipe', ['So nobody could choose.', 'A billion angels. Zero matches.']), ('death', ['Then one new profile joined.', 'Tall. Mysterious. Owns a scythe.']),
  ('twist', ['He got every single match.', 'Heaven was empty by Friday.']), ('cta', ['Would you swipe right on Death? Comment.'])],
 r"""  // ==================== The higher powers: heaven's dating app (owner-approved replacement, 15 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#4a2a7a',
    captions: { keys: { heaven: 'y', dating: 'o', good: 'g', clouds: 'y', nobody: 'r', zero: 'r', tall: 'o', scythe: 'r', every: 'g', empty: 'r' } },
    beats: ({ V }) => {
      const phone = (S, x, z, on) => S.box((p) => add(p, [x, 1.35, z]), 0.22, 0.4, 0.03, [30, 30, 36], { bevel: 0.3, paint: (c, w, h) => { c.fillStyle = on ? '#ff5a8a' : '#cfe0ff'; c.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.88); } });
      return {
        hook: { set: 'heaven', cam: 'mid',
          props: (S) => phone(S, 0.55, 0.3, true),
          cast: [['angel', -0.2, 0, 0.3, (t) => ({ arms: [0.15, 1.2], mouth: 'grin' })]],
          tags: [[0.6, 2.45, -0.4, 'HEAVENLY MATCH 💘', V('hook', 'dating'), 'red', 1.4]], sfx: [['pop', V('hook', 'dating'), { gain: 0.5 }]] },
        profiles: { set: 'heaven', cam: 'wide',
          cast: [-1.3, 0, 1.3].map((x, i) => ['angel', x, 0.1 + (i % 2) * 0.3, -0.3 * (i - 1), { arms: [0.15, 0.15], mouth: 'smile' }]),
          tags: [[-1.3, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good'), 'green'], [0, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good') + 0.3, 'green'], [1.3, 2.3, -0.3, 'GOOD PERSON', V('profiles', 'good') + 0.6, 'green'], [0, 0.35, 0.6, 'LOVES WALKS ON CLOUDS', V('profiles', 'clouds'), 'yellow', 1.6]] },
        swipe: { set: 'heaven', cam: 'close',
          cast: [['angel', 0, 0, 0, { arms: [0.15, 1.3], mouth: 'frown', eyes: 'sleepy' }]],
          tags: [[0, 0.35, 0.6, 'MATCHES: 0', V('swipe', 'zero'), 'red']], sfx: [['error', V('swipe', 'zero'), { gain: 0.4 }]] },
        death: { set: 'graveyard', cam: 'low', shake: V('death', 'scythe'),
          cast: [['death', 0, 0, 0, (t) => ({ hold: 'scythe', arms: [0.3, 1.0], mouth: 'grin' })]],
          tags: [[0, 2.5, -0.4, 'TALL', V('death', 'tall'), 'orange'], [0, 0.35, 0.6, 'OWNS A SCYTHE', V('death', 'scythe'), 'red']] },
        twist: { set: 'heaven', cam: 'wide',
          cast: [-1.2, 1.2].map((x) => ['angel', x, 0.2, x > 0 ? -0.5 : 0.5, (t) => ({ walk: t * 8, x: x + Math.min(1, t / 2) * (x > 0 ? 2.5 : -2.5), mouth: 'grin' })]),
          tags: [[0, 2.45, -0.4, 'MATCHES: ∞', V('twist', 'every'), 'green'], [0, 0.35, 0.6, 'HEAVEN: EMPTY', V('twist', 'empty'), 'red']], sfx: [['ding', V('twist', 'every'), { f: 'C6', gain: 0.4 }]] },
        cta: { set: 'graveyard', cam: 'mid',
          cast: [['death', 0, -0.2, 0, (t) => ({ hold: 'scythe', arms: [0.3, 2.2], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.05 })]],
          tags: [[0, 0.35, 0.6, 'SWIPE? COMMENT ↓', V('cta', 'comment'), 'red', 1.4]] },
      };
    },
  });
""", ['heaven', 'dating', 'datingapp', 'darkhumor', 'funny', 'toybricks', 'animation', 'memes', 'death'])

# ---------------------------------------------------------------- 6-10: true stories (cinestory3d, Jensen-style builder)
GEN = open(os.path.join(ROOT, 'tools', 'jensen', 'gen.py')).read().split('def build(')[0]
_g = {'__file__': os.path.join(ROOT, 'tools', 'jensen', 'gen.py')}; exec(GEN, _g); VOICE, PRE = _g['VOICE'], _g['PRE']
ASSETS = "['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer']"
X = r"""
  const officeP = k.place(k.LIB.place.office()), street = k.place(k.LIB.place.street({ night: false })), park = k.place(k.LIB.place.park()), court = k.place(k.LIB.place.courtroom()), sky = k.place(k.LIB.place.room({ wall: '#dfe8ff', floor: 'tiles', window: false }));
  const desk = (pl, x, z) => { const t2 = new T.Mesh(new T.BoxGeometry(1.8, 0.08, 0.8), k.M('#6a4420', 0.5)); t2.position.set(x, 0.85, z); pl.add(t2); const f = new T.Mesh(new T.BoxGeometry(1.8, 0.8, 0.06), k.M('#5a3a1a', 0.5)); f.position.set(x, 0.42, z + 0.38); pl.add(f); return t2; };
  const paperStack = (pl, x, y, z, n = 8) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const p = new T.Mesh(new T.BoxGeometry(0.42, 0.02, 0.3), k.M('#f4f4f0', 0.8)); p.position.set((i % 2) * 0.02, i * 0.025, 0); p.rotation.y = (i % 3) * 0.05; g.add(p); } g.position.set(x, y, z); pl.add(g); return g; };
  const award = (pl, x, y, z) => { const g = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(0.12, 0.06, 0.25, 20), new T.MeshStandardMaterial({ color: '#ffd23f', metalness: 0.8, roughness: 0.25 })); c.position.y = 0.2; g.add(c); const b = new T.Mesh(new T.BoxGeometry(0.2, 0.08, 0.2), k.M('#2a2a2a', 0.5)); g.add(b); g.position.set(x, y, z); pl.add(g); return g; };
  const cat = (pl, x, z, s = 1) => { const g = new T.Group(); const M2 = k.M('#e8a03a', 0.7); const b = new T.Mesh(new T.SphereGeometry(0.22, 18, 14), M2); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.2; g.add(b); const h = new T.Mesh(new T.SphereGeometry(0.16, 18, 14), M2); h.position.set(0.28, 0.38, 0); g.add(h);
    [-1, 1].forEach((sz) => { const e = new T.Mesh(new T.ConeGeometry(0.06, 0.12, 8), M2); e.position.set(0.3, 0.55, sz * 0.08); g.add(e); const ey = new T.Mesh(new T.SphereGeometry(0.025, 8, 8), k.M('#1a1a1a', 0.3)); ey.position.set(0.42, 0.42, sz * 0.06); g.add(ey); });
    const tl = new T.Mesh(new T.CylinderGeometry(0.03, 0.02, 0.4, 8), M2); tl.position.set(-0.32, 0.35, 0); tl.rotation.z = 0.6; g.add(tl); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const rock = (pl, x, z, s, col = '#8a7a6a') => { const m = new T.Mesh(new T.DodecahedronGeometry(1, 0), k.M(col, 0.95)); m.position.set(x, s * 0.6, z); m.scale.set(s * 1.3, s, s); m.castShadow = m.receiveShadow = true; pl.add(m); return m; };
  const sapling = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 0.4, 8), k.M('#6a4420', 0.7)); st.position.y = 0.2; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), k.M('#3a9a3a', 0.8)); l.position.y = 0.45; g.add(l); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const bigTree = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.14 * s, 0.2 * s, 1.6 * s, 10), k.M('#6a4420', 0.7)); st.position.y = 0.8 * s; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.8 * s, 14, 12), k.M('#2f8a3a', 0.85)); l.position.y = 2.0 * s; g.add(l); g.position.set(x, 0, z); pl.add(g); return g; };
"""
def story(id, title, caption, comment, tags, sources, kind, lines, js, potential=9):
    write(id, {'script.json': {'lines': [{'shot': x[0], 'cap': (x[2] if len(x) > 2 else x[1]), 'say': x[1]} for x in lines]}, 'voice.json': VOICE,
               'meta.json': {'title': title, 'caption': caption, 'hashtags': tags, 'first_comment': comment, 'cover_t': 1.2, 'format': 'cinestory3d', 'kind': kind, 'potential': potential, 'sources': sources},
               'reel.js': f"// {id} Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.\nSTORY((k) => {{{PRE}{X}{js}\n  return {{ shots, over: (ctx) => {{ if (ov) ov(ctx); ov = null; }} }};\n}}, {{ assets: {ASSETS} }});\n"})

story('228-sued-god', 'A man sued God. The court actually answered ⚖️', 'In 2007 a US state senator sued God for causing floods and earthquakes. The judge threw it out for a reason nobody expected 😅\nWhat would you sue God for? 👇',
 'What would YOU sue God for? 👇', ['truestory', 'funny', 'court', 'lawsuit', 'weird', 'history', '3danimation', 'didyouknow'],
 ['Associated Press (Sept 2007): Nebraska state senator Ernie Chambers files a lawsuit against God in Douglas County District Court', 'Associated Press / NPR (Oct 2008): Judge Marlon Polk dismisses it because God could not be properly served, having no address; Chambers replies that God is all-knowing and so knows of the case', 'Two anonymous letters claiming to be from God were filed with the court'],
 'truestory', [
  ('hook', 'In 2007, a man took God to court.'),
  ('who', 'He was a real state senator in Nebraska. His name was Ernie Chambers.'),
  ('why', 'He blamed God for floods, earthquakes and terrible storms. And he asked the court to make it stop.'),
  ('point', 'He did it to make a point: anyone can sue anyone, even if it makes no sense.'),
  ('letters', 'Then letters arrived at the court, signed by God. Nobody knows who sent them.'),
  ('judge', 'A year later, the judge threw the case out. The reason? God has no home address. He could not be told about the case.'),
  ('reply', 'Chambers had an answer. God knows everything. So God already knows about the case.'),
  ('cta', 'He lost anyway. What would you sue God for? Comment.')],
 r"""
  const jud = k.add(J({ top: '#1a1a1a', bottom: '#1a1a1a', hair: '#c0c0c0', h: 1.75 }), [0, 0, -1.2], 0, court); desk(court, 0, -0.9);
  const ern = k.add(J({ top: '#2a3a5a', bottom: '#2a2a30', hair: '#e8e8e8', h: 1.75, glasses: '#1a1a1a' }), [0, 0, 0.8], PI, court);
  const papers = paperStack(court, 0.5, 0.9, -0.9, 10);
  const shots = {
    hook: (t, kk) => { k.only(court); ern.pose('talk', t); jud.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'IN 2007, A MAN\nTOOK *GOD* TO COURT.'); }; return k.cam([1.8 - kk * 0.6, 1.6, 3.2], [0, 1.1, -0.2], 44); },
    who: (t, kk) => { k.only(court); ern.pose('idle', t); ov = (ctx) => { k.card(ctx, 'ERNIE CHAMBERS', { y: 200, bg: '#2a5aaa', size: 40 }); if (kk > 0.4) k.card(ctx, 'REAL STATE SENATOR · NEBRASKA', { y: 290, bg: '#1a1d22', size: 28 }); }; return k.close(ern, { d: 3.2, side: 0.4 }); },
    why: (t, kk) => { k.only(sky); ov = (ctx) => { ['🌊 FLOODS', '🌋 EARTHQUAKES', '🌪️ STORMS'].forEach((s, i) => { if (kk > i * 0.2) k.card(ctx, s, { y: 200 + i * 86, bg: ['#2a5aaa', '#c8202a', '#6a5aa8'][i], size: 36 }); }); if (kk > 0.65) k.stamp(ctx, 'DEFENDANT: GOD', (kk - 0.65) * 3, 360, 900); }; return k.cam([0, 2.0, 4.6 - kk], [0, 1.5, 0], 46); },
    point: (t, kk) => { k.only(court); ern.pose('point', t); ov = (ctx) => { k.card(ctx, 'THE POINT:', { y: 200, bg: '#1a1d22', size: 36 }); k.card(ctx, 'ANYONE CAN SUE ANYONE', { y: 290, bg: '#c8a020', size: 34 }); }; return k.cam([-1.6, 1.6, 2.6], [0, 1.2, 0.2], 44); },
    letters: (t, kk) => { k.only(court); papers.rotation.y = t * 0.3; ov = (ctx) => { k.paper(ctx, 'LETTER TO THE COURT', 'signed: GOD', { y: 620, s: 0.8, mast: 'COURT MAIL' }); if (kk > 0.5) k.card(ctx, 'SENDER: UNKNOWN 🤔', { y: 200, bg: '#c8202a', size: 34 }); }; return k.cam([0.6, 1.5, 1.6], [0.5, 1.0, -0.9], 40); },
    judge: (t, kk) => { k.only(court); jud.pose('talk', t); ov = (ctx) => { k.card(ctx, 'CASE DISMISSED', { y: 200, bg: '#c8202a', size: 40 }); if (kk > 0.45) k.card(ctx, "GOD HAS NO ADDRESS 📭", { y: 290, bg: '#1a1d22', size: 34 }); }; return k.close(jud, { d: 3.4, side: -0.3 }); },
    reply: (t, kk) => { k.only(court); ern.pose('point', t); ov = (ctx) => { k.card(ctx, 'HIS REPLY:', { y: 200, bg: '#2a5aaa', size: 36 }); k.card(ctx, 'GOD KNOWS EVERYTHING.', { y: 290, bg: '#1a1d22', size: 34 }); if (kk > 0.5) k.card(ctx, 'SO HE KNOWS 😏', { y: 380, bg: '#2a8a2a', size: 34 }); }; return k.close(ern, { d: 3.4, side: 0.3 }); },
    cta: (t, kk) => { k.only(sky); ov = (ctx) => { k.big(ctx, 'SUE GOD FOR...?', { y: 300, size: 70 }); k.card(ctx, 'COMMENT 👇', { y: 1000, bg: '#1a1d22', size: 36 }); }; return k.cam([0, 2.0, 4.0], [0, 1.5, 0], 46); },
  };""")

story('229-six-years-off', 'He skipped work for 6 years. They found out at his award ceremony 🏆', 'A Spanish civil servant was paid for 6 years without showing up. Nobody noticed, until they wanted to give him a medal for loyal service 😅\nWould your boss notice? 👇',
 'Would your boss notice if you vanished? 👇', ['truestory', 'funny', 'work', 'office', 'weird', 'spain', '3danimation', 'didyouknow'],
 ['The Guardian / BBC (Feb 2016): Joaquín García, a civil servant in Cádiz, Spain, was paid for at least six years without turning up to work', 'He was discovered in 2010 when he was due a plaque for 20 years of service; in 2016 a court fined him about €27,000'],
 'truestory', [
  ('hook', 'He did not go to work for six years. They found out when they tried to give him an award.'),
  ('who', 'Joaquín García worked for a water company in Spain. A government job.'),
  ('gone', 'At some point, he just stopped showing up. Every month, his salary still arrived.'),
  ('nobody', 'His office thought another office was watching him. The other office thought the same.'),
  ('award', 'Then he reached twenty years of service. Time for a medal for loyalty.'),
  ('found', 'Someone asked, where is he? And nobody had seen him in six years.'),
  ('fine', 'A court fined him about twenty seven thousand euros. That is one year of pay. For six years off.'),
  ('cta', 'Would your boss even notice? Comment.')],
 r"""
  const jg = k.add(J({ top: '#3a5a8a', bottom: '#2a2a30', hair: '#3a2a1a', h: 1.75 }), [0, 0, 0.3], 0, officeP); desk(officeP, 0, -0.4); const pile = paperStack(officeP, -0.4, 0.9, -0.4, 4);
  const boss = k.add(J({ top: '#1a1a1a', bottom: '#1a1a1a', hair: '#9a9aa0', h: 1.75 }), [1.2, 0, 0.5], -0.6, officeP); const trophy = award(officeP, 0.5, 0.9, -0.4);
  const walker = k.add(J({ top: '#3a5a8a', bottom: '#2a2a30', hair: '#3a2a1a', h: 1.75 }), [0, 0, 0], 0, street);
  const shots = {
    hook: (t, kk) => { k.only(officeP); hide(jg); show(boss, trophy); boss.pose('talk', t); trophy.rotation.y = t; ov = (ctx) => { k.hookText(ctx, '6 YEARS OFF WORK.\nCAUGHT AT HIS *AWARD*.'); }; return k.cam([1.4, 1.5, 3.0 - kk * 0.4], [0.3, 1.1, -0.2], 44); },
    who: (t, kk) => { k.only(officeP); show(jg); hide(boss); jg.pose('idle', t); ov = (ctx) => { k.card(ctx, 'JOAQUÍN GARCÍA · SPAIN', { y: 200, bg: '#c8202a', size: 34 }); if (kk > 0.4) k.card(ctx, 'GOVERNMENT JOB 💧', { y: 290, bg: '#2a5aaa', size: 34 }); }; return k.close(jg, { d: 3.2, side: 0.3 }); },
    gone: (t, kk) => { k.only(street); k.walk(walker, [0, 0, 1], [0, 0, -6], kk, 'walk', t); ov = (ctx) => { k.counter(ctx, 'SALARY', `MONTH ${Math.round(1 + kk * 71)}`, { y: 200 }); if (kk > 0.5) k.card(ctx, '💸 STILL PAID', { y: 330, bg: '#2a8a2a', size: 36 }); }; return k.cam([2.0, 1.4, walker.position.z + 3.4], [0, 1.0, walker.position.z], 44); },
    nobody: (t, kk) => { k.only(officeP); hide(jg); show(boss); boss.pose('talk', t); ov = (ctx) => { k.card(ctx, 'OFFICE A: "B IS WATCHING HIM"', { y: 200, bg: '#1a1d22', size: 28 }); if (kk > 0.4) k.card(ctx, 'OFFICE B: "A IS WATCHING HIM"', { y: 290, bg: '#1a1d22', size: 28 }); }; return k.cam([0.4, 1.6, 2.6], [0.6, 1.1, 0], 44); },
    award: (t, kk) => { k.only(officeP); hide(jg); show(boss, trophy); boss.pose('celebrate', t); trophy.rotation.y = t * 2; ov = (ctx) => { k.card(ctx, '20 YEARS OF LOYAL SERVICE 🏆', { y: 200, bg: '#c8a020', size: 30 }); }; return k.cam([0.4, 1.3, 1.8], [0.5, 1.0, -0.4], 40); },
    found: (t, kk) => { k.only(officeP); hide(jg); show(boss); boss.pose(kk < 0.5 ? 'talk' : 'hithead', t); ov = (ctx) => { k.card(ctx, '"WHERE IS HE?"', { y: 200, bg: '#c8202a', size: 40 }); if (kk > 0.5) k.counter(ctx, 'LAST SEEN', '6 YEARS AGO', { y: 330 }); }; return k.close(boss, { d: 3.2, side: 0.3 }); },
    fine: (t, kk) => { k.only(officeP); show(jg); hide(boss); jg.pose('headlow', t); ov = (ctx) => { k.counter(ctx, 'FINE', '≈ €27,000', { y: 200 }); if (kk > 0.4) k.card(ctx, '= 1 YEAR OF PAY. FOR 6 YEARS OFF.', { y: 330, bg: '#1a1d22', size: 26 }); }; return k.close(jg, { d: 3.4, side: -0.3 }); },
    cta: (t, kk) => { k.only(officeP); hide(jg, boss); show(trophy); ov = (ctx) => { k.big(ctx, 'WOULD YOUR BOSS', { y: 280, size: 60 }); k.big(ctx, 'NOTICE?', { y: 370, size: 80, col: '#ffd23f' }); k.card(ctx, 'COMMENT 👇', { y: 1000, bg: '#1a1d22', size: 36 }); }; return k.cam([0, 1.6, 2.6], [0, 1.0, -0.4], 44); },
  };""")

story('230-cat-mayor', 'This town had a cat as mayor. For 20 years 🐱', 'Talkeetna, Alaska had an honorary mayor named Stubbs for 20 years. A cat. Tourists came just to meet him 😂\nWould you vote for a cat? 👇',
 'Would you vote for a cat? 👇', ['truestory', 'cat', 'catsofinstagram', 'funny', 'alaska', 'wholesome', '3danimation', 'didyouknow'],
 ['Alaska Public Media / AP (July 2017): Stubbs, honorary mayor of Talkeetna, Alaska since 1997, dies aged 20', 'Talkeetna is a historic district with no official mayor; the townspeople made the kitten the honorary mayor'],
 'truestory', [
  ('hook', 'For twenty years, this town had a cat as its mayor.'),
  ('town', 'Talkeetna is a tiny town in Alaska. It has no real mayor at all.'),
  ('kitten', 'In 1997, the townspeople liked a little orange kitten so much, they made him the honorary mayor. His name was Stubbs.'),
  ('job', 'His office was the general store. His main jobs were naps and getting stroked.'),
  ('fans', 'Tourists came from around the world just to meet him. He got letters from fans.'),
  ('record', 'He held the job until he died in 2017, at twenty years old. No scandals. No broken promises.'),
  ('cta', 'Honestly, better than most. Would you vote for a cat? Comment.')],
 r"""
  const stubbs = cat(street, 0, 0.6, 1.4); const fans = [0, 1, 2, 3].map((i) => k.add(J({ top: ['#c8202a', '#3a8a4a', '#6a5aa8', '#e8a03a'][i], bottom: '#2a2f3a', h: 1.6 + (i % 2) * 0.1 }), [-1.5 + i, 0, -0.8], 0, street));
  const store = cat(officeP, 0.4, -0.3, 1.2); desk(officeP, 0.4, -0.6);
  const shots = {
    hook: (t, kk) => { k.only(street); hide(...fans); stubbs.rotation.y = -1.2 + Math.sin(t) * 0.2; ov = (ctx) => { k.hookText(ctx, 'THIS TOWN HAD A\n*CAT* AS MAYOR.'); k.counter(ctx, 'YEARS IN OFFICE', `${Math.round(kk * 20)}`, { y: 1000 }); }; return k.cam([1.0, 0.9, 2.4 - kk * 0.4], [0, 0.5, 0.6], 40); },
    town: (t, kk) => { k.only(street); hide(...fans); ov = (ctx) => { k.card(ctx, 'TALKEETNA, ALASKA ❄️', { y: 200, bg: '#2a5aaa', size: 36 }); if (kk > 0.45) k.card(ctx, 'OFFICIAL MAYOR: NONE', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([3.0, 2.6, 5.0 - kk], [0, 0.8, 0], 46); },
    kitten: (t, kk) => { k.only(street); hide(...fans); stubbs.scale.setScalar(0.8 + kk * 0.6); ov = (ctx) => { k.card(ctx, '1997 · MAYOR STUBBS 🐱', { y: 200, bg: '#e8a03a', size: 36 }); if (kk > 0.5) k.stamp(ctx, 'ELECTED', (kk - 0.5) * 3, 360, 900, '#2a8a2a'); }; return k.cam([1.2, 1.0, 2.4], [0, 0.5, 0.6], 40); },
    job: (t, kk) => { k.only(officeP); store.rotation.y = -1.4 + Math.sin(t * 0.8) * 0.1; ov = (ctx) => { k.card(ctx, 'OFFICE: GENERAL STORE', { y: 200, bg: '#1a1d22', size: 32 }); ['😴 NAPS', '🤚 GETTING STROKED'].forEach((s, i) => { if (kk > 0.3 + i * 0.25) k.card(ctx, s, { y: 290 + i * 86, bg: '#2a8a2a', size: 32 }); }); }; return k.cam([0.9, 1.4, 1.6], [0.4, 0.9, -0.3], 40); },
    fans: (t, kk) => { k.only(street); show(...fans); fans.forEach((f, i) => f.pose(i % 2 ? 'celebrate' : 'talk', t + i)); ov = (ctx) => { k.card(ctx, 'TOURISTS FROM AROUND THE WORLD', { y: 200, bg: '#6a5aa8', size: 28 }); if (kk > 0.5) k.card(ctx, '✉️ FAN MAIL', { y: 290, bg: '#c8a020', size: 34 }); }; return k.cam([0, 2.0, 3.6], [0, 0.9, 0], 46); },
    record: (t, kk) => { k.only(street); hide(...fans); ov = (ctx) => { k.counter(ctx, '1997 → 2017', '20 YEARS', { y: 200 }); if (kk > 0.4) k.card(ctx, 'SCANDALS: 0', { y: 330, bg: '#2a8a2a', size: 34 }); if (kk > 0.6) k.card(ctx, 'BROKEN PROMISES: 0', { y: 420, bg: '#2a8a2a', size: 34 }); }; return k.cam([1.0, 1.2, 2.6], [0, 0.5, 0.6], 42); },
    cta: (t, kk) => { k.only(street); hide(...fans); ov = (ctx) => { k.big(ctx, 'VOTE FOR A CAT?', { y: 300, size: 66 }); k.card(ctx, 'YES 🐱', { y: 420, bg: '#2a8a2a', size: 50 }); k.card(ctx, 'NO', { y: 520, bg: '#c8202a', size: 50 }); k.card(ctx, 'COMMENT 👇', { y: 1000, bg: '#1a1d22', size: 36 }); }; return k.cam([1.4, 1.0, 2.6], [0, 0.5, 0.6], 42); },
  };""")

story('231-manjhi-mountain', 'He cut through a mountain. Alone. For 22 years ⛰️', "Dashrath Manjhi's wife was hurt crossing a hill, and the hospital was too far. So he spent 22 years cutting a road through it with a hammer and chisel 💔\nWould you have kept going? 👇",
 'Mountain Man 🙏 Would you have kept going? 👇', ['truestory', 'india', 'mountainman', 'dashrathmanjhi', 'motivation', 'emotional', '3danimation', 'didyouknow'],
 ['Wikipedia, "Dashrath Manjhi" (Gehlaur, Bihar; carved a path about 110 m long and 9 m wide through a ridge, 1960-1982; cut the Atri-Wazirganj distance from about 55 km to 15 km; died 2007)', 'BBC / The Hindu: his wife Falguni Devi was injured crossing the ridge; the nearest town and doctor were far away'],
 'emotional', [
  ('hook', 'He cut through a mountain. Alone. With a hammer. For twenty two years.', 'He cut through a mountain. Alone. With a hammer. For 22 years.'),
  ('village', 'Dashrath Manjhi lived in a small village in Bihar. A rocky hill stood between the village and the nearest town.'),
  ('wife', 'One day, his wife Falguni was hurt crossing that hill. The hospital was far, far around it.'),
  ('vow', 'After that, he made a promise. Nobody else would suffer because of this mountain.'),
  ('work', 'He sold his goats for a hammer and a chisel. And he started hitting the rock. Every single day.'),
  ('laugh', 'People called him mad. He kept going. Year after year.'),
  ('done', 'Twenty two years later, there was a road. About one hundred and ten metres long. A fifty five kilometre trip became fifteen.', '22 years later, there was a road. About 110 metres long. A 55 km trip became 15.'),
  ('cta', 'They call him the Mountain Man. Would you have kept going? Comment.')],
 r"""
  const man = k.add(J({ top: '#f0ead8', bottom: '#d8d0b8', hair: '#2a1a10', h: 1.65, skin: '#a8724a' }), [0, 0, 0.6], -0.4, park);
  const wife = k.add(J({ body: 'f', top: '#c8202a', bottom: '#c8202a', hair: '#1a0a04', hairStyle: 'long', skin: '#a8724a' }), [1.0, 0, 0.6], -0.8, park);
  const R = [rock(park, -0.9, -2.2, 0.8), rock(park, 0.9, -2.3, 0.9), rock(park, -2.2, -2.0, 0.7), rock(park, 2.3, -2.1, 0.7), rock(park, 0, -3.0, 1.1)];
  const shots = {
    hook: (t, kk) => { k.only(park); show(man); hide(wife); man.pose(Math.sin(t * 5) > 0 ? 'attack' : 'idle', t); ov = (ctx) => { k.hookText(ctx, 'HE CUT THROUGH A\n*MOUNTAIN*. ALONE.'); k.counter(ctx, 'YEARS', `${Math.round(kk * 22)}`, { y: 1000 }); }; return k.cam([2.2 - kk * 0.6, 1.6, 3.4], [0, 1.0, -0.8], 44); },
    village: (t, kk) => { k.only(park); hide(man, wife); ov = (ctx) => { k.card(ctx, 'GEHLAUR, BIHAR 🇮🇳', { y: 200, bg: '#e8a03a', size: 36 }); if (kk > 0.45) k.card(ctx, 'A HILL IN THE WAY', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([0, 3.2, 6.4 - kk], [0, 0.8, -1.4], 48); },
    wife: (t, kk) => { k.only(park); show(wife, man); wife.pose(kk < 0.4 ? 'walk' : 'kneel', t); man.pose('run', t); ov = (ctx) => { k.card(ctx, 'FALGUNI WAS HURT', { y: 200, bg: '#c8202a', size: 36 }); if (kk > 0.45) k.counter(ctx, 'HOSPITAL', 'FAR AWAY', { y: 330 }); k.vignette(ctx, 0.6); }; return k.cam([2.0, 1.4, 2.8], [0.6, 0.9, 0.3], 42); },
    vow: (t, kk) => { k.only(park); show(man); hide(wife); man.pose('headlow', t); ov = (ctx) => { k.card(ctx, '"NOBODY ELSE WILL SUFFER"', { y: 200, bg: '#1a1d22', size: 32 }); k.vignette(ctx, 0.5); }; return k.close(man, { d: 3.4, side: 0.4 }); },
    work: (t, kk) => { k.only(park); show(man); hide(wife); man.pose(Math.sin(t * 6) > 0 ? 'attack' : 'idle', t); R[1].position.y = 0.54 - kk * 0.2; ov = (ctx) => { k.card(ctx, '🔨 HAMMER + CHISEL', { y: 200, bg: '#e8a03a', size: 34 }); k.counter(ctx, 'DAY', `${Math.round(1 + kk * 8000)}`, { y: 330 }); }; return k.cam([1.6, 1.2, 2.4], [0.3, 1.0, -0.6], 40); },
    laugh: (t, kk) => { k.only(park); show(man); hide(wife); man.pose(Math.sin(t * 6) > 0 ? 'attack' : 'idle', t); ov = (ctx) => { k.card(ctx, '"PAAGAL HAI" 🤪', { y: 200, bg: '#c8202a', size: 38 }); if (kk > 0.45) k.card(ctx, 'HE KEPT GOING', { y: 290, bg: '#2a8a2a', size: 36 }); }; return k.cam([-1.8, 1.6, 2.6], [0, 1.0, -0.4], 44); },
    done: (t, kk) => { k.only(park); show(man); hide(wife); R[0].position.x = -0.8 - kk * 1.2; R[1].position.x = 0.9 + kk * 1.2; R[4].position.y = 0.66 - kk * 0.7; man.pose('celebrate', t); ov = (ctx) => { k.counter(ctx, 'ROAD', '≈ 110 m', { y: 200 }); if (kk > 0.4) k.card(ctx, '55 KM → 15 KM', { y: 330, bg: '#2a8a2a', size: 40 }); }; return k.cam([0, 2.4, 4.6 - kk], [0, 0.9, -1.2], 46); },
    cta: (t, kk) => { k.only(park); show(man); hide(wife); man.pose('idle', t); ov = (ctx) => { k.big(ctx, 'THE MOUNTAIN MAN', { y: 280, size: 60, col: '#ffd23f' }); k.card(ctx, 'WOULD YOU KEEP GOING? 👇', { y: 1000, bg: '#1a1d22', size: 32 }); }; return k.close(man, { d: 3.6, side: -0.3 }); },
  };""", potential=10)

story('232-forest-man', 'He planted a whole forest. Alone. On a sandbar 🌳', "In 1979, a teenager on Majuli island in Assam saw snakes dying on a bare sandbar. So he started planting trees. 40 years later it's a forest with elephants and tigers 🐘🐅\nCould you do this? 👇",
 'The Forest Man of India 🌳 Drop a 🌱 if this made your day', ['truestory', 'india', 'forestman', 'jadavpayeng', 'assam', 'nature', 'emotional', '3danimation'],
 ['Wikipedia, "Jadav Payeng" (Forest Man of India; from 1979 planted trees on a Brahmaputra sandbar near Majuli, Assam; Molai forest about 550 hectares; Padma Shri 2015)', 'The Times of India / BBC: elephants, rhinos, deer and Bengal tigers now use the forest'],
 'emotional', [
  ('hook', 'One man planted a whole forest. Alone.'),
  ('sand', 'In 1979, a teenager named Jadav Payeng walked onto a bare sandbar in the Brahmaputra river, in Assam.'),
  ('snakes', 'After a flood, he found snakes lying dead on the hot sand. There were no trees to give them shade.'),
  ('start', 'So he started planting. One bamboo, then another. Every single day.'),
  ('years', 'He carried water by hand. Years passed. He never stopped.'),
  ('forest', 'Today it is a real forest, bigger than a thousand football fields. Elephants, deer, even tigers live there.'),
  ('award', 'In 2015, India gave him the Padma Shri. They call him the Forest Man.'),
  ('cta', 'One person. One tree a day. Could you do this? Comment.')],
 r"""
  const jp = k.add(J({ top: '#3a8a4a', bottom: '#d8d0b8', hair: '#1a0a04', h: 1.65, skin: '#b07a50' }), [0, 0, 0.6], -0.3, park);
  const saps = []; for (let i = 0; i < 24; i++) saps.push(sapling(park, -2.6 + (i % 6) * 1.0, -2.4 + Math.floor(i / 6) * 0.8, 1));
  const trees = []; for (let i = 0; i < 14; i++) trees.push(bigTree(park, -3 + (i % 7) * 1.0, -3.2 + Math.floor(i / 7) * 1.2, 0.8 + (i % 3) * 0.15));
  const deer = k.LIB.animal('deer', { h: 1.1 }); deer.position.set(1.6, 0, -0.6); deer.rotation.y = -1.2; park.add(deer);
  const grow = (u) => { saps.forEach((s, i) => { s.visible = u > i / 30; s.scale.setScalar(0.6 + u); }); trees.forEach((g, i) => { g.visible = u > 0.6 + i * 0.02; }); };
  const shots = {
    hook: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'ONE MAN PLANTED A\nWHOLE *FOREST*.'); }; return k.cam([2.4 - kk, 2.2, 4.6], [0, 1.0, -1.4], 46); },
    sand: (t, kk) => { k.only(park); grow(0); deer.visible = false; jp.pose('walk', t); ov = (ctx) => { k.card(ctx, '1979 · ASSAM 🇮🇳', { y: 200, bg: '#e8a03a', size: 36 }); if (kk > 0.45) k.card(ctx, 'A BARE SANDBAR', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([0, 2.6, 5.0 - kk], [0, 0.6, -1.0], 46); },
    snakes: (t, kk) => { k.only(park); grow(0); deer.visible = false; jp.pose('kneel', 0.6); ov = (ctx) => { k.card(ctx, '🐍 NO SHADE', { y: 200, bg: '#c8202a', size: 38 }); k.vignette(ctx, 0.6); }; return k.close(jp, { d: 3.2, side: 0.4 }); },
    start: (t, kk) => { k.only(park); grow(kk * 0.15); deer.visible = false; jp.pose('pickup', t); ov = (ctx) => { k.counter(ctx, 'TREES', `${Math.round(1 + kk * 30)}`, { y: 200 }); }; return k.cam([1.6, 1.4, 2.6], [0, 0.6, -0.6], 42); },
    years: (t, kk) => { k.only(park); grow(0.15 + kk * 0.4); deer.visible = false; jp.pose('walk', t); ov = (ctx) => { k.counter(ctx, 'YEAR', `${Math.round(1979 + kk * 30)}`, { y: 200 }); if (kk > 0.5) k.card(ctx, '💧 WATER BY HAND', { y: 330, bg: '#2a5aaa', size: 34 }); }; return k.cam([-2.0, 2.0, 3.6], [0, 0.8, -1.2], 46); },
    forest: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('celebrate', t); ov = (ctx) => { k.card(ctx, '> 1,000 FOOTBALL FIELDS', { y: 200, bg: '#2a8a2a', size: 32 }); if (kk > 0.4) k.card(ctx, '🐘 🦌 🐅 LIVE HERE', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.cam([0, 3.4, 6.4 - kk], [0, 0.8, -1.6], 48); },
    award: (t, kk) => { k.only(park); grow(1); deer.visible = true; jp.pose('idle', t); ov = (ctx) => { k.card(ctx, '2015 · PADMA SHRI 🏅', { y: 200, bg: '#c8a020', size: 36 }); if (kk > 0.45) k.big(ctx, 'THE FOREST MAN', { y: 340, size: 64, col: '#7aff3a' }); }; return k.close(jp, { d: 3.6, side: 0.3 }); },
    cta: (t, kk) => { k.only(park); grow(1); deer.visible = true; ov = (ctx) => { k.big(ctx, 'ONE TREE A DAY.', { y: 300, size: 60 }); k.card(ctx, 'COULD YOU? COMMENT 👇', { y: 1000, bg: '#1a1d22', size: 34 }); }; return k.cam([2.4, 2.4, 5.0], [0, 1.0, -1.4], 46); },
  };""", potential=10)
print('made', len(OUT))
