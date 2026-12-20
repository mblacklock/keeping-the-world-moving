# Greater Manchester route and energy investigation at 25 km/h

**20 December 2026 · Approved investigation · v0.21 speed-only control / v0.22 adopted route · unchanged v0.14 physics and Catalogue B**

## Approved route

**Shorten the three Manchester districts from 6 km to 4 km each and depot access from 3 km to 2 km each way, retaining 72 kg, the 18 delivery stops and the existing gradient patterns.** This proportionally scales the travelling distances to two-thirds of their original lengths. It preserves the relative advantage of chassis capacity and the characteristic repeated canal access, while giving every chassis a feasible 200 Wh Economy build. Seven 200 Wh options (all Compact and Utility drives plus Large / Economy) and nine 350 Wh options yield 16 finishers. There are 16 shared-fleet finishers and nine non-dominated fleet specifications on the existing price, time and energy objectives.

On Economy / 350 Wh, Compact would travel 24 km in 82.64 min using 149.59 Wh, and Large would travel 16 km in 64.86 min using 140.86 Wh. Large saves 8 km, 17.78 min and 8.73 Wh (5.8%) despite greater rolling and aerodynamic forces. Both finish with at least 147.91 Wh usable reserve. A simplified energy balance at distinct physically achievable representative cruise speeds predicts a similar 9.47 Wh saving, although it underestimates absolute demand by around 10% for both bikes. The result offers the requested engineering insight without imposing an artificial speed restriction.

The initial access-only sweep shows that **no 1–3 km variant with the original 6 km district loops meets both the 200 Wh choice and the desired Economy energy ordering**. The secondary proportional geometry change was therefore investigated and has been approved. If district distance must stay fixed, prefer 1 km access for battery choice and accept that Large / Economy consumes more electricity than Compact / Economy. Section 3 evaluates the shorter-district alternatives and a topography sensitivity check.

**Implementation status.** The 4 km districts / 2 km access fixed-grade geometry is now implemented as v0.22. The shared 25 km/h operating ceiling, separate assistance cutoff, component catalogue and physics are unchanged. Earlier scenario files and numerical references are retained. Learning materials and printable evidence use the approved route.

## 1. Approved speed policy and numerical scope

All current edges now take their limit from `SPEED_POLICY.maxKmh` (25 km/h). The former restrictions on Sheffield's climbing edges and access and Manchester's districts and access have been removed. The existing physics still determines attainable cruising speed and acceleration from mass, resistance, gradient and available rider/motor power. `assistCutoffKmh` is a separate 25 km/h bound on electrical assistance. The solver can display 25 km/h for the limiting assisted operating point just below cutoff. Milton Keynes and London's existing numerical results remain identical.

| City | Before policy approval | Implemented v0.21, unchanged geometry | Effect on teaching |
|---|---:|---:|---|
| Milton Keynes | 27 finishers | 27 | Introductory ride unchanged |
| Sheffield | 22 | 21 | Steady 9.5% climb unchanged for all 27 builds; one borderline 125 Wh Performance build now exhausts charge |
| Greater Manchester | 15 | 9 | 350 Wh needed for all builds with 3 km access and 6 km districts |
| London | 19 | 19 | Existing acceleration and mass investigation unchanged |
| Shared fleet | 15 | 9 | Manchester remains the binding city |

The [speed-policy investigation](speed-ceiling-investigation.md) gives the earlier 216 runs and comparative rationale. The speed-only implementation has a new [v0.21 specialist baseline](../all-runs-v21.csv), [Sheffield results](../sheffield-all-combos-v21.md), [fleet results](fleet-results-v21.md) and [engineering review](../ENGINEERING_REVIEW-v21.md). Old v0.20 jobs for [Sheffield](../archive/sheffield-v20-job.json) and [Manchester](../archive/greater-manchester-v20-job.json), and their fixtures and result tables, are preserved.

### Method

