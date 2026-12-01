# Greater Manchester exploratory results

v0.16 components and v0.14 physics. Run `node scripts/investigate-greater-manchester.mjs` to regenerate these tables.
Each case uses 72 kg, 18 drops and three 6 km loops. Only the length of the flat depot access varies.
The projected columns describe the full planned job. The observed columns show where a run stops if the battery is exhausted. Delivered mass can include a partially unloaded stop.
A negative signed reserve is the projected usable-energy shortfall. A finishing design is non-dominated when no other finisher for that access distance is at least as good on price, time and electrical demand and strictly better on at least one.
See the [investigation and teaching calculation](greater-manchester-investigation.md) for assumptions and interpretation.

## 1 km access each way

Completed **21/27**. Non-dominated finishers: Compact / Economy / 125, Compact / Balanced / 125, Compact / Performance / 125, Utility / Economy / 200, Utility / Balanced / 200, Utility / Performance / 200, Large / Economy / 200, Large / Balanced / 200, Large / Performance / 200.

| Chassis / drive / pack Wh | Price | Planned outings | Planned km | Finish | Delivered kg | Projected min | Demand Wh | Signed reserve Wh | Observed km | Observed min | Observed Wh | Non-dominated |
|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| Compact / Economy / 125 | £1710 | 3 | 24.00 | Yes | 72.00 | 91.79 | 87.27 | 18.98 | 24.00 | 91.79 | 87.27 | Yes |
| Compact / Economy / 200 | £1755 | 3 | 24.00 | Yes | 72.00 | 91.80 | 87.76 | 82.24 | 24.00 | 91.80 | 87.76 | — |
| Compact / Economy / 350 | £1850 | 3 | 24.00 | Yes | 72.00 | 91.82 | 88.56 | 208.94 | 24.00 | 91.82 | 88.56 | — |
| Compact / Balanced / 125 | £1890 | 3 | 24.00 | Yes | 72.00 | 91.42 | 88.53 | 17.72 | 24.00 | 91.42 | 88.53 | Yes |
| Compact / Balanced / 200 | £1935 | 3 | 24.00 | Yes | 72.00 | 91.42 | 89.04 | 80.96 | 24.00 | 91.42 | 89.04 | — |
| Compact / Balanced / 350 | £2030 | 3 | 24.00 | Yes | 72.00 | 91.43 | 89.89 | 207.61 | 24.00 | 91.43 | 89.89 | — |
| Compact / Performance / 125 | £2140 | 3 | 24.00 | Yes | 72.00 | 91.22 | 89.21 | 17.04 | 24.00 | 91.22 | 89.21 | Yes |
| Compact / Performance / 200 | £2185 | 3 | 24.00 | Yes | 72.00 | 91.23 | 89.66 | 80.34 | 24.00 | 91.23 | 89.66 | — |
| Compact / Performance / 350 | £2280 | 3 | 24.00 | Yes | 72.00 | 91.24 | 90.54 | 206.96 | 24.00 | 91.24 | 90.54 | — |
| Utility / Economy / 125 | £2080 | 2 | 22.00 | No | 72.00 | 84.63 | 112.73 | -6.48 | 20.54 | 80.57 | 106.25 | — |
| Utility / Economy / 200 | £2125 | 2 | 22.00 | Yes | 72.00 | 84.64 | 113.15 | 56.85 | 22.00 | 84.64 | 113.15 | Yes |
| Utility / Economy / 350 | £2220 | 2 | 22.00 | Yes | 72.00 | 84.66 | 113.88 | 183.62 | 22.00 | 84.66 | 113.88 | — |
| Utility / Balanced / 125 | £2260 | 2 | 22.00 | No | 68.00 | 84.14 | 114.56 | -8.31 | 20.19 | 78.27 | 106.25 | — |
| Utility / Balanced / 200 | £2305 | 2 | 22.00 | Yes | 72.00 | 84.14 | 115.04 | 54.96 | 22.00 | 84.14 | 115.04 | Yes |
| Utility / Balanced / 350 | £2400 | 2 | 22.00 | Yes | 72.00 | 84.15 | 115.79 | 181.71 | 22.00 | 84.15 | 115.79 | — |
| Utility / Performance / 125 | £2510 | 2 | 22.00 | No | 68.00 | 83.90 | 115.40 | -9.15 | 19.99 | 77.45 | 106.25 | — |
| Utility / Performance / 200 | £2555 | 2 | 22.00 | Yes | 72.00 | 83.91 | 115.88 | 54.12 | 22.00 | 83.91 | 115.88 | Yes |
| Utility / Performance / 350 | £2650 | 2 | 22.00 | Yes | 72.00 | 83.91 | 116.62 | 180.88 | 22.00 | 83.91 | 116.62 | — |
| Large / Economy / 125 | £2560 | 1 | 20.00 | No | 52.00 | 78.54 | 146.52 | -40.27 | 13.76 | 56.23 | 106.25 | — |
| Large / Economy / 200 | £2605 | 1 | 20.00 | Yes | 72.00 | 78.56 | 146.83 | 23.17 | 20.00 | 78.56 | 146.83 | Yes |
| Large / Economy / 350 | £2700 | 1 | 20.00 | Yes | 72.00 | 78.60 | 147.34 | 150.16 | 20.00 | 78.60 | 147.34 | — |
| Large / Balanced / 125 | £2740 | 1 | 20.00 | No | 48.00 | 77.06 | 154.38 | -48.13 | 12.92 | 51.83 | 106.25 | — |
| Large / Balanced / 200 | £2785 | 1 | 20.00 | Yes | 72.00 | 77.06 | 154.79 | 15.21 | 20.00 | 77.06 | 154.79 | Yes |
| Large / Balanced / 350 | £2880 | 1 | 20.00 | Yes | 72.00 | 77.08 | 155.45 | 142.05 | 20.00 | 77.08 | 155.45 | — |
| Large / Performance / 125 | £2990 | 1 | 20.00 | No | 48.00 | 76.71 | 155.85 | -49.60 | 12.75 | 51.07 | 106.25 | — |
| Large / Performance / 200 | £3035 | 1 | 20.00 | Yes | 72.00 | 76.72 | 156.24 | 13.76 | 20.00 | 76.72 | 156.24 | Yes |
| Large / Performance / 350 | £3130 | 1 | 20.00 | Yes | 72.00 | 76.72 | 156.93 | 140.57 | 20.00 | 76.72 | 156.93 | — |

