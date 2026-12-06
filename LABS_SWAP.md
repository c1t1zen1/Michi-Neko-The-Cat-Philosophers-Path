# LABS_SWAP — Lab → Game swap ledger

Compiled 2026-12-05 from `labs/asset_inventory.json` (source of truth, reviewed
2026-11-14), `labs/registry.js`, `src/kit/*` (28 families, ~196 defined ids) and
the `placeAsset` / `assets.build` call sites across `src/` and `rooftops/js/`.

> **Existing plan of record:** [`BUILD_GUIDE_FABLE.md`](BUILD_GUIDE_FABLE.md)
> (the modular asset swap — architecture, contract, swarm protocol, master
> board; paused 2026-11-16 pending the G-R review) plus its working files in
> `docs/fable/` and the generated per-asset matrix
> `docs/fable/baseline/swap_matrix.md` (`node tools/fable_swap_matrix.mjs`).
> This file is a flatter, hand-editable companion: PART 1 condenses the swap
> side into enable/verify checkboxes; PART 2 (the no-lab list) has no
> counterpart in the guide.

This file is split into **two independent work tracks** so two agent swarms can
run in parallel without touching each other's scope:

- **PART 1 — SWARM A: swap work.** Old classic builds in the game that have a
  lab-improved replacement (kit builder, CharacterDef or GrassSystem) ready or
  planned. Goal: verify and turn them on.
- **PART 2 — SWARM B: lab work.** Game-world items that have **no focused lab
  study** at all (per the coverage ledger). Goal: build labs for everything.

Shared vocabulary:

- `staged` — a modular (kit) builder already exists and the call site routes
  through `AssetRuntime`. The game still picks **classic** by default
  (`settings.assetSet = 'classic'` until Phase 9; quality `low` is always
  classic unless `?assets=` is explicit). The work is verify + enable.
- `promote` — a focused lab exists but no kit builder/asset id yet. The work
  is write the kit builder + wire the call site.
- `deferred` — routed through `placeAsset` but deliberately left classic in a
  lane handoff. The work is resolve the handoff reason, then promote.
- `shipped` — the running game code IS the lab output (nothing to swap).

## How a swap is activated (applies to every `staged` row)

- One asset, one session: `?swap=<id>` (or `?swap=<id>:modular`; `:classic`
  forces the old build back on).
- Whole kit, one session: `?assets=modular` (`auto` = modular except on
  quality `low`).
- Persistent per asset: `kit-overrides.json` →
  `"assets": { "<id>": { "variant": "modular", "params": {…} } }`.
- Cats and creatures are swapped through the characters system, not the kit:
  `src/characters/defs/<id>.js` + `assets.setFor(<key>)` (villager keys
  `luna`/`mochi`/`kuro`, `michiIsModular` for the player cat, `chidori` on the
  Roof Road). Same `?assets=modular` gate applies.
- Final goal per lane: flip `settings.assetSet` to `'modular'`/`'auto'` once
  the whole sheet verifies (Phase 9).

## Verification recipe (per item or per family)

```
node tools/kit_check.mjs            # contract, budgets, tags — must stay green
node tools/kit_test.mjs             # kit unit tests
# visual compare, served repo root:
#   /?swap=<id>            modular build
#   /?swap=<id>:classic    old build
# captures: node tools/game_shot.mjs / PLAYWRIGHT tools/headless.mjs
node tools/check_syntax.mjs         # after editing
node tools/kit_index.mjs            # regenerate src/kit/index.js if a family changes
```

