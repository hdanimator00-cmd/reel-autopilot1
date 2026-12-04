#!/usr/bin/env python3
"""Synthesise the sound bed for a scary reel from its timing (numpy only): wind, a low drone, shot-change hits, and story
effects keyed to shot names. python3 engine/sfx.py out/<n>/timing.json out/<n>/sfx.wav <story id>"""
import json, sys, wave
import numpy as np
SR = 44100
tl = json.load(open(sys.argv[1])); dur = tl['duration']; N = int(SR * dur); out = np.zeros(N)
rng = np.random.default_rng(7); S = {l['shot']: l['t0'] for l in tl['lines']}; story = sys.argv[3] if len(sys.argv) > 3 else ''
def lp(x, a):  # one-pole low-pass
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
    return y
SPEECH = [(l['t0'] - 0.08, l['t1'] + 0.05) for l in tl['lines']]
def add(sig, t, gain=1.0):  # owner: effects never play over the narrator — a cue that lands in a line moves to the pause after it, and fades out before the next line
    for a, b in SPEECH:
        if a <= t < b: t = b; break
    nxt = min([a for a, b in SPEECH if a > t] + [N / SR]); sig = sig[:max(0, int((nxt - t) * SR))].copy()
    f = min(len(sig), int(0.15 * SR))
    if f > 0 and t + len(sig) / SR >= nxt - 0.01: sig[-f:] *= np.linspace(1, 0, f)
    i = int(t * SR); j = min(N, i + len(sig))
    if i < N: out[i:j] += sig[:j - i] * gain
def env(n, a=0.01, r=0.3):
    t = np.arange(n) / SR; e = np.minimum(1, t / a) * np.exp(-t / r); return e
# bed: wind (filtered noise, slow swell) + drone (55 and 82 Hz, beating)
t = np.arange(N) / SR
wind = lp(rng.standard_normal(N), 0.02) * (0.6 + 0.4 * np.sin(t * 0.7) ** 2); bed = wind / np.max(np.abs(wind)) * 0.02
bed += (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 82.4 * t + np.sin(t * 0.5))) * 0.01 * np.minimum(1, t / 2)
# a low hit at every shot change
for k, v in []:  # no generic shot-change hits (owner: fewer effects)
    if k == 'hook': continue
    n = int(SR * 1.2); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (48 - 10 * tt) * tt) * env(n, 0.005, 0.35) * 0.5 + lp(rng.standard_normal(n), 0.05) * env(n, 0.002, 0.08) * 0.6, v - 0.25, 0.4)
def bark(t0, k=3):
    for i in range(k):
        n = int(SR * 0.16); tt = np.arange(n) / SR; tone = np.sin(2 * np.pi * (520 + 300 * np.exp(-tt * 30)) * tt) * 0.5 + lp(rng.standard_normal(n), 0.35) * 0.6
        add(tone * env(n, 0.004, 0.06), t0 + i * 0.32, 0.5)
def howl(t0, d=3.4, g=1.0):  # a wolf howl: smooth rise, held note with vibrato, slow fall, breath, a long night-air tail, and a distant answer
    def one(d, k):
        n = int(SR * d); tt = np.arange(n) / SR; u = tt / d
        f = k * np.where(u < 0.18, 380 + 270 * np.sin(np.clip(u / 0.18, 0, 1) * np.pi / 2), np.where(u < 0.62, 650 + 50 * (u - 0.18) / 0.44, 700 - 280 * np.clip((u - 0.62) / 0.38, 0, None) ** 1.5))
        f = f + 7 * np.sin(2 * np.pi * 5.2 * tt) * np.clip((u - 0.2) * 4, 0, 1); ph = 2 * np.pi * np.cumsum(f) / SR
        sig = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.07 * np.sin(3 * ph) + lp(rng.standard_normal(n), 0.3) * 0.06
        return sig * np.minimum(1, tt / 0.22) * np.minimum(1, (d - tt) / (d * 0.35)) ** 1.3
    dry = one(d, 1.0); m = int(SR * 1.3); late = one(d * 0.85, 0.89) * 0.35; x = np.zeros(len(dry) + m + int(SR * 2.2)); x[:len(dry)] += dry; x[m:m + len(late)] += late
    ir_n = int(SR * 2.0); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 3.2); ir[0] = 0
    wet = np.fft.irfft(np.fft.rfft(x, len(x) + ir_n) * np.fft.rfft(ir, len(x) + ir_n))[:len(x)]; wet = wet / (np.max(np.abs(wet)) + 1e-9)
    add(x / np.max(np.abs(x)) * 0.75 + wet * 0.35, t0, 0.55 * g)
