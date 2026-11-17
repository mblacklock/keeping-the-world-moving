# Delivery job model v0.6

## What changed

The experiment now measures completion of a fixed delivery job, rather than one preloaded lap. Chassis capacity determines depot trips, actual carried mass, distance, loading time and battery demand. Every specialist city has 68 kg to deliver; individual stops have explicit cargo quantities. Payload is reduced after each delivery, not only at segment boundaries.

Sheffield is still the exposed visual prototype. Its 13 km, two-hill loop and 16 stop locations are retained. Melbourne and London have modelled jobs using the same engine and matching paper tables, but are not exposed in the interface yet. Their new closed circuits are 24 km / 20 stops and 8 km / 32 stops respectively. The old 74 km Melbourne and 16 km London single-load scenarios remain in `scenario.js` and all prior baseline files; those are archived scenarios, not the new job definitions.

## Allocation and operation

- `src/data/jobs.js` defines workload, circuit geometry, stops and service assumptions.
- Deliveries are assigned in route order to the current load until the next whole stop's delivery would exceed capacity. That delivery begins a new depot trip. Deliveries are not split across trips.
- This is a fixed one-way circuit. Every trip completes the circuit; there are no mid-route shortcuts or hidden route optimization. Already served stops are passed without stopping. This assumption should be reviewed if later adding route planning.
- Sheffield loads: Compact 27 / 28 / 13 kg, Utility 46 / 22 kg, Large 68 kg. All deliver the same 68 kg exactly once, with 16 total service stops across the whole job.
- All three chassis remain useful: lower purchase cost versus fewer trips, less repeated distance, different climbing speeds and energy requirements. No chassis receives invented performance bonuses.
- Each leg is calculated using its actual cargo, chassis and battery mass, gradient, road cap, drag, motor and rider power. Different trips are solved independently; a single-lap time is never multiplied by trip count.
- At the depot: 120 s fixed loading setup plus 2 s/kg loaded, including the initial load.
- At a delivery: 3 s stop delay, 28 s service setup and 4 s/kg unloaded. Cargo kilograms are not treated as parcel counts.
- These service/loading figures are explicit illustrative assumptions, not measured operator data.
- A 6 W auxiliary load runs during travel, loading and deliveries. Battery charge carries across trips; no recharging, swapping or free energy at the depot. Exhaustion stops the observed experiment even if the planned job has more trips.
- Purchase budgets remain £3,400. Whole-job time targets are illustrative planning windows: Sheffield 240 min, Melbourne 360 min, London 180 min, replacing the former single-load deadlines. They do not impose artificial performance bonuses or determine the displayed ranking.

## Baseline examples

Sheffield, Balanced drive, 600 Wh battery:

| Chassis | Price | Loads | Total distance | Whole-job time | Energy |
|---|---:|---|---:|---:|---:|
| Compact | £2,235 | 27 / 28 / 13 kg | 39 km | 160.5 min | 390.7 Wh |
| Utility | £2,605 | 46 / 22 kg | 26 km | 119.3 min | 327.2 Wh |
| Large | £3,085 | 68 kg | 13 km | 75.7 min | 221.6 Wh |

The cheapest chassis needs more distance and battery capacity. The larger chassis saves job time but costs more and carries greater mass on the climb. Battery reserve uses 85% of nominal capacity. Some small-battery builds stop before the job finishes; results distinguish observed time/distance/energy from projected full-job demand. No build is automatically recommended.

## Visualization and playback

The plan, terrain and elevation dot all use circuit position. The circuit position returns to zero for the next depot load; the odometer, delivered cargo, completed stops, time and battery are cumulative. Cargo visibly loads at the depot and unloads at each served stop. The cargo drawing is scaled against the selected chassis's capacity.

Trips include explicit loading and service events. Movement uses the original acceleration time/energy approximation with a distance-conserving linear speed ramp. Battery energy is distributed over each event to preserve calculated totals; it is not a detailed instantaneous controller model. The motor instrument shows estimated mechanical wheel power. The speed ceiling remains 25 km/h with lower route caps; descents assume braking to hold the cap, with no regeneration or brake-temperature model.

## Validation and paper results

`node --test` checks capacity, assignment of every delivery exactly once, unloading mass, skipped stops, depot transitions, no battery reset, trip distance, speed limits, energy/time conservation, exhaustion and completion across 108 job configurations. It also checks the elevation/profile geometry and original 144-case v0.2 and v0.5 single-load regressions, preserving the old model reference.

`node scripts/generate-results.mjs` regenerates `tests/fixtures/delivery_job_results_v06.csv` and `docs/delivery-job-results-v06.html` together. The printable table covers all three specialist jobs. Earlier paper tables and worksheets refer to the old scenarios and must not be used as current job results. `scripts/generate-legacy-results.mjs` preserves the previous v0.5 generator.

## Remaining model limitations

- The rider is simplified as a constant 95 W source; low-speed acceleration uses the existing force approximation. Acceleration energy is still added to a steady-cruise estimate rather than integrated by a full dynamic vehicle model.
- Segment gradient changes and stopping are abrupt. The animation is an explanatory playback, not a validated vehicle dynamics simulation.
- Circuit order and allocation are fixed. Volume, parcel shape, road closures, alternative return paths, rider fatigue and loading restrictions are outside this prototype.
- A battery or chassis chosen for a job is not a safety certification. The 25 km/h operating ceiling is a scenario policy, distinct from the motor assistance cutoff. See archived notes for the source references.
- Whole-job demand, service durations and delivery quantities require review in the outreach pilot; no engagement or session-duration claims have been validated.

Original concept and numerical history are retained in the handover, previous baselines and `docs/MODEL_NOTES_v05.md`.
