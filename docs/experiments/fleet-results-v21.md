# Common-bike numerical results — v0.21

Reproduce from the project root with `node scripts/investigate-fleet.mjs`. The script checks all 108 runs against the approved specialist fixtures and the unchanged Milton Keynes reference. Each city starts with the same selected specification and a fresh charge. Times are rounded to whole seconds for display. Energy and distance are rounded separately after the calculation.

**Actual** values are playback outcomes, ending on return to the depot or when the battery runs out. The **projected** values describe the full job even if it cannot be completed. Projected margin is usable battery capacity minus full-job energy demand. A negative margin is a shortfall. Actual reserve reaches zero in incomplete runs. An outing counts as started when loading for it begins.

## All common specifications

| Fleet build | Chassis / drive | Battery (Wh) | Price per bike | Milton Keynes | Sheffield | Greater Manchester | London | Min. actual reserve (Wh) | Worst projected margin (Wh) | All four complete |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Compact / Economy | 125 | £1,710 | Complete | Complete | Battery exhausted | Complete | 0.00 | -109.70 | No |
| F02 | Compact / Economy | 200 | £1,755 | Complete | Complete | Battery exhausted | Complete | 0.00 | -46.60 | No |
| F03 | Compact / Economy | 350 | £1,850 | Complete | Complete | Complete | Complete | 79.82 | 79.82 | Yes |
| F04 | Compact / Balanced | 125 | £1,890 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -113.90 | No |
| F05 | Compact / Balanced | 200 | £1,935 | Complete | Complete | Battery exhausted | Complete | 0.00 | -50.88 | No |
| F06 | Compact / Balanced | 350 | £2,030 | Complete | Complete | Complete | Complete | 75.41 | 75.41 | Yes |
| F07 | Compact / Performance | 125 | £2,140 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -115.33 | No |
| F08 | Compact / Performance | 200 | £2,185 | Complete | Complete | Battery exhausted | Complete | 0.00 | -52.31 | No |
| F09 | Compact / Performance | 350 | £2,280 | Complete | Complete | Complete | Complete | 73.97 | 73.97 | Yes |
| F10 | Utility / Economy | 125 | £2,080 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -114.11 | No |
| F11 | Utility / Economy | 200 | £2,125 | Complete | Complete | Battery exhausted | Complete | 0.00 | -50.70 | No |
| F12 | Utility / Economy | 350 | £2,220 | Complete | Complete | Complete | Complete | 76.25 | 76.25 | Yes |
| F13 | Utility / Balanced | 125 | £2,260 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -135.28 | No |
| F14 | Utility / Balanced | 200 | £2,305 | Complete | Complete | Battery exhausted | Complete | 0.00 | -72.11 | No |
| F15 | Utility / Balanced | 350 | £2,400 | Complete | Complete | Complete | Complete | 54.41 | 54.41 | Yes |
| F16 | Utility / Performance | 125 | £2,510 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -137.61 | No |
| F17 | Utility / Performance | 200 | £2,555 | Complete | Complete | Battery exhausted | Complete | 0.00 | -74.47 | No |
| F18 | Utility / Performance | 350 | £2,650 | Complete | Complete | Complete | Complete | 52.00 | 52.00 | Yes |
| F19 | Large / Economy | 125 | £2,560 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -99.18 | No |
| F20 | Large / Economy | 200 | £2,605 | Complete | Complete | Battery exhausted | Complete | 0.00 | -35.59 | No |
| F21 | Large / Economy | 350 | £2,700 | Complete | Complete | Complete | Complete | 91.64 | 91.64 | Yes |
| F22 | Large / Balanced | 125 | £2,740 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -145.02 | No |
| F23 | Large / Balanced | 200 | £2,785 | Complete | Complete | Battery exhausted | Complete | 0.00 | -81.55 | No |
| F24 | Large / Balanced | 350 | £2,880 | Complete | Complete | Complete | Complete | 45.49 | 45.49 | Yes |
| F25 | Large / Performance | 125 | £2,990 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -164.40 | No |
| F26 | Large / Performance | 200 | £3,035 | Complete | Complete | Battery exhausted | Complete | 0.00 | -101.08 | No |
| F27 | Large / Performance | 350 | £3,130 | Complete | Complete | Complete | Complete | 25.72 | 25.72 | Yes |

## Non-dominated results

