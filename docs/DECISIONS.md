# Current decisions

Updated: 23 November 2026. Historical plans are preserved in `archive/`; this file describes the current agreed direction.

## Title and repository organization

- The overall published IMechE activity is **Keeping the World Moving**. **Can You Deliver?** is the cargo-bike challenge/simulator within it.
- Use one repository, `keeping-the-world-moving`, for the software and learning resources.
- `learning/student/`, `learning/facilitator/` and `learning/paper/` are the homes for current learning materials. New directory READMEs identify pending work and link historical source drafts without presenting them as finished resources.
- Keep `src/`, `tests/`, `scripts/`, `index.html` and simulator output/build names in place. Project/engineering notes remain in `docs/`; old handover resources remain in `docs/archive/`.
- The active printable result file is in `learning/paper/`, generated from the same model as the simulator. Historical result files remain historical.

## IMechE meeting decisions — 23 November 2026

At the IMechE meeting on **23 November 2026**, Ian was happy with the concept and progress. He confirmed that the activity meets the programme's three golden threads: **creativity, sustainability and making the world better**. This is programme feedback, not evidence of learner delivery or validation.

The expected group is approximately **six Year 12 students**. The preferred arrangement is **three pairs**, each assigned a different specialist city, adaptable after trial delivery. Every student encounters Milton Keynes followed by **one assigned specialist city**, not all three. Ian particularly liked the final **one company, one bike** challenge, so retaining multiple specialist cities is important.

Keep meaningful engineering calculations, introducing them through experimentation and design decisions. Avoid foregrounding the terms “maths” and “physics” in student-facing language; lead with questions about a bike's behaviour, design choices and evidence.

