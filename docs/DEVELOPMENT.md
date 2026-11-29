# Michi-Neko — Development, Architecture & Internal Tools

> Looking to play? Head back to the **[main README](../README.md)** or **[launch Michi-Neko in your browser](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/)** *(try `/?assets=modular` to preview the modular Labs asset kit)*.

This document holds the full technical reference, changelog, internal development labs, prototype boards, companion studios, project structure, and roadmap moved out of the main `README.md`.

- **Engine:** Three.js r160 · WebGL 2.0 · Vanilla ES modules (no bundler, no npm install for the game)
- **Cache tag:** `20261116a` · **Last updated:** 2026-11-29
- **Status:** Early Alpha · Built with vibe coding and multiple SOTA AI models · **License:** MIT

---

## 🆕 Recent Updates

Status key: ✅ shipped · 🟡 shipped, still being tuned · 🔲 not started.

| Date | Update | Status |
|------|--------|--------|
| 2026-11-19 | **Kyoto Valley post-processing ported to Rooftops & Shinkansen** — shared composer stack (AO, atmospheric fog/shafts, bloom, filmic grade) with clean resize handling across both prototypes | ✅ |
| 2026-11-16 | **Modular Asset Kit (`src/kit/`) & Roof Road game wiring** — 28 kit families spanning the Kyoto valley, modular characters (`src/characters/`), Summit Clearing (`src/summit/`), and Roof Road (`src/rooftops/`). The Roof Road is wired into the valley: walk the bridge's east railing north → south to ring the Seven Posts, part the bamboo on the Odoi bank, and step through the noren veil. Classic remains the default until world-build budget R66 closes; preview the kit anytime via `?assets=modular` or per-asset `?swap=id:modular` | 🟡 |
| 2026-11-15 | **Skretch review board (`Skretch/`) & Eastbound Stage 03 (`Shinkansen/`)** — Skretch unfolds the Roof Road route into 54 orthographic elevation frames for mobile-first sketching and pinned notes; Shinkansen prototypes a 30-minute, 16-car eastbound bullet-train journey authored in Blender 5.2.2 LTS with Lab-swapped scenery | 🟡 |
| 2026-11-10 | **All 22 Labs open (`labs/`)** — interactive hub (`labs/index.html`) covering ground, water, ranges, machiya, sky, shrine, Moon Pool, pagoda, summit, nest, lanterns, fences, rocks, water-garden props, greenery, alley clutter, keepsakes, critters, villagers, weather, interiors, and komorebi, plus Grass Lab, Trees Lab, and the Roof Road piece shelf | ✅ |
| 2026-11-08 | **Asset Library (`catalog/`)** — searchable production catalog backed by `labs/asset_inventory.json`, 386 provenance-labeled thumbnails, grid/list/board views, direct editable handoffs to `cadJS`, and an integrated AI planning assistant | ✅ |
| 2026-10-24 | **The Roof Road (`rooftops/`)** — 1,082 m winding 2.5D run over old-Kyoto roofs with guide cat Chidori, tunnel alleys, cargo boats, working festival stalls, seven Shōki guardians, and the five Okuribi fires finale | 🟡 |
| 2026-10-24 | **Grass Lab grows in the game** — Bezier trail tufts near the camera, tri-quad clumps & painted cards at distance, shell carpet under paws, cat-eye thicket, wildflower drifts, susuki reeds, mown shrine lawns, moss pillows, glowing lantern fibres, yarn curls, sumi-e brush grass, and a CPU-baked `BiomeMask` | ✅ |
| 2026-10-23 | **Grass Lab (`labs/grass/`)** — twenty procedural Three.js grasses in live isometric cubes with CPU stats and a hero slab where Michi walks through them with GPU spring-and-trail physics | ✅ |
| 2026-10-23 | **Comfort & accessibility settings** — FOV (40–90°), UI scale (80–150%), large dialogue text, high-contrast prompts, *Reduce Motion* (follows OS preference), film-grain and lens-fringe toggles | ✅ |
| 2026-10-23 | **Villager personalities, hidden places, light & town pass** — distinct coats/builds/routines for Luna, Mochi & Kuro; Moon Pool and Lantern Glade sanctuaries; staggered dusk lantern kindling, dawn river mist, raindrop water rings, namako-kabe walls, and lacquered swept torii | ✅ |
| 2026-10-22 | **Sculpted cat rebuild, cadJS Procedural Studio & dawCAT Wave Lab** — SDF-sculpted skinned cat with leg-IK gait, painted face, braided collar & suzu bell; 15 Kyoto CAD prefabs; Audacity-style Wave Lab & 42-groove rhythm library | ✅ |
| 2026-10-21 | **dawCAT 2.0** — procedural Sound Design studio (24 templates, zero-file `sfx-pack.js`) and streaming, self-repairing AI assistant | ✅ |
| 2026-10-05 | **Summit Clearing (天上)** — secret wind-combed meadow above Kyoto reached by ringing the shrine bell ten times, overlooking the Kyoto basin, Osaka, and the bay | 🟡 |
| 2026-09-10 – 09-29 | **Build-guide phases & performance pass** — versioned saves with backup, rest-and-watch spots, stillness moments, discovery journal, cat verbs, Offering Bell quest, adaptive resolution governor, tiered quality, spatial chunking, collider grid, `cadJS` round-trip overrides | ✅ |
| — | Default flip from `classic` to `auto` (`modular` on medium/high) after world-build budget R66 | 🔲 |
| — | Real-device performance benchmarks (phones, integrated GPUs) | 🔲 |
| — | Input remapping, gamepad support in the valley, left-handed touch layout | 🔲 |

