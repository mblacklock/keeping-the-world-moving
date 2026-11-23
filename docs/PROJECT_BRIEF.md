# Keeping the World Moving — project brief

Updated: 23 November 2026. Current progress is in `STATUS.md`; settled decisions are in `DECISIONS.md`.

## Purpose

The published IMechE activity is **Keeping the World Moving**, within Levelling Up: Engineering: an approximately two-hour outreach session for Year 12/A-level students, particularly girls and non-binary students considering engineering. Undergraduate near-peer mentors support small groups in person, online or hybrid. The activity should present engineering as creative, collaborative, socially useful and accessible.

The working challenge within the activity is **Can You Deliver? — The Electric Cargo Bike Challenge**. Learners design a bike, observe its delivery job, interpret what happens, and improve or justify their design. The overall purpose is engineering confidence, creativity, experimentation and meaningful decision-making using accessible maths and physics. Maths should support an actual decision or explanation. Browser operation and a matching printable fallback are requirements; physical fabrication and learner installation are not required. The repository contains both simulator source and [learning materials](../learning/README.md).

## Intended story

1. **Milton Keynes — Startup launch (Route 0).** The proposed introductory setting draws on Milton Keynes' cycle-friendly environment and Redway network. Students choose components intuitively, run a short, relatively forgiving fictional delivery round, observe performance and improve their bike. Most reasonable designs should succeed while revealing trade-offs. Exact route, load, stops and physics are not specified; a future route will be illustrative, not a reproduction of actual streets.
2. **Expansion — Three specialist cities.** Each group investigates one assigned city: Sheffield (hills, climbing, mass and drive performance); Greater Manchester (geographically spread deliveries, longer distances, range and energy consumption); or London (busy urban deliveries, frequent stops, acceleration and delivery efficiency).
3. **One company, one bike.** Groups share evidence and help the facilitator select a common specification across the three expansion cities. Genuine engineering compromises should emerge. Standardisation benefits are a possible later discussion, not an implemented economic calculation.
4. **Reflection and careers.** Undergraduate mentors share authentic experiences and examples showing the breadth of mechanical engineering.

The educational direction is agreed. The proposed Milton Keynes setting and Greater Manchester replacement are planning choices; their route, load, stops, success expectations and numerical specifications still require decisions. Do not announce the shared-fleet twist before the specialist investigations. Standardisation benefits may be discussed later, without inventing an economic optimum. The approximately two-hour sequence and timing remain untested and unvalidated.

## Current specialist scope and implementation

Sheffield is the implemented and owner-reviewed visual prototype. It should naturally favour a lightweight bike on hills. Preserve its interface, physics, routes and outstanding climbing/maths investigation. Useful choices include drive cost versus climbing/time and battery size versus completion/reserve; every chassis need not be equally attractive.

Greater Manchester replaces Melbourne in the educational plan, with an agreed focus on spread-out deliveries, distance, range and energy. Existing Melbourne-derived numerical data is historical/provisional, including entries already labelled Greater Manchester by an earlier rename. It must not be assumed to model Greater Manchester. London has an agreed focus on stops, acceleration and delivery efficiency, but its numerical data is also provisional. No new city route or worksheet is authorised by this narrative update.

The common specification should involve meaningful compromises supported by engineering evidence. Local preferences may overlap; do not predetermine one winning component for each city. This compromise has not yet been demonstrated.

## Separate responsibilities

| Resource | Responsibility |
|---|---|
| Simulator | Select components, run/replay the experiment, observe behaviour and results, compare and export evidence |
| Student activity | Short useful estimates/calculations, predictions, interpretations and justified recommendations |
| Facilitator guide | Discussion, assumptions, genuine mentor experiences and later client constraints |
| Paper fallback | Same components and model outcomes, available as printed experimental evidence |

No equations, written-answer fields, compulsory calculations, grading or educational script inside the simulator. No automatic recommended build. No stereotyped design cues or fabricated mentor/student feedback.

## Next educational question

The original intention was for a calculation to establish whether the drive can move the bike uphill at all. The present model allows all drives to climb slowly. Resolve the force/torque, gearing and rider assumptions before deciding how to ask this. A power calculation also requires a speed; the suggested 8 km/h target was not accepted as a requirement.

Sheffield has no imposed budget or delivery deadline. Purchase price, time, climbing speed, energy and reserve are evidence. A facilitator can later introduce a client constraint to prompt reconsideration.

## Success evidence and limits

The project owner has used the prototype and finds it engaging, intuitive and clear. That supports keeping the interface stable. It does not establish student learning, inclusivity outcomes, physical calibration, accessibility across all delivery environments, or the duration/quality of the whole two-hour session.

The immediate next deliverable is a defensible Sheffield maths investigation supported by an audited model. Other cities, Route 0, the shared-fleet finale, completed teaching materials and production distribution remain later work. See root `TODO.md`.

## Provenance

The full original brief, provisional session timetable, worksheets, guides and numerical prototype are preserved in `archive/handover/`. They explain the starting point but do not supersede the current decisions.
