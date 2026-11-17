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
## Melbourne — The Distance
The company has expanded to a widely spread delivery area. A delivery circuit covers **74 km**, with **24 kg of parcels** at the start. There are numerous stops but only modest gradients. Delivery deadline: **255 minutes**. Maximum bike budget: **£3,400**.

**Your engineering question:** How much battery is enough — and is a bigger battery always better?

## 1. Think before you test (5 minutes)
Choose an initial design and explain which factors you expect to affect range. Is motor performance or energy capacity likely to matter most?

Initial chassis __________ drive __________ battery __________

Prediction: ______________________________________________________________________________________

## 2. Estimate the battery requirement (10–12 minutes)
Start with a provisional energy-consumption estimate of **5.5 Wh/km**. (This is a *planning assumption*, not the simulator's answer.)

**A. Journey energy:** \(E=\text{distance}\times\text{energy per km}\).

Estimated energy = 74 × 5.5 = __________ Wh.

**B. Usable battery energy:** The model assumes **85%** of nominal battery capacity is usable.

| Battery | Nominal energy (Wh) | Estimated usable energy (Wh) |
|---|---:|---:|
| 300 Wh | 300 | |
| 450 Wh | 450 | |
| 600 Wh | 600 | |
| 800 Wh | 800 | |

**C. Reserve:** For a candidate battery, estimated reserve = usable battery energy − estimated route energy = __________ Wh.

**Discuss:** Which battery would you tentatively recommend? What if real consumption is higher than your estimate? How much reserve is appropriate? A larger battery also adds mass and cost.

## 3. Experiment (5 minutes)
Run **Melbourne**. Record actual modelled energy demand, reserve, travel time and cost. Compare the observed Wh/km (total Wh ÷ 74 km) with your original assumption. What has your simplified estimate missed?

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