---

## 🧪 Labs, Prototype Boards & Companion Tools

All of the apps below live inside this repository for internal R&D, art direction, audio authoring, and level review. None is required to play the main game.

### The Labs (`labs/`)
- **[Open the Labs Hub →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/labs/)** — all **22 object labs** (ground, water, ranges, machiya, sky, shrine, Moon Pool, pagoda, summit, nest, lanterns, fences, rocks, water-garden props, greenery, alley clutter, keepsakes, critters, villagers, weather, interiors, komorebi) organized in 4 visual-return tiers, each with research notes, live tile variants, compare splits, and build-it-up steps.
- **[Grass Lab →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/labs/grass/)** — 20 procedural Three.js grass designs in live isometric cubes plus a cat-walkable GPU spring-and-trail slab. See [labs/grass/research.md](../labs/grass/research.md).
- **[Trees Lab →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/labs/trees/)** — sakura, maple, and pine from trunk and root collar up to leaf sprays and painted rim masses.
- **[Roof Road Piece Shelf →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/labs/roofroad/)** — inspect every modular piece of Stage 2.

### Standalone Prototypes & Review Boards
- **The Roof Road — Stage 2 Sandbox (`rooftops/`)** · **[Run standalone →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/kyoto-rooftops.html)**  
  A 1,082 m winding 2.5D rooftop run through downtown Kyoto following guide cat Chidori across machiya roofs, laundry decks, tunnel alleys, canal boats, and 19 festival stalls, ending atop a Gion Matsuri float under the five Okuribi fires. Now also integrated into the main valley via the Seven Posts on Kiyomizu Bridge and the Odoi bamboo gate. Supports `?auto=1`, `?mouth=1..7`, `?finale=1`, `?assets=modular`. See [rooftops/README.md](../rooftops/README.md) and [design spec](superpowers/specs/2026-10-24-rooftop-road-design.md).
- **Eastbound — Stage 03 Prototype (`Shinkansen/`)** · **[Run standalone →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/Shinkansen/)**  
  A standalone 30-minute, 12-chapter adventure aboard a 16-car bullet train from Kyoto to Tokyo: board from an overpass, explore the roof, step inside the seated coach and Cloud Café to meet Sora and Yuzu, and ride past Mt. Fuji and Suruga Bay to Tokyo Station. Built from a deterministic Blender 5.2.2 LTS GLB kit (`eastbound-kit.glb`) combined with Lab-swapped scenery and Kyoto Valley post-processing. See [Shinkansen/README.md](../Shinkansen/README.md).
