# Keeping the World Moving — project brief

Updated: 20 December 2026. Current progress is in `STATUS.md`; settled decisions are in `DECISIONS.md`.

## Purpose

The published IMechE activity is **Keeping the World Moving**, within Levelling Up: Engineering: an approximately two-hour outreach session for Year 12/A-level students, particularly girls and non-binary students considering engineering. Undergraduate near-peer mentors facilitate small groups in person, online or hybrid. The activity should present engineering as creative, collaborative, socially useful and accessible.

The working challenge within the activity is **Can You Deliver? — The Electric Cargo Bike Challenge**. Learners design a bike, observe its delivery job, interpret what happens, and improve or justify their design. The overall purpose is engineering confidence, creativity, experimentation and meaningful design decisions. Keep useful engineering calculations, introducing them through what students observe and need to decide. Avoid foregrounding “maths” and “physics” in student-facing language. Browser operation and a matching printable fallback are requirements; physical fabrication and learner installation are not required. The repository contains both simulator source and [learning materials](../learning/README.md).

## Meeting outcome and delivery requirement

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

## Intended story

1. **Milton Keynes — accessible startup activity.** Choose components and run a short, forgiving fictional delivery round. Compare a constant-speed journey-time prediction with experimental evidence, then select a bike according to student-defined priorities. The specialist cities develop the use of calculations to inform design decisions. The Redway network inspires the setting; no actual street route is implied. The approved fictional loop is now playable.
2. **Sheffield — drive capability.** Predict steady climbing speed from resisting force and combined rider and motor power on the sustained 9.5% climb.
3. **Greater Manchester — chassis capacity.** Estimate rolling resistance and mechanical work over the total journey distance for Compact and Large with Economy / 350 Wh.
4. **London — stop-start performance.** Estimate kinetic energy and acceleration time to 25 km/h for all three drives with Utility / 200 Wh, including 48 accelerations.
5. **One company, one bike.** Teams share evidence and agree on a common specification for all four city jobs, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

Milton Keynes and the three specialist cities are approved and playable. All five student activities (Milton Keynes, Sheffield, Greater Manchester, London and shared fleet) are approved, subject to integrated rehearsal. The facilitator guide is ready for independent review before rehearsal. The shared fleet review compares one specification across all four jobs and lets the group retain one comparison build. Do not announce the shared-fleet twist before the specialist investigations. In the 25-minute [shared-fleet challenge](../learning/student/shared-fleet.html), students discuss the benefits of standardisation for purchasing, maintenance, spares and training. They compare designs that complete all four jobs and explain the compromise they accept. The approximately two-hour sequence and timing remain untested and unvalidated.

## Current specialist scope and implementation

Sheffield is playable. A lighter chassis climbs faster and consumes less on like-for-like builds, while Utility can save time by serving both districts in one outing. Drive capability is the main local consideration.

Greater Manchester’s approved job makes productivity and repeat journeys observable. Students compare rolling force and rolling work for Compact and Large using Economy / 350 Wh. The [full mechanical energy balance](experiments/manchester-access-25kmh-investigation.md) is retained as internal engineering and route evidence. The three 4 km delivery loops retain 72 kg and 18 stops, with 2 km depot access each way. London’s 48-drop job uses frequent acceleration to make vehicle performance observable. Students use kinetic energy and combined rider and motor wheel power to estimate acceleration times for Utility / 200 Wh, including total time for 48 accelerations. The [London investigation](experiments/london-investigation.md#revised-distance-study) provides model evidence to distinguish estimated acceleration time from whole-job time savings. See [status](STATUS.md) for the baseline.

The common specification should involve meaningful compromises supported by engineering evidence. Local preferences may overlap; do not predetermine one winning component for each city. The fleet results demonstrate the available engineering trade-offs. An authentic near-peer conversation about disagreement and reaching a decision takes place after the group agrees its common bike, connecting the students’ collaboration to professional engineering practice. The group decision still needs integrated rehearsal.

## Separate responsibilities

| Resource | Responsibility |
|---|---|
| Simulator | Select components, run/replay the experiment, observe behaviour and results, compare and export evidence |
| Student activity | Short useful estimates/calculations, predictions, interpretations and justified recommendations |
| Facilitator guide | Discussion, assumptions, genuine mentor experiences and later client constraints |
| [Simulator contingency pack](../learning/paper/README.md) | Mentors reveal model outcomes for the builds students choose. Use the existing worksheets and calculations. |

No equations, written-answer fields, compulsory calculations, grading or educational script inside the simulator. No automatic recommended build. No stereotyped design cues or fabricated mentor/student feedback.

## Approved Sheffield investigation

The required eight-minute Sheffield calculation uses the sustained 9.5% climb to calculate total resisting force and predict steady climbing speeds for the three drives from combined rider and motor wheel power. Students can use the predictions to inform their own experiments or design decisions, comparing with the simulator at a constant 10 kg payload.

Sheffield has no imposed budget or delivery deadline. Purchase price, time, climbing speed, energy and reserve are evidence. A facilitator can later introduce a client constraint to prompt reconsideration.

## Success evidence and limits

The project owner has used the prototype and finds it engaging, intuitive and clear. That supports keeping the interface stable. It does not establish student learning, inclusivity outcomes, physical calibration, accessibility across all delivery environments, or the duration/quality of the whole two-hour session.

The next milestone is a complete two-hour draft ready to deliver by mid-December 2026: presentation, teachers' notes, required interactive scenarios, student activities/practical fallback and a functional common-bike finale. The five student activities are approved in commit `2e1d6d5f`. Independently review the synchronised facilitator guide before the integrated rehearsal. Rehearse the complete session before claiming delivery readiness. See root `TODO.md`; hosting/release decisions must not displace completing the learning experience.

## Provenance

The full original brief, provisional session timetable, worksheets, guides and numerical prototype are preserved in `archive/handover/`. They explain the starting point but do not supersede the current decisions.
