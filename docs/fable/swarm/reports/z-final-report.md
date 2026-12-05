### Verdict: NO-GO for the flip
Merge to main: GO

**Release candidate `c25fe96645eba09737a7dfc16604a60873cda250` · scoped re-review, 2026-12-05.** The classic startup blocker C1 is closed for players updating from deployed main `1334f0c`. Publish with the classic default. The independent modular findings keep the default flip at NO-GO. The original review of `6d18b1f` follows this addendum.

### Mixed-cache update and regressions

I checked out the exact candidate in a separate detached worktree. I repeated the original failure drill with fresh Metal Chromium profiles, serving one exact file from `1334f0c` at its unchanged URL. Classic with old foliage reached play. Modular with old kit materials reached play with both fences and hidden places active. Neither run logged a kit warning or boot error. The only console error was the established optional CAD overlay 404.

I independently reran the fix worker’s instrumented eight-context comparison. The six candidate contexts covered clean classic and modular, old foliage on both sets, forced sakura fallback on old foliage, and old materials on modular. The remaining two were clean reference boots on the previously reviewed game code. Old foliage produced all 25 reference classic tree hashes. All 13 forced sakura fallbacks matched the reference geometry without replay. Both clean frame-120 PNGs matched their respective prior frames byte-for-byte. This exercises the namespace capability check at `src/vegetation.js:263` and the two family imports of the newly addressed texture helper.

I reviewed all eight changed paths. The lazy-paint helper retained its behavior, the unit test loads its new URL, and the coverage report changes only vegetation line anchors. The worker also recorded 9/9 b1 Node checks, 3/3 b1 browser checks, 300 passing fence and 1,232 passing hidden-family contract assertions, plus passing G1 and R67 checks. The full matrix below was run on the original candidate. The re-review repeated the affected boot paths and timing.

**Preview-only caveat.** A private installation that served rejected `6d18b1f` at the same origin could have its cached sign or pool module request the former `paintOnFirstUpload` export from fresh materials. Source inspection predicts a modular family fallback in that case. Neither deployed comparison commit imported that symbol in those family modules. I did not reproduce that private-preview combination or treat it as a public classic-release blocker.

### Performance and outstanding flip conditions

All 12 boots in the new interleaved run qualified, with one-minute start and end loads from 1.80 to 2.22. I used the original short-run settings, three boots per set/tier, modular first, ANGLE Metal, 1200 × 750, and separate measurements for constructor build, boot total and first-frame readiness. Medians are in milliseconds.

| Quality | World build, classic → modular | Boot total, classic → modular | World ready, classic → modular |
|---|---:|---:|---:|
| Medium | 889.7 → 954.6 (1.073×) | 1843.1 → 2117.4 (+274.3) | 1251.3 → 1518.2 (1.213×) |
| High | 897.9 → 1048.4 (1.168×) | 1844.9 → 2269.6 (+424.7) | 1259.4 → 1633.3 (1.297×) |

R66 passed on both tiers. Medium met the world-ready limit in this run. High again exceeded 1.25× (I2). The patch leaves the cross-family dependency cascade (I1) and the prior provisional river/shrine frame-time overruns (I3) open. The 24-area and four-spot measurements in the original report retain their original SHA. This addendum does not authorize X.1–X.4.

### Documentation

All three R90 findings are closed. I compared the restored authorship paragraphs with the approved h2 text, verified the Fable workflow and governance links against their destinations, and confirmed that the operator’s inspiration paragraph remains. The High shadow-map summary now agrees with the discrete-GPU condition in `src/main.js:992`. Each of the five sibling verification commands runs in a subshell from the repository root. The five operator hero JPEGs match the deployed ancestor byte-for-byte. Raw cache logs, captures and timings are in the original scratch evidence folder under `c25-*` and `c25fe96/`.

---

## Original whole-branch review of `6d18b1f`

### Verdict: NO-GO for the flip
Merge to main: NO-GO

Independent review of `6d18b1f4cb7d918056212d0e1342544902d6fad3` on 2026-12-05 by GPT-6.2 Astra, substituting for Fable. A returning player can get a fatal error before reaching the classic valley. A clean install boots on both sets. The modular default also misses the family-isolation and world-ready criteria. These verdicts apply to this commit. A classic release can be reconsidered after C1 is corrected and the update path passes on an independently reviewed candidate. The flip still requires the operator’s decision on X.1–X.4.

## Ranked findings

