# Printable experiment resources

Updated: 30 November 2026.

## Current model-generated evidence

[Delivery job result tables — v0.16](delivery-job-results-v16.html) contain the current calculated outcomes. Open the HTML in a browser and print it. The Milton Keynes and Sheffield tables use the playable jobs. Greater Manchester and London are provisional and unavailable in the student interface. Use their tables for engineering review.

These result tables are experimental evidence, not a completed student worksheet or approved paper lesson. Negative reserve means the battery runs out: full-job time and energy then describe a projection, while the simulator's observed run ends earlier. Sheffield has no fixed budget or deadline.

Regenerate the numerical baseline and matching printable tables together from the repository root:

```powershell
node scripts/generate-results.mjs
```

The generator writes the current paper file into this directory and numerical fixtures into `tests/fixtures/`. Do not edit generated HTML manually. Raw run exports and the technical audit remain in `docs/`.

## Mid-December practical fallback requirement

The delivery-ready draft needs a practical fallback that supports Milton Keynes, one assigned specialist city per pair, evidence sharing and the final common-bike decision without the interactive simulator. Expect approximately six Year 12 students in three pairs, adaptable after trial delivery. Current result tables alone do not meet this requirement; the planned Greater Manchester and London scenarios are not implemented or validated by their existing provisional tables.

Plan clear facilitator instructions, student tasks and usable evidence for the fallback, and rehearse it with the complete session. Keep calculations tied to experimentation and design choices, avoiding “maths” and “physics” as student-facing headlines. See the [Notion project plan](https://app.notion.com/p/421bfb2f7762815ebbd4eef6da98057a).

## Historical resources

The [original handover reference folder](../../docs/archive/handover/reference/) contains the older paper fallback and city-result resources alongside the provisional activity sheets. They do not match the current job definitions and must be revised before use. Keep the archive intact for provenance.
