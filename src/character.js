import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.0, ...opts });
}

function part(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = false;
  return m;
}

function approach(cur, target, dt, rate) {
  return cur + (target - cur) * (1 - Math.exp(-rate * dt));
}

export class Hero {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'Rusty the bandicoot';
    this.rig = new THREE.Group();
    this.group.add(this.rig);

    const M = {
      fur: mat(0xf47b1f, { roughness: 0.68 }),
      furDark: mat(0xb95112, { roughness: 0.72 }),
      furLight: mat(0xffa23c, { roughness: 0.66 }),
      cream: mat(0xffdfae, { roughness: 0.7 }),
      jeans: mat(0x2f67cc, { roughness: 0.82 }),
      jeansLight: mat(0x4f86e4, { roughness: 0.8 }),
      shoe: mat(0xe3362d, { roughness: 0.55 }),
      shoeDark: mat(0xa51d1c, { roughness: 0.6 }),
      sole: mat(0xfff1d8, { roughness: 0.65 }),
      eyeWhite: mat(0xffffff, { roughness: 0.25 }),
      iris: mat(0x3f9d3c, { roughness: 0.3, emissive: 0x123d0e, emissiveIntensity: 0.35 }),
      pupil: mat(0x15100d, { roughness: 0.2 }),
      nose: mat(0x1d1612, { roughness: 0.3 }),
      mouth: mat(0x4c1518, { roughness: 0.65 }),
      tongue: mat(0xf26d7a, { roughness: 0.6 }),
      tooth: mat(0xfffaf0, { roughness: 0.35 }),
      brow: mat(0x813b11, { roughness: 0.75 }),
      earInner: mat(0xf29872, { roughness: 0.72 }),
      freckle: mat(0xcf5e1d, { roughness: 0.7 }),
    };
    this.materials = M;

    // ------------------------------------------------------------ legs
    const makeLeg = (side) => {
      const leg = new THREE.Group();
      leg.position.set(0.2 * side, 0.6, 0);
      // jeans leg (wider cuff = classic baggy jeans)
      leg.add(part(new THREE.CylinderGeometry(0.14, 0.175, 0.3, 12), M.jeans, 0, -0.14, 0));
      leg.add(part(new THREE.CylinderGeometry(0.185, 0.18, 0.075, 12), M.jeansLight, 0, -0.3, 0));
      // sneaker
      const shoe = part(new RoundedBoxGeometry(0.3, 0.22, 0.46, 3, 0.09), M.shoe, 0, -0.44, 0.09);
      leg.add(shoe);
      leg.add(part(new RoundedBoxGeometry(0.305, 0.075, 0.49, 2, 0.035), M.sole, 0, -0.55, 0.09));
      leg.add(part(new RoundedBoxGeometry(0.25, 0.14, 0.16, 3, 0.06), M.sole, 0, -0.455, 0.295));
      leg.add(part(new RoundedBoxGeometry(0.16, 0.08, 0.22, 2, 0.03), M.shoeDark, 0, -0.35, 0.14));
      for (let i = 0; i < 2; i++) leg.add(part(new RoundedBoxGeometry(0.2, 0.028, 0.035, 2, 0.012), M.sole, 0, -0.375, 0.1 + i * 0.07));
      return leg;
    };
    this.legL = makeLeg(-1);
    this.legR = makeLeg(1);
    this.rig.add(this.legL, this.legR);

    // ------------------------------------------------------------ body
    this.body = new THREE.Group();
    this.rig.add(this.body);

    this.pelvis = part(new RoundedBoxGeometry(0.68, 0.3, 0.46, 4, 0.13), M.jeans, 0, 0.65, 0);
    this.body.add(this.pelvis);
    this.body.add(part(new RoundedBoxGeometry(0.1, 0.12, 0.2, 2, 0.03), M.jeansLight, -0.33, 0.64, 0));
    this.body.add(part(new RoundedBoxGeometry(0.1, 0.12, 0.2, 2, 0.03), M.jeansLight, 0.33, 0.64, 0));

    const torso = part(new THREE.SphereGeometry(1, 24, 18), M.fur, 0, 0.98, 0.01);
    torso.scale.set(0.43, 0.43, 0.34);
    this.body.add(torso);
    const belly = part(new THREE.SphereGeometry(1, 22, 16), M.cream, 0, 0.95, 0.22);
    belly.scale.set(0.285, 0.33, 0.2);
    this.body.add(belly);
    // fluffy chest tuft
    const tuft1 = part(new THREE.ConeGeometry(0.06, 0.16, 6), M.cream, -0.06, 1.25, 0.28);
    tuft1.rotation.z = 0.25;
    const tuft2 = part(new THREE.ConeGeometry(0.07, 0.18, 6), M.cream, 0.03, 1.26, 0.3);
    tuft2.rotation.z = -0.12;
    this.body.add(tuft1, tuft2);

