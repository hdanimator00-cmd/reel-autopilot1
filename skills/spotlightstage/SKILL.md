---
name: spotlightstage
description: Make a short 3D motion graphic in the "Spotlight Stage" style (a toy theatre at night: crimson velvet curtains, worn timber stage, flat painted card cut-outs in layers, an easel caption card, ray-marched spot-light beams through haze) with three.js 0.187 core + the STAGE and SOUND kits in lib/. Use for /spotlightstage, "spotlight stage", "toy theatre style", or a history/story short in that look.
---

# Spotlight Stage

**Look:** toy theatre at night. Crimson velvet with gold braid, dark stained boards with a satin reflection, flat card
cut-outs (matt gouache, fine ink line, paper grain, bare card on sawn edges) standing in shallow layers, an easel
card at the front with one short caption. The room is black; only stage lamps light it.
**Motion:** plays like a show. Flats slide in from the wings, pieces are flown in on thin steel rods, actors are
cut-outs pushed along floor slots with a small wobble. Scene changes happen in view (flats part, others glide in,
the easel card is pulled, the wash changes colour). No hard cuts.
**Light:** only stage lamps, each a real spot light with a matching ray-marched beam: 2 follow spots from the house
on the actors, 2 wide front washes that set the scene colour, a top light shaft on the action, a small special on
the easel card, a row of horizon lights behind the last flat. No fill. Dust only shows inside beams.
**Camera:** one slow continuous move from a seat in the stalls (K.path), long lens (fov ~30), whole stage sharp.
**Finish:** filmic tone, bloom on the brightest card, heavy vignette (~0.42), fine grain. render: { samples: 40,
shutter: 0.4, tone: 'filmic', bloom: 0.3, bloomThreshold: 1.3, vignette: 0.42, grain: 0.014, fov: 30, background: '#010102' }.
**Fonts:** Oswald (500/700), Playfair Display (800).

## Files
- `lib/stage.js`: STAGE kit (K helpers, accumulation render, DOF, soft shadows, bloom, mirror floor). Use unchanged.
- `lib/sound.js`: SOUND kit (synth SFX, beds, music, live + offline). Use unchanged.
- `lib/props.js`: PROPS library of ready card cut-outs (67: people with hats/props, crowds, money, gold, safe, diamond, crown,
  cars, jet, yacht, steamship, mansion, bank, skyline, factory, oil derrick, newspaper, contract, will, tax letter, stamp, chart,
  clock, gavel, scales, animals...). In a style: `const P = PROPS({ rect, ell, round, strip, label, INK, SKINC, TAU });` then
  `cutout(P.jet(), {...})`. `P.list()` names them all; `P.at(items, dx, dy, s)` composes several into one card. Built into every page by build.py.
- `styles/*.js`: finished styles in this look. Copy the newest one: it contains the whole stage rig (beam shader with
  depth pre-pass and proscenium gate, lamps, dust, velvet curtains + valance, boards, cutout()/hung()/onSlot(),
  easel cards with a running counter). Change only the content block (CARDS, CUE, D) and the *Art() drawings.

## Rules
1. **Storyboard first** (3-6 beats): one HTML page, a grid of stills rendered with the kit from a block-out of the scene
   (S.seek(t) at ~16 samples, one after another on one canvas, copied to images). Under each: beat number, start/end,
   exact easel text, what moves, camera, key sounds. List assumed facts below the grid. **Wait for the user's OK.**
2. Then build the full piece from the storyboard's scene code: one self-contained HTML, three.js 0.187.0 core via an
   import map, `window.THREE = THREE`, the two kits inline, a 1920x1080 canvas scaled to fit, control bar (play/pause,
   scrub, time, sound toggle, loop on). `const S = await K.run(canvas, style, { samples })`: 2-4 samples live, full
   count for frames. `window.seek = (t) => S.seek(t)`, `window.DURATION`. Sound: on play
   `stopSound = SOUND.live((k) => style.sound(k), t, { voiceover })`; stop on pause, seek and sound-off.
3. Story, not a title card: things happen to objects/characters over 3-4 beats; words are small easel captions.
   End on the result, hold the last second. 7-12 s unless the content needs more.
4. update(t) sets the whole scene for t; nothing builds up between calls; no Math.random/Date/timers (K.rng(seed)).
   Everything built in code (no models, images, HDRIs). Simple forms, accurate subject, facts double-checked.
5. Phone-readable: words large and long enough on screen, subject fills the frame, the first frame is worth looking at.
6. Sound starts on the exact frame of its event (same CUE table as the picture): paper, wood, motors, steel. Quiet
   bed, music only if it suits; effects in front.
7. Render: headless Chrome with WebGL, `window.seek(i / 30)` per frame, capture the canvas, pipe into ffmpeg; audio from
   `SOUND.renderOffline((k) => style.sound(k), DURATION, 48000, { voiceover })`, muxed at about -15 LUFS. Check a few
   frames for framing, light and legibility before delivering. For a vertical reel, render 1080x1920 (pass width/height
   to K.createStage) and keep the stage picture centred.
