# Can You Deliver? — Route 0: Launch the Startup
**Student activity | 25 minutes | Levelling Up: Engineering**

## Your first engineering project
You've joined the engineering team of a new local delivery company. It wants to replace some van journeys with electric cargo bikes. Your first task is to design a bike to deliver **16 kg of parcels** around a **6 km route**, including a **3.5% hill**, in **no more than 38 minutes**. The complete bike must cost **no more than £3,200**.

Your mission is not just to find a bike that works: **what is a sensible balance of cost, journey time and energy use?**

## 1. Design and predict (about 5 minutes)
Open the simulator and choose **Route 0 — Startup**. Select your chassis, drive and battery using the component information in the simulator. Before testing, discuss:
- Why have you chosen these components?
- Which will matter most on the hill? Which will matter most for range?
- What do you think your bike will do well, and where might it struggle?

**On this worksheet:** Note your initial component choices and predict what the bike will do well or struggle with. You do not need to calculate anything for this first experiment.

My first design: ____________________  My prediction: ____________________

## 2. Run your first experiment (about 4 minutes)
Click **Run route** in the simulator. It does not ask for predictions or calculations; those belong on this sheet. Record:

| Design | Purchase price (£) | Journey time (min) | Slowest speed (km/h) | Energy used (Wh) |
|---|---|---|---|---|
| First test | | | | |

Discuss: What surprised you? Did the bike meet the contract? Is meeting the contract enough to say this is the best design?

## 3. Use engineering to make a prediction (about 7 minutes)
The next experiment should be more informed. We can estimate how much power the bike needs on the hill.

**A guided example (compact chassis + 300 Wh battery):** total mass of rider, bike, battery and initial cargo is approximately **128 kg**. The road gradient is **3.5% = 0.035**. At an intended hill speed of **15 km/h**, speed in metres per second is **15 ÷ 3.6 = 4.17 m/s**.

1. Estimate the force needed to overcome gravity:
   **F_hill ≈ mass × 9.81 × gradient**
2. Estimate the mechanical power needed for climbing *alone*:
   **P_hill ≈ F_hill × speed**
3. Compare with the available assistance and rider effort. The simulator assumes roughly **95 W** from the rider, while the Economy drive has **140 W** modelled available wheel power under favourable conditions.

**Important:** This is only an estimate. Rolling resistance, aerodynamic drag, changing payload, motor limits and efficiency also matter. What does your estimate suggest about the hill speed? What have we ignored?

For other combinations, calculate the starting mass from the component catalogue: rider (75 kg) + chassis + battery + starting cargo (16 kg). The cargo mass falls as parcels are delivered, so the actual hill mass may be slightly less.

## 4. Improve and test (about 6 minutes)
Choose **one component to change**. On your worksheet, predict how it will affect at least **two** of the following: price, journey time, hill speed, battery energy. Explain the prediction to your partner or mentor before running the simulator again.

| Design | What changed? | Purchase price (£) | Journey time (min) | Energy used (Wh) |
|---|---|---|---|---|
| First test | — | | | |
| Revised test | | | | |

Did the result agree with your reasoning? Is the revised bike worth the extra cost, or have you paid for performance you do not need?

## 5. Make your recommendation (about 3 minutes)
**Which of your two designs would you recommend for the startup, and why?** Refer to at least two pieces of experimental evidence. There is more than one defensible answer.

**Think ahead:** Would your recommendation change if the company began delivering heavier parcels, serving steeper streets or covering longer distances?

---
*All route and component values are fictional, physically motivated teaching examples. The simulator is an experiment: it gives you results to interpret, not the correct design to select.*
