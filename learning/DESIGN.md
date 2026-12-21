# Learning materials design system

**Keeping the World Moving** is the project identity. **Can You Deliver? — The Electric Cargo Bike Challenge** identifies the simulator investigation. Design each brief around an engineering decision. Lead with the contract and the question, then use the smallest set of diagrams, calculations and evidence prompts that helps the group make that decision.

## Milton Keynes introduction

Keep the first activity low-pressure and easy to start. Use one A4 page, with an unnumbered job introduction followed by three stages over 25 minutes. Build and explore (13 min, including the job introduction), Calculation and experiment (5 min) and Choose your bike (7 min). Students calculate a predicted journey time for 5 km at a constant 25 km/h, compare it with simulated whole-job time and discover why the results differ and what assumptions the calculation makes. Students decide what matters to them and record their calculation, comparison and component choices. In the specialist cities, build on the relationship between prediction and experimental evidence by using calculations to inform design decisions.

## Five-stage approach

**Discover → Explore → Understand → Experiment and improve → Recommend**

In the specialist cities, the scenario defines the problem. Students explore the simulator, use an engineering calculation to explain what they notice, then choose their own investigation questions and bike configurations. Their recommendation should draw on numerical evidence from their tests. Use Sheffield as the three-page template. Page 1 presents the delivery job and route without revealing component-specific outcomes, followed by two predictions and open exploration. Page 2 contains the required eight-minute engineering calculation, only its essential qualifications and a prompt about using the calculation to inform the next experiment or design decision. Page 3 allows unrestricted testing and records two useful investigations, which may each compare several configurations. Retain the calculation reflection, three recommendation questions and one-minute handover.

The core calculation is mandatory in each specialist city activity. Give students the equations, variable definitions, units and relevant data. Leave numerical substitution, calculation and interpretation to students. Keep worked solutions and numerical substitutions in facilitator materials. Choose a calculation that explains one useful part of the job. Students should use the result to make a more informed test or design decision and weigh it alongside their simulator evidence. The estimate need only address the engineering question it was designed for. In Sheffield, use the eight-minute calculation to predict steady climbing speeds for the three drives from total resisting force and combined wheel power. For Greater Manchester, students derive outings, journey distance, representative mass, rolling resistance and mechanical work against rolling resistance for Compact and Large with Economy / 350 Wh using the approved 4 km districts and 2 km access. The earlier full energy balance remains in the internal engineering investigation. For London, students use Utility / 200 Wh to estimate representative mass, kinetic energy at 25 km/h, and acceleration time from combined rider and motor wheel power for each drive, including total estimated time for 48 accelerations. Both estimates have explicit simplifying assumptions. Allow mentor support as needed. Provide space for workings and a short response on which other factors affect the result and how the estimates could inform the next experiment or a design decision. Include drive costs in the Sheffield and London calculation tables.

## Shared-fleet challenge

Use one A4 sheet for the whole group for a 25-minute, mentor-facilitated discussion. Students bring evidence from the specialist cities, choose an initial build, compare freely in Fleet review and negotiate a common specification that completes all four jobs. Keep writing to short notes and the group decision. Use the city calculations as evidence for the discussion.

## Typography and colour

Use the stack in [tokens.css](styles/tokens.css). It starts with Inter if installed, then Segoe UI and system sans-serif. The browser uses local fonts. Use 11 pt body text, a short display heading for the city, and modest section headings. Keep numbers and units together where practical. Use tabular numerals in tables.

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#34284c` | Primary text, equations and diagrams |
| Muted | `#665f70` | Captions, metadata and supporting text |
| Paper | `#fffefa` | Screen document surface |
| Purple | `#795ba8` | Section labels, focus outlines and selected diagram features |
| Lime | `#d9f274` | Small accents with ink text |
| Scene | `#f5f1e8` | Panels, table heads and diagram backgrounds |
| Line | `#e3ddd9` | Subtle panel and table borders |
| Rule | `#aca0b5` | Writing rules |

Keep ink or muted text on light surfaces. Use text labels, line weight or shape alongside colour for important distinctions. Use semantic headings and meaningful table headers. Give inline SVGs a title and a description when they convey evidence.

## Components

[learning.css](styles/learning.css) supports student and facilitator documents. Use the components that fit the activity.

| Component | Convention |
| --- | --- |
| Page and furniture | A `.sheet` section with a `.doc-header`, `.sheet-body` and `.doc-footer`. Repeat the project identity and include a page number in the footer. |
| Section and city | Use `.section-label` for a numbered step and `.city-panel` to orient the reader. |
| Contract and objective | Use `.contract` for the job specification, `.objective` for the decision to make. |
| Calculations and examples | Use `.calculation` for an estimate or comparison. Reserve `.worked-example` for facilitator materials. Use `.equation` for short equations with adjacent definitions and units. Use native MathML for stacked fractions, including the kinetic-energy equation in London. |
| Tables and figures | Use `.data-table` with column headings and units, adding `.results-table` when observations need writing space and narrow-screen layout. Use `.diagram` with a caption for route profiles and engineering sketches. |
| Prompts and notes | Use `.prompt` for predictions and reflection. Add `.write-line` for handwriting and `.note` for assumptions or handover actions. A blank cell or rule is print writing space. |

The [Sheffield HTML master](student/sheffield.html) shows the complete page structure. It uses static HTML, local styles and inline SVG. Keep external assets and scripts out of the masters so they open offline.

The PDF build regenerates the student route figures from the simulator map and elevation renderers. It retains their geometry and stop positions while applying print styling and labels directly on the maps. Update the print styling in `learning/scripts/build-route-figures.mjs` and the shared styles. Keep the generated figures in the HTML masters so they open offline.

## Print conventions

Load [print.css](styles/print.css) with `media="print"`. It sets A4 portrait, 12 mm margins and an explicit break between sheets. Each screen sheet can grow with its content. On narrow screens the observation table becomes a set of labelled run records.

Leave room for handwriting and keep tables and diagrams intact. Review every generated page at normal size. If content spills, revise the amount of content or spacing and rerender. PDF pagination is verified in Chromium. Locally installed font metrics can vary when someone prints from a different browser or operating system. The generated PDFs give facilitators a fixed layout for printing.
