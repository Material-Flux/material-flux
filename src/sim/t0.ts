import type { Commodity, FirmClass, FirmDef, WorldBible } from './types';
import type { T0Cell, T0Stage } from '../worldbible/t0-table';

export interface T0Basis {
  out: Map<string, number>;
  cap: Map<string, number>;
  lanes: Map<string, number>;
  other: Map<string, number>;
  demand: Map<string, number>;
  build: Map<string, number>;
  stage: Record<'ORE' | 'REFINED' | 'PRODUCT', { production: number; use: number; table: number }>;
  tolled: Map<string, number>;
}

const STAGE_OF: Record<Exclude<FirmClass, 'trader'>, T0Stage> = { mine: 'ORE', refiner: 'REFINED', cellmaker: 'PRODUCT', recycler: 'SCRAP' };

const total = (x: unknown): number =>
  typeof x === 'number' ? x : x && typeof x === 'object' ? Object.values(x).reduce<number>((a, v) => a + total(v), 0) : 0;

function leaf(flows: WorldBible['t0Table']['flows'], paths: readonly string[]): number {
  let s = 0;
  for (const p of paths) {
    const [stage, geo, row, kind] = p.split('.');
    const cell = flows[stage as T0Stage]?.[geo] as T0Cell | undefined;
    if (!cell) throw new Error(`t0Table.map: no table cell ${stage}.${geo} (${p})`);
    const v = (cell as Record<string, unknown>)[row];
    s += kind === undefined ? total(v) : total((v as Record<string, unknown> | undefined)?.[kind]);
  }
  return s;
}

function fit(prior: Map<string, Map<string, number>>, supply: Map<string, number>, demand: Map<string, number>, cap: (s: string, b: string) => number): Map<string, Map<string, number>> {
  const m = new Map([...prior].map(([s, row]) => [s, new Map(row)]));
  for (let it = 0; it < 500; it++) {
    for (const [s, row] of m) {
      const sum = [...row.values()].reduce((a, b) => a + b, 0);
      const k = sum > 0 ? (supply.get(s) ?? 0) / sum : 0;
      for (const b of row.keys()) row.set(b, Math.min(cap(s, b), row.get(b)! * k));
    }
    const col = new Map<string, number>();
    for (const row of m.values()) for (const [b, q] of row) col.set(b, (col.get(b) ?? 0) + q);
    let worst = 0;
    for (const [b, d] of demand) worst = Math.max(worst, Math.abs((col.get(b) ?? 0) - d));
    for (const [s, row] of m) worst = Math.max(worst, Math.abs([...row.values()].reduce((a, b) => a + b, 0) - (supply.get(s) ?? 0)));
    if (worst < 1e-9) break;
    for (const [s, row] of m) for (const [b, q] of row) row.set(b, col.get(b)! > 0 ? Math.min(cap(s, b), q * demand.get(b)! / col.get(b)!) : 0);
  }
  for (const [s, row] of m) {
    const sum = [...row.values()].reduce((a, b) => a + b, 0);
    if (Math.abs(sum - (supply.get(s) ?? 0)) > 1e-6) throw new Error(`t0 lanes: ${s} cannot ship its t0 output ${supply.get(s)} (${sum} placed)`);
  }
  return m;
}

export const FOUNDER_COST_SPREAD = 0.08;

