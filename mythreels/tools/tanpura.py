#!/usr/bin/env python3
"""A soft tanpura drone (Pa Sa Sa low-Sa, C#, 2.4 s cycle) as the music bed of a reel, made with ffmpeg; no API.

Usage: python3 tools/tanpura.py OUT_DIR SECONDS [GAIN_DB]   writes OUT_DIR/music.mp3 and OUT_DIR/music.json
Used by produce.py when meta.json has "bed": "tanpura" (Ek Chaupai Roz v2, owner 5 Dec 2026).
"""
import json, os, subprocess, sys

out, dur = sys.argv[1], float(sys.argv[2]); gain = float(sys.argv[3]) if len(sys.argv) > 3 else 1
E = '+'.join(f"exp(-1.1*mod(t+2.4-{o},2.4))*(sin(2*PI*{f}*t)+0.6*sin(4*PI*{f}*t+0.3)+0.45*sin(6*PI*{f}*t)+0.3*sin(8*PI*{f}*t)+0.2*sin(10*PI*{f}*t)+0.12*sin(12*PI*{f}*t))"
             for f, o in ((207.65, 0), (277.18, 0.6), (277.18, 1.2), (138.59, 1.8)))
os.makedirs(out, exist_ok=True)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', f"aevalsrc='0.08*({E})':s=48000:d={dur + 1:.2f}",
                '-af', 'lowpass=f=3500,aecho=0.8:0.7:60|120:0.3|0.2,afade=t=in:d=1', '-ac', '2', '-b:a', '160k', os.path.join(out, 'music.mp3')], check=True)
json.dump({'gain': gain, 'source': 'tanpura.py'}, open(os.path.join(out, 'music.json'), 'w'))
print('tanpura bed', os.path.join(out, 'music.mp3'))
