# Michi-Neko — Development, Architecture & Internal Tools

> Looking to play? Head back to the **[main README](../README.md)** or **[launch Michi-Neko in your browser](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/)** *(try `/?assets=modular` to preview the modular Labs asset kit)*.

This document holds the full technical reference, changelog, internal development labs, prototype boards, companion studios, project structure, and roadmap moved out of the main `README.md`.

- **Engine:** Three.js r160 · WebGL 2.0 · Vanilla ES modules (no bundler, no npm install for the game)
- **Cache tag:** `20261205a` · **Last updated:** 2026-12-05
- **Status:** Early Alpha · Built with vibe coding and multiple SOTA AI models · **License:** MIT

---

## 🆕 Recent Updates

Status key: ✅ shipped · 🟡 shipped, still being tuned · 🔲 not started.

| Date | Update | Status |
|------|--------|--------|
| 2026-12-05 | **Modular asset kit is the default (`auto`)** — Medium and High build the valley from the modular kit, Low keeps the classic builders; Settings → Asset Set picks Auto / Classic / Modular for the next load. A missing kit family now falls back alone, and the first frame is warmed with the ground layers painted in a worker | 🟡 |
| 2026-11-19 | **Kyoto Valley post-processing ported to Rooftops & Shinkansen** — shared composer stack (AO, atmospheric fog/shafts, bloom, filmic grade) with clean resize handling across both prototypes | ✅ |
| 2026-11-16 | **Modular Asset Kit (`src/kit/`) & Roof Road game wiring** — 28 kit families spanning the Kyoto valley, modular characters (`src/characters/`), Summit Clearing (`src/summit/`), and Roof Road (`src/rooftops/`). The Roof Road is wired into the valley: walk the bridge's east railing north → south to ring the Seven Posts, part the bamboo on the Odoi bank, and step through the noren veil. Classic remains the default pending final review and operator approval; preview the kit anytime via `?assets=modular` or per-asset `?swap=id:modular` | 🟡 |
| 2026-11-15 | **Skretch review board (`Skretch/`) & Eastbound Stage 03 (`Shinkansen/`)** — Skretch unfolds the Roof Road route into 54 orthographic elevation frames for mobile-first sketching and pinned notes; Shinkansen prototypes a 30-minute, 16-car eastbound bullet-train journey authored in Blender 5.2.2 LTS with Lab-swapped scenery | 🟡 |
| 2026-11-10 | **All 22 Labs open (`labs/`)** — interactive hub (`labs/index.html`) covering ground, water, ranges, machiya, sky, shrine, Moon Pool, pagoda, summit, nest, lanterns, fences, rocks, water-garden props, greenery, alley clutter, keepsakes, critters, villagers, weather, interiors, and komorebi, plus Grass Lab, Trees Lab, and the Roof Road piece shelf | ✅ |
| 2026-11-08 | **Asset Library (`catalog/`)** — searchable production catalog backed by `labs/asset_inventory.json`, 414 provenance-labeled thumbnails, grid/list/board views, direct editable handoffs to `cadJS`, and an integrated AI planning assistant | ✅ |
| 2026-10-24 | **The Roof Road (`rooftops/`)** — stage-2 2.5D run over old-Kyoto roofs with guide cat Chidori, tunnel alleys, cargo boats, working festival stalls, seven Shōki guardians, and the five Okuribi fires finale | 🟡 |
| 2026-10-24 | **Grass Lab grows in the game** — Bezier trail tufts near the camera, tri-quad clumps & painted cards at distance, shell carpet under paws, cat-eye thicket, wildflower drifts, susuki reeds, mown shrine lawns, moss pillows, glowing lantern fibres, yarn curls, sumi-e brush grass, and a CPU-baked `BiomeMask` | ✅ |
| 2026-10-23 | **Grass Lab (`labs/grass/`)** — twenty procedural Three.js grasses in live isometric cubes with CPU stats and a hero slab where Michi walks through them with GPU spring-and-trail physics | ✅ |
| 2026-10-23 | **Comfort & accessibility settings** — FOV (40–90°), UI scale (80–150%), large dialogue text, high-contrast prompts, *Reduce Motion* (follows OS preference), film-grain and lens-fringe toggles | ✅ |
| 2026-10-23 | **Villager personalities, hidden places, light & town pass** — distinct coats/builds/routines for Luna, Mochi & Kuro; Moon Pool and Lantern Glade sanctuaries; staggered dusk lantern kindling, dawn river mist, raindrop water rings, namako-kabe walls, and lacquered swept torii | ✅ |
| 2026-10-22 | **Sculpted cat rebuild, cadJS Procedural Studio & dawCAT Wave Lab** — SDF-sculpted skinned cat with leg-IK gait, painted face, braided collar & suzu bell; 15 Kyoto CAD prefabs; Audacity-style Wave Lab & 42-groove rhythm library | ✅ |
| 2026-10-21 | **dawCAT 2.0** — procedural Sound Design studio (24 templates, zero-file `sfx-pack.js`) and streaming, self-repairing AI assistant | ✅ |
| 2026-10-05 | **Summit Clearing (天上)** — secret wind-combed meadow above Kyoto reached by ringing the shrine bell ten times, overlooking the Kyoto basin, Osaka, and the bay | 🟡 |
| 2026-09-10 – 09-29 | **Build-guide phases & performance pass** — versioned saves with backup, rest-and-watch spots, stillness moments, discovery journal, cat verbs, Offering Bell quest, adaptive resolution governor, tiered quality, spatial chunking, collider grid, `cadJS` round-trip overrides | ✅ |
| — | Default flip from `classic` to `auto` (`modular` on medium/high) after final review and operator approval | 🔲 |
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
- **The Roof Road — Stage 2 Sandbox (`rooftops/`)** · **[Run standalone →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/kyoto-rooftops.html)**<br>
  A 1,709.5 m winding 2.5D rooftop run through downtown Kyoto following guide cat Chidori across machiya roofs, laundry decks, tunnel alleys, canal boats, and 19 festival stalls, ending atop a Gion Matsuri float under the five Okuribi fires. Now also integrated into the main valley via the Seven Posts on Kiyomizu Bridge and the Odoi bamboo gate. Supports `?auto=1`, `?mouth=1..7`, `?finale=1`, `?assets=modular`. See [rooftops/README.md](../rooftops/README.md) and [design spec](superpowers/specs/2026-10-24-rooftop-road-design.md).
