# Common-bike numerical results — v0.20

Reproduce from the project root with `node scripts/investigate-fleet.mjs`. The script checks all 108 runs against the approved specialist fixtures and the unchanged Milton Keynes reference. Each city starts with the same selected specification and a fresh charge. Times are rounded to whole seconds for display. Energy and distance are rounded separately after the calculation.

**Actual** values are playback outcomes, ending on return to the depot or when the battery runs out. The **projected** values describe the full job even if it cannot be completed. Projected margin is usable battery capacity minus full-job energy demand. A negative margin is a shortfall. Actual reserve reaches zero in incomplete runs. An outing counts as started when loading for it begins.

## All common specifications

| Fleet build | Chassis / drive | Battery (Wh) | Price per bike | Milton Keynes | Sheffield | Greater Manchester | London | Min. actual reserve (Wh) | Worst projected margin (Wh) | All four complete |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Compact / Economy | 125 | £1,710 | Complete | Complete | Battery exhausted | Complete | 0.00 | -24.20 | No |
| F02 | Compact / Economy | 200 | £1,755 | Complete | Complete | Complete | Complete | 38.83 | 38.83 | Yes |
| F03 | Compact / Economy | 350 | £1,850 | Complete | Complete | Complete | Complete | 165.16 | 165.16 | Yes |
| F04 | Compact / Balanced | 125 | £1,890 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -25.48 | No |
| F05 | Compact / Balanced | 200 | £1,935 | Complete | Complete | Complete | Complete | 37.55 | 37.55 | Yes |
| F06 | Compact / Balanced | 350 | £2,030 | Complete | Complete | Complete | Complete | 163.87 | 163.87 | Yes |
| F07 | Compact / Performance | 125 | £2,140 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -26.09 | No |
| F08 | Compact / Performance | 200 | £2,185 | Complete | Complete | Complete | Complete | 36.90 | 36.90 | Yes |
| F09 | Compact / Performance | 350 | £2,280 | Complete | Complete | Complete | Complete | 163.23 | 163.23 | Yes |
| F10 | Utility / Economy | 125 | £2,080 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -48.49 | No |
| F11 | Utility / Economy | 200 | £2,125 | Complete | Complete | Complete | Complete | 14.66 | 14.66 | Yes |
| F12 | Utility / Economy | 350 | £2,220 | Complete | Complete | Complete | Complete | 141.19 | 141.19 | Yes |
| F13 | Utility / Balanced | 125 | £2,260 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -50.30 | No |
| F14 | Utility / Balanced | 200 | £2,305 | Complete | Complete | Complete | Complete | 12.85 | 12.85 | Yes |
| F15 | Utility / Balanced | 350 | £2,400 | Complete | Complete | Complete | Complete | 139.36 | 139.36 | Yes |
| F16 | Utility / Performance | 125 | £2,510 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -51.17 | No |
| F17 | Utility / Performance | 200 | £2,555 | Complete | Complete | Complete | Complete | 12.00 | 12.00 | Yes |
| F18 | Utility / Performance | 350 | £2,650 | Complete | Complete | Complete | Complete | 138.50 | 138.50 | Yes |
| F19 | Large / Economy | 125 | £2,560 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -72.12 | No |
| F20 | Large / Economy | 200 | £2,605 | Complete | Complete | Battery exhausted | Complete | 0.00 | -8.71 | No |
| F21 | Large / Economy | 350 | £2,700 | Complete | Complete | Complete | Complete | 118.20 | 118.20 | Yes |
| F22 | Large / Balanced | 125 | £2,740 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -80.40 | No |
| F23 | Large / Balanced | 200 | £2,785 | Complete | Complete | Battery exhausted | Complete | 0.00 | -17.13 | No |
| F24 | Large / Balanced | 350 | £2,880 | Complete | Complete | Complete | Complete | 109.58 | 109.58 | Yes |
| F25 | Large / Performance | 125 | £2,990 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -81.79 | No |
| F26 | Large / Performance | 200 | £3,035 | Complete | Complete | Battery exhausted | Complete | 0.00 | -18.54 | No |
| F27 | Large / Performance | 350 | £3,130 | Complete | Complete | Complete | Complete | 108.15 | 108.15 | Yes |

## Non-dominated results

Among finishers, a build is dominated if another costs no more, is no slower and uses no more energy on every compared job, with at least one strict improvement. The fleet applies this comparison to each city's time and energy separately. The last row also prefers more minimum actual reserve.

