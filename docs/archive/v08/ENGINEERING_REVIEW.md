# Engineering choices review · v0.8

Scope: all 81 current specialist-job configurations (27 per city), compared with the v0.7 catalogue. Branch geometry, district loads/order, chassis, drives, rider power, speed policy and service timings are unchanged. Only active battery options and job time targets changed. The original battery catalogue and historical numerical scenarios remain separate and unchanged.

## Decisions

- Replace 300/450/600/800 Wh active job batteries with 150/250/400 Wh: fewer redundant options, lower setup burden, clear capacity/reserve/cost consequences.
- Illustrative pack specifications: 150 Wh / 1.6 kg / £145; 250 Wh / 2.3 kg / £205; 400 Wh / 3.3 kg / £305. These broadly follow the former mass/cost scale, not product specifications or quotations. Usable capacity remains 85%: 127.5, 212.5 and 340 Wh.
- Sheffield target: 90 min (a 1.5-hour company window); Melbourne: 120 min; London: 75 min. These are rounded scenario commitments, not fitted pass/fail boundaries or observed operator requirements. All otherwise complete builds fit their city's window; the evidence is their headroom, not an artificially prescribed winner.
- Keep chassis and drive choices. In Sheffield, lighter Compact saves cost/energy and climbs faster; Utility balances additional depot travel with carried mass; Large has fewer outings but its greater load can outweigh that benefit uphill. In the flatter jobs, larger capacity saves more job time.
- Stronger drives buy climbing speed and time at a higher purchase price. Sheffield's stronger drive can increase full-job electrical energy because less journey time is supplied by the rider. No drive is given a hidden bonus.
- Reserve remains a reported quantity; there is no arbitrary extra reserve pass threshold, degradation penalty, random traffic or forced recommended build.

## Sheffield

Illustrative job target: **90 min**. Full-job projected times span 71.0–86.1 min. There are 17 complete, within-budget/window builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 0 / 9 | -89.9 to -31.2 Wh |
| 250 Wh | 8 / 9 | -5.4 to 52.8 Wh |
| 400 Wh | 9 / 9 | 121.2 to 177.4 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 17.0 km | 79.7 min | 161.6 Wh | 50.9 Wh | 7.5 km/h |
| utility | £2335 | 2 | 15.0 km | 75.3 min | 174.5 Wh | 38.0 Wh | 6.9 km/h |
| large | £2815 | 1 | 13.0 km | 76.1 min | 208.4 Wh | 4.1 Wh | 4.9 km/h |

## Melbourne

Illustrative job target: **120 min**. Full-job projected times span 84.3–110.4 min. There are 22 complete, within-budget/window builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

| Battery | Builds completing the job | Full-job reserve range |
|---|---:|---:|
| 150 Wh | 5 / 9 | -162.0 to 25.8 Wh |
| 250 Wh | 8 / 9 | -77.4 to 110.1 Wh |
| 400 Wh | 9 / 9 | 49.5 to 236.7 Wh |

Negative reserve means projected demand exceeds usable charge; the observed animation stops earlier.

Like-for-like examples: Balanced drive, 250 Wh battery.

| Chassis | Price | Outings | Distance | Job time | Energy | Reserve | Slowest cruise |
|---|---:|---:|---:|---:|---:|---:|---:|
| compact | £1965 | 3 | 32.0 km | 109.8 min | 106.2 Wh | 106.3 Wh | 21.0 km/h |
| utility | £2335 | 2 | 28.0 km | 97.2 min | 125.0 Wh | 87.5 Wh | 21.0 km/h |
| large | £2815 | 1 | 24.0 km | 84.9 min | 181.0 Wh | 31.5 Wh | 21.0 km/h |

## London

Illustrative job target: **75 min**. Full-job projected times span 50.6–60.2 min. There are 25 complete, within-budget/window builds out of 27; 9 are not dominated on purchase cost, time, energy and total distance considered together. This is an internal audit, not an automatic build recommendation.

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

Sheffield's 150 Wh pack cannot finish any current build. That is a visible failed experiment, not a hidden gate: its charge runs out on the route. The same pack is usable for some Melbourne/London builds. The 250 Wh pack completes eight of nine Sheffield builds; Large/Hill-focused needs more usable energy, and Large/Balanced has only about 4 Wh left. The 400 Wh pack enables that faster large build and buys substantial reserve for others. Its extra mass and price remain visible. No pack is unnecessary across the entire set of specialist jobs.

The default is Compact/Economy/250 Wh so a first run is runnable; it is not scored or presented as a recommended specification. The interface, branches and experimental flow are unchanged. Configuration count falls from 36 to 27 per city.

Time targets are assumptions for discussion. Headroom does not measure reliability, and battery reserve does not guarantee completion in real traffic, weather or degraded-battery conditions; those are not simulated. We have not tuned the targets to make slower or cheaper designs fail.

A company-wide financial optimum is still undefined: the current model reports purchase price, job time, energy, distance and reserve, but does not assign operating costs or standardization savings. The later fleet discussion should weigh those priorities explicitly, rather than treating every within-target bike as equally good or selecting the cheapest by default.

Regenerate with node scripts/review-designs.mjs. Matching raw outputs and paper tables are produced together by node scripts/generate-results.mjs.
