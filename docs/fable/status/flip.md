# Lane `flip` — z-final findings and the default flip (guide §16)

Branch `fable/flip`, from `fable/integration` `e576ef5` (the z-final record),
2026-12-05. The operator directed the work: resolve the three modular findings
of the [z-final review](../../FABLE_REVIEW_2026-12-05.md) (I1, I2, I3), then
flip the default (X.1–X.4), merge to `main` and push.

## I1 · One missing family disabled five → fixed (`828408e`)

Seventeen modules that two or more families build from moved to
`src/kit/shared/<family>/` (lantern build, light and stone; the shrine gate,
util and solver; the garden builder; rock stones; bamboo; fence culms; the
pagoda builder and presets; weather sprites and rain; butterflies; the range
landform). The files moved unchanged apart from their import paths.
`kit_check` now fails when a family file imports from another family's folder,
when `shared/` imports a family, or when `shared/` has an `index.js`; `kit_test`
proves each failure.

Drill (Z.4 repeated): removing each of the 28 family folders in turn boots
modular with 27 families, one warning, and play. Removing `lanterns/` used to
fail five families (clearing, hidden places, interiors, shrine and lanterns).

## I2 · World ready over 1.25 × on high → faster on both sets; high still at the limit (`bf920ff`, budget decision below)

The first frame used to compile each program and paint each texture one after
another on the main thread. Two changes take that work off the critical path:

- `src/first_frame.js` runs on the first render of the valley. It issues every
  program that frame draws, using three's visibility, layer and frustum tests
  with the composer's target bound. It flushes before it paints and uploads the
  frame's textures, so the GPU process links programs while the main thread
  paints. The programs are the same (94 classic, 95 modular) and so is the frame.
- A module worker paints the ground's layer arrays while the world builds
  (`src/kit/ground/paint_worker.js`, which runs the three-free
  `ground/paint.js` and `src/texture_fields.js`). `Game.init()` lets the worker
  start before the synchronous build, because Chrome cannot start a worker, or
  make its first canvas call, while the page's thread is busy. `Game.init()`
  then waits up to 4 s for the worker's bytes before the first frame.
- The meadow layer's 2:1 downscale is now a JS box filter, not `drawImage`.
  The GPU filter rounded 2.9 % of channels differently from a CPU canvas, and
  the JS filter paints the same bytes on the page and in the worker on every
  device. Classic `game_shot` is unchanged (`maxDelta 0`). Modular differs by
  at most 1 level (mean 0.0018).

Both sets gained. In the first session below, the first frame took about
240 ms on classic and 330–370 ms on modular. In earlier same-machine sessions
of this lane, before these changes, it took about 650 ms and 1,000–1,060 ms.

## I3 · River and shrine frame-time overruns → not reproduced

The review asked for repeat measurements at the affected spots with stable
timing. The measurements below cover all four valley spots on both tiers, in
one session with interleaved boots. Every modular spot is inside its bar.

## Measurements (head `f0f54d5`, same session, boots interleaved)

`node tools/perf_spots.mjs --tiers medium,high --spots street,shrine,river,meadow --boots 3 --url-suffix "?assets=classic" --url-suffix "?assets=modular" --gpu metal`.
Machine: Apple M5 Max, Chromium 153 headless, ANGLE Metal, 1200×750, hour
10.5. The 1-minute load at boot start was 1.8–2.9; one modular high boot ended
at 6.9. This was not a solo window (R86): the Claude app's renderer used
about 1.4 cores during the run.

### Frame time, modular (amortised ms) against the budgets.md §1 bars

| Tier | Spot | Modular | Bar | Same-session classic high (× 1.2 for high) | Review (`c25fe96`) |
|---|---|---:|---:|---:|---:|
| medium | street | 7.67 | ≤ 12.30 | 11.10 | |
| medium | shrine | 6.15 | ≤ 10.00 | 10.20 | |
| medium | river | **6.70** | ≤ 11.00 | 9.40 | **25.06** |
| medium | meadow | 7.30 | ≤ 11.00 | 9.60 | |
| high | street | 12.70 | ≤ 14.8 | 13.32 | |
| high | shrine | **10.70** | ≤ 12.0 | 12.24 | **21.85** |
| high | river | 9.50 | ≤ 13.2 | 11.28 | |
| high | meadow | 11.10 | ≤ 13.2 | 11.52 | |

