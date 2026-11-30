# TODO

Updated: 23 November 2026 after the IMechE meeting. Read [status](docs/STATUS.md), [decisions](docs/DECISIONS.md) and the [Notion project plan](https://app.notion.com/p/421bfb2f7762815ebbd4eef6da98057a).

## Priority: a delivery-ready first draft by mid-December 2026

The milestone is a complete two-hour learning experience, not a conceptual review or a polished Sheffield-only demo. Confirm the exact delivery date. Expect approximately six Year 12 students, preferably three pairs; all do Milton Keynes followed by one assigned specialist city. Adapt pairing after trial delivery. Retain all three specialist cities for the common-bike challenge.

- [ ] Agree a two-hour running order, stage timings, pair assignments, transitions and expected outcomes. Connect the programme's creativity, sustainability and making-the-world-better threads throughout.
- [ ] Complete the two-hour presentation, including accessible startup, parallel specialist work, evidence sharing, common-bike decision and reflection/sustainability/careers.
- [ ] Complete teachers' notes: timings, setup, instructions, expected outcomes, support for each pair, practical fallback and authentic near-peer mentoring prompts. Avoid fabricated mentor experiences.
- [ ] Agree the remaining scenario briefs before implementation: Greater Manchester (cargo capacity, distance, depot trips and efficiency); London (stop-start deliveries and acceleration). Decide route/load/stops and visible trade-offs. Melbourne-derived placeholders do not specify Greater Manchester.
- [ ] Deliver working interactive simulator coverage for the agreed introductory and specialist scenarios. Preserve Sheffield's current prototype and avoid unnecessary new controls or feature polish. Milton Keynes and Sheffield are now playable. Greater Manchester and London remain planned.
- [ ] Complete supporting student activities and a practical fallback for the startup, assigned specialist work and finale. Introduce meaningful calculations through experiments and design decisions; avoid foregrounding “maths” and “physics” in student-facing language.
- [ ] Make **one company, one bike** functional: teams record/share city evidence, compare a common specification across all three specialist cities, identify sacrifices and agree a justified compromise with facilitator support. No predetermined universal winner or implemented standardisation economics.
- [ ] Rehearse the integrated two-hour draft, including instructions, simulator transitions, pair support, evidence handover, final challenge and fallback. Address delivery blockers before optional refinement; adapt timing/grouping after trial delivery. Record actual checks without claiming learner validation prematurely.

## Route 0 implementation

- [x] Evaluate all 27 builds for the exploratory 5 km / 24 kg / six-stop Milton Keynes loop; export [report and CSV](docs/experiments/milton-keynes-route-0.md) separately from approved scenarios.
- [x] Implement the approved Route 0 loop using shared delivery and playback. Verify all 27 builds against v0.13 and check offline city switching and exports.
- [x] Correct the shared 25 km/h power balance and regenerate v0.12 evidence. Review the [before/after results](docs/experiments/assist-cutoff-v12.md) alongside the Route 0 proposal.

- [x] Add the paired 2% rise and descent to Milton Keynes, regenerate its reference, and show durations rounded to seconds in both cities.

## Preserve Sheffield and resolve consequential engineering questions

- [ ] Review the [40 kg comparison](docs/experiments/sheffield-40kg-investigation.md), especially mixed versus sustained climbs and the sensitivity of acceleration energy to road caps. Decide whether to revise the playable job.

- [ ] Audit resistance, available wheel force/torque, gearing, the 95 W rider assumption and low-speed/acceleration behaviour before making start/stall claims. The original question is whether a drive can move uphill at all; a power calculation alone requires a speed.
- [ ] Agree a concise, useful calculation linked to an observable design choice. Document model limits; do not invent an 8 km/h requirement, forced Economy failure, budget or deadline.
- [ ] Progress the teaching pack and other scenario decisions alongside this audit. Preserve Sheffield's reviewed interface, routes, components and numerical assumptions unless a separate change is explicitly agreed.

## Delivery checks and deferred refinement

- [ ] Confirm classroom device/browser and offline/fallback operation, keyboard access, contrast and reduced-motion support needed for trial delivery.
- [ ] Agree the simplest distribution route with the institutions (static hosting, standalone HTML or both); hosting remains undecided and unpublished.
- [ ] After a trial, review timing, pair assignments, learner understanding and whether calculations inform decisions. The complete two-hour session is not yet implemented, tested or validated.
- [ ] Defer district-order controls, extra simulator features, elaborate fleet economics and archive/release housekeeping until the integrated draft is deliverable. Standardisation benefits may be a later qualitative discussion.

## Completed foundation

- [x] Recorded Ian's positive programme feedback, the three golden threads, preferred three-pair delivery and the mid-December delivery-ready requirement (23 November 2026).

- [x] Named the existing Sheffield branches Hillsborough, Peak District and Meadowhall; retained fictional routes and all numerical assumptions (23 November 2026).

- [x] Recorded the agreed Milton Keynes startup → specialist cities → common bike → reflection/careers narrative (23 November 2026). Greater Manchester replaces the Melbourne teaching concept; inherited numerical data remains provisional regardless of its label.

- [x] Sheffield visual prototype, owner reviewed as engaging/intuitive/clear.
- [x] Three branched districts, 250 m depot access, 68 kg job and actual reloading/unloading.
- [x] Medium / big / small hill order: 6% / 9.5% / 4%.
- [x] Rounded map roads and full-height map; synchronized route/terrain/profile views.
- [x] Longer-haired helmeted rider in both bike views.
- [x] Economy / Balanced / Performance; 150 / 250 / 400 Wh; 27 Sheffield combinations.
- [x] Removed Sheffield budget and deadline verdicts; retained price and measured time.
- [x] All 27 Sheffield builds run; completion and reserve evidence exported.
- [x] Shared model, playback, comparisons, CSV, paper tables and hosted/standalone build pipeline.
- [x] Current status/decisions/model notes and root agent instructions consolidated.
- [x] Established Keeping the World Moving as the overall title, Can You Deliver? as the challenge, and a single repository for code plus `learning/student`, `learning/facilitator` and `learning/paper`.
- [x] Handover resources archived, regression paths migrated, all 17 hashes reverified and all 18 checks passed (17 November 2026).

The original root handover folder has been removed. Keep `docs/archive/handover/` and its original model/CSV; active tests read that archive.


