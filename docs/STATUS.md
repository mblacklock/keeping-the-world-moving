# Current progress

Updated: 23 November 2026.

## Position

The overall IMechE activity is **Keeping the World Moving**. Its **Can You Deliver?** challenge, simulator and learning documents are maintained in one repository. `learning/` now separates student, facilitator and printable resources; current student sheets and facilitator guides still await the agreed maths investigation. Historical drafts remain archived.

The Sheffield visual experiment is implemented and has been used by the project owner, who described it as engaging, intuitive and clear. That is owner feedback, not evidence from a Year 12 pilot. The wider educational sequence is now agreed as direction, with scenario details still provisional. The next engineering priority remains the Sheffield climbing/maths investigation.

## Implemented prototype

- Sheffield district labels are Hillsborough (A), Peak District (B) and Meadowhall (C); the fictional route geometry and numerical model are unchanged.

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

## Agreed educational direction

1. **Milton Keynes — Startup launch (Route 0).** The proposed introductory setting draws on Milton Keynes' cycle-friendly environment and Redway network. Students choose components intuitively, run a short, relatively forgiving fictional delivery round, observe performance and improve their bike. Most reasonable designs should succeed while revealing trade-offs. Exact route, load, stops and physics are not specified; a future route will be illustrative, not a reproduction of actual streets.
2. **Expansion — Three specialist cities.** Each group investigates one assigned city: Sheffield (hills, climbing, mass and drive performance); Greater Manchester (geographically spread deliveries, longer distances, range and energy consumption); or London (busy urban deliveries, frequent stops, acceleration and delivery efficiency).
3. **One company, one bike.** Groups share evidence and help the facilitator select a common specification across the three expansion cities. Genuine engineering compromises should emerge. Standardisation benefits are a possible later discussion, not an implemented economic calculation.
4. **Reflection and careers.** Undergraduate mentors share authentic experiences and examples showing the breadth of mechanical engineering.

## Provisional details and implementation boundary

The proposed introductory setting is Milton Keynes; Greater Manchester replaces the Melbourne concept in the teaching plan. These settings and educational priorities do not specify new routes or numerical models. Existing Melbourne-derived data remains historical/provisional, including values already labelled Greater Manchester by an earlier name-only edit. It is not an agreed model of Greater Manchester. London's existing values are also provisional.

Sheffield remains the current working visual prototype. Its interface, routes, physics and outstanding climbing/maths question are preserved. No Milton Keynes or new Greater Manchester scenario, revised London route, worksheet or additional control has been implemented by this documentation update. Standardisation benefits remain a discussion possibility. The complete approximately two-hour session is not implemented, tested or validated.

## Handover migration

The original handover has been copied in full to `archive/handover/`, with byte-identical SHA-256 verification recorded in `archive/handover-manifest.csv`. Current project guidance is now the root `AGENTS.md`, `README.md`, this status, `DECISIONS.md`, `MODEL_NOTES.md` and root `TODO.md`.

Regression tests read their original model/CSV from the archived copy. The original root handover folder has since been removed. Preserve the archived copy because it contains original educational resources and historical numerical references.

Migration verified on 17 November 2026: all 17 source/archive hashes matched at migration, all 18 checks passed (including the standalone build), and no active source, script or test references the original root handover folder. The archived files and numerical references are retained.

