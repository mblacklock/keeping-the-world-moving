# Milton Keynes — Route 0 numerical investigation

Numerical reference for the revised playable route using v0.13 physics and route version 1.1-milton-keynes. The route is fictional.

## Reproduce and assumptions

Run `node scripts/investigate-milton-keynes.mjs` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results.csv). Use unrounded values for comparisons. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. The [flat v0.13 reference](milton-keynes-route-0-flat-v13.csv) preserves the results immediately before the hill was added. Earlier flat-route results are documented in the [efficiency comparison](drive-efficiency-v13.md).

- Job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Seven equal legs of 5/7 km, with deliveries after legs 1–6 and an empty final leg back to the depot. Leg 3 rises at 2% and leg 4 descends at −2%. The other five legs are flat. The route peaks about 14.3 m above the depot at stop 3 and returns to its starting elevation at stop 4.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (150/250/400 Wh), config, steadyOperatingPoint and accelerate directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time includes steady-speed travel plus the existing additive acceleration delay, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Departure acceleration is computed by the existing approximate integrator; it is not a full trajectory integration. As in delivery.js, cruise energy plus acceleration energy is additive. Cargo decreases by 4 kg after each delivery. Steady speed is recalculated on each leg using its gradient and remaining cargo.

## All 27 configurations

All 27/27 finish in physics v0.13. Total time: 20.04–22.24 min; moving speed: 20.35–23.92 km/h; reported demand: 40.10–71.57 Wh; reported usable reserve: 44.05–88.08%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| Compact | Economy | 150 | 1,725 | Yes | 20.81 | 13.31 | 22.53 | 40.10 | 87.40 | 68.55 |
| Compact | Economy | 250 | 1,785 | Yes | 20.83 | 13.33 | 22.51 | 40.28 | 172.22 | 81.04 |
| Compact | Economy | 400 | 1,885 | Yes | 20.84 | 13.34 | 22.49 | 40.54 | 299.46 | 88.08 |
| Compact | Balanced | 150 | 1,905 | Yes | 20.31 | 12.81 | 23.41 | 42.79 | 84.71 | 66.44 |
| Compact | Balanced | 250 | 1,965 | Yes | 20.32 | 12.82 | 23.40 | 42.96 | 169.54 | 79.78 |
| Compact | Balanced | 400 | 2,065 | Yes | 20.33 | 12.83 | 23.38 | 43.19 | 296.81 | 87.30 |
| Compact | Performance | 150 | 2,155 | Yes | 20.04 | 12.54 | 23.92 | 45.43 | 82.07 | 64.37 |
| Compact | Performance | 250 | 2,215 | Yes | 20.05 | 12.55 | 23.91 | 45.60 | 166.90 | 78.54 |
| Compact | Performance | 400 | 2,315 | Yes | 20.06 | 12.56 | 23.89 | 45.84 | 294.16 | 86.52 |
| Utility | Economy | 150 | 2,095 | Yes | 21.19 | 13.69 | 21.91 | 58.04 | 69.46 | 54.48 |
| Utility | Economy | 250 | 2,155 | Yes | 21.21 | 13.71 | 21.88 | 58.35 | 154.15 | 72.54 |
| Utility | Economy | 400 | 2,255 | Yes | 21.23 | 13.73 | 21.85 | 58.85 | 281.15 | 82.69 |
| Utility | Balanced | 150 | 2,275 | Yes | 20.54 | 13.04 | 23.00 | 50.79 | 76.71 | 60.17 |
| Utility | Balanced | 250 | 2,335 | Yes | 20.55 | 13.05 | 22.98 | 50.96 | 161.54 | 76.02 |
| Utility | Balanced | 400 | 2,435 | Yes | 20.57 | 13.07 | 22.96 | 51.22 | 288.78 | 84.94 |
| Utility | Performance | 150 | 2,525 | Yes | 20.23 | 12.73 | 23.56 | 52.98 | 74.52 | 58.44 |
| Utility | Performance | 250 | 2,585 | Yes | 20.24 | 12.74 | 23.55 | 53.15 | 159.35 | 74.99 |
| Utility | Performance | 400 | 2,685 | Yes | 20.25 | 12.75 | 23.53 | 53.40 | 286.60 | 84.29 |
| Large | Economy | 150 | 2,575 | Yes | 22.20 | 14.70 | 20.40 | 71.33 | 56.17 | 44.05 |
| Large | Economy | 250 | 2,635 | Yes | 22.22 | 14.72 | 20.38 | 71.44 | 141.06 | 66.38 |
| Large | Economy | 400 | 2,735 | Yes | 22.24 | 14.74 | 20.35 | 71.57 | 268.43 | 78.95 |
| Large | Balanced | 150 | 2,755 | Yes | 20.93 | 13.43 | 22.34 | 68.53 | 58.97 | 46.25 |
| Large | Balanced | 250 | 2,815 | Yes | 20.94 | 13.44 | 22.33 | 69.03 | 143.47 | 67.51 |
| Large | Balanced | 400 | 2,915 | Yes | 20.95 | 13.45 | 22.30 | 69.91 | 270.09 | 79.44 |
| Large | Performance | 150 | 3,005 | Yes | 20.53 | 13.03 | 23.03 | 65.63 | 61.87 | 48.52 |
| Large | Performance | 250 | 3,065 | Yes | 20.54 | 13.04 | 23.01 | 65.82 | 146.68 | 69.03 |
| Large | Performance | 400 | 3,165 | Yes | 20.55 | 13.05 | 23.00 | 66.10 | 273.90 | 80.56 |

## Educational suitability and trade-offs

The revised job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/150 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
| Economy | £1725 | 20.813 | 40.100 |
| Balanced | £1905 | 20.312 | 42.793 |
| Performance | £2155 | 20.042 | 45.429 |

Economy → Performance saves 46.32 s for £430 extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, mass, drag and gradient, all drives supply the same mechanical demand at 80% nominal efficiency. The hill can reveal a difference in speed and motor power as well as acceleration. Rider energy is not counted as battery energy or monetised.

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
- Modelled steady-speed travelling time: **12.613 min**. For this build, the flat approach cruises at **25.0 km/h and 112 W**. On the climb it cruises at **18.4 km/h and 140 W**. On the descent it cruises at **25.0 km/h and 0 W**. These powers are steady mechanical wheel power.
- Seven starts add **42.00 s**, producing actual modelled moving time **13.313 min**, averaging **22.534 km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **20.813 min**. The difference from 12 minutes includes variation in cruise speed, acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model checks

- The steady power-balance check flags 0/27 builds.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- All 27 builds complete with spare usable charge. The climb gives students a place to observe the trade-off between speed and power while keeping the opening job achievable.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.13 numerical baseline. Learner validation remains pending.
