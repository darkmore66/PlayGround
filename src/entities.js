// Procedural meshes, pickups and particle effects for Wild Run: Island Escape.
// Everything here is built from Three.js primitives and the canvas textures in
// textures.js so the game needs no external model or image files.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;

function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, ...opts });
}

function part(geo, mat, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = false;
  return m;
}

// ---------------------------------------------------------------- crates
export const CRATE_SIZE = 1.05;
export const CRATE_HALF = CRATE_SIZE / 2;
export const CRATE_HEIGHT = CRATE_SIZE;

const CRATE_CFG = {
  wood: { side: 'crateWoodSide', top: 'crateWoodTop', roughness: 0.86, metalness: 0.0, debris: 0xb9783d },
  tnt: { side: 'crateTntSide', top: 'crateTntTop', roughness: 0.72, metalness: 0.0, debris: 0xd94b3b },
  bounce: { side: 'crateBounceSide', top: 'crateBounceTop', roughness: 0.72, metalness: 0.0, debris: 0xffa535 },
  mask: { side: 'crateMaskSide', top: 'crateMaskTop', roughness: 0.7, metalness: 0.0, debris: 0x7a55bb },
  iron: { side: 'crateIronSide', top: 'crateIronTop', roughness: 0.34, metalness: 0.62, debris: 0x9eacbf },
};

export function debrisColor(type) {
  return (CRATE_CFG[type] || CRATE_CFG.wood).debris;
}

export function createCrateKit(textures) {
  const geo = new THREE.BoxGeometry(CRATE_SIZE * 0.98, CRATE_SIZE * 0.98, CRATE_SIZE * 0.98);
  const shared = {};
  for (const [type, cfg] of Object.entries(CRATE_CFG)) {
    const sideMap = textures[cfg.side];
    const topMap = textures[cfg.top];
    const mats = [];
    for (let i = 0; i < 6; i++) {
      // +x, -x, +y, -y, +z, -z
      const map = i === 2 ? topMap : sideMap;
      mats.push(new THREE.MeshStandardMaterial({
        map, roughness: cfg.roughness, metalness: cfg.metalness,
      }));
    }
    shared[type] = mats;
  }
  return { textures, geo, shared };
}

// A crate's group is anchored at the bottom centre so physics and squash
// transforms can drive group.position.y directly.
export function makeCrate(type, kit) {
  const cfg = CRATE_CFG[type] || CRATE_CFG.wood;
  let mats;
  if (type === 'tnt') {
    // Each TNT crate needs its own materials so its fuse can glow individually.
    mats = kit.shared.tnt.map((m) => {
      const c = m.clone();
      c.emissive = new THREE.Color(0xff2600);
      c.emissiveIntensity = 0;
      c.emissiveMap = m.map;
      c.toneMapped = true;
      return c;
    });
  } else {
    mats = kit.shared[type] || kit.shared.wood;
  }
  const group = new THREE.Group();
  const body = new THREE.Mesh(kit.geo, mats);
  body.position.y = CRATE_HALF;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);
  return { group, body, mats, cfg };
}

// ---------------------------------------------------------------- enemies
const EM = {
  crabShell: std(0xe9512b, { roughness: 0.46 }),
  crabLight: std(0xff8848, { roughness: 0.48 }),
  crabBelly: std(0xffd9a4, { roughness: 0.62 }),
  crabDark: std(0x8e2c18, { roughness: 0.62 }),
  white: std(0xfffaf0, { roughness: 0.26 }),
  pupil: std(0x1a100c, { roughness: 0.25 }),
  mouth: std(0x3c1710, { roughness: 0.6 }),
  boarFur: std(0x5c3826, { roughness: 0.86 }),
  boarMid: std(0x7e4e33, { roughness: 0.84 }),
  boarDark: std(0x33201a, { roughness: 0.9 }),
  boarSnout: std(0xd38d7b, { roughness: 0.6 }),
  tusk: std(0xfff1d2, { roughness: 0.34 }),
  hoof: std(0x231611, { roughness: 0.58 }),
};

