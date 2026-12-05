# b1-build-budget report (ruling R83: close R66)

- Worker: Claude Opus 5.5. Worktree `michi-wt/b1-build-budget`, branch `fable/b1-build-budget`, base ef6adad.
- Commits: 2ee8b22 (claim), 745fdb3 (lever 1), 75dae12 (lever 2), dd7ffcc (helper), 7b9734e (re-measure, handoff,
  budgets §2), 9d6a464 (handoff paths). PR #57 into fable/integration:
  https://github.com/c1t1zen1/Michi-Neko-The-Cat-Philosophers-Path/pull/57.
  The branch is behind `origin/fable/integration` (865ca20: h1-hero and a3-rooftops). `git merge-tree` reports a clean merge.
- Status: **DONE_WITH_CONCERNS.** The rule holds on medium. It does not hold yet on high, so R66 stays open for high.
  The boot rule holds on both tiers. What would close high is ranked, with measured shares, in the handoff.

## What was built

All changes are in granted files, and the modular pixels are unchanged.

1. **Lever 1, `src/kit/materials.js` (`deferredTextured`).**
   - Which materials: the textured KitMaterials (stone, wood, bark, lacquer, bronze, straw, plaster, tile).
   - What changed: each material is made at once. Its textures.js canvases are painted on the first read or write of a map.
   - When three reads the map: when it builds the program for a drawn mesh, or in the shadow pass's
     `getDepthMaterial`. Painting therefore happens in the first frame that draws the material. A material that is
     not drawn at boot is not painted at boot.
   - Why the output is the same: the resolved maps are copied from `texturedMaterial(set, opts)` itself. They are the
     same cached Texture objects and the same normalScale as before.
2. **Lever 2, `src/kit/ground/layers.js`.**
   - The two layer DataArrayTextures are made at once.
   - `image.data` is painted and packed on its first read, which is three's first upload.
   - `packLayers()` is the old pack loop, cut out verbatim.
   - I tried exact micro-speedups of the pack (index masks, row fills) in a bench. They gained nothing on a cold run
     (15–24 ms either way, because JIT warm-up dominates), so I did not keep them.
3. **Helper, `paintOnFirstUpload(texture, paint)` in materials.js.**
   - It is used by the handoff §2 patches for three family textures: the corral sign face, the Moon Pool caustics
     and the sky's cloud field.
   - It is unused in-lane.
4. **Tests, `tools/b1_build_budget_test.mjs`.** Nine Node tests, using a three stub; there is no DOM, so any paint
   attempt throws. They cover:
   - the deferral mechanics: no paint at creation, one paint on the first read or write, equality with the eager
     material, and a retry after a failing paint;
   - every textured factory: it is made without a DOM, and a map read paints;
   - `packLayers` byte for byte against the ef6adad loop as an oracle (3 seeds, painted and flat layers);
   - lazy `groundLayers`;
   - `paintOnFirstUpload`.

   Mutation check: making the deferral eager and changing the cavity factor fails 5 of the 8 tests.

## The numbers

