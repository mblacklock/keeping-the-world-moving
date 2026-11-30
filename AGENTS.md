# Keeping the World Moving — project instructions

## Start here

Read `README.md`, `docs/STATUS.md`, `docs/DECISIONS.md` and `TODO.md` before substantive work. Read `docs/MODEL_NOTES.md` before changing physics, routes, components, loading or energy calculations. The project root is `C:\Backup Drive\Documents\django-apps\levelling_up`.

## Scope and intent

- The published IMechE activity title is **Keeping the World Moving**, within Levelling Up: Engineering. **Can You Deliver?** is the cargo-bike challenge/simulator within it. One repository (`keeping-the-world-moving`) contains both software and learning resources; do not narrow its identity to the simulator alone.
- Current student resources belong in `learning/student/`, facilitator/session materials in `learning/facilitator/`, printable evidence/fallback resources in `learning/paper/`. Keep project decisions, status and numerical audit in `docs/`. Historical drafts stay in `docs/archive/` until explicitly revised; new folder READMEs are not approved teaching packs.
- This is a browser-based engineering experiment for Year 12 outreach, particularly girls and non-binary students considering engineering. Preserve creativity, experimentation and accessible interaction.
- Sheffield is the active, user-reviewed prototype. The user finds it engaging, intuitive and clear. Keep that experience stable and preserve its unresolved climbing-model questions while prioritising the integrated mid-December delivery draft.
- The agreed specialist educational focuses are Sheffield: hills/climbing/mass/drive performance; Greater Manchester: cargo capacity/distance/depot trips/efficiency; London: stops/acceleration/delivery efficiency. Greater Manchester replaces the Melbourne concept in the teaching plan. Scenario details remain provisional; do not develop, rebalance or expose them merely because data exists.
- Existing Melbourne-derived data is historical/provisional, even where earlier edits label it Greater Manchester. Never assume that those values represent Greater Manchester. A narrative update does not authorise a silent data rename, new city model, route, control or worksheet.
- Treat exploratory educational conversation as discussion. Implement changes when the user asks; do not silently turn proposed city identities or teaching ideas into settled requirements.

## Meeting outcome and delivery priorities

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

- Milton Keynes is the default playable city and Sheffield remains the reviewed specialist prototype. Keep Greater Manchester and London off the playable list until their briefs are approved.
- Do not let optional feature polish or an open-ended model audit displace the complete delivery draft. Keep uncertain model claims explicit and avoid unsupported teaching conclusions.
- This meeting update is documentation-only: no simulator, model, route, component, test or generated-result changes, and no creation of slides or worksheets in this task. Later implementation work must be explicitly requested.

## Simulator boundaries

- The simulator selects parts, runs experiments, shows observable behaviour and measurements, and supports quick retesting/comparison. No accounts, grading, compulsory predictions, written answers, equations or calculation gates inside the app.
- Worksheets and facilitator guidance remain separate. Maths must support an actual engineering decision or explanation, not an arbitrary speed requirement.
- Sheffield has no imposed purchase budget or deadline. Show price and journey time without under/over-budget or inside/beyond-target verdicts. A facilitator may introduce client constraints separately.
- No automatic recommended build. Do not force every option to be equally attractive. Sheffield should naturally reward low mass; stronger drives trade cost/energy against speed, and battery capacity trades cost/mass against completion and reserve.
- The strongest drive's display name is **Performance**. The internal `hill` identifier is retained for compatibility.
- Routes are fictional, schematic and not real route maps. Do not claim commercial calibration, safety certification, student feedback or tested session duration.

## Engineering and visuals

- Development baseline for Greater Manchester and London is the approved shared catalogue: 125 Wh (1.4 kg, £130), 200 Wh (2.0 kg, £175) and 350 Wh (3.0 kg, £270). Usable capacity remains 85%.

