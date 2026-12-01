import {mkdir,writeFile} from 'node:fs/promises';
import {CHASSIS,DRIVES} from '../src/data/scenario.js';
import {PROPOSAL,investigateAll,dominators} from './experiments/milton-keynes-model.mjs';

const results=investigateAll(),folder=new URL('../docs/experiments/',import.meta.url);
await mkdir(folder,{recursive:true});
const f=(n,d=2)=>n.toFixed(d),label=r=>`${CHASSIS[r.chassis].name}/${DRIVES[r.drive].name}/${r.battery}`;
const columns=['chassis','drive','batteryWh','purchaseGBP','completed','distanceKm','outings','totalJobMinutes','movingMinutes','averageMovingKmh','batteryEnergyWh','usableBatteryWh','remainingUsableWh','remainingUsablePercent','cruiseMinutes','accelerationSeconds','loadingSeconds','stopDelaySeconds','deliverySetupSeconds','unloadingSeconds','dominatedOnPriceTimeEnergy','dominatorCount','cutoffPowerBalanceWarning','maxUnaccountedWheelW'];
const data=results.map(r=>[CHASSIS[r.chassis].name,DRIVES[r.drive].name,r.battery,r.price,r.completed,r.distanceKm,r.tripCount,r.totalMinutes,r.movingMinutes,r.averageMovingKmh,r.energyWh,r.usableWh,r.remainingWh,r.remainingPercent,r.cruiseSeconds/60,r.accelerationSeconds,r.loadingSeconds,r.stopDelaySeconds,r.deliverySetupSeconds,r.unloadingSeconds,dominators(r,results).length>0,dominators(r,results).length,r.legs.some(l=>l.powerShortfallW>1e-6),Math.max(...r.legs.map(l=>l.powerShortfallW))]);
await writeFile(new URL('milton-keynes-route-0-results-v19.csv',folder),[columns.join(','),...data.map(row=>row.join(','))].join('\n')+'\n');
const example=results.find(r=>r.chassis==='compact'&&r.drive==='economy'&&r.battery===125);
const front=results.filter(r=>!dominators(r,results).length);
const table=results.map(r=>`| ${CHASSIS[r.chassis].name} | ${DRIVES[r.drive].name} | ${r.battery} | ${r.price.toLocaleString('en-GB')} | ${r.completed?'Yes':'No'} | ${f(r.totalMinutes)} | ${f(r.movingMinutes)} | ${f(r.averageMovingKmh)} | ${f(r.energyWh)} | ${f(r.remainingWh)} | ${f(r.remainingPercent)} |`).join('\n');
const dominance=results.filter(r=>dominators(r,results).length).map(r=>`| ${label(r)} | ${label(dominators(r,results)[0])} |`).join('\n');
const ranges=key=>`${f(Math.min(...results.map(r=>r[key])))}–${f(Math.max(...results.map(r=>r[key])))}`;
const compact=Object.keys(DRIVES).map(d=>results.find(r=>r.chassis==='compact'&&r.drive===d&&r.battery===125));
const shortfallRows=results.filter(r=>r.legs.some(l=>l.powerShortfallW>1e-6));
const [flatLeg,uphillLeg,downhillLeg]=[example.legs[0],example.legs[1],example.legs[4]];
const comparisons=compact.map(r=>`| ${DRIVES[r.drive].name} | £${r.price} | ${f(r.totalMinutes,3)} | ${f(r.energyWh,3)} |`).join('\n');
const report=`# Milton Keynes — Route 0 numerical investigation

v0.19 numerical reference for the playable rolling route using v0.14 physics, the v0.16 battery catalogue and route version ${PROPOSAL.version}. The route is fictional.

## Reproduce and assumptions

Run \`node scripts/investigate-milton-keynes.mjs\` from the repository root. Model: [isolated experiment](../../scripts/experiments/milton-keynes-model.mjs). [Full-precision CSV](milton-keynes-route-0-results-v19.csv). Use unrounded values for comparisons. The [previous v0.16 route and results](milton-keynes-route-0-v16.md) retain the original hill. The [v0.14 rolling-route CSV](milton-keynes-route-0-results.csv) preserves the previous battery catalogue. The [original CSV](milton-keynes-route-0-before-cutoff.csv) preserves outputs before the cutoff correction. The [flat v0.13 reference](milton-keynes-route-0-flat-v13.csv) preserves the results immediately before the hill was added. Earlier flat-route results are documented in the [efficiency comparison](drive-efficiency-v13.md).

- Job: 5 km including return, 24 kg, six 4 kg drops, one outing for every chassis, no budget/deadline. All capacities exceed 24 kg.
- Seven equal legs of 5/7 km, with deliveries after legs 1–6 and an empty final leg back to the depot. The three outbound grades are +0.3%, +2.0% and +0.4%. The route peaks at about 19.3 m at stop 3 and descends at −0.5%, −1.2%, −0.7% and −0.3% to the depot.
- Every leg has a 25 km/h cap, subject to the existing operating ceiling and assist cutoff. No lower road caps were invented. No wind/traffic/turn penalties or regenerative braking.
- Reuse existing CHASSIS/DRIVES, active JOB_BATTERIES (125/200/350 Wh), config, steadyOperatingPoint and travelLeg directly. Rider: 75 kg/95 W; drive mass is not separately represented.
- Loading: 120 s + 2 s/kg = 168 s. Six deliveries: each 3 s stop delay + 28 s setup + 16 s unloading = 47 s, total 282 s. Auxiliary consumption: 6 W throughout. Usable capacity: 85% of nominal; remaining percentage is relative to **usable**, not nominal, energy.
- Moving time accounts for the time spent accelerating and cruising, starting at the depot and after each of six deliveries (seven starts). Average moving speed = distance / moving time. Braking dynamics are not simulated; the existing 3 s delivery stop delay is stationary service time, not moving time. Final braking has no separate penalty, matching current delivery-model conventions.
- Acceleration consumes part of each leg. Only the remaining distance is charged at cruise speed. A force-limited ramp hands off within 0.5% of its steady target.

## All 27 configurations

All ${results.filter(r=>r.completed).length}/27 finish in physics v0.14. Total time: ${ranges('totalMinutes')} min; moving speed: ${ranges('averageMovingKmh')} km/h; reported demand: ${ranges('energyWh')} Wh; reported usable reserve: ${ranges('remainingPercent')}%.

| Chassis | Drive | Battery Wh | Price £ | Complete | Job min | Moving min | Moving km/h | Used Wh | Reserve Wh | Reserve % |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
${table}

## Educational suitability and trade-offs

The revised job is forgiving in the model: every build completes without intervention. Compact has spare cargo capacity (28 kg versus 24 kg) and the same one outing as the other chassis. Additional capacity has no job benefit here. Compare equal drive/battery choices: lower purchase price and lower mass/drag favour Compact. This is a meaningful introduction to matching capacity to the job, but a narrow basis for a company-wide recommendation.

For Compact/125 Wh, the actual drive comparison is:

| Drive | Price | Job min | Used Wh |
|---|---:|---:|---:|
${comparisons}

Economy → Performance saves ${f((compact[0].totalMinutes-compact[2].totalMinutes)*60)} s for £${compact[2].price-compact[0].price} extra. Stronger drives have a measurable modelled time advantage, but it is modest over 5 km with six stops; discuss whether it matters rather than labelling it worthwhile automatically. Service/loading account for a fixed 7.50 min for every build. At the same cruise speed, mass, drag and gradient, all drives supply the same mechanical demand at 80% nominal efficiency. The hill can reveal a difference in speed and motor power as well as acceleration. Rider energy is not counted as battery energy or monetised.

Larger packs buy reserve and potential use on a future specialist job, but every 125 Wh configuration already finishes this round. They add mass and purchase price; no recharge or battery swapping is modelled. A large percentage reserve alone does not imply best value. Students can defend different cost/time/energy/reserve priorities, without a prescribed weighted score or an automatic recommended build. This round does **not** demonstrate an operational reason to buy more cargo capacity.

## Dominance, with the objective stated

The following is a diagnostic, not a prescribed student optimisation rule. A build is dominated if another completing build is no more expensive, no slower and uses no more battery energy, with at least one strict improvement (tolerance 1e-9). Reserve/capacity for future jobs are excluded from this comparison. If reserve is valued as an additional objective, a battery upgrade is not dismissed merely because the extra reserve is unnecessary today.

Non-dominated on these three model-output measures (${front.length}): ${front.map(label).join(', ')}.

Each dominated build is listed with one example dominator (not necessarily the only one):

| Dominated build | Example dominator |
|---|---|
${dominance}

Dominance under today's job should be revisited in the specialist city; it is not evidence that a component is globally useless.

## Representative journey-time calculation

Example: **Compact / Economy / 125 Wh** (chosen for explanation, not a recommended specification).

- Idealised travelling time at a constant 25 km/h: 5 / 25 × 60 = **12.00 min**. This assumes instant acceleration and excludes all service/loading.
- Modelled steady-speed travelling time: **${f(example.cruiseSeconds/60,3)} min**. For this build, the gentle approach cruises at **${f(flatLeg.cruiseKmh,1)} km/h and ${f(flatLeg.motorW,0)} W**. On the climb it cruises at **${f(uphillLeg.cruiseKmh,1)} km/h and ${f(uphillLeg.motorW,0)} W**. On the descent it cruises at **${f(downhillLeg.cruiseKmh,1)} km/h and ${f(downhillLeg.motorW,0)} W**. These powers are steady mechanical wheel power.
- The seven acceleration phases take **${f(example.accelerationSeconds,2)} s** of travel, producing actual modelled moving time **${f(example.movingMinutes,3)} min**, averaging **${f(example.averageMovingKmh,3)} km/h**. “Actual” here means the model output, not a measured ride.
- Loading adds **168 s (2.80 min)**; six stopping delays **18 s (0.30 min)**; delivery setup **168 s (2.80 min)**; unloading **96 s (1.60 min)**.
- Total job time = moving time + 2.80 + 0.30 + 2.80 + 1.60 = **${f(example.totalMinutes,3)} min**. The difference from 12 minutes includes variation in cruise speed, acceleration and 7.50 minutes of stationary work.

Ask “How long would this delivery round take?” before introducing the calculation. Then separate time spent travelling from time spent doing deliveries. Repeating the estimate at the model's average moving speed reproduces moving time by definition, so the independent prediction should use an assumed speed, not a retrospectively calculated one.

## Model checks

- The steady power-balance check flags ${shortfallRows.length}/27 builds.
- Acceleration and electrical-energy accounting are approximations inherited from the current model. No explicit braking phase, start/stall validation, fatigue, junction negotiation or uncertainty is included. Tiny timing/energy differences should not be oversold as real-world precision.
- All 27 builds complete with spare usable charge. The climb gives students a place to observe the trade-off between speed and power while keeping the opening job achievable.

## Verification boundary

The separate exploratory runner uses shared physics. All 27 production builds are checked against this reference. Sheffield uses the same 80% nominal drive efficiency and v0.14 numerical baseline. Learner validation remains pending.
`;
await writeFile(new URL('milton-keynes-route-0-v19.md',folder),report);
console.log(JSON.stringify({complete:results.filter(r=>r.completed).length,front:front.map(label),cutoffAffectedBuilds:shortfallRows.length,example:{totalMinutes:example.totalMinutes,movingMinutes:example.movingMinutes,energyWh:example.energyWh,uphillKmh:uphillLeg.cruiseKmh,uphillMotorW:uphillLeg.motorW}},null,2));
