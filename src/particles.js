import * as THREE from 'three';
import { CLASSIC_ASSETS, isAssetInstance, scopeAssets } from './kit/runtime.js?v=20261205a';
import { KIT_TABLES } from './countryside.js?v=20261205a';

// Asset routing (BUILD_GUIDE_FABLE §3.4, Integrator rulings R12 / R18): each
// system runs a layout step (its Math.random() spawn draws, in the original
// order — runtime effects keep their classic randomness exactly) and routes
// its classic mesh step through placeAsset(). The spawn arrays are layout
// data the classic update() drives; a kit system binds its `points` (or
// `lines`) part to the same handle, so the same simulation moves it.

export class Particles {
  constructor(scene, options = {}) {
    this.scene = scene;
    // The kit runtime (main.js hands it in); without one the classic builders
    // run. Particles build with their own materials: the shared kit tables (MAT + textures).
    this.assets = scopeAssets(options.assets, KIT_TABLES);
    this.time = 0;
    // Handles a kit system drives (petals, rain, snow ...). Those, and only those,
    // slow down under the reduce-motion comfort setting; classic motion is untouched.
    this.kitHandles = new Set();
    this.godRays = [];
    this.buildPetals();
    this.buildFireflies();
    this.buildMotes();
    this.buildRiverPetals();
    this.buildSnow();
    this.buildRain();
    this.buildGodRays();
    this.setBudget(1);
  }

  /**
   * Classic: `classicFn()` builds the system. Kit: the instance's group goes
   * into the scene at the layout's place, its footprint (by default the
   * layout's) is registered through registerFootprint(), and the handles
   * named in `layout.bind` come from its parts.
   */
  placeAsset(id, layout, classicFn, parent = this.scene) {
    const out = (this.assets || CLASSIC_ASSETS).build(id, layout, classicFn);
    if (!isAssetInstance(out)) return out;
    const g = out.group;
    if (layout.x !== undefined) g.position.set(layout.x, layout.y || 0, layout.z || 0);
    if (layout.ry) g.rotation.y = layout.ry;
    parent.add(g);
    this.registerFootprint(out.footprint || layout.footprint, g);
    for (const [field, part] of Object.entries(layout.bind || {})) {
      this[field] = (out.parts && out.parts[part]) || (out.sockets && out.sockets[part]) || null;
      this.kitHandles.add(field);
    }
    return out;
  }

  /**
   * How much of their motion kit weather keeps: CALM (0.3) while the comfort
   * setting is on (Game.applyComfort() toggles body.reduce-motion), else 1. The kit twin is reducedMotion()/CALM in kit/shared/weather/sprites.js (not imported here: classic must not load the kit).
   * Classic systems never read it.
   */
  motionScale() {
    if (!this.kitHandles.size) return 1;
    try { return document.body && document.body.classList.contains('reduce-motion') ? 0.3 : 1; } catch (e) { return 1; }
  }

  /** `godRays` entries become the records updateGodRays() drives (`mesh` is the card). */
  registerFootprint(fp, mesh) {
    if (!fp) return;
    for (const r of fp.godRays || []) this.godRays.push({ mesh, baseX: r.baseX, phase: r.phase, w: r.w });
  }

  /**
   * Quality-tier lever: cap each particle system's live count.
   *
   * The draw range keeps the GPU from rasterising what the tier dropped, and
   * the per-system `*Active` counts keep the JS simulation loops and the
   * buffer uploads to the same prefix — a draw range alone left the CPU
   * simulating (and re-uploading) every particle the tier had just cut.
   * Rain counts vertices in pairs: its buffer holds two per streak.
   */
  setBudget(fraction) {
    const f = THREE.MathUtils.clamp(fraction, 0.1, 1);
    this.budget = f;
    const cap = (obj, vertsPer) => {
      if (!obj || !obj.geometry || !obj.geometry.attributes.position) return 0;
      const items = obj.geometry.attributes.position.count / vertsPer;
      const live = Math.max(1, Math.floor(items * f));
      obj.geometry.setDrawRange(0, live * vertsPer);
      return live;
    };
    // God-ray cards are large additive quads: their cost is overdraw, not
    // geometry, so the lever hides whole cards rather than shrinking them.
    if (this.godRays) {
      const live = Math.max(1, Math.round(this.godRays.length * f));
      for (let i = 0; i < this.godRays.length; i++) this.godRays[i].mesh.visible = i < live;
      this.godRayActive = live;
    }
    this.petalActive = cap(this.petals, 1);
    this.fireflyActive = cap(this.fireflies, 1);
    this.moteActive = cap(this.motes, 1);
    this.riverActive = cap(this.riverPetals, 1);
    this.snowActive = cap(this.snow, 1);
    this.rainActive = cap(this.rain, 2);
  }

