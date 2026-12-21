# Current model and maths notes

Updated: 20 December 2026. Current numerical baseline v0.22 uses v0.14 physics. See [status](STATUS.md) for delivery progress and [decisions](DECISIONS.md) for the record of approved and superseded approaches.

## Scope and authority

Milton Keynes, Sheffield, Greater Manchester and London are approved and share the same interface, physics and component catalogue.

## Components

| Chassis | Frame mass kg | Cargo capacity kg | Cost | CdA m² |
|---|---:|---:|---:|---:|
| Compact | 34 | 28 | £1,250 | 0.62 |
| Utility | 47 | 48 | £1,620 | 0.74 |
| Large | 66 | 75 | £2,100 | 0.93 |

| Drive | Modelled wheel power W | Modelled torque Nm | Cost | Efficiency |
|---|---:|---:|---:|---:|
| Economy | 140 | 43 | £330 | 0.80 |
| Balanced | 200 | 65 | £510 | 0.80 |
| Performance | 250 | 90 | £760 | 0.80 |

All three drives use 80% nominal motor efficiency for cruising and acceleration. Holding efficiency constant isolates the effects of power and torque in design comparisons. A higher power rating does not imply greater efficiency. The common value is an illustrative model assumption.

`hill` remains the internal identifier for Performance. Its display name is Performance throughout the current interface and human-readable tables.

| Active job battery Wh | Mass kg | Cost | Usable energy Wh |
|---|---:|---:|---:|
| 125 | 1.4 | £130 | 106.25 |
| 200 | 2.0 | £175 | 170 |
| 350 | 3.0 | £270 | 297.5 |

Catalogue B is approved with 85% usable capacity. These are illustrative educational specifications, not commercial product data or quotations. Active job batteries live in `src/data/jobs.js`; legacy scenarios retain their original battery catalogue. There are 27 builds per job. Default Compact/Economy/200 Wh gives a runnable first experiment without labelling it a recommendation.

## Milton Keynes job and geometry

The approved Route 0 loop (route version 1.2) covers 5 km on seven equal legs of 5/7 km. The first six legs end at delivery stops. The initial grades of +0.3%, +2.0% and +0.4% bring the route to about 19.3 m above depot elevation. Four descending legs at −0.5%, −1.2%, −0.7% and −0.3% return to depot level. Each stop unloads 4 kg, with an empty final leg back to the depot. One delivery group fits every chassis and needs no shared access road. Road and company caps are 25 km/h. The route uses the approved shared components and the existing service assumptions. The route has no budget or deadline.

The production model matches all 27 [reference configurations](experiments/milton-keynes-route-0-results-v19.csv) within numerical tolerance. The [original flat reference](experiments/milton-keynes-route-0-flat-v13.csv) remains available for comparison. The map, markers and bike use the same schematic curves, with each leg taking one seventh of the displayed loop by arc length.

## Sheffield job and geometry

The job serves 40 kg at eight 5 kg stops. Hillsborough and Peak District are 4.75 km rolling loops, each serving 20 kg. A flat 200 m access road connects their common junction to the depot. Compact serves one district per outing and covers 10.3 km. Utility and Large serve both in one outing and cover 9.9 km. The route returns to depot elevation after each outing.

