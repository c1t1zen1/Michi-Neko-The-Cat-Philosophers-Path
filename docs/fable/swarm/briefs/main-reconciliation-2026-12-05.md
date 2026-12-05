# Reconcile operator main into integration

The operator explicitly asked to merge `origin/main` into integration before
the final review. `origin/main` was fetched at `1334f0c` on resume. Keep all
its code, companion project, CI, and artwork changes. Fetch again before the
merge and report if main moved independently. Use a regular non-force merge.
Stage explicit merge resolutions only. Do not stage `cadJS/` or `dawCAT/`;
the operator's already committed updates enter through merge ancestry.

The preview conflicts are `README.md` and `docs/images/README.md`.
The resolution should preserve the operator's concise November 29
front page and all five 2560 × 1440 hero captures. Keep the public Play link
classic by default and label the modular link accurately. Keep reviewed
h2 details, runnable single-asset tutorial, bench/device facts, license,
credits and concepts/artwork in `docs/DEVELOPMENT.md`, using the existing
operator development doc and update history as context. Carry over the
operator's newer Roof Road and Shinkansen composer changelog, CI details
and links without reintroducing superseded counts, source facts, or
“R66 still open” language. Keep operator-only stale text outside h2 scope
in its handoff, and preserve the proposed cadJS README patch as a proposal.
Fix internal paths moved one level below root.

The capture index should document both the five newer hero frames and the
h1 manifest/capture table, and distinguish the concept backdrop from the
live menu. Retired `capture-*.jpg` are historical names, never live picture
links. The Integrator has already inspected the five newer main images and
h1 key images. Commit the reconciliation, not a broad doc rewrite or a cache
tag/default update. Retain `20261116a` unless the Integrator explicitly
rules separately. Regenerate inventory coverage when required and check
actual CI/static commands, changed paths and links. Report and push the
review candidate only to `fable/integration` after the Integrator's review.