    // ------------------------------------------------------------ arms
    const makeArm = (side) => {
      const arm = new THREE.Group();
      arm.position.set(0.43 * side, 1.14, 0.02);
      arm.add(part(new THREE.CapsuleGeometry(0.108, 0.24, 5, 12), M.fur, 0, -0.17, 0));
      arm.add(part(new THREE.SphereGeometry(0.132, 14, 10), M.cream, 0, -0.4, 0.025));
      // three little fingers
      for (let i = -1; i <= 1; i++) {
        const f = part(new THREE.CapsuleGeometry(0.042, 0.055, 3, 7), M.cream, i * 0.075, -0.495, 0.045 + (i === 0 ? 0.02 : 0));
        f.rotation.x = -0.25;
        arm.add(f);
      }
      arm.rotation.z = 0.2 * side;
      return arm;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);
    this.body.add(this.armL, this.armR);

    // ------------------------------------------------------------ head
    this.head = new THREE.Group();
    this.head.position.set(0, 1.42, 0.02);
    this.body.add(this.head);

    const skull = part(new THREE.SphereGeometry(1, 28, 22), M.fur, 0, 0.1, 0.03);
    skull.scale.set(0.5, 0.455, 0.43);
    this.head.add(skull);
    // lighter crown patch
    const crown = part(new THREE.SphereGeometry(1, 20, 14), M.furLight, 0, 0.27, 0.03);
    crown.scale.set(0.37, 0.28, 0.3);
    this.head.add(crown);

    // muzzle
    const muzzle = part(new THREE.SphereGeometry(1, 24, 18), M.cream, 0, 0.0, 0.4);
    muzzle.scale.set(0.36, 0.25, 0.265);
    this.head.add(muzzle);
    // lower jaw / chin
    const jaw = part(new THREE.SphereGeometry(1, 18, 12), M.cream, 0, -0.15, 0.37);
    jaw.scale.set(0.26, 0.14, 0.2);
    this.head.add(jaw);

    // nose
    const nose = part(new THREE.SphereGeometry(1, 16, 12), M.nose, 0, 0.085, 0.655);
    nose.scale.set(0.135, 0.1, 0.11);
    this.head.add(nose);
    const noseGlint = part(new THREE.SphereGeometry(1, 8, 6), M.eyeWhite, -0.04, 0.12, 0.735);
    noseGlint.scale.set(0.035, 0.022, 0.018);
    noseGlint.castShadow = false;
    this.head.add(noseGlint);

    // mouth: a wide goofy grin
    const mouthGeo = new THREE.SphereGeometry(1, 20, 12);
    const mouth = part(mouthGeo, M.mouth, 0, -0.1, 0.615);
    mouth.scale.set(0.18, 0.085, 0.055);
    this.head.add(mouth);
    const smileL = part(new THREE.SphereGeometry(1, 8, 6), M.mouth, -0.175, -0.07, 0.6);
    smileL.scale.set(0.04, 0.035, 0.035);
    smileL.castShadow = false;
    const smileR = smileL.clone();
    smileR.position.x = 0.175;
    this.head.add(smileL, smileR);
    const tongue = part(new THREE.SphereGeometry(1, 12, 8), M.tongue, 0, -0.132, 0.635);
    tongue.scale.set(0.095, 0.038, 0.035);
    tongue.castShadow = false;
    this.head.add(tongue);
    const teeth = part(new RoundedBoxGeometry(0.21, 0.048, 0.035, 3, 0.017), M.tooth, 0, -0.058, 0.647);
    teeth.castShadow = false;
    this.head.add(teeth);
    // little tooth gap line
    const gap = part(new THREE.BoxGeometry(0.018, 0.052, 0.04), M.mouth, 0.03, -0.058, 0.65);
    gap.castShadow = false;
    this.head.add(gap);

