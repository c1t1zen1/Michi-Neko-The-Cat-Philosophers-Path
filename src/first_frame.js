import * as THREE from 'three';

/**
 * First-frame warm-up (z-final I2).
 *
 * three builds a material's program the first time it draws with it and then
 * waits for the GPU to link it before drawing, so the first frame runs link,
 * paint a texture, link, upload… one step after another on the main thread
 * while the GPU process mostly idles between them. This arms a one-shot hook
 * on `renderer.render`: on the first render of `scene` through `camera` (the
 * composer's RenderPass, with its render target bound, so every program is
 * exactly the one that frame uses), it first issues the programs for every
 * object that frame draws (the visibility, layer and frustum tests of three's
 * projectObject) and flushes, so the GPU process links them all while the
 * main thread paints and uploads their textures; the render then finds them
 * linked or nearly so. It draws the same frame: the same programs (the
 * program count after the frame is unchanged), the same textures, in the same
 * order. A failure anywhere falls through to the plain render.
 */
export function warmFirstFrame(renderer, scene, camera) {
  if (!renderer || typeof renderer.compile !== 'function') return;
  const render = renderer.render;
  renderer.render = function (s, c) {
    if (s === scene && c === camera) {
      renderer.render = render;
      try { warm(renderer, scene, camera); } catch (error) { /* the plain first frame */ }
    }
    return render.apply(this, arguments);
  };
}

const MAP_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'aoMap',
  'bumpMap', 'lightMap', 'displacementMap', 'specularMap', 'gradientMap'];

function warm(renderer, scene, camera) {
  // what renderer.render() does first, so the frustum below is the frame's
  if (scene.matrixWorldAutoUpdate === true) scene.updateMatrixWorld();
  if (camera.parent === null && camera.matrixWorldAutoUpdate === true) camera.updateMatrixWorld();
  const frustum = new THREE.Frustum().setFromProjectionMatrix(
    new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const drawn = [];
  const project = (object) => {
    if (object.visible === false) return;
    if (object.layers.test(camera.layers)) {
      if (object.isLOD) {
        if (object.autoUpdate === true) object.update(camera);
      } else if (object.isSprite) {
        if (!object.frustumCulled || frustum.intersectsSprite(object)) drawn.push(object);
      } else if (object.isMesh || object.isLine || object.isPoints) {
        if (!object.frustumCulled || frustum.intersectsObject(object)) drawn.push(object);
      }
    }
    for (const child of object.children) project(child);
  };
  project(scene);
  // compile(scene, camera, targetScene) prepares the materials of everything
  // `scene.traverse` visits under targetScene's lights: here, only what this
  // frame draws (the whole scene would build programs for hidden things too)
  const materials = renderer.compile({ traverse(fn) { drawn.forEach(fn); }, traverseVisible() {} }, camera, scene);
  renderer.getContext().flush();
  // the textures those programs sample: painted (the kit's deferred maps, the
  // ground layers) and uploaded now, while the GPU process links
  const seen = new Set();
  const upload = (texture) => {
    if (!texture || !texture.isTexture || texture.isRenderTargetTexture || seen.has(texture)) return;
    seen.add(texture);
    renderer.initTexture(texture);
  };
  for (const material of materials) {
    for (const key of MAP_KEYS) upload(material[key]);
    const uniforms = renderer.properties.get(material).uniforms || material.uniforms;
    if (!uniforms) continue;
    for (const uniform of Object.values(uniforms)) {
      if (!uniform) continue;
      if (Array.isArray(uniform.value)) uniform.value.forEach(upload);
      else upload(uniform.value);
    }
  }
}