Hillsborough adds 46 m and Peak District adds 183.25 m of cumulative ascent. The 1.35 km, 9.5% Peak District leg begins immediately after stop 6 and carries 10 kg until the next leg. The [v0.15 route comparison](experiments/sheffield-rolling-route.md) uses the previous battery catalogue. The [current teaching inputs](#current-numerical-evidence) use Catalogue B. The current-job fixtures use v0.14 physics. The [previous 68 kg job](archive/sheffield-68kg-job.json) is archived with its numerical fixtures.

## Greater Manchester job and geometry

The approved 72 kg job uses three 4 km loops in the Old Trafford, Northern Quarter and Salford Quays delivery areas. Each loop has six 4 kg drops, the shared 25 km/h ceiling and grades between −0.6% and +0.5%. Old Trafford rolls gently, Northern Quarter builds to a longer stepped rise and descent, and Salford Quays has two rises with a shallow dip between them. Each district returns to junction elevation. The 2 km canal-side access road rises 2 m outbound, falls 2 m inbound and uses the shared 25 km/h ceiling. Compact takes three outings for 24 km, Utility two for 20 km, and Large one for 16 km. There is no budget or deadline. The [approved investigation](experiments/manchester-access-25kmh-investigation.md) develops the mechanical energy balance including rolling and drag work, moving time, rider contribution, motor efficiency and auxiliary power. Its representative flat cruise speeds are 6.9 and 6.1 m/s for Compact and Large with Economy / 350 Wh. This full balance is retained in the internal numerical investigation. The approved student calculation uses those two builds to estimate rolling force and rolling work from representative mass and total distance. See [v0.22 results](all-runs-v22.md).

## London delivery job

The two fictional 6 km loops each have 24 drops of 5/6 kg, with 40 kg across the job. The flat 100 m depot access joins both districts. Compact travels 12.4 km in two outings. Utility and Large travel 12.2 km in one. Mild positive and negative grades cancel across each district. The 25 km/h operating ceiling applies throughout. See the [approved investigation](experiments/london-investigation.md#revised-distance-study) for how acceleration overhead, cruising, loading and delivery service contribute to job duration. Without a separate braking or regeneration model, each delivery launch starts from rest and no braking energy is recovered. The approved student calculation uses Utility / 200 Wh to estimate kinetic energy and acceleration times to 25 km/h using the combined wheel power of each drive and rider, including 48 accelerations. It assumes constant power and omits resistance, so actual acceleration and whole-job times differ. The [inherited London job](archive/london-provisional-job.json) and [inherited Greater Manchester job](archive/greater-manchester-provisional-job.json) remain in the archive.

## Timing and energy

- Total mass includes the 75 kg rider, selected chassis/battery and actual remaining cargo. Drive mass is not separately modelled.
- Depot loading: 120 s setup + 2 s/kg, including the initial load.
- Delivery: 3 s stop delay + 28 s service setup + 4 s/kg unloaded. Cargo kilograms are not parcel counts.
- Auxiliary load: 6 W during travel, loading and service.
- Battery charge is cumulative across outings. No charging, swapping or regenerative braking.
- Usable charge is 85% of nominal. Exhaustion stops observed playback; projected full-job demand is kept distinct from observed time, distance, energy and delivered cargo.
- Loading and service figures are illustrative assumptions, not operator observations.

All four current delivery jobs use the company operating ceiling of 25 km/h. The solver still supports lower limits for archived experiments or explicitly modelled local restrictions. It is a scenario policy, not a universal safe speed. Assistance cutoff is separately modelled at 25 km/h. The legal/operational distinction and original source references are preserved in `MODEL_NOTES_v05.md`. Descents assume rider braking to hold the cap. Brake temperature, stopping distance, traffic, weather, fatigue and degraded batteries are not simulated.

## Steady operation at the assistance cutoff

The solver chooses the fastest feasible cruise under the lower of the road limit and company ceiling. It considers rider-only operation at or above the assistance cutoff separately from the assisted range below it. Available motor power is limited by both rated power and wheel torque. Actual steady motor power covers only the part of wheel demand the rider cannot supply. The rider can ease off at a speed cap. When gravity supplies more power than rolling resistance and drag dissipate, the model assumes braking dissipates the surplus.

An abrupt cutoff can leave no steady assisted solution exactly at the boundary. For that case the model uses the limiting operating point from below. Bisection retains the feasible endpoint and returns it when the bracket has no representable midpoint. There is no prescribed speed offset or assumed controller taper. The model approximates near-cutoff regulation as steady cruising and preserves zero available motor power at the actual cutoff. The speed display can round the limiting point to 25.0 km/h.

Acceleration consumes part of the leg distance. The remaining distance alone is used to calculate cruise time and electrical energy at the steady operating point. The model integrates acceleration in steps up to 0.15 s and clips the last step at the distance boundary. Mechanical motor work is force × distance within each step, divided by drive efficiency for electrical energy. Auxiliary draw applies throughout. Playback samples the same distance, speed, power and work, including the point where usable charge runs out.

## Climbing model and limitations

The equations in `src/model/physics.js` use gravity, rolling resistance and aerodynamic drag. Constants include g=9.81, air density 1.225, rolling coefficient 0.009, wheel radius 0.34 m and rider power 95 W. Available motor wheel power is capped by power and torque. The model directly divides torque by wheel radius and omits bike gearing.

Current low-speed approximations include a 0.2 m/s lower bound in the steady-speed solver and a 0.9 m/s effective-speed floor in the acceleration force calculation. The rider is a constant-power source with an approximate low-speed force. When speed reaches 99.5% of the steady target, the remainder is treated as steady travel. This bounds the handover error and avoids spending arbitrary time approaching a force-limited equilibrium. Speed carries forward between edges and is immediately clamped to a lower target if needed. Braking at stops and reductions in speed are idealised, with no braking time or regenerative energy. The [before/after comparison](experiments/acceleration-v14.md) records the baseline changes.

The approved Sheffield investigation predicts and explains steady speed on the sustained climb by balancing rider and motor power against resisting force multiplied by speed. The three drives reach different equilibrium speeds. Starting and stalling depend on tractive force, rider effort near rest and gearing, which are outside this teaching investigation. The [decision record](DECISIONS.md#sheffield-steady-climbing-and-superseded-approaches) documents the earlier hill-start enquiry and the rejected minimum-speed requirement.

## Playback and presentation

The plan, terrain, whole-job profile and instruments share the same sampled experiment. The profile is calculated from actual travelled road edges and marks depot reloads; time/distance/energy/deliveries remain cumulative. Battery energy is distributed across events to conserve model totals; the motor instrument is estimated mechanical wheel power, not the derivative of the electrical-charge trace.

All playable cities use a common 0–160 m elevation axis above depot level. The horizontal axis spans the selected job.

The plan is schematic and not to scale. Roads are cubic curves. Delivery markers and animated position/headings use the same curve definitions, with arc-length sampling. District-end turns are smooth; the shared junction remains an intersection. The map expands vertically alongside the terrain and profile, with responsive stacking. None of this changes physical road distances or outcomes. The helmeted rider has longer hair; bike geometry changes with chassis and cargo changes with loading/unloading.

## Current numerical evidence

Under the v0.16 catalogue, 21 of 27 Sheffield builds finish. The 125 Wh pack finishes Compact / Economy, Compact / Balanced and Utility / Economy. The 200 Wh and 350 Wh packs each finish every build. Milton Keynes finishes all 27 builds. Greater Manchester completes with seven 200 Wh and nine 350 Wh builds; London has 19 finishers. Sixteen common builds finish all jobs.

| Compact with 200 Wh | Price | Job time | Demand | Reserve | Steady speed at 9.5% |
|---|---:|---:|---:|---:|---:|
| Economy | £1,755 | 51.60 min | 87.34 Wh | 82.66 Wh | 6.78 km/h |
| Balanced | £1,935 | 46.96 min | 100.48 Wh | 69.52 Wh | 8.46 km/h |
| Performance | £2,185 | 44.38 min | 108.73 Wh | 61.27 Wh | 9.84 km/h |

On the steady teaching climb, this configuration has 121.0 kg total mass including 10 kg of cargo. The model gives 112.77 N of gravitational resistance and 10.68 N of rolling resistance. The rider supplies 95 W and the modelled motors supply 140, 200 or 250 W respectively. Utility climbs more slowly than Compact with the same drive and pack. Utility / Performance finishes sooner because it takes one outing.

## Historical district-order experiment

A v0.11 order experiment compared A/B/C with A/C/B while holding the job and components constant. Compact/Balanced/250 Wh totals remain identical because the districts have separate loads. Large/Balanced/250 Wh changes from 72.98 min / 203.70 Wh to 72.29 min / 200.71 Wh. The effect is real but modest here. Utility may change district grouping too, so it is not a pure hill-order comparison. The experiment describes the earlier three-district job.

## Regeneration, checks and historical references

- `node scripts/generate-results.mjs`: current v0.22 baseline in `tests/fixtures/` and matching printable engineering tables.
- `node scripts/review-designs.mjs`: current numerical audit for the specialist cities.
- `node scripts/export-run-table.mjs`: all-job tables, including observed and projected fields in CSV.
- `node scripts/run-sheffield-combos.mjs`: Sheffield-only 27-build report/CSV.
- `node --test`: model/geometry/build checks, including original numerical regressions. Check count and last validation are in `STATUS.md`.

The old v0.2 model and CSV are preserved in `archive/handover/prototype/`; tests read that archived copy. Original handover worksheets, mentor guides and paper resources are under `archive/handover/reference/`. They need revision before teaching the current Sheffield job. Earlier versioned reports/prototypes are historical snapshots; current docs supersede their old targets and plans. A complete archive index and migration verification are in `docs/README.md` (this directory's README) and `archive/handover-manifest.csv`.
