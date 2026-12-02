# London — exploratory stop-start delivery investigation

**1 December 2026 · v0.16 components · v0.14 physics**

**Earlier short-route recommendation: two 3 km loops, 48 stops, 100 m of depot access each way and the shared 25 km/h operating ceiling.** Utility / Performance saves 168 seconds over Utility / Economy for £430 more. About 158 seconds comes from reduced acceleration overhead and 10 seconds from the difference in steady target speeds. All 27 builds finish. Keep the original 20 km/h case for a controlled comparison at a speed both drives reach.

The [revised distance study](#revised-distance-study) supersedes the 6 km recommendation. Its 12 km, 48-stop route is approved and playable in v0.20. The original results and calculations below are retained for comparison.

## Method

The baseline uses two 4 km loops with 16 evenly spaced stops inside each loop. Total cargo is 40 kg, 20 kg per district. Each baseline stop takes 1.25 kg. The 16- and 48-stop variants use 2.5 kg and 5/6 kg per stop respectively, preserving total payload. Stops are uniformly spaced between entry and exit in each district, with an equal interval from each end of a loop to its nearest stop. Compact makes two 20 kg outings. Utility and Large each carry the full 40 kg in one outing. Baseline distances including access are 8.8 km for Compact and 8.4 km for Utility and Large.

All study roads are flat to isolate repeated acceleration. The recommended run uses the existing 25 km/h company operating ceiling throughout. The Great Britain rule cuts off motor assistance at 15.5 mph (about 25 km/h). The simulator also treats that speed as a practical sustained ceiling for loaded cargo bikes under its rider-effort and road-load assumptions. These are separate reasons that give the same numerical value. The lower 15 and 20 km/h values are sensitivity cases. [GOV.UK e-cycle requirements](https://www.gov.uk/government/publications/electrically-assisted-pedal-cycles-eapcs/electrically-assisted-pedal-cycles-eapcs-in-great-britain-information-sheet) The existing model handles rider effort, acceleration, loading, unloading and battery exhaustion. Depot reloading carries over charge. No budget, deadline or traffic delay is imposed. The model resets speed at a delivery and has no separate deceleration phase or regenerative braking.

Run `node scripts/investigate-london.mjs` from the repository root. The [297 build results](london-results.md) cover 27 builds in the baseline, eight one-parameter variants and two combinations. Each case lists projected and observed outcomes, acceleration measures and non-dominated finishers. The script uses a process-local job key. The inherited London data and its original figures remain [provisional historical evidence](../all-runs-v19.md).

## Sensitivity and choice of route

Time savings below compare Utility / Economy and Utility / Performance using the 125 Wh pack. The reserve column shows the smallest signed reserve among the nine builds on that pack.

| Variant | Finishers | Performance time saved (s) | Of that, ramp time above cruising (s) | Lowest 125 Wh reserve (Wh) |
|---|---:|---:|---:|---:|
| Baseline | 27/27 | 57.43 | 57.43 | 35.69 |
| 16 stops | 27/27 | 29.59 | 29.59 | 47.46 |
| 48 stops | 27/27 | 85.27 | 85.27 | 23.93 |
| 15 km/h cap | 27/27 | 28.49 | 28.49 | 82.43 |
| 25 km/h cap | 26/27 | 145.49 | 131.67 | −7.22 |
| 100 m access | 27/27 | 57.43 | 57.43 | 36.78 |
| 500 m access | 27/27 | 57.43 | 57.43 | 32.42 |
| 6 km of loops | 27/27 | 57.43 | 57.43 | 46.58 |
| 10 km of loops | 27/27 | 57.43 | 57.43 | 24.80 |
| 48 stops, 6 km of loops, 100 m access, 20 km/h | 27/27 | 85.27 | 85.27 | 35.91 |
| **Same dense route, 25 km/h** | **27/27** | **168.22** | **158.11** | **1.98** |

- **More deliveries increase the value of acceleration.** At 20 km/h, all nine 125 Wh builds reach within 0.5% of the cap on every baseline travel interval between stops. With Utility, changing from 16 to 48 stops increases the number of launches from 17 to 49 and nearly triples the drive time saving. It also adds 16 min 32 sec of stationary delivery setup and delays, so students should keep service time separate.
- **Higher speeds introduce a second effect.** At the 25 km/h baseline, Utility / Economy gets near the road cap twice in 33 intervals. In 29 intervals it runs out of distance before reaching even its calculated steady target. That target can also be below 25 km/h. Large / Performance exhausts the 125 Wh pack after delivering 38.75 kg. On the dense short route at 25 km/h it finishes with only 1.98 Wh left. Use Compact or Utility for the main acceleration comparison. The small reserve on Large / Performance is a legitimate secondary observation.
- **Longer access makes the exercise resemble Manchester.** Each extra 100 m each way adds 400 m to Compact and 200 m to Utility. At 20 km/h, increasing the access from 100 m to 500 m widens Utility / Economy’s moving-time advantage over Compact from about 9 to 153 seconds. In the dense 100 m case, Compact / Economy actually spends about 5 seconds less moving than Utility / Economy despite travelling farther. Utility still saves about 115 seconds overall, largely because it avoids one loading setup.
- **Loop length mostly changes cruise time at 20 km/h.** Removing 2 km saves 6 minutes across the baseline builds while leaving their drive time differences intact. The dense short routes use 24 drops per 3 km district, or about 120 m between stops within each district. Compact travels 6.4 km, Utility and Large 6.2 km.

## Where the time goes

Simply comparing the number of seconds spent accelerating overstates the amount of delay, since the bike covers distance during that time. Use:

`job time = delivery service + depot loading + target-speed travel time + acceleration overhead`

Target-speed travel time is the sum of each leg's distance divided by its solved steady speed. Acceleration overhead is the measured ramp time minus the time the same ramp distance would take at that speed. This is an exact partition of projected time within the model. At higher speed caps the target-speed term can change with the build, including on legs too short to settle into steady travel.

At the baseline, both Utility builds travel 8.4 km with the same 20 km/h target and **22 min 32 sec** of stationary time (19 min 12 sec at drops plus 3 min 20 sec at the depot). Economy spends **511 s across 2.00 km** in its ramps and Performance spends **291 s across 1.10 km**. Their net delays relative to the target pace are **150 s and 93 s**, making the job difference **57 s**, rather than the raw difference of 220 s between ramp durations. Compare that like-for-like drive test with Greater Manchester, where the largest time advantage comes from cutting actual distance and outings.

| Recommended route at 25 km/h, 125 Wh | Price | Planned job time | Demand | Acceleration overhead |
|---|---:|---:|---:|---:|
| Compact / Economy | £1,710 | 53.54 min | 64.20 Wh | 322.98 s |
| Compact / Performance | £2,140 | 51.31 min | 76.41 Wh | 189.20 s |
| Utility / Economy | £2,080 | 52.37 min | 66.93 Wh | 391.19 s |
| Utility / Balanced | £2,260 | 50.56 min | 84.22 Wh | 292.72 s |
| Utility / Performance | £2,510 | 49.56 min | 90.43 Wh | 233.08 s |
| Large / Performance | £2,990 | 50.44 min | 104.27 Wh | 285.82 s |

At 25 km/h, Compact and Utility with each of the three drives and 125 Wh make up the six non-dominated finishers on price, time and electrical demand. Utility / Balanced saves 109 s for £180 above Economy. The final upgrade to Performance saves another 60 s for £250. Performance saves 5.4% of the Economy job time on Utility, with no financial value assigned to that saving. Utility / Performance retains 15.82 Wh. Large provides no outing benefit over Utility for 40 kg and its corresponding builds are slower, more expensive and more energy-intensive. Large / Performance retains only 1.98 Wh.

## Teaching calculation

Use **E = ½mv²** with total moving mass including chassis, rider, battery and cargo. At the baseline cap of 20 km/h, use **5.56 m/s**. For the Utility / Economy / 125 Wh build, the empty bike, rider and battery total **123.4 kg**. It launches once with 40 kg aboard and again after each of 32 drops of 1.25 kg. Because those 33 launch masses form an equally spaced series, their mean is **143.4 kg**. Estimate **33 × ½ × 143.4 × (20/3.6)² = 73.03 kJ** of cumulative mechanical kinetic energy. The numerical ramps give **72.51 kJ**. For other loading schedules, sum the masses at the launches or average them over launches. A time-weighted or distance-weighted cargo average answers a different question.

The cap estimate works in this run because the bike gets near the cap on all 33 intervals. Where the bike reaches a lower speed, use that speed for the interval instead. On the dense 25 km/h case, Utility / Economy approaches the cap on none of 49 intervals. Giving it the cap on every launch predicts **169.43 kJ**, versus **139.53 kJ** of modelled kinetic energy gain. At 20 km/h, the corresponding 49-launch calculation is **108.44 kJ**, versus **107.66 kJ** in the model.

For baseline Utility / Economy, the motor and rider supply **19.23 Wh and 13.10 Wh** of mechanical work during acceleration. The increase in kinetic energy is **20.14 Wh** (72.51 kJ ÷ 3.6). The remaining ramp work overcomes rolling resistance and drag. Over the whole job, the motor supplies **36.13 Wh at the wheel**, so the electrical demand is about **36.13 ÷ 0.8 + 5.02 = 50.19 Wh**, including auxiliaries. A stronger drive raises kinetic energy more quickly while the rider has less time to contribute. Acceleration for the same mass and speed still requires the same kinetic energy gain. The model’s small near-target handoff tolerance explains part of the difference between the nominal and integrated results.

Ask students to predict the change in energy per launch for a heavier bike or a higher speed. Then compare two drives at the same chassis and pack under the 25 km/h operating ceiling. Use the peak speed reached between stops in the kinetic-energy estimate. The kinetic calculation explains the work required and the model supplies the time comparison. Separating those questions keeps London centred on stop-start performance, distinct from Sheffield’s sustained climb and Manchester’s repeated depot travel.

## Revised distance study

**Recommend 12 km of delivery loops, 48 stops, 40 kg total cargo, and 100 m of depot access each way.** Use two 6 km districts, each with 24 evenly spaced drops of 5/6 kg. Compact covers **12.4 km in two outings**. Utility and Large each cover **12.2 km in one**. This places London above Sheffield’s 9.9–10.3 km and below Manchester’s 24–36 km, with far more deliveries than either. Use the shared **25 km/h operating ceiling** and the gentle grades below. This is a recommendation for review.

### What was tested

Run `node scripts/investigate-london.mjs --revised`. The [revised numerical results](london-revised-results.md) give 216 builds across eight route variants. For each build they include projected job, moving and service time, observed time and distance, delivered cargo, energy demand, signed reserve, acceleration measures, and seconds of acceleration overhead saved against Economy on the same chassis and battery. They also mark the non-dominated finishers on price, elapsed job time and electrical energy demand.

All cases use 40 kg, split equally between districts. The access is level. Each district has the same five proportional grade sections across all variants. Throughout each section, grades are constant:

| District | 0–20% of loop | 20–40% | 40–60% | 60–80% | 80–100% |
|---|---:|---:|---:|---:|---:|
| A | +0.15% | +0.25% | 0% | −0.10% | −0.30% |
| B | +0.20% | −0.15% | +0.30% | −0.25% | −0.10% |

Grade boundaries and delivery locations are independent, so changing stop count does not alter the terrain at a matched loop distance. The two loops return to junction elevation. On the 12 km case the peaks are 4.8 m and 4.2 m above the junction. Each 48-stop district has 25 equal travel intervals between junction and drops, about 240 m each at 12 km. The 60-stop case has 31 intervals per district. There are no added traffic or acceleration penalties.

### Completion and acceleration across the eight routes

Drive time savings compare Utility / Economy with Utility / Performance at 200 or 350 Wh in the full results. For a common benchmark across all route lengths, the table below uses **125 Wh projected full-job times**. Utility exhausts that pack in every case, so these are engineering comparisons conditional on sufficient energy. The ramp column isolates the difference in net time spent below each leg’s steady target. The balance is the target-speed travel term, with identical distances and stationary times for the two builds.

| Loop distance | Stops | 125 Wh finishers | 200 Wh finishers | 350 Wh finishers | Total finishers | Utility Performance time saved (s), projected | Of that, ramp overhead saved (s) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| **12 km** | **48** | **1/9** | **9/9** | **9/9** | **19/27** | **218.74** | **173.73** |
| 12 km | 60 | 1/9 | 8/9 | 9/9 | 18/27 | 254.52 | 209.57 |
| 14 km | 48 | 0/9 | 7/9 | 9/9 | 16/27 | 228.86 | 176.44 |
| 14 km | 60 | 0/9 | 7/9 | 9/9 | 16/27 | 267.17 | 214.81 |
| 16 km | 48 | 0/9 | 7/9 | 9/9 | 16/27 | 237.92 | 178.08 |
| 16 km | 60 | 0/9 | 6/9 | 9/9 | 15/27 | 277.98 | 218.20 |
| 18 km | 48 | 0/9 | 5/9 | 9/9 | 14/27 | 246.13 | 178.86 |
| 18 km | 60 | 0/9 | 4/9 | 9/9 | 13/27 | 287.65 | 220.45 |

Only **Compact / Economy** finishes on 125 Wh, and only at 12 km. At 60 stops its reserve is **0.55 Wh**, versus **7.26 Wh** at 48 stops. Adding 12 stops increases stationary time by **6 min 12 sec** for every chassis and adds about 36 seconds to the Utility Economy–Performance acceleration gap at 12 km. Moving to 14 km rules out every 125 Wh build at either stop count. The 12 km, 48-stop route therefore keeps the smallest pack usable in one build while allowing every chassis and drive to complete on 200 Wh. No tested variant permits a completed same-pack comparison of different drives on 125 Wh.

### The smallest pack at 12 km and 48 stops

The 125 Wh pack provides 106.25 Wh usable. Time and demand for incomplete builds describe the full projected job. Delivered cargo comes from playback through exhaustion.

| Chassis / Drive, 125 Wh | Price | Projected job (min) | Projected moving (min) | Demand (Wh) | Signed reserve (Wh) | Delivered (kg) | Returns to depot |
|---|---:|---:|---:|---:|---:|---:|:---:|
| Compact / Economy | £1,710 | 68.09 | 35.29 | 98.99 | 7.26 | 40.00 | Yes |
| Compact / Balanced | £1,890 | 66.45 | 33.65 | 106.72 | −0.47 | 40.00 | No |
| Compact / Performance | £2,140 | 65.72 | 32.92 | 109.95 | −3.70 | 39.17 | No |
| Utility / Economy | £2,080 | 67.63 | 36.83 | 111.81 | −5.56 | 38.33 | No |
| Utility / Balanced | £2,260 | 65.03 | 34.23 | 130.09 | −23.84 | 31.67 | No |
| Utility / Performance | £2,510 | 63.98 | 33.18 | 135.51 | −29.26 | 30.83 | No |

Compact / Balanced makes all drops and stops approximately **90 m** before the depot. The 0.47 Wh gap is small enough that it should be treated as a borderline model result. Compact / Economy is projected to spend **92 seconds less moving** than Utility / Economy despite travelling 200 m farther. Utility’s single loading setup saves **120 seconds**, putting it **28 seconds ahead** in projected full-job time. The lighter bike’s road-time advantage and the larger bike’s depot-time advantage are different mechanisms.

On the same Compact chassis at 125 Wh, Balanced saves **98 s** and Performance saves **142 s** in projected job time, entirely from reduced acceleration overhead. Each calls for more energy than the pack can supply. With **200 Wh**, Compact / Balanced finishes in **66.48 min** with **62.91 Wh** left. On Utility with the same pack, Performance finishes in **64.00 min** with **34.13 Wh** left. It saves about **3 min 40 sec** over Utility / Economy for £430 more, of which about **2 min 54 sec** is lower acceleration overhead. That remaining time difference comes from the steady target speed term. Both comparison builds serve the same stops, load once and cover the same distance. This makes the source of the time saving distinct from Manchester’s repeated travel.

The five non-dominated finishers are **Compact / Economy / 125 Wh**, **Compact / Balanced / 200 Wh**, **Compact / Performance / 200 Wh**, **Utility / Balanced / 200 Wh**, and **Utility / Performance / 200 Wh**. Larger packs still buy reserve if the business values it. Reserve is separate from the three objectives used for this comparison.

For the kinetic-energy calculation use the shorter 20 km/h case above to introduce `E = ½mv²`, then use the speed actually reached for the longer route. Under the 25 km/h ceiling, on the recommended route Compact / Economy / 125 Wh reaches within 0.5% of the ceiling on all **50 launches**. The estimate is **145.16 kJ** versus **143.85 kJ** of modelled kinetic energy gain. Utility / Economy on the same pack reaches that band on **20 of 49 launches**, giving **169.43 kJ** under the all-at-cap estimate versus **156.80 kJ** in the model. This is mechanical energy. Compare it separately with motor and rider work and electrical battery demand.
