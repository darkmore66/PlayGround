import * as THREE from 'three';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(w, h, draw, { repeat = true, aniso = 4 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = aniso;
  return t;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ---------------------------------------------------------------- ground tops
function makeOrganicTop(seed, base, palette, accents, kind = 'grass') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 210; i++) {
      ctx.fillStyle = palette[Math.floor(r() * palette.length)];
      ctx.globalAlpha = 0.22 + r() * 0.35;
      const x = r() * w, y = r() * h, rad = 8 + r() * 28;
      ctx.beginPath();
      ctx.ellipse(x, y, rad, rad * (0.4 + r() * 0.5), r() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (kind === 'grass' || kind === 'ridge') {
      for (let i = 0; i < 520; i++) {
        const x = r() * w, y = r() * h;
        ctx.strokeStyle = accents[Math.floor(r() * accents.length)];
        ctx.globalAlpha = 0.25 + r() * 0.45;
        ctx.lineWidth = 1 + r();
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + (r() - 0.5) * 7, y - 4 - r() * 7, x + (r() - 0.5) * 10, y - 6 - r() * 8);
        ctx.stroke();
      }
    } else {
      // soft moss and cracks around stone
      for (let i = 0; i < 26; i++) {
        const x = r() * w, y = r() * h;
        ctx.fillStyle = 'rgba(70,130,70,0.28)';
        ctx.beginPath();
        ctx.ellipse(x, y, 8 + r() * 22, 5 + r() * 12, r() * 3, 0, Math.PI * 6);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  });
}

function makeTiledTop(seed, base, grout, tileA, tileB, moss = 'rgba(80,140,68,0.4)') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const rows = 4, cols = 4;
    const sh = h / rows;
    for (let row = 0; row < rows; row++) {
      const offset = row % 2 ? w / cols / 2 : 0;
      for (let col = -1; col <= cols; col++) {
        const sw = w / cols;
        const x = col * sw + offset, y = row * sh;
        ctx.fillStyle = r() > 0.5 ? tileA : tileB;
        roundRect(ctx, x + 3, y + 3, sw - 6, sh - 6, 7);
        ctx.fill();
        ctx.strokeStyle = grout;
        ctx.lineWidth = 4;
        ctx.stroke();
        // chips and scuffs
        ctx.globalAlpha = 0.25;
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = r() > 0.5 ? '#fff3d4' : '#4b3a2a';
          ctx.beginPath();
          ctx.arc(x + 8 + r() * (sw - 16), y + 8 + r() * (sh - 16), 1 + r() * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    for (let i = 0; i < 15; i++) {
      ctx.fillStyle = moss;
      ctx.beginPath();
      ctx.ellipse(r() * w, r() * h, 10 + r() * 26, 4 + r() * 10, r() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // cracks
    ctx.strokeStyle = 'rgba(55,36,24,0.45)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 7; i++) {
      let x = r() * w, y = r() * h;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 30; y += (r() - 0.5) * 30; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  });
}

function makeDirtSide() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(904);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7d4b2c');
    g.addColorStop(0.45, '#663b24');
    g.addColorStop(1, '#3d2a2d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // strata bands
    for (let i = 0; i < 9; i++) {
      const y0 = 25 + i * 27 + r() * 10;
      ctx.strokeStyle = i % 2 ? 'rgba(255,190,120,0.16)' : 'rgba(30,16,10,0.28)';
      ctx.lineWidth = 4 + r() * 7;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      for (let x = 0; x <= w; x += 16) ctx.lineTo(x, y0 + Math.sin(x * 0.04 + i) * 7 + (r() - 0.5) * 5);
      ctx.stroke();
    }
    // embedded stones
    for (let i = 0; i < 42; i++) {
      const x = r() * w, y = 30 + r() * (h - 50), s = 5 + r() * 15;
      ctx.fillStyle = `rgba(${90 + r() * 50 | 0},${78 + r() * 40 | 0},${76 + r() * 40 | 0},0.7)`;
      ctx.beginPath();
      ctx.ellipse(x, y, s, s * (0.5 + r() * 0.4), r() * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,220,170,0.16)';
      ctx.beginPath(); ctx.ellipse(x - s * 0.2, y - s * 0.2, s * 0.45, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    }
    // moss / grass dripping from the top edge
    for (let i = 0; i < 38; i++) {
      const x = r() * w, len = 12 + r() * 34;
      ctx.fillStyle = i % 3 ? 'rgba(52,101,44,0.85)' : 'rgba(112,160,62,0.75)';
      ctx.beginPath();
      ctx.ellipse(x, 2 + len * 0.25, 9 + r() * 9, len * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function makeWoodPlanks() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(311);
    ctx.fillStyle = '#8f5a2f'; ctx.fillRect(0, 0, w, h);
    const planks = 6, ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      ctx.fillStyle = i % 2 ? '#a56d3a' : '#98602f';
      ctx.fillRect(0, y + 2, w, ph - 4);
      ctx.fillStyle = 'rgba(52,28,14,0.65)';
      ctx.fillRect(0, y, w, 3);
      // grain
      for (let k = 0; k < 7; k++) {
        ctx.strokeStyle = 'rgba(78,43,20,0.28)';
        ctx.lineWidth = 1 + r();
        const gy = y + 8 + r() * (ph - 16);
        ctx.beginPath(); ctx.moveTo(0, gy);
        for (let x = 0; x <= w; x += 24) ctx.lineTo(x, gy + Math.sin(x * 0.04 + k) * 2.5);
        ctx.stroke();
      }
      // nails / boards
      for (const nx of [8, w - 8]) {
        ctx.fillStyle = '#3d2a1d';
        ctx.beginPath(); ctx.arc(nx, y + ph / 2 + (r() - 0.5) * 8, 3, 0, Math.PI * 2); ctx.fill();
      }
      // highlight
      ctx.fillStyle = 'rgba(255,206,140,0.15)';
      ctx.fillRect(0, y + 4, w, 3);
    }
  });
}

function makePalmTrunk() {
  return canvasTexture(128, 256, (ctx, w, h) => {
    const r = rng(12);
    ctx.fillStyle = '#7c5b37'; ctx.fillRect(0, 0, w, h);
    const seg = 8, sh = h / seg;
    for (let i = 0; i < seg; i++) {
      const y = i * sh;
      const g = ctx.createLinearGradient(0, y, 0, y + sh);
      g.addColorStop(0, '#a78455'); g.addColorStop(0.6, '#87633d'); g.addColorStop(1, '#5b3e27');
      ctx.fillStyle = g; ctx.fillRect(0, y, w, sh);
      ctx.strokeStyle = 'rgba(40,25,15,0.7)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, y + 3); ctx.quadraticCurveTo(w / 2, y + 10, w, y + 3); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,220,160,0.18)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, y + 8); ctx.quadraticCurveTo(w / 2, y + 15, w, y + 8); ctx.stroke();
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = 'rgba(45,28,14,0.25)';
        ctx.fillRect(r() * w, y + 10 + r() * (sh - 16), 2 + r() * 14, 1.5);
      }
    }
  });
}

// ---------------------------------------------------------------- crates
function drawPlankedBase(ctx, w, h, base, dark, light) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) {
    const x = 18 + i * 56;
    const g = ctx.createLinearGradient(x, 0, x + 52, 0);
    g.addColorStop(0, light); g.addColorStop(0.5, base); g.addColorStop(1, dark);
    ctx.fillStyle = g; ctx.fillRect(x, 18, 52, h - 36);
    ctx.strokeStyle = 'rgba(45,22,10,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x, h - 22); ctx.stroke();
  }
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = 'rgba(50,25,10,0.18)'; ctx.lineWidth = 1.5;
    const x = 20 + (i * 37) % (w - 40), y = 30 + (i * 53) % (h - 60);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + (i % 5) * 5, y + (i % 3) - 1); ctx.stroke();
  }
}