All runs use the brief's command (`perf_spots.mjs --tiers medium,high --spots street --rounds 1 --frames 20
--warmup 200`) with classic and `?assets=modular`. Every boot started at a 1-minute load < 3; the load is recorded
per boot in the scratch JSON.

**Two quiet runs of the exact command at the lane head** (`--boots 3`, 04:56–04:59, load 1.29–2.84):

| Run | Tier | Classic build / ready / boot (ms) | Modular build / ready / boot | Build × | Boot Δ |
|---|---|---|---|---:|---:|
| 1 | medium | 1,338 / 1,921 / 2,629 | 1,600 / 2,473 / 3,309 | **1.20** | +680 |
| 1 | high | 1,394 / 1,984 / 2,806 | 1,812 / 2,798 / 3,622 | **1.30** | +816 |
| 2 | medium | 1,364 / 1,948 / 2,680 | 1,672 / 2,636 / 3,449 | **1.23** | +769 |
| 2 | high | 1,398 / 1,990 / 2,850 | 1,833 / 2,823 / 3,634 | **1.31** | +785 |

**12 boots per cell, lane and ef6adad interleaved** (one boot per perf_spots invocation, each gated at load < 2.6,
sets and roots alternated; load 1.97–2.84):

| Root | Tier | Build × | Ready × | Boot Δ |
|---|---|---:|---:|---:|
| ef6adad | medium / high | 1.42 / 1.45 | 1.40 / 1.35 | +887 / +830 |
| lane | medium / high | 1.23 / 1.24 | 1.33 / 1.30 | +721 / +612 |

Lane against base on those medians:
- modular build −258 ms (medium) / −432 ms (high);
- first frame +196 / +115 ms;
- world ready −110 / −330 ms.

The 3-boot runs swung by ±0.2, because one boot's world build moved by ±300 ms at the same load on this machine.
The baseline at ef6adad was also measured on its own (`--boots 3`, load 1.8–3.5): 1.43 / 1.39×, +886 / +820 ms.

**Verdict.**
- Medium holds: 1.20–1.23× in every reading.
- High sits at 1.24× (12-boot medians) to 1.30 / 1.31× (the clean quiet pair) against the 1.25× limit, so I did not
  tick budgets.md §2. The b1 numbers are now under its open item.
- The modular high overhead is ~420 ms and needs to be under ~350.

## Levers measured but not changed

- **3 (trees).** About 95 % of `sakura` is in `src/foliage.js` `buildLeafCanopy` (the twig `flexTube` TubeGeometry
  and the merges). No exact speedup is reachable from the trees family without forking that shared code.
- **4 (summit kit).**
  - Cost: 32 ms (medium) / ~60 ms (high), profiled.
  - Why not: the summit builders draw `this.rng` in their layout steps and use `placeAsset()` results synchronously
    (the vista assembly is a parent by name; `bind` fields are read later). A deferral would either still run at boot
    or change the summit's structure and parity.
- **5 (Roof Road families).**
  - Cost: ~1–2 ms of module top level, because the prefetch already downloads them and `preload()` takes ~16 ms.
  - The optional main.js/bootstrap.js patch is in handoff §1. I tried it in scratch: 24 families, no roof requests,
    street frame `maxDelta 0`. I did not drill the pocket entry with it.

**New finding, ranked first in the handoff.** On modular, `Vegetation.layoutTree()` still builds every valley tree's
classic canopy only to advance the stream. The kit tree then builds its own canopy and the classic one is disposed.
- Cost: 98 of the 236 ms the trees take in a quiet high profile.
- Fix: a draw-only canopy in foliage.js, plus a draw tape in layoutTree so the classic fallback stays exact. The handoff
  §4 design has the tests to run.
- Estimated saving: ~60–70 ms of real work at both tiers.
- Effect with the §2 patches: I estimate the two together would bring the high overhead to ~300–320 ms. This is an
  estimate, not a measurement.

## Checks run (real output, trimmed)

- **G1 at dd7ffcc.**
  - `check_syntax` → `All 192 modules OK`
  - `verify` → `All checks passed` (`a1_village_test: tests 6, pass 6, fail 0`)
  - `kit_check` → `All kit checks OK (534 passed)`
  - `labs_check` → `All labs checks OK`
  - `kit_test` → `tests 37 … fail 0`
  - `b1_build_budget_test` → `tests 9 … fail 0`
  - `git diff --check` clean
- **R67.**
  - `cd cadJS && npm run check` → `server/catalog/agent/asset modules: ok`, `15/15`,
    `kit assets read: 187 from 28 families`, `16/16`
  - `cd catalog && npm test` → `tests 50 … fail 0`
- **Classic untouched.**
  - `footprint_golden` → `footprint golden: EQUAL` (byte-identical); `--systems` → `EQUAL`
  - `cat_golden` → `cat golden: EQUAL`, `checks 40 passed, 0 failed`
  - `summit_golden` → `summit golden: EQUAL`, routing `ok … single swaps 32/32 ok`,
    `summit_test.mjs "83 passed, 0 failed"` identical to the golden. The 9 advisory entries are the same at ef6adad.
  - `summit_kit_parity` → `EQUAL`
  - `rooftop_golden` → `rooftop golden: EQUAL`
- **Modular pixels.**
  - `?assets=modular`, ef6adad against the head, using the game_shot capture rules (`?shot=1`, frame 120). The
    summit frames come from a save that resumes there.
  - Frames: street noon, shrine dusk, river night, meadow rain, summit seat, summit arrival, corral sign, Moon Pool.
  - Result: `maxDelta 0, pixelsOver8 0` on all eight.
  - With the handoff §2 patches applied: the same eight frames are `maxDelta 0` too.
- **Boots.** Classic and modular, medium and high, booted with `--fail-on-error`: `errors: [], warnings: []`.
  Modular: `instances 261, problems 0`. The optional `/cad-overrides.json` 404 is ignored.
- **Census after 124 frames, modular high.** Of 9 textured kit materials, 7 painted (mostly through the shadow pass)
  and 2 not painted at all.
- **Contract, `--family ground`.** `433 checks, 0 failed`.
- **Watch list: all-families contract, five runs, start load < 3** (187 assets, 561 builds, 14,875 checks):

  | Run | Load (start → end) | Failed |
  |---|---|---|
  | 1 | 2.41 → 3.45 | 23 |
  | 2 | 2.77 → 4.40 | 27 |
  | 3 | 2.75 → 2.88 | **0** |
  | 4 | 2.59 → 2.73 | 1: `roof-machiya` hero 18.0 / 15 |
  | 5 | 2.11 → 2.02 | 2: `roof-okuribi` mid 4.4 / 4, `roof-machiya` hero 15.5 / 15 |

  - Every failure is the AAA-7 warm build. Runs 1 and 2 count as loaded under R54, because the load climbed during
    the run.
  - `roof-machiya` hero also fails on ef6adad (17.7 / 15 at load 1.43, `--family roofstreets`), so it is not from this
    lane.
  - `summit-pagoda` mid, `valley-ground` far and `summit-bay` mid passed in runs 3–5.
  - No cap was changed.

## Files changed

- `src/kit/materials.js`
- `src/kit/ground/layers.js`
- `tools/b1_build_budget_test.mjs` (new)
- `docs/fable/status/b1-build-budget.md` (new)
- `docs/fable/handoff/b1-build-budget.md` (new)
- `docs/fable/baseline/budgets.md` (§2: the b1 bullet under the open item)

No hot file was edited, and no cache tag was changed.

## Assets and footprint

- Assets promoted or deferred: none. This lane is build time only.
- Footprint waivers: none.

## Self-review against the brief

| Requirement | Result |
|---|---|
| Goal (≤ 1.25×, boot ≤ +1,000 ms) | Medium yes; high no (1.24–1.31×). Boot yes everywhere. |
| Levers | 1 and 2 done; 3, 4 and 5 measured and explained; extra patches prepared. |
| Pixels unchanged | Yes (maxDelta 0 at eight frames). |
| Classic goldens | All EQUAL. |
| Contracts, G1, cadJS, catalog | Green, apart from the timing-only warm-build flakes listed above. |
| Boots | Clean. |
| Lever 5 pocket drill | Not needed: lever 5 was not touched in-lane. |
| Watch list | Reported. |

## Open concerns

1. **R66 is still open for high.** It blocks the default flip until handoff §4 items 1 and 2 (or similar) land.
2. **World ready.** The world-ready column of the §2 table (≤ 1.25×) reads 1.30–1.42× on the lane (1.35–1.40 at
   ef6adad). Part of what left the build now runs in the first frame. The R66 item itself names only build and boot.
3. **A one-off summit hitch.** The summit's kit stone and timber now paint on the summit's first draw, inside the
   ascent veil: 10–25 ms per texture, once.
4. **This machine cannot settle a ±0.05 ratio with 3-boot runs.** Two other agents' browsers, a GPU-resident
   llama-server and Spotlight indexing were running throughout. The gated, interleaved driver (`gated_ab.sh`) and
   the speed-normalised summary (`gnorm.mjs`) are in `michi-wt/_scratch/b1-build-budget/` for the next re-measure.
5. **The family patches are not applied.** The handoff §2 patches live in files outside the grant (sky, hidden,
   fences) and wait for an owner or the Integrator.

## Fix round 1 (R89, completed 2026-12-05)

`3cc67e7` deferred the corral-sign face, Moon Pool caustics and cloud-field
paint to first texture upload. The cloud field also resolves on its first
CPU read. `74a87a5` skipped classic canopy geometry where a kit valley tree
resolves modular, carrying the same random values into the classic fallback
on a draw tape. No asset was promoted or deferred and no footprint waiver
was needed. The Roof Road loader and pocket were outside these changes.

### R66 timing

Audited the inherited 96-boot interleave from November 16 (05:25–05:32 PST):
12 boots for each root × tier × set, alternating root and set order by
round. All JSONs and matching per-boot logs use Metal on the M5 Max,
Chromium 153.0.8010.12, 1200 × 750, hour 10.5. The driver used
`node tools/perf_spots.mjs --tiers <tier> --spots street --rounds 1 --frames 20
--warmup 200 --boots 1 --url-suffix <set>`, gated while the 1-minute load
was <2.6. Actual start loads were 1.60–2.59 and end loads 1.60–2.80. No
sample was dropped. The only browser message was the optional
`/cad-overrides.json` 404 (once in each boot), present at baseline too.

| Root | Tier | Classic build / ready / boot (ms) | Modular build / ready / boot (ms) | Build × | Ready × | Boot Δ (ms) |
|---|---|---:|---:|---:|---:|---:|
| ef6adad | medium | 917 / 1,283 / 1,906 | 1,184 / 1,598 / 2,239 | 1.291 | 1.246 | +333 |
| ef6adad | high | 918 / 1,284 / 1,908 | 1,286 / 1,708 / 2,338 | 1.401 | 1.330 | +430 |
| 74a87a5 | medium | 922 / 1,284 / 1,910 | 976 / 1,545 / 2,176 | **1.059** | 1.203 | **+267** |
| 74a87a5 | high | 927 / 1,292 / 1,915 | 1,063 / 1,652 / 2,278 | **1.147** | 1.279 | **+363** |

The December 1 ledger identifies the measurement roots. The raw files
record the root labels and timestamps, without embedding commit SHAs.
The lane JSON timestamps start eight seconds after 74a87a5 was committed,
the retained baseline checkout is clean at ef6adad, and the next two lane
commits change documentation only. Both six-round halves pass independently.
Medium build 1.055 / 1.061 × and boot +276 / +274 ms. High build
1.148 / 1.151 × and boot +346 / +372 ms. `52fa008` ticks R66 in
`docs/fable/baseline/budgets.md` §2. The high-tier world-ready result remains
above the separate 1.25 × target and carries forward to z-final.

### Proofs on the merged-head code


All checks used the lane's merged-head code at `1afb974` or the source-identical
documentation update `52fa008`. Browser checks ran serially on Metal.

- `node tools/footprint_golden.mjs` and `--systems` against classic were
  `EQUAL`, byte-identical to their goldens. The classic and modular footprint
  runs both reported `valley 49233 draws (probe ok)`; both systems runs
  reported `vegetation 249867 draws (probe ok)`.
- For `?assets=modular`, both newly emitted JSON digests were byte-identical
  to ef6adad's modular digests. The standard CLI compares with the classic
  golden, and its modular systems check reported the existing `knockables`
  interior seam (0.08 vs 100.05) in all three routing modes. A fresh
  ef6adad run produced the same three reasons and the same systems digest.
  All three routing modes reported 25/25 canopies freed and 5/5 updates.
- `node tools/cat_golden.mjs` → `cat golden: EQUAL`, 40/40.
  `node tools/summit_golden.mjs` → `summit golden: EQUAL`, 32/32 swaps,
  51,267 draws (probe ok), summit_test 83/83 identical.
  `node tools/summit_kit_parity.mjs` → `EQUAL`.
  `node tools/rooftop_golden.mjs` → `rooftop golden: EQUAL`.
- `node tools/b1_build_budget_browser_test.mjs` → 3/3. All 25 valley tree
  draw tapes and replayed classic canopies matched, as did the draw sequence
  for all 480 seeded runs. Forcing the modular sakura builder to throw
  produced 13 fallback canopies, each matching its classic counterpart.
  In temporary copies, dropping a draw from the clump path failed the
  seeded comparison. Dropping a draw from the leaf path failed both the
  valley replay and seeded comparison. The deliberately broken leaf copy's
  fallback browser was closed after those failures were recorded.
- Frame 120 at 1280 × 720 compared with ef6adad via the image-diff engine
  shared by `game_shot --diff`. The four fresh classic `game_shot.mjs`
  captures (street noon, shrine dusk, river night, meadow rain) and the
  eight existing fix-round modular captures (the same four plus summit
  seat, summit arrival, corral sign and Moon Pool) all yielded
  `maxDelta 0, pixelsOver8 0`. The modular PNGs from November 16 and
  December 1 also matched byte for byte across all eight views.
- `node tools/headless.mjs /index.html?assets=<set>` with the saved
  tier, autostart and `--fail-on-error` passed on both sets at medium and
  high. Four boots reported `errors: [], warnings: []` after filtering
  the established optional `/cad-overrides.json` 404. Modular loaded
  261 instances with zero problems at each tier.
- Static and Node checks passed: `check_syntax` (192 modules), `verify`,
  `kit_check` (535 checks), `labs_check`, `kit_test` and `b1_build_budget_test`
  (46/46 combined), `cadJS npm run check` (15/15 and 16/16; 187 assets
  from 28 families) and `catalog npm test` (50/50 with loopback access).
- Touched families and direct canopy consumers passed
  `node tools/kit_contract_test.mjs --family <name> --gpu metal`.
  Ground 433, fences 300, hidden 1,232, sky 325, trees 536, greenery 264
  and ranges 603 checks, with zero failures in each family.

The all-family contract exercised 14,875 checks per run. Its only failures
were `roof-okuribi` warm builds. G-R previously flagged mid and far. The
quiet fix-round runs also observed a hero failure. The lane leaves the
Roof Road code and limits as they were.

| Run | Start → end load | Failed warm-build checks |
|---|---:|---|
| Lane 1 | 2.88 → 3.13 | `roof-okuribi` hero 8.8/6 ms, mid 5.7/4, far 5.8/4 |
| Lane 2 | 2.96 → 2.89 | 0 |
| Lane 3 | 2.89 → 2.83 | `roof-okuribi` hero 6.1/6, mid 5.6/4 |
| Lane 4 | 1.88 → 2.04 | `roof-okuribi` hero 6.9/6, mid 6.8/4, far 6.8/4 |
| `ef6adad` control | 2.04 → 2.26 | 0 |

R54 excludes run 1 from the quiet timing set. `summit-pagoda` mid,
`summit-bay` mid and `valley-ground` far passed on every run. The
`roof-okuribi` timings and the modular interior seam are integration watch
items. PR [#57](https://github.com/c1t1zen1/Michi-Neko-The-Cat-Philosophers-Path/pull/57)
contains the lane.

### Evidence and remaining work

- The original performance data and modular captures remain in
  `michi-wt/_scratch/b1-build-budget/gfr1/` and `shots/`. The fix-round audit,
  verification logs, digest comparisons and four new classic PNGs are in
  `michi-wt/_scratch/b1-build-budget/fr1-resume-20261205/`.
- The resume changes to tracked files are the R66 checkbox and timing,
  lane status, and handoff. Code and tests were verified from the two
  prior fix-round commits. The default remains the Integrator's separate
  approval-gated step.
- Keep the high world-ready result, `roof-okuribi` warm-build watch and
  pre-existing interior seam visible for integration. All R89 acceptance
  checks for the lane passed.

## Fix round 2 (solo timing review)

The review requested two same-session batches of the prescribed benchmark,
with three boots per tier and asset set on the exact review commit. It also
identified three space-only context lines in the archived family diff.
The fix round changed only the budget, lane status and handoff.

### Fix round 2 solo benchmark

On 2026-12-05, two same-session batches tested the exact clean reviewed
revision `f92b9303d5389dea76c03e06895c2fefd7d5b5ad` (Apple M5 Max, Chromium 153.0.8010.12,
ANGLE Metal, 1200 × 750, street at hour 10.5). Each batch used
`--tiers medium,high --spots street --rounds 1 --frames 20 --warmup 200
--boots 3 --gpu metal --timeout 75` with both asset-set suffixes in one
invocation. Batch 1 put classic first. Batch 2 put modular first. The
exclusive browser window had no other Chromium or benchmark process
at the start, and the in-run process sample showed only our benchmark's
Chromium tree. All 24 accepted boots started at 1-minute load
2.26–2.70 (end loads 2.26–2.91). Zero warnings were recorded. The established optional
`/cad-overrides.json` 404 was the only page error. The revision and arguments are recorded in each attempt's metadata.

R54 excluded `r66-1-1` and `r66-1-2` after boot start loads of 3.21 and
3.19. Their complete outputs and the partial log from the stopped
automatic retry are retained.
The accepted batches kept the same single-process arguments and interleave. The scratch harness
waited immediately before each boot's load sample until load fell below 2.75. It imported the
reviewed checkout's unchanged headless runner, which served the reviewed game. No game code,
benchmark timings or scene flags changed. The exact six-line harness diff is in the evidence.

Both batches pass R66 at both tiers.

| Batch | Tier | Classic build / ready / boot (ms) | Modular build / ready / boot (ms) | Build × | Ready × | Boot Δ (ms) | R66 |
|---:|---|---:|---:|---:|---:|---:|---|
| 1 | medium | 1039.3 / 1446.4 / 2087.2 | 1064.5 / 1679.1 / 2305.6 | 1.024 | 1.161 | +218.4 | Pass |
| 1 | high | 1027.6 / 1417.3 / 2029.1 | 1127.7 / 1732.2 / 2362.2 | 1.097 | 1.222 | +333.1 | Pass |
| 2 | medium | 1033.1 / 1458.4 / 2120.6 | 1092.5 / 1748.6 / 2366.5 | 1.057 | 1.199 | +245.9 | Pass |
| 2 | high | 999.4 / 1378.3 / 2022.7 | 1200.1 / 1884.7 / 2532.2 | 1.201 | 1.367 | +509.5 | Pass |

R89 reports world ready beside the build and boot limits. Medium ready was
1.161 × / 1.199 × and high was 1.222 × / 1.367 ×. High exceeded the
separate 1.25 × world-ready target in batch 2. The historical 96-boot
interleave remains supporting evidence. The review's `roof-okuribi`
warm-build findings and existing modular interior seam carry forward to
integration. Raw JSON, stdout, stderr, per-boot audit and process snapshots
are in `michi-wt/_scratch/b1-build-budget/fr2-resume-20261205/`.

| Batch | Boot order | Tier | Set | Start load | End load | Build / ready / boot (ms) |
|---:|---:|---|---|---:|---:|---:|
| 1 | 1 | medium | classic | 2.30 | 2.44 | 1021.8 / 1429.1 / 2087.2 |
| 1 | 2 | high | classic | 2.44 | 2.80 | 952.2 / 1332.7 / 2018.7 |
| 1 | 3 | medium | modular | 2.66 | 2.45 | 1064.5 / 1679.1 / 2305.6 |
| 1 | 4 | high | modular | 2.45 | 2.33 | 1202.1 / 1894.0 / 2499.3 |
| 1 | 5 | medium | classic | 2.33 | 2.33 | 1041.2 / 1462.0 / 2127.7 |
| 1 | 6 | high | classic | 2.33 | 2.70 | 1043.8 / 1450.1 / 2092.8 |
| 1 | 7 | medium | modular | 2.70 | 2.65 | 1021.8 / 1630.5 / 2237.6 |
| 1 | 8 | high | modular | 2.65 | 2.91 | 1109.5 / 1716.3 / 2343.1 |
| 1 | 9 | medium | classic | 2.68 | 2.68 | 1039.3 / 1446.4 / 2047.9 |
| 1 | 10 | high | classic | 2.68 | 2.55 | 1027.6 / 1417.3 / 2029.1 |
| 1 | 11 | medium | modular | 2.55 | 2.50 | 1097.9 / 1740.5 / 2433.4 |
| 1 | 12 | high | modular | 2.50 | 2.38 | 1127.7 / 1732.2 / 2362.2 |
| 2 | 1 | medium | modular | 2.38 | 2.38 | 991.4 / 1575.0 / 2188.5 |
| 2 | 2 | high | modular | 2.38 | 2.31 | 1149.2 / 1795.3 / 2410.9 |
| 2 | 3 | medium | classic | 2.31 | 2.29 | 1033.1 / 1458.4 / 2120.6 |
| 2 | 4 | high | classic | 2.29 | 2.29 | 1062.5 / 1464.2 / 2077.6 |
| 2 | 5 | medium | modular | 2.29 | 2.26 | 1094.8 / 1748.6 / 2396.0 |
| 2 | 6 | high | modular | 2.26 | 2.32 | 1250.8 / 1912.0 / 2603.7 |
| 2 | 7 | medium | classic | 2.32 | 2.32 | 964.3 / 1343.8 / 1950.7 |
| 2 | 8 | high | classic | 2.32 | 2.33 | 976.8 / 1368.3 / 1985.5 |
| 2 | 9 | medium | modular | 2.33 | 2.39 | 1092.5 / 1749.1 / 2366.5 |
| 2 | 10 | high | modular | 2.39 | 2.43 | 1200.1 / 1884.7 / 2532.2 |
| 2 | 11 | medium | classic | 2.43 | 2.43 | 1054.0 / 1483.4 / 2153.4 |
| 2 | 12 | high | classic | 2.43 | 2.40 | 999.4 / 1378.3 / 2022.7 |

Removing the three whitespace-only prefixes preserved the archive. The
normalized patch passes `git apply --check` on the parent of `3cc67e7`, and
applying it produces all three files byte-identical to `3cc67e7`.

Independent Integrator follow-up on the actual pre-merge baseline
`89449e5` reproduced `roof-okuribi` warm-build failures at hero 6.8/6 ms,
mid 6.8/4 ms and far 7.0/4 ms. The full suite ran 14,875 checks at
load 2.11→2.25 with no page warnings or errors.
