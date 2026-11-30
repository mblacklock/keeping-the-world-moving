# Engineering choices review · v0.12

> Status: Sheffield is the active, owner-reviewed prototype. Greater Manchester/London sections are provisional numerical placeholders, not agreed educational tasks. See the [v0.12 cutoff comparison](experiments/assist-cutoff-v12.md) and [STATUS.md](STATUS.md), [DECISIONS.md](DECISIONS.md) and [TODO.md](../TODO.md).

Scope: all 81 current specialist-job configurations (27 per city), compared with the v0.7 catalogue. District loads/order, chassis, drives, rider power, speed policy and service timings are unchanged. Sheffield now has a 250 m access road and three climbs ordered medium (6%), big (9.5%), small (4%). Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Decisions

- Replace 300/450/600/800 Wh active job batteries with 150/250/400 Wh: fewer redundant options, lower setup burden, clear capacity/reserve/cost consequences.
- Illustrative pack specifications: 150 Wh / 1.6 kg / £145; 250 Wh / 2.3 kg / £205; 400 Wh / 3.3 kg / £305. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 127.5, 212.5 and 340 Wh.
- Sheffield has no imposed delivery deadline or purchase budget. Purchase price, job time and climbing speed are measurements for students to weigh against price and reserve. A facilitator can introduce a client budget or deadline later in discussion. Greater Manchester's 120 min and London's 75 min assumptions remain in the unexposed model pending their separate review.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility balances additional depot travel with carried mass; Large has fewer outings but its greater load can outweigh that benefit uphill. In the flatter jobs, larger capacity saves more job time.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Journey time is an observed result for discussion; no imposed deadline. Full-job projected times span 64.7–82.9 min. There are 17 complete builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 0 / 9 | -89.8 to -22.2 Wh |
| 250 Wh | 8 / 9 | -5.4 to 61.9 Wh |
| 400 Wh | 9 / 9 | 121.3 to 185.8 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 12.5 km | 68.6 min | 159.1 Wh | 53.4 Wh | 7.6 km/h |
| utility | £2335 | 2 | 12.0 km | 69.4 min | 176.5 Wh | 36.0 Wh | 6.2 km/h |
| large | £2815 | 1 | 11.5 km | 73.0 min | 203.7 Wh | 8.8 Wh | 5.6 km/h |

## Greater Manchester

Illustrative job target: **120 min**. Full-job projected times span 84.3–110.4 min. There are 14 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 0 / 9 | -162.0 to -18.5 Wh |
| 250 Wh | 5 / 9 | -77.4 to 65.7 Wh |
| 400 Wh | 9 / 9 | 49.5 to 192.0 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 32.0 km | 109.8 min | 152.3 Wh | 60.2 Wh | 21.0 km/h |
| utility | £2335 | 2 | 28.0 km | 97.2 min | 188.5 Wh | 24.0 Wh | 21.0 km/h |
| large | £2815 | 1 | 24.0 km | 84.9 min | 259.9 Wh | -47.4 Wh | 21.0 km/h |

## London

Illustrative job target: **75 min**. Full-job projected times span 50.6–60.2 min. There are 25 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 7 / 9 | -16.0 to 68.1 Wh |
| 250 Wh | 9 / 9 | 68.7 to 152.7 Wh |
| 400 Wh | 9 / 9 | 195.7 to 279.7 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 10.0 km | 59.4 min | 62.4 Wh | 150.1 Wh | 20.0 km/h |
| utility | £2335 | 2 | 9.0 km | 55.1 min | 77.9 Wh | 134.6 Wh | 20.0 km/h |
| large | £2815 | 1 | 8.0 km | 51.4 min | 135.1 Wh | 77.4 Wh | 18.3 km/h |

## Interpretation and remaining limits

Sheffield's 150 Wh pack cannot finish any current build. That is a visible failed experiment, not a hidden gate: its charge runs out on the route. The same pack is usable for seven provisional London builds. It completes none of the provisional Greater Manchester builds under v0.12. The 250 Wh pack completes eight of nine Sheffield builds; Large/Performance needs more usable energy, and Large/Balanced has only 8.8 Wh left. The 400 Wh pack enables that faster large build and buys substantial reserve for others. Its extra mass and price remain visible. No pack is unnecessary across the entire set of specialist jobs.

The default is Compact/Economy/250 Wh so a first run is runnable; it is not scored or presented as a recommended specification. The interface, branches and experimental flow are unchanged. Configuration count falls from 36 to 27 per city.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Matching raw outputs and paper tables are produced together by node scripts/generate-results.mjs.