**C1 · A cached module can stop classic startup.** At `src/vegetation.js:6` the current version statically imports `drawCanopy`. Both comparison commits serve a foliage module without that export at the same `foliage.js?v=20261116a` URL. In a fresh Chromium profile I served only that one dependency from deployed ancestor `1334f0c`, leaving every other response on the candidate. On classic the page displayed “The valley could not open.” The console named the missing export and the game never entered play. A complementary modular drill served only the ancestor’s kit materials. Both `src/kit/fences/sign.js:8` and `src/kit/hidden/pool.js:11` lost `paintOnFirstUpload`. The game booted with two families on classic. This simulates a mixed cache and establishes impact, without estimating how often players have one. A compatible release can look up the optional canopy function on the foliage namespace and use the existing full-canopy branch when absent. A new module URL for the shared texture helper removes the second static-import hazard. Validate both old-response cases, the forced tree-builder fallback, and cold boots. An operator-approved coherent release-wide cache bump is another way to isolate the changed graph.

**I1 · Removing one family disables five on modular.** I moved only `src/kit/lanterns/` out of the disposable clone and booted modular with the committed generated index. The valley played and `toro` used classic. The game logged **five** family warnings and registered 23/28 families. Clearing, hidden places, interiors and shrine import the lantern family directly. See `src/kit/clearing/approach.js:15`, `src/kit/hidden/pool.js:9`, `src/kit/interiors/tea.js:9` and `src/kit/shrine/altar.js:15`. Those import edges already exist on MAIN. Put shared construction or light helpers outside the optional family graph, then repeat Z.4. Separate trial with malformed root overrides reached play with 28 families, 262 instances, zero kit problems and a null override document. Both mutations were restored.

**I2 · Time to the first rendered frame exceeds the 1.25× world-ready limit.** With three qualifying boots per set/tier, medium measured 1.271× and high 1.299×. See `docs/fable/baseline/budgets.md:87` and the timing table below. R66’s constructor-build and total-boot conditions passed. A release decision to accept the extra first-render latency should record an explicit §2 budget decision.

**I3 · The provisional frame-time bar is unresolved at the valley river and shrine.** In the eligible forward batch, modular medium river measured 25.06 ms against classic high 11.00 ms. Modular high shrine measured 21.85 ms against a 12.24 ms high allowance. Some classic rows also had large stalls. Full-frame draw counts passed R52 at every valley spot. The two eligible modular boots per tier establish measured overruns in this run, with insufficient replication to attribute them to a particular builder. Repeat the affected spots with stable wall times before approving the flip. See `docs/fable/baseline/budgets.md:59`.

**M1 · Catalog images cover a subset of the kit.** The manifest holds 28 production pictures for 187 registered assets. A missing production picture falls back to a labeled image or a placeholder at `catalog/js/app.mjs:31`. Eight of the 28 independently sampled ids lacked both a production picture and an asset-level thumbnail. AAA-10’s inventory and live factory checks are stronger than its thumbnail check. Show provenance when accepting a fallback and fill the outstanding artwork if requiring a picture for every id.

**M2 · The optional catalog UI check can observe the loading title.** With a live candidate server, 14 checks passed before `catalog/tests/browser-smoke.mjs:145` saw “Opening the original…” where it expected “Bamboo fence runs.” It waits for the viewer-status element to be hidden, which can be true before the correct frame content is ready. Wait for `window.__assetPreview.ready`, id and variant inside the frame. The adapters and CAD handoff suites passed.

**M3 · The standalone Roof Road draw counter reports the final postprocessing pass.** In the candidate’s sandbox the four six-position runs all returned **one call and one triangle** at `rooftops/js/game.js:760`. The newer operator composer renders through multiple passes. The earlier 174 classic / 180 modular at canal position 350 describes the earlier renderer. It cannot be validated with this getter. Use a whole-frame counter across the composer. The integrated pocket measurements below use one. This release carries forward the operator’s sandbox and its newer rendering.

**M4 · Narrow-screen finale framing and the operator’s outstanding area work remain visible risks.** The pocket suite checks both cats at landscape size and checks the fires at 360 × 780. It does not assert the player is in the portrait frame. The previous capture puts Michi at the edge or outside at 360/390 px. See `BUILD_GUIDE_FABLE.md:766`. The reported Moon Pool canopy cut-outs/glow, square roof stars, lack of a true summit dawn or lit windows, overlapping roof legs near 1010/1558, zero-length mouth 12 and the standalone finale inspector are recorded at `BUILD_GUIDE_FABLE.md:31`. The route test still completes. Keep these items with the operator’s area/hero acceptance. Deferred roof pieces remain classic on both sets.

## Verification on the fixed commit

