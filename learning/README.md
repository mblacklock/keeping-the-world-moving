# Keeping the World Moving — learning materials

Updated 20 December 2026.

**Can You Deliver?** is the experimental simulator for this IMechE activity. The presentation, written reasoning and discussion prompts belong in the teaching pack.

| Folder | Delivery work outstanding |
|---|---|
| [Student activities](student/README.md) | All five student activities approved and synchronised for post-rehearsal review. |
| [Standalone presentation](output/presentation/keeping-the-world-moving.html) | 22-slide offline deck refreshed after rehearsal. Slide-level presenter notes are available. |
| [Facilitator materials](facilitator/README.md) | Facilitator guide synchronised with the approved activities and post-rehearsal simulator. |
| [Simulator contingency pack](paper/README.md) | Mentor lookup tables for use with the existing student activities. Regenerated for post-rehearsal review. |

## HTML masters and PDF outputs

Edit the student, facilitator and [presentation HTML master](presentation/index.html) in the relevant learning folder. The standalone presentation and contingency pack HTML are generated. Use the [shared design system](DESIGN.md) for layout, typography and print.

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

From the repository root, run `npm run build:learning-pdfs` to build the student PDFs, standalone presentation and its PDF, facilitator guide and contingency pack. To regenerate both presentation formats from the same editable source, run `npm run build:learning-pdfs -- --presentation`. For the guide alone, run `npm run build:learning-pdfs -- --facilitator`. To regenerate the contingency pack HTML and PDF, run `npm run build:learning-pdfs -- --paper`. The builder uses installed Chrome, Chromium or Edge. Set `LEARNING_BROWSER` to the full path of the browser executable if it is installed in a custom location. No browser download or npm package install is required. Generated files go to `learning/output/`. After editing, rebuild and check the outputs before distributing them.

## Presenting offline

Open [keeping-the-world-moving.html](output/presentation/keeping-the-world-moving.html) in a browser as the primary presentation. It contains all images, styles, slide controls and image credits and can be copied by itself to a classroom computer or USB drive. Use the arrows or Page Up and Page Down to change slide, Home and End to jump, and **F** or the **Full screen** button to present. Select **Credits** to read the embedded asset register. Open the simulator separately and keep it on Milton Keynes until the first delivery activity. Switch to Fleet review after the reveal.

- [Widescreen presentation PDF (optional backup)](output/presentation/keeping-the-world-moving.pdf)
- [Editable presentation master](presentation/index.html)
- [Presenter notes and timings](presentation/PRESENTER_NOTES.md)
- [Photo credits and asset sources](presentation/ASSETS.md)

The optional PDF is 16:9 with one slide on each page. It is printed from the generated standalone HTML during the same build. The slide-level notes are a separate document. The build refreshes the presentation route diagrams from the simulator. The dashboard images are static captures of the simulator.

## Guided discovery in every city

**The scenario defines the problem. The students define the investigation. Engineering helps them understand the results.**

Structure each specialist city activity so students discover the challenge, explore the simulator, complete a core engineering calculation, design and run their own tests, then recommend a design using numerical evidence. Give students control of their builds and experimental questions. Present job requirements and reference calculation inputs without revealing component-specific outcomes. Students may run as many tests as they like and record two meaningful investigations with numerical evidence before recommending a bike and explaining their compromises. They can compare up to three results, retrieve experiments from history and pin a preferred design to reference in the wider group discussion. The calculation is required. Provide equations, definitions, units and reference inputs so students can do the substitution, arithmetic and interpretation themselves. Keep worked answers in facilitator materials.

Use the Sheffield activity as the specialist prototype. For its roughly 40-minute specialist session, allow about 3 minutes to discover, 7 to explore, 8 for the calculation, 17 to experiment and improve, and 5 to recommend. Treat timings as flexible guidance, protecting time for calculations and experiments. Students may investigate a city individually or with others, with the undergraduate near-peer mentor facilitating the session.

## Teaching sequence

1. Everyone starts in **Milton Keynes**. Use the [one-page introduction](student/milton-keynes.html) to get comfortable with the controls, compare a constant-speed mathematical prediction with the simulated whole-job time, discuss the assumptions behind the calculation and choose a preferred bike for the job according to their own priorities.
2. Each student investigates one assigned specialist city. **Sheffield** foregrounds drive capability and uses force and power to predict and explain steady speed on the sustained 9.5% climb. **Greater Manchester** foregrounds chassis capacity through payload, distance and repeat trips, using rolling resistance and mechanical work for Compact and Large (Economy / 350 Wh). **London** foregrounds repeated acceleration and uses kinetic energy and combined wheel power to estimate acceleration times to 25 km/h for all three drives (Utility / 200 Wh), including 48 accelerations.
3. The facilitator reveals [**One company, one bike**](student/shared-fleet.html) after the specialist investigations. Allow 25 minutes for the group to share evidence, negotiate and use **Fleet review** to justify a common specification that finishes all four jobs. Use one copy for the whole group. The city calculations supply the engineering analysis. The group agrees its final design on slide 17. The mentor then shares a collaboration example on slide 18 and invites students to relate it to their own experience.
4. Reflect on creativity, sustainability, making the world better and engineering careers. End with a closing discussion and Q&A about studying engineering, university life and the facilitator’s project experiences.

The post-rehearsal resources are synchronised for review before distribution.

The [project brief](../docs/PROJECT_BRIEF.md) sets the audience, delivery goal and resource responsibilities. The [work list](../TODO.md) tracks the mid-December draft. [Original teaching drafts](../docs/archive/handover/reference/) are preserved as historical material.
