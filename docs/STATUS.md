# Current progress

Updated: 1 December 2026.

## Settled simulator baseline

The shared interface, physics and components are settled for subsequent scenario development. **v0.19** is the current numerical baseline and retains the v0.16 components and uses the shared dashboard for every city. It uses **v0.14 physics** with corrected acceleration distance and energy accounting, 80% nominal drive efficiency, and **Catalogue B** batteries of 125 / 200 / 350 Wh with 85% usable capacity. The 200 Wh pack is preselected. See [model notes](MODEL_NOTES.md) for implementation assumptions and model limits.

| City | Status | Teaching focus and evidence |
|---|---|---|
| Milton Keynes | Approved and implemented. Default city. | Forgiving introductory job. All 27 builds finish. [v0.19 reference](experiments/milton-keynes-route-0-v19.md) |
| Sheffield | Approved and implemented. | Drive capability on hills. Use force and power to predict and explain steady climbing speed on the sustained 9.5% section with 10 kg aboard. 22 of 27 builds finish, including four on 125 Wh and all builds on either larger pack. [v0.19 results](sheffield-all-combos-v19.md) |
| Greater Manchester | Approved and implemented. | Chassis capacity and delivery productivity. Three 24 kg districts share 3 km of access each way. 15 of 27 builds finish. [v0.19 results](all-runs-v19.md) · [Teaching calculation](experiments/greater-manchester-investigation.md#teaching-calculation) |
| London | Provisional. Unavailable in the student interface. | Repeated acceleration, vehicle mass and kinetic energy. The [exploration](experiments/london-investigation.md) recommends a dense 6 km job using the shared 25 km/h operating ceiling. The inherited figures remain placeholders. |

The Sheffield hill-start and stall enquiry has been superseded. Starting capability, gearing and low-speed rider effort remain limitations of the model. The [decision record](DECISIONS.md#sheffield-steady-climbing-and-superseded-approaches) preserves the earlier question and rejected approaches.

## Verification and distribution

All 32 automated tests passed. The Manchester rolling-terrain revision keeps the same 15 finishers as the original investigation. Across the 27 builds, job time changes by −8.05 to +0.35 s and demand rises by 0.51 to 1.78 Wh. Milton Keynes and Sheffield retain 27 and 22 finishers respectively with their revised terrain. Sheffield’s steady teaching-climb speeds remain unchanged. Chrome verified all 27 Manchester builds, both Compact reloads, the terrain and route markers, city switching, separate histories and exports in the hosted and offline standalone builds. The owner reviewed the Sheffield interaction. Learner delivery and checks on institution-managed devices are still pending. Hosting and distribution are undecided.

[v0.19 printable results](../learning/paper/delivery-job-results-v19.html) are available as evidence. The London table is provisional and for engineering review. The complete paper fallback is pending.

## Delivery-ready draft

The [23 November 2026 meeting decisions](DECISIONS.md#imeche-meeting-decisions--23-november-2026) set the mid-December target and the preferred three-pair format. The exact delivery date remains to be confirmed. Agree and implement London using the settled simulator. Complete the student activities, two-hour presentation, facilitator notes, paper fallback and functional shared-fleet challenge. Rehearse the integrated session before delivery. See [TODO.md](../TODO.md) for the work list and the [project brief](PROJECT_BRIEF.md) for the learning sequence.

## Historical evidence

The [documentation index](README.md) links earlier model comparisons, the former Sheffield job and the previous battery catalogue. The original handover is preserved under [archive/handover/](archive/handover/). All 17 files were hash-verified during migration on 17 November 2026. The historical regression tests read the archived copy.
