# Current progress

Updated: 23 November 2026.

## Position

The overall IMechE activity is **Keeping the World Moving**. Its **Can You Deliver?** challenge, simulator and learning documents are maintained in one repository. `learning/` now separates student, facilitator and printable resources; current student activities, teachers' notes, presentation and practical fallback remain to be completed as an integrated delivery pack. Historical drafts remain archived.

The Sheffield visual experiment is implemented and has been used by the project owner, who described it as engaging, intuitive and clear. That is owner feedback, not evidence from a Year 12 pilot. The wider educational sequence is now agreed as direction, with scenario details still provisional. The delivery priority is now a complete two-hour draft by mid-December, with the unresolved Sheffield climbing-model investigation retained as a specific engineering workstream.

## Meeting outcome — 23 November 2026

At the IMechE meeting on **23 November 2026**, Ian was happy with the concept and progress. He confirmed that the activity meets the programme's three golden threads: **creativity, sustainability and making the world better**. This is programme feedback, not evidence of learner delivery or validation.

The expected group is approximately **six Year 12 students**. The preferred arrangement is **three pairs**, each assigned a different specialist city, adaptable after trial delivery. Every student encounters Milton Keynes followed by **one assigned specialist city**, not all three. Ian particularly liked the final **one company, one bike** challenge, so retaining multiple specialist cities is important.

Keep meaningful engineering calculations, introducing them through experimentation and design decisions. Avoid foregrounding the terms “maths” and “physics” in student-facing language; lead with questions about a bike's behaviour, design choices and evidence.

