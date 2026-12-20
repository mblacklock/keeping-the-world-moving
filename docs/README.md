# Documentation map

Updated: 2 December 2026.

## Current authoritative context

- [Learning materials](../learning/README.md): Keeping the World Moving student, facilitator and printable resources in the same repository as the simulator.
- [`STATUS.md`](STATUS.md): implemented progress, owner feedback, validation and immediate next step.
- [`PROJECT_BRIEF.md`](PROJECT_BRIEF.md): audience, purpose, intended narrative and resource boundaries.
- [`DECISIONS.md`](DECISIONS.md): settled choices, rejected assumptions and discussion-only ideas.
- [`MODEL_NOTES.md`](MODEL_NOTES.md): current numerical assumptions, limitations, visual geometry and steady climbing calculation.
- [`ENGINEERING_REVIEW.md`](ENGINEERING_REVIEW.md): generated numerical audit; covers approved Sheffield, Greater Manchester and London. Milton Keynes has its own reference.
- Root [`TODO.md`](../TODO.md): prioritized work and deferred decisions.
- Root [`AGENTS.md`](../AGENTS.md): instructions for agents working in this project.

## Current calculated evidence

- [`sheffield-all-combos-v19.md`](sheffield-all-combos-v19.md) / matching CSV: 27 Sheffield configurations.
- [`all-runs-v20.md`](all-runs-v20.md) / matching CSV: current specialist-city runs, with London checked against its [frozen investigation](../tests/fixtures/london-approved-investigation.csv).
- [Greater Manchester investigation](experiments/greater-manchester-investigation.md): approved 3 km case and comparison against three other access lengths.
- [Simulator contingency pack](../learning/paper/README.md) for mentor lookup of observed results in all four cities and the fleet challenge.
- [v0.20 engineering tables](../learning/paper/delivery-job-results-v20.html) with full-job projections for all four cities.

These are model outputs, not a record of every manually clicked browser attempt. For a battery-exhausted run, full-job time/energy describe a projection; the CSV also provides observed stopping outcomes. The v0.20 evidence uses the v0.16 components and v0.14 physics. The [Milton Keynes reference](experiments/milton-keynes-route-0-v19.md) covers its 27 builds. The [before/after review](experiments/drive-efficiency-v13.md) links the retained v0.12 evidence.

The [fleet investigation](experiments/fleet-investigation.md) compares common specifications across all four approved cities and proposes measurements for the facilitator review.

## Historical source material

The [inherited Greater Manchester job](archive/greater-manchester-provisional-job.json) preserves the Melbourne-derived placeholder. Its results are retained in the [v0.16 specialist evidence](all-runs-v16.md). The [inherited London job](archive/london-provisional-job.json) is archived and its numerical results are preserved in the [v0.19 specialist evidence](all-runs-v19.md).

The previous catalogue, [job battery specifications](archive/job-batteries-v15.json), [Sheffield v0.15 results](sheffield-all-combos-v15.csv) and [Milton Keynes results](experiments/milton-keynes-route-0-results.csv) are retained with their earlier printable snapshots.

The [previous 68 kg Sheffield scenario](archive/sheffield-68kg-job.json) is retained with its [v0.14 results](sheffield-all-combos-v14.csv). The [rolling route comparison](experiments/sheffield-rolling-route.md) links the earlier mixed-route evidence.

[`archive/handover/`](archive/handover/) contains all 17 original handover files, including provisional student sheets, mentor/facilitator guides, paper fallback files, the original simulator/model and baseline CSV. Its own old instructions, specifications, budgets and deadlines are historical. Start from the current docs above.

[`archive/handover-manifest.csv`](archive/handover-manifest.csv) records the SHA-256 hashes/byte lengths verified during migration. The archived original model/CSV are still used for regression tests. Preserve them.

`archive/v06/`, `archive/v07/`, `archive/v08/` and earlier versioned result/model-note files are previous iterations. They are retained for provenance and comparison, not silently updated to describe today's model. Earlier worksheets require revision before use with the current Sheffield job.

The original root handover folder has been removed; source/build/test dependencies use the preserved archived copy. Current learning resources will be developed under `learning/`, leaving old source drafts intact here.