- **Skretch — Stage 2 Review Board (`Skretch/`)** · **[Open board →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/Skretch/)**  
  Unfolds the Roof Road main route into 54 scale-matched orthographic elevation frames (plus alley frames) for mobile-first sketching (pen, pencil, marker, eraser), pinned design notes, and review export. Works statically on GitHub Pages with browser drafts or locally with `node Skretch/server.mjs` for atomic repo saves. See [Skretch/README.md](../Skretch/README.md).

### Production Studios & Catalog
- **Asset Library (`catalog/`)** · **[Browse catalog →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/catalog/)**  
  Searchable inventory backed by `labs/asset_inventory.json` with 386 provenance-labeled thumbnails, grid/list/board views, original-vs-lab comparisons, reviewable AI metadata plans, and direct editable handoffs to `cadJS`. Start `node cadJS/server.mjs` and open `http://127.0.0.1:4173/catalog/` for repo writes and the AI relay. See [catalog/README.md](../catalog/README.md) and [labs/ASSET_COVERAGE.md](../labs/ASSET_COVERAGE.md).
- **cadJS — CAD Workspace (`cadJS/`)**  
  Non-destructive Three.js workspace for inspecting, sculpting, texturing, importing, and exporting game assets. Includes **Procedural Studio** (15 Kyoto prefabs, 16 painterly textures, 10 palettes, 8 cat poses), an AI design agent, and "Push to game" (`cad-overrides.json`). See [cadJS/README.md](../cadJS/README.md) and [cadJS/BUILD_GUIDE.md](../cadJS/BUILD_GUIDE.md).
- **dawCAT 2.0 — Audio Studio (`dawCAT/`)**  
  Ableton-style browser DAW built from Michi-Neko's own musical DNA: **Compose** (arrangement, piano roll, drum grid, mixer, devices, automation), **Sound Design** (24 procedural SFX templates exporting drop-in `sfx-pack.js`), **Wave Lab** (record, resample, pitch, stretch, filter, chromatic sampler), 42 drum grooves, and a streaming AI assistant supporting local or hosted LLMs. Open `/dawCAT/` from a local server. See [dawCAT/README.md](../dawCAT/README.md).
- **Review Sheets & Capture Tools (`tools/`)**  
  Seeded, repeatable renders through the real game builders: `cat_preview.html`, `tree_preview.html`, `town_preview.html`, `hidden_preview.html`, `summit_preview.html`, `grass_preview.html`, plus `game_shot.mjs` (deterministic headless full-game frame captures via Metal/SwiftShader) and numeric golden tests.

---

## 🎮 Full Feature Breakdown

### World & Atmosphere
- **Procedural Kyoto valley** — machiya townhouses with curved *sori* kawara roofs and *namako-kabe* Edo skirt walls, lacquered vermilion torii with swept *kasagi*, shrine hall, stone paths, river with Kiyomizu Bridge, terraced rice paddies, bamboo groves, cherry/maple/pine trees, and ridged mountain walls.
- **Dynamic day/night cycle & weather** — 24-hour loop (60 real minutes) spanning dawn river mist, golden hour, twilight lantern kindling, and starry night; smooth clear, cloudy, rain (with separate raindrop ripple pools), snow, and mist transitions.
- **Procedural PBR & painterly shaders** — runtime-generated 256 px textures with matching normal maps (plaster, timber, kawara tiles, shoji, tatami, cobbles, bark, lacquer, namako), shared painterly foliage shader with sun translucency and cat-brush rustle, fresnel river shader, and prefiltered PMREM sky reflections.
- **Shadow-receiving Grass Lab meadow** — LOD grass rings and fixed zones driven by a CPU-baked `BiomeMask` with GPU spring + paw-trail physics across both the valley and the summit clearing.
- **Cinematic post-processing** — depth-based ambient occlusion (`AOPass`), exponential height fog with crepuscular sun shafts (`AtmospherePass`), half-res `UnrealBloomPass`, and fused ACES tone mapping + filmic grade (`GradeOutputShader`), preserving 4× MSAA through a multisampled HDR render target.
- **Hidden sanctuaries & extra realms**:
  - **Moon Pool** & **Lantern Glade** — unmarked valley sanctuaries with bespoke lighting, particles, stillness spots, and live Web Audio soundscapes.
  - **Secret Tea House (Hisomu-an)** — unlocked with the hidden antique key; full Japanese interior with tatami, tokonoma scroll, bonsai, grilled sea bream boost, and cozy zabuton nap (advances time by 4 hours).
  - **Summit Clearing (天上)** — ring the shrine bell ten times to ascend to a wind-combed meadow above the Kyoto basin, Osaka, and the bay.
  - **The Roof Road (屋根道)** — walk Kiyomizu Bridge's east railing north → south to chime the Seven Posts, part the Odoi bamboo thicket, and step through the noren veil into a rooftop pocket scene.

