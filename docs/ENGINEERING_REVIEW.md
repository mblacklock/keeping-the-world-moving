# Engineering choices review · v0.16

> Reviewed 30 November 2026. Sheffield is approved and implemented. Milton Keynes has a [separate v0.16 reference](experiments/milton-keynes-route-0-v16.md). Greater Manchester (chassis capacity) and London (battery selection) have agreed educational focuses. Their figures below are provisional and both cities are unavailable in the student interface. See [current status](STATUS.md).

Scope: all 81 current specialist-job configurations (27 per city), using v0.14 physics with 80% nominal efficiency for every drive. Sheffield’s rolling 40 kg route includes a sustained 9.5% climb. Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Reading the results

- The approved shared catalogue gives the short job ample reserve on the smallest pack and makes Sheffield’s reserve and completion depend on chassis and drive.
- Illustrative pack specifications: 125 Wh / 1.4 kg / £130, 200 Wh / 2.0 kg / £175, and 350 Wh / 3.0 kg / £270. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 106.25, 170 and 297.5 Wh.
- Sheffield has no imposed delivery deadline or purchase budget. Purchase price, job time and climbing speed are measurements for students to weigh against price and reserve. A facilitator can introduce a client budget or deadline later in discussion. Greater Manchester's 120 min and London's 75 min assumptions remain in the unexposed model pending their separate review.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility and Large each save one depot outing. Their higher mass reduces steady climbing speed. In the provisional flatter jobs, larger capacity saves job time.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 43.3–55.6 min. There are 22 complete builds out of 27; 6 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 4 / 9 | -28.1 to 20.6 Wh |
| 200 Wh | 9 / 9 | 35.3 to 84.0 Wh |
| 350 Wh | 9 / 9 | 162.1 to 210.9 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 2 | 10.3 km | 47.0 min | 98.7 Wh | 71.3 Wh | 8.5 km/h |
| utility | £2305 | 1 | 9.9 km | 46.4 min | 109.3 Wh | 60.7 Wh | 7.7 km/h |
| large | £2785 | 1 | 9.9 km | 49.4 min | 124.5 Wh | 45.5 Wh | 6.7 km/h |

## Greater Manchester — provisional

Illustrative job target: **120 min**. Full-job projected times span 84.4–110.5 min. There are 12 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 0 / 9 | -117.3 to -36.5 Wh |
| 200 Wh | 3 / 9 | -54.0 to 26.6 Wh |
| 350 Wh | 9 / 9 | 72.7 to 153.0 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 3 | 32.0 km | 109.9 min | 145.6 Wh | 24.4 Wh | 21.0 km/h |
| utility | £2305 | 2 | 28.0 km | 97.3 min | 176.3 Wh | -6.3 Wh | 21.0 km/h |
| large | £2785 | 1 | 24.0 km | 85.0 min | 220.8 Wh | -50.8 Wh | 21.0 km/h |

## London — provisional

Illustrative job target: **75 min**. Full-job projected times span 50.7–60.3 min. There are 27 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 9 / 9 | 23.9 to 53.0 Wh |
| 200 Wh | 9 / 9 | 87.5 to 116.5 Wh |
| 350 Wh | 9 / 9 | 214.7 to 243.6 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 3 | 10.0 km | 59.5 min | 56.2 Wh | 113.8 Wh | 20.0 km/h |
| utility | £2305 | 2 | 9.0 km | 55.2 min | 66.2 Wh | 103.8 Wh | 20.0 km/h |
| large | £2785 | 1 | 8.0 km | 51.5 min | 78.3 Wh | 91.7 Wh | 18.3 km/h |

## Interpretation and remaining limits

Sheffield’s 125 Wh pack finishes all Compact builds and Utility / Economy. Every Sheffield build finishes with 200 or 350 Wh. More capacity buys reserve with a modest mass and purchase-cost penalty. See the tables for the equivalent outcomes on the provisional city jobs.

The default is Compact/Economy/200 Wh so a first run is runnable; it is not scored or presented as a recommended specification. Each specialist job has 27 possible configurations.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

The numerical tables come from `node scripts/review-designs.mjs`. Matching specialist-job fixtures and printable results are produced by `node scripts/generate-results.mjs`.
