"""Musclyth's December 18 batch. Each beat has a supplied visual, not a guessed scene."""
import json

ACSM = 'https://pubmed.ncbi.nlm.nih.gov/41843416/'
TAGS = ['#musclyth', '#gym', '#fitness', '#bodyscience', '#strengthtraining']

def gym(pose='curl', face='talk', char='hero', prop=None, place='gym', cam='mid'):
    cast = [char, pose, face, 0, -0.45, 0]
    if prop:
        cast.append(prop)
    return dict(set=place, who=[cast], cam=cam, move='push')

def stage(prop=None, comparison=None, organ=None, palette=None):
    scene = dict(set='stage')
    if prop:
        scene['props'] = [prop]
    if comparison:
        scene['bars'] = comparison
    if organ:
        scene['organ'] = organ
    if palette:
        scene['pal'] = palette
    return scene

def reel(n, slug, title, palette, source, shots, series='whatif'):
    lines, visuals = [], {}
    for i,(say,card,scene) in enumerate(shots):
        shot=f'b{i}'
        lines.append((shot,say))
        scene=dict(scene)
        scene['text']=[['hook',card,{'y': 220,'size': min(61, 930 // max(map(len, card.splitlines())))}]] if i==0 else [
            ['card',card,{'c':'dark','y':247,'size':min(42, 885 // len(card))}] ]
        visuals[shot]=scene
    return dict(id=f'mx-{n:03d}-{slug}',series=series,part=n,title=title,
                caption=shots[0][0]+'\n'+shots[-2][0],tags=TAGS,
                comment='Which gym rule should we check next?',sources=[source],lines=lines,
                spec=json.dumps(dict(pal=palette,shots=visuals),ensure_ascii=False),potential=9)

REELS=[
reel(39,'soreness-score','Sore legs don’t prove you grew','sunset','https://pubmed.ncbi.nlm.nih.gov/27219125/',[
    ('He can barely sit down after leg day. Did he build more muscle?', 'CAN’T SIT DOWN.\nDID HE GROW MORE?',gym('squat','pain',prop='dumbbell')),
    ('His friend repeated last week’s workout and barely got sore.', 'SAME WORKOUT NEXT WEEK',gym('squat','happy','skinny')),
    ('In a training study, the biggest early damage response didn’t predict who grew.', 'EARLY DAMAGE DIDN’T PREDICT GROWTH',stage('dumbbell',palette='alarm')),
    ('Once the lifters adapted, muscle-building activity tracked growth more closely.', 'THE BODY ADAPTS',gym('flex','happy')),
    ('Track your reps and strength over weeks. The stairs aren’t your scoreboard.', 'TRACK REPS OVER WEEKS',gym('point','talk','coach')),
    ('Send this to the friend who measures leg day by the stairs.', 'SEND TO YOUR LEG DAY FRIEND',gym('thumbs','happy')),
]),
reel(40,'light-weights','Can light weights build muscle?','mint',ACSM,[
    ('Two lifters. One uses half the weight. Can they both grow?', 'HALF THE WEIGHT.\nCAN HE STILL GROW?',gym('curl','shock','skinny','dumbbell')),
    ('The heavier set ends sooner because each rep asks for more force.', 'HEAVIER / FEWER REPS',gym('curl','pain','big','dumbbell')),
    ('A lighter set can also build muscle when it’s challenging enough.', 'LIGHTER CAN STILL BUILD MUSCLE',gym('curl','tired','hero','dumbbell')),
    ('There’s a catch. Heavier practice generally develops maximal strength better.', 'MAX STRENGTH FAVORS HEAVIER LOADS',stage('dumbbell')),
    ('Pick what matches the goal. The dumbbell number alone doesn’t tell the whole story.', 'MATCH THE LOAD TO THE GOAL',gym('point','talk','coach')),
    ('Send this to someone who thinks light weights don’t count.', 'SEND TO A LIFTING PARTNER',gym('flex','happy')),
]),
reel(41,'failure-every-set','Do you need to fail every set?','alarm',ACSM,[
    ('The rep stopped moving. Was that the only rep that mattered?', 'THE REP STOPPED.\nDID IT HAVE TO?',gym('bench','pain')),
    ('That’s failure: you can’t finish another rep with your usual form.', 'FAILURE / ANOTHER REP WON’T GO',gym('curl','tired','hero','dumbbell')),
    ('Research hasn’t found that reaching failure every set is necessary for muscle growth.', 'FAILURE ISN’T REQUIRED',stage('dumbbell',palette='mint')),
    ('A hard set can count even when you end it before getting stuck.', 'HARD SETS STILL COUNT',gym('curl','happy','skinny','dumbbell')),
    ('Progress comes from the training you can repeat and build on.', 'BUILD ON THE NEXT SESSION',gym('point','talk','coach')),
    ('Send this to your friend who turns every set into a rescue mission.', 'SEND TO YOUR SPOTTER',gym('thumbs','happy')),
]),
reel(42,'rest-between-sets','A rest timer can change your workout','ocean','https://pubmed.ncbi.nlm.nih.gov/26605807/',[
    ('You set a thirty-second timer. Watch what happens to set two.', '30 SECONDS.\nNOW TRY SET TWO.',gym('curl','smug','hero','dumbbell')),
    ('The first set was smooth. This time the dumbbell stalls early.', 'THE NEXT SET GETS HARDER',gym('curl','pain','big','dumbbell')),
    ('In one study, trained lifters resting three minutes had better strength gains than those resting one.', 'STUDY / 3 MIN VS 1 MIN',stage('dumbbell',palette='gold')),
    ('More rest can help you bring more force to your next hard set.', 'REST CAN HELP THE NEXT SET',gym('sit','tired')),
    ('If your reps collapse and catching your breath is the limit, give yourself more time.', 'WATCH YOUR NEXT SET',gym('point','talk','coach')),
    ('Send this to the friend who sprints between the weights.', 'SEND TO YOUR FASTEST LIFTER',gym('run','happy')),
]),
reel(43,'one-arm-two','Train one arm. The other can get stronger.','violet','https://pubmed.ncbi.nlm.nih.gov/28936703/',[
    ('He curls with one arm. The arm that never lifted can still get stronger.', 'ONE ARM LIFTS.\nBOTH CAN GET STRONGER.',gym('curl','shock','hero','dumbbell')),
    ('Researchers call it cross-education. It shows up when they test the other side.', 'CROSS-EDUCATION',stage('dumbbell',palette='aqua')),
    ('The likely link is the nervous system getting better at producing force.', 'THE NERVOUS SYSTEM LEARNS',stage(organ='brain')),
    ('That doesn’t mean the arm on the bench will grow like the trained arm.', 'STRENGTH TRANSFER ≠ SAME GROWTH',gym('flex','talk')),
    ('If the goal is to develop both arms, train both when you can.', 'TRAIN BOTH FOR BOTH',gym('point','talk','coach')),
    ('Send this to someone who thinks a curl is just an arm thing.', 'SEND TO A CURL ENTHUSIAST',gym('thumbs','happy')),
]),
reel(44,'first-exercise','Put your priority lift first','gold','https://pubmed.ncbi.nlm.nih.gov/32077380/',[
    ('Your squat is stuck. Look at what you do before the squat.', 'SQUAT STUCK?\nWHAT DID YOU DO FIRST?',gym('squat','pain')),
    ('He took three hard exercises to the limit before getting to the rack.', 'HE REACHED THE RACK TIRED',gym('tired','tired')),
    ('In a review, strength generally improved more in exercises performed first.', 'FIRST IN SESSION / BETTER STRENGTH GAINS',stage('dumbbell')),
    ('So if the squat is your priority, practice it while you’re fresh.', 'PRIORITY LIFT GOES FIRST',gym('squat','happy')),
    ('If another lift matters more, that lift can take the first slot instead.', 'PUT YOUR GOAL FIRST',gym('point','talk','coach')),
    ('Send this to the friend who saves their hardest lift for last.', 'SEND TO A TRAINING PARTNER',gym('thumbs','happy')),
]),
reel(45,'the-gym-pump','The pump isn’t instant muscle growth','magenta','https://pubmed.ncbi.nlm.nih.gov/24330190/',[
    ('His arm got bigger in one workout. Did he actually build that much muscle?', 'BIGGER AFTER ONE SET?\nLOOK INSIDE.',gym('flex','smug','big')),
    ('After hard training, fluid can temporarily increase the size you see.', 'FLUID CAN CHANGE THE MEASUREMENT',stage('bottle')),
    ('A study found more muscle water after strenuous resistance exercise.', 'MUSCLE WATER WENT UP',gym('curl','shock','hero','dumbbell')),
    ('Real growth is a longer-term change you judge after the temporary swelling settles.', 'A PUMP IS TEMPORARY',gym('flex','talk','skinny')),
    ('Compare photos under the same conditions, away from the workout.', 'COMPARE LIKE WITH LIKE',gym('point','talk','coach')),
    ('Send this to the friend taking all their photos right after curls.', 'SEND TO A POST-GYM SELFIE FAN',gym('thumbs','happy')),
]),
reel(46,'carbs-scale','Why the scale jumps after carbs','aqua','https://pubmed.ncbi.nlm.nih.gov/25911631/',[
    ('He ate more carbs, woke up heavier, and blamed body fat.', 'CARBS LAST NIGHT.\nHEAVIER THIS MORNING?',gym('shock','shock','hero',place='kitchen')),
    ('Carbs can refill glycogen, the stored fuel in your muscles.', 'CARBS REFILL MUSCLE FUEL',stage('bottle')),
    ('In a recovery study, that stored fuel came with water.', 'GLYCOGEN COMES WITH WATER',stage('bottle',palette='ocean')),
    ('That can move the scale even though the scale doesn’t say what changed.', 'THE SCALE CAN’T TELL YOU WHAT CHANGED',gym('shrug','talk')),
    ('Look at your trend under similar conditions instead of judging yesterday’s dinner.', 'LOOK AT THE TREND',gym('point','talk','coach')),
    ('Send this to the friend who judges a whole week by one weigh-in.', 'SEND TO A SCALE WATCHER',gym('thumbs','happy')),
]),
reel(47,'stretch-before-max','Why warm-up timing matters','teal','https://pubmed.ncbi.nlm.nih.gov/26642915/',[
    ('He holds a deep stretch, then tries his heaviest lift. The timing can matter.', 'LONG STRETCH.\nTHEN A MAX LIFT?',gym('stretch','talk')),
    ('Reviews find that long static holds just before a strength task can temporarily reduce performance.', 'LONG STATIC HOLDS CAN LOWER OUTPUT',gym('stretch','tired','skinny')),
    ('Short holds within a full warm-up tend to have smaller effects.', 'SHORT HOLDS / SMALLER EFFECT',stage('dumbbell')),
    ('Before a heavy lift, rehearse the movement with easy sets and build up.', 'REHEARSE WITH LIGHT SETS',gym('squat','happy')),
    ('Stretching and lifting can both belong in a session. The order depends on what you want to do best.', 'PLAN THE ORDER',gym('point','talk','coach')),
    ('Send this to your warm-up partner.', 'SEND TO A WARM-UP PARTNER',gym('thumbs','happy')),
]),
reel(48,'range-of-motion','The range behind the squat number','neon','https://pubmed.ncbi.nlm.nih.gov/34170576/',[
    ('He added weight to his squat. He also cut the rep in half.', 'MORE WEIGHT.\nHALF THE REP.',gym('squat','smug','big')),
    ('That changes the comparison, because he isn’t moving through the same range.', 'RANGE CHANGED TOO',gym('squat','talk','hero')),
    ('A review found fuller-range training often improved strength and lower-body growth more than partials.', 'FULLER RANGE OFTEN HELPED',stage('dumbbell')),
    ('Partials can have a place. Pick a range you control and can repeat.', 'CONTROL THE RANGE',gym('squat','happy','skinny')),
    ('When you record a personal best, record the range you actually used.', 'KEEP THE REPS COMPARABLE',gym('point','talk','coach')),
    ('Send this to someone comparing squat numbers.', 'SEND TO YOUR SQUAT PARTNER',gym('thumbs','happy')),
]),
reel(49,'crunches-belly','Crunches train abs. What about belly fat?','lime','https://pubmed.ncbi.nlm.nih.gov/21804427/',[
    ('Six weeks of ab exercises. What changed: the stomach, or the sit-ups?', 'SIX WEEKS OF ABS.\nWHAT CHANGED?',gym('plank','pain')),
    ('Researchers compared people doing ab exercises with a group that didn’t.', 'AB TRAINING VS CONTROL',stage('dumbbell')),
    ('The ab group did better at curl-ups, but didn’t significantly lose abdominal fat in that trial.', 'BETTER CURL-UPS / NO SIGNIFICANT FAT CHANGE',gym('flex','shock')),
    ('The exercises made those muscles better at the job they practiced.', 'ABS GOT BETTER AT THE JOB',gym('plank','happy')),
    ('Train abs for what they do. A crunch isn’t a promise about where fat comes off.', 'CRUNCHES TRAIN THE MUSCLE',gym('point','talk','coach')),
    ('Send this to someone with a hundred-crunch challenge.', 'SEND TO A CRUNCH CHALLENGER',gym('thumbs','happy')),
]),
reel(50,'gym-break','A short gym break doesn’t erase everything','candy','https://pubmed.ncbi.nlm.nih.gov/39364857/',[
    ('He took weeks off. Everyone told him he’d have to start from zero.', 'TIME OFF.\nBACK TO ZERO?',gym('sit','sad','hero',place='bedroom')),
    ('In a study, a training break did cost some strength and size.', 'SOME GAINS DROPPED',stage('dumbbell',palette='alarm')),
    ('When lifters came back, much of what they lost returned quickly.', 'RETRAINING BROUGHT GAINS BACK',gym('curl','happy','hero','dumbbell')),
    ('The groups ended up with similar results after the full training period.', 'SIMILAR RESULTS IN THIS STUDY',gym('flex','happy','skinny')),
    ('On your first day back, start with what you can handle now and rebuild from there.', 'START WHERE YOU ARE',gym('point','talk','coach')),
    ('Send this to someone who’s nervous about coming back.', 'SEND TO A FRIEND COMING BACK',gym('thumbs','happy')),
]),
reel(51,'protein-stopwatch','The protein stopwatch myth','sunset','https://pubmed.ncbi.nlm.nih.gov/24299050/',[
    ('He finished his last rep and started a countdown to drink protein. Does he need to race?', 'LAST REP.\nSTART THE PROTEIN TIMER?',gym('drink','shock','hero','shaker')),
    ('Protein helps build muscle, but the clock isn’t usually the biggest factor.', 'THE CLOCK ISN’T THE MAIN THING',stage('shaker')),
    ('In a review, hitting enough total protein explained much of the apparent timing benefit.', 'TOTAL PROTEIN MATTERED MORE',gym('eat','talk','hero',place='kitchen')),
    ('A meal before the gym and a meal after are different from training hungry all day.', 'WHAT YOU ATE BEFORE MATTERS TOO',gym('eat','happy','skinny',place='kitchen')),
    ('Build a routine you can keep instead of racing out of the gym to shake a bottle.', 'BUILD A ROUTINE YOU CAN KEEP',gym('point','talk','coach')),
    ('Send this to the friend who brings a stopwatch to the shaker.', 'SEND TO YOUR SHAKER FRIEND',gym('thumbs','happy')),
],series='supps'),
]
