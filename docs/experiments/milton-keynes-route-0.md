# Milton Keynes — Route 0 numerical investigation

Exploratory work that informed the approved playable loop. Recomputed with physics v0.13. Version: mk-exploration-01. The production simulator implements the accepted loop through shared delivery and playback. This report remains its independent numerical reference. This is not a teaching pack or a claim about actual Milton Keynes streets.

## Reproduce and assumptions

Run `node scripts/investigate-milton-keynes.mjs` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results.csv). Use unrounded values for comparisons. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. See the [efficiency comparison](drive-efficiency-v13.md) and the [v0.12 results](milton-keynes-route-0-v12.csv).

- Proposed job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Explicit interpretation of unspecified terrain/stop positions: entirely flat (0%), seven equal 5/7 km legs, deliveries after legs 1–6 and an empty final leg to the depot. A simple loop, no access-road or district detours. These are exploratory assumptions, not agreed route details.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (150/250/400 Wh), config, steadyOperatingPoint and accelerate directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time includes steady-speed travel plus the existing additive acceleration delay, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Departure acceleration is computed by the existing approximate integrator; it is not a full trajectory integration. As in delivery.js, cruise energy plus acceleration energy is additive. Cargo decreases by 4 kg after each delivery. Steady speed is recalculated per leg, even on flat terrain, as mass decreases.

## All 27 configurations

All 27/27 finish in physics v0.13. Total time: 19.92–21.56 min; moving speed: 21.34–24.15 km/h; reported demand: 36.50–80.76 Wh; reported usable reserve: 36.81–89.15%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| Compact | Economy | 150 | 1,725 | Yes | 20.25 | 12.75 | 23.52 | 38.43 | 89.07 | 69.86 |
| Compact | Economy | 250 | 1,785 | Yes | 20.26 | 12.76 | 23.51 | 38.64 | 173.86 | 81.82 |
| Compact | Economy | 400 | 1,885 | Yes | 20.27 | 12.77 | 23.49 | 38.95 | 301.05 | 88.55 |
| Compact | Balanced | 150 | 1,905 | Yes | 20.03 | 12.53 | 23.94 | 36.89 | 90.61 | 71.07 |
| Compact | Balanced | 250 | 1,965 | Yes | 20.03 | 12.53 | 23.94 | 37.06 | 175.44 | 82.56 |
| Compact | Balanced | 400 | 2,065 | Yes | 20.04 | 12.54 | 23.93 | 37.30 | 302.70 | 89.03 |
| Compact | Performance | 150 | 2,155 | Yes | 19.92 | 12.42 | 24.15 | 36.50 | 91.00 | 71.37 |
| Compact | Performance | 250 | 2,215 | Yes | 19.93 | 12.43 | 24.14 | 36.66 | 175.84 | 82.75 |
| Compact | Performance | 400 | 2,315 | Yes | 19.93 | 12.43 | 24.13 | 36.90 | 303.10 | 89.15 |
| Utility | Economy | 150 | 2,095 | Yes | 20.51 | 13.01 | 23.06 | 66.20 | 61.30 | 48.08 |
| Utility | Economy | 250 | 2,155 | Yes | 20.52 | 13.02 | 23.04 | 67.34 | 145.16 | 68.31 |
| Utility | Economy | 400 | 2,255 | Yes | 20.54 | 13.04 | 23.01 | 67.81 | 272.19 | 80.06 |
| Utility | Balanced | 150 | 2,275 | Yes | 20.13 | 12.63 | 23.76 | 47.43 | 80.07 | 62.80 |
| Utility | Balanced | 250 | 2,335 | Yes | 20.13 | 12.63 | 23.75 | 47.62 | 164.88 | 77.59 |
| Utility | Balanced | 400 | 2,435 | Yes | 20.14 | 12.64 | 23.74 | 47.90 | 292.10 | 85.91 |
| Utility | Performance | 150 | 2,525 | Yes | 19.99 | 12.49 | 24.01 | 46.38 | 81.12 | 63.62 |
| Utility | Performance | 250 | 2,585 | Yes | 20.00 | 12.50 | 24.01 | 46.56 | 165.94 | 78.09 |
| Utility | Performance | 400 | 2,685 | Yes | 20.00 | 12.50 | 24.00 | 46.81 | 293.19 | 86.23 |
| Large | Economy | 150 | 2,575 | Yes | 21.53 | 14.03 | 21.39 | 80.57 | 46.93 | 36.81 |
| Large | Economy | 250 | 2,635 | Yes | 21.54 | 14.04 | 21.37 | 80.66 | 131.84 | 62.04 |
| Large | Economy | 400 | 2,735 | Yes | 21.56 | 14.06 | 21.34 | 80.76 | 259.24 | 76.25 |
| Large | Balanced | 150 | 2,755 | Yes | 20.33 | 12.83 | 23.38 | 71.09 | 56.41 | 44.24 |
| Large | Balanced | 250 | 2,815 | Yes | 20.34 | 12.84 | 23.37 | 71.71 | 140.79 | 66.26 |
| Large | Balanced | 400 | 2,915 | Yes | 20.35 | 12.85 | 23.35 | 72.73 | 267.27 | 78.61 |
| Large | Performance | 150 | 3,005 | Yes | 20.11 | 12.61 | 23.78 | 63.02 | 64.48 | 50.57 |
| Large | Performance | 250 | 3,065 | Yes | 20.12 | 12.62 | 23.77 | 63.23 | 149.27 | 70.25 |
| Large | Performance | 400 | 3,165 | Yes | 20.12 | 12.62 | 23.76 | 63.52 | 276.48 | 81.32 |

