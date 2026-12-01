# Greater Manchester — exploratory chassis-capacity investigation

**1 December 2026 · v0.16 components · v0.14 physics**

The original 3 km case was implemented in v0.17. The [v0.18 results](../all-runs-v18.md) keep the same distances and completion outcomes with different rolling profiles and a 3 m rise along the canal-side access. The grades and calculations below describe the original investigation. The original West, North and East labels below correspond to Salford Quays, Ordsall and Trafford Wharfside on the Castlefield map.

**Original recommendation: 3 km of flat depot access each way.** This makes the one-outing advantage easy to see while keeping Utility a useful middle choice. Large runs the job much faster and does less rolling-resistance work than Compact. Compact still draws less battery energy. The scenario supports asking how a heavier bike can be a more efficient delivery vehicle by making students specify what they mean by *efficient*.

## Route and method

The fictional job serves 72 kg in three 24 kg districts, visited West, North and East. Each district is a separate 6 km loop with six 4 kg deliveries halfway along successive 1 km legs, at 0.5, 1.5, 2.5, 3.5, 4.5 and 5.5 km. Each loop starts and ends at the shared junction and returns to its starting elevation. Gradients in travel order are:

| Loop | Grades on successive 1 km legs | Cumulative ascent |
|---|---|---:|
| West | 0%, +0.6%, −0.6%, 0%, 0%, 0% | 6 m |
| North | 0%, +0.4%, +0.4%, −0.4%, −0.4%, 0% | 8 m |
| East | 0%, 0%, +0.8%, −0.8%, 0%, 0% | 8 m |

Use a uniform 21 km/h district limit and the inherited 22 km/h limit on the flat access. The shared model governs rider effort, loading, unloading, acceleration, reserve and exhaustion. Each outing serves whole districts in fixed order with a battery charge that carries over between outings. Compact takes 24 + 24 + 24 kg, Utility 48 + 24 kg, and Large 72 kg in one outing. There is no purchase budget or delivery deadline. Only the access length varies between the four cases. Every additional kilometre each way adds 6 km to Compact’s job, 4 km to Utility’s and 2 km to Large’s.

Run `node scripts/investigate-greater-manchester.mjs` from the repository root. The runner uses the production planning and playback functions with a process-local experimental job key. The [108 numerical results](greater-manchester-results.md) include planned distances and outings, projected times and electrical demand, reserve, observed delivered cargo and stopping outcomes, purchase price and the non-dominated finishers. The inherited placeholder remains in the [archive](../archive/greater-manchester-provisional-job.json) and in the [v0.16 evidence](../all-runs-v16.md).

## What changes with depot distance

| Access each way | Compact / Utility / Large planned km | Finishers | Finishers on Compact (125 / 200 / 350 Wh) | Utility | Large |
|---:|---|---:|---|---|---|
| 1 km | 24 / 22 / 20 | 21/27 | 3 / 3 / 3 | 0 / 3 / 3 | 0 / 3 / 3 |
| 2 km | 30 / 26 / 22 | 16/27 | 0 / 3 / 3 | 0 / 3 / 3 | 0 / 1 / 3 |
| 3 km | 36 / 30 / 24 | 15/27 | 0 / 3 / 3 | 0 / 3 / 3 | 0 / 0 / 3 |
| 4 km | 42 / 34 / 26 | 12/27 | 0 / 3 / 3 | 0 / 0 / 3 | 0 / 0 / 3 |

At the proposed 2 km starting point, Large saves 8 km and about 24 minutes against Compact with Economy and 200 Wh. The heavier bike still consumes more energy, 161.89 versus 109.19 Wh. At 3 km it saves 12 km and about 35 minutes with Economy and 350 Wh. The larger battery demand persists for every drive and pack matched across chassis, at every tested distance. No larger chassis can use a smaller battery than a lighter one with the same drive. At 4 km the rolling-work saving is larger, but Utility also needs 350 Wh, which weakens its role as the middle option.

