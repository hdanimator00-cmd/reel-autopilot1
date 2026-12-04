from week4_18dec import reel, gym, stage


def on_bench(pose, face='talk', char='hero', cam='mid'):
    scene = gym(pose, face, char, cam=cam)
    scene['who'][0][3:] = [1.6, -1.6, -.5, None, .18]
    return scene

REELS = [
reel(52,'weekly-set-split','Three gym days or two? Count the sets','sunset','https://pubmed.ncbi.nlm.nih.gov/30558493/',[
('He added a gym day. But his coach erased two sets from Monday. Why?', 'ADDED A DAY.\nERASED TWO SETS.',gym('shock','shock')),
('He moved two sets to Friday. The weekly total stayed the same.', 'TWO SETS MOVED TO FRIDAY',stage(comparison=[['Example',1.2,'cyan'],['Example',1.2,'gold']])),
('In a review, training more often made little difference to muscle growth when weekly volume matched.', 'SAME WEEKLY WORK, SIMILAR GROWTH',gym('curl','talk',prop='dumbbell')),
('The extra day gives those sets somewhere to go when Monday is packed.', 'SPREAD THE WORK OUT',gym('point','talk','coach')),
('Send this to the friend rearranging their split.', 'SEND TO YOUR GYM PARTNER',gym('thumbs','happy')),
]),
reel(53,'slow-motion-reps','The rep that takes ten seconds','lime','https://pubmed.ncbi.nlm.nih.gov/25601394/',[
('He took ten seconds to curl once. Did he buy himself more muscle?', 'TEN SECONDS.\nONE CURL.',gym('curl','pain',prop='dumbbell')),
('That slow rep feels harder because the set keeps going.', 'THE SET FEELS LONGER',gym('curl','talk',prop='dumbbell')),
('But a review found muscle growth across a wide range of rep speeds.', 'MUSCLE GREW AT MANY SPEEDS',gym('curl','happy','skinny','dumbbell',cam='close')),
('Very slow reps didn’t show an advantage. Pick a pace where you can control the weight.', 'CONTROL THE WEIGHT',gym('point','talk','coach')),
('Send this to someone who counts every second.', 'SEND TO A SLOW REP FAN',gym('thumbs','happy')),
]),
reel(54,'machines-v-free-weights','Who gets stronger, machine or free weights?','candy','https://pubmed.ncbi.nlm.nih.gov/37582807/',[
('Put the machine lifter under a barbell. Then put the barbell lifter on the machine.', 'SWAP THEIR EQUIPMENT.',on_bench('bench','shock')),
('The winner can change with the test. Strength is partly practice on that movement.', 'THE TEST CAN CHANGE THE WINNER',gym('press','talk',prop='dumbbell')),
('A review found similar muscle growth, with strength gains favoring the equipment people trained on.', 'STRENGTH FOLLOWS THE TEST',on_bench('bench','happy','skinny',cam='wide')),
('If there’s a lift you want to get better at, make room to practice it.', 'PRACTICE THE LIFT YOU WANT',gym('point','talk','coach')),
('Send this to the friend who refuses to touch a machine.', 'SEND TO YOUR GYM PARTNER',gym('thumbs','happy')),
]),
reel(55,'hidden-triceps-sets','The triceps sets missing from your log','sunset','https://pubmed.ncbi.nlm.nih.gov/41343037/',[
('His notebook says zero triceps sets. His elbows have a different story.', 'ZERO TRICEPS SETS?\nCHECK HIS BENCH.',on_bench('bench','shock')),
('On the bench press, the triceps help straighten the elbow.', 'TRICEPS HELP EXTEND THE ELBOW',gym('press','talk',prop='dumbbell')),
('Researchers got a better fit when they gave indirect work partial credit.', 'INDIRECT WORK CAN COUNT',stage('dumbbell')),
('So look at your presses before assuming your arms got no work at all.', 'CHECK THE REST OF YOUR SESSION',gym('point','talk','coach')),
('Send this to the friend adding another arm day.', 'SEND TO AN ARM DAY FAN',gym('thumbs','happy')),
]),
reel(56,'more-sets-less-return','What happens when you double your sets?','lime','https://pubmed.ncbi.nlm.nih.gov/41343037/',[
('He doubled his sets and expected twice the gains. Look at what happened to the curve.', 'DOUBLE THE SETS.\nDOUBLE THE GAINS?',gym('curl','shock',prop='dumbbell')),
('Across studies, more weekly sets generally meant more muscle growth.', 'MORE SETS CAN HELP',gym('curl','happy','skinny','dumbbell',cam='close')),
('But the gains per additional set got smaller as volume climbed.', 'SMALLER RETURNS / ILLUSTRATION',stage(comparison=[['Example',1.65,'cyan'],['Example',1.1,'gold'],['Example',.62,'violet']])),
('Judge changes across weeks. Add work you can recover from and repeat.', 'TRACK WHAT YOU CAN REPEAT',gym('point','talk','coach')),
('Send this to your friend who keeps adding sets.', 'SEND TO YOUR GYM PARTNER',gym('thumbs','happy')),
]),
reel(57,'squeezing-the-biceps','Does thinking about the muscle change anything?','candy','https://pubmed.ncbi.nlm.nih.gov/29533715/',[
('Same curl. One lifter thinks about the dumbbell. The other thinks about his biceps.', 'SAME CURL.\nDIFFERENT THOUGHT.',gym('curl','shock',prop='dumbbell')),
('In one small study, focusing on the muscle helped biceps growth more.', 'ONE STUDY / BICEPS GREW MORE',gym('flex','happy')),
('But they didn’t see the same clear advantage for the quadriceps.', 'THE LEGS DIDN’T MATCH',gym('squat','talk')),
('Try the cue on curls if it helps you do them consistently.', 'TRY A CUE YOU CAN REPEAT',gym('point','talk','coach')),
('Send this to the friend who calls every cue pointless.', 'SEND TO YOUR CURL PARTNER',gym('thumbs','happy')),
]),
reel(58,'overhead-triceps','One elbow move changed the triceps result','sunset','https://pubmed.ncbi.nlm.nih.gov/35819335/',[
('Same lifter. Same elbow movement. One hand starts overhead and gets a different result.', 'SAME ELBOW MOVE.\nHAND OVERHEAD.',gym('press','shock',prop='dumbbell')),
('In one study, people trained one arm overhead and the other by their side.', 'ONE PERSON / BOTH POSITIONS',gym('curl','talk',prop='dumbbell')),
('The overhead cable extensions produced more triceps growth, even with lighter weights.', 'OVERHEAD GREW MORE IN THE STUDY',gym('press','happy','skinny','dumbbell',cam='close')),
('The long head crosses the shoulder, so raising the arm changes its starting length.', 'THE SHOULDER CHANGES THE START',gym('point','talk','coach')),
('Send this to your push day partner.', 'SEND TO YOUR PUSH DAY PARTNER',gym('thumbs','happy')),
]),
reel(59,'seated-leg-curl','Why the seat changed the leg curl','lime','https://pubmed.ncbi.nlm.nih.gov/33009197/',[
('Two leg curls look identical from the knee down. Look at the hips.', 'SAME KNEE MOTION.\nLOOK AT THE HIPS.',on_bench('sit','shock')),
('When you sit upright, the hip starts bent, stretching most of the hamstrings.', 'BENT HIP / LONGER HAMSTRINGS',on_bench('sit')),
('In one study the seated curl grew the hamstrings more overall than the lying curl.', 'SEATED GREW MORE IN THIS STUDY',on_bench('sit','happy','skinny',cam='close')),
('If your gym has both machines, now you know what the seat changes.', 'THE SEAT CHANGES THE START',gym('point','talk','coach')),
('Send this to someone before leg day.', 'SEND BEFORE LEG DAY',gym('thumbs','happy')),
]),
reel(60,'standing-calves','The calf raise where bending the knee matters','candy','https://pubmed.ncbi.nlm.nih.gov/38156065/',[
('His heels did the same thing twice. Why did one version grow more calf?', 'SAME HEEL RAISE.\nDIFFERENT KNEE.',gym('squat','shock')),
('In a study, people trained one calf standing and the other seated.', 'ONE LEG IN EACH POSITION',on_bench('sit')),
('Standing grew the gastrocnemius more. The deeper soleus grew similarly in both.', 'OUTER CALF / DEEPER CALF',gym('point','talk','coach',cam='close')),
('The gastrocnemius crosses your knee, so bending the knee changes its length.', 'THE KNEE CHANGES THE START',gym('point','talk','coach')),
('Send this to the friend who skips calves.', 'SEND TO YOUR LEG DAY PARTNER',gym('thumbs','happy')),
]),
]