function drawCrateFrame(ctx, w, h, color = '#5e3216', hi = '#e0a55e') {
  ctx.fillStyle = color;
  const b = 20;
  ctx.fillRect(0, 0, w, b); ctx.fillRect(0, h - b, w, b);
  ctx.fillRect(0, 0, b, h); ctx.fillRect(w - b, 0, b, h);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(0, b - 4, w, 5); ctx.fillRect(0, h - b - 1, w, 4);
  ctx.fillRect(b - 4, 0, 5, h); ctx.fillRect(w - b - 1, 0, 4, h);
  ctx.strokeStyle = hi; ctx.lineWidth = 3;
  ctx.strokeRect(b - 7, b - 7, w - 2 * (b - 7), h - 2 * (b - 7));
  ctx.fillStyle = 'rgba(255,235,200,0.18)';
  ctx.fillRect(5, 5, w - 10, 4);
  // corner bolts
  for (const [x, y] of [[11, 11], [w - 11, 11], [11, h - 11], [w - 11, h - 11]]) {
    ctx.fillStyle = '#2f1b0e'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f3c789'; ctx.beginPath(); ctx.arc(x - 1.5, y - 1.5, 1.7, 0, Math.PI * 2); ctx.fill();
  }
}

function makeCrateWoodSide(seed = 42) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    drawPlankedBase(ctx, w, h, '#c07a37', '#965621', '#d8974e');
    // diagonal braces
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#7c431d'; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(26, 26); ctx.lineTo(w - 26, h - 26); ctx.moveTo(w - 26, 26); ctx.lineTo(26, h - 26); ctx.stroke();
    ctx.strokeStyle = 'rgba(238,177,101,0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(32, 20); ctx.lineTo(w - 20, h - 32); ctx.moveTo(w - 32, 20); ctx.lineTo(20, h - 32); ctx.stroke();
    ctx.restore();
    drawCrateFrame(ctx, w, h);
    // center medallion
    ctx.fillStyle = '#8a4a20'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 30, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#efba78'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#f2c07e'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 8, 0, Math.PI * 2); ctx.fill();
  });
}

