# Facilitator materials

Updated 14 December 2026.

The [two-hour presentation](../presentation/index.html) is approved, subject to integrated session rehearsal. Use the [slide-level presenter notes](../presentation/PRESENTER_NOTES.md) for timings and prompts. The detailed facilitator guide still needs setup, expected outcomes, student support and instructions for the paper fallback. The full session still needs an integrated rehearsal. See the [project brief](../../docs/PROJECT_BRIEF.md) and [work list](../../TODO.md).

## Facilitation priorities

- Confirm attendance and city assignments before delivery. Everyone starts in Milton Keynes, then investigates one specialist city individually or with others. Follow the [agreed teaching sequence](../README.md#teaching-sequence).
- In Sheffield, support students in predicting and explaining steady climbing speed from force and power on the sustained 9.5% section with 10 kg aboard. Use the [v0.16 worked inputs](../../docs/MODEL_NOTES.md#current-numerical-evidence). The approved job has no minimum climbing speed, budget or deadline. A later client constraint can prompt discussion.
- In Greater Manchester, compare delivery time, mechanical rolling work and electrical demand. Use the [approved worked comparison](../../docs/experiments/greater-manchester-investigation.md#teaching-calculation). London foregrounds repeated acceleration and kinetic energy in stop-start delivery. The [exploratory worked example](../../docs/experiments/london-investigation.md#teaching-calculation) compares mechanical and electrical energy. The [approved London route](../../docs/experiments/london-investigation.md#revised-distance-study) has 48 stops across Soho and Covent Garden.
- Reveal [**One company, one bike**](../student/shared-fleet.html) after the city investigations. Use one sheet for the whole group. Allow 2 minutes for the brief, 5 to share city findings, 5 to agree a starting bike, 10 to test and compare in **Fleet review**, and 3 to agree and justify a final design that completes all four jobs. Invite each city to contribute evidence. Ask which city gains or gives up the most with each change, and whether the group accepts that compromise. Keep writing brief and let the group choose which builds to test. The city investigations already provide the calculations.
- Invite mentors to share examples from their own studies and projects. Introduce calculations through students’ observations and design choices.

## Milton Keynes mentor reference

Use the [single-page introduction](../student/milton-keynes.html) before the specialist investigations. Allow 3 minutes for the job, 10 to build and explore, 5 for the journey-time comparison and 7 to keep exploring and choose a bike. Help learners get comfortable with the controls and give them freedom to switch components. Written work is limited to the calculation and the bike they choose as a starting point for the next city.

The constant-speed estimate is **12 min**. With the unchanged Milton Keynes job in the v0.20 baseline, full job times across the 27 builds range from **20 min 5 sec to 22 min 11 sec**. Let students suggest what their estimate leaves out before you discuss the difference. Loading and deliveries account for 7 min 30 sec in every build. Acceleration and travelling below the operating ceiling also add time. The [Route 0 numerical reference](../../docs/experiments/milton-keynes-route-0-v19.md) records the service timings and the approved comparison.

## Sheffield mentor reference

The [student activity](../student/sheffield.html) takes about 40 minutes, with near-peer mentor support. Use the [guided discovery timings](../README.md#guided-discovery-in-every-city) flexibly. After free exploration, support students in completing the core calculation. Ask what they noticed, what they want to test and what evidence would change their recommendation. Let students choose their configurations. The calculation inputs describe a reference build.

For 121 kg, the simplified estimate is 112.77 N of hill resistance plus 10.68 N rolling resistance, or 123.45 N. At 10 km/h (about 2.78 m/s), this requires about 343 W. The combined rider and drive powers are 235, 295 and 345 W, giving approximate speeds of 6.85, 8.60 and 10.06 km/h. The simulator predicts 6.78, 8.46 and 9.84 km/h. Ask what air resistance and the torque limit add to the model. With Utility / Performance / 200 Wh, the steady climb is slower at 8.90 km/h, but the single outing brings the job time down to 43 min 40 sec (43.67 min in the numerical reference). Students should gather their own simulator observations.

## Greater Manchester draft check

Allow about 40 minutes for the [student activity](../student/greater-manchester.html). Let students choose their own simulator builds. The required calculation compares only Compact and Large on Economy with the 350 Wh battery. Use the reference numbers below to support discussion after the students have made their own estimates.

| Quantity | Compact | Large |
| --- | ---: | ---: |
| Depot outings | 3 | 1 |
| Journey distance | 36 km | 24 km |
| Representative mass | 124 kg | 180 kg |
| Rolling resistance | 10.95 N | 15.89 N |
| Work against rolling resistance | 394.13 kJ | 381.41 kJ |
| Battery energy used in v0.20 | 132.34 Wh | 179.30 Wh |

The work estimate uses half the starting load per outing. The values match a distance-weighted calculation for these two builds. Large does about 3.2% less rolling work by travelling less far, even though its rolling force is higher. Both jobs finish. The current rolling route draws more electrical energy on Large. Discuss the effects of air resistance, acceleration, time for the rider to contribute, motor efficiency and auxiliary power. The figures here use the [v0.20 city runs](../../docs/all-runs-v20.md). The [earlier investigation](../../docs/experiments/greater-manchester-investigation.md#teaching-calculation) used a flat access road and gives different electrical results.

## London activity check

Allow about 40 minutes for the [student activity](../student/london.html). Let students choose their own simulator tests. The 200 Wh pack, Compact and Large chassis, and the two comparison speeds are inputs to the calculation. Treat the table as a mentor reference for discussing estimates after students have completed their own work.

| Quantity | Compact | Large |
| --- | ---: | ---: |
| Representative total mass | 121 kg | 163 kg |
| Kinetic energy per launch at 15 km/h | 1.05 kJ | 1.41 kJ |
| Kinetic energy per launch at 25 km/h | 2.92 kJ | 3.93 kJ |
| Mechanical energy for 48 launches at 15 km/h | 50.42 kJ | 67.92 kJ |
| Mechanical energy for 48 launches at 25 km/h | 140.05 kJ | 188.66 kJ |

Use unrounded values to calculate the totals. For the same mass, increasing the target speed from 15 to 25 km/h multiplies the kinetic energy by about 2.78. Ask how that finding changes what the students choose to test. The [approved London model](../../docs/experiments/london-investigation.md#revised-distance-study) has a 25 km/h operating ceiling. Actual speeds and launch counts can differ from the simplified comparison. Mechanical energy gained during acceleration is one part of the job. Rider effort, drive losses, resistance and auxiliary consumption affect the battery reading.

## Historical drafts for reference

- [Original specialist facilitator guide](../../docs/archive/handover/reference/specialist_facilitator_guide.md)
- [Original Route 0 facilitator guide](../../docs/archive/handover/reference/route_0_facilitator_guide_v02.md)

These drafts preserve the original routes, figures and teaching sequence. Revise them against the v0.16 baseline and approved session plan before delivery.