Among finishers, a build is dominated if another costs no more, is no slower and uses no more energy on every compared job, with at least one strict improvement. The fleet applies this comparison to each city's time and energy separately. The last row also prefers more minimum actual reserve.

| Scope | Finishers | Non-dominated builds | Of those, also fleet-feasible |
| --- | --- | --- | --- |
| Milton Keynes | 27 | F01, F04, F07 | None |
| Sheffield | 21 | F01, F04, F08, F17 | None |
| Greater Manchester | 9 | F03, F06, F12, F15, F18, F21, F24, F27 | F03, F06, F12, F15, F18, F21, F24, F27 |
| London | 19 | F01, F05, F08, F14, F17 | None |
| Fleet | 9 | F03, F06, F09, F12, F15, F18, F21, F24, F27 | F03, F06, F09, F12, F15, F18, F21, F24, F27 |
| Fleet including minimum reserve | 9 | F03, F06, F09, F12, F15, F18, F21, F24, F27 | F03, F06, F09, F12, F15, F18, F21, F24, F27 |

### Fleet gaps from local benchmarks

Each cell compares with the fastest local finisher for time and the lowest-energy local finisher for energy. Those two benchmarks can be different builds.

| Build | Price | Worst reserve (Wh) | Milton Keynes extra time / energy | Sheffield extra time / energy | Greater Manchester extra time / energy | London extra time / energy |
| --- | --- | --- | --- | --- | --- | --- |
| F03 | £1,850 | 79.82 | 51.3 s / 0.15 Wh | 495.2 s / 0.90 Wh | 1984.1 s / 11.82 Wh | 251.3 s / 0.78 Wh |
| F06 | £2,030 | 75.41 | 17.7 s / 2.93 Wh | 214.4 s / 14.09 Wh | 1932.1 s / 16.23 Wh | 150.7 s / 8.72 Wh |
| F09 | £2,280 | 73.97 | 0.9 s / 4.49 Wh | 58.0 s / 22.41 Wh | 1912.3 s / 17.67 Wh | 106.0 s / 12.01 Wh |
| F12 | £2,220 | 76.25 | 80.3 s / 5.21 Wh | 507.8 s / 9.02 Wh | 1153.4 s / 15.39 Wh | 224.4 s / 13.28 Wh |
| F15 | £2,400 | 54.41 | 31.9 s / 9.99 Wh | 187.2 s / 23.57 Wh | 970.3 s / 37.23 Wh | 66.1 s / 31.96 Wh |
| F18 | £2,650 | 52.00 | 12.6 s / 11.80 Wh | 6.9 s / 32.81 Wh | 943.0 s / 39.64 Wh | 1.9 s / 37.51 Wh |
| F21 | £2,700 | 91.64 | 125.7 s / 12.23 Wh | 732.7 s / 22.88 Wh | 484.5 s / 0.00 Wh | 370.4 s / 21.54 Wh |
| F24 | £2,880 | 45.49 | 62.6 s / 18.96 Wh | 365.8 s / 39.44 Wh | 138.2 s / 46.15 Wh | 162.6 s / 53.07 Wh |
| F27 | £3,130 | 25.72 | 30.6 s / 22.79 Wh | 160.0 s / 49.85 Wh | 0.0 s / 65.92 Wh | 58.7 s / 67.24 Wh |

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
| F01 | Complete | 51 min 30 sec | 87.00 | 19.25 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 30 sec | 87.00 | 19.25 |
| F02 | Complete | 51 min 36 sec | 87.34 | 82.66 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 36 sec | 87.34 | 82.66 |
| F03 | Complete | 51 min 46 sec | 87.91 | 209.59 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 51 min 46 sec | 87.91 | 209.59 |
| F04 | Complete | 46 min 53 sec | 100.09 | 6.16 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 46 min 53 sec | 100.09 | 6.16 |
| F05 | Complete | 46 min 58 sec | 100.48 | 69.52 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 46 min 58 sec | 100.48 | 69.52 |
| F06 | Complete | 47 min 6 sec | 101.09 | 196.41 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 47 min 6 sec | 101.09 | 196.41 |
| F07 | Battery exhausted | 39 min 42 sec | 106.25 | 0.00 | 2 / 2 | 8.75 / 10.30 | 35.00 / 40 | 44 min 19 sec | 108.33 | -2.08 |
| F08 | Complete | 44 min 23 sec | 108.73 | 61.27 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 44 min 23 sec | 108.73 | 61.27 |
| F09 | Complete | 44 min 29 sec | 109.41 | 188.09 | 2 / 2 | 10.30 / 10.30 | 40.00 / 40 | 44 min 29 sec | 109.41 | 188.09 |
| F10 | Complete | 51 min 42 sec | 95.17 | 11.08 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 51 min 42 sec | 95.17 | 11.08 |
| F11 | Complete | 51 min 48 sec | 95.51 | 74.49 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 51 min 48 sec | 95.51 | 74.49 |
| F12 | Complete | 51 min 59 sec | 96.03 | 201.47 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 51 min 59 sec | 96.03 | 201.47 |
| F13 | Battery exhausted | 41 min 33 sec | 106.25 | 0.00 | 1 / 1 | 8.31 / 9.90 | 35.00 / 40 | 46 min 25 sec | 109.65 | -3.40 |
| F14 | Complete | 46 min 30 sec | 109.99 | 60.01 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 30 sec | 109.99 | 60.01 |
| F15 | Complete | 46 min 39 sec | 110.57 | 186.93 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 39 sec | 110.57 | 186.93 |
| F16 | Battery exhausted | 34 min 57 sec | 106.25 | 0.00 | 1 / 1 | 7.48 / 9.90 | 30.00 / 40 | 43 min 27 sec | 118.82 | -12.57 |
| F17 | Complete | 43 min 31 sec | 119.20 | 50.80 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 43 min 31 sec | 119.20 | 50.80 |
| F18 | Complete | 43 min 38 sec | 119.81 | 177.69 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 43 min 38 sec | 119.81 | 177.69 |
| F19 | Battery exhausted | 50 min 39 sec | 106.25 | 0.00 | 1 / 1 | 8.34 / 9.90 | 35.00 / 40 | 55 min 27 sec | 109.06 | -2.81 |
| F20 | Complete | 55 min 33 sec | 109.38 | 60.62 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 55 min 33 sec | 109.38 | 60.62 |
| F21 | Complete | 55 min 44 sec | 109.89 | 187.61 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 55 min 44 sec | 109.89 | 187.61 |
| F22 | Battery exhausted | 38 min 58 sec | 106.25 | 0.00 | 1 / 1 | 7.19 / 9.90 | 30.00 / 40 | 49 min 24 sec | 125.51 | -19.26 |
| F23 | Complete | 49 min 29 sec | 125.86 | 44.14 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 49 min 29 sec | 125.86 | 44.14 |
| F24 | Complete | 49 min 37 sec | 126.45 | 171.05 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 49 min 37 sec | 126.45 | 171.05 |
| F25 | Battery exhausted | 34 min 23 sec | 106.25 | 0.00 | 1 / 1 | 6.97 / 9.90 | 30.00 / 40 | 46 min 0 sec | 135.86 | -29.61 |
| F26 | Complete | 46 min 4 sec | 136.23 | 33.77 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 4 sec | 136.23 | 33.77 |
| F27 | Complete | 46 min 11 sec | 136.85 | 160.65 | 1 / 1 | 9.90 / 9.90 | 40.00 / 40 | 46 min 11 sec | 136.85 | 160.65 |