- Primary sweep: five access lengths (1, 1.5, 2, 2.5 and 3 km each way), three unchanged 6 km districts, 27 catalogue combinations per variant. The 0.1% access gradient and −0.6% to +0.5% district gradients remain unchanged. The sensitivity of holding the 3 m access elevation difference fixed is also tested.
- Secondary sweep: 12 combinations of district lengths (3.5, 4, 4.5 and 5 km each) and access (2, 2.5 and 3 km each way). Preserve three districts, 24 kg per district, six equally spaced 4 kg drops in each district and every existing gradient. Shortening the legs scales elevation changes proportionally, consistent with a shorter fictional road sharing the same grade pattern. A separate test preserves all original elevation changes for the preferred geometry, increasing gradients by 50%.
- Each job uses the production delivery planner, physics and playback. Compact carries 24 + 24 + 24 kg in three outings, Utility 48 + 24 kg in two, and Large 72 kg in one. Geometry changes are process-local. No charging at reloads. The other three city results stay fixed at the approved v0.21 policy.
- Nominal battery capacities are 125, 200 and 350 Wh, with 106.25, 170 and 297.5 Wh usable. Completion requires returning to depot. Full-job time, energy and signed margin are projections for failed jobs. Observed time, distance and delivery stop at exhaustion (battery consumption then equals usable capacity, reserve is zero).
- Non-dominated comparisons include finishers only and minimise purchase price, full-job time and electrical demand. The fleet uses price and the four individual city times and demands separately, and requires completion in all four. Additional Pareto flags include greater usable reserve locally or greater minimum reserve across the fleet. No completion target or arbitrary extra reserve threshold is used.

[Full-precision numerical results](manchester-access-25kmh-results.csv) include all 27 builds for every candidate. The `terrain` field distinguishes `fixedGrades` (the primary and secondary sweeps) from `fixedRises` (sensitivity). This is 135 primary runs, 324 secondary runs and 135 sensitivity runs, 594 Manchester evaluations in total. Filter by `districtKm`, `accessKm` and `terrain`. Each row includes completion, projected and observed times, energy, signed margin, reserve, distance, outings, cargo delivered, minimum steady speed, and local/fleet feasibility and frontier flags. The CSV uses the established F01–F27 build IDs. Binding city IDs are `mk`, `a` (Sheffield), `b` (Manchester) and `c` (London); the binding field for failed fleets indicates the first exhausted job when reserve is tied at zero. Use binding-city conclusions only among viable fleets.

Run `node scripts/investigate-manchester-access.mjs` from the repository root to reproduce the CSV and the detailed reference-calculation summary. The script uses the archived v0.21 Manchester job as its geometry control, restores the live job in memory and only writes the investigation evidence file.

## 2. Primary investigation — vary access only

With district length fixed at 6 km, trip distances are `18 + 6a`, `18 + 4a` and `18 + 2a` km for Compact, Utility and Large respectively, with `a` in km. These formulas expose the extra access travel from lower cargo capacity.

| Access each way (km) | Compact / Utility / Large km | Finishers | 125 / 200 / 350 Wh finishers | Fleet finishers | Local / fleet frontier counts |
|---:|---|---:|---|---:|---|
| 1 | 24 / 22 / 20 | 13 | 0 / 4 / 9 | 13 | 9 / 9 |
| 1.5 | 27 / 24 / 21 | 11 | 0 / 2 / 9 | 11 | 9 / 9 |
| 2 | 30 / 26 / 22 | 9 | 0 / 0 / 9 | 9 | 9 / 9 |
| 2.5 | 33 / 28 / 23 | 9 | 0 / 0 / 9 | 9 | 9 / 9 |
| 3 | 36 / 30 / 24 | 9 | 0 / 0 / 9 | 9 | 8 / 9 |

Across early variants, the 200 Wh finishers are F02, F05, F08 (three Compact drives) and F11 (Utility / Economy) at 1 km, and F02 and F05 (Compact / Economy and Balanced) at 1.5 km. The latter two have reserves of 4.35 and 0.06 Wh respectively, demonstrating borderline viability. At 2 km and above, even the lowest-demand 200 Wh design exceeds 170 Wh usable. No 125 Wh build finishes, and all 350 Wh builds finish at every length.

The following ranges refer to confirmed finishers in each variant. The full CSV also contains projections and observed exhaustion for every other build.

| Access (km) | Whole-job time (min) | Battery demand (Wh) | Remaining usable reserve (Wh) |
|---:|---:|---:|---:|
| 1 | 68.81–82.68 | 148.67–229.11 | 5.55–148.12 |
| 1.5 | 71.21–89.88 | 165.65–239.78 | 0.06–131.04 |
| 2 | 73.61–97.08 | 183.53–250.45 | 47.05–113.97 |
| 2.5 | 76.01–104.28 | 197.70–261.12 | 36.38–99.80 |
| 3 | 78.41–111.48 | 205.86–271.78 | 25.72–91.64 |