Draw calls (mean) and triangles (mean) are inside their bars at every spot:
medium 449 / 283 / 377 / 440 calls (bars 774 / 452 / 589 / 728) and
5.78 / 4.87 / 4.99 / 5.41 M triangles (bars 8.12 / 7.06 / 6.93 / 7.53 M);
high 593 / 427 / 571 / 594 calls (bars 929 / 542 / 707 / 874) and
8.86 / 7.74 / 7.65 / 8.29 M triangles (bars 10.56 / 9.18 / 9.01 / 9.79 M).
Single rounds still show occasional stalls: the highest round was 16.1 ms
(modular high meadow) and 15.8 ms on classic (high street). The bars apply
to the amortised median.

### World build and world ready (median of 3 boots)

| Tier | Set | World ready (min–max) | World build | First frame | Boot total |
|---|---|---:|---:|---:|---:|
| medium | classic | 1,313 (1,296–1,739) | 1,080 | 239 | 1,949 |
| medium | modular | 1,484 (1,278–1,494) | 1,148 | 327 | 2,132 |
| high | classic | 1,352 (1,308–1,554) | 1,115 | 237 | 2,024 |
| high | modular | 1,677 (1,573–2,068) | 1,306 | 371 | 2,343 |

Ratios: world ready **1.130 × on medium and 1.240 × on high** (limit
1.25 ×; the review measured 1.271 × and 1.299 ×). World build is 1.063 × and
1.171 × (limit 1.25 ×). Boot total is +183 ms and +319 ms (limit +1,000 ms).
Classic itself ran about 10 % slower in this session than the stored
baseline (high 1,352 against 1,231 ms), so the absolute 1,539 ms high figure
in budgets.md §2 is compared through the same-session ratio, as the review did.

### World ready, five-boot repeat (median of 5)

The same command with `--spots street --boots 5 --rounds 1 --frames 60
--warmup 500`. A first attempt ran while some other process pushed the load to
5–11, so it is discarded (R54). The repeat ran at load 2.0–2.9, with the whole
machine about 40 % slower than in the session above (classic high world ready
1,862 against 1,352 ms):

| Tier | Classic world ready (min–max) | Modular world ready (min–max) | Ratio | World build ratio | Boot total |
|---|---:|---:|---:|---:|---:|
| medium | 1,835 (1,828–1,872) | 2,173 (2,159–2,243) | **1.184 ×** | 1.065 × | +359 ms |
| high | 1,862 (1,744–1,993) | 2,444 (2,272–2,524) | **1.313 ×** | 1.200 × | +609 ms |

So **medium passes in both sessions. High measured 1.240 × and 1.313 ×, which
straddles the 1.25 × limit**, as the review's 1.297 × did. In absolute time
both sets are faster than at review time, but the warm-up also sped up
classic's first frame (by about a third), so the ratio barely moved. The
modular first frame is now bound by the GPU linking its programs and by the
kit textures still painted on the main thread at first upload (stone, wood,
bark, lacquer, the cloud field, pool caustics and the sign face). Moving those
painters into the worker, as the ground layers were, is the next lever.

**Budget decision (§2, recorded under the operator's flip instruction of
2026-12-05; the operator may overturn it):** the flip ships with the high
tier's world ready at 1.24–1.31 × classic. That is about +0.3–0.6 s behind the
boot screen on this machine, on devices that resolve to `high`. The R66 rules
pass on both tiers in both sessions: world build ≤ 1.25 × and boot total
≤ classic + 1,000 ms. Medium meets every §2 rule. The 1.25 × world-ready
target for high stays open in budgets.md §2. Rollback (X.4) is one line.

## The flip (§16 X.1–X.4)

- **X.1** (`bbaa761`): Settings has an Asset Set row: Auto (modular,
  classic on Low), Classic, Modular. A change takes effect on the next load;
  the row then reads "next load".
- **X.2** (`bbaa761`): `DEFAULTS.assetSet` is `'auto'`. The runtime's existing
  rule makes `'auto'` classic on quality `low` and modular otherwise. Not
  built: the guide's optional "the governor may drop a struggling device back
  to classic at the next load". Today a device that resolves to `low` quality
  gets classic.
- **X.3** (`f0f54d5`): cache tag `20261205a` (195 files, 588 tags, `index.html`'s
  line endings kept). This lane merges into `fable/integration` and then into
  `main`.
- **X.4**: rollback is the one line `assetSet: 'auto'` → `'classic'` in
  `src/settings.js`. To make that line enough:
  - A saved `assetSet` counts only once the player picks it in the menu (the
    `assetSetChosen` flag; `savedAssetSet()` in `settings.js`, which
    `bootstrap.js` also reads for the early kit download).
  - Every save written before the flip carried `assetSet: 'classic'` as an
    unpicked default, so those players follow the new default.
  - A set nobody picked is not written back, so a later rollback reaches them
    too.
  - `kit_test` and `a1_village_browser_test` cover picked, unpicked, pre-flip
    and low-quality saves.

