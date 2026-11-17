# Delivery branches v0.7

## Purpose and network

The fixed 68 kg job is retained, but reloading no longer repeats a full delivery circuit. A shared access road joins the depot to a junction. Three delivery districts each have an outbound and return road forming a local loop back to that junction. Every district is served once. Additional depot outings repeat only the access road.

Sheffield's access road is 1 km each way at ±1% gradient. Hill district is 4 km (2 km up at 9.5%, 2 km down at 9.5%); Park district is 4 km (1.5 km up at 5%, 2.5 km down at 3%); Riverside is 3 km (1.5 km up at 1%, 1.5 km down at 1%). Each local loop closes at junction elevation, 10 m above the depot. Hill summits are 200 m and 85 m above depot level. A single outing to all districts covers 13 km.

Melbourne uses the same network structure, with 2 km access each way and 8 / 6 / 6 km local districts (24 km minimum). London uses 0.5 km access and 2.5 / 2.5 / 2 km districts (8 km minimum). Their model and paper results are updated; the interactive UI still exposes Sheffield only. All networks are fictional, schematic and not real route maps.

## Capacity and allocation assumptions

- District cargo is 26 / 24 / 18 kg, totaling 68 kg. Sheffield has 16 individual delivery stops, Melbourne 20 and London 32.
- District loads are kept together. Allocation processes districts in A/B/C order, grouping complete districts within capacity. No district is split across depot outings.
- Compact loads 26 / 24 / 18 kg in three outings; Utility takes A (26 kg), then B+C (42 kg); Large takes A+B+C (68 kg).
- This is a transparent packing policy, not an optimized dispatch solution. Alternative district order or splitting a district could change the comparison; those options are outside this iteration.
- The districts are local road loops, so the rider visits their customers and rejoins the junction. With cargo for the next district, the rider continues there directly. With the outing's deliveries finished, the rider follows the shared access road back to the depot.
- Each customer's delivery is served once. Cargo drops at the actual stop; travel and acceleration are recalculated using the current mass. No complete district is driven again just to reload.
- No artificial chassis speed bonuses or trip-count time multipliers are applied.

## Representative Sheffield results

Balanced drive, 600 Wh battery:

| Chassis | Outings | Distance | Extra depot access | Job time | Energy | Purchase |
|---|---:|---:|---:|---:|---:|---:|
| Compact | 3 | 17 km | 4 km | 80.12 min | 164.01 Wh | £2,235 |
| Utility | 2 | 15 km | 2 km | 75.66 min | 181.10 Wh | £2,605 |
| Large | 1 | 13 km | 0 km | 76.54 min | 210.67 Wh | £3,085 |

Utility is slightly faster than Large in this Sheffield example: the smaller carried load improves hill climbing enough to offset the additional depot outing. Compact is cheaper and uses less energy, but travels further and takes longer. These outcomes are calculated, not targeted winners. Melbourne and London can favour larger carrying capacity more strongly.

Compared with v0.6, Compact no longer drives 39 km and Large no longer gains an 85-minute advantage from compulsory repeated full laps. The previous prototype is preserved as a runnable standalone HTML in `docs/archive/v06/can-you-deliver.html`, with its model notes and source snapshots.

## Timing, energy and speed

The existing illustrative loading/service assumptions are unchanged: 120 s loading setup + 2 s/kg at each depot load; 3 s stop delay + 28 s service setup + 4 s/kg at each delivery. Battery charge carries over between outings. Auxiliary demand is 6 W throughout travel, loading and service. No battery swap, charging or regenerative braking occurs.

Wheel-power, drag, gradient and acceleration calculations remain physics v0.3. The 25 km/h operating ceiling and lower edge-specific caps remain separate from the assistance cutoff. Descents assume braking to hold the cap; brake temperatures and stopping distance are not modelled. Road-gradient boundaries and stops remain simplified transitions.

Battery energy is distributed across each playback event to preserve totals, rather than attempting a detailed motor/controller trace. The instrument shows estimated mechanical wheel power. Exhaustion stops the observed run; results distinguish observed outcomes from projected full-job demand.

## Views and results

The plan shows actual road branches and the access link, not a repeated global loop. Its marker follows the current edge and direction. The side view follows the current gradient. The job profile is rebuilt for the selected chassis's actual itinerary: the moving dot advances through the entire job and depot reloads are marked. The odometer, delivered cargo, completed stops and battery remain cumulative.

The comparison and CSV include total distance and extra depot-access distance. Paper tables and `tests/fixtures/delivery_job_results_v07.csv` are regenerated together with `node scripts/generate-results.mjs`. Older tables describe older scenarios and must not be used as current results.

## Review points

- District grouping and fixed order need review with a facilitator; they are not a route-optimization exercise.
- The previous whole-job time targets (240 / 360 / 180 min) and £3,400 budget are deliberately held unchanged during this geometry comparison. The time targets are now generous and should be reviewed rather than adjusted to manufacture a winning chassis.
- Every current Sheffield build has enough usable battery for this job. Larger batteries provide reserve, but do not enable additional deliveries here. The battery catalogue/workload relationship remains a design question; it has not been silently tuned to create failures.
- A constant 95 W rider and simplified acceleration remain approximations. Parcel volume, rider fatigue, road closures and alternative street choices are not modelled.
- This prototype has not been calibrated against commercial cargo bikes, piloted for engagement or validated as a full two-hour activity.

## Checks

Automated checks cover connected itineraries, matched map endpoints, closed district elevation, actual job-profile elevations, no repeated district edges, capacity, delivery allocation, cargo unloading, depot transitions, cumulative battery use, time/distance/energy conservation and the 108 current job results. Historical 144-case v0.2 and v0.5 numerical checks remain unchanged.
