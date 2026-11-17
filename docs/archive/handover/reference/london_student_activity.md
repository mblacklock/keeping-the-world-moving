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
## London — The Deliveries
The company has entered a busy urban market. Your bike must transport **42 kg of parcels** around a **16 km delivery circuit**, with **83 starts/stops** and frequent parcel handovers. Delivery deadline: **78 minutes**. Maximum purchase budget: **£3,400**.

**Your engineering question:** Which combination carries the load, completes deliveries promptly and avoids paying for performance you don't need?

## 1. Think before you test (5 minutes)
Before choosing a drive or battery, check **payload capacity**. Which chassis can carry 42 kg? What disadvantages might a larger chassis create?

Initial chassis __________ drive __________ battery __________

Prediction: ______________________________________________________________________________________

## 2. Investigate stop–start energy (10–12 minutes)
For a **Utility chassis (47 kg)**, **300 Wh battery (2.6 kg)**, **75 kg rider** and **42 kg starting cargo**:

**A. Total starting mass** = 47 + 2.6 + 75 + 42 = __________ kg.

**B. Energy needed for one acceleration** from rest to **20 km/h**, ignoring resistances:

\(E_k=\frac12 mv^2\), with speed in m/s (20 ÷ 3.6 = __________ m/s).

\(E_k=\) __________ joules. Convert to Wh: divide by **3,600** = __________ Wh.

**C. Repeated starts:** As a simple upper-load illustration, multiply that *single-start* energy by **83**: __________ Wh of mechanical kinetic energy. For an illustrative motor efficiency of **80%**, divide by 0.8 to obtain an **electrical-equivalent estimate**: __________ Wh.

**Important model limitations:** This is NOT a prediction of total battery demand. The real route includes varying payloads, different speeds, rider contribution, resistive forces, and a mix of driving and stopping. Rider energy is not drawn from the battery. Use the calculation to understand why repeated starts and mass matter, then compare with the simulator's actual energy result.

**Discuss:** Why can a heavier bike take longer or use more energy even on a mostly flat route? What can a higher-torque drive change, and what can it not change?

## 3. Experiment (5 minutes)
Run **London** with your proposed configuration. Record time, energy, cost and the checks for payload capacity and deadline. Would upgrading the motor justify a small time saving? Would installing a huge battery help on this particular route?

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
