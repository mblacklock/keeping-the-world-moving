# Simulator contingency pack

- [Open the pack in the browser](contingency-pack.html)
- [Print the six-page A4 pack](../output/paper/contingency-pack.pdf)
- [Facilitator instructions](../facilitator/guide.html#contingencies)

Use the five approved [student sheets and calculations](../student/README.md). Share the component catalogue and keep the result pages with the mentor. When students request a run, give them the result for their chosen city, chassis, drive and battery. At the usual fleet reveal, look up their chosen build across all four cities.

The four city tables contain 108 results, including the steady speed on the Sheffield teaching climb. City rows show battery remaining as a percentage of usable capacity alongside the original Wh reserve. Completed rows include the depot return. Battery-exhausted rows show observed playback readings at the point the battery ran out. The fleet table gives all 27 builds’ outcomes and usable battery remaining (% and Wh) by city. Record a reference and compare it with student-selected alternatives using the detailed city readings. Compare full job times for completed jobs.

From the repository root, run `npm run build:learning-pdfs -- --paper` to regenerate both files directly from the current simulator model. Run `node learning/scripts/build-contingency-pack.mjs` for the HTML alone. Keep the HTML with the shared learning styles for offline use.

The [v0.22 engineering tables](delivery-job-results-v22.html) retain full-job projections, including projected demand where the battery runs out. See the [documentation index](../../docs/README.md) for other numerical references and the historical handover.
