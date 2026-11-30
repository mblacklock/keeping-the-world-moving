# Milton Keynes — Route 0 numerical investigation

Numerical reference for the revised playable route using v0.14 physics, the v0.16 battery catalogue and route version 1.1-milton-keynes. The route is fictional.

## Reproduce and assumptions

Run `node scripts/investigate-milton-keynes.mjs` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results-v16.csv). Use unrounded values for comparisons. The [v0.14 rolling-route CSV](milton-keynes-route-0-results.csv) preserves the previous battery catalogue. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. The [flat v0.13 reference](milton-keynes-route-0-flat-v13.csv) preserves the results immediately before the hill was added. Earlier flat-route results are documented in the [efficiency comparison](drive-efficiency-v13.md).

- Job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Seven equal legs of 5/7 km, with deliveries after legs 1–6 and an empty final leg back to the depot. Leg 3 rises at 2% and leg 4 descends at −2%. The other five legs are flat. The route peaks about 14.3 m above the depot at stop 3 and returns to its starting elevation at stop 4.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (125/200/350 Wh), config, steadyOperatingPoint and travelLeg directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time accounts for the time spent accelerating and cruising, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Acceleration consumes part of each leg. Only the remaining distance is charged at cruise speed. A force-limited ramp hands off within 0.5% of its steady target.

## All 27 configurations

All 27/27 finish in physics v0.14. Total time: 20.07–22.26 min; moving speed: 20.33–23.88 km/h; reported demand: 31.47–52.76 Wh; reported usable reserve: 50.60–89.34%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| Compact | Economy | 125 | 1,710 | Yes | 20.83 | 13.33 | 22.50 | 31.47 | 74.78 | 70.38 |
| Compact | Economy | 200 | 1,755 | Yes | 20.84 | 13.34 | 22.48 | 31.56 | 138.44 | 81.44 |
| Compact | Economy | 350 | 1,850 | Yes | 20.86 | 13.36 | 22.45 | 31.72 | 265.78 | 89.34 |
| Compact | Balanced | 125 | 1,890 | Yes | 20.33 | 12.83 | 23.38 | 33.93 | 72.32 | 68.07 |
| Compact | Balanced | 200 | 1,935 | Yes | 20.34 | 12.84 | 23.36 | 34.02 | 135.98 | 79.99 |
| Compact | Balanced | 350 | 2,030 | Yes | 20.35 | 12.85 | 23.34 | 34.20 | 263.30 | 88.51 |
| Compact | Performance | 125 | 2,140 | Yes | 20.07 | 12.57 | 23.88 | 35.48 | 70.77 | 66.61 |
| Compact | Performance | 200 | 2,185 | Yes | 20.07 | 12.57 | 23.86 | 35.58 | 134.42 | 79.07 |
| Compact | Performance | 350 | 2,280 | Yes | 20.08 | 12.58 | 23.85 | 35.76 | 261.74 | 87.98 |
| Utility | Economy | 125 | 2,080 | Yes | 21.21 | 13.71 | 21.88 | 37.03 | 69.22 | 65.15 |
| Utility | Economy | 200 | 2,125 | Yes | 21.22 | 13.72 | 21.86 | 37.10 | 132.90 | 78.18 |
| Utility | Economy | 350 | 2,220 | Yes | 21.24 | 13.74 | 21.83 | 37.22 | 260.28 | 87.49 |
| Utility | Balanced | 125 | 2,260 | Yes | 20.57 | 13.07 | 22.96 | 40.49 | 65.76 | 61.89 |
| Utility | Balanced | 200 | 2,305 | Yes | 20.57 | 13.07 | 22.95 | 40.59 | 129.41 | 76.12 |
| Utility | Balanced | 350 | 2,400 | Yes | 20.59 | 13.09 | 22.93 | 40.76 | 256.74 | 86.30 |
| Utility | Performance | 125 | 2,510 | Yes | 20.26 | 12.76 | 23.52 | 42.27 | 63.98 | 60.22 |
| Utility | Performance | 200 | 2,555 | Yes | 20.26 | 12.76 | 23.50 | 42.38 | 127.62 | 75.07 |
| Utility | Performance | 350 | 2,650 | Yes | 20.27 | 12.77 | 23.49 | 42.56 | 254.94 | 85.70 |
| Large | Economy | 125 | 2,560 | Yes | 22.22 | 14.72 | 20.39 | 40.50 | 65.75 | 61.89 |
| Large | Economy | 200 | 2,605 | Yes | 22.23 | 14.73 | 20.37 | 40.55 | 129.45 | 76.15 |
| Large | Economy | 350 | 2,700 | Yes | 22.26 | 14.76 | 20.33 | 40.62 | 256.88 | 86.35 |
| Large | Balanced | 125 | 2,740 | Yes | 20.95 | 13.45 | 22.31 | 50.08 | 56.17 | 52.86 |
| Large | Balanced | 200 | 2,785 | Yes | 20.96 | 13.46 | 22.29 | 50.17 | 119.83 | 70.49 |
| Large | Balanced | 350 | 2,880 | Yes | 20.97 | 13.47 | 22.27 | 50.31 | 247.19 | 83.09 |
| Large | Performance | 125 | 2,990 | Yes | 20.55 | 13.05 | 22.99 | 52.49 | 53.76 | 50.60 |
| Large | Performance | 200 | 3,035 | Yes | 20.56 | 13.06 | 22.98 | 52.59 | 117.41 | 69.07 |
| Large | Performance | 350 | 3,130 | Yes | 20.57 | 13.07 | 22.96 | 52.76 | 244.74 | 82.27 |

## Educational suitability and trade-offs

The revised job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/125 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
| Economy | £1710 | 20.833 | 31.467 |
| Balanced | £1890 | 20.334 | 33.926 |
| Performance | £2140 | 20.065 | 35.480 |

Economy → Performance saves 46.10 s for £430 extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, mass, drag and gradient, all drives supply the same mechanical demand at 80% nominal efficiency. The hill can reveal a difference in speed and motor power as well as acceleration. Rider energy is not counted as battery energy or monetised.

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
- Modelled steady-speed travelling time: **10.058 min**. For this build, the flat approach cruises at **25.0 km/h and 112 W**. On the climb it cruises at **18.4 km/h and 140 W**. On the descent it cruises at **25.0 km/h and 0 W**. These powers are steady mechanical wheel power.
- The seven acceleration phases take **196.50 s** of travel, producing actual modelled moving time **13.333 min**, averaging **22.500 km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **20.833 min**. The difference from 12 minutes includes variation in cruise speed, acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model checks

- The steady power-balance check flags 0/27 builds.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- All 27 builds complete with spare usable charge. The climb gives students a place to observe the trade-off between speed and power while keeping the opening job achievable.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.14 numerical baseline. Learner validation remains pending.