- **Eastbound — Stage 03 Prototype (`Shinkansen/`)** · **[Run standalone →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/Shinkansen/)**<br>
  A standalone 30-minute, 12-chapter adventure aboard a 16-car bullet train from Kyoto to Tokyo: board from an overpass, explore the roof, step inside the seated coach and Cloud Café to meet Sora and Yuzu, and ride past Mt. Fuji and Suruga Bay to Tokyo Station. Built from a deterministic Blender 5.2.2 LTS GLB kit (`eastbound-kit.glb`) combined with Lab-swapped scenery and Kyoto Valley post-processing. See [Shinkansen/README.md](../Shinkansen/README.md).
- **Skretch — Stage 2 Review Board (`Skretch/`)** · **[Open board →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/Skretch/)**<br>
  Unfolds the Roof Road main route into 54 scale-matched orthographic elevation frames (plus alley frames) for mobile-first sketching (pen, pencil, marker, eraser), pinned design notes, and review export. Works statically on GitHub Pages with browser drafts or locally with `node Skretch/server.mjs` for atomic repo saves. See [Skretch/README.md](../Skretch/README.md).

### Production Studios & Catalog
- **Asset Library (`catalog/`)** · **[Browse catalog →](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/catalog/)**<br>
  Searchable inventory backed by `labs/asset_inventory.json` with 414 provenance-labeled thumbnails, grid/list/board views, original-vs-lab comparisons, reviewable AI metadata plans, and direct editable handoffs to `cadJS`. Start `node cadJS/server.mjs` and open `http://127.0.0.1:4173/catalog/` for repo writes and the AI relay. See [catalog/README.md](../catalog/README.md) and [labs/ASSET_COVERAGE.md](../labs/ASSET_COVERAGE.md).
- **cadJS — CAD Workspace (`cadJS/`)**<br>
  Non-destructive Three.js workspace for inspecting, sculpting, texturing, importing, and exporting game assets. Includes **Procedural Studio** (15 Kyoto prefabs, 16 painterly textures, 10 palettes, 8 cat poses), an AI design agent, and "Push to game" (`cad-overrides.json`). See [cadJS/README.md](../cadJS/README.md) and [cadJS/BUILD_GUIDE.md](../cadJS/BUILD_GUIDE.md).
