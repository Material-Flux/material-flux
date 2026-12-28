import type { Sim } from '../sim/engine';
import type { TickMetrics } from '../sim/types';

const FORMAT_VERSION = 1;

const METRIC_FIELDS: Record<keyof TickMetrics, { unit: string; description: string }> = {
  tick: { unit: 'week number', description: 'The week this row describes; 1 is the first simulated week.' },
  price: { unit: 'real USD per t Li', description: 'Assessed market price by commodity: ORE; REFINED (the Chinese market, REFINED-CN); PRODUCT (battery cells, the mean of the regional markets weighted by use); SCRAP.' },
  marketPrice: { unit: 'real USD per t Li, delivered', description: 'Assessed price in each single market: ORE, SCRAP, REFINED-CN (inside China), REFINED-exCN (outside China), and battery cells in each demand region (cn-market, eu-market, us-market, row-market).' },
  flows: { unit: 't Li per week', description: "Material sent this week by shipping corridor; 'local' is trade that uses no corridor. A cargo that passes two corridors counts in both, so the corridors do not add up to world trade. Tolling (scrap sent out, refined lithium sent back, no sale) is left out. A missing corridor carried nothing that week." },
  firmCount: { unit: 'number of firms', description: "Living firms by type: mine, refiner, cellmaker, recycler, trader. Announced projects and idle plants are included." },
  refinedFromRecycling: { unit: 't Li per week', description: 'Refined lithium made from scrap: sold by recyclers, or made by them for a cell plant from its own production scrap (tolling).' },
  refinedTotal: { unit: 't Li per week', description: "All refined lithium sold, plus that made under tolling. A tonne resold by a trader counts at each sale. refinedFromRecycling / refinedTotal is the recycled share of world supply the app shows." },
  refinedTolled: { unit: 't Li per week', description: 'The part of refinedFromRecycling made under tolling and returned to the cell plant without a sale.' },
  demandServed: { unit: 't Li per week', description: "Battery cells sold and shipped to the demand regions this week." },
  demandWanted: { unit: 't Li', description: 'Open orders of the demand regions at the price they last paid, including the backlog from earlier weeks. demandServed / demandWanted is the "demand served" figure; below 1 means rationing, above 1 means prices fell and buyers took more.' },
  demandWantedPaid: { unit: 't Li', description: "What the demand regions bid for at this week's own market price. demandServed / demandWantedPaid is this week's rationing." },
  demandBacklog: { unit: 't Li', description: 'Orders of the demand regions left unfilled and carried to the next week.' },
  massError: { unit: 'share of all lithium extracted so far (0 to 1)', description: 'Conservation check: extracted lithium that is not accounted for. It should stay at about 0.' },
  stockInUse: { unit: 't Li', description: 'Lithium in batteries in use, all regions.' },
  scrapAtRegions: { unit: 't Li', description: "Scrap waiting at the demand regions for a recycler: collected end-of-life batteries, and production scrap that cell plants sold into the regional pool." },
  landfill: { unit: 't Li, cumulative since the start', description: 'Lithium lost for good: batteries not collected, stock written off with a dead firm, and purchases for non-battery uses.' },
  euRecycledShare: { unit: 'share (0 to 1)', description: "Recycled share of the refined lithium bought this week for the EU, non-battery uses included, plus that made for EU cell plants under tolling; 0 when nothing was bought." },
  euCellsRecycledShare: { unit: 'share (0 to 1)', description: "Recycled share of the cells sold in the EU this week, from each seller's refined intake over about the last twelve months; 0 when none were sold." },
  offtakePrice: { unit: 'real USD per t Li, or null', description: "Mean price the recycler gets, after freight and tariff, for recycled refined lithium sold to buyers that need it for a recycled-content quota; null in a week without such a sale. Not included in price.REFINED." },
  recyclerCostFactor: { unit: 'ratio to the cost at the start (1 = start)', description: "Recyclers' operating cost against the start of the run; it falls as cumulative output grows (learning by doing)." },
  inTransit: { unit: 't Li', description: 'Shipments bought and not yet delivered, held cargo included.' },
  heldInTransit: { unit: 't Li', description: 'The part of inTransit held up by a closed shipping corridor.' },
  rerouted: { unit: 't Li per week', description: 'Held cargo that its owners sent another way this week.' },
  realisedPrice: { unit: 'real USD per t Li, delivered', description: "What buyers paid on average, contract and spot together: ORE, and REFINED in the Chinese market. A week without trade repeats the last week's figure." },
  contractShare: { unit: 'share (0 to 1)', description: "Share of the traded tonnes sold under index-linked contracts, for ORE and REFINED, sales for a recycled-content quota excluded; 0 in a week without trade." },
};

