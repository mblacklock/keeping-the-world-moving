# Milton Keynes — Route 0 numerical investigation

v0.19 numerical reference for the playable rolling route using v0.14 physics, the v0.16 battery catalogue and route version 1.2-milton-keynes. The route is fictional.

## Reproduce and assumptions

Run `node scripts/investigate-milton-keynes.mjs` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results-v19.csv). Use unrounded values for comparisons. The [previous v0.16 route and results](milton-keynes-route-0-v16.md) retain the original hill. The [v0.14 rolling-route CSV](milton-keynes-route-0-results.csv) preserves the previous battery catalogue. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. The [flat v0.13 reference](milton-keynes-route-0-flat-v13.csv) preserves the results immediately before the hill was added. Earlier flat-route results are documented in the [efficiency comparison](drive-efficiency-v13.md).

- Job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Seven equal legs of 5/7 km, with deliveries after legs 1–6 and an empty final leg back to the depot. The three outbound grades are +0.3%, +2.0% and +0.4%. The route peaks at about 19.3 m at stop 3 and descends at −0.5%, −1.2%, −0.7% and −0.3% to the depot.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (125/200/350 Wh), config, steadyOperatingPoint and travelLeg directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time accounts for the time spent accelerating and cruising, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Acceleration consumes part of each leg. Only the remaining distance is charged at cruise speed. A force-limited ramp hands off within 0.5% of its steady target.

## All 27 configurations

All 27/27 finish in physics v0.14. Total time: 20.09–22.19 min; moving speed: 20.43–23.83 km/h; reported demand: 29.69–52.48 Wh; reported usable reserve: 50.82–89.97%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| Compact | Economy | 125 | 1,710 | Yes | 20.91 | 13.41 | 22.37 | 29.69 | 76.56 | 72.05 |
| Compact | Economy | 200 | 1,755 | Yes | 20.93 | 13.43 | 22.35 | 29.75 | 140.25 | 82.50 |
| Compact | Economy | 350 | 1,850 | Yes | 20.95 | 13.45 | 22.31 | 29.85 | 267.65 | 89.97 |
| Compact | Balanced | 125 | 1,890 | Yes | 20.37 | 12.87 | 23.32 | 32.39 | 73.86 | 69.51 |
| Compact | Balanced | 200 | 1,935 | Yes | 20.37 | 12.87 | 23.30 | 32.49 | 137.51 | 80.89 |
| Compact | Balanced | 350 | 2,030 | Yes | 20.39 | 12.89 | 23.28 | 32.63 | 264.87 | 89.03 |
| Compact | Performance | 125 | 2,140 | Yes | 20.09 | 12.59 | 23.83 | 33.94 | 72.31 | 68.05 |
| Compact | Performance | 200 | 2,185 | Yes | 20.10 | 12.60 | 23.82 | 34.04 | 135.96 | 79.98 |
| Compact | Performance | 350 | 2,280 | Yes | 20.11 | 12.61 | 23.80 | 34.19 | 263.31 | 88.51 |
| Utility | Economy | 125 | 2,080 | Yes | 21.39 | 13.89 | 21.59 | 34.76 | 71.49 | 67.29 |
| Utility | Economy | 200 | 2,125 | Yes | 21.41 | 13.91 | 21.57 | 34.81 | 135.19 | 79.52 |
| Utility | Economy | 350 | 2,220 | Yes | 21.43 | 13.93 | 21.54 | 34.91 | 262.59 | 88.27 |
| Utility | Balanced | 125 | 2,260 | Yes | 20.60 | 13.10 | 22.90 | 39.45 | 66.80 | 62.87 |
| Utility | Balanced | 200 | 2,305 | Yes | 20.61 | 13.11 | 22.88 | 39.53 | 130.47 | 76.75 |
| Utility | Balanced | 350 | 2,400 | Yes | 20.62 | 13.12 | 22.86 | 39.68 | 257.82 | 86.66 |
| Utility | Performance | 125 | 2,510 | Yes | 20.28 | 12.78 | 23.47 | 41.24 | 65.01 | 61.19 |
| Utility | Performance | 200 | 2,555 | Yes | 20.29 | 12.79 | 23.46 | 41.34 | 128.66 | 75.68 |
| Utility | Performance | 350 | 2,650 | Yes | 20.30 | 12.80 | 23.44 | 41.50 | 256.00 | 86.05 |
| Large | Economy | 125 | 2,560 | Yes | 22.15 | 14.65 | 20.48 | 41.80 | 64.45 | 60.66 |
| Large | Economy | 200 | 2,605 | Yes | 22.16 | 14.66 | 20.46 | 41.85 | 128.15 | 75.38 |
| Large | Economy | 350 | 2,700 | Yes | 22.19 | 14.69 | 20.43 | 41.92 | 255.58 | 85.91 |
| Large | Balanced | 125 | 2,740 | Yes | 21.11 | 13.61 | 22.05 | 48.49 | 57.76 | 54.36 |
| Large | Balanced | 200 | 2,785 | Yes | 21.12 | 13.62 | 22.03 | 48.55 | 121.45 | 71.44 |
| Large | Balanced | 350 | 2,880 | Yes | 21.13 | 13.63 | 22.00 | 48.65 | 248.85 | 83.65 |
| Large | Performance | 125 | 2,990 | Yes | 20.58 | 13.08 | 22.93 | 52.26 | 53.99 | 50.82 |
| Large | Performance | 200 | 3,035 | Yes | 20.59 | 13.09 | 22.92 | 52.34 | 117.66 | 69.21 |
| Large | Performance | 350 | 3,130 | Yes | 20.60 | 13.10 | 22.90 | 52.48 | 245.02 | 82.36 |

