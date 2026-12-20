// Level layout for Wild Run: Island Escape.
// The course is a chain of island plateaus, rope bridges and jumpable river gaps
// running along +Z. All gameplay coordinates live here so visuals and physics agree.

export const START = { x: 0, y: 0, z: -3 };
export const FINISH_Z = 260.5;

export const SURFACES = [
  { x0: -5.4, x1: 5.4, z0: -10, z1: 24, y: 0, kind: 'ground', theme: 'jungle' },
  { x0: -5.2, x1: 5.2, z0: 28.4, z1: 48, y: 0, kind: 'ground', theme: 'ruins' },
  { x0: -2.25, x1: 2.25, z0: 48, z1: 60, y: 0, kind: 'bridge' },
  { x0: -5.4, x1: 5.4, z0: 60, z1: 84, y: 0, kind: 'ground', theme: 'ruins' },
  { x0: -5.0, x1: 5.0, z0: 88.8, z1: 108, y: 0, kind: 'ground', theme: 'temple' },
  { x0: -5.4, x1: 5.4, z0: 112.5, z1: 132, y: 0, kind: 'ground', theme: 'temple' },
  { x0: -2.3, x1: 2.3, z0: 132, z1: 144, y: 0, kind: 'bridge' },
  { x0: -5.4, x1: 5.4, z0: 144, z1: 166, y: 0, kind: 'ground', theme: 'temple' },
  { x0: -5.0, x1: 5.0, z0: 170.6, z1: 188, y: 0, kind: 'ground', theme: 'ridge' },
  { x0: -5.4, x1: 5.4, z0: 192.5, z1: 212, y: 0, kind: 'ground', theme: 'ridge' },
  { x0: -5.0, x1: 5.0, z0: 216.5, z1: 232, y: 0, kind: 'ground', theme: 'ridge' },
  { x0: -2.35, x1: 2.35, z0: 232, z1: 243, y: 0, kind: 'bridge' },
  { x0: -5.6, x1: 5.6, z0: 243, z1: 268, y: 0, kind: 'ground', theme: 'finish' },
];

export const GAPS = [];
for (let i = 0; i < SURFACES.length - 1; i++) {
  const a = SURFACES[i];
  const b = SURFACES[i + 1];
  if (b.z0 - a.z1 > 0.1) GAPS.push({ z0: a.z1, z1: b.z0 });
}

export const CHECKPOINTS = [
  { z: 66, x: -4.25, spawnZ: 63.6 },
  { z: 120, x: 4.25, spawnZ: 117.6 },
  { z: 150, x: -4.25, spawnZ: 147.6 },
  { z: 176, x: 4.1, spawnZ: 173.6 },
  { z: 221, x: -4.4, spawnZ: 218.6 },
];

export const ZONES = [
  { start: -3, end: 88, name: 'JUNGLE RUINS', tag: 'SECTOR 1 OF 3', blurb: 'Where the wild things run' },
  { start: 88, end: 168, name: 'TEMPLE FALLS', tag: 'SECTOR 2 OF 3', blurb: 'Mind the river and the ruins' },
  { start: 168, end: FINISH_Z, name: 'SUNSET RIDGE', tag: 'SECTOR 3 OF 3', blurb: 'One last dash into the golden hour' },
];

// ---------------------------------------------------------------- crates
export const CRATES = [];
function crate(x, z, type = 'wood', level = 0) {
  CRATES.push({ x, z, type, level });
}
function row(z, xs, type = 'wood') {
  for (const x of xs) crate(x, z, type);
}
function stack(x, z, levels = 2, type = 'wood') {
  for (let l = 0; l < levels; l++) crate(x, z, type, l);
}

// Sector 1 — Jungle Ruins
row(6, [-1.2, 0, 1.2]);
crate(-3.5, 11);
crate(3.2, 13, 'bounce');
crate(-1.2, 16);
stack(0, 16, 2);
crate(1.2, 16);
crate(-3.7, 19.5);
crate(1.6, 19.5, 'tnt');
crate(-3.5, 39);
row(42, [-1.2, 0, 1.2]);
crate(0, 44, 'mask');
crate(-3.6, 45.8);
crate(3.6, 45.8);
crate(0, 52, 'tnt');
stack(-1.25, 56, 2);
stack(1.25, 56, 2);
row(79.2, [-2.34, -1.17, 0, 1.17, 2.34]);
crate(3.8, 81.4, 'bounce');
crate(-3.9, 81.4, 'iron');
crate(-2.7, 81.4, 'tnt'); // partner fuse for the iron crate

// Sector 2 — Temple Falls
row(93, [-1.17, 0, 1.17]);
crate(3.5, 98);
row(103.3, [-1.17, 0, 1.17]);
crate(0, 105.6, 'tnt');
crate(3.8, 106.8);
stack(-1.25, 116.5, 2);
stack(1.25, 116.5, 2);
crate(3.7, 124.5);
crate(-3.6, 128, 'bounce');
crate(0, 136, 'tnt');
stack(-1.3, 140, 2);
stack(1.3, 140, 2);
row(155, [-1.17, 0, 1.17]);
crate(-3.3, 158, 'tnt');
crate(3.0, 157, 'mask');
crate(3.6, 153.5, 'iron');
crate(2.35, 153.5, 'tnt'); // partner fuse for the iron crate

