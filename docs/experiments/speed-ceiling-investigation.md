# Investigation of a common 25 km/h operating ceiling

**20 December 2026 · Review draft · v0.20 jobs, v0.14 physics, Catalogue B**

## Recommendation

**Recommend a common 25 km/h operating ceiling across all four cities, subject to approval.** It is aligned with the real pedal-assistance cutoff and removes the unexplained local limits from the fictional jobs. All chassis and drives remain viable in Manchester with the 350 Wh pack, and the Economy comparison becomes an example of a larger bike completing a job both faster and with less electricity. The 200 Wh pack ceases to be viable in Manchester and the shared fleet, but finding that constraint is itself an engineering result. The nine viable fleet configurations remain non-dominated. The original recommendation gave too much weight to preserving the number of affordable battery options, without evidence that the lower local limits represented the road environment or were necessary for meaningful learning.

Sheffield loses one borderline 125 Wh finisher but retains its intended hill calculation. Milton Keynes and London already use 25 km/h throughout. Manchester accounts for six of the seven lost city completions and determines the fleet's minimum battery size under both policies. A mechanical energy balance at a single common speed also ceases to predict the ordering of actual Manchester Economy results, although the existing rolling-work calculation remains valid.

This investigation is submitted for approval. The playable scenarios, catalogue, learning materials, existing fixtures and simulator distributions have been preserved.

## 1. Policy and method

| City | Existing active edge limits (km/h) | Proposed limits (km/h) |
|---|---|---|
| Milton Keynes | 25 throughout all seven legs | 25 |
| Sheffield | 22 on nine ascending edges and 200 m flat depot access, 25 on ten descending edges | 25 |
| Greater Manchester | 21 throughout all 18 district edges, 22 on 3 km depot access | 25 |
| London | 25 throughout both districts and 100 m depot access | 25 |

Sheffield has inherited restrictions of the same type as Manchester. The 22 km/h ascending limits apply even on the 1.35 km, 9.5% teaching climb, where available drive power already restricts every build to well below that speed. Return access inherits its outbound limit. The archived `ROUTES` in `src/data/scenario.js` are legacy experiments outside this comparison.

