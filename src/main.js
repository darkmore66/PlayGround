// Wild Run: Island Escape — game integration, physics, camera and flow.
import * as THREE from 'three';
import '@fontsource/luckiest-guy/latin-400.css';
import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/latin-800.css';
import '@fontsource/nunito/latin-900.css';
import './styles.css';
import {
  START, FINISH_Z, SURFACES, CHECKPOINTS, ZONES, CRATES, ENEMIES, MANGOES, GEMS, MASK_PICKUPS,
  TOTAL_MANGOES, TOTAL_CRATES, TOTAL_GEMS,
} from './level.js';
import { buildWorld } from './world.js';
import { Hero } from './character.js';
import { Input } from './input.js';
import { AudioEngine } from './audio.js';
import {
  CRATE_HALF, CRATE_HEIGHT, createCrateKit, makeCrate, debrisColor, makeEnemy,
  createMangoField, makeGem, makeMaskPickup, Effects,
} from './entities.js';

// ---------------------------------------------------------------- tuning
const GRAVITY = 34;
const FALL_MULT = 1.15;
const MOVE_SPEED = 7.8;
const GROUND_ACCEL = 66;
const AIR_ACCEL = 40;
const JUMP_V = 13.2;
const BOUNCE_V = 14.8;
const BOUNCE_HELD_V = 18.4;
const PLAYER_R = 0.34;
const COYOTE = 0.11;
const JUMP_BUFFER = 0.13;
const SPIN_DUR = 0.42;
const SPIN_LOCK = 0.26;
const SPIN_RADIUS = 1.5;
const TNT_FUSE = 2.8;
const TNT_RADIUS = 3.05;
const LIVES_START = 3;
const BEST_KEY = 'wildrun_best_v1';
const TAU = Math.PI * 2;

const $ = (id) => document.getElementById(id);
const el = {
  canvas: $('game-canvas'), menu: $('menu'), hud: $('hud'), loading: $('loading'), fatal: $('fatal'),
  modalHowto: $('modal-howto'), modalPause: $('modal-pause'),
  overlayGameover: $('overlay-gameover'), overlayVictory: $('overlay-victory'),
  btnPlay: $('btn-play'), btnHowto: $('btn-howto'), btnHowtoX: $('btn-howto-x'), btnHowtoOk: $('btn-howto-ok'),
  btnPause: $('btn-pause'), btnPauseResume: $('btn-pause-resume'), btnPauseRestart: $('btn-pause-restart'), btnPauseTitle: $('btn-pause-title'),
  btnGameoverRetry: $('btn-gameover-retry'), btnGameoverTitle: $('btn-gameover-title'),
  btnVictoryAgain: $('btn-victory-again'), btnVictoryTitle: $('btn-victory-title'),
  btnSound: $('btn-sound'), btnMenuSound: $('btn-menu-sound'),
  hudLives: $('hud-lives'), hudMango: $('hud-mango'), hudMangoTotal: $('hud-mango-total'), hudMangoStat: $('hud-mango-stat'),
  hudScore: $('hud-score'), hudTime: $('hud-time'), hudZone: $('hud-zone'), hudPercent: $('hud-percent'),
  hudProgress: $('hud-progress'), hudProgressDot: $('hud-progress-dot'),
  hudMasks: $('hud-masks'), hudGems: $('hud-gems'),
  zoneBanner: $('zone-banner'), zoneTag: $('zone-banner-tag'), zoneName: $('zone-banner-name'), zoneBlurb: $('zone-banner-blurb'),
  toasts: $('toasts'), popups: $('popups'), fade: $('fade'), wipe: $('wipe'),
  bestText: $('best-text'), desktopHints: $('desktop-hints'),
  gameoverStats: $('gameover-stats'), victoryBadge: $('victory-badge'), victoryRank: $('victory-rank'),
  victoryTitle: $('victory-title'), victorySub: $('victory-sub'), victoryStats: $('victory-stats'), confetti: $('confetti'),
};
const maskSlots = Array.from(document.querySelectorAll('#hud-masks .mask-slot'));
const gemSlots = Array.from(document.querySelectorAll('#hud-gems .gem-slot'));
const soundBtns = Array.from(document.querySelectorAll('.js-sound'));

let renderer, scene, camera, world, hero, audio, input, effects, kit, mangoField;

const _v = new THREE.Vector3();
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();
const _tmpLook = new THREE.Vector3();

const G = {
  state: 'loading',
  frame: 0,
  loadingHidden: false,
  envTime: 0,
  player: { x: START.x, y: 0, z: START.z, vx: 0, vy: 0, vz: 0, grounded: true, coyote: 0, jumpBuf: 0, facingY: 0 },
  run: null,
  crates: [], enemies: [], gems: [], maskPickups: [], mangoStates: [],
  spinTimer: 0, spinCooldown: 0, spinId: 0, invuln: 0,
  dyingTimer: 0, deadCause: 'hit', deathProgress: 0, fadeDelay: 0, fadeOffTimer: -1,
  cameraShake: 0, zoneBannerTimer: 0, victoryTime: 0,
  combo: 0, comboTimer: 0, comboTier: 0,
  best: null, heroFace: 0, howtoOpen: false, rank: null, newBest: false,
  camPos: new THREE.Vector3(), camLook: new THREE.Vector3(),
};
let lastTime = 0;
let accumulator = 0;
const FIXED = 1 / 60;
const WATER_Y = -2.3;