| Scope | Finishers | Non-dominated builds | Of those, also fleet-feasible |
| --- | --- | --- | --- |
| Milton Keynes | 27 | F01, F04, F07 | None |
| Sheffield | 22 | F01, F04, F07, F17 | F17 |
| Greater Manchester | 15 | F02, F05, F08, F11, F14, F17, F21, F24, F27 | F02, F05, F08, F11, F14, F17, F21, F24, F27 |
| London | 19 | F01, F05, F08, F14, F17 | F05, F08, F14, F17 |
| Fleet | 15 | F02, F05, F08, F11, F14, F17, F21, F24, F27 | F02, F05, F08, F11, F14, F17, F21, F24, F27 |
| Fleet including minimum reserve | 15 | F02, F03, F05, F06, F08, F09, F11, F12, F14, F15, F17, F18, F21, F24, F27 | F02, F03, F05, F06, F08, F09, F11, F12, F14, F15, F17, F18, F21, F24, F27 |

### Fleet gaps from local benchmarks

Each cell compares with the fastest local finisher for time and the lowest-energy local finisher for energy. Those two benchmarks can be different builds.

| Build | Price | Worst reserve (Wh) | Milton Keynes extra time / energy | Sheffield extra time / energy | Greater Manchester extra time / energy | London extra time / energy |
| --- | --- | --- | --- | --- | --- | --- |
| F02 | £1,755 | 38.83 | 50.1 s / 0.05 Wh | 487.0 s / 0.34 Wh | 2214.1 s / 0.00 Wh | 247.4 s / 0.29 Wh |
| F03 | £1,850 | 165.16 | 51.3 s / 0.15 Wh | 497.5 s / 0.91 Wh | 2215.0 s / 1.18 Wh | 251.3 s / 0.78 Wh |
| F05 | £1,935 | 37.55 | 17.0 s / 2.80 Wh | 218.4 s / 12.51 Wh | 2191.3 s / 1.28 Wh | 148.4 s / 8.10 Wh |
| F06 | £2,030 | 163.87 | 17.7 s / 2.93 Wh | 226.0 s / 13.17 Wh | 2191.9 s / 2.46 Wh | 150.7 s / 8.72 Wh |
| F08 | £2,185 | 36.90 | 0.4 s / 4.35 Wh | 77.2 s / 19.31 Wh | 2179.6 s / 1.93 Wh | 104.2 s / 11.32 Wh |
| F09 | £2,280 | 163.23 | 0.9 s / 4.49 Wh | 83.3 s / 20.02 Wh | 2180.0 s / 3.10 Wh | 106.0 s / 12.01 Wh |
| F11 | £2,125 | 14.66 | 79.0 s / 5.11 Wh | 492.6 s / 9.52 Wh | 1129.0 s / 24.18 Wh | 220.1 s / 12.99 Wh |
| F12 | £2,220 | 141.19 | 80.3 s / 5.21 Wh | 503.2 s / 10.05 Wh | 1130.0 s / 25.14 Wh | 224.4 s / 13.28 Wh |
| F14 | £2,305 | 12.85 | 31.1 s / 9.84 Wh | 175.9 s / 23.66 Wh | 1099.8 s / 25.98 Wh | 63.3 s / 31.41 Wh |
| F15 | £2,400 | 139.36 | 31.9 s / 9.99 Wh | 184.1 s / 24.24 Wh | 1100.4 s / 26.97 Wh | 66.1 s / 31.96 Wh |
| F17 | £2,555 | 12.00 | 12.0 s / 11.65 Wh | 0.0 s / 32.52 Wh | 1085.6 s / 26.83 Wh | 0.0 s / 36.88 Wh |
| F18 | £2,650 | 138.50 | 12.6 s / 11.80 Wh | 6.8 s / 33.14 Wh | 1086.1 s / 27.83 Wh | 1.9 s / 37.51 Wh |
| F21 | £2,700 | 118.20 | 125.7 s / 12.23 Wh | 725.6 s / 24.31 Wh | 112.4 s / 48.13 Wh | 370.4 s / 21.54 Wh |
| F24 | £2,880 | 109.58 | 62.6 s / 18.96 Wh | 361.6 s / 40.22 Wh | 20.5 s / 56.75 Wh | 162.6 s / 53.07 Wh |
| F27 | £3,130 | 108.15 | 30.6 s / 22.79 Wh | 156.9 s / 50.35 Wh | 0.0 s / 58.19 Wh | 58.7 s / 67.24 Wh |