### Economy chassis comparison at 350 Wh

The reference builds complete in all five cases, so the results isolate the delivery and capacity trade-offs at a common drive and battery mass.

| Access (km) | Compact time / Wh | Utility time / Wh | Large time / Wh | Large saves time vs Compact (min) | Large saves electricity vs Compact (Wh) |
|---:|---|---|---|---:|---:|
| 1 | 82.68 / 149.38 | 77.94 / 164.86 | 75.67 / 173.23 | 7.01 | −23.85 |
| 1.5 | 89.88 / 166.46 | 82.86 / 178.95 | 78.38 / 181.39 | 11.50 | −14.93 |
| 2 | 97.08 / 183.53 | 87.79 / 193.05 | 81.08 / 189.55 | 16.00 | −6.02 |
| 2.5 | 104.28 / 200.60 | 92.71 / 207.15 | 83.78 / 197.70 | 20.50 | +2.90 |
| 3 | 111.48 / 217.68 | 97.64 / 221.25 | 86.49 / 205.86 | 24.99 | +11.82 |

The access-only sweep shows the opposing effects. Shorter access reduces unnecessary travel and electricity, especially for Compact. It also removes much of the advantage enjoyed by Large, which already travels the fewest access legs. Comparing Economy bikes, the simulated energy crossover is approximately 2.34 km access each way (interpolation between the 2 and 2.5 km cases). The Compact / Economy / 200 Wh energy limit is around 1.63 km using the same interpolation. There is no overlap between those regions with 6 km districts. Greater Manchester still teaches capacity and cost/turnaround at 1 km; however, the intended example of lower overall battery consumption for Large/Economy is lost.

| Access (km) | Local non-dominated finishers (price/time/energy) | Fleet non-dominated finishers |
|---:|---|---|
| 1 | F02 F05 F08 F11 F15 F18 F21 F24 F27 | Same |
| 1.5 | F02 F05 F09 F12 F15 F18 F21 F24 F27 | Same |
| 2 | F03 F06 F09 F12 F15 F18 F21 F24 F27 | Same |
| 2.5 | F03 F06 F09 F12 F15 F18 F21 F24 F27 | Same |
| 3 | F03 F06 F12 F15 F18 F21 F24 F27 | Also F09 |

When reserve is added to the primary local/fleet objectives, the 1 and 1.5 km frontiers grow to 13 and 11 respectively. At 2 and 2.5 km they stay at nine. At 3 km they stay at eight locally and nine fleet-wide. Manchester is the lowest-reserve job for every fleet finisher at every tested access length.

## 3. Secondary investigation — shorter districts with meaningful access

The access-only results motivated reducing delivery-road distance as a credible geometry change. It lowers energy demand for every build while preserving the relative significance of reaching a district from the depot. Each district still delivers 24 kg to six evenly spaced locations. The longest battery-limited challenge remains Manchester, distinct from London's much denser stop-start activity and Sheffield's steep terrain. The table includes the 12 secondary cases and reports both the battery choice and the Economy / 350 Wh energy advantage, calculated from full-job projections of confirmed finishers.

| District length (km each) | Access (km each way) | 125 / 200 / 350 Wh finishers | Fleet finishers | Local frontier count | Large Economy energy saving vs Compact (Wh) |
|---:|---:|---|---:|---:|---:|
| 3.5 | 2 | 0 / 8 / 9 | 17 | 8 | 12.43 |
| 3.5 | 2.5 | 0 / 6 / 9 | 15 | 7 | 21.34 |
| 3.5 | 3 | 0 / 2 / 9 | 11 | 7 | 30.26 |
| **4** | **2** | **0 / 7 / 9** | **16** | **8** | **8.73** |
| 4 | 2.5 | 0 / 4 / 9 | 13 | 7 | 17.64 |
| 4 | 3 | 0 / 1 / 9 | 10 | 7 | 26.56 |
| 4.5 | 2 | 0 / 5 / 9 | 14 | 7 | 5.04 |
| 4.5 | 2.5 | 0 / 1 / 9 | 10 | 7 | 13.95 |
| 4.5 | 3 | 0 / 1 / 9 | 10 | 7 | 22.87 |
| 5 | 2 | 0 / 3 / 9 | 12 | 7 | 1.35 |
| 5 | 2.5 | 0 / 0 / 9 | 9 | 8 | 10.27 |
| 5 | 3 | 0 / 0 / 9 | 9 | 8 | 19.18 |