### Work comparison (Economy, 350 Wh)

| Chassis | Half-peak mass kg | Distance-weighted mass kg | Half-peak rolling kJ | Leg-by-leg rolling kJ | Aerodynamic kJ | Rider wheel Wh | Motor wheel Wh | Electrical auxiliary Wh |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Compact | 124.00 | 124.00 | 262.75 | 262.75 | 311.81 | 108.95 | 63.50 | 9.18 |
| Utility | 149.00 | 144.64 | 289.41 | 280.94 | 336.63 | 101.34 | 84.33 | 8.47 |
| Large | 180.00 | 180.00 | 317.84 | 317.84 | 366.61 | 94.90 | 111.59 | 7.86 |

## 2 km access each way

Completed **16/27**. Non-dominated finishers: Compact / Economy / 200, Compact / Balanced / 200, Compact / Performance / 200, Utility / Economy / 200, Utility / Balanced / 200, Utility / Performance / 200, Large / Economy / 200, Large / Balanced / 350, Large / Performance / 350.

| Chassis / drive / pack Wh | Price | Planned outings | Planned km | Finish | Delivered kg | Projected min | Demand Wh | Signed reserve Wh | Observed km | Observed min | Observed Wh | Non-dominated |
|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| Compact / Economy / 125 | £1710 | 3 | 30.00 | No | 72.00 | 108.16 | 108.58 | -2.33 | 29.27 | 106.16 | 106.25 | — |
| Compact / Economy / 200 | £1755 | 3 | 30.00 | Yes | 72.00 | 108.17 | 109.19 | 60.81 | 30.00 | 108.17 | 109.19 | Yes |
| Compact / Economy / 350 | £1850 | 3 | 30.00 | Yes | 72.00 | 108.18 | 110.17 | 187.33 | 30.00 | 108.18 | 110.17 | — |
| Compact / Balanced / 125 | £1890 | 3 | 30.00 | No | 72.00 | 107.78 | 109.84 | -3.59 | 28.87 | 104.70 | 106.25 | — |
| Compact / Balanced / 200 | £1935 | 3 | 30.00 | Yes | 72.00 | 107.79 | 110.46 | 59.54 | 30.00 | 107.79 | 110.46 | Yes |
| Compact / Balanced / 350 | £2030 | 3 | 30.00 | Yes | 72.00 | 107.80 | 111.50 | 186.00 | 30.00 | 107.80 | 111.50 | — |
| Compact / Performance / 125 | £2140 | 3 | 30.00 | No | 72.00 | 107.59 | 110.52 | -4.27 | 28.66 | 103.93 | 106.25 | — |
| Compact / Performance / 200 | £2185 | 3 | 30.00 | Yes | 72.00 | 107.59 | 111.08 | 58.92 | 30.00 | 107.59 | 111.08 | Yes |
| Compact / Performance / 350 | £2280 | 3 | 30.00 | Yes | 72.00 | 107.60 | 112.14 | 185.36 | 30.00 | 107.60 | 112.14 | — |
| Utility / Economy / 125 | £2080 | 2 | 26.00 | No | 56.00 | 95.54 | 133.08 | -26.83 | 20.09 | 75.47 | 106.25 | — |
| Utility / Economy / 200 | £2125 | 2 | 26.00 | Yes | 72.00 | 95.55 | 133.58 | 36.42 | 26.00 | 95.55 | 133.58 | Yes |
| Utility / Economy / 350 | £2220 | 2 | 26.00 | Yes | 72.00 | 95.57 | 134.43 | 163.07 | 26.00 | 95.57 | 134.43 | — |
| Utility / Balanced / 125 | £2260 | 2 | 26.00 | No | 56.00 | 95.05 | 134.90 | -28.65 | 19.83 | 74.30 | 106.25 | — |
| Utility / Balanced / 200 | £2305 | 2 | 26.00 | Yes | 72.00 | 95.05 | 135.46 | 34.54 | 26.00 | 95.05 | 135.46 | Yes |
| Utility / Balanced / 350 | £2400 | 2 | 26.00 | Yes | 72.00 | 95.06 | 136.33 | 161.17 | 26.00 | 95.06 | 136.33 | — |
| Utility / Performance / 125 | £2510 | 2 | 26.00 | No | 56.00 | 94.81 | 135.75 | -29.50 | 19.66 | 73.64 | 106.25 | — |
| Utility / Performance / 200 | £2555 | 2 | 26.00 | Yes | 72.00 | 94.82 | 136.30 | 33.70 | 26.00 | 94.82 | 136.30 | Yes |
| Utility / Performance / 350 | £2650 | 2 | 26.00 | Yes | 72.00 | 94.82 | 137.16 | 160.34 | 26.00 | 94.82 | 137.16 | — |
| Large / Economy / 125 | £2560 | 1 | 22.00 | No | 48.00 | 84.05 | 161.55 | -55.30 | 13.57 | 54.72 | 106.25 | — |
| Large / Economy / 200 | £2605 | 1 | 22.00 | Yes | 72.00 | 84.08 | 161.89 | 8.11 | 22.00 | 84.08 | 161.89 | Yes |
| Large / Economy / 350 | £2700 | 1 | 22.00 | Yes | 72.00 | 84.12 | 162.44 | 135.06 | 22.00 | 84.12 | 162.44 | — |
| Large / Balanced / 125 | £2740 | 1 | 22.00 | No | 44.00 | 82.51 | 169.84 | -63.59 | 12.54 | 49.76 | 106.25 | — |
| Large / Balanced / 200 | £2785 | 1 | 22.00 | No | 72.00 | 82.52 | 170.29 | -0.29 | 21.96 | 82.40 | 170.00 | — |
| Large / Balanced / 350 | £2880 | 1 | 22.00 | Yes | 72.00 | 82.53 | 171.01 | 126.49 | 22.00 | 82.53 | 171.01 | Yes |
| Large / Performance / 125 | £2990 | 1 | 22.00 | No | 40.00 | 82.17 | 171.31 | -65.06 | 12.47 | 48.47 | 106.25 | — |
| Large / Performance / 200 | £3035 | 1 | 22.00 | No | 72.00 | 82.17 | 171.74 | -1.74 | 21.74 | 81.46 | 170.00 | — |
| Large / Performance / 350 | £3130 | 1 | 22.00 | Yes | 72.00 | 82.18 | 172.49 | 125.01 | 22.00 | 82.18 | 172.49 | Yes |