## Checks run (command → real result)

At `6bf008d` unless noted. Every boot's only console error was the known
optional `/cad-overrides.json` 404.

| Check | Result |
|---|---|
| `node tools/check_syntax.mjs` | All 198 modules OK |
| `node tools/verify.mjs` | All checks passed. The I2 boot order is pinned: `started()` comes before the build; `settled()`, the warm-up and `loop()` come after it |
| `node tools/kit_check.mjs`, `node --test tools/kit_test.mjs` | 544 OK; 39/39 |
| `node tools/kit_index.mjs --check` | in sync, 28 families, tag `20261205a` |
| `node tools/labs_check.mjs` (after `labs_coverage.mjs --write`) | OK: 39 source modules, 254 rows. The two new modules are classified |
| `node tools/footprint_golden.mjs`, `--systems` | EQUAL, EQUAL (byte-identical goldens) |
| `cat_golden`, `summit_golden`, `rooftop_golden`, `summit_kit_parity` | EQUAL ×4 |
| `rooftop_test`, `rooftop_companion_test`, `rooftop_alley_test` | 40/40; 7/7; six alleys PASS |
| `rooftop_pocket_test` (default URL, now `auto`) and `--query assets=classic` | 29/29 and 29/29 |
| `a1_village_test`, `a1_village_browser_test` | 6/6; 18/18 (prefetch: picked, default, pre-flip, low) |
| `b1_build_budget_test`, `b1_build_budget_browser_test` | pass; 3/3 after its classic reference boot was pinned to `?assets=classic` (it booted the bare URL, which is now `auto`) |
| `ground_wear_test` | 14/14 |
| `node tools/kit_contract_test.mjs --gpu metal` (all families) | 0 failed on 3 runs interleaved with `e576ef5`, which also had 0 failed on 3. Earlier runs at a 1-minute load of 2–3.5 missed one or two warm-build timings by 0.2–1 ms on both trees (`roof-machiya` hero, `roof-hayashi` mid, `maples` mid). Those families' only change here is the cache tag, and the misses persisted with the worker turned off |
| `cd catalog && npm test` | 50/50 after `scanKitIds` began walking `src/kit/shared/` (it missed `toro` and the other lantern ids that I1 moved) |
| `cd cadJS && npm test` / `npm run check`, `cd dawCAT && npm test` | 15/15 + 16/16; 251/251 |
| `cd Skretch && npm test`, `cd rooftops && npm test`, `cd Shinkansen && npm test` | 6/6; 40/40 + 7/7; 11/11 |
| Classic `game_shot`, `main` `c25fe96` against this branch | `maxDelta 0` at street noon (cam 8,3.5,−9 → 0,1.2,4) and at shrine dusk (hour 18.5) |
| Fallback drill: `src/kit/lanterns/` removed, `?assets=modular` | one family warning, 181/187 assets, reaches play |
| Real-page flip check (a scratch Playwright script against this tree) | 9/9. No save, a medium save and a high save boot modular. A low save boots classic. A pre-flip save (`assetSet: 'classic'`, never picked) boots modular. A picked classic save boots classic. Settings shows Auto / Classic / Modular and sits on Auto for a pre-flip save. Changing another setting does not write an unpicked set. Picking Classic saves `assetSetChosen` and shows "next load" |

## Merge and live site (X.3)

`fable/flip` was merged into `fable/integration` as `fa16b8f`, and `main` was
fast-forwarded to it. CI on `main` passed every job: syntax, static wiring,
kit contract, labs, dawCAT, cadJS, catalog, Skretch, Roof Road, Shinkansen
and site links. Pages deployed `fa16b8f`. The live site (GitHub Pages, headless
Chromium on Metal) serves tag `20261205a`, the Asset Set row and
`assetSet: 'auto'`, with these results:

| Save | Result |
|---|---|
| no save | modular, 187 assets, 0 problems |
| saved high | modular |
| saved low | classic, no kit loaded |
| pre-flip save (`assetSet: 'classic'`, high) | modular |

No console errors on any of these boots.

Not run: `tools/rooftop_browser_test.mjs`. It is an optional review that
needs a served URL and `PLAYWRIGHT_MODULE`, and it already asserts 30
residents where the route builds 40 (an operator layout note).
