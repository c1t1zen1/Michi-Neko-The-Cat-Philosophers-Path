This folder holds the hero captures shown in the repository `README.md`, along with the title-screen backdrop and earlier concept/dev images.

Use descriptive kebab-case scenery names that match what the image actually shows (e.g. `hero-torii-shrine.jpg`). Keep README images under ~1 MB each so the page loads quickly.

### Live in-game hero captures (2026-11-29, commit `9cd4946`)

Real 2560×1440 frames rendered directly by the game in headless Chromium (Metal backend, `quality: high`, `?assets=modular&nohud=1`, full post-processing active):

- `hero-torii-shrine.jpg` — Michi sitting on the sunlit stone sandō before the vermilion torii gate, shrine, blooming sakura, stone lanterns and wildflower meadow (16.3h)
- `hero-pagoda-lane.jpg` — Michi on the machiya cobblestone lane at golden hour looking toward Kiyomizu Bridge, glowing chōchin lanterns and the five-story pagoda (16.85h)
- `hero-bridge-river.jpg` — Michi perched on the Kiyomizu Bridge railing between brass giboshi finials overlooking the river, sakura, bamboo and fluttering butterflies (16.4h)
- `hero-summit-vista.jpg` — Michi in the wind-combed wildflowers of the secret Summit Clearing (天上), gazing past the overlook torii toward Kyoto, the pagoda and the bay (16.55h)
- `hero-tea-house.jpg` — Michi inside the hidden Tea House beside the low table, grilled sea bream, bonsai tokonoma alcove and sunlit shoji (16.0h)

### Runtime media & earlier concept art

- `title-screen.jpg` — concept-art backdrop loaded at runtime by `index.html` beneath the live menu (do not delete or overwrite without updating `index.html`)
- `cat-at-torii-gate-golden-hour.jpg`, `cat-rooftop-pagoda-sunset.jpg`, `lantern-lit-village-path-dusk.jpg`, `tea-ceremony-room.jpg` — earlier concept/inspiration artwork
- `michi-neko-teaser-v3.mp4`, `michi-neko-teaser-8s-v3.mp4` — earlier teaser clips

### Earlier build & review-sheet captures (2026-10-23, superseded in README)

- `capture-in-game.jpg`, `capture-villagers.jpg`, `capture-landmarks.jpg`, `capture-street.jpg`, `capture-hidden-places.jpg`, `capture-roof-road.jpg` — historical alpha and review-sheet capture names, removed in h1 and superseded by hero frames
- `cobble-before-after.png` — side-by-side cobblestone tiling reference

Tip: press **P** in-game to open Photo Mode, orbit to a nice composition, and capture a PNG.

## Hero captures (lane h1-hero, 2026-11-16)