export function t0Basis(bible: WorldBible): T0Basis {
  const T = bible.t0Table;
  const y = bible.yields;
  const country = new Map(bible.nodes.map((n) => [n.id, n.country]));
  const integ = new Set(bible.firms.filter((t) => t.feed).map((t) => `${t.class}|${t.node}`));
  const yieldOf = (cls: FirmClass) => (cls === 'refiner' ? y.refine : cls === 'cellmaker' ? y.make : cls === 'recycler' ? y.recycle : 1);
  const runs = (t: FirmDef) => t.class !== 'trader' && !t.startsIdle && !t.initialOutage;
  const ran = new Set(Object.keys(T.map.out).map((k) => k.replace('.', '|')));
  const weight = new Map<string, number>();
  for (const t of bible.firms) if (runs(t)) weight.set(`${t.class}|${t.node}`, (weight.get(`${t.class}|${t.node}`) ?? 0) + t.capacity * t.count);
  const seg = (k: string) => k.replace('.', '|');
  const spread = (map: Record<string, readonly string[]>): Map<string, number> => {
    const groups = new Map<string, string[]>();
    for (const [k, ps] of Object.entries(map)) {
      if (!weight.has(seg(k)) && !k.endsWith('-market')) throw new Error(`t0Table.map: ${k} is no running segment`);
      const g = ps.join('+');
      groups.set(g, [...(groups.get(g) ?? []), k]);
    }
    const res = new Map<string, number>();
    for (const [g, ks] of groups) {
      const v = leaf(T.flows, g.split('+'));
      const w = ks.map((k) => weight.get(seg(k)) ?? 1);
      const ws = w.reduce((a, b) => a + b, 0);
      ks.forEach((k, i) => res.set(k.endsWith('-market') ? k : seg(k), v * w[i] / ws));
    }
    return res;
  };
  for (const k of weight.keys()) if (!ran.has(k) && !k.startsWith('refiner|')) throw new Error(`t0: ${k} runs but the table runs no such segment: start it idle`);
  const runningAt = (cls: FirmClass) => [...weight.keys()].filter((k) => k.startsWith(`${cls}|`));
  const nodeOf = (k: string) => k.split('|')[1];
  const sum = (m: Map<string, number>, keys?: string[]) => (keys ?? [...m.keys()]).reduce((a, k) => a + (m.get(k) ?? 0), 0);

  const mapped = spread(T.map.out);
  const demand = spread(T.map.demand);
  const build = spread(T.map.build);
  const otherAll = spread(T.map.other);

  const out = new Map<string, number>();
  const cells = runningAt('cellmaker');
  for (const k of cells) out.set(k, mapped.get(k) ?? 0);
  const close = sum(out, cells) / (sum(demand) + sum(build));
  if (Math.abs(close - 1) > 1e-3) throw new Error(`t0: the table's PRODUCT does not close (cells / use = ${close})`);
  for (const m of [demand, build]) for (const [k, v] of m) m.set(k, v * close);
  const intake = (k: string) => out.get(k)! / yieldOf(k.split('|')[0] as FirmClass);
  const refinedMade = Object.values(T.flows.REFINED).reduce((a, c) => a + total(c.production), 0);
  const refiners = runningAt('refiner');
  const recyclers = runningAt('recycler').filter((k) => mapped.has(k));
  const hardRock = refiners.filter((k) => !integ.has(k));
  for (const k of refiners) if (integ.has(k) && !mapped.has(k)) throw new Error(`t0: integrated ${k} has no t0Table.map.out entry`);
  for (const k of [...refiners, ...recyclers]) if (mapped.has(k)) out.set(k, mapped.get(k)!);
  const residual = refinedMade - sum(out, [...refiners.filter((k) => mapped.has(k)), ...recyclers]);
  const merchant = hardRock.filter((k) => !mapped.has(k));
  const hw = merchant.reduce((a, k) => a + weight.get(k)!, 0);
  for (const k of merchant) out.set(k, residual * weight.get(k)! / hw);
  const mines = runningAt('mine');
  const oreDStock = Object.values(T.flows.ORE).reduce((a, c) => a + total(c.dStock), 0);
  const oreUse = hardRock.reduce((a, k) => a + intake(k) + (otherAll.get(k) ?? 0), 0) + oreDStock;
  const mineTable = sum(mapped, mines);
  for (const k of mines) out.set(k, (mapped.get(k) ?? 0) * oreUse / mineTable);
  const util = (k: string): number => {
    const cls = k.split('|')[0] as Exclude<FirmClass, 'trader'>;
    const u = integ.has(k) ? T.utilisation.integrated : T.utilisation[STAGE_OF[cls]] ?? {};
    const c = country.get(nodeOf(k))!;
    const v = u[c] ?? (c !== 'CN' ? u.exCN : undefined) ?? u.world;
    if (!(v > 0)) throw new Error(`t0Table.utilisation: none for ${k}`);
    return v;
  };
  const cap = new Map([...out].map(([k, q]) => [k, q / util(k) / yieldOf(k.split('|')[0] as FirmClass)]));

  const table = { ORE: sum(out, mines), REFINED: sum(out, [...refiners, ...recyclers]), PRODUCT: sum(out, cells) };

  const scale = (keys: string[], to: number) => { const f = to / sum(out, keys); for (const k of keys) out.set(k, out.get(k)! * f); };
  scale(cells, sum(demand));
  const brine = refiners.filter((k) => integ.has(k));
  scale([...hardRock, ...recyclers], cells.reduce((a, k) => a + intake(k), 0) + sum(otherAll, cells) - sum(out, brine));
  scale(mines, hardRock.reduce((a, k) => a + intake(k) + (otherAll.get(k) ?? 0), 0));
  const stage = {
    ORE: { production: sum(out, mines), use: hardRock.reduce((a, k) => a + intake(k) + (otherAll.get(k) ?? 0), 0), table: table.ORE },
    REFINED: { production: sum(out, [...refiners, ...recyclers]), use: cells.reduce((a, k) => a + intake(k), 0) + sum(otherAll, cells), table: table.REFINED },
    PRODUCT: { production: sum(out, cells), use: sum(demand), table: table.PRODUCT },
  };
  for (const s of ['ORE', 'REFINED', 'PRODUCT'] as const) {
    if (Math.abs(stage[s].production - stage[s].use) > 1e-6) throw new Error(`t0: the t0 flows of ${s} do not close (${stage[s].production} made, ${stage[s].use} used)`);
  }

  const tolled = new Map<string, number>();
  const lane = (a: string, b: string) => bible.routes.some((r) => r.from === a && r.to === b);
  const scrapping = new Set(bible.firms.filter((t) => t.class === 'cellmaker' && t.scrapTo !== undefined).map((t) => t.node));
  for (const r of recyclers) {
    const home = (c: string) => country.get(nodeOf(c)) === country.get(nodeOf(r));
    const src = cells.filter((c) => scrapping.has(nodeOf(c)) && home(c) && lane(nodeOf(c), nodeOf(r)) && lane(nodeOf(r), nodeOf(c)));
    const scrap = src.reduce((a, c) => a + intake(c) * (1 - y.make), 0);
    if (!(scrap > 0)) continue;
    const q = Math.min(T.tolledShare * out.get(r)!, scrap * y.recycle);
    tolled.set(r, q);
    for (const c of src) tolled.set(c, (tolled.get(c) ?? 0) + (q * intake(c) * (1 - y.make)) / scrap);
  }

  const lanes = new Map<string, number>();
  const trade = (s: T0Stage, o: string, d: string): number => {
    const c = T.flows[s][o];
    if (!c) return 0;
    if (o !== d) return c.exports?.[d] ?? 0;
    return Math.max(0, total(c.production) - total(c.exports));
  };
  const regions = new Set(bible.regions.map((r) => r.id));
  for (const [s, sellers, buyers] of [
    ['ORE', mines, hardRock], ['REFINED', [...refiners, ...recyclers], cells], ['PRODUCT', cells, [...regions]],
  ] as [T0Stage, string[], string[]][]) {
    const supply = new Map(sellers.map((k) => [nodeOf(k), 0]));
    const own = (k: string) => (s === 'REFINED' ? tolled.get(k) ?? 0 : 0);
    for (const k of sellers) supply.set(nodeOf(k), supply.get(nodeOf(k))! + out.get(k)! - own(k));
    const want = new Map<string, number>();
    for (const b of buyers) {
      const q = regions.has(b) ? demand.get(b) ?? 0 : intake(b) + (otherAll.get(b) ?? 0) - own(b);
      const n = regions.has(b) ? b : nodeOf(b);
      if (q > 1e-9) want.set(n, (want.get(n) ?? 0) + q);
    }
    const recNodes = new Set(recyclers.map(nodeOf));
    const prior = new Map<string, Map<string, number>>();
    for (const [n] of supply) {
      const row = new Map<string, number>();
      for (const [b] of want) {
        const q = trade(s, country.get(n)!, country.get(b)!);
        if (recNodes.has(n) && country.get(n) !== country.get(b)) continue;
        if (q > 0 && bible.routes.some((r) => r.from === n && r.to === b)) row.set(b, q);
      }
      prior.set(n, row);
    }
    const capOf = (a: string, b: string) => bible.routes.find((r) => r.from === a && r.to === b)!.capacity;
    for (const [n, row] of fit(prior, supply, want, capOf)) for (const [b, q] of row) if (q > 1e-9) lanes.set(`${s}:${n}>${b}`, q);
  }

  return { out, cap, lanes, other: otherAll, demand, build, stage, tolled };
}