All 12 secondary variants have a nine-build fleet frontier on the price and per-city time/energy objectives. The variant-specific identities and reserve-inclusive frontiers are in the CSV. All viable Manchester configurations in these cases also complete the other three cities, and Manchester leaves their minimum reserve.

### Why prefer 4 km districts with 2 km access?

This is the proportional two-thirds scale of the original 6 km / 3 km geometry. The distance ratio between chassis is unchanged. Compact, Utility and Large cover 24, 20 and 16 km, still make three, two and one depot outings, and all serve the same 72 kg and 18 stops. Manchester remains the longer travelling job than either London (12.2–12.4 km and 48 stops) or Sheffield (9.9–10.3 km and eight stops), preserving the specialist distinctions.

The narrower 3.5 km / 2 km option is also defensible, with 17 finishers and a 12.43 Wh Economy saving. However, it shortens Manchester closer to London and gives Large / Balanced a 200 Wh finish, while Large / Performance is only 0.96 Wh short. The 4 km / 2.5 km variant gives greater Economy saving but only four 200 Wh finishers, one with only 0.14 Wh reserve. The proportional 4 km / 2 km variant leaves the original access-to-district distance ratio intact with a meaningful energy and battery trade-off. This is a choice based on geometry and teaching emphasis rather than the number of failures alone.

### Full matched comparisons at 4 km / 2 km

The nine 350 Wh reference configurations make a complete 3×3 design comparison. The 200 Wh margin column uses the lighter 200 Wh version of the same chassis and drive; positive indicates a finisher with that pack and negative indicates projected shortage, not actual negative energy.

| Chassis / drive | Distance (km) | Time (min), 350 Wh | Demand (Wh), 350 Wh | Reserve (Wh), 350 Wh | Demand (Wh), 200 Wh | 200 Wh margin (Wh) |
|---|---:|---:|---:|---:|---:|---:|
| Compact / Economy | 24 | 82.64 | 149.59 | 147.91 | 148.85 | +21.15 |
| Compact / Balanced | 24 | 81.81 | 153.72 | 143.78 | 152.88 | +17.12 |
| Compact / Performance | 24 | 81.48 | 155.16 | 142.34 | 154.31 | +15.69 |
| Utility / Economy | 20 | 72.87 | 151.48 | 146.02 | 151.10 | +18.90 |
| Utility / Balanced | 20 | 70.58 | 167.52 | 129.98 | 166.85 | +3.15 |
| Utility / Performance | 20 | 70.13 | 169.93 | 127.57 | 169.20 | +0.80 |
| Large / Economy | 16 | 64.86 | 140.86 | 156.64 | 140.67 | +29.33 |
| Large / Balanced | 16 | 60.87 | 172.94 | 124.56 | 172.62 | −2.62 |
| Large / Performance | 16 | 59.18 | 187.21 | 110.29 | 186.72 | −16.72 |

For this geometry, Large / Economy is the minimum-energy Manchester finisher (F20, 200 Wh, 140.67 Wh) and Large / Performance / 350 Wh is the fastest (59.18 min). Large / Economy / 200 Wh costs £2,605, £850 more than Compact / Economy / 200 Wh, but saves 17.81 min and 8.18 Wh and has greater reserve. Large / Performance costs £525 more than Large / Economy / 200 Wh, saves another 5.62 min and needs the largest battery. Utility retains a middle position, with one fewer depot trip than Compact. Utility / Performance's 0.80 Wh reserve on 200 Wh and Large / Balanced's 2.62 Wh shortage are borderline results. Both battery-exhausted 200 Wh Large versions deliver all 72 kg, but stop short of the depot. Balanced stops at 15.71/16 km and Performance at 14.13/16 km. All 125 Wh packs are insufficient (minimum projected demand 140.55 Wh); 200 Wh has seven finishers and reserve from 0.80 to 29.33 Wh; 350 Wh has nine finishers and reserve from 110.29 to 156.64 Wh.

