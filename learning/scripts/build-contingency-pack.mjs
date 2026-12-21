import {writeFile} from 'node:fs/promises';
import {JOBS, JOB_BATTERIES, SPECIALIST_JOB_IDS} from '../../src/data/jobs.js';
import {CHASSIS, DRIVES} from '../../src/data/scenario.js';
import {evaluateFleet} from '../../src/model/fleet.js';
import {runExperiment, sampleExperiment} from '../../src/model/playback.js';
import {formatJobClock} from '../../src/ui/duration.js';
import {formatPrice} from '../../src/ui/fleet.js';

const cities = ['mk', ...SPECIALIST_JOB_IDS];
const chassisOptions = Object.entries(CHASSIS);
const driveOptions = Object.entries(DRIVES);
const batteries = Object.values(JOB_BATTERIES);
const builds = chassisOptions.flatMap(([chassis, frame]) =>
  driveOptions.flatMap(([drive, motor]) => batteries.map(({wh: battery}) => {
    const fleet = evaluateFleet({chassis, drive, battery}, cities);
    const sheffield = runExperiment(chassis, drive, battery, 'a');
    const climb = sheffield.events.find(event => event.kind === 'moving' && event.edgeId === 'b-rolling-3');
    const steadyAt = climb.start + climb.motion.accelerationSeconds;
    const london = runExperiment(chassis, drive, battery, 'c');
    const firstDrop = london.events.find(event => event.kind === 'delivery');
    const londonReadingAt = firstDrop.start + firstDrop.duration + 15;
    return {
      frame: frame.name, motor: motor.name, battery, fleet, usableWh: sheffield.result.usableWh,
      climbSpeed: steadyAt < sheffield.end && climb.cruiseSeconds > 0
        ? climb.speed.toFixed(2) : '—',
      londonSpeed: londonReadingAt < london.end
        ? sampleExperiment(london, londonReadingAt).speed.toFixed(1) : '—'
    };
  }))
);

const decimal = value => value.toFixed(2);
const cargo = value => Number(decimal(value));
const exhausted = '<strong>Battery exhausted</strong>';

function table(headers, rows, className = '') {
  return `<table class="data-table ${className}">
  <thead><tr>${headers.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
  <tbody>
${rows.map(([first, ...cells]) => `    <tr><th scope="row">${first}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('\n')}
  </tbody>
</table>`;
}

function sheet(id, title, label, content, page) {
  return `    <section class="sheet" aria-labelledby="${id}">
      <header class="doc-header">
        <div class="wordmark"><strong>Keeping the World Moving</strong><span>Can You Deliver? — The Electric Cargo Bike Challenge</span></div>
        <span>Simulator contingency pack</span>
      </header>
      <div class="sheet-body stack">
        <div class="city-panel"><p class="section-label">${label}</p><${page === 1 ? 'h1' : 'h2'} id="${id}">${title}</${page === 1 ? 'h1' : 'h2'}></div>
${content}
      </div>
      <footer class="doc-footer"><span>Levelling Up: Engineering</span><span>Page ${page} of ${cities.length + 2}</span></footer>
    </section>`;
}

const catalogue = sheet('catalogue', 'Component catalogue', 'Share this page with students', `
<p>Choose one chassis, one drive and one battery. The price per bike is the sum of the three component prices.</p>
<section class="tight">
  <h3>Chassis</h3>
  ${table(['Chassis', 'Mass (kg)', 'Cargo capacity (kg)', 'Price'], chassisOptions.map(([, frame]) =>
    [frame.name, frame.kg, frame.capacity, formatPrice(frame.cost)]))}
</section>
<section class="tight">
  <h3>Drive</h3>
  ${table(['Drive', 'Wheel power (W)', 'Torque (Nm)', 'Nominal efficiency', 'Price'], driveOptions.map(([, motor]) =>
    [motor.name, motor.power, motor.torque, `${motor.eff * 100}%`, formatPrice(motor.cost)]))}
</section>
<section class="tight">
  <h3>Battery</h3>
  ${table(['Battery (Wh)', 'Mass (kg)', 'Usable charge (Wh)', 'Price'], batteries.map(pack =>
    [pack.wh, pack.kg.toFixed(1), decimal(builds.find(build => build.battery === pack.wh).usableWh), formatPrice(pack.cost)]))}
