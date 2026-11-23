# Keeping the World Moving — project instructions

## Start here

Read `README.md`, `docs/STATUS.md`, `docs/DECISIONS.md` and `TODO.md` before substantive work. Read `docs/MODEL_NOTES.md` before changing physics, routes, components, loading or energy calculations. The project root is `C:\Backup Drive\Documents\django-apps\levelling_up`.

## Scope and intent

- The published IMechE activity title is **Keeping the World Moving**, within Levelling Up: Engineering. **Can You Deliver?** is the cargo-bike challenge/simulator within it. One repository (`keeping-the-world-moving`) contains both software and learning resources; do not narrow its identity to the simulator alone.
- Current student resources belong in `learning/student/`, facilitator/session materials in `learning/facilitator/`, printable evidence/fallback resources in `learning/paper/`. Keep project decisions, status and numerical audit in `docs/`. Historical drafts stay in `docs/archive/` until explicitly revised; new folder READMEs are not approved teaching packs.
- This is a browser-based engineering experiment for Year 12 outreach, particularly girls and non-binary students considering engineering. Preserve creativity, experimentation and accessible interaction.
- Sheffield is the active, user-reviewed prototype. The user finds it engaging, intuitive and clear. Keep that experience stable while resolving the engineering/maths investigation.
- The agreed specialist educational focuses are Sheffield: hills/climbing/mass/drive performance; Greater Manchester: spread-out deliveries/distance/range/energy; London: stops/acceleration/delivery efficiency. Greater Manchester replaces the Melbourne concept in the teaching plan. Scenario details remain provisional; do not develop, rebalance or expose them merely because data exists.
- Existing Melbourne-derived data is historical/provisional, even where earlier edits label it Greater Manchester. Never assume that those values represent Greater Manchester. A narrative update does not authorise a silent data rename, new city model, route, control or worksheet.
- Treat exploratory educational conversation as discussion. Implement changes when the user asks; do not silently turn proposed city identities or teaching ideas into settled requirements.

## Simulator boundaries

- The simulator selects parts, runs experiments, shows observable behaviour and measurements, and supports quick retesting/comparison. No accounts, grading, compulsory predictions, written answers, equations or calculation gates inside the app.
- Worksheets and facilitator guidance remain separate. Maths must support an actual engineering decision or explanation, not an arbitrary speed requirement.
- Sheffield has no imposed purchase budget or deadline. Show price and journey time without under/over-budget or inside/beyond-target verdicts. A facilitator may introduce client constraints separately.
- No automatic recommended build. Do not force every option to be equally attractive. Sheffield should naturally reward low mass; stronger drives trade cost/energy against speed, and battery capacity trades cost/mass against completion and reserve.
- The strongest drive's display name is **Performance**. The internal `hill` identifier is retained for compatibility.
- Routes are fictional, schematic and not real route maps. Do not claim commercial calibration, safety certification, student feedback or tested session duration.

## Engineering and visuals

- Preserve the separation between data, physics, delivery planning, playback, SVG presentation and teaching resources. Keep editable source modular; generate distribution files from it.
- Current Sheffield: 68 kg, district loads 26/24/18 kg, 250 m depot access each way, hills ordered 6% / 9.5% / 4%. Each district is served once; reloads repeat only depot access. Charge carries across depot visits.
- Keep the route marker, stops, terrain, profile and instruments synchronized to the same experiment. Rounded plan paths, marker positions and headings must share their geometry.
- Prefer changes to existing SVG/CSS for this visual system. Preserve the helmet and current longer-haired cyclist unless requested otherwise.
- The unresolved next task is a climbing-model audit: whether a drive can start/climb at all is not answered by a power calculation without a speed. Check torque, gearing interpretation, rider effort and low-speed assumptions before introducing a stall rule or worksheet claim.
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

The agreed sequence is Milton Keynes startup/Route 0, one assigned expansion city per group (Sheffield, Greater Manchester or London), a facilitator-led common-bike decision, then reflection and careers. Develop confidence, creativity, experimentation and meaningful decisions through accessible maths and physics.

Milton Keynes is the proposed introductory setting, inspired by its cycle-friendly environment and Redway network. Aim for a short, forgiving fictional delivery round: intuitive choices, observation, improvement and observable trade-offs, with most reasonable designs succeeding. Its route, load, stops and physics are not agreed; do not claim to reproduce real streets or treat desired success as a validated result.

The final shared-bike twist is not announced before specialist investigations. City preferences should emerge from believable demands and engineering evidence, with overlapping component benefits and a real compromise; avoid assigning one predetermined winning component to each city. Standardisation benefits are a possible later discussion, not an implemented economic calculation. Near-peer mentors share authentic personal experiences showing mechanical engineering's breadth; do not invent anecdotes or ask pupils to recount university experience.

Distinguish agreed teaching direction, provisional scenario specifications and implemented features. Sheffield remains the working visual prototype, with the climbing/maths audit outstanding. The complete approximately two-hour session is not implemented, tested or validated. Documentation/planning work must not change simulator code, numerical data, generated results, routes, regression fixtures or tests, or create worksheets or controls.

## Historical material

`docs/archive/handover/` preserves the original handover, including provisional worksheets, guides, paper resources and v0.2 numerical references. It is historical source material, not current instruction or current simulator specifications. `docs/archive/v*/` and versioned result files are snapshots. Current root/docs instructions supersede old plans and arbitrary deadlines/budgets in those archives.
