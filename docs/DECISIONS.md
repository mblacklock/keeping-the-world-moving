# Current decisions

Updated 20 December 2026. This record distinguishes current decisions from superseded approaches. See [status](STATUS.md) for the implemented baseline and [TODO](../TODO.md) for outstanding work.

## 25 km/h operating ceiling — 20 December 2026

Approved and implemented for all four active city jobs. Motor assistance retains its separate 25 km/h cutoff. Lower inherited Sheffield and Manchester edge limits are removed. The [v0.21 evidence](all-runs-v21.md) preserves the speed-only baseline with prior route geometry.

## Greater Manchester proportional route — 20 December 2026

Approved and implemented at v0.22: three 4 km districts, 2 km access each way, unchanged gradients, 72 kg and 18 deliveries. Use the [approved access and mechanical energy investigation](experiments/manchester-access-25kmh-investigation.md). The investigation includes a full mechanical energy balance using achievable cruise speeds and drag forces. As of commit `2e1d6d5f`, the student calculation compares only rolling resistance and rolling work for Compact and Large with Economy / 350 Wh. The full balance remains in the internal investigation record. Sixteen common specifications complete every city. The [v0.21 Manchester job](archive/greater-manchester-v21-job.json) and its numerical evidence are historical. The catalogue, shared speed policy and physics remain unchanged.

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

The earlier Sheffield-first sequencing was superseded by the delivery-ready session milestone.

## Educational and product boundaries

- The simulator is experimental apparatus. Written reasoning, maths, predictions and recommendations belong in separate resources. Experiments remain freely runnable.
- Reuse the settled v0.16 shared simulator interface and component catalogue, and v0.14 physics, for Greater Manchester and London. The owner previously reviewed the Sheffield interaction as engaging, intuitive and clear.
- No automatic recommended build, grading, compulsory calculations, artificial minimum-speed rule or hidden performance bonus.
- Multiple successful designs and some informative failures are useful. There is no target completion percentage to tune towards. Discovering that the smallest battery is insufficient is a valid engineering result.
- Lower mass helps Sheffield climbing. The educational task foregrounds drive capability and keeps the trade-off between payload capacity, mass, purchase price, journey time and battery reserve.
- Economy is a legitimate cheaper choice with a lower steady climbing speed.
- Sheffield has no fixed deadline or purchase budget. Keep measured time, climbing speed and price; remove under/over-budget and inside/beyond-time verdicts. Later client constraints can be introduced in discussion.

## Historical Sheffield configuration

The former 68 kg job had 16 stops in Hillsborough, Peak District and Meadowhall, with 26 / 24 / 18 kg district loads and 250 m depot access each way. The three climbs were 6%, 9.5% and 4% in that order. Compact used three outings, Utility two, and Large one. The rolling 40 kg route superseded this job. The [archived job](archive/sheffield-68kg-job.json) and [v0.14 results](sheffield-all-combos-v14.csv) preserve it.

## Visual and technical choices

- Plain HTML/CSS/JavaScript modules and SVG; no backend or runtime network dependencies.
- Three synchronized views: rounded schematic plan, current terrain/bike, whole-job elevation profile with position dot. On desktop, three equal-height panels fill the available viewport space below the city introduction. The visualisations expand within the central panel, with controls above and results aligned at the top of the adjacent panel. Model assumptions and limitations are documented in MODEL_NOTES.md. On narrow screens the panels stack. Curves are shared by roads, stops and animated position.
- Bike shape changes with chassis. The rider has longer hair and retains the helmet/practical style; no pedagogical claim is attached to that cosmetic choice.
- Pause/resume/replay, acceleration to 480×, paired attempt comparison and CSV export. Incomplete attempts distinguish observed outcomes from projected full-job demand.
- Modular development source; build static hosted files and standalone single HTML from the same source. The initially discussed Vite dependency was unnecessary; small Node scripts currently handle serving/building without installation.
- Hosting/distribution remain undecided. Do not publish merely because a deploy tool is available. Current delivery is local prototype plus generated distribution files.

## Expansion city focus

Sheffield foregrounds drive capability on climbs, Greater Manchester chassis capacity and repeated journeys, and London repeated acceleration, vehicle mass and kinetic energy in stop-start operation. Each city should have a clear reason to prefer one component while preserving trade-offs among the others. The [40 kg Sheffield investigation](experiments/sheffield-40kg-investigation.md) evaluates alternatives for review.

