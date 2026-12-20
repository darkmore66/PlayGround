// Unified keyboard + touch controls.
const JUMP_KEYS = new Set(['Space']);
const SPIN_KEYS = new Set(['KeyF', 'KeyX', 'ShiftLeft', 'ShiftRight', 'KeyJ']);
const PAUSE_KEYS = new Set(['Escape', 'KeyP']);
const GAME_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'Space', 'KeyF', 'KeyX', 'KeyJ', 'ShiftLeft', 'ShiftRight',
]);

export class Input {
  constructor({ onPause, onGesture } = {}) {
    this.onPause = onPause;
    this.onGesture = onGesture;
    this.enabled = false;
    this.keys = new Set();
    this.jumpEdge = false;
    this.spinEdge = false;
    this.touch = { x: 0, fwd: 0, jump: false };
    this.joyPointer = null;
    this.jumpPointers = new Set();
    this.spinPointers = new Set();

    this.joystick = document.getElementById('joystick');
    this.knob = document.getElementById('joystick-knob');
    this.btnJump = document.getElementById('btn-jump');
    this.btnSpin = document.getElementById('btn-spin');

    window.addEventListener('keydown', (e) => this._keydown(e));
    window.addEventListener('keyup', (e) => this._keyup(e));
    window.addEventListener('blur', () => this.reset());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.reset(); });
    window.addEventListener('pointerdown', () => this.onGesture?.(), { capture: true, passive: true });

    this._bindJoystick();
    this._bindActionButton(this.btnJump, 'jump');
    this._bindActionButton(this.btnSpin, 'spin');
    window.addEventListener('contextmenu', (e) => { if (e.target?.closest?.('.touch-controls')) e.preventDefault(); });
  }

  _keydown(e) {
    this.onGesture?.();
    if (PAUSE_KEYS.has(e.code)) {
      if (!e.repeat) { e.preventDefault(); this.onPause?.(); }
      return;
    }
    if (!this.enabled) return;
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    if (e.repeat) return;
    if (JUMP_KEYS.has(e.code)) this.jumpEdge = true;
    if (SPIN_KEYS.has(e.code)) this.spinEdge = true;
    this.keys.add(e.code);
  }

  _keyup(e) {
    this.keys.delete(e.code);
  }

  _bindJoystick() {
    if (!this.joystick) return;
    const update = (e) => {
      const r = this.joystick.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const max = r.width * 0.31;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
      if (this.knob) this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      const nx = dx / max, ny = dy / max;
      const mag = Math.min(1, Math.hypot(nx, ny));
      const dead = 0.16;
      if (mag < dead) { this.touch.x = 0; this.touch.fwd = 0; return; }
      const scaled = (mag - dead) / (1 - dead) / mag;
      this.touch.x = nx * scaled; // drag right = hero right
      this.touch.fwd = -ny * scaled; // drag up = run forward
    };
    const end = (e) => {
      if (this.joyPointer !== e.pointerId) return;
      this.joyPointer = null;
      this.touch.x = 0; this.touch.fwd = 0;
      if (this.knob) this.knob.style.transform = 'translate(-50%, -50%)';
    };
    this.joystick.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.onGesture?.();
      this.joyPointer = e.pointerId;
      try { this.joystick.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      this.joystick.classList.add('active');
      update(e);
    });
    this.joystick.addEventListener('pointermove', (e) => {
      if (this.joyPointer !== e.pointerId) return;
      e.preventDefault();
      update(e);
    });
    this.joystick.addEventListener('pointerup', (e) => { end(e); this.joystick.classList.remove('active'); });
    this.joystick.addEventListener('pointercancel', (e) => { end(e); this.joystick.classList.remove('active'); });
    this.joystick.addEventListener('lostpointercapture', (e) => { end(e); this.joystick.classList.remove('active'); });
  }

  _bindActionButton(btn, kind) {
    if (!btn) return;
    const set = kind === 'jump' ? this.jumpPointers : this.spinPointers;
    btn.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.onGesture?.();
      set.add(e.pointerId);
      try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      btn.classList.add('pressed');
      if (kind === 'jump') { this.touch.jump = true; this.jumpEdge = true; }
      else this.spinEdge = true;
    });
    const end = (e) => {
      if (!set.has(e.pointerId)) return;
      set.delete(e.pointerId);
      if (set.size === 0) {
        btn.classList.remove('pressed');
        if (kind === 'jump') this.touch.jump = false;
      }
    };
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', end);
    btn.addEventListener('lostpointercapture', end);
  }

  get axes() {
    let x = 0, fwd = 0;
    const k = this.keys;
    if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) x += 1;
    if (k.has('KeyW') || k.has('ArrowUp')) fwd += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) fwd -= 1;
    x += this.touch.x;
    fwd += this.touch.fwd;
    const len = Math.hypot(x, fwd);
    if (len > 1) { x /= len; fwd /= len; }
    return { x, fwd };
  }

  get jumpHeld() {
    return this.keys.has('Space') || this.touch.jump;
  }

  consumeJump() { const v = this.jumpEdge; this.jumpEdge = false; return v; }
  consumeSpin() { const v = this.spinEdge; this.spinEdge = false; return v; }

  reset() {
    this.keys.clear();
    this.jumpEdge = false;
    this.spinEdge = false;
    this.touch.x = 0; this.touch.fwd = 0; this.touch.jump = false;
    this.joyPointer = null;
    this.jumpPointers.clear();
    this.spinPointers.clear();
    if (this.knob) this.knob.style.transform = 'translate(-50%, -50%)';
    this.joystick?.classList.remove('active');
    this.btnJump?.classList.remove('pressed');
    this.btnSpin?.classList.remove('pressed');
  }
}
