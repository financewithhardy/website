// Downloads the market pulse figures from their official sources and writes src/markets.js.
// Run: node tools/fetch_markets.mjs
// If a download fails or a figure looks wrong, it stops with an error and leaves the old file as it was.
import fs from 'node:fs';
import vm from 'node:vm';

const FILE = 'src/markets.js';
const now = new Date();
const from = new Date(Date.UTC(now.getUTCFullYear() - 1, now.getUTCMonth(), now.getUTCDate() - 12)).toISOString().slice(0, 10);

// The ECB service can take half a minute to answer, so the limit is generous and the sources are read side by side.
const get = async (url, type) => {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { accept: type }, signal: AbortSignal.timeout(180000) });
      if (!r.ok) throw Error('HTTP ' + r.status);
      return await r.text();
    } catch (e) {
      if (i === 3) throw Error(`${url}: ${e.message}`);
      await new Promise(f => setTimeout(f, i * 4000));
    }
  }
};

// ECB data service: returns { seriesKey: { date: value } }
const ecb = async key => {
  const rows = (await get(`https://data-api.ecb.europa.eu/service/data/${key}?startPeriod=${from}&format=csvdata&detail=dataonly`, 'text/csv')).trim().split(/\r?\n/).map(r => r.split(','));
  const [k, d, v] = ['KEY', 'TIME_PERIOD', 'OBS_VALUE'].map(n => rows[0].indexOf(n));
  if (k < 0 || d < 0 || v < 0) throw Error('ECB: unexpected file layout');
  const out = {};
  for (const r of rows.slice(1)) if (r[v] !== '' && isFinite(r[v])) (out[r[k]] ??= {})[r[d]] = +r[v];
  return out;
};

// US borrowing costs by length of loan, for the Markets page: the newest day and the first one published a year earlier.
const LENGTHS = ['BC_3MONTH', 'BC_1YEAR', 'BC_2YEAR', 'BC_5YEAR', 'BC_10YEAR', 'BC_30YEAR'], lengths = {};
const treasury = async () => {
  const out = { us2: {}, us10: {}, us30: {} }, tag = { us2: 'BC_2YEAR', us10: 'BC_10YEAR', us30: 'BC_30YEAR' };
  const years = [];
  for (let y = +from.slice(0, 4); y <= now.getUTCFullYear(); y++) years.push(y);
  const files = await Promise.all(years.map(y => get(`https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value=${y}`, 'application/xml')));
  for (const x of files) {
    for (const [, p] of x.matchAll(/<m:properties>([\s\S]*?)<\/m:properties>/g)) {
      const d = p.match(/<d:NEW_DATE[^>]*>(\d{4}-\d\d-\d\d)/)?.[1];
      if (!d || d < from) continue;
      const all = LENGTHS.map(t => +(p.match(new RegExp(`<d:${t}\\b[^>]*>([\\d.]+)<`))?.[1] ?? NaN));
      if (all.every(isFinite)) lengths[d] = all;
      for (const id in tag) { const v = p.match(new RegExp(`<d:${tag[id]}\\b[^>]*>([\\d.]+)<`)); if (v) out[id][d] = +v[1]; }
    }
  }
  return out;
};

const [fx, us, curve] = await Promise.all([
  ecb('EXR/D.USD+INR+GBP+JPY.EUR.SP00.A'),
  treasury(),
  ecb('YC/B.U2.EUR.4F.G_N_A.SV_C_YM.SR_10Y')
]);
const eur = c => fx[`EXR.D.${c}.EUR.SP00.A`] || {};
const pair = (a, b, dp) => Object.fromEntries(Object.keys(a).filter(d => b[d]).map(d => [d, +(a[d] / b[d]).toFixed(dp)]));
const usd = eur('USD');
const series = {
  usdinr: pair(eur('INR'), usd, 4), eurusd: usd, gbpusd: pair(usd, eur('GBP'), 4), usdjpy: pair(eur('JPY'), usd, 4),
  ...us,
  ea10: Object.values(curve)[0] || {}
};

// Checks, so that a broken download never reaches the site.
const YIELDS = ['us2', 'us10', 'us30', 'ea10'], days = {};
for (const id in series) {
  const d = Object.keys(series[id]).sort(), v = d.map(x => series[id][x]);
  if (d.length < 200) throw Error(`${id}: only ${d.length} days`);
  if (now - new Date(d.at(-1)) > 10 * 864e5) throw Error(`${id}: newest figure is ${d.at(-1)}`);
  v.forEach((x, i) => { if (i && (YIELDS.includes(id) ? Math.abs(x - v[i - 1]) > 1 : Math.abs(x / v[i - 1] - 1) > .12)) throw Error(`${id}: suspicious jump on ${d[i]}`); });
  days[id] = { d, v };
}

const cd = Object.keys(lengths).sort(), latest = cd.at(-1), back = new Date(latest || 0);
back.setUTCFullYear(back.getUTCFullYear() - 1);
const early = cd.find(d => d >= back.toISOString().slice(0, 10));
if (!latest || !early || new Date(early) - back > 10 * 864e5) throw Error('US yields: no full set for today and a year ago');
if (latest !== days.us10.d.at(-1)) throw Error('US yields: the newest day is incomplete');
const usCurve = { dates: [early, latest], ago: lengths[early], now: lengths[latest] };
if ([...usCurve.ago, ...usCurve.now].some(v => v <= 0 || v > 20)) throw Error('US yields: a figure looks wrong');

// One row per day; a gap means that source published nothing that day.
const dates = [...new Set(Object.values(days).flatMap(s => s.d))].sort();
const data = Object.fromEntries(Object.keys(series).map(id => [id, dates.map(d => series[id][d] === undefined ? null : +series[id][d].toFixed(4))]));
let old = {};
if (fs.existsSync(FILE)) { const w = {}; vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), { window: w }); old = w.MARKETS || {}; }
if (old.dates && old.dates.at(-1) > dates.at(-1)) throw Error('Downloaded figures are older than the ones on the site');
const last = o => JSON.stringify(Object.values(o || {}).map(v => v.slice(-15)));
if (old.curve && old.dates?.at(-1) === dates.at(-1) && last(old.series) === last(data)) { console.log('No new figures'); process.exit(0); }
fs.writeFileSync(FILE, `// Written by tools/fetch_markets.mjs. Do not edit by hand.
// Sources: European Central Bank (currencies, euro area yield) and US Treasury (US yields).
window.MARKETS = {
  checked: ${JSON.stringify(now.toISOString().slice(0, 16) + 'Z')},
  curve: ${JSON.stringify(usCurve)},
  dates: ${JSON.stringify(dates)},
  series: {
${Object.entries(data).map(([k, v]) => `    ${k}: ${JSON.stringify(v)}`).join(',\n')}
  }
};
`);
for (const id in days) console.log(id.padEnd(7), days[id].d.at(-1), days[id].v.at(-1), `(${days[id].d.length} days)`);
