# Codex Task 1 — Build the visual Sheffield experiment (vertical slice)

## Goal
Turn the numerical cargo-bike simulator into a **visually intelligible and engaging experiment**, so a Year 12 student feels they have designed a bike, launched it on a route and observed the consequences. The current HTML primarily displays numbers; the aim of this task is to make the *behaviour* apparent. This is a **prototype for review**, not the final app or teaching pack.

## Deliver in this iteration
1. Maintainable browser application with separate data/model/presentation modules; provide simple startup instructions. Prefer minimal dependencies, quick local running and easy static deployment.
2. Visually meaningful **Sheffield** route: elevation profile / stylised map, steep climb and delivery stops, with an animated bike progressing along the course. Use an explicitly *illustrative fictional Sheffield delivery route*, not a claimed real route.
3. Visually selectable chassis/drive/battery showing important component properties and costs; a bike representation that changes noticeably at least with chassis size (not necessarily photo-realistic).
4. Start/accelerate/pause/replay experiment. Show speed, hill gradient/segment, time, battery state, and when/why a bike slows on a hill, stops or has inadequate capacity/charge. Playback should be engaging without requiring a 60-minute real-time run.
5. End-of-run results: journey time, purchase price, energy used, reserve, climbing/slowest speed, meaningful notes about the observed phenomena; **no automatic suggested design**.
6. Make reconfiguration/retesting quick; enable side-by-side or compact A/B comparison of at least two test results if reasonably straightforward.
7. Retain mathematical consistency with model v0.2, unless a transparent correction is needed. Avoid making up UI values unrelated to the simulated run. Add basic automated physics/regression tests.
8. No accounts, grading, worksheets, mandatory calculations, predictions or written notes inside the app.

## Design/interaction test
Show a novice the interface without a lengthy explanation. Can they select a bike, click Run and tell *why* it slowed on the steep hill or why a motor/battery change mattered? Are costs and energy trade-offs apparent without a pass/fail-only verdict? Can they rerun and compare with their first attempt within seconds?

## Optional, only after the Sheffield slice works
- Add Route 0, Melbourne, London using the same controls, model and visualization system.
- Add a lightweight summary view for facilitator-led single-bike tests across A/B/C.
- Add a data export function to keep paper result tables consistent.

## Handover/review request to developer
Provide runnable source, test instructions, short account of model changes, 2–3 screenshots or a visual preview if available, and a list of unresolved design/physics questions. Please do **not** independently rewrite the educational brief or specialist worksheets.