## Milton Keynes

| Build | Outcome | Elapsed time | Consumed (Wh) | Reserve (Wh) | Outings started / planned | Travelled / planned (km) | Delivered / job (kg) | Projected job time | Projected demand (Wh) | Projected margin (Wh) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Complete | 20 min 55 sec | 29.69 | 76.56 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 55 sec | 29.69 | 76.56 |
| F02 | Complete | 20 min 56 sec | 29.75 | 140.25 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 56 sec | 29.75 | 140.25 |
| F03 | Complete | 20 min 57 sec | 29.85 | 267.65 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 57 sec | 29.85 | 267.65 |
| F04 | Complete | 20 min 22 sec | 32.39 | 73.86 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 22 sec | 32.39 | 73.86 |
| F05 | Complete | 20 min 22 sec | 32.49 | 137.51 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 22 sec | 32.49 | 137.51 |
| F06 | Complete | 20 min 23 sec | 32.63 | 264.87 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 23 sec | 32.63 | 264.87 |
| F07 | Complete | 20 min 5 sec | 33.94 | 72.31 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 5 sec | 33.94 | 72.31 |
| F08 | Complete | 20 min 6 sec | 34.04 | 135.96 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 6 sec | 34.04 | 135.96 |
| F09 | Complete | 20 min 6 sec | 34.19 | 263.31 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 6 sec | 34.19 | 263.31 |
| F10 | Complete | 21 min 24 sec | 34.76 | 71.49 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 24 sec | 34.76 | 71.49 |
| F11 | Complete | 21 min 24 sec | 34.81 | 135.19 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 24 sec | 34.81 | 135.19 |
| F12 | Complete | 21 min 26 sec | 34.91 | 262.59 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 26 sec | 34.91 | 262.59 |
| F13 | Complete | 20 min 36 sec | 39.45 | 66.80 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 36 sec | 39.45 | 66.80 |
| F14 | Complete | 20 min 37 sec | 39.53 | 130.47 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 37 sec | 39.53 | 130.47 |
| F15 | Complete | 20 min 37 sec | 39.68 | 257.82 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 37 sec | 39.68 | 257.82 |
| F16 | Complete | 20 min 17 sec | 41.24 | 65.01 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 17 sec | 41.24 | 65.01 |
| F17 | Complete | 20 min 17 sec | 41.34 | 128.66 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 17 sec | 41.34 | 128.66 |
| F18 | Complete | 20 min 18 sec | 41.50 | 256.00 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 18 sec | 41.50 | 256.00 |
| F19 | Complete | 22 min 9 sec | 41.80 | 64.45 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 22 min 9 sec | 41.80 | 64.45 |
| F20 | Complete | 22 min 10 sec | 41.85 | 128.15 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 22 min 10 sec | 41.85 | 128.15 |
| F21 | Complete | 22 min 11 sec | 41.92 | 255.58 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 22 min 11 sec | 41.92 | 255.58 |
| F22 | Complete | 21 min 6 sec | 48.49 | 57.76 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 6 sec | 48.49 | 57.76 |
| F23 | Complete | 21 min 7 sec | 48.55 | 121.45 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 7 sec | 48.55 | 121.45 |
| F24 | Complete | 21 min 8 sec | 48.65 | 248.85 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 21 min 8 sec | 48.65 | 248.85 |
| F25 | Complete | 20 min 35 sec | 52.26 | 53.99 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 35 sec | 52.26 | 53.99 |
| F26 | Complete | 20 min 35 sec | 52.34 | 117.66 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 35 sec | 52.34 | 117.66 |
| F27 | Complete | 20 min 36 sec | 52.48 | 245.02 | 1 / 1 | 5.00 / 5.00 | 24.00 / 24 | 20 min 36 sec | 52.48 | 245.02 |

## Sheffield