def heart(t0, t1):
    tt0 = t0
    while tt0 < t1:
        for o in (0, 0.22):
            n = int(SR * 0.25); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (60 - 20 * tt) * tt) * env(n, 0.004, 0.07), tt0 + o, 0.7)
        tt0 += 0.85
def scratch(t0, k=4):
    for i in range(k):
        n = int(SR * 0.45); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.3); add(x * env(n, 0.01, 0.2) * (0.6 + 0.4 * np.sin(tt * 90)), t0 + i * 0.28, 0.25)
def buzz(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 95 * tt + 0.3 * np.sin(2 * np.pi * 3 * tt))) * 0.5; add(lp(s, 0.08) * np.minimum(1, tt / 0.3) * np.minimum(1, (t1 - t0 - tt) / 0.4), t0, 0.12)
def crack(t0):
    n = int(SR * 0.18); tt = np.arange(n) / SR; x = rng.standard_normal(n); add((x - lp(x, 0.2)) * np.exp(-tt * 40) + np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 25) * 0.8, t0, 0.9)
def sting(t0):
    n = int(SR * 2.0); tt = np.arange(n) / SR; sig = sum(np.sin(2 * np.pi * f * tt) for f in (311, 329.6, 466)) / 3 * np.minimum(1, tt / 0.02) * np.exp(-tt * 1.6); add(sig, t0, 0.35)
def chime(t0):
    n = int(SR * 2.4); tt = np.arange(n) / SR; add((np.sin(2 * np.pi * 220 * tt) + 0.5 * np.sin(2 * np.pi * 440 * tt) + 0.3 * np.sin(2 * np.pi * 587 * tt)) * np.exp(-tt * 1.8), t0, 0.28)
def word_t(k, word):  # when a word is spoken (same rule as the captions), so each effect lands on its word
    L = next(l for l in tl['lines'] if l['shot'] == k); ws = L['say'].split(' '); tot = sum(len(x) + 1 for x in ws); acc = 0
    if L.get('words') and len(L['words']) == len(ws):
        for x, w in zip(ws, L['words']):
            if x.lower().strip('"\'.,!?…').startswith(word): return w[1]
    for x in ws:
        if x.lower().startswith(word): return L['t0'] + (L['t1'] - L['t0']) * acc / tot
        acc += len(x) + 1
    return L['t0']
def engine(t0, t1):  # two-stroke mower: a 26 Hz chug that cuts dead at t1 (the frame the mower stops), with a tiny cough
    n = int(SR * (t1 + 0.12 - t0)); tt = np.arange(n) / SR; ph = np.cumsum(np.full(n, 26.0)) / SR; pulse = (ph % 1) ** 6
    x = lp(lp(rng.standard_normal(n), 0.15) * pulse * 3 + np.sin(2 * np.pi * ph * 2) * 0.3, 0.2); cut = np.clip((t1 + 0.12 - t0 - tt) / 0.12, 0, 1)
    add(x * np.minimum(1, tt / 0.3) * cut, t0, 0.16 * 0.2)
def bell(t0, k=3, gap=1.25):  # deep tolls at midnight
    for i in range(k):
        n = int(SR * 4); tt = np.arange(n) / SR; sig = sum(a * np.sin(2 * np.pi * 98 * r * tt) * np.exp(-tt * d) for r, a, d in [(0.5, 0.6, 0.6), (1, 1, 0.9), (1.19, 0.5, 1.3), (1.5, 0.4, 1.6), (2.0, 0.3, 2.2), (2.74, 0.2, 3)])
        add(sig * np.minimum(1, tt / 0.004), t0 + i * gap, 0.16)
