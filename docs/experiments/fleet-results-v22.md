# Common-bike numerical results — v0.22

Reproduce from the project root with `node scripts/investigate-fleet.mjs`. The script checks all 108 runs against the approved specialist fixtures and the unchanged Milton Keynes reference. Each city starts with the same selected specification and a fresh charge. Times are rounded to whole seconds for display. Energy and distance are rounded separately after the calculation.

**Actual** values are playback outcomes, ending on return to the depot or when the battery runs out. The **projected** values describe the full job even if it cannot be completed. Projected margin is usable battery capacity minus full-job energy demand. A negative margin is a shortfall. Actual reserve reaches zero in incomplete runs. An outing counts as started when loading for it begins.

## All common specifications

| Fleet build | Chassis / drive | Battery (Wh) | Price per bike | Milton Keynes | Sheffield | Greater Manchester | London | Min. actual reserve (Wh) | Worst projected margin (Wh) | All four complete |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Compact / Economy | 125 | £1,710 | Complete | Complete | Battery exhausted | Complete | 0.00 | -42.16 | No |
| F02 | Compact / Economy | 200 | £1,755 | Complete | Complete | Complete | Complete | 21.15 | 21.15 | Yes |
| F03 | Compact / Economy | 350 | £1,850 | Complete | Complete | Complete | Complete | 147.91 | 147.91 | Yes |
| F04 | Compact / Balanced | 125 | £1,890 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -46.12 | No |
| F05 | Compact / Balanced | 200 | £1,935 | Complete | Complete | Complete | Complete | 17.12 | 17.12 | Yes |
| F06 | Compact / Balanced | 350 | £2,030 | Complete | Complete | Complete | Complete | 143.78 | 143.78 | Yes |
| F07 | Compact / Performance | 125 | £2,140 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -47.55 | No |
| F08 | Compact / Performance | 200 | £2,185 | Complete | Complete | Complete | Complete | 15.69 | 15.69 | Yes |
| F09 | Compact / Performance | 350 | £2,280 | Complete | Complete | Complete | Complete | 142.34 | 142.34 | Yes |
| F10 | Utility / Economy | 125 | £2,080 | Complete | Complete | Battery exhausted | Battery exhausted | 0.00 | -44.62 | No |
| F11 | Utility / Economy | 200 | £2,125 | Complete | Complete | Complete | Complete | 18.90 | 18.90 | Yes |
| F12 | Utility / Economy | 350 | £2,220 | Complete | Complete | Complete | Complete | 146.02 | 146.02 | Yes |
| F13 | Utility / Balanced | 125 | £2,260 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -60.20 | No |
| F14 | Utility / Balanced | 200 | £2,305 | Complete | Complete | Complete | Complete | 3.15 | 3.15 | Yes |
| F15 | Utility / Balanced | 350 | £2,400 | Complete | Complete | Complete | Complete | 129.98 | 129.98 | Yes |
| F16 | Utility / Performance | 125 | £2,510 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -62.53 | No |
| F17 | Utility / Performance | 200 | £2,555 | Complete | Complete | Complete | Complete | 0.80 | 0.80 | Yes |
| F18 | Utility / Performance | 350 | £2,650 | Complete | Complete | Complete | Complete | 127.57 | 127.57 | Yes |
| F19 | Large / Economy | 125 | £2,560 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -34.30 | No |
| F20 | Large / Economy | 200 | £2,605 | Complete | Complete | Complete | Complete | 29.33 | 29.33 | Yes |
| F21 | Large / Economy | 350 | £2,700 | Complete | Complete | Complete | Complete | 156.64 | 156.64 | Yes |
| F22 | Large / Balanced | 125 | £2,740 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -66.17 | No |
| F23 | Large / Balanced | 200 | £2,785 | Complete | Complete | Battery exhausted | Complete | 0.00 | -2.62 | No |
| F24 | Large / Balanced | 350 | £2,880 | Complete | Complete | Complete | Complete | 124.56 | 124.56 | Yes |
| F25 | Large / Performance | 125 | £2,990 | Complete | Battery exhausted | Battery exhausted | Battery exhausted | 0.00 | -80.17 | No |
| F26 | Large / Performance | 200 | £3,035 | Complete | Complete | Battery exhausted | Complete | 0.00 | -16.72 | No |
| F27 | Large / Performance | 350 | £3,130 | Complete | Complete | Complete | Complete | 110.29 | 110.29 | Yes |

## Non-dominated results

Among finishers, a build is dominated if another costs no more, is no slower and uses no more energy on every compared job, with at least one strict improvement. The fleet applies this comparison to each city's time and energy separately. The last row also prefers more minimum actual reserve.

