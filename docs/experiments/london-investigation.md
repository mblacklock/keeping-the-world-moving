# London — exploratory stop-start delivery investigation

**1 December 2026 · v0.16 components · v0.14 physics**

**Recommend two 3 km loops, 48 stops, 100 m of depot access each way and the shared 25 km/h operating ceiling.** Utility / Performance saves 168 seconds over Utility / Economy for £430 more. About 158 seconds comes from reduced acceleration overhead and 10 seconds from the difference in steady target speeds. All 27 builds finish. Keep the original 20 km/h case for a controlled comparison at a speed both drives reach.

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
