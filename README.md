# Keeping the World Moving

Updated: 23 November 2026. Project root: `C:\Backup Drive\Documents\django-apps\levelling_up`.

**Keeping the World Moving** is the published IMechE activity within Levelling Up: Engineering. This repository brings together its simulator, student resources, facilitator guidance, paper fallback and development documentation. Repository name: `keeping-the-world-moving`.

**Can You Deliver? — The Electric Cargo Bike Challenge** is the working challenge and simulator within the overall activity. Sheffield is the active prototype. The project owner has used it and finds it engaging, intuitive and clear. The priority is now a complete, integrated two-hour draft ready to deliver by mid-December 2026. Milton Keynes is the default playable city and Sheffield is selectable. Greater Manchester, London and the rest of the teaching pack remain planned.

## Agreed educational direction

The purpose is to develop engineering confidence, creativity, experimentation and meaningful decisions. Introduce useful calculations through testing and design choices, without foregrounding “maths” or “physics” in learner-facing language.

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. The approved 5 km loop is now playable.
2. **Sheffield — hills and climbing.** Investigate mass and drive performance using the existing reviewed visual prototype, preserving its outstanding engineering-model questions.
3. **Greater Manchester — cargo capacity, distance, depot trips and efficiency.** A planned specialist investigation; existing Melbourne-derived values are provisional and do not establish a Greater Manchester model.
4. **London — stop-start deliveries and acceleration.** A planned specialist investigation; existing numerical data is provisional.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

Milton Keynes is the implemented introduction and Sheffield is the reviewed specialist prototype. Greater Manchester replaces the earlier Melbourne concept in the teaching plan and awaits its scenario specification. Existing Melbourne-derived data, even where an earlier edit labels it Greater Manchester, is historical/provisional and does not represent an agreed Greater Manchester model. London also needs scenario design. The complete approximately two-hour session is not implemented, tested or validated.

## IMechE meeting and delivery priority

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

## Start here

- [Current progress](docs/STATUS.md)
- [Learning materials](learning/README.md) — student, facilitator and printable resources, with draft status recorded
- [Project brief](docs/PROJECT_BRIEF.md)
- [Agreed decisions](docs/DECISIONS.md)
- [Prioritized TODO](TODO.md)
- [Model assumptions and open questions](docs/MODEL_NOTES.md)
- [Agent instructions](AGENTS.md)
- [Documentation/results/archive index](docs/README.md)

## Repository structure

```text
README.md          Overall activity and starting point
AGENTS.md          Instructions for project agents
TODO.md            Prioritized outstanding work
learning/
  student/         Student activity sheets (current drafting pending)
  facilitator/     Mentor guides and session plan (current drafting pending)
  paper/           Printable experimental evidence and future paper pack
src/               Can You Deliver? simulator source
tests/             Model, geometry, regression and build checks
scripts/           Serve, test-support, build and result generators
dist/              Generated simulator distribution files
docs/              Project brief, decisions, progress, model notes and numerical audit
  archive/         Historical handover, worksheets and prototypes
```

Current learning documents belong in `learning/`; project/engineering documentation belongs in `docs/`. Archived worksheets stay marked as historical until revised for the current activity. The simulator keeps its Can You Deliver? title and existing build/output names.

## Develop and verify

Requires Node.js 20.11 or later. No dependency installation, backend, accounts or runtime external services are required.

```powershell
node scripts/serve.mjs
```

Open http://127.0.0.1:5173. Stop the server with Ctrl+C.

```powershell
node --test
node scripts/build.mjs
```

The small builder supports this project's named local imports and exported declarations; it fails on unsupported module syntax. Equivalent npm commands are in `package.json`, but npm is not needed.

## Distribution

- **Hosted static:** upload `dist/index.html` and `dist/src/` to a static host.
- **Standalone:** share `dist/can-you-deliver.html`. It embeds the JS, CSS, data and SVG for direct browser/offline use.

Both outputs come from the same editable source. Do not maintain distribution files separately. Hosting remains undecided and unpublished. The standalone build has been checked in Chrome as a local file with networking disabled. Verification on an institution-managed machine is still pending.

## Playable cities

- **Milton Keynes** starts the app on a fictional 5 km loop with six 4 kg drops and one outing for every chassis. The seven legs are equal, with a 2% climb on leg 3 and a −2% descent on leg 4. The speed cap is 25 km/h and the job has no budget or deadline. All 27 builds finish and match the v0.16 [numerical reference](docs/experiments/milton-keynes-route-0-v16.md).
- Choose **Sheffield** with the City selector. The chosen bike follows you. Switching stops the run and restores the new job's starting state. Completed attempts and CSV exports belong to their city and last for the browser session.

