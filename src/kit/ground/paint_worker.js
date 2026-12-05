// Paints the ground's two layer arrays off the main thread while the world
// builds (z-final I2): the same paint.js recipes, on OffscreenCanvas, with the
// meadow layer drawn from the classic meadow field (groundField(6), the canvas
// groundTextures(6) wraps on the page). layers.js starts one per layer set and
// takes the bytes if they land before three first uploads the textures;
// otherwise it paints them on the page as before.
//
// The layer ids come in the worker's name ('ground-layers:earth,meadow,…'),
// not in a message: a message to a worker waits for the page's thread, which
// is busy building the world, so the worker paints as soon as it runs.
import { paintArrays } from './paint.js?v=20261116a';
import { groundField } from '../../texture_fields.js?v=20261116a';

// The first raster call on a worker canvas waits for the page's thread (a
// one-time setup), so make it now, while Game.init() waits for 'started' with
// that thread idle; every canvas call after it runs while the world builds.
try {
  const warm = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  warm.putImageData(warm.createImageData(1, 1), 0, 0);
} catch (error) { /* painting below reports any real failure */ }
// running: the page may now go on with its long build
self.postMessage({ started: true });
try {
  const need = new Set(String(self.name).replace(/^ground-layers:/, '').split(',').filter(Boolean));
  const { alb, nor } = paintArrays(need, { meadow: () => groundField(6).canvas });
  self.postMessage({ alb, nor }, [alb.buffer, nor.buffer]);
} catch (error) {
  self.postMessage({ error: String(error && error.message || error) });
}
