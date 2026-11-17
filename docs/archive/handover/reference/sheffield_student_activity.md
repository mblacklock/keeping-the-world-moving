# Can You Deliver? — International Expansion
**Specialist city challenge | 35–40 minutes | Levelling Up: Engineering**

Your delivery startup has expanded. Your engineering team is responsible for **one city only**. Other teams have different contracts. Your task is to recommend a bike that suits *your* city's needs — not to find the same bike as everyone else.

**Our process:** Predict → calculate → experiment → compare → recommend. The simulator is the test facility: it runs the route and supplies results. Use this sheet for calculations and decisions. **Do not try to test every combination.** A useful investigation might involve three or four carefully chosen configurations.

**Available design choices** (refer to the simulator or component catalogue for detailed specifications):

| Component | Options |
|---|---|
| Chassis | Compact (28 kg payload capacity); Utility (48 kg); Large (75 kg) |
| Drive | Economy (140 W); Balanced (200 W); Hill-focused (250 W), modelled wheel-output limits |
| Battery | 300, 450, 600, 800 Wh; **85% usable** |

The simulation uses fictional routes and plausible teaching specifications, not measured data for those cities. Distances, speeds, prices and energy readings in the exercise are model outputs, not guaranteed real-world performance.
## Sheffield — The Hills
Your company has won a new contract serving neighbourhoods with steep streets. Your bike must carry **26 kg of parcels** on a **13 km route** containing a **2 km climb at 9.5% gradient**. Delivery deadline: **76 minutes**. Maximum purchase budget: **£3,400**.

**Your engineering question:** What is a sensible compromise between hill-climbing ability, journey time, energy consumption and purchase cost?

## 1. Think before you test (5 minutes)
Choose an initial design. What will be the hardest part of the route? Which component matters most, and why?

Initial chassis __________ drive __________ battery __________

Prediction: ______________________________________________________________________________________

## 2. Predict the hill performance (10–12 minutes)
Use a **Compact chassis (34 kg)**, **300 Wh battery (2.6 kg)**, **75 kg rider**, and **26 kg starting payload** as a simple comparison case.

**A. Total starting mass** = 34 + 2.6 + 75 + 26 = __________ kg.

**B. Gravitational force on the steep hill:**

\(F_{\mathrm{hill}}\approx mgG\), where \(g=9.81\,\mathrm{m/s^2}\) and \(G=0.095\).

\(F_{\mathrm{hill}}\approx\) __________ N.

**C. Power to climb at 10 km/h:** Convert \(10\,\mathrm{km/h}\) to m/s by dividing by 3.6, then use \(P=Fv\).

Speed = __________ m/s; climbing power = __________ W.

**Discuss:** The rider contributes about **95 W** in the model. The drive options have approximate maximum modelled wheel powers of **140, 200 and 250 W** (subject to torque and speed). What does your estimate suggest? Which resistances are missing from your calculation? The load also becomes lighter as parcels are delivered.

## 3. Experiment (5 minutes)
Run **Sheffield** with your first chosen bike. Record journey time, slowest-section speed, energy and cost. Does it meet the 76-minute deadline? Compare your estimate with the observed climbing speed. Your estimate considered gravity alone, so some discrepancy is expected.

## 4. Investigate and improve (10–12 minutes)
Change **one component at a time** where possible. Predict the effect on at least two measures before experimenting; use the results to test that reasoning. Aim for **two or three informative experiments**, rather than exhausting the catalogue.

| Test / configuration | Prediction: what will change, and why? | Price (£) | Time (min) | Energy (Wh) | Battery reserve (Wh) | Conclusion |
|---|---|---:|---:|---:|---:|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 (optional) | | | | | | |

Think carefully: if two designs both complete the route, does the faster one justify its higher purchase price? Would extra battery capacity give a useful reserve, or just add mass and cost?

## 5. Your team's recommendation (5 minutes)
**Our recommended bike:** chassis __________ drive __________ battery __________

- Our most important evidence (two numerical results): ______________________________________________
- A compromise we are accepting: _________________________________________________________________
- Another viable design and why we did not choose it: ________________________________________________

**Prepare a 60–90-second handover** for the whole-company discussion:

1. What's distinctive about your city?
2. What did your experiment teach you?
3. What does a bike operating in your city absolutely need?

**Important:** Don't design for the other cities yet. Your team is the specialist for this route.
