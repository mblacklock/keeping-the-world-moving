# TODO

Updated: 23 November 2026. Read `docs/STATUS.md` and `docs/DECISIONS.md` for context. Keep the owner-approved Sheffield interface stable.

## Next: Sheffield engineering and maths

- [ ] Audit the climbing calculation and low-speed behaviour: resistance, available wheel force/torque, interpretation of motor torque/gearing, 95 W rider assumption and acceleration approximation.
- [ ] Determine whether the current model can meaningfully distinguish starting/climbing capability from climbing slowly. Document limitations and examples before changing physics.
- [ ] Agree the investigation question with the user. Their original question was whether the drive can move the bike uphill at all. No arbitrary 8 km/h requirement, deadline or fixed budget is agreed.
- [ ] Choose one short, useful calculation on the steepest hill using the selected bike and actual cargo aboard. Connect it to a prediction, observable result and design decision.
- [ ] Draft the Sheffield student activity in `learning/student/`, after the question/model are settled. Avoid repetitive calculations or software gates.
- [ ] Draft matching support in `learning/facilitator/`: assumptions, interpreting differences between estimates and simulations, and prompts for genuine near-peer mentor experiences.

## Validate the learning experience

- [ ] Trial the calculation and investigation with a colleague and then intended learners. Check whether maths explains or improves a design decision, rather than merely filling a worksheet.
- [ ] Check that learners understand why the bike reloads, slows on hills and consumes charge, and can connect lower mass to the results.
- [ ] Review teaching duration only after a pilot; the full two-hour session is not validated.
- [ ] Develop the paper fallback in `learning/paper/` from the same model once physics/teaching assumptions stabilize. Original handover worksheets are historical drafts.
- [ ] Optional later investigation: district order. Large carries a shared load, Compact reloads independently, and Utility can change load grouping. Isolate those effects before adding controls.

## Other cities — discuss before implementation

- [ ] Specify the Milton Keynes Route 0 introduction: a short fictional job, load, stops and terrain; decide what reasonable designs should achieve and which trade-offs should be observable. Use Redways as inspiration, without mapping actual streets or assuming a numerical specification.
- [ ] Specify Greater Manchester's spread-out delivery job: distance, load distribution, depot returns and service pattern; agree how a range/energy calculation informs a choice. Review Melbourne-derived placeholders independently rather than adopting their values or labels as a Manchester model.
- [ ] Specify London's busy delivery job: stop frequency, load/service pattern and observable acceleration/efficiency trade-offs; check whether the model can support the intended investigation before choosing numerical requirements.
- [ ] After local tasks are agreed, compare common bike candidates and identify genuine sacrifices from evidence. Decide how groups share findings and whether a qualitative standardisation discussion adds value; no economic calculation is currently agreed.
- [ ] Agree provisional stage timings and authentic mentor reflection/careers prompts, then pilot the sequence. Do not describe the complete two-hour session as implemented or validated.

## Distribution and later technical work

- [ ] Choose distribution with the delivery institutions: hosted static link, standalone HTML, or both. Hosting is currently undecided and unpublished.
- [ ] Check direct double-click/offline standalone operation on an institution-managed machine. Automated browser tools blocked `file://` verification; the bundled file has been checked over localhost and for embedded dependencies.
- [ ] Complete broader device, browser, keyboard, contrast and reduced-motion checks before release.
- [ ] Agree a release/version naming scheme before external distribution. Git is initialized on `main` with the keeping-the-world-moving remote; hosting and a release workflow remain undecided.
- [ ] Archive obsolete result snapshots only when their provenance is clear; preserve reproducible numerical references.

## Completed foundation

- [x] Named the existing Sheffield branches Hillsborough, Peak District and Meadowhall; retained fictional routes and all numerical assumptions (23 November 2026).

- [x] Recorded the agreed Milton Keynes startup → specialist cities → common bike → reflection/careers narrative (23 November 2026). Greater Manchester replaces the Melbourne teaching concept; inherited numerical data remains provisional regardless of its label.

- [x] Sheffield visual prototype, owner reviewed as engaging/intuitive/clear.
- [x] Three branched districts, 250 m depot access, 68 kg job and actual reloading/unloading.
- [x] Medium / big / small hill order: 6% / 9.5% / 4%.
- [x] Rounded map roads and full-height map; synchronized route/terrain/profile views.
- [x] Longer-haired helmeted rider in both bike views.
- [x] Economy / Balanced / Performance; 150 / 250 / 400 Wh; 27 Sheffield combinations.
- [x] Removed Sheffield budget and deadline verdicts; retained price and measured time.
- [x] All 27 Sheffield builds run; completion and reserve evidence exported.
- [x] Shared model, playback, comparisons, CSV, paper tables and hosted/standalone build pipeline.
- [x] Current status/decisions/model notes and root agent instructions consolidated.
- [x] Established Keeping the World Moving as the overall title, Can You Deliver? as the challenge, and a single repository for code plus `learning/student`, `learning/facilitator` and `learning/paper`.
- [x] Handover resources archived, regression paths migrated, all 17 hashes reverified and all 18 checks passed (17 November 2026).

The original root handover folder has been removed. Keep `docs/archive/handover/` and its original model/CSV; active tests read that archive.


