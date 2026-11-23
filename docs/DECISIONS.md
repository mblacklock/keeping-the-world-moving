# Current decisions

Updated: 23 November 2026. Historical plans are preserved in `archive/`; this file describes the current agreed direction.

## Title and repository organization

- The overall published IMechE activity is **Keeping the World Moving**. **Can You Deliver?** is the cargo-bike challenge/simulator within it.
- Use one repository, `keeping-the-world-moving`, for the software and learning resources.
- `learning/student/`, `learning/facilitator/` and `learning/paper/` are the homes for current learning materials. New directory READMEs identify pending work and link historical source drafts without presenting them as finished resources.
- Keep `src/`, `tests/`, `scripts/`, `index.html` and simulator output/build names in place. Project/engineering notes remain in `docs/`; old handover resources remain in `docs/archive/`.
- The active printable result file is in `learning/paper/`, generated from the same model as the simulator. Historical result files remain historical.

## Educational and product boundaries

- The simulator is experimental apparatus. Written reasoning, maths, predictions and recommendations belong in separate resources. Experiments remain freely runnable.
- Preserve the current Sheffield interaction: the owner has tried it and finds it engaging, intuitive and clear. Prioritize engineering/maths coherence next, not additional controls or visual features.
- No automatic recommended build, grading, compulsory calculations, artificial minimum-speed rule or hidden performance bonus.
- Multiple successful designs and some informative failures are useful. There is no target completion percentage to tune towards. Discovering that the smallest battery is insufficient is a valid engineering result.
- Sheffield should favour lower mass. Compact winning locally is acceptable; do not invent a benefit for a larger chassis just to make every choice equally attractive.
- Economy may climb slowly and remain a legitimate cheaper choice. A real inability to start/climb must follow defensible physics, not a rule that the cheapest drive must fail.
- Sheffield has no fixed deadline or purchase budget. Keep measured time, climbing speed and price; remove under/over-budget and inside/beyond-time verdicts. Later client constraints can be introduced in discussion.

## Current Sheffield configuration

- District names A/B/C are Hillsborough, Peak District and Meadowhall (23 November 2026). These are labels for the existing fictional branches, not actual street routes; geometry, loads and gradients are unchanged.

- Fixed 68 kg job, 16 delivery stops, three district loads 26 / 24 / 18 kg.
- Shared junction and 250 m depot access each way. Each district is served once. Reloads repeat the access road, not a compulsory whole-city circuit.
- Baseline order: medium / big / small, climbs 6% / 9.5% / 4%. Return roads close each local loop at junction elevation.
- Districts are kept together and assigned A/B/C in order. Compact uses three loads, Utility two, Large one. This is a transparent simplification, not globally optimized logistics.
- Actual cargo decreases at individual stops; loading/service time and auxiliary energy are included. Depot visits do not recharge or swap batteries.
- Economy / Balanced / **Performance** drive names. The existing `hill` identifier is internal compatibility data, not the display name.
- Active job batteries: 150 / 250 / 400 Wh with 85% usable capacity. Default Compact/Economy/250 Wh starts a runnable experiment without being labelled a recommendation.
- A 25 km/h company operating ceiling, with lower road caps, is a scenario assumption distinct from the assistance cutoff. Descents assume controlled braking; no regenerative braking.

## Visual and technical choices

- Plain HTML/CSS/JavaScript modules and SVG; no backend or runtime network dependencies.
- Three synchronized views: rounded schematic plan, current terrain/bike, whole-job elevation profile with position dot. The map fills its panel vertically; curves are shared by roads, stops and animated position.
- Bike shape changes with chassis. The rider has longer hair and retains the helmet/practical style; no pedagogical claim is attached to that cosmetic choice.
- Pause/resume/replay, acceleration to 480×, paired attempt comparison and CSV export. Incomplete attempts distinguish observed outcomes from projected full-job demand.
- Modular development source; build static hosted files and standalone single HTML from the same source. The initially discussed Vite dependency was unnecessary; small Node scripts currently handle serving/building without installation.
- Hosting/distribution remain undecided. Do not publish merely because a deploy tool is available. Current delivery is local prototype plus generated distribution files.

## Maths: unresolved, with rejected assumptions recorded

- The user originally expected a calculation about whether the drive can move uphill at all. That remains the question to resolve, rather than silently substituting an arbitrary chosen climbing speed.
- The proposed 8 km/h requirement was not justified and was rejected. It must not appear as a settled activity requirement.
- Force/torque and power/speed address different questions. Audit available wheel force, gearing interpretation, rider effort and low-speed behaviour before claiming the model demonstrates starting/stalling.
- A concise calculation on the steepest hill may suffice. The purpose is prediction/explanation and an actual design decision, not repetitive arithmetic before every run.
- District order is a possible later investigation. Compact's separate loads can make total time/energy order-independent; Large's carried load changes as deliveries are made; Utility can also change load grouping. Keep these effects distinct. No order control is currently authorized as a feature.

## Later cities and common fleet

Agreed educational direction, recorded 23 November 2026:

1. **Milton Keynes — Startup launch (Route 0).** The proposed introductory setting draws on Milton Keynes' cycle-friendly environment and Redway network. Students choose components intuitively, run a short, relatively forgiving fictional delivery round, observe performance and improve their bike. Most reasonable designs should succeed while revealing trade-offs. Exact route, load, stops and physics are not specified; a future route will be illustrative, not a reproduction of actual streets.
2. **Expansion — Three specialist cities.** Each group investigates one assigned city: Sheffield (hills, climbing, mass and drive performance); Greater Manchester (geographically spread deliveries, longer distances, range and energy consumption); or London (busy urban deliveries, frequent stops, acceleration and delivery efficiency).
3. **One company, one bike.** Groups share evidence and help the facilitator select a common specification across the three expansion cities. Genuine engineering compromises should emerge. Standardisation benefits are a possible later discussion, not an implemented economic calculation.
4. **Reflection and careers.** Undergraduate mentors share authentic experiences and examples showing the breadth of mechanical engineering.

- Greater Manchester is the proposed replacement for the earlier Melbourne concept. Its educational focus is agreed; its numerical scenario is not. An earlier name-only edit changed labels in source/results. Those Melbourne-derived values remain historical/provisional and do not establish a Greater Manchester model. Preserve them during this documentation update.
- The London focus is agreed; its existing numerical values and client assumptions remain provisional. Milton Keynes has no agreed route, load, stops or physics. The desired forgiving introduction and observable trade-offs are design goals, not tested outcomes or a target completion percentage to force through tuning.
- Before city development, agree the job, component trade-offs, meaningful maths and observable evidence. Do not silently rename/reuse old numerical data as a new geographical scenario, expose new routes, add controls or draft worksheets on the strength of the narrative alone.
- Different local priorities should create a real shared-bike compromise, with overlapping component benefits. No predetermined city winners, common-fleet winner or standardisation calculation is agreed.
- Groups investigate one assigned expansion city each. The common-bike decision is facilitator-led, with no premature disclosure of the twist. Reflection uses authentic undergraduate experiences, without invented anecdotes.
- The whole approximately two-hour session is not implemented, tested or validated. Sheffield's reviewed prototype and unresolved climbing investigation remain the current development baseline.

## Archive policy

Original handover resources are preserved under `archive/handover/` and historical prototypes/results under their version labels. They are not current instructions. Root `AGENTS.md` and the current brief/status/decisions/model notes govern future work. Numerical changes must be explicit and regenerate matching baselines and paper tables.
