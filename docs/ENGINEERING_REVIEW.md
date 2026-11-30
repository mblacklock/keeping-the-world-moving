# Engineering choices review · v0.13

> Status: Sheffield is the active, owner-reviewed prototype. Greater Manchester/London sections are provisional numerical placeholders, not agreed educational tasks. See the [v0.13 drive efficiency comparison](experiments/drive-efficiency-v13.md) and [STATUS.md](STATUS.md), [DECISIONS.md](DECISIONS.md) and [TODO.md](../TODO.md).

Scope: all 81 current specialist-job configurations (27 per city), compared with the v0.7 catalogue. Compared with v0.12, the only parameter change is 80% nominal efficiency for every drive. Sheffield now has a 250 m access road and three climbs ordered medium (6%), big (9.5%), small (4%). Sheffield has no fixed budget or deadline; purchase price and time are discussion evidence. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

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
| 150 Wh | 0 / 9 | -95.1 to -15.1 Wh |
| 250 Wh | 8 / 9 | -10.7 to 69.1 Wh |
| 400 Wh | 9 / 9 | 116.0 to 193.1 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 12.5 km | 68.6 min | 157.2 Wh | 55.3 Wh | 7.6 km/h |
| utility | £2335 | 2 | 12.0 km | 69.4 min | 174.3 Wh | 38.2 Wh | 6.2 km/h |
| large | £2815 | 1 | 11.5 km | 73.0 min | 201.2 Wh | 11.3 Wh | 5.6 km/h |

## Greater Manchester

Illustrative job target: **120 min**. Full-job projected times span 84.3–110.4 min. There are 15 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 0 / 9 | -147.9 to -21.9 Wh |
| 250 Wh | 6 / 9 | -63.4 to 62.3 Wh |
| 400 Wh | 9 / 9 | 63.5 to 188.6 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 32.0 km | 109.8 min | 150.6 Wh | 61.9 Wh | 21.0 km/h |
| utility | £2335 | 2 | 28.0 km | 97.2 min | 186.3 Wh | 26.2 Wh | 21.0 km/h |
| large | £2815 | 1 | 24.0 km | 84.9 min | 256.7 Wh | -44.2 Wh | 21.0 km/h |

## London

Illustrative job target: **75 min**. Full-job projected times span 50.6–60.2 min. There are 25 complete, within-budget builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 7 / 9 | -19.5 to 66.8 Wh |
| 250 Wh | 9 / 9 | 65.2 to 151.4 Wh |
| 400 Wh | 9 / 9 | 192.2 to 278.3 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 10.0 km | 59.4 min | 61.7 Wh | 150.8 Wh | 20.0 km/h |
| utility | £2335 | 2 | 9.0 km | 55.1 min | 77.0 Wh | 135.5 Wh | 20.0 km/h |
| large | £2815 | 1 | 8.0 km | 51.4 min | 133.5 Wh | 79.0 Wh | 18.3 km/h |

## Interpretation and remaining limits

Sheffield's 150 Wh pack cannot finish any current build. That is a visible failed experiment, not a hidden gate: its charge runs out on the route. The same pack is usable for seven provisional London builds. It completes none of the provisional Greater Manchester builds under v0.13. The 250 Wh pack completes eight of nine Sheffield builds; Large/Performance needs more usable energy, and Large/Balanced has 11.3 Wh left. The 400 Wh pack enables that faster large build and buys substantial reserve for others. Its extra mass and price remain visible. No pack is unnecessary across the entire set of specialist jobs.

The default is Compact/Economy/250 Wh so a first run is runnable; it is not scored or presented as a recommended specification. The interface, branches and experimental flow are unchanged. Configuration count falls from 36 to 27 per city.

Acceptable journey time is a discussion point for Sheffield. Battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every completed bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Matching raw outputs and paper tables are produced together by node scripts/generate-results.mjs.