I used a fresh no-hardlink clone of the local repository and checked out the full SHA above. MAIN is `ef6adad`. The later deployed ancestor is `1334f0c`, incorporated by the candidate. Phase 0 is `ed9f5b9`. The base for release attribution is the deployed ancestor. MAIN additionally predates the operator’s standalone composer, CI changes, hero art and streamlined front page. I checked the branch history against both trees and used the generated integration diff and the separate Phase 0 hot-file comparison. The clone was clean before and after the fallback and coverage drills.

| Appendix C / Z gate | Commands and observed result |
|---|---|
| G1 | `check_syntax.mjs` 192 modules, `verify.mjs` all checks passed, including 98 manager tests, 83 summit checks, 37 kit units and six village units. `kit_check.mjs` 535 checks. Independent `node --test tools/kit_test.mjs` 37/37. `cad_overrides_test.mjs` 27/27. `labs_check.mjs` passed. Working-tree and release-range `git diff --check` passed. |
| G2 / Z.2–3 | `footprint_golden.mjs` EQUAL with 49,233 valley RNG draws, 521 colliders and 65 platforms. `--systems` classic EQUAL with 249,867 vegetation draws and 12/12 registries on all three seams. Classic cat / summit / Roof Road numeric goldens EQUAL. Summit routing 32 ids, roof routing 41/41, `summit_kit_parity.mjs` EQUAL. All their stored golden files are identical between both baselines and this commit. |
| G2 continued | `ground_wear_test.mjs` 14/14. `kit_contract_test.mjs --gpu metal` 187 assets × three tiers, 14,875 checks, zero failures, positive/negative fixtures passed. Merge example 241 → 289 → 244 calls. Solo load 2.12 → 2.41. Geometry page 32/32. `rooftop_test.mjs` 40/40. `summit_test.mjs` 83/83. `b1_build_budget_browser_test.mjs` 3/3, including 480 canopy cases and 13 forced fallbacks. Actual pocket lifecycle/GC, comfort and finale 29/29. |
| Additional known red seam | `footprint_golden.mjs --systems --query assets=modular` returned 1 on both MAIN and candidate. Each returned the same three origins for the knockables seam, 11/12 registries, 130 changes, 406 additions and 567 removals. `src/kit/interiors/index.js:118` explicitly waives classic’s doubled room translation and sets the pieces on the actual floor (local y 0.08 versus 100.05). I accept the documented waiver. |
| G3 / Z.8 | `catalog_check.mjs` 254 records, 243 targets, 414 WebPs, 126 active editable entries. `labs_coverage.mjs` reports 152 direct, 77 review, 6 embedded, 11 related, 4 missing active mappings. Rewriting `ASSET_COVERAGE.md` produced an empty diff. Coverage units 18/18. Catalog 50/50, cadJS check 16/16, dawCAT 251/251. Interiors 28/28, ranges 19/19. |
| Optional G3/G4 | The initial optional catalog runs lacked the local cadJS server (two connection refusals and an adapter timeout). Reran all three with that server. Adapter cases 195/195, CAD handoff 12/12, UI smoke M2. |
| G4 / Z.2–3 | Default `/__boot.html` reached play with classic and zero families. Explicit classic/modular reached frame 120. Two independent classic shots were pixel identical. The same street shot on MAIN and deployed ancestor was pixel identical to this candidate (1280×720, hour 10.5, camera 8,3.5,−9 toward 0,1.2,4). Stored auto/low and classic/low also matched pixel-for-pixel and downloaded zero family modules. Reached the meditation seat and entered the integrated pocket on both sets and all tiers. The only clean-boot error was the known optional `/cad-overrides.json` 404. No shader failure. |
| Z.4–5 | Missing-family and malformed-override results above. Real saves from `08bd3b5` and `8ab0c9b` loaded on both sets. A new candidate modular save loaded on classic. All five loads restored position (6,0,4), retained the journal place, stayed in the valley and kept the Roof Road locked with zero collected Shōki. |

### Classic capture baselines

I reproduced all 62 recipes with classic as the default on the candidate and on MAIN, using the same Chromium/Metal pipeline. Against MAIN, **18/18 cat, 14/14 tree and 3/3 hidden sheets were pixel-identical**. The nine town sheets differed by at most 16 pixels above delta 8, maximum mean delta 0.0006. I did not establish literal town equality. The eight summit, eight standalone roof and two grass recipes use live time or unseeded state. Their numeric goldens and the game-frame result supply the repeatable comparisons. Roof Road differences also include the new standalone composer and the intentional finale camera.

