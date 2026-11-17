# International Expansion — Undergraduate Facilitator Guide
**Specialist routes A, B, C | 35–40 minutes | Draft 1**

## Purpose and delivery
Each team gets **one route** after completing Route 0. Give groups comparable time and the same component catalogue / simulator; they use **their own worksheet** for predictions, calculations and experiment notes. The final cross-city decision is **not revealed until after** the specialist recommendations.

Students should identify plausible configurations, make a useful estimate, run a few purposeful experiments, compare several viable designs and defend a recommendation. **The simulator is experimental apparatus, not an automated tutor or optimizer.** The paper result tables replace the simulator where needed; they do not replace the reasoning on the worksheets.

All city routes are illustrative and do not claim to reproduce measured roads or local delivery fleets.

## Approximate timing (40 minutes maximum)
| Time | What happens | What mentor does |
|---|---|---|
| 0–5 | Reveal city/client brief; teams identify essential requirements | Ask what success means and which trade-offs may arise |
| 5–17 | Students estimate one key performance requirement | Support equations and units; encourage predictions, not rote arithmetic |
| 17–23 | First experiment and discrepancy discussion | Ask students what the observed data reveals and what the first calculation omitted |
| 23–35 | Change components strategically; compare 2–3 designs | Insist on a verbal prediction before each experiment, without imposing a software gate |
| 35–40 | Write recommendation and 60–90 s handover | Invite evidence-based justification; prepare for whole-company discussion |

**Flexible pacing:** A group that struggles can use a partially worked example and complete one focused comparison; a confident group can investigate a third configuration or a stronger reserve/cost argument. Avoid pushing a group through all 36 configurations.

## Engineering worked examples and useful anchors
### Sheffield — Force, power and climb
Initial compact / 300 Wh starting mass: 34 + 2.6 + 75 + 26 = **137.6 kg**. Using 9.5% as decimal 0.095, \(F_{hill}\approx137.6\times9.81\times0.095=128.2\) N. At 10 km/h = 2.778 m/s, climbing-only mechanical power is **~356 W**. This is not a motor rating requirement; rider contribution, rolling resistance, drag, torque limits, and parcel deliveries affect actual attainable speed.

**Model results, compact / 300 Wh:** Economy **£1,810, 67.5 min, 194 Wh, slowest 6.2 km/h**; Balanced **£1,990, 60.6 min, 207 Wh, 7.7 km/h**; Hill-focused **£2,240, 57.4 min, 181 Wh, 9.0 km/h**. All meet the deadline, but the extra investment buys different speed/energy performance. Do not present one as the correct answer.

### Melbourne — Energy, reserve and range
Planning estimate: 74 km × 5.5 Wh/km = **407 Wh**. 85%-usable batteries yield **255, 382.5, 510, 680 Wh** for 300, 450, 600, 800 Wh nominal respectively. A 450 Wh nominal battery *appears marginal/inadequate under the planning estimate*; 600 Wh leaves **103 Wh** provisional reserve.

**Model results:** Compact / Economy / 600 Wh **£2,055, 209.1 min, 395 Wh, ~115 Wh reserve**; Compact / Balanced / 450 Wh **£2,100, 208.2 min, 374 Wh, ~8 Wh reserve**; Compact / Hill-focused / 450 Wh **£2,350, 207.7 min, 360 Wh, ~22 Wh reserve**. A 450 Wh option can technically complete the simulated route but gives slim reserve. This is good discussion: **passing once vs robust operation**. The planning assumption is deliberately approximate; show why models/measurements matter.

### London — Payload and repeated acceleration
Compact payload limit **28 kg**, so it cannot carry 42 kg. Utility **48 kg** and Large **75 kg** can. Utility / 300 Wh mass: 47 + 2.6 + 75 + 42 = **166.6 kg**. At 20 km/h = 5.556 m/s, \(\frac12 mv^2=2571\) J = **0.714 Wh** mechanical. Multiplying by 83 yields **~59.3 Wh**; at 80% efficiency gives **~74.4 Wh electrical-equivalent**, *not a simulated battery figure* (because rider power contributes, payload decreases, speeds vary, etc.). Note that the 83 stops are a modelled route characteristic and not literally 83 full 0-to-20 km/h motor-only accelerations.

**Model results:** Utility / Balanced / 300 Wh **£2,360, 75.8 min, 183 Wh**; Utility / Hill-focused / 300 Wh **£2,610, 74.5 min, 162 Wh**. For a larger bike, additional chassis mass can slow acceleration and increase energy use; not all Large combinations meet the deadline. A larger battery can add expense without useful benefit. The 28-second per parcel service time in the model also helps explain why faster motor power yields limited total time savings.

## The near-peer mentoring moments — share *your* perspective
Mentors are not expected to ask Year 12 students whether they have studied engineering at university. Instead, every mentor prepares **two real, short personal examples** in advance, linked to the work students are doing. For example:

- **At the calculation stage:** Share a genuine moment when maths or physics became useful for a practical design decision in your course, including how you learned it.
- **After the first unexpected experimental result:** Share a time when lab tests, simulation or prototyping changed an initial assumption; explain what you did next.
- **During design comparison:** Share a team project in which more than one design could work, but a compromise was needed.
- **At the end:** Briefly describe the type of mechanical engineering project you enjoy, and another area of engineering where similar thinking applies.

An example can take **30–60 seconds**, be authentic and informal, and should happen *during* the activity — not as an extra lecture. Don't invent stories; invite a mentor who lacks a directly matching experience to talk about a broader project or to say how they've seen others approach the problem.

## Common facilitation cautions
- **Don't imply all 36 options are viable** for each city. Payload, time, battery and budget each matter.
- **Don't make one number into the whole objective.** Consider purchase cost, travel time, energy reserve and suitability for the customer.
- **Don't equate power with torque**, or motor output with the sum of all climbing losses. Approximate calculations are deliberately simpler than the simulator.
- **Don't make students calculate the physics that the simulator is supposed to experiment with in every segment.** Two connected quantities in one guided example suffice; the rest is interpretation.
- **Don't reveal the final common-fleet decision early.** The students should optimise locally before discovering the broader system problem.
- **Paper mode:** Use the same city brief and worksheet. A facilitator looks up a selected bike in the existing performance table; results should be revealed as experiments are requested, not distributed all at once.

## Handover to the next activity
Each team reports: (1) the key requirement, (2) a recommended configuration and two performance figures, (3) one compromise. Only after those reports, reveal that the company wants a **single specification for the three cities**. The main facilitator then operates the simulator, takes suggestions from each team, tests a common design across all three routes, and introduces simplified company-wide purchasing/maintenance savings. The saving is an explicit scenario assumption and should be chosen deliberately, not presented as a modelled or verified commercial fact.

## What to learn from a pilot
Track: time spent understanding each brief; whether the calculations change choices; whether participants form and test a prediction; whether two or more defensible designs arise; whether London feels as rich as Sheffield/Melbourne; and whether the 60–90 s handover is realistic. Adjust pacing and prompts before introducing additional variables.
