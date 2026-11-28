#!/usr/bin/env python3
"""Cut vertical 9:16 Shorts from the rendered film: the 16:9 picture large in the middle over a blurred copy of itself,
a hook title on top, word-by-word captions below (current word in yellow), an end card pointing to the full film.

  python cinema/engine/shorts.py        -> out/doom-film/shorts/short1.mp4 ... (1080x1920, < 30 MB each)
"""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parents[2]
FILM = ROOT / 'out' / 'doom-film'; OUT = FILM / 'shorts'; OUT.mkdir(exist_ok=True)
TIM = ROOT / 'out' / 'doom-voice-kit-caspian' / 'output'
# (chapter, start, end, title lines)
SHORTS = [
    (5, 87.2, 114.9, ['HE FORGED', 'HIS OWN FACE']),
    (7, 125.2, 171.8, ['HE BECAME GOD', '…AND STILL LOST']),
    (8, 105.5, 134.8, ['3 WORDS', 'HE NEVER SAID']),
    (1, 0.0, 33.9, ["HE BEAT EARTH'S", 'GREATEST HEROES']),
    (1, 33.8, 54.5, ['FROM ORPHAN', 'TO TYRANT']),
]
ts = lambda t: '%d:%02d:%05.2f' % (t // 3600, t % 3600 // 60, t % 60)


def ass(ch, a, b, title, path):
    words = [w for s in json.load(open(TIM / f'chapter_{ch:02d}_timings.json', encoding='utf-8'))['scenes'] for w in s['words'] if a <= w['start'] < b]
    dur = b - a
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Impact,118,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,7,4,8,60,60,190,1
Style: Accent,Impact,118,&H009AFF5D,&H009AFF5D,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,7,4,8,60,60,330,1
Style: Cap,Impact,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,3,2,70,70,400,1
Style: End,Impact,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&HA0000000,0,0,0,0,100,100,1,0,3,6,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = [f"Dialogue: 0,{ts(0)},{ts(dur)},Title,,0,0,0,,{{\\fad(250,0)}}{title[0]}", f"Dialogue: 0,{ts(0)},{ts(dur)},Accent,,0,0,0,,{{\\fad(250,0)}}{title[1]}"]
    for i, w in enumerate(words):   # chunks of 3 words, the spoken one in yellow
        c0 = i - i % 3; chunk = words[c0:c0 + 3]; t0 = w['start'] - a; t1 = (words[i + 1]['start'] - a) if i + 1 < len(words) and i + 1 < c0 + 3 else min(dur, w['end'] - a + 0.35)
        txt = ' '.join(('{\\c&H00D2FF&}' + x['word'].upper() + '{\\c&HFFFFFF&}') if x is w else x['word'].upper() for x in chunk)
        ev.append(f"Dialogue: 1,{ts(t0)},{ts(max(t0 + 0.05, t1))},Cap,,0,0,0,,{txt}")
    ev.append(f"Dialogue: 2,{ts(dur - 2.2)},{ts(dur)},End,,0,0,0,,{{\\fad(200,0)}}FULL STORY ON THE CHANNEL")
    path.write_text(head + '\n'.join(ev) + '\n', encoding='utf-8')


for n, (ch, a, b, title) in enumerate(SHORTS, 1):
    sub = OUT / f'short{n}.ass'; ass(ch, a, b, title, sub); dur = b - a
    vb = int(26 * 8 * 1024 / dur - 128)
    fc = ("[0:v]crop=1920:804:0:138,split[a][b];"
          "[a]scale=-2:1920,crop=1080:1920,boxblur=24:2,eq=brightness=-0.18[bg];"
          "[b]crop=1340:804:290:0,scale=1080:-2[fg];"
          "[bg][fg]overlay=0:(H-h)/2-60,subtitles=" + sub.name + f",fade=t=out:st={dur - 0.4:.2f}:d=0.4[v]")
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.2f}', '-t', f'{dur:.2f}', '-i', str(FILM / f'ch{ch:02d}.mp4'), '-filter_complex', fc, '-map', '[v]', '-map', '0:a',
           '-af', f'afade=t=in:d=0.25,afade=t=out:st={dur - 0.5:.2f}:d=0.5', '-c:v', 'h264_nvenc', '-preset', 'p6', '-b:v', f'{vb}k', '-maxrate', f'{vb}k', '-bufsize', f'{vb * 2}k',
           '-c:a', 'aac', '-b:a', '128k', '-r', '24', str(OUT / f'short{n}.mp4')]
    subprocess.run(cmd, check=True, cwd=OUT); print(OUT / f'short{n}.mp4', round(dur, 1), 's')