function makeCrateWoodTop() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(77);
    ctx.fillStyle = '#a96831'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? '#bd7a3d' : '#b06d34';
      ctx.fillRect(20, 20 + i * 54, w - 40, 50);
      ctx.fillStyle = 'rgba(45,22,10,0.45)'; ctx.fillRect(20, 20 + i * 54, w - 40, 3);
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = 'rgba(60,32,12,0.2)'; ctx.lineWidth = 1.4;
        const y = 28 + i * 54 + r() * 36;
        ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(w - 24, y + (r() - 0.5) * 5); ctx.stroke();
      }
    }
    drawCrateFrame(ctx, w, h, '#63361a');
  });
}

function makeCrateTnt() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    drawPlankedBase(ctx, w, h, '#c3362b', '#8e1d1c', '#df5040');
    drawCrateFrame(ctx, w, h, '#511713', '#ffb16a');
    // hazard stripes top and bottom
    for (const y of [32, h - 52]) {
      ctx.save(); ctx.beginPath(); ctx.rect(28, y, w - 56, 20); ctx.clip();
      ctx.fillStyle = '#ffcf45'; ctx.fillRect(28, y, w - 56, 20);
      ctx.fillStyle = '#2a1511';
      for (let x = 0; x < w + 40; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x + 14, y); ctx.lineTo(x + 28, y); ctx.lineTo(x + 14, y + 20); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    // cream plate
    ctx.fillStyle = '#fff1cf'; roundRect(ctx, 40, 72, w - 80, 112, 16); ctx.fill();
    ctx.strokeStyle = '#4a1a14'; ctx.lineWidth = 7; ctx.stroke();
    ctx.fillStyle = '#b3261d'; ctx.font = '900 78px "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('TNT', w / 2, 127);
    // little fuse
    ctx.strokeStyle = '#3e2618'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w / 2, 72); ctx.quadraticCurveTo(w / 2 + 26, 42, w / 2 + 44, 50); ctx.stroke();
    ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.arc(w / 2 + 46, 50, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff7b1f'; ctx.beginPath(); ctx.arc(w / 2 + 46, 50, 5, 0, Math.PI * 2); ctx.fill();
  });
}

