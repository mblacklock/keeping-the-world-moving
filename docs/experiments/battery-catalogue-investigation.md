# Shared battery catalogue investigation

**Recommendation for approval: Catalogue B — 125 / 200 / 350 Wh.** The 125 Wh pack has at least 53.8 Wh of reserve in Milton Keynes. In Sheffield it makes chassis and drive selection matter, while the 200 Wh pack completes all nine builds with at least 35.3 Wh in reserve. The 350 Wh pack extends the range of jobs the shared catalogue can cover. Review that ceiling against the eventual Manchester job.

## Method

The study covers 216 catalogue–city combinations: all 27 per catalogue in both approved jobs, using v0.14 physics and the rolling Sheffield route. Identical packs shared by catalogues reuse the same build results. The runner temporarily supplies trial pack specifications in its own process. The active catalogue, routes and physics stay unchanged.

Preserve the existing 150, 250 and 400 Wh specifications. Interpolate mass and price between adjacent existing points, and extend the 150–250 Wh slope below 150 Wh. Round mass to 0.1 kg and price to the nearest £5. This gives the same illustrative mass and price for a pack wherever it appears, with fixed pack overhead implicit in the extrapolation. These are modelling assumptions based on the project’s catalogue. Usable capacity is 85% of nominal in every case.

Signed reserve is usable capacity minus projected full-job demand. A negative number is a shortfall. A non-dominated finisher has no other finishing build in its own city and catalogue that costs no more, takes no longer and uses no more energy, with at least one strict improvement. Reserve is reported separately. Giving reserve its own weight can justify options absent from these lists.

| Nominal Wh | Usable Wh | Mass (kg) | Price |
|---:|---:|---:|---:|
| 100 | 85.00 | 1.3 | £115 |
| 125 | 106.25 | 1.4 | £130 |
| 150 | 127.50 | 1.6 | £145 |
| 200 | 170.00 | 2.0 | £175 |
| 250 | 212.50 | 2.3 | £205 |
| 350 | 297.50 | 3.0 | £270 |
| 400 | 340.00 | 3.3 | £305 |

### Milton Keynes

| Nominal Wh | Catalogues | Finish / 9 | Demand (Wh) | Signed reserve (Wh) | Minimum signed reserve (%) | Exhausted builds |
|---:|---|---:|---:|---:|---:|---|
| 100 | A | 9 | 31.4 to 52.5 | 32.5 to 53.6 | 38.3 | None |
| 125 | B, C | 9 | 31.5 to 52.5 | 53.8 to 74.8 | 50.6 | None |
| 150 | Current | 9 | 31.5 to 52.5 | 75.0 to 96.0 | 58.8 | None |
| 200 | A, B | 9 | 31.6 to 52.6 | 117.4 to 138.4 | 69.1 | None |
| 250 | Current, C | 9 | 31.6 to 52.7 | 159.8 to 180.9 | 75.2 | None |
| 350 | A, B | 9 | 31.7 to 52.8 | 244.7 to 265.8 | 82.3 | None |
| 400 | Current, C | 9 | 31.8 to 52.8 | 287.2 to 308.2 | 84.5 | None |

| Catalogue | Finish / 27 | Non-dominated finishers (price, time, energy) |
|---|---:|---|
| Current | 27 | Compact / Economy / 150 Wh, Compact / Balanced / 150 Wh, Compact / Performance / 150 Wh |
| A | 27 | Compact / Economy / 100 Wh, Compact / Balanced / 100 Wh, Compact / Performance / 100 Wh |
| B | 27 | Compact / Economy / 125 Wh, Compact / Balanced / 125 Wh, Compact / Performance / 125 Wh |
| C | 27 | Compact / Economy / 125 Wh, Compact / Balanced / 125 Wh, Compact / Performance / 125 Wh |

### Sheffield

| Nominal Wh | Catalogues | Finish / 9 | Demand (Wh) | Signed reserve (Wh) | Minimum signed reserve (%) | Exhausted builds |
|---:|---|---:|---:|---:|---:|---|
| 100 | A | 0 | 85.6 to 134.3 | -49.3 to -0.6 | -58.0 | Compact / Economy, Compact / Balanced, Compact / Performance, Utility / Economy, Utility / Balanced, Utility / Performance, Large / Economy, Large / Balanced, Large / Performance |
| 125 | B, C | 4 | 85.7 to 134.4 | -28.1 to 20.6 | -26.5 | Utility / Balanced, Utility / Performance, Large / Economy, Large / Balanced, Large / Performance |
| 150 | Current | 8 | 85.8 to 134.5 | -7.0 to 41.7 | -5.5 | Large / Performance |
| 200 | A, B | 9 | 86.0 to 134.7 | 35.3 to 84.0 | 20.7 | None |
| 250 | Current, C | 9 | 86.2 to 134.9 | 77.6 to 126.3 | 36.5 | None |
| 350 | A, B | 9 | 86.6 to 135.4 | 162.1 to 210.9 | 54.5 | None |
| 400 | Current, C | 9 | 86.7 to 135.5 | 204.5 to 253.3 | 60.1 | None |

