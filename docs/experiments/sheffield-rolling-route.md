# Rolling Sheffield delivery job

## Playable route

Hillsborough and Peak District are fictional 4.75 km loops. Each serves four 5 kg deliveries. A flat 200 m access road links both loops to the depot. Compact makes two outings and travels 10.3 km. Utility and Large make one outing and travel 9.9 km. Each loop closes at its starting elevation. Hillsborough gains 46 m, Peak District gains 183.25 m, and the full job gains 229.25 m on climbs. The steepest climbing segment is highlighted in purple on the schematic map.

| District | Leg lengths (km), in travel order | Elevation changes (m) | Deliver after leg |
|---|---|---|---|
| Hillsborough | 0.60, 0.45, 0.70, 0.65, 0.75, 0.65, 0.95 | +12, −7, +21, −9, +13, −12, −18 | 1, 3, 5, 6 |
| Peak District | 0.55, 0.35, 1.35, 0.45, 0.70, 0.35, 1.00 | +21, −7, +128.25, +16, −65, +18, −111.25 | 1, 2, 4, 6 |

The route uses the same components, common 80% drive efficiency, service times and v0.14 physics as the corrected mixed-route comparison. The published numerical evidence is labelled v0.15 to identify the route change. There is no imposed budget or deadline.

## Comparison with the original mixed route

Both routes have eight drops, 40 kg of cargo, the same 200 m flat access and the same outing distances. The earlier mixed route had one uniform 2% climb and one uniform 9.5% climb, each 2 km long, for 230 m of ascent. The rolling route breaks up the hills, moves some of the climbing into short rollers and locates two deliveries before the sustained climb. Consequently, the bike climbs the highlighted section with 10 kg instead of starting the steep district’s climb with 20 kg.

| All 27 builds per route | Original mixed, corrected physics | Rolling Sheffield, corrected physics |
|---|---:|---:|
| Completed | 26 | 26 |
| Projected job time | 44.68–56.91 min | 43.37–55.62 min |
| Projected battery energy | 84.45–134.25 Wh | 85.78–135.54 Wh |
| Projected reserve across all packs | −5.72 to 254.58 Wh | −6.98 to 253.26 Wh |

| Build, 250 Wh pack | Price | Mixed time | Rolling time | Mixed energy | Rolling energy | Rolling steady speed at 9.5% |
|---|---:|---:|---:|---:|---:|---:|
| Compact / Economy | £1,785 | 53.16 min | 51.62 min | 84.85 Wh | 86.19 Wh | 6.76 km/h |
| Compact / Balanced | £1,965 | 48.47 min | 47.07 min | 97.11 Wh | 98.87 Wh | 8.44 km/h |
| Compact / Performance | £2,215 | 46.15 min | 44.73 min | 102.84 Wh | 105.79 Wh | 9.81 km/h |
| Utility / Economy | £2,155 | 53.10 min | 51.72 min | 93.24 Wh | 95.20 Wh | 6.12 km/h |
| Utility / Balanced | £2,335 | 47.77 min | 46.43 min | 106.65 Wh | 109.49 Wh | 7.64 km/h |
| Utility / Performance | £2,585 | 44.76 min | 43.45 min | 115.12 Wh | 118.76 Wh | 8.89 km/h |

With Compact and 250 Wh, Performance climbs about 45% faster than Economy and cuts the job by 6.89 min, at £430 extra and 19.60 Wh more demand. Utility / Performance takes about 77 s less than Compact / Performance because it saves an outing, despite climbing more slowly. Compact saves £370 and about 13 Wh in that comparison. With Economy, their job times are nearly tied. Greater weight raises climbing force. Drive rating sets available motor power, and extra power can save time while increasing battery use because the rider contributes 95 W for less time.

On the 150 Wh pack, usable energy is 127.5 Wh. Compact / Performance retains 22.21 Wh and Utility / Performance retains 9.19 Wh. Large / Performance is projected to require 134.48 Wh and exhausts that pack, while the 250 Wh pack completes the job with 77.58 Wh to spare. All other 150 Wh builds finish. Larger packs are therefore primarily a reserve decision. If a group judges builds solely by price, time and energy among finishers, the non-dominated choices are all three Compact drives and Utility / Performance with 150 Wh. Valuing reserve can justify a larger pack at higher cost and mass.

## Steady climbing example

Use Peak District leg 3, immediately after overall delivery stop 6. It climbs 128.25 m over 1.35 km at 9.5%, with no intermediate stop and 10 kg aboard for every build. For Compact with a 250 Wh battery, total mass is **121.3 kg** (34 kg chassis + 2.3 kg battery + 75 kg rider + 10 kg cargo). With the model’s small-angle approximation, gravity along the road is **113.05 N** (121.3 × 9.81 × 0.095), and rolling resistance is **10.71 N** (121.3 × 9.81 × 0.009). Aerodynamic resistance is 0.5 × 1.225 × 0.62 × speed², with speed in m/s.

| Drive | Rider at wheel | Motor at wheel | Air resistance | Steady speed | Time at steady speed on section |
|---|---:|---:|---:|---:|---:|
| Economy | 95 W | 140 W | 1.34 N | 6.76 km/h | 711 s |
| Balanced | 95 W | 200 W | 2.09 N | 8.44 km/h | 567 s |
| Performance | 95 W | 250 W | 2.82 N | 9.81 km/h | 485 s |

A first estimate divides combined wheel power by gravity plus rolling resistance. Including air resistance gives the speeds above by solving **power = total resisting force × speed**. The model uses available wheel power subject to its torque limit. These figures describe steady motion. Actual starting capability would depend on gearing, low-speed torque, rider effort and traction. Braking and speed changes at leg boundaries are idealised, and the result is a model prediction for a fictional route.

## Reproduce and verify

Run the comparison with the shared delivery and playback engine by running:

```powershell
node scripts/investigate-sheffield-40kg.mjs
node scripts/generate-results.mjs
node scripts/export-run-table.mjs
node scripts/run-sheffield-combos.mjs
npm test
npm run build
```

The [full comparison CSV](sheffield-40kg-corrected-results.csv) contains all 27 builds for each route, including the other four exploratory variants. The [playable route table](../sheffield-all-combos-v15.md) and [CSV](../sheffield-all-combos-v15.csv) cover all 27 current Sheffield builds. The [68 kg archive](../archive/sheffield-68kg-job.json) and [v0.14 results](../sheffield-all-combos-v14.csv) preserve the former playable job. The [v0.13 exploration](sheffield-40kg-investigation.md) retains the original mixed study before the physics correction.