### The Cat & Villagers
- **Sculpted, skinned feline avatar (`src/cat.js`, `src/characters/`)** — SDF-sculpted continuous coat (`cat_anatomy.js`, `cat_sdf.js`) skinned to an articulated feline skeleton with backward elbows, thigh-stifle-hock hind legs, six-bone tail, painted Ghibli face with catchlights/blinks/slow-blinks/mood pupils/dusk eye-shine, procedural mackerel tabby markings, braided kumihimo collar, and engraved suzu bell.
- **Leg-IK locomotion & idle verbs** — lateral walk → trot → rotary gallop with spine flexion, prowl crouch, coyote-time + jump-buffered leaps, plus sit, paw-lick grooming, play-bow stretch, yawn, drink, and curled-up sleep.
- **Villager personalities & schedules** — **Luna** (silver smoke-grey, slender; watches from Kiyomizu Bridge at night), **Mochi** (ginger tabby, round; plays in bamboo leaves and sleeps at night), and **Kuro** (solid black, long-limbed; visits the river in mist and shelters under the tea-house eave in rain).

### Gameplay, Audio & UX
- **Exploration & progression** — Yarn ball collectibles, Luna's Yarn Hunt & Leap lesson, Kuro's Offering Bells quest, mist-only Spirit Altar, rooftop nest golden feather, rest-and-watch spots with weather/time-aware stillness moments, Discovery Journal (`J`), Photo Mode (`P`), and micro-interactions (slow-blink, gift yarn, bat furin chime, tip shishi-odoshi, scratch bamboo).
- **Generative Web Audio** — real-time day-phase music director (warm pad drone + koto plucks), bespoke Tea House / Summit / Roof Road moods, adaptive weather ambient, spatial Moon Pool & Lantern Glade synthesis, procedural SFX, and drop-in `dawCAT` exports.
- **Interface & comfort** — collapsible emakimono scroll HUD (*Minimal* or *Guided*), top compass strip, soft optional waypoints, touch controls, FOV slider, UI scale, large dialogue text, high-contrast mode, OS-aware *Reduce Motion*, grain/fringe toggles, and versioned `localStorage` saves with rotating backup and JSON export/import.

### Technical, Performance & Modular Asset Kit
- **Two-stage adaptive resolution & quality tiers** — `low` (1024 shadows, height fog), `medium` (2048 shadows, 8-sample AO, light shafts, bloom), `high` (4096 shadows, 14-sample AO, full shafts, chromatic fringe), eco frame floor, startup calibration, spatial instancing chunks, uniform `ColliderGrid`, and WebGL context-loss recovery.
- **Modular Asset Kit (`src/kit/`)** — 28 asset families with hero/mid/far tiers, named CAD-editable part trees (`asset:<id>/<part>`), per-instance deterministic RNG streams, and material binding into `Countryside._mergeStatics()`. Controlled via `settings.assetSet`, `kit-overrides.json`, or URL flags:
  - `?assets=classic|modular|auto` — switch the asset set for a session
  - `?swap=torii:modular,toro:classic` — override individual asset IDs
  - `?hour=<0-24>`, `?weather=clear|cloudy|rain|mist|snow`, `?cam=px,py,pz,tx,ty,tz[,fov]`, `?nohud=1`, `?shot=1` — deterministic capture flags