def thud(t0, g=0.8):
    n = int(SR * 0.9); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (70 - 35 * tt) * tt) * np.exp(-tt * 7) + lp(rng.standard_normal(n), 0.04) * np.exp(-tt * 18) * 1.5, t0, g)
def growl(t0, d, g=0.5, up=0.0):  # a throat rattle: low noise shaken at ~30 Hz plus a rough low tone
    n = int(SR * d); tt = np.arange(n) / SR; f0 = 72 + up * 40 * tt / d; ph = np.cumsum(f0) / SR
    rattle = 0.55 + 0.45 * np.sin(2 * np.pi * (28 + 6 * np.sin(tt * 2)) * tt); body = lp(rng.standard_normal(n), 0.03) * 4 + ((ph % 1) * 2 - 1) * 0.5
    envl = np.minimum(1, tt / 0.35) * np.minimum(1, (d - tt) / 0.5); add(lp(body * rattle, 0.12) * envl, t0, g * 0.2)
def rip(t0):  # cloth tearing: a run of bright crackly bursts
    for i in range(7):
        n = int(SR * (0.05 + 0.05 * rng.random())); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.25); add(x * (rng.random(n) > 0.6) * np.exp(-tt * 30), t0 + i * 0.07 + 0.03 * rng.random(), 0.45)
def heart_up(t0, t1, i0=1.0, i1=0.5):
    tt0 = t0
    while tt0 < t1:
        k = (tt0 - t0) / max(0.01, t1 - t0)
        for o in (0, 0.2):
            n = int(SR * 0.25); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (58 - 20 * tt) * tt) * env(n, 0.004, 0.07), tt0 + o, 0.55 + 0.35 * k)
        tt0 += i0 + (i1 - i0) * k
def swell(t1, d=1.4):  # reverse-cymbal rush into a hit at t1
    n = int(SR * d); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.2); add(x * (tt / d) ** 3, t1 - d, 0.22)
def boom(t0):
    n = int(SR * 2.5); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (55 - 25 * tt / 2.5) * tt) * np.exp(-tt * 1.6) + lp(rng.standard_normal(n), 0.02) * np.exp(-tt * 3) * 2, t0, 0.7)
def knock(t0, g=0.7):
    n = int(SR * 0.25); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * 120 * tt) * np.exp(-tt * 30) + lp(rng.standard_normal(n), 0.1) * np.exp(-tt * 60) * 1.5, t0, g)
def tap(t0, g=0.35):  # a knuckle on glass
    n = int(SR * 0.15); tt = np.arange(n) / SR; add((np.sin(2 * np.pi * 2300 * tt) * 0.4 + np.sin(2 * np.pi * 900 * tt)) * np.exp(-tt * 70), t0, g)
def coins(t0, k=6):
    for i in range(k):
        n = int(SR * 0.3); tt = np.arange(n) / SR; f = 2600 + 900 * rng.random(); add((np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.48 * tt)) * np.exp(-tt * 14), t0 + i * 0.07 + 0.03 * rng.random(), 0.12)
def slide(t0, d=1.2, g=0.25):  # a heavy door sliding
    n = int(SR * d); tt = np.arange(n) / SR; x = lp(rng.standard_normal(n), 0.04) * 3 + np.sin(2 * np.pi * 55 * tt) * 0.3; add(x * np.sin(np.pi * tt / d), t0, g)
def ding(t0, g=0.25):
    n = int(SR * 2.0); tt = np.arange(n) / SR; add((np.sin(2 * np.pi * 1318 * tt) + 0.4 * np.sin(2 * np.pi * 2636 * tt)) * np.exp(-tt * 2.5), t0, g)
def creak(t0, d=1.4, g=0.2):
    n = int(SR * d); tt = np.arange(n) / SR; f = 180 + 120 * np.sin(tt * 2.2); ph = np.cumsum(f) / SR; x = ((ph % 1) < 0.15).astype(float) - 0.15; add(lp(x, 0.25) * np.sin(np.pi * tt / d), t0, g)
def whoosh(t0, d=0.5, g=0.3):
    n = int(SR * d); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.1); add(lp(x, 0.3) * np.sin(np.pi * tt / d) ** 2, t0, g)
def scribble(t0, d, g=0.12):
    n = int(SR * d); tt = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.4); add(x * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * tt)) * np.minimum(1, (d - tt) / 0.1), t0, g)