| Build | Outcome | Elapsed time | Consumed (Wh) | Reserve (Wh) | Outings started / planned | Travelled / planned (km) | Delivered / job (kg) | Projected job time | Projected demand (Wh) | Projected margin (Wh) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Complete | 51 min 41 sec | 85.36 | 20.89 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 41 sec | 85.36 | 20.89 |
| F02 | Complete | 51 min 47 sec | 85.70 | 84.30 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 47 sec | 85.70 | 84.30 |
| F03 | Complete | 51 min 58 sec | 86.26 | 211.24 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 58 sec | 86.26 | 211.24 |
| F04 | Complete | 47 min 14 sec | 97.44 | 8.81 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 47 min 14 sec | 97.44 | 8.81 |
| F05 | Complete | 47 min 19 sec | 97.87 | 72.13 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 47 min 19 sec | 97.87 | 72.13 |
| F06 | Complete | 47 min 26 sec | 98.53 | 198.97 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 47 min 26 sec | 98.53 | 198.97 |
| F07 | Complete | 44 min 54 sec | 104.24 | 2.01 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 44 min 54 sec | 104.24 | 2.01 |
| F08 | Complete | 44 min 57 sec | 104.67 | 65.33 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 44 min 57 sec | 104.67 | 65.33 |
| F09 | Complete | 45 min 3 sec | 105.37 | 192.13 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 45 min 3 sec | 105.37 | 192.13 |
| F10 | Complete | 51 min 46 sec | 94.54 | 11.71 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 51 min 46 sec | 94.54 | 11.71 |
| F11 | Complete | 51 min 53 sec | 94.88 | 75.12 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 51 min 53 sec | 94.88 | 75.12 |
| F12 | Complete | 52 min 3 sec | 95.40 | 202.10 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 52 min 3 sec | 95.40 | 202.10 |
| F13 | Battery exhausted | 41 min 42 sec | 106.25 | 0.00 | 1 / 1 | 8.33 / 9.90 | 35.00 / 40 | 46 min 31 sec | 108.67 | -2.42 |
| F14 | Complete | 46 min 36 sec | 109.02 | 60.98 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 36 sec | 109.02 | 60.98 |
| F15 | Complete | 46 min 44 sec | 109.60 | 187.90 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 44 sec | 109.60 | 187.90 |
| F16 | Battery exhausted | 35 min 11 sec | 106.25 | 0.00 | 1 / 1 | 7.53 / 9.90 | 30.00 / 40 | 43 min 36 sec | 117.49 | -11.24 |
| F17 | Complete | 43 min 40 sec | 117.87 | 52.13 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 43 min 40 sec | 117.87 | 52.13 |
| F18 | Complete | 43 min 47 sec | 118.50 | 179.00 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 43 min 47 sec | 118.50 | 179.00 |
| F19 | Battery exhausted | 50 min 39 sec | 106.25 | 0.00 | 1 / 1 | 8.34 / 9.90 | 35.00 / 40 | 55 min 29 sec | 108.83 | -2.58 |
| F20 | Complete | 55 min 35 sec | 109.15 | 60.85 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 55 min 35 sec | 109.15 | 60.85 |
| F21 | Complete | 55 min 46 sec | 109.66 | 187.84 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 55 min 46 sec | 109.66 | 187.84 |
| F22 | Battery exhausted | 39 min 3 sec | 106.25 | 0.00 | 1 / 1 | 7.20 / 9.90 | 30.00 / 40 | 49 min 29 sec | 124.63 | -18.38 |
| F23 | Complete | 49 min 33 sec | 124.99 | 45.01 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 49 min 33 sec | 124.99 | 45.01 |
| F24 | Complete | 49 min 42 sec | 125.58 | 171.92 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 49 min 42 sec | 125.58 | 171.92 |
| F25 | Battery exhausted | 34 min 32 sec | 106.25 | 0.00 | 1 / 1 | 6.98 / 9.90 | 30.00 / 40 | 46 min 6 sec | 134.71 | -28.46 |
| F26 | Complete | 46 min 10 sec | 135.09 | 34.91 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 10 sec | 135.09 | 34.91 |
| F27 | Complete | 46 min 17 sec | 135.71 | 161.79 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 17 sec | 135.71 | 161.79 |

## Greater Manchester