---

## 📁 Project Structure

```
Michi-Neko-The-Cat-Philosophers-Path/
├── index.html                  # Main game entry point (HTML, CSS, import map, UI overlays)
├── kyoto-rooftops.html         # Standalone Roof Road sandbox entry point
├── kit-overrides.json          # Optional per-asset kit variant overrides
├── README.md                   # Player-focused landing page
├── INSTALL.md                  # Local server setup & troubleshooting
├── QUICKSTART.md               # Extended gameplay manual
├── NPC_TASKS_AND_ENDGAME_GUIDE.md
├── FUTURE_QUESTS.md
├── AGENTS.md                   # Contributor / agent conventions, cache tags & guardrails
├── BUILD_GUIDE_FABLE.md        # Master build guide for the modular asset swap
├── src/
│   ├── main.js                 # Game orchestrator, post-processing, loops, capture flags
│   ├── bootstrap.js            # Boot loader & startup handling
│   ├── countryside.js          # Procedural Kyoto valley world generation
│   ├── vegetation.js           # Trees, bamboo groves, foliage & meadow layout
│   ├── grass.js                # Grass Lab LOD rings, BiomeMask, GPU spring/trail physics
│   ├── foliage.js              # Shared painterly foliage shader & canopy geometry
│   ├── textures.js             # Procedural 256px PBR textures & normal maps
│   ├── sky.js                  # Sky dome shader, day/night, weather & PMREM env map
│   ├── postfx.js               # AO, atmospheric height fog / sun shafts & film grade passes
│   ├── particles.js            # Pooled instanced rain, snow, petals, fireflies & dust
│   ├── ambient_life.js         # Birds, butterflies, koi fish & guardian crows
│   ├── hidden_places.js        # Moon Pool & Lantern Glade sanctuaries
│   ├── interior.js             # Secret Tea House interior & transitions
│   ├── mountaintop.js          # Summit Clearing (天上) facade (builders in src/summit/)
│   ├── summit/                 # Terrain, clearing, planting, vista, weather, wildlife, light
│   ├── rooftops/               # Valley Seven Posts / Odoi gate, RooftopManager & pocket scene
│   ├── player.js               # Player controller, camera follow & platforming physics
│   ├── cat.js                  # Cat facade (rig, parts & behaviours in src/characters/)
│   ├── cat_anatomy.js          # Feline proportions, builds & geometry helpers
│   ├── cat_sdf.js              # Signed-distance sculpting, surface nets & skin weights
│   ├── cat_motion.js           # Pose blending & leg IK
│   ├── cat_shading.js          # Coat/face toon shader, rim light, collar & bell textures
│   ├── characters/             # Modular CharacterDef rig, parts, behaviours & creature defs
│   ├── kit/                    # Production modular asset kit (runtime, contract, 28 families)
│   ├── npc.js                  # Villager cats (Luna, Mochi, Kuro) & daily schedules
│   ├── context_actions.js      # Context-sensitive world interactions
│   ├── dialogue.js, quest.js, progression.js, scent.js, waypoints.js
│   ├── audio.js, music.js      # Web Audio synthesis & generative day-phase music
│   ├── controls.js, ui.js, menus.js, settings.js, save.js
│   ├── instanced_chunks.js, collider_grid.js, cad_overrides.js
├── labs/                       # The Labs hub + shared workshop kit + 22 labs + grass/trees/roofroad
├── rooftops/                   # The Roof Road stage 2 pure physics, rail, pieces & runner
├── Shinkansen/                 # Stage 03 "Eastbound" standalone bullet-train prototype + Blender kit
├── Skretch/                    # Stage 2 orthographic elevation review & annotation board
├── catalog/                    # Searchable Asset Library & production catalog
├── cadJS/                      # Three.js CAD workspace, Procedural Studio & local HTTP server
├── dawCAT/                     # Web Audio DAW, procedural SFX studio & Wave Lab
├── tools/                      # Review sheets, headless Playwright runner, goldens & verify scripts
├── assets/                     # Optional runtime media (summit vista GLB, transition mp4)
├── docs/                       # Hero imagery, reviews, specs, checklists & social posts
├── data/                       # Reference captures & Blender sources
└── OLD/archive-cat-city/       # Archived predecessor FPS concept (not this game)
```

