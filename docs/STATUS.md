# Current progress

Updated 20 December 2026.

## Settled simulator baseline

**v0.22** is the current numerical baseline. All four active jobs now use the approved 25 km/h operating ceiling and retain the separate 25 km/h motor assistance cutoff. All four approved cities use the shared dashboard and v0.16 components. It uses **v0.14 physics** with corrected acceleration distance and energy accounting, 80% nominal drive efficiency, and **Catalogue B** batteries of 125 / 200 / 350 Wh with 85% usable capacity. The 200 Wh pack is preselected. See [model notes](MODEL_NOTES.md) for implementation assumptions and model limits.

| City | Status | Teaching focus and evidence |
|---|---|---|
| Milton Keynes | Approved and implemented. Default city. | Forgiving introductory job. Compare predicted time for 5 km at a constant 25 km/h with simulated whole-job time. All 27 builds finish. [v0.19 reference](experiments/milton-keynes-route-0-v19.md) |
| Sheffield | Approved and implemented. | Drive capability on hills. Use force and power to predict and explain steady climbing speed on the sustained 9.5% section with 10 kg aboard. 21 of 27 builds finish, including three on 125 Wh and all builds on either larger pack. [v0.22 results](sheffield-all-combos-v22.md) |
| Greater Manchester | Approved and implemented. | Chassis capacity and delivery productivity. Estimate rolling resistance and mechanical work for Compact and Large (Economy / 350 Wh). Three 4 km districts carry 24 kg each and share 2 km of access each way. 16 of 27 builds finish, seven on 200 Wh and all nine on 350 Wh. [v0.22 results](all-runs-v22.md) · [Route and supplementary energy-balance investigation](experiments/manchester-access-25kmh-investigation.md) |
| London | Approved and implemented. | Repeated acceleration and drive power. Estimate kinetic energy and acceleration time for Utility / 200 Wh across all three drives, including 48 accelerations. Two 6 km loops, 48 stops and 100 m depot access each way. 19 of 27 builds finish, including one on 125 Wh and all builds on either larger pack. [Approved investigation](experiments/london-investigation.md#revised-distance-study) |

The Sheffield hill-start and stall enquiry has been superseded. Starting capability, gearing and low-speed rider effort remain limitations of the model. The [decision record](DECISIONS.md#sheffield-steady-climbing-and-superseded-approaches) preserves the earlier question and rejected approaches.

## Verification and distribution

All 45 automated tests pass. The post-rehearsal interface supports up to three city results, experiment history and a pinned reference per city. City title and Manchester district updates preserved all 108 numerical results and route geometry. The hosted and standalone simulator builds were regenerated. London and Milton Keynes match their approved references exactly. Sheffield matches the speed-only baseline and Manchester matches all 27 approved fixed-grade 4 km / 2 km investigation results. Chrome verified the v0.22 hosted and offline standalone builds, including the Manchester route map and elevation profile, a completed 24 km Compact / Economy / 200 Wh delivery, and fleet comparison of finishing and depleted builds. Earlier verification covered all 27 London runs, separate histories and CSV exports, component persistence and run reset on city switches. The owner reviewed the Sheffield interaction. Learner delivery and checks on institution-managed devices are still pending. Hosting and distribution are undecided.

The [simulator contingency pack](../learning/paper/README.md) provides a component catalogue, 108 city results, Sheffield climbing speeds and a shared-fleet comparison. Mentors use it with the existing worksheets and calculations, revealing results for configurations students choose. Battery-exhausted rows use the observed playback endpoint.

**One company, one bike** is playable from the existing navigation. It evaluates the selected bike immediately in all four cities and can pin one reference design for side-by-side comparison against the current design in four city cards during the session. Its 108 city results match the [v0.22 common-bike results](experiments/fleet-results-v22.md), including 16 fleet finishers. The speed-only v0.21 baseline recorded nine finishers and the historical v0.20 fleet investigation recorded 15. Chrome verified selection, incomplete outcomes, comparison and preserved city histories in the hosted and offline builds.

## Delivery-ready draft

Learning resources and printable numerical evidence use the v0.22 baseline. The student materials, facilitator guide and presentation are synchronised with the approved post-rehearsal simulator. The facilitator guide uses the rolling-work calculation and simulator comparisons. The earlier full Manchester energy balance remains in the internal investigation.

All five student activities (Milton Keynes, Sheffield, Greater Manchester, London and shared fleet) are approved and synchronised for post-rehearsal review. Print the [one-page Milton Keynes introduction](../learning/output/student/milton-keynes.pdf) and the three-page specialist activities for [Sheffield](../learning/output/student/sheffield.pdf), [Greater Manchester](../learning/output/student/greater-manchester.pdf) and [London](../learning/output/student/london.pdf).

The [shared-fleet activity](../learning/student/shared-fleet.html) and its [single A4 sheet](../learning/output/student/shared-fleet.pdf) guide a 25-minute mentor-facilitated discussion. The group shares city evidence, compares builds in Fleet review and justifies a common specification that finishes all four jobs.

The [22-slide standalone presentation](../learning/output/presentation/keeping-the-world-moving.html), [optional widescreen PDF backup](../learning/output/presentation/keeping-the-world-moving.pdf) and [slide-level presenter notes](../learning/presentation/PRESENTER_NOTES.md) cover the 120-minute session, with four near-peer conversations plus a closing discussion and Q&A embedded within the activity timings. The undergraduate near-peer mentor facilitates the session. Students agree on their final fleet design on slide 17. The near-peer conversation on slide 18 connects their own collaboration and negotiation to engineering practice, leading into reflection on slide 19. The presentation has been refreshed with current simulator screenshots.

Chrome verified the current 22-slide standalone presentation from a directory containing only its HTML file, with network access disabled. All 23 images loaded, and slide navigation, full-screen mode and embedded credits worked offline.

The [23 November 2026 meeting decisions](DECISIONS.md#imeche-meeting-decisions--23-november-2026) set the mid-December target and the preferred three-pair format. The exact delivery date remains to be confirmed. The [facilitator guide](../learning/facilitator/guide.html) and [print PDF](../learning/output/facilitator/guide.pdf) incorporate the post-rehearsal guidance on comparing, retrieving and pinning city results. The guide uses flexible timings across the 120-minute session, keeping time for student calculations and investigations. Slides 12 and 13 introduce the specialist calculations, and the mentor reference supports the shared-fleet discussion using evidence from Fleet review and the contingency pack. The earlier full learning build verified the student sheets and contingency pack for pagination, equation rendering, readability and writing space. The revised standalone presentation, 22-slide backup PDF and eight-page facilitator guide were regenerated together and checked for layout, navigation and offline use. The facilitator calculations were checked against the approved worksheets and the v0.22 model results. Confirm the intended classroom devices and accessibility needs before distribution. See [TODO.md](../TODO.md) for remaining work.

## Historical evidence

The [documentation index](README.md) links earlier model comparisons, the former Sheffield job and the previous battery catalogue. The original handover is preserved under [archive/handover/](archive/handover/). All 17 files were hash-verified during migration on 17 November 2026. The historical regression tests read the archived copy.
