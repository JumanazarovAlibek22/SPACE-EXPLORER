import * as THREE from 'three';

function hash2D(x, y, seed = 1) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y, seed = 1) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, octaves = 4, seed = 1) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * smoothNoise(x * freq, y * freq, seed + i * 17);
    freq *= 2.02;
    amp *= 0.5;
  }
  return value;
}

const textureCache = new Map();

function finalizeTexture(canvas, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function getPlanetTexture(id) {
  if (textureCache.has(id)) return textureCache.get(id);

  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (id === 'sun') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n = fbm(u * 10, v * 5, 5, 11);
        const flare = Math.pow(n, 1.35);
        const idx = (y * w + x) * 4;
        img.data[idx] = Math.min(255, 225 + flare * 30);
        img.data[idx + 1] = Math.min(255, 95 + flare * 155);
        img.data[idx + 2] = Math.min(255, 15 + Math.pow(flare, 2.2) * 145);
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (id === 'mercury') {
    ctx.fillStyle = '#7C7A76';
    ctx.fillRect(0, 0, w, h);
    const img = ctx.getImageData(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = fbm((x / w) * 12, (y / h) * 6, 4, 3);
        const idx = (y * w + x) * 4;
        const v = 90 + n * 85;
        img.data[idx] = v + 6;
        img.data[idx + 1] = v + 2;
        img.data[idx + 2] = v - 3;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Craters
    for (let i = 0; i < 65; i++) {
      const cx = hash2D(i, 1, 5) * w;
      const cy = hash2D(i, 2, 5) * h;
      const r = 3 + hash2D(i, 3, 5) * 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(55,52,48,${0.25 + hash2D(i, 4, 5) * 0.25})`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(205,200,190,0.32)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  } else if (id === 'venus') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const swirl = fbm(u * 6 + Math.sin(v * Math.PI * 5) * 0.35, v * 8, 4, 21);
        const band = 0.5 + 0.5 * Math.sin((v * 14 + swirl * 2.2) * Math.PI);
        const t = band * 0.55 + swirl * 0.45;
        const idx = (y * w + x) * 4;
        img.data[idx] = 175 + t * 72;
        img.data[idx + 1] = 128 + t * 78;
        img.data[idx + 2] = 62 + t * 65;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (id === 'earth') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const lat = Math.abs(y / h - 0.5) * 2;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const cont = fbm(u * 5.2, v * 3.1, 5, 42);
        const detail = fbm(u * 14, v * 9, 3, 99);
        const elev = cont * 0.8 + detail * 0.2;
        const idx = (y * w + x) * 4;

        if (lat > 0.86 - detail * 0.08) {
          // Polar ice caps
          img.data[idx] = 228;
          img.data[idx + 1] = 238;
          img.data[idx + 2] = 248;
        } else if (elev > 0.515) {
          // Continents (green lowlands -> ochre highlands -> snowy peaks)
          const hNorm = (elev - 0.515) / 0.35;
          if (lat < 0.32 && detail > 0.56) {
            // Desert / savanna belt
            img.data[idx] = 172 + hNorm * 35;
            img.data[idx + 1] = 148 + hNorm * 22;
            img.data[idx + 2] = 92 + hNorm * 18;
          } else if (hNorm > 0.72) {
            img.data[idx] = 185;
            img.data[idx + 1] = 190;
            img.data[idx + 2] = 195;
          } else {
            img.data[idx] = 26 + hNorm * 65;
            img.data[idx + 1] = 88 + hNorm * 68;
            img.data[idx + 2] = 44 + hNorm * 22;
          }
        } else {
          // Deep oceans with coastal turquoise shelves
          const depth = Math.max(0, Math.min(1, elev / 0.515));
          const coast = depth > 0.88 ? (depth - 0.88) / 0.12 : 0;
          img.data[idx] = 6 + depth * 18 + coast * 28;
          img.data[idx + 1] = 28 + depth * 64 + coast * 72;
          img.data[idx + 2] = 76 + depth * 110 + coast * 42;
        }
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (id === 'mars') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const lat = Math.abs(y / h - 0.5) * 2;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n = fbm(u * 7, v * 4, 5, 19);
        const darkRegion = n < 0.43 ? (0.43 - n) * 1.8 : 0;
        const idx = (y * w + x) * 4;
        if (lat > 0.91 - n * 0.05) {
          img.data[idx] = 232;
          img.data[idx + 1] = 224;
          img.data[idx + 2] = 216;
        } else {
          img.data[idx] = Math.max(60, 185 + n * 48 - darkRegion * 95);
          img.data[idx + 1] = Math.max(30, 82 + n * 35 - darkRegion * 50);
          img.data[idx + 2] = Math.max(20, 48 + n * 24 - darkRegion * 32);
        }
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Subtle dark canyon scar
    ctx.strokeStyle = 'rgba(72, 28, 18, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h * 0.52);
    ctx.quadraticCurveTo(w * 0.42, h * 0.56, w * 0.56, h * 0.5);
    ctx.stroke();
  } else if (id === 'jupiter') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const turb = fbm(u * 8, v * 16, 4, 71) * 0.045;
        const band = Math.sin((v + turb) * Math.PI * 16);
        const band2 = Math.cos((v * 2 + turb) * Math.PI * 6);
        const mix = 0.5 + band * 0.3 + band2 * 0.2;
        const idx = (y * w + x) * 4;
        // Alternate cream, ochre, rust, slate
        img.data[idx] = 152 + mix * 84;
        img.data[idx + 1] = 108 + mix * 92;
        img.data[idx + 2] = 74 + mix * 76;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Great Red Spot
    ctx.save();
    ctx.translate(w * 0.58, h * 0.63);
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
    grad.addColorStop(0, '#B84426');
    grad.addColorStop(0.55, '#CF6A3E');
    grad.addColorStop(1, 'rgba(207, 106, 62, 0)');
    ctx.scale(1.6, 0.9);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (id === 'saturn') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const turb = fbm(u * 5, v * 10, 3, 53) * 0.025;
        const band = Math.sin((v + turb) * Math.PI * 14);
        const fine = Math.cos((v + turb) * Math.PI * 28) * 0.25;
        const t = 0.5 + band * 0.28 + fine * 0.14;
        const polar = Math.abs(v - 0.5) * 2;
        const shade = 1 - Math.pow(polar, 3.2) * 0.22;
        const idx = (y * w + x) * 4;
        img.data[idx] = (182 + t * 56) * shade;
        img.data[idx + 1] = (158 + t * 52) * shade;
        img.data[idx + 2] = (108 + t * 44) * shade;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (id === 'uranus') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const n = fbm((x / w) * 4, v * 6, 3, 88);
        const band = Math.sin(v * Math.PI * 8) * 0.08 + n * 0.12;
        const idx = (y * w + x) * 4;
        img.data[idx] = 132 + band * 60;
        img.data[idx + 1] = 216 + band * 32;
        img.data[idx + 2] = 230 + band * 24;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else if (id === 'neptune') {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const n = fbm(u * 6, v * 12, 4, 127);
        const band = Math.sin((v + n * 0.03) * Math.PI * 10);
        const streak = n > 0.72 && Math.abs(v - 0.38) < 0.18 ? 0.35 : 0;
        const idx = (y * w + x) * 4;
        img.data[idx] = 28 + (band * 0.5 + 0.5) * 32 + streak * 130;
        img.data[idx + 1] = 72 + (band * 0.5 + 0.5) * 68 + streak * 130;
        img.data[idx + 2] = 175 + (band * 0.5 + 0.5) * 68 + streak * 65;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Dark vortex spot
    ctx.save();
    ctx.translate(w * 0.34, h * 0.58);
    ctx.scale(1.4, 0.85);
    ctx.fillStyle = 'rgba(18, 36, 108, 0.6)';
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = finalizeTexture(canvas, true);
  textureCache.set(id, tex);
  return tex;
}

export function getEarthCloudsTexture() {
  const key = 'earth-clouds';
  if (textureCache.has(key)) return textureCache.get(key);
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = fbm((x / w) * 8, (y / h) * 4, 5, 313);
      const alpha = n > 0.5 ? Math.min(220, ((n - 0.5) / 0.38) * 235) : 0;
      const idx = (y * w + x) * 4;
      img.data[idx] = 244;
      img.data[idx + 1] = 248;
      img.data[idx + 2] = 255;
      img.data[idx + 3] = alpha;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = finalizeTexture(canvas, true);
  textureCache.set(key, tex);
  return tex;
}

export function getRingTexture(faint = false) {
  const key = faint ? 'ring-faint' : 'ring-saturn';
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < size; x++) {
    const t = x / size;
    if (faint) {
      const a = Math.sin(t * Math.PI) * (0.12 + 0.14 * Math.sin(t * 28));
      ctx.fillStyle = `rgba(175, 225, 240, ${Math.max(0, a)})`;
    } else {
      // Saturn rings with Cassini Division gap around 0.62 - 0.68
      let alpha = 0;
      let r = 218;
      let g = 196;
      let b = 148;
      if (t > 0.04 && t < 0.96) {
        const wave = 0.72 + 0.28 * Math.sin(t * 95);
        const fine = 0.85 + 0.15 * Math.cos(t * 220);
        if (t > 0.60 && t < 0.665) {
          alpha = 0.08;
        } else if (t < 0.22) {
          alpha = (t / 0.22) * 0.42 * wave;
          r = 165;
          g = 152;
          b = 128;
        } else if (t < 0.60) {
          alpha = 0.88 * wave * fine;
        } else {
          alpha = 0.66 * wave * fine;
          r = 200;
          g = 186;
          b = 150;
        }
      }
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
    }
    ctx.fillRect(x, 0, 1, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getGlowTexture() {
  const key = 'sun-glow';
  if (textureCache.has(key)) return textureCache.get(key);
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 240, 185, 0.95)');
  grad.addColorStop(0.25, 'rgba(255, 175, 55, 0.62)');
  grad.addColorStop(0.55, 'rgba(255, 110, 20, 0.22)');
  grad.addColorStop(1, 'rgba(255, 80, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