function makeCrateBounce() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    drawPlankedBase(ctx, w, h, '#ee8f26', '#b95d16', '#ffb54c');
    drawCrateFrame(ctx, w, h, '#6c3811', '#ffe08a');
    ctx.fillStyle = '#1e7d5b'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 82, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0d4a35'; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = '#f7ffe2';
    // up arrow
    ctx.beginPath();
    ctx.moveTo(w / 2, 62); ctx.lineTo(w / 2 + 50, 122); ctx.lineTo(w / 2 + 20, 122);
    ctx.lineTo(w / 2 + 20, 188); ctx.lineTo(w / 2 - 20, 188); ctx.lineTo(w / 2 - 20, 122);
    ctx.lineTo(w / 2 - 50, 122); ctx.closePath(); ctx.fill();
    // chevrons
    ctx.strokeStyle = '#9dffca'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(72, 210); ctx.lineTo(w / 2, 182); ctx.lineTo(w - 72, 210); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(72, 60); ctx.lineTo(w / 2, 36); ctx.lineTo(w - 72, 60); ctx.stroke();
  });
}

function makeCrateMask() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    drawPlankedBase(ctx, w, h, '#5e3c9c', '#3f2674', '#8360c7');
    drawCrateFrame(ctx, w, h, '#2a184f', '#d4b3ff');
    // feather crown
    const feathers = ['#ffcf3a', '#ff7a3c', '#4fe0c0', '#ffcf3a'];
    feathers.forEach((col, i) => {
      ctx.save(); ctx.translate(w / 2 + (i - 1.5) * 30, 56); ctx.rotate((i - 1.5) * 0.24);
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -6, 13, 38, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(20,10,40,0.25)'; ctx.fillRect(-2, -36, 4, 50);
      ctx.restore();
    });
    // gold mask
    ctx.fillStyle = '#ffd15a';
    ctx.beginPath(); ctx.ellipse(w / 2, 142, 66, 76, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a4a16'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#fff5d2';
    ctx.beginPath(); ctx.ellipse(w / 2 - 26, 130, 15, 19, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w / 2 + 26, 130, 15, 19, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d1328';
    ctx.beginPath(); ctx.arc(w / 2 - 25, 132, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w / 2 + 25, 132, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a4a16'; ctx.fillRect(w / 2 - 8, 138, 16, 24);
    ctx.fillStyle = '#3b1730'; roundRect(ctx, w / 2 - 30, 172, 60, 22, 9); ctx.fill();
    ctx.fillStyle = '#fff5d2'; ctx.fillRect(w / 2 - 24, 172, 48, 6);
  });
}

