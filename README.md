# Keeping the World Moving

Updated 20 December 2026. Project root: `C:\Backup Drive\Documents\django-apps\levelling_up`.

**Keeping the World Moving** is the published IMechE activity within Levelling Up: Engineering. This repository brings together its simulator, student resources, facilitator guidance, paper fallback and development documentation. Repository name: `keeping-the-world-moving`.

**Can You Deliver? — The Electric Cargo Bike Challenge** is the browser simulator. Milton Keynes, Sheffield, Greater Manchester and London are approved and playable. They share the v0.14 physics and v0.16 Catalogue B (125 / 200 / 350 Wh, 85% usable).

## Agreed educational direction

The purpose is to develop engineering confidence, creativity, experimentation and meaningful decisions. Introduce useful calculations through testing and design choices, without foregrounding “maths” or “physics” in learner-facing language.

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. Compare the constant-speed journey-time prediction for 5 km at 25 km/h with simulated whole-job time. The Redway network inspires the setting; no actual street route is implied. The approved 5 km loop is now playable.
2. **Sheffield — drive capability.** Use force and power to predict and explain steady climbing speed on the sustained 9.5% section.
3. **Greater Manchester — chassis capacity.** Explore payload, distance and repeated depot trips by estimating rolling resistance and mechanical work for Compact and Large with Economy / 350 Wh.
4. **London — stop-start performance.** Estimate kinetic energy and time to accelerate to 25 km/h for all three drives with Utility / 200 Wh, including 48 accelerations.
5. **One company, one bike.** Teams share evidence and agree on a common specification for all four city jobs, supported by the facilitator. The group discusses how standardisation helps with purchasing, maintenance, spare parts and staff training.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. The undergraduate near-peer mentor facilitates the session and shares authentic experiences showing mechanical engineering's breadth.

## Delivery milestone