function buildCrab() {
  const group = new THREE.Group();
  const parts = { legs: [], claws: [], eyes: [] };

  const body = part(new THREE.SphereGeometry(1, 22, 16), EM.crabShell, 0, 0.58, 0);
  body.scale.set(0.66, 0.44, 0.58);
  group.add(body);

  const belly = part(new THREE.SphereGeometry(1, 16, 12), EM.crabBelly, 0, 0.44, 0.03);
  belly.scale.set(0.5, 0.24, 0.47);
  group.add(belly);

  // shell bumps
  for (const [sx, sy, sz, r] of [[-0.24, 0.9, 0.02, 0.13], [0.18, 0.94, -0.08, 0.16], [0.04, 0.88, 0.26, 0.11], [-0.12, 0.82, -0.28, 0.1]]) {
    const bump = part(new THREE.SphereGeometry(r, 10, 8), EM.crabLight, sx, sy, sz);
    bump.scale.y = 0.6;
    group.add(bump);
  }

  for (const side of [-1, 1]) {
    // eye stalks
    const stalk = part(new THREE.CylinderGeometry(0.05, 0.065, 0.36, 8), EM.crabShell, side * 0.22, 0.93, 0.32);
    stalk.rotation.x = 0.25;
    stalk.rotation.z = side * 0.14;
    group.add(stalk);
    const eye = new THREE.Group();
    eye.position.set(side * 0.25, 1.14, 0.38);
    eye.add(part(new THREE.SphereGeometry(0.145, 14, 12), EM.white, 0, 0, 0));
    const pupil = part(new THREE.SphereGeometry(0.075, 10, 8), EM.pupil, side * 0.02, 0.01, 0.105, false);
    pupil.scale.z = 0.7;
    eye.add(pupil);
    const glint = part(new THREE.SphereGeometry(0.025, 6, 5), EM.white, side * 0.02 - 0.03, 0.05, 0.16, false);
    eye.add(glint);
    group.add(eye);
    parts.eyes.push(eye);

    // claws
    const claw = new THREE.Group();
    claw.position.set(side * 0.54, 0.6, 0.24);
    const arm = part(new THREE.CylinderGeometry(0.085, 0.1, 0.3, 8), EM.crabShell, 0, -0.02, 0.12);
    arm.rotation.x = Math.PI / 2;
    claw.add(arm);
    const pincer = part(new THREE.SphereGeometry(1, 14, 10), EM.crabLight, 0, 0.02, 0.36);
    pincer.scale.set(0.23, 0.17, 0.3);
    claw.add(pincer);
    const upper = part(new THREE.ConeGeometry(0.075, 0.26, 6), EM.crabBelly, side * 0.02, 0.1, 0.6);
    upper.rotation.x = Math.PI / 2 - 0.32;
    claw.add(upper);
    const lower = part(new THREE.ConeGeometry(0.07, 0.23, 6), EM.crabBelly, side * 0.02, -0.06, 0.6);
    lower.rotation.x = Math.PI / 2 + 0.34;
    claw.add(lower);
    group.add(claw);
    parts.claws.push(claw);

    // legs
    for (let i = 0; i < 3; i++) {
      const lz = -0.24 + i * 0.24;
      const leg = new THREE.Group();
      leg.position.set(side * 0.42, 0.47, lz);
      const shin = part(new THREE.CylinderGeometry(0.048, 0.034, 0.52, 6), EM.crabDark, side * 0.19, -0.13, 0);
      shin.rotation.z = side * 1.02;
      leg.add(shin);
      group.add(leg);
      parts.legs.push({ leg, side, i });
    }
  }

  const mouth = part(new RoundedBoxGeometry(0.3, 0.1, 0.1, 2, 0.04), EM.mouth, 0, 0.37, 0.5, false);
  group.add(mouth);
  return { group, parts };
}