Project plan: [Notion project plan](https://app.notion.com/p/421bfb2f7762815ebbd4eef6da98057a).

## Mid-December delivery requirement — outstanding

The first draft is required by **mid-December 2026**, ready to deliver rather than merely ready for conceptual review. The exact delivery date remains to be confirmed. Required outputs are:

- A complete two-hour presentation.
- Teachers' notes with timings, instructions, expected outcomes and near-peer mentoring prompts.
- A working interactive simulator covering Milton Keynes and the three required specialist scenarios.
- Supporting student activities and a practical fallback that allow the session to continue without the interactive simulator.
- A functional final shared-fleet challenge: teams bring city evidence, compare a common specification and justify the compromise.

Prioritise a complete, integrated learning experience over excessive refinement of individual simulation features. Readiness requires an end-to-end rehearsal of instructions, resources, transitions and the final challenge; this is a planned check, not a claim that the session is already tested or validated.

All five deliverables remain incomplete as an integrated package. Milton Keynes and Sheffield are playable. Greater Manchester, London and the shared-fleet finale remain planned.

## Assistance cutoff correction and exploratory Route 0

The [cutoff comparison](experiments/assist-cutoff-v12.md) records the historical model correction and the resulting change to provisional Greater Manchester completion.

## Common drive efficiency

Baseline v0.13 uses 80% for every drive. The [108-build comparison](experiments/drive-efficiency-v13.md) records one additional finisher in provisional Greater Manchester. Milton Keynes, Sheffield and London retain their completion counts.

## Implemented Milton Keynes and city selection

Milton Keynes is the default. The 5 km loop rises at 2% on leg 3, descends at −2% on leg 4 and serves six 4 kg deliveries in one outing, with seven equal travelling legs including return. It uses the common 25 km/h ceiling, with no budget or deadline. All 27 builds finish and the production configurations match the [v0.16 numerical reference](experiments/milton-keynes-route-0-v16.md) within numerical tolerance. The 81 specialist configurations and the Milton Keynes outputs were regenerated following the [v0.14 acceleration correction](experiments/acceleration-v14.md).

City switching carries the bike specification, resets active playback and shows only the selected city's comparison history and CSV. Chrome verified both the hosted build and the offline standalone file, including reset after depletion, downloaded city-specific CSV files and a 390 px viewport. The revised standalone also passed terrain and duration checks. Completed and depleted run cards show full-precision times rounded to seconds. The shared-fleet finale and additional city interfaces remain pending.

Both cities share a desktop dashboard with three aligned panels that fill the space beneath the introduction. The map, terrain and profile grow with the available height. Results stay at the top of their panel, verified with zero, one and two runs. Chrome checks covered 1366 × 768, 1920 × 1080, 1280 × 720 and 390 × 844 at 100% zoom in hosted and offline standalone builds. Narrow screens use normal page scrolling.

## Implemented Sheffield prototype

- Modular, browser-only HTML/CSS/JavaScript/SVG application, without a backend or runtime network dependencies.
- Hosted static and standalone single-HTML builds from the same source. No hosting has been selected or published.
- Component selection, changing chassis appearance, longer-haired helmeted rider, run/pause/resume/replay and accelerated playback to 480×.
- Rounded schematic delivery map sized for the viewport. Animated marker and delivery stops follow the same curved geometry; current terrain and full-job elevation profile are synchronized.
- Sheffield serves 40 kg at eight stops on the rolling Hillsborough and Peak District loops. The flat depot access is 200 m each way. The loops gain 229.25 m together, including an uninterrupted 1.35 km climb at 9.5% with 10 kg aboard.
- Compact uses two outings (10.3 km). Utility and Large use one (9.9 km). Only depot access repeats for reloading.
- Cargo unloads at individual stops. Depot loading takes time; cumulative battery charge, time, distance and deliveries carry across outings.
- Economy / Balanced / Performance drives, 125 / 200 / 350 Wh batteries, three chassis: 27 Sheffield builds. Internal `hill` drive ID remains stable.
- Purchase price and time are measurements. Sheffield has no imposed budget/deadline or corresponding verdicts. No automatic recommendation or grading.
- Live speed, estimated mechanical wheel power, time, gradient, cargo and usable charge; completed attempts compare in pairs and export to CSV. Actual outcomes are distinguished from full-job projections if charge is exhausted.
- Matching calculated paper result tables and repeatable result-generation scripts.

## Current evidence

Catalogue B (125 / 200 / 350 Wh) is approved and implemented. Usable charge remains 85%. The interface starts with the 200 Wh pack. Use this baseline when designing Greater Manchester and London. The [catalogue investigation](experiments/battery-catalogue-investigation.md) compares the alternatives.

Current [v0.16 Sheffield results](sheffield-all-combos-v16.md) use v0.14 acceleration physics. Twenty-two finish, matching the battery catalogue investigation. The 125 Wh pack finishes four of nine builds. The 200 and 350 Wh packs each finish nine of nine. Compact climbs faster and uses less energy than Utility at matched components. Utility with Performance is the quickest overall because it completes the job in one outing.

The [corrected mixed versus rolling comparison](experiments/sheffield-rolling-route.md) includes the steady climbing example. The approved educational investigation uses force and power to predict speed. Starting from rest on a steep hill, rider effort at very low speed and gearing remain model limitations.

The full automated suite covers the current and archived city results, conservation laws, terrain continuity, the uninterrupted climb and the standalone build. Hosted and offline Chrome checks exercised Sheffield playback, delivery markers, results, CSV exports and city switching. Student activities and trial delivery remain pending.


## Agreed educational direction

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. The approved route is implemented.
2. **Sheffield — hills and climbing.** Investigate mass and drive performance using the sustained 9.5% section on the rolling Sheffield route.
3. **Greater Manchester — cargo capacity, distance, depot trips and efficiency.** A planned specialist investigation; existing Melbourne-derived values are provisional and do not establish a Greater Manchester model.
4. **London — stop-start deliveries and acceleration.** A planned specialist investigation; existing numerical data is provisional.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

## Provisional details and implementation boundary

Milton Keynes is implemented as the introduction. Greater Manchester replaces the Melbourne concept in the teaching plan and still needs an approved route. Existing Melbourne-derived data remains historical/provisional, including values already labelled Greater Manchester by an earlier name-only edit. It is not an agreed model of Greater Manchester. London's existing values are also provisional.

Milton Keynes and Sheffield remain the playable cities. Sheffield uses the revised rolling route and the shared corrected physics. Greater Manchester and London are unavailable in the student city picker. Standardisation benefits remain a discussion possibility. The complete approximately two-hour session is not implemented, tested or validated.

## Handover migration

The original handover has been copied in full to `archive/handover/`, with byte-identical SHA-256 verification recorded in `archive/handover-manifest.csv`. Current project guidance is now the root `AGENTS.md`, `README.md`, this status, `DECISIONS.md`, `MODEL_NOTES.md` and root `TODO.md`.

Regression tests read their original model/CSV from the archived copy. The original root handover folder has since been removed. Preserve the archived copy because it contains original educational resources and historical numerical references.

Migration verified on 17 November 2026: all 17 source/archive hashes matched at migration, all 18 checks passed (including the standalone build), and no active source, script or test references the original root handover folder. The archived files and numerical references are retained.

