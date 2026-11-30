# Milton Keynes — Route 0 numerical investigation

Numerical reference for the revised playable route using v0.14 physics and route version 1.1-milton-keynes. The route is fictional.

## Reproduce and assumptions

Run `node scripts/investigate-milton-keynes.mjs` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results.csv). Use unrounded values for comparisons. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. The [flat v0.13 reference](milton-keynes-route-0-flat-v13.csv) preserves the results immediately before the hill was added. Earlier flat-route results are documented in the [efficiency comparison](drive-efficiency-v13.md).

- Job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Seven equal legs of 5/7 km, with deliveries after legs 1–6 and an empty final leg back to the depot. Leg 3 rises at 2% and leg 4 descends at −2%. The other five legs are flat. The route peaks about 14.3 m above the depot at stop 3 and returns to its starting elevation at stop 4.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (150/250/400 Wh), config, steadyOperatingPoint and accelerate directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time accounts for the time spent accelerating and cruising, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Acceleration consumes part of each leg. Only the remaining distance is charged at cruise speed. A force-limited ramp hands off within 0.5% of its steady target.

## All 27 configurations

All 27/27 finish in physics v0.14. Total time: 20.07–22.26 min; moving speed: 20.32–23.87 km/h; reported demand: 31.50–52.81 Wh; reported usable reserve: 58.81–90.66%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| Compact | Economy | 150 | 1,725 | Yes | 20.84 | 13.34 | 22.49 | 31.50 | 96.00 | 75.30 |
| Compact | Economy | 250 | 1,785 | Yes | 20.85 | 13.35 | 22.47 | 31.60 | 180.90 | 85.13 |
| Compact | Economy | 400 | 1,885 | Yes | 20.87 | 13.37 | 22.45 | 31.76 | 308.24 | 90.66 |
| Compact | Balanced | 150 | 1,905 | Yes | 20.34 | 12.84 | 23.37 | 33.95 | 93.55 | 73.37 |
| Compact | Balanced | 250 | 1,965 | Yes | 20.34 | 12.84 | 23.36 | 34.07 | 178.43 | 83.96 |
| Compact | Balanced | 400 | 2,065 | Yes | 20.36 | 12.86 | 23.33 | 34.24 | 305.76 | 89.93 |
| Compact | Performance | 150 | 2,155 | Yes | 20.07 | 12.57 | 23.87 | 35.51 | 91.99 | 72.15 |
| Compact | Performance | 250 | 2,215 | Yes | 20.07 | 12.57 | 23.86 | 35.64 | 176.86 | 83.23 |
| Compact | Performance | 400 | 2,315 | Yes | 20.08 | 12.58 | 23.84 | 35.81 | 304.19 | 89.47 |
| Utility | Economy | 150 | 2,095 | Yes | 21.21 | 13.71 | 21.88 | 37.06 | 90.44 | 70.94 |
| Utility | Economy | 250 | 2,155 | Yes | 21.23 | 13.73 | 21.85 | 37.13 | 175.37 | 82.53 |
| Utility | Economy | 400 | 2,255 | Yes | 21.25 | 13.75 | 21.82 | 37.25 | 302.75 | 89.04 |
| Utility | Balanced | 150 | 2,275 | Yes | 20.57 | 13.07 | 22.96 | 40.54 | 86.96 | 68.21 |
| Utility | Balanced | 250 | 2,335 | Yes | 20.58 | 13.08 | 22.94 | 40.65 | 171.85 | 80.87 |
| Utility | Balanced | 400 | 2,435 | Yes | 20.59 | 13.09 | 22.92 | 40.81 | 299.19 | 88.00 |
| Utility | Performance | 150 | 2,525 | Yes | 20.26 | 12.76 | 23.51 | 42.30 | 85.20 | 66.82 |
| Utility | Performance | 250 | 2,585 | Yes | 20.27 | 12.77 | 23.50 | 42.42 | 170.08 | 80.04 |
| Utility | Performance | 400 | 2,685 | Yes | 20.28 | 12.78 | 23.48 | 42.60 | 297.40 | 87.47 |
| Large | Economy | 150 | 2,575 | Yes | 22.22 | 14.72 | 20.38 | 40.51 | 86.99 | 68.23 |
| Large | Economy | 250 | 2,635 | Yes | 22.24 | 14.74 | 20.36 | 40.57 | 171.93 | 80.91 |
| Large | Economy | 400 | 2,735 | Yes | 22.26 | 14.76 | 20.32 | 40.64 | 299.36 | 88.05 |
| Large | Balanced | 150 | 2,755 | Yes | 20.95 | 13.45 | 22.30 | 50.11 | 77.39 | 60.70 |
| Large | Balanced | 250 | 2,815 | Yes | 20.96 | 13.46 | 22.29 | 50.21 | 162.29 | 76.37 |
| Large | Balanced | 400 | 2,915 | Yes | 20.97 | 13.47 | 22.26 | 50.36 | 289.64 | 85.19 |
| Large | Performance | 150 | 3,005 | Yes | 20.55 | 13.05 | 22.98 | 52.52 | 74.98 | 58.81 |
| Large | Performance | 250 | 3,065 | Yes | 20.56 | 13.06 | 22.97 | 52.65 | 159.85 | 75.22 |
| Large | Performance | 400 | 3,165 | Yes | 20.57 | 13.07 | 22.95 | 52.81 | 287.19 | 84.47 |