The eight local non-dominated finishers are F02, F05, F11, F14, F17, F20, F24 and F27. F08 (Compact / Performance / 200 Wh) is now locally dominated by F11 (Utility / Economy / 200 Wh), which is cheaper (£2,125 vs £2,185), faster (72.81 vs 81.47 min) and lower demand (151.10 vs 154.31 Wh). It retains a valuable performance advantage in other cities and is on the fleet frontier. Adding local reserve grows the frontier to 14 designs; F08 and F09 (its 350 Wh counterpart) remain dominated by the corresponding Utility / Economy options.

### Topography sensitivity

A fictional route can be shortened by moving a depot along a gradient (fixed grade) or by retaining its original elevation difference over a shorter distance (fixed rise). A separate five-variant sensitivity retains all original edge elevation changes and thus increases the corresponding slopes. These are additional experiments only. The 6 km / 3 km control is identical under both assumptions and is already in the main sweep.

| District km | Access km | Finishers with fixed rises | Fixed-rise Compact Economy Wh | Fixed-rise Large Economy Wh |
|---:|---:|---:|---:|---:|
| 6 | 1 | 13 | 149.19 | 173.46 |
| 6 | 1.5 | 10 | 166.66 | 181.54 |
| 6 | 2 | 9 | 183.70 | 189.65 |
| 6 | 2.5 | 9 | 200.70 | 197.75 |
| 4 | 2 | 16 | 148.75 | 140.72 |

The main recommendation survives this modelling choice. The access-only sweep still has no variant satisfying both objectives. The suggested 4 km / 2 km geometry still has seven 200 Wh and nine 350 Wh finishers and Large / Economy saves 8.03 Wh. Retaining grades is preferred so that travel distances change without increasing the district's climbing demands. Its access rises 2 m and the original district elevation changes scale to two-thirds of their existing values.

## 4. Shared-fleet challenge at the preferred geometry

The common-bike requirement remains demanding, with 16 of 27 specifications completing every city. All nine 350 Wh builds and seven of nine 200 Wh builds complete all four. Every fleet finisher has its lowest usable reserve in Manchester. The 125 Wh pack remains insufficient everywhere in the fleet comparison due to Manchester.

| Nominal pack | Existing 25 km/h / 6 km districts / 3 km access | Proposed 4 km districts / 2 km access |
|---|---|---|
| 125 Wh | 0/9 | 0/9 |
| 200 Wh | 0/9 | 7/9 (all Compact, all Utility, Large / Economy) |
| 350 Wh | 9/9 | 9/9 |
| **Total** | **9/27** | **16/27** |

The seven 200 Wh finishers purchase additional reserve for £95 by fitting 350 Wh. For instance, F17 Utility / Performance has 0.80 Wh minimum reserve at £2,555, while F18 has 127.57 Wh at £2,650 and remains highly competitive in Sheffield (43.64 min) and London (64.04 min). The non-dominated fleet designs (price, individual city times and energy) are F02, F05, F08, F11, F14, F17, F20, F24 and F27. All 16 feasible fleet builds are non-dominated when minimum reserve is valued. The set of viable specifications thus restores the battery-versus-price/headroom discussion.

| Example viable fleet build | Price | Manchester time (min) | Manchester demand (Wh) | Minimum usable reserve (Wh) | Nominal energy floor at simulated pack mass (Wh) |
|---|---:|---:|---:|---:|---:|
| F02 Compact / Economy / 200 Wh | £1,755 | 82.61 | 148.85 | 21.15 | 175.12 |
| F08 Compact / Performance / 200 Wh | £2,185 | 81.47 | 154.31 | 15.69 | 181.54 |
| F11 Utility / Economy / 200 Wh | £2,125 | 72.81 | 151.10 | 18.90 | 177.77 |
| F17 Utility / Performance / 200 Wh | £2,555 | 70.12 | 169.20 | 0.80 | 199.06 |
| F18 Utility / Performance / 350 Wh | £2,650 | 70.13 | 169.93 | 127.57 | 199.91 |
| F20 Large / Economy / 200 Wh | £2,605 | 64.80 | 140.67 | 29.33 | 165.49 |
| F21 Large / Economy / 350 Wh | £2,700 | 64.86 | 140.86 | 156.64 | 165.72 |
| F27 Large / Performance / 350 Wh | £3,130 | 59.18 | 187.21 | 110.29 | 220.25 |