Against the original Phase 0 lossless masters, 18/18 cat and 2/14 tree sheets matched exactly. Maximum mean differences (0–255 scale) were 0.054 town, 0.010 hidden, 12.351 tree, 14.074 summit, 113.881 roof and 0.142 grass. R25 documents stale-tagged duplicate modules in the original tree sheets. Equality of all 14 current tree sheets with MAIN supports that attribution. Screenshots alone do not prove every upstream change was intended.

### Performance

Apple M5 Max, Chromium 153.0.8010.12, ANGLE Metal, 1200 × 750. The browser lease had one runner. I sampled one-minute load at the start and end of each boot. Two otherwise valid forward modular boots ended at 3.43 and 3.32. They are excluded from the timing comparisons. The reverse-order run had three qualifying boots in each of the four cells, loads 1.93–2.45. It is the R66 gate. Values below are set medians.

| Quality | World build, classic → modular | Total boot, classic → modular | World ready, classic → modular |
|---|---:|---:|---:|
| Medium | 978.0 → 1098.0 ms (1.123×) | 1975.1 → 2335.6 ms (+360.5) | 1364.2 → 1734.4 ms (1.271×) |
| High | 986.7 → 1177.3 ms (1.193×) | 1970.9 → 2424.4 ms (+453.5) | 1369.5 → 1778.6 ms (1.299×) |

The four-spot forward run used three boots, two rounds of 120 frames with a 1000 ms warm-up per spot, plus the sampler’s readPixels GPU synchronization. Among qualifying boots its medium/high build ratios were 1.124× / 1.204×, boot deltas +468 / +487 ms and ready ratios 1.292× / 1.332× (two eligible modular samples in each). Every medium/high valley draw and triangle count met the numeric §1 bounds. R52 held on all four spots at each tier. The forced modular/low diagnostic exercises an opt-in developer path. The player-path comparison is stored auto/low against classic/low.

| Valley spot | Medium calls classic → modular | High calls classic → modular | Medium frame ms classic → modular | High frame ms classic → modular |
|---|---:|---:|---:|---:|
| Street | 602 → 434 | 777 → 597 | 10.42 → 11.05 | 29.50 → 15.00 |
| Shrine | 317 → 284 | 461 → 432 | 24.00 → 10.25 | 10.20 → 21.85 |
| River | 526 → 385 | 686 → 587 | 10.20 → 25.06 | 11.00 → 10.70 |
| Meadow | 567 → 440 | 749 → 600 | 10.40 → 10.55 | 14.80 → 14.78 |

Under forced modular/low, street/shrine/river/meadow drew 330/205/282/339 calls versus classic low 510/260/436/489. At the meditation seat and in the real roof pocket I pinned quality, disabled adaptive quality, used the same GPU-synced frame sampler as the valley, and collected two 60-frame rounds after an 800 ms warm-up. Each cell below is **classic → modular**, shown as frame ms, draw calls and triangles in thousands. At the seat I verified the scenic camera and the cat’s distance of zero from the perch. The roofs use three standing positions on the actual rail.

| Area | Low | Medium | High |
|---|---|---|---|
| Meditation seat | 13.73→6.75, 276→139, 1277→1238 | 6.55→20.10, 306→198, 1804→1773 | 6.80→10.85, 361→238, 2395→2404 |
| Roof s=20 | 6.78→6.00, 112→87, 329→277 | 6.05→8.33, 353→298, 552→471 | 10.25→5.90, 364→335, 552→513 |
| Roof s=350 | 4.72→6.70, 147→92, 315→279 | 6.00→5.95, 294→234, 535→457 | 10.10→9.45, 305→296, 535→516 |
| Roof s=950 | 5.50→6.55, 286→152, 504→317 | 11.63→6.35, 618→486, 854→634 | 11.00→11.10, 629→556, 855→810 |

All 24 area samples had qualifying loads and zero GL synchronization errors. The medium seat took 20.10 ms even though its draw count fell by 108. The pocket and summit have no independently specified numeric whole-frame limits in budgets §1. Treat the seat as a follow-up for a replicated scene measurement. Earlier once-per-build Roof Road exceptions R84/R85/R91 remain bounded by the full contract test, which passed on this exact tree. Hardware, production CDN latency and cold network conditions can change these results.

### Phase 0 hot files and family samples