def beep(t0, g=0.15):
    n = int(SR * 0.12); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * 1000 * tt) * np.minimum(1, (0.12 - tt) / 0.02), t0, g)
def thunk(t0, g=0.5):
    n = int(SR * 0.5); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * 50 * tt) * np.exp(-tt * 9) + lp(rng.standard_normal(n), 0.08) * np.exp(-tt * 40), t0, g)
def chime3(t0):
    for i in range(3):
        n = int(SR * 2.0); tt = np.arange(n) / SR; add((np.sin(2 * np.pi * 784 * tt) + 0.5 * np.sin(2 * np.pi * 1568 * tt)) * np.exp(-tt * 2.2), t0 + i * 0.55, 0.12)
def jingle(t0, k=5, g=0.12):  # chain links
    for i in range(k):
        n = int(SR * 0.25); tt = np.arange(n) / SR; f = 1800 + 1200 * rng.random(); add((np.sin(2 * np.pi * f * tt) + 0.6 * np.sin(2 * np.pi * f * 2.3 * tt)) * np.exp(-tt * 22), t0 + i * 0.06 + 0.02 * rng.random(), g)
def vbuzz(t0, d=0.5, g=0.18):  # a phone vibrating on wood
    n = int(SR * d); tt = np.arange(n) / SR; add(np.sign(np.sin(2 * np.pi * 150 * tt)) * lp(rng.standard_normal(n), 0.3) * ((tt % 0.25) < 0.18), t0, g)
def ring(t0, t1, g=0.1):
    tt0 = t0
    while tt0 < t1:
        n = int(SR * 0.9); tt = np.arange(n) / SR; add((np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * (tt < 0.8), tt0, g); tt0 += 2.0
def breathe(t0, t1, g=0.1):
    tt0 = t0
    while tt0 < t1:
        n = int(SR * 1.1); tt = np.arange(n) / SR; x = rng.standard_normal(n); add(lp(x - lp(x, 0.02), 0.25) * np.sin(np.pi * tt / 1.1) ** 2, tt0, g); tt0 += 1.5
def pop(t0, g=0.12):
    n = int(SR * 0.12); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * (900 + 600 * tt * 8) * tt) * np.exp(-tt * 30), t0, g)
o = [l['shot'] for l in tl['lines']]; A = {k: S[k] - 0.25 for k in o}; nxt = lambda k: A[o[o.index(k) + 1]] if o.index(k) + 1 < len(o) else dur
if story.startswith('001'):  # The chain
    jingle(word_t('hook', 'chain')); howl(word_t('night', 'full') + 0.2, 3.0, 0.55); tS = word_t('snap', 'snap'); crack(tS + 0.03); jingle(tS + 0.05, 7, 0.16)
    thud(word_t('roof', 'landed')); sk = A['sky'] + (nxt('sky') - A['sky']) * 0.2; [scratch(sk + i * (nxt('sky') - A['sky']) * 0.175, 1) for i in range(4)]
if story.startswith('002'):  # No reflection
    tK = word_t('knock', 'knocked'); [knock(tK + d) for d in (0, 0.4, 0.8)]; sting(word_t('empty', 'empty')); tM = word_t('end', 'why'); pop(tM - 0.4); pop(tM + 1.4)
if story.startswith('003'):  # The hair doll
    tD = word_t('wish', 'disappear'); whoosh(tD + 0.1, 0.6, 0.35); thunk(tD + 0.35, 0.35); tw = A['walk']
    while tw < nxt('walk') - 0.2: tap(tw, 0.12); tw += np.pi / 6
    sting(word_t('end', 'mine'))
if story.startswith('004'):  # Floor 13
    beep(word_t('press', 'pressed') + 0.4); dd = A['doors'] + (nxt('doors') - A['doors']) * 0.05; ding(dd - 0.3); slide(dd, 1.6); tS = word_t('end', 'stepped'); slide(tS + 0.6, 1.6); sting(word_t('end', 'thanks'))
if story.startswith('005'):  # Under the bed
    vbuzz(word_t('hook', 'lit')); vbuzz(word_t('second', 'arrived')); tN = word_t('breath', 'breathing'); breathe(tN, nxt('breath')); sting(word_t('end', 'under'))