Nominal energy floor = binding demand / 0.85 at the simulated pack's mass. This is a useful sizing calculation, not a prescription for a different battery. The group can discuss additional reserve without imposing an uncalibrated threshold. The cheapest viable fleet design is once again £1,755 (F02), and the default Compact/Economy/200 Wh can now finish all four. F17 remains the fastest Sheffield and London finisher, but with only 0.80 Wh binding-job reserve. A group prioritising Manchester might choose F20 for a fast and energy-efficient job, or F27 for maximum turnaround. Each gives up other advantages of lighter or cheaper bikes in the wider network.

## 5. Mechanical energy balance — Compact and Large Economy / 350 Wh

### Reference cruising speeds independently derived from available power

The calculation uses representative, level-road cruising conditions. A different physically achievable speed for each chassis follows from the steady power balance `P = v × (Crr × m × g + ½ × ρ × CdA × v²)`, compared against available rider and motor power. Use a 75 kg rider, 3 kg battery, representative cargo equal to half the initial outing load, Crr = 0.009, g = 9.81 m/s² and air density 1.225 kg/m³. Chassis CdA is 0.62 m² for Compact and 0.93 m² for Large. Representative mass is 124 and 180 kg respectively, exactly matching distance-weighted mass because of the symmetric load/unload geometry. Available Economy motor power at these speeds is 140 W (torque limit is inactive), with 95 W rider power, giving 235 W just below the assistance cutoff.

| Power-balance check | Compact | Large |
|---|---:|---:|
| Representative mass (kg) | 124 | 180 |
| Representative flat steady target (km/h) | 25.00 from below | 22.35 |
| Full-load flat target (km/h) | 25.00 from below | 21.49 |
| Full-load 0.1% depot access target (km/h) | 25.00 from below | 20.92 |
| **Selected reference cruising speed (m/s)** | **6.9** | **6.1** |
| Equivalent (km/h) | 24.84 | 21.96 |
| Required wheel power at representative mass, level (W) | 200.29 | 226.24 |
| Required motor wheel power after rider contribution (W) | 105.29 | 131.24 |
| Maximum required wheel power at chosen speed over actual loaded grades (W) | 246.05 | 283.44 |
| Actual minimum steady target (km/h), fixed grades | 24.28 | 19.86 |
| Actual average moving speed (km/h), preferred route | 23.94 | 20.71 |

The selected speeds round down the physically possible nominal flat cruise targets to convenient SI inputs. They are below the assistance cutoff, and both builds can sustain their individual reference at representative mass on level road. Compact can sustain its speed on 38 of 42 movement legs (22.67 of 24 km). Large can sustain its speed on 19 of 38 movement legs (8 of 16 km), including the −0.2% fifth Salford edge while carrying 56 kg. Large cannot sustain 6.1 m/s when fully loaded on level ground (245.62 W would be required), or during many climbs. Compact also slows on some climbs. These are representative **cruise speeds**, not a prescribed route speed, constant moving average, or claim of feasibility on every segment. Actual average moving speeds are lower because of gradients, payload changes and acceleration. The simplified estimate uses independent physical reference points, so the comparison is predictive before the detailed outcomes are observed.

An all-segment guarantee would require reducing the representative speeds to about 24.28 and 19.86 km/h or lower. For example, at 24 and 19.8 km/h both have a steady target at least as fast throughout the fixed-grade route (max required wheel powers 229.72 and 233.76 W). But using those slower speeds on the entire recommended route predicts 121.38 and 94.76 Wh respectively, underestimating the actual demand and exaggerating the energy saving (26.62 instead of 8.73 Wh). The flat reference better represents the operating conditions and is preferred for the estimate.

### Worked simplified calculation for the recommended route

Distance is 24 km for Compact and 16 km for Large. Both use a 350 Wh pack (297.5 Wh usable) and Economy drive. Ignore changes in grade, starts/stops and wind for wheel work at this stage. Model the 95 W rider contribution during travelling time only. Auxiliary power is 6 W including stationary time (22.5 min Compact, 18.5 min Large). Motor efficiency remains 80%. Use metres, seconds, newtons, joules and watts in formulas. Convert kJ to Wh by dividing by 3.6.