</section>
<aside class="note">Each city run starts with a full battery. Charge carries across outings within a job. The bike returns to the depot without recharging between outings.</aside>`, 1);

const citySheets = cities.map((city, index) => {
  const reading = {
    a: ['Climb<br>(km/h)', 'Climb speed is the steady reading on the 1.35 km, 9.5% climb after stop 6 with 10 kg aboard.'],
    c: ['Speed<br>(km/h)', 'The speed reading is taken 15 seconds after setting off from the first delivery stop.']
  }[city];
  const headers = ['Chassis', 'Drive', 'Pack<br>(Wh)', 'Price', 'Outcome', 'Time<br>(min:sec)',
    'Used<br>(Wh)', 'Reserve<br>(% / Wh)', 'Outings', 'Distance<br>(km)', 'Delivered<br>(kg)'];
  if (reading) headers.push(reading[0]);
  const rows = builds.map(build => {
    const job = build.fleet.jobs[index];
    const cells = [build.frame, build.motor, build.battery, formatPrice(job.price),
      job.complete ? 'Complete' : exhausted, formatJobClock(job.seconds, true), decimal(job.energyWh),
      `<span class="battery-reserve">${Math.round(Math.max(0,1-job.energyWh/build.usableWh)*100)}%/${decimal(job.reserveWh)}</span>`, job.complete ? job.outings : `${job.outings}/${job.plannedOutings}`,
      decimal(job.distanceKm), cargo(job.deliveredKg)];
    if (city === 'a') cells.push(build.climbSpeed);
    if (city === 'c') cells.push(build.londonSpeed);
    return cells;
  });
  return sheet(city, JOBS[city].city, 'City results · Mentor copy', `
<p class="note"><strong>Complete</strong> includes returning to the depot. <strong>Battery exhausted</strong> gives actual readings at the stop (outings started/planned). Reserve is usable battery remaining in % and Wh. City cards round energy used to whole Wh and distance to 0.1 km.${reading ? ` ${reading[1]} A dash means the reading was unavailable before the run ended.` : ''}</p>
${table(headers, rows, 'lookup')}`, index + 2);
});

const fleet = sheet('fleet', 'One company, one bike', 'Shared-fleet comparison · Mentor copy', `
<p class="note">Compare a reference and current build. Each city shows usable battery remaining (% / Wh) for completed jobs, or <strong>Battery exhausted</strong>. Use pages 2–5 for time, energy, distance, outings and cargo delivered. Compare job times only when both jobs finish.</p>
${table(['Chassis', 'Drive', 'Pack<br>(Wh)', 'Price per bike', 'Jobs<br>complete', ...cities.map(city => JOBS[city].city)],
  builds.map(({frame, motor, battery, fleet, usableWh}) => [
    frame, motor, battery, formatPrice(fleet.price), `${fleet.completed}/${cities.length}`,
    ...fleet.jobs.map(job => job.complete ? `<span class="battery-reserve">${Math.round(Math.max(0,1-job.energyWh/usableWh)*100)}%/${decimal(job.reserveWh)}</span>` : exhausted)
  ]), 'lookup')}`, cities.length + 2);

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Can You Deliver? - Simulator contingency pack</title>
  <link rel="stylesheet" href="../styles/tokens.css">
  <link rel="stylesheet" href="../styles/learning.css">
  <link rel="stylesheet" href="../styles/print.css" media="print">
  <style>
    .lookup { font-size: 9pt; }
    .lookup th, .lookup td { padding: 4px; vertical-align: middle; }
    .lookup td, .lookup th { text-align: center; }
    .lookup th:first-child, .lookup td:nth-child(2) { text-align: left; }
    .lookup tr:nth-child(3n + 1) > * { border-top-color: var(--rule); }
    .battery-reserve { white-space: nowrap; }
    @media print { .lookup th, .lookup td { padding-block: 3px; } }
  </style>
</head>
<body>
  <!-- Generated by learning/scripts/build-contingency-pack.mjs from the simulator model. -->
  <main class="document">
${[catalogue, ...citySheets, fleet].join('\n')}
  </main>
</body>
</html>
`;
await writeFile(new URL('../paper/contingency-pack.html', import.meta.url), html);
console.log(`Built learning/paper/contingency-pack.html (${builds.length * cities.length} city results and ${builds.length} fleet comparisons)`);
