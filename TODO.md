# TODO

Updated: 17 November 2026. Read `docs/STATUS.md` and `docs/DECISIONS.md` for context. Keep the owner-approved Sheffield interface stable.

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

- [ ] Develop Melbourne's believable job and priorities with the user; evaluate load carrying, long-distance energy/range, depot returns and drive efficiency. Existing numerical values are placeholders.
- [ ] Develop London's believable job and priorities with the user; evaluate frequent starts/stops, acceleration, carrying capacity and mass. Verify that any Performance-drive advantage is physically and visibly meaningful.
- [ ] Check that the city specialists have different reasons for their recommendations, with overlapping preferences, rather than one predetermined winning component per city.
- [ ] Compare candidate shared specifications only after all three local tasks are agreed. Show real sacrifices; do not select or recommend a universal winner in advance.
- [ ] Agree whether/how to introduce a simple, explicitly illustrative standardization benefit in the facilitator-led finale. No elaborate fleet economics simulator.
- [ ] Revisit Route 0 and the overall teaching sequence after the specialist investigations are coherent.

## Distribution and later technical work

- [ ] Choose distribution with the delivery institutions: hosted static link, standalone HTML, or both. Hosting is currently undecided and unpublished.
- [ ] Check direct double-click/offline standalone operation on an institution-managed machine. Automated browser tools blocked `file://` verification; the bundled file has been checked over localhost and for embedded dependencies.
- [ ] Complete broader device, browser, keyboard, contrast and reduced-motion checks before release.
- [ ] Consider version control and a release/version naming scheme before external distribution. No release/version-control workflow has been established in this chat.
- [ ] Archive obsolete result snapshots only when their provenance is clear; preserve reproducible numerical references.

## Completed foundation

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