### Work comparison (Economy, 350 Wh)

| Chassis | Half-peak mass kg | Distance-weighted mass kg | Half-peak rolling kJ | Leg-by-leg rolling kJ | Aerodynamic kJ | Rider wheel Wh | Motor wheel Wh | Electrical auxiliary Wh |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Compact | 124.00 | 124.00 | 328.44 | 328.44 | 396.90 | 134.86 | 79.48 | 10.82 |
| Utility | 149.00 | 144.38 | 342.04 | 331.44 | 404.34 | 118.61 | 99.90 | 9.56 |
| Large | 180.00 | 180.00 | 349.63 | 349.63 | 408.18 | 103.63 | 123.23 | 8.41 |

## 3 km access each way

Completed **15/27**. Non-dominated finishers: Compact / Economy / 200, Compact / Balanced / 200, Compact / Performance / 200, Utility / Economy / 200, Utility / Balanced / 200, Utility / Performance / 200, Large / Economy / 350, Large / Balanced / 350, Large / Performance / 350.

| Chassis / drive / pack Wh | Price | Planned outings | Planned km | Finish | Delivered kg | Projected min | Demand Wh | Signed reserve Wh | Observed km | Observed min | Observed Wh | Non-dominated |
|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| Compact / Economy / 125 | £1710 | 3 | 36.00 | No | 56.00 | 124.52 | 129.89 | -23.64 | 29.00 | 101.52 | 106.25 | — |
| Compact / Economy / 200 | £1755 | 3 | 36.00 | Yes | 72.00 | 124.53 | 130.61 | 39.39 | 36.00 | 124.53 | 130.61 | Yes |
| Compact / Economy / 350 | £1850 | 3 | 36.00 | Yes | 72.00 | 124.55 | 131.77 | 165.73 | 36.00 | 124.55 | 131.77 | — |
| Compact / Balanced / 125 | £1890 | 3 | 36.00 | No | 56.00 | 124.15 | 131.15 | -24.90 | 28.67 | 100.25 | 106.25 | — |
| Compact / Balanced / 200 | £1935 | 3 | 36.00 | Yes | 72.00 | 124.15 | 131.88 | 38.12 | 36.00 | 124.15 | 131.88 | Yes |
| Compact / Balanced / 350 | £2030 | 3 | 36.00 | Yes | 72.00 | 124.16 | 133.10 | 164.40 | 36.00 | 124.16 | 133.10 | — |
| Compact / Performance / 125 | £2140 | 3 | 36.00 | No | 56.00 | 123.95 | 131.83 | -25.58 | 28.52 | 99.68 | 106.25 | — |
| Compact / Performance / 200 | £2185 | 3 | 36.00 | Yes | 72.00 | 123.96 | 132.50 | 37.50 | 36.00 | 123.96 | 132.50 | Yes |
| Compact / Performance / 350 | £2280 | 3 | 36.00 | Yes | 72.00 | 123.96 | 133.74 | 163.76 | 36.00 | 123.96 | 133.74 | — |
| Utility / Economy / 125 | £2080 | 2 | 30.00 | No | 48.00 | 106.45 | 153.43 | -47.18 | 20.05 | 73.33 | 106.25 | — |
| Utility / Economy / 200 | £2125 | 2 | 30.00 | Yes | 72.00 | 106.46 | 154.00 | 16.00 | 30.00 | 106.46 | 154.00 | Yes |
| Utility / Economy / 350 | £2220 | 2 | 30.00 | Yes | 72.00 | 106.47 | 154.97 | 142.53 | 30.00 | 106.47 | 154.97 | — |
| Utility / Balanced / 125 | £2260 | 2 | 30.00 | No | 48.00 | 105.95 | 155.25 | -49.00 | 19.79 | 72.28 | 106.25 | — |
| Utility / Balanced / 200 | £2305 | 2 | 30.00 | Yes | 72.00 | 105.96 | 155.88 | 14.12 | 30.00 | 105.96 | 155.88 | Yes |
| Utility / Balanced / 350 | £2400 | 2 | 30.00 | Yes | 72.00 | 105.97 | 156.88 | 140.62 | 30.00 | 105.97 | 156.88 | — |
| Utility / Performance / 125 | £2510 | 2 | 30.00 | No | 48.00 | 105.72 | 156.10 | -49.85 | 19.67 | 71.78 | 106.25 | — |
| Utility / Performance / 200 | £2555 | 2 | 30.00 | Yes | 72.00 | 105.72 | 156.72 | 13.28 | 30.00 | 105.72 | 156.72 | Yes |
| Utility / Performance / 350 | £2650 | 2 | 30.00 | Yes | 72.00 | 105.73 | 157.71 | 139.79 | 30.00 | 105.73 | 157.71 | — |
| Large / Economy / 125 | £2560 | 1 | 24.00 | No | 40.00 | 89.56 | 176.59 | -70.34 | 13.19 | 51.82 | 106.25 | — |
| Large / Economy / 200 | £2605 | 1 | 24.00 | No | 72.00 | 89.59 | 176.95 | -6.95 | 22.95 | 86.74 | 170.00 | — |
| Large / Economy / 350 | £2700 | 1 | 24.00 | Yes | 72.00 | 89.64 | 177.54 | 119.96 | 24.00 | 89.64 | 177.54 | Yes |
| Large / Balanced / 125 | £2740 | 1 | 24.00 | No | 36.00 | 87.96 | 185.30 | -79.05 | 11.94 | 46.19 | 106.25 | — |
| Large / Balanced / 200 | £2785 | 1 | 24.00 | No | 72.00 | 87.97 | 185.79 | -15.79 | 21.62 | 81.49 | 170.00 | — |
| Large / Balanced / 350 | £2880 | 1 | 24.00 | Yes | 72.00 | 87.99 | 186.57 | 110.93 | 24.00 | 87.99 | 186.57 | Yes |
| Large / Performance / 125 | £2990 | 1 | 24.00 | No | 36.00 | 87.62 | 186.77 | -80.52 | 11.83 | 45.67 | 106.25 | — |
| Large / Performance / 200 | £3035 | 1 | 24.00 | No | 72.00 | 87.63 | 187.24 | -17.24 | 21.41 | 80.55 | 170.00 | — |
| Large / Performance / 350 | £3130 | 1 | 24.00 | Yes | 72.00 | 87.63 | 188.05 | 109.45 | 24.00 | 87.63 | 188.05 | Yes |

