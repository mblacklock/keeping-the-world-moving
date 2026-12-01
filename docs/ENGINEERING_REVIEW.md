# Engineering choices review · v0.19

> Sheffield and Greater Manchester are approved and playable. The London figures are provisional and unavailable in the student interface. Milton Keynes has a [separate v0.19 reference](experiments/milton-keynes-route-0-v19.md). See [current status](STATUS.md).

Scope: all 81 current specialist-job configurations (27 per city), using v0.14 physics with 80% nominal efficiency for every drive. Sheffield’s rolling 40 kg route includes a sustained 9.5% climb. Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Decisions

- The approved shared catalogue gives the short job ample reserve on the smallest pack and makes Sheffield’s reserve and completion depend on chassis and drive.
- Illustrative pack specifications: 125 Wh / 1.4 kg / £130, 200 Wh / 2.0 kg / £175, and 350 Wh / 3.0 kg / £270. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 106.25, 170 and 297.5 Wh.
- Sheffield has no imposed delivery deadline or purchase budget. Purchase price, job time and climbing speed are measurements for students to weigh against price and reserve. A facilitator can introduce a client budget or deadline later in discussion. Greater Manchester also has no imposed budget or deadline. London's 75-minute target remains provisional.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility and Large each save one depot outing. Greater Manchester makes the effect of chassis capacity on distance and journey time explicit. With matched components, the larger chassis shorten the job and draw more electricity.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 43.6–55.8 min. There are 22 complete builds out of 27; 6 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 4 / 9 | -28.5 to 20.9 Wh |
| 200 Wh | 9 / 9 | 34.9 to 84.3 Wh |
| 350 Wh | 9 / 9 | 161.8 to 211.2 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 2 | 10.3 km | 47.3 min | 97.9 Wh | 72.1 Wh | 8.5 km/h |
| utility | £2305 | 1 | 9.9 km | 46.6 min | 109.0 Wh | 61.0 Wh | 7.7 km/h |
| large | £2785 | 1 | 9.9 km | 49.6 min | 125.0 Wh | 45.0 Wh | 6.7 km/h |

## Greater Manchester

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 87.6–124.6 min. There are 15 complete builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 125 Wh | 0 / 9 | -81.8 to -24.2 Wh |
| 200 Wh | 6 / 9 | -18.5 to 38.8 Wh |
| 350 Wh | 9 / 9 | 108.1 to 165.2 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 200 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1935 | 3 | 36.0 km | 124.2 min | 132.4 Wh | 37.6 Wh | 21.0 km/h |
| utility | £2305 | 2 | 30.0 km | 106.0 min | 157.1 Wh | 12.9 Wh | 21.0 km/h |
| large | £2785 | 1 | 24.0 km | 88.0 min | 187.1 Wh | -17.1 Wh | 21.0 km/h |

## London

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

Sheffield’s 125 Wh pack finishes all Compact builds and Utility / Economy. Every Sheffield build finishes with 200 or 350 Wh. More capacity buys reserve with a modest mass and purchase-cost penalty. In Greater Manchester, Compact and Utility finish with 200 or 350 Wh. Large needs 350 Wh. Explore the [mechanical work calculation](experiments/greater-manchester-investigation.md#teaching-calculation) alongside the battery figures.

The default is Compact/Economy/200 Wh so a first run is runnable; it is not scored or presented as a recommended specification. Each specialist job has 27 possible configurations.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Matching raw outputs and paper tables are produced together by node scripts/generate-results.mjs.
