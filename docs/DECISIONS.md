# Current decisions

Updated: 17 November 2026. Historical plans are preserved in `archive/`; this file describes the current agreed direction.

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

- The user explicitly clarified that the other cities are still being discussed. Their existing numerical data, generated tables and provisional client assumptions are placeholders, not agreed tasks.
- Distinct priorities are desirable; one city per winning component is too simplistic. Sheffield can reward both lightness and climbing capability. Other cities may reward efficiency, load capacity or repeated acceleration for different reasons.
- Develop believable local tasks and inspect outcomes before choosing specialist profiles or claiming that one shared bike is a true compromise.
- Groups investigate one assigned city each. The eventual shared-fleet decision is facilitator-led, with no premature disclosure of the twist.
- The financial value of standardization is unsettled. Use only an explicitly agreed, simplified assumption later; avoid hidden economic bonuses or an elaborate logistics system.

## Archive policy

Original handover resources are preserved under `archive/handover/` and historical prototypes/results under their version labels. They are not current instructions. Root `AGENTS.md` and the current brief/status/decisions/model notes govern future work. Numerical changes must be explicit and regenerate matching baselines and paper tables.