The mid-December 2026 milestone is a delivery-ready two-hour draft for about six Year 12 students, preferably three pairs. Everyone starts in Milton Keynes and each pair investigates one specialist city before the fleet challenge. All five student activities (Milton Keynes, Sheffield, Greater Manchester, London and shared fleet) are approved and synchronised with the post-rehearsal simulator. Use the [25-minute shared-fleet group sheet](learning/student/shared-fleet.html) with the simulator’s Fleet review. The [22-slide standalone two-hour presentation](learning/output/presentation/keeping-the-world-moving.html) and [slide-level presenter notes](learning/presentation/PRESENTER_NOTES.md) are available. The standalone HTML is the primary delivery format, with a [widescreen PDF](learning/output/presentation/keeping-the-world-moving.pdf) as an optional backup. The presentation has been refreshed with the current simulator screenshots. The [facilitator guide](learning/facilitator/guide.html) is synchronised with the approved activities and post-rehearsal simulator changes. The [printable contingency pack](learning/paper/README.md) lets mentors reveal simulator results for student-selected builds using the existing worksheets and calculations. The post-rehearsal release is ready for review before distribution. See the [meeting decisions](docs/DECISIONS.md#imeche-meeting-decisions--23-november-2026) and [work list](TODO.md).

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
  presentation/    Offline deck, presenter notes and visual assets
  student/         Student activity sheets and shared-fleet challenge
  facilitator/     Facilitator guide and mentor references
  paper/           Simulator contingency pack and printable engineering evidence
src/               Can You Deliver? simulator source
tests/             Model, geometry, regression and build checks
scripts/           Serve, test-support, build and result generators
dist/              Generated simulator distribution files
release/           Generated self-contained review package and ZIP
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

### Build the sharing package

Run from the repository root:

```powershell
npm run build:release
```

This rebuilds the simulator and all learning outputs from their editable sources, then creates `release/Keeping the World Moving/` and `release/Keeping the World Moving.zip`. It uses the installed Chrome, Chromium or Edge for PDF printing, Windows' built-in `tar.exe` for the ZIP (or the `zip` command on other platforms), and the existing Node.js builders. Set `LEARNING_BROWSER` to the browser executable if needed.

The archive contains the launch page, standalone presentation and simulator, student PDFs, facilitator guide in HTML and PDF, and printable contingency pack. The release builder embeds the facilitator guide styles and resolves its resource links to the package layout, including links to the relevant contingency PDF pages. It also prints the release guide with resource labels for paper use, avoiding machine-specific file links in the PDF. Use the HTML guide for clickable resource links. The generated folder and ZIP are ignored by Git.

Extract the complete named folder and open `START HERE.html` in a browser. It links to each resource and explains what to open and print. The post-rehearsal package is for final review and classroom-device checks before distribution.

## Playable cities

- **Milton Keynes** starts the app on a fictional 5 km loop with six 4 kg drops and one outing for every chassis. The seven legs are equal. Grades build to a short 2% climb and then ease through a multi-stage descent. The speed cap is 25 km/h and the job has no budget or deadline. All 27 builds finish and match the v0.19 [numerical reference](docs/experiments/milton-keynes-route-0-v19.md).
- Choose **Sheffield** with the City selector. The chosen bike follows you. Switching stops the run and restores the new job's starting state. Completed attempts and CSV exports belong to their city and last for the browser session.

- **Greater Manchester** compares chassis capacity on a 72 kg job through Old Trafford, Northern Quarter and Salford Quays loops. Each district loop is 4 km. The shared 2 km canal route from Castlefield makes repeat trips visible. Compact, Utility and Large run 24, 20 and 16 km respectively. [Current v0.22 results](docs/all-runs-v22.md) · [Approved Manchester route and supplementary energy-balance investigation](docs/experiments/manchester-access-25kmh-investigation.md).

- **London** is a 40 kg job with 48 drops across two fictional 6 km loops in Soho and Covent Garden. The flat 100 m depot access repeats for Compact. All four cities use the shared 25 km/h operating ceiling with a separately modelled 25 km/h assistance cutoff. [Approved investigation](docs/experiments/london-investigation.md#revised-distance-study) · [Current v0.22 results](docs/all-runs-v22.md)

On desktop the dashboard shows the build, playback and up to three results together. Students can retrieve earlier attempts from Experiment history and pin a reference design for each city. On smaller screens the panels stack and scroll with the page. Press F to enter or exit full screen in either city experiments or Fleet review.

## Fleet review

Choose **Fleet review** in the navigation to open **One company, one bike**. Your selected components carry over. The build summaries show price per bike and completed jobs, and four city cards display the detailed readings. Use **Pin as reference** to compare actual reference and current values side by side, and **Replace reference** or **Clear reference** to change the comparison. The pinned reference and city results are kept for the browser session.

When a battery runs out, the city card identifies the incomplete job and shows time before stop, cargo delivered and actual travel. Differences in job time appear for comparable outcomes. A complete job includes returning to the depot. The [current v0.22 fleet results](docs/experiments/fleet-results-v22.md) and [previous investigation](docs/experiments/fleet-investigation.md) explain the trade-offs.

## Current Sheffield experience

- A fictional 40 kg job across Hillsborough and Peak District. Each loop serves four 5 kg drops.
- The rolling route gains 229.25 m in total. The sustained 1.35 km climb at 9.5% carries 10 kg throughout.
- Compact takes two outings and travels 10.3 km. Utility and Large take one outing and travel 9.9 km. Only the flat 200 m depot access repeats for reloading.
- Cargo unloads at individual deliveries. Loading takes time, and battery charge carries across depot visits.
- Three chassis, Economy/Balanced/Performance drives and 125/200/350 Wh batteries: 27 builds. Twenty-one finish. The 125 Wh pack finishes with Compact / Economy, Compact / Balanced and Utility / Economy. All builds finish with the 200 and 350 Wh packs.
- Rounded schematic plan map, current terrain/bike and job elevation profile share one playback sample. Stops and marker positions follow the same curved geometry. The helmeted rider has longer hair.
- Run, pause/resume, replay and accelerate to 480×; compare up to three attempts, retrieve previous experiments, pin a reference design and export CSV. Refreshing clears session history and references; backgrounding the tab pauses playback.
- Component cost, total purchase price, time, battery remaining, distance, outings and energy consumed are visible. Climbing speed is shown during playback and retained in the CSV. No Sheffield budget/deadline verdict, automatic recommended build, grading or calculation gates.

The model is an illustrative approximation, not commercial vehicle calibration or certification. Existing automated checks establish implementation consistency, not complete physical or educational validation.

## Source layout

| Path | Responsibility |
|---|---|
| `src/data/scenario.js` | Components, speed policy and legacy single-load route data |
| `src/data/jobs.js` | Approved delivery jobs for all four cities, active batteries and service assumptions |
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

These regenerate the current [v0.22 numerical results](docs/all-runs-v22.md), printable engineering tables, regression fixtures and [engineering review](docs/ENGINEERING_REVIEW-v22.md). Regenerate fleet results with `node scripts/investigate-fleet.mjs` and the learning PDFs with `npm run build:learning-pdfs`. Review any numerical change before accepting a new baseline. The [documentation index](docs/README.md) links historical results and archived routes.

## Handover folder

The original root handover folder has been removed. All 17 files are preserved under `docs/archive/handover/`, hash-verified against `docs/archive/handover-manifest.csv`, and the regression tests read that archived copy. Keep the archive: the original teaching resources and numerical references have not been discarded.

The [delivery priorities](TODO.md) are independent review of the facilitator guide followed by integrated rehearsal, including fleet review.
