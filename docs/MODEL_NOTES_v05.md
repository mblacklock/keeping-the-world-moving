# Model review and prototype notes

## Numerical baseline

Physics v0.3 makes the operating ceiling and assistance cutoff explicit. Sheffield uses the v0.5 controlled-speed two-hill loop; the original route and CSV remain in the handover. Tests reproduce all 144 original outcomes using the original route data and all 144 current outcomes using `tests/fixtures/all_design_results_v05.csv`. The other 108 route/configuration outcomes are unchanged. Numerical tolerance is 1e-8.

Current Sheffield loop, compact chassis / 300 Wh battery:

| Drive | Price | Journey | Energy | Usable reserve |
|---|---:|---:|---:|---:|
| Economy | £1,810 | 65.78 min | 143.38 Wh | 111.62 Wh |
| Balanced | £1,990 | 60.03 min | 142.16 Wh | 112.84 Wh |
| Hill-focused | £2,240 | 56.91 min | 147.70 Wh | 107.30 Wh |

The original values were 67.50 / 60.57 / 57.44 minutes and 193.75 / 206.82 / 181.44 Wh respectively. Lower energy use follows removal of the original net 275 m ascent, not any change to motor efficiency or physics. Returning to depot elevation makes the route physically closed and changes the energy trade-offs substantially; review this in the next pilot.

The current seven segments are: 3 km at +1%, 2 km at +9.5%, 2 km at −6%, 1.5 km at +5%, 1.5 km at −5%, 1 km at −2%, and the 2 km empty return at −4%. The first summit at 5 km is 220 m above depot level, the valley at 7 km is 100 m, and the second summit at 8.5 km is 175 m. The second hill starts with 12 kg of cargo aboard. Total distance remains 13 km, cargo 26 kg, delivery stops 16, time target 76 min and budget £3,400. Signed elevation changes sum to zero. These are fictional illustrative slopes, not surveyed streets.

Run `node scripts/generate-results.mjs` after an intentional route/model change to regenerate both the CSV baseline and `docs/sheffield-results-v05.html`, a printable 36-design paper-results table. Inspect the changes before accepting a new baseline. Archived handover worksheets still describe v0.2 and should not be paired with the loop as current numerical references; use the new table.

Exact results are produced by the model and CSV export, rather than hard-coded into the UI.

## Playback assumptions

- The plan is a schematic closed loop, with position interpolated from route distance within each segment. It is not a street map and is not drawn to scale. The side view shows the current segment's gradient, exaggerated fourfold in slope for visibility. The plan, current terrain, elevation-profile dot, wheel motion, cargo and instruments are driven by the same playback sample. The elevation profile is integrated from the actual segment gradients and distances; it returns to zero at the depot.
- Stops are evenly spaced inside each segment. Their real positions are not specified in v0.2.
- Each segment's travel and acceleration penalties are divided among its stops. A linear speed ramp is chosen so its distance integral and elapsed time exactly reproduce the aggregate model.
- Stop duration distributes segment drop-off service time evenly among stops and adds the original three-second stop delay. Drop quantities are modelled cargo kilograms; no parcel count is inferred.
- Battery energy is distributed uniformly over each moving leg, including the model's acceleration energy. The trace conserves segment energy but is not an instantaneous electrical-power simulation. The motor instrument shows estimated mechanical wheel power; it is not the derivative of the battery trace.
- Battery percentage refers to the 85% **usable** allowance, not nominal nameplate charge. Exhausting it stops playback; reserve never appears as negative charge.
- Cargo mass is updated at segment boundaries, as in the original physics, rather than after individual visual stops. This approximation is retained explicitly.
- Slowest speed in results means slowest segment cruising speed, excluding stops and acceleration.
- The model assumes no regenerative braking.

## Questions for review

1. Rider power is held at 95 W, with an artificial 0.9 m/s low-speed force denominator during acceleration. The steady-speed solver has a 0.2 m/s lower bound. These are approximations, not a full rider/controller model.
2. Acceleration energy is added on top of steady travel energy; v0.2 uses a simplified distance/time correction. The visual trace conserves this accounting rather than silently replacing the physics.
3. Auxiliary power is charged for steady travel only, not delivery service and all acceleration time. Consider correcting this together with the baseline and paper tables in a later model version.
4. Should battery depletion later transition to rider-only travel? Currently the experiment stops when the model's usable electric allowance runs out.
5. Does selecting chassis, drive and battery feel like creating a bike? Review the visible experience before adding further design variables.
6. Is a full-route run at 120× (roughly half a minute) useful for noticing the steep hill and delivery stops? Timing needs a real user pilot.

## Change log

- Added modular source, dependency-free local server and reproducible hosted/standalone builds.
- Added fictional Sheffield elevation profile, configurable cargo bike, moving wheels and delivery markers.
- Added run, pause/resume, replay, speed control and live measurements.
- Added two-run comparison and session CSV export.
- Retained source teaching materials and the archived numerical model outcomes.
- Added Sheffield v0.3 depot-to-depot loop, empty return and synchronized schematic plan / current-gradient animations.
- Regenerated baseline and matching printable results; physics formulas unchanged.

## Route v0.4 update

Added a separate 1.5 km climb at 5%, with descents between and after the two significant hills. Preserved the 13 km loop, 16 stops, 26 kg deliveries, 9.5% main climb and 2 km empty return. Physics unchanged. The previous loop's baseline and paper table remain as v0.3; the current baseline/table are v0.4. Added a third synchronized visualization: full-route elevation with a moving position dot below the current-terrain view.


## Speed policy v0.5 / physics v0.3

The company operating ceiling is 25 km/h. This is an illustrative fleet policy, not a universal safe speed or a general legal bicycle speed limit. Sheffield retains 21–22 km/h caps on other stretches; the three main descents now allow 25 km/h instead of 23. Rider braking is assumed to hold the applicable cap; braking effort and brake temperatures are not simulated, and no energy is recovered.

Motor assistance has a separate 25 km/h cutoff. This uses the conventional rounded modelling value for the UK EAPC assistance threshold; GOV.UK specifies 15.5 mph. The policy and assistance cutoff happen to have the same number but have different meanings. The motor wheel-power function and acceleration energy respect that cutoff. The archived routes remain numerically unchanged because their caps were already below the threshold.

Sources: [GOV.UK EAPC rules](https://www.gov.uk/electric-bike-rules), [TfL cargo-bike operations guidance](https://tfl.gov.uk/cdn/static/cms/documents/cargo-bike-guidance-july-2024-acc.pdf). The sources inform the distinction between assistance regulation and operational safety; the 25 km/h operating ceiling is our scenario assumption.

The status display now distinguishes a controlled, speed-capped descent from a descent where motor assistance is unnecessary. It does not infer that the rider has stopped pedalling. The instrument area shows the current segment's cap. Compared with v0.4, compact/300 Wh economy, balanced and hill builds change from 66.89/61.15/58.03 to 65.78/60.03/56.91 min. Energy changes from 143.21/141.93/147.43 to 143.38/142.16/147.70 Wh, reflecting the original acceleration-energy approximation as well as shorter downhill travel. Current CSV and paper results are v0.5; v0.4 outputs are retained.
