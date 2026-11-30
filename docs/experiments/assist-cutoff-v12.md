# Assistance cutoff correction · v0.11 to v0.12

The shared solver now balances cruising power immediately below the 25 km/h assistance cutoff. For the first Milton Keynes leg with Compact / Economy / 150 Wh, wheel demand is 209.70 W. Rider power remains 95 W and recorded motor power increases from 0 to 114.70 W. The existing cutoff turns assistance off at 25 km/h itself. A rounded speed display can show 25.0 at the assisted limiting point.

## All 108 configurations

Ranges cover 27 configurations per job. Completion counts indicate whether the battery lasts for the whole job. Time, energy and reserve describe the projected full job even for a build that stops early. Negative reserve is the shortfall against usable capacity. Old moving times for the three specialist jobs subtract stationary time from the retained v0.11 total because the loading and service durations are identical in both versions.

| Job | Finishes before → after | Total min, both versions | Moving min, both versions | Energy Wh before → after | Reserve Wh before → after |
|---|---:|---:|---:|---:|---:|
| Milton Keynes, exploratory | 27 → 27 | 19.92–21.56 | 12.42–14.06 | 9.47–84.90 → 35.66–84.90 | 42.80–330.39 → 42.80–303.96 |
| Sheffield | 17 → 17 | 64.71–82.87 | 43.64–65.80 | 149.68–218.69 → same | −89.85–185.77 → same |
| Greater Manchester, provisional | 22 → 14 | 84.31–110.37 | 65.17–87.24 | 101.73–290.55 → 146.00–290.55 | −161.97–236.73 → −161.97–192.05 |
| London, provisional | 25 → 25 | 50.60–60.22 | 25.26–30.89 | 59.38–144.31 → same | −15.99–279.66 → same |

Per-build total and moving times agree to rounding precision across all four jobs. Sheffield and London also agree on energy and reserve to rounding precision. Unfinished runs in Greater Manchester can now stop sooner because they consume the usable charge faster.

- **Milton Keynes.** Reported demand increases by up to 48.51 Wh. Compact / Economy / 150 Wh still takes 12.75 min moving and 20.25 min overall. Demand changes from 12.10 to 40.35 Wh and reserve falls from 115.40 to 87.15 Wh (90.5% to 68.4% of usable charge). The three Compact / 150 Wh drive choices still form the non-dominated set on cost, projected time and battery energy. Performance still saves about 20 seconds over Economy at £430 higher purchase price. The advantage in modelled battery consumption depends on assumed drive efficiencies and acceleration.
- **Sheffield.** All nine 150 Wh builds still exhaust the pack, eight of nine 250 Wh builds finish and all nine 400 Wh builds finish. Compact / Economy remains the lowest-demand choice with a given battery size, and Compact / Performance remains the quickest projected choice with a given battery size.
- **Greater Manchester.** No 150 Wh build now completes, down from five. Five of nine 250 Wh builds complete, down from eight. All nine 400 Wh builds still complete. The eight lost finishers are Compact with all three drives at 150 Wh, Utility with Balanced or Performance at 150 Wh, Utility / Economy at 250 Wh, and Large with Balanced or Performance at 250 Wh. The fastest *finishing* build shifts from Large / Performance / 250 Wh to Large / Performance / 400 Wh. Compact / Performance / 150 Wh still has the smallest projected demand, which now exceeds its usable battery capacity. Demand increases by up to 87.98 Wh.
- **London.** The same 25 builds finish and the relative time and energy comparisons are stable to rounding precision.

## Baseline and remaining limits

The v0.12 baseline records the new physics. Route identifiers and geometry versions still describe the same routes. Historical v0.11 evidence remains available for comparison, and the v0.2 and v0.5 regression checks exercise the frozen legacy calculation.

| Evidence | Before | After |
|---|---|---|
| Specialist regression fixtures | [v0.11](../../tests/fixtures/delivery_job_results_v11.csv) | [v0.12](../../tests/fixtures/delivery_job_results_v12.csv) |
| Specialist runs, including observed outcomes | [v0.11](../all-runs-v11.csv) | [v0.12](../all-runs-v12.csv) |
| Sheffield detail | [v0.11](../sheffield-all-combos-v11.md) | [v0.12](../sheffield-all-combos-v12.md) |
| Printable evidence | [v0.11](../../learning/paper/delivery-job-results-v11.html) | [v0.12](../../learning/paper/delivery-job-results-v12.html) |
| Milton Keynes exploration | [Original CSV](milton-keynes-route-0-before-cutoff.csv) | [Current report and CSV](milton-keynes-route-0.md) |

The assisted limiting point represents ideal speed regulation near an abrupt cutoff. Real controller taper and rapid switching are outside this model. Acceleration still uses a low-speed force approximation and adds time and energy to the steady cruise estimate. The playback charge trace interpolates event energy, while the motor gauge shows estimated instantaneous mechanical power. The separate Sheffield starting, torque and gearing investigation remains open. [Model notes](../MODEL_NOTES.md)