if story.startswith('008'):  # Third kid
    bell(word_t('ask', 'midnight') - 0.1, 2, 1.1); tT = word_t('three', 'three'); [creak(tT + d - 0.1, 0.5, 0.12) for d in (0.4, 0.8, 1.2)]; tK = word_t('end', 'kids'); sting(tK)
if story.startswith('009'):  # Wendigo
    tP = word_t('phone', 'phone'); ring(tP, nxt('phone') + 0.3); sting(word_t('end', 'laughed')); tK = word_t('knock', 'knocked'); [knock(tK + d) for d in (0, 0.45, 0.9)]
if story.startswith('010'):  # Churel
    sting(word_t('back', 'backwards'))
if story.startswith('013'):  # The quiet street
    whoosh(word_t('mum', 'shut') - 1.4, 1.4, 0.2); heart_up(A['garden'] + 0.2, nxt('garden') + 0.2, 1.0, 0.6); sting(word_t('end', 'me')); boom(word_t('end', 'me') + 0.1)
if story[:3] in ('001', '002', '004', '008', '009', '010'):  # the jump scare after the last line
    jt = tl['lines'][-1]['t1'] + 0.45; sting(jt); boom(jt)
if story.startswith('100'):  # The Witch's Second Wish (long-form): few cues, all in the pauses
    whoosh(word_t('deal06', 'disappear') + 0.2, 0.6, 0.3); thunk(word_t('deal06', 'disappear') + 0.5, 0.3)
    creak(A['woods11'] + 0.3, 1.4, 0.18); sting(word_t('jars09', 'she')); whoosh(word_t('offer08', 'candles'), 0.6, 0.3)
    tw = A['choice07']
    while tw < nxt('choice07'): tap(tw, 0.08); tw += 0.45
    fire_n = int(SR * 3); x = rng.standard_normal(fire_n); add(lp(x, 0.08) * (0.5 + 0.5 * (rng.random(fire_n) > 0.995)), A['trick04'], 0.25)
    thunk(word_t('trick08', 'shut'), 0.35); sting(word_t('morning07', 'doll')); boom(word_t('morning11', 'hers')); howl(tl['lines'][-1]['t1'] + 0.6, 3.0, 0.5)
if story.startswith('101'):  # The Chain (long-form): few cues, in the pauses
    tk = A['borrow01'] + 0.2; [knock(tk + d, 0.5) for d in (0, 0.4, 0.8)]; jingle(word_t('borrow05', 'dog')); jingle(word_t('borrow07', 'chain'), 7, 0.14)
    scratch(word_t('sounds02', 'dragging'), 2); howl(word_t('sounds03', 'howl') + 0.3, 3.0, 0.45); thud(word_t('night05', 'burst'), 0.6)
    thud(word_t('roof02', 'landed'), 0.8); sk = A['roof04']; [scratch(sk + 0.4 + i * 0.5, 1) for i in range(4)]; sting(word_t('roof07', 'chain'))
    jingle(word_t('dad03', 'chain'), 8, 0.16); sting(word_t('morning07', 'two')); ln = tl['lines'][-1]['t1']; howl(ln + 0.8, 3.2, 0.5); howl(ln + 1.6, 3.0, 0.3)
if story.startswith('102'):  # No Reflection (long-form)
    tk = word_t('knock02', 'knocked'); [knock(tk + d, 0.55) for d in (0, 0.5, 1.0)]; [knock(A['knock03'] + d, 0.5) for d in (0.2, 0.9, 1.6)]
    sting(word_t('mirror04', 'empty')); boom(word_t('smile03', 'needles')); vbuzz(word_t('morning02', 'buzzed')); pop(A['morning03'] + 0.05); pop(A['morning05'] + 0.05)
    whoosh(A['morning06'] + 0.1, 1.4, 0.25); sting(word_t('morning08', 'outside')); ln = tl['lines'][-1]['t1']; boom(ln + 0.6)