- **dawCAT 2.0 — Audio Studio (`dawCAT/`)**<br>
  Ableton-style browser DAW built from Michi-Neko's own musical DNA: **Compose** (arrangement, piano roll, drum grid, mixer, devices, automation), **Sound Design** (24 procedural SFX templates exporting drop-in `sfx-pack.js`), **Wave Lab** (record, resample, pitch, stretch, filter, chromatic sampler), 42 drum grooves, and a streaming AI assistant supporting local or hosted LLMs. Open `/dawCAT/` from a local server. See [dawCAT/README.md](../dawCAT/README.md).
- **Review Sheets & Capture Tools (`tools/`)**<br>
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
- **Two-stage adaptive resolution & quality tiers** — `low` (1024 shadows, height fog), `medium` (2048 shadows, 8-sample AO, light shafts, bloom), `high` (4096 shadows on desktop discrete GPUs, 2048 elsewhere, 14-sample AO, full shafts, chromatic fringe), eco frame floor, startup calibration, spatial instancing chunks, uniform `ColliderGrid`, and WebGL context-loss recovery.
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
node tools/check_syntax.mjs          # Syntax-checks all game ES modules
node tools/verify.mjs                # Syntax, wiring, summit & rooftop manager checks
node tools/kit_check.mjs             # Kit rules, cache-tag parity & exports
node tools/labs_check.mjs            # Static check across all Labs
node tools/rooftop_test.mjs          # 40 route, reachability & autopilot checks
(cd dawCAT && npm test)              # dawCAT test suite
(cd cadJS && npm run check)          # cadJS tests & server module checks
(cd catalog && npm test)             # Asset Library tests
(cd Skretch && npm test)             # Skretch review board tests
(cd Shinkansen && npm test)          # Eastbound stage 03 route & GLB tests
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
| Modular Asset Kit (28 families) & Roof Road wired into valley | 🟡 Final review and operator approval pending before flipping default from `classic` to `auto` |
| Summit Clearing (天上) vista & polish | 🟡 In progress |
| Eastbound Stage 03 (`Shinkansen/`) & Skretch review board | 🟡 Active prototype / tooling |
| Real-device performance benchmarks (phones, iGPUs) | 🔲 Planned |
| Input remapping, valley gamepad, left-handed touch layout | 🔲 Planned |
| More NPCs, story arcs & PWA/offline caching | 🔲 Planned |

---

## 🧠 How This Was Made

Michi-Neko began as an experimental art piece inspired by Studio Ghibli films (*The Cat Returns*, *Spirited Away*), exploration-first games (*Journey*, *Outer Wilds*, *A Short Hike*), and a real honeymoon trip to Kyoto.

Michi-Neko was built primarily through **vibe coding** — a collaborative process where human creative direction meets AI code generation. Several state-of-the-art large language models contributed to different parts of the codebase, guided by a human who provided the artistic vision, design decisions, and Kyoto inspiration.

The result is a game that no single developer could have produced this quickly — a testament to the new creative workflows emerging at the intersection of human taste and AI capability. It's rough, it's alpha, and it's made with love.