---

## 🛠️ Tech Stack & Verification

- **Rendering:** Three.js r160 (`unpkg` CDN import map), WebGL 2.0, custom GLSL shaders & EffectComposer post stack
- **Audio:** Web Audio API procedural synthesis & generative music (zero audio files required)
- **Packaging:** Buildless vanilla ES modules served over any static HTTP server (`python3 -m http.server 8000` or `node cadJS/server.mjs` for full catalog/cadJS local writes)

Common verification commands:

```bash
node tools/check_syntax.mjs          # Syntax-checks all 192 ES modules in src/
node tools/verify.mjs                # Syntax, wiring, summit & rooftop manager checks
node tools/kit_check.mjs             # Kit rules, cache-tag parity & exports
node tools/labs_check.mjs            # Static check across all Labs
node tools/rooftop_test.mjs          # 40 route, reachability & autopilot checks
cd dawCAT && npm test                # dawCAT test suite
cd cadJS && npm run check            # cadJS tests & server module checks
cd catalog && npm test               # Asset Library tests
cd Skretch && npm test               # Skretch review board tests
cd Shinkansen && npm test            # Eastbound stage 03 route & GLB tests
```

---

## 📚 Documentation Index

| Document | What's in it |
|----------|--------------|
| [../INSTALL.md](../INSTALL.md) | Running locally, browser/device setup, troubleshooting |
| [../QUICKSTART.md](../QUICKSTART.md) | Extended gameplay manual — controls, progression, secrets |
| [../NPC_TASKS_AND_ENDGAME_GUIDE.md](../NPC_TASKS_AND_ENDGAME_GUIDE.md) | Every NPC task, dialogue riddle, and end-game reward |
| [../FUTURE_QUESTS.md](../FUTURE_QUESTS.md) | Planned quests, world expansion, and story direction |
| [../AGENTS.md](../AGENTS.md) | Contributor & agent handbook: run, cache-busting, review sheets, guardrails |
| [../BUILD_GUIDE_FABLE.md](../BUILD_GUIDE_FABLE.md) | Master checklist & architecture for the modular asset swap |
| [images/README.md](images/README.md) | Hero capture catalog, metadata, and earlier concept/dev artwork |
| [VISUAL_NEXT_STEPS_2026-10-24.md](VISUAL_NEXT_STEPS_2026-10-24.md) | Ranked visual research & rebuild priorities |
| [NEXT_STEPS_CHECKLIST_2026-10-22.md](NEXT_STEPS_CHECKLIST_2026-10-22.md) | Upgrade pass checklist & completion log |
| [BUILD_GUIDE_2026-09-11_041436.md](BUILD_GUIDE_2026-09-11_041436.md) | Original parallel-agent build checklist (workstreams A–V) |
| [GAME_MASTER_REVIEW_2026-09-11.md](GAME_MASTER_REVIEW_2026-09-11.md) | Master design & engineering review |
| [VERIFICATION_REPORT_2026-09-11.md](VERIFICATION_REPORT_2026-09-11.md) | Measured browser smoke suite results |
| [PERFORMANCE_REVIEW_2026-09-10_022247.md](PERFORMANCE_REVIEW_2026-09-10_022247.md) | Mobile-first performance audit & optimization plan |
| [SBA_REVIEW_20260927_031251.md](SBA_REVIEW_20260927_031251.md) | Senior build assessment |
| [DAW_CADJS_DEEP_REVIEW_2026-09-20.md](DAW_CADJS_DEEP_REVIEW_2026-09-20.md) | Feature-completeness review of `dawCAT` and `cadJS` |
| [DEEP_ANALYSIS_REVIEW_2026-11-08.md](DEEP_ANALYSIS_REVIEW_2026-11-08.md) | Deep architecture & visual analysis review |
| [ROOFTOPS_RESEARCH_2026-10-24.md](ROOFTOPS_RESEARCH_2026-10-24.md) | Inner-Kyoto architecture & Roof Road research |
| [ROOFTOPS_DOWNTOWN_2026-11-13.md](ROOFTOPS_DOWNTOWN_2026-11-13.md) | Roof Road stage 2 downtown reference notebook & validation |
| [superpowers/specs/2026-10-24-rooftop-road-design.md](superpowers/specs/2026-10-24-rooftop-road-design.md) | Roof Road gameplay & valley-integration design spec |
| [../rooftops/README.md](../rooftops/README.md) | Roof Road controls, flags, and browser checks |
| [../Shinkansen/README.md](../Shinkansen/README.md) | Eastbound Stage 03 manual, Blender pipeline, and tests |
| [../Skretch/README.md](../Skretch/README.md) | Skretch review board guide and re-capture workflow |
| [../catalog/README.md](../catalog/README.md) | Asset Library setup, local server, and AI relay guide |
| [../labs/ASSET_COVERAGE.md](../labs/ASSET_COVERAGE.md) | Asset-by-asset evidence and lab coverage audit |
| [../labs/REVIEW_2026-11-10.md](../labs/REVIEW_2026-11-10.md) | Full review of the 22 Labs |
| [../labs/grass/research.md](../labs/grass/research.md) | Grass Lab research notes and benchmarks |
| [../dawCAT/README.md](../dawCAT/README.md) | dawCAT 2.0 audio studio manual |
| [../cadJS/README.md](../cadJS/README.md) · [../cadJS/BUILD_GUIDE.md](../cadJS/BUILD_GUIDE.md) | cadJS workspace manual and build guide |
| [../assets/README.md](../assets/README.md) | Optional runtime media slots & fallbacks |
| [SOCIAL_POST_PLAN_2026-10-22_195413.md](SOCIAL_POST_PLAN_2026-10-22_195413.md) | Build-in-public post plan ([posts](social/)) |
| [../OLD/archive-cat-city/README.md](../OLD/archive-cat-city/README.md) | Archived predecessor project (*Cat City FPS* — not this game) |