// ---------------------------------------------------------------- small utils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function moveToward(cur, target, maxDelta) {
  const d = target - cur;
  if (Math.abs(d) <= maxDelta) return target;
  return cur + Math.sign(d) * maxDelta;
}
function angleDelta(from, to) {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}
function fmtTime(t) {
  const s = Math.max(0, Math.floor(t || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function formatNum(n) { return Number(n || 0).toLocaleString('en-US'); }

function makeRun() {
  return {
    lives: LIVES_START, masks: 0, mangoes: 0, gems: [false, false, false], gemsCount: 0,
    score: 0, time: 0, bonus: 0, cratesBroken: 0, enemiesDefeated: 0, nextLifeAt: 100,
    checkpoint: { x: START.x, z: START.z }, checkpointIdx: -1, zone: 0, bestCombo: 0,
  };
}

// ---------------------------------------------------------------- UI helpers
function pulseClass(node, cls, ms) {
  if (!node) return;
  node.classList.remove(cls);
  void node.offsetWidth;
  node.classList.add(cls);
  const key = '_pulse_' + cls;
  clearTimeout(node[key]);
  node[key] = setTimeout(() => node.classList.remove(cls), ms);
}

function showPopup(text, pos, cls = '') {
  if (!el.popups) return;
  _v.set(pos.x, pos.y, pos.z).project(camera);
  if (_v.z > 1 || _v.z < -1) return;
  const x = (_v.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-_v.y * 0.5 + 0.5) * window.innerHeight;
  if (x < -80 || x > window.innerWidth + 80 || y < -40 || y > window.innerHeight + 40) return;
  const node = document.createElement('div');
  node.className = 'popup' + (cls ? ' ' + cls : '');
  node.style.left = `${x.toFixed(1)}px`;
  node.style.top = `${y.toFixed(1)}px`;
  node.textContent = text;
  el.popups.appendChild(node);
  while (el.popups.children.length > 24) el.popups.firstElementChild.remove();
  setTimeout(() => node.remove(), 1150);
}

function showToast(iconId, title, sub, accent = '#ffb22e') {
  while (el.toasts.children.length >= 3) el.toasts.firstElementChild.remove();
  const node = document.createElement('div');
  node.className = 'toast';
  node.style.setProperty('--accent', accent);
  node.innerHTML = `<span class="toast-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${iconId}"/></svg></span><div class="toast-copy"><b></b><span></span></div>`;
  node.querySelector('.toast-copy b').textContent = title;
  node.querySelector('.toast-copy span').textContent = sub;
  el.toasts.appendChild(node);
  setTimeout(() => {
    node.classList.add('out');
    setTimeout(() => node.remove(), 340);
  }, 3300);
}

function clearToasts() {
  if (!el.toasts) return;
  while (el.toasts.firstElementChild) el.toasts.firstElementChild.remove();
}

function updateHudMasks(bumpIdx = -1) {
  maskSlots.forEach((slot, i) => {
    slot.classList.toggle('is-on', i < G.run.masks);
    if (i === bumpIdx) pulseClass(slot, 'bump', 480);
  });
}

function updateHudGems(bumpIdx = -1) {
  gemSlots.forEach((slot, i) => {
    slot.classList.toggle('is-on', !!G.run.gems[i]);
    if (i === bumpIdx) pulseClass(slot, 'bump', 580);
  });
}

function updateHudCore() {
  const run = G.run;
  const lifeText = String(run.lives);
  if (el.hudLives.textContent !== lifeText) el.hudLives.textContent = lifeText;
  const mangoText = String(run.mangoes);
  if (el.hudMango.textContent !== mangoText) el.hudMango.textContent = mangoText;
  const scoreText = `${formatNum(run.score)} PTS`;
  if (el.hudScore.textContent !== scoreText) el.hudScore.textContent = scoreText;
  const timeText = fmtTime(run.time);
  if (el.hudTime.textContent !== timeText) el.hudTime.textContent = timeText;
  const pct = clamp((G.player.z - START.z) / (FINISH_Z - START.z), 0, 1);
  const pw = (pct * 100).toFixed(1) + '%';
  if (el.hudProgress.style.width !== pw) {
    el.hudProgress.style.width = pw;
    el.hudProgressDot.style.left = pw;
    el.hudPercent.textContent = Math.round(pct * 100) + '%';
  }
}

function updateHudAll() {
  updateHudCore();
  updateHudMasks();
  updateHudGems();
  el.hudMangoTotal.textContent = String(TOTAL_MANGOES);
}

function readBest() {
  try {
    const raw = localStorage.getItem(BEST_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (v && typeof v.score === 'number') return v;
  } catch { /* storage may be unavailable */ }
  return null;
}

function updateBestUI() {
  if (!el.bestText) return;
  if (!G.best) {
    el.bestText.textContent = 'No runs yet — be the first legend!';
    return;
  }
  const b = G.best;
  el.bestText.textContent = `${b.label || 'ISLAND RUN'} · ${formatNum(b.score)} pts · ${fmtTime(b.time || 0)}`;
}

function saveBest(label) {
  const run = G.run;
  const entry = {
    score: run.score, time: run.time, label, mangoes: run.mangoes, gems: run.gemsCount,
  };
  if (!G.best || entry.score > (G.best.score || 0)) {
    G.best = entry;
    try { localStorage.setItem(BEST_KEY, JSON.stringify(entry)); } catch { /* ignore */ }
  }
  updateBestUI();
}

function buildStatTile(cap, value, small = '', accent = false) {
  return `<div class="stat-tile${accent ? ' accent' : ''}"><span class="t-cap">${cap}</span><b>${value}</b>${small ? `<small>${small}</small>` : ''}</div>`;
}

// ---------------------------------------------------------------- world & entities
function buildEntities() {
  kit = createCrateKit(world.textures);

  G.crates = CRATES.map((def, i) => {
    const made = makeCrate(def.type, kit);
    const baseBy = (def.level || 0) * CRATE_HEIGHT;
    made.group.position.set(def.x, baseBy, def.z);
    scene.add(made.group);
    return {
      def, type: def.type, index: i, x: def.x, z: def.z, baseBy, by: baseBy, vy: 0, alive: true,
      group: made.group, body: made.body, mats: made.mats, state: 'idle',
      fuse: 0, fuseSfx: 0, spring: 0, lastSpin: -1,
    };
  });

  G.enemies = ENEMIES.map((def, i) => {
    const built = makeEnemy(def.type);
    const dir = def.dir || 1;
    const rot = def.type === 'crab' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
    built.group.position.set(def.x, 0, def.z);
    built.group.rotation.y = rot;
    scene.add(built.group);
    return {
      def, kind: def.type, index: i, x: def.x, z: def.z, dir, face: rot, alive: true,
      group: built.group, parts: built.parts, anim: i * 1.37,
    };
  });

  mangoField = createMangoField(scene, MANGOES.length);
  G.mangoStates = MANGOES.map((m, i) => ({ ...m, active: true, phase: (i * 0.618) % TAU }));

  G.gems = GEMS.map((def, i) => {
    const made = makeGem(def.color, world.textures);
    made.group.position.set(def.x, def.y, def.z);
    scene.add(made.group);
    return { def, index: i, group: made.group, mesh: made.mesh, glow: made.glow, phase: i * 1.7, taken: false };
  });

  G.maskPickups = MASK_PICKUPS.map((def, i) => {
    const made = makeMaskPickup(world.textures);
    made.group.position.set(def.x, def.y, def.z);
    scene.add(made.group);
    return { def, index: i, group: made.group, glow: made.glow, phase: i * 2.1, taken: false };
  });

  effects = new Effects(scene, world.textures);
}

function setTntGlow(c, intensity) {
  if (c.type !== 'tnt') return;
  for (const m of c.mats) m.emissiveIntensity = intensity;
}

function resetLevelWorld() {
  for (const c of G.crates) {
    c.alive = true; c.state = 'idle'; c.fuse = 0; c.fuseSfx = 0; c.vy = 0; c.by = c.baseBy;
    c.spring = 0; c.lastSpin = -1;
    c.group.visible = true;
    c.group.position.set(c.x, c.by, c.z);
    c.group.scale.set(1, 1, 1);
    setTntGlow(c, 0);
  }
  for (const e of G.enemies) {
    e.alive = true; e.x = e.def.x; e.z = e.def.z; e.dir = e.def.dir || 1;
    e.face = e.kind === 'crab' ? (e.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (e.dir > 0 ? 0 : Math.PI);
    e.group.visible = true;
    e.group.position.set(e.x, 0, e.z);
    e.group.rotation.set(0, e.face, 0);
    e.group.scale.set(1, 1, 1);
  }
  for (const m of G.mangoStates) m.active = true;
  for (const g of G.gems) {
    g.taken = false;
    g.group.visible = true;
    g.group.position.set(g.def.x, g.def.y, g.def.z);
    g.group.rotation.set(0, 0, 0);
    g.group.scale.set(1, 1, 1);
  }
  for (const m of G.maskPickups) {
    m.taken = false;
    m.group.visible = true;
    m.group.position.set(m.def.x, m.def.y, m.def.z);
    m.group.rotation.set(0, 0, 0);
  }
  for (let i = 0; i < CHECKPOINTS.length; i++) world.setCheckpointActive(i, false);
}

function updateAmbient(dt) {
  const t = G.envTime;
  mangoField.update(t, G.mangoStates);
  for (const g of G.gems) {
    if (g.taken) continue;
    g.group.position.y = g.def.y + Math.sin(t * 2.1 + g.phase) * 0.16;
    g.group.rotation.y = t * 1.7 + g.phase;
    g.mesh.rotation.y = t * 0.9;
  }
  for (const m of G.maskPickups) {
    if (m.taken) continue;
    m.group.position.y = m.def.y + Math.sin(t * 2.2 + m.phase) * 0.14;
    m.group.rotation.y = Math.sin(t * 1.3 + m.phase) * 0.55;
  }
}

// ---------------------------------------------------------------- audio + sound UI
function syncSoundUI() {
  for (const btn of soundBtns) {
    btn.classList.toggle('muted', audio.muted);
    btn.setAttribute('aria-label', audio.muted ? 'Unmute sound' : 'Mute sound');
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${audio.muted ? 'i-mute' : 'i-sound'}"/></svg>`;
  }
}

function toggleSound() {
  audio.unlock();
  audio.setMuted(!audio.muted);
  syncSoundUI();
  if (!audio.muted) audio.uiClick();
}

function handleGesture() {
  audio.unlock();
  if (audio.ctx && !audio.musicWanted && (G.state === 'menu' || G.state === 'playing' || G.state === 'paused')) {
    audio.startMusic();
  }
}

function bindButton(node, fn, playClick = true) {
  if (!node) return;
  node.addEventListener('click', (e) => {
    e.preventDefault();
    audio.unlock();
    if (playClick) audio.uiClick();
    fn();
    const active = document.activeElement;
    if (active && active !== document.body && typeof active.blur === 'function') active.blur();
  });
}

// ---------------------------------------------------------------- physics helpers
function groundHeightAt(x, z) {
  for (let i = 0; i < SURFACES.length; i++) {
    const s = SURFACES[i];
    if (x >= s.x0 - 0.14 && x <= s.x1 + 0.14 && z >= s.z0 - 0.13 && z <= s.z1 + 0.13) return s.y;
  }
  return null;
}

// Highest surface the player could stand on, considering only tops at or below refY.
function findPlayerSupport(x, z, refY) {
  let best = null;
  const g = groundHeightAt(x, z);
  if (g !== null) best = { y: g, crate: null };
  for (const c of G.crates) {
    if (!c.alive) continue;
    if (Math.abs(x - c.x) <= CRATE_HALF + 0.2 && Math.abs(z - c.z) <= CRATE_HALF + 0.2) {
      const top = c.by + CRATE_HEIGHT;
      if (top <= refY + 0.17 && (best === null || top > best.y)) best = { y: top, crate: c };
    }
  }
  return best;
}

function resolveCrateCollisions() {
  const p = G.player;
  for (const c of G.crates) {
    if (!c.alive) continue;
    const top = c.by + CRATE_HEIGHT;
    const bottom = c.by;
    if (p.y >= top - 0.16) continue;
    if (p.y + 1.55 <= bottom + 0.02) continue;
    const dx = p.x - c.x, dz = p.z - c.z;
    const lim = CRATE_HALF + PLAYER_R;
    if (Math.abs(dx) < lim && Math.abs(dz) < lim) {
      const ox = lim - Math.abs(dx), oz = lim - Math.abs(dz);
      if (ox < oz) {
        p.x += (dx >= 0 ? 1 : -1) * ox;
        if (p.vx * Math.sign(dx) < 0) p.vx = 0;
      } else {
        p.z += (dz >= 0 ? 1 : -1) * oz;
        if (p.vz * Math.sign(dz) < 0) p.vz = 0;
      }
    }
  }
}

function crateSupport(c) {
  let best = null;
  const g = groundHeightAt(c.x, c.z);
  if (g !== null) best = g;
  for (const o of G.crates) {
    if (o === c || !o.alive) continue;
    if (Math.abs(c.x - o.x) <= CRATE_HALF * 1.25 && Math.abs(c.z - o.z) <= CRATE_HALF * 1.25) {
      const top = o.by + CRATE_HEIGHT;
      if (top <= c.by + 0.08 && (best === null || top > best)) best = top;
    }
  }
  return best;
}

function handleLanding(support, fallSpeed) {
  const p = G.player;
  if (support.crate) {
    const c = support.crate;
    if (c.type === 'bounce') {
      const held = input.jumpHeld;
      p.vy = held ? BOUNCE_HELD_V : BOUNCE_V;
      p.grounded = false; p.coyote = 0; p.jumpBuf = 0;
      c.spring = 1;
      audio.bounce();
      effects.ring({ x: c.x, y: c.by + CRATE_HEIGHT + 0.04, z: c.z }, 0x86ffd4, { r0: 0.4, r1: 2.2, life: 0.38 });
      effects.sparkle({ x: c.x, y: c.by + CRATE_HEIGHT + 0.15, z: c.z }, 0x8dffe0, 6, 2.2, 0.35);
      if (held) showPopup('SUPER BOUNCE!', { x: c.x, y: c.by + CRATE_HEIGHT + 0.8, z: c.z }, 'big');
      return;
    }
    if (c.type === 'tnt') igniteTnt(c);
  }
  if (fallSpeed > 5.5) {
    const k = Math.min(1, fallSpeed / 22);
    audio.land(k);
    hero.land(0.5 + k * 0.6);
  }
}

// ---------------------------------------------------------------- scoring, crates & TNT
function addScore(points, popup = null) {
  G.run.score += points;
  if (popup) showPopup(popup.label || `+${points}`, popup, popup.cls || '');
  updateHudCore();
}

function grantMask(x, y, z) {
  if (G.run.masks < 3) {
    G.run.masks++;
    updateHudMasks(G.run.masks - 1);
    audio.mask();
    showPopup('MASK +1', { x, y: y + 0.55, z }, 'mask');
    return true;
  }
  G.run.score += 250;
  audio.mask();
  showPopup('+250', { x, y: y + 0.5, z }, 'mask');
  return false;
}

function smashCrate(c, cause = 'spin') {
  if (!c.alive) return;
  if (c.type === 'tnt') { igniteTnt(c); return; }
  c.alive = false;
  c.state = 'dead';
  c.group.visible = false;
  c.vy = 0;
  G.run.cratesBroken++;
  const pts = c.type === 'iron' ? 150 : c.type === 'bounce' ? 60 : 50;
  addScore(pts, { x: c.x, y: c.by + CRATE_HEIGHT + 0.2, z: c.z, label: `+${pts}` });
  if (c.type === 'iron') {
    audio.crate();
    audio.iron();
  } else {
    audio.crate();
  }
  effects.smash({ x: c.x, y: c.by + CRATE_HALF, z: c.z }, debrisColor(c.type));
  if (c.type === 'iron') effects.ironClang({ x: c.x, y: c.by + CRATE_HALF, z: c.z });
  if (c.type === 'mask') {
    effects.sparkle({ x: c.x, y: c.by + CRATE_HEIGHT + 0.15, z: c.z }, 0xffd66a, 10, 2.6, 0.5);
    grantMask(c.x, c.by + CRATE_HEIGHT, c.z);
  }
}

function igniteTnt(c, fuse = TNT_FUSE) {
  if (!c.alive || c.type !== 'tnt') return;
  if (c.state === 'burning') {
    c.fuse = Math.min(c.fuse, fuse);
    return;
  }
  if (c.state !== 'idle') return;
  c.state = 'burning';
  c.fuse = fuse;
  c.fuseSfx = 0.04;
  audio.fuse();
  effects.fuseSpark({ x: c.x + 0.06, y: c.by + CRATE_HEIGHT + 0.12, z: c.z });
  if (fuse > 1.5) showToast('i-star', 'TNT LIT!', 'Run — it blows in 3 seconds!', '#ff8a5a');
}

function explodeTnt(c) {
  if (!c.alive) return;
  c.alive = false;
  c.state = 'dead';
  c.group.visible = false;
  c.vy = 0;
  G.run.cratesBroken++;
  addScore(100, { x: c.x, y: c.by + CRATE_HEIGHT + 0.5, z: c.z, label: '+100', cls: 'tnt' });
  const cx = c.x, cy = c.by + CRATE_HALF, cz = c.z;
  audio.explosion();
  effects.explosion({ x: cx, y: cy, z: cz });
  G.cameraShake = Math.max(G.cameraShake, 0.7);

  const R = TNT_RADIUS;
  for (const o of G.crates) {
    if (o === c || !o.alive) continue;
    const qx = clamp(cx, o.x - CRATE_HALF, o.x + CRATE_HALF);
    const qy = clamp(cy, o.by, o.by + CRATE_HEIGHT);
    const qz = clamp(cz, o.z - CRATE_HALF, o.z + CRATE_HALF);
    const dx = qx - cx, dy = qy - cy, dz = qz - cz;
    if (dx * dx + dy * dy + dz * dz > R * R) continue;
    if (o.type === 'tnt') igniteTnt(o, 0.6);
    else smashCrate(o, 'blast');
  }
  for (const e of G.enemies) {
    if (!e.alive) continue;
    const dx = e.x - cx, dz = e.z - cz;
    if (dx * dx + dz * dz <= (R + 0.35) * (R + 0.35)) defeatEnemy(e, 'blast');
  }
  if (G.state === 'playing') {
    const p = G.player;
    const pd = Math.hypot(p.x - cx, p.z - cz);
    const dy = (p.y + 0.8) - cy;
    if (pd < 2.55 && Math.abs(dy) < 2.4) damagePlayer(cx, cz);
  }
}

function updateCrates(dt) {
  for (const c of G.crates) {
    if (!c.alive) continue;

    if (c.type === 'tnt' && c.state === 'burning') {
      c.fuse -= dt;
      c.fuseSfx -= dt;
      const elapsed = TNT_FUSE - c.fuse;
      const blink = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(elapsed * 24));
      setTntGlow(c, blink * 1.5);
      if (c.fuseSfx <= 0) {
        c.fuseSfx = 0.27;
        audio.fuse();
        effects.fuseSpark({ x: c.x + 0.08, y: c.by + CRATE_HEIGHT + 0.12, z: c.z });
      }
      if (c.fuse <= 0) { explodeTnt(c); continue; }
    }

    const support = crateSupport(c);
    if (support !== null && c.by <= support + 0.002 && c.vy <= 0) {
      c.by = support;
      c.vy = 0;
    } else {
      c.vy -= GRAVITY * 0.85 * dt;
      c.by += c.vy * dt;
      if (support !== null && c.by <= support) { c.by = support; c.vy = 0; }
      if (c.by < -2.5) {
        c.alive = false; c.state = 'dead'; c.group.visible = false;
        continue;
      }
    }

    if (c.spring > 0) c.spring = Math.max(0, c.spring - dt * 4.6);
    let sx = 1, sy = 1, sz = 1;
    if (c.type === 'bounce' && c.spring > 0) {
      sx = 1 + 0.17 * c.spring; sy = 1 - 0.32 * c.spring; sz = sx;
    }
    if (c.type === 'tnt' && c.state === 'burning') {
      const pulse = 1 + Math.sin((TNT_FUSE - c.fuse) * 28) * 0.035;
      sx *= pulse; sy *= pulse; sz *= pulse;
    }
    c.group.scale.set(sx, sy, sz);
    c.group.position.set(c.x, c.by, c.z);
  }
}

// ---------------------------------------------------------------- spin attack
function spinHits() {
  const p = G.player;
  const px = p.x, pz = p.z;
  const pyBottom = p.y - 0.35;
  const pyTop = p.y + 2.05;

  for (const c of G.crates) {
    if (!c.alive || c.lastSpin === G.spinId) continue;
    const ox = Math.max(Math.abs(px - c.x) - CRATE_HALF, 0);
    const oz = Math.max(Math.abs(pz - c.z) - CRATE_HALF, 0);
    if (Math.hypot(ox, oz) > SPIN_RADIUS) continue;
    const top = c.by + CRATE_HEIGHT;
    if (top < pyBottom || c.by > pyTop) continue;
    c.lastSpin = G.spinId;
    if (c.type === 'iron') {
      audio.iron();
      effects.ironClang({ x: c.x, y: c.by + CRATE_HALF, z: c.z });
      G.cameraShake = Math.max(G.cameraShake, 0.16);
      showPopup('CLANG!', { x: c.x, y: c.by + CRATE_HEIGHT + 0.25, z: c.z }, 'iron');
    } else if (c.type === 'tnt') {
      igniteTnt(c);
    } else {
      smashCrate(c, 'spin');
    }
  }

  for (const e of G.enemies) {
    if (!e.alive) continue;
    const dx = e.x - px, dz = e.z - pz;
    if (Math.hypot(dx, dz) <= SPIN_RADIUS + 0.22 && e.group.position.y + 1.45 >= pyBottom && e.group.position.y <= pyTop) {
      defeatEnemy(e, 'spin');
    }
  }
}

function defeatEnemy(e, cause = 'spin') {
  if (!e.alive) return;
  e.alive = false;
  e.group.visible = false;
  G.run.enemiesDefeated++;
  const pts = e.kind === 'crab' ? 100 : 150;
  addScore(pts, { x: e.x, y: 1.45, z: e.z, label: `+${pts}`, cls: 'enemy' });
  audio.enemyPop();
  effects.poof({ x: e.x, y: 0.95, z: e.z }, e.kind === 'crab' ? 0xffc49a : 0xd8b28c);
  effects.sparkle({ x: e.x, y: 0.85, z: e.z }, e.kind === 'crab' ? 0xffa66a : 0xffd08a, 9, 2.8, 0.45);
}

// ---------------------------------------------------------------- pickups
function collectMangoes() {
  const p = G.player, run = G.run;
  const cy = p.y + 0.95;
  for (const m of G.mangoStates) {
    if (!m.active) continue;
    const dz = m.z - p.z;
    if (Math.abs(dz) > 0.95) continue;
    const dx = m.x - p.x;
    if (dx * dx + dz * dz > 0.82 * 0.82) continue;
    if (Math.abs(m.y - cy) > 1.25) continue;
    m.active = false;
    run.mangoes++;
    G.combo++;
    G.comboTimer = 1.25;
    if (G.combo > run.bestCombo) run.bestCombo = G.combo;
    const pts = 10 + Math.min(9, G.combo - 1) * 2;
    run.score += pts;
    audio.mango(Math.min(12, G.combo));
    effects.sparkle({ x: m.x, y: m.y, z: m.z }, 0xffd15a, 4, 1.8, 0.34);
    showPopup(G.combo >= 4 ? `+${pts} x${G.combo}` : `+${pts}`, { x: m.x, y: m.y + 0.45, z: m.z });
    pulseClass(el.hudMangoStat, 'pop', 300);

    const tier = Math.floor(G.combo / 10);
    if (tier > G.comboTier && G.combo >= 10) {
      G.comboTier = tier;
      const bonus = 50 * tier;
      run.score += bonus;
      showToast('i-mango', `MANGO FEVER x${G.combo}!`, `Streak bonus +${bonus} points`, '#ffb22e');
    }
    if (run.mangoes >= run.nextLifeAt) {
      run.nextLifeAt += 100;
      run.lives++;
      audio.oneUp();
      showPopup('1-UP!', { x: m.x, y: m.y + 0.9, z: m.z }, 'oneup');
      showToast('i-hero', '1-UP!', '100 mangoes — extra life earned', '#9cf3a8');
    }
  }
}

function collectGems() {
  const p = G.player, run = G.run;
  const cy = p.y + 0.95;
  for (const g of G.gems) {
    if (g.taken) continue;
    const dx = g.def.x - p.x, dz = g.def.z - p.z;
    if (dx * dx + dz * dz > 1.15 * 1.15) continue;
    if (Math.abs(g.def.y - cy) > 1.35) continue;
    g.taken = true;
    g.group.visible = false;
    run.gems[g.index] = true;
    run.gemsCount = run.gems.filter(Boolean).length;
    run.score += 500;
    audio.gem();
    effects.sparkle({ x: g.def.x, y: g.def.y, z: g.def.z }, g.def.color, 22, 4.2, 0.75);
    effects.ring({ x: g.def.x, y: g.def.y - 0.12, z: g.def.z }, g.def.color, { r0: 0.4, r1: 2.8, life: 0.5 });
    showPopup('+500', { x: g.def.x, y: g.def.y + 0.6, z: g.def.z }, 'gem');
    showToast('i-gem', `${g.def.name}!`, `+500 points · ${run.gemsCount} of ${TOTAL_GEMS} idol gems`, g.def.css);
    updateHudGems(g.index);
    if (run.gemsCount === TOTAL_GEMS) {
      run.score += 1000;
      showToast('i-trophy', 'IDOL COMPLETE!', 'All three gems recovered — +1,000 bonus', '#ffe08a');
      audio.oneUp();
    }
  }
}

function collectMaskPickups() {
  const p = G.player, run = G.run;
  const cy = p.y + 0.95;
  for (const m of G.maskPickups) {
    if (m.taken) continue;
    const dx = m.def.x - p.x, dz = m.def.z - p.z;
    if (dx * dx + dz * dz > 1.1 * 1.1) continue;
    if (Math.abs(m.def.y - cy) > 1.5) continue;
    m.taken = true;
    m.group.visible = false;
    if (run.masks < 3) {
      run.masks++;
      updateHudMasks(run.masks - 1);
      audio.mask();
      showToast('i-mask', 'TIKI MASK!', 'It will absorb the next hit', '#ffd45a');
      showPopup('MASK +1', { x: m.def.x, y: m.def.y + 0.75, z: m.def.z }, 'mask');
      effects.sparkle({ x: m.def.x, y: m.def.y, z: m.def.z }, 0xffd45a, 16, 3.2, 0.6);
    } else {
      run.score += 250;
      audio.mask();
      showPopup('+250', { x: m.def.x, y: m.def.y + 0.75, z: m.def.z }, 'mask');
      showToast('i-mask', 'MASK STASH FULL', 'Converted into +250 bonus points', '#ffd45a');
    }
  }
}

// ---------------------------------------------------------------- enemies
function updateEnemies(dt, live) {
  const p = G.player, t = G.envTime;
  for (const e of G.enemies) {
    if (!e.alive) continue;
    const def = e.def;
    const sp = def.speed || 2.2;
    if (e.kind === 'crab') {
      e.x += e.dir * sp * dt;
      if (e.x >= def.max) { e.x = def.max; e.dir = -1; }
      else if (e.x <= def.min) { e.x = def.min; e.dir = 1; }
      e.z = def.z;
      e.face = e.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else {
      e.z += e.dir * sp * dt;
      if (e.z >= def.max) { e.z = def.max; e.dir = -1; }
      else if (e.z <= def.min) { e.z = def.min; e.dir = 1; }
      e.x = def.x;
      e.face = e.dir > 0 ? 0 : Math.PI;
    }
    e.group.rotation.y += angleDelta(e.group.rotation.y, e.face) * (1 - Math.exp(-9 * dt));

    const anim = t * 9 + e.anim;
    if (e.kind === 'crab') {
      e.group.position.set(e.x, Math.abs(Math.sin(anim * 0.85)) * 0.07, e.z);
      e.group.rotation.z = Math.sin(anim * 0.85) * 0.045;
      for (const l of e.parts.legs) l.leg.rotation.x = Math.sin(anim * 1.2 + l.i * 2.1 + l.side) * 0.28;
      e.parts.claws[0].rotation.x = -0.12 + Math.sin(anim * 0.8) * 0.22;
      e.parts.claws[1].rotation.x = -0.12 - Math.sin(anim * 0.8 + 0.6) * 0.22;
      e.parts.claws[0].rotation.z = 0.1 + Math.sin(anim * 0.8 + 0.5) * 0.1;
      e.parts.claws[1].rotation.z = -0.1 - Math.sin(anim * 0.8) * 0.1;
    } else {
      e.group.position.set(e.x, Math.abs(Math.sin(anim)) * 0.06, e.z);
      e.group.rotation.z = Math.sin(anim) * 0.03;
      for (const l of e.parts.legs) {
        const phase = (l.i % 2 ? Math.PI : 0) + (l.i > 1 ? Math.PI : 0);
        l.leg.rotation.x = Math.sin(anim + phase) * 0.5;
      }
      if (e.parts.head) e.parts.head.rotation.x = Math.sin(anim) * 0.04;
    }

    if (live && G.state === 'playing') {
      const rad = e.kind === 'crab' ? 0.68 : 0.8;
      const top = e.kind === 'crab' ? 1.02 : 1.4;
      const dx = p.x - e.x, dz = p.z - e.z;
      if (Math.hypot(dx, dz) < rad + 0.3) {
        if (G.spinTimer > 0) {
          defeatEnemy(e, 'spin');
        } else if (p.vy < -1.2 && p.y > top - 0.6) {
          defeatEnemy(e, 'stomp');
          p.vy = 10.6;
          p.grounded = false;
          p.coyote = 0;
          audio.bounce();
        } else {
          damagePlayer(e.x, e.z);
        }
      }
    }
  }
}

// ---------------------------------------------------------------- checkpoints, zones & hero
function zoneIndexFor(z) {
  for (let i = ZONES.length - 1; i >= 0; i--) if (z >= ZONES[i].start) return i;
  return 0;
}

function showZone(idx, force = false) {
  if (!force && G.run.zone === idx) return;
  G.run.zone = idx;
  const z = ZONES[idx] || ZONES[0];
  el.zoneTag.textContent = z.tag;
  el.zoneName.textContent = z.name;
  el.zoneBlurb.textContent = z.blurb;
  el.hudZone.textContent = z.name;
  el.zoneBanner.classList.add('show');
  G.zoneBannerTimer = 3.4;
  if (!force) audio.checkpoint();
}

function checkCheckpoints() {
  const z = G.player.z;
  for (let i = G.run.checkpointIdx + 1; i < CHECKPOINTS.length; i++) {
    const cp = CHECKPOINTS[i];
    if (z < cp.z) break;
    G.run.checkpointIdx = i;
    G.run.checkpoint = { x: cp.x, z: cp.spawnZ };
    world.setCheckpointActive(i, true);
    audio.checkpoint();
    effects.sparkle({ x: cp.x, y: 3.25, z: cp.z }, 0x7ef5ff, 16, 3.2, 0.65);
    effects.ring({ x: cp.x, y: 0.45, z: cp.z }, 0x7ef5ff, { r0: 0.5, r1: 2.7, life: 0.55 });
    showToast('i-mask', 'CHECKPOINT LIT', 'The tiki totem now remembers you', '#7ef5ff');
  }
}

function updateHeroVisual(dt) {
  const p = G.player;
  hero.group.position.set(p.x, p.y, p.z);

  let mode;
  if (G.state === 'menu') mode = 'menu';
  else if (G.state === 'victory') mode = 'victory';
  else if (G.state === 'dying' || G.state === 'gameover') mode = 'dead';
  else if (G.spinTimer > 0) mode = 'spin';
  else if (!p.grounded) mode = 'air';
  else if (Math.hypot(p.vx, p.vz) > 0.7) mode = 'run';
  else mode = 'idle';

  if (G.state !== 'paused') {
    // Facing: 0 looks down the course (+Z). The camera sits behind at -Z, so
    // world -X is screen-right.
    let faceTarget = G.heroFace;
    let faceRate = 12;
    if (G.state === 'menu') {
      faceTarget = Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
      faceRate = 3.4;
    } else if (G.state === 'victory') {
      faceTarget = 0;
      faceRate = 7;
    } else if (G.state === 'playing' && Math.hypot(p.vx, p.vz) > 0.8) {
      faceTarget = Math.atan2(p.vx, p.vz);
    }
    G.heroFace += angleDelta(G.heroFace, faceTarget) * (1 - Math.exp(-faceRate * dt));
    hero.group.rotation.y = G.heroFace;

    const speedFactor = Math.min(1.3, Math.hypot(p.vx, p.vz) / MOVE_SPEED);
    const spinProgress = G.spinTimer > 0 ? 1 - G.spinTimer / SPIN_DUR : 0;
    hero.update(dt, mode, { speedFactor, vy: p.vy, spinProgress });
  }

  const flicker = G.state === 'playing' && G.invuln > 0 && Math.floor(G.invuln * 16) % 2 === 0;
  hero.group.visible = !flicker;
}

// ---------------------------------------------------------------- player physics
function resetPlayer(x, z) {
  const p = G.player;
  p.x = x; p.z = z; p.y = 0;
  p.vx = 0; p.vy = 0; p.vz = 0;
  p.grounded = true; p.coyote = COYOTE; p.jumpBuf = 0;
  G.heroFace = 0;
  G.spinTimer = 0; G.spinCooldown = 0; G.spinId++;
}

function clampToCourse() {
  const p = G.player;
  // invisible back wall behind the starting dock
  const zMin = START.z - 4.4;
  if (p.z < zMin) { p.z = zMin; if (p.vz < 0) p.vz = 0; }
  // side walls that follow the current platform (tighter on rope bridges)
  for (let i = 0; i < SURFACES.length; i++) {
    const s = SURFACES[i];
    if (p.z >= s.z0 - 0.06 && p.z <= s.z1 + 0.06) {
      const pad = PLAYER_R * 0.62;
      const minX = s.x0 + pad, maxX = s.x1 - pad;
      if (p.x < minX) { p.x = minX; if (p.vx < 0) p.vx = 0; }
      else if (p.x > maxX) { p.x = maxX; if (p.vx > 0) p.vx = 0; }
    }
  }
}

function doJump() {
  const p = G.player;
  p.vy = JUMP_V;
  p.grounded = false;
  p.coyote = 0;
  p.jumpBuf = 0;
  audio.jump();
  effects.ring({ x: p.x, y: p.y + 0.05, z: p.z }, 0xffe9c0, { r0: 0.18, r1: 0.95, life: 0.24 });
}

function updatePlayerVertical(dt) {
  const p = G.player;
  if (p.jumpBuf > 0) p.jumpBuf = Math.max(0, p.jumpBuf - dt);

  if (p.grounded) {
    p.coyote = COYOTE;
    if (p.jumpBuf > 0) doJump();
  } else if (p.coyote > 0) {
    p.coyote = Math.max(0, p.coyote - dt);
  }

  if (p.grounded) {
    // stay glued to whatever we're standing on (ground or crate tops)
    const support = findPlayerSupport(p.x, p.z, p.y + 0.12);
    if (support) {
      p.y = support.y;
      p.vy = 0;
    } else {
      p.grounded = false;
      p.coyote = COYOTE;
    }
  }

  if (!p.grounded) {
    if (p.jumpBuf > 0 && p.coyote > 0) doJump();
    const prevY = p.y;
    p.vy -= GRAVITY * (p.vy < 0 ? FALL_MULT : 1) * dt;
    p.y += p.vy * dt;
    if (p.vy <= 0) {
      const support = findPlayerSupport(p.x, p.z, prevY);
      if (support && p.y <= support.y && prevY >= support.y - 0.02) {
        p.y = support.y;
        const fallSpeed = -p.vy;
        p.vy = 0;
        if (support.crate && support.crate.type === 'bounce') {
          handleLanding(support, fallSpeed);
          p.coyote = 0;
        } else {
          p.grounded = true;
          p.coyote = 0;
          handleLanding(support, fallSpeed);
          if (p.jumpBuf > 0) doJump();
        }
      }
    }
  }
}

function tryStartSpin() {
  if (G.state !== 'playing' || G.spinTimer > 0 || G.spinCooldown > 0) return;
  const p = G.player;
  G.spinTimer = SPIN_DUR;
  G.spinCooldown = SPIN_DUR + SPIN_LOCK;
  G.spinId++;
  audio.spin();
  effects.spinRing({ x: p.x, y: p.y + 0.18, z: p.z }, 0xfff1b0);
}

// ---------------------------------------------------------------- damage & death
function damagePlayer(srcX, srcZ) {
  if (G.state !== 'playing' || G.invuln > 0) return;
  const p = G.player, run = G.run;
  let dx = p.x - srcX, dz = p.z - srcZ;
  let d = Math.hypot(dx, dz);
  if (d < 0.001) { dx = 0; dz = -1; d = 1; }
  dx /= d; dz /= d;

  if (run.masks > 0) {
    run.masks--;
    updateHudMasks();
    G.invuln = 1.8;
    audio.hurt();
    audio.mask();
    G.cameraShake = Math.max(G.cameraShake, 0.42);
    showPopup('MASK BROKEN!', { x: p.x, y: p.y + 1.7, z: p.z }, 'mask');
    effects.sparkle({ x: p.x, y: p.y + 1.0, z: p.z }, 0xffd45a, 18, 3.2, 0.6);
    effects.ring({ x: p.x, y: p.y + 0.9, z: p.z }, 0xffd45a, { r0: 0.4, r1: 2.2, life: 0.4 });
    showToast('i-mask', 'MASK SAVED YOU!', run.masks > 0 ? `${run.masks} mask${run.masks === 1 ? '' : 's'} left` : 'No masks left — dodge the next hit!', '#ffd45a');
    p.vx = dx * 6.5; p.vz = dz * 6.5; p.vy = 5.4;
    p.grounded = false; p.coyote = 0;
    return;
  }
  startDeath('hit', dx, dz);
}

function startDeath(cause, kx = 0, kz = 0) {
  if (G.state !== 'playing') return;
  const p = G.player, run = G.run;
  G.state = 'dying';
  G.deadCause = cause;
  G.dyingTimer = 0;
  G.deathProgress = 0;
  G.spinTimer = 0;
  G.combo = 0; G.comboTimer = 0; G.comboTier = 0;
  run.lives = Math.max(0, run.lives - 1);
  input.reset();
  el.fade.classList.remove('show');
  updateHudCore();

  if (cause === 'fall') {
    p.vx = 0; p.vz = 0; p.vy = -3.4;
    audio.splash();
    audio.death();
    G.cameraShake = Math.max(G.cameraShake, 0.3);
  } else {
    p.vx = kx * 7.4; p.vz = kz * 7.4; p.vy = 8.6;
    p.grounded = false; p.coyote = 0;
    G.cameraShake = Math.max(G.cameraShake, 0.55);
    effects.poof({ x: p.x, y: p.y + 0.95, z: p.z }, 0xffd9a8);
    effects.sparkle({ x: p.x, y: p.y + 1.0, z: p.z }, 0xffb27a, 10, 2.8, 0.45);
    audio.hurt();
    audio.death();
    showPopup('OUCH!', { x: p.x, y: p.y + 1.9, z: p.z }, 'tnt');
    hero.land(0.9);
  }
}

function fallIntoWater() {
  const p = G.player;
  effects.splash({ x: p.x, y: -2.46, z: p.z });
  startDeath('fall');
}

function respawnPlayer() {
  const cp = G.run.checkpoint;
  resetPlayer(cp.x, cp.z);
  G.invuln = 2.2;
  G.cameraShake = 0;
  G.dyingTimer = 0; G.deathProgress = 0;
  G.combo = 0; G.comboTimer = 0; G.comboTier = 0;
  G.state = 'playing';
  input.reset(); input.enabled = true;
  el.fade.classList.remove('show');
  snapCamera();
  effects.sparkle({ x: cp.x, y: 1.1, z: cp.z }, 0x8ff3ff, 14, 2.6, 0.55);
  effects.ring({ x: cp.x, y: 0.06, z: cp.z }, 0x8ff3ff, { r0: 0.4, r1: 2.3, life: 0.5 });
  audio.checkpoint();
  const lives = G.run.lives;
  showToast('i-hero', 'BACK IN THE RUN!', `${lives} ${lives === 1 ? 'life' : 'lives'} left — go get that sunset!`, '#9cf3a8');
  updateHudCore();
}

function updateDying(dt) {
  const p = G.player;
  G.dyingTimer += dt;
  G.deathProgress = Math.min(1, G.dyingTimer / 1.3);

  if (G.deadCause === 'fall') {
    p.vy = -3.4;
    p.y += p.vy * dt;
  } else {
    p.vy -= GRAVITY * 0.9 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    p.vx *= Math.exp(-1.6 * dt); p.vz *= Math.exp(-1.6 * dt);
    const g = groundHeightAt(p.x, p.z);
    if (g !== null && p.y <= g && p.vy < 0) {
      p.y = g;
      if (p.vy < -6) hero.land(0.5);
      p.vy = 0; p.vx = 0; p.vz = 0;
    }
    if (p.y < -6) p.y = -6;
  }

  updateCrates(dt);
  updateEnemies(dt, false);

  if (G.dyingTimer >= 0.7) el.fade.classList.add('show');
  if (G.dyingTimer >= 1.14) {
    if (G.run.lives > 0) respawnPlayer();
    else showGameOver();
  }
}

// ---------------------------------------------------------------- victory
function finishRun() {
  if (G.state !== 'playing') return;
  const run = G.run, p = G.player;
  const prevBest = G.best ? G.best.score : 0;
  G.state = 'victory';
  p.y = 0; p.vx = 0; p.vy = 0; p.vz = 0; p.grounded = true;
  G.spinTimer = 0; G.spinCooldown = 0; G.invuln = 0;
  G.combo = 0; G.comboTimer = 0; G.comboTier = 0;
  G.victoryTime = 0; G.cameraShake = 0; G.zoneBannerTimer = 0;
  el.zoneBanner.classList.remove('show');
  input.reset(); input.enabled = false;

  const gateBonus = 2500;
  const timeBonus = Math.max(0, Math.round((300 - run.time) * 10));
  const lifeBonus = run.lives * 250;
  run.bonus = gateBonus + timeBonus + lifeBonus;
  run.score += run.bonus;

  const mPct = run.mangoes / Math.max(1, TOTAL_MANGOES);
  const cPct = run.cratesBroken / Math.max(1, TOTAL_CRATES);
  let title = 'BRONZE RUNNER', cls = 'bronze';
  if (run.gemsCount === TOTAL_GEMS && mPct >= 0.72 && cPct >= 0.68) { title = 'PLATINUM IDOL'; cls = 'platinum'; }
  else if (run.gemsCount === TOTAL_GEMS || (mPct >= 0.5 && cPct >= 0.45) || run.score >= 13000) { title = 'GOLDEN IDOL'; cls = 'gold'; }
  else if (run.gemsCount >= 2 || mPct >= 0.32 || cPct >= 0.28 || run.score >= 8000) { title = 'SILVER SPINNER'; cls = 'silver'; }
  G.rank = { title, cls };
  G.newBest = run.score > prevBest;
  saveBest(title);

  audio.victory();
  effects.sparkle({ x: p.x, y: p.y + 1.1, z: p.z }, 0xffe08a, 28, 4.6, 0.9);
  effects.ring({ x: p.x, y: p.y + 0.05, z: p.z }, 0xffe08a, { r0: 0.5, r1: 3.4, life: 0.7 });
  showPopup('FINISH!', { x: p.x, y: p.y + 2.1, z: p.z }, 'big');
  updateHudCore();
  updateBestUI();
}

function spawnConfetti() {
  if (!el.confetti) return;
  const colors = ['#ffd35c', '#ff7a18', '#23c9c0', '#ff4f7a', '#8fe060', '#fff2d8', '#8a7bff'];
  let html = '';
  for (let i = 0; i < 64; i++) {
    const left = (Math.random() * 100).toFixed(1);
    const dur = (3.4 + Math.random() * 2.8).toFixed(2);
    const delay = (Math.random() * 3).toFixed(2);
    const drift = Math.round((Math.random() - 0.5) * 240);
    const color = colors[i % colors.length];
    const round = i % 3 === 0 ? ' round' : '';
    const size = i % 4 === 0 ? 'width:8px;height:15px;' : '';
    html += `<span class="confetti-piece${round}" style="left:${left}%;background:${color};--dur:${dur}s;--delay:-${delay}s;--drift:${drift}px;${size}"></span>`;
  }
  el.confetti.innerHTML = html;
}

function showVictoryOverlay() {
  const run = G.run;
  const rank = G.rank || { title: 'GOLDEN IDOL', cls: 'gold' };
  el.victoryBadge.className = `rank-badge ${rank.cls}`;
  el.victoryRank.textContent = rank.title;
  el.victorySub.textContent = (G.newBest ? 'New best score! ' : '') + (run.gemsCount === TOTAL_GEMS
    ? 'Every idol gem recovered and the sunset gate cleared. What a legendary run!'
    : 'Rusty sticks the landing as the sun dips below the volcano. What a run!');
  el.victoryStats.innerHTML = [
    buildStatTile('SCORE', formatNum(run.score), `+${formatNum(run.bonus)} finish bonus`, true),
    buildStatTile('TIME', fmtTime(run.time)),
    buildStatTile('MANGOES', `${run.mangoes}/${TOTAL_MANGOES}`),
    buildStatTile('CRATES', `${run.cratesBroken}/${TOTAL_CRATES}`),
    buildStatTile('GEMS', `${run.gemsCount}/${TOTAL_GEMS}`),
    buildStatTile('BEST COMBO', `x${run.bestCombo}`),
  ].join('');
  spawnConfetti();
  el.overlayVictory.classList.remove('hidden');
  audio.setDuck(0.35);
}

// ---------------------------------------------------------------- main gameplay step
function updatePlaying(dt) {
  const p = G.player, run = G.run;
  run.time += dt;
  if (G.invuln > 0) G.invuln = Math.max(0, G.invuln - dt);
  if (G.spinCooldown > 0) G.spinCooldown = Math.max(0, G.spinCooldown - dt);
  if (G.comboTimer > 0) {
    G.comboTimer -= dt;
    if (G.comboTimer <= 0) { G.combo = 0; G.comboTier = 0; }
  }
  if (G.zoneBannerTimer > 0) {
    G.zoneBannerTimer -= dt;
    if (G.zoneBannerTimer <= 0) el.zoneBanner.classList.remove('show');
  }

  // input edges
  if (input.consumeJump()) p.jumpBuf = JUMP_BUFFER;
  if (input.consumeSpin()) tryStartSpin();

  // horizontal movement — screen-right (D / joystick right) is world -X
  const ax = input.axes;
  const tvx = -ax.x * MOVE_SPEED;
  const tvz = ax.fwd * MOVE_SPEED;
  const accel = p.grounded ? GROUND_ACCEL : AIR_ACCEL;
  p.vx = moveToward(p.vx, tvx, accel * dt);
  p.vz = moveToward(p.vz, tvz, accel * dt);
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  clampToCourse();

  // spin attack
  if (G.spinTimer > 0) {
    spinHits();
    G.spinTimer -= dt;
    if (G.spinTimer < 0) G.spinTimer = 0;
  }

  // vertical motion, landing and crate blocking
  updatePlayerVertical(dt);
  resolveCrateCollisions();

  // moving actors
  updateEnemies(dt, true);
  if (G.state !== 'playing') { updateHudCore(); return; }
  updateCrates(dt);
  if (G.state !== 'playing') { updateHudCore(); return; }

  // pickups
  collectMangoes();
  collectGems();
  collectMaskPickups();

  // progress, checkpoints and zones
  checkCheckpoints();
  const zi = zoneIndexFor(p.z);
  if (zi !== run.zone) showZone(zi);

  if (p.z >= FINISH_Z) { finishRun(); return; }
  if (p.y < WATER_Y) { fallIntoWater(); return; }

  updateHudCore();
}

// ---------------------------------------------------------------- flow & overlays
function hideOverlays() {
  el.modalPause.classList.add('hidden');
  el.overlayGameover.classList.add('hidden');
  el.overlayVictory.classList.add('hidden');
  el.modalHowto.classList.add('hidden');
  if (el.confetti) el.confetti.innerHTML = '';
  G.howtoOpen = false;
}

function startRun() {
  hideOverlays();
  clearToasts();
  el.zoneBanner.classList.remove('show');
  el.fade.classList.remove('show');

  G.run = makeRun();
  resetLevelWorld();
  resetPlayer(START.x, START.z);
  G.invuln = 0;
  G.cameraShake = 0;
  G.zoneBannerTimer = 0;
  G.victoryTime = 0;
  G.combo = 0; G.comboTimer = 0; G.comboTier = 0;
  G.rank = null; G.newBest = false;

  el.menu.classList.add('hidden');
  el.hud.classList.remove('hidden');
  G.state = 'playing';
  input.reset(); input.enabled = true;

  snapCamera();
  showZone(0, true);
  updateHudAll();

  audio.unlock();
  audio.startMusic();
  audio.setDuck(1);
}

function pauseGame() {
  if (G.state !== 'playing') return;
  G.state = 'paused';
  input.enabled = false;
  input.reset();
  el.modalPause.classList.remove('hidden');
  audio.setDuck(0.22);
}

function resumeGame() {
  if (G.state !== 'paused') return;
  el.modalPause.classList.add('hidden');
  G.state = 'playing';
  input.reset(); input.enabled = true;
  audio.unlock();
  audio.setDuck(1);
}

function goTitle() {
  hideOverlays();
  clearToasts();
  el.zoneBanner.classList.remove('show');
  el.fade.classList.remove('show');

  G.run = makeRun();
  resetLevelWorld();
  resetPlayer(START.x, START.z);
  G.invuln = 0; G.cameraShake = 0;
  G.combo = 0; G.comboTimer = 0; G.comboTier = 0;
  G.victoryTime = 0; G.zoneBannerTimer = 0;
  G.rank = null; G.newBest = false;

  el.hud.classList.add('hidden');
  el.menu.classList.remove('hidden');
  G.state = 'menu';
  input.reset(); input.enabled = false;

  if (audio.ctx) { audio.startMusic(); audio.setDuck(1); }
  updateBestUI();
  snapCamera();
  updateHeroVisual(0.016);
}

function handlePauseKey() {
  if (G.howtoOpen) { closeHowto(); return; }
  if (G.state === 'playing') pauseGame();
  else if (G.state === 'paused') resumeGame();
}

function openHowto() {
  G.howtoOpen = true;
  el.modalHowto.classList.remove('hidden');
}

function closeHowto() {
  G.howtoOpen = false;
  el.modalHowto.classList.add('hidden');
}

function showGameOver() {
  G.state = 'gameover';
  input.enabled = false;
  input.reset();
  el.fade.classList.remove('show');
  const run = G.run;
  updateHudCore();
  audio.setDuck(0.35);
  audio.gameOver();
  const pct = Math.round(clamp((G.player.z - START.z) / (FINISH_Z - START.z), 0, 1) * 100);
  el.gameoverStats.innerHTML = [
    buildStatTile('SCORE', formatNum(run.score), '', true),
    buildStatTile('DISTANCE', `${pct}%`, 'to the sunset gate'),
    buildStatTile('MANGOES', `${run.mangoes}/${TOTAL_MANGOES}`),
    buildStatTile('CRATES', `${run.cratesBroken}/${TOTAL_CRATES}`),
    buildStatTile('GEMS', `${run.gemsCount}/${TOTAL_GEMS}`),
    buildStatTile('TIME', fmtTime(run.time)),
  ].join('');
  el.overlayGameover.classList.remove('hidden');
}

// ---------------------------------------------------------------- camera
function computeFov(aspect) {
  if (aspect >= 1.55) return 50;
  if (aspect >= 1.2) return 54;
  if (aspect >= 0.9) return 60;
  if (aspect >= 0.65) return 66;
  return 72;
}

function onResize() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = computeFov(camera.aspect);
  camera.updateProjectionMatrix();
}

function gameCamera(outPos, outLook) {
  const p = G.player;
  const narrow = clamp((1.15 - camera.aspect) / 0.6, 0, 1);
  const dist = 8.4 + narrow * 1.5;
  const height = 4.25 + narrow * 0.9;
  const py = clamp(p.y, -0.2, 8);
  outPos.set(p.x, height + py * 0.55, p.z - dist);
  outLook.set(p.x, 1.2 + py * 0.45, p.z + 4.4 + narrow * 0.8);
}

function menuCamera(outPos, outLook) {
  const a = camera.aspect, t = G.envTime;
  if (a < 0.92) {
    // portrait: low hero shot above the bottom-anchored menu card
    outPos.set(0.3 + Math.sin(t * 0.25) * 0.3, 1.15 + Math.sin(t * 0.4) * 0.06, -8.2 + Math.cos(t * 0.25) * 0.2);
    outLook.set(0.1, -2.55, 3.5);
  } else {
    // wide: hero framed on the right half, title panel on the left
    outPos.set(0.65 + Math.sin(t * 0.22) * 0.35, 2.35 + Math.sin(t * 0.34) * 0.1, -9.1);
    outLook.set(2.9, 0.72, 3.0);
  }
}

function victoryCamera(outPos, outLook) {
  const p = G.player, a = camera.aspect;
  if (a < 0.92) {
    outPos.set(p.x + 0.95, p.y + 1.9, p.z + 5.8);
    outLook.set(p.x + 0.45, p.y - 0.2, p.z + 0.4);
  } else {
    outPos.set(p.x + 1.55, p.y + 1.95, p.z + 5.2);
    outLook.set(p.x - 1.5, p.y + 1.15, p.z + 0.1);
  }
}

function applyCamera() {
  const s = G.cameraShake;
  if (s > 0.001) {
    const t = G.envTime;
    camera.position.set(
      G.camPos.x + (Math.sin(t * 61) * 0.55 + Math.sin(t * 37 + 1.3) * 0.45) * s * 0.36,
      G.camPos.y + (Math.sin(t * 53 + 0.7) * 0.55 + Math.sin(t * 43 + 2.1) * 0.45) * s * 0.3,
      G.camPos.z + Math.sin(t * 47 + 0.3) * s * 0.2,
    );
  } else {
    camera.position.copy(G.camPos);
  }
  camera.lookAt(G.camLook);
  camera.updateMatrixWorld();
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
}

function snapCamera() {
  if (G.state === 'menu') menuCamera(G.camPos, G.camLook);
  else if (G.state === 'victory') victoryCamera(G.camPos, G.camLook);
  else gameCamera(G.camPos, G.camLook);
  applyCamera();
}

function updateCamera(dt) {
  if (G.cameraShake > 0) G.cameraShake = Math.max(0, G.cameraShake - dt * 2.0);
  const mode = G.state;
  if (mode === 'menu') {
    menuCamera(_tmpA, _tmpLook);
    const k = 1 - Math.exp(-3.2 * dt);
    G.camPos.lerp(_tmpA, k);
    G.camLook.lerp(_tmpLook, k);
  } else if (mode === 'victory') {
    victoryCamera(_tmpA, _tmpLook);
    const k = 1 - Math.exp(-2.9 * dt);
    G.camPos.lerp(_tmpA, k);
    G.camLook.lerp(_tmpLook, k);
  } else {
    gameCamera(_tmpA, _tmpLook);
    const kxz = 1 - Math.exp(-11 * dt);
    const ky = 1 - Math.exp(-6.5 * dt);
    const kl = 1 - Math.exp(-9 * dt);
    G.camPos.x += (_tmpA.x - G.camPos.x) * kxz;
    G.camPos.z += (_tmpA.z - G.camPos.z) * kxz;
    G.camPos.y += (_tmpA.y - G.camPos.y) * ky;
    G.camLook.lerp(_tmpLook, kl);
  }
  applyCamera();
}

// ---------------------------------------------------------------- frame loop
function step(dt) {
  if (G.state === 'playing') {
    updatePlaying(dt);
  } else if (G.state === 'dying') {
    updateDying(dt);
  } else if (G.state === 'victory') {
    G.victoryTime += dt;
    if (G.victoryTime >= 1.05 && el.overlayVictory.classList.contains('hidden')) showVictoryOverlay();
  } else if (G.state === 'menu') {
    updateCrates(dt);
    updateEnemies(dt, false);
  }
}

function updateVisuals(dt) {
  world.update(dt, G.envTime, camera, { x: G.player.x, z: G.player.z });
  updateAmbient(dt);
  effects.update(dt);
  updateCamera(dt);
  updateHeroVisual(dt);
}

function frame(now) {
  requestAnimationFrame(frame);
  const raw = clamp((now - lastTime) / 1000, 0, 0.1);
  lastTime = now;
  G.envTime += raw;
  G.frame++;

  if (G.state !== 'paused') {
    accumulator += raw;
    let steps = 0;
    while (accumulator >= FIXED && steps < 5) {
      step(FIXED);
      accumulator -= FIXED;
      steps++;
    }
    if (steps >= 5) accumulator = 0;
  } else {
    accumulator = 0;
  }

  updateVisuals(raw);
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------- startup
function bindUI() {
  bindButton(el.btnPlay, () => startRun());
  bindButton(el.btnHowto, () => openHowto());
  bindButton(el.btnHowtoX, () => closeHowto());
  bindButton(el.btnHowtoOk, () => closeHowto());
  if (el.modalHowto) {
    el.modalHowto.addEventListener('click', (e) => { if (e.target === el.modalHowto) closeHowto(); });
  }
  bindButton(el.btnPause, () => { if (G.state === 'playing') pauseGame(); });
  bindButton(el.btnPauseResume, () => resumeGame());
  bindButton(el.btnPauseRestart, () => startRun());
  bindButton(el.btnPauseTitle, () => goTitle());
  bindButton(el.btnGameoverRetry, () => startRun());
  bindButton(el.btnGameoverTitle, () => goTitle());
  bindButton(el.btnVictoryAgain, () => startRun());
  bindButton(el.btnVictoryTitle, () => goTitle());
  for (const btn of soundBtns) bindButton(btn, toggleSound, false);

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 140));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && G.state === 'playing') pauseGame();
  });
}

