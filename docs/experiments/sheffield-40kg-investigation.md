# Sheffield delivery job with 40 kg

This report preserves the v0.13 exploration. See the [rolling route review](sheffield-rolling-route.md) for the comparison under corrected acceleration physics.

The mixed 2% / 9.5% route is the strongest starting point if Sheffield should teach drive capability while offering a useful chassis trade-off. The sustained 6% / 9.5% route makes the battery decision more consequential, but Compact dominates Utility on cost, time and energy there. The existing 68 kg Sheffield job remains the playable scenario. These are fictional route trials using shared v0.13 physics.

The [CSV contains all 135 configurations](sheffield-40kg-results.csv). Run `node scripts/investigate-sheffield-40kg.mjs` to reproduce it. Time, climb speed and energy in the tables are projected over the entire job. A negative reserve is a shortfall against usable capacity. The CSV also records observed time, energy and cargo delivered at the stop for builds that exhaust their batteries.

## Route design and results

Each route uses two 20 kg districts, each with four 5 kg deliveries. Every district has a 2 km climb and a 2.75 km descent returning to the junction's elevation. The climb is divided into 0.65 / 0.70 / 0.65 km sections, with stops at the first two boundaries. The descent is divided into 0.80 / 1.30 / 0.65 km sections, also with stops at the first two boundaries. Return grades follow from the elevation gain. Flat depot access is 200 m each way. The road caps are 22 km/h on access and climbs, and 25 km/h on descents. These are fixed across builds. The existing component values, drive efficiency, delays and loading and delivery rules apply. There are no purchase budgets or time targets.

Compact carries 20 kg twice and covers 10.3 km. Utility and Large start with 40 kg, complete both districts on one outing and cover 9.9 km. The extra 400 m adds just over a minute at 22 km/h before acceleration. Two depot loads add a further two minutes of setup. Time spent handling the 40 kg and serving the eight stops is otherwise the same.

| Variant | Climb profiles in visit order | Total ascent | Finishers at 150 / 250 / 400 Wh (out of 9 each) | Job time range (min) | Energy range (Wh) |
|---|---|---:|---:|---:|---:|
| Rolling | 4.5% then 7% | 230 m | 6 / 9 / 9 | 44.38–56.70 | 89.43–141.86 |
| Sustained | 6% then 9.5% | 310 m | 3 / 9 / 9 | 49.26–65.64 | 106.56–168.05 |
| Steep first | 9.5% then 6% | 310 m | 3 / 9 / 9 | 49.26–66.67 | 106.56–171.92 |
| Short ramp | 6% then 8% / 13% / 7.23% | 310 m | 3 / 9 / 9 | 49.31–66.16 | 106.84–168.52 |
| Mixed | 2% then 9.5% | 230 m | 6 / 9 / 9 | 44.63–56.81 | 95.06–153.19 |

The rolling and mixed variants have the same ascent but distribute it differently. The sustained, steep-first and short-ramp variants share their ascent and distances. Short ramp concentrates more of the second climb into a 700 m section, which starts immediately after a delivery.

## Where the choices matter

**Drive:** On the sustained 9.5% climb, Compact / 250 Wh cruises at a minimum of **6.26, 7.82 and 9.11 km/h** with Economy, Balanced and Performance respectively. Performance saves **9 min 34 sec** over Economy and **3 min 27 sec** over Balanced on the whole sustained job. Those gains cost **£430** and **£250** respectively, plus about **29 Wh** and **12 Wh**. In the 13% ramp trial the same setups cruise at **4.89, 6.13 and 7.15 km/h** on the steepest section, while projected whole-job times are close to the sustained route. The stronger drive has a clear advantage for climbing speed. Economy and Balanced remain defensible for a company that values purchase price and energy use.

**Chassis:** Compact's frame is 13 kg lighter than Utility and starts each loop with 20 kg aboard. Utility starts the first loop with 40 kg and the second with the same 20 kg as Compact. The extra mass raises the force needed to climb and can cancel out Utility's faster depot logistics. With 250 Wh on the sustained route, Compact is quicker with every matched drive, by about 13 seconds to 1 min 50 sec. Putting the steep district first increases Utility's projected Economy time by about 1 minute as it takes on the steep climb with a full load. Compact's projected total stays the same because it starts each district with a separate 20 kg load.