| Example finishers at 3 km access | Outings | Distance | Price | Job time | Electrical demand | Usable reserve |
|---|---:|---:|---:|---:|---:|---:|
| Compact / Economy / 200 Wh | 3 | 36 km | £1,755 | 124.53 min | 130.61 Wh | 39.39 Wh |
| Utility / Economy / 200 Wh | 2 | 30 km | £2,125 | 106.46 min | 154.00 Wh | 16.00 Wh |
| Large / Economy / 350 Wh | 1 | 24 km | £2,700 | 89.64 min | 177.54 Wh | 119.96 Wh |

Utility saves about 18 minutes over Compact while still using the 200 Wh pack. Large / Performance saves about 2 minutes over Large / Economy at 3 km, for £430 extra and 10.5 Wh more. With Compact on 350 Wh, that drive change saves about 35 seconds and adds about 2 Wh. The road caps limit the value of more power. Chassis capacity dominates time, while drive choice still affects cost, acceleration and energy.

Nine finishers are non-dominated at each access length when minimising **price, full-job time and electrical demand**. The identities are listed for each case in the numerical tables. Counting only complete jobs matters. For example, Large / Economy / 200 Wh at 3 km drops all 72 kg but runs out 1.05 km before reaching the depot. Reserve can be valued separately when justifying a design.

## Teaching calculation

Use the same Economy drive and 350 Wh pack on all three chassis, so students can isolate the chassis and all builds return to the depot. The model uses a 75 kg rider, a 3 kg pack in this comparison, and a rolling coefficient of 0.009. Calculate **F = Crr × m × g** with **g = 9.81 m/s²**, then **W = F × d** with distance in metres. This is mechanical work against rolling resistance.

A quick estimate takes the bike, rider and battery plus half the maximum outing load as a single representative mass. Here that matches the distance-weighted mass for Compact and Large because each of their outings starts at the same respective load and the drops are symmetric. It overestimates Utility’s work, since Utility starts at 48 kg on the first outing and 24 kg on the second. At 3 km, the two Utility outings cover 18 km and 12 km. Use **149 kg** for the first outing and **137 kg** for the second. The distance-weighted mass is **(149 × 18 + 137 × 12) / 30 = 144.2 kg**. Summing work outing by outing gives the same result as summing it over every travelling leg on this route.

| Economy / 350 Wh, 3 km access | Single representative mass | Distance-weighted mass | Single-mass rolling work | Leg-by-leg rolling work |
|---|---:|---:|---:|---:|
| Compact | 124.0 kg | 124.0 kg | 394.13 kJ | 394.13 kJ |
| Utility | 149.0 kg | 144.2 kg | 394.66 kJ | 381.94 kJ |
| Large | 180.0 kg | 180.0 kg | 381.41 kJ | 381.41 kJ |

For example, Large has a rolling force of about 15.89 N, compared with Compact’s 10.95 N. Multiplying by 24,000 m instead of 36,000 m gives Large **3.2% less rolling work**. For these same packs, the Compact–Large rolling-work curves cross at **2.625 km** of access each way, from `124 × (18 + 6a) = 180 × (18 + 2a)`, with `a` in km. At 4 km the saving is about 10%. Use half the starting payload **per outing** for a classroom calculation on this layout. When deliveries are unevenly spaced, weight the mass by the distance it is carried.

Electrical demand also reflects aerodynamic drag, gradient, acceleration, rider work, motor losses and auxiliary draw. At 3 km access the large bike has a higher drag force at the same speed because its drag area is larger. Its shorter journey still gives it a lower estimated total aerodynamic work (449.75 versus 481.99 kJ). On the same matched builds the modelled rider contributes about **112 Wh at the wheel on Large versus 161 Wh on Compact**. The shorter ride gives the rider less time to contribute power. The motor supplies about **135 versus 95 Wh at the wheel**. Dividing motor output by 80% efficiency and adding 6 W of auxiliary draw over the whole job gives **177.54 versus 131.77 Wh from the battery**. The work terms are model estimates. Aerodynamic work is estimated from the recorded speed trajectory and the integrator approximates drag within acceleration steps.

A useful prompt is **“Which bike saves the most delivery time, which does the least rolling work, and which uses the least battery energy? Why can these answers differ?”** Compare Compact and Large first, then ask students how Utility changes the decision. The 3 km route is a strong candidate if the learning goal is to weigh throughput against energy and price. The tested cases do not support a claim that a larger bike saves battery energy or can downsize its pack.