| Catalogue | Finish / 27 | Non-dominated finishers (price, time, energy) |
|---|---:|---|
| Current | 26 | Compact / Economy / 150 Wh, Compact / Balanced / 150 Wh, Compact / Performance / 150 Wh, Utility / Performance / 150 Wh |
| A | 18 | Compact / Economy / 200 Wh, Compact / Balanced / 200 Wh, Compact / Performance / 200 Wh, Utility / Performance / 200 Wh |
| B | 22 | Compact / Economy / 125 Wh, Compact / Balanced / 125 Wh, Compact / Performance / 125 Wh, Utility / Performance / 200 Wh |
| C | 22 | Compact / Economy / 125 Wh, Compact / Balanced / 125 Wh, Compact / Performance / 125 Wh, Utility / Performance / 250 Wh |

## What students can change

- **Milton Keynes.** Even Catalogue A’s 100 Wh pack retains at least 32.5 Wh (38.3%). With any catalogue, the smallest pack and Compact make up the full set of non-dominated builds. Each step up in drive buys speed with extra purchase cost and energy. For Catalogue B, Compact / Economy / 125 Wh takes 20.83 min and uses 31.47 Wh. Compact / Performance / 125 Wh takes 20.07 min and uses 35.48 Wh, a saving of about 46 seconds for £430 extra. Larger packs mainly illustrate the price and mass of carrying spare energy on a short job.
- **Sheffield.** Catalogue A’s 100 Wh pack is ruled out for every build, including Compact / Economy by about 0.6 Wh. The current 150 Wh pack finishes all but Large / Performance. The 125 Wh pack in B and C splits outcomes by both chassis and drive. All three Compact drives finish, although Performance has only 1.09 Wh remaining. Utility / Economy finishes with 11.55 Wh. Utility / Balanced falls 2.72 Wh short and Utility / Performance falls 11.94 Wh short. All three Large builds need the next size. The near-zero reserves describe this modelled job and are sensitive to unmodelled variation.
- **B versus C.** Both finish 22 of 27 Sheffield combinations. B’s 200 Wh pack costs £45 more than the 125 Wh pack. It opens the fastest choice, Utility / Performance, at £2,555, 43.42 min and 51.43 Wh reserve. Compact / Performance / 125 Wh costs £2,140, takes 44.64 min and uses 13.41 Wh less. In C, Utility / Performance needs the 250 Wh pack (£75 above the 125 Wh option) and has 93.74 Wh reserve. B makes the step up cheaper while retaining substantial headroom on the approved job.
- Battery mass has a small effect on demand relative to the change in usable charge. Sheffield’s worst-case demand rises about 1.3 Wh from 100 to 400 Wh. The large change in completion comes from capacity, while the different demands arise chiefly from chassis mass, road load and speed. This gives students viable ways to respond: keep the smaller pack and change chassis or drive, or buy reserve to keep their preferred build.

## Room for a longer Manchester job

| Catalogue | Usable capacities (Wh) | Demand interval between middle and top packs (Wh) |
|---|---|---|
| Current | 127.5 / 212.5 / 340 | Above 212.5 to 340 |
| A | 85 / 170 / 297.5 | Above 170 to 297.5 |
| B | 106.25 / 170 / 297.5 | Above 170 to 297.5 |
| C | 106.25 / 212.5 / 340 | Above 212.5 to 340 |

Each interval is 127.5 Wh wide. B positions it 42.5 Wh lower than C and creates a 63.75 Wh gap between the small and middle packs. Under B, a build drawing 150 Wh fits the middle pack and a build drawing 230 Wh needs the largest. That leaves scope for distance, cargo capacity and repeat depot journeys to change the required pack on a longer job. The actual result will depend on the modelled demand of each matched build. Treat 297.5 Wh as B’s absolute usable ceiling and review headroom when the Manchester route is specified. If credible Manchester builds need the extra usable capacity between 297.5 and 340 Wh, C is the alternative to revisit. No threshold or target is set for the future scenario.

## Reproduce

Run `node scripts/investigate-battery-catalogues.mjs` for the tables above. Add `--details` for all 216 build rows with price, projected job time, energy, reserve and completion. The full existing 27-test suite passes.
