# Current progress

Updated 16 December 2026.

## Settled simulator baseline

**v0.20** is the current numerical baseline. All four approved cities use the shared dashboard and v0.16 components. It uses **v0.14 physics** with corrected acceleration distance and energy accounting, 80% nominal drive efficiency, and **Catalogue B** batteries of 125 / 200 / 350 Wh with 85% usable capacity. The 200 Wh pack is preselected. See [model notes](MODEL_NOTES.md) for implementation assumptions and model limits.

| City | Status | Teaching focus and evidence |
|---|---|---|
| Milton Keynes | Approved and implemented. Default city. | Forgiving introductory job. All 27 builds finish. [v0.19 reference](experiments/milton-keynes-route-0-v19.md) |
| Sheffield | Approved and implemented. | Drive capability on hills. Use force and power to predict and explain steady climbing speed on the sustained 9.5% section with 10 kg aboard. 22 of 27 builds finish, including four on 125 Wh and all builds on either larger pack. [v0.19 results](sheffield-all-combos-v19.md) |
| Greater Manchester | Approved and implemented. | Chassis capacity and delivery productivity. Three 24 kg districts share 3 km of access each way. 15 of 27 builds finish. [v0.20 results](all-runs-v20.md) · [Teaching calculation](experiments/greater-manchester-investigation.md#teaching-calculation) |
| London | Approved and implemented. | Repeated acceleration, vehicle mass and kinetic energy. Two 6 km loops, 48 stops and 100 m depot access each way. 19 of 27 builds finish, including one on 125 Wh and all builds on either larger pack. [Approved investigation](experiments/london-investigation.md#revised-distance-study) |

The Sheffield hill-start and stall enquiry has been superseded. Starting capability, gearing and low-speed rider effort remain limitations of the model. The [decision record](DECISIONS.md#sheffield-steady-climbing-and-superseded-approaches) preserves the earlier question and rejected approaches.

## Verification and distribution

All 36 automated tests passed. London matches the approved investigation for all 27 builds. Milton Keynes, Sheffield and Greater Manchester match their existing numerical baselines. Chrome verified the hosted and offline standalone builds, including all 27 London runs, separate histories and CSV exports, component persistence and run reset on city switches. The owner reviewed the Sheffield interaction. Learner delivery and checks on institution-managed devices are still pending. Hosting and distribution are undecided.

The [simulator contingency pack](../learning/paper/README.md) provides a component catalogue, 108 city results, Sheffield climbing speeds and a shared-fleet comparison. Mentors use it with the existing worksheets and calculations, revealing results for configurations students choose. Battery-exhausted rows use the observed playback endpoint.

**One company, one bike** is playable from the existing navigation. It evaluates the selected bike immediately in all four cities and can retain one build for comparison during the session. Its 108 city results match the [approved common-bike investigation](experiments/fleet-investigation.md), including 15 fleet finishers. Chrome verified selection, incomplete outcomes, comparison and preserved city histories in the hosted and offline builds.

## Delivery-ready draft

All four city student activities are approved, subject to integrated session rehearsal. Print the [one-page Milton Keynes introduction](../learning/output/student/milton-keynes.pdf) and the three-page specialist activities for [Sheffield](../learning/output/student/sheffield.pdf), [Greater Manchester](../learning/output/student/greater-manchester.pdf) and [London](../learning/output/student/london.pdf).

The [shared-fleet activity](../learning/student/shared-fleet.html) is ready for rehearsal. The [single A4 sheet](../learning/output/student/shared-fleet.pdf) guides a 25-minute mentor-facilitated discussion. The group shares city evidence, compares builds in Fleet review and justifies a common specification that finishes all four jobs.

The [21-slide standalone presentation](../learning/output/presentation/keeping-the-world-moving.html), [optional widescreen PDF backup](../learning/output/presentation/keeping-the-world-moving.pdf) and [slide-level presenter notes](../learning/presentation/PRESENTER_NOTES.md) cover the 120-minute session, with protected time for five near-peer contributions. The presentation is approved, subject to integrated session rehearsal.

Chrome verified the standalone presentation from a directory containing only its HTML file, with network access disabled. All 23 images loaded, and slide navigation, full-screen mode and embedded credits worked offline.

The [23 November 2026 meeting decisions](DECISIONS.md#imeche-meeting-decisions--23-november-2026) set the mid-December target and the preferred three-pair format. The exact delivery date remains to be confirmed. The [facilitator guide](../learning/facilitator/guide.html) and [print PDF](../learning/output/facilitator/guide.pdf) are available for review. The guide preserves eight minutes for the specialist calculation, including a one-minute intervention on slides 12 and 13, and summarises the fleet investigation in its mentor-only reference. Rehearse the integrated session, including the contingency pack, before delivery. See [TODO.md](../TODO.md) for remaining work.

## Historical evidence

The [documentation index](README.md) links earlier model comparisons, the former Sheffield job and the previous battery catalogue. The original handover is preserved under [archive/handover/](archive/handover/). All 17 files were hash-verified during migration on 17 November 2026. The historical regression tests read the archived copy.
