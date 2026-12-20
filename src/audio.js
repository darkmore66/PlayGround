// Fully synthesized soundtrack and sound effects — no sample files required.
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const midi = (name) => {
  const m = /^([A-G]#?)(-?\d)$/.exec(name);
  return NOTE[m[1]] + (Number(m[2]) + 1) * 12;
};
const f = (name) => mtof(midi(name));

const CHORDS = [
  { root: 'C2', notes: ['C4', 'E4', 'G4'] },
  { root: 'A1', notes: ['A3', 'C4', 'E4'] },
  { root: 'F1', notes: ['F3', 'A3', 'C4'] },
  { root: 'G1', notes: ['G3', 'B3', 'D4'] },
  { root: 'C2', notes: ['C4', 'E4', 'G4'] },
  { root: 'A1', notes: ['A3', 'C4', 'E4'] },
  { root: 'F1', notes: ['F3', 'A3', 'C4'] },
  { root: 'G1', notes: ['G3', 'B3', 'D4'] },
];

const MELODY = [
  ['E5', '-', 'G5', '-', 'C6', '-', 'B5', 'A5', 'G5', '-', 'E5', '-', 'G5', '-', 'A5', '-'],
  ['C6', '-', 'A5', '-', 'E5', '-', 'G5', 'A5', '-', 'G5', 'E5', '-', 'D5', '-', 'C5', '-'],
  ['A5', '-', 'C6', '-', 'A5', '-', 'G5', 'F5', '-', 'A5', '-', 'C6', 'D6', '-', 'C6', '-'],
  ['D6', '-', 'B5', '-', 'D6', '-', 'G5', 'A5', 'B5', '-', 'A5', '-', 'G5', '-', 'D5', '-'],
  ['E5', '-', 'G5', '-', 'C6', 'D6', 'E6', '-', 'D6', 'C6', '-', 'G5', '-', 'A5', 'C6', '-'],
  ['A5', '-', 'E5', '-', 'A5', 'B5', 'C6', '-', 'B5', 'A5', '-', 'E5', '-', 'G5', 'A5', '-'],
  ['F5', '-', 'A5', '-', 'C6', '-', 'D6', 'C6', 'A5', '-', 'F5', '-', 'G5', 'A5', 'C6', '-'],
  ['D6', '-', 'B5', '-', 'G5', 'A5', 'B5', 'D6', '-', 'C6', 'B5', '-', 'G5', '-', '-', '-'],
];

const BASS_STEPS = { 0: 0, 3: 0, 6: 7, 8: 0, 11: 0, 14: 7 };
const STAB_STEPS = [2, 6, 10, 14];
const KICK_STEPS = [0, 8, 10];
const BONGO_STEPS = [3, 6, 11, 14];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.noise = null;
    this.timer = null;
    this.musicWanted = false;
    this.step = 0;
    this.nextStepTime = 0;
    this.muted = false;
    try { this.muted = localStorage.getItem('wildrun_muted') === '1'; } catch { /* private mode */ }
    this.duck = 1;
    this.bpm = 116;
  }

  get stepDur() { return 60 / this.bpm / 4; }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
      } catch { return; }
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.85;
      this.master.connect(this.ctx.destination);
      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.3;
      this.musicBus.connect(this.master);
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.64;
      this.sfxBus.connect(this.master);
      // white-noise buffer for percussion & whooshes
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noise = buf;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = muted;
    try { localStorage.setItem('wildrun_muted', muted ? '1' : '0'); } catch { /* ignore */ }
    if (this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.02);
  }

  setDuck(level) {
    this.duck = level;
    if (this.musicBus) this.musicBus.gain.setTargetAtTime(0.3 * level, this.ctx.currentTime, 0.2);
  }

  _ok() { return this.ctx && this.ctx.state === 'running'; }

  // ------------------------------------------------------------ music
  startMusic() {
    if (this.musicWanted) return;
    this.musicWanted = true;
    if (!this.ctx) return;
    this.nextStepTime = this.ctx.currentTime + 0.12;
    if (!this.timer) this.timer = setInterval(() => this._schedule(), 55);
  }

  stopMusic() {
    this.musicWanted = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  }

  _schedule() {
    if (!this.musicWanted || !this.ctx) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (this.nextStepTime < now - 0.25) this.nextStepTime = now + 0.08;
    while (this.nextStepTime < now + 0.16) {
      this._playStep(this.step, this.nextStepTime);
      this.step = (this.step + 1) % 128;
      this.nextStepTime += this.stepDur;
    }
  }

  _playStep(step, when) {
    const bar = Math.floor(step / 16);
    const s = step % 16;
    const chord = CHORDS[bar % CHORDS.length];
    const melody = MELODY[bar % MELODY.length];

    // marimba-style lead
    const note = melody[s];
    if (note && note !== '-') {
      const freq = f(note);
      this._marimba(freq, when, 0.38, 0.105);
      // soft upper octave sparkle on off-beats
      if (s % 4 === 2) this._tone({ type: 'sine', freq: freq * 2, when, dur: 0.14, gain: 0.022, bus: this.musicBus });
    }

    // bass pluck
    if (BASS_STEPS[s] !== undefined) {
      const rootMidi = midi(chord.root) + BASS_STEPS[s];
      const freq = mtof(rootMidi);
      this._tone({ type: 'triangle', freq, when, dur: 0.26, gain: 0.16, bus: this.musicBus, attack: 0.012, cutoff: 420 });
      this._tone({ type: 'sine', freq: freq * 0.5, when, dur: 0.3, gain: 0.1, bus: this.musicBus, attack: 0.02 });
    }

    // ukulele-ish chord stabs
    if (STAB_STEPS.includes(s)) {
      chord.notes.forEach((n, i) => {
        this._tone({ type: 'triangle', freq: f(n), when: when + i * 0.012, dur: 0.13, gain: 0.034, bus: this.musicBus, attack: 0.006, cutoff: 1900 });
      });
    }

    // shaker (every 8th, accented off-beat)
    if (s % 2 === 0) {
      const accent = s % 4 === 2 ? 0.05 : 0.026;
      this._noise({ when, dur: 0.045, gain: accent, freq: 6200, q: 0.7, type: 'highpass', bus: this.musicBus });
    }
    // kick
    if (KICK_STEPS.includes(s)) {
      this._tone({ type: 'sine', freq: 132, freqEnd: 46, when, dur: 0.2, gain: 0.26, bus: this.musicBus, attack: 0.004 });
    }
    // hand drums
    if (BONGO_STEPS.includes(s)) {
      const hi = s === 6 || s === 14;
      this._tone({ type: 'sine', freq: hi ? 305 : 215, freqEnd: hi ? 235 : 165, when, dur: 0.11, gain: 0.085, bus: this.musicBus, attack: 0.003 });
    }
  }

  _marimba(freq, when, dur, gain) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(gain, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    g.connect(this.musicBus);
    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq * 2;
    const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = freq * 4;
    const g2 = ctx.createGain(); g2.gain.value = 0.22;
    const g3 = ctx.createGain(); g3.gain.value = 0.1;
    o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g);
    const stop = when + dur + 0.03;
    for (const o of [o1, o2, o3]) { o.start(when); o.stop(stop); }
  }

  // ------------------------------------------------------------ generic voices
  _tone({ type = 'sine', freq, freqEnd, when = 0, dur = 0.2, gain = 0.2, bus = this.sfxBus, attack = 0.006, cutoff, q = 0.8 }) {
    if (!this._ok()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = osc;
    if (cutoff) {
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass'; flt.frequency.value = cutoff; flt.Q.value = q;
      osc.connect(flt); node = flt;
    }
    node.connect(g); g.connect(bus);
    osc.start(t); osc.stop(t + dur + 0.04);
  }

  _noise({ when = 0, dur = 0.2, gain = 0.2, freq = 1200, freqEnd, q = 0.8, type = 'bandpass', bus = this.sfxBus, attack = 0.005, offset = 0 }) {
    if (!this._ok() || !this.noise) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = type; flt.Q.value = q;
    flt.frequency.setValueAtTime(freq, t);
    if (freqEnd) flt.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(bus);
    src.start(t, offset % 1); src.stop(t + dur + 0.05);
  }

  _arp(notes, { when = 0, gap = 0.07, dur = 0.25, gain = 0.14, type = 'triangle' } = {}) {
    notes.forEach((n, i) => {
      const freq = typeof n === 'number' ? n : f(n);
      this._tone({ type, freq, when: when + i * gap, dur, gain, attack: 0.005 });
    });
  }

  // ------------------------------------------------------------ SFX
  uiClick() { this._tone({ type: 'triangle', freq: 620, freqEnd: 880, dur: 0.08, gain: 0.12 }); }

  jump() {
    this._tone({ type: 'triangle', freq: 270, freqEnd: 640, dur: 0.19, gain: 0.2, attack: 0.008 });
    this._tone({ type: 'sine', freq: 540, freqEnd: 1180, dur: 0.14, gain: 0.07 });
    this._noise({ dur: 0.1, gain: 0.06, freq: 1800, type: 'highpass' });
  }

  land(strength = 1) {
    const k = Math.min(1, Math.max(0.35, strength));
    this._tone({ type: 'sine', freq: 120, freqEnd: 52, dur: 0.13, gain: 0.2 * k, attack: 0.004 });
    this._noise({ dur: 0.09, gain: 0.11 * k, freq: 420, type: 'lowpass' });
  }

  bounce() {
    this._tone({ type: 'sine', freq: 190, freqEnd: 720, dur: 0.28, gain: 0.24, attack: 0.01 });
    this._tone({ type: 'triangle', freq: 380, freqEnd: 1440, dur: 0.22, gain: 0.07, when: 0.03 });
    this._noise({ dur: 0.18, gain: 0.06, freq: 1300, freqEnd: 3200, type: 'bandpass' });
  }

  spin() {
    this._noise({ dur: 0.32, gain: 0.26, freq: 420, freqEnd: 2600, q: 1.4, type: 'bandpass', attack: 0.02 });
    this._tone({ type: 'triangle', freq: 180, freqEnd: 520, dur: 0.26, gain: 0.07 });
    this._noise({ when: 0.2, dur: 0.2, gain: 0.14, freq: 2200, freqEnd: 500, q: 1.1, type: 'bandpass' });
  }

  crate() {
    this._tone({ type: 'square', freq: 165, freqEnd: 78, dur: 0.13, gain: 0.13, cutoff: 780 });
    this._noise({ dur: 0.16, gain: 0.3, freq: 1250, freqEnd: 420, q: 0.7, type: 'bandpass' });
    this._tone({ type: 'triangle', freq: 310, freqEnd: 190, dur: 0.08, gain: 0.09, when: 0.015 });
  }

  iron() {
    this._tone({ type: 'square', freq: 880, freqEnd: 760, dur: 0.18, gain: 0.08, cutoff: 3200 });
    this._tone({ type: 'triangle', freq: 1420, freqEnd: 1280, dur: 0.26, gain: 0.09 });
    this._noise({ dur: 0.08, gain: 0.1, freq: 3800, type: 'highpass' });
  }

  fuse() {
    this._tone({ type: 'square', freq: 1050, dur: 0.07, gain: 0.06, cutoff: 2400 });
  }

  mango(streak = 1) {
    const base = 660 * Math.pow(2, Math.min(9, streak) / 12);
    this._tone({ type: 'sine', freq: base, freqEnd: base * 1.5, dur: 0.09, gain: 0.13, attack: 0.004 });
    this._tone({ type: 'triangle', freq: base * 2, dur: 0.06, gain: 0.035 });
  }

  gem() {
    this._arp(['C6', 'E6', 'G6', 'C7', 'E7'], { gap: 0.055, dur: 0.34, gain: 0.14 });
    this._tone({ type: 'sine', freq: f('C7'), dur: 0.7, gain: 0.06, when: 0.18 });
    this._noise({ when: 0.02, dur: 0.5, gain: 0.07, freq: 3500, freqEnd: 6500, type: 'bandpass', attack: 0.08 });
  }

  mask() {
    this._arp(['G4', 'C5', 'E5', 'G5'], { gap: 0.065, dur: 0.4, gain: 0.13, type: 'triangle' });
    this._tone({ type: 'sine', freq: f('E5'), dur: 0.6, gain: 0.08, when: 0.08 });
    this._noise({ when: 0, dur: 0.4, gain: 0.05, freq: 500, freqEnd: 1800, type: 'bandpass', attack: 0.1 });
  }

  checkpoint() {
    this._arp(['G5', 'C6', 'E6', 'G6'], { gap: 0.085, dur: 0.38, gain: 0.12 });
    this._noise({ dur: 0.35, gain: 0.05, freq: 600, freqEnd: 2200, type: 'bandpass', attack: 0.05 });
  }

  oneUp() {
    this._arp(['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7'], { gap: 0.075, dur: 0.28, gain: 0.14 });
  }

  hurt() {
    this._tone({ type: 'sawtooth', freq: 420, freqEnd: 115, dur: 0.34, gain: 0.16, cutoff: 1400 });
    this._tone({ type: 'square', freq: 180, freqEnd: 70, dur: 0.24, gain: 0.09, cutoff: 600 });
    this._noise({ dur: 0.2, gain: 0.16, freq: 900, freqEnd: 300, type: 'bandpass' });
  }

  splash() {
    this._noise({ dur: 0.5, gain: 0.25, freq: 1400, freqEnd: 360, q: 0.6, type: 'lowpass', attack: 0.025 });
    this._noise({ when: 0.03, dur: 0.3, gain: 0.11, freq: 2600, freqEnd: 1300, type: 'bandpass' });
  }

  enemyPop() {
    this._tone({ type: 'triangle', freq: 330, freqEnd: 84, dur: 0.2, gain: 0.2, attack: 0.004 });
    this._noise({ dur: 0.16, gain: 0.2, freq: 1100, freqEnd: 320, type: 'bandpass' });
    this._tone({ type: 'sine', freq: 720, freqEnd: 360, dur: 0.12, gain: 0.08, when: 0.02 });
  }

  explosion() {
    this._noise({ dur: 0.85, gain: 0.55, freq: 1800, freqEnd: 110, q: 0.5, type: 'lowpass', attack: 0.004 });
    this._tone({ type: 'sine', freq: 120, freqEnd: 34, dur: 0.65, gain: 0.4, attack: 0.004 });
    this._tone({ type: 'sawtooth', freq: 80, freqEnd: 38, dur: 0.4, gain: 0.12, cutoff: 380 });
    this._noise({ when: 0.09, dur: 0.5, gain: 0.16, freq: 600, freqEnd: 180, type: 'bandpass' });
  }

  death() {
    this._arp(['E5', 'C5', 'A4', 'F4', 'D4'], { gap: 0.095, dur: 0.3, gain: 0.14, type: 'triangle' });
    this._tone({ type: 'sine', freq: 180, freqEnd: 55, dur: 0.55, gain: 0.18, when: 0.3 });
  }

  victory() {
    this._arp(['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7'], { gap: 0.11, dur: 0.42, gain: 0.16 });
    ['C4', 'E4', 'G4', 'C5'].forEach((n) => this._tone({ type: 'triangle', freq: f(n), dur: 1.5, gain: 0.07, when: 0.75, attack: 0.05 }));
    this._noise({ when: 0.7, dur: 1.3, gain: 0.09, freq: 4200, freqEnd: 7000, q: 0.7, type: 'bandpass', attack: 0.1 });
    this._arp(['C6', 'G6', 'C7', 'E7'], { gap: 0.07, dur: 0.4, gain: 0.08, when: 1.2 });
  }

  gameOver() {
    this._arp(['G4', 'F4', 'E4', 'C4'], { gap: 0.19, dur: 0.5, gain: 0.15, type: 'triangle' });
    this._tone({ type: 'sine', freq: f('C3'), dur: 1.2, gain: 0.13, when: 0.6, attack: 0.03 });
    this._tone({ type: 'sine', freq: f('G2'), dur: 1.2, gain: 0.12, when: 0.6, attack: 0.03 });
  }
}