## Educational suitability and trade-offs

The proposed job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/150 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
| Economy | £1725 | 20.255 | 38.430 |
| Balanced | £1905 | 20.030 | 36.886 |
| Performance | £2155 | 19.925 | 36.497 |

Economy → Performance saves 19.81 s for £430 extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, all drives supply the same mechanical demand for a given mass and drag. With all three drives at 80% nominal efficiency, differences in battery use at equal cruise speed come from the estimated energy and time spent accelerating. Rider energy is not counted as battery energy or monetised.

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
- Modelled steady-speed travelling time: **12.000 min**. This example reports **25.000 km/h on every leg** despite unloading. Its varying speeds occur during the seven departures; other heavier/weaker builds have lower and changing cruise speeds. Its assisted cruise is strictly below the cutoff and rounds to 25.000 km/h.
- Seven starts add **45.30 s**, producing actual modelled moving time **12.755 min**, averaging **23.520 km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **20.255 min**. The difference from 12 minutes comes from acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model oddities and recommended next decisions

- The corrected first leg balances 209.70 W of wheel demand with 95 W from the rider and **114.70 W from the motor**. The power-balance check flags 0/27 builds after the correction, compared with 24/27 in the original run.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- Retain the unchanged 5 km proposal for review as a confidence-building opener,. Its strongest learning opportunity is predicting travel time and discovering service time; current outputs suggest sufficient capacity/reserve, under the model assumptions. A rich three-way chassis compromise is not present and need not be forced at startup.
- If stronger contrasts are desired, review a separately labelled sensitivity case with a **justified** gentle rise and matching descent, genuinely lower-speed sections, or a longer round/more frequent real deliveries. More stops can expose acceleration but increase service time too. A heavier job or extra depot visit could make capacity useful, but changes the explicitly proposed 24 kg/one-outing premise and may be better reserved for Greater Manchester. None of these alternatives has been applied or evaluated here.
- Before approval: agree exact stop spacing/terrain and the teaching purpose; decide whether “best overall for the business” means today's evidence with a provisional recommendation, revisited in the specialist city. Retain multiple defensible criteria rather than manufacturing equal winners.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.13 numerical baseline. Learner validation remains pending.
