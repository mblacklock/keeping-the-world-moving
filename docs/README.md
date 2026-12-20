# Documentation map

Updated: 20 December 2026.

## Current authoritative context

- [Learning materials](../learning/README.md): Keeping the World Moving student, facilitator and printable resources in the same repository as the simulator.
- [`STATUS.md`](STATUS.md): implemented progress, owner feedback, validation and immediate next step.
- [`PROJECT_BRIEF.md`](PROJECT_BRIEF.md): audience, purpose, intended narrative and resource boundaries.
- [`DECISIONS.md`](DECISIONS.md): settled choices, rejected assumptions and discussion-only ideas.
- [`MODEL_NOTES.md`](MODEL_NOTES.md): current numerical assumptions, limitations, visual geometry and steady climbing calculation.
- [`ENGINEERING_REVIEW-v22.md`](ENGINEERING_REVIEW-v22.md): generated numerical audit; covers approved Sheffield, Greater Manchester and London. Milton Keynes has its own reference.
- Root [`TODO.md`](../TODO.md): prioritized work and deferred decisions.
- Root [`AGENTS.md`](../AGENTS.md): instructions for agents working in this project.

## Current calculated evidence

- [`sheffield-all-combos-v22.md`](sheffield-all-combos-v22.md) / matching CSV: 27 Sheffield configurations.
- [`all-runs-v22.md`](all-runs-v22.md) / matching CSV: current specialist-city runs, with London checked against its [frozen investigation](../tests/fixtures/london-approved-investigation.csv).
- [Manchester 25 km/h access-length investigation](experiments/manchester-access-25kmh-investigation.md): approved route evidence and supplementary mentor mechanical energy balance. The [original lower-cap investigation](experiments/greater-manchester-investigation.md) is historical.
- [Simulator contingency pack](../learning/paper/README.md) for mentor lookup of observed results in all four cities and the fleet challenge.
- [v0.22 engineering tables](../learning/paper/delivery-job-results-v22.html) provide the current printable results.

These are model outputs, not a record of every manually clicked browser attempt. For a battery-exhausted run, full-job time/energy describe a projection; the CSV also provides observed stopping outcomes. The v0.22 evidence uses the v0.16 components and v0.14 physics. The [Milton Keynes reference](experiments/milton-keynes-route-0-v19.md) covers its 27 builds. The [before/after review](experiments/drive-efficiency-v13.md) links the retained v0.12 evidence.

The [v0.22 fleet results](experiments/fleet-results-v22.md) compare common specifications across all four current cities. The [v0.21 speed-only results](all-runs-v21.md), [fleet results](experiments/fleet-results-v21.md) and [Manchester job](archive/greater-manchester-v21-job.json) preserve the previous geometry. The [v0.20 fleet investigation](experiments/fleet-investigation.md) is retained as historical evidence.

## Historical source material

The v0.20 jobs with lower edge limits are archived as [Sheffield](archive/sheffield-v20-job.json) and [Greater Manchester](archive/greater-manchester-v20-job.json), with their [v0.20 results](all-runs-v20.md) and [speed-policy comparison](experiments/speed-ceiling-investigation.md).

The [inherited Greater Manchester job](archive/greater-manchester-provisional-job.json) preserves the Melbourne-derived placeholder. Its results are retained in the [v0.16 specialist evidence](all-runs-v16.md). The [inherited London job](archive/london-provisional-job.json) is archived and its numerical results are preserved in the [v0.19 specialist evidence](all-runs-v19.md).

The previous catalogue, [job battery specifications](archive/job-batteries-v15.json), [Sheffield v0.15 results](sheffield-all-combos-v15.csv) and [Milton Keynes results](experiments/milton-keynes-route-0-results.csv) are retained with their earlier printable snapshots.

The [previous 68 kg Sheffield scenario](archive/sheffield-68kg-job.json) is retained with its [v0.14 results](sheffield-all-combos-v14.csv). The [rolling route comparison](experiments/sheffield-rolling-route.md) links the earlier mixed-route evidence.

[`archive/handover/`](archive/handover/) contains all 17 original handover files, including provisional student sheets, mentor/facilitator guides, paper fallback files, the original simulator/model and baseline CSV. Its own old instructions, specifications, budgets and deadlines are historical. Start from the current docs above.

[`archive/handover-manifest.csv`](archive/handover-manifest.csv) records the SHA-256 hashes/byte lengths verified during migration. The archived original model/CSV are still used for regression tests. Preserve them.

`archive/v06/`, `archive/v07/`, `archive/v08/` and earlier versioned result/model-note files are previous iterations. They are retained for provenance and comparison, not silently updated to describe today's model. Earlier worksheets require revision before use with the current Sheffield job.

The original root handover folder has been removed; source/build/test dependencies use the preserved archived copy. Current learning resources will be developed under `learning/`, leaving old source drafts intact here.