## Educational suitability and trade-offs

The revised job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/150 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
| Economy | £1725 | 20.837 | 31.496 |
| Balanced | £1905 | 20.336 | 33.954 |
| Performance | £2155 | 20.067 | 35.508 |

Economy → Performance saves 46.18 s for £430 extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, mass, drag and gradient, all drives supply the same mechanical demand at 80% nominal efficiency. The hill can reveal a difference in speed and motor power as well as acceleration. Rider energy is not counted as battery energy or monetised.

Larger packs buy reserve and potential use on a future specialist job, but every 150 Wh configuration already finishes this round. They add mass and purchase price; no recharge or battery swapping is modelled. A large percentage reserve alone does not imply best value. Students can defend different cost/time/energy/reserve priorities, without a prescribed weighted score or an automatic recommended build. This round does **not** demonstrate an operational reason to buy more cargo capacity.

## Dominance, with the objective stated

The following is a diagnostic, not a prescribed student optimisation rule. A build is dominated if another completing build is no more expensive, no slower and uses no more battery energy, with at least one strict improvement (tolerance 1e-9). Reserve/capacity for future jobs are excluded from this comparison. If reserve is valued as an additional objective, a battery upgrade is not dismissed merely because the extra reserve is unnecessary today.

Non-dominated on these three model-output measures (3): Compact/Economy/150, Compact/Balanced/150, Compact/Performance/150.

Each dominated build is listed with one example dominator (not necessarily the only one):

| Dominated build | Example dominator |
|---|---|
| Compact/Economy/250 | Compact/Economy/150 |
| Compact/Economy/400 | Compact/Economy/150 |
| Compact/Balanced/250 | Compact/Balanced/150 |
| Compact/Balanced/400 | Compact/Balanced/150 |
| Compact/Performance/250 | Compact/Performance/150 |
| Compact/Performance/400 | Compact/Performance/150 |
| Utility/Economy/150 | Compact/Economy/150 |
| Utility/Economy/250 | Compact/Economy/150 |
| Utility/Economy/400 | Compact/Economy/150 |
| Utility/Balanced/150 | Compact/Balanced/150 |
| Utility/Balanced/250 | Compact/Balanced/150 |
| Utility/Balanced/400 | Compact/Balanced/150 |
| Utility/Performance/150 | Compact/Performance/150 |
| Utility/Performance/250 | Compact/Performance/150 |
| Utility/Performance/400 | Compact/Performance/150 |
| Large/Economy/150 | Compact/Economy/150 |
| Large/Economy/250 | Compact/Economy/150 |
| Large/Economy/400 | Compact/Economy/150 |
| Large/Balanced/150 | Compact/Economy/150 |
| Large/Balanced/250 | Compact/Economy/150 |
| Large/Balanced/400 | Compact/Economy/150 |
| Large/Performance/150 | Compact/Balanced/150 |
| Large/Performance/250 | Compact/Balanced/150 |
| Large/Performance/400 | Compact/Balanced/150 |

Dominance under today's job should be revisited in the specialist city; it is not evidence that a component is globally useless.

## Representative journey-time calculation

Example: **Compact / Economy / 150 Wh** (chosen for explanation, not a recommended specification).

- Idealised travelling time at a constant 25 km/h: 5 / 25 × 60 = **12.00 min**. This assumes instant acceleration and excludes all service/loading.
- Modelled steady-speed travelling time: **10.057 min**. For this build, the flat approach cruises at **25.0 km/h and 112 W**. On the climb it cruises at **18.4 km/h and 140 W**. On the descent it cruises at **25.0 km/h and 0 W**. These powers are steady mechanical wheel power.
- The seven acceleration phases take **196.80 s** of travel, producing actual modelled moving time **13.337 min**, averaging **22.494 km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **20.837 min**. The difference from 12 minutes includes variation in cruise speed, acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model checks

- The steady power-balance check flags 0/27 builds.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- All 27 builds complete with spare usable charge. The climb gives students a place to observe the trade-off between speed and power while keeping the opening job achievable.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.14 numerical baseline. Learner validation remains pending.