The shared simulator operating ceiling is already 25 km/h (`SPEED_POLICY.maxKmh`). The effective operating limit is the lower of the edge limit and that ceiling. The proposal lifts the remaining lower edge limits while the independently modelled motor-assistance cutoff (`assistCutoffKmh`) stays at 25 km/h. At the cutoff the motor supplies zero power. The established solver permits assisted cruise infinitesimally below it, which displays as 25.0 km/h. Actual speed may be lower due to available power, gradients, payload or acceleration distance. In Great Britain, electrically assisted pedal cycles are limited to motor assistance up to 15.5 mph (approximately 25 km/h). A rider can exceed that speed by pedalling or descending without motor assistance. The common simulated operating ceiling is a separate modelling choice using the same numerical value. Neither the UK assistance requirement nor the route model establishes a reason for the existing 21 and 22 km/h restrictions. Lower local operating speeds could be justified by specific road conditions, infrastructure or company policy if represented explicitly. [Department for Transport EAPC standards and legal requirements](https://www.gov.uk/government/publications/electrically-assisted-pedal-cycles-eapcs/electrically-assisted-pedal-cycles-eapcs-in-great-britain-information-sheet).

### Numerical method

- Run all 3 chassis × 3 drives × 3 batteries in each of four approved jobs under both policies. The production delivery planner, physics and playback give 216 runs and 108 matched comparisons. Each city starts fully charged with no charging at depot reloads. Routes, loads, distance, stops, prices, rider power, efficiencies and component masses are identical between policies.
- Compare existing runs with the preserved [v0.20 specialist results](../all-runs-v20.csv) and [v0.19 Milton Keynes reference](milton-keynes-route-0-results-v19.csv) within 10⁻⁸ numerical tolerance. All agree. Milton Keynes and London match exactly between policies.
- Completion requires delivering the full load and returning to the depot. Projected whole-job time and demand extend to the end of the planned route even when playback exhausts the battery. Observed time and consumption stop at exhaustion with zero usable reserve. Signed projected margin = usable capacity − projected demand. A negative margin is the projected shortfall. Usable capacities are 106.25, 170 and 297.5 Wh for the 125, 200 and 350 Wh packs.
- Among finishers, a design is non-dominated if no alternative has lower or equal purchase price, full-job time and electricity demand with at least one strict improvement. Also test maximising usable reserve as a fourth objective. The fleet minimises price and each city's time and energy individually, optionally maximising the smallest city reserve. No job-frequency weighting or reserve threshold is imposed.

**Full numerical evidence:** [speed-ceiling-comparison.csv](speed-ceiling-comparison.csv) gives both policies for each build and city with completion, projected and observed times, demand and actual consumption, usable capacity, reserve and signed margin, cargo delivered, travelled/planned distance, outings, minimum cruise speed, and local/fleet non-domination flags. Build IDs F01–F27 match the [approved fleet investigation](fleet-results.md). Values are unrounded until display.

Reproduce from the repository root with `node scripts/investigate-speed-ceiling.mjs`. The [investigation runner](../../scripts/investigate-speed-ceiling.mjs) uses process-local copies of the jobs for the proposed policy, restores the original in-memory data, verifies the baseline and writes only the new comparison CSV. Its console summary includes detailed mechanical energy balances. All 36 existing automated tests passed without regenerating current results.

## 2. Four-city results

### Completion and changes in time and energy

Counts by battery show 125 / 200 / 350 Wh finishers, each out of nine. Time and energy changes span **all 27 matched full-job projections per city**, including incomplete jobs. Among finishers these projections equal the observed readings.

| City | Current finishers | Proposed finishers | Finishers by battery, current → proposed | Projected time saved (min) | Additional projected energy (Wh) |
|---|---:|---:|---|---:|---:|
| Milton Keynes | 27/27 | 27/27 | 9/9/9 → 9/9/9 | 0 | 0 |
| Sheffield | 22/27 | 21/27 | 4/9/9 → 3/9/9 | 0.03–0.58 | 0.22–4.09 |
| Greater Manchester | 15/27 | 9/27 | 0/6/9 → 0/0/9 | 3.02–13.69 | 26.56–89.26 |
| London | 19/27 | 19/27 | 1/9/9 → 1/9/9 | 0 | 0 |
| **City-job completions** | **83/108** | **76/108** | | | |

Every Sheffield and Manchester build has less projected time and more projected energy demand under the proposal. For Sheffield the mean time saving is 0.18 min and extra demand is 1.50 Wh. For Manchester these are 10.20 min and 74.84 Wh. The signed margins decrease by the corresponding energy increase because usable capacity is fixed. No new finishers appear. Actual time and consumed energy for failed jobs describe the point of exhaustion.

### Non-dominated finishers

| City | Existing frontier (price, time, demand) | Proposed frontier | Count with reserve, current → proposed |
|---|---|---|---:|
| Milton Keynes | F01, F04, F07 | Same three | 9 → 9 |
| Sheffield | F01, F04, F07, F17 | F01, F04, F08, F17 | 11 → 10 |
| Greater Manchester | F02, F05, F08, F11, F14, F17, F21, F24, F27 | F03, F06, F12, F15, F18, F21, F24, F27 | 15 → 8 |
| London | F01, F05, F08, F14, F17 | Same five | 11 → 11 |

The new Manchester frontier contains eight of nine finishers. F09 (Compact / Performance / 350 Wh) is dominated locally by F12 (Utility / Economy / 350 Wh), which costs £2,220 vs £2,280, completes in 97.64 vs 110.28 min, consumes 221.25 vs 223.53 Wh and has 76.25 vs 73.97 Wh reserve. Increasing reserve as an objective does not restore F09. Its drive performance in other cities keeps it on the fleet frontier.

| City | Fastest completed job, current → proposed | Lowest-energy completed job, current → proposed |
|---|---|---|
| Milton Keynes | F07, 20.09 → 20.09 min | F01, 29.69 → 29.69 Wh |
| Sheffield | F17, 43.67 → 43.52 min | F01, 85.36 → 87.00 Wh |
| Greater Manchester | F27, 87.63 → 78.41 min | F02, 131.17 Wh → F21, 205.86 Wh |
| London | F17, 64.00 → 64.00 min | F01, 98.99 → 98.99 Wh |

### Milton Keynes

The introductory activity is unaffected. All 27 finish and students can explore three drives with any battery. On Compact with 125 Wh, Economy takes 20.91 min and Performance takes 20.09 min. Economy uses the least electricity (29.69 Wh). The trade between price and turnaround remains. The introductory estimate for 5 km at constant 25 km/h (12 min) compared with actual whole-job time also remains valid.

### Sheffield

Lifting caps on climbing edges and flat access removes a small amount of capped travelling time, particularly for lighter bikes and stronger drives. Minimum cruise and steady teaching-climb speeds are unchanged for all 27 builds. Compare the same Compact / 200 Wh with each drive:

| Drive | Price | Climb speed at 9.5% (km/h), both policies | Job time current → proposed (min) | Demand current → proposed (Wh) | Proposed reserve (Wh) |
|---|---:|---:|---:|---:|---:|
| Economy | £1,755 | 6.78 | 51.79 → 51.60 | 85.70 → 87.34 | 82.66 |
| Balanced | £1,935 | 8.46 | 47.31 → 46.96 | 97.87 → 100.48 | 69.52 |
| Performance | £2,185 | 9.84 | 44.96 → 44.38 | 104.67 → 108.73 | 61.27 |

Performance saves 7.22 min over Economy in the new job, compared with 6.83 min previously, for £430 and 21.39 Wh additional demand. The force/power calculation for 10 kg on the 9.5% climb still explains the distinct climbing speeds. Utility / Performance / 200 Wh remains the fastest finisher with one outing. All 18 builds on the two larger packs still finish. The intended hill-power trade-off remains strong.

The exception on 125 Wh is Compact / Performance (F07). It previously needed 104.24 Wh, leaving 2.01 Wh. The proposal needs 108.33 Wh (shortfall 2.08 Wh). Playback stops after 35 of 40 kg, 8.75 of 10.30 km and 39.69 min. Its hypothetical 44.32 min full-job projection is unattainable with that pack. Compact / Economy, Compact / Balanced and Utility / Economy still finish on 125 Wh. This is a modest reduction in small-battery choice and a borderline model outcome. F08 (Compact / Performance / 200 Wh) replaces F07 on the frontier.

### London

All results remain the same. The 48-stop, 12 km district job continues to show the mass/drive/launch trade-off. Utility / Performance / 200 Wh saves about 3 min 40 sec over Utility / Economy / 200 Wh, with approximately 2 min 54 sec from lower acceleration overhead. The kinetic-energy calculation using speed actually reached between stops remains meaningful. Every chassis and drive finishes on 200 or 350 Wh. Compact / Economy is the sole 125 Wh finisher, leaving 7.26 Wh. Many launches remain limited by acceleration distance or available power.

## 3. Greater Manchester — the chassis decision

All 72 kg, 18 drops and the 3 km access are preserved. Compact, Utility and Large still require three, two and one outings and cover 36, 30 and 24 km respectively. The nine matched 350 Wh comparisons all finish under both policies, allowing direct chassis and drive comparisons at the same battery size.

| Build | Chassis / drive | Time current → proposed (min) | Demand current → proposed (Wh) | Proposed reserve (Wh) |
|---|---|---:|---:|---:|
| F03 | Compact / Economy | 124.55 → 111.48 | 132.34 → 217.68 | 79.82 |
| F06 | Compact / Balanced | 124.17 → 110.61 | 133.63 → 222.09 | 75.41 |
| F09 | Compact / Performance | 123.97 → 110.28 | 134.27 → 223.53 | 73.97 |
| F12 | Utility / Economy | 106.47 → 97.64 | 156.31 → 221.25 | 76.25 |
| F15 | Utility / Balanced | 105.97 → 94.58 | 158.14 → 243.09 | 54.41 |
| F18 | Utility / Performance | 105.74 → 94.13 | 159.00 → 245.50 | 52.00 |
| F21 | Large / Economy | 89.51 → 86.49 | 179.30 → 205.86 | 91.64 |
| F24 | Large / Balanced | 87.97 → 80.72 | 187.92 → 252.01 | 45.49 |
| F27 | Large / Performance | 87.63 → 78.41 | 189.35 → 271.78 | 25.72 |

### The changed trade-offs

- **Capacity and productivity.** With Economy/350 Wh, Large saves 12 km and 24.99 min versus Compact, compared with 35.04 min under the old policy. Utility stays intermediate in time and price. The larger carrying capacity remains a meaningful advantage for this 72 kg job despite a loaded Large's lower travelling speed.
- **Electrical demand.** With Economy/350 Wh, Large previously used 46.95 Wh more than Compact and now uses 11.82 Wh less (−5.4%), while also finishing sooner and leaving the greatest reserve of any Manchester finisher (91.64 Wh). This reverses the previous Economy comparison. At matched Balanced or Performance drives the larger bike still consumes more electricity than Compact. Manchester has a speed-dependent trade-off between drag, motor/rider work and distance. The Large / Economy solution trades its £2,700 price for turnaround and energy compared with Compact / Economy at £1,850. No chassis universally dominates the others across the full design space.
- **Drive capability.** Greater differences appear between drives. Large / Performance saves 8.08 min over Large / Economy (previously 1.87 min), but uses 65.92 Wh more (previously 10.06 Wh) and costs £430 more. Stronger drives become much more consequential in the city intended to focus on chassis capacity. Compact upgrades still save little time (1.20 min from Economy to Performance), for 5.86 Wh extra. Utility sits between them.
- **Battery sizing.** The current setup has viable options at two battery sizes. The proposal requires 350 Wh for every chassis and drive. All six current 200 Wh finishers exhaust their packs early. This weakens the purchase price, battery mass and headroom trade-off, although a smaller pack can still demonstrate exhaustion. Across the nine 350 Wh finishers usable reserve spans 25.72–91.64 Wh, compared with 108.15–165.16 Wh today.

Projected demand and exhaustion outcomes for the 200 Wh pack show that the new failures are substantial:

| Build | Previously finished? | Proposed demand (Wh) | Shortfall (Wh) | Delivered before stop (kg) | Distance travelled (km) |
|---|---|---:|---:|---:|---:|
| F02 Compact / Economy | Yes | 216.60 | 46.60 | 52 | 27.66 / 36 |
| F05 Compact / Balanced | Yes | 220.88 | 50.88 | 48 | 27.32 / 36 |
| F08 Compact / Performance | Yes | 222.31 | 52.31 | 48 | 27.18 / 36 |
| F11 Utility / Economy | Yes | 220.70 | 50.70 | 56 | 22.51 / 30 |
| F14 Utility / Balanced | Yes | 242.11 | 72.11 | 48 | 20.47 / 30 |
| F17 Utility / Performance | Yes | 244.47 | 74.47 | 48 | 20.26 / 30 |
| F20 Large / Economy | No | 205.59 | 35.59 | 64 | 19.34 / 24 |
| F23 Large / Balanced | No | 251.55 | 81.55 | 52 | 15.51 / 24 |
| F26 Large / Performance | No | 271.08 | 101.08 | 44 | 13.85 / 24 |

Each consumes its full 170 Wh usable capacity and leaves zero usable reserve. For instance, F02 actually stops at 86.96 min. Its projected 111.44 min job cannot be completed with that pack. A viable new Compact or Utility design requires £95 more than its current 200 Wh equivalent to fit the 350 Wh pack.

## 4. Shared-fleet challenge

Manchester is the binding job for every viable fleet build under both policies. Every city begins fully charged. Sheffield, London and Milton Keynes impose no further eliminations beyond Manchester.

| Nominal pack | Current fleet finishers | Proposed fleet finishers |
|---|---|---|
| 125 Wh (106.25 usable) | 0/9 | 0/9 |
| 200 Wh (170 usable) | All Compact and Utility drives, 6/9 | 0/9 |
| 350 Wh (297.5 usable) | Every chassis and drive, 9/9 | Every chassis and drive, 9/9 |
| Total | **15/27** | **9/27** |

The existing price/time/energy frontier consists of nine builds, using 200 Wh with Compact or Utility and 350 Wh with Large. The new fleet frontier also has nine builds, comprising F03, F06, F09, F12, F15, F18, F21, F24 and F27. Under the existing policy all 15 viable builds become non-dominated if minimum reserve is valued. Under the proposed policy all nine viable builds are already non-dominated and adding reserve does not broaden the frontier. The option to increase pack size for additional reserve disappears among the viable designs.

| City | Local non-dominated options also fleet-viable (current → proposed) |
|---|---|
| Milton Keynes | 0 of 3 → 0 of 3 |
| Sheffield | 1 of 4 → 0 of 4 |
| Greater Manchester | 9 of 9 → 8 of 8 |
| London | 4 of 5 → 0 of 5 |

Sheffield and London pairs must make greater compromises because their local best options can use lighter, cheaper packs. Standardisation remains a genuine multi-objective decision about chassis and drive. However, the battery decision is effectively settled by one city, and the present 200 Wh default will never complete the whole fleet.

### Battery requirements and headroom

The demand in the binding Manchester job divided by 0.85 gives a nominal energy floor **at the simulated 350 Wh pack's mass**. A catalogue at another capacity requires re-evaluating mass, price and performance. All entries use the existing 350 Wh pack.

| Build | Chassis / drive | Price | Binding demand (Wh) | Nominal floor (Wh) | Min usable reserve current → proposed (Wh) |
|---|---|---:|---:|---:|---:|
| F03 | Compact / Economy | £1,850 | 217.68 | 256.1 | 165.16 → 79.82 |
| F06 | Compact / Balanced | £2,030 | 222.09 | 261.3 | 163.87 → 75.41 |
| F09 | Compact / Performance | £2,280 | 223.53 | 263.0 | 163.23 → 73.97 |
| F12 | Utility / Economy | £2,220 | 221.25 | 260.3 | 141.19 → 76.25 |
| F15 | Utility / Balanced | £2,400 | 243.09 | 286.0 | 139.36 → 54.41 |
| F18 | Utility / Performance | £2,650 | 245.50 | 288.8 | 138.50 → 52.00 |
| F21 | Large / Economy | £2,700 | 205.86 | 242.2 | 118.20 → 91.64 |
| F24 | Large / Balanced | £2,880 | 252.01 | 296.5 | 109.58 → 45.49 |
| F27 | Large / Performance | £3,130 | 271.78 | 319.7 | 108.15 → 25.72 |

The cheapest viable common bike increases from F02 (£1,755) to F03 (£1,850). F03 remains the least-energy viable fleet answer in Milton Keynes, Sheffield and London, while F21 becomes the least-energy Manchester option and provides the best minimum reserve. F18, the larger-pack version of the locally quickest Sheffield/London fleet design F17, costs £95 more and has a 52.00 Wh minimum reserve. Its new Sheffield (43.64 min) and London (64.04 min) times remain competitive. F27 is quickest in Manchester (78.41 min) with 25.72 Wh reserve (8.64% of usable capacity). F21 takes 8.08 min longer, costs £430 less and leaves 65.92 Wh more reserve. The mentor can still facilitate a debate between price, local performance and headroom. The activity prescribes no operational safety margin.

## 5. Greater Manchester mechanical energy balance

### Select a common speed that both reference bikes can sustain

Keep the worksheet reference builds, both **Economy drive / 350 Wh battery**. The motor can deliver up to 140 W mechanical at these speeds and the assumed rider supplies 95 W at the wheel. The combined assisted limit is 235 W below the assistance cutoff, subject to the modelled torque limit (43 Nm at 0.34 m wheel radius, which permits more than 140 W at these speeds so rated power binds).

On level ground at representative masses of 124 and 180 kg, Compact needs about 203 W at 25 km/h. Large needs about 301 W. Even the ideal assisted operating point immediately below 25 km/h therefore exceeds Large / Economy's combined power. At exactly 25 km/h motor assistance cuts out, leaving only the rider on level ground. The common teaching speed needs to be lower.

On the most demanding actual rolling segment for both reference bikes, part of the +0.5% third Ordsall edge carries 16 kg on Compact (128 kg total) and 40 kg on Large (184 kg total). This check examines actual leg payloads throughout the job, including fully loaded access and every hill. At 20 km/h this edge would require 162.78 W and 238.06 W respectively. Large narrowly exceeds the available 235 W. At 21 km/h it needs 260.48 W. The proposed simulator's lowest steady cruise targets are 24.28 km/h for Compact and 19.86 km/h for Large.

Use **5.5 m/s (19.8 km/h)** as a controlled common reference speed. It is convenient for SI calculations and below both bikes' lowest steady cruise targets. At this speed the maximum required wheel power over all moving legs is 159.87 W for Compact and 233.76 W for Large (motor contributions at most 64.87 W and 138.76 W respectively). Both can therefore sustain it once cruising in the ideal model, with Large having only 1.24 W at its worst point. Starts, stops and variations in rider effort are excluded from this steady-speed check. A slightly lower speed would provide more headroom in a physical experiment. The 19.8 km/h reference is an analytical comparison at equal speed rather than a proposed route limit.

### Common-speed calculation

Inputs from the [model notes](../MODEL_NOTES.md) are gravitational acceleration 9.81 m/s², rolling coefficient 0.009, air density 1.225 kg/m³, CdA 0.62 m² for Compact and 0.93 m² for Large, 75 kg rider, 3 kg battery, 95 W rider power when moving, 80% motor efficiency and 6 W auxiliaries throughout the job. Use half the starting payload as mean cargo because of the symmetric delivery spacing and access lengths. It gives the exact distance-weighted mass for these two chassis, so representative rolling work matches the leg-by-leg calculation.

Approximate level constant-speed travel without wind or starts, using fixed rider power while moving. Omit the small net load-dependent grade term and kinetic work. At this reference speed the rider would ease off on some real descending legs when the required power is below 95 W; the level-road calculation uses 95 W throughout moving time. Stationary time is 22.5 min on Compact and 18.5 min on Large (loading, unloading and delivery stops). Include it in auxiliary electricity and exclude it from rider work.

Equations, with distances in metres, speed in m/s, times in seconds, forces in newtons and work in joules:

- `Frr = Crr × m × g`
- `Fdrag = ½ × ρ × CdA × v²`
- `Wmech = (Frr + Fdrag) × d`
- `tmove = d / v` and `Wrider = 95 × tmove`
- `Wmotor = Wmech − Wrider`
- `Ebattery = Wmotor / (0.80 × 3,600) + 6 × (tmove + tservice) / 3,600` in Wh. Alternatively, convert mechanical kJ to Wh by dividing by 3.6 before applying motor efficiency.

| Quantity at 5.5 m/s | Compact | Large |
|---|---:|---:|
| Starting cargo per outing (kg) | 24 | 72 |
| Representative mass (kg) | 34 + 3 + 75 + 12 = 124 | 66 + 3 + 75 + 36 = 180 |
| Travel distance (km) | 36 | 24 |
| Rolling resistance (N) | 10.95 | 15.89 |
| Aerodynamic drag (N) | 11.49 | 17.23 |
| Total resisting force (N) | 22.44 | 33.12 |
| Rolling work (kJ) | 394.13 | 381.41 |
| Aerodynamic work (kJ) | 413.55 | 413.55 |
| Total mechanical work (kJ) | 807.67 | 794.96 |
| Mean wheel power (W) | 123.39 | 182.18 |
| Moving time (min) | 109.09 | 72.73 |
| Rider mechanical work (kJ) | 621.82 | 414.55 |
| Motor mechanical work (kJ) | 185.86 | 380.42 |
| Motor electrical demand (Wh) | 64.53 | 132.09 |
| Auxiliary electricity (Wh) | 13.16 | 9.12 |
| **Estimated battery energy (Wh)** | **77.69** | **141.21** |
| Estimated whole-job time (min) | 131.59 | 91.23 |

Large exerts higher forces but travels two-thirds of the distance. The 3.2% saving in rolling work is unchanged. Aerodynamic work at equal constant speed is identical because CdA is 50% greater and distance is one-third lower. Large requires about 1.6% less total resisting work but its rider contributes approximately 207 kJ less. The motor supplies more of the work, giving 63.52 Wh higher estimated battery demand at the common speed. This illustrates why distance or resisting work alone cannot determine battery use.

### Check against the actual simulator

| Metric | Compact, current | Large, current | Compact, proposed | Large, proposed |
|---|---:|---:|---:|---:|
| Job time (min) | 124.55 | 89.51 | 111.48 | 86.49 |
| Moving time (min) | 102.05 | 71.01 | 88.98 | 67.99 |
| Average moving speed (km/h) | 21.17 | 20.28 | 24.28 | 21.18 |
| Rolling work (kJ) | 394.13 | 381.41 | 394.13 | 381.41 |
| Aerodynamic work (kJ) | 481.88 | 450.39 | 639.96 | 499.79 |
| Net gradient work (kJ) | 4.91 | 4.91 | 4.91 | 4.91 |
| Integrated positive kinetic-energy gain (kJ) | 45.20 | 57.67 | 62.15 | 68.42 |
| Total demand at wheels (kJ) | 926.12 | 894.38 | 1,101.14 | 954.53 |
| Rider work (kJ) | 580.84 | 403.79 | 506.34 | 386.56 |
| Motor work (kJ) | 345.28 | 490.59 | 594.80 | 567.97 |
| Auxiliary electricity (Wh) | 12.46 | 8.95 | 11.15 | 8.65 |
| **Battery demand (Wh)** | **132.34** | **179.30** | **217.68** | **205.86** |
| Usable reserve (Wh) | 165.16 | 118.20 | 79.82 | 91.64 |

Work terms are reconstructed from every production movement event and recorded acceleration step. Drag during a step uses the integrator's start-speed resistance and cruise uses the steady target. Rider acceleration work is obtained from the corresponding force balance. The sums conserve model wheel work and reproduce the full battery energy (motor kJ / 3.6 / 0.80 + auxiliary Wh) within 10⁻⁸. Gradient work is positive despite the route returning to depot elevation because cargo is dropped at different heights. The kinetic term represents integrated positive acceleration, with idealised braking and no regeneration. There is no negative wheel-demand cruising on these reference runs. The small handoff near equilibrium and idealised braking remain model limitations.

The common-speed calculation underestimates proposed electricity use for Compact (77.69 vs 217.68 Wh, −64.3%) and Large (141.21 vs 205.86 Wh, −31.4%). It predicts Large higher by 63.52 Wh, whereas the proposed simulation gives Large **11.82 Wh lower**. For the current policy the estimate has the same ordering as the observed results, though it also underestimates both. The changed mechanism is Compact's faster sustained riding. Under the proposal it cruises at the 25 km/h boundary for about 30.29 km of its 36 km job, against only 0.73 km of Large's 24 km job. Drag force increases with speed squared. Compact now requires 140.16 kJ more drag work than Large and has less time for its rider to supply work than under the current policy. Large's Economy power limits its road speed and restrains the increase in demand. The earlier caps suppressed these differences.

A second simple estimate using each bike's simulated mean moving speed (24.28 and 21.18 km/h) in the same flat-road equations yields 187.73 and 170.84 Wh respectively. This reproduces the direction of the new ranking, underestimating demand by 13.8% and 17.0%. Variation in speed, acceleration and loaded gradients account for the remaining difference. This variant uses speeds derived from simulation and is explanatory; it cannot serve as an independent pre-run prediction. The average speeds also need not be sustainable on each individual edge.

### Eight-minute educational assessment

The original rolling-resistance exercise remains physically useful and accessible. It isolates distance versus mass, gives a clear finding (Large does about 3% less rolling work), and supports the route/capacity focus. The fuller mechanical energy balance is useful as a controlled equal-speed comparison and poor as a quantitative prediction of the revised simulator outcome, particularly for Compact. Requiring students to calculate rolling and drag force, combined work, moving time, rider share, efficiency and auxiliaries for two bikes from scratch, then resolve the energy-ranking reversal, would crowd the existing eight-minute slot. This judgement follows the number of operations and current schedule (one minute of mentor contribution and seven minutes of student work). The revised exercise has not been rehearsed with learners.

If the uniform policy is approved, a workable seven-minute sequence following the one-minute intervention would be:

1. Two minutes for outings, distances and representative masses.
2. Two minutes for rolling-force/work calculations, using unrounded forces for work.
3. Two minutes examining a supplied table of common-speed drag and rider/motor work (or let a confident pair calculate one bike with the mentor's help).
4. One minute to predict how different attainable speeds might affect electricity demand, then check the reference runs during the separate experimentation period.

Keep the full energy accounting and the mean-moving-speed estimate as mentor evidence or an extension. A useful prompt asks how a larger bike could finish sooner while using less electricity in the Economy case and whether fitting a more powerful drive changes that answer. If the objective is an accurate pre-run battery estimate, the common-speed exercise is insufficient for the revised route. No worksheet revision is included in this investigation.

## 6. Decision for review

| Consideration | Existing limits | All 25 km/h |
|---|---|---|
| Policy consistency | Shared ceiling with lower local limits in two cities | Same effective ceiling in all four jobs |
| Sheffield sustained hill focus | Strong | Preserved, one borderline small-pack option lost |
| Manchester capacity focus | Larger chassis saves time and rolling work; Compact uses less electricity for matched builds | Capacity still saves time; Economy Large saves electricity too; stronger drive has a larger role |
| Manchester battery design | Six viable 200 Wh and nine viable 350 Wh choices | Nine viable 350 Wh choices only |
| Shared fleet | 15 feasible designs; pack sizing, price and reserve are negotiable | 9 feasible designs, all 350 Wh; viable choice shifts to chassis and drive |
| Common-speed energy calculation | Equal-speed simplification supports the observed direction in Economy comparison | Controlled insight remains valid; it reverses the simulated Economy energy ranking and substantially underpredicts demand |

The strongest argument for the existing Manchester limits is that they allow more feasible battery choices. However, the activities aim to investigate engineering decisions grounded in a credible physical model. The results provide no compelling engineering justification for the inherited local caps. A uniform 25 km/h operating ceiling is defensible because it aligns the simulated speed range with the real assistance cutoff and allows differences in mass, drag, power and payload to determine attainable speeds. The finding that the shared fleet requires the largest available battery is a valid engineering constraint. Every chassis/drive combination still offers a viable fleet design, and the nine feasible builds all remain non-dominated. The Manchester calculation should be treated as a controlled equal-speed study and the actual speed difference investigated through simulation. Recommend the uniform ceiling, retaining the current routes, catalogue and assistance cutoff, subject to explicit approval before implementation or teaching-material revisions.
