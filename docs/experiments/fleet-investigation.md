# One company, one bike — fleet investigation

**Exploratory findings · v0.20 approved jobs · 2 December 2026**

One bike specification completes the fleet challenge if it returns to the depot in all four cities. The model starts each city job fully charged and carries charge across depot reloads within that job. Price is per bike. The comparison uses one modelled job in each city, with separate time and energy measures. It assumes no job frequencies, aggregate score or reserve threshold.

[Full results for all 27 specifications and 108 city runs](fleet-results.md). Regenerate with `node scripts/investigate-fleet.mjs`. The script checks each run against the preserved numerical references.

## Feasibility and non-dominated designs

**15 of 27 builds finish all four jobs.** Greater Manchester is the binding job for every specification that finishes: it leaves the least usable reserve. In this catalogue, fleet feasibility matches the set of builds that finish Manchester.

| Nominal battery | Compact | Utility | Large | Fleet finishers |
| --- | --- | --- | --- | ---: |
| 125 Wh | None | None | None | 0/9 |
| 200 Wh | All three drives | All three drives | None | 6/9 |
| 350 Wh | All three drives | All three drives | All three drives | 9/9 |

At least 200 Wh is essential among the available options. Large requires 350 Wh. No chassis or drive is essential.

**Nine builds are non-dominated** on purchase price plus each city's individual job time and electricity consumption. They are Compact and Utility with 200 Wh, and Large with 350 Wh, in all three drive options. Each 350 Wh Compact or Utility is dominated by the same chassis and drive on 200 Wh when comparing those measures. The extra pack mass slightly increases time and demand. Large brings the Manchester work down to one outing, but its greater mass and road load raise electrical demand. Cutting travel distance and saving battery energy are distinct outcomes.

### What local specialists give up

The [local frontiers and per-build gap table](fleet-results.md#non-dominated-results) compare only finishers. The fastest and lowest-energy benchmarks can come from different builds.

| City | Local non-dominated builds that also finish the fleet challenge | Practical compromise |
| --- | --- | --- |
| Milton Keynes | 0 of 3 | The local front is all Compact on 125 Wh. Matching each local drive with the 200 Wh pack costs £45 more, adds 0.35–0.77 s and uses 0.05–0.10 Wh more. |
| Sheffield | 1 of 4 | Utility / Performance / 200 Wh retains the fastest local job at 43 min 40 sec. Compact / Economy / 200 Wh takes 8 min 7 sec longer but uses 32.18 Wh less. Three cheap 125 Wh Compact options drop out of the fleet. |
| Greater Manchester | 9 of 9 | Every local non-dominated option remains available. Compact / Economy / 200 Wh uses the least energy. Large / Performance / 350 Wh saves 36 min 54 sec and two outings compared with that Compact, while using 58.19 Wh more. |
| London | 4 of 5 | Compact / Economy / 125 Wh is the one excluded local option. Its 200 Wh counterpart costs £45 more and adds 2.3 s and 0.29 Wh. Utility / Performance / 200 Wh still gives the fastest local job at 64 min, using 36.59 Wh more than Compact / Economy / 200 Wh. |

## Defensible fleet recommendations

| Priority | Example | Evidence and compromise |
| --- | --- | --- |
| Keep purchase price and electrical demand low | **F02 · Compact / Economy / 200 Wh · £1,755** | Cheapest fleet finisher and lowest demand in all four cities among fleet finishers. Manchester takes 3 outings, 36 km and 124 min 32 sec. Minimum reserve is 38.83 Wh. |
| Improve climbing and stop-start times at moderate cost | **F05 · Compact / Balanced / 200 Wh · £1,935** | For £180 over F02, saves about 4 min 29 sec in Sheffield and 1 min 39 sec in London. Manchester still takes three outings and minimum reserve drops to 37.55 Wh. |
| Give Sheffield and London priority while cutting a Manchester outing | **F17 · Utility / Performance / 200 Wh · £2,555** | Fastest local finisher in Sheffield and London. Manchester takes two outings and 30 km in 105 min 44 sec. Its 12.00 Wh minimum reserve leaves comparatively little headroom. |
| Prioritise Manchester turnaround | **F24 · Large / Balanced / 350 Wh · £2,880** | One Manchester outing and 24 km in 87 min 58 sec, about 20 s behind the fastest option for £250 less. It takes about 6 min longer than F17 in Sheffield and 2 min 43 sec longer in London. |
| Buy extra headroom while keeping the purchase price low | **F03 · Compact / Economy / 350 Wh · £1,850** | For £95 over F02, minimum reserve rises from 38.83 to 165.16 Wh, the highest in the study. Jobs are slightly slower and use slightly more energy. Manchester still requires three outings. |

Adding **minimum usable reserve** to the objectives makes all 15 fleet finishers non-dominated. The six Compact and Utility upgrades buy a separate benefit. For instance, F18 is the 350 Wh version of F17. For an additional £95 it raises minimum reserve from 12.00 to 138.50 Wh, adds about 7 s to Sheffield and 2 s to London, and uses slightly more energy in each city. Reserve is modelled headroom for a specified job. Longer tasks, changes in rider effort and ageing batteries are reasons to discuss headroom, although the study does not quantify those effects or prescribe a safety margin.

## Facilitator review screen

Use the existing chassis, drive and battery names as three selectors with the purchase price per bike nearby. Show an **all four jobs complete** indicator and the lowest usable reserve in Wh with its city. Use four city rows in the established order:

| Measurement | Complete job | Incomplete job |
| --- | --- | --- |
| Outcome | **Job complete** | **Battery exhausted**, with cargo delivered out of the job total. Full cargo delivery can still end short of the depot. |
| Time | Whole job time in minutes and seconds | **Time before stop** in the same format |
| Battery | Energy used and remaining usable reserve in Wh | Energy used, 0 Wh remaining and a separately labelled **projected shortfall** |
| Outings and distance | Actual outings and distance | Outings started out of those planned, and distance travelled out of planned distance |

Use the existing simulator's outcome labels. Keep a short, clearly labelled projected full-job demand as secondary detail for incomplete jobs. For example, F20 delivers all 72 kg in Manchester but stops at 22.59 of 24.00 km. It uses the full 170 Wh of usable energy and the remaining job calls for another 8.71 Wh. Showing **85 min 36 sec** as time before stop avoids mistaking it for a faster completed job.

A useful discussion prompt is to ask each pair what it gains and what it gives up under the proposed common specification. Milton Keynes provides a check on how much the wider network adds to the requirements. The three specialist jobs show why the preferred fleet build depends on how the company values price, turnaround, electrical demand and operating reserve.