- Rolling resistance `Frr = Crr × m × g`.
- Aerodynamic drag `Fd = ½ × ρ × CdA × v²`.
- Rolling and drag work `Wrr = Frr × d` and `Wd = Fd × d`; total resisting work `W = Wrr + Wd`.
- Moving time `t = d / v`; rider work `Wrider = 95 × t`.
- Motor work `Wmotor = W − Wrider`; estimated battery energy in Wh is `Wmotor/(0.80 × 3600) + 6 × (t + tservice)/3600`.

| Calculation | Compact | Large |
|---|---:|---:|
| Representative mass (kg) | 34 + 3 + 75 + 12 = 124 | 66 + 3 + 75 + 36 = 180 |
| Distance (m) | 24,000 | 16,000 |
| Reference speed (m/s) | 6.9 | 6.1 |
| Rolling resistance (N) | 10.95 | 15.89 |
| Aerodynamic drag (N) | 18.08 | 21.20 |
| Total resisting force (N) | 29.03 | 37.09 |
| Rolling work (kJ) | 262.75 | 254.28 |
| Drag work (kJ) | 433.92 | 339.13 |
| Total resisting work (kJ) | 696.67 | 593.41 |
| Moving time (min) | 57.97 | 43.72 |
| Rider work (kJ) | 330.43 | 249.18 |
| Motor mechanical work (kJ) | 366.23 | 344.23 |
| Motor electrical energy (Wh) | 127.16 | 119.52 |
| Auxiliary electrical energy (Wh) | 8.05 | 6.22 |
| **Estimated battery energy (Wh)** | **135.21** | **125.74** |
| Estimated whole-job time (min) | 80.47 | 62.22 |

Large experiences 45.2% more rolling force and 17.2% more aerodynamic resistance at these representative speeds (27.8% more combined force). It travels 33.3% fewer kilometres, giving 3.2% less rolling work and 21.8% less drag work. Consequently it requires approximately 103 kJ less total resisting work even though its shorter journey leaves about 81 kJ less rider contribution. The motor needs about 22 kJ less mechanical work, so the battery estimate is **9.47 Wh lower (7.0%)** on Large. This is the desired chassis-capacity insight and now includes the contribution of speed and rider effort.

### Validation against each route variant

Using the two independently selected reference speeds for the original 6 km districts gives:

| Access each way (km) | Analytical Compact / Large Wh | Analytical Large saving (Wh) | Simulated Compact / Large Wh | Simulated Large saving (Wh) |
|---:|---|---:|---|---:|
| 1 | 135.21 / 156.72 | −21.51 | 149.38 / 173.23 | −23.85 |
| 1.5 | 151.83 / 164.46 | −12.63 | 166.46 / 181.39 | −14.93 |
| 2 | 168.45 / 172.21 | −3.75 | 183.53 / 189.55 | −6.02 |
| 2.5 | 185.07 / 179.95 | +5.12 | 200.60 / 197.70 | +2.90 |
| 3 | 201.69 / 187.69 | +14.00 | 217.68 / 205.86 | +11.82 |
| **2 (preferred, 4 km districts)** | **135.21 / 125.74** | **+9.47** | **149.59 / 140.86** | **+8.73** |

The analytical comparison correctly predicts the sign of the energy difference for every access-only variant and for all 12 secondary fixed-grade variants, including the recommended proportional change. The error in the predicted difference for the access-only sweep is about 2.2–2.3 Wh, for the secondary variants 0.27–1.50 Wh, and 0.74 Wh for the preferred geometry. This is a useful relative-energy prediction for the specified Economy builds, with a known approximation in absolute battery sizing. Small differences around the crossover remain sensitive to the reference speeds, terrain and the model assumptions.

### Full simulated work balance for 4 km districts / 2 km access

