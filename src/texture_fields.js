// The procedural painting core of textures.js, with no three.js: seeded hash
// noise, tileable fbm, the canvas plumbing and the classic meadow field.
// textures.js wraps these in three textures; the kit ground's layer worker
// (src/kit/ground/paint_worker.js) paints with them off the main thread
// (z-final I2). Moved verbatim: every generator paints the same pixels.

export function hash2(x, y, seed = 0) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function smooth(t) { return t * t * (3 - 2 * t); }

/** Tileable value noise on a `period` lattice. */
export function valueNoise(x, y, period, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = smooth(xf), v = smooth(yf);
  const p = period;
  const a = hash2(((xi % p) + p) % p, ((yi % p) + p) % p, seed);
  const b = hash2((((xi + 1) % p) + p) % p, ((yi % p) + p) % p, seed);
  const c = hash2(((xi % p) + p) % p, (((yi + 1) % p) + p) % p, seed);
  const d = hash2((((xi + 1) % p) + p) % p, (((yi + 1) % p) + p) % p, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Tileable fractal noise in [0,1]. `scale` = lattice cells across the tile. */
export function fbm(u, v, scale, octaves = 4, seed = 0, gain = 0.5) {
  let amp = 1, sum = 0, norm = 0, freq = scale;
  for (let o = 0; o < octaves; o++) {
    sum += valueNoise(u * freq, v * freq, freq, seed + o * 17) * amp;
    norm += amp;
    amp *= gain;
    freq *= 2;
  }
  return sum / norm;
}

/**
 * A size x size canvas: a DOM canvas on the page (exactly as before), an
 * OffscreenCanvas in a worker (the ground's layer painter, z-final I2). The
 * worker's is a CPU canvas (willReadFrequently): a GPU-backed one gets its GPU
 * context through the page's thread, so it would stall until the world build
 * ends. Opaque pixels written with putImageData read back the same either way.
 */
export function makeCanvas(size) {
  if (typeof document === 'undefined') {
    const c = new OffscreenCanvas(size, size);
    c.getContext('2d', { willReadFrequently: true });   // later getContext('2d') calls return this context
    return c;
  }
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

/** Write an RGB float field (0..1) into a canvas. */
export function fieldToCanvas(size, rgbFn) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const out = [0, 0, 0];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      rgbFn(x, y, out);
      const i = (y * size + x) * 4;
      d[i] = Math.max(0, Math.min(255, out[0] * 255)) | 0;
      d[i + 1] = Math.max(0, Math.min(255, out[1] * 255)) | 0;
      d[i + 2] = Math.max(0, Math.min(255, out[2] * 255)) | 0;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

export function mix3(a, b, t, out) {
  out[0] = a[0] + (b[0] - a[0]) * t;
  out[1] = a[1] + (b[1] - a[1]) * t;
  out[2] = a[2] + (b[2] - a[2]) * t;
  return out;
}

/**
 * The classic meadow ground's field (groundTextures(seed) in textures.js is
 * this canvas and height as a map and normal map): moss, grass, blade light
 * and bare earth over a 512 px tile. Also the kit ground's meadow layer, which
 * its worker paints from here.
 */
export function groundField(seed = 6) {
  const size = 512;
  const height = new Float32Array(size * size);
  const moss = [0.30, 0.45, 0.21];
  const grass = [0.45, 0.60, 0.29];
  const light = [0.60, 0.72, 0.36];
  const earth = [0.46, 0.37, 0.24];
  const out = [0, 0, 0];
  const canvas = fieldToCanvas(size, (x, y, o) => {
    const u = x / size, v = y / size;
    const macro = fbm(u, v, 3, 4, seed);
    const clump = fbm(u, v, 12, 3, seed + 2);
    const blades = fbm(u + macro * 0.05, v, 90, 2, seed + 4);
    const bare = Math.max(0, fbm(u, v, 5, 3, seed + 9) - 0.7) * 3;
    height[y * size + x] = clump * 0.5 + blades * 0.5;
    mix3(moss, grass, smooth(clump), out);
    mix3(out, light, Math.max(0, blades - 0.55) * 1.6, out);
    mix3(out, earth, Math.min(1, bare), out);
    const shade = 0.92 + (macro - 0.5) * 0.22;
    o[0] = out[0] * shade; o[1] = out[1] * shade; o[2] = out[2] * shade;
  });
  return { canvas, height, size };
}