| Build | Outcome | Elapsed time | Consumed (Wh) | Reserve (Wh) | Outings started / planned | Travelled / planned (km) | Delivered / job (kg) | Projected job time | Projected demand (Wh) | Projected margin (Wh) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Battery exhausted | 97 min 43 sec | 106.25 | 0.00 | 3 / 3 | 27.97 / 36.00 | 52.00 / 72 | 124 min 32 sec | 130.45 | -24.20 |
| F02 | Complete | 124 min 32 sec | 131.17 | 38.83 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 124 min 32 sec | 131.17 | 38.83 |
| F03 | Complete | 124 min 33 sec | 132.34 | 165.16 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 124 min 33 sec | 132.34 | 165.16 |
| F04 | Battery exhausted | 96 min 50 sec | 106.25 | 0.00 | 3 / 3 | 27.76 / 36.00 | 52.00 / 72 | 124 min 9 sec | 131.73 | -25.48 |
| F05 | Complete | 124 min 9 sec | 132.45 | 37.55 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 124 min 9 sec | 132.45 | 37.55 |
| F06 | Complete | 124 min 10 sec | 133.63 | 163.87 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 124 min 10 sec | 133.63 | 163.87 |
| F07 | Battery exhausted | 96 min 24 sec | 106.25 | 0.00 | 3 / 3 | 27.66 / 36.00 | 52.00 / 72 | 123 min 57 sec | 132.34 | -26.09 |
| F08 | Complete | 123 min 58 sec | 133.10 | 36.90 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 123 min 58 sec | 133.10 | 36.90 |
| F09 | Complete | 123 min 58 sec | 134.27 | 163.23 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 123 min 58 sec | 134.27 | 163.23 |
| F10 | Battery exhausted | 72 min 30 sec | 106.25 | 0.00 | 2 / 2 | 19.74 / 30.00 | 48.00 / 72 | 106 min 26 sec | 154.74 | -48.49 |
| F11 | Complete | 106 min 27 sec | 155.34 | 14.66 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 106 min 27 sec | 155.34 | 14.66 |
| F12 | Complete | 106 min 28 sec | 156.31 | 141.19 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 106 min 28 sec | 156.31 | 141.19 |
| F13 | Battery exhausted | 71 min 30 sec | 106.25 | 0.00 | 2 / 2 | 19.51 / 30.00 | 48.00 / 72 | 105 min 57 sec | 156.55 | -50.30 |
| F14 | Complete | 105 min 58 sec | 157.15 | 12.85 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 105 min 58 sec | 157.15 | 12.85 |
| F15 | Complete | 105 min 58 sec | 158.14 | 139.36 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 105 min 58 sec | 158.14 | 139.36 |
| F16 | Battery exhausted | 71 min 2 sec | 106.25 | 0.00 | 2 / 2 | 19.40 / 30.00 | 48.00 / 72 | 105 min 43 sec | 157.42 | -51.17 |
| F17 | Complete | 105 min 44 sec | 158.00 | 12.00 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 105 min 44 sec | 158.00 | 12.00 |
| F18 | Complete | 105 min 44 sec | 159.00 | 138.50 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 105 min 44 sec | 159.00 | 138.50 |
| F19 | Battery exhausted | 50 min 5 sec | 106.25 | 0.00 | 1 / 1 | 12.57 / 24.00 | 40.00 / 72 | 89 min 26 sec | 178.37 | -72.12 |
| F20 | Battery exhausted | 85 min 36 sec | 170.00 | 0.00 | 1 / 1 | 22.59 / 24.00 | 72.00 / 72 | 89 min 28 sec | 178.71 | -8.71 |
| F21 | Complete | 89 min 30 sec | 179.30 | 118.20 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 89 min 30 sec | 179.30 | 118.20 |
| F22 | Battery exhausted | 45 min 30 sec | 106.25 | 0.00 | 1 / 1 | 11.70 / 24.00 | 36.00 / 72 | 87 min 57 sec | 186.65 | -80.40 |
| F23 | Battery exhausted | 80 min 23 sec | 170.00 | 0.00 | 1 / 1 | 21.22 / 24.00 | 72.00 / 72 | 87 min 58 sec | 187.13 | -17.13 |
| F24 | Complete | 87 min 58 sec | 187.92 | 109.58 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 87 min 58 sec | 187.92 | 109.58 |
| F25 | Battery exhausted | 45 min 1 sec | 106.25 | 0.00 | 1 / 1 | 11.61 / 24.00 | 36.00 / 72 | 87 min 37 sec | 188.04 | -81.79 |
| F26 | Battery exhausted | 79 min 27 sec | 170.00 | 0.00 | 1 / 1 | 21.00 / 24.00 | 72.00 / 72 | 87 min 37 sec | 188.54 | -18.54 |
| F27 | Complete | 87 min 38 sec | 189.35 | 108.15 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 87 min 38 sec | 189.35 | 108.15 |

## London