Real frames, none painted over or composited (decision D8). Masters are 2560x1440 PNGs kept outside the repo; these JPGs are 1600 px wide. Every shot is one entry of `hero/shots.json`; `node tools/hero_capture.mjs --list` lists them, `--only <id>` reshoots one, `--preview` makes a 1600x900 look-see, `--diff <id>` shoots twice and prints maxDelta. Needs `PLAYWRIGHT_MODULE` (Playwright outside the repo); Metal on the Mac. The game code (src/) is the same in every commit named below (9c7f490's); the Commit column is the h1-hero commit whose `shots.json` and tool produced the file. Game-page shots are `?shot=1&nohud=1` frame 120 (fixed step, seeded) and repeat at maxDelta 0 (05, 08 too) or a few pixels (04: 54 pixels over 8). The summit, Roof Road and title pages run on wall-time clocks, so repeats keep the composition but differ in drift (09: 216, 11: 193, 12: 233; 05 is 80 over 11 pixels).

| File | Shot id | Commit | Kind | Shows | Command |
|---|---|---|---|---|---|
| `hero-title-menu.jpg` | 00-title-menu | cb21a20 | real frame of the live title menu (over the game's concept-art backdrop), /index.html | The live title menu | `node tools/hero_capture.mjs --only 00-title-menu` |
| `hero-valley-golden-hour.jpg` | 01-valley-golden-hour | d5e9ad9 | capture (game, ?assets=modular) | The valley at golden hour, pagoda beyond the roofs | `node tools/hero_capture.mjs --only 01-valley-golden-hour` |
| `hero-torii-dusk.jpg` | 02-torii-dusk | d5e9ad9 | capture (game, ?assets=modular) | Michi at the torii as the lanterns kindle | `node tools/hero_capture.mjs --only 02-torii-dusk` |
| `hero-machiya-lane-rain.jpg` | 03-lane-rain | d5e9ad9 | capture (game, ?assets=modular) | The machiya lane in the rain, at cat height | `node tools/hero_capture.mjs --only 03-lane-rain` |
| `hero-river-morning.jpg` | 04-river-morning | cb21a20 | capture (game, ?assets=modular) | River bank in morning light, Michi and Kuro, the pagoda over the trees | `node tools/hero_capture.mjs --only 04-river-morning` |
| `hero-moon-pool-night.jpg` | 05-moon-pool-night | 6066092 | capture (game, ?assets=modular) | Michi at the Moon Pool at night | `node tools/hero_capture.mjs --only 05-moon-pool-night` |
| `hero-lantern-glade.jpg` | 06-lantern-glade | d5e9ad9 | capture (game, ?assets=modular) | Lantern Glade, lanterns lit | `node tools/hero_capture.mjs --only 06-lantern-glade` |
| `hero-tea-house-interior.jpg` | 07-tea-house-interior | d5e9ad9 | capture (game, ?assets=modular) | The tea house interior, low sun through the shoji | `node tools/hero_capture.mjs --only 07-tea-house-interior` |
| `hero-villagers.jpg` | 08-villagers | cb21a20 | review-sheet capture (tools/cat_preview.html?sheet=npcs&golden=1) | Luna, Mochi and Kuro | `node tools/hero_capture.mjs --only 08-villagers` |
| `hero-summit-seat-morning.jpg` | 09-summit-seat-morning | cb21a20 | capture (tools/summit_preview.html, real SummitManager) | The meditation seat above the Kyoto basin, morning (the summit sky has no true dawn: 5.7-6.0 h reads as blue night, 6.4 h as bright day) | `node tools/hero_capture.mjs --only 09-summit-seat-morning` |
| `hero-summit-vista-dusk.jpg` | 10-summit-vista-dusk | d5e9ad9 | capture (tools/summit_preview.html, real SummitManager) | The summit vista at dusk | `node tools/hero_capture.mjs --only 10-summit-vista-dusk` |
| `hero-roof-road-michi-chidori.jpg` | 11-roof-road-michi-chidori | cb21a20 | capture (/kyoto-rooftops.html sandbox) | Roof Road: Michi and Chidori on the ridge at dusk, pagoda on the skyline | `node tools/hero_capture.mjs --only 11-roof-road-michi-chidori` |
| `hero-roof-road-okuribi.jpg` | 12-roof-road-finale | 6066092 | capture (/kyoto-rooftops.html sandbox) | Roof Road finale: the five Okuribi fires | `node tools/hero_capture.mjs --only 12-roof-road-finale` |
| `hero-parts-sheet-toro.jpg` | 13-parts-toro | d5e9ad9 | PARTS SHEET: real game frame, kit instance exploded by script | Parts sheet: the stone lantern (toro) exploded into its eight named parts | `node tools/hero_capture.mjs --only 13-parts-toro` |
| `hero-before-classic.jpg` | 14a-before-classic | d5e9ad9 | before/after pair, two separate real frames | Before: the classic set | `node tools/hero_capture.mjs --only 14a-before-classic` |
| `hero-after-modular.jpg` | 14b-after-modular | d5e9ad9 | before/after pair, two separate real frames | After: the modular kit, same camera | `node tools/hero_capture.mjs --only 14b-after-modular` |

Staging (`eval`/`after` in shots.json) only places Michi with `game.player`, hides DOM overlays (Kuro's greeting box in 04, the finale panel in 12) or, in the sandbox (11, 12), moves the page's own camera; nothing is drawn. Shot 13 builds a fresh `asset:toro` kit instance in the running game and lifts each named part (kiso, sao, chudai, hibukuro, lamp, halo, kasa, hoju) by height order; it is labelled a parts sheet.

`title-screen.jpg` (concept art, above) is NOT replaced: the game itself loads it as the title backdrop (`index.html` lines 11 and 806), so a screenshot of the title would be baked under its own title. The live menu is `hero-title-menu.jpg`.

The `capture-*.jpg` files of 2026-10-23 are replaced by the hero files (list in `docs/fable/handoff/h1-hero.md`).