function buildBoar() {
  const group = new THREE.Group();
  const parts = { legs: [], ears: [] };

  const body = part(new THREE.SphereGeometry(1, 22, 16), EM.boarFur, 0, 0.95, -0.06);
  body.scale.set(0.56, 0.55, 0.84);
  group.add(body);

  const hump = part(new THREE.SphereGeometry(1, 18, 12), EM.boarMid, 0, 1.24, -0.2);
  hump.scale.set(0.46, 0.35, 0.56);
  group.add(hump);

  const head = new THREE.Group();
  head.position.set(0, 1.02, 0.66);
  const skull = part(new THREE.SphereGeometry(1, 18, 14), EM.boarFur, 0, 0, 0);
  skull.scale.set(0.44, 0.42, 0.46);
  head.add(skull);
  const cheeks = part(new THREE.SphereGeometry(1, 14, 10), EM.boarMid, 0, -0.08, 0.1);
  cheeks.scale.set(0.4, 0.3, 0.34);
  head.add(cheeks);

  const snout = part(new THREE.CylinderGeometry(0.2, 0.23, 0.28, 12), EM.boarSnout, 0, -0.1, 0.44);
  snout.rotation.x = Math.PI / 2;
  head.add(snout);
  const snoutTip = part(new THREE.CylinderGeometry(0.17, 0.2, 0.08, 12), EM.boarMid, 0, -0.1, 0.6);
  snoutTip.rotation.x = Math.PI / 2;
  head.add(snoutTip);
  for (const side of [-1, 1]) {
    const nostril = part(new THREE.SphereGeometry(0.04, 8, 6), EM.pupil, side * 0.075, -0.075, 0.65, false);
    nostril.scale.z = 0.5;
    head.add(nostril);
    // tusks
    const tusk = part(new THREE.ConeGeometry(0.055, 0.3, 7), EM.tusk, side * 0.23, -0.12, 0.46);
    tusk.rotation.x = -0.42;
    tusk.rotation.z = -side * 0.32;
    head.add(tusk);
    // eyes and brows
    const eye = part(new THREE.SphereGeometry(0.07, 10, 8), EM.white, side * 0.25, 0.12, 0.36, false);
    eye.scale.set(1, 1, 0.7);
    head.add(eye);
    head.add(part(new THREE.SphereGeometry(0.036, 8, 6), EM.pupil, side * 0.25, 0.12, 0.405, false));
    const brow = part(new RoundedBoxGeometry(0.22, 0.065, 0.12, 2, 0.03), EM.boarDark, side * 0.23, 0.245, 0.34, false);
    brow.rotation.z = side * 0.34;
    head.add(brow);
    // ears
    const ear = new THREE.Group();
    ear.position.set(side * 0.3, 0.36, -0.02);
    const e1 = part(new THREE.ConeGeometry(0.13, 0.3, 6), EM.boarDark, 0, 0.08, 0);
    e1.rotation.z = -side * 0.35;
    e1.rotation.x = -0.2;
    ear.add(e1);
    const e2 = part(new THREE.ConeGeometry(0.07, 0.2, 6), EM.boarSnout, 0, 0.07, 0.04, false);
    e2.rotation.z = -side * 0.35;
    e2.rotation.x = -0.2;
    ear.add(e2);
    head.add(ear);
    parts.ears.push(ear);
  }
  group.add(head);
  parts.head = head;

  // bristly mane
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const tuft = part(new THREE.ConeGeometry(0.12 - t * 0.025, 0.34 + (i === 1 ? 0.1 : 0), 5), EM.boarDark, 0, 1.47 + Math.sin(t * 2.6) * 0.1, 0.28 - t * 0.74);
    tuft.rotation.x = -0.35;
    group.add(tuft);
  }

  // four stubby legs
  const legPos = [[-0.31, 0.46], [0.31, 0.46], [-0.31, -0.42], [0.31, -0.42]];
  legPos.forEach(([lx, lz], i) => {
    const leg = new THREE.Group();
    leg.position.set(lx, 0.56, lz);
    leg.add(part(new THREE.CylinderGeometry(0.13, 0.105, 0.46, 8), EM.boarFur, 0, -0.22, 0));
    const hoof = part(new THREE.CylinderGeometry(0.115, 0.13, 0.16, 8), EM.hoof, 0, -0.5, 0);
    leg.add(hoof);
    group.add(leg);
    parts.legs.push({ leg, i });
  });

  // curly tail
  const tail = part(new THREE.ConeGeometry(0.07, 0.34, 6), EM.boarDark, 0, 1.06, -0.9);
  tail.rotation.x = -2.2;
  tail.rotation.z = 0.5;
  group.add(tail);

  return { group, parts };
}