The §4.5 comparison covers 31 changed hot files, plus unchanged `catalog/metadata.json`. I traced the boot path in `index.html`, bootstrap, settings and main through preload, world construction, character selection, quality application, save/restore and area transitions. I reviewed the classic layout/kit mesh boundary in countryside, vegetation, interior, hidden places, ambient life, particles and sky alongside the nested summit builders and the cat facade, NPC/player definitions, lighting and postprocessing. The layout probes and actual gameplay registrations check the parts whose draw order or coordinate system could break a classic save. I checked the runtime, contract, material ownership, generated index, tagged imports, lab bridge/registry/inventory, catalog loader/metadata/thumbnails and the standalone roof build, game and level changes against their fixed-commit tests and earlier gate evidence. Changes to the guide, AGENTS and README were checked against the shipped source and catalog counts. The strongest differences relative to the deployed ancestor are C1 and the timing shift from world construction into the first frame. The operator’s README, CI, arts and roof composer already existed on that ancestor.

I built one registered asset per family through the real runtime at all three tiers and inspected the resulting 28 rows. Columns on the four sheets are hero under dawn, noon, dusk, night, rain and snow, the hero from 2 m at 0.35 m eye height, then mid and far. These use controlled lighting and weather inputs. Tier comparisons use a fixed framing to reveal geometry. The test also recorded part names, bounds, draws, triangle counts, inventory membership and image provenance. The independent contract covered bearing, naming, finite geometry, footprint, budgets, determinism, parameter extremes and disposal across the entire registry.

| Families in sheet order | Independent visual evidence |
|---|---|
| alley/crates, clearing/meditation-stone, creatures/larry, critters/sparrows, fences/bamboo-fence, garden/shishi, greenery/street-bushes | [Sheet 1](fable/review/2026-12-05-families-01.jpg) |
| ground/valley-ground, hidden/moon-pool, interiors/tea-interior, keepsakes/yarn, lanterns/toro, machiya/kawara-roof, nest/nest | [Sheet 2](fable/review/2026-12-05-families-08.jpg) |
| pagoda/distant-pagoda, ranges/mountains, rocks/path-boulders, roofcanal/roof-stepping-stones, roofcast/roof-shoki, rooffestival/roof-yatai, roofstreets/roof-crates | [Sheet 3](fable/review/2026-12-05-families-15.jpg) |
| shrine/torii, sky/clouds, summitlife/summit-snow, trees/sakura, vista/summit-vista, water/river, weather/falling-petals | [Sheet 4](fable/review/2026-12-05-families-22.jpg) |

The stone lantern, fence lashings, yarn strands and stepping-stone silhouettes respond visibly to light or snow. The nest and crates lose their twig/slat structure at far. The sakura far canopy becomes coarse clumps. The isolated cloud shell, particle systems and vista controller need the enclosing world, sky state or camera for a meaningful composition. Their full-world evidence is the valley, summit and roof runs above. I do not certify seamless moving tier handovers, exhaustive fidelity to each lab variant or an aesthetic pass on all 187 assets from these sheets.

**Inventory and documentation.** README’s named villagers, quest interactions, ten shrine bells, hidden places, bridgerail unlock, roof pocket and standalones have corresponding code paths. The lab registry and kit counts agree with the published totals. The front page labels the four hero screenshots as modular, and its image files and documentation destinations resolve. The operator’s newer screenshots and the h1 capture series have separate entries in the image index. Some wording in `docs/DEVELOPMENT.md:255` deserves correction: classic construction code underwent explicit splits and the kit includes review-based or contextual assets. The runtime preserved the tested classic result. G-A, G-H and G-S retain their recorded provisional status. The cadJS documentation proposal and operator-owned layout edits remain with the operator.

**Scope.** I did not run the retired 44-case external smoke suite, optional material census, a complete new keyboard-driven finale playthrough, real-device benchmarks, listening tests or a live-provider assistant session. I used the real integrated pocket, numeric route autopilot, old saves, five independent loads for the save drill, and recorded prior G-R play evidence for context. No live deployment or X.1–X.4 action was part of this review.

**Reproduction.** Use the repo’s Appendix C commands and its documented external Playwright with ANGLE Metal. Run the clean-capture sequence with `node tools/capture_baseline.mjs --gpu metal --masters <scratch> --previews none --no-repeat --compare <baseline>`. For the timing runs use `tools/perf_spots.mjs` with the four-spot settings above and reverse set order for the short street recheck (two rounds, 20 frames, 200 ms warm-up, three boots). The optional catalog suites require `node cadJS/server.mjs` serving the tested clone. The local evidence directory is `/tmp/fable-z-review-6d18b1f/evidence/`. It contains each exact command and exit code in `results.jsonl`, the raw timing JSON, per-case logs and both 62-frame capture batches. These scratch files are machine-local. The four attached visual contact sheets are part of the review commit.

Report branch fable/z-final at ef73930, [PR #76](https://github.com/c1t1zen1/Michi-Neko-The-Cat-Philosophers-Path/pull/76). Independent scoped review complete. Browser lease released.
