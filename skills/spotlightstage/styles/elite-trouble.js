{
  // ---------------------------------------------------------------- content (change this block first for a new story)
  // Spotlight Stage, vertical 1080x1920. Elites Endgame: Leona Helmsley's $12 million dog. Narrated by Carl (Cartesia).
  // Facts: Helmsley died Aug 2007; her will left $12M in trust for her Maltese, Trouble, and nothing to two of her four
  // grandchildren. In June 2008 a Manhattan Surrogate's Court judge cut the dog's trust to $2M; the other $10M went to
  // her charitable trust. (NYT 2007-08; AP 2008)
  const CARDS = [
    { place: 'NEW YORK, 2007', lines: ['$12 MILLION', 'LEFT TO A DOG'] },
    { place: 'THE WILL', lines: ['2 GRANDCHILDREN', 'GOT NOTHING'] },
    { place: 'THE COURT, 2008', lines: ['THE FAMILY', 'FIGHTS BACK'] },
    { place: "THE DOG'S FORTUNE", count: [[12, 'MILLION', 'MILLION']], sub: 'DOLLARS' },
    { place: 'THE OTHER $10 MILLION', lines: ['WENT TO', 'HER CHARITY'] },
  ];
  // The prompt book (seconds). From the render workflow: FILM_CUE = { lines: [start of each voice line], duration }.
  const FC = globalThis.FILM_CUE, Lc = FC && FC.lines;
  if (Lc) globalThis.TROUBLE_CUE = { hook: [0, Lc[1] - 0.4], will: Lc[1], court: Lc[2], cut: [Lc[3] + 0.3, Lc[4] - 0.6], charity: Lc[4] };
  if (FC) globalThis.TROUBLE_D = FC.duration;
  const CUE = (globalThis.TROUBLE_CUE) || {
    hook: [0, 4.0],        // line 1: tight on the dog on its cushion, money bags flown in around it
    will: 4.4,             // line 2: the will is flown in over the portrait; the grandchildren slide in; NOTHING is stamped
    court: 9.6,            // line 3: change in view: the parlour wall parts, the judge's bench slides in, the judge rises
    cut: [13.6, 17.2],     // line 4: gavel; the count runs 12 -> 2 while five of the six bags are flown out
    charity: 18.2,         // line 5: light closes in on the dog and its one bag
  };
  const D = (globalThis.TROUBLE_D) || 23;

  registerStyle({
    id: 'spotlight-stage-trouble', name: 'Spotlight Stage: The $12 Million Dog', duration: D, voiceover: true,
    id: 'spotlight-stage-lindbergh', name: 'Spotlight Stage: Lindbergh', duration: D, voiceover: true,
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

      // ------------------------------------------------------------ ART: a Fifth Avenue parlour (green damask, gold, crimson), then a courtroom (dark oak, steel-blue light)
      const SKINC = '#e0ad86', GOLD = '#c99a3a', GOLD2 = '#8a6420', CRIMSON = '#9a1424';
      const bump = (cx, cy, rx, ry, n = 44, k = 9, a = 0.07) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU, r = 1 + a * Math.sin(t * k); return [cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]; });   // fluffy outline
      function figArt(h, coat, o = {}) {   // a simple person, front view, height h
        const it = [], P = (x, y) => [x * h, y * h];
        it.push({ pts: [P(-0.11, 0.0), P(-0.06, 0.0), P(-0.05, 0.45), P(0.05, 0.45), P(0.06, 0), P(0.11, 0), P(0.12, 0.62), P(-0.12, 0.62)], fill: o.legs || '#2a2a30' });
        it.push({ pts: round([P(-0.16, 0.42), P(0.16, 0.42), P(0.15, 0.78), P(0.08, 0.84), P(-0.08, 0.84), P(-0.15, 0.78)], 2), fill: coat });
        if (o.collar) it.push({ pts: [P(-0.05, 0.84), P(0.05, 0.84), P(0, 0.74)], fill: o.collar, cut: false, ink: 0.006 });
        if (o.hairBack) it.push({ pts: ell(0, 0.9 * h, 0.1 * h, 0.13 * h, 18), fill: o.hairBack });
        it.push({ pts: ell(0, 0.92 * h, 0.075 * h, 0.085 * h, 18), fill: SKINC });
        if (o.hair) it.push({ pts: ell(0, 0.96 * h, 0.08 * h, 0.06 * h, 16, 0, Math.PI), fill: o.hair });
        if (o.glasses) [-0.03, 0.03].forEach((dx) => it.push({ pts: ell(dx * h, 0.925 * h, 0.022 * h, 0.016 * h, 12), fill: '#d8e4ee', cut: false, ink: 0.006 }));
        if (o.sad) it.push({ line: [P(-0.025, 0.875), P(0, 0.885), P(0.025, 0.875)], w: 0.006 * h * 3, color: INK });
        return it;
      }
      // the wall of the parlour: one painting, sawn into two flats that part like doors
      const WALLW = 3.2, SPLIT = 0.45;
      function paintWall(c) {
        const box = (x0, y0, x1, y1, col) => { c.fillStyle = col; c.fillRect(x0, y0, x1 - x0, y1 - y0); };
        box(-WALLW, 0, WALLW, 8.6, '#284a3a');
        c.fillStyle = 'rgba(160,200,150,0.13)'; for (let y = 1.9; y < 8.6; y += 0.42) for (let x = -WALLW; x < WALLW; x += 0.42) { const xo = x + ((Math.round(y / 0.42) % 2) * 0.21); c.beginPath(); c.moveTo(xo, y - 0.12); c.lineTo(xo + 0.08, y); c.lineTo(xo, y + 0.12); c.lineTo(xo - 0.08, y); c.fill(); }   // damask
        box(-WALLW, 0, WALLW, 1.65, '#5a3420'); for (let x = -WALLW + 0.1; x < WALLW; x += 0.7) { c.strokeStyle = 'rgba(20,10,4,0.6)'; c.lineWidth = 0.03; c.strokeRect(x, 0.25, 0.55, 1.15); }   // wainscot panels
        box(-WALLW, 1.62, WALLW, 1.74, GOLD);
        // the portrait of the lady of the house
        const px = -0.3, py = 5.7; box(px - 0.72, py - 0.9, px + 0.72, py + 0.9, GOLD); box(px - 0.6, py - 0.78, px + 0.6, py + 0.78, '#16261e');
        c.fillStyle = '#a8222c'; c.beginPath(); c.ellipse(px, py - 0.62, 0.48, 0.32, 0, Math.PI, 0, true); c.fill();
        c.fillStyle = SKINC; c.fillRect(px - 0.06, py - 0.42, 0.12, 0.16);
        c.fillStyle = '#2a1a12'; c.beginPath(); c.ellipse(px, py + 0.06, 0.3, 0.3, 0, 0, TAU); c.fill();
        c.fillStyle = SKINC; c.beginPath(); c.ellipse(px, py - 0.1, 0.18, 0.24, 0, 0, TAU); c.fill();
        c.fillStyle = '#b81c2a'; c.beginPath(); c.ellipse(px, py - 0.24, 0.05, 0.022, 0, 0, TAU); c.fill();
        c.fillStyle = INK; [-0.07, 0.07].forEach((dx) => { c.beginPath(); c.ellipse(px + dx, py - 0.06, 0.02, 0.015, 0, 0, TAU); c.fill(); });
        c.fillStyle = '#f4efe2'; for (let i = 0; i < 9; i++) { const a = Math.PI + 0.35 + i * 0.3; c.beginPath(); c.arc(px + Math.cos(a) * 0.17, py - 0.32 + Math.sin(a) * 0.1 + 0.12, 0.028, 0, TAU); c.fill(); }   // pearls
        // a tall window with crimson drapes
        box(1.15, 2.6, 2.25, 5.6, '#1a2440'); c.strokeStyle = GOLD; c.lineWidth = 0.05; c.strokeRect(1.15, 2.6, 1.1, 3.0); box(1.67, 2.6, 1.73, 5.6, GOLD);
        c.fillStyle = CRIMSON; [[0.9, 1.35], [2.05, 2.5]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, 6.0); c.lineTo(b, 6.0); c.quadraticCurveTo((a + b) / 2, 4.0, (a + b) / 2 + (a < 1.5 ? -0.1 : 0.1), 2.3); c.lineTo(a < 1.5 ? a : b, 2.3); c.fill(); });
        box(-WALLW, 8.0, WALLW, 8.15, GOLD);
      }
      const wallL = cutout([{ draw: paintWall }, { pts: rect(-WALLW, 0, SPLIT, 8.6) }], { res: 150, seed: 2 }); wallL.position.z = Z.far;
      const wallR = cutout([{ draw: paintWall }, { pts: rect(SPLIT, 0, WALLW, 8.6) }], { res: 150, seed: 3 }); wallR.position.z = Z.far + 0.004;
      // the gilt pedestal and its velvet cushion, and the dog on it
      const DOGX = -0.3, CUSH = 1.9;
      const pedItems = [{ pts: rect(-0.38, 0, 0.38, 0.16), fill: GOLD }, { pts: rect(-0.24, 0.16, 0.24, 1.66), fill: GOLD }, { pts: rect(-0.38, 1.66, 0.38, 1.82), fill: GOLD },
        { pts: round(rect(-0.55, 1.8, 0.55, 2.12), 2), fill: CRIMSON }, { line: [[-0.5, 1.96], [0.5, 1.96]], w: 0.02, color: '#e0b04a' }, ...[-0.53, 0.53].map((x) => ({ pts: ell(x, 1.84, 0.05, 0.07, 10), fill: '#e0b04a' }))];
      for (let x = -0.16; x <= 0.17; x += 0.08) pedItems.push({ line: [[x, 0.22], [x, 1.6]], w: 0.012, color: GOLD2 });
      const pedestal = flat(pedItems, Z.plane, 21); pedestal.position.x = DOGX;
      function dogArt() {
        const W = '#f7f3ea', W2 = '#e9e1cf';
        return [{ pts: bump(-0.42, 0.5, 0.17, 0.13, 30, 7, 0.1), fill: W2 }, { pts: bump(0, 0.3, 0.42, 0.27, 50, 11), fill: W },
          { pts: bump(0.36, 0.6, 0.21, 0.2, 40, 9, 0.08), fill: W }, { pts: bump(0.27, 0.46, 0.08, 0.17, 24, 6, 0.08), fill: W2 },
          { pts: ell(0.44, 0.63, 0.032, 0.036, 12), fill: INK, ink: 0 }, { pts: ell(0.575, 0.57, 0.04, 0.034, 12), fill: INK, ink: 0 }, { pts: ell(0.452, 0.645, 0.01, 0.01, 6), fill: '#ffffff', cut: false, ink: 0 },
          { pts: [[0.27, 0.78], [0.35, 0.74], [0.27, 0.7]], fill: '#e8508a' }, { pts: [[0.43, 0.78], [0.35, 0.74], [0.43, 0.7]], fill: '#e8508a' },
          { pts: [[0.25, 0.8], [0.49, 0.8], [0.52, 0.97], [0.44, 0.89], [0.37, 1.0], [0.3, 0.89], [0.22, 0.97]], fill: '#e3b341' }];
      }
      const dog = hung(cutout(dogArt(), { res: 360, seed: 22 }), Z.plane - 0.06, []); dog.position.set(DOGX - 0.05, CUSH + 0.1, Z.plane - 0.06); dog.scale.setScalar(1.15);
      // six money bags, flown in on rods around the dog
      function bagArt() { return [{ pts: round([[-0.34, 0], [0.34, 0], [0.42, 0.33], [0.26, 0.6], [0.11, 0.68], [-0.11, 0.68], [-0.26, 0.6], [-0.42, 0.33]], 2), fill: '#c9a46a' },
        { pts: round([[-0.14, 0.64], [0.14, 0.64], [0.2, 0.86], [0.08, 0.78], [0, 0.9], [-0.08, 0.78], [-0.2, 0.86]], 1), fill: '#b8925a' }, { pts: rect(-0.15, 0.62, 0.15, 0.68), fill: '#6a3a1a' },
        { draw(c) { label(c, '$', 0, 0.3, 0.42, '800 100px "Playfair Display"', '#2f5a2a'); } }]; }
      const BAGS = [[-1.45, 2.3], [0.95, 2.3], [-1.5, 3.35], [1.0, 3.35], [-1.4, 4.4], [0.9, 4.4]];
      const bags = BAGS.map((p, i) => { const g = hung(cutout(bagArt(), { seed: 30 + i, res: 260 }), Z.bags + (i % 2) * 0.03, [[0, 0.86]]); g.userData.home = p; return g; });
      // the will, flown in over the portrait, and the stamp
      function willArt() { return [{ pts: rect(-0.9, 0, 0.9, 2.3), fill: '#efe3c2' }, { pts: round(rect(-0.98, 2.22, 0.98, 2.42), 1), fill: '#d8c79a' }, { pts: round(rect(-0.98, -0.1, 0.98, 0.1), 1), fill: '#d8c79a' },
        { draw(c) { label(c, 'LAST WILL', 0, 2.0, 0.2, '800 100px "Playfair Display"', '#2a1c12'); label(c, '& TESTAMENT', 0, 1.8, 0.14, '800 100px "Playfair Display"', '#2a1c12');
          c.strokeStyle = 'rgba(42,28,18,0.35)'; c.lineWidth = 0.012; for (let y = 1.55; y > 0.25; y -= 0.11) { if (y < 1.4 && y > 0.6) continue; c.beginPath(); c.moveTo(-0.7, y); c.lineTo(0.7, y); c.stroke(); }
          label(c, 'TO MY DOG, TROUBLE:', 0, 1.3, 0.11, '700 100px "Oswald"', '#2a1c12'); label(c, '$12,000,000', 0, 1.1, 0.22, '700 100px "Oswald"', '#1f5a2a');
          label(c, 'TO TWO GRANDCHILDREN:', 0, 0.82, 0.1, '700 100px "Oswald"', '#2a1c12'); label(c, '$0', 0, 0.6, 0.24, '700 100px "Oswald"', '#a8141c'); } }]; }
      const will = hung(cutout(willArt(), { res: 300, seed: 40, thick: 0.02 }), Z.will, [[-0.7, 2.42], [0.7, 2.42]]);
      const stamp = hung(cutout([{ pts: round(rect(-0.62, -0.17, 0.62, 0.17), 1), fill: '#c8141c' }, { draw(c) { label(c, 'NOTHING', 0, 0, 0.2, '700 100px "Oswald"', '#fff2e0'); } }], { res: 300, seed: 41, thick: 0.02 }), Z.will + 0.06, []);
      // the two grandchildren, slid in from the left
      const kids = [[1.6, '#3a4a6a', { hair: '#3a2416', legs: '#2a2a30' }], [1.5, '#6a3a4a', { hairBack: '#5a3a1a', hair: '#5a3a1a', legs: '#2a2a3a' }]].map(([h, coat, o], i) => { const g = onSlot(cutout(figArt(h, coat, Object.assign({ sad: true }, o)), { seed: 50 + i, res: 300 }), Z.crowd + i * 0.05, -1, 0.4); return g; });
      // the courtroom: oak back cloth, the judge's bench, the judge, the gavel
      const COURT = add(new THREE.PlaneGeometry(9, 10), new THREE.MeshStandardMaterial({ roughness: 1, map: K.canvasTex(900, 1000, (c, w, h) => {
        c.fillStyle = '#3a2214'; c.fillRect(0, 0, w, h); for (let x = 30; x < w; x += 160) for (let y = 40; y < h; y += 260) { c.fillStyle = '#4e2e1a'; c.fillRect(x, y, 130, 220); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 4; c.strokeRect(x, y, 130, 220); }
        c.fillStyle = '#c99a3a'; c.beginPath(); c.arc(w / 2 + 25, 290, 110, 0, TAU); c.fill(); c.fillStyle = '#3a2214'; c.beginPath(); c.arc(w / 2 + 25, 290, 92, 0, TAU); c.fill(); c.fillStyle = '#c99a3a'; c.font = '700 34px Oswald'; c.textAlign = 'center'; c.fillText('IN GOD WE TRUST', w / 2 + 25, 470);
        c.font = '800 46px "Playfair Display"'; c.fillText('⚖', w / 2 + 25, 306);
      }) }), [0, 4.4, Z.sky], scene, false); COURT.receiveShadow = false;
      const benchItems = [{ pts: rect(-1.35, 0, 1.95, 3.0), fill: '#4a2a18' }, { pts: rect(-1.5, 2.95, 2.1, 3.2), fill: '#6a3e22' }];
      for (let x = -1.15; x < 1.8; x += 0.75) benchItems.push({ pts: rect(x, 0.25, x + 0.6, 2.7), fill: '#5a3420', cut: false, ink: 0.01 });
      benchItems.push({ pts: ell(0.3, 1.65, 0.38, 0.38, 30), fill: GOLD, cut: false }, { draw(c) { label(c, 'SURROGATE\'S', 0.3, 1.74, 0.09, '700 100px "Oswald"', '#2a1a0e'); label(c, 'COURT', 0.3, 1.58, 0.12, '700 100px "Oswald"', '#2a1a0e'); } });
      const bench = flat(benchItems, Z.mid, 60);
      const judge = hung(cutout(figArt(2.1, '#141418', { hair: '#d8d8d8', glasses: true, collar: '#f4f0e6', legs: '#141418' }), { seed: 61, res: 300 }), Z.judge, []);
      const gavel = new THREE.Group(); gavel.position.set(1.55, 3.25, Z.mid + 0.12); scene.add(gavel);
      const gavelCard = cutout([{ pts: strip([[0, 0], [0.62, 0]], 0.07), fill: '#7a4a24' }, { pts: round(rect(0.55, -0.13, 0.82, 0.13), 1), fill: '#3a2214' }], { seed: 62, res: 300, parent: gavel }); gavelCard.position.x = -0.1;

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
          c.textAlign = 'right'; c.font = '700 150px "Oswald"'; c.fillText('$' + n, x + 40, y + 10);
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
      let shown = '';
      const CARD_PULL = [CUE.will, CUE.court, CUE.cut[0] - 0.3, CUE.charity];

      // ------------------------------------------------------------ the prompt book: where everything is at time t
      const rgb = (h) => new THREE.Color(h).toArray(), mix3 = (a, b, k) => [K.lerp(a[0], b[0], k), K.lerp(a[1], b[1], k), K.lerp(a[2], b[2], k)];
      const WARM = rgb('#ffe2bd'), AMBER = rgb('#ffc98a'), LAV = rgb('#c8b8ff'), STEEL = rgb('#9ab4e8'), WHITE = rgb('#f4f1ea');
      const inOff = (t, tin, tout, dir = 1, dist = 12) => dist * dir * (1 - seg(t, tin, tin + 1.2, E.outQuint)) - (tout == null ? 0 : dist * dir * seg(t, tout, tout + 1.0, E.in));
      const cam = {
        pos: K.path([[0, [0.05, 3.3, 10.4]], [CUE.hook[1], [0.05, 3.4, 10.9]], [CUE.will + 1.2, [0.0, 3.8, 12.8]], [CUE.court + 1.0, [0.05, 3.85, 13.0]], [CUE.cut[1], [0.1, 3.6, 11.8]], [D, [0.0, 3.2, 10.6]]]),
        aim: K.path([[0, [0.0, 3.0, -1.4]], [CUE.hook[1], [0.0, 3.1, -1.4]], [CUE.will + 1.2, [0.0, 3.6, -1.4]], [CUE.court + 1.0, [0.05, 3.6, -1.4]], [CUE.cut[1], [0.0, 3.3, -1.4]], [D, [0.0, 2.9, -1.4]]]),
      };
      const washTint = K.track([[0, AMBER], [CUE.will, AMBER], [CUE.will + 0.9, LAV], [CUE.court, LAV], [CUE.court + 1.0, STEEL], [CUE.charity, STEEL], [CUE.charity + 1.0, WARM]]);
      const washLevel = K.track([[0, 0.55], [CUE.will, 0.55], [CUE.will + 0.9, 0.5], [CUE.court, 0.5], [CUE.court + 1.0, 0.45], [CUE.charity, 0.45], [CUE.charity + 1.2, 0.18]]);
      const horizonLevel = K.track([[0, 0], [CUE.court, 0], [CUE.court + 1.0, 3.2], [CUE.charity, 3.2], [CUE.charity + 1.2, 0.8]]);

      const MOT = globalThis.MOTION_BUILD ? MOTION_BUILD({ THREE, K, camera, cutout, hung, Z, cam, PROPS: globalThis.PROPS, rect, ell, round, strip, label, INK }) : null;   // motion layer (lib/motion.js)
      return {
        update(t) {
          K.look(camera, cam.pos(t), cam.aim(t)); K.focus(camera, [0, 3.4, -1.4], 0.008);
          if (MOT) MOT.update(t);
          // the parlour wall parts for the court
          const part = seg(t, CUE.court, CUE.court + 1.1, E.inOut); wallL.position.x = -4.2 * part; wallR.position.x = 4.2 * part;
          // the dog breathes and turns its head a little; the pedestal stays put
          dog.position.y = CUSH + 0.1 + 0.012 * Math.sin(t * 2.4); dog.rotation.z = 0.02 * Math.sin(t * 0.9);
          // the bags: flown in during the hook, five flown out one by one during the cut
          bags.forEach((g, i) => { const [x, y] = g.userData.home, tin = -0.9 + i * 0.32, ts = t - tin - 0.55;
            const out = i === 0 ? 0 : seg(t, CUE.cut[0] + (i - 1) * 0.55, CUE.cut[0] + (i - 1) * 0.55 + 0.7, E.in);
            g.position.set(x, y + 6.5 * (1 - seg(t, tin, tin + 0.55, E.out)) + 7 * out, g.position.z); g.rotation.z = ts > 0 ? 0.05 * Math.exp(-4 * ts) * Math.sin(TAU * 2.2 * ts) + 0.015 * Math.sin(t * 1.1 + i) : 0; });
          // the will flies in over the portrait, NOTHING is stamped, the will flies out for the court
          const wv = seg(t, CUE.will + 0.15, CUE.will + 0.85, E.out) * (1 - seg(t, CUE.court - 0.2, CUE.court + 0.5, E.in));
          will.position.set(-0.3, 4.5 + 6 * (1 - wv), Z.will); will.rotation.z = 0.03 * Math.sin(t * 1.3);
          const st = seg(t, CUE.will + 2.6, CUE.will + 2.8, E.outBack), stOut = seg(t, CUE.court - 0.2, CUE.court + 0.5, E.in);
          stamp.position.set(-0.3, 5.05 + 6 * stOut, Z.will + 0.06); stamp.rotation.z = -0.22; stamp.scale.setScalar(Math.max(0.001, st * (1 + 0.6 * (1 - st)))); stamp.visible = st > 0.001;
          // the grandchildren slide in from the left and stay; they leave when the light closes in
          kids.forEach((g, i) => { g.position.x = [-1.6, -1.05][i] - 5 * (1 - seg(t, CUE.will + 0.9 + i * 0.2, CUE.will + 2.0 + i * 0.2, E.outQuint)) - 5 * seg(t, CUE.charity, CUE.charity + 1.0, E.in); g.userData.card.rotation.z = 0.02 * Math.sin(t * 2 + i); });
          // the court: the bench slides in from the right, the judge rises behind it
          bench.position.x = inOff(t, CUE.court + 0.2, null, 1, 7);
          const jr = seg(t, CUE.court + 0.8, CUE.court + 1.6, E.outBack); judge.position.set(0.35, 1.55 - 2.6 * (1 - jr), Z.judge); judge.visible = t > CUE.court;
          gavel.position.x = 1.55 + 7 * (1 - seg(t, CUE.court + 0.2, CUE.court + 1.4, E.outQuint));
          let g = 0.85; [CUE.cut[0] - 0.15, CUE.cut[1]].forEach((ts) => { const u = t - ts; if (u > -0.15 && u < 0) g = K.lerp(0.85, -0.1, (u + 0.15) / 0.15); else if (u >= 0 && u < 0.6) g = K.lerp(-0.1, 0.85, K.smooth(0.05, 0.6, u)); }); gavel.rotation.z = g;
          // easel: pull each card at its scene change; the fortune counts down from 12 to 2
          cards.forEach((m, i) => { m.position.x = i < CARD_PULL.length ? 5 * seg(t, CARD_PULL[i], CARD_PULL[i] + 0.5, E.in) : 0; });
          const n = Math.round(12 - 10 * seg(t, CUE.cut[0], CUE.cut[1] - 0.3, E.inOut));
          if (String(n) !== shown) { shown = String(n); cards[3].userData.tex.redraw((c, W, H) => drawCard(c, W, H, CARDS[3], [n])); }
          // lights: the follow spot never leaves the dog; the second one finds the grandchildren, then the judge
          const close = seg(t, CUE.charity, CUE.charity + 1.2, E.inOut);
          follow.set([DOGX, CUSH + 0.55, Z.plane], 1.0, { color: WARM, angle: K.lerp(0.1, 0.075, close) });
          const onKids = seg(t, CUE.will + 1.0, CUE.will + 2.0), onJudge = seg(t, CUE.cut[0] - 0.8, CUE.cut[0]);
          follow2.set(onJudge > 0 ? mix3([-1.3, 1.1, Z.crowd], [0.35, 3.5, Z.judge], onJudge) : [-1.3, 1.1, Z.crowd], 0.6 * onKids * (1 - close), { color: WHITE, angle: K.lerp(0.075, 0.06, onJudge), reach: 1.2 });
          const wl = washLevel(t), wc = washTint(t); wash.forEach((L, i) => L.set([(i ? -1 : 1) * 1.2, 3.0, -1.6], wl, { color: wc }));
          top.set([-0.25, 3.3, Z.bags], 0.8 * (1 - 0.5 * close), { color: mix3(WARM, AMBER, close), reach: 1.6 });
          cardLamp.set([EASEL.x, EASEL.y + EASEL.h / 2, Z.easel], 0.62, { color: WARM });
          const hl = horizonLevel(t); horizon.forEach((l) => { l.intensity = hl; l.color.setRGB(STEEL[0], STEEL[1], STEEL[2]); });
          lamps.forEach((L, i) => { L.uni.uTime.value = t; L.uni.uSeed.value = (t * 977) % 61;
            dustU.uA.value[i].copy(L.apex); dustU.uD.value[i].copy(L.dir); dustU.uC.value[i].copy(L.color).multiplyScalar(L.level * (L.o.dust == null ? 1 : L.o.dust) * 5); dustU.uK.value[i].set(L.cosO, L.cosI, L.uni.uNear.value); });
          dustU.uTime.value = t;
        },
      };
    },

    sound(k) {
      k.bed('room', 0, D, { gain: 0.8 });
      k.music('pad', 0, CUE.court, { bpm: 60, chords: [['F3', 'C4', 'A4', 'E4']], gain: 0.8 });
      k.music('pad', CUE.court, D, { bpm: 60, chords: [['D3', 'A3', 'F4', 'C5']], gain: 0.7 });
      for (let i = 0; i < 6; i++) { const t = -0.9 + i * 0.32 + 0.55; if (t > 0) { k.play('thud', t, { gain: 0.3, f: 120 }); k.play('sparkle', t + 0.02, { gain: 0.35, n: 4 }); } }   // bags land, coins clink
      k.play('swish', CUE.will + 0.15, { dur: 0.5, gain: 0.25 }); k.play('paper', CUE.will + 0.7, { dur: 0.4, gain: 0.7 }); k.play('stamp', CUE.will + 2.6, { gain: 0.8 });
      k.play('roller', CUE.will + 0.9, { dur: 1.2, gain: 0.18, pan: -0.5 });
      [CUE.will, CUE.court, CUE.cut[0] - 0.3, CUE.charity].forEach((t) => { k.play('paper', t, { dur: 0.4, gain: 0.6, pan: 0.5 }); k.play('swish', t + 0.1, { dur: 0.3, gain: 0.2, pan: 0.6 }); });
      k.play('roller', CUE.court, { dur: 1.1, gain: 0.24 }); k.play('whoosh', CUE.court + 0.1, { dur: 1.0, gain: 0.22, top: 1500 }); k.play('thud', CUE.court + 1.3, { gain: 0.3, f: 90 }); k.play('swish', CUE.court + 0.8, { dur: 0.6, gain: 0.2 });
      [CUE.cut[0], CUE.cut[1]].forEach((t) => { k.play('impact', t, { gain: 0.7 }); k.play('tock', t, { gain: 0.6, f: 220 }); });
      for (let i = 1; i <= 5; i++) { const t = CUE.cut[0] + (i - 1) * 0.55; k.play('whoosh', t + 0.2, { dur: 0.6, gain: 0.18, top: 2200 }); k.play('tick', t + 0.3, { gain: 0.4, f: 3200 - i * 200 }); }
      k.play('ding', CUE.charity + 0.6, { gain: 0.35, f: 'E5' }); k.play('sparkle', CUE.charity + 0.7, { gain: 0.3, n: 5 });
    },
  });
}