function boot() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el.canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.error('WebGL init failed', err);
    el.loading.classList.add('done');
    el.fatal.classList.remove('hidden');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1400);
  onResize();

  world = buildWorld(scene);
  hero = new Hero();
  scene.add(hero.group);
  buildEntities();

  audio = new AudioEngine();
  input = new Input({ onPause: handlePauseKey, onGesture: handleGesture });
  G.run = makeRun();
  G.best = readBest();
  G.state = 'menu';

  bindUI();
  syncSoundUI();
  updateBestUI();
  updateHudAll();
  resetLevelWorld();
  resetPlayer(START.x, START.z);
  snapCamera();
  // greet the player already facing the camera on the title screen
  G.heroFace = Math.atan2(G.camPos.x - G.player.x, G.camPos.z - G.player.z);
  updateHeroVisual(0.016);
  updateCamera(0.016);

  // small debug/QA handle for automated checks
  window.__wildRun = {
    G,
    get state() { return G.state; },
    startRun, goTitle, pauseGame, resumeGame,
    teleport(x, z, y = 0) {
      const p = G.player;
      p.x = x; p.z = z; p.y = y; p.vx = 0; p.vy = 0; p.vz = 0; p.grounded = true;
      snapCamera();
    },
    // deterministic fixed-step advance for automated checks (seconds of game time)
    simulate(seconds, dt = FIXED) {
      const steps = Math.max(1, Math.ceil(seconds / dt));
      for (let i = 0; i < steps; i++) {
        G.envTime += dt;
        step(dt);
      }
      updateVisuals(dt);
    },
  };

  lastTime = performance.now();
  requestAnimationFrame(frame);
  requestAnimationFrame(() => el.loading.classList.add('done'));
}

boot();