export function checkT0Ladder(bible: WorldBible, basis: T0Basis): void {
  const price = (node: string, c: Commodity) => {
    const n = bible.nodes.find((x) => x.id === node)!;
    return bible.startPrice[n.country]?.[c] ?? bible.initPrice[c];
  };
  const TOP = 1 + FOUNDER_COST_SPREAD;
  for (const t of bible.firms) {
    const k = `${t.class}|${t.node}`;
    if (!basis.out.has(k) || t.class === 'cellmaker' || t.class === 'trader') continue;
    if (t.class === 'mine') {
      if (t.unitCost * TOP >= price(t.node, 'ORE')) throw new Error(`t0 ladder: mine at ${t.node} costs ${t.unitCost * TOP} >= ORE ${price(t.node, 'ORE')}`);
      continue;
    }
    const recycler = t.class === 'recycler';
    let input = t.feed ? t.feed.unitCost * TOP : Infinity;
    if (!t.feed) for (const r of bible.routes) {
      if (r.to !== t.node) continue;
      if (recycler ? bible.regions.some((g) => g.id === r.from) : basis.out.has(`mine|${r.from}`)) input = Math.min(input, price(r.from, recycler ? 'SCRAP' : 'ORE') + r.cost);
    }
    const mc = t.unitCost * TOP + input / (recycler ? bible.yields.recycle : bible.yields.refine);
    if (!(mc < price(t.node, 'REFINED'))) throw new Error(`t0 ladder: ${t.class} at ${t.node} marginal cost ${Math.round(mc)} >= REFINED ${price(t.node, 'REFINED')}`);
  }
}
