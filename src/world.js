import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createTextures, rng } from './textures.js';
import { SURFACES, CHECKPOINTS, START, FINISH_Z, GAPS } from './level.js';

const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function mergeAll(geos) {
  const non = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  return mergeGeometries(non, false);
}

function cloneTex(tex, rx = 1, ry = 1) {
  const t = tex.clone();
  t.needsUpdate = true;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  return t;
}

function setShadow(mesh, cast = true, receive = false) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

export function buildWorld(scene) {
  const T = createTextures();
  const rand = rng(20261220);

  scene.fog = new THREE.Fog(0xf39a6d, 46, 248);

  // ------------------------------------------------------------ lights
  const hemi = new THREE.HemisphereLight(0xffd9b3, 0x2b5a49, 1.25);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xffc7a0, 0.18);
  scene.add(ambient);

  const sunLight = new THREE.DirectionalLight(0xffd3a2, 2.7);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -19;
  sunLight.shadow.camera.right = 19;
  sunLight.shadow.camera.top = 21;
  sunLight.shadow.camera.bottom = -19;
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 80;
  sunLight.shadow.bias = -0.0006;
  sunLight.shadow.normalBias = 0.045;
  sunLight.shadow.radius = 2.4;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // cool sky fill from the opposite side
  const fill = new THREE.DirectionalLight(0x9fd8ff, 0.42);
  fill.position.set(8, 10, 22);
  scene.add(fill);

  // ------------------------------------------------------------ sky dome
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color('#203f6d') },
      uMid: { value: new THREE.Color('#b45470') },
      uHorizon: { value: new THREE.Color('#ffb066') },
      uGlow: { value: new THREE.Color('#ffd27a') },
      uSunDir: { value: new THREE.Vector3(-0.13, 0.12, 0.98).normalize() },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uSunDir;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
        col = mix(col, uTop, smoothstep(0.13, 0.72, h));
        // hazy underworld so the ocean melts into the horizon
        vec3 low = mix(vec3(0.86, 0.52, 0.42), uHorizon, 0.4);
        col = mix(low, col, smoothstep(-0.14, 0.01, h));
        // wide sunset glow around the low sun
        float sd = max(0.0, dot(d, normalize(uSunDir)));
        col += uGlow * (pow(sd, 6.0) * 0.24 + pow(sd, 40.0) * 0.32);
        // high wispy bands
        float band = sin(d.x * 6.0 + d.z * 3.0 + 1.3) * 0.5 + 0.5;
        float wisps = smoothstep(0.62, 0.92, band) * smoothstep(0.08, 0.24, h) * (1.0 - smoothstep(0.3, 0.55, h));
        col = mix(col, vec3(1.0, 0.68, 0.62), wisps * 0.22);
        col += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(470, 36, 20), skyMat);
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);

  const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: T.sun, color: 0xfff4d6, transparent: true, opacity: 0.95, depthWrite: false, depthTest: true, fog: false,
    blending: THREE.AdditiveBlending,
  }));
  sunSprite.position.set(-42, 45, 356);
  sunSprite.scale.set(95, 95, 1);
  scene.add(sunSprite);

  // clouds — soft billboard layers in the distance
  const cloudMat = new THREE.SpriteMaterial({ map: T.cloud, color: 0xffd9c4, transparent: true, opacity: 0.75, depthWrite: false, fog: false });
  const cloudMat2 = new THREE.SpriteMaterial({ map: T.cloud, color: 0xffb6a2, transparent: true, opacity: 0.58, depthWrite: false, fog: false });
  const clouds = [];
  const cloudDefs = [
    [-70, 46, 310, 126, 52, 0.3], [-118, 27, 260, 100, 40, 0.18], [38, 68, 365, 140, 54, 0.22],
    [118, 42, 302, 110, 44, 0.26], [-20, 82, 400, 125, 46, 0.16], [80, 24, 242, 86, 34, 0.14],
    [-150, 60, 190, 120, 46, 0.12], [165, 72, 210, 130, 48, 0.1], [-40, 92, 420, 160, 58, 0.1],
  ];
  cloudDefs.forEach(([x, y, z, sx, sy, ph], i) => {
    const sp = new THREE.Sprite(i % 2 ? cloudMat2 : cloudMat);
    sp.position.set(x, y, z);
    sp.scale.set(sx, sy, 1);
    scene.add(sp);
    clouds.push({ sprite: sp, baseX: x, ph, amp: 5 + (i % 3) * 2.5 });
  });

  // ------------------------------------------------------------ ocean
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#0c5a78') },
      uLagoon: { value: new THREE.Color('#1ca2a2') },
      uShallow: { value: new THREE.Color('#4fd2be') },
      uGold: { value: new THREE.Color('#ffc27a') },
      uFogColor: { value: scene.fog.color },
      uFogNear: { value: scene.fog.near },
      uFogFar: { value: scene.fog.far },
    },
    vertexShader: /* glsl */`
      uniform float uTime;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w = sin(p.x * 0.17 + uTime * 0.85) * 0.5 + sin(p.y * 0.23 - uTime * 1.05 + p.x * 0.05) * 0.5;
        p.z += w * 0.16;
        vWave = w;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uLagoon; uniform vec3 uShallow; uniform vec3 uGold;
      uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar;
      varying vec3 vWorld; varying float vWave;
      void main() {
        float t = uTime;
        float r1 = sin(vWorld.x * 0.55 + t * 0.8 + sin(vWorld.z * 0.21 + t * 0.35) * 1.8) * 0.5 + 0.5;
        float r2 = sin(vWorld.z * 0.82 - t * 1.15 + vWorld.x * 0.27) * 0.5 + 0.5;
        float lagoon = 1.0 - smoothstep(16.0, 68.0, abs(vWorld.x));
        vec3 col = mix(uDeep, uLagoon, lagoon * 0.9);
        col = mix(col, uShallow, smoothstep(0.42, 0.95, r1 * 0.55 + r2 * 0.45) * (0.25 + lagoon * 0.5));
        // warm sun path on the water
        float lane = exp(-pow((vWorld.x + 28.0 + sin(vWorld.z * 0.06 + 1.0) * 12.0) / 30.0, 2.0));
        col = mix(col, uGold, lane * 0.22 * smoothstep(0.55, 1.0, r2));
        float glint = pow(max(0.0, r1 * r2), 9.0);
        col += uGold * glint * (0.32 + lane * 1.5);
        float foam = smoothstep(0.86, 0.985, sin(vWorld.x * 0.9 + vWorld.z * 0.22 + t) * 0.5 + 0.5) * smoothstep(0.72, 0.97, vWave * 0.5 + 0.5);
        col += vec3(0.92, 0.98, 1.0) * foam * 0.22;
        float dist = length(vWorld - cameraPosition);
        col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(880, 760, 76, 64), waterMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.set(0, -2.62, 190);
  ocean.renderOrder = -5;
  scene.add(ocean);

  // ------------------------------------------------------------ shared materials
  const woodMat = new THREE.MeshStandardMaterial({ map: cloneTex(T.planks, 1, 1), color: 0xcf9a6a, roughness: 0.86 });
  const woodDark = new THREE.MeshStandardMaterial({ color: 0x5d3b25, roughness: 0.9 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc7a06b, roughness: 0.95 });
  const stoneMat = new THREE.MeshStandardMaterial({ map: cloneTex(T.stoneLight, 2, 2), color: 0xd8cfbd, roughness: 0.96 });
  const stoneDark = new THREE.MeshStandardMaterial({ map: cloneTex(T.stoneLight, 2, 2), color: 0x9da59a, roughness: 0.98 });
  const rockMat = new THREE.MeshStandardMaterial({ map: cloneTex(T.stoneLight, 1, 1), color: 0xc8b9a5, roughness: 1.0, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffc64a, metalness: 0.45, roughness: 0.34, emissive: 0x5c3200, emissiveIntensity: 0.35 });
  const thatchMat = new THREE.MeshStandardMaterial({ color: 0xc58b46, roughness: 0.95 });
  const trunkMat = new THREE.MeshStandardMaterial({ map: cloneTex(T.trunk, 1, 3), color: 0xe6c59c, roughness: 0.92 });
  const cocoMat = new THREE.MeshStandardMaterial({ color: 0x5b3b22, roughness: 0.85 });
  const flowerMats = [0xff6f61, 0xffd25f, 0xff8bc8].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));

  const THEME = {
    jungle: { tex: T.grass, edge: 0x5e4830, tint: 0xffffff, side: 0x9b7b52 },
    ruins: { tex: T.ruins, edge: 0x745b3e, tint: 0xfff6e8, side: 0xa08762 },
    temple: { tex: T.temple, edge: 0x4f5a53, tint: 0xf4f8ee, side: 0x7b857a },
    ridge: { tex: T.ridge, edge: 0x74572e, tint: 0xfff2dd, side: 0xb28d54 },
    finish: { tex: T.finish, edge: 0x6d4b2d, tint: 0xffffff, side: 0xb48b55 },
  };

  // ------------------------------------------------------------ vertex-coloured palm crown
  function buildCrownGeo(seed, fronds = 8) {
    const r = rng(seed);
    const pos = [], col = [], uv = [], idx = [];
    const c1 = new THREE.Color('#2c7233'), c2 = new THREE.Color('#63ad45'), c3 = new THREE.Color('#b2cf62');
    for (let f = 0; f < fronds; f++) {
      const ang = (f / fronds) * TAU + (r() - 0.5) * 0.34;
      const L = 3.15 + r() * 0.95;
      const droop = 1.75 + r() * 0.7;
      const lift = 0.8 + r() * 0.35;
      const twist = (r() - 0.5) * 0.3;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const segs = 6;
      const start = pos.length / 3;
      for (let j = 0; j <= segs; j++) {
        const t = j / segs;
        const rad = 0.14 + L * t;
        const yy = lift * Math.sin(t * Math.PI * 0.62) - droop * t * t;
        const width = 0.1 + 0.56 * Math.pow(Math.sin(Math.min(1, t * 1.06) * Math.PI), 0.56) * (1 - 0.25 * t);
        for (const side of [-1, 0, 1]) {
          const off = side * width * 0.5;
          const y2 = yy + (side === 0 ? 0.09 : -Math.abs(off) * 0.18) + twist * off;
          pos.push(ca * rad - sa * off, y2, sa * rad + ca * off);
          uv.push(t, side * 0.5 + 0.5);
          const cc = t < 0.5 ? c1.clone().lerp(c2, t * 2) : c2.clone().lerp(c3, (t - 0.5) * 2);
          if (side === 0) cc.multiplyScalar(1.08);
          col.push(cc.r, cc.g, cc.b);
        }
        if (j < segs) {
          for (let s = 0; s < 2; s++) {
            const a = start + j * 3 + s, b = a + 1, c = a + 3, d = a + 4;
            idx.push(a, c, b, b, c, d);
          }
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  const crownGeos = [buildCrownGeo(101, 8), buildCrownGeo(202, 9), buildCrownGeo(303, 7)];
  const crownMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide });
  const crownMatDark = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, side: THREE.DoubleSide, color: 0xc7e0b8 });

  function buildTrunkGeo(h, bend, wob) {
    const g = new THREE.CylinderGeometry(0.2, 0.37, h, 8, 8, false);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + h / 2;
      const t = y / h;
      p.setY(i, y);
      p.setX(i, p.getX(i) + bend * t * t + Math.sin(t * 5 + wob) * 0.06);
      p.setZ(i, p.getZ(i) + Math.sin(t * 3.2 + wob) * 0.12);
    }
    g.computeVertexNormals();
    return g;
  }
  const trunkGeos = [
    buildTrunkGeo(5.4, 1.15, 0.2), buildTrunkGeo(6.2, 0.85, 1.4),
    buildTrunkGeo(4.8, 1.5, 2.7), buildTrunkGeo(7.0, 1.1, 3.6),
  ];
  const trunkTops = [[1.15, 5.4], [0.85, 6.2], [1.5, 4.8], [1.1, 7.0]];

  const cocoParts = [];
  for (const [x, y, z] of [[0.28, -0.25, 0.08], [-0.24, -0.3, 0.2], [0.02, -0.34, -0.28], [-0.05, -0.2, 0.3]]) {
    const c = new THREE.SphereGeometry(0.2, 8, 6);
    c.applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, z));
    cocoParts.push(c);
  }
  const cocoGeo = mergeAll(cocoParts);

  const palms = [];
  function addPalm(x, z, baseY, scale = 1, rot = 0, variant = Math.floor(rand() * 4)) {
    const grp = new THREE.Group();
    const v = variant % 4;
    const [bend, h] = trunkTops[v];
    const trunk = setShadow(new THREE.Mesh(trunkGeos[v], trunkMat), true, false);
    const crown = setShadow(new THREE.Mesh(crownGeos[v % 3], v === 3 ? crownMatDark : crownMat), true, false);
    crown.position.set(bend, h, 0);
    crown.rotation.y = rand() * TAU;
    crown.scale.setScalar(0.92 + rand() * 0.24);
    const coco = new THREE.Mesh(cocoGeo, cocoMat);
    coco.position.set(bend * 0.96, h - 0.22, 0);
    grp.add(trunk, crown, coco);
    grp.position.set(x, baseY, z);
    grp.scale.setScalar(scale);
    grp.rotation.y = rot;
    scene.add(grp);
    palms.push({ grp, phase: rand() * TAU, baseRot: rot, baseScale: scale });
    return grp;
  }

  // ------------------------------------------------------------ vegetation / rock instances
  const tufts = [], bushes = [], rockInstances = [], flowers = [];
  const paletteTuft = [0x6fb548, 0x5aa23f, 0x8ac455, 0x4d8e3b, 0xa3c95d];
  const paletteBush = [0x3c8b3f, 0x4c9a42, 0x5ca94a, 0x327a3a, 0x6a9a3d];
  const paletteRock = [0x9a8f84, 0x867a70, 0xb0a391, 0x7b7872, 0xa48d72];

  function addTuft(x, y, z, s = 1) {
    tufts.push({ x, y, z, s: s * (0.75 + rand() * 0.6), ry: rand() * TAU, color: paletteTuft[Math.floor(rand() * paletteTuft.length)] });
  }
  function addBush(x, y, z, s = 1) {
    bushes.push({ x, y, z, s: s * (0.7 + rand() * 0.45), ry: rand() * TAU, color: paletteBush[Math.floor(rand() * paletteBush.length)] });
  }
  function addRockInst(x, y, z, s = 1, sink = 0.25) {
    rockInstances.push({ x, y: y - sink * s, z, s: s * (0.6 + rand() * 0.7), ry: rand() * TAU, rx: (rand() - 0.5) * 0.4, color: paletteRock[Math.floor(rand() * paletteRock.length)] });
  }
  function addFlower(x, y, z) {
    flowers.push({ x, y, z, s: 0.7 + rand() * 0.6, color: flowerMats[Math.floor(rand() * flowerMats.length)], ry: rand() * TAU });
  }

  // ------------------------------------------------------------ platform surfaces
  const gapZones = GAPS;
  function buildGround(s, idx) {
    const th = THEME[s.theme] || THEME.jungle;
    const w = s.x1 - s.x0, d = s.z1 - s.z0, cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2;
    const topTex = cloneTex(th.tex, w / 4.2, d / 4.2);
    const topMat = new THREE.MeshStandardMaterial({ map: topTex, color: th.tint, roughness: 0.92 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: th.edge, roughness: 0.95 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.36, d), [edgeMat, edgeMat, topMat, edgeMat, edgeMat, edgeMat]);
    deck.position.set(cx, -0.18, cz);
    deck.receiveShadow = true;
    scene.add(deck);

    const cliffTex = cloneTex(T.dirt, Math.max(1.5, w / 4.6), 1.15);
    const cliffMat = new THREE.MeshStandardMaterial({ map: cliffTex, color: th.side, roughness: 1.0 });
    const cliff = new THREE.Mesh(new THREE.BoxGeometry(w * 0.95, 3.3, d - 0.12), cliffMat);
    cliff.position.set(cx, -0.36 - 1.65, cz);
    scene.add(cliff);

    // rocky lower shelf to break up the straight edges
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.55, d * 0.985), new THREE.MeshStandardMaterial({ color: 0x5f4a3c, roughness: 1 }));
    shelf.position.set(cx, -1.05, cz);
    shelf.scale.set(0.97, 1, 0.96);
    scene.add(shelf);

    // vegetation & boulders along the borders (purely decorative, never in the main lane)
    const len = d;
    const nTuft = Math.max(4, Math.floor(len / 0.95));
    for (let i = 0; i < nTuft; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side > 0 ? s.x1 - 0.22 - rand() * 0.5 : s.x0 + 0.22 + rand() * 0.5;
      const z = s.z0 + 0.6 + rand() * (len - 1.2);
      addTuft(x, 0, z, 0.8 + rand() * 0.5);
      if (rand() > 0.72) addFlower(x * 0.985, 0.13, z + 0.3 + rand() * 0.4);
    }
    const nBush = Math.max(2, Math.floor(len / 5.5));
    for (let i = 0; i < nBush; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side > 0 ? s.x1 - 0.38 : s.x0 + 0.38;
      const z = s.z0 + 2.4 + rand() * (len - 4.8);
      // keep spawn and bridge mouths clean
      if (s.z0 < -5 && Math.abs(z) < 5) continue;
      addBush(x, 0, z, 0.72 + rand() * 0.35);
    }
    const nRock = Math.max(2, Math.floor(len / 7));
    for (let i = 0; i < nRock; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side > 0 ? s.x1 - 0.12 : s.x0 + 0.12;
      const z = s.z0 + 1.8 + rand() * (len - 3.6);
      addRockInst(x, 0.12, z, 0.62 + rand() * 0.42, 0.35);
    }
    // soft grass tufts at the river lips
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        addTuft(side * (2.2 + rand() * 2.6), 0, s.z0 + 0.28 + rand() * 0.25, 0.7);
        addTuft(side * (2.2 + rand() * 2.6), 0, s.z1 - 0.28 - rand() * 0.25, 0.7);
      }
    }
  }

  function buildBridge(s) {
    const w = s.x1 - s.x0, d = s.z1 - s.z0, cx = 0, cz = (s.z0 + s.z1) / 2;
    const deckW = w + 0.72;
    const topTex = cloneTex(T.planks, 2, d / 2.15);
    const topMat = new THREE.MeshStandardMaterial({ map: topTex, color: 0xffe0b8, roughness: 0.84 });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x6f4526, roughness: 0.9 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.28, d + 0.55), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    deck.position.set(cx, -0.14, cz);
    deck.receiveShadow = true;
    scene.add(deck);

    const parts = [];
    const add = (geo, x, y, z) => { geo.applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, z)); parts.push(geo); };
    const railX = w + 0.41;
    for (const side of [-1, 1]) {
      const rx = side * railX;
      // top & mid rails
      const rail = new THREE.BoxGeometry(0.13, 0.12, d + 0.72); add(rail, rx, 1.03, cz);
      const rail2 = new THREE.BoxGeometry(0.08, 0.08, d + 0.72); add(rail2, rx, 0.58, cz);
      const posts = Math.max(3, Math.round(d / 2.1));
      for (let i = 0; i <= posts; i++) {
        const z = s.z0 + 0.15 + (i / posts) * (d - 0.3);
        add(new THREE.CylinderGeometry(0.085, 0.11, 1.22, 7), rx, 0.5, z);
        const cap = new THREE.SphereGeometry(0.125, 8, 6); add(cap, rx, 1.14, z);
      }
      // support piles and cross braces disappearing into the water
      for (const z of [s.z0 + d * 0.22, s.z1 - d * 0.22]) {
        add(new THREE.CylinderGeometry(0.16, 0.2, 4.0, 8), side * (w - 0.1), -1.95, z);
        add(new THREE.CylinderGeometry(0.1, 0.12, 3.0, 6), side * (railX - 0.02), -1.05, z);
      }
      const brace = new THREE.BoxGeometry(0.11, 0.11, 3.9);
      brace.applyMatrix4(new THREE.Matrix4().makeRotationX(0.7));
      brace.applyMatrix4(new THREE.Matrix4().makeTranslation(side * (w - 0.1), -1.9, s.z0 + d * 0.22 + 1.45));
      parts.push(brace);
    }
    const timber = setShadow(new THREE.Mesh(mergeAll(parts), woodMat), true, false);
    scene.add(timber);
  }

  SURFACES.forEach((s, i) => {
    if (s.kind === 'bridge') buildBridge(s);
    else buildGround(s, i);
  });

  // ------------------------------------------------------------ islets
  const ISLETS = [
    [-15.5, 1, 6.4, -1.15, 3, 'jungle'], [16.5, 10, 7.1, -1.1, 3, 'jungle'], [-17, 22, 6.0, -1.35, 2, 'jungle'],
    [16.2, 36, 6.8, -1.05, 3, 'jungle'], [-17.6, 46, 6.6, -1.2, 2, 'ruins'], [17.5, 59, 7.0, -0.95, 3, 'ruins'],
    [-18, 71, 6.9, -1.2, 3, 'ruins'], [18, 82, 6.4, -1.3, 2, 'jungle'], [-17.2, 95, 7.0, -0.95, 3, 'temple'],
    [20.5, 107, 8.7, -0.72, 0, 'temple', 'temple'], [-19, 122, 7.4, -1.15, 3, 'temple'], [18.8, 130, 6.6, -1.3, 2, 'temple'],
    [-18.4, 146, 6.8, -1.05, 3, 'temple'], [19, 157, 7.6, -0.95, 3, 'temple'], [-19.5, 166, 6.5, -1.3, 2, 'ruins'],
    [18, 177, 7.0, -1.0, 3, 'ridge'], [-18, 194, 7.3, -1.15, 3, 'ridge'], [20, 205, 7.4, -1.0, 3, 'ridge'],
    [-19.5, 221, 6.9, -1.25, 2, 'ridge'], [19, 236, 7.2, -1.1, 3, 'ridge'], [-17.5, 249, 7.4, -0.95, 3, 'ridge'],
    [18.5, 263, 7.2, -1.15, 3, 'finish'], [-22, 280, 7.6, -1.0, 3, 'ridge'], [23, 284, 8.0, -1.2, 3, 'finish'],
  ];
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xe2fbff, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  const sandMat = new THREE.MeshStandardMaterial({ map: cloneTex(T.stoneLight, 3, 1), color: 0xdcc08b, roughness: 1 });

  function addIslet(x, z, r, topY, palmCount, themeName, feature) {
    const grp = new THREE.Group();
    const seed = rand() * 10;
    const baseGeo = new THREE.CylinderGeometry(r * 0.93, r * 1.12, 4.8, 13, 4);
    const p = baseGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
      const ang = Math.atan2(pz, px);
      const hn = (py + 2.4) / 4.8;
      const k = 1 + 0.07 * Math.sin(ang * 3 + seed) + 0.045 * Math.sin(ang * 5 + hn * 5 + seed * 2);
      p.setX(i, px * k); p.setZ(i, pz * k);
      if (hn > 0.9) p.setY(i, py + Math.sin(ang * 4 + seed) * 0.12);
    }
    baseGeo.computeVertexNormals();
    const baseTex = cloneTex(T.dirt, 2.2, 1.25);
    const baseMat = new THREE.MeshStandardMaterial({ map: baseTex, color: themeName === 'temple' ? 0x8c948a : 0xa57d5e, roughness: 1 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.set(x, topY - 0.3 - 2.4, z);
    scene.add(base);

    const capTheme = THEME[themeName] || THEME.jungle;
    const topT = cloneTex(capTheme.tex, r / 2.1, r / 2.1);
    const topM = new THREE.MeshStandardMaterial({ map: topT, color: capTheme.tint, roughness: 0.94 });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.91, r * 0.955, 0.44, 13, 1), [sandMat, topM, sandMat]);
    cap.position.set(x, topY - 0.22, z);
    cap.receiveShadow = true;
    scene.add(cap);

    const foam = new THREE.Mesh(new THREE.RingGeometry(r * 0.98, r * 1.19, 30), foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(x, -2.57, z);
    foam.renderOrder = 2;
    scene.add(foam);

    // scatter rocks and shrubs
    const nRock = 2 + Math.floor(rand() * 2);
    for (let i = 0; i < nRock; i++) {
      const a = rand() * TAU, rr = r * (0.48 + rand() * 0.36);
      addRockInst(x + Math.cos(a) * rr, topY + 0.02, z + Math.sin(a) * rr, 0.9 + rand() * 0.8, 0.3);
    }
    for (let i = 0; i < 5; i++) {
      const a = rand() * TAU, rr = r * (0.3 + rand() * 0.5);
      addBush(x + Math.cos(a) * rr, topY, z + Math.sin(a) * rr, 0.95 + rand() * 0.55);
    }
    for (let i = 0; i < 9; i++) {
      const a = rand() * TAU, rr = r * (0.2 + rand() * 0.68);
      addTuft(x + Math.cos(a) * rr, topY, z + Math.sin(a) * rr, 1.1 + rand() * 0.6);
    }

    // palms
    const slots = [];
    for (let i = 0; i < palmCount; i++) {
      let a, rr, px, pz, ok, tries = 0;
      do {
        ok = true;
        a = (i / palmCount) * TAU + rand() * 1.2;
        rr = r * (0.25 + rand() * 0.42);
        px = x + Math.cos(a) * rr; pz = z + Math.sin(a) * rr;
        if (feature === 'temple' && px > x - r * 0.68 && Math.abs(pz - z) < r * 0.62) ok = false;
        for (const s of slots) if (Math.hypot(px - s[0], pz - s[1]) < 1.5) ok = false;
      } while (!ok && ++tries < 12);
      slots.push([px, pz]);
      // lean toward the course for a nice framing canopy
      const toward = Math.atan2(-z * 0, -px) * 0; // neutral random rotation reads more natural
      addPalm(px, pz, topY + 0.02, 0.82 + rand() * 0.36, rand() * TAU, Math.floor(rand() * 4));
    }
    scene.add(grp);

    if (feature === 'temple') addTemple(x, z, topY);
    return grp;
  }

  // ------------------------------------------------------------ temple falls landmark
  const waterfallMats = [];
  const mistSprites = [];
  function addTemple(cx, cz, topY) {
    const grp = new THREE.Group();
    const addBox = (w, h, d, x, y, z, mat = stoneMat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = false; m.receiveShadow = true;
      grp.add(m); return m;
    };
    // stepped ziggurat
    addBox(12.4, 1.15, 12.6, cx + 0.3, topY + 0.575, cz, stoneDark);
    addBox(9.8, 1.3, 9.8, cx + 0.55, topY + 1.15 + 0.65, cz, stoneMat);
    addBox(7.0, 1.45, 7.2, cx + 0.75, topY + 2.45 + 0.725, cz, stoneDark);
    addBox(4.3, 1.65, 4.7, cx + 0.9, topY + 3.9 + 0.825, cz, stoneMat);
    addBox(5.0, 0.28, 5.4, cx + 0.9, topY + 5.65, cz, stoneDark);
    // staircase on the front-left edge
    for (let i = 0; i < 5; i++) addBox(1.25, 0.38, 1.6, cx - 5.6 - i * 0.44, topY + 0.2 + i * 0.24, cz - 3.8, stoneMat);
    // carved tiki relief on step three (faces the course, -X)
    const face = new THREE.Group();
    const f1 = addBox(0.32, 1.15, 1.75, 0, 0, 0, stoneMat); grp.remove(f1); face.add(f1);
    for (const side of [-1, 1]) {
      const brow = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.22, 0.72, 2, 0.08), stoneDark);
      brow.position.set(-0.2, 0.26, side * 0.38); brow.rotation.x = side * -0.18; face.add(brow);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), goldMat);
      eye.position.set(-0.24, 0.08, side * 0.36); eye.scale.set(0.55, 0.8, 1.25); face.add(eye);
    }
    const nose = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.58, 0.28, 2, 0.08), stoneMat);
    nose.position.set(-0.3, -0.05, 0); face.add(nose);
    const mouth = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.2, 1.0, 2, 0.06), woodDark);
    mouth.position.set(-0.24, -0.38, 0); face.add(mouth);
    face.position.set(cx + 0.75 - 3.5 - 0.04, topY + 3.18, cz);
    grp.add(face);
    // crest
    for (let i = -2; i <= 2; i++) {
      const feather = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.5, 5), i % 2 ? goldMat : new THREE.MeshStandardMaterial({ color: 0x2c9c8f, roughness: 0.6 }));
      feather.position.set(cx + 0.9 + i * 0.5, topY + 6.55, cz - 1.1);
      feather.rotation.z = -i * 0.16;
      grp.add(feather);
    }
    // waterfall plane on the left face
    const wfTop = topY + 2.38;
    const wfBottom = -2.66;
    const wfH = wfTop - wfBottom;
    const wfTex = cloneTex(T.waterfall, 1, wfH / 2.1);
    const wfMat = new THREE.MeshBasicMaterial({ map: wfTex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, fog: true });
    waterfallMats.push(wfMat);
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(2.5, wfH), wfMat);
    fall.rotation.y = -Math.PI / 2;
    fall.position.set(cx + 0.55 - 4.9 - 0.12, (wfTop + wfBottom) / 2, cz);
    grp.add(fall);
    // thin secondary sheet for volume
    const wfTex2 = cloneTex(T.waterfall, 1, wfH / 2.4);
    const wfMat2 = new THREE.MeshBasicMaterial({ map: wfTex2, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
    waterfallMats.push(wfMat2);
    const fall2 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, wfH - 0.25), wfMat2);
    fall2.rotation.y = -Math.PI / 2;
    fall2.position.set(cx + 0.55 - 4.9 - 0.05, (wfTop + wfBottom) / 2 - 0.1, cz + 0.7);
    grp.add(fall2);
    // stone spout at the lip
    addBox(0.75, 0.5, 2.3, cx + 0.55 - 4.9 - 0.1, wfTop + 0.05, cz, stoneDark);
    // mist at the base
    const mistMat = new THREE.SpriteMaterial({ map: T.cloud, color: 0xf2fbff, transparent: true, opacity: 0.72, depthWrite: false });
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Sprite(mistMat.clone());
      sp.position.set(cx - 5.0 - i * 0.25, -1.8 + i * 0.35, cz - 1.2 + i * 1.15);
      sp.scale.set(5.2 + i, 2.6 + i * 0.3, 1);
      sp.material.opacity = 0.55 - i * 0.1;
      grp.add(sp);
      mistSprites.push({ sp, baseScale: sp.scale.clone(), phase: i * 1.7 });
    }
    // temple torches
    addTorch(cx + 0.9 - 2.2, cz - 2.2, topY + 5.4, 0.62, grp, 0.6);
    addTorch(cx + 0.9 + 2.2, cz - 2.2, topY + 5.4, 0.62, grp, 0.6);
    scene.add(grp);
  }

  // ------------------------------------------------------------ torches & flames
  const flames = [];
  const flameGeo = new THREE.IcosahedronGeometry(0.24, 0);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa326, fog: false });
  const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff0a0, fog: false });
  const glowSpriteMat = new THREE.SpriteMaterial({ map: T.glow, color: 0xffb45a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const torchPoleGeo = new THREE.CylinderGeometry(0.06, 0.085, 1, 6);
  const torchBowlGeo = new THREE.CylinderGeometry(0.27, 0.13, 0.3, 8);
  const torchRimGeo = new THREE.TorusGeometry(0.25, 0.045, 6, 12);

  function addTorch(x, z, baseY, scale = 1, parent = scene, height = 3.0) {
    const grp = new THREE.Group();
    const pole = setShadow(new THREE.Mesh(torchPoleGeo, woodDark), true, false);
    pole.scale.set(scale, height * scale, scale); pole.position.y = height * scale / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.16, 7), ropeMat);
    rim.scale.setScalar(scale); rim.position.y = height * scale * 0.55;
    const bowl = setShadow(new THREE.Mesh(torchBowlGeo, stoneDark), true, false);
    bowl.scale.setScalar(scale); bowl.position.y = height * scale + 0.1 * scale;
    const rim2 = new THREE.Mesh(torchRimGeo, goldMat);
    rim2.rotation.x = Math.PI / 2; rim2.scale.setScalar(scale); rim2.position.y = height * scale + 0.25 * scale;
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.scale.setScalar(scale); flame.position.set(0, height * scale + 0.52 * scale, 0); flame.castShadow = false;
    const core = new THREE.Mesh(flameGeo, flameCoreMat);
    core.scale.setScalar(scale * 0.55); core.position.set(0, height * scale + 0.43 * scale, 0);
    const glow = new THREE.Sprite(glowSpriteMat);
    glow.scale.set(2.0 * scale, 2.0 * scale, 1); glow.position.set(0, height * scale + 0.48 * scale, 0);
    grp.add(pole, rim, bowl, rim2, flame, core, glow);
    grp.position.set(x, baseY, z);
    parent.add(grp);
    flames.push({ mesh: flame, core, glow, s: scale, phase: rand() * TAU, baseY: 0 });
    return grp;
  }

  // torch positions along the jungle gauntlet (alternating sides so they frame the lane)
  const torchSpots = [
    [-6.25, -2.5, -2.0, 1.05], [6.25, 18.6, -1.8, 1.05], [-6.3, 31.5, -1.9, 1.0], [6.3, 44.3, -1.9, 1.0],
    [-6.4, 62.5, -1.8, 1.05], [6.4, 76.5, -1.8, 1.05], [-6.0, 91.0, -1.9, 1.0], [6.0, 105.8, -1.9, 1.0],
    [-6.35, 114.3, -1.8, 1.05], [6.35, 129.6, -1.8, 1.05], [-6.35, 146.8, -1.8, 1.0], [6.35, 161.0, -1.8, 1.0],
    [-5.95, 173.0, -1.8, 1.0], [5.95, 185.8, -1.8, 1.0], [-6.35, 195.0, -1.8, 1.05], [6.35, 210.0, -1.8, 1.05],
    [-5.95, 219.3, -1.8, 1.0], [5.95, 229.8, -1.8, 1.0], [-6.6, 245.5, -1.8, 1.08], [6.6, 267.0, -1.8, 1.08],
  ];
  torchSpots.forEach(([x, z, baseY, s]) => addTorch(x, z, baseY, s));

  // ------------------------------------------------------------ checkpoints
  const checkpoints = [];
  const eyeOffMatBase = new THREE.MeshStandardMaterial({ color: 0x3c3128, roughness: 0.6 });
  function buildCheckpoints() {
    const totemWood = new THREE.MeshStandardMaterial({ color: 0x9b5a32, roughness: 0.86 });
    const totemPaint = new THREE.MeshStandardMaterial({ color: 0xc65c32, roughness: 0.8 });
    const featherMats = [
      new THREE.MeshStandardMaterial({ color: 0xffbb33, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0x25b8ad, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0xff5f7e, roughness: 0.7 }),
    ];
    CHECKPOINTS.forEach((cp, i) => {
      const grp = new THREE.Group();
      grp.position.set(cp.x, 0, cp.z);
      // base & pole
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.78, 0.36, 10), stoneDark);
      base.position.y = 0.18; base.castShadow = true; base.receiveShadow = true; grp.add(base);
      const pole = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.15, 8), totemWood), true, false);
      pole.position.y = 1.25; grp.add(pole);
      // tiki head
      const head = new THREE.Group();
      head.position.y = 2.35;
      const face = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.78, 0.62, 4, 0.16), totemPaint), true, false);
      head.add(face);
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2c2620, roughness: 0.45, emissive: 0x000000, emissiveIntensity: 0 });
      for (const side of [-1, 1]) {
        const brow = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.13, 0.22, 2, 0.05), totemWood), true, false);
        brow.position.set(side * 0.2, 0.2, 0.29); brow.rotation.z = side * 0.22; head.add(brow);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), eyeMat);
        eye.position.set(side * 0.19, 0.04, 0.3); eye.scale.set(1.1, 0.85, 0.5); head.add(eye);
      }
      const nose = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.3, 0.26, 2, 0.05), totemWood), true, false);
      nose.position.set(0, -0.06, 0.35); head.add(nose);
      const mouth = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.14, 0.14, 2, 0.04), woodDark), true, false);
      mouth.position.set(0, -0.26, 0.32); head.add(mouth);
      for (const side of [-1, 1]) {
        const ear = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10), goldMat), true, false);
        ear.rotation.z = Math.PI / 2; ear.position.set(side * 0.47, 0.04, 0); head.add(ear);
      }
      // feather crown
      for (let k = -2; k <= 2; k++) {
        const feather = setShadow(new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.62 + (2 - Math.abs(k)) * 0.13, 6), featherMats[(k + 2) % 3]), true, false);
        feather.position.set(k * 0.17, 0.55 + (2 - Math.abs(k)) * 0.05, -0.02);
        feather.rotation.z = -k * 0.26;
        head.add(feather);
      }
      grp.add(head);
      // torch bowl on top
      const bowl = setShadow(new THREE.Mesh(torchBowlGeo, stoneDark), true, false);
      bowl.scale.setScalar(0.95); bowl.position.y = 3.15; grp.add(bowl);
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.scale.setScalar(0.9); flame.position.y = 3.55; flame.visible = false; grp.add(flame);
      const core = new THREE.Mesh(flameGeo, flameCoreMat);
      core.scale.setScalar(0.48); core.position.y = 3.47; core.visible = false; grp.add(core);
      const glowMat = glowSpriteMat.clone();
      const glow = new THREE.Sprite(glowMat);
      glow.scale.set(2.3, 2.3, 1); glow.position.y = 3.52; glow.visible = false; grp.add(glow);
      // ground ring (child group handles the flat orientation)
      const ringPivot = new THREE.Group();
      ringPivot.position.y = 0.405;
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc56a, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.84, 1.04, 30), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ringPivot.add(ring);
      grp.add(ringPivot);
      scene.add(grp);
      checkpoints.push({
        group: grp, head, eyeMat, flame, core, glow, glowMat, ringMat, ring, ringPivot, active: false, pos: cp, index: i,
        pulse: 0,
      });
    });
  }
  buildCheckpoints();

  function setCheckpointActive(i, active) {
    const c = checkpoints[i];
    if (!c) return;
    c.active = active;
    if (active) {
      c.eyeMat.color.setHex(0xa8fbff);
      c.eyeMat.emissive.setHex(0x38e6ff);
      c.eyeMat.emissiveIntensity = 2.2;
      c.ringMat.color.setHex(0x7ef5ff);
      c.ringMat.opacity = 0.9;
      c.flame.visible = true; c.core.visible = true; c.glow.visible = true;
      c.pulse = 1;
    } else {
      c.eyeMat.color.setHex(0x2c2620);
      c.eyeMat.emissive.setHex(0x000000);
      c.eyeMat.emissiveIntensity = 0;
      c.ringMat.color.setHex(0xffc56a);
      c.ringMat.opacity = 0.28;
      c.flame.visible = false; c.core.visible = false; c.glow.visible = false;
      c.pulse = 0;
    }
  }

  // ------------------------------------------------------------ finish gate
  let finishGate;
  function addFinishGate() {
    const z = FINISH_Z;
    const grp = new THREE.Group();
    const pillarX = 4.05;
    // cleared stone apron
    for (const side of [-1, 1]) {
      const px = side * pillarX;
      const base = setShadow(new THREE.Mesh(new RoundedBoxGeometry(1.65, 0.65, 1.65, 3, 0.1), stoneDark), true, true);
      base.position.set(px, 0.325, z); grp.add(base);
      const shaft = setShadow(new THREE.Mesh(new RoundedBoxGeometry(1.12, 3.65, 1.1, 4, 0.12), stoneMat), true, false);
      shaft.position.set(px, 2.4, z); grp.add(shaft);
      // carved tiki face on the front (-Z side)
      const face = new THREE.Group();
      face.position.set(px, 2.55, z - 0.58);
      for (const s2 of [-1, 1]) {
        const brow = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.17, 0.24, 2, 0.06), goldMat), true, false);
        brow.position.set(s2 * 0.27, 0.32, 0); brow.rotation.z = s2 * 0.2; face.add(brow);
        const eye = setShadow(new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), goldMat), true, false);
        eye.position.set(s2 * 0.25, 0.1, 0.03); eye.scale.set(1.1, 0.85, 0.55); face.add(eye);
      }
      const nose = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.25, 0.5, 0.36, 2, 0.07), stoneDark), true, false);
      nose.position.set(0, -0.05, 0.1); face.add(nose);
      const mouth = setShadow(new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.22, 0.2, 2, 0.06), woodDark), true, false);
      mouth.position.set(0, -0.45, 0.06); face.add(mouth);
      grp.add(face);
      // cap slab
      const cap = setShadow(new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.34, 1.5, 3, 0.08), stoneDark), true, false);
      cap.position.set(px, 4.38, z); grp.add(cap);
      // top braziers
      const bowl = setShadow(new THREE.Mesh(torchBowlGeo, goldMat), true, false);
      bowl.scale.setScalar(1.25); bowl.position.set(px, 4.85, z); grp.add(bowl);
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.scale.setScalar(1.7); flame.position.set(px, 5.45, z); grp.add(flame);
      const core = new THREE.Mesh(flameGeo, flameCoreMat);
      core.scale.setScalar(0.9); core.position.set(px, 5.3, z); grp.add(core);
      const glow = new THREE.Sprite(glowSpriteMat);
      glow.scale.set(4.6, 4.6, 1); glow.position.set(px, 5.35, z); grp.add(glow);
      flames.push({ mesh: flame, core, glow, s: 1.7, phase: side * 1.3, baseY: 0 });
      // small side stumps
      const stump = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.5, 0.8, 8), stoneDark), true, true);
      stump.position.set(side * 5.45, 0.4, z - 0.4); grp.add(stump);
      addPalm(side * (pillarX + 1.55), z - 1.9, 0, 0.92, side * 1.2 + 0.4, side > 0 ? 0 : 2);
    }
    // crossbar
    const cross = setShadow(new THREE.Mesh(new RoundedBoxGeometry(10.0, 0.72, 0.86, 4, 0.1), stoneDark), true, false);
    cross.position.set(0, 5.95, z); grp.add(cross);
    const trim = setShadow(new THREE.Mesh(new RoundedBoxGeometry(9.3, 0.16, 0.98, 2, 0.05), goldMat), true, false);
    trim.position.set(0, 6.33, z); grp.add(trim);
    // banner — double-sided so it reads from both sides
    const bannerTex = cloneTex(T.banner, 1, 1);
    bannerTex.wrapS = bannerTex.wrapT = THREE.ClampToEdgeWrapping;
    const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.72, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: bannerTex, emissiveIntensity: 0.24 });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1.72), bannerMat);
    banner.position.set(0, 4.98, z - 0.03);
    banner.rotation.y = Math.PI;
    grp.add(banner);
    // hanging ropes
    for (const sx of [-2.3, 2.3]) {
      for (const sy of [3.95, 5.5]) {
        const knot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), goldMat);
        knot.position.set(sx, sy, z - 0.08); grp.add(knot);
      }
    }
    // center crown above the beam
    const crown = setShadow(new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.4, 4), goldMat), true, false);
    crown.rotation.y = Math.PI / 4; crown.position.set(0, 7.1, z); grp.add(crown);
    for (const s of [-1, 1]) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfff1c2, emissive: 0xffb040, emissiveIntensity: 0.6, roughness: 0.3 }));
      orb.position.set(s * 1.32, 6.7, z - 0.05); grp.add(orb);
    }
    scene.add(grp);
    finishGate = grp;
  }
  addFinishGate();

  // ------------------------------------------------------------ volcano & distant silhouettes
  function addVolcano(x, z) {
    const g = new THREE.ConeGeometry(50, 70, 12, 6);
    g.translate(0, 35, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
      const ang = Math.atan2(pz, px);
      const k = 1 + 0.09 * Math.sin(ang * 3 + py * 0.07) + 0.05 * Math.sin(ang * 6 + 1.4);
      p.setX(i, px * k + 1.5 * Math.sin(py * 0.11)); p.setZ(i, pz * k);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x3b5c58, roughness: 1, flatShading: true }));
    m.position.set(x, -2.7, z);
    scene.add(m);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: 0xff7a30, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.set(x, 65.3, z - 2);
    glow.scale.set(38, 24, 1);
    scene.add(glow);
    // lava streaks on the front face
    const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff7b2c, fog: false });
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.2 + 0.04;
      const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.7 + (i % 2) * 0.4, 11 + (i % 3) * 4), lavaMat);
      const rr = 20 + (i % 3) * 5;
      streak.position.set(x + Math.cos(a) * rr, 46 - (i % 2) * 8, z + Math.sin(a) * rr - 0.5);
      streak.lookAt(x + Math.cos(a) * rr * 2, 44, z - 70);
      scene.add(streak);
    }
    // smoke puffs
    const smokeMat = new THREE.SpriteMaterial({ map: T.cloud, color: 0xd6a6a0, transparent: true, opacity: 0.48, depthWrite: false, fog: false });
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Sprite(smokeMat.clone());
      sp.position.set(x + 3 + i * 4, 72 + i * 7, z + 2);
      sp.scale.set(26 + i * 8, 16 + i * 4, 1);
      sp.material.opacity = 0.42 - i * 0.07;
      scene.add(sp);
    }
  }
  addVolcano(27, 348);

  // hazy mountain silhouettes at the edges of the world
  const mountainMat = new THREE.MeshStandardMaterial({ color: 0x33514f, roughness: 1, flatShading: true });
  const mountainMat2 = new THREE.MeshStandardMaterial({ color: 0x3b4a62, roughness: 1, flatShading: true });
  [
    [-105, 72, 160, 60, 40], [112, 62, 140, 56, 36], [-130, 94, 250, 75, 46], [120, 90, 280, 80, 48],
    [-75, 50, 305, 55, 36], [84, 46, 325, 52, 34], [-140, 70, 360, 82, 50], [150, 80, 380, 88, 52],
  ].forEach(([x, h, z, rad, d], i) => {
    const geo = new THREE.ConeGeometry(rad, h, 7, 2);
    geo.translate(0, h / 2, 0);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const py = p.getY(k);
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const s = 1 + 0.12 * Math.sin(a * 3 + i);
      p.setX(k, p.getX(k) * s); p.setZ(k, p.getZ(k) * s + Math.sin(py * 0.08 + i) * d * 0.2);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, i % 2 ? mountainMat2 : mountainMat);
    m.position.set(x, -2.7, z);
    scene.add(m);
  });

  // distant back islands (purely silhouettes, fewer palms)
  [
    [-43, 20, 13, -1.2, 2], [46, 30, 14, -1.4, 2], [-48, 82, 15, -1.1, 2], [49, 96, 14, -1.3, 2],
    [-50, 155, 15, -1.2, 2], [51, 172, 15, -1.0, 2], [-49, 236, 15, -1.3, 2], [50, 258, 16, -1.1, 2],
  ].forEach(([x, z, r, topY, n]) => addIslet(x, z, r, topY, n, z < 88 ? 'jungle' : z < 168 ? 'temple' : 'ridge'));

  // near islets from the main list
  ISLETS.forEach(([x, z, r, topY, n, theme, feature]) => addIslet(x, z, r, topY, n, theme, feature));

  // ------------------------------------------------------------ instanced vegetation & rocks
  function buildInstances() {
    // grass tufts
    const blade = [];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.ConeGeometry(0.055, 0.5 + (i % 3) * 0.1, 4);
      const m = new THREE.Matrix4().makeRotationZ((i - 2) * 0.23);
      m.premultiply(new THREE.Matrix4().makeTranslation((i - 2) * 0.085, 0.25 + (i % 2) * 0.06, ((i % 3) - 1) * 0.07));
      g.applyMatrix4(m);
      blade.push(g);
    }
    const tuftGeo = mergeAll(blade);
    const tuftMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 });
    const tuftMesh = new THREE.InstancedMesh(tuftGeo, tuftMat, tufts.length);
    const dummy = new THREE.Object3D();
    const c = new THREE.Color();
    tufts.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.ry, 0); dummy.scale.set(t.s, t.s, t.s);
      dummy.updateMatrix(); tuftMesh.setMatrixAt(i, dummy.matrix);
      c.setHex(t.color); c.offsetHSL(0, 0, (rand() - 0.5) * 0.06); tuftMesh.setColorAt(i, c);
    });
    tuftMesh.instanceMatrix.needsUpdate = true; tuftMesh.instanceColor.needsUpdate = true;
    tuftMesh.receiveShadow = true; tuftMesh.frustumCulled = false;
    scene.add(tuftMesh);

    // bushes
    const lobes = [];
    for (const [x, y, z, r] of [[0, 0.42, 0, 0.52], [0.44, 0.3, 0.14, 0.4], [-0.4, 0.32, -0.1, 0.42], [0.1, 0.34, -0.42, 0.38], [-0.12, 0.58, 0.1, 0.36]]) {
      const g = new THREE.IcosahedronGeometry(r, 1);
      g.applyMatrix4(new THREE.Matrix4().makeTranslation(x, y, z));
      lobes.push(g);
    }
    const bushGeo = mergeAll(lobes);
    const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, flatShading: true });
    const bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, bushes.length);
    bushes.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, b.ry, 0); dummy.scale.setScalar(b.s);
      dummy.updateMatrix(); bushMesh.setMatrixAt(i, dummy.matrix);
      c.setHex(b.color); c.offsetHSL((rand() - 0.5) * 0.02, 0, (rand() - 0.5) * 0.08); bushMesh.setColorAt(i, c);
    });
    bushMesh.instanceMatrix.needsUpdate = true; bushMesh.instanceColor.needsUpdate = true;
    bushMesh.castShadow = true; bushMesh.receiveShadow = true; bushMesh.frustumCulled = false;
    scene.add(bushMesh);

    // rocks
    const rockGeo = new THREE.DodecahedronGeometry(0.72, 0);
    const rockMatInst = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
    const rockMesh = new THREE.InstancedMesh(rockGeo, rockMatInst, rockInstances.length);
    rockInstances.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z); dummy.rotation.set(r.rx, r.ry, r.rx * 0.5); dummy.scale.set(r.s, r.s * 0.78, r.s);
      dummy.updateMatrix(); rockMesh.setMatrixAt(i, dummy.matrix);
      c.setHex(r.color); rockMesh.setColorAt(i, c);
    });
    rockMesh.instanceMatrix.needsUpdate = true; rockMesh.instanceColor.needsUpdate = true;
    rockMesh.castShadow = true; rockMesh.receiveShadow = true; rockMesh.frustumCulled = false;
    scene.add(rockMesh);

    // flowers
    const fGeo = mergeAll([
      new THREE.SphereGeometry(0.07, 6, 5).applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.3, 0)),
      new THREE.ConeGeometry(0.045, 0.32, 5).applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.14, 0)),
    ]);
    flowers.forEach((fl) => {
      const m = new THREE.Mesh(fGeo, fl.color);
      m.position.set(fl.x, fl.y - 0.1, fl.z); m.scale.setScalar(fl.s); m.rotation.y = fl.ry;
      scene.add(m);
    });
  }
  buildInstances();

  // ------------------------------------------------------------ birds
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0x3b2836, fog: false });
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const wingGeo = new THREE.BoxGeometry(0.75, 0.035, 0.16);
    const l = new THREE.Mesh(wingGeo, birdMat); l.position.x = -0.38;
    const r = new THREE.Mesh(wingGeo, birdMat); r.position.x = 0.38;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.42), birdMat);
    g.add(l, r, body);
    g.scale.setScalar(0.9 + (i % 3) * 0.25);
    scene.add(g);
    birds.push({ g, l, r, cx: (i % 2 ? 1 : -1) * (12 + i * 2), cz: 30 + i * 35, rad: 12 + i * 2.2, h: 15 + (i % 3) * 3, speed: 0.17 + (i % 3) * 0.04, phase: i * 1.3 });
  }

  // ------------------------------------------------------------ checkpoint spacing (used in update for flame flicker)
  return {
    textures: T, sunLight, hemi, sky, sunSprite, waterMat, waterfallMats, mistSprites, flames, clouds, checkpoints,
    finishGate, palms, foamMat, scene,
    setCheckpointActive,
    update(dt, time, camera, focus) {
      waterMat.uniforms.uTime.value = time;
      sky.position.copy(camera.position);
      // keep the shadow frustum focused around the action
      const fx = focus?.x ?? 0, fz = focus?.z ?? 0;
      sunLight.target.position.set(fx * 0.5, 0, fz + 5);
      sunLight.position.set(fx * 0.5 - 12, 20, fz + 5 - 9);
      sunLight.target.updateMatrixWorld();

      // flames
      for (const f of flames) {
        if (!f.mesh.parent?.visible) continue;
        const k = 1 + Math.sin(time * 11 + f.phase) * 0.16 + Math.sin(time * 17.3 + f.phase * 2.1) * 0.08;
        f.mesh.scale.set(f.s * (0.92 + (k - 1) * 0.4), f.s * k, f.s * (0.92 + (k - 1) * 0.4));
        f.mesh.rotation.y = time * 1.5 + f.phase;
        f.core.scale.setScalar(f.s * 0.55 * (0.9 + Math.sin(time * 14 + f.phase) * 0.12));
        const gs = 2.0 * f.s * (0.9 + Math.sin(time * 7.5 + f.phase) * 0.1);
        f.glow.scale.set(gs, gs, 1);
      }
      // waterfall scroll & mist
      for (let i = 0; i < waterfallMats.length; i++) {
        const map = waterfallMats[i].map;
        if (map) map.offset.y = (time * (0.5 + i * 0.22)) % 1;
      }
      mistSprites.forEach((m) => {
        const k = 1 + Math.sin(time * 1.8 + m.phase) * 0.08;
        m.sp.scale.set(m.baseScale.x * k, m.baseScale.y * (2 - k) * 0.85, 1);
        m.sp.material.opacity = 0.46 + Math.sin(time * 1.4 + m.phase) * 0.1;
      });
      // checkpoints
      for (const c of checkpoints) {
        c.ringPivot.rotation.z += dt * (c.active ? 1.15 : 0.28);
        if (c.active) {
          const s = 1 + Math.sin(time * 2.6) * 0.12;
          c.ring.scale.set(s, s, 1);
          if (c.pulse > 0) {
            c.pulse = Math.max(0, c.pulse - dt * 1.1);
            const p = 1 + c.pulse * 0.9;
            c.ring.scale.set(p, p, 1);
          }
          const k = 1 + Math.sin(time * 12 + c.index) * 0.15;
          c.flame.scale.set(0.9 * k, 0.9 * k, 0.9 * k);
          const gs = 2.2 * (0.9 + Math.sin(time * 8 + c.index) * 0.1);
          c.glow.scale.set(gs, gs, 1);
        }
      }
      // clouds drift slowly
      for (const cl of clouds) {
        cl.sprite.position.x = cl.baseX + Math.sin(time * 0.035 + cl.ph) * cl.amp;
      }
      // palm sway
      for (let i = 0; i < palms.length; i++) {
        const p = palms[i];
        p.grp.rotation.z = Math.sin(time * 0.9 + p.phase) * 0.025;
        p.grp.rotation.x = Math.cos(time * 0.7 + p.phase * 1.3) * 0.018;
      }
      // foam pulse
      foamMat.opacity = 0.25 + Math.sin(time * 1.7) * 0.06;
      // birds
      for (const b of birds) {
        const a = time * b.speed + b.phase;
        b.g.position.set(b.cx + Math.cos(a) * b.rad, b.h + Math.sin(a * 2.1) * 1.2, b.cz + Math.sin(a) * b.rad * 0.55);
        b.g.rotation.y = -a + Math.PI / 2;
        const flap = Math.sin(time * 7 + b.phase) * 0.55;
        b.l.rotation.z = -flap; b.r.rotation.z = flap;
      }
    },
  };
}