## Educational suitability and trade-offs

The revised job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/125 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
| Economy | £1710 | 20.913 | 29.695 |
| Balanced | £1890 | 20.366 | 32.392 |
| Performance | £2140 | 20.091 | 33.942 |

Economy → Performance saves 49.30 s for £430 extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, mass, drag and gradient, all drives supply the same mechanical demand at 80% nominal efficiency. The hill can reveal a difference in speed and motor power as well as acceleration. Rider energy is not counted as battery energy or monetised.

Larger packs buy reserve and potential use on a future specialist job, but every 125 Wh configuration already finishes this round. They add mass and purchase price; no recharge or battery swapping is modelled. A large percentage reserve alone does not imply best value. Students can defend different cost/time/energy/reserve priorities, without a prescribed weighted score or an automatic recommended build. This round does **not** demonstrate an operational reason to buy more cargo capacity.

## Dominance, with the objective stated

The following is a diagnostic, not a prescribed student optimisation rule. A build is dominated if another completing build is no more expensive, no slower and uses no more battery energy, with at least one strict improvement (tolerance 1e-9). Reserve/capacity for future jobs are excluded from this comparison. If reserve is valued as an additional objective, a battery upgrade is not dismissed merely because the extra reserve is unnecessary today.

Non-dominated on these three model-output measures (3): Compact/Economy/125, Compact/Balanced/125, Compact/Performance/125.

Each dominated build is listed with one example dominator (not necessarily the only one):

| Dominated build | Example dominator |
|---|---|
| Compact/Economy/200 | Compact/Economy/125 |
| Compact/Economy/350 | Compact/Economy/125 |
| Compact/Balanced/200 | Compact/Balanced/125 |
| Compact/Balanced/350 | Compact/Balanced/125 |
| Compact/Performance/200 | Compact/Performance/125 |
| Compact/Performance/350 | Compact/Performance/125 |
| Utility/Economy/125 | Compact/Economy/125 |
| Utility/Economy/200 | Compact/Economy/125 |
| Utility/Economy/350 | Compact/Economy/125 |
| Utility/Balanced/125 | Compact/Balanced/125 |
| Utility/Balanced/200 | Compact/Balanced/125 |
| Utility/Balanced/350 | Compact/Balanced/125 |
| Utility/Performance/125 | Compact/Performance/125 |
| Utility/Performance/200 | Compact/Performance/125 |
| Utility/Performance/350 | Compact/Performance/125 |
| Large/Economy/125 | Compact/Economy/125 |
| Large/Economy/200 | Compact/Economy/125 |
| Large/Economy/350 | Compact/Economy/125 |
| Large/Balanced/125 | Compact/Economy/125 |
| Large/Balanced/200 | Compact/Economy/125 |
| Large/Balanced/350 | Compact/Economy/125 |
| Large/Performance/125 | Compact/Balanced/125 |
| Large/Performance/200 | Compact/Balanced/125 |
| Large/Performance/350 | Compact/Balanced/125 |

Dominance under today's job should be revisited in the specialist city; it is not evidence that a component is globally useless.

## Representative journey-time calculation

Example: **Compact / Economy / 125 Wh** (chosen for explanation, not a recommended specification).

- Idealised travelling time at a constant 25 km/h: 5 / 25 × 60 = **12.00 min**. This assumes instant acceleration and excludes all service/loading.
- Modelled steady-speed travelling time: **9.405 min**. For this build, the gentle approach cruises at **24.9 km/h and 140 W**. On the climb it cruises at **18.1 km/h and 140 W**. On the descent it cruises at **25.0 km/h and 8 W**. These powers are steady mechanical wheel power.
- The seven acceleration phases take **240.45 s** of travel, producing actual modelled moving time **13.413 min**, averaging **22.367 km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **20.913 min**. The difference from 12 minutes includes variation in cruise speed, acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model checks

- The steady power-balance check flags 0/27 builds.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- All 27 builds complete with spare usable charge. The climb gives students a place to observe the trade-off between speed and power while keeping the opening job achievable.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.14 numerical baseline. Learner validation remains pending.
