# Integration solo timing window, 2026-12-05

Tested `9d25774` on the M5 Max with headless Chromium using ANGLE Metal.
No competing agent browser was active. The preflight process scan found no
Chromium or leftover timing chain. The scratch artifacts are under
`/tmp/fable-integrator-20261205/` on the verification machine.

## R66

Two interleaved sessions, reversing the set order for the second:

```sh
node tools/perf_spots.mjs --tiers medium,high --spots street --rounds 1 \
  --frames 20 --warmup 200 --boots 3 --gpu metal --timeout 75 \
  --url-suffix "" --url-suffix "?assets=modular" --out result.json
```

The scratch loader waits before the benchmark samples the load for each
boot. No game source or timed code changed. All 24 boot starts were at
one-minute load 2.22–2.69. The optional missing local
`/cad-overrides.json` was the only page error.

| Batch | Tier | Classic / modular build (ms) | Build ratio | World-ready ratio | Boot overhead (ms) |
|---|---|---:|---:|---:|---:|
| 1 | Medium | 1,025.9 / 1,064.9 | 1.038× | 1.171× | 326.5 |
| 1 | High | 1,060.3 / 1,163.8 | 1.098× | 1.214× | 335.6 |
| 2 | Medium | 1,031.6 / 1,143.7 | 1.109× | 1.251× | 410.9 |
| 2 | High | 1,021.2 / 1,139.9 | 1.116× | 1.218× | 304.9 |

**R66 passed.** The build limit is 1.25× and the boot-total overhead
limit is 1,000 ms. Medium world-ready reached 1.251× in batch 2.
The b1 lane measured High world-ready up to 1.367×. World-ready includes
the first rendered frame and remains a separate z-final measurement.

## AAA-7 warm-build checks

Three isolated Metal runs for each row, at start load 2.41–2.58.
Numbers are the reported medians of three warm builds in milliseconds.

| Asset/tier | Three results | Current limit |
|---|---:|---:|
| roof-distant-city far | 3.0 / 3.2 / 3.9 | 6 |
| roof-machiya hero | 11.1 / 11.3 / 11.5 | 15 |
| roof-hayashi hero | 7.9 / 7.6 / 7.7 | 10 |
| roof-hayashi mid | 3.6 / 3.6 / 3.7 | 5 |
| roof-hayashi far | 1.4 / 1.4 / 1.3 | 2.5 |
| summit-pagoda mid | 1.6 / 1.4 / 1.4 | 3 |
| valley-ground far | 1.3 / 1.1 / 1.3 | 2 |
| summit-bay mid | 0.5 / 0.5 / 0.5 | 3 |
| roof-hoko mid | 3.0 / 2.9 / 2.7 | 3 |
| roof-okuribi hero | 4.2 / 3.0 / 2.8 | 6 |
| roof-okuribi mid | 2.7 / 2.7 / 2.7 | 4 |
| roof-okuribi far | 2.4 / 2.4 / 2.4 | 4 |

`node tools/kit_contract_test.mjs --gpu metal` ran three times, 187
assets, 561 asset×tier builds and 14,875 checks each. Failure counts at
load starts 2.28, 2.74 and 2.71 were **0, 0, 3**. Run 3's only failures
were `roof-okuribi` at 6.9 / 6.7 / 5.9 ms, against 6 / 4 / 4 ms.
Pre-b1 integration `89449e5` independently reproduced the same three
rows at 6.8 / 6.8 / 7.0 ms, start load 2.11, end 2.25. The b1 quiet
verification also measured 6.9 / 6.8 / 6.8 ms at load 1.88→2.04.
R91 retains the existing reviewed limits apart from an 8 ms allowance
at all three `roof-okuribi` tiers. The full-suite numbers show the noisy
cost which the isolated asset runs did not reproduce. That asset builds
once per pocket entry, and its geometry and animation stay the same.

## Roof Road draw spot check

The high-quality sandbox was sampled in classic/modular/modular/classic
order with shot mode, at phase 0.35. Each boot settled 30 rendered frames
after each position change. Start load 2.41–2.46. No browser errors or
warnings. Both repeats for each set agreed exactly.

| Rail position (m) | Classic draws | Modular draws |
|---|---:|---:|
| 20 | 200 | 195 |
| 150 | 268 | 259 |
| 350 | 174 | 180 |
| 520 | 115 | 111 |
| 950 | 84 | 83 |
| 1230 | 81 | 80 |

At 350 m the modular canal rendered 6 extra draw calls, with triangles
down from 365,730 to 336,051. This is recorded for z-final with the exact
sandbox phase and positions. R52's four valley spots remain a separate
budget assertion.