    // freckles
    const freckleGeo = new THREE.SphereGeometry(0.024, 8, 6);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const f = part(freckleGeo, M.freckle, side * (0.195 + i * 0.045), 0.035 + (i % 2) * 0.04, 0.605 - i * 0.026);
        f.castShadow = false;
        this.head.add(f);
      }
    }

    // eyes
    this.eyes = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(0.165 * side, 0.2, 0.425);
      const white = part(new THREE.SphereGeometry(1, 18, 14), M.eyeWhite, 0, 0, 0);
      white.scale.set(0.145, 0.185, 0.105);
      white.castShadow = false;
      const iris = part(new THREE.SphereGeometry(1, 16, 12), M.iris, -0.012 * side, -0.005, 0.072);
      iris.scale.set(0.082, 0.108, 0.045);
      iris.castShadow = false;
      const pupil = part(new THREE.SphereGeometry(1, 12, 10), M.pupil, -0.016 * side, -0.005, 0.103);
      pupil.scale.set(0.045, 0.072, 0.026);
      pupil.castShadow = false;
      const glint = part(new THREE.SphereGeometry(1, 8, 6), M.eyeWhite, -0.04 * side - 0.015, 0.042, 0.122);
      glint.scale.set(0.026, 0.032, 0.014);
      glint.castShadow = false;
      eye.add(white, iris, pupil, glint);
      this.head.add(eye);
      this.eyes.push(eye);
    }

    // brows — determined but friendly
    this.browL = part(new RoundedBoxGeometry(0.235, 0.07, 0.085, 3, 0.032), M.brow, -0.17, 0.435, 0.44);
    this.browL.rotation.z = -0.22;
    this.browL.rotation.y = 0.22;
    this.browR = part(new RoundedBoxGeometry(0.235, 0.07, 0.085, 3, 0.032), M.brow, 0.17, 0.435, 0.44);
    this.browR.rotation.z = 0.22;
    this.browR.rotation.y = -0.22;
    this.head.add(this.browL, this.browR);

    // ears
    this.ears = [];
    const outerEarGeo = new THREE.ConeGeometry(0.18, 0.62, 10);
    const innerEarGeo = new THREE.ConeGeometry(0.105, 0.43, 8);
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(0.31 * side, 0.42, -0.01);
      ear.rotation.set(-0.12, 0, 0.42 * side);
      const outer = part(outerEarGeo, M.fur, 0, 0.27, 0);
      outer.scale.z = 0.58;
      const inner = part(innerEarGeo, M.earInner, 0, 0.23, 0.075);
      inner.scale.z = 0.42;
      inner.castShadow = false;
      ear.add(outer, inner);
      this.head.add(ear);
      this.ears.push(ear);
    }

    // hair tufts
    for (let i = 0; i < 3; i++) {
      const h = part(new THREE.ConeGeometry(0.082, 0.25 - i * 0.03, 7), M.furDark, (i - 1) * 0.085, 0.55 - Math.abs(i - 1) * 0.02, 0.12);
      h.rotation.z = (i - 1) * -0.3;
      h.rotation.x = -0.32;
      this.head.add(h);
    }

    // tiny cheek tufts
    for (const side of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const c = part(new THREE.ConeGeometry(0.055, 0.19, 5), M.fur, side * 0.47, 0.02 - i * 0.085, 0.14);
        c.rotation.z = side * (1.15 + i * 0.25);
        this.head.add(c);
      }
    }

    // ------------------------------------------------------------ animation state
    this.t = 0;
    this.phase = 0;
    this.blink = 0;
    this.nextBlink = 2 + Math.random() * 2;
    this.blinkAmt = 1;
    this.squash = 1;
    this.earTwitch = 0;
    this.nextEar = 3 + Math.random() * 3;
    this.earKick = 0;

    this.cur = {
      legLx: 0, legRx: 0, legLz: 0, legRz: 0,
      armLx: 0, armRx: 0, armLz: 0.2, armRz: -0.2,
      bodyY: 0, rigRotX: 0, rigRotZ: 0, headX: 0, headY: 0, headZ: 0,
    };
  }

  land(strength = 1) {
    this.squash = Math.min(this.squash, 1 - 0.16 * Math.min(1, strength));
  }

  update(dt, mode = 'idle', opts = {}) {
    const c = this.cur;
    this.t += dt;
    const t = this.t;
    const speedFactor = opts.speedFactor ?? 0;
    const vy = opts.vy ?? 0;

    // blink & ear fidgets
    this.nextBlink -= dt;
    if (this.nextBlink <= 0) { this.nextBlink = 2.2 + Math.random() * 2.8; this.blink = 0.13; }
    if (this.blink > 0) this.blink -= dt;
    const wantBlink = this.blink > 0 || mode === 'hurt' || mode === 'dead' ? 0.1 : (mode === 'victory' ? 0.65 : 1);
    this.blinkAmt = approach(this.blinkAmt, wantBlink, dt, 26);
    for (const e of this.eyes) e.scale.y = this.blinkAmt;

    this.nextEar -= dt;
    if (this.nextEar <= 0) { this.nextEar = 2.5 + Math.random() * 4; this.earKick = 0.3; }
    if (this.earKick > 0) this.earKick -= dt;
    const tw = Math.sin(t * 32) * Math.max(0, this.earKick) * 0.35;

    let T = {
      legLx: 0, legRx: 0, legLz: 0, legRz: 0,
      armLx: 0, armRx: 0, armLz: 0.22, armRz: -0.22,
      bodyY: 0, rigRotX: 0, rigRotZ: 0, headX: 0, headY: 0, headZ: 0,
    };
    let rigY = 0;
    let squashTarget = 1;
    let rate = 16;
    let rigSpinY = 0;
    let rigPitch = null;

    if (mode === 'idle' || mode === 'menu') {
      const breathe = Math.sin(t * 2.2);
      T.bodyY = 0.012 + breathe * 0.012;
      T.armLx = 0.06 + breathe * 0.04; T.armRx = 0.06 + breathe * 0.04;
      T.armLz = 0.24 + breathe * 0.025; T.armRz = -0.24 - breathe * 0.025;
      T.headZ = Math.sin(t * 1.1) * 0.035;
      T.headY = Math.sin(t * 0.65) * 0.12;
      T.headX = -0.02 + breathe * 0.02;
      T.rigRotZ = Math.sin(t * 1.1) * 0.018;
    } else if (mode === 'run') {
      const sf = Math.min(1.3, Math.max(0.25, speedFactor));
      this.phase += dt * (8.2 + 5.2 * sf);
      const s = Math.sin(this.phase);
      const sf2 = Math.min(1.2, sf);
      T.legLx = s * 0.95 * sf2;
      T.legRx = -s * 0.95 * sf2;
      T.armLx = -s * 0.85 * sf2;
      T.armRx = s * 0.85 * sf2;
      T.armLz = 0.32; T.armRz = -0.32;
      rigY = Math.abs(Math.cos(this.phase)) * 0.055 * sf2;
      T.rigRotX = 0.12 * sf2;
      T.bodyY = 0.03 + Math.abs(s) * 0.025;
      T.headX = -0.09 * sf2;
      T.headZ = Math.sin(this.phase * 0.5) * 0.045;
      T.headY = Math.sin(t * 1.6) * 0.05;
      T.legLz = 0.03; T.legRz = -0.03;
    } else if (mode === 'air') {
      const rising = vy > 1.5;
      T.legLx = rising ? -0.72 : -0.3;
      T.legRx = rising ? 0.5 : 0.28;
      T.legLz = -0.08; T.legRz = 0.08;
      T.armLx = rising ? -2.15 : -1.55;
      T.armRx = rising ? -2.15 : -1.55;
      T.armLz = 0.62; T.armRz = -0.62;
      T.rigRotX = rising ? -0.06 : 0.13;
      T.headX = rising ? 0.12 : -0.1;
      T.bodyY = 0.03;
      squashTarget = rising ? 1.06 : 1.02;
    } else if (mode === 'spin') {
      const p = opts.spinProgress ?? 0;
      rigSpinY = p * TAU * 2;
      T.armLx = -0.15; T.armRx = -0.15;
      T.armLz = 1.42; T.armRz = -1.42;
      T.legLx = 0.18; T.legRx = -0.18;
      T.legLz = -0.14; T.legRz = 0.14;
      T.rigRotX = 0.06;
      T.headX = -0.04;
      T.headY = 0;
      T.bodyY = 0.05 + Math.sin(p * Math.PI) * 0.04;
      rigY = Math.sin(p * Math.PI) * 0.12;
      rate = 28;
    } else if (mode === 'hurt' || mode === 'dead') {
      T.legLx = 0.35; T.legRx = -0.35;
      T.armLx = -2.3; T.armRx = -2.3;
      T.armLz = 0.75; T.armRz = -0.75;
      T.rigRotX = -0.38;
      T.headX = -0.25;
      T.headZ = mode === 'dead' ? 0.3 : -0.15;
      squashTarget = 0.92;
      rigY = mode === 'dead' ? 0.15 : 0;
      rate = 22;
    } else if (mode === 'victory') {
      const jump = Math.abs(Math.sin(t * 5.4));
      const wave = Math.sin(t * 10.8);
      rigY = mode === 'face' ? 0 : jump * 0.36;
      T.armLx = -2.7; T.armRx = -2.7;
      T.armLz = 0.48 + wave * 0.16; T.armRz = -0.48 + wave * 0.16;
      T.legLx = mode === 'face' ? -0.1 : (jump > 0.5 ? -0.42 : 0.1);
      T.legRx = mode === 'face' ? 0.1 : (jump > 0.5 ? 0.42 : -0.1);
      T.legLz = -0.12; T.legRz = 0.12;
      T.headX = 0.12; T.headZ = 0.08 + wave * 0.04; T.headY = wave * 0.12;
      T.rigRotZ = wave * 0.05;
      rate = 14;
    }

    c.legLx = approach(c.legLx, T.legLx, dt, rate);
    c.legRx = approach(c.legRx, T.legRx, dt, rate);
    c.legLz = approach(c.legLz, T.legLz, dt, rate);
    c.legRz = approach(c.legRz, T.legRz, dt, rate);
    c.armLx = approach(c.armLx, T.armLx, dt, rate);
    c.armRx = approach(c.armRx, T.armRx, dt, rate);
    c.armLz = approach(c.armLz, T.armLz, dt, rate);
    c.armRz = approach(c.armRz, T.armRz, dt, rate);
    c.bodyY = approach(c.bodyY, T.bodyY, dt, rate);
    c.rigRotX = approach(c.rigRotX, T.rigRotX, dt, 18);
    c.rigRotZ = approach(c.rigRotZ, T.rigRotZ, dt, 18);
    c.headX = approach(c.headX, T.headX, dt, 16);
    c.headY = approach(c.headY, T.headY, dt, 16);
    c.headZ = approach(c.headZ, T.headZ, dt, 16);

    this.legL.rotation.x = c.legLx;
    this.legR.rotation.x = c.legRx;
    this.legL.rotation.z = c.legLz;
    this.legR.rotation.z = c.legRz;
    this.armL.rotation.x = c.armLx;
    this.armR.rotation.x = c.armRx;
    this.armL.rotation.z = c.armLz;
    this.armR.rotation.z = c.armRz;
    this.body.position.y = c.bodyY;
    this.body.rotation.x = c.rigRotX * 0.35;
    this.head.rotation.x = c.headX;
    this.head.rotation.y = c.headY;
    this.head.rotation.z = c.headZ;

    // whole-body tilt, bounce and spin
    this.rig.position.y = rigY - 0.02;
    this.rig.rotation.x = c.rigRotX;
    this.rig.rotation.z = c.rigRotZ;
    this.rig.rotation.y = appearSpin(rigSpinY, mode);

    // squash & stretch
    this.squash = approach(this.squash, squashTarget, dt, 12);
    const sy = this.squash;
    const sxz = 1 / Math.sqrt(Math.max(0.6, sy));
    this.rig.scale.set(sxz, sy, sxz);

    // ear twitch
    const baseEar = 0.42;
    const earL = this.ears[0], earR = this.ears[1];
    let earSwing = 0;
    if (mode === 'run') earSwing = Math.sin(this.phase * 2 + 0.6) * 0.08;
    if (mode === 'air') earSwing = (vy > 0 ? -0.18 : 0.12);
    if (mode === 'spin') earSwing = 0.1;
    earL.rotation.z = baseEar + earSwing * 0.6 + tw;
    earR.rotation.z = -baseEar - earSwing * 0.6 - tw * 0.8;
    earL.rotation.x = -0.12 - earSwing * 0.5;
    earR.rotation.x = -0.12 - earSwing * 0.5;

    // brow expression
    const mad = mode === 'spin' ? 1.6 : (mode === 'run' ? 1.25 : 1);
    this.browL.rotation.z = -0.22 * mad;
    this.browR.rotation.z = 0.22 * mad;
    this.browL.position.y = 0.435 + (mode === 'victory' ? 0.03 : 0);
    this.browR.position.y = 0.435 + (mode === 'victory' ? 0.03 : 0);
  }
}

// During a spin the rig turns two full revolutions; when idle it returns to 0.
function appearSpin(angle, mode) {
  if (mode === 'spin') return angle;
  // wrap back without visibly unwinding after the spin ends
  if (Math.abs(angle) < 0.001) return 0;
  return 0;
}
