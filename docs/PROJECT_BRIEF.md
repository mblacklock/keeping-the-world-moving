# Keeping the World Moving — project brief

Updated: 23 November 2026. Current progress is in `STATUS.md`; settled decisions are in `DECISIONS.md`.

## Purpose

The published IMechE activity is **Keeping the World Moving**, within Levelling Up: Engineering: an approximately two-hour outreach session for Year 12/A-level students, particularly girls and non-binary students considering engineering. Undergraduate near-peer mentors support small groups in person, online or hybrid. The activity should present engineering as creative, collaborative, socially useful and accessible.

The working challenge within the activity is **Can You Deliver? — The Electric Cargo Bike Challenge**. Learners design a bike, observe its delivery job, interpret what happens, and improve or justify their design. The overall purpose is engineering confidence, creativity, experimentation and meaningful decision-making through experimentation and meaningful design decisions. Keep useful engineering calculations, introducing them through what students observe and need to decide. Avoid foregrounding “maths” and “physics” in student-facing language. Browser operation and a matching printable fallback are requirements; physical fabrication and learner installation are not required. The repository contains both simulator source and [learning materials](../learning/README.md).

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

1. **Milton Keynes — accessible startup activity.** Choose components, run a short, forgiving fictional delivery round, observe trade-offs and improve the design. The Redway network inspires the setting; no actual street route is implied. Exact scenario details remain to be agreed.
2. **Sheffield — hills and climbing.** Investigate mass and drive performance using the existing reviewed visual prototype, preserving its outstanding engineering-model questions.
3. **Greater Manchester — cargo capacity, distance, depot trips and efficiency.** A planned specialist investigation; existing Melbourne-derived values are provisional and do not establish a Greater Manchester model.
4. **London — stop-start deliveries and acceleration.** A planned specialist investigation; existing numerical data is provisional.
5. **One company, one bike.** Teams share evidence and agree on a compromise specification across the three specialist cities, supported by the facilitator. Standardisation benefits may be discussed later; no economic calculation is implemented.
6. **Reflection, sustainability and engineering careers.** Connect design choices to creativity, sustainability and making the world better. Undergraduate mentors share authentic experiences showing mechanical engineering's breadth.

The educational direction is agreed. The proposed Milton Keynes setting and Greater Manchester replacement are planning choices; their route, load, stops, success expectations and numerical specifications still require decisions. Do not announce the shared-fleet twist before the specialist investigations. Standardisation benefits may be discussed later, without inventing an economic optimum. The approximately two-hour sequence and timing remain untested and unvalidated.

## Current specialist scope and implementation

Sheffield is the implemented and owner-reviewed visual prototype. It should naturally favour a lightweight bike on hills. Preserve its interface, physics, routes and outstanding climbing/maths investigation. Useful choices include drive cost versus climbing/time and battery size versus completion/reserve; every chassis need not be equally attractive.

Greater Manchester replaces Melbourne in the educational plan, with an agreed focus on cargo capacity, distance, depot trips and efficiency. Existing Melbourne-derived numerical data is historical/provisional, including entries already labelled Greater Manchester by an earlier rename. It must not be assumed to model Greater Manchester. London has an agreed focus on stops, acceleration and delivery efficiency, but its numerical data is also provisional. No new city route or worksheet is authorised by this narrative update.

The common specification should involve meaningful compromises supported by engineering evidence. Local preferences may overlap; do not predetermine one winning component for each city. This compromise has not yet been demonstrated.

## Separate responsibilities

| Resource | Responsibility |
|---|---|
| Simulator | Select components, run/replay the experiment, observe behaviour and results, compare and export evidence |
| Student activity | Short useful estimates/calculations, predictions, interpretations and justified recommendations |
| Facilitator guide | Discussion, assumptions, genuine mentor experiences and later client constraints |
| Paper fallback | Same components and model outcomes, available as printed experimental evidence |

No equations, written-answer fields, compulsory calculations, grading or educational script inside the simulator. No automatic recommended build. No stereotyped design cues or fabricated mentor/student feedback.

## Outstanding Sheffield engineering question

The original intention was for a calculation to establish whether the drive can move the bike uphill at all. The present model allows all drives to climb slowly. Resolve the force/torque, gearing and rider assumptions before deciding how to ask this. A power calculation also requires a speed; the suggested 8 km/h target was not accepted as a requirement.

Sheffield has no imposed budget or delivery deadline. Purchase price, time, climbing speed, energy and reserve are evidence. A facilitator can later introduce a client constraint to prompt reconsideration.

## Success evidence and limits

The project owner has used the prototype and finds it engaging, intuitive and clear. That supports keeping the interface stable. It does not establish student learning, inclusivity outcomes, physical calibration, accessibility across all delivery environments, or the duration/quality of the whole two-hour session.

The next milestone is a complete two-hour draft ready to deliver by mid-December 2026: presentation, teachers' notes, required interactive scenarios, student activities/practical fallback and a functional common-bike finale. Define the planned scenarios and progress these workstreams together while retaining the Sheffield model questions. Rehearse the complete session before claiming delivery readiness. See root `TODO.md`; hosting/release decisions must not displace completing the learning experience.

## Provenance

The full original brief, provisional session timetable, worksheets, guides and numerical prototype are preserved in `archive/handover/`. They explain the starting point but do not supersede the current decisions.