  /**
   * Flag an attribute for upload, restricted to the live prefix. Feature-
   * detected because three renamed this API mid-r15x; without either method
   * the assignment below still forces a correct (if whole-buffer) upload.
   */
  uploadRange(attr, vertexCount) {
    const count = vertexCount * attr.itemSize;
    if (attr.addUpdateRange) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, count);
    } else if (attr.updateRange) {
      attr.updateRange.offset = 0;
      attr.updateRange.count = count;
    }
    attr.needsUpdate = true;
  }

  /**
   * Volumetric-feeling god ray shafts: tall faint gradient cards angled with
   * the sun, dotted through the treeline and shrine grove. Opacity rises in
   * golden hour and misty weather so light feels like it's pouring through
   * the canopy rather than sitting flat on it.
   */
  buildGodRays() {
    const layout = this.layoutGodRays();
    const tex = this.godRayTexture();
    this.godRays = [];
    for (const ray of layout.rays) this.placeAsset('god-rays', ray, () => this.meshGodRayClassic(ray, tex));
    return layout;
  }

  /** Twelve shafts: [x, z, height, width] and each card's starting turn and breathing phase. */
  layoutGodRays() {
    // [x, z, height, width] around groves, torii approach, and river willows
    const spots = [
      [2.2, -19.5, 12, 3.2], [-9.5, -25, 11, 2.6], [8.5, -28, 12, 3.0],
      [-11.5, -3.5, 9, 2.2], [6, 11, 9, 2.4], [-7, 9, 8, 2.0],
      [29, -19, 13, 3.6], [31, -22, 11, 2.8], [-31, -13, 12, 3.2],
      [24, 13.5, 9, 2.2], [-7, 31, 8, 2.6], [15, 31.5, 9, 2.4]
    ];
    const rays = spots.map(([x, z, h, w], i) => {
      const ry = Math.random() * Math.PI;
      const phase = Math.random() * 6.28;
      return { index: i, name: `God Ray ${i + 1}`, x, y: h * 0.5, z, ry, height: h, width: w, footprint: { godRays: [{ baseX: x, phase, w }] } };
    });
    return { rays };
  }

  godRayTexture() {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(255, 214, 150, 0.55)');
    g.addColorStop(0.5, 'rgba(255, 200, 130, 0.22)');
    g.addColorStop(1, 'rgba(255, 190, 120, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 128);
    // Feather the horizontal edges so the shaft has no hard borders
    const edge = ctx.createLinearGradient(0, 0, 32, 0);
    edge.addColorStop(0, 'rgba(0,0,0,1)');
    edge.addColorStop(0.25, 'rgba(0,0,0,0)');
    edge.addColorStop(0.75, 'rgba(0,0,0,0)');
    edge.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, 32, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  meshGodRayClassic(L, tex) {
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    const card = new THREE.Mesh(new THREE.PlaneGeometry(L.width, L.height), mat);
    card.name = L.name;
    card.position.set(L.x, L.y, L.z);
    card.rotation.y = L.ry;
    card.renderOrder = 3;
    this.scene.add(card);
    this.registerFootprint(L.footprint, card);
    return card;
  }

  updateGodRays(dt, sky, playerPos) {
    if (!this.godRays) return;
    const sunUp = sky ? Math.max(0, sky.sunDir.y) : 1;
    const golden = sky ? sunUp * Math.exp(-Math.max(0, sky.sunDir.y) * 2.8) : 0;
    const misty = sky && (sky.weather === 'mist' || sky.weather === 'cloudy') ? sky.weatherBlend * 0.5 : 0;
    const strength = Math.min(0.42, golden * 0.55 + misty * 0.35);
    const sunYaw = sky ? Math.atan2(sky.sunDir.x, sky.sunDir.z) : 0;
    for (const ray of this.godRays) {
      if (!ray.mesh.visible) continue;
      // Lean shafts away from the sun azimuth and gently breathe
      ray.mesh.rotation.y = sunYaw + Math.PI * 0.5 + Math.sin(this.time * 0.22 + ray.phase) * 0.07;
      ray.mesh.rotation.z = 0.24 + Math.sin(this.time * 0.17 + ray.phase) * 0.02;
      ray.mesh.position.x = ray.baseX + Math.sin(this.time * 0.12 + ray.phase) * 0.4;
      if (ray.mesh.material) ray.mesh.material.opacity = strength * (0.75 + Math.sin(this.time * 0.5 + ray.phase) * 0.25);
    }
  }

  /** Rain streaks: vertical line segments that follow the player. */
  buildRain() {
    const layout = this.layoutRain();
    this.rainCount = layout.count;
    this.rainSeeds = layout.seeds;
    const out = this.placeAsset('rain', layout, () => this.meshRainClassic(layout));
    if (isAssetInstance(out) && this.rain) this.rainMat = this.rain.material;
    return out;
  }

  /** Each streak: seed, fall speed, length scale, then where it starts (two vertices, 0.4 m apart). */
  layoutRain() {
    const count = 1100;
    const pos = new Float32Array(count * 2 * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      seeds[i * 3] = Math.random() * 100;
      seeds[i * 3 + 1] = 17 + Math.random() * 9;      // fall speed m/s
      seeds[i * 3 + 2] = 0.55 + Math.random() * 0.45; // streak length scale
      const x = (Math.random() - 0.5) * 44;
      const y = Math.random() * 16;
      const z = (Math.random() - 0.5) * 44;
      pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z;
      pos[i * 6 + 3] = x; pos[i * 6 + 4] = y + 0.4; pos[i * 6 + 5] = z;
    }
    return { index: 0, x: 0, y: 0, z: 0, count, positions: pos, seeds, bind: { rain: 'lines' }, footprint: {} };
  }

  meshRainClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xaac8e8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true
    });
    this.rain = new THREE.LineSegments(geo, this.rainMat);
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.scene.add(this.rain);
    return this.rain;
  }

  updateRain(dt, playerPos, sky) {
    if (!this.rain || !this.rainMat) return;
    // Rain amount blends between outgoing/incoming weather states
    let rainAmt = 0;
    if (sky) {
      const isR = (w) => (w === 'rain' ? 1 : 0);
      const from = isR(sky.weather);
      const to = isR(sky.targetWeather != null ? sky.targetWeather : sky.weather);
      const b = typeof sky.weatherBlend === 'number' ? sky.weatherBlend : 1;
      rainAmt = from * (1 - b) + to * b;
    }
    const targetOpacity = rainAmt * 0.34;
    this.rainMat.opacity += (targetOpacity - this.rainMat.opacity) * Math.min(1, dt * 2.2);
    this.rain.visible = this.rainMat.opacity > 0.01;
    if (!this.rain.visible) return;

    const sp = this.rain.geometry.attributes.position;
    const cx = playerPos ? playerPos.x : 0;
    const cz = playerPos ? playerPos.z : 0;
    const windX = 2.4;

    for (let i = 0; i < this.rainActive; i++) {
      const speed = this.rainSeeds[i * 3 + 1];
      const lenScale = this.rainSeeds[i * 3 + 2];
      let x = sp.getX(i * 2);
      let y = sp.getY(i * 2);
      let z = sp.getZ(i * 2);

      y -= speed * dt;
      x += windX * dt;

      if (y < 0 || Math.abs(x - cx) > 26 || Math.abs(z - cz) > 26) {
        x = cx + (Math.random() - 0.5) * 46;
        z = cz + (Math.random() - 0.5) * 46;
        y = 12 + Math.random() * 7;
      }
      const len = speed * 0.032 * lenScale;
      sp.setXYZ(i * 2, x, y, z);
      sp.setXYZ(i * 2 + 1, x - windX * 0.02, y + len, z);
    }
    this.uploadRange(sp, this.rainActive * 2);
  }

  buildRiverPetals() {
    const layout = this.layoutRiverPetals();
    this.riverSeeds = layout.seeds;
    return this.placeAsset('river-petals', layout, () => this.meshRiverPetalsClassic(layout));
  }

  /** Petal rafts strung along the river: x, lane offset, then seed and drift speed. */
  layoutRiverPetals() {
    const count = 90;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -55 + Math.random() * 120;
      pos[i * 3 + 1] = 0.05;
      pos[i * 3 + 2] = 29.5 + (Math.random() - 0.5) * 5.5;
      seeds[i * 2] = Math.random() * 100;
      seeds[i * 2 + 1] = 0.6 + Math.random() * 0.8;
    }
    return { index: 0, x: 0, y: 0, z: 0, count, positions: pos, seeds, bind: { riverPetals: 'points' }, footprint: {} };
  }

  meshRiverPetalsClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.petalTexture(),
      size: 0.14,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      sizeAttenuation: true
    });
    this.riverPetals = new THREE.Points(geo, mat);
    this.riverPetals.name = 'River Petals';
    this.riverPetals.frustumCulled = false;
    this.scene.add(this.riverPetals);
    return this.riverPetals;
  }

  petalTexture() {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(248, 190, 205, 1)';
    ctx.beginPath();
    ctx.ellipse(16, 16, 10, 6, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 225, 235, 0.9)';
    ctx.beginPath();
    ctx.ellipse(14, 14, 6, 3.5, 0.6, 0, Math.PI * 2);
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  glowTexture(color = '255, 220, 150') {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    g.addColorStop(0, `rgba(${color}, 1)`);
    g.addColorStop(0.4, `rgba(${color}, 0.4)`);
    g.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }

  buildPetals() {
    const layout = this.layoutPetals();
    this.petalSeeds = layout.seeds;
    return this.placeAsset('falling-petals', layout, () => this.meshPetalsClassic(layout));
  }

  /** Falling petals over the valley: start position, then sway seed, fall speed and phase. */
  layoutPetals() {
    const count = 350;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 70;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 70;
      seeds[i * 3] = Math.random() * 100;
      seeds[i * 3 + 1] = 0.4 + Math.random() * 0.7;
      seeds[i * 3 + 2] = Math.random() * Math.PI * 2;
    }
    return { index: 0, x: 0, y: 0, z: 0, count, positions: pos, seeds, bind: { petals: 'points' }, footprint: {} };
  }

  meshPetalsClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.petalTexture(),
      size: 0.16,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      sizeAttenuation: true
    });
    this.petals = new THREE.Points(geo, mat);
    this.petals.name = 'Falling Petals';
    this.petals.frustumCulled = false;
    this.scene.add(this.petals);
    return this.petals;
  }

  buildFireflies() {
    const layout = this.layoutFireflies();
    this.fireflySeeds = layout.seeds;
    const out = this.placeAsset('fireflies', layout, () => this.meshFirefliesClassic(layout));
    if (isAssetInstance(out) && this.fireflies) this.fireflyMat = this.fireflies.material;
    return out;
  }

  /** Fireflies over five meadow zones: start position, then seed, speed and their resting height. */
  layoutFireflies() {
    const count = 70;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    const zones = [[-24, 14], [10, 26], [0, 31], [26, 4], [0, -26]];
    for (let i = 0; i < count; i++) {
      const [zx, zz] = zones[i % zones.length];
      pos[i * 3] = zx + (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = 0.4 + Math.random() * 1.6;
      pos[i * 3 + 2] = zz + (Math.random() - 0.5) * 12;
      seeds[i * 3] = Math.random() * 100;
      seeds[i * 3 + 1] = 0.5 + Math.random();
      seeds[i * 3 + 2] = pos[i * 3 + 1];
    }
    return { index: 0, x: 0, y: 0, z: 0, count, zones, positions: pos, seeds, bind: { fireflies: 'points' }, footprint: {} };
  }

  meshFirefliesClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    this.fireflyMat = new THREE.PointsMaterial({
      map: this.glowTexture('255, 230, 140'),
      size: 0.28,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    this.fireflies = new THREE.Points(geo, this.fireflyMat);
    this.fireflies.name = 'Fireflies';
    this.fireflies.frustumCulled = false;
    this.scene.add(this.fireflies);
    return this.fireflies;
  }

  buildMotes() {
    const layout = this.layoutMotes();
    this.moteSeeds = layout.seeds;
    return this.placeAsset('dust-motes', layout, () => this.meshMotesClassic(layout));
  }

  /** Dust motes in the light: start position, then seed and drift speed. */
  layoutMotes() {
    const count = 140;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = 0.3 + Math.random() * 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
      seeds[i * 2] = Math.random() * 100;
      seeds[i * 2 + 1] = 0.2 + Math.random() * 0.5;
    }
    return { index: 0, x: 0, y: 0, z: 0, count, positions: pos, seeds, bind: { motes: 'points' }, footprint: {} };
  }

  meshMotesClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTexture('255, 240, 210'),
      size: 0.09,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    this.motes = new THREE.Points(geo, mat);
    this.motes.name = 'Dust Motes';
    this.motes.frustumCulled = false;
    this.scene.add(this.motes);
    return this.motes;
  }

  snowTexture() {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 14);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.35, 'rgba(235, 245, 255, 0.7)');
    g.addColorStop(0.8, 'rgba(215, 235, 255, 0.2)');
    g.addColorStop(1, 'rgba(200, 225, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }

  buildSnow() {
    const layout = this.layoutSnow();
    this.snowSeeds = layout.seeds;
    const out = this.placeAsset('snow', layout, () => this.meshSnowClassic(layout));
    if (isAssetInstance(out) && this.snow) this.snowMat = this.snow.material;
    return out;
  }

  /** Snowflakes: start position, then seed, fall speed and flutter. */
  layoutSnow() {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = Math.random() * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      seeds[i * 3] = Math.random() * 100;
      seeds[i * 3 + 1] = 0.65 + Math.random() * 0.75; // Soft gentle fall speed (0.65 - 1.4 m/s)
      seeds[i * 3 + 2] = 0.6 + Math.random() * 0.8;  // Flutter amp
    }
    return { index: 0, x: 0, y: 0, z: 0, count, positions: pos, seeds, bind: { snow: 'points' }, footprint: {} };
  }

  meshSnowClassic(L) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(L.positions, 3));
    this.snowMat = new THREE.PointsMaterial({
      map: this.snowTexture(),
      color: 0xffffff,
      size: 0.32,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });
    this.snow = new THREE.Points(geo, this.snowMat);
    this.snow.name = 'Snowfall';
    this.snow.frustumCulled = false;
    this.scene.add(this.snow);
    return this.snow;
  }

  updateSnow(dt, playerPos, sky) {
    if (!this.snow || !this.snowMat) return;
    const snowing = sky && (sky.weather === 'snow' || (sky.weather === 'cloudy' && sky.weatherBlend > 0.6));
    const target = snowing ? 0.85 : 0;
    this.snowMat.opacity += (target - this.snowMat.opacity) * dt * 1.5;

    // Park the whole system in clear weather, the way rain already does:
    // simulating and re-uploading 900 invisible flakes every frame is the
    // single largest slice of the particle budget, and it runs most of the
    // game. Snow only recycles a flake when it lands, so unlike rain it
    // cannot walk itself back to the player — reseed on the way in.
    const wasVisible = this.snow.visible;
    this.snow.visible = this.snowMat.opacity > 0.01;
    if (!this.snow.visible) return;
    if (!wasVisible) this.reseedSnow(playerPos);

    const sp = this.snow.geometry.attributes.position;
    const cx = playerPos ? playerPos.x : 0;
    const cz = playerPos ? playerPos.z : 0;
    const t = this.time;

    for (let i = 0; i < this.snowActive; i++) {
      const seed = this.snowSeeds[i * 3];
      const fallSpeed = this.snowSeeds[i * 3 + 1];
      const amp = this.snowSeeds[i * 3 + 2];

      let x = sp.getX(i) + Math.sin(t * 1.4 + seed) * dt * 0.55 * amp;
      let y = sp.getY(i) - fallSpeed * dt;
      let z = sp.getZ(i) + Math.cos(t * 1.1 + seed * 1.3) * dt * 0.45 * amp;

      if (y < 0.05) {
        y = 18 + Math.random() * 5;
        x = cx + (Math.random() - 0.5) * 75;
        z = cz + (Math.random() - 0.5) * 75;
      }
      sp.setXYZ(i, x, y, z);
    }
    this.uploadRange(sp, this.snowActive);
  }

  /** Scatter the live flakes through the column above the player. */
  reseedSnow(playerPos) {
    const sp = this.snow.geometry.attributes.position;
    const cx = playerPos ? playerPos.x : 0;
    const cz = playerPos ? playerPos.z : 0;
    for (let i = 0; i < this.snowActive; i++) {
      sp.setXYZ(
        i,
        cx + (Math.random() - 0.5) * 75,
        Math.random() * 22,
        cz + (Math.random() - 0.5) * 75
      );
    }
    this.uploadRange(sp, this.snowActive);
  }

  update(dt, playerPos, sky = null) {
    this.time += dt;
    const t = this.time;

    // dt per system: slowed only when a kit system drives that handle and motion is reduced (no closure: this runs every frame)
    const calm = this.motionScale();
    const kh = this.kitHandles;
    this.updateSnow((calm !== 1 && kh.has('snow') ? dt * calm : dt), playerPos, sky);
    this.updateRain((calm !== 1 && kh.has('rain') ? dt * calm : dt), playerPos, sky);
    this.updateGodRays(dt, sky, playerPos);

    const sunUp = sky ? Math.max(0, sky.sunDir.y) : 1;
    const raining = sky && sky.weather === 'rain';

    // (each system's handle is missing only when a kit replaced it without its `points` part)
    const pp = this.petals ? this.petals.geometry.attributes.position : null;
    const dtP = (calm !== 1 && kh.has('petals') ? dt * calm : dt);
    for (let i = 0; pp && i < this.petalActive; i++) {
      const seed = this.petalSeeds[i * 3];
      const fall = this.petalSeeds[i * 3 + 1];
      const ph = this.petalSeeds[i * 3 + 2];
      let y = pp.getY(i) - fall * dtP;
      let x = pp.getX(i) + Math.sin(t * 1.4 + seed) * dtP * 1.1 + dtP * 0.35;
      let z = pp.getZ(i) + Math.cos(t * 1.1 + ph) * dtP * 0.9;
      if (y < 0.05) {
        y = 9 + Math.random() * 4;
        x = (playerPos ? playerPos.x : 0) + (Math.random() - 0.5) * 60;
        z = (playerPos ? playerPos.z : 0) + (Math.random() - 0.5) * 60;
      }
      pp.setXYZ(i, x, y, z);
    }
    if (pp) this.uploadRange(pp, this.petalActive);

    // Fireflies only exist after dusk. Fading them out but still drifting
    // them (and re-uploading the buffer) burned the daylight hours for a
    // system nobody can see.
    const nightness = sky ? Math.max(0, 1 - Math.max(0, sky.sunDir.y) * 6) : 0.5;
    if (this.fireflies && this.fireflyMat) {
      this.fireflyMat.opacity = (0.65 + Math.sin(t * 2.4) * 0.3) * nightness * (raining ? 0.2 : 1);
      this.fireflies.visible = this.fireflyMat.opacity > 0.01;
    }
    if (this.fireflies && this.fireflies.visible) {
      const fp = this.fireflies.geometry.attributes.position;
      const dtF = (calm !== 1 && kh.has('fireflies') ? dt * calm : dt);
      for (let i = 0; i < this.fireflyActive; i++) {
        const seed = this.fireflySeeds[i * 3];
        const speed = this.fireflySeeds[i * 3 + 1];
        const baseY = this.fireflySeeds[i * 3 + 2];
        fp.setX(i, fp.getX(i) + Math.sin(t * speed + seed) * dtF * 0.7);
        fp.setZ(i, fp.getZ(i) + Math.cos(t * speed * 0.8 + seed * 1.3) * dtF * 0.7);
        fp.setY(i, baseY + Math.sin(t * speed * 1.6 + seed * 2) * 0.35);
      }
      this.uploadRange(fp, this.fireflyActive);
    }

    const rp = this.riverPetals ? this.riverPetals.geometry.attributes.position : null;
    const dtR = (calm !== 1 && kh.has('riverPetals') ? dt * calm : dt);
    for (let i = 0; rp && i < this.riverActive; i++) {
      const seed = this.riverSeeds[i * 2];
      const speed = this.riverSeeds[i * 2 + 1];
      let x = rp.getX(i) + dtR * speed * 1.2;
      if (x > 65) x = -55;
      rp.setX(i, x);
      rp.setZ(i, rp.getZ(i) + Math.sin(t * 1.8 + seed) * dtR * 0.3);
      rp.setY(i, 0.05 + Math.sin(t * 2.2 + seed) * 0.015);
    }
    if (rp) this.uploadRange(rp, this.riverActive);

    const mp = this.motes ? this.motes.geometry.attributes.position : null;
    const dtM = (calm !== 1 && kh.has('motes') ? dt * calm : dt);
    for (let i = 0; mp && i < this.moteActive; i++) {
      const seed = this.moteSeeds[i * 2];
      const speed = this.moteSeeds[i * 2 + 1];
      mp.setX(i, mp.getX(i) + Math.sin(t * speed + seed) * dtM * 0.25 + dtM * 0.12);
      mp.setY(i, mp.getY(i) + Math.cos(t * speed * 0.7 + seed) * dtM * 0.12);
      if (playerPos && mp.getX(i) - playerPos.x > 30) mp.setX(i, playerPos.x - 28);
    }
    if (mp) this.uploadRange(mp, this.moteActive);
  }
}