The modular asset build of November 2026 was made the same way, at a larger scale: a swarm of AI agents working from one checklist ([BUILD_GUIDE_FABLE.md](../BUILD_GUIDE_FABLE.md)), each in its own branch and lane, with an Integrator agent merging one lane at a time behind tests, and reviewers reading every lane. The human operator set the direction and approves the steps that matter, such as the default flip. When a question came up while the operator was asleep, the Integrator ruled and wrote the ruling down, and the operator may overturn any of them ([decisions](fable/decisions.md), [the swarm's records](fable/swarm/README.md)).

- Earlier alpha teaser clip: [▶ Watch the teaser video](https://github.com/user-attachments/assets/98beca05-d17b-4123-a8c6-fa52245a155d)

---

## What is new: the modular asset system

Until November 2026 every object in the game came from one large builder function per area. Those builders are still here, untouched — we call them **classic**. Beside them now sits a second way to build the same world, the **kit** (`src/kit/`): **187 assets in 28 families** (lanterns, fences, rocks, the shrine, machiya, the pagoda, ground, water, sky, trees, critters, the summit clearing and vista, the Roof Road's streets, canal, festival and cast, and more). Each kit asset was promoted from a study in the [Labs](#the-labs-labs) and records which one.

Every kit asset follows the same rules:

- It is **split into named parts** (`asset:toro/kasa`, `asset:toro/sao`, …), so tools can find and edit one piece
- It has **three levels of detail** (`hero`, `mid`, `far`), chosen once at build time from the quality tier and the distance
- It is **seeded**: the same layout gives the same geometry, every time
- It **keeps the gameplay footprint** of the classic object: the same colliders, climb surfaces, anchors and names (or a recorded waiver)
- It stays **inside budgets** for triangles, draw calls and build time, checked by a contract test
- Its **parameters are editable** in the Asset Library and cadJS, and the AI assistants can set them through a validated action
- If a kit builder ever fails, the game logs it once and **builds the classic object instead**

The characters went the same way (`src/characters/`): Michi, Luna, Mochi, Kuro and the Roof Road's Chidori are cat definitions with accessory slots (collar, bell, head, back). Larry the turtle and the guardian crows are creature definitions with articulated handles; both have detail tiers.

<p align="center">
  <img src="images/hero-before-classic.jpg" width="49%" alt="Before: the torii approach at dusk on the classic set"/>
  <img src="images/hero-after-modular.jpg" width="49%" alt="After: the same camera on the modular kit"/>
</p>
<p align="center"><sub>Before and after, one camera at 18.5 h: the classic set · the modular kit (two separate real frames, 2026-11-16)</sub></p>

<p align="center">
  <img src="images/hero-parts-sheet-toro.jpg" width="70%" alt="A parts sheet: the kit stone lantern (toro) exploded upward into its eight named parts above the valley"/>
</p>
<p align="center"><sub>A parts sheet: a kit stone lantern built in the running game, its eight named parts (<code>kiso</code>, <code>sao</code>, <code>chudai</code>, <code>hibukuro</code>, <code>lamp</code>, <code>halo</code>, <code>kasa</code>, <code>hoju</code>) lifted apart by script (2026-11-16)</sub></p>

**Classic is still the default.** Players on the live site get the classic set unless they ask for the kit. You can try modular now:

- **`?assets=modular`** on the game's address, for one session: [play on the modular set](https://c1t1zen1.github.io/Michi-Neko-The-Cat-Philosophers-Path/?assets=modular)
- **`?swap=toro:modular`** to swap one asset (or a list, `?swap=toro:modular,torii:classic`; a bare id means modular)
- The **`assetSet` setting** exists (`'classic'`, `'modular'` or `'auto'`) but has no menu entry yet. From the browser console: `game.settings.set('assetSet', 'modular')`, then reload. On quality Low it is ignored and the game stays classic

Making modular (or `auto`) the default is a later step. It needs a final review of the whole build and the operator's approval. The R66 build and boot limits passed in two solo batches: modular world build was 1.024–1.057 × classic on Medium and 1.097–1.201 × on High; total boot was 218–246 ms and 333–510 ms longer, respectively. A later solo window measured build 1.038–1.109 × on Medium and 1.098–1.116 × on High, with 305–411 ms boot overhead. The separate High world-ready measure reached 1.367 × classic ([budgets](fable/baseline/budgets.md), section 2). A few pieces have no kit version yet and build classic on both sets, among them the Roof Road's bridge, corner house, alleys and street, and the valley's Seven Posts and Odoi bank ([the list](fable/baseline/swap_matrix.md)).

---

## Quality and compatibility

### Quality tiers

Graphics quality is *Auto*, *Low*, *Medium* or *High* (Settings). What each tier does today (`Game.applyQuality()` in `src/main.js`):

| | Low | Medium | High |
|---|---|---|---|
| Pixel ratio cap | 1.0 | 1.25 | 1.75 |
| Sun shadow map | 1024 | 2048 | 4096 \* |
| Shadow refresh | every 2nd frame | every 2nd frame | every frame |
| MSAA | off | off | 4× |
| Ambient occlusion | off | 8 samples | 14 samples |
| Bloom | off | on | on |
| Light shafts | off | on (off on phones) | on |
| Grass and particles | 50 % | 75 % | 100 % |
| Lantern point lights | 2 | 4 | 4 |
| Asset set | classic (Auto); developer flags can override | modular (Auto) or your setting | modular (Auto) or your setting |

\* On a desktop with a discrete GPU; 2048 everywhere else.

- **Auto** picks a tier from the device. Phones get Medium with 6 or more CPU cores and Low otherwise. Desktops get High only with 8 or more cores, a pixel ratio of 2.5 or less and a GPU the game recognises as discrete; otherwise Medium. A one-time probe on the title screen can lower the starting tier on a weak device; it never raises it
- **Adaptive resolution** — a two-stage governor: when the frame rate stays under 45 fps, stage 1 sheds light shafts and quarters the bloom, stage 2 scales the framebuffer; above 58 fps it walks back up, with hysteresis. An eco frame floor (30 fps) protects long sessions from heat, and touch devices run the title screen at half rate

### The asset set

- **`assetSet` setting** — `'auto'` (default since 2026-12-05: classic on Low, modular otherwise), `'classic'` or `'modular'`, picked in Settings → Asset Set for the next load. A saved choice counts only once the player has picked one there, so saves from before the flip follow the default
- **`?assets=`** — `classic`, `modular` or `auto` for one session, over the setting. A developer flag: it can force the kit even on Low
- **`?swap=`** — Per asset, for A/B checks: `?swap=toro:modular,torii:classic`. It wins over everything else for the ids it names
- **`kit-overrides.json`** — Published parameters and per-asset variants (written by the Asset Library and cadJS). Read only when the kit can be active. Today it pins `edge-forest` to classic

**On Low, the player default is classic.** Without `?assets=` or `?swap=`, Low loads no kit families, materials or `kit-overrides.json`. Explicit developer choices can load the kit on Low, including `?assets=modular`, `?swap=id:modular` for the named asset, or `?assets=auto` with a published modular per-id override. Low without `?assets=` skips `kit-overrides.json` even when `?swap=` loads the kit.

**Movement and recovery.** The camera raycasts to avoid walls; jumps have coyote time and input buffering. Saves are validated and migrated when loaded, with a rotating backup; the game autosaves every 30 seconds and on page hide. If WebGL context is lost, play pauses and saves immediately; the game recovers when the context returns or offers reload and continue.

**Saves** do not change with the asset set. A save made on either set loads on the other, and saves made before the Roof Road load too (the Roof Road's flags are additive).

### What has and has not been benchmarked

- **Measured, on the dev machine only:** an Apple M5 Max, headless Chromium on Metal, 1200×750. Four fixed valley spots by day and two by night, on all three tiers and both sets: frame time, draw calls and triangles against [the budgets](fable/baseline/budgets.md) ([perf_gv3.md](fable/baseline/perf_gv3.md)). Every kit asset is checked against per-tier triangle, draw-call and build-time budgets by the contract test
- **Not measured:** real phones and tablets, integrated and low-end GPUs, browsers other than Chromium, battery and heat. The budgets are not phone budgets; Low is protected by construction instead (above). The summit and Roof Road performance spots were measured by the final review ([report](FABLE_REVIEW_2026-12-05.md))
- **Follow-up:** High world-ready measured 1.24–1.31 × classic after the flip lane's first-frame work (medium 1.13–1.18 ×), against a 1.25 × target; the flip shipped with an explicit budget decision for High ([status](fable/status/flip.md))

---

## Architecture

### Technology

- **Three.js r160** — WebGL rendering, scene graph, post-processing
- **Web Audio API** — all sound and music is procedurally synthesized at runtime
- **ES Modules** — no bundler required; runs directly from a static server
- **Vanilla JavaScript** — no frameworks, no build step, no dependencies
- **localStorage** — save/load and settings persistence

Painterly 256 px procedural textures only, no heavy downloads. The valley layout is seeded (one mulberry32 stream), so the world is the same on every boot. Every module import carries a cache tag (`?v=20261116a`).

### Two asset sets, one game

```
assetSet = 'classic'   the original builders, exactly as before   (the default)
assetSet = 'modular'   the kit builders: named parts, three tiers
assetSet = 'auto'      classic on quality Low, modular otherwise
```

`AssetRuntime` (`src/kit/runtime.js`) decides per asset id, in this order: `?swap=` for the ids it names; quality Low without an explicit `?assets=` means classic; `kit-overrides.json`; then `?assets=` over the `assetSet` setting. An id with no kit builder is classic whatever the rest say. The runtime is built in `Game` and awaited before the valley is built; when no modular asset can be active it imports none of the kit.

Each classic builder was split once into a **layout step** and a **mesh step**. The layout step makes every seeded random draw, in the original order, on both sets, so the valley never shifts. The owner then calls one helper:

```js
buildTorii(x, z) {
  const layout = this.layoutTorii(x, z);   // every this.random() draw happens here
  return this.placeAsset('torii', layout, () => this.meshToriiClassic(layout));
}
```

`placeAsset(id, layout, classicFn)` runs the kit builder when the kit is active for that id, places its group, and registers its footprint (colliders, climb platforms, water and vegetation rects, anchors) through the same code and in the same order as the classic builder; otherwise it just calls `classicFn()`. The owners are `Countryside`, `Vegetation`, `HiddenPlaces`, `InteriorManager`, `Particles`, `AmbientLife`, `SummitManager`, `Sky` (through `placeSkyAsset`) and the Roof Road's `buildWorld`.

### The asset contract

A kit asset is one record (`src/kit/contract.js`):

```js
defineAsset({
  id: 'toro',                 // = the inventory id in labs/asset_inventory.json
  family: 'lanterns',
  lab: 'lanterns/kasuga',     // the lab specimen it was promoted from
  params: {                   // editable, serialisable, with ranges
    kind: { type: 'enum', default: 'kasuga', options: ['kasuga', 'yukimi', 'oribe'] },
    girth: { type: 'number', default: 1, min: 0.85, max: 1.1, step: 0.01 }
  },
  sample: { index: 0, x: 0, z: 0 },          // the layout the contract test builds
  build(ctx, layout, params) { /* … */ return { group, parts }; }
});
```

- **`ctx`** is exactly `{ THREE, MAT, kitMaterials, tier, rng, quality, textures }`. `rng` is a per-instance stream seeded from the id and `layout.index`, never the valley's. No `Math.random()` or `Date.now()` in geometry, and no imports from `labs/`
- **The instance** a build returns: `group`, `parts` (each part named `asset:<id>/<part>`), `sockets` (attachment points), `footprint`, `live` (meshes that animate or glow, kept out of the static merge), and optional `update(dt, t, env)`, `setTier(tier)`, `dispose()`
- **The part tree is a public interface.** cadJS overrides, the AI assistant and published edits key on part names, so renaming a part is a breaking change
- **Tiers** are chosen at build time: on High the play field (r < 39 m) is `hero`, the rim (39–80 m) `mid`, beyond `far`; Medium is one step less; Low reaches the kit only through explicit developer flags
- **Static meshes merge.** Kit materials are bound into the owner's `MAT` table, so `_mergeStatics()` bakes kit meshes per material exactly like classic ones
- `update()` gets one shared `env` each frame: the hour, rain wetness, snow, the valley's lantern state, the wind, and `env.audio` for kit sounds

## Make and swap an asset

A short practice tour from a lab study to the summit, using one asset, `summit-clouds`. The demo is intentionally a simple placeholder inspired by the sky study, not a finished promotion. Serve the repo with `node cadJS/server.mjs` for steps 5 and 6. For the headless checks, point `PLAYWRIGHT_MODULE` at a Playwright package outside the repo (nothing is installed in it).

**1. Start from a lab study.** Each kit asset is promoted from a lab specimen. Open `/labs/sky/` and inspect the `cloud-field` study. The practice asset is `summit-clouds`; this study belongs to the sky clouds and is an inspiration, not a focused summit-clouds study. To find an asset that has no kit version yet, use the Asset Library (its inspector says *classic only*) or [`docs/fable/baseline/swap_matrix.md`](fable/baseline/swap_matrix.md). No study, no swap: an asset without a focused study gets one in its lab first.

**2. Write the family.** One folder per family, `src/kit/<family>/index.js`, exporting `assets`. Create `src/kit/demo/`, then save the following as `src/kit/demo/index.js`. The smallest family that passes every check looks like this. It is practice only, for `summit-clouds`, a summit id that is still classic and has no focused study of its own; delete the folder and run `node tools/kit_index.mjs` again when you are done.

```js
// src/kit/demo/index.js
import { defineAsset } from '../contract.js?v=20261116a';

export const assets = [
  defineAsset({
    id: 'summit-clouds',             // an inventory id with no kit builder yet
    family: 'demo',
    lab: 'sky/cloud-field',          // the lab specimen it comes from
    label: 'Demo cloud',
    params: {
      puff: { type: 'number', default: 1, min: 0.5, max: 2, step: 0.1, label: 'Puff' }
    },
    sample: { index: 0, x: 0, z: 0 },
    build(ctx, layout, p) {
      const { THREE } = ctx;
      const group = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.IcosahedronGeometry(p.puff, 1),
        ctx.kitMaterials.shared('matte'));
      body.position.y = p.puff;      // resting on the ground point (y = 0)
      group.add(body);
      return { group, parts: { body } };
    }
  })
];
```

The id must be an inventory id whose classic builder already goes through `placeAsset` (most do; the swap matrix says which lane owns it). The `?v=` tag must match `src/main.js`.

**3. Register it.** `src/kit/index.js` is generated, never hand-edited:

```bash
node tools/kit_index.mjs
# wrote src/kit/index.js (29 families: …, demo, …)
node tools/kit_check.mjs
# OK   src/kit/demo/index.js: id 'summit-clouds' is an active inventory id
# All kit checks OK
```

**4. Run the contract test** (parts, bearing, tiers, budgets, determinism, params, dispose, footprint), headless or in the browser at `/tools/kit_contract_test.html?family=demo`:

```bash
node tools/kit_contract_test.mjs --family demo
# 1 assets, 3 asset×tier builds, 70 checks, 0 failed … PASS: kit contract
```

**5. See it in the Asset Library.** A new family needs no catalog change. Open `http://127.0.0.1:4173/catalog/preview.html?asset=summit-clouds&variant=production` for the demo and its tier switch and parameter slider. For the comparison use `http://127.0.0.1:4173/catalog/preview.html?asset=summit-clouds&variant=compare` (replace the variant value, do not append a second one). The viewer shows whichever original and study adapters exist alongside production; unavailable variants are identified. `/catalog/swap.html` can save variant and parameter overrides to `kit-overrides.json` (a static host downloads it instead).

**6. Edit it in cadJS.** Open `http://127.0.0.1:4173/cadJS/?asset=summit-clouds&variant=production`. Select its named part; **Kit parameters** rebuilds it live, and **Push to game** validates and writes parameters to `kit-overrides.json`. Free-form part edits are not pushed (export a schema 2 package to keep them).

**7. Swap it on the summit.** Open `http://127.0.0.1:4173/tools/summit_preview.html?swap=summit-clouds:modular`, and compare with `http://127.0.0.1:4173/tools/summit_preview.html?swap=summit-clouds:classic`. The same `?swap=summit-clouds:modular` flag works in the game after reaching the summit. Remove the practice family and run `node tools/kit_index.mjs` again when finished; remove any practice override saved to `kit-overrides.json` too.

**8. Hand it over.** In this repo a family arrives as one lane and one PR: the status file, the comparison frames, and a handoff for the Integrator (the inventory row, catalog adapter, any footprint waiver). The recipe is [BUILD_GUIDE_FABLE.md](../BUILD_GUIDE_FABLE.md) §9.

---

## Verification

The checks, grouped as in [BUILD_GUIDE_FABLE.md](../BUILD_GUIDE_FABLE.md) Appendix C. Run from the repo root. Browser checks use Playwright outside the repo (`export PLAYWRIGHT_MODULE=/path/to/node_modules/playwright`).

**Every merge (Node, seconds):**

```bash
node tools/check_syntax.mjs          # every game module parses
node tools/verify.mjs                # syntax, wiring, summit machine, kit
node tools/kit_check.mjs             # kit static rules
node --test tools/kit_test.mjs       # runtime, contract, rng units
node tools/cad_overrides_test.mjs    # cadJS overrides still apply
node tools/labs_check.mjs            # labs, cache tags, coverage
git diff --check
(cd cadJS && npm run check)            # after any kit family change
(cd catalog && npm test)               # after any kit family change
```

**Every gate (browser, headless):**

```bash
node tools/footprint_golden.mjs      # classic layout and colliders
node tools/ground_wear_test.mjs      # live ground wear, both sets
node tools/kit_contract_test.mjs     # every kit asset at every tier
node tools/game_shot.mjs --query "hour=10.5&cam=8,3.5,-9,0,1.2,4&nohud=1&shot=1&assets=classic" --out a.png
node tools/game_shot.mjs --query "hour=10.5&cam=8,3.5,-9,0,1.2,4&nohud=1&shot=1&assets=modular" --out b.png
node tools/rooftop_test.mjs          # Roof Road: 40 checks (Node)
node tools/rooftop_manager_test.mjs  # Seven Posts, gate, saves (Node)
node tools/rooftop_pocket_test.mjs   # the real pocket in the real game
node tools/rooftop_golden.mjs        # Roof Road built world
node tools/summit_test.mjs           # summit state machine (Node)
node tools/summit_golden.mjs         # summit layout golden
node tools/summit_kit_parity.mjs     # summit kit vs classic
node tools/cat_golden.mjs            # the Cat, numerically
```

The lab construction checks are the page `/tools/labs_geometry_test.html`.

**Catalog and tools:**

```bash
node tools/catalog_check.mjs
node tools/labs_coverage.mjs
node --test tools/labs_coverage_test.mjs
node --test catalog/tests/*.test.mjs
(cd dawCAT && npm test)
node tools/interiors_test.mjs
node tools/ranges_test.mjs
```

**The full game:** load `/__boot.html` headless on `?assets=classic` and `?assets=modular` — the only check that exercises all of `main.js`. Both boots were clean at the Roof Road gate on 2026-11-16. The review sheets compare against the Phase 0 captures with `node tools/capture_baseline.mjs --compare`.

What these do not cover is in [Quality and compatibility](#what-has-and-has-not-been-benchmarked).

---

### Concept art (not captures)

The images in this section are **concept and inspiration art**: the scenery, mood and style the game's design plans to grow into. They are not frames from the game. The real frames are in [front page captures](../README.md).

<p align="center">
  <img src="images/cat-rooftop-pagoda-sunset.jpg" width="49%" alt="Concept art: Michi-Neko prowling a tiled rooftop at sunset, a five-story pagoda rising over the Kyoto skyline"/>
  <img src="images/cat-at-torii-gate-golden-hour.jpg" width="49%" alt="Concept art: Michi-Neko on a stone wall before the vermilion torii gate at golden hour, a shrine bell and stone lanterns close by"/>
</p>
<p align="center">
  <img src="images/lantern-lit-village-path-dusk.jpg" width="49%" alt="Concept art: a lantern-lit stone path winding through the village at dusk, cherry petals drifting past machiya townhouses"/>
  <img src="images/tea-ceremony-room.jpg" width="49%" alt="Concept art: the hidden tea house interior — tatami mats, hanging scroll, bonsai, warm lantern light, and a grilled sea bream waiting on the low table"/>
</p>
<p align="center"><sub>Concept art: a rooftop at sunset · Michi at the torii · the village path at dusk · the tea-ceremony room. The title screen's backdrop, <code>title-screen.jpg</code>, is concept art too.</sub></p>

The teaser video (v3, 2026-09-29) is an edit of early game footage, from before the cat was rebuilt, ending on concept art:

<div align="center">

<video src="https://github.com/user-attachments/assets/98beca05-d17b-4123-a8c6-fa52245a155d" poster="https://raw.githubusercontent.com/c1t1zen1/Michi-Neko-The-Cat-Philosophers-Path/d5e9ad934c04c07d8e3c3b6cd1a825fd185ff182/docs/images/hero-torii-dusk.jpg" controls muted playsinline width="100%">
  <a href="https://github.com/user-attachments/assets/98beca05-d17b-4123-a8c6-fa52245a155d">▶ Watch the teaser video</a>
</video>

</div>

---

## License

MIT License — see [LICENSE](../LICENSE) for details.

---

## Credits

- **Concept & Design:** Inspired by a honeymoon trip to Kyoto and a lifetime of Studio Ghibli films
- **Code:** Vibe coded with multiple SOTA AI models
- **Engine:** Three.js by Ricardo Cabello (Mr.doob) and contributors
- **Cat avatar:** Procedurally sculpted, skinned mesh with Ghibli-style toon shading
- **Companion tools:** dawCAT and cadJS, built with the same vibe-coding workflow

---


CI uses Node 24 for the syntax, wiring, kit, Labs, companion-app, Roof Road and Shinkansen suites, plus the shared site-links workflow; see [CI workflow](../.github/workflows/ci.yml). Tagged releases use [release workflow](../.github/workflows/release.yml).
