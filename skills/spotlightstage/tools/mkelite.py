#!/usr/bin/env python3
"""Make an Elite Spotlight Stage style from a short story file (18 Nov 2026, owner: 7 new Elite reels with the new kit).
  python3 tools/mkelite.py src/<film>.js          -> styles/<film>.js
The stage rig (curtains, lamps, beams, dust, boards, cut-out machinery, easel) is taken unchanged from styles/elite-hetty.js; the story
file only gives:
  //@CARDS   the easel cards, one per beat: [{ place, lines: [a, b] } | { place, count: [[N, one, many]], sub, pre }]  (5 cards: hook + 4 beats)
  //@ART     JS run inside build(): build the scenery with cutout()/hung()/onSlot()/flat() and P = the PROPS library, and define
             const ACT = { update(t), follow(t) -> [x,y,z], spot2(t) -> [[x,y,z], level] | null, top(t) -> [[x,y,z], level],
                           horizon(t) -> 0..1, tints: [5 wash colours], music: [[chord], [chord]] }
  //@SOUND   JS run inside sound(k): the film's own effects (CUE.c1..c4 are the beat starts, D the length)
Beat times come from the real voice (globalThis.FILM_CUE: lines 2-5 start the 4 beats)."""
import pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1]); name = src.stem
parts = dict(re.findall(r'//@(\w+)\n(.*?)(?=\n//@\w+\n|\Z)', src.read_text(), re.S))
H = (R / 'styles' / 'elite-hetty.js').read_text().split('\n')
line = lambda a, b: '\n'.join(H[a - 1:b])   # 1-based, inclusive
head = f"""{{
  // Spotlight Stage, vertical 1080x1920. Elites Endgame: {name} (made with tools/mkelite.py from src/{name}.js; rig from elite-hetty.js).
  const CARDS = {parts['CARDS'].strip()};
  const FC = globalThis.FILM_CUE, Lc = FC && FC.lines;
  const CUE = Lc ? {{ c1: Lc[1], c2: Lc[2], c3: Lc[3], c4: Lc[4], c5: Lc[5] || FC.duration - 3 }} : {{ c1: 4, c2: 10, c3: 16, c4: 22, c5: 30 }};
  const D = FC ? FC.duration : 34;

  registerStyle({{
    id: 'spotlight-stage-{name}', name: 'Spotlight Stage: {name}', duration: D, voiceover: true,"""