if story.startswith('103'):  # The Babysitter (long-form): few cues, all in the gaps
    growl(word_t('dog02', 'growled'), 1.2, 0.5); creak(word_t('hum03', 'opened'), 1.4, 0.25); sting(word_t('hum05', 'red')); sting(word_t('photo04', 'clara'))
    thunk(word_t('mum03', 'closed'), 0.5); slide(word_t('night02', 'pushed'), 1.2, 0.25); boom(word_t('end02', 'which')); ln = tl['lines'][-1]['t1']; sting(ln + 1.0)
if story.startswith('104'):  # Floor 13 (long-form): few cues, all in the gaps
    ding(word_t('n04', 'down'), 0.25); thunk(word_t('n04', 'down') + 0.4, 0.4); slide(word_t('d01', 'opened'), 1.2, 0.25); sting(word_t('c04', 'everyone'))
    sting(word_t('t03', 'hale')); slide(word_t('e01', 'slammed'), 0.6, 0.3); [knock(word_t('x03', 'knock') + d, 0.4) for d in (0, 0.6)]; ln = tl['lines'][-1]['t1']; ding(ln + 0.2, 0.25)
if story.startswith('105'):  # Under the Bed (long-form)
    vbuzz(word_t('o01', 'buzzed')); vbuzz(word_t('w01', 'buzz')); vbuzz(word_t('t02', 'buzzed')); breathe(word_t('t03', 'breathing'), word_t('t03', 'breathing') + 2.0, 0.12)
    sting(word_t('t06', 'open')); boom(word_t('t07', 'under')); vbuzz(word_t('e05', 'sent')); ln = tl['lines'][-1]['t1']; sting(ln + 0.45)
if story.startswith('106'):  # Third Kid (long-form)
    [creak(word_t('m01', 'feet') + d, 0.3, 0.12) for d in (0, 0.5)]; sting(word_t('g04', 'attic')); sting(word_t('n03', 'two')); creak(word_t('f02', 'creaked'), 1.6, 0.25)
    thud(word_t('f04', 'out'), 0.6); boom(word_t('f05', 'found')); ln = tl['lines'][-1]['t1']; sting(ln + 0.45)
if story.startswith('107'):  # The Wendigo (long-form)
    vbuzz(word_t('y05', 'rang')); sting(word_t('y07', 'laughed')); [knock(word_t('d01', 'knock') + d, 0.55) for d in (0, 0.45, 0.9)]
    slide(word_t('d06', 'bolt'), 0.4, 0.2); sting(word_t('d05', 'shaking')); boom(word_t('e04', 'snow')); ln = tl['lines'][-1]['t1']; sting(ln + 0.45)
if story.startswith('108'):  # The Churel (long-form)
    sting(word_t('a03', 'pointing')); jingle(word_t('k03', 'anklets'), 6, 0.12); jingle(word_t('k03', 'closer'), 8, 0.16); sting(word_t('t04', 'backwards'))
    jingle(word_t('u01', 'anklets'), 8, 0.14); boom(word_t('h03', 'backwards')); jingle(word_t('h05', 'jingled'), 6, 0.14); thunk(word_t('h05', 'shut'), 0.5); ln = tl['lines'][-1]['t1']; sting(ln + 0.45)
if story.startswith('109'):  # The Quiet Street (long-form): almost silent on purpose
    sting(word_t('m04', 'facing')); sting(word_t('w03', 'stopped')); [tap(word_t('h03', 'tapped') + d, 0.4) for d in (0, 0.35, 0.7)]
    creak(word_t('n02', 'opened'), 1.2, 0.2); boom(word_t('n04', 'facing')); sting(word_t('e04', 'nothing')); ln = tl['lines'][-1]['t1']; sting(ln + 0.45)
if story.startswith('110'):  # Nale Ba
    tk = word_t('hook', 'knocks'); [knock(tk + d) for d in (0, 0.35, 0.7)]; scribble(word_t('chalk', 'nale') - 1.0, 1.0); tk = word_t('knock', 'three'); [knock(tk + d) for d in (0, 0.4, 0.8)]; creak(word_t('end', 'door') + 0.3, 0.9, 0.25); sting(word_t('end', 'door') + 0.2)
if story.startswith('111'):  # The smiling man
    sting(word_t('hook', 'saw')); heart_up(A['run'] + 0.2, nxt('run') + 0.2, 0.8, 0.35); sting(word_t('run', 'ran')); creak(word_t('end', 'then'), 1.0, 0.2); boom(word_t('end', 'hallway'))