// Sector 3 — Sunset Ridge
row(182.5, [-1.75, -0.58, 0.58, 1.75]);
crate(3.5, 184.5, 'bounce');
crate(-3.7, 183.4, 'iron');
crate(-2.725, 183.4, 'tnt'); // partner fuse for the iron crate
stack(-1.25, 201, 2);
stack(0, 201, 2);
stack(1.25, 201, 2);
crate(3.35, 203, 'tnt');
row(224.8, [-1.17, 0, 1.17]);
crate(-3.4, 225.6, 'bounce');
crate(3.6, 227.2, 'iron');
crate(2.4, 227.2, 'tnt'); // partner fuse for the iron crate
row(236.5, [-1.17, 0, 1.17]);
stack(-3.65, 247.5, 2);
stack(3.65, 247.5, 2);
row(254, [-1.17, 0, 1.17]);

// ---------------------------------------------------------------- enemies
export const ENEMIES = [
  { type: 'crab', x: 0, z: 36, min: -2.8, max: 2.8, speed: 2.2, dir: 1 },
  { type: 'boar', x: 0, z: 72, min: 69, max: 76.5, speed: 2.2, dir: 1 },
  { type: 'crab', x: 0, z: 101, min: -3.3, max: 3.3, speed: 2.8, dir: -1 },
  { type: 'boar', x: 0, z: 125.5, min: 123, max: 130, speed: 2.0, dir: 1 },
  { type: 'crab', x: 0, z: 158.5, min: -2.5, max: 2.5, speed: 3.0, dir: 1 },
  { type: 'boar', x: -0.9, z: 163.6, min: 161.2, max: 164.8, speed: 2.2, dir: -1 },
  { type: 'crab', x: 0, z: 197, min: -3.8, max: 3.8, speed: 2.8, dir: 1 },
  { type: 'crab', x: 1, z: 207.5, min: -2.5, max: 3.8, speed: 3.1, dir: -1 },
  { type: 'boar', x: 0, z: 228.6, min: 226.6, max: 230.4, speed: 2.4, dir: 1 },
];

// ---------------------------------------------------------------- mangoes
export const MANGOES = [];
function line(x0, z0, x1, z1, n, y = 1.08) {
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    MANGOES.push({ x: x0 + (x1 - x0) * t, y, z: z0 + (z1 - z0) * t });
  }
}
function arc(x, z0, z1, n, peak = 1.65, baseY = 1.08) {
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    MANGOES.push({ x, y: baseY + Math.sin(Math.PI * t) * peak, z: z0 + (z1 - z0) * t });
  }
}

// Sector 1
line(0, 0.6, 0, 4.4, 4);
line(-3.3, 7.2, -3.3, 10.2, 3);
line(3.4, 8.2, 3.4, 11.2, 3);
arc(0, 21.5, 30.4, 8, 1.72);
line(3.3, 30.8, 3.3, 34.2, 3);
line(-3.6, 31.2, -3.6, 35.4, 4);
line(0, 38.4, 0, 40.2, 2);
line(-1.75, 49.2, -1.75, 51.8, 3);
line(1.75, 49.2, 1.75, 51.8, 3);
line(0, 57.6, 0, 59.2, 2);
line(0, 61.0, 0, 64.4, 4);
line(-3.5, 68.2, -3.5, 71.4, 3);
line(3.5, 68.2, 3.5, 71.4, 3);
line(0, 74.0, 0, 77.0, 3);
arc(0, 83.2, 85.2, 2, 0.3);
arc(0, 87.6, 90.1, 2, 0.35);
// Sector 2
line(-2.8, 90.3, -2.8, 92.6, 3);
line(3.4, 90.2, 3.4, 94.4, 4);
arc(0, 107.2, 113.4, 6, 1.68);
line(0, 121.3, 0, 124.1, 3);
line(-1.75, 133.2, -1.75, 137.2, 3);
line(1.75, 133.2, 1.75, 137.2, 3);
line(0, 142.2, 0, 143.2, 1);
line(0, 145.2, 0, 147.0, 2);
line(-3.6, 150.5, -3.6, 154.0, 3);
line(-2.6, 160.6, -2.6, 162.6, 2);
arc(0, 165.2, 171.4, 6, 1.68);
// Sector 3
line(0, 172.0, 0, 174.2, 2);
line(3.4, 177.8, 3.4, 180.8, 3);
line(0, 185.8, 0, 187.2, 1);
arc(0, 187.1, 193.5, 6, 1.68);
line(-4.0, 194.6, -4.0, 198.4, 4);
line(3.2, 196.4, 3.2, 199.4, 3);
line(0, 204.8, 0, 206.6, 2);
arc(0, 211.1, 217.6, 6, 1.68);
line(0, 218.0, 0, 220.2, 2);
line(-4.4, 222.4, -4.4, 225.0, 3);
line(-1.75, 233.2, -1.75, 235.2, 2);
line(1.75, 233.2, 1.75, 235.2, 2);
line(0, 238.2, 0, 242.2, 4);
line(0, 244.0, 0, 247.0, 3);
line(0, 249.0, 0, 252.4, 4);
line(0, 256.6, 0, 259.8, 4);

// ---------------------------------------------------------------- gems & masks
export const GEMS = [
  { x: 3.2, y: 4.1, z: 13.0, name: 'EMERALD GEM', color: 0x35e6a4, css: '#3df0ad' },
  { x: 0, y: 2.82, z: 86.45, name: 'SAPPHIRE GEM', color: 0x48a9ff, css: '#5bb6ff' },
  { x: 3.5, y: 4.1, z: 184.5, name: 'RUBY GEM', color: 0xff506f, css: '#ff5d7c' },
];

export const MASK_PICKUPS = [
  { x: 3.9, z: 130.6, y: 1.25 },
  { x: -3.6, z: 178.5, y: 1.25 },
];

export const TOTAL_MANGOES = MANGOES.length;
export const TOTAL_CRATES = CRATES.length;
export const TOTAL_GEMS = GEMS.length;
