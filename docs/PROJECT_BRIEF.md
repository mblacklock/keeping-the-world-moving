# Keeping the World Moving — project brief

Updated: 17 November 2026. Current progress is in `STATUS.md`; settled decisions are in `DECISIONS.md`.

## Purpose

The published IMechE activity is **Keeping the World Moving**, within Levelling Up: Engineering: an approximately two-hour outreach session for Year 12/A-level students, particularly girls and non-binary students considering engineering. Undergraduate near-peer mentors support small groups in person, online or hybrid. The activity should present engineering as creative, collaborative, socially useful and accessible.

The working challenge within the activity is **Can You Deliver? — The Electric Cargo Bike Challenge**. Learners design a bike, observe its delivery job, interpret what happens, and improve or justify their design. Maths should support an actual decision or explanation. Browser operation and a matching printable fallback are requirements; physical fabrication and learner installation are not required. The repository contains both simulator source and [learning materials](../learning/README.md).

## Intended story

1. A delivery startup chooses its first bike in a shared introductory activity, provisionally Route 0.
2. The company expands. Each group investigates one assigned specialist city, rather than doing every city sequentially.
3. Groups make locally justified recommendations.
4. In a facilitator-led finale, the company considers one shared specification across all cities. Local findings inform a genuine compromise, with any standardization benefit explicitly labelled as an illustrative assumption.

Do not announce the shared-fleet twist before the specialist investigations. Do not invent a financial optimum or complicated fleet-economics system. The two-hour sequence and timing remain provisional and need a pilot.

## Current specialist scope

Sheffield is the implemented and owner-reviewed visual prototype. It should naturally favour a lightweight bike on hills. It need not make every chassis equally attractive. The useful choices include drive cost versus climbing/time and battery size versus completion/reserve.

Melbourne and London have provisional data in the shared engine, but their educational tasks have not yet been agreed. Possible directions discussed are long-distance/load/range efficiency for Melbourne and frequent-start/delivery productivity for London. These are hypotheses, not implementation requirements or predetermined winning components. Develop them through discussion before changes.

The goal is distinct local priorities with overlapping component benefits. A common fleet bike should sacrifice something worthwhile in each city. We have not demonstrated that compromise yet.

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