if story.startswith('112'):  # The Rake
    creak(word_t('hook', 'standing'), 1.2, 0.18); scratch(word_t('crawl', 'crawled'), 3); whoosh(word_t('crawl', 'ran'), 0.8, 0.35); breathe(word_t('whisper', 'whispers'), nxt('whisper') + 0.2, 0.14); sting(word_t('end', 'bed'))
if story.startswith('113'):  # Bhangarh
    boom(word_t('hook', 'sunset')); crack(word_t('rock', 'crushed')); thud(word_t('rock', 'crushed') + 0.05); sting(word_t('curse', 'cursed')); tA = word_t('end', 'anklets'); [jingle(tA + d, 6, 0.13) for d in (0, 0.7, 1.4)]
if story.startswith('114'):  # No 13th floor
    ding(word_t('hook', 'stops')); slide(word_t('hook', 'stops') + 0.2, 1.4); thunk(word_t('stop', 'stopped')); [beep(word_t('boy', w)) for w in ('eight', 'nine', 'ten')]; slide(word_t('boy', 'ten') + 0.3, 1.2); sting(word_t('end', 'welcome'))
if story.startswith('115'):  # Mothman
    sting(word_t('hook', 'red')); boom(word_t('hook', 'fell')); whoosh(word_t('saw', 'wings'), 0.9, 0.35); heart_up(A['chase'] + 0.2, nxt('chase'), 0.8, 0.4); crack(word_t('fall', 'collapsed')); boom(word_t('fall', 'collapsed') + 0.1); sting(word_t('end', 'warn'))
if story.startswith('116'):  # Bell Witch
    crack(word_t('hook', 'slapped') + 0.15); scratch(word_t('noise', 'gnawing'), 3); [jingle(word_t('noise', 'chains') + d, 7, 0.14) for d in (0, 0.5)]; crack(word_t('betsy', 'slapped') + 0.15); crack(word_t('betsy', 'slapped') + 0.8); bell(word_t('dose', 'morning'), 2, 1.2); sting(word_t('end', 'sing'))
batch_prop = {
    '117': 'ferry', '118': 'radio', '119': 'snow', '120': 'box',
    '121': 'candle', '122': 'screen', '123': 'bus', '124': 'well',
    '125': 'clock', '126': 'coat', '127': 'photo', '128': 'shadow',
    '129': 'rain', '130': 'key', '131': 'tape', '132': 'book',
    '133': 'ticket', '134': 'washer', '135': 'frame',
}.get(story[:3])
if batch_prop:
    cues = {
        'ferry': creak, 'radio': vbuzz, 'snow': scratch, 'box': knock,
        'candle': whoosh, 'screen': vbuzz, 'bus': ding, 'well': jingle,
        'clock': tap, 'coat': rip, 'photo': thunk, 'shadow': whoosh,
        'rain': tap, 'key': coins, 'tape': beep, 'book': slide,
        'ticket': chime, 'washer': thunk, 'frame': crack,
    }
    cue = cues[batch_prop]
    for shot in ('hook', 'clue'):
        line = next(l for l in tl['lines'] if l['shot'] == shot)
        cue(line['t1'] + 0.08)
    sting(tl['lines'][-1]['t1'] + 0.24)
    if batch_prop in ('ferry', 'well', 'screen', 'frame'):
        boom(tl['lines'][-1]['t1'] + 0.25)
if story[:3] in ('110', '111', '112', '113', '114', '115', '116'):  # a hit on the jump scare after the last line
    jt = tl['lines'][-1]['t1'] + 0.45; sting(jt); boom(jt)
# two stems: the cues (sfx.wav, kept punchy) and the bed (bed.wav, quiet and ducked under the voice)
for arr, path in ((out, sys.argv[2]), (bed, sys.argv[2].replace('sfx.wav', 'bed.wav'))):
    arr = arr / max(1e-6, np.max(np.abs(arr))) * 0.8
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((arr * 32767).astype(np.int16).tobytes())
print('sfx', sys.argv[2], round(dur, 2), 's')