## Greater Manchester

| Build | Outcome | Elapsed time | Consumed (Wh) | Reserve (Wh) | Outings started / planned | Travelled / planned (km) | Delivered / job (kg) | Projected job time | Projected demand (Wh) | Projected margin (Wh) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Battery exhausted | 53 min 46 sec | 106.25 | 0.00 | 2 / 3 | 16.96 / 36.00 | 32.00 / 72 | 111 min 25 sec | 215.95 | -109.70 |
| F02 | Battery exhausted | 86 min 57 sec | 170.00 | 0.00 | 3 / 3 | 27.66 / 36.00 | 52.00 / 72 | 111 min 27 sec | 216.60 | -46.60 |
| F03 | Complete | 111 min 29 sec | 217.68 | 79.82 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 111 min 29 sec | 217.68 | 79.82 |
| F04 | Battery exhausted | 52 min 46 sec | 106.25 | 0.00 | 2 / 3 | 16.70 / 36.00 | 32.00 / 72 | 110 min 35 sec | 220.15 | -113.90 |
| F05 | Battery exhausted | 84 min 35 sec | 170.00 | 0.00 | 3 / 3 | 27.32 / 36.00 | 48.00 / 72 | 110 min 36 sec | 220.88 | -50.88 |
| F06 | Complete | 110 min 37 sec | 222.09 | 75.41 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 110 min 37 sec | 222.09 | 75.41 |
| F07 | Battery exhausted | 52 min 22 sec | 106.25 | 0.00 | 2 / 3 | 16.59 / 36.00 | 32.00 / 72 | 110 min 16 sec | 221.58 | -115.33 |
| F08 | Battery exhausted | 84 min 2 sec | 170.00 | 0.00 | 3 / 3 | 27.18 / 36.00 | 48.00 / 72 | 110 min 16 sec | 222.31 | -52.31 |
| F09 | Complete | 110 min 17 sec | 223.53 | 73.97 | 3 / 3 | 36.00 / 36.00 | 72.00 / 72 | 110 min 17 sec | 223.53 | 73.97 |
| F10 | Battery exhausted | 48 min 2 sec | 106.25 | 0.00 | 1 / 2 | 13.56 / 30.00 | 44.00 / 72 | 97 min 31 sec | 220.36 | -114.11 |
| F11 | Battery exhausted | 75 min 42 sec | 170.00 | 0.00 | 2 / 2 | 22.51 / 30.00 | 56.00 / 72 | 97 min 33 sec | 220.70 | -50.70 |
| F12 | Complete | 97 min 38 sec | 221.25 | 76.25 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 97 min 38 sec | 221.25 | 76.25 |
| F13 | Battery exhausted | 39 min 50 sec | 106.25 | 0.00 | 1 / 2 | 11.68 / 30.00 | 36.00 / 72 | 94 min 33 sec | 241.53 | -135.28 |
| F14 | Battery exhausted | 66 min 26 sec | 170.00 | 0.00 | 2 / 2 | 20.47 / 30.00 | 48.00 / 72 | 94 min 34 sec | 242.11 | -72.11 |
| F15 | Complete | 94 min 35 sec | 243.09 | 54.41 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 94 min 35 sec | 243.09 | 54.41 |
| F16 | Battery exhausted | 39 min 16 sec | 106.25 | 0.00 | 1 / 2 | 11.56 / 30.00 | 36.00 / 72 | 94 min 6 sec | 243.86 | -137.61 |
| F17 | Battery exhausted | 65 min 35 sec | 170.00 | 0.00 | 2 / 2 | 20.26 / 30.00 | 48.00 / 72 | 94 min 7 sec | 244.47 | -74.47 |
| F18 | Complete | 94 min 8 sec | 245.50 | 52.00 | 2 / 2 | 30.00 / 30.00 | 72.00 / 72 | 94 min 8 sec | 245.50 | 52.00 |
| F19 | Battery exhausted | 46 min 24 sec | 106.25 | 0.00 | 1 / 1 | 11.82 / 24.00 | 36.00 / 72 | 86 min 21 sec | 205.43 | -99.18 |
| F20 | Battery exhausted | 72 min 54 sec | 170.00 | 0.00 | 1 / 1 | 19.34 / 24.00 | 64.00 / 72 | 86 min 24 sec | 205.59 | -35.59 |
| F21 | Complete | 86 min 29 sec | 205.86 | 91.64 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 86 min 29 sec | 205.86 | 91.64 |
| F22 | Battery exhausted | 35 min 4 sec | 106.25 | 0.00 | 1 / 1 | 9.51 / 24.00 | 28.00 / 72 | 80 min 38 sec | 251.27 | -145.02 |
| F23 | Battery exhausted | 55 min 29 sec | 170.00 | 0.00 | 1 / 1 | 15.51 / 24.00 | 52.00 / 72 | 80 min 40 sec | 251.55 | -81.55 |
| F24 | Complete | 80 min 43 sec | 252.01 | 45.49 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 80 min 43 sec | 252.01 | 45.49 |
| F25 | Battery exhausted | 29 min 35 sec | 106.25 | 0.00 | 1 / 1 | 8.49 / 24.00 | 20.00 / 72 | 78 min 22 sec | 270.65 | -164.40 |
| F26 | Battery exhausted | 47 min 54 sec | 170.00 | 0.00 | 1 / 1 | 13.85 / 24.00 | 44.00 / 72 | 78 min 23 sec | 271.08 | -101.08 |
| F27 | Complete | 78 min 25 sec | 271.78 | 25.72 | 1 / 1 | 24.00 / 24.00 | 72.00 / 72 | 78 min 25 sec | 271.78 | 25.72 |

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