| Model result | Compact | Large |
|---|---:|---:|
| Rolling work (kJ) | 262.75 | 254.28 |
| Aerodynamic work (kJ) | 420.75 | 324.27 |
| Net gradient work with changing cargo (kJ) | 3.27 | 3.27 |
| Integrated positive kinetic-energy gain (kJ) | 62.21 | 68.48 |
| Total wheel demand (kJ) | 748.98 | 650.29 |
| Rider work (kJ) | 341.97 | 263.29 |
| Motor work (kJ) | 407.01 | 387.00 |
| Motor electrical energy (Wh) | 141.32 | 134.38 |
| Auxiliary electrical energy (Wh) | 8.26 | 6.49 |
| **Battery demand (Wh)** | **149.59** | **140.86** |
| Whole-job time (min) | 82.64 | 64.86 |
| Moving time (min) | 60.14 | 46.36 |
| Usable reserve (Wh) | 147.91 | 156.64 |

These values are summed over the recorded model's travelling events and acceleration steps. The integration uses start-speed resistance per acceleration step and steady-state cruise over the rest. Rider work follows from the same step force balance. The calculation conserves wheel work and reproduces the simulated electrical demand (motor work / efficiency plus auxiliaries). All routes return to their starting elevation, yet the model's net grade work can be positive due to changing payload. Braking is idealised and regenerates no electricity. The positive kinetic gain is integrated during acceleration, with no deduction for kinetic energy lost in braking. The model handoff near steady speed is an approximation.

The simplified battery estimate underpredicts Compact by 14.38 Wh (9.6%) and Large by 15.12 Wh (10.7%). The idealised cruise work overestimates model aerodynamic work, but the model uses additional mechanical work in accelerating after deliveries and moving cargo through gradients. The resulting motor work and battery demand are greater despite additional rider contribution. Relative errors largely cancel for this controlled chassis comparison, but the absolute estimates must not be used to certify a 200 Wh completion or to generalise to other builds without checking modelled capacity, speed and acceleration. The difference in the simulated Economy result is a modest 5.8% and represents this fictional job and model. Changes to road conditions or rider input could change it.

### Is the full calculation accessible in eight minutes?

The existing specialist calculation slot allocates one minute to the mentor intervention and seven minutes to student work. Calculating the entire power balance from scratch to derive each cruise speed, then calculating two separate energy balances, would likely exceed seven minutes. Derive and verify the cruising speeds in the mentor evidence. Supply those inputs rather than letting students calculate the cubic power equation.

A structured comparison is plausible in seven minutes if the two students split the bikes and share their results. This is a teaching design judgement and still needs rehearsal.

| Time | Activity |
|---:|---|
| 1 min (existing intervention) | Mentor connects force, speed and work to design decisions. |
| 1 min | Each student computes one bike's travel distance and representative mass. Share supplied or rounded speeds and drag areas. |
| 2 min | Calculate rolling and aerodynamic forces, then their combined work over the route. |
| 2 min | Calculate rider work from supplied speed and distance, deduct it from mechanical work, then estimate motor electricity using 80% efficiency and the Wh conversion. |
| 1 min | Add the supplied or calculated auxiliary energy (approximately 8 and 6 Wh) and compare the two estimates. |
| 1 min | Predict which bike uses less electricity and identify how a heavier bike can reduce consumption. Compare the full simulated results during the separate experimentation phase. |

For mixed confidence, prefill drag forces and auxiliary estimates while students calculate rolling force, combined work, rider contribution and battery demand. The suggested worksheet need not ask for drag work and rolling work separately if time is tight, though the mentor has both contributions in this report. Evaluating acceleration energy explicitly remains optional mentor evidence, keeping London's primary kinetic-energy challenge distinct. The aim is a useful comparative energy prediction followed by evidence and explanation, with absolute battery feasibility verified by simulation.

## 6. Approval and implementation

The **4 km / 2 km geometry** is approved, retaining the viable 200/350 Wh choices and the higher-capacity energy comparison. The access-only options fail to meet both together; the proportional shortening preserves the previous route structure and satisfies both numerically under either terrain interpretation tested. The secondary exploration also identifies 3.5 km / 2 km as a viable alternative if more small-pack flexibility matters. The preferred solution retains a longer Manchester job and has a clear physical basis in scaling the fictional route. The numerical evidence still leaves eight local and nine fleet non-dominated specifications, with stronger drives and cost/headroom trade-offs remaining meaningful.

Implemented in v0.22. See the [current specialist results](../all-runs-v22.md) and [fleet results](fleet-results-v22.md), and the independent regression against the 27 approved investigation rows. The v0.21 speed-only baseline remains available for comparison.