| Scope | Finishers | Non-dominated builds | Of those, also fleet-feasible |
| --- | --- | --- | --- |
| Milton Keynes | 27 | F01, F04, F07 | None |
| Sheffield | 21 | F01, F04, F08, F17 | F08, F17 |
| Greater Manchester | 16 | F02, F05, F11, F14, F17, F20, F24, F27 | F02, F05, F11, F14, F17, F20, F24, F27 |
| London | 19 | F01, F05, F08, F14, F17 | F05, F08, F14, F17 |
| Fleet | 16 | F02, F05, F08, F11, F14, F17, F20, F24, F27 | F02, F05, F08, F11, F14, F17, F20, F24, F27 |
| Fleet including minimum reserve | 16 | F02, F03, F05, F06, F08, F09, F11, F12, F14, F15, F17, F18, F20, F21, F24, F27 | F02, F03, F05, F06, F08, F09, F11, F12, F14, F15, F17, F18, F20, F21, F24, F27 |

### Fleet gaps from local benchmarks

Each cell compares with the fastest local finisher for time and the lowest-energy local finisher for energy. Those two benchmarks can be different builds.

| Build | Price | Worst reserve (Wh) | Milton Keynes extra time / energy | Sheffield extra time / energy | Greater Manchester extra time / energy | London extra time / energy |
| --- | --- | --- | --- | --- | --- | --- |
| F02 | £1,755 | 21.15 | 50.1 s / 0.05 Wh | 484.7 s / 0.34 Wh | 1405.9 s / 8.18 Wh | 247.4 s / 0.29 Wh |
| F03 | £1,850 | 147.91 | 51.3 s / 0.15 Wh | 495.2 s / 0.90 Wh | 1408.0 s / 8.92 Wh | 251.3 s / 0.78 Wh |
| F05 | £1,935 | 17.12 | 17.0 s / 2.80 Wh | 206.3 s / 13.47 Wh | 1357.2 s / 12.21 Wh | 148.4 s / 8.10 Wh |
| F06 | £2,030 | 143.78 | 17.7 s / 2.93 Wh | 214.4 s / 14.09 Wh | 1358.2 s / 13.05 Wh | 150.7 s / 8.72 Wh |
| F08 | £2,185 | 15.69 | 0.4 s / 4.35 Wh | 51.5 s / 21.73 Wh | 1337.7 s / 13.64 Wh | 104.2 s / 11.32 Wh |
| F09 | £2,280 | 142.34 | 0.9 s / 4.49 Wh | 58.0 s / 22.41 Wh | 1338.4 s / 14.49 Wh | 106.0 s / 12.01 Wh |
| F11 | £2,125 | 18.90 | 79.0 s / 5.11 Wh | 497.2 s / 8.50 Wh | 818.1 s / 10.43 Wh | 220.1 s / 12.99 Wh |
| F12 | £2,220 | 146.02 | 80.3 s / 5.21 Wh | 507.8 s / 9.02 Wh | 821.7 s / 10.82 Wh | 224.4 s / 13.28 Wh |
| F14 | £2,305 | 3.15 | 31.1 s / 9.84 Wh | 179.0 s / 22.99 Wh | 683.3 s / 26.18 Wh | 63.3 s / 31.41 Wh |
| F15 | £2,400 | 129.98 | 31.9 s / 9.99 Wh | 187.2 s / 23.57 Wh | 684.4 s / 26.86 Wh | 66.1 s / 31.96 Wh |
| F17 | £2,555 | 0.80 | 12.0 s / 11.65 Wh | 0.0 s / 32.20 Wh | 656.3 s / 28.54 Wh | 0.0 s / 36.88 Wh |
| F18 | £2,650 | 127.57 | 12.6 s / 11.80 Wh | 6.9 s / 32.81 Wh | 657.1 s / 29.26 Wh | 1.9 s / 37.51 Wh |
| F20 | £2,605 | 29.33 | 124.3 s / 12.15 Wh | 722.0 s / 22.38 Wh | 337.3 s / 0.00 Wh | 366.3 s / 21.33 Wh |
| F21 | £2,700 | 156.64 | 125.7 s / 12.23 Wh | 732.7 s / 22.88 Wh | 341.1 s / 0.19 Wh | 370.4 s / 21.54 Wh |
| F24 | £2,880 | 124.56 | 62.6 s / 18.96 Wh | 365.8 s / 39.44 Wh | 101.3 s / 32.27 Wh | 162.6 s / 53.07 Wh |
| F27 | £3,130 | 110.29 | 30.6 s / 22.79 Wh | 160.0 s / 49.85 Wh | 0.0 s / 46.54 Wh | 58.7 s / 67.24 Wh |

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
| F01 | Battery exhausted | 60 min 23 sec | 106.25 | 0.00 | 3 / 3 | 17.00 / 24.00 | 48.00 / 72 | 82 min 35 sec | 148.41 | -42.16 |
| F02 | Complete | 82 min 37 sec | 148.85 | 21.15 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 82 min 37 sec | 148.85 | 21.15 |
| F03 | Complete | 82 min 39 sec | 149.59 | 147.91 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 82 min 39 sec | 149.59 | 147.91 |
| F04 | Battery exhausted | 58 min 48 sec | 106.25 | 0.00 | 3 / 3 | 16.57 / 24.00 | 48.00 / 72 | 81 min 47 sec | 152.37 | -46.12 |
| F05 | Complete | 81 min 48 sec | 152.88 | 17.12 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 81 min 48 sec | 152.88 | 17.12 |
| F06 | Complete | 81 min 49 sec | 153.72 | 143.78 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 81 min 49 sec | 153.72 | 143.78 |
| F07 | Battery exhausted | 58 min 11 sec | 106.25 | 0.00 | 3 / 3 | 16.42 / 24.00 | 48.00 / 72 | 81 min 28 sec | 153.80 | -47.55 |
| F08 | Complete | 81 min 28 sec | 154.31 | 15.69 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 81 min 28 sec | 154.31 | 15.69 |
| F09 | Complete | 81 min 29 sec | 155.16 | 142.34 | 3 / 3 | 24.00 / 24.00 | 72.00 / 72 | 81 min 29 sec | 155.16 | 142.34 |
| F10 | Battery exhausted | 52 min 8 sec | 106.25 | 0.00 | 2 / 2 | 13.81 / 20.00 | 48.00 / 72 | 72 min 47 sec | 150.87 | -44.62 |
| F11 | Complete | 72 min 49 sec | 151.10 | 18.90 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 72 min 49 sec | 151.10 | 18.90 |
| F12 | Complete | 72 min 52 sec | 151.48 | 146.02 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 72 min 52 sec | 151.48 | 146.02 |
| F13 | Battery exhausted | 46 min 52 sec | 106.25 | 0.00 | 2 / 2 | 12.32 / 20.00 | 48.00 / 72 | 70 min 33 sec | 166.45 | -60.20 |
| F14 | Complete | 70 min 34 sec | 166.85 | 3.15 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 70 min 34 sec | 166.85 | 3.15 |
| F15 | Complete | 70 min 35 sec | 167.52 | 129.98 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 70 min 35 sec | 167.52 | 129.98 |
| F16 | Battery exhausted | 46 min 2 sec | 106.25 | 0.00 | 2 / 2 | 12.11 / 20.00 | 48.00 / 72 | 70 min 6 sec | 168.78 | -62.53 |
| F17 | Complete | 70 min 7 sec | 169.20 | 0.80 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 70 min 7 sec | 169.20 | 0.80 |
| F18 | Complete | 70 min 8 sec | 169.93 | 127.57 | 2 / 2 | 20.00 / 20.00 | 72.00 / 72 | 70 min 8 sec | 169.93 | 127.57 |
| F19 | Battery exhausted | 51 min 0 sec | 106.25 | 0.00 | 1 / 1 | 11.69 / 16.00 | 60.00 / 72 | 64 min 46 sec | 140.55 | -34.30 |
| F20 | Complete | 64 min 48 sec | 140.67 | 29.33 | 1 / 1 | 16.00 / 16.00 | 72.00 / 72 | 64 min 48 sec | 140.67 | 29.33 |
| F21 | Complete | 64 min 52 sec | 140.86 | 156.64 | 1 / 1 | 16.00 / 16.00 | 72.00 / 72 | 64 min 52 sec | 140.86 | 156.64 |
| F22 | Battery exhausted | 38 min 10 sec | 106.25 | 0.00 | 1 / 1 | 9.27 / 16.00 | 44.00 / 72 | 60 min 48 sec | 172.42 | -66.17 |
| F23 | Battery exhausted | 60 min 7 sec | 170.00 | 0.00 | 1 / 1 | 15.71 / 16.00 | 72.00 / 72 | 60 min 49 sec | 172.62 | -2.62 |
| F24 | Complete | 60 min 52 sec | 172.94 | 124.56 | 1 / 1 | 16.00 / 16.00 | 72.00 / 72 | 60 min 52 sec | 172.94 | 124.56 |
| F25 | Battery exhausted | 32 min 39 sec | 106.25 | 0.00 | 1 / 1 | 8.25 / 16.00 | 36.00 / 72 | 59 min 8 sec | 186.42 | -80.17 |
| F26 | Battery exhausted | 54 min 39 sec | 170.00 | 0.00 | 1 / 1 | 14.13 / 16.00 | 72.00 / 72 | 59 min 9 sec | 186.72 | -16.72 |
| F27 | Complete | 59 min 11 sec | 187.21 | 110.29 | 1 / 1 | 16.00 / 16.00 | 72.00 / 72 | 59 min 11 sec | 187.21 | 110.29 |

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