Project plan: [Notion project plan](https://app.notion.com/p/421bfb2f7762815ebbd4eef6da98057a).

The first draft is required by **mid-December 2026**, ready to deliver rather than merely ready for conceptual review. The exact delivery date remains to be confirmed. Required outputs are:

- A complete two-hour presentation.
- Teachers' notes with timings, instructions, expected outcomes and near-peer mentoring prompts.
- A working interactive simulator covering Milton Keynes and the three required specialist scenarios.
- Supporting student activities and a practical fallback that allow the session to continue without the interactive simulator.
- A functional final shared-fleet challenge: teams bring city evidence, compare a common specification and justify the compromise.

Prioritise a complete, integrated learning experience over excessive refinement of individual simulation features. Readiness requires an end-to-end rehearsal of instructions, resources, transitions and the final challenge; this is a planned check, not a claim that the session is already tested or validated.

The earlier Sheffield-first sequencing is superseded as the overall delivery priority. Its climbing-model audit remains necessary for any claim about starting or stalling, but the other delivery workstreams should progress alongside it. This decision does not approve numerical specifications for the planned cities or alter the existing simulator.

## Educational and product boundaries

- The simulator is experimental apparatus. Written reasoning, maths, predictions and recommendations belong in separate resources. Experiments remain freely runnable.
- Preserve the current Sheffield interaction: the owner has tried it and finds it engaging, intuitive and clear. Prioritise a complete, integrated delivery draft over individual feature refinement, while keeping Sheffield's unresolved engineering assumptions explicit.
- No automatic recommended build, grading, compulsory calculations, artificial minimum-speed rule or hidden performance bonus.
- Multiple successful designs and some informative failures are useful. There is no target completion percentage to tune towards. Discovering that the smallest battery is insufficient is a valid engineering result.
- Sheffield should favour lower mass. Compact winning locally is acceptable; do not invent a benefit for a larger chassis just to make every choice equally attractive.
- Economy may climb slowly and remain a legitimate cheaper choice. A real inability to start/climb must follow defensible physics, not a rule that the cheapest drive must fail.
- Sheffield has no fixed deadline or purchase budget. Keep measured time, climbing speed and price; remove under/over-budget and inside/beyond-time verdicts. Later client constraints can be introduced in discussion.

## Current Sheffield configuration

- District names A/B/C are Hillsborough, Peak District and Meadowhall (23 November 2026). These are labels for the existing fictional branches, not actual street routes; geometry, loads and gradients are unchanged.

- Fixed 68 kg job, 16 delivery stops, three district loads 26 / 24 / 18 kg.
- Shared junction and 250 m depot access each way. Each district is served once. Reloads repeat the access road, not a compulsory whole-city circuit.
- Baseline order: medium / big / small, climbs 6% / 9.5% / 4%. Return roads close each local loop at junction elevation.
- Districts are kept together and assigned A/B/C in order. Compact uses three loads, Utility two, Large one. This is a transparent simplification, not globally optimized logistics.
- Actual cargo decreases at individual stops; loading/service time and auxiliary energy are included. Depot visits do not recharge or swap batteries.
- Economy / Balanced / **Performance** drive names. The existing `hill` identifier is internal compatibility data, not the display name.
- The original delivery-job catalogue used 150 / 250 / 400 Wh with 85% usable capacity. Catalogue B supersedes it in v0.16.
- A 25 km/h company operating ceiling, with lower road caps, is a scenario assumption distinct from the assistance cutoff. Descents assume controlled braking; no regenerative braking.

## Visual and technical choices

- Plain HTML/CSS/JavaScript modules and SVG; no backend or runtime network dependencies.
- Three synchronized views: rounded schematic plan, current terrain/bike, whole-job elevation profile with position dot. On desktop, three equal-height panels fill the available viewport space below the city introduction. The visualisations expand within the central panel, with controls above and results aligned at the top of the adjacent panel. Model assumptions and limitations are documented in MODEL_NOTES.md. On narrow screens the panels stack. Curves are shared by roads, stops and animated position.
- Bike shape changes with chassis. The rider has longer hair and retains the helmet/practical style; no pedagogical claim is attached to that cosmetic choice.
- Pause/resume/replay, acceleration to 480×, paired attempt comparison and CSV export. Incomplete attempts distinguish observed outcomes from projected full-job demand.
- Modular development source; build static hosted files and standalone single HTML from the same source. The initially discussed Vite dependency was unnecessary; small Node scripts currently handle serving/building without installation.
- Hosting/distribution remain undecided. Do not publish merely because a deploy tool is available. Current delivery is local prototype plus generated distribution files.

## Expansion city focus

Sheffield foregrounds drive capability on climbs, Greater Manchester chassis capacity and repeated journeys, and London battery choice in stop-start operation. Each city should have a clear reason to prefer one component while preserving trade-offs among the others. The [40 kg Sheffield investigation](experiments/sheffield-40kg-investigation.md) evaluates alternatives for review.

## Sheffield climbing: unresolved, with rejected assumptions recorded

- The user originally expected a calculation about whether the drive can move uphill at all. That remains the question to resolve, rather than silently substituting an arbitrary chosen climbing speed.
- The proposed 8 km/h requirement was not justified and was rejected. It must not appear as a settled activity requirement.
- Force/torque and power/speed address different questions. Audit available wheel force, gearing interpretation, rider effort and low-speed behaviour before claiming the model demonstrates starting/stalling.
- A concise calculation on the steepest hill may suffice. The purpose is prediction/explanation and an actual design decision, not repetitive arithmetic before every run.
- District order is a possible later investigation. Compact's separate loads can make total time/energy order-independent; Large's carried load changes as deliveries are made; Utility can also change load grouping. Keep these effects distinct. No order control is currently authorized as a feature.

## Later cities and common fleet

Agreed educational direction, recorded 23 November 2026:

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. The approved route is implemented.
2. **Sheffield — hills and climbing.** Investigate mass and drive performance using the existing reviewed visual prototype, preserving its outstanding engineering-model questions.
3. **Greater Manchester — cargo capacity, distance, depot trips and efficiency.** A planned specialist investigation; existing Melbourne-derived values are provisional and do not establish a Greater Manchester model.
4. **London — stop-start deliveries and acceleration.** A planned specialist investigation; existing numerical data is provisional.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

- Greater Manchester is the proposed replacement for the earlier Melbourne concept. Its educational focus is agreed; its numerical scenario is not. An earlier name-only edit changed labels in source/results. Those Melbourne-derived values remain historical/provisional and do not establish a Greater Manchester model. Preserve them during this documentation update.
- The London focus is agreed; its existing numerical values and client assumptions remain provisional. The desired forgiving introduction and observable trade-offs are design goals, not tested outcomes or a target completion percentage to force through tuning.
- Before city development, agree the job, component trade-offs, meaningful maths and observable evidence. Do not silently rename/reuse old numerical data as a new geographical scenario, expose new routes, add controls or draft worksheets on the strength of the narrative alone.
- Different local priorities should create a real shared-bike compromise, with overlapping component benefits. No predetermined city winners, common-fleet winner or standardisation calculation is agreed.
- Groups investigate one assigned expansion city each. The common-bike decision is facilitator-led, with no premature disclosure of the twist. Reflection uses authentic undergraduate experiences, without invented anecdotes.
- The whole approximately two-hour session is not implemented, tested or validated. Sheffield's reviewed prototype and unresolved climbing investigation remain the current development baseline.

## Route 0 numerical investigation

On 30 November 2026 the proposed Milton Keynes 5 km / 24 kg / six-stop job was investigated numerically on develop, before implementation. See [Milton Keynes Route 0 investigation](experiments/milton-keynes-route-0.md). The initial run exposed an assist-cutoff power-accounting defect affecting 24 builds. The shared v0.12 solver now balances these operating points. The [comparison](experiments/assist-cutoff-v12.md) records the effect across all jobs. v0.11 evidence remains available for comparison.

## Common nominal drive efficiency

Economy, Balanced and Performance use 80% nominal efficiency in v0.13. A higher power rating does not inherently make a motor more efficient. Holding efficiency constant helps students isolate power and torque in their design comparisons. The other component values are as specified for v0.12. See the [before/after investigation](experiments/drive-efficiency-v13.md) for the effects on all four scenarios.

## Approved Milton Keynes and city selection

Milton Keynes uses v0.13 physics on a fictional 5 km loop, seven equal travelling legs, six 4 kg stops, one outing for every chassis, a 25 km/h ceiling, shared components and service timing, and no budget or deadline. The shared engine models a delivery group with a depot-to-depot loop and optional access roads. The route 1.1 refinement adds a 2% climb on leg 3 and a −2% descent on leg 4. Both legs have equal length, so the route returns to depot elevation. Sheffield retains its existing branches and access road.

The student city list explicitly enables Milton Keynes (default) and Sheffield. Switching retains the selected components, resets the active run and scopes comparisons and CSV exports to the selected city. Provisional city data remains available for engineering analysis. Greater Manchester, London and the shared-fleet finale require separate implementation.

Show completed and observed run durations in minutes and seconds across the playable cities. Round the underlying full-precision duration to the nearest second for display. CSVs retain numerical minutes.

## Archive policy

Original handover resources are preserved under `archive/handover/` and historical prototypes/results under their version labels. They are not current instructions. Root `AGENTS.md` and the current brief/status/decisions/model notes govern future work. Numerical changes must be explicit and regenerate matching baselines and paper tables.

### Integrate acceleration over the distance travelled (30 November 2026)

The v0.14 model shares one travelling-leg calculation across delivery jobs and playback. Acceleration consumes part of the leg distance and its mechanical work is integrated over that distance. Cruise covers the remaining distance. See the [baseline comparison](experiments/acceleration-v14.md).

### Adopt the rolling 40 kg Sheffield route (30 November 2026)

Use Hillsborough and Peak District as two rolling delivery loops. The 1.35 km, 9.5% section is long enough to compare steady climbing speeds while carrying 10 kg. Sheffield’s teaching question concerns steady speed. Use the [v0.15 scenario evidence](experiments/sheffield-rolling-route.md) and retain the [former job](archive/sheffield-68kg-job.json) as a historical reference.

### Adopt shared battery catalogue B (30 November 2026)

Use 125 Wh (1.4 kg, £130), 200 Wh (2.0 kg, £175) and 350 Wh (3.0 kg, £270), with 85% usable capacity. The 200 Wh pack is preselected for the first experiment. The [catalogue investigation](experiments/battery-catalogue-investigation.md) shows why the smallest pack comfortably covers Milton Keynes and why chassis and drive matter at that capacity in Sheffield. This is the agreed battery baseline for Greater Manchester and London development.
