# Printable experiment resources

## Current model-generated evidence

[Delivery job result tables — v0.11](delivery-job-results-v11.html) contain the current calculated outcomes. Open the HTML in a browser and print it. Sheffield is the actively reviewed task; the other-city tables are provisional numerical placeholders.

These result tables are experimental evidence, not a completed student worksheet or approved paper lesson. Negative reserve means the battery runs out: full-job time and energy then describe a projection, while the simulator's observed run ends earlier. Sheffield has no fixed budget or deadline.

Regenerate the numerical baseline and matching printable tables together from the repository root:

```powershell
node scripts/generate-results.mjs
```

The generator writes the current paper file into this directory and numerical fixtures into `tests/fixtures/`. Do not edit generated HTML manually. Raw run exports and the technical audit remain in `docs/`.

## Historical resources

The [original handover reference folder](../../docs/archive/handover/reference/) contains the older paper fallback and city-result resources alongside the provisional activity sheets. They do not match the current job definitions and must be revised before use. Keep the archive intact for provenance.