| Build | Outcome | Elapsed time | Consumed (Wh) | Reserve (Wh) | Outings started / planned | Travelled / planned (km) | Delivered / job (kg) | Projected job time | Projected demand (Wh) | Projected margin (Wh) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Complete | 68 min 5 sec | 98.99 | 7.26 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 68 min 5 sec | 98.99 | 7.26 |
| F02 | Complete | 68 min 8 sec | 99.29 | 70.71 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 68 min 8 sec | 99.29 | 70.71 |
| F03 | Complete | 68 min 12 sec | 99.77 | 197.73 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 68 min 12 sec | 99.77 | 197.73 |
| F04 | Battery exhausted | 66 min 14 sec | 106.25 | 0.00 | 2 / 2 | 12.31 / 12.40 | 40.00 / 40 | 66 min 27 sec | 106.72 | -0.47 |
| F05 | Complete | 66 min 29 sec | 107.09 | 62.91 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 66 min 29 sec | 107.09 | 62.91 |
| F06 | Complete | 66 min 31 sec | 107.72 | 189.78 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 66 min 31 sec | 107.72 | 189.78 |
| F07 | Battery exhausted | 63 min 46 sec | 106.25 | 0.00 | 2 / 2 | 11.85 / 12.40 | 39.17 / 40 | 65 min 43 sec | 109.95 | -3.70 |
| F08 | Complete | 65 min 44 sec | 110.31 | 59.69 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 65 min 44 sec | 110.31 | 59.69 |
| F09 | Complete | 65 min 46 sec | 111.00 | 186.50 | 2 / 2 | 12.40 / 12.40 | 40.00 / 40 | 65 min 46 sec | 111.00 | 186.50 |
| F10 | Battery exhausted | 64 min 37 sec | 106.25 | 0.00 | 1 / 1 | 11.52 / 12.20 | 38.33 / 40 | 67 min 38 sec | 111.81 | -5.56 |
| F11 | Complete | 67 min 40 sec | 111.98 | 58.02 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 67 min 40 sec | 111.98 | 58.02 |
| F12 | Complete | 67 min 45 sec | 112.27 | 185.23 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 67 min 45 sec | 112.27 | 185.23 |
| F13 | Battery exhausted | 52 min 16 sec | 106.25 | 0.00 | 1 / 1 | 9.61 / 12.20 | 31.67 / 40 | 65 min 2 sec | 130.09 | -23.84 |
| F14 | Complete | 65 min 4 sec | 130.40 | 39.60 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 65 min 4 sec | 130.40 | 39.60 |
| F15 | Complete | 65 min 6 sec | 130.95 | 166.55 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 65 min 6 sec | 130.95 | 166.55 |
| F16 | Battery exhausted | 49 min 45 sec | 106.25 | 0.00 | 1 / 1 | 9.22 / 12.20 | 30.83 / 40 | 63 min 59 sec | 135.51 | -29.26 |
| F17 | Complete | 64 min 0 sec | 135.87 | 34.13 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 64 min 0 sec | 135.87 | 34.13 |
| F18 | Complete | 64 min 2 sec | 136.50 | 161.00 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 64 min 2 sec | 136.50 | 161.00 |
| F19 | Battery exhausted | 62 min 38 sec | 106.25 | 0.00 | 1 / 1 | 10.68 / 12.20 | 35.83 / 40 | 70 min 4 sec | 120.20 | -13.95 |
| F20 | Complete | 70 min 6 sec | 120.32 | 49.68 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 70 min 6 sec | 120.32 | 49.68 |
| F21 | Complete | 70 min 11 sec | 120.53 | 176.97 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 70 min 11 sec | 120.53 | 176.97 |
| F22 | Battery exhausted | 47 min 8 sec | 106.25 | 0.00 | 1 / 1 | 8.38 / 12.20 | 27.50 / 40 | 66 min 37 sec | 151.51 | -45.26 |
| F23 | Complete | 66 min 39 sec | 151.72 | 18.28 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 66 min 39 sec | 151.72 | 18.28 |
| F24 | Complete | 66 min 43 sec | 152.06 | 145.44 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 66 min 43 sec | 152.06 | 145.44 |
| F25 | Battery exhausted | 41 min 52 sec | 106.25 | 0.00 | 1 / 1 | 7.56 / 12.20 | 25.00 / 40 | 64 min 55 sec | 165.37 | -59.12 |
| F26 | Complete | 64 min 57 sec | 165.70 | 4.30 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 64 min 57 sec | 165.70 | 4.30 |
| F27 | Complete | 64 min 59 sec | 166.23 | 131.27 | 1 / 1 | 12.20 / 12.20 | 40.00 / 40 | 64 min 59 sec | 166.23 | 131.27 |
