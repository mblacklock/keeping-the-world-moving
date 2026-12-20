# Engineering choices review · v0.21

> Sheffield, Greater Manchester and London are approved and playable. Milton Keynes has a [separate v0.19 reference](experiments/milton-keynes-route-0-v19.md). See [current status](STATUS.md).

Scope: all 81 current specialist-job configurations (27 per city), using v0.14 physics with 80% nominal efficiency for every drive. Sheffield’s rolling 40 kg route includes a sustained 9.5% climb. Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Decisions

- The approved shared catalogue gives the short job ample reserve on the smallest pack and makes Sheffield’s reserve and completion depend on chassis and drive.
- Illustrative pack specifications: 125 Wh / 1.4 kg / £130, 200 Wh / 2.0 kg / £175, and 350 Wh / 3.0 kg / £270. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 106.25, 170 and 297.5 Wh.
- Sheffield has no imposed delivery deadline or purchase budget. Purchase price, job time and climbing speed are measurements for students to weigh against price and reserve. A facilitator can introduce a client budget or deadline later in discussion. Greater Manchester and London also have no imposed budgets or deadlines.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility and Large each save one depot outing. Greater Manchester makes the effect of chassis capacity on distance and journey time explicit. Larger chassis shorten the job. Under the common 25 km/h ceiling, Large/Economy can also use less electricity than Compact/Economy. The shorter route investigation is pending review.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 43.5–55.7 min. There are 21 complete builds out of 27; 6 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 3 / 9 | -29.6 to 19.2 Wh |
| 200 Wh | 9 / 9 | 33.8 to 82.7 Wh |
| 350 Wh | 9 / 9 | 160.6 to 209.6 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 2 | 10.3 km | 47.0 min | 100.5 Wh | 69.5 Wh | 8.5 km/h |
| utility | £2305 | 1 | 9.9 km | 46.5 min | 110.0 Wh | 60.0 Wh | 7.7 km/h |
| large | £2785 | 1 | 9.9 km | 49.5 min | 125.9 Wh | 44.1 Wh | 6.7 km/h |

## Greater Manchester

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 78.4–111.5 min. There are 9 complete builds out of 27; 8 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 0 / 9 | -164.4 to -99.2 Wh |
| 200 Wh | 0 / 9 | -101.1 to -35.6 Wh |
| 350 Wh | 9 / 9 | 25.7 to 91.6 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 3 | 36.0 km | 110.6 min | 220.9 Wh | -50.9 Wh | 25.0 km/h |
| utility | £2305 | 2 | 30.0 km | 94.6 min | 242.1 Wh | -72.1 Wh | 25.0 km/h |
| large | £2785 | 1 | 24.0 km | 80.7 min | 251.6 Wh | -81.6 Wh | 22.5 km/h |

## London

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 64.0–70.2 min. There are 19 complete builds out of 27; 6 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 1 / 9 | -59.1 to 7.3 Wh |
| 200 Wh | 9 / 9 | 4.3 to 70.7 Wh |
| 350 Wh | 9 / 9 | 131.3 to 197.7 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 2 | 12.4 km | 66.5 min | 107.1 Wh | 62.9 Wh | 25.0 km/h |
| utility | £2305 | 1 | 12.2 km | 65.1 min | 130.4 Wh | 39.6 Wh | 25.0 km/h |
| large | £2785 | 1 | 12.2 km | 66.7 min | 151.7 Wh | 18.3 Wh | 23.7 km/h |

## Interpretation and remaining limits

Sheffield’s 125 Wh pack finishes Compact / Economy, Compact / Balanced and Utility / Economy. Every Sheffield build finishes with 200 or 350 Wh. More capacity buys reserve with a modest mass and purchase-cost penalty. Under the approved 25 km/h ceiling and current 3 km access, every Manchester chassis and drive requires 350 Wh. See the [access-length investigation](experiments/manchester-access-25kmh-investigation.md) for proposed geometry and mechanical-energy calculations awaiting review.

London’s 48-stop job gives 19 finishers. Compact / Economy is the only finisher on 125 Wh. Every chassis and drive finishes on 200 or 350 Wh. [London investigation](experiments/london-investigation.md#revised-distance-study).

The default is Compact/Economy/200 Wh so a first run is runnable; it is not scored or presented as a recommended specification. Each specialist job has 27 possible configurations.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Regenerate fixtures with node scripts/generate-results.mjs --fixtures-only while learning materials await review.