function makeCrateIron() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(606);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#98a6b5'); g.addColorStop(0.4, '#67748a'); g.addColorStop(1, '#3f4a5e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2e3546'; ctx.lineWidth = 10; ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeStyle = 'rgba(220,238,255,0.55)'; ctx.lineWidth = 3; ctx.strokeRect(24, 24, w - 48, h - 48);
    // crossed straps
    ctx.strokeStyle = '#333c50'; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.moveTo(34, 34); ctx.lineTo(w - 34, h - 34); ctx.moveTo(w - 34, 34); ctx.lineTo(34, h - 34); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,225,255,0.3)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(42, 30); ctx.lineTo(w - 30, h - 42); ctx.moveTo(w - 42, 30); ctx.lineTo(30, h - 42); ctx.stroke();
    // rivets
    for (let i = 0; i < 7; i++) {
      for (const [x, y] of [[38 + i * 30, 38], [38 + i * 30, h - 38]]) {
        ctx.fillStyle = '#2c3445'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d8e7ff'; ctx.beginPath(); ctx.arc(x - 2, y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
    // center lock plate
    ctx.fillStyle = '#4b566c'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 46, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c2d4ec'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#1f2635'; ctx.beginPath(); ctx.arc(w / 2, h / 2 - 4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(w / 2 - 6, h / 2, 12, 24);
    // scratches
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5;
      const x = 30 + r() * (w - 60), y = 30 + r() * (h - 60);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + r() * 20, y - 6 + r() * 12); ctx.stroke();
    }
  });
}

function makeCrateTop(colorA, colorB, icon = null) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(1337);
    ctx.fillStyle = colorB; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? colorA : colorB;
      ctx.fillRect(24, 24 + i * 54, w - 48, 50);
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(24, 24 + i * 54, w - 48, 3);
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 1.5;
        const y = 32 + i * 54 + r() * 32;
        ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(w - 30, y + (r() - 0.5) * 4); ctx.stroke();
      }
    }
    drawCrateFrame(ctx, w, h, 'rgba(25,12,8,0.78)', 'rgba(255,230,190,0.5)');
    if (icon === 'up') {
      ctx.fillStyle = 'rgba(255,250,220,0.92)';
      ctx.beginPath(); ctx.moveTo(w / 2, 70); ctx.lineTo(w / 2 + 46, 128); ctx.lineTo(w / 2 + 18, 128);
      ctx.lineTo(w / 2 + 18, 184); ctx.lineTo(w / 2 - 18, 184); ctx.lineTo(w / 2 - 18, 128); ctx.lineTo(w / 2 - 46, 128); ctx.closePath(); ctx.fill();
    } else if (icon === 'tnt') {
      ctx.fillStyle = 'rgba(255,240,200,0.92)'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a5261d'; ctx.font = '900 40px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', w / 2, h / 2 + 2);
    } else if (icon === 'mask') {
      ctx.fillStyle = '#ffd15a'; ctx.beginPath(); ctx.ellipse(w / 2, h / 2, 48, 54, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a184f'; ctx.beginPath(); ctx.arc(w / 2 - 18, h / 2 - 8, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w / 2 + 18, h / 2 - 8, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(w / 2 - 20, h / 2 + 16, 40, 8);
    }
  });
}

function makeBanner() {
  return canvasTexture(512, 160, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#ffd45c'); g.addColorStop(0.5, '#ff9f2e'); g.addColorStop(1, '#e8561c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#4b2410'; ctx.lineWidth = 14; ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.strokeStyle = '#ffe6a0'; ctx.lineWidth = 4; ctx.strokeRect(22, 22, w - 44, h - 44);
    // tribal triangles
    ctx.fillStyle = 'rgba(75,36,16,0.55)';
    for (let x = 40; x < w - 30; x += 34) {
      ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x + 17, 40); ctx.lineTo(x + 34, 22); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, h - 22); ctx.lineTo(x + 17, h - 40); ctx.lineTo(x + 34, h - 22); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#3b1b0d'; ctx.font = '400 92px "Luckiest Guy", "Arial Black", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('FINISH', w / 2, h / 2 + 4);
    ctx.fillStyle = '#fff3c9'; ctx.fillText('FINISH', w / 2, h / 2);
  }, { repeat: false });
}

function makeWaterfall() {
  return canvasTexture(64, 256, (ctx, w, h) => {
    const r = rng(8);
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#8fe4ff'); g.addColorStop(0.5, '#e5fbff'); g.addColorStop(1, '#6fd0f3');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      const x = r() * w, y = r() * h, len = 30 + r() * 80;
      ctx.strokeStyle = r() > 0.45 ? 'rgba(255,255,255,0.75)' : 'rgba(62,168,220,0.55)';
      ctx.lineWidth = 1.5 + r() * 3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 4, y + len); ctx.stroke();
    }
  });
}

