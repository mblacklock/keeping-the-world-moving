# Keeping the World Moving — project instructions

Updated 14 December 2026.

## Start here

Read [README.md](README.md) for the repository and build, [STATUS.md](docs/STATUS.md) for the current baseline, [DECISIONS.md](docs/DECISIONS.md) for agreed and superseded decisions, and [TODO.md](TODO.md) for delivery work. Read [MODEL_NOTES.md](docs/MODEL_NOTES.md) before working on scenario specifications or numerical evidence. The project root is `C:\Backup Drive\Documents\django-apps\levelling_up`.

## Scenario development

- Milton Keynes, Sheffield, Greater Manchester and London are approved and playable. Milton Keynes is the default. Keep component choices across city switches and scope runs and exports to the selected city.
- Use the settled v0.16 shared interface and components and the v0.14 physics, including the acceleration correction. Catalogue B uses 125 Wh (1.4 kg, £130), 200 Wh (2.0 kg, £175) and 350 Wh (3.0 kg, £270), with 85% usable capacity. Subsequent scenario work should reuse this baseline.
- Each specialist city has an agreed dominant consideration. Sheffield explores drive capability on hills. Greater Manchester explores chassis capacity through payload, distance and repeated depot trips. London investigates repeated acceleration, vehicle mass and kinetic energy in stop-start deliveries. Preserve meaningful trade-offs without predetermining a winning build.
- Sheffield’s approved investigation uses force and power to predict and explain steady speed on the sustained 1.35 km, 9.5% climb with 10 kg aboard. The earlier hill-start and stall enquiry is superseded. Low-speed rider effort, gearing and starting capability are model limitations. The Sheffield job has no imposed budget, deadline or minimum climbing speed.
- Greater Manchester’s approved 72 kg job uses three 4 km district loops and 2 km of depot access each way under the shared 25 km/h ceiling. See the approved [mechanical energy investigation](docs/experiments/manchester-access-25kmh-investigation.md). The Melbourne-derived job is archived. London’s approved Soho and Covent Garden loops have 48 stops over 12 km of delivery roads and 100 m of flat depot access each way. Keep the [London brief and map](docs/experiments/london-investigation.md#revised-distance-study) neutral about preferred components. Surface model limitations and avoid tuning towards arbitrary failure counts.

## Simulator and repository

- **Keeping the World Moving** is the published IMechE activity. **Can You Deliver?** is its cargo-bike simulator. Both simulator and learning resources belong in this repository.
- Keep the simulator freely runnable. It supports component selection, observation, comparison and CSV export. Written reasoning and calculation prompts belong in the [learning materials](learning/README.md). Keep city histories and exports separate. Switching cities or modes retains the component choices and resets the active run. Fleet review keeps one saved comparison for the session and uses the city playback outcomes without adding to city histories. Keep it freely accessible and leave the choice to the group.
- Keep data, physics, delivery planning, playback and SVG presentation separate. Use existing visual components and keep map, stops, terrain, elevation and instruments synchronised. Changes to the shared simulator or model require explicit scope.
- Serve with `node scripts/serve.mjs`, test with `node --test`, and build with `node scripts/build.mjs`. The static build uses `dist/index.html` and `dist/src/`. The standalone build is `dist/can-you-deliver.html`. No npm installation is needed. Distribution is still undecided.
- For an approved numerical change, regenerate and verify the corresponding fixtures and printable tables with `node scripts/generate-results.mjs`, plus the relevant numerical exports documented in the README. Keep earlier versioned results and the original handover under `docs/archive/` historical. A documentation task leaves the simulator, tests and generated data untouched.

## Delivery

The delivery-ready two-hour draft is due in mid-December 2026. Plan for about six Year 12 students, ideally three pairs. Everyone starts in Milton Keynes, then each pair investigates one specialist city. Bring the findings together in the facilitator-led **one company, one bike** challenge before reflecting on creativity, sustainability, making the world better and engineering careers. Reveal the fleet challenge after the city investigations. Near-peer mentors use authentic experiences.

The four city student activities are approved, subject to integrated rehearsal. The 25-minute shared-fleet sheet is ready for rehearsal. Use one copy per group and lead a discussion drawing on evidence from the city investigations. The two-hour [standalone presentation](learning/output/presentation/keeping-the-world-moving.html) is approved, subject to integrated session rehearsal. Regenerate it and its optional PDF backup together with the learning PDF builder. The [facilitator guide](learning/facilitator/guide.html) is available for review. The [simulator contingency pack](learning/paper/README.md) is ready for integrated rehearsal. Mentors use the existing student sheets and reveal model results for student-selected builds. Introduce calculations through observable behaviour and design decisions. Keep progress and priorities in [STATUS.md](docs/STATUS.md) and [TODO.md](TODO.md), and teaching scope in the [project brief](docs/PROJECT_BRIEF.md).