const FILE_GUIDE = {
  about: 'One run of Material Flux, a simulation of the world lithium battery chain: mines, refiners, cell makers, demand regions, recyclers and traders. Firms decide for themselves; the player only changes their environment (shocks and policies).',
  units: 'Every mass is tonnes of lithium content (t Li), not of ore, carbonate or cells. Every price is real USD per t Li.',
  time: 'One tick is one week and 52 ticks are one year. Tick 1 is the first week of startYear: year = startYear + floor((tick - 1) / 52), week of the year = (tick - 1) mod 52 + 1. The top-level tick is the last simulated week.',
  actions: "The player's interventions, in order. op is the lever, args its settings; the event of the same tick says it in words. An action is made after week tick was simulated, so it acts from week tick + 1.",
  metrics: 'One entry per week, in order. metricFields gives the unit and meaning of every field. In the CSV a nested field becomes one column per key (price.ORE), and an empty cell means there is no value for that week. A value that is not a finite number is null here and empty in the CSV.',
  events: 'Everything the run logged, in order. text says it in words. kind: bankruptcy, entry (a new firm or project), capacity_online, shock (fate), policy (by the player or a scheduled real law), idle (a plant stops or restarts), credit (lenders), quota (recycled-content audit), deck (lenders revise their long-run price assumption). Optional details: in sale (of a bankrupt plant) capacity is t Li per week, stockT and stockLost t Li, plantPrice, stockPrice and capex USD, and buyer, owner and stockBuyer firm numbers; in deck every price is USD per t Li.',
  worldReport: 'The plain-language report shown in the app: price moves, milestones, shortages. The year in an entry is startYear + floor(tick / 52), so an entry written in the last week of a year names the year that follows.',
  replay: 'The run is deterministic: the same app version, seed, actions and tick rebuild exactly these metrics.',
};

export function runToJson(sim: Sim, appVersion: string): string {
  return JSON.stringify({
    format: 'material-flux-run', formatVersion: FORMAT_VERSION, appVersion,
    seed: sim.seed, tick: sim.tick, startYear: sim.bible.startYear,
    guide: FILE_GUIDE, metricFields: METRIC_FIELDS,
    actions: sim.actionLog, worldReport: sim.narrations, events: sim.events, metrics: sim.metrics,
  });
}

export function runToCsv(metrics: TickMetrics[]): string {
  const isNested = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
  const columns: [field: keyof TickMetrics, key: string | null][] = [];
  for (const field of Object.keys(METRIC_FIELDS) as (keyof TickMetrics)[]) {
    const keys = new Set(metrics.flatMap((m) => { const v: unknown = m[field]; return isNested(v) ? Object.keys(v) : []; }));
    if (keys.size) for (const key of [...keys].sort()) columns.push([field, key]);
    else columns.push([field, null]);
  }
  const cell = (v: unknown) => {
    const s = v == null || (typeof v === 'number' && !Number.isFinite(v)) ? '' : String(v);
    return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
  };
  const rows = metrics.map((m) => columns.map(([field, key]) => {
    const v: unknown = m[field];
    return cell(key === null ? v : (v as Record<string, unknown>)[key]);
  }));
  return [columns.map(([field, key]) => cell(key === null ? field : `${field}.${key}`)), ...rows]
    .map((r) => r.join(',') + '\r\n').join('');
}

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});
const crc32 = (data: Uint8Array) => {
  let c = 0xffffffff;
  for (const b of data) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
};

export function zip(files: { name: string; text: string }[], now = new Date()): Uint8Array<ArrayBuffer>[] {
  const enc = new TextEncoder();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const header = (...fields: [2 | 4, number][]) => {
    const view = new DataView(new ArrayBuffer(fields.reduce((n, [size]) => n + size, 0)));
    let at = 0;
    for (const [size, v] of fields) { if (size === 2) view.setUint16(at, v, true); else view.setUint32(at, v, true); at += size; }
    return new Uint8Array(view.buffer);
  };
  const body: Uint8Array<ArrayBuffer>[] = [], directory: Uint8Array<ArrayBuffer>[] = [];
  const sizeOf = (parts: Uint8Array[]) => parts.reduce((n, p) => n + p.length, 0);
  for (const f of files) {
    const name = enc.encode(f.name), data = enc.encode(f.text);
    const common: [2 | 4, number][] = [[2, 20], [2, 0x0800], [2, 0], [2, time], [2, date], [4, crc32(data)], [4, data.length], [4, data.length], [2, name.length], [2, 0]];
    directory.push(header([4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, sizeOf(body)]), name);
    body.push(header([4, 0x04034b50], ...common), name, data);
  }
  const end = header([4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, sizeOf(directory)], [4, sizeOf(body)], [2, 0]);
  return [...body, ...directory, end];
}

function saveFile(name: string, blob: Blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

export function downloadRun(sim: Sim, appVersion: string) {
  const name = `material-flux-seed${sim.seed}-week${sim.tick}`;
  const files = [{ name: `${name}.json`, text: runToJson(sim, appVersion) }, { name: `${name}.csv`, text: runToCsv(sim.metrics) }];
  saveFile(`${name}.zip`, new Blob(zip(files), { type: 'application/zip' }));
}

export function downloadRawSave(raw: string) {
  saveFile('material-flux-save.json', new Blob([raw], { type: 'application/json' }));
}
