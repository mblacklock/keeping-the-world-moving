# Keeping the World Moving

Updated: 23 November 2026. Project root: `C:\Backup Drive\Documents\django-apps\levelling_up`.

**Keeping the World Moving** is the published IMechE activity within Levelling Up: Engineering. This repository brings together its simulator, student resources, facilitator guidance, paper fallback and development documentation. Repository name: `keeping-the-world-moving`.

**Can You Deliver? — The Electric Cargo Bike Challenge** is the working challenge and simulator within the overall activity. Sheffield is the active prototype. The project owner has used it and finds it engaging, intuitive and clear. The next priority is a defensible engineering/maths investigation. The wider educational narrative is agreed; new scenario details and implementation remain pending.

## Agreed educational direction

The purpose is to develop engineering confidence, creativity, experimentation and meaningful decision-making using accessible maths and physics.

1. **Milton Keynes — Startup launch (Route 0).** The proposed introductory setting draws on Milton Keynes' cycle-friendly environment and Redway network. Students choose components intuitively, run a short, relatively forgiving fictional delivery round, observe performance and improve their bike. Most reasonable designs should succeed while revealing trade-offs. Exact route, load, stops and physics are not specified; a future route will be illustrative, not a reproduction of actual streets.
2. **Expansion — Three specialist cities.** Each group investigates one assigned city: Sheffield (hills, climbing, mass and drive performance); Greater Manchester (geographically spread deliveries, longer distances, range and energy consumption); or London (busy urban deliveries, frequent stops, acceleration and delivery efficiency).
3. **One company, one bike.** Groups share evidence and help the facilitator select a common specification across the three expansion cities. Genuine engineering compromises should emerge. Standardisation benefits are a possible later discussion, not an implemented economic calculation.
4. **Reflection and careers.** Undergraduate mentors share authentic experiences and examples showing the breadth of mechanical engineering.

Sheffield is the current working visual prototype. Milton Keynes is proposed as the introductory setting, and Greater Manchester replaces the earlier Melbourne concept in the teaching plan. Neither has a newly agreed numerical scenario. Existing Melbourne-derived data, even where an earlier edit labels it Greater Manchester, is historical/provisional and does not represent an agreed Greater Manchester model. London also needs scenario design. The complete approximately two-hour session is not implemented, tested or validated.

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

Both outputs come from the same editable source. Do not maintain distribution files separately. Hosting remains undecided and unpublished. Direct double-click/offline verification on an institution-managed machine is still pending: the bundled page has been checked over localhost and for embedded dependencies, while automated browser tooling blocked `file://` navigation.

## Current Sheffield experience

- A 68 kg delivery job across three districts, with 26/24/18 kg loads and 16 individual stops.
- Depot access is 250 m each way. The hills are medium / big / small: 6% / 9.5% / 4%.
- Compact takes three outings and travels 12.5 km; Utility takes two and travels 12 km; Large takes one and travels 11.5 km. Every district is served once. Only access travel repeats for reloading.
- Cargo unloads at individual deliveries. Loading takes time, and battery charge carries across depot visits.
- Three chassis, Economy/Balanced/Performance drives and 150/250/400 Wh batteries: 27 builds. Seventeen finish; ten exhaust their usable charge.
- Rounded full-height plan map, current terrain/bike and job elevation profile share one playback sample. Stops and marker positions follow the same curved geometry. The helmeted rider has longer hair.
- Run, pause/resume, replay and accelerate to 480×; compare the latest two attempts and export CSV. Refreshing clears session history; backgrounding the tab pauses playback.
- Component cost and total purchase price, time, climbing speed, energy and reserve remain visible. No Sheffield budget/deadline verdict, automatic recommended build, grading or calculation gates.

The model is an illustrative approximation, not commercial vehicle calibration or certification. Existing automated checks establish implementation consistency, not complete physical or educational validation.

## Source layout

| Path | Responsibility |
|---|---|
| `src/data/scenario.js` | Components, speed policy and legacy single-load route data |
| `src/data/jobs.js` | Current Sheffield job and provisional other-city data, active batteries and service assumptions |
| `src/model/physics.js` | Speed, resistance, motor-power and acceleration calculations |
| `src/model/delivery.js` | Loads, actual travel legs, delivery/loading events and job totals |
| `src/model/playback.js` | Synchronized sampling and battery exhaustion |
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
```

These update matching numerical/paper outputs and reports. Printable evidence is written to [learning/paper/delivery-job-results-v11.html](learning/paper/delivery-job-results-v11.html); numerical fixtures and technical reports stay in `tests/fixtures/` and `docs/`. Review a numerical change before accepting a regenerated baseline. Current physical results are v0.11; later presentation changes do not change the baseline. The [engineering review](docs/ENGINEERING_REVIEW.md) and [Sheffield combinations](docs/sheffield-all-combos-v11.md) provide evidence. Non-Sheffield outputs are provisional numerical evidence only. The second-city data is inherited from the Melbourne concept; a Greater Manchester label does not establish geographical or educational validity.

## Handover folder

The original root handover folder has been removed. All 17 files are preserved under `docs/archive/handover/`, hash-verified against `docs/archive/handover-manifest.csv`, and the regression tests read that archived copy. Keep the archive: the original teaching resources and numerical references have not been discarded.

Only Sheffield is actively developed. Do not expand or rebalance the other cities without discussing their requirements with the user. The immediate next step is recorded in `TODO.md`: audit the climbing model and agree how a calculation answers a real design question.
