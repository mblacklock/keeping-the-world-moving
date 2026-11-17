# Project instructions for Codex

## Priority
Build a visual, browser-based **engineering experiment**, not a quiz, lesson-management system, vehicle-shopping catalogue, or fully gamified product. Start with **Sheffield**; architecture must allow Route 0, Melbourne and London without reimplementing physics.

## Hard requirements
- Separation of concerns: physics/model; component/route configurations; visualization; student worksheets/facilitator guidance.
- Physics is plausible, consistent and explainable; **commercial-product calibration is not required**. Keep meaningful engineering trade-offs and numerical results; avoid arbitrary pass/fail scripts.
- Multiple designs must work, but differ in cost, time, energy, climbing capability and/or reserve. Report performance, not merely success/failure. No automatic recommended build.
- Simulator should only select components, run a route and show observable behavior and experimental results. **No written notes, equations, prediction forms, graded answers, mandatory calculation steps, or educational scripts inside simulator.** Those belong outside it.
- Visual feedback should feel like a student has designed a bike and sent it on a delivery route. Show the journey, changes in speed, gradients, delivery stops and battery use.
- Support accelerated playback, replay, changing one component and retesting. Preserve clear units and accessible interaction (keyboard/contrast/labels).
- Browser-only delivery, no installation for learners; works in person and online via screen sharing. Avoid dependencies on external services for runtime.
- Keep delivery mode independent: paper backup uses the *same* model and performance outcomes; do not break exports/ability to generate tables.
- Illustrative routes should be labelled fictional profiles inspired by real cities, **not real route maps**.
- Don't invent student/mentor feedback or assert engagement/duration without testing.

## Teaching boundaries
Year 12, particularly girls and non-binary students considering engineering. Show engineering as creative, collaborative, socially useful and accessible. Avoid superficial gender stereotypes. GCSE-level calculations can be used in accompanying sheets. Engineering is experienced, not explained in a long upfront lecture. Near-peer mentors should **share their own genuine engineering experiences**, not ask students to recount university experiences they haven't had.

## Workflow
- First inspect model, run local tests, document assumptions and a few baseline result examples.
- Build a **thin visual vertical slice** of Sheffield before extensive styling, asset pipelines, other routes or worksheet rewrites.
- Make smallest viable implementation with maintainable source, not one giant generated HTML blob.
- Add tests for invariants (payload-capacity, battery reserve, input validity, basic monotonic effects where justified) and check against the baseline CSV where the model is unchanged.
- Present a running local prototype and a concise change log; surface engineering-model oddities rather than silently changing assumptions.
