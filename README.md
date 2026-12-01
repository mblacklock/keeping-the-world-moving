# Keeping the World Moving

Updated: 1 December 2026. Project root: `C:\Backup Drive\Documents\django-apps\levelling_up`.

**Keeping the World Moving** is the published IMechE activity within Levelling Up: Engineering. This repository brings together its simulator, student resources, facilitator guidance, paper fallback and development documentation. Repository name: `keeping-the-world-moving`.

**Can You Deliver? — The Electric Cargo Bike Challenge** is the browser simulator. Milton Keynes, Sheffield and Greater Manchester are approved and implemented. The shared interface, v0.14 acceleration physics and v0.16 Catalogue B (125 / 200 / 350 Wh, 85% usable) are settled for subsequent scenario development. London remains provisional and unavailable in the student interface.

## Agreed educational direction

The purpose is to develop engineering confidence, creativity, experimentation and meaningful decisions. Introduce useful calculations through testing and design choices, without foregrounding “maths” or “physics” in learner-facing language.

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. The approved 5 km loop is now playable.
2. **Sheffield — drive capability.** Use force and power to predict and explain steady climbing speed on the sustained 9.5% section.
3. **Greater Manchester — chassis capacity.** Explore payload, distance and repeated depot trips.
4. **London — stop-start performance.** Explore repeated acceleration, vehicle mass and kinetic energy.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

## Delivery milestone

The mid-December 2026 milestone is a delivery-ready two-hour draft for about six Year 12 students, preferably three pairs. Everyone starts in Milton Keynes and each pair investigates one specialist city before the fleet challenge. The student activities, presentation, facilitator notes, paper fallback, fleet challenge and integrated rehearsal are outstanding. See the [meeting decisions](docs/DECISIONS.md#imeche-meeting-decisions--23-november-2026) and [work list](TODO.md).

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

- **Milton Keynes** starts the app on a fictional 5 km loop with six 4 kg drops and one outing for every chassis. The seven legs are equal. Grades build to a short 2% climb and then ease through a multi-stage descent. The speed cap is 25 km/h and the job has no budget or deadline. All 27 builds finish and match the v0.19 [numerical reference](docs/experiments/milton-keynes-route-0-v19.md).
- Choose **Sheffield** with the City selector. The chosen bike follows you. Switching stops the run and restores the new job's starting state. Completed attempts and CSV exports belong to their city and last for the browser session.

- **Greater Manchester** compares chassis capacity on a 72 kg job through Salford Quays, Ordsall and Trafford Wharfside loops. The shared 3 km canal route from Castlefield makes repeat trips visible. Compact, Utility and Large run 36, 30 and 24 km respectively. [Approved investigation](docs/experiments/greater-manchester-investigation.md) · [v0.19 results](docs/all-runs-v19.md)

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

These update matching numerical/paper outputs and reports. Printable evidence is written to [learning/paper/delivery-job-results-v19.html](learning/paper/delivery-job-results-v19.html); numerical fixtures and technical reports stay in `tests/fixtures/` and `docs/`. Review a numerical change before accepting a regenerated baseline. The approved 125 / 200 / 350 Wh catalogue is the baseline for developing Greater Manchester and London. Current physics uses v0.14. See the [drive efficiency comparison](docs/experiments/drive-efficiency-v13.md) for changes from v0.12. The [engineering review](docs/ENGINEERING_REVIEW.md) and [Sheffield combinations](docs/sheffield-all-combos-v19.md) provide evidence. The v0.19 results include the revised profiles in Milton Keynes and Sheffield and the rolling Manchester route. London remains provisional. The [Sheffield route comparison and teaching calculation](docs/experiments/sheffield-rolling-route.md) explain the revised scenario. The [earlier Melbourne-derived job](docs/archive/greater-manchester-provisional-job.json) is archived.

## Handover folder

The original root handover folder has been removed. All 17 files are preserved under `docs/archive/handover/`, hash-verified against `docs/archive/handover-manifest.csv`, and the regression tests read that archived copy. Keep the archive: the original teaching resources and numerical references have not been discarded.

London still requires an approved job. The delivery priorities are recorded in `TODO.md`: agree the remaining scenario briefs, complete the integrated teaching pack and simulator coverage, and rehearse the shared-bike finale. Sheffield’s approved steady-climbing investigation is ready to inform the student materials.
