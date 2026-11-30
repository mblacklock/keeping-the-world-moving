# Engineering choices review · v0.15

> Status: Sheffield is the active, owner-reviewed prototype. Greater Manchester/London sections are provisional numerical placeholders, not agreed educational tasks. See the [v0.13 drive efficiency comparison](experiments/drive-efficiency-v13.md) and [STATUS.md](STATUS.md), [DECISIONS.md](DECISIONS.md) and [TODO.md](../TODO.md).

Scope: all 81 current specialist-job configurations (27 per city), using v0.14 physics with 80% nominal efficiency for every drive. Sheffield’s rolling 40 kg route includes a sustained 9.5% climb. Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Decisions

- Replace 300/450/600/800 Wh active job batteries with 150/250/400 Wh: fewer redundant options, lower setup burden, clear capacity/reserve/cost consequences.
- Illustrative pack specifications: 150 Wh / 1.6 kg / £145; 250 Wh / 2.3 kg / £205; 400 Wh / 3.3 kg / £305. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 127.5, 212.5 and 340 Wh.
- Sheffield has no imposed delivery deadline or purchase budget. Purchase price, job time and climbing speed are measurements for students to weigh against price and reserve. A facilitator can introduce a client budget or deadline later in discussion. Greater Manchester's 120 min and London's 75 min assumptions remain in the unexposed model pending their separate review.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility balances additional depot travel with carried mass; Large has fewer outings but its greater load can outweigh that benefit uphill. In the flatter jobs, larger capacity saves more job time.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 43.4–55.6 min. There are 26 complete builds out of 27; 6 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 8 / 9 | -7.0 to 41.7 Wh |
| 250 Wh | 9 / 9 | 77.6 to 126.3 Wh |
| 400 Wh | 9 / 9 | 204.5 to 253.3 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 2 | 10.3 km | 47.1 min | 98.9 Wh | 113.6 Wh | 8.4 km/h |
| utility | £2335 | 1 | 9.9 km | 46.4 min | 109.5 Wh | 103.0 Wh | 7.6 km/h |
| large | £2815 | 1 | 9.9 km | 49.4 min | 124.7 Wh | 87.8 Wh | 6.7 km/h |

## Greater Manchester

Illustrative job target: **120 min**. Full-job projected times span 84.4–110.5 min. There are 16 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 0 / 9 | -96.2 to -15.5 Wh |
| 250 Wh | 7 / 9 | -11.8 to 68.8 Wh |
| 400 Wh | 9 / 9 | 114.9 to 195.2 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 32.0 km | 109.9 min | 145.9 Wh | 66.6 Wh | 21.0 km/h |
| utility | £2335 | 2 | 28.0 km | 97.3 min | 176.6 Wh | 35.9 Wh | 21.0 km/h |
| large | £2815 | 1 | 24.0 km | 85.0 min | 221.0 Wh | -8.5 Wh | 21.0 km/h |

## London

Illustrative job target: **75 min**. Full-job projected times span 50.7–60.3 min. There are 27 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 9 / 9 | 45.1 to 74.2 Wh |
| 250 Wh | 9 / 9 | 129.9 to 158.9 Wh |
| 400 Wh | 9 / 9 | 257.1 to 286.1 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 10.0 km | 59.6 min | 56.3 Wh | 156.2 Wh | 20.0 km/h |
| utility | £2335 | 2 | 9.0 km | 55.2 min | 66.3 Wh | 146.2 Wh | 20.0 km/h |
| large | £2815 | 1 | 8.0 km | 51.5 min | 78.4 Wh | 134.1 Wh | 18.3 km/h |

## Interpretation and remaining limits

Sheffield’s 150 Wh pack finishes all but Large / Performance. More capacity buys reserve with a modest mass and purchase-cost penalty. See the tables for the equivalent outcomes on the provisional city jobs.

The default is Compact/Economy/250 Wh so a first run is runnable; it is not scored or presented as a recommended specification. Each specialist job has 27 possible configurations.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Matching raw outputs and paper tables are produced together by node scripts/generate-results.mjs.
