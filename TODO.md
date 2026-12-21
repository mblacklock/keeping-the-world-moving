# TODO

Updated 20 December 2026. See [current status](docs/STATUS.md), [decisions](docs/DECISIONS.md) and the [Notion project plan](https://app.notion.com/p/421bfb2f7762815ebbd4eef6da98057a).

## Delivery-ready draft by mid-December 2026

- [ ] Confirm the delivery date and agree the two-hour running order, timing, pair assignments and transitions. Plan for about six Year 12 students, ideally three pairs. Everyone starts in Milton Keynes, then each pair investigates one specialist city.
- [x] Build the [two-hour standalone presentation](learning/output/presentation/keeping-the-world-moving.html) and [slide-level notes](learning/presentation/PRESENTER_NOTES.md), including four near-peer conversations plus a closing discussion and Q&A within the 120-minute session.
- [x] Draft the [facilitator guide](learning/facilitator/guide.html), including setup, expected outcomes, student support and technical contingencies.
- [x] Synchronise the facilitator guide and active documentation with the five approved student activities in commit `2e1d6d5f`.
- [x] Synchronise the 22-slide presentation and facilitator materials, including the dedicated near-peer conversation on collaboration after the final fleet decision.
- [ ] Independently review the facilitator guide before integrated rehearsal.
- [x] Generate the [simulator contingency pack](learning/paper/README.md) and add mentor instructions to the facilitator guide.
- [x] Synchronise the active learning resources, screenshots, facilitator guide and contingency pack with the approved post-rehearsal simulator.
- [ ] Rehearse the complete session, including slide transitions, four near-peer conversations and closing Q&A, support during the four approved city activities, the approved [25-minute shared-fleet challenge](learning/student/shared-fleet.html) and the paper fallback. Check the intended classroom devices and accessibility needs. Confirm static hosting, standalone HTML or both for distribution.

## Established baseline

- [x] Apply the shared 25 km/h operating ceiling (separate assistance cutoff retained).
- [x] Implement the approved 4 km districts / 2 km access route and update printable evidence.

All four simulator cities are approved and playable. The [approved Greater Manchester investigation](docs/experiments/manchester-access-25kmh-investigation.md) preserves route evidence and the earlier full mechanical energy balance. All five student activities (Milton Keynes, Sheffield, Greater Manchester, London and shared fleet) are approved and synchronised with the post-rehearsal simulator. The four city calculations are Milton Keynes constant-speed journey time, Sheffield steady climbing speed from force and power, Greater Manchester rolling resistance and mechanical work for Compact and Large (Economy / 350 Wh), and London kinetic energy and acceleration time for all three drives (Utility / 200 Wh), including 48 accelerations. The shared simulator uses v0.14 acceleration physics and approved Catalogue B (125 / 200 / 350 Wh, 85% usable). The [v0.22 results](docs/all-runs-v22.md) include the approved London route, which matches its [stop-start investigation](docs/experiments/london-investigation.md#revised-distance-study). Earlier routes, catalogues and models are retained in the [historical evidence](docs/README.md#historical-source-material).