export function makeEnemy(kind) {
  const built = kind === 'crab' ? buildCrab() : buildBoar();
  built.group.name = kind === 'crab' ? 'Crab' : 'Boar';
  return built;
}

// ---------------------------------------------------------------- mango field
function paintGeo(geo, hex) {
  const c = new THREE.Color(hex);
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function prepare(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose?.();
  return g;
}

function buildMangoGeometry() {
  // plump golden mango body with a per-vertex warm gradient
  const body = prepare(new THREE.SphereGeometry(0.215, 16, 12));
  body.scale(0.94, 1.24, 0.94);
  body.rotateZ(-0.28);
  body.translate(0, 0.0, 0);
  const pos = body.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0xffd84f);
  const mid = new THREE.Color(0xffa223);
  const low = new THREE.Color(0xf0641a);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const x = pos.getX(i);
    const t = THREE.MathUtils.clamp((y + 0.27) / 0.54, 0, 1);
    if (t > 0.5) tmp.copy(mid).lerp(top, (t - 0.5) * 2); else tmp.copy(low).lerp(mid, t * 2);
    // rosy blush on one cheek
    tmp.lerp(new THREE.Color(0xff5a3a), THREE.MathUtils.clamp(x * 0.7, 0, 0.35));
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  body.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  body.deleteAttribute('uv');

  const leaf = prepare(new THREE.SphereGeometry(1, 8, 6));
  leaf.scale(0.115, 0.028, 0.055);
  leaf.rotateZ(-0.48);
  leaf.translate(0.085, 0.275, 0);
  paintGeo(leaf, 0x54bd3d);
  leaf.deleteAttribute('uv');

  const stem = prepare(new THREE.CylinderGeometry(0.017, 0.024, 0.09, 5));
  stem.translate(-0.015, 0.285, 0);
  paintGeo(stem, 0x5b3a1e);
  stem.deleteAttribute('uv');

  return mergeGeometries([body, leaf, stem], false);
}

export function createMangoField(scene, count) {
  const geo = buildMangoGeometry();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.3, metalness: 0.04,
    emissive: 0x8a3200, emissiveIntensity: 0.34,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.frustumCulled = false;
  mesh.name = 'Mangoes';
  scene.add(mesh);

  const dummy = new THREE.Object3D();
  function update(time, states) {
    for (let i = 0; i < states.length; i++) {
      const s = states[i];
      if (s.active) {
        dummy.position.set(s.x, s.y + Math.sin(time * 2.5 + s.phase) * 0.13, s.z);
        dummy.rotation.set(0.16, time * 2.2 + s.phase, 0.1);
        dummy.scale.setScalar(1);
      } else {
        dummy.position.set(s.x, -50, s.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.0001);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update };
}

// ---------------------------------------------------------------- gems & mask pickups
export function makeGem(color, textures) {
  const group = new THREE.Group();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: textures.gemGlow, color, transparent: true, opacity: 0.62,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  glow.scale.set(2.4, 2.4, 1);
  group.add(glow);

  const mat = new THREE.MeshStandardMaterial({
    color, emissive: color, emissiveIntensity: 0.62, roughness: 0.12, metalness: 0.28,
    flatShading: true, transparent: true, opacity: 0.96,
  });
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), mat);
  mesh.scale.set(0.9, 1.3, 0.9);
  mesh.castShadow = true;
  group.add(mesh);

  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), innerMat);
  inner.scale.set(0.9, 1.3, 0.9);
  mesh.add(inner);
  // inner inherits the parent's scale, compensate so it sits inside
  inner.scale.set(0.85, 0.85, 0.85);

  return { group, mesh, inner, glow, mat };
}