function makeRadialTex(inner, outer, mid = null) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    if (mid) { g.addColorStop(0, inner); g.addColorStop(0.45, mid); g.addColorStop(1, outer); }
    else { g.addColorStop(0, inner); g.addColorStop(0.55, inner); g.addColorStop(1, outer); }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { repeat: false });
}

function makeCloud() {
  return canvasTexture(512, 256, (ctx, w, h) => {
    const r = rng(5150);
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = 70 + r() * (w - 140), y = 90 + r() * 90, rad = 34 + r() * 54;
      const g = ctx.createRadialGradient(x, y - rad * 0.2, 0, x, y, rad);
      g.addColorStop(0, 'rgba(255,238,220,0.85)');
      g.addColorStop(0.55, 'rgba(255,186,160,0.5)');
      g.addColorStop(1, 'rgba(255,150,140,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
  }, { repeat: false });
}

function makeSpark() {
  return canvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,240,190,0.9)'); g.addColorStop(1, 'rgba(255,160,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); ctx.fill();
  }, { repeat: false });
}

export function createTextures() {
  const grass = makeOrganicTop(11, '#4f983d', ['#3f8236', '#62a944', '#78b74b', '#356f31', '#8dbb52'], ['#8fd35c', '#2f6a2c', '#c4e26e']);
  const ruins = makeTiledTop(21, '#b88f5c', '#6c4f34', '#caa26e', '#b98d5a', 'rgba(86,140,66,0.45)');
  const temple = makeTiledTop(33, '#7f8977', '#424b46', '#96a08d', '#7c887a', 'rgba(58,120,72,0.5)');
  const ridge = makeOrganicTop(44, '#b78a3e', ['#c69d4e', '#a77731', '#d4ae5d', '#8f6c35', '#789447'], ['#f0d37a', '#8a6b2d', '#e8c36c'], 'ridge');
  const finish = makeTiledTop(55, '#b98443', '#6a4428', '#d7a257', '#c68d46', 'rgba(240,180,80,0.45)');
  const dirt = makeDirtSide();
  const planks = makeWoodPlanks();
  const trunk = makePalmTrunk();

  return {
    grass, ruins, temple, ridge, finish, dirt, planks, trunk,
    crateWoodSide: makeCrateWoodSide(),
    crateWoodTop: makeCrateWoodTop(),
    crateTntSide: makeCrateTnt(),
    crateTntTop: makeCrateTop('#d64a3c', '#bc2e26', 'tnt'),
    crateBounceSide: makeCrateBounce(),
    crateBounceTop: makeCrateTop('#ffa535', '#eb8620', 'up'),
    crateMaskSide: makeCrateMask(),
    crateMaskTop: makeCrateTop('#7450b5', '#5c3a9b', 'mask'),
    crateIronSide: makeCrateIron(),
    crateIronTop: makeCrateTop('#77859a', '#5d6a80'),
    banner: makeBanner(),
    waterfall: makeWaterfall(),
    cloud: makeCloud(),
    sun: makeRadialTex('rgba(255,250,225,1)', 'rgba(255,150,70,0)', 'rgba(255,216,130,0.95)'),
    glow: makeRadialTex('rgba(255,215,130,0.95)', 'rgba(255,110,30,0)', 'rgba(255,160,60,0.55)'),
    gemGlow: makeRadialTex('rgba(255,255,255,0.95)', 'rgba(120,220,255,0)', 'rgba(160,240,255,0.5)'),
    spark: makeSpark(),
    stoneLight: makeOrganicTop(77, '#a8b0a0', ['#8d978c', '#bcc3b0', '#7c887d'], ['#d9dfca', '#68756d'], 'stone'),
    leaf: null,
  };
}

export { rng, roundRect };
