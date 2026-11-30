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

Milton Keynes is the default. The 5 km loop rises at 2% on leg 3, descends at −2% on leg 4 and serves six 4 kg deliveries in one outing, with seven equal travelling legs including return. It uses the common 25 km/h ceiling, with no budget or deadline. All 27 builds finish and the production configurations match the [v0.14 numerical reference](experiments/milton-keynes-route-0.md) within numerical tolerance. The 81 specialist configurations and the Milton Keynes outputs were regenerated following the [v0.14 acceleration correction](experiments/acceleration-v14.md).

City switching carries the bike specification, resets active playback and shows only the selected city's comparison history and CSV. Chrome verified both the hosted build and the offline standalone file, including reset after depletion, downloaded city-specific CSV files and a 390 px viewport. The revised standalone also passed terrain and duration checks. Completed and depleted run cards show full-precision times rounded to seconds. The shared-fleet finale and additional city interfaces remain pending.

Both cities share a desktop dashboard with three aligned panels that fill the space beneath the introduction. The map, terrain and profile grow with the available height. Results stay at the top of their panel, verified with zero, one and two runs. Chrome checks covered 1366 × 768, 1920 × 1080, 1280 × 720 and 390 × 844 at 100% zoom in hosted and offline standalone builds. Narrow screens use normal page scrolling.

## Implemented Sheffield prototype

- Sheffield district labels are Hillsborough (A), Peak District (B) and Meadowhall (C); the fictional route geometry and numerical model are unchanged.

- Modular, browser-only HTML/CSS/JavaScript/SVG application, without a backend or runtime network dependencies.
- Hosted static and standalone single-HTML builds from the same source. No hosting has been selected or published.
- Component selection, changing chassis appearance, longer-haired helmeted rider, run/pause/resume/replay and accelerated playback to 480×.
- Rounded schematic delivery map sized for the viewport. Animated marker and delivery stops follow the same curved geometry; current terrain and full-job elevation profile are synchronized.
- Sheffield has 68 kg at 16 stops in three districts, with 26/24/18 kg district loads. Access is 250 m each way. Hills are medium / big / small: 6%, 9.5%, 4%, with return descents closing each district at the junction.
- Compact uses three outings (12.5 km), Utility two (12 km), Large one (11.5 km). Every district is served once. Only the depot access road repeats for reloading.
- Cargo unloads at individual stops. Depot loading takes time; cumulative battery charge, time, distance and deliveries carry across outings.
- Economy / Balanced / Performance drives, 150 / 250 / 400 Wh batteries, three chassis: 27 Sheffield builds. Internal `hill` drive ID remains stable.
- Purchase price and time are measurements. Sheffield has no imposed budget/deadline or corresponding verdicts. No automatic recommendation or grading.
- Live speed, estimated mechanical wheel power, time, gradient, cargo and usable charge; completed attempts compare in pairs and export to CSV. Actual outcomes are distinguished from full-job projections if charge is exhausted.
- Matching calculated paper result tables and repeatable result-generation scripts.

## Current evidence

All 27 Sheffield builds have been run through the current model. Seventeen finish and ten exhaust their usable battery: all nine 150 Wh builds fail, eight of nine 250 Wh builds finish, all nine 400 Wh builds finish. Finding that a battery is too small is a legitimate result; do not artificially complicate that choice.

Current Compact/250 Wh examples:

| Drive | Purchase | Job time | Demand | Usable reserve |
|---|---:|---:|---:|---:|
| Economy | £1,785 | 75.3 min | 143.4 Wh | 69.1 Wh |
| Balanced | £1,965 | 68.6 min | 157.2 Wh | 55.3 Wh |
| Performance | £2,215 | 64.8 min | 174.8 Wh | 37.7 Wh |

Low mass should win in Sheffield. Compact is cheaper, quicker and lower-energy than the corresponding Utility/Large combinations in the present job; that is accepted as a meaningful local finding, not a problem requiring artificial chassis bonuses.

The owner has used earlier Sheffield iterations; model checks and browser checks cover later changes. There are currently 25 automated checks, including 27 Milton Keynes and 81 specialist-city configurations, legacy 144-case numerical regressions, graph continuity, payload/energy accounting, battery exhaustion and rounded-map geometry. This establishes implementation consistency, not complete physical validation.

## Sheffield 40 kg exploration

The [40 kg investigation](experiments/sheffield-40kg-investigation.md) covers 135 builds across five fictional routes. The mixed 2% / 9.5% route gives Performance a clear climbing speed advantage and gives Utility a time advantage over Compact with matched Performance drive and battery. The tested steep alternatives make low mass more valuable than saving a depot outing. The shared model and playable Sheffield route are unchanged pending review.

## Open engineering question: Sheffield climbing

The user's original intention was to calculate whether the drive can move the bike uphill at all. We have not settled this investigation. The earlier proposed 8 km/h climbing requirement was rejected as arbitrary. Do not treat it as an agreed requirement.

The current model allows all three drives to climb; weaker drives travel more slowly. A start/stall capability question needs a defensible force/torque, gearing and rider-effort model. Power also requires a specified speed. Audit these assumptions before designing a worksheet that claims the calculation determines whether the bike moves. One calculation on the steepest hill may be appropriate; repeated prescribed calculations are not the goal.

## Agreed educational direction

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. The approved route is implemented.
2. **Sheffield — hills and climbing.** Investigate mass and drive performance using the existing reviewed visual prototype, preserving its outstanding engineering-model questions.
3. **Greater Manchester — cargo capacity, distance, depot trips and efficiency.** A planned specialist investigation; existing Melbourne-derived values are provisional and do not establish a Greater Manchester model.
4. **London — stop-start deliveries and acceleration.** A planned specialist investigation; existing numerical data is provisional.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

## Provisional details and implementation boundary

Milton Keynes is implemented as the introduction. Greater Manchester replaces the Melbourne concept in the teaching plan and still needs an approved route. Existing Melbourne-derived data remains historical/provisional, including values already labelled Greater Manchester by an earlier name-only edit. It is not an agreed model of Greater Manchester. London's existing values are also provisional.

Sheffield remains the current working visual prototype. Its interface, routes, physics and outstanding climbing/maths question are preserved. Greater Manchester and London are unavailable in the student city picker. Standardisation benefits remain a discussion possibility. The complete approximately two-hour session is not implemented, tested or validated.

## Handover migration

The original handover has been copied in full to `archive/handover/`, with byte-identical SHA-256 verification recorded in `archive/handover-manifest.csv`. Current project guidance is now the root `AGENTS.md`, `README.md`, this status, `DECISIONS.md`, `MODEL_NOTES.md` and root `TODO.md`.

Regression tests read their original model/CSV from the archived copy. The original root handover folder has since been removed. Preserve the archived copy because it contains original educational resources and historical numerical references.

Migration verified on 17 November 2026: all 17 source/archive hashes matched at migration, all 18 checks passed (including the standalone build), and no active source, script or test references the original root handover folder. The archived files and numerical references are retained.

