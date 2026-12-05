# R91 solo-window validation

On 2026-12-05, the build-time exception for `roof-okuribi` went from
6/4/4 ms to 8/8/8 ms for hero/mid/far. Building the five fires samples the
glyph canvas once per pocket build. The solo full-suite overruns reproduced
at two revisions, while the isolated contract stayed within the previous
caps. The other numeric budgets and the rendering code are identical to
`9d25774`.

## Evidence before the change

The three solo all-family contracts on `9d25774` each ran 14,875 checks.
Runs 1 and 2 passed (start/end load 2.28→2.79 and 2.74→2.71). Run 3
(2.71→2.44) had exactly three failures, all `roof-okuribi` AAA-7 warm
build medians (hero 6.9/6 ms, mid 6.7/4 ms, far 5.9/4 ms). At
`89449e5`, the pre-b1 integration control ran the same full suite on Metal
at 2.11→2.25 and reproduced hero 6.8/6 ms, mid 6.8/4 ms and far
7.0/4 ms with zero warnings and page errors. The b1 fix-round 1 support
run separately recorded 6.9/6.8/6.8 ms at load 1.88→2.04.

The R91 exception uses the two official solo full-suite receipts above,
with 8 ms covering the maximum observed median of 7.0 ms. The contract
still checks the median of three warm builds under R85.

The three focused runs below passed every contract check. Where all tiers
are shown, they are ordered hero/mid/far.

| Asset | Warm median ms across the three runs | Budget decision |
|---|---|---|
| `roof-distant-city` far | 3.0, 3.2, 3.9 (load 2.41–2.44) | Confirm 6 ms |
| `roof-machiya` hero | 11.1, 11.3, 11.5 | Keep 15 ms |
| `roof-hayashi` | 7.9/3.6/1.4, 7.6/3.6/1.4, 7.7/3.7/1.3 | Keep 10/5/2.5 ms |
| `summit-pagoda` mid | 1.6, 1.4, 1.4 | Keep current cap |
| `valley-ground` far | 1.3, 1.1, 1.3 | Keep current cap |
| `summit-bay` mid | 0.5, 0.5, 0.5 | Keep current cap |
| `roof-hoko` mid | 3.0, 2.9, 2.7 | Keep current cap |
| `roof-okuribi` | 4.2/2.7/2.4, 3.0/2.7/2.4, 2.8/2.7/2.4 | Use the full-suite R91 allowance |

The same window separately recorded Roof Road draw calls twice per set,
with identical counts within each set. At s=350 it recorded 174 classic
and 180 modular draws (365,730 and 336,051 triangles respectively).
At s=20, 150, 520, 950 and 1230 modular calls were below classic.
The draw evidence is separate from this timing-only change.

## Validation after the budget change

The validated candidate is `f19422f`. The official retest sequence used
`node tools/kit_contract_test.mjs --gpu metal` serially, with each run
starting below load 3. A fourth confirmation started below 2.5. Browser
process checks before and after found no other Chromium.

| Run | Start → end load | Checks | Failures | Wall time |
|---|---:|---:|---|---:|
| 1 | 2.94→2.96 | 14,875 | `maples [mid]` warm build 3.8/3 ms | 10,374 ms |
| 2 | 2.96→3.26 | 14,875 | 0 | 10,439 ms |
| 3 | 2.82→2.69 | 14,875 | 0 | 10,533 ms |
| Quiet confirmation | 2.26→2.14 | 14,875 | 0 | 10,387 ms |

Every run tested 187 assets across 561 asset×tier builds, including the
contract self-test. No page errors were reported. The browser lease was
released after the quiet confirmation.

The only failure was an isolated run-1 AAA-7 warm-build timing for
`maples [mid]`. The real output was `3.8 ms (reads 6.0 / 3.8 / 1.6;
cold 4.0 ms)` against 3 ms. Run 2 passed and finished above load 3.
No `roof-okuribi` row failed. The pre-existing maples allowance was kept.

## Static checks and R67

| Command | Actual result |
|---|---|
| `node tools/check_syntax.mjs` | All 192 modules OK |
| `node tools/verify.mjs` | All checks passed (535 kit checks, 37/37 kit units, 6/6 a1 units) |
| `node tools/kit_check.mjs` | All kit checks OK (535 passed) |
| `node --test tools/kit_test.mjs` | 37 passed, 0 failed |
| `node tools/cad_overrides_test.mjs` | 27 passed, 0 failed |
| `node tools/labs_check.mjs` | All labs checks OK |
| `cd cadJS && npm run check` | Server/catalog/agent/asset modules OK, 15/15 and 16/16, 187 assets from 28 families |
| `cd catalog && npm test` | 50 passed, 0 failed |
| `git diff --check 9d25774..HEAD` | Clean |

cadJS emitted Node's existing `DEP0205` deprecation for `module.register()`.
The budget audit compared the numerical output of `budgetFor()` at
`9d25774` and the candidate for every registered exception and tier. The
three `roof-okuribi` build times are the sole numerical changes.

## Raw evidence

- Prior window and per-run load: `/tmp/fable-integrator-20261205/quiet-window-9d25774/`
  (full-suite `contract-all-{1,2,3}.log`, each focused `contract-<asset>-<n>.log`
  and matching `.meta.json`).
- Prior window summary: `/tmp/fable-integrator-20261205/quiet-summarized.jsonl`.
- Roof Road draw samples: `/tmp/fable-integrator-20261205/roof-draw-9d25774.jsonl`.
- Pre-b1 full-suite solo control: the 2026-12-05 `89449e5` entry in the live
  `progress.md` ledger and the independent follow-up in
  `reports/b1-build-budget-report.md`. That report also records the
  additional b1 solo corroboration.
- R91 validation output, load, tested file hash and exact patch:
  `/tmp/fable-integrator-20261205/solo-window-r91-validation/`.