Kit work lands in `src/kit/<family>/` behind `defineAsset` (contract:
`asset:<id>/<part>` names, tiers hero/mid/far, budgets in `budgets.js`,
`ctx.rng` streams only — never the valley's). New ids also need a
`placeAsset`/`assets.build` routing line at the classic call site, a row in
`labs/asset_inventory.json` evidence, and a catalog overlay entry in
`catalog/metadata.json` when they ship.

---

# ============================================================
# PART 1 — SWARM A: SWAP OLD BUILDS FOR LAB BUILDS
# ============================================================

Scope: every game asset that already has a lab-derived replacement path.
**Do not create new labs here** — that is Part 2's job.

### A·0 Track-level tasks

- [ ] Keep `kit-overrides.json` as the flip-board: add each verified id as
      `{ "variant": "modular" }` once it passes; the file already carries
      `edge-forest: classic` as the format example.
- [ ] Phase-9 default flip: when every staged row verifies, change
      `settings.assetSet` from `'classic'` (src/settings.js:24) and re-run
      the full kit + game verification.
- [ ] Cache-tag rule: editing any module requires bumping all `?v=` tags
      together (see AGENTS.md). `node tools/kit_check.mjs` fails on drift.

---

### A·1 Staged swaps — kit builder exists, classic still ships (191)

Per item: verify the modular build against classic (contract test + visual +
budgets + gameplay footprint), then enable via `kit-overrides.json`.

#### kit/ground — lab: ground (4)

- [ ] `valley-ground` — Valley ground and terrain — classic: `src/countryside.js`
- [ ] `path` — Cobbled valley path — classic: `src/countryside.js`
- [ ] `path-shoulders` — Earthen path shoulders — classic: `src/countryside.js`
- [ ] `path-slabs` — Walkway stone slabs — classic: `src/countryside.js`

#### kit/water — lab: water (6)

- [ ] `river` — River water surface and bed — classic: `src/countryside.js`
- [ ] `bridge` — Kiyomizu bridge, ramps and walkable rails — classic: `src/countryside.js`
- [ ] `paddies` — Rice-paddy water — classic: `src/countryside.js`
- [ ] `paddy-bunds` — Paddy beds and raised banks — classic: `src/countryside.js`
- [ ] `rice` — Rice stalks — classic: `src/countryside.js`
- [ ] `water-ripples` — Cat and koi ripple rings — classic: `src/countryside.js`

#### kit/ranges — lab: ranges (7)

- [ ] `mountains` — Valley mountain terrain and ridges — classic: `src/countryside.js`
- [ ] `edge-forest` — Edge-forest broadleaf tree wall — classic: `src/countryside.js` — _currently pinned `classic` in kit-overrides.json; last blocker to clear_
- [ ] `edge-undergrowth` — Edge shrubs and shrine corridor thicket — classic: `src/countryside.js`
- [ ] `foothill-forest` — Foothill cedars and broadleaf crowns — classic: `src/countryside.js`
- [ ] `distant-village` — Distant valley village houses and hearth windows — classic: `src/countryside.js`
- [ ] `mist-ring` — Valley mist ring — classic: `src/countryside.js`
- [ ] `dawn-mist` — River dawn mist ribbons — classic: `src/countryside.js`

#### kit/trees — lab: trees (4)

- [ ] `sakura` — Sakura trees — classic: `src/vegetation.js`
- [ ] `maples` — Maple trees — classic: `src/vegetation.js`
- [ ] `pines` — Garden pines — classic: `src/vegetation.js`
- [ ] `rim-trees` — Rim sakura, maple and pine leaf masses — classic: `src/vegetation.js`

#### kit/greenery — lab: greenery (3)

- [ ] `bamboo-groves` — Bamboo groves, culms and leaves — classic: `src/vegetation.js`
- [ ] `street-bushes` — Street bushes — classic: `src/countryside.js`
- [ ] `roadside-moss` — Roadside moss patches — classic: `src/countryside.js`

#### kit/machiya — lab: machiya (14)

- [ ] `tea-house` — Machiya tea house — classic: `src/countryside.js`
- [ ] `residence` — Craftsman residence — classic: `src/countryside.js`
- [ ] `secret-house` — Hisomu-an secret machiya — classic: `src/countryside.js`
- [ ] `street-house` — Village street house — classic: `src/countryside.js`
- [ ] `kawara-roof` — Kawara roof slopes, end tiles, ridge and onigawara — classic: `src/countryside.js`
- [ ] `koushi` — Koushi lattice and framing — classic: `src/countryside.js`
- [ ] `engawa` — Engawa deck, plinths and stepping stone — classic: `src/countryside.js`
- [ ] `timber-frame` — Timber posts, sills and eave beams — classic: `src/countryside.js`
- [ ] `upper-windows` — Upper-storey timber lattice windows — classic: `src/countryside.js`
- [ ] `noren` — Noren shop curtains — classic: `src/countryside.js`
- [ ] `namako` — Namako skirt walls — classic: `src/countryside.js`
- [ ] `tea-bench` — Tea-house bench and mosen cushion — classic: `src/countryside.js`
- [ ] `secret-door` — Secret sliding door — classic: `src/countryside.js`
- [ ] `lock-plate` — Antique brass padlock emblem — classic: `src/countryside.js`

#### kit/alley — lab: alley (2)

- [ ] `crates` — Climbable crate stacks — classic: `src/countryside.js`
- [ ] `sake-barrel` — Climb-route sake barrel — classic: `src/countryside.js`

#### kit/lanterns — lab: lanterns (6)

- [ ] `toro` — Stone toro lanterns and halos — classic: `src/countryside.js`
- [ ] `chochin` — Hanging chochin lanterns — classic: `src/countryside.js`
- [ ] `street-lamps` — Street lamp posts — classic: `src/countryside.js`
- [ ] `pool-toro` — Moon Pool stone toro — classic: `src/hidden_places.js`
- [ ] `andon` — Andon paper floor lantern — classic: `src/interior.js`
- [ ] `courtyard-toro` — Courtyard stone lantern — classic: `src/interior.js`

#### kit/fences — lab: fences (3)

- [ ] `bamboo-fence` — Bamboo fence runs — classic: `src/countryside.js`
- [ ] `corral` — Bamboo corral assembly — classic: `src/countryside.js`
- [ ] `corral-sign` — Corral warning sign — classic: `src/countryside.js`

#### kit/rocks — lab: rocks (2)

- [ ] `path-boulders` — Path boulders — classic: `src/countryside.js`
- [ ] `key-rock` — Key-hiding rock and companion stones — classic: `src/countryside.js`

#### kit/garden — lab: garden (2)

- [ ] `shishi` — Shishi-odoshi feeder, rocker, pivot and basin — classic: `src/countryside.js`
- [ ] `wind-chime` — Furin wind chime — classic: `src/countryside.js`

#### kit/shrine — lab: shrine (7)

- [ ] `torii` — Valley torii gate and climbing joinery — classic: `src/countryside.js`
- [ ] `shrine-hall` — Shrine hall, steps and roof — classic: `src/countryside.js`
- [ ] `shimenawa` — Sacred shimenawa rope and shide — classic: `src/countryside.js`
- [ ] `shrine-bell` — Shrine hanging bell and cords — classic: `src/countryside.js`
- [ ] `offering-box` — Saisen-bako offering box — classic: `src/countryside.js`
- [ ] `mist-altar` — Mist altar plinth, bell, spirit flame and ring — classic: `src/countryside.js`
- [ ] `offering-bells` — Five collectible offering bells — classic: `src/countryside.js`

#### kit/pagoda — lab: pagoda (1)

- [ ] `distant-pagoda` — Valley distant pagoda — classic: `src/countryside.js`

#### kit/nest — lab: nest (3)

- [ ] `nest` — Rooftop bird nest — classic: `src/countryside.js`
- [ ] `nest-eggs` — Three speckled nest eggs — classic: `src/countryside.js`
- [ ] `guardian-feather` — Guardian's Feather trophy — classic: `src/countryside.js`

#### kit/keepsakes — lab: keepsakes (6)

- [ ] `yarn` — Yarn balls — classic: `src/countryside.js`
- [ ] `key` — Antique secret-house key — classic: `src/countryside.js`
- [ ] `dango` — Golden Dango / River-Spirit Charm — classic: `src/countryside.js`
- [ ] `jade-paw` — Jade Paw corral reward — classic: `src/countryside.js`
- [ ] `secret-fish` — Secret-house grilled fish treat — classic: `src/countryside.js`
- [ ] `interior-fish` — Tea-house grilled sea-bream platter — classic: `src/interior.js`

#### kit/hidden — lab: moonpool (15)

- [ ] `moon-pool` — Moon Pool assembly — classic: `src/hidden_places.js`
- [ ] `pool-apron` — Moon Pool mossy apron — classic: `src/hidden_places.js`
- [ ] `pool-water` — Moon Pool water and caustic layer — classic: `src/hidden_places.js`
- [ ] `pool-moon` — Moon reflection disc — classic: `src/hidden_places.js`
- [ ] `pool-rim` — Pool rim stones — classic: `src/hidden_places.js`
- [ ] `lily-pads` — Lily pads — classic: `src/hidden_places.js`
- [ ] `lotus` — Lotus blossoms — classic: `src/hidden_places.js`
- [ ] `pool-seat` — Pool sitting stone — classic: `src/hidden_places.js`
- [ ] `pool-motes` — Moon Pool rising motes — classic: `src/hidden_places.js`
- [ ] `lantern-glade` — Lantern Glade complete clearing — classic: `src/hidden_places.js`
- [ ] `glade-floor` — Glade leaf-litter ground — classic: `src/hidden_places.js`
- [ ] `glade-bamboo` — Glade bamboo ring and drooping leaves — classic: `src/hidden_places.js`
- [ ] `glade-lanterns` — Glade paper lanterns and glow — classic: `src/hidden_places.js`
- [ ] `glade-seat` — Glade seat and mossy central boulder — classic: `src/hidden_places.js`
- [ ] `glade-fireflies` — Glade fireflies — classic: `src/hidden_places.js`

#### kit/interiors — lab: interiors (17)

- [ ] `tea-interior` — Tea-house interior assembly — classic: `src/interior.js`
- [ ] `tatami` — Eight-mat tatami floor and borders — classic: `src/interior.js`
- [ ] `interior-frame` — Interior walls, timber posts and ceiling beams — classic: `src/interior.js`
- [ ] `shoji-doors` — Entrance and exit shoji doors — classic: `src/interior.js`
- [ ] `tokonoma` — Tokonoma alcove — classic: `src/interior.js`
- [ ] `scroll` — Kakejiku hanging scroll — classic: `src/interior.js`
- [ ] `bonsai` — Tokonoma bonsai pine — classic: `src/interior.js`
- [ ] `chabudai` — Chabudai low table — classic: `src/interior.js`
- [ ] `teaware` — Ceramic teapot and yunomi cups — classic: `src/interior.js`
- [ ] `zabuton` — Zabuton nap bed and embroidered tassels — classic: `src/interior.js`
- [ ] `courtyard-gravel` — Courtyard rock-garden gravel — classic: `src/interior.js`
- [ ] `courtyard-wall` — Courtyard boundary timber wall — classic: `src/interior.js`
- [ ] `knockables` — Three tabletop knockables (white cup, blue bowl, white sphere) — classic: `src/interior.js`
- [ ] `secret-tatami` — Secret-house tatami — classic: `src/countryside.js`
- [ ] `secret-table` — Secret-house table and teaware — classic: `src/countryside.js`
- [ ] `secret-bed` — Secret-house nap cushion — classic: `src/countryside.js`
- [ ] `secret-andon` — Secret-house andon — classic: `src/countryside.js`

#### kit/sky — lab: sky (3)

- [ ] `clouds` — Painted cloud sprites — classic: `src/sky.js`
- [ ] `stars` — Twinkling stars — classic: `src/sky.js`
- [ ] `moon` — Crescent moon — classic: `src/sky.js`

#### kit/weather — labs: weather + komorebi (8)

- [ ] `rain-ripples` — Separate raindrop ripple pool — classic: `src/countryside.js`
- [ ] `dappled-light` — Projected dappled light pools — classic: `src/vegetation.js`
- [ ] `rain` — Valley rain streaks — classic: `src/particles.js`
- [ ] `river-petals` — River petal rafts — classic: `src/particles.js`
- [ ] `falling-petals` — Falling sakura petals — classic: `src/particles.js`
- [ ] `fireflies` — Ambient valley fireflies — classic: `src/particles.js`
- [ ] `dust-motes` — Ambient dust motes — classic: `src/particles.js`
- [ ] `snow` — Valley snowfall — classic: `src/particles.js`

#### kit/critters — lab: critters (3)

- [ ] `sparrows` — Valley sparrows — classic: `src/ambient_life.js`
- [ ] `koi` — River koi (procedural coat variants) — classic: `src/ambient_life.js`
- [ ] `butterflies` — Valley butterflies — classic: `src/ambient_life.js`

#### kit/creatures — lab: critters (2)

- [ ] `larry` — Larry the turtle — classic: `src/countryside.js`
- [ ] `guardian-crows` — Nest guardian crows — classic: `src/ambient_life.js`

#### characters path — lab: villagers (4)

Swapped via `src/characters/defs/*` + `assets.setFor(key)`, not the kit;
`?assets=modular` gates them the same way (classic on quality `low`).

- [ ] `luna` — Luna — classic: `src/npc.js` — lab: villagers/luna
- [ ] `mochi` — Mochi — classic: `src/npc.js` — lab: villagers/mochi
- [ ] `kuro` — Kuro — classic: `src/npc.js` — lab: villagers/kuro
- [ ] `michi` — Michi (player cat) — classic: `src/player.js` (`michiIsModular` + `MICHI_MODULAR` def already wired)

#### kit/clearing — lab: summit (5)

- [ ] `summit-entry` — Summit approach steps, landing and entrance torii — classic: `src/mountaintop.js`
- [ ] `meditation-stone` — Meditation stone, enso and approach stones — classic: `src/mountaintop.js`
- [ ] `summit-path` — Lower stone path, stones and lanterns — classic: `src/mountaintop.js`
- [ ] `summit-enso` — Weathered enso marking — classic: `src/mountaintop.js`
- [ ] `summit-furin` — Summit meditation furin — classic: `src/mountaintop.js`

#### kit/vista — lab: summit (9)

- [ ] `vista-terrain` — Vista Yodo River and road ribbons — classic: `src/mountaintop.js`
- [ ] `summit-pagoda` — Higashiyama pagoda and evening lanterns — classic: `src/mountaintop.js`
- [ ] `summit-bay` — Bay water, coastline and sun glints — classic: `src/mountaintop.js`
- [ ] `harbour` — Harbour skyline, islands, bridge and Ferris wheel — classic: `src/mountaintop.js`
- [ ] `horizon` — Summit horizon mountain ranges — classic: `src/mountaintop.js`
- [ ] `summit-vista` — Layered Kyoto Bay vista assembly — classic: `src/mountaintop.js`
- [ ] `kyoto-city` — Summit Kyoto houses, eaves, window lights and gardens — classic: `src/mountaintop.js`
- [ ] `bay-bridge` — Bay bridge — classic: `src/mountaintop.js`
- [ ] `ferris-wheel` — Harbour Ferris wheel — classic: `src/mountaintop.js`

#### kit/summitlife — lab: summit (8)

- [ ] `summit-snow` — Summit snowfall — classic: `src/mountaintop.js`
- [ ] `summit-rain` — Summit rainfall — classic: `src/mountaintop.js`
- [ ] `summit-pollen` — Summit pollen — classic: `src/mountaintop.js`
- [ ] `summit-petals` — Summit sakura petals — classic: `src/mountaintop.js`
- [ ] `shrine-rays` — Valley-to-summit shrine beacon rays — classic: `src/mountaintop.js`
- [ ] `summit-light` — Supplementary summit sky and rim lights — classic: `src/mountaintop.js`
- [ ] `summit-butterflies` — Summit butterfly visitors — classic: `src/mountaintop.js`
- [ ] `summit-birds` — Summit fly-by bird palette variants — classic: `src/mountaintop.js`

#### kit/roofstreets — lab: roofroad piece shelf (14)

- [ ] `roof-river-steps` — River steps down from the bridge — classic: `rooftops/js/pieces/steps.js`
- [ ] `roof-kido` — Kido gate — classic: `rooftops/js/pieces/kido.js`
- [ ] `roof-machiya` — Machiya (walls, roof, drying deck, lanterns, dressing) — classic: `rooftops/js/pieces/house.js`
- [ ] `roof-kura` — Kura storehouse — classic: `rooftops/js/pieces/kura.js`
- [ ] `roof-komayose` — Komayose rails — classic: `rooftops/js/pieces/komayose.js`
- [ ] `roof-inuyarai` — Inuyarai — classic: `rooftops/js/pieces/inuyarai.js`
- [ ] `roof-tsuboniwa` — Tsuboniwa tree over a wall — classic: `rooftops/js/pieces/tsuboniwa.js`
- [ ] `roof-yuka` — Yuka decks and kaisho plank — classic: `rooftops/js/pieces/deck.js`
- [ ] `roof-lantern-post` — Lantern post with red chōchin — classic: `rooftops/js/pieces/post.js`
- [ ] `roof-crates` — Crates — classic: `rooftops/js/downtown.js`
- [ ] `roof-barrels` — Barrels — classic: `rooftops/js/downtown.js`
- [ ] `roof-komodaru` — Komodaru (straw-wrapped sake casks) — classic: `rooftops/js/downtown.js`
- [ ] `roof-utility-poles` — Utility poles and wires — classic: `rooftops/js/downtown.js`
- [ ] `roof-trellises` — Vine trellises — classic: `rooftops/js/downtown.js`

#### kit/roofcanal — lab: roofroad piece shelf (16)

- [ ] `roof-canal` — Takase canal water and towpath — classic: `rooftops/js/pieces/water.js`
- [ ] `roof-canal-banks` — Canal banks (stakes, drains, rain chains, greenery) — classic: `rooftops/js/pieces/canalQuarter.js`
- [ ] `roof-stepping-stones` — Stepping stones — classic: `rooftops/js/pieces/steppingStone.js`
- [ ] `roof-canal-landings` — Canal landings — classic: `rooftops/js/pieces/canalLanding.js`
- [ ] `roof-footbridge` — Canal footbridge — classic: `rooftops/js/pieces/canalBridge.js`
- [ ] `roof-toro` — Stone tōrō — classic: `rooftops/js/pieces/toro.js`
- [ ] `roof-cherry-boughs` — Cherry boughs over the canal — classic: `rooftops/js/pieces/cherry.js`
- [ ] `roof-takasebune` — Takasebune (hull, bales, planks, wake) — classic: `rooftops/js/pieces/boat.js`
- [ ] `roof-canopy` — Nishiki glass canopy — classic: `rooftops/js/pieces/canopy.js`
- [ ] `roof-canopy-vents` — Canopy vents — classic: `rooftops/js/pieces/vent.js`
- [ ] `roof-market-stalls` — Nishiki market stalls — classic: `rooftops/js/pieces/shopfronts.js`
- [ ] `roof-skylight-bridge` — Skylight bridge (market crossing) — classic: `rooftops/js/pieces/marketCrossing.js`
- [ ] `roof-lines` — Laundry, tow and lantern lines — classic: `rooftops/js/pieces/rope.js`
- [ ] `roof-cistern` — Rooftop cistern — classic: `rooftops/js/pieces/cistern.js`
- [ ] `roof-chimney` — Chimney and rain cap — classic: `rooftops/js/pieces/chimney.js`
- [ ] `roof-futon-racks` — Futon racks — classic: `rooftops/js/pieces/futonRack.js`

#### kit/rooffestival — lab: roofroad piece shelf (12)

- [ ] `roof-yatai` — Yatai festival stalls — classic: `rooftops/js/pieces/yatai.js`
- [ ] `roof-lantern-racks` — Festival lantern racks — classic: `rooftops/js/pieces/rack.js`
- [ ] `roof-hoko` — Hoko float (wheels, brocade, roof, shingi mast, tassels) — classic: `rooftops/js/pieces/float.js`
- [ ] `roof-temple-gate` — Temple gate — classic: `rooftops/js/pieces/gate.js`
- [ ] `roof-tsuiji` — Tsuiji temple wall — classic: `rooftops/js/pieces/tsuiji.js`
- [ ] `roof-yama` — Yama float — classic: `rooftops/js/downtown.js`
- [ ] `roof-distant-city` — Distant city (instanced roofscape) — classic: `rooftops/js/pieces/skyline.js`
- [ ] `roof-skyline-pagodas` — Skyline pagodas — classic: `rooftops/js/pieces/skyline.js`
- [ ] `roof-sky` — Sky dome, clouds and moon (afternoon to festival night) — classic: `rooftops/js/sky.js`
- [ ] `roof-hills` — Ring of hills around the basin — classic: `rooftops/js/sky.js`
- [ ] `roof-okuribi` — Okuribi: the five fires on the hills — classic: `rooftops/js/sky.js`
- [ ] `roof-atmosphere` — Atmosphere: petals, chimney smoke, birds, dust, fireflies, landing bursts — classic: `rooftops/js/atmosphere.js`

#### kit/roofcast — lab: roofroad piece shelf (5)

- [ ] `roof-villagers` — Roof Road villagers — classic: `rooftops/js/downtown.js`
- [ ] `roof-shoki` — Clay Shōki (the seven guardians) — classic: `rooftops/js/pieces/pickups.js`
- [ ] `roof-treats` — Treats — classic: `rooftops/js/pieces/pickups.js`
- [ ] `roof-boatman` — Takasebune boatman — classic: `rooftops/js/pieces/boat.js`
- [ ] `roof-hayashi` — Hayashi musicians on the hoko — classic: `rooftops/js/pieces/float.js`

---

### A·2 Promote — focused lab exists, no kit builder yet (4)

These have lab studies but no asset id. Work = add the kit asset (or extend an
existing family) AND wire the call site — these four are **not** routed through
`placeAsset` today, so the routing line is part of the task.

- [ ] `sky-dome` — Sky dome and day/night palette — classic: `src/sky.js` `buildDome()` — lab: `sky/sky-game` — add to kit/sky + route
- [ ] `scent` — Scent-trail glowing particles — classic: `src/scent.js` `build()` — lab: `weather/scent` — add to kit/weather + route
- [ ] `splash` — Player water-entry splash droplets — classic: `src/player.js` droplet pool — lab: `weather/entry-splash` — add to kit/weather + route
- [ ] `landing-dust` — Landing dust puffs — classic: `src/context_actions.js` `spawnLandDust()` — lab: `weather/landing-dust` — add to kit/weather + route

---

### A·3 Deferred — routed, kit lane paused (25)

The call site already falls back to classic; each was deliberately deferred in
a lane handoff. Work = resolve the handoff reason (see `docs/fable/handoff/`
and `docs/fable/status/`), then promote. All except `meadow-system` also lack
a focused lab — see PART 2 for the specimen gap.

#### Valley / summit deferrals (13)

- [ ] `summit-meadow` — Summit meadow clearing — classic: `src/mountaintop.js` — deferred in clearing lane (`docs/fable/handoff/s2-clearing.md`); no focused lab
- [ ] `summit-trees` — Summit trees, back brush and brow stones — classic: `src/mountaintop.js` — deferred s2-clearing; no focused lab
- [ ] `meditation-atmosphere` — Meditation sun pool, motes and furin — classic: `src/mountaintop.js` — deferred s2-clearing; no focused lab
- [ ] `summit-shoulder` — Torii approach earthen shoulder — classic: `src/mountaintop.js` — deferred s2-clearing; no focused lab
- [ ] `summit-terrain` — Summit flanks and basin landform — classic: `src/mountaintop.js` — deferred s2-clearing; no focused lab
- [ ] `slope-forest` — Summit slope forest species — classic: `src/mountaintop.js` — deferred s2-clearing; no focused lab
- [ ] `summit-grass` — Summit biome grass field — classic: `src/mountaintop.js` — deferred s2-clearing; GrassSystem recipes already cover the technique
- [ ] `summit-clouds` — Summit cumulus and storm cloud banks — classic: `src/mountaintop.js` — deferred s3-vista ("the sky kit is not merged"); needs the sky kit merged first
- [ ] `summit-wildlife` — Umbrella row for summit butterflies + fly-by birds — classic: `src/mountaintop.js` — deferred s4-summitlife (builds nothing itself; the two routed ids in A·1 cover it)
- [ ] `meadow-system` — Valley biome layout and grass LOD rings — classic: `src/vegetation.js` `buildMeadow()` — GrassSystem already runs lab recipes; decide whether a kit meadow layout asset is wanted or keep classic
- [ ] `village-street` — Village street assembly — classic: `src/countryside.js` `buildVillageStreet()` — kit houses exist; the street *layout* assembly has no kit and no focused lab
- [ ] `god-rays` — Valley god-ray cards — classic: `src/particles.js` `buildGodRays()` — routed already; related study `sky/air-rays` only (see PART 2)
- [ ] `blender-roofscape` — Optional Blender Kyoto roofscape GLB — classic: `src/mountaintop.js` — media asset with fallback, intentionally not a kit asset; decide keep-or-replace

#### Roof Road deferred piece ids (12)

Left classic by the r2 part-c and r3 lanes (BUILD_GUIDE_FABLE §0 "Deferred kit
ids"). All are routed through `buildWorld`'s per-piece AssetRuntime and fall
back to classic; all are `shelf`-only in the ledger (PART 2/B·7).

- [ ] `roof-street` — Street ribbons (Kamo gravel and river, canal bank, market slabs, cobbled lanes) — classic: `rooftops/js/pieces/street.js` — deferred r2-c
- [ ] `roof-bridge` — Sanjō bridge (riverbed, deck joinery, piers, giboshi caps, ramp) — classic: `rooftops/js/pieces/bridge.js` — deferred r2-c
- [ ] `roof-corner-house` — Corner house with hip roof and drying deck — classic: `rooftops/js/pieces/corner.js` — deferred r2-c
- [ ] `roof-roji` — Roji side alley (drain, tobi-ishi, tsukubai, service door) — classic: `rooftops/js/pieces/roji.js` — deferred r2-c
- [ ] `roof-balconies` — Engawa, shop awnings and alley bridges — classic: `rooftops/js/pieces/balcony.js` — deferred r2-c
- [ ] `roof-zushi` — Zushi tunnels under bridged machiya — classic: `rooftops/js/downtown.js` — deferred r2-c
- [ ] `roof-alley-pockets` — Alley pockets (flags, casks, ita-bei, shed eave) — classic: `rooftops/js/downtown.js` — deferred r2-c
- [ ] `roof-alley-routes` — Alley routes through the downtown blocks — classic: `rooftops/js/downtown.js` — deferred r2-c
- [ ] `roof-ground` — Ground plane under the run — classic: `rooftops/js/build.js` — deferred r2-c
- [ ] `roof-willows` — Canal willows — classic: `rooftops/js/downtown.js` — deferred r3
- [ ] `roof-culvert-ledges` — Culvert ledges — classic: `rooftops/js/downtown.js` — deferred r3
- [ ] `roof-tenmangu-gate` — Tenmangū gate — classic: `rooftops/js/downtown.js` — deferred r3

---

### A·4 Already lab-native — no swap needed (13)

The Grass Lab's twenty designs shipped directly as the game's `GrassSystem`
(LOD rings + zones in `src/grass.js`). Listed so the swarm doesn't re-open them;
re-verify only if the Grass Lab gains new recipes.

- [x] `meadow-system` technique — grass/ring-lod (see A·3 for the routing decision)
- [x] `grass-near` — grass/bezier
- [x] `grass-mid` — grass/triquad
- [x] `grass-far` — grass/meadow-painted
- [x] `grass-thicket` — grass/meadow-thicket
- [x] `grass-flowers` — grass/wildflowers
- [x] `grass-susuki` — grass/susuki
- [x] `grass-mown` — grass/mown
- [x] `grass-lantern` — grass/lantern
- [x] `grass-sumi` — grass/sumi
- [x] `grass-yarn` — grass/yarn
- [x] `grass-shell` — grass/carpet-blades
- [x] `grass-moss` — grass/moss

---
---

# ============================================================
# PART 2 — SWARM B: GAME ITEMS WITH NO FOCUSED LAB
# ============================================================

Scope: every active inventory row whose strongest evidence is **review sheet,
embedded, related or missing** — i.e. no named lab specimen studies it. Task:
build a focused lab (or extend an existing one) for each. `labs/registry.js`
holds the 22 labs + 4 extras; follow the `runLab(def)` /
`labs/shared/workshop.js` pattern used by the 15 newer labs.

Tags used below: `none` (no evidence at all), `related` (a study of a similar
object exists), `embedded` (visible inside another specimen), `review` (a
preview/review sheet can show it), `shelf` (the Roof Road piece shelf at
labs/roofroad shows it), `kit` (a kit builder already exists — the lab is for
study/iteration, not for unblocking a swap).

### B·1 The cat — player model & wearables (6)

Review sheets exist (`tools/cat_preview.html`); no lab. The characters system
already swaps modular bodies — labs here would iterate on look, not unblock
swaps.

- [ ] `michi` — Michi (player cat) — `review` — src: `src/player.js`, `src/cat.js` — modular def exists (`MICHI_MODULAR`); lab would be a dedicated player-model study
- [ ] `cat-coat` — Cat body, fur and tabby coats — `review` — src: `src/cat.js`, `src/cat_anatomy.js`, `src/cat_shading.js`
- [ ] `cat-face` — Cat nose, muzzle, whiskers, ears and painted eyes — `review` — src: `src/cat.js`
- [ ] `cat-collar` — Braided collar, bow and brass bell — `review` — src: `src/cat.js`
- [ ] `master-bells` — Master Cat gold and twin bells — `none` — src: `src/cat.js` `setMasterCat()`
- [ ] `cat-shadow` — Cat contact-shadow blob — `embedded` — src: `src/cat.js`

### B·2 Village gates & street assembly (3)

- [ ] `valley-seven-posts` — Seven Posts: bridge giboshi caps + bridge Shōki (Roof Road unlock) — `related` — src: `src/rooftops/valley.js`
- [ ] `valley-odoi` — Odoi bank, bamboo thicket and noren gate (Roof Road entry) — `none` — src: `src/rooftops/valley.js`
- [ ] `village-street` — Village street assembly (whole-street layout) — `related` — src: `src/countryside.js` — already routed; machiya lab studies single houses only

### B·3 Trees & small vegetation (8)

`labs/trees/` exists as an extra and kit/trees builds four assets — the gap is
focused specimens mapped in the ledger (trunks/limbs/canopies have none; the
four species rows are review-sheet only).

- [ ] `sakura` — Sakura trees — `review` + kit — src: `src/vegetation.js`
- [ ] `maples` — Maple trees — `review` + kit — src: `src/vegetation.js`
- [ ] `pines` — Garden pines — `review` + kit — src: `src/vegetation.js`
- [ ] `rim-trees` — Rim sakura, maple and pine leaf masses — `review` + kit — src: `src/vegetation.js`
- [ ] `tree-trunks` — Tree trunks and limbs (deferred kit id; `buildSkeleton` waits) — `review` — src: `src/vegetation.js`
- [ ] `tree-canopies` — Leaf sprays and clumped/mass canopy families (deferred kit id; `buildCanopyOnly` waits) — `review` — src: `src/foliage.js`
- [ ] `roadside-moss` — Roadside moss tufts — `related` + kit — src: `src/countryside.js`
- [ ] `grass-fireflies` — River-bank grass fireflies (GrassSystem particle shader) — `related` — src: `src/grass.js`

### B·4 Light, sky & post pipeline (5)

System-level looks; labs exist for adjacent techniques (`sky/air-rays`,
`summit/haze`, `ground/kuwahara`) but none reproduces the game implementation.

- [ ] `sky-light` — Sun, hemisphere, fill and bounce lighting rig — `related` — src: `src/sky.js`
- [ ] `god-rays` — Valley god-ray cards — `related` — src: `src/particles.js` — already routed (see A·3)
- [ ] `ao` — Screen-space ambient occlusion — `none` — src: `src/postfx.js`
- [ ] `atmosphere` — Screen-space distance and height atmosphere pass — `related` — src: `src/postfx.js`
- [ ] `grade` — Painterly colour grading, vignette, grain and fringe — `related` — src: `src/postfx.js`

### B·5 Hidden-places & interior stragglers (2)

Kit builders exist; labs are for study only.

- [ ] `pool-toro` — Moon Pool stone toro — `embedded` + kit — src: `src/hidden_places.js`
- [ ] `courtyard-toro` — Courtyard stone lantern — `related` + kit — src: `src/interior.js`

### B·6 Summit scene — 天上 (12)

The summit lab was "a study only"; the summit itself is covered by the summit
preview (`tools/summit_preview`, `summit-review/whole-scene`) and kit lanes
s2-clearing / s3-vista / s4-summitlife. Eight of these are the deferred rows in
A·3 — lab specimens would unblock them.

- [ ] `summit-meadow` — Summit meadow clearing — `review` — src: `src/mountaintop.js`
- [ ] `summit-trees` — Summit trees, back brush and brow stones — `review` — src: `src/mountaintop.js`
- [ ] `meditation-atmosphere` — Meditation sun pool, motes and furin — `review` — src: `src/mountaintop.js`
- [ ] `summit-shoulder` — Torii approach earthen shoulder — `review` — src: `src/mountaintop.js`
- [ ] `summit-terrain` — Summit flanks and basin landform — `review` — src: `src/mountaintop.js`
- [ ] `slope-forest` — Summit slope forest species — `review` — src: `src/mountaintop.js`
- [ ] `summit-clouds` — Summit cumulus and storm cloud banks — `review` — src: `src/mountaintop.js`
- [ ] `summit-grass` — Summit biome grass field layout — `review` — src: `src/mountaintop.js`
- [ ] `summit-wildlife` — Summit butterflies and fly-by birds (umbrella) — `related` — src: `src/mountaintop.js`
- [ ] `summit-vista` — Layered Kyoto Bay vista assembly (as assembled, not the layers) — `related` + kit — src: `src/mountaintop.js`
- [ ] `blender-roofscape` — Optional Blender Kyoto roofscape GLB — `review` — src: `src/mountaintop.js`
- [ ] `summit-transition` — Optional summit transition video — `none` — src: `src/mountaintop.js`

### B·7 Roof Road — 屋根道 (62)

The piece shelf `labs/roofroad/` can display each piece type (`shelf` tag) and
47 kit builders are staged — but no piece has a *focused* lab study. Grouped by
scene so each group can become one lab or a small set of labs. Classic sources
live in `rooftops/js/pieces/` and `rooftops/js/`.

#### Mouth 1–2 · Bridgehead & village street (4)

- [ ] `roof-street` — Street ribbons: Kamo gravel and river, canal bank, market slabs, cobbled lanes — `shelf` — `pieces/street.js`
- [ ] `roof-river-steps` — River steps down from the bridge — `shelf` + kit — `pieces/steps.js`
- [ ] `roof-bridge` — Sanjō bridge: riverbed, deck joinery, piers, giboshi caps, ramp — `shelf` — `pieces/bridge.js`
- [ ] `roof-kido` — Kido gate — `shelf` + kit — `pieces/kido.js`

#### Mouth 2 · Downtown machiya & lanes (7)

- [ ] `roof-machiya` — Machiya (walls, roof, drying deck, lanterns, dressing) — `shelf` + kit — `pieces/house.js`
- [ ] `roof-kura` — Kura storehouse — `shelf` + kit — `pieces/kura.js`
- [ ] `roof-corner-house` — Corner house with hip roof and drying deck — `shelf` — `pieces/corner.js`
- [ ] `roof-komayose` — Komayose rails — `shelf` + kit — `pieces/komayose.js`
- [ ] `roof-inuyarai` — Inuyarai — `shelf` + kit — `pieces/inuyarai.js`
- [ ] `roof-roji` — Roji side alley (drain, tobi-ishi, tsukubai, service door) — `shelf` — `pieces/roji.js`
- [ ] `roof-tsuboniwa` — Tsuboniwa tree over a wall — `shelf` + kit — `pieces/tsuboniwa.js`

#### Mouth 2–3 · Alley & deck props (11)

- [ ] `roof-yuka` — Yuka decks and kaisho plank — `shelf` + kit — `pieces/deck.js`
- [ ] `roof-balconies` — Engawa, shop awnings and alley bridges — `shelf` — `pieces/balcony.js`
- [ ] `roof-lantern-post` — Lantern post with red chōchin — `shelf` + kit — `pieces/post.js`
- [ ] `roof-crates` — Crates — `shelf` + kit — `downtown.js`
- [ ] `roof-barrels` — Barrels — `shelf` + kit — `downtown.js`
- [ ] `roof-komodaru` — Komodaru (straw-wrapped sake casks) — `shelf` + kit — `downtown.js`
- [ ] `roof-zushi` — Zushi tunnels under bridged machiya — `shelf` — `downtown.js`
- [ ] `roof-alley-pockets` — Alley pockets (flags, casks, ita-bei, shed eave) — `shelf` — `downtown.js`
- [ ] `roof-alley-routes` — Alley routes through the downtown blocks — `shelf` — `downtown.js`
- [ ] `roof-utility-poles` — Utility poles and wires — `shelf` + kit — `downtown.js`
- [ ] `roof-trellises` — Vine trellises — `shelf` + kit — `downtown.js`

#### Mouth 3–4 · Takase canal (10)

- [ ] `roof-canal` — Canal water and towpath — `shelf` + kit — `pieces/water.js`
- [ ] `roof-canal-banks` — Canal banks (stakes, drains, rain chains, greenery) — `shelf` + kit — `pieces/canalQuarter.js`
- [ ] `roof-stepping-stones` — Stepping stones — `shelf` + kit — `pieces/steppingStone.js`
- [ ] `roof-canal-landings` — Canal landings — `shelf` + kit — `pieces/canalLanding.js`
- [ ] `roof-footbridge` — Canal footbridge — `shelf` + kit — `pieces/canalBridge.js`
- [ ] `roof-toro` — Stone tōrō — `shelf` + kit — `pieces/toro.js`
- [ ] `roof-cherry-boughs` — Cherry boughs over the canal — `shelf` + kit — `pieces/cherry.js`
- [ ] `roof-takasebune` — Takasebune (hull, bales, planks, wake) — `shelf` + kit — `pieces/boat.js`
- [ ] `roof-willows` — Canal willows — `shelf` — `downtown.js`
- [ ] `roof-culvert-ledges` — Culvert ledges — `shelf` — `downtown.js`

#### Mouth 4–5 · Nishiki market (5)

- [ ] `roof-canopy` — Nishiki glass canopy — `shelf` + kit — `pieces/canopy.js`
- [ ] `roof-canopy-vents` — Canopy vents — `shelf` + kit — `pieces/vent.js`
- [ ] `roof-market-stalls` — Market stalls — `shelf` + kit — `pieces/shopfronts.js`
- [ ] `roof-skylight-bridge` — Skylight bridge (market crossing) — `shelf` + kit — `pieces/marketCrossing.js`
- [ ] `roof-lines` — Laundry, tow and lantern lines — `shelf` + kit — `pieces/rope.js`

#### Rooftop dressing (3)

- [ ] `roof-cistern` — Rooftop cistern — `shelf` + kit — `pieces/cistern.js`
- [ ] `roof-chimney` — Chimney and rain cap — `shelf` + kit — `pieces/chimney.js`
- [ ] `roof-futon-racks` — Futon racks — `shelf` + kit — `pieces/futonRack.js`

#### Mouth 6–7 · Temple & Gion festival (7)

- [ ] `roof-tenmangu-gate` — Tenmangū gate — `shelf` — `downtown.js`
- [ ] `roof-yatai` — Yatai festival stalls — `shelf` + kit — `pieces/yatai.js`
- [ ] `roof-lantern-racks` — Festival lantern racks — `shelf` + kit — `pieces/rack.js`
- [ ] `roof-hoko` — Hoko float (wheels, brocade, roof, shingi mast, tassels) — `shelf` + kit — `pieces/float.js`
- [ ] `roof-temple-gate` — Temple gate — `shelf` + kit — `pieces/gate.js`
- [ ] `roof-tsuiji` — Tsuiji temple wall — `shelf` + kit — `pieces/tsuiji.js`
- [ ] `roof-yama` — Yama float — `shelf` + kit — `downtown.js`

#### World & sky (9)

- [ ] `roof-ground` — Ground plane under the run — `shelf` — `build.js`
- [ ] `roof-distant-city` — Distant city (instanced roofscape) — `shelf` + kit — `pieces/skyline.js`
- [ ] `roof-skyline-pagodas` — Skyline pagodas — `shelf` + kit — `pieces/skyline.js`
- [ ] `roof-sky` — Sky dome, clouds and moon (afternoon → festival night) — `shelf` + kit — `sky.js`
- [ ] `roof-hills` — Ring of hills around the basin — `shelf` + kit — `sky.js`
- [ ] `roof-okuribi` — Okuribi: the five fires on the hills — `shelf` + kit — `sky.js`
- [ ] `roof-atmosphere` — Petals, chimney smoke, birds, dust, fireflies, landing bursts — `shelf` + kit — `atmosphere.js`
- [ ] `roof-kawara-roofs` — Kawara roofs: hira and tsuma with ridge caps and onigawara (shared part) — `embedded` — `pieces/machiya.js`
- [ ] `roof-facades` — Machiya façades and eave details (shared part) — `embedded` — `pieces/machiya.js`

#### Cast & pickups (6)

- [ ] `roof-villagers` — Roof Road villagers — `shelf` + kit — `downtown.js`
- [ ] `roof-shoki` — Clay Shōki (the seven guardians) — `shelf` + kit — `pieces/pickups.js`
- [ ] `roof-treats` — Treats — `shelf` + kit — `pieces/pickups.js`
- [ ] `roof-chidori` — Chidori, the guide cat — `shelf` — `game.js` — CharacterDef exists (`defs/chidori.js`)
- [ ] `roof-boatman` — Takasebune boatman — `embedded` + kit — `pieces/boat.js`
- [ ] `roof-hayashi` — Hayashi musicians on the hoko — `embedded` + kit — `pieces/float.js`

---

## Counts (for the swarms)

- Active inventory rows: **250** (`labs/asset_inventory.json`)
- PART 1 — SWARM A: **191 staged** swaps (incl. 4 via the characters path) +
  **4 promote** + **25 deferred** = 220 actionable rows; 13 already lab-native
- PART 2 — SWARM B: **98** rows with no focused lab
  (6 cat · 3 village · 8 vegetation · 5 post/sky · 2 hidden/interior ·
  12 summit · 62 Roof Road)
