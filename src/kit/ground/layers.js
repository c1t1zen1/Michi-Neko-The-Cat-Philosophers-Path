// The painted ground layers (promoted from labs/ground/js/paint.js, lab 01):
// seven 256 px tiles painted at load time with ragged Canvas2D dabs, big
// shapes first and grit last (Kazuo Oga's order), each with its height in
// alpha, packed into two DataArrayTextures: albedo + height, and slope (RG)
// + cavity (B) for the normals. Every dab wraps, so tiles repeat.
//
// One change from the lab: the meadow floor is the game's own
// groundTextures(6) unmodified (the lab multiplied it by a thatch colour),
// because in the valley the vertex tint the classic ground used is put back
// on it in the shader, so far from any path the ground reads as it always did.
//
// The pair is painted once per KitMaterials set (the kit's shared state) and
// never disposed by an instance (userData.kit, like the lanterns' washi).
//
// Painted on first upload (ruling R66, b1-build-budget): the two textures are
// made at once, but their pixels are painted and packed the first time three
// reads `image.data`, which is when it uploads them for the first frame that
// draws the ground. The world build no longer waits on the painting; the bytes
// are the same (packLayers is the former pack loop, verbatim; the unit test
// tools/b1_build_budget_test.mjs holds it to that loop as an oracle).
//
// Painted beside the build (z-final I2): where the page can run a module
// worker with OffscreenCanvas, paint_worker.js paints the same bytes (paint.js,
// the same recipes) on another thread while the world builds: the ground family
// starts the valley's pair as it loads (paintLayersAhead), Game.init() lets the
// worker start before the build and holds the first frame until the bytes land
// (besideBuild in ../materials.js). The first read then takes them; if they
// have not landed (no worker, a worker error, a read before the first frame),
// it paints them here.
import * as THREE from 'three';
import { groundTextures } from '../../textures.js?v=20261116a';
import { N, LAYERS, packLayers, paintArrays } from './paint.js?v=20261116a';
import { besideBuild } from '../materials.js?v=20261116a';

export { LAYERS, packLayers };

/**
 * The two layer textures for `need`. Their `image.data` is painted and packed
 * on its first read (three's first upload of either texture), once for both.
 */
function paintLayers(need, km) {
  const L = LAYERS.length;
  let arrays = null;
  const id = layerId(need);
  const job = _ahead.get(id) || paintInWorker(need);
  _ahead.delete(id);
  const paint = () => {
    if (arrays) return arrays;
    if (job) job.stop();
    arrays = (job && job.arrays) || paintArrays(need, { meadow: () => groundTextures(6).map.image });
    return arrays;
  };
  const mk = (key, srgb) => {
    const tex = new THREE.DataArrayTexture(null, N, N, L);
    const image = tex.image;
    Object.defineProperty(image, 'data', {
      enumerable: true, configurable: true,
      get: () => paint()[key],
      set: (value) => { Object.defineProperty(image, 'data', { value, writable: true, enumerable: true, configurable: true }); }
    });
    tex.format = THREE.RGBAFormat;
    tex.type = THREE.UnsignedByteType;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 4;
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.userData.kit = true;
    tex.needsUpdate = true;
    return tex;
  };
  return { alb: mk('alb', true), nor: mk('nor', false) };
}

/**
 * Start paint_worker.js on `need`, or return null where the page cannot run
 * it. `job.started` settles when the worker runs (or fails), `job.arrays` is
 * filled when its bytes land and `job.done` settles then (or on any failure);
 * the job is registered beside the build so the game waits on both.
 * `job.stop()` ends the worker once the bytes are taken.
 */
function paintInWorker(need) {
  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || typeof ImageData === 'undefined') return null;
  let worker;
  try {
    worker = new Worker(new URL('./paint_worker.js?v=20261116a', import.meta.url), { type: 'module', name: 'ground-layers:' + [...need].join(',') });
  } catch (error) {
    return null;
  }
  const job = { arrays: null, stop: () => {} };
  let began;
  job.started = new Promise((resolve) => { began = resolve; });
  job.done = new Promise((resolve) => {
    const finish = (arrays) => {
      if (arrays && !job.stopped) job.arrays = arrays;
      job.stop();
      began();
      resolve();
    };
    job.stop = () => { job.stopped = true; worker.terminate(); };
    worker.onmessage = (event) => {
      const data = event.data || {};
      if (data.started) began();
      else finish(data.alb && data.nor ? data : null);
    };
    worker.onerror = (event) => { if (event && event.preventDefault) event.preventDefault(); finish(null); };
    worker.onmessageerror = () => finish(null);
  });
  return besideBuild(job);
}

const layerId = (need) => [...need].sort().join(',');
const _ahead = new Map();   // layer id → a worker job no kit set has taken yet

/**
 * Start painting `need` now, ahead of the first groundLayers() call that asks
 * for it (which takes the job over). The ground family calls this as it loads,
 * in the kit preload, so the worker has the whole world build to paint the
 * valley's pair rather than the part after the ground is built (z-final I2).
 * A no-op where no worker can run, or when that set is already under way.
 */
export function paintLayersAhead(need = VALLEY_LAYERS) {
  const id = layerId(need);
  if (_ahead.has(id)) return;
  const job = paintInWorker(new Set(need));
  if (job) _ahead.set(id, job);
}

// What the valley paints: earth, the meadow floor, moss, gravel (the road's
// stones are procedural). Sand, tataki and needles are only for fields that
// paint them (none in the valley today), so they are not painted unless asked.
export const VALLEY_LAYERS = Object.freeze(['earth', 'meadow', 'moss', 'gravel']);

// One pair per KitMaterials set and layer list (or one module-wide set without a kit set).
const _layers = new WeakMap();
const _solo = {};
/** The painted layer arrays, shared by every ground surface of a kit set. */
export function groundLayers(km, need = VALLEY_LAYERS) {
  const key = km && typeof km === 'object' ? km : _solo;
  let bag = _layers.get(key);
  if (!bag) { bag = new Map(); _layers.set(key, bag); }
  const id = layerId(need);
  if (!bag.has(id)) bag.set(id, paintLayers(new Set(need), key === _solo ? null : key));
  return bag.get(id);
}
