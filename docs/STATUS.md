# Current progress

Updated: 17 November 2026.

## Position

The overall IMechE activity is **Keeping the World Moving**. Its **Can You Deliver?** challenge, simulator and learning documents are maintained in one repository. `learning/` now separates student, facilitator and printable resources; current student sheets and facilitator guides still await the agreed maths investigation. Historical drafts remain archived.

The Sheffield visual experiment is implemented and has been used by the project owner, who described it as engaging, intuitive and clear. That is owner feedback, not evidence from a Year 12 pilot. The next priority is the engineering/maths investigation, not further interface features or the other cities.

## Implemented and agreed

- Modular, browser-only HTML/CSS/JavaScript/SVG application, without a backend or runtime network dependencies.
- Hosted static and standalone single-HTML builds from the same source. No hosting has been selected or published.
- Component selection, changing chassis appearance, longer-haired helmeted rider, run/pause/resume/replay and accelerated playback to 480×.
- Rounded, full-height schematic delivery map. Animated marker and delivery stops follow the same curved geometry; current terrain and full-job elevation profile are synchronized.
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
| Economy | £1,785 | 75.3 min | 150.6 Wh | 61.9 Wh |
| Balanced | £1,965 | 68.6 min | 159.1 Wh | 53.4 Wh |
| Performance | £2,215 | 64.8 min | 170.7 Wh | 41.8 Wh |

Low mass should win in Sheffield. Compact is cheaper, quicker and lower-energy than the corresponding Utility/Large combinations in the present job; that is accepted as a meaningful local finding, not a problem requiring artificial chassis bonuses.

The owner has used earlier Sheffield iterations; model checks and browser checks cover later changes. There are currently 18 automated checks, including 81 provisional specialist-city combinations, legacy 144-case numerical regressions, graph continuity, payload/energy accounting, battery exhaustion and rounded-map geometry. This establishes implementation consistency, not complete physical validation.

## Next decision: useful maths

The user's original intention was to calculate whether the drive can move the bike uphill at all. We have not settled this investigation. The earlier proposed 8 km/h climbing requirement was rejected as arbitrary. Do not treat it as an agreed requirement.

The current model allows all three drives to climb; weaker drives travel more slowly. A start/stall capability question needs a defensible force/torque, gearing and rider-effort model. Power also requires a specified speed. Audit these assumptions before designing a worksheet that claims the calculation determines whether the bike moves. One calculation on the steepest hill may be appropriate; repeated prescribed calculations are not the goal.

## Other cities and fleet story

Only Sheffield is actively developed and reviewed. Melbourne/London values in code and generated tables are provisional placeholders. The user explicitly asked to discuss their educational identities before implementing them.

Possible directions, not specifications: Melbourne may emphasize substantial loads, range, avoiding depot returns and efficiency; London may emphasize frequent starts, acceleration and capacity-versus-mass. Different local priorities should yield a true shared-bike compromise. They need not each own one exclusive winning component. No common-fleet winner or financial benefit has been established.

## Handover migration

The original handover has been copied in full to `archive/handover/`, with byte-identical SHA-256 verification recorded in `archive/handover-manifest.csv`. Current project guidance is now the root `AGENTS.md`, `README.md`, this status, `DECISIONS.md`, `MODEL_NOTES.md` and root `TODO.md`.

Regression tests read their original model/CSV from the archived copy. The original root handover folder has since been removed. Preserve the archived copy because it contains original educational resources and historical numerical references.

Migration verified on 17 November 2026: all 17 source/archive hashes matched at migration, all 18 checks passed (including the standalone build), and no active source, script or test references the original root handover folder. The archived files and numerical references are retained.

