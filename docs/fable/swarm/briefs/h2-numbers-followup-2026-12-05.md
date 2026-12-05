# h2 numbers and reviewed documentation corrections

Refresh the h2 documents after the b1 R66 result. The live findings are in
`reviews/h2-readme-review-r1.md` and the fresh review, with budget proof in
`docs/fable/baseline/budgets.md` §2. The current evidence names the two
solo batches: Medium 1.024× and 1.057× build, +218.4 ms and +245.9 ms total.
High 1.097× and 1.201× build, +333.1 ms and +509.5 ms total. The separate
first-frame world-ready measure was 1.161–1.199× Medium and 1.222–1.367× High.
The 1.25× build and +1 s total thresholds passed on both tiers. Classic stays
the default subject to an explicit operator decision after z-final.

- Replace stale R66 references in README, INSTALL, AGENTS, and the h2 handoff.
- Fold in verified precision findings from the original review where they
  still apply. Keep h2's cadJS proposal and operator-owned stale text list.
- Leave the user’s working tree, cadJS, dawCAT, and all code alone.
- Check changed internal links/anchors and Markdown whitespace. Use
  tools/labs_check.mjs and tools/verify.mjs for static gating.
- Stage explicit paths and push. Provide the exact files and evidence.