## Sheffield steady climbing and superseded approaches

- The approved investigation uses force and power to predict and explain steady climbing speed on the sustained 9.5% section with 10 kg aboard. The [current worked inputs](MODEL_NOTES.md#current-numerical-evidence) use Catalogue B.
- The earlier question asked whether the bike could start on a hill or would stall. Steady climbing superseded that enquiry. Gear choice, available force near rest and rider effort remain model limitations.
- The proposed 8 km/h minimum was rejected as arbitrary. A forced failure for the Economy drive is outside the approved activity.
- An earlier district-order experiment explored how shared loads change with sequence. See the [historical findings](MODEL_NOTES.md#historical-district-order-experiment).

## Later cities and common fleet

- Greater Manchester replaces Melbourne in the teaching plan. Its agreed focus is chassis capacity. The inherited Melbourne-derived job is archived. London foregrounds repeated acceleration. Battery reserve remains an observable outcome. Its inherited numerical job and client assumptions were provisional.
- Greater Manchester became playable before the London scenario was approved. The [project brief](PROJECT_BRIEF.md#intended-story) records the session sequence.
- Groups investigate one assigned expansion city. The facilitator introduces **one company, one bike** after those investigations. Different local priorities should create a real compromise with overlapping benefits and no predetermined winner. Discuss the practical benefits of standardising the fleet when revealing the [25-minute group challenge](../learning/student/shared-fleet.html). Students use their city evidence and Fleet review to negotiate a specification that completes all four jobs. Reflection uses authentic undergraduate experiences.
- The fleet review screen is implemented. All five student activities (Milton Keynes, Sheffield, Greater Manchester, London and shared fleet) are approved, subject to integrated rehearsal. The 22-slide presentation, including a dedicated near-peer conversation before the final fleet decision and a closing discussion and Q&A, is approved, subject to integrated session rehearsal. Its standalone HTML is the primary delivery format, generated alongside an optional PDF backup from the editable deck. The facilitator guide is synchronised and ready for independent review before integrated rehearsal. The [contingency pack](../learning/paper/README.md) uses the existing student worksheets and calculations. Mentors reveal model-generated outcomes for student-selected configurations and use the shared-fleet table after the usual reveal. Integrated rehearsal is pending.

## Historical Route 0 numerical investigation

On 30 November 2026 the proposed Milton Keynes 5 km / 24 kg / six-stop job was investigated numerically on develop, before implementation. See [Milton Keynes Route 0 investigation](experiments/milton-keynes-route-0.md). The initial run exposed an assist-cutoff power-accounting defect affecting 24 builds. The shared v0.12 solver now balances these operating points. The [comparison](experiments/assist-cutoff-v12.md) records the effect across all jobs. v0.11 evidence remains available for comparison.

## Common nominal drive efficiency

Economy, Balanced and Performance adopted 80% nominal efficiency in v0.13 and retain it in the current baseline. A higher power rating does not inherently make a motor more efficient. Holding efficiency constant helps students isolate power and torque in their design comparisons. The other component values are as specified for v0.12. See the [before/after investigation](experiments/drive-efficiency-v13.md) for the effects on all four scenarios.

## Approved Milton Keynes and city selection

Milton Keynes was initially implemented with v0.13 physics and now uses the shared v0.14 physics. Its fictional 5 km loop has seven equal travelling legs, six 4 kg stops, one outing for every chassis and a 25 km/h ceiling. It uses the shared components and service timing and has no budget or deadline. The shared engine models a delivery group with a depot-to-depot loop and optional access roads. The route 1.1 refinement adds a 2% climb on leg 3 and a −2% descent on leg 4. Both legs have equal length, so the route returns to depot elevation.

The student city list explicitly enables Milton Keynes (default), Sheffield and Greater Manchester. Switching retains the selected components, resets the active run and scopes comparisons and CSV exports to the selected city. Provisional city data remains available for engineering analysis. The first release of the selector excluded London. Fleet review was added separately after all four city jobs were approved.

Show completed and observed run durations in minutes and seconds across the playable cities. Round the underlying full-precision duration to the nearest second for display. CSVs retain numerical minutes.

## Archive policy

Original handover resources are preserved under `archive/handover/` and historical prototypes/results under their version labels. They are not current instructions. Root `AGENTS.md` and the current brief/status/decisions/model notes govern future work. Numerical changes must be explicit and regenerate matching baselines and paper tables.

### Integrate acceleration over the distance travelled (30 November 2026)

The v0.14 model shares one travelling-leg calculation across delivery jobs and playback. Acceleration consumes part of the leg distance and its mechanical work is integrated over that distance. Cruise covers the remaining distance. See the [baseline comparison](experiments/acceleration-v14.md).

### Adopt the rolling 40 kg Sheffield route (30 November 2026)

Use Hillsborough and Peak District as two rolling delivery loops. The 1.35 km, 9.5% section is long enough to compare steady climbing speeds while carrying 10 kg. Sheffield’s teaching question concerns steady speed. The [v0.15 scenario comparison](experiments/sheffield-rolling-route.md) preserves the original rolling-route analysis. The [v0.16 results](sheffield-all-combos-v16.md) apply the approved battery catalogue.

### Adopt shared battery catalogue B (30 November 2026)

Use 125 Wh (1.4 kg, £130), 200 Wh (2.0 kg, £175) and 350 Wh (3.0 kg, £270), with 85% usable capacity. The 200 Wh pack is preselected for the first experiment. The [catalogue investigation](experiments/battery-catalogue-investigation.md) shows why the smallest pack comfortably covers Milton Keynes and why chassis and drive matter at that capacity in Sheffield. This is the agreed battery baseline for Greater Manchester and London development.

### Historical 3 km Greater Manchester route (1 December 2026; superseded at v0.22)

Enable the approved 72 kg job. The Salford Quays, Ordsall and Trafford Wharfside loops retain the investigated distances, grades and drop positions. Each outing travels the 3 km access road in both directions. Use force and distance to explain mechanical work and compare it with time and electrical demand. The larger chassis can finish sooner while drawing more battery energy. Keep the [inherited job](archive/greater-manchester-provisional-job.json) as historical evidence. See the [approved investigation](experiments/greater-manchester-investigation.md).

### Spread the Manchester elevation changes across each district (1 December 2026)

The three loops now use different rolling grades across their full 6 km. The canal-side access rises gently by 3 m before the junction and returns to depot level on the way back. The districts retain their earlier peak heights relative to the junction. The shared dashboard and elevation renderer serve all cities. The [original Manchester job](archive/greater-manchester-v17-job.json) and [v0.17 evidence](all-runs-v17.md) retain the earlier immediate descents. The revised Manchester terrain was first recorded in [v0.18](all-runs-v18.md).

### Refine the Milton Keynes and Sheffield profiles (1 December 2026)

Milton Keynes keeps a 2% climb within a broader rise and a stepped descent. Sheffield varies the approach and return grades while keeping 229.25 m of ascent, the 158.25 m high point and the sustained 1.35 km teaching climb at 9.5% with 10 kg aboard. Cargo, stop locations and travel distances are unchanged. See [Milton Keynes v0.19](experiments/milton-keynes-route-0-v19.md) and [Sheffield v0.19](sheffield-all-combos-v19.md). The [previous Sheffield route](archive/sheffield-rolling-v18-job.json) remains in the archive.

### Adopt the 12 km London route (2 December 2026)

Enable the two fictional 6 km loops in Soho and Covent Garden. Each district has 24 drops and 20 kg of cargo. Keep the investigated rolling grades, 100 m of flat depot access each way and the shared 25 km/h operating ceiling. Compact takes two outings for 12.4 km. Utility and Large take one outing for 12.2 km. The approved student investigation in commit `2e1d6d5f` uses Utility / 200 Wh to estimate kinetic energy and acceleration time to 25 km/h across all three drives, including 48 accelerations. Keep the route introduction neutral about component choices. See the [approved investigation](experiments/london-investigation.md#revised-distance-study), [v0.20 results](all-runs-v20.md) and [archived provisional job](archive/london-provisional-job.json).

### Implement fleet review

Use the approved city jobs and existing component controls to evaluate one common specification. Allow one saved comparison build for the browser session. Keep the four city histories separate, show actual outcomes and projected shortfall for incomplete jobs, and let the group decide which compromise it prefers. See the [fleet investigation](experiments/fleet-investigation.md).
