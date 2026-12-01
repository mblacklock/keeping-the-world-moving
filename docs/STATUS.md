# Current progress

Updated: 1 December 2026.

## Settled simulator baseline

The shared interface, physics and components are settled for subsequent scenario development. **v0.16** is the current numerical and component baseline. It uses **v0.14 physics** with corrected acceleration distance and energy accounting, 80% nominal drive efficiency, and **Catalogue B** batteries of 125 / 200 / 350 Wh with 85% usable capacity. The 200 Wh pack is preselected. See [model notes](MODEL_NOTES.md) for implementation assumptions and model limits.

| City | Status | Teaching focus and evidence |
|---|---|---|
| Milton Keynes | Approved and implemented. Default city. | Forgiving introductory job. All 27 builds finish. [v0.16 reference](experiments/milton-keynes-route-0-v16.md) |
| Sheffield | Approved and implemented. | Drive capability on hills. Use force and power to predict and explain steady climbing speed on the sustained 9.5% section with 10 kg aboard. 22 of 27 builds finish, including four on 125 Wh and all builds on either larger pack. [v0.16 results](sheffield-all-combos-v16.md) |
| Greater Manchester | Provisional. Unavailable in the student interface. | Chassis capacity through payload, distance and repeat depot trips. The inherited Melbourne-derived data are historical placeholders. A new 72 kg exploratory job recommends 3 km access each way for review. [Investigation](experiments/greater-manchester-investigation.md) |
| London | Provisional. Unavailable in the student interface. | Battery selection in stop-start deliveries. The existing numerical job and client assumptions are placeholders. |

The Sheffield hill-start and stall enquiry has been superseded. Starting capability, gearing and low-speed rider effort remain limitations of the model. The [decision record](DECISIONS.md#sheffield-steady-climbing-and-superseded-approaches) preserves the earlier question and rejected approaches.

## Verification and distribution

All 27 automated tests passed for v0.16. Chrome verified all 54 playable configurations in both the locally hosted build and offline standalone HTML. Earlier browser checks covered city switching, CSV export, desktop and narrow-screen layouts. The owner reviewed the Sheffield interaction. Learner delivery and checks on institution-managed devices are still pending. Hosting and distribution are undecided.

[v0.16 printable results](../learning/paper/delivery-job-results-v16.html) are available as evidence. The Greater Manchester and London tables are provisional and for engineering review. The complete paper fallback is pending.

## Delivery-ready draft

The [23 November 2026 meeting decisions](DECISIONS.md#imeche-meeting-decisions--23-november-2026) set the mid-December target and the preferred three-pair format. The exact delivery date remains to be confirmed. Agree and implement Greater Manchester and London using the settled simulator. Complete the student activities, two-hour presentation, facilitator notes, paper fallback and functional shared-fleet challenge. Rehearse the integrated session before delivery. See [TODO.md](../TODO.md) for the work list and the [project brief](PROJECT_BRIEF.md) for the learning sequence.

## Historical evidence

The [documentation index](README.md) links earlier model comparisons, the former Sheffield job and the previous battery catalogue. The original handover is preserved under [archive/handover/](archive/handover/). All 17 files were hash-verified during migration on 17 November 2026. The historical regression tests read the archived copy.