On desktop the dashboard shows the build, playback and two latest results together. On smaller screens the panels stack and scroll with the page.

## Current Sheffield experience

- A fictional 40 kg job across Hillsborough and Peak District. Each loop serves four 5 kg drops.
- The rolling route gains 229.25 m in total. The sustained 1.35 km climb at 9.5% carries 10 kg throughout.
- Compact takes two outings and travels 10.3 km. Utility and Large take one outing and travel 9.9 km. Only the flat 200 m depot access repeats for reloading.
- Cargo unloads at individual deliveries. Loading takes time, and battery charge carries across depot visits.
- Three chassis, Economy/Balanced/Performance drives and 125/200/350 Wh batteries: 27 builds. Twenty-two finish. The 125 Wh pack finishes with all Compact builds and Utility / Economy. All builds finish with the 200 and 350 Wh packs.
- Rounded schematic plan map, current terrain/bike and job elevation profile share one playback sample. Stops and marker positions follow the same curved geometry. The helmeted rider has longer hair.
- Run, pause/resume, replay and accelerate to 480×; compare the latest two attempts and export CSV. Refreshing clears session history; backgrounding the tab pauses playback.
- Component cost and total purchase price, time, climbing speed, energy and reserve remain visible. No Sheffield budget/deadline verdict, automatic recommended build, grading or calculation gates.

The model is an illustrative approximation, not commercial vehicle calibration or certification. Existing automated checks establish implementation consistency, not complete physical or educational validation.

## Source layout

| Path | Responsibility |
|---|---|
| `src/data/scenario.js` | Components, speed policy and legacy single-load route data |
| `src/data/jobs.js` | Milton Keynes and Sheffield jobs, provisional specialist data, active batteries and service assumptions |
| `src/model/physics.js` | Speed, resistance, motor-power and acceleration calculations |
| `src/model/delivery.js` | Loads, actual travel legs, delivery/loading events and job totals |
| `src/model/playback.js` | Synchronized sampling and battery exhaustion |
| `src/ui/cities.js` | Playable city list, copy and map selection |
| `src/ui/route.js` | Shared SVG curves, map positions, terrain, elevation profile and bike drawing |
| `src/main.js`, `src/styles.css`, `index.html` | Interaction, measurements, comparisons and appearance |
| `tests/` | Current-job, model/geometry invariants and historical numerical regression checks |
| `learning/` | Student/facilitator resources and printable evidence, separate from the simulator |
| `docs/archive/handover/` | Preserved original brief, guides, worksheets, numerical model and baseline |

## Regenerate evidence

```powershell
node scripts/generate-results.mjs
node scripts/review-designs.mjs
node scripts/export-run-table.mjs
node scripts/run-sheffield-combos.mjs
node scripts/investigate-milton-keynes.mjs
```

These update matching numerical/paper outputs and reports. Printable evidence is written to [learning/paper/delivery-job-results-v16.html](learning/paper/delivery-job-results-v16.html); numerical fixtures and technical reports stay in `tests/fixtures/` and `docs/`. Review a numerical change before accepting a regenerated baseline. The approved 125 / 200 / 350 Wh catalogue is the baseline for developing Greater Manchester and London. Current physics uses v0.14. See the [drive efficiency comparison](docs/experiments/drive-efficiency-v13.md) for changes from v0.12. The [engineering review](docs/ENGINEERING_REVIEW.md) and [Sheffield combinations](docs/sheffield-all-combos-v16.md) provide evidence. Greater Manchester and London outputs remain provisional. The [Sheffield route comparison and teaching calculation](docs/experiments/sheffield-rolling-route.md) explain the revised scenario. The second-city data is inherited from the Melbourne concept; a Greater Manchester label does not establish geographical or educational validity.

## Handover folder

The original root handover folder has been removed. All 17 files are preserved under `docs/archive/handover/`, hash-verified against `docs/archive/handover-manifest.csv`, and the regression tests read that archived copy. Keep the archive: the original teaching resources and numerical references have not been discarded.

Milton Keynes and Sheffield are playable. Do not expand or rebalance the other cities without discussing their requirements with the user. The delivery priorities are recorded in `TODO.md`: agree the remaining scenario briefs, complete the integrated teaching pack and simulator coverage, and rehearse the shared-bike finale. Preserve Sheffield and track its climbing-model questions alongside that work; avoid unverified climbing claims.