export function makeMaskPickup(textures) {
  const group = new THREE.Group();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: textures.glow, color: 0xffd45c, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  glow.scale.set(2.1, 2.1, 1);
  group.add(glow);

  const faceMat = std(0x5d3ba6, { roughness: 0.36, metalness: 0.08 });
  const goldMat = std(0xffc94f, { roughness: 0.3, metalness: 0.35, emissive: 0x5a3200, emissiveIntensity: 0.3 });
  const darkMat = std(0x1a1028, { roughness: 0.4 });
  const whiteMat = std(0xfff8dc, { roughness: 0.3 });
  const face = part(new RoundedBoxGeometry(0.62, 0.72, 0.26, 3, 0.1), faceMat, 0, 0, 0);
  group.add(face);

  // feather crown
  const featherCols = [0xffc93c, 0x35d6bd, 0xff6e5c, 0xffc93c];
  featherCols.forEach((col, i) => {
    const f = part(new THREE.ConeGeometry(0.075, 0.4, 6), std(col, { roughness: 0.55 }), (i - 1.5) * 0.15, 0.5, -0.06);
    f.rotation.z = -(i - 1.5) * 0.28;
    group.add(f);
  });
  // gold brow and nose
  group.add(part(new RoundedBoxGeometry(0.54, 0.12, 0.1, 2, 0.045), goldMat, 0, 0.2, 0.13));
  group.add(part(new RoundedBoxGeometry(0.13, 0.27, 0.12, 2, 0.045), goldMat, 0, -0.02, 0.15));
  // eyes
  for (const side of [-1, 1]) {
    const socket = part(new THREE.SphereGeometry(0.145, 12, 10), darkMat, side * 0.17, 0.03, 0.1, false);
    socket.scale.set(1.15, 0.95, 0.45);
    group.add(socket);
    const eye = part(new THREE.SphereGeometry(0.062, 10, 8), whiteMat, side * 0.17, 0.03, 0.155, false);
    eye.scale.z = 0.55;
    group.add(eye);
    group.add(part(new THREE.SphereGeometry(0.034, 8, 6), std(0x7ef5ff, { emissive: 0x2bb7cf, emissiveIntensity: 0.8, roughness: 0.2 }), side * 0.17, 0.03, 0.185, false));
    const ear = part(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 10), goldMat, side * 0.37, 0.02, 0);
    ear.rotation.z = Math.PI / 2;
    group.add(ear);
  }
  // mouth
  group.add(part(new RoundedBoxGeometry(0.38, 0.14, 0.1, 2, 0.045), darkMat, 0, -0.22, 0.13));
  group.add(part(new RoundedBoxGeometry(0.26, 0.055, 0.08, 2, 0.02), whiteMat, 0, -0.19, 0.17, false));

  return { group, glow };
}

// ---------------------------------------------------------------- particle effects
const _dummy = new THREE.Object3D();

export class Effects {
  constructor(scene, textures) {
    this.scene = scene;
    this.T = textures;
    this.debris = [];
    this.sprites = [];
    this.rings = [];
    this.debrisPool = [];
    this.spritePool = [];
    this.ringPool = [];
    this.boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.ringGeo = new THREE.RingGeometry(0.8, 1, 44);
    this.matCache = new Map();
    this.seed = 987654321;
  }

  _rand() {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }

  _rr(a, b) { return a + (b - a) * this._rand(); }

