# Acceleration correction — v0.14

Acceleration now covers part of each travelling leg. The remainder is calculated at the steady operating point. The previous model counted the whole distance at cruising speed and then added part of the acceleration time and the full motor work of the ramp. Near force-limited steady speeds, long ramps could distort the energy estimate and the ranking of drives.

| Job | Completed builds, v0.13 → v0.14 | Change in projected total and moving time (min) | Change in projected battery use (Wh) |
|---|---:|---:|---:|
| Milton Keynes, rolling Route 0 | 27 → 27 | +0.02 to +0.03 | −30.93 to −8.60 |
| Sheffield, previous 68 kg route | 17 → 19 | +0.09 to +0.13 | −31.68 to −14.32 |
| Provisional Greater Manchester | 15 → 16 | +0.10 to +0.14 | −80.38 to −3.16 |
| Provisional London | 25 → 27 | +0.09 to +0.11 | −64.85 to −3.60 |

These ranges cover all 27 configurations per job. Stationary service is unchanged, so the full-job and moving-time differences are equal. Projected reserve increases by the same number of watt-hours as the energy savings. Battery-exhausted runs stop at the modelled exhaustion point. Projected full-job figures are retained for comparing demands.

Sheffield gains Compact / Economy / 150 Wh and Large / Performance / 250 Wh. Greater Manchester gains Large / Economy / 250 Wh. London gains Large / Balanced and Large / Performance with 150 Wh. Stronger drives still improve journey time for matched Sheffield builds, while energy rankings reflect route conditions, mass, speed and motor work. No energy ordering is imposed.

The steady-speed, torque and efficiency assumptions are retained. The model still abstracts braking and gear choice, uses a near-rest force approximation and switches to steady travel within 0.5% of target speed. It does not predict whether a laden bike can start on a steep hill.

Full-precision evidence: [specialist jobs v0.13](../all-runs-v13.csv), [specialist jobs v0.14](../all-runs-v14.csv), [rolling Milton Keynes v0.13](milton-keynes-route-0-rolling-v13.csv), [rolling Milton Keynes v0.14](milton-keynes-route-0-results.csv).
