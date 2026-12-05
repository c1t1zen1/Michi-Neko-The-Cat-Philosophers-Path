# z-final supplement, Integrator dispatch

Read the live `briefs/z-final.md` and its linked guide/ledger material.
The dispatch names an immutable candidate SHA and a detached worktree.
Review this exact tree in a fresh clone. Verify and report two independent
verdicts for this SHA: **Merge to main** (classic default), and **default
flip**. The second is advisory, pending the operator. MAIN comparator is
`ef6adad` per the operator. The current main merged ancestor is
`1334f0c`; its newer standalone Rooftops composer, CI and player-facing
art/docs are intentional changes, so distinguish them when attributing
differences. Phase 0 is `ed9f5b9`.

Use ANGLE Metal and one browser runner at a time, checking process list and
uptime. Only solo timing data with start and end load below 3 can guide a
budget finding. The preceding integration window is documented in
`docs/fable/swarm/reports/solo-window-2026-12-05.md` and its R91 report.
You can reuse the scratch `/tmp/fable-integrator-20261205/perf-quiet-loader.mjs`
via `node --import /tmp/fable-integrator-20261205/perf-quiet-loader.mjs tools/perf_spots.mjs ...`.
It adds a wait before the per-boot load sample, with timed code untouched.
Use the independent final runs to give R66 and world-ready numbers. R66 is
build and total, while world-ready includes the first render.

Known evidence and watch items to attribute accurately:
- R25 Phase 0 tree screenshot mismatch from a stale-tag duplicate module.
  Reproduce captures using the current recipe and compare to MAIN and
  Phase 0 with attribution. Lossless masters: `michi-wt/_baseline`.
- Classic b1 proofs are EQUAL and 12 screenshot pairs were pixel-identical.
  The known modular systems knockables seam reproduced on both b1 and
  ef6adad. Preserve classic correctness and distinguish baseline from
  regressions.
- Direct Roof Road sandbox at s=350 in phase .35 used 180 modular vs 174
  classic draws, triangles 336,051 vs 365,730. R52 valley rule is audited
  separately. Previous intermittent maples mid contract timing, R91
  Okuribi full-suite cap and ready measurements are in the ledger.
- Review the guide's Open for z-final list and the operator-layout / handoff
  items. The user owns those follow-ups. Findings belong in the review.
- The optional local `/cad-overrides.json` 404 has a verified baseline.
- Reusable save fixtures and test scripts are in
  `michi-wt/_scratch/gate-r/saves/` and `gate-r/gr_drill.mjs`. Adapt only
  in scratch if they assume old worktree or candidate paths.
- No X.1–X.4 changes. The candidate stays with classic and tag 20261116a.
  If cache behavior is a release issue, identify it in the verdict.

Commit only the ranked review and small evidence under the z-final brief's
paths, based on the reviewed SHA, with real command outputs and explicit
limitations. Push `fable/z-final` and open its authorized PR to
`fable/integration`. Keep local captures or scratch outputs durable
through Integrator verification. No pushes to main, source edits, or
subagents. Alert the Integrator after starting and before long blockers.
