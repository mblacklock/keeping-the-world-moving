# Keeping the World Moving — learning materials

Updated 14 December 2026.

**Can You Deliver?** is the experimental simulator for this IMechE activity. The presentation, written reasoning and discussion prompts belong in the teaching pack.

| Folder | Delivery work outstanding |
|---|---|
| [Student activities](student/README.md) | All four city activities approved, subject to integrated rehearsal. The shared-fleet sheet is ready for rehearsal. |
| [Facilitator materials](facilitator/README.md) | Two-hour presentation, facilitator notes and near-peer prompts |
| [Paper fallback](paper/README.md) | A complete practical activity, supported by the available v0.20 printable evidence |

## HTML masters and PDF outputs

Edit the HTML in the relevant learning folder. Use the [shared design system](DESIGN.md) for layout, typography and print. Keep the HTML and its relative `styles/` folder together for offline use.

- [Milton Keynes activity in the browser](student/milton-keynes.html)
- [Milton Keynes activity for printing](output/student/milton-keynes.pdf)
- [Sheffield activity in the browser](student/sheffield.html)
- [Sheffield activity for printing](output/student/sheffield.pdf)
- [Greater Manchester activity in the browser](student/greater-manchester.html)
- [Greater Manchester activity for printing](output/student/greater-manchester.pdf)
- [London activity in the browser](student/london.html)
- [London activity for printing](output/student/london.pdf)
- [Shared-fleet activity in the browser](student/shared-fleet.html)
- [Shared-fleet activity for printing](output/student/shared-fleet.pdf)

From the repository root, run `npm run build:learning-pdfs`. The builder uses installed Chrome, Chromium or Edge. Set `LEARNING_BROWSER` to the full path of the browser executable if it is installed in a custom location. No browser download or npm package install is required. Generated PDFs go to `learning/output/` under the same audience folder as the HTML. After editing, rebuild and check every page before distributing the PDFs.

## Guided discovery in every city

**The scenario defines the problem. The students define the investigation. Engineering helps them understand the results.**

Structure each specialist city activity so students discover the challenge, explore the simulator, complete a core engineering calculation, design and run their own tests, then recommend a design using numerical evidence. Give students control of their builds and experimental questions. The calculation is required. Provide equations, definitions, units and reference inputs so students can do the substitution, arithmetic and interpretation themselves. Keep worked answers in facilitator materials.

Use the Sheffield activity as the specialist prototype. For its roughly 40-minute specialist session, allow about 3 minutes to discover, 7 to explore, 8 for the calculation, 17 to experiment and improve, and 5 to recommend. Adjust timings as needed. Students may investigate a city individually or with others, with undergraduate near-peer support.

## Teaching sequence

1. Everyone starts in **Milton Keynes**. Use the [one-page introduction](student/milton-keynes.html) to get comfortable with the controls, compare a simple journey-time estimate with a run and choose a starting bike for the next city.
2. Each student investigates one assigned specialist city. **Sheffield** foregrounds drive capability and uses force and power to predict and explain steady speed on the sustained 9.5% climb. **Greater Manchester** foregrounds chassis capacity through payload, distance and repeat trips. **London** foregrounds repeated acceleration, vehicle mass and kinetic energy.
3. The facilitator reveals [**One company, one bike**](student/shared-fleet.html) after the specialist investigations. Allow 25 minutes for the group to share evidence, negotiate and use **Fleet review** to justify a common specification that finishes all four jobs. Use one sheet per group. The city calculations supply the engineering analysis.
4. Reflect on creativity, sustainability, making the world better and engineering careers through authentic undergraduate experiences.

The integrated session still needs rehearsal.

The [project brief](../docs/PROJECT_BRIEF.md) sets the audience, delivery goal and resource responsibilities. The [work list](../TODO.md) tracks the mid-December draft. [Original teaching drafts](../docs/archive/handover/reference/) are preserved as historical material.
