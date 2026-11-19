{
  // Spotlight Stage, vertical 1080x1920. Elites Endgame: elite-gardner (made with tools/mkelite.py from src/elite-gardner.js; rig from elite-hetty.js).
  const CARDS = [
    { place: 'BOSTON, 1990', lines: ['$500 MILLION', 'IN 81 MINUTES'] },
    { place: 'THE NIGHT', lines: ['TWO FAKE', 'POLICEMEN'] },
    { place: 'THE BASEMENT', lines: ['BOTH GUARDS', 'HANDCUFFED'] },
    { place: 'THE GALLERY', count: [[13, 'WORK', 'WORKS']], pre: '', sub: 'CUT FROM FRAMES' },
    { place: 'TODAY', lines: ['$10M REWARD', 'UNCLAIMED'] },
  ];
  const FC = globalThis.FILM_CUE, Lc = FC && FC.lines;
  const CUE = Lc ? { c1: Lc[1], c2: Lc[2], c3: Lc[3], c4: Lc[4], c5: Lc[5] || FC.duration - 3 } : { c1: 4, c2: 10, c3: 16, c4: 22, c5: 30 };
  const D = FC ? FC.duration : 34;

  registerStyle({
    id: 'spotlight-stage-elite-gardner', name: 'Spotlight Stage: elite-gardner', duration: D, voiceover: true,
    fonts: ['500 100px "Oswald"', '700 100px "Oswald"', '800 100px "Playfair Display"'],
    render: { samples: 40, shutter: 0.4, tone: 'filmic', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.3, vignette: 0.42, grain: 0.014, fov: 30, background: '#010102' },

    build(S) {
      const { THREE, K, scene, camera } = S;
      const TAU = Math.PI * 2, E = K.ease, seg = K.seg;
      const add = (geo, mat, pos, parent = scene, cast = true) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
      // stage, sized for a tall picture: the opening is 5 wide and 7.4 high
      const CURTAIN_Z = 0.15, CURTAIN_TOP = 11, WING_X = 3.6, OPEN_X = 2.05, HEM_Y = 7.6;
      const Z = { sky: -3.0, far: -2.5, judge: -2.15, mid: -1.95, will: -1.7, bags: -1.5, plane: -1.3, crowd: -0.9, front: -0.75, easel: 0.75 };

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
      // ------------------------------------------------------------ ART (elite-gardner)
      const SKINC = '#e0ad86', GOLD = '#c99a3a', CRIMSON = '#9a1424';
      const P = PROPS({ rect, ell, round, strip, label, INK, SKINC, TAU });
      const fig = (h, o) => P.person(h, o);
      // story helpers: H() hangs a cut-out on rods; fly() flies it in from above at tin and out at tout; slideX() runs a slot actor in from a wing;
      // walls(paint) makes a backdrop sawn into two flats that part (part(t, u)); sizes are stage units (opening ~5 wide, floor y 0)
      const H = (items, z, rods = [[0, 0.6]], seed = 90, res = 260) => hung(cutout(items, { seed, res }), z, rods);
      const A = (h, o, seed = 80, wing = -1) => onSlot(cutout(fig(h, o), { seed, res: 300 }), Z.crowd, wing, 0.45);
      const fly = (g, t, x, y, tin, tout, o = {}) => { const a = seg(t, tin, tin + (o.dur || 0.6), o.ease || E.out), b = tout == null ? 0 : seg(t, tout, tout + 0.5, E.in);
        g.position.set(x, y + (o.drop || 7) * (1 - a) + 8 * b, g.position.z); g.rotation.z = (o.sway == null ? 0.03 : o.sway) * Math.sin(t * 1.3 + x); g.visible = a > 0.001 && b < 0.999; return a * (1 - b); };
      const slideX = (g, t, x, tin, tout, from = -6, to = -6) => { const a = seg(t, tin, tin + 1.1, E.outQuint), b = tout == null ? 0 : seg(t, tout, tout + 1.0, E.in); g.position.x = from + (x - from) * a + (to - x) * b; g.visible = a > 0.001 && b < 0.999; if (g.userData.card) g.userData.card.rotation.z = 0.02 * Math.sin(t * 2 + x); };
      const WALLW = 3.2, SPLIT = 0.3;
      const walls = (paint, z = Z.far, seed = 2) => { const L = cutout([{ draw: paint }, { pts: rect(-WALLW, 0, SPLIT, 8.6) }], { res: 150, seed }); L.position.z = z; const R = cutout([{ draw: paint }, { pts: rect(SPLIT, 0, WALLW, 8.6) }], { res: 150, seed: seed + 1 }); R.position.z = z + 0.004;
        return { L, R, part(t, tin, dur = 1.1) { const u = seg(t, tin, tin + dur, E.inOut); L.position.x = -4.2 * u; R.position.x = 4.2 * u; L.visible = R.visible = u < 0.999; return u; } }; };
      // the gallery: dark green damask, then the museum's front door at night, parting
      const gallery = walls((c) => { c.fillStyle = '#1e3a2e'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(200,180,120,0.08)'; for (let y = 0.6; y < 8.6; y += 0.6) for (let x = -WALLW; x < WALLW; x += 0.6) { c.beginPath(); c.ellipse(x + (Math.round(y / 0.6) % 2) * 0.3, y, 0.12, 0.2, 0, 0, TAU); c.fill(); }
        c.fillStyle = '#5a3a22'; c.fillRect(-WALLW, 0, WALLW * 2, 1.0); c.fillStyle = GOLD; c.fillRect(-WALLW, 1.0, WALLW * 2, 0.06); label(c, 'ISABELLA STEWART GARDNER MUSEUM', 0, 7.6, 0.17, '700 100px "Oswald"', '#e8d8a8'); });
      const frameArt = (w, h, paint) => [{ pts: rect(-w / 2 - 0.14, 0, w / 2 + 0.14, h + 0.28), holes: [rect(-w / 2, 0.14, w / 2, h + 0.14)], fill: GOLD }, ...(paint ? [{ pts: rect(-w / 2, 0.14, w / 2, h + 0.14), fill: '#2a2a30', cut: false }, { draw: paint }] : [])];
      const storm = (c) => { c.fillStyle = '#3a4a5a'; c.fillRect(-0.7, 0.14, 1.4, 1.0); c.fillStyle = '#1a2a3a'; c.beginPath(); c.moveTo(-0.7, 0.14); c.quadraticCurveTo(-0.2, 0.7, 0.7, 0.3); c.lineTo(0.7, 0.14); c.fill();
        c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-0.3, 0.45); c.lineTo(0.3, 0.6); c.lineTo(0.2, 0.4); c.lineTo(-0.25, 0.32); c.fill(); c.fillStyle = '#e8e0cc'; c.beginPath(); c.moveTo(0, 0.55); c.lineTo(0.05, 1.05); c.lineTo(0.3, 0.6); c.fill(); };
      const concert = (c) => { c.fillStyle = '#4a4030'; c.fillRect(-0.55, 0.14, 1.1, 1.1); c.fillStyle = '#c8a050'; c.fillRect(-0.45, 0.25, 0.4, 0.3); [[-0.25, '#e8d8b0'], [0.05, '#8a2a2a'], [0.3, '#2a3a5a']].forEach(([x, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, 0.6, 0.1, 0.22, 0, 0, TAU); c.fill(); c.fillStyle = SKINC; c.beginPath(); c.arc(x, 0.88, 0.06, 0, TAU); c.fill(); c.fillStyle = col; }); };
      const frames = [[-1.0, 3.0, 1.4, 1.0, storm], [0.9, 3.2, 1.1, 1.1, concert]].map(([x, y, w, h, p], i) => { const f = H(frameArt(w, h, null), Z.far + 0.12, [[-0.4, h + 0.28], [0.4, h + 0.28]], 100 + i); f.position.set(x, y, f.position.z); const pic = H([{ pts: rect(-w / 2, 0.14, w / 2, h + 0.14), fill: '#2a2a30' }, { draw: p }], Z.far + 0.1, [], 110 + i); pic.userData.home = [x, y]; return { f, pic }; });
      const door = H([{ pts: rect(-1.2, 0, 1.2, 3.4), fill: '#3a2a1a' }, { pts: rect(-1.0, 0.1, -0.05, 3.2), fill: '#5a3a22', cut: false }, { pts: rect(0.05, 0.1, 1.0, 3.2), fill: '#5a3a22', cut: false }, { pts: ell(-0.2, 1.6, 0.06, 0.06, 10), fill: GOLD, cut: false }, { pts: ell(0.2, 1.6, 0.06, 0.06, 10), fill: GOLD, cut: false }, { draw(c) { label(c, '280 THE FENWAY', 0, 3.0, 0.12, '700 100px "Oswald"', '#e8d8a8'); } }], Z.mid, [], 120);
      const moon = H([{ pts: ell(0, 0, 0.4, 0.4, 24), fill: '#f4ecd0' }], Z.far - 0.1, [], 121);
      const cops = [A(1.75, { coat: '#1e2a4a', hat: 'cap', hatCol: '#1e2a4a', badge: true, moustache: '#1a1410' }, 84), A(1.7, { coat: '#1e2a4a', hat: 'cap', hatCol: '#1e2a4a', badge: true, glasses: true }, 85)];
      const guard = A(1.65, { coat: '#6a6a72', hair: '#5a3418', mood: 'shock' }, 86, 1);
      const cuffs = H(P.handcuffs(), Z.will, [[0, 0.38]], 122); cuffs.scale.setScalar(1.6);
      const knife = H([{ pts: [[-0.5, 0], [0.3, 0], [0.5, 0.06], [0.3, 0.12], [-0.5, 0.12]], fill: '#c8ccd2' }, { pts: rect(-0.8, 0.0, -0.5, 0.12), fill: '#1a1a1e' }], Z.plane, [[-0.6, 0.12]], 123);
      const reward = H([{ pts: rect(-1.1, 0, 1.1, 1.5), fill: '#f4ecd8' }, { draw(c) { label(c, 'REWARD', 0, 1.25, 0.24, '800 100px "Playfair Display"', '#1a1a1a'); label(c, '$10,000,000', 0, 0.8, 0.32, '700 100px "Oswald"', CRIMSON); label(c, 'FOR INFORMATION · FBI', 0, 0.4, 0.1, '700 100px "Oswald"', '#1a1a1a'); } }], Z.will, [[-0.8, 1.5], [0.8, 1.5]], 124);
      const ACT = {
        tints: ['#ffd890', '#9ab4e8', '#d0d4dc', '#ffc98a', '#ffe2bd'],
        update(t) {
          // hook: the paintings are pulled out of their frames, leaving them empty
          const night = seg(t, CUE.c1 - 0.2, CUE.c1 + 0.6) * (1 - seg(t, CUE.c3 - 0.4, CUE.c3 + 0.4)); door.position.set(0, 7.5 * (1 - night), door.position.z); door.visible = night > 0.01; moon.position.set(-1.4, 6.0 + 3 * (1 - night), moon.position.z); moon.visible = night > 0.01;
          frames.forEach(({ f, pic }, i) => { const [x, y] = pic.userData.home, cutA = seg(t, 1.2 + i * 0.5, 1.9 + i * 0.5, E.in) * (1 - seg(t, CUE.c3 - 0.2, CUE.c3 + 0.2)), cutB = seg(t, CUE.c3 + 0.6 + i * 0.7, CUE.c3 + 1.3 + i * 0.7, E.in);
            const gone = t < CUE.c3 ? cutA : cutB; pic.position.set(x, y + 8 * gone, pic.position.z); f.visible = pic.visible = night < 0.99; });
          cops.forEach((g, i) => slideX(g, t, -2.05 + i * 0.5, CUE.c1 + 0.4 + i * 0.3, CUE.c4, -6, -7));
          slideX(guard, t, -1.0, CUE.c2 - 0.2, CUE.c3 - 0.2, 6, 6); fly(cuffs, t, -0.5, 2.6, CUE.c2 + 0.8, CUE.c3 - 0.2, { ease: E.outBack });
          fly(knife, t, 0.4, 4.6, CUE.c3 + 0.2, CUE.c4); knife.rotation.z = -0.6 + 0.3 * Math.sin(t * 3);
          fly(reward, t, 0.1, 4.6, CUE.c4 + 0.6, null, { ease: E.outBack });
        },
        follow: (t) => [t < CUE.c2 + 0.5 ? cops[0].position.x + 0.3 : guard.position.x, 1.4, Z.crowd],
        spot2: (t) => [[0, 3.6, Z.far + 0.1], 0.3 + 0.5 * (1 - seg(t, CUE.c1 - 0.2, CUE.c1 + 0.4)) + 0.5 * seg(t, CUE.c3, CUE.c3 + 0.4)],
        top: (t) => [[0.1, 5.2, Z.will], 0.2 + 0.9 * seg(t, CUE.c4 + 0.6, CUE.c4 + 1.2)],
        horizon: (t) => seg(t, CUE.c1, CUE.c1 + 0.6) * (1 - seg(t, CUE.c3 - 0.3, CUE.c3 + 0.3)) * 0.8,
      };

      // ------------------------------------------------------------ the easel: one card per scene, bottom right of the picture
      const EASEL = { x: 0.42, w: 2.3, h: 1.1, y: 0.62, tilt: -0.1 }, CPX = 380, INKC = '#14110e';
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
        else { card.count.forEach(([, one, many], i) => { const n = nums[i], y = Y[i], x = W * 0.46;
          c.textAlign = 'right'; c.font = '700 150px "Oswald"'; c.fillText((card.pre == null ? '$' : card.pre) + n, x + 40, y + 10);
          c.textAlign = 'left'; c.font = '500 104px "Oswald"'; c.fillText(n === 1 ? one : many, x + 66, y + 10); });
          if (card.sub) { c.textAlign = 'center'; c.font = '500 96px "Oswald"'; c.fillText(card.sub, W / 2, Y[1]); } }
      }
      const easel = new THREE.Group(); easel.position.set(EASEL.x, 0, Z.easel); easel.rotation.x = EASEL.tilt; scene.add(easel);
      for (const sx of [-1, 1]) { const leg = add(K.roundedBox(0.07, 1.9, 0.05, 0.012, 2), wood, [sx * 1.0, 0.93, -0.06], easel); leg.rotation.z = -sx * 0.07; }
      add(K.roundedBox(EASEL.w + 0.2, 0.05, 0.14, 0.012, 2), wood, [0, EASEL.y - 0.03, 0.03], easel);
      const edgeMat = new THREE.MeshStandardMaterial({ color: '#d9cdb0', roughness: 0.9 }), backMat = new THREE.MeshStandardMaterial({ color: '#cbbd9c', roughness: 0.95 });
      const cards = CARDS.map((card, i) => { const tex = K.canvasTex(EASEL.w * CPX, Math.round(EASEL.h * CPX), (c, W, H) => drawCard(c, W, H, card, [12]));
        const m = add(new THREE.BoxGeometry(EASEL.w, EASEL.h, 0.014), [edgeMat, edgeMat, edgeMat, edgeMat, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), backMat], [0, EASEL.y + EASEL.h / 2, 0.02 * (CARDS.length - i)], easel);
        m.userData.tex = tex; return m; });
      const CARD_PULL = [CUE.c1, CUE.c2, CUE.c3, CUE.c4], shownN = {};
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

      const MOT = globalThis.MOTION_BUILD ? MOTION_BUILD({ THREE, K, camera, cutout, hung, Z, cam, PROPS: globalThis.PROPS, rect, ell, round, strip, label, INK }) : null;   // motion layer (lib/motion.js)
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

          lamps.forEach((L, i) => { L.uni.uTime.value = t; L.uni.uSeed.value = (t * 977) % 61;
            dustU.uA.value[i].copy(L.apex); dustU.uD.value[i].copy(L.dir); dustU.uC.value[i].copy(L.color).multiplyScalar(L.level * (L.o.dust == null ? 1 : L.o.dust) * 5); dustU.uK.value[i].set(L.cosO, L.cosI, L.uni.uNear.value); });
          dustU.uTime.value = t;
        },
      };
    },

    sound(k) {
      k.bed('room', 0, D, { gain: 0.8 }); k.bed('vinyl', 0, D, { gain: 0.6 });
      const MUS = [['B2', 'F#3', 'D4', 'A4'], ['G2', 'D3', 'B3', 'F#4']];
      k.music('pad', 0, CUE.c4, { bpm: 60, chords: [MUS[0]], gain: 0.7 }); k.music('pad', CUE.c4, D, { bpm: 60, chords: [MUS[1]], gain: 0.75 });
      [CUE.c1, CUE.c2, CUE.c3, CUE.c4].forEach((t) => { k.play('paper', t, { dur: 0.4, gain: 0.6, pan: 0.5 }); k.play('swish', t + 0.1, { dur: 0.3, gain: 0.2, pan: 0.6 }); });
      for (let i = 0; i < 2; i++) k.play('slap', 1.2 + i * 0.5, { gain: 0.3 }); k.play('thud', CUE.c1 + 0.8, { gain: 0.4, f: 100 }); k.play('thud', CUE.c1 + 1.1, { gain: 0.4, f: 100 });
      k.play('key', CUE.c2 + 0.9, { gain: 0.45 }); k.play('slap', CUE.c2 + 1.0, { gain: 0.3 }); for (let i = 0; i < 2; i++) k.play('erase', CUE.c3 + 0.7 + i * 0.7, { dur: 0.5, gain: 0.4 });
      k.play('stamp', CUE.c4 + 0.9, { gain: 0.5 }); k.play('bell', CUE.c4 + 1.6, { gain: 0.3 });
    },
  });
}