rig = line(23, 233)   # fonts, render settings, build(): stage, beams, lamps, dust, curtains, boards, cut-out helpers
HELPERS = r'''      // story helpers: H() hangs a cut-out on rods; fly() flies it in from above at tin and out at tout; slideX() runs a slot actor in from a wing;
      // walls(paint) makes a backdrop sawn into two flats that part (part(t, u)); sizes are stage units (opening ~5 wide, floor y 0)
      const H = (items, z, rods = [[0, 0.6]], seed = 90, res = 260) => hung(cutout(items, { seed, res }), z, rods);
      const A = (h, o, seed = 80, wing = -1) => onSlot(cutout(fig(h, o), { seed, res: 300 }), Z.crowd, wing, 0.45);
      const fly = (g, t, x, y, tin, tout, o = {}) => { const a = seg(t, tin, tin + (o.dur || 0.6), o.ease || E.out), b = tout == null ? 0 : seg(t, tout, tout + 0.5, E.in);
        g.position.set(x, y + (o.drop || 7) * (1 - a) + 8 * b, g.position.z); g.rotation.z = (o.sway == null ? 0.03 : o.sway) * Math.sin(t * 1.3 + x); g.visible = a > 0.001 && b < 0.999; return a * (1 - b); };
      const slideX = (g, t, x, tin, tout, from = -6, to = -6) => { const a = seg(t, tin, tin + 1.1, E.outQuint), b = tout == null ? 0 : seg(t, tout, tout + 1.0, E.in); g.position.x = from + (x - from) * a + (to - x) * b; g.visible = a > 0.001 && b < 0.999; if (g.userData.card) g.userData.card.rotation.z = 0.02 * Math.sin(t * 2 + x); };
      const WALLW = 3.2, SPLIT = 0.3;
      const walls = (paint, z = Z.far, seed = 2) => { const L = cutout([{ draw: paint }, { pts: rect(-WALLW, 0, SPLIT, 8.6) }], { res: 150, seed }); L.position.z = z; const R = cutout([{ draw: paint }, { pts: rect(SPLIT, 0, WALLW, 8.6) }], { res: 150, seed: seed + 1 }); R.position.z = z + 0.004;
        return { L, R, part(t, tin, dur = 1.1) { const u = seg(t, tin, tin + dur, E.inOut); L.position.x = -4.2 * u; R.position.x = 4.2 * u; L.visible = R.visible = u < 0.999; return u; } }; };
'''
art = f"""      // ------------------------------------------------------------ ART ({name})
      const SKINC = '#e0ad86', GOLD = '#c99a3a', CRIMSON = '#9a1424';
      const P = PROPS({{ rect, ell, round, strip, label, INK, SKINC, TAU }});
      const fig = (h, o) => P.person(h, o);
{HELPERS}{parts['ART'].rstrip()}
"""
easel = line(293, 316).replace("c.fillText('$' + n, x + 40, y + 10)", "c.fillText((card.pre == null ? '$' : card.pre) + n, x + 40, y + 10)").replace("{ x: 0.7, w: 2.5, h: 1.18, y: 0.32, tilt: -0.1 }", "{ x: 0.42, w: 2.3, h: 1.1, y: 0.62, tilt: -0.1 }")   # the easel fix from elite-trouble (card was cut at the right edge)
mid = """      const CARD_PULL = [CUE.c1, CUE.c2, CUE.c3, CUE.c4], shownN = {};
      const rgb = (h) => new THREE.Color(h).toArray(), mix3 = (a, b, k) => [K.lerp(a[0], b[0], k), K.lerp(a[1], b[1], k), K.lerp(a[2], b[2], k)];
      const WARM = rgb('#ffe2bd'), AMBER = rgb('#ffc98a'), STEEL = rgb('#9ab4e8'), WHITE = rgb('#f4f1ea');
      const inOff = (t, tin, tout, dir = 1, dist = 12) => dist * dir * (1 - seg(t, tin, tin + 1.2, E.outQuint)) - (tout == null ? 0 : dist * dir * seg(t, tout, tout + 1.0, E.in));
      const cam = {
        pos: K.path([[0, [0.05, 3.3, 10.6]], [CUE.c1, [0.05, 3.5, 11.6]], [CUE.c2 + 1, [0.0, 3.8, 12.8]], [CUE.c4 + 1, [0.05, 3.85, 13.0]], [D, [0.0, 3.4, 11.4]]]),
        aim: K.path([[0, [0.0, 3.0, -1.4]], [CUE.c1, [0.0, 3.3, -1.4]], [CUE.c2 + 1, [0.0, 3.6, -1.4]], [CUE.c4 + 1, [0.05, 3.6, -1.4]], [D, [0.0, 3.1, -1.4]]]),
      };
      const TINT = (ACT.tints || ['#ffd890', '#ffe2bd', '#d0d4dc', '#b8e8b0', '#9ab4e8']).map(rgb);
      const washTint = K.track([[0, TINT[0]], [CUE.c1, TINT[0]], [CUE.c1 + 0.8, TINT[1]], [CUE.c2, TINT[1]], [CUE.c2 + 0.8, TINT[2]], [CUE.c3, TINT[2]], [CUE.c3 + 0.8, TINT[3]], [CUE.c4, TINT[3]], [CUE.c4 + 0.8, TINT[4]]]);
      const washLevel = K.track([[0, 0.5], [CUE.c1 + 0.8, 0.5], [CUE.c2 + 0.8, 0.38], [CUE.c4 + 1.0, 0.5]]);

      const MOT = globalThis.MOTION_BUILD ? MOTION_BUILD({ THREE, K, camera, cutout, hung, Z, cam, PROPS: globalThis.PROPS, rect, ell, round, strip, label, INK, props: ACT.props !== false }) : null;   // motion layer (lib/motion.js)
      return {
        update(t) {
          K.look(camera, cam.pos(t), cam.aim(t)); K.focus(camera, [0, 3.4, -1.4], 0.008);
          if (MOT) MOT.update(t);
          ACT.update(t);
          cards.forEach((m, i) => { m.position.x = i < CARD_PULL.length ? 5 * seg(t, CARD_PULL[i], CARD_PULL[i] + 0.5, E.in) : 0; });
          CARDS.forEach((cd, i) => { if (!cd.count || !i) return; const st = CARD_PULL[i - 1], n = Math.round(cd.count[0][0] * seg(t, st + 0.3, st + 2.8, E.out));
            if (shownN[i] !== n) { shownN[i] = n; cards[i].userData.tex.redraw((c, W, H) => drawCard(c, W, H, cd, [n])); } });
          follow.set(ACT.follow(t), 1.0, { color: WARM, angle: 0.09 });
          const s2 = ACT.spot2 ? ACT.spot2(t) : null; follow2.set(s2 ? s2[0] : [0, 4, Z.will], s2 ? s2[1] : 0, { color: WHITE, angle: 0.11, reach: 1.2 });
          const wl = washLevel(t), wc = washTint(t); wash.forEach((L, i) => L.set([(i ? -1 : 1) * 1.2, 3.0, -1.6], wl, { color: wc }));
          const tp = ACT.top(t); top.set(tp[0], tp[1], { color: AMBER, reach: 1.6 });
          cardLamp.set([EASEL.x, EASEL.y + EASEL.h / 2, Z.easel], 0.62, { color: WARM });
          const hz = ACT.horizon ? ACT.horizon(t) : 0; horizon.forEach((l) => { l.intensity = 2.2 * hz; l.color.setRGB(STEEL[0], STEEL[1], STEEL[2]); });
"""
tail_upd = line(360, 363)   # lamps/dust uniforms, dustU.uTime, close update
sound = f"""      }};
    }},

    sound(k) {{
      k.bed('room', 0, D, {{ gain: 0.8 }}); k.bed('vinyl', 0, D, {{ gain: 0.6 }});
      const MUS = {parts.get('MUSIC', "[['A3', 'E4', 'C5', 'G4'], ['F3', 'C4', 'A4', 'E5']]").strip()};
      k.music('pad', 0, CUE.c4, {{ bpm: 60, chords: [MUS[0]], gain: 0.7 }}); k.music('pad', CUE.c4, D, {{ bpm: 60, chords: [MUS[1]], gain: 0.75 }});
      [CUE.c1, CUE.c2, CUE.c3, CUE.c4].forEach((t) => {{ k.play('paper', t, {{ dur: 0.4, gain: 0.6, pan: 0.5 }}); k.play('swish', t + 0.1, {{ dur: 0.3, gain: 0.2, pan: 0.6 }}); }});
{parts.get('SOUND', '').rstrip()}
    }},
  }});
}}
"""
out = '\n'.join([head, rig, art, easel, mid, tail_upd, sound])
(R / 'styles' / f'{name}.js').write_text(out); print('styles/' + name + '.js', len(out.split('\n')), 'lines')
