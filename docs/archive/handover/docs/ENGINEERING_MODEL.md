# Engineering model and reference data — exploratory v0.2

**Authoritative code reference for current numerical model:** `prototype/model_v02.js`. It is embedded in the existing `prototype/cargo_bike_simulator_v03.html`. Keep the numerical model separately testable as the interface evolves. **The `all_design_results_v02.csv` baseline is model-v0.2 data**; do not treat the earlier v0.1 validation summary as current.

## Components and current modelling options
| Chassis | Mass kg | Payload capacity kg | Cost £ | CdA m² |
|---|---:|---:|---:|---:|
| Compact | 34 | 28 | 1250 | 0.62 |
| Utility | 47 | 48 | 1620 | 0.74 |
| Large | 66 | 75 | 2100 | 0.93 |

| Drive | Modelled mechanical power W | Modelled torque Nm | Cost £ | Efficiency |
|---|---:|---:|---:|---:|
| Economy | 140 | 43 | 330 | 0.76 |
| Balanced | 200 | 65 | 510 | 0.79 |
| Hill-focused | 250 | 90 | 760 | 0.82 |

| Battery nominal Wh | Mass kg | Cost £ | Usable energy assumed |
|---:|---:|---:|---:|
| 300 | 2.6 | 230 | 255 Wh |
| 450 | 3.6 | 340 | 382.5 Wh |
| 600 | 4.7 | 475 | 510 Wh |
| 800 | 6.1 | 640 | 680 Wh |

3 chassis × 3 drives × 4 batteries = **36 configurations per route** (144 total for 4 routes).

## Route definitions (fictional route profiles)
| Route | Distance | Initial payload | Deadline | Bike budget | Key characteristic |
|---|---:|---:|---:|---:|---|
| 0 Startup | 6 km | 16 kg | 38 min | £3,200 | short 3.5% hill; 10 stops |
| A Sheffield | 13 km | 26 kg | 76 min | £3,400 | 2 km segment at 9.5%; varied gradients |
| B Melbourne | 74 km | 24 kg | 255 min | £3,400 | long mostly flat segments |
| C London | 16 km | 42 kg | 78 min | £3,400 | many stops (~83); compact payload limit exceeded |

Segment by segment kilometre, gradient, stops, limits and drop-off quantities: see `ROUTES` in the JavaScript. These are teaching scenarios inspired by named cities, **not measured road routes**.

## Physics overview (simplified)
- Total mass = rider + chassis + battery + remaining cargo; cargo decreases at stops/segment deliveries.
- Gravity/grade and rolling: `m*g*(grade + Crr)`. Aerodynamic resistance: `0.5*rho*CdA*v²`. Overall force model `resistance(m, grade, CdA, v)`.
- Mechanical demand `F*v`. Drive available wheel power model `min(drive.power, drive.torque/WHEEL * v)`; rider assumed to contribute a constant 95 W.
- Solve attainable steady speed under road and assistance limits. Model each stop's approximate acceleration time/energy and add service/handling time.
- Electrical battery energy accounts for drive efficiency and a 6 W auxiliary load; 85% nominal battery energy considered usable.
- Outputs per experiment: purchase price, starting mass, total journey minutes, energy Wh, usable/reserve Wh, slowest km/h, per-segment speeds/energy, and requirement checks (payload, battery, deadline, budget).

Fixed values currently include `g=9.81`, `rho=1.225`, `Crr=0.009`, `wheel radius=.34m`, `rider mass=75kg`, `rider power=95W`, stop delay `3s`, parcel service time `28s` per modelled drop. See code before changing any calculation.

## Model caution
This is **a plausible educational approximation, not a validated vehicle simulation**. Current speed/acceleration approximations are worth code review (including low-speed rider force and how stop acceleration distance is accounted for) and could be improved if their behaviour causes visible oddities. Such corrections must be made explicitly, with before/after baseline comparisons, rather than silently adjusting numbers to force a desired winner.

Examples from provisional city worksheets (compact+300 Wh except where noted):
- Sheffield Economy: £1,810, ~67.5 min, ~194 Wh; Balanced: £1,990, ~60.6 min, ~207 Wh; Hill-focused: £2,240, ~57.4 min, ~181 Wh.
- Melbourne compact/Economy/600 Wh: £2,055, ~209.1 min, ~395 Wh; compact/Balanced/450 Wh: £2,100, ~208.2 min, ~374 Wh.
- London Utility/Balanced/300 Wh: £2,360, ~75.8 min, ~183 Wh; Utility/Hill-focused/300 Wh: £2,610, ~74.5 min, ~162 Wh.

**Known pedagogical weakness:** London's capacity and high stop count constrain options and reduce journey-time differences. Do not solve by arbitrary bonuses. First see what visualised vehicle behaviour and student discussion reveal.

## Paper mode
The paper resources must use outcomes from this same model. If physics or route values change, regenerate results and printable tables together. No separate hand-coded paper success rules.