---

## 🗺️ Roadmap

| Feature | Status |
|---------|--------|
| Core Kyoto valley, dynamic sky/weather & post-processing | ✅ Done |
| Sculpted cat avatar, leg-IK gait, idle poses & villagers | ✅ Done |
| Quests, progression, rest spots, stillness moments & journal | ✅ Done |
| Hidden places (Moon Pool, Lantern Glade) & Secret Tea House | ✅ Done |
| Generative Web Audio music & procedural SFX | ✅ Done |
| Comfort & accessibility settings, versioned saves | ✅ Done |
| Grass Lab meadow in the valley & summit | ✅ Done |
| 22 interactive Labs, Asset Library, dawCAT 2.0 & cadJS | ✅ Done |
| Modular Asset Kit (28 families) & Roof Road wired into valley | 🟡 Tuning — world-build budget R66 before flipping default from `classic` to `auto` |
| Summit Clearing (天上) vista & polish | 🟡 In progress |
| Eastbound Stage 03 (`Shinkansen/`) & Skretch review board | 🟡 Active prototype / tooling |
| Real-device performance benchmarks (phones, iGPUs) | 🔲 Planned |
| Input remapping, valley gamepad, left-handed touch layout | 🔲 Planned |
| More NPCs, story arcs & PWA/offline caching | 🔲 Planned |

---

## 🧠 How This Was Made

Michi-Neko began as an experimental art piece inspired by Studio Ghibli films (*The Cat Returns*, *Spirited Away*), exploration-first games (*Journey*, *Outer Wilds*, *A Short Hike*), and a real honeymoon trip to Kyoto. It is built primarily through **vibe coding** — human creative direction and Kyoto references paired with multiple state-of-the-art AI models collaborating across the game, labs, audio studio, and CAD tooling.

- Earlier alpha teaser clip: [▶ Watch the teaser video](https://github.com/user-attachments/assets/98beca05-d17b-4123-a8c6-fa52245a155d)