### Work comparison (Economy, 350 Wh)

| Chassis | Half-peak mass kg | Distance-weighted mass kg | Half-peak rolling kJ | Leg-by-leg rolling kJ | Aerodynamic kJ | Rider wheel Wh | Motor wheel Wh | Electrical auxiliary Wh |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Compact | 124.00 | 124.00 | 394.13 | 394.13 | 481.99 | 160.77 | 95.45 | 12.45 |
| Utility | 149.00 | 144.20 | 394.66 | 381.94 | 472.05 | 135.89 | 115.46 | 10.65 |
| Large | 180.00 | 180.00 | 381.41 | 381.41 | 449.75 | 112.37 | 134.86 | 8.96 |

## 4 km access each way

Completed **12/27**. Non-dominated finishers: Compact / Economy / 200, Compact / Balanced / 200, Compact / Performance / 200, Utility / Economy / 350, Utility / Balanced / 350, Utility / Performance / 350, Large / Economy / 350, Large / Balanced / 350, Large / Performance / 350.

| Chassis / drive / pack Wh | Price | Planned outings | Planned km | Finish | Delivered kg | Projected min | Demand Wh | Signed reserve Wh | Observed km | Observed min | Observed Wh | Non-dominated |
|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| Compact / Economy / 125 | £1710 | 3 | 42.00 | No | 48.00 | 140.89 | 151.20 | -44.95 | 29.28 | 100.31 | 106.25 | — |
| Compact / Economy / 200 | £1755 | 3 | 42.00 | Yes | 72.00 | 140.89 | 152.03 | 17.97 | 42.00 | 140.89 | 152.03 | Yes |
| Compact / Economy / 350 | £1850 | 3 | 42.00 | Yes | 72.00 | 140.91 | 153.37 | 144.13 | 42.00 | 140.91 | 153.37 | — |
| Compact / Balanced / 125 | £1890 | 3 | 42.00 | No | 48.00 | 140.51 | 152.46 | -46.21 | 29.05 | 99.41 | 106.25 | — |
| Compact / Balanced / 200 | £1935 | 3 | 42.00 | Yes | 72.00 | 140.51 | 153.30 | 16.70 | 42.00 | 140.51 | 153.30 | Yes |
| Compact / Balanced / 350 | £2030 | 3 | 42.00 | Yes | 72.00 | 140.53 | 154.71 | 142.79 | 42.00 | 140.53 | 154.71 | — |
| Compact / Performance / 125 | £2140 | 3 | 42.00 | No | 48.00 | 140.32 | 153.14 | -46.89 | 28.93 | 98.93 | 106.25 | — |
| Compact / Performance / 200 | £2185 | 3 | 42.00 | Yes | 72.00 | 140.32 | 153.92 | 16.08 | 42.00 | 140.32 | 153.92 | Yes |
| Compact / Performance / 350 | £2280 | 3 | 42.00 | Yes | 72.00 | 140.33 | 155.35 | 142.15 | 42.00 | 140.33 | 155.35 | — |
| Utility / Economy / 125 | £2080 | 2 | 34.00 | No | 48.00 | 117.36 | 173.78 | -67.53 | 20.07 | 73.39 | 106.25 | — |
| Utility / Economy / 200 | £2125 | 2 | 34.00 | No | 72.00 | 117.37 | 174.42 | -4.42 | 33.03 | 114.72 | 170.00 | — |
| Utility / Economy / 350 | £2220 | 2 | 34.00 | Yes | 72.00 | 117.38 | 175.52 | 121.98 | 34.00 | 117.38 | 175.52 | Yes |
| Utility / Balanced / 125 | £2260 | 2 | 34.00 | No | 48.00 | 116.86 | 175.60 | -69.35 | 19.97 | 69.90 | 106.25 | — |
| Utility / Balanced / 200 | £2305 | 2 | 34.00 | No | 72.00 | 116.87 | 176.31 | -6.31 | 32.62 | 113.09 | 170.00 | — |
| Utility / Balanced / 350 | £2400 | 2 | 34.00 | Yes | 72.00 | 116.88 | 177.42 | 120.08 | 34.00 | 116.88 | 177.42 | Yes |
| Utility / Performance / 125 | £2510 | 2 | 34.00 | No | 48.00 | 116.63 | 176.45 | -70.20 | 19.85 | 69.39 | 106.25 | — |
| Utility / Performance / 200 | £2555 | 2 | 34.00 | No | 72.00 | 116.63 | 177.14 | -7.14 | 32.43 | 112.35 | 170.00 | — |
| Utility / Performance / 350 | £2650 | 2 | 34.00 | Yes | 72.00 | 116.64 | 178.25 | 119.25 | 34.00 | 116.64 | 178.25 | Yes |
| Large / Economy / 125 | £2560 | 1 | 26.00 | No | 36.00 | 95.08 | 191.62 | -85.37 | 12.73 | 49.51 | 106.25 | — |
| Large / Economy / 200 | £2605 | 1 | 26.00 | No | 72.00 | 95.11 | 192.01 | -22.01 | 22.69 | 86.08 | 170.00 | — |
| Large / Economy / 350 | £2700 | 1 | 26.00 | Yes | 72.00 | 95.16 | 192.64 | 104.86 | 26.00 | 95.16 | 192.64 | Yes |
| Large / Balanced / 125 | £2740 | 1 | 26.00 | No | 32.00 | 93.42 | 200.76 | -94.51 | 12.07 | 45.56 | 106.25 | — |
| Large / Balanced / 200 | £2785 | 1 | 26.00 | No | 68.00 | 93.43 | 201.28 | -31.28 | 21.32 | 79.72 | 170.00 | — |
| Large / Balanced / 350 | £2880 | 1 | 26.00 | Yes | 72.00 | 93.44 | 202.12 | 95.38 | 26.00 | 93.44 | 202.12 | Yes |
| Large / Performance / 125 | £2990 | 1 | 26.00 | No | 32.00 | 93.07 | 202.23 | -95.98 | 11.98 | 45.10 | 106.25 | — |
| Large / Performance / 200 | £3035 | 1 | 26.00 | No | 68.00 | 93.08 | 202.74 | -32.74 | 21.08 | 78.70 | 170.00 | — |
| Large / Performance / 350 | £3130 | 1 | 26.00 | Yes | 72.00 | 93.09 | 203.61 | 93.89 | 26.00 | 93.09 | 203.61 | Yes |

### Work comparison (Economy, 350 Wh)

| Chassis | Half-peak mass kg | Distance-weighted mass kg | Half-peak rolling kJ | Leg-by-leg rolling kJ | Aerodynamic kJ | Rider wheel Wh | Motor wheel Wh | Electrical auxiliary Wh |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Compact | 124.00 | 124.00 | 459.81 | 459.81 | 567.08 | 186.68 | 111.43 | 14.09 |
| Utility | 149.00 | 144.06 | 447.28 | 432.44 | 539.76 | 153.16 | 131.02 | 11.74 |
| Large | 180.00 | 180.00 | 413.20 | 413.20 | 491.32 | 121.11 | 146.50 | 9.52 |
