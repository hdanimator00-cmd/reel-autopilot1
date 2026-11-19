{
  // ---------------------------------------------------------------- content (change this block first for a new story)
  // Spotlight Stage, vertical 1080x1920: Lindbergh, New York to Paris, 20-21 May 1927. Narrated by Carl (Cartesia).
  const CARDS = [
    { place: 'THE SPIRIT OF ST. LOUIS', lines: ['NO FRONT WINDOW', 'ONE ENGINE'] },
    { place: 'NEW YORK', lines: ['20 MAY 1927', 'TAKE-OFF 7:52 AM'] },
    { place: 'OVER THE ATLANTIC', count: [[33, 'HOUR ALONE', 'HOURS ALONE'], [3600, 'MILE', 'MILES']] },
    { place: 'DINGLE BAY, IRELAND', lines: ['LANDFALL', 'ON COURSE'] },
    { place: 'PARIS, LE BOURGET', lines: ['21 MAY, 10:22 PM', '100,000 WAITING'] },
  ];
  // The prompt book (seconds). Times follow the voice lines; tools re-time them from the real voice.
  // From the render workflow: FILM_CUE = { lines: [start of each voice line], duration }.
  const FC = globalThis.FILM_CUE, Lc = FC && FC.lines;
  if (Lc) globalThis.LINDBERGH_CUE = { hook: [0, Lc[1] - 0.4], ny: Lc[1], roll: [Lc[1] + 1.6, Lc[1] + 3.8], sea: Lc[2], count: [Lc[2] + 0.6, Lc[3] - 0.4], ireland: Lc[3], paris: Lc[4], land: [Lc[4] + 1.0, Lc[4] + 3.0] };
  if (FC) globalThis.LINDBERGH_D = FC.duration;
  const CUE = (globalThis.LINDBERGH_CUE) || {
    hook: [0, 4.2],        // line 1: tight on the plane's blind nose
    ny: 4.6,               // line 2: New York flats slide in, the camera eases back
    roll: [6.2, 8.4],      // the plane rolls along the field, lifts, clears the wires
    sea: 10.4,             // line 3: change in view: city out, sea flats in, night wash
    count: [11.0, 15.4],   // hours and miles run on the card
    ireland: 15.8,         // line 4: dawn, the Irish coast slides in
    paris: 18.6,           // line 5: Paris: tower flown in, crowd slides in, plane lands
    land: [19.6, 21.6],
  };
  const D = (globalThis.LINDBERGH_D) || 24;

  registerStyle({
    id: 'spotlight-stage-lindbergh', name: 'Spotlight Stage: Lindbergh', duration: D, voiceover: true,
    fonts: ['500 100px "Oswald"', '700 100px "Oswald"', '800 100px "Playfair Display"'],
    render: { samples: 40, shutter: 0.4, tone: 'filmic', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.3, vignette: 0.42, grain: 0.014, fov: 30, background: '#010102' },

    build(S) {
      const { THREE, K, scene, camera } = S;
      const TAU = Math.PI * 2, E = K.ease, seg = K.seg;
      const add = (geo, mat, pos, parent = scene, cast = true) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
      // stage, sized for a tall picture: the opening is 5 wide and 7.4 high
      const CURTAIN_Z = 0.15, CURTAIN_TOP = 11, WING_X = 3.6, OPEN_X = 2.05, HEM_Y = 7.6;
      const Z = { sky: -3.0, far: -2.5, mid: -1.95, wire: -1.7, plane: -1.4, crowd: -1.0, front: -0.75, easel: 0.75 };

      // ------------------------------------------------------------ beams: depth pre-pass + ray-marched cones (same as the reference rig)
      const HAZE_GAIN = 0.4, gateU = { value: new THREE.Vector3(CURTAIN_Z, OPEN_X, HEM_Y) };
      const depthRT = new THREE.WebGLRenderTarget(S.W, S.H, { depthTexture: new THREE.DepthTexture(S.W, S.H), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
      const pre = { tDepth: { value: depthRT.depthTexture }, uProjInv: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2(S.W, S.H) } };
      const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
      const probe = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)), new THREE.MeshBasicMaterial({ transparent: true, colorWrite: false, depthWrite: false, depthTest: false }));
      probe.frustumCulled = false; probe.renderOrder = 4; scene.add(probe);
      let inPre = false;
      probe.onBeforeRender = (renderer, sc, cam) => {
        if (inPre) return; inPre = true;
        const rt = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, hide = [dust, probe, ...lamps.map((L) => L.beam)].filter((o) => o.visible);
        hide.forEach((o) => { o.visible = false; }); sc.overrideMaterial = depthOnly; renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(depthRT); renderer.clear(); renderer.render(sc, cam);
        sc.overrideMaterial = null; renderer.shadowMap.autoUpdate = auto; hide.forEach((o) => { o.visible = true; });
        renderer.setRenderTarget(rt); pre.uProjInv.value.copy(cam.projectionMatrix).invert(); inPre = false;
      };
      const BEAM_VS = 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
      const HAZE = `
        float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float haze(vec3 p, float t){ return 0.45 + 0.85 * vn(p * 0.5 + vec3(0.11, -0.05, 0.07) * t) + 0.5 * vn(p * 1.5 + vec3(-0.16, 0.09, 0.12) * t); }
        uniform vec3 uGate;
        float gate(vec3 p, vec3 apex){
          float a = apex.z - uGate.x, b = p.z - uGate.x; if (a * b >= 0.0) return 1.0;
          vec3 h = mix(apex, p, a / (a - b));
          return smoothstep(0.0, 0.2, uGate.y - abs(h.x)) * smoothstep(0.0, 0.2, uGate.z - h.y);
        }`;
      const BEAM_FS = `
        uniform vec3 uApex, uDir, uColor; uniform float uCosO, uCosI, uNear, uLen, uTime, uSeed, uWingX;
        uniform sampler2D tDepth; uniform mat4 uProjInv; uniform vec2 uRes; varying vec3 vW;
        ${HAZE}
        void main(){
          vec3 ro = cameraPosition, rd = normalize(vW - ro), co = ro - uApex;
          float dv = dot(rd, uDir), cv = dot(co, uDir), c2 = uCosO * uCosO;
          float a = dv * dv - c2, b = dv * cv - dot(rd, co) * c2, c = cv * cv - dot(co, co) * c2, disc = b * b - a * c;
          if (disc <= 0.0 || abs(a) < 1e-6) discard;
          float sq = sqrt(disc), tA = (-b - sq) / a, tB = (-b + sq) / a, t0, t1;
          if (a < 0.0) { t0 = tB; t1 = tA; if (cv + dv * 0.5 * (t0 + t1) < 0.0) discard; }
          else if (dv > 0.0) { t0 = max(tA, tB); t1 = 1e4; } else { t0 = -1e4; t1 = min(tA, tB); }
          float sN = (uNear - cv) / dv, sL = (uLen - cv) / dv;
          t0 = max(t0, min(sN, sL)); t1 = min(t1, max(sN, sL));
          float tf = (0.005 - ro.y) / rd.y; if (rd.y < 0.0) t1 = min(t1, tf); else t0 = max(t0, tf);
          vec2 suv = gl_FragCoord.xy / uRes;
          vec4 vp = uProjInv * vec4(suv * 2.0 - 1.0, texture2D(tDepth, suv).x * 2.0 - 1.0, 1.0);
          t1 = min(t1, length(vp.xyz / vp.w)); t0 = max(t0, 0.0);
          if (t1 <= t0) discard;
          const int N = 26;
          float dt = (t1 - t0) / float(N), jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453), sum = 0.0;
          for (int i = 0; i < N; i++) {
            vec3 p = ro + rd * (t0 + (float(i) + jit) * dt), q = p - uApex;
            float h = dot(q, uDir), ca = h / length(q);
            float wing = (p.z < uGate.x && abs(p.x) > uWingX) ? 0.0 : 1.0;
            sum += smoothstep(uCosO, uCosI, ca) * pow(uNear / h, 1.5) * haze(p, uTime) * gate(p, uApex) * wing;
          }
          gl_FragColor = vec4(uColor * sum * dt * (0.75 + 0.9 * pow(0.5 - 0.5 * dv, 2.0)), 1.0);
        }`;
      const unitCone = new THREE.ConeGeometry(1, 1, 56, 1, false); unitCone.translate(0, -0.5, 0); unitCone.rotateX(Math.PI);
      const lamps = [], yAxis = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), tmp = new THREE.Vector3();
      function makeLamp(o) {
        const L = { o, color: new THREE.Color('#ffffff'), level: 0, apex: new THREE.Vector3(), dir: new THREE.Vector3(0, -1, 0), cosO: 1, cosI: 1 };
        L.light = K.spot(S, { pos: o.pos, target: [0, 0, 0], power: 0, angle: o.angle, penumbra: o.penumbra, soft: o.soft == null ? 0.08 : o.soft, shadow: o.shadow !== false, mapSize: o.mapSize || 2048, near: 0.6, far: 40, bias: -0.0006 });
        L.uni = { uApex: { value: L.apex }, uDir: { value: L.dir }, uColor: { value: new THREE.Color() }, uCosO: { value: 1 }, uCosI: { value: 1 }, uNear: { value: 1 }, uLen: { value: 30 }, uTime: { value: 0 }, uSeed: { value: 0 }, uWingX: { value: WING_X + 0.4 }, uGate: gateU, tDepth: pre.tDepth, uProjInv: pre.uProjInv, uRes: pre.uRes };
        L.beam = new THREE.Mesh(unitCone, new THREE.ShaderMaterial({ vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: L.uni, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
        L.beam.frustumCulled = false; L.beam.renderOrder = 5; scene.add(L.beam);
        L.set = (aim, level, q = {}) => {
          const ang = q.angle == null ? o.angle : q.angle, lensR = o.lens || 0.14;
          if (q.color) L.color.setRGB(q.color[0], q.color[1], q.color[2]);
          dir.set(aim[0] - o.pos[0], aim[1] - o.pos[1], aim[2] - o.pos[2]).normalize();
          const near = lensR / Math.tan(ang);
          L.apex.set(...o.pos).addScaledVector(dir, -near); L.dir.copy(dir); L.level = level;
          L.cosO = Math.cos(ang); L.cosI = Math.cos(ang * (1 - o.penumbra));
          L.light.position.copy(L.apex); L.light.target.position.set(...aim); L.light.angle = ang; L.light.color.copy(L.color); L.light.intensity = o.power * level;
          const u = L.uni; u.uCosO.value = L.cosO; u.uCosI.value = L.cosI; u.uNear.value = near;
          u.uColor.value.copy(L.color).multiplyScalar(level * (o.haze == null ? 1 : o.haze) * HAZE_GAIN);
          const len = q.reach == null ? 30 : tmp.set(...aim).sub(L.apex).length() + q.reach, r = len * Math.tan(ang) * 1.04;
          u.uLen.value = len;
          L.beam.position.copy(L.apex); L.beam.quaternion.setFromUnitVectors(yAxis, dir); L.beam.scale.set(r, len, r); L.beam.visible = level > 0.002;
        };
        lamps.push(L); return L;
      }
      const follow = makeLamp({ pos: [-4.2, 9.5, 13], power: 650, angle: 0.13, penumbra: 0.5, lens: 0.16, haze: 1.5, soft: 0.12 });
      const follow2 = makeLamp({ pos: [4.6, 9.2, 13], power: 900, angle: 0.08, penumbra: 0.45, lens: 0.16, haze: 1.0, soft: 0.1 });
      const wash = [-1, 1].map((s) => makeLamp({ pos: [s * 4.2, 7.5, 11], power: 650, angle: 0.42, penumbra: 0.85, lens: 0.2, haze: 0.05, dust: 0.15, soft: 0.16 }));
      const top = makeLamp({ pos: [0.2, 11.5, -0.4], power: 900, angle: 0.15, penumbra: 0.6, lens: 0.14, haze: 2.4, soft: 0.06 });
      const cardLamp = makeLamp({ pos: [1.5, 7.5, 11], power: 760, angle: 0.11, penumbra: 0.45, lens: 0.14, haze: 0.1, dust: 0.3, soft: 0.1, mapSize: 1024 });
      const horizon = [-4, -2, 0, 2, 4].map((x) => { const l = new THREE.PointLight('#ffffff', 0, 8, 1.3); l.position.set(x, 0.9, Z.sky + 0.45); scene.add(l); return l; });

      // dust that only shows inside beams
      const NL = lamps.length, NDUST = 2200, dr = K.rng(7), dp = new Float32Array(NDUST * 3), ds = new Float32Array(NDUST * 4);
      for (let i = 0; i < NDUST; i++) { dp.set([dr.range(-4, 4), dr.range(0.1, 9), dr.range(-2.5, 6)], i * 3); ds.set([dr(), dr(), dr(), dr()], i * 4); }
      const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(ds, 4));
      const dustU = { uTime: { value: 0 }, uA: { value: lamps.map(() => new THREE.Vector3()) }, uD: { value: lamps.map(() => new THREE.Vector3()) }, uC: { value: lamps.map(() => new THREE.Color()) }, uK: { value: lamps.map(() => new THREE.Vector3()) }, uGate: gateU, uPx: { value: S.H / (2 * Math.tan(15 * Math.PI / 180)) } };
      const dust = new THREE.Points(dustGeo, new THREE.ShaderMaterial({
        uniforms: dustU, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
        vertexShader: `uniform float uTime, uPx; uniform vec3 uA[${NL}], uD[${NL}], uC[${NL}], uK[${NL}]; attribute vec4 aSeed; varying vec3 vC;
          ${HAZE}
          void main(){
            vec3 p = position + vec3(sin(uTime * 0.31 + aSeed.x * 6.28) * 0.22 + uTime * 0.035, uTime * (0.02 + 0.03 * aSeed.y) + sin(uTime * 0.5 + aSeed.z * 6.28) * 0.06, cos(uTime * 0.27 + aSeed.w * 6.28) * 0.2);
            vec3 c = vec3(0.0);
            for (int i = 0; i < ${NL}; i++) { vec3 q = p - uA[i]; float h = dot(q, uD[i]); if (h > uK[i].z) c += uC[i] * smoothstep(uK[i].x, uK[i].y, h / length(q)) * pow(uK[i].z / h, 1.5) * gate(p, uA[i]); }
            vC = c * (0.25 + 0.75 * pow(abs(sin(uTime * (0.8 + 2.4 * aSeed.y) + aSeed.x * 40.0)), 8.0));
            vec4 mv = viewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv; gl_PointSize = (0.011 + 0.01 * aSeed.z) * uPx / -mv.z;
          }`,
        fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.15, d), 1.0); }',
      }));
      dust.frustumCulled = false; dust.renderOrder = 6; scene.add(dust);

      // ------------------------------------------------------------ house curtain, valance, boards, black drapes
      const velvetMap = K.canvasTex(512, 1024, (c, w, h) => {
        c.fillStyle = '#6a0812'; c.fillRect(0, 0, w, h); const r = K.rng(3);
        for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${r.chance(0.5) ? '40,0,6' : '190,40,50'},${r.range(0.02, 0.07)})`; c.fillRect(r.range(0, w), 0, r.range(1, 3), h); }
        const g = c.createLinearGradient(0, h * 0.925, 0, h * 0.965); g.addColorStop(0, '#6b4a12'); g.addColorStop(0.3, '#e0b04a'); g.addColorStop(0.7, '#c8962f'); g.addColorStop(1, '#5a3c0c');
        c.fillStyle = g; c.fillRect(0, h * 0.925, w, h * 0.04);
        for (let x = 0; x < w; x += 8) { c.fillStyle = r.chance(0.5) ? '#d39a2c' : '#a8701a'; c.fillRect(x, h * 0.966, 5, h * 0.034); }
      }, { repeat: [4, 1] });
      const warmU = { value: new THREE.Color('#ffb48a').multiplyScalar(0.2) };
      const velvetMat = (map) => {
        const m = new THREE.MeshPhysicalMaterial({ map, roughness: 0.92, sheen: 1, sheenColor: new THREE.Color('#e02a34'), sheenRoughness: 0.4, side: THREE.DoubleSide });
        m.onBeforeCompile = (sh) => {
          sh.uniforms.uWarm = warmU;
          sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uWarm;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            { vec3 wl = normalize((viewMatrix * vec4(0.3, 0.5, 0.8, 0.0)).xyz); float rim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
              reflectedLight.directDiffuse += uWarm * material.diffuseColor * (max(dot(normal, wl), 0.0) + 2.5 * rim); }`);
        };
        return m;
      };
      const velvet = velvetMat(velvetMap);
      for (const side of [-1, 1]) {   // gathered curtain halves, folds frozen (the house curtain is open)
        const NU = 120, NV = 20, geo = new THREE.PlaneGeometry(1, 1, NU, NV), pos = geo.attributes.position, uv = geo.attributes.uv, r = K.rng(side + 5);
        const ph = Array.from({ length: 12 }, () => r.range(0.75, 1.2));
        for (let i = 0; i < pos.count; i++) {
          const u = uv.getX(i), v = uv.getY(i), s = TAU * u * 7, a = ph[Math.floor(u * 11)];
          pos.setXYZ(i, side * (WING_X - (WING_X - OPEN_X) * u), 0.02 + v * (CURTAIN_TOP - 0.02), CURTAIN_Z + 0.12 * a * (Math.sin(s) + 0.28 * Math.sin(2 * s + 1.1 + 2.2 * v)) + (side > 0 ? 0.07 : 0));
        }
        geo.computeVertexNormals(); add(geo, velvet, null).frustumCulled = false;
      }
      { const map = velvetMap.clone(); map.repeat.set(5, 1); map.needsUpdate = true;
        const geo = new THREE.PlaneGeometry(10, 3.4, 200, 8), p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.07 * Math.sin(x * 7.3) + 0.03 * Math.sin(x * 17 + 1.3)); p.setY(i, y + (y < -1.6 ? 0.05 * Math.cos(x * 7.3) : 0)); }
        geo.computeVertexNormals(); add(geo, velvetMat(map), [0, HEM_Y + 1.7, CURTAIN_Z + 0.24]); }
      const boards = K.canvasTex(1024, 1024, (c, w, h) => {
        const r = K.rng(21), NP = 14, pw = w / NP;
        for (let p = 0; p < NP; p++) {
          let y = -r.range(0, h * 0.6);
          while (y < h) { const len = r.range(h * 0.45, h * 0.9), tone = r.range(0.75, 1.15);
            c.fillStyle = `rgb(${Math.round(64 * tone)},${Math.round(40 * tone)},${Math.round(24 * tone)})`; c.fillRect(p * pw, y, pw, len);
            for (let k = 0; k < 26; k++) { c.fillStyle = `rgba(${r.chance(0.5) ? '20,10,4' : '120,84,50'},${r.range(0.04, 0.12)})`; c.fillRect(p * pw + r.range(0, pw), y, r.range(0.6, 2), len); }
            c.fillStyle = 'rgba(8,5,3,0.9)'; c.fillRect(p * pw, y + len - 2, pw, 2.5); y += len; }
          c.fillStyle = 'rgba(6,4,2,0.95)'; c.fillRect(p * pw - 1, 0, 2.2, h);
        }
      }, { repeat: [20, 20] });
      K.mirrorFloor(S, { y: 0, color: '#ffffff', surfaceRoughness: 0.5, roughness: 0.3, strength: 0.55, fresnel: true, material: { map: boards } });
      add(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ color: '#000000' }), [0, 9, -4.4], scene, false);
      const wood = new THREE.MeshStandardMaterial({ color: '#7a5330', roughness: 0.7 }), steel = new THREE.MeshStandardMaterial({ color: '#8a8d93', roughness: 0.45, metalness: 0.6 });
      for (const z of [Z.far, Z.mid, Z.plane, Z.crowd, Z.front]) add(new THREE.PlaneGeometry(12, 0.045).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#070504' }), [0, 0.006, z], scene, false).receiveShadow = false;

      // ------------------------------------------------------------ cut-outs (painted, sawn card) and how they get on stage
      const INK = '#2a1c12', CARD = '#e6d9bb';
      const ell = (cx, cy, rx, ry = rx, n = 26, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 > TAU - 1e-6 ? n : n - 1); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
      const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const round = (pts, it = 3) => { for (let k = 0; k < it; k++) { const o = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; o.push([p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]); }); pts = o; } return pts; };
      const strip = (line, w) => { const Lf = [], Rt = [], n = line.length, wf = typeof w === 'function' ? w : () => w;
        line.forEach((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = wf(i / (n - 1)) / 2; Lf.push([p[0] - dy / l * h, p[1] + dx / l * h]); Rt.unshift([p[0] + dy / l * h, p[1] - dx / l * h]); });
        return Lf.concat(Rt); };
      const label = (c, text, x, y, size, font, color, align = 'center') => { c.save(); c.translate(x, y); c.scale(size / 100, -size / 100); c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(text, 0, 0); c.restore(); };
      function cutout(items, o = {}) {
        const cut = items.filter((it) => it.pts && it.cut !== false), pad = 0.04;
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const it of cut) for (const p of it.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
        x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
        const w = x1 - x0, h = y1 - y0, res = Math.min(o.res || 260, 4000 / w, 4000 / h), T = o.thick || 0.045;
        const tex = K.canvasTex(Math.ceil(w * res), Math.ceil(h * res), (c, W, H) => {
          c.fillStyle = CARD; c.fillRect(0, 0, W, H); c.setTransform(res, 0, 0, -res, -x0 * res, y1 * res); c.lineJoin = 'round'; c.lineCap = 'round';
          const trace = (pts) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
          for (const it of items) {
            if (it.draw) { c.save(); it.draw(c); c.restore(); continue; }
            if (it.line) { c.beginPath(); it.line.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.strokeStyle = it.color || INK; c.lineWidth = it.w || 0.011; c.stroke(); continue; }
            if (!it.fill) continue;
            c.beginPath(); trace(it.pts); (it.holes || []).forEach(trace); c.fillStyle = it.fill; c.fill('evenodd');
            if (it.ink !== 0) { c.strokeStyle = INK; c.lineWidth = it.ink || 0.011; c.stroke(); }
          }
          c.setTransform(1, 0, 0, 1, 0, 0); const r = K.rng(o.seed || 11);
          for (let i = 0; i < W * H / 260; i++) { c.fillStyle = r.chance(0.5) ? `rgba(255,244,220,${r.range(0.02, 0.07)})` : `rgba(40,25,10,${r.range(0.02, 0.07)})`; c.fillRect(r.range(0, W), r.range(0, H), r.range(1, 3.5), r.range(1, 3.5)); }
        });
        const v2 = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
        const geo = new THREE.ExtrudeGeometry(cut.map((it) => { const s = new THREE.Shape(v2(it.pts)); (it.holes || []).forEach((hh) => s.holes.push(new THREE.Path(v2(hh)))); return s; }), { depth: T, bevelEnabled: false, curveSegments: 1 });
        geo.translate(0, 0, -T / 2);
        const uv = geo.attributes.uv, p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x0) / w, (p.getY(i) - y0) / h);
        for (const g of geo.groups) if (g.materialIndex === 1) for (let i = g.start; i < g.start + g.count; i++) uv.setXY(i, 0.4 * pad / w, 0.4 * pad / h);
        geo.clearGroups();
        return add(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }), null, o.parent || scene);
      }
      const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, 12, 6).translate(0, 6, 0), wireGeo = new THREE.CylinderGeometry(0.005, 0.005, 12, 5).translate(0, 6, 0);
      function hung(mesh, z, rods, geo = rodGeo) { const g = new THREE.Group(); g.position.z = z; scene.add(g); g.add(mesh); for (const r of rods) add(geo, steel, [r[0], r[1], -0.03], g, false); return g; }
      function onSlot(mesh, z, wing, baseW) { const g = new THREE.Group(); g.position.z = z; scene.add(g); mesh.position.y = 0.05; g.add(mesh); add(K.roundedBox(baseW, 0.05, 0.13, 0.012, 2), wood, [0, 0.03, 0], g); add(new THREE.CylinderGeometry(0.009, 0.009, 14, 6).rotateZ(Math.PI / 2), steel, [wing * (7 + baseW / 2), 0.035, 0], g, false); g.userData.card = mesh; return g; }
      const flat = (items, z, seed) => { const m = cutout(items, { seed, res: 180 }); m.position.z = z; return m; };

      // ------------------------------------------------------------ ART
      // The Spirit of St. Louis, side view, nose to the right. 1 unit = 1 m at scale s. The big fuel tank sits where a
      // windscreen would be: the only windows are at the sides (Ryan NYP, 1927).
      const SILVER = '#c9ccd0', SILVER2 = '#a4a8ae', FAB = '#d9d6cc', DARK = '#2c2d33';
      function planeArt(s) {
        const it = [], P = (x, y) => [x * s, y * s], Pp = (pts) => pts.map(([x, y]) => P(x, y));
        it.push({ pts: Pp([[-4.3, 1.55], [-3.7, 1.55], [-3.75, 2.55], [-4.05, 2.7], [-4.3, 2.45]]), fill: FAB });                                   // fin and rudder
        it.push({ draw(c) { label(c, 'N-X-211', -4.02 * s, 2.0 * s, 0.2 * s, '700 100px "Oswald"', DARK); } });
        it.push({ pts: Pp([[-4.4, 1.62], [-3.1, 1.5], [-3.1, 1.72], [-4.4, 1.78]]), fill: SILVER2 });                                               // tailplane edge-on
        it.push({ pts: Pp(round([[-4.2, 1.6], [-1.0, 1.15], [1.4, 1.05], [2.6, 1.2], [3.1, 1.55], [3.05, 2.35], [2.4, 2.55], [0.5, 2.6], [-2.2, 2.2], [-4.1, 1.9]], 1)), fill: FAB });   // fabric fuselage
        it.push({ pts: Pp(round([[1.4, 1.05], [2.6, 1.15], [3.25, 1.5], [3.35, 1.95], [3.2, 2.45], [2.5, 2.6], [1.4, 2.6]], 1)), fill: SILVER });    // the aluminium nose: the fuel tank is behind this panel
        for (const x of [1.75, 2.15, 2.55]) it.push({ line: Pp([[x, 1.12], [x, 2.57]]), w: 0.012 * s, color: 'rgba(60,62,70,0.6)' });
        it.push({ pts: Pp(rect(0.55, 1.95, 1.2, 2.4)), fill: '#3a4a5c', ink: 0.01 }, { pts: Pp(ell(0.9, 2.17, 0.12, 0.13, 14)), fill: '#e0ad86', cut: false, ink: 0.006 });   // side window, and the pilot's face in it
        it.push({ draw(c) { label(c, 'SPIRIT of ST. LOUIS', 2.2 * s, 1.85 * s, 0.17 * s, '800 100px "Playfair Display"', DARK); } });
        it.push({ pts: Pp(ell(3.42, 1.8, 0.3, 0.55, 24)), fill: '#52565e' });                                                                        // radial engine
        for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; it.push({ pts: Pp(ell(3.42 + 0.08 * Math.cos(a), 1.8 + 0.42 * Math.sin(a), 0.07, 0.11, 10)), fill: '#3a3d44', ink: 0.005 }); }
        it.push({ pts: Pp([[-1.3, 2.62], [3.0, 2.62], [3.0, 2.82], [-1.3, 2.82]]), fill: SILVER2 });                                                // high wing, edge-on
        for (const [a, b] of [[[0.2, 1.2], [1.6, 2.62]], [[0.2, 1.2], [-0.8, 2.62]]]) it.push({ pts: strip(Pp([a, b]), 0.05 * s), fill: DARK, ink: 0 });   // wing struts
        it.push({ pts: strip(Pp([[1.5, 1.1], [1.25, 0.25]]), 0.07 * s), fill: DARK, ink: 0 }, { pts: strip(Pp([[0.5, 1.1], [1.15, 0.25]]), 0.05 * s), fill: DARK, ink: 0 });   // undercarriage
        it.push({ pts: Pp(ell(1.2, 0.3, 0.3, 0.3, 22)), holes: [Pp(ell(1.2, 0.3, 0.12, 0.12, 14))], fill: '#1c1c20' }, { pts: Pp(ell(1.2, 0.3, 0.12, 0.12, 14)), fill: '#9a9da3', ink: 0.005 });   // wheel
        it.push({ pts: strip(Pp([[-3.8, 1.55], [-3.95, 1.0]]), 0.05 * s), fill: DARK, ink: 0 });                                                     // tail skid
        return it;
      }
      const PROP_AT = [3.72, 1.8], PS = 0.62;
      function propArt() { return [{ pts: round([[0, -1], [0.11, -0.6], [0.04, -0.08], [0.04, 0.08], [0.11, 0.6], [0, 1], [-0.11, 0.6], [-0.04, 0.08], [-0.04, -0.08], [-0.11, -0.6]], 2), fill: '#5a5d63', ink: 0.014 }, { pts: ell(0, 0, 0.09, 0.09, 14), fill: '#c9ccd0', ink: 0.01 }]; }
      // figures: a simple man in a long coat, front view, height h
      const SKINC = '#e0ad86';
      function figArt(h, coat, hat, wave, seed) {
        const r = K.rng(seed), it = [], s = h, P = (x, y) => [x * s, y * s];
        it.push({ pts: [P(-0.11, 0.0), P(-0.06, 0.0), P(-0.05, 0.45), P(0.05, 0.45), P(0.06, 0), P(0.11, 0), P(0.12, 0.62), P(-0.12, 0.62)].map((p) => p), fill: '#2a2a30' });
        it.push({ pts: round([P(-0.16, 0.42), P(0.16, 0.42), P(0.15, 0.78), P(0.08, 0.84), P(-0.08, 0.84), P(-0.15, 0.78)], 2), fill: coat });
        it.push({ pts: ell(0, 0.92 * s, 0.075 * s, 0.085 * s, 18), fill: SKINC });
        if (hat) it.push({ pts: [P(-0.12, 0.96), P(0.12, 0.96), P(0.07, 0.99), P(0.07, 1.06), P(-0.07, 1.06), P(-0.07, 0.99)], fill: r.pick(['#2c2d33', '#4a3a2a', '#3a3d44']) });
        if (wave) it.push({ pts: strip([P(0.13, 0.78), P(0.25, 0.95), P(0.27, 1.12)], 0.05 * s), fill: coat }, { pts: ell(0.27 * s, 1.14 * s, 0.03 * s, 0.03 * s, 10), fill: SKINC });
        return it;
      }
      // flats
      const FIELD = '#5f6a3c', MUD = '#5a4a32';
      const nz = K.noise(5);
      const hill = (w, top, color, extra = [], band = 'rgba(30,20,10,0.18)') => { const xs = Array.from({ length: Math.round(w * 6) + 1 }, (_, i) => -w / 2 + i / 6);
        return [{ pts: [[-w / 2, 0], ...xs.map((x) => [x, top(x)]), [w / 2, 0]], fill: color, ink: 0 }, { draw(c) { for (let k = 1; k <= 3; k++) { c.beginPath(); c.moveTo(-w / 2, 0); for (const x of xs) c.lineTo(x, top(x) * (1 - 0.26 * k) - 0.04 * k); c.lineTo(w / 2, 0); c.fillStyle = band; c.fill(); } } }, ...extra]; };
      // New York: Roosevelt Field (hangar far, grass mid, telephone wires front)
      const nyFar = flat(hill(14, (x) => 1.6 + 0.08 * nz.n2(x, 2), '#7d8a6a', [
        { pts: [[-3.2, 1.55], [-0.4, 1.55], [-0.4, 2.7], [-1.8, 3.4], [-3.2, 2.7]], fill: '#b9a27a' }, { pts: rect(-2.4, 1.55, -1.2, 2.55), fill: '#3a2d20', cut: false, ink: 0.008 },
        { draw(c) { label(c, 'CURTISS FIELD', -1.8, 2.95, 0.22, '700 100px "Oswald"', '#4a2a1a'); } }]), Z.far, 31);
      const nyMid = flat(hill(16, (x) => 1.0 + 0.06 * nz.n2(x * 0.7, 4), FIELD, [{ pts: strip([[-8, 0.92], [8, 0.92]], 0.18), fill: MUD, cut: false, ink: 0 }]), Z.mid, 32);
      const poles = [-1.6, 1.4, 4.4];
      const wireItems = [];
      for (const x of poles) wireItems.push({ pts: rect(x - 0.05, 0, x + 0.05, 3.0), fill: '#4a3624' }, { pts: rect(x - 0.4, 2.75, x + 0.4, 2.85), fill: '#4a3624' });
      for (const dy of [2.82, 2.6]) wireItems.push({ pts: strip(Array.from({ length: 40 }, (_, i) => { const x = -2.4 + i * 7.6 / 39, ph = ((x + 1.6) % 3 + 3) % 3; return [x, dy - 0.18 * Math.sin(Math.PI * ph / 3)]; }), 0.02), fill: '#1c1c20', ink: 0 });
      const nyWires = flat([...hill(10, (x) => 0.35 + 0.05 * nz.n2(x, 7), '#4f5a30'), ...wireItems], Z.wire, 33);
      // the sea: three wave flats, the moon, stars
      const wave = (w, base, amp, k, col, crest) => [{ pts: [[-w / 2, 0], ...Array.from({ length: 160 }, (_, i) => { const x = -w / 2 + i * w / 159; return [x, base + amp * Math.sin(x * k) + amp * 0.4 * Math.sin(x * k * 2.3 + 1)]; }), [w / 2, 0]], fill: col, ink: 0.01 },
        { line: Array.from({ length: 160 }, (_, i) => { const x = -w / 2 + i * w / 159; return [x, base - 0.05 + amp * Math.sin(x * k) + amp * 0.4 * Math.sin(x * k * 2.3 + 1)]; }), w: 0.04, color: crest }];
      const seaFar = flat(wave(16, 1.9, 0.08, 3.1, '#1f3f66', 'rgba(220,235,255,0.5)'), Z.far, 41);
      const seaMid = flat(wave(16, 1.3, 0.14, 2.2, '#16335a', 'rgba(230,240,255,0.7)'), Z.mid, 42);
      const seaFront = flat(wave(14, 0.55, 0.18, 1.6, '#0f2848', 'rgba(240,248,255,0.85)'), Z.front, 43);
      const moon = hung(cutout([{ pts: ell(0, 0, 0.42, 0.42, 30), fill: '#f2e6c4' }, { pts: ell(0.12, 0.08, 0.08, 0.08, 12), fill: '#d8caa4', cut: false, ink: 0 }], { seed: 44 }), Z.sky + 0.3, [[0, 0.42]], wireGeo);
      const stars = Array.from({ length: 7 }, (_, i) => { const r = K.rng(50 + i), sp = Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU + Math.PI / 2, rr = k % 2 ? 0.05 : 0.12; return [Math.cos(a) * rr, Math.sin(a) * rr]; });
        const g = hung(cutout([{ pts: sp, fill: '#f6e7b0' }], { seed: 60 + i, thick: 0.02 }), Z.sky + 0.35, [[0, 0.12]], wireGeo); g.userData = { x: r.range(-2.2, 2.2), y: r.range(5.6, 8.0) }; return g; });
      // Ireland: green cliffs and a white cottage
      const ireland = flat(hill(8, (x) => (x > -1 ? 1.9 + 0.3 * Math.exp(-((x - 1.5) ** 2)) + 0.08 * nz.n2(x, 9) : 0.4 + 0.2 * (x + 4) / 3), '#3f7a3a', [
        { pts: [[0.7, 2.15], [1.5, 2.15], [1.5, 2.6], [1.1, 2.9], [0.7, 2.6]], fill: '#f1ece0' }, { pts: rect(1.0, 2.15, 1.2, 2.4), fill: '#5a3a2a', cut: false, ink: 0.006 }], 'rgba(10,40,10,0.2)'), Z.mid + 0.05, 45);
      // Paris: the Eiffel Tower (flown in), roofs, the crowd at Le Bourget
      function towerArt() {
        const it = [], L = (x, y) => [x, y];
        const legs = (s) => [L(s * 0.95, 0), L(s * 0.62, 1.2), L(s * 0.32, 2.6), L(s * 0.14, 4.0), L(s * 0.05, 5.2)];
        for (const s of [-1, 1]) it.push({ pts: strip(legs(s), (u) => 0.16 - 0.1 * u), fill: '#5a4636' });
        it.push({ pts: [[-0.66, 1.15], [0.66, 1.15], [0.6, 1.32], [-0.6, 1.32]], fill: '#5a4636' }, { pts: [[-0.32, 2.55], [0.32, 2.55], [0.3, 2.68], [-0.3, 2.68]], fill: '#5a4636' });
        it.push({ pts: ell(0, 1.15, 0.5, 0.45, 20, 0, Math.PI), fill: '#5a4636', cut: false, ink: 0.008 }, { pts: [[-0.05, 5.2], [0.05, 5.2], [0.02, 5.7], [-0.02, 5.7]], fill: '#5a4636' });
        it.push({ draw(c) { c.strokeStyle = 'rgba(40,28,18,0.6)'; c.lineWidth = 0.012; for (let y = 0.2; y < 5.1; y += 0.22) { const w = 0.95 * Math.pow(1 - y / 5.6, 1.6); c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y + 0.22); c.moveTo(w, y); c.lineTo(-w, y + 0.22); c.stroke(); } } });
        return it;
      }
      const tower = hung(cutout(towerArt(), { seed: 46 }), Z.far + 0.05, [[0, 5.6]]);
      const roofs = flat(hill(12, (x) => 1.1 + 0.25 * (Math.floor(x * 1.7) % 2 ? 1 : 0.4) + 0.05 * nz.n2(x * 3, 1), '#3a3448', [
        ...Array.from({ length: 14 }, (_, i) => ({ pts: rect(-5.5 + i * 0.8, 1.0, -5.38 + i * 0.8, 1.12), fill: '#f4d58a', cut: false, ink: 0 }))], 'rgba(10,8,20,0.25)'), Z.mid, 47);
      const crowdItems = []; { const r = K.rng(70); for (let i = 0; i < 26; i++) { const x = -3 + i * 0.24 + r.range(-0.05, 0.05), h = r.range(0.85, 1.05); crowdItems.push(...figArt(h, r.pick(['#3a4a6a', '#5a3a3a', '#4a4a3a', '#2a2a30', '#6a5a4a']), true, r.chance(0.45), 80 + i).map((it) => ({ ...it, pts: it.pts && it.pts.map(([x0, y0]) => [x0 + x, y0]) }))); } }
      const crowd = flat(crowdItems, Z.crowd, 48);
      // the plane itself: card + spinning propeller, flown on two rods
      const plane = new THREE.Group(); plane.position.z = Z.plane; scene.add(plane);
      const PS2 = PS; cutout(planeArt(PS2), { res: 320, seed: 18, thick: 0.04, parent: plane });
      const propG = new THREE.Group(); propG.position.set(PROP_AT[0] * PS2, PROP_AT[1] * PS2, 0.04); plane.add(propG);
      const prop = cutout(propArt(), { res: 160, seed: 19, thick: 0.02, parent: propG }); prop.scale.set(0.75, 0.75, 1);
      const planeRods = [-0.9, 1.6].map(() => add(rodGeo, steel, null, scene, false));
      // sky cloth: one painted cloth, its colour comes from the lamps
      const SKY = { w: 12, h: 11, y0: -0.6 };
      add(new THREE.PlaneGeometry(SKY.w, SKY.h), new THREE.MeshStandardMaterial({ roughness: 1, map: K.canvasTex(1024, 1024, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a3a5a'); g.addColorStop(0.65, '#8aa0bc'); g.addColorStop(1, '#e8dcc0'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        const r = K.rng(8); for (let i = 0; i < 9; i++) { const cx = r.range(0, w), cy = r.range(h * 0.2, h * 0.6); for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(230,228,215,${r.range(0.05, 0.12)})`; c.beginPath(); c.ellipse(cx + r.range(-120, 120), cy + r.range(-12, 12), r.range(60, 160), r.range(6, 18), 0, 0, TAU); c.fill(); } }
      }) }), [0, SKY.y0 + SKY.h / 2, Z.sky], scene, false).receiveShadow = false;

      // ------------------------------------------------------------ the easel: one card per scene, bottom right of the picture
      const EASEL = { x: 0.7, w: 2.5, h: 1.18, y: 0.32, tilt: -0.1 }, CPX = 380, INKC = '#14110e';
      const fit = (c, text, font, maxPx, width) => { c.font = `${font} 100px "Oswald"`; return Math.min(maxPx, 100 * width / c.measureText(text).width); };
      function drawCard(c, W, H, card, nums) {
        c.fillStyle = '#e9dfc6'; c.fillRect(0, 0, W, H);
        const r = K.rng(77); for (let i = 0; i < 2600; i++) { c.fillStyle = r.chance(0.5) ? `rgba(255,250,235,${r.range(0.03, 0.08)})` : `rgba(60,40,15,${r.range(0.02, 0.06)})`; c.fillRect(r.range(0, W), r.range(0, H), r.range(1, 4), r.range(1, 4)); }
        c.strokeStyle = INKC; c.lineWidth = 6; c.strokeRect(18, 18, W - 36, H - 36); c.lineWidth = 2; c.strokeRect(30, 30, W - 60, H - 60);
        c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#8f1d15';
        c.letterSpacing = '6px'; const kp = fit(c, card.place, '700', 64, W - 170); c.font = `700 ${kp}px "Oswald"`; c.fillText(card.place, W / 2 + 3, 108); c.letterSpacing = '0px';
        c.fillRect(W / 2 - 70, 130, 140, 5); c.fillStyle = INKC;
        const Y = [282, 418];
        if (card.lines) card.lines.forEach((l, i) => { const px = fit(c, l, '500', 132, W - 130); c.font = `500 ${px}px "Oswald"`; c.fillText(l, W / 2, Y[i] - (132 - px) * 0.2); });
        else card.count.forEach(([, one, many], i) => { const n = nums[i], y = Y[i], x = W * 0.46;
          c.textAlign = 'right'; c.font = '700 132px "Oswald"'; c.fillText(n.toLocaleString('en-US'), x, y);
          c.textAlign = 'left'; const wd = n === 1 ? one : many, fp = fit(c, wd, '500', 96, W - x - 70); c.font = `500 ${fp}px "Oswald"`; c.fillText(wd, x + 26, y); });
      }
      const easel = new THREE.Group(); easel.position.set(EASEL.x, 0, Z.easel); easel.rotation.x = EASEL.tilt; scene.add(easel);
      for (const sx of [-1, 1]) { const leg = add(K.roundedBox(0.07, 1.9, 0.05, 0.012, 2), wood, [sx * 1.0, 0.93, -0.06], easel); leg.rotation.z = -sx * 0.07; }
      add(K.roundedBox(EASEL.w + 0.2, 0.05, 0.14, 0.012, 2), wood, [0, EASEL.y - 0.03, 0.03], easel);
      const edgeMat = new THREE.MeshStandardMaterial({ color: '#d9cdb0', roughness: 0.9 }), backMat = new THREE.MeshStandardMaterial({ color: '#cbbd9c', roughness: 0.95 });
      const cards = CARDS.map((card, i) => { const tex = K.canvasTex(EASEL.w * CPX, Math.round(EASEL.h * CPX), (c, W, H) => drawCard(c, W, H, card, [0, 0]));
        const m = add(new THREE.BoxGeometry(EASEL.w, EASEL.h, 0.014), [edgeMat, edgeMat, edgeMat, edgeMat, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), backMat], [0, EASEL.y + EASEL.h / 2, 0.02 * (CARDS.length - i)], easel);
        m.userData.tex = tex; return m; });
      let shown = '';
      const CARD_PULL = [CUE.ny - 0.1, CUE.sea, CUE.ireland, CUE.paris];

      // ------------------------------------------------------------ the prompt book: where everything is at time t
      const rgb = (h) => new THREE.Color(h).toArray(), mix3 = (a, b, k) => [K.lerp(a[0], b[0], k), K.lerp(a[1], b[1], k), K.lerp(a[2], b[2], k)];
      const WARM = rgb('#ffe2bd'), DAWN = rgb('#ffc9a0'), GREY = rgb('#d8dde8'), NIGHT = rgb('#5d7cc8'), MOON = rgb('#bcd0ff'), SUNUP = rgb('#ffd9a8'), PARIS = rgb('#ffb86a'), WHITE = rgb('#f4f1ea');
      const inOff = (t, tin, tout, dir = 1, dist = 12) => dist * dir * (1 - seg(t, tin, tin + 1.2, E.outQuint)) - (tout == null ? 0 : dist * dir * seg(t, tout, tout + 1.0, E.in));
      // plane path: [x, y, pitch]
      const px = K.path([[0, 0.2], [CUE.hook[1], 0.25], [CUE.ny + 0.6, -1.8], [CUE.roll[0], -1.8], [CUE.roll[1], 0.4], [CUE.sea, -0.6], [CUE.ireland, 0.0], [CUE.paris, -0.6], [CUE.land[0], -1.2], [CUE.land[1], -0.5], [D, -0.4]]);
      const py = K.path([[0, 4.2], [CUE.hook[1], 4.25], [CUE.ny + 0.6, 1.08], [CUE.roll[0], 1.08], [CUE.roll[0] + 1.2, 1.2], [CUE.roll[1], 4.2], [CUE.sea, 4.9], [CUE.ireland, 4.6], [CUE.paris, 4.8], [CUE.land[0], 3.0], [CUE.land[1], 1.08], [D, 1.08]]);
      const cam = {
        pos: K.path([[0, [0.45, 4.3, 13.2]], [CUE.hook[1], [0.4, 4.25, 12.4]], [CUE.ny + 1.2, [0.1, 4.2, 15.2]], [CUE.sea, [0.0, 4.4, 14.2]], [CUE.paris, [0.1, 4.3, 14.4]], [D, [0.0, 4.0, 13.6]]]),
        aim: K.path([[0, [0.4, 3.50, -1.4]], [CUE.hook[1], [0.38, 3.55, -1.4]], [CUE.ny + 1.2, [0.0, 3.55, -1.4]], [CUE.sea, [0.0, 3.75, -1.4]], [CUE.paris, [0.0, 3.60, -1.4]], [D, [0.0, 3.35, -1.4]]]),
      };
      const washTint = K.track([[0, WARM], [CUE.ny, WARM], [CUE.ny + 0.9, DAWN], [CUE.sea, DAWN], [CUE.sea + 1.0, NIGHT], [CUE.ireland, NIGHT], [CUE.ireland + 1.0, SUNUP], [CUE.paris, SUNUP], [CUE.paris + 1.0, PARIS]]);
      const washLevel = K.track([[0, 0.25], [CUE.ny, 0.25], [CUE.ny + 0.9, 0.7], [CUE.sea, 0.7], [CUE.sea + 1.0, 0.35], [CUE.ireland, 0.35], [CUE.ireland + 1, 0.7], [CUE.paris, 0.7], [CUE.paris + 1, 0.5]]);
      const horizonTint = K.track([[0, GREY], [CUE.sea, GREY], [CUE.sea + 1, rgb('#3a5aa8')], [CUE.ireland, rgb('#3a5aa8')], [CUE.ireland + 1, rgb('#ffb877')], [CUE.paris, rgb('#ffb877')], [CUE.paris + 1, rgb('#ff9a5a')]]);
      const horizonLevel = K.track([[0, 0.3], [CUE.ny, 0.3], [CUE.ny + 1, 3.0], [CUE.sea, 3.0], [CUE.sea + 1, 2.2], [CUE.ireland, 2.2], [CUE.ireland + 1, 5.0], [CUE.paris, 5.0], [CUE.paris + 1, 3.6]]);

      return {
        update(t) {
          K.look(camera, cam.pos(t), cam.aim(t)); K.focus(camera, [0, 4, -1.4], 0.008);
          // New York arrives, then leaves for the sea
          const nyIn = (z) => inOff(t, CUE.ny + z, CUE.sea + z * 0.5, 1);
          nyFar.position.x = nyIn(0); nyMid.position.x = nyIn(0.15); nyWires.position.x = nyIn(0.3);
          // the sea, with the waves bobbing; it leaves for Paris
          const sx = (z) => inOff(t, CUE.sea + z, CUE.paris + z * 0.5, 1, 14);
          seaFar.position.set(sx(0.0) - 0.2 * t, 0.03 * Math.sin(t * 1.3), Z.far); seaMid.position.set(sx(0.15) + 0.15 * Math.sin(t * 0.9), 0.05 * Math.sin(t * 1.7 + 1), Z.mid); seaFront.position.set(sx(0.3) - 0.25 * Math.sin(t * 0.8), 0.06 * Math.sin(t * 2.1 + 2), Z.front);
          const night = seg(t, CUE.sea + 0.4, CUE.sea + 1.4, E.out) * (1 - seg(t, CUE.ireland, CUE.ireland + 0.8, E.in));
          moon.position.set(-1.6, 8.6 - 2.0 * night + 6 * (1 - night), Z.sky + 0.3);
          stars.forEach((g, i) => { const k = K.clamp(night * 1.3 - i * 0.05); g.position.set(g.userData.x, g.userData.y + 6 * (1 - k), g.position.z); g.rotation.z = 0.2 * Math.sin(t * 0.7 + i); });
          ireland.position.x = inOff(t, CUE.ireland, CUE.paris, 1, 10);
          const paris = seg(t, CUE.paris, CUE.paris + 1.3, E.outQuint);
          tower.position.set(-1.25, 9 * (1 - paris), Z.far + 0.05); tower.rotation.z = 0.02 * Math.exp(-3 * Math.max(0, t - CUE.paris - 1.3)) * Math.sin(TAU * 1.6 * (t - CUE.paris));
          roofs.position.x = inOff(t, CUE.paris + 0.2, null, -1, 12);
          crowd.position.x = inOff(t, CUE.paris + 0.5, null, 1, 9); crowd.position.y = 0.04 * Math.abs(Math.sin(t * 6)) * seg(t, CUE.land[1] - 0.4, CUE.land[1]);
          // the plane, flown on its rods
          const x = px(t), y = py(t), vy = (py(t + 0.05) - py(t - 0.05)) / 0.1, rot = K.clamp(vy * 0.06, -0.12, 0.14) + 0.012 * Math.sin(t * 2.2);
          plane.position.set(x - 3.42 * PS2 * 0.5, y, Z.plane); plane.rotation.z = rot;
          prop.rotation.z = t * 38; prop.scale.y = 0.75 * (0.25 + 0.75 * Math.abs(Math.cos(t * 41)));
          planeRods.forEach((r, i) => { const qx = [-0.9, 1.6][i] * PS2, qy = 2.8 * PS2, c = Math.cos(rot), s = Math.sin(rot); r.position.set(plane.position.x + qx * c - qy * s, y + qx * s + qy * c, Z.plane - 0.03); });
          // easel: pull each card at its scene change; the count runs during the crossing
          cards.forEach((m, i) => { m.position.x = i < CARD_PULL.length ? 5 * seg(t, CARD_PULL[i], CARD_PULL[i] + 0.5, E.in) : 0; });
          const u = seg(t, CUE.count[0], CUE.count[1], E.inOut), key = CARDS[2].count.map(([n]) => Math.round(n * u)).join('|');
          if (key !== shown) { shown = key; const nums = key.split('|').map(Number); cards[2].userData.tex.redraw((c, W, H) => drawCard(c, W, H, CARDS[2], nums)); }
          // lights
          const pAim = [x + 0.2, y + 1.0, Z.plane];
          follow.set(pAim, 1.0, { color: mix3(WARM, WHITE, seg(t, CUE.sea, CUE.sea + 1)), angle: K.lerp(0.1, 0.16, seg(t, CUE.hook[1], CUE.ny + 1)) });
          follow2.set(t < CUE.paris ? [0.6, 1.4, Z.mid] : [0, 0.9, Z.crowd], (t < CUE.ny + 0.5 ? 0 : 0.5) * (1 - 0.8 * night), { color: WARM, angle: K.lerp(0.06, 0.12, seg(t, CUE.paris, CUE.paris + 1)), reach: 1.2 });
          const wl = washLevel(t), wc = washTint(t); wash.forEach((L, i) => L.set([(i ? -1 : 1) * 1.2, 3.0, -1.6], wl, { color: wc }));
          top.set([x + 0.3, y + 0.5, Z.plane], 0.9 - 0.4 * night, { color: mix3(WARM, MOON, night), reach: 1.6 });
          cardLamp.set([EASEL.x, EASEL.y + EASEL.h / 2, Z.easel], 0.62, { color: WARM });
          const hl = horizonLevel(t), hc = horizonTint(t); horizon.forEach((l) => { l.intensity = hl; l.color.setRGB(hc[0], hc[1], hc[2]); });
          lamps.forEach((L, i) => { L.uni.uTime.value = t; L.uni.uSeed.value = (t * 977) % 61;
            dustU.uA.value[i].copy(L.apex); dustU.uD.value[i].copy(L.dir); dustU.uC.value[i].copy(L.color).multiplyScalar(L.level * (L.o.dust == null ? 1 : L.o.dust) * 5); dustU.uK.value[i].set(L.cosO, L.cosI, L.uni.uNear.value); });
          dustU.uTime.value = t;
        },
      };
    },

    sound(k) {
      const G = globalThis.K;
      k.bed('room', 0, D, { gain: 0.8 });
      // the engine: a Wright Whirlwind radial, idling, then pulling, then far away over the sea, then throttled back
      k.withMinor(() => { let t = 0.05; const r = G.rng(4); while (t < D - 0.05) { const pull = G.smooth(CUE.roll[0], CUE.roll[0] + 0.8, t) * (1 - 0.5 * G.smooth(CUE.land[0], CUE.land[1], t)), g = (0.05 + 0.05 * pull) * r.range(0.8, 1) * (t > CUE.sea && t < CUE.paris ? 0.6 : 1);
        k.tone(t, { f: [[0, 95 + 30 * pull], [0.04, 58]], type: 'sawtooth', dur: 0.06, gain: g, filter: 'lowpass', f2: 600 + 350 * pull, pan: 0.15 }); t += 0.11 - 0.045 * pull; } });
      // scene changes: card pulls, flats running in, wood stops
      [CUE.ny - 0.1, CUE.sea, CUE.ireland, CUE.paris].forEach((t) => { k.play('paper', t, { dur: 0.4, gain: 0.7, pan: 0.5 }); k.play('whoosh', t + 0.1, { dur: 0.9, gain: 0.2, top: 1200 }); k.play('thud', t + 1.1, { gain: 0.22, f: 95 }); });
      k.play('roller', CUE.roll[0], { dur: CUE.roll[1] - CUE.roll[0] - 0.8, gain: 0.2 }); k.play('riser', CUE.roll[0] + 0.2, { dur: 1.6, gain: 0.35 }); k.play('whoosh', CUE.roll[1] - 0.6, { dur: 0.8, gain: 0.25, top: 2400 });
      k.noise(CUE.sea, { dur: CUE.ireland - CUE.sea + 1, color: 'brown', filter: 'lowpass', f: [[0, 380], [1.5, 620], [3, 420], [4.5, 650]], gain: 0.16, a: 0.8, hold: CUE.ireland - CUE.sea - 1.2, bus: 'amb' });   // waves
      k.play('sparkle', CUE.sea + 0.9, { gain: 0.35, n: 5 });   // stars flown in
      const n = 33; for (let i = 1; i <= n; i++) k.play('tick', CUE.count[0] + (CUE.count[1] - CUE.count[0]) * i / n, { gain: 0.35, f: 3000 + i * 40, pan: 0.5 });
      k.play('ding', CUE.ireland + 0.6, { gain: 0.35, f: 'E5' });
      k.play('tock', CUE.paris + 1.25, { gain: 0.6, f: 240 }); k.play('thud', CUE.land[1], { gain: 0.45, f: 80 });
      k.noise(CUE.land[1] - 0.2, { dur: D - CUE.land[1] + 0.2, color: 'pink', filter: 'bandpass', f: 1400, q: 0.5, gain: 0.16, a: 0.5, hold: D - CUE.land[1] - 0.8, bus: 'amb' });   // the crowd
      ['C4', 'G4', 'C5', 'E5'].forEach((nn, i) => k.tone(CUE.land[1], { f: nn, type: 'sawtooth', dur: 2.2, gain: 0.03, a: 0.05, hold: 1.0, filter: 'lowpass', f2: [[0, 800], [0.25, 2200], [2, 800]], pan: (i - 1.5) * 0.25, verb: 0.35 }));
      k.play('success', CUE.land[1] + 0.1, { gain: 0.45, f: 'C6' });
    },
  });
}
