# Keeping the World Moving — learning materials

Updated 12 December 2026.

**Can You Deliver?** is the experimental simulator for this IMechE activity. The presentation, written reasoning and discussion prompts belong in the teaching pack.

| Folder | Delivery work outstanding |
|---|---|
| [Student activities](student/README.md) | Sheffield prototype available. Other city activities pending. |
| [Facilitator materials](facilitator/README.md) | Two-hour presentation, facilitator notes, near-peer prompts and the shared-fleet challenge |
| [Paper fallback](paper/README.md) | A complete practical activity, supported by the available v0.20 printable evidence |

## HTML masters and PDF outputs

Edit the HTML in the relevant learning folder. Use the [shared design system](DESIGN.md) for layout, typography and print. Keep the HTML and its relative `styles/` folder together for offline use.

- [Sheffield activity in the browser](student/sheffield.html)
- [Sheffield activity for printing](output/student/sheffield.pdf)

From the repository root, run `npm run build:learning-pdfs`. The builder uses installed Chrome, Chromium or Edge. Set `LEARNING_BROWSER` to the full path of the browser executable if it is installed in a custom location. No browser download or npm package install is required. Generated PDFs go to `learning/output/` under the same audience folder as the HTML. After editing, rebuild and check every page before distributing the PDFs.

## Teaching sequence

1. Everyone starts in **Milton Keynes**. Choose components, run the short job, observe trade-offs and improve the design.
2. Each pair investigates one specialist city. **Sheffield** foregrounds drive capability and uses force and power to predict and explain steady speed on the sustained 9.5% climb. **Greater Manchester** foregrounds chassis capacity through payload, distance and repeat trips. **London** foregrounds repeated acceleration, vehicle mass and kinetic energy.
3. The facilitator introduces **one company, one bike**. Pairs share evidence and use **Fleet review** to justify a common specification for all four city jobs.
4. Reflect on creativity, sustainability, making the world better and engineering careers through authentic undergraduate experiences.

Milton Keynes and all three specialist cities are approved and playable. The integrated session and paper fallback still need rehearsal.

The [project brief](../docs/PROJECT_BRIEF.md) sets the audience, delivery goal and resource responsibilities. The [work list](../TODO.md) tracks the mid-December draft. [Original teaching drafts](../docs/archive/handover/reference/) are preserved as historical material.
