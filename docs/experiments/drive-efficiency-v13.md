# Common drive efficiency · v0.12 to v0.13

Economy, Balanced and Performance now use 80% nominal efficiency. They previously used 76%, 79% and 82% respectively. Holding this conversion factor constant lets students compare the effects of motor power and torque. The model divides mechanical motor energy by 0.80 and adds the same auxiliary energy as before. Component specifications other than efficiency, route and service assumptions, and calculation methods are identical.

## All 108 configurations

Figures cover the 27 builds per city. Energy and reserve are projections for the full job. Negative reserve is the energy shortfall for builds that stop early.

| Scenario | Finishes before → after | Energy range (Wh) before → after | Reserve range (Wh) before → after |
|---|---:|---:|---:|
| Milton Keynes, exploratory | 27 → 27 | 35.66–84.90 → 36.50–80.76 | 42.80–303.96 → 46.93–303.10 |
| Sheffield | 17 → 17 | 149.68–218.69 → 142.57–223.99 | −89.85–185.77 → −95.11–193.10 |
| Greater Manchester, provisional | 14 → 15 | 146.00–290.55 → 149.37–276.46 | −161.97–192.05 → −147.93–188.62 |
| London, provisional | 25 → 25 | 59.38–144.31 → 60.72–147.79 | −15.99–279.66 → −19.45–278.30 |

Across the four jobs, Economy draws 1.92–14.09 Wh less per build, Balanced draws 0.44–3.16 Wh less, and Performance draws 0.84–5.67 Wh more. Usable battery capacity is constant, so each build's reserve changes by the same amount in the opposite direction. All 108 projected total job times are identical. Actual stopping times can change when a battery runs out or a build gains enough reserve to finish.

## Relative performance

- **Milton Keynes.** The three Compact / 150 Wh drive options remain the non-dominated choices among finishers on purchase price, job time and battery energy. Economy's energy gap to Performance narrows from 4.69 to 1.93 Wh. Performance remains about 20 seconds faster for this comparison. At equal cruise speed, the remaining energy difference comes from modelled acceleration and time spent drawing auxiliary power.
- **Sheffield.** Compact / Economy remains the lowest-demand build at 142.57 Wh with 150 Wh nominal capacity, which falls short of finishing. With 250 Wh, Compact / Economy uses 143.41 Wh, while Compact / Performance uses 174.82 Wh and remains the fastest finisher. The split stays at zero, eight and nine finishers for the 150, 250 and 400 Wh packs.
- **Greater Manchester.** Utility / Economy / 250 Wh is the only completion change across all four jobs. Its demand drops from 216.75 to 206.40 Wh against 212.50 Wh usable, moving from a 4.25 Wh shortfall to a 6.10 Wh reserve. This build replaces its 400 Wh counterpart on the frontier of finishing builds when comparing price, time and energy. Large / Performance / 400 Wh remains the fastest finisher. Battery completion is now zero, six and nine respectively.
- **London.** Compact / Performance / 150 Wh still has the lowest demand at 60.72 Wh. Large / Performance / 250 Wh stays the fastest finisher. The same seven 150 Wh builds and all 250 and 400 Wh builds finish.

The set of non-dominated finishers on price, time and energy also stays the same in Sheffield and London. These comparisons describe the four modelled jobs and keep the existing distinction between the reviewed Sheffield prototype and exploratory or provisional scenarios.

## Evidence

| Evidence | v0.12 | v0.13 |
|---|---|---|
| Specialist regression fixture | [CSV](../../tests/fixtures/delivery_job_results_v12.csv) | [CSV](../../tests/fixtures/delivery_job_results_v13.csv) |
| Specialist runs with observed outcomes | [CSV](../all-runs-v12.csv) | [CSV](../all-runs-v13.csv) |
| Sheffield details | [Report](../sheffield-all-combos-v12.md) | [Report](../sheffield-all-combos-v13.md) |
| Specialist printable results | [HTML](../../learning/paper/delivery-job-results-v12.html) | [HTML](../../learning/paper/delivery-job-results-v13.html) |
| Milton Keynes exploration | [CSV](milton-keynes-route-0-v12.csv) | [Flat v0.13 CSV](milton-keynes-route-0-flat-v13.csv) |