The mixed route gives Utility a clearer case. With Performance and 250 Wh, Utility finishes **1 min 23 sec faster**, covers **400 m less** and has one fewer depot reload. Compact costs **£370 less**, uses **26.5 Wh less** and climbs the steep district faster. Even comparing only cruise plus the common loading and service rules, Utility keeps a time advantage of about 1 min 27 sec. Rolling favours Utility by only about 36 seconds with Performance. Large has no useful capacity advantage over Utility for 40 kg. It is slower, more expensive and uses more energy at matched motor and battery choices in every variant.

| Mixed route with 250 Wh | Purchase | Steepest cruise (km/h) | Job time (min) | Energy (Wh) | Reserve (Wh) |
|---|---:|---:|---:|---:|---:|
| Compact / Economy | £1,785 | 6.26 | 53.10 | 95.46 | 117.04 |
| Compact / Balanced | £1,965 | 7.82 | 48.42 | 112.96 | 99.54 |
| Compact / Performance | £2,215 | 9.11 | 46.10 | 108.77 | 103.73 |
| Utility / Economy | £2,155 | 5.70 | 53.02 | 103.43 | 109.07 |
| Utility / Balanced | £2,335 | 7.13 | 47.71 | 122.09 | 90.41 |
| Utility / Performance | £2,585 | 8.30 | 44.71 | 135.28 | 77.22 |

**Battery:** The 150 Wh pack has 127.5 Wh usable. On the mixed route it finishes in all three Compact builds, Utility / Economy, Utility / Balanced and Large / Economy. Compact / Performance finishes with 19.29 Wh spare. Utility / Performance needs 250 Wh to finish and has 77.22 Wh spare at that size. On the sustained, steep-first and ramp variants, only Compact / Economy, Compact / Balanced and Utility / Economy finish with 150 Wh. Compact / Balanced has only 3.64–4.03 Wh spare on those variants. All 250 Wh builds finish with at least 41.38 Wh projected reserve across the variants. For these jobs, 400 Wh mainly buys headroom at additional price and mass. These reserves describe this simplified job, with no additional route, aging or weather allowance.

Among finishing builds, comparing purchase price, total time and energy together leaves five non-dominated choices on the mixed route. These are the three Compact / 150 Wh drives, Utility / Economy / 150 Wh and Utility / Performance / 250 Wh. The Utility / Economy time edge is small. On the sustained, steep-first and ramp routes, the set narrows to Compact / Economy / 150 Wh, Compact / Balanced / 150 Wh and Compact / Performance / 250 Wh. This comparison treats reserve beyond completion as a separate consideration and assigns no weights or pass/fail cutoffs for speed or cost.

## What the model explains and where it needs care

At climbing speeds, the force to overcome gravity is approximately mass × gravity × grade. Rolling resistance adds another mass-dependent force. Wheel power is force × speed, so lifting a heavy load at a higher speed requires more power. Each drive is limited by both rated power and wheel torque. On the short ramp, Large / Economy / 250 Wh cruises at 3.80 km/h and supplies about 133 W, below its 140 W rating, because the assumed wheel torque limits it at that speed. A faster climb can also increase battery use. The rider supplies up to 95 W in the model, so a slower climb gives the rider more time to contribute mechanical energy. Descents use braking where needed and provide no battery regeneration.

The mixed route has a model-sensitive exception worth flagging. Compact / Performance uses about 4.19 Wh less than Compact / Balanced at 250 Wh despite travelling faster. The two departures on the 2% climb are assigned 13.86 Wh of acceleration energy with Balanced and 3.09 Wh with Performance. Balanced approaches its own force-limited cruise speed slowly, whereas Performance reaches the 22 km/h road cap with power in hand. The integrator can approach a steady target asymptotically, runs for up to 120 simulated seconds, and adds its calculated acceleration energy to the steady travel estimate. This can exaggerate differences near a speed limit. Use the mixed route's climbing-speed and depot comparisons before relying on that apparent energy advantage.

The quoted climbing speeds are modelled steady speeds. Real starts depend on gearing, motor torque at the wheel, rider effort, traction and load distribution. The model converts nominal torque directly to wheel force using a 0.34 m radius, approximates rider force near zero speed and uses a 0.2 m/s lower bound for the cruise solver. It has no validated stall or hill-start criterion. In particular, a completed ramp run does not establish that a loaded rider could restart on a real 13% grade.
