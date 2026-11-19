# Musclyth restart (owner decisions, 15 Nov 2026)

The old flat-style queue is paused (`pulsereels/schedule.json` "paused"). Musclyth restarts from video one in the new
3D kit `dioramareels/kit/references/mbright.js` (glossy ball-head cast, moody sets with one neon accent each, blur,
rim light, glow). Style sheets: `dioramareels/reels/mb-stylesheet`, `mb-sheet2`, `mb-moody` (session branch).

## Format (owner's answers)
- 4 reels a day, one per series, 7 parts a week per series.
- Length: "perfect length" (owner, 15 Nov): as long as the story needs, no hard cut to 30-35 s and no padding. Video one keeps all 11 lines (~45-50 s).
- Shapes: mix of mini story, countdown, myth vs truth.
- Humour: darkest; deadpan narrator + talking organs roasting the guy + slapstick. Jokes land on the body and the
  dumb choice, never on real victims, overdoses, suicide or addiction suffering.
- Every reel: promise at the start ("the last part..."), loop ending into the hook, Part 1/2 cliffhangers sometimes,
  comment bait ("Comment yes or no").
- Steroids and drugs: science and risks only. No doses, cycles, how-to or where-to-buy. Never show drug use itself,
  only the body's reaction. Caption ends "General information, not medical advice." (Owner lifted the old
  "no steroids" rule for education only.)
- Post times IST: 01:10, 06:10, 17:10, 20:40 (20 min before evening peaks: UK/Europe/Nigeria, US/Brazil,
  Philippines/Indonesia, India/Pakistan). Change `pulsereels/schedule.json` times AND the crons in post-pulse.yml
  when the new queue starts. Check Insights after 2 weeks.
- Voices: samples in Release `diorama-vs-musclyth-voices` (narrators: Dominic (current), Lauren, guy, traveller,
  death, villain; liver/heart/brain organ voices). Owner picks before any reel is voiced for real.

## Series and week-1 hooks (locked)
Steroids: The Truth
- S1 Steroids don't build your muscles. They hold them hostage, and the ransom is your heart.
- S2 On steroids your body stops making testosterone. Your testicles take it personally. They shrink.
- S3 Your arms got bigger. So did your heart. Only one of them can kill you.
- S4 Steroids come with free gifts: back acne, a bald spot and a brand new pair of breasts.
- S5 Roid rage: real, or just a jerk with a gym membership?
- S6 Steroid pills go straight to your liver. Your liver starts picking out a coffin.
- S7 Starting steroids: superhero. Stopping: no testosterone, no gains, no reason to leave the sofa.
Your Body on Drugs
- D1 Get drunk tonight and your muscles go on strike. A third of the repair job, gone.
- D2 Your vape tastes like mango. Your blood vessels taste the nicotine.
- D3 Coffee number ten isn't energy. It's your heart typing its resignation letter.
- D4 Your energy drink is a loan. Your heart pays it back with interest.
- D5 Weed knocks you out, then steals the dream sleep your brain needs.
- D6 That painkiller after leg day might be quietly mugging your gains.
- D7 (VIDEO ONE) Cocaine floors your heart's accelerator and cuts its fuel line at the same time.
What Happens If...
- W1 Day one without sleep: tired. Day two: stupid. Day three: you're hallucinating.
- W2 Eat only protein for 30 days and you can starve... with a full stomach.
- W3 100 push-ups a day for a year: chest of a god, shoulders of a 90-year-old.
- W4 Skip leg day for a year. Congratulations: you're a light bulb on two toothpicks.
- W5 Drink 5 litres of water at once and your brain swells. You can drown in a glass.
- W6 Two weeks on the sofa and your legs start eating themselves.
- W7 Ice bath after every workout: you feel like a Viking. Your gains freeze to death.
Supplements: Scam or Not
- P1 Creatine: the only supplement that isn't lying to you.
- P2 BCAAs: the most expensive way to flavour your pee.
- P3 Fat burners burn exactly one thing: your bank account.
- P4 Collagen for muscle? Your gains just died laughing.
- P5 Protein powder is just milk that hired a marketing team.
- P6 Pre-workout makes your face crawl like ants. That's not power, it's a side effect you paid for.
- P7 Testosterone boosters boost one thing: the seller's Lamborghini fund.

## Video one: D7 script (approved, darker version, keep all lines)
1 N: Cocaine floors your heart's accelerator... and cuts its fuel line at the same time.
2 N: The last part? Nobody tells you.
3 N: One line at a party. Minutes later, his heart rate and blood pressure shoot up. His heart starts writing a will.
4 Heart: Why are we sprinting? He's on a beanbag! Is this how I die? On a beanbag?
5 N: Meanwhile, it squeezes the arteries that feed the heart. More work. Less blood.
6 Heart: I'm running a marathon through a drinking straw. Tell my mom I loved her.
7 N: In the first hour, his heart attack risk jumps about twenty-four times. That's not a party. That's a waiting room.
8 N: And nobody tells you this: regular users get stiffer arteries and thicker heart walls. Even the ones with abs.
9 Heart: I'm twenty-five with the walls of a ninety-year-old.
10 N: Still a party drug? Comment yes or no.
11 N: So next time someone says "it's just one line"... (loops into line 1)
Sources: Lange RA, Hillis LD. Cardiovascular complications of cocaine use. NEJM 2001;345:351-358.
Mittleman MA et al. Triggering of myocardial infarction by cocaine. Circulation 1999;99:2737-2741 (23.7x in the first hour).
Figtree G et al., University of Sydney, AHA Scientific Sessions 2012: monthly recreational users, 30-35% stiffer aorta,
+8 mmHg systolic, 18% thicker left ventricle wall (news coverage; check the abstract before quoting more detail).
Next steps: owner picks voices -> frame sheet of D7 -> owner OK -> render -> owner OK -> queue.