- Preserve the separation between data, physics, delivery planning, playback, SVG presentation and teaching resources. Keep editable source modular; generate distribution files from it.
- Current Sheffield: 40 kg across two rolling 20 kg districts with four stops each. Flat 200 m depot access each way. Compact needs two outings; Utility and Large need one. Charge carries across depot visits. The 1.35 km, 9.5% teaching climb carries 10 kg throughout.
- Keep the route marker, stops, terrain, profile and instruments synchronized to the same experiment. Rounded plan paths, marker positions and headings must share their geometry.
- Prefer changes to existing SVG/CSS for this visual system. Preserve the helmet and current longer-haired cyclist unless requested otherwise.
- Sheffield’s teaching calculation should predict steady climbing speed from force and power. Treat starting on a hill, gear choice and low-speed rider effort as separate model limitations.
- Do not tune hidden bonuses, arbitrary minimum speeds or failure counts to manufacture a preferred design. Surface model oddities and explain corrections, with before/after evidence.

## Build and verification

- No backend or learner installation. No runtime external services. Use Node scripts; npm installation is unnecessary.
- Develop: `node scripts/serve.mjs`. Test: `node --test`. Build: `node scripts/build.mjs`.
- Outputs: `dist/index.html` plus `dist/src/` for static hosting, and `dist/can-you-deliver.html` for standalone distribution. Do not edit generated files directly. Hosting remains undecided and unpublished.
- Use meaningful model/geometry/regression checks for affected behaviour. A visual-only edit needs appropriate visual verification, not extra tests that repeat its implementation.
- On a deliberate numerical change, regenerate the matching baseline and printable results together with `node scripts/generate-results.mjs`; review changes before accepting a baseline. It writes printable results to `learning/paper/` and fixtures to `tests/fixtures/`. Refresh the engineering review and run tables as appropriate. Keep archived snapshots historical.
- Preserve original numerical regressions under `docs/archive/handover/prototype/`. No active task may depend on the removable original `Levelling_Up_Engineering_Codex_Handover/` folder.
- Update status, decisions and TODOs after substantive decisions or completed work. Record outstanding assumptions rather than presenting them as validated facts.

## Teaching and later narrative

The agreed sequence is Milton Keynes startup/Route 0, one assigned expansion city per group (Sheffield, Greater Manchester or London), a facilitator-led common-bike decision, then reflection, sustainability and engineering careers. Expect about six Year 12 students in three pairs, adaptable after trial delivery. All experience Milton Keynes and one specialist city each. Develop confidence and meaningful decisions through experiments and useful engineering calculations; avoid leading student-facing copy with “maths” or “physics”.

Milton Keynes is the approved introduction. Its fictional loop covers 5 km, six 4 kg deliveries and a final return, with seven equal legs and a single outing. Leg 3 climbs at 2% and leg 4 descends at −2%. Use shared v0.13 physics and service assumptions. Keep the explicit playable city list in src/ui/cities.js, preserve the chosen components across city switches, and keep comparisons and exports city-specific.

The final shared-bike twist is not announced before specialist investigations. City preferences should emerge from believable demands and engineering evidence, with overlapping component benefits and a real compromise; avoid assigning one predetermined winning component to each city. Standardisation benefits are a possible later discussion, not an implemented economic calculation. Near-peer mentors share authentic personal experiences showing mechanical engineering's breadth; do not invent anecdotes or ask pupils to recount university experience.

Distinguish agreed teaching direction, provisional scenario specifications and implemented features. Sheffield remains the working visual prototype, with its steady climbing example documented and lesson materials pending. The complete approximately two-hour session is not implemented, tested or validated. Documentation/planning work must not change simulator code, numerical data, generated results, routes, regression fixtures or tests, or create worksheets or controls.

## Historical material

`docs/archive/handover/` preserves the original handover, including provisional worksheets, guides, paper resources and v0.2 numerical references. It is historical source material, not current instruction or current simulator specifications. `docs/archive/v*/` and versioned result files are snapshots. Current root/docs instructions supersede old plans and arbitrary deadlines/budgets in those archives.