  _debrisMat(hex) {
    if (!this.matCache.has(hex)) {
      this.matCache.set(hex, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.82, metalness: 0.05 }));
    }
    return this.matCache.get(hex);
  }

  // ------------------------------------------------------------ debris
  debrisBurst(pos, hex, { count = 9, speed = 4.5, up = 5.5, size = 0.22, life = 0.9, floor = 0.05 } = {}) {
    for (let i = 0; i < count; i++) {
      let d = this.debrisPool.pop();
      if (!d) {
        const mesh = new THREE.Mesh(this.boxGeo, this._debrisMat(hex));
        mesh.castShadow = true;
        this.scene.add(mesh);
        d = { mesh };
      }
      const s = size * this._rr(0.55, 1.25);
      d.sx = s * this._rr(0.7, 1.4); d.sy = s * this._rr(0.55, 0.95); d.sz = s * this._rr(0.7, 1.3);
      d.mesh.material = this._debrisMat(hex);
      d.mesh.visible = true;
      d.mesh.position.set(pos.x + this._rr(-0.3, 0.3), pos.y + this._rr(-0.25, 0.35), pos.z + this._rr(-0.3, 0.3));
      d.mesh.scale.set(d.sx, d.sy, d.sz);
      d.mesh.rotation.set(this._rr(0, TAU), this._rr(0, TAU), this._rr(0, TAU));
      const a = this._rr(0, TAU);
      const sp = speed * this._rr(0.35, 1.0);
      d.vx = Math.cos(a) * sp; d.vz = Math.sin(a) * sp;
      d.vy = up * this._rr(0.45, 1.0);
      d.rx = this._rr(-9, 9); d.ry = this._rr(-9, 9); d.rz = this._rr(-9, 9);
      d.life = life * this._rr(0.75, 1.2); d.max = d.life;
      d.grav = 22; d.floor = floor;
      this.debris.push(d);
    }
  }

  // ------------------------------------------------------------ sprites
  _sprite({ x, y, z, map, color = 0xffffff, additive = true, vx = 0, vy = 0, vz = 0, s0 = 1, s1 = 2, o0 = 0.9, o1 = 0, life = 0.5, drag = 1.2, gravity = 0, rot = 0, rotV = 0 }) {
    let p = this.spritePool.pop();
    if (!p) {
      const mat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      this.scene.add(sprite);
      p = { sprite };
    }
    const mat = p.sprite.material;
    mat.map = map;
    mat.color.set(color);
    mat.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    mat.needsUpdate = true;
    p.sprite.visible = true;
    p.sprite.position.set(x, y, z);
    p.sprite.scale.set(s0, s0, 1);
    p.sprite.material.rotation = rot;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.s0 = s0; p.s1 = s1; p.o0 = o0; p.o1 = o1; p.life = life; p.max = life;
    p.drag = drag; p.grav = gravity; p.rotV = rotV;
    this.sprites.push(p);
    return p;
  }

  // ------------------------------------------------------------ rings
  ring(pos, color = 0xffe08a, { r0 = 0.5, r1 = 2.6, life = 0.42 } = {}) {
    let r = this.ringPool.pop();
    if (!r) {
      const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false });
      const mesh = new THREE.Mesh(this.ringGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      this.scene.add(mesh);
      r = { mesh };
    }
    r.mesh.material.color.set(color);
    r.mesh.material.opacity = 0.85;
    r.mesh.visible = true;
    r.mesh.position.set(pos.x, pos.y, pos.z);
    r.mesh.scale.set(r0, r0, 1);
    r.life = life; r.max = life; r.r0 = r0; r.r1 = r1;
    this.rings.push(r);
  }

  // ------------------------------------------------------------ recipes
  smash(pos, colorHex) {
    this.debrisBurst(pos, colorHex, { count: 10, speed: 4.6, up: 5.8, size: 0.22, life: 0.85 });
    this._sprite({ x: pos.x, y: pos.y, z: pos.z, map: this.T.cloud, color: 0xf0cfa8, additive: false, vy: 0.7, s0: 0.8, s1: 2.1, o0: 0.4, o1: 0, life: 0.42, drag: 2.2, rot: this._rr(0, TAU) });
  }

  ironClang(pos) {
    this.sparkle(pos, 0xdfeaff, 6, 2.6, 0.3);
  }

  spinRing(pos, color = 0xfff1b0) {
    this.ring(pos, color, { r0: 0.55, r1: 2.25, life: 0.3 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      this._sprite({
        x: pos.x + Math.cos(a) * 0.5, y: pos.y + 0.55, z: pos.z + Math.sin(a) * 0.5,
        map: this.T.spark, color: 0xfff0c0, vx: Math.cos(a) * 3.2, vz: Math.sin(a) * 3.2, vy: 0.7,
        s0: 0.55, s1: 0.05, o0: 0.9, o1: 0, life: 0.32, drag: 2.0,
      });
    }
  }

  fuseSpark(pos) {
    this._sprite({ x: pos.x, y: pos.y, z: pos.z, map: this.T.spark, color: 0xffd24a, vx: this._rr(-0.8, 0.8), vy: this._rr(1.0, 2.4), vz: this._rr(-0.8, 0.8), s0: 0.5, s1: 0.05, o0: 1, o1: 0, life: 0.3, drag: 1.5, gravity: 2 });
    this._sprite({ x: pos.x, y: pos.y, z: pos.z, map: this.T.glow, color: 0xff7a2a, s0: 0.9, s1: 0.2, o0: 0.8, o1: 0, life: 0.16 });
  }

  explosion(pos) {
    const groundY = 0.07;
    this.ring({ x: pos.x, y: groundY, z: pos.z }, 0xffcf6a, { r0: 0.6, r1: 5.2, life: 0.55 });
    this.ring({ x: pos.x, y: groundY + 0.04, z: pos.z }, 0xff7a26, { r0: 0.3, r1: 3.4, life: 0.4 });
    // core flashes
    this._sprite({ x: pos.x, y: pos.y + 0.2, z: pos.z, map: this.T.glow, color: 0xffe6a8, s0: 1.6, s1: 8.5, o0: 1, o1: 0, life: 0.28, rot: this._rr(0, TAU) });
    this._sprite({ x: pos.x, y: pos.y + 0.2, z: pos.z, map: this.T.spark, color: 0xffa23a, s0: 0.8, s1: 6.5, o0: 1, o1: 0, life: 0.22, rot: this._rr(0, TAU) });
    // rolling smoke puffs
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + this._rr(-0.4, 0.4);
      const sp = this._rr(0.8, 2.6);
      this._sprite({
        x: pos.x + Math.cos(a) * 0.35, y: pos.y + this._rr(0.1, 0.7), z: pos.z + Math.sin(a) * 0.35,
        map: this.T.cloud, color: i % 2 ? 0x6a554c : 0x8d7566, additive: false,
        vx: Math.cos(a) * sp, vy: this._rr(0.8, 2.2), vz: Math.sin(a) * sp,
        s0: 1.2, s1: this._rr(3.0, 4.4), o0: 0.66, o1: 0, life: this._rr(0.7, 1.15), drag: 1.6,
        rot: this._rr(0, TAU), rotV: this._rr(-0.8, 0.8),
      });
    }
    // sparks
    const sparkCols = [0xffe06a, 0xffa23a, 0xff6a2a, 0xfff4c8];
    for (let i = 0; i < 20; i++) {
      const a = this._rr(0, TAU), el = this._rr(-0.15, 0.95);
      const sp = this._rr(4.5, 9.5);
      this._sprite({
        x: pos.x, y: pos.y + 0.1, z: pos.z, map: this.T.spark, color: sparkCols[i % sparkCols.length],
        vx: Math.cos(a) * sp * Math.cos(el), vy: sp * Math.abs(Math.sin(el)) + 1.5, vz: Math.sin(a) * sp * Math.cos(el),
        s0: this._rr(0.5, 0.85), s1: 0.04, o0: 1, o1: 0, life: this._rr(0.45, 0.8), drag: 1.8, gravity: 9,
      });
    }
    // scorched crate splinters
    this.debrisBurst({ x: pos.x, y: pos.y + 0.1, z: pos.z }, 0x3a2a24, { count: 14, speed: 8.5, up: 8.5, size: 0.24, life: 1.05, floor: 0.05 });
    this.debrisBurst({ x: pos.x, y: pos.y + 0.1, z: pos.z }, 0xff8a35, { count: 8, speed: 6.5, up: 6.5, size: 0.18, life: 0.8, floor: 0.05 });
  }

  sparkle(pos, color = 0xffd45a, count = 10, speed = 2.8, life = 0.5) {
    for (let i = 0; i < count; i++) {
      const a = this._rr(0, TAU), el = this._rr(-0.3, 1.0);
      const sp = speed * this._rr(0.35, 1.0);
      this._sprite({
        x: pos.x, y: pos.y, z: pos.z, map: this.T.spark, color,
        vx: Math.cos(a) * sp * Math.cos(el), vy: Math.sin(el) * sp + 0.5, vz: Math.sin(a) * sp * Math.cos(el),
        s0: this._rr(0.3, 0.6), s1: 0.03, o0: 1, o1: 0, life: life * this._rr(0.7, 1.15), drag: 2.2, gravity: 2.5,
      });
    }
    this._sprite({ x: pos.x, y: pos.y, z: pos.z, map: this.T.glow, color, s0: 0.5, s1: 2.0, o0: 0.7, o1: 0, life: Math.min(0.35, life * 0.7) });
  }

  splash(pos) {
    this.ring({ x: pos.x, y: pos.y, z: pos.z }, 0xbfefff, { r0: 0.4, r1: 2.4, life: 0.6 });
    for (let i = 0; i < 14; i++) {
      const a = this._rr(0, TAU), sp = this._rr(1.0, 3.4);
      this._sprite({
        x: pos.x, y: pos.y + 0.05, z: pos.z, map: this.T.cloud, color: i % 3 ? 0xd9f6ff : 0x8fdcf5, additive: false,
        vx: Math.cos(a) * sp, vy: this._rr(2.2, 5.2), vz: Math.sin(a) * sp,
        s0: 0.4, s1: this._rr(1.0, 1.8), o0: 0.75, o1: 0, life: this._rr(0.45, 0.8), drag: 1.2, gravity: 13,
      });
    }
    for (let i = 0; i < 8; i++) {
      const a = this._rr(0, TAU), sp = this._rr(1.8, 4.2);
      this._sprite({
        x: pos.x, y: pos.y + 0.1, z: pos.z, map: this.T.spark, color: 0xcdf3ff,
        vx: Math.cos(a) * sp, vy: this._rr(3.2, 6.2), vz: Math.sin(a) * sp,
        s0: 0.4, s1: 0.03, o0: 0.9, o1: 0, life: this._rr(0.4, 0.7), drag: 0.6, gravity: 16,
      });
    }
  }

  poof(pos, color = 0xffe0a8) {
    this._sprite({ x: pos.x, y: pos.y, z: pos.z, map: this.T.cloud, color, additive: false, s0: 0.7, s1: 2.0, o0: 0.5, o1: 0, life: 0.4, rot: this._rr(0, TAU) });
  }

  // ------------------------------------------------------------ update
  update(dt) {
    // debris
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.life -= dt;
      if (d.life <= 0) {
        d.mesh.visible = false;
        this.debris.splice(i, 1);
        this.debrisPool.push(d);
        continue;
      }
      d.vy -= d.grav * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      if (d.floor !== null && d.mesh.position.y < d.floor + 0.08 && d.vy < 0) {
        d.mesh.position.y = d.floor + 0.08;
        d.vy *= -0.34;
        d.vx *= 0.68; d.vz *= 0.68;
        d.rx *= 0.6; d.ry *= 0.6; d.rz *= 0.6;
      }
      d.mesh.rotation.x += d.rx * dt;
      d.mesh.rotation.y += d.ry * dt;
      d.mesh.rotation.z += d.rz * dt;
      const k = Math.min(1, d.life / 0.18);
      d.mesh.scale.set(d.sx * k, d.sy * k, d.sz * k);
    }
    // sprites
    for (let i = this.sprites.length - 1; i >= 0; i--) {
      const p = this.sprites[i];
      p.life -= dt;
      if (p.life <= 0) {
        p.sprite.visible = false;
        this.sprites.splice(i, 1);
        this.spritePool.push(p);
        continue;
      }
      const t = 1 - p.life / p.max;
      const ease = 1 - (1 - t) * (1 - t);
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vz *= k;
      p.vy = p.vy * k - p.grav * dt;
      p.sprite.position.x += p.vx * dt;
      p.sprite.position.y += p.vy * dt;
      p.sprite.position.z += p.vz * dt;
      const s = p.s0 + (p.s1 - p.s0) * ease;
      p.sprite.scale.set(s, s, 1);
      p.sprite.material.opacity = Math.max(0, p.o0 + (p.o1 - p.o0) * t);
      if (p.rotV) p.sprite.material.rotation += p.rotV * dt;
    }
    // rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        r.mesh.visible = false;
        this.rings.splice(i, 1);
        this.ringPool.push(r);
        continue;
      }
      const t = 1 - r.life / r.max;
      const ease = 1 - Math.pow(1 - t, 2.4);
      const s = r.r0 + (r.r1 - r.r0) * ease;
      r.mesh.scale.set(s, s, 1);
      r.mesh.material.opacity = 0.85 * Math.pow(1 - t, 1.4);
    }
  }
}
