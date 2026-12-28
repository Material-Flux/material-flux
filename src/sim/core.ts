import type { Commodity, Firm, FirmClass, RouteDef, WorldBible } from './types';
import type { T0Basis } from './t0';
import { exp, log as ln, pow } from './fdlibm';

export type Good = 'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP';
export const GOODS: readonly Good[] = ['ORE', 'REFINED', 'PRODUCT', 'SCRAP'];

export interface CoreView {
  readonly bible: WorldBible;
  readonly t0: T0Basis;
  readonly firms: readonly Firm[];
  readonly regions: readonly { id: string; country: string; d0: number }[];
  regionBid(id: string, P: number): number;
  nodeCountry(node: string): string;
  lanesFrom(node: string): readonly RouteDef[];
  carries(r: RouteDef, c: Commodity): boolean;
  routeOpen(r: RouteDef): boolean;
  capLeft(r: RouteDef): number;
  laneCap(r: RouteDef): number;
  exportRoom(country: string, node: string, c: Commodity, buyerCountry: string, full?: boolean): number;
  tariff(importer: string, origin: string): number;
  yieldOf(cls: FirmClass): number;
  capOf(f: Firm): number;
  outageOf(f: Firm): { factor: number; left: number } | null;
  opex(f: Firm): number;
  varOpex(f: Firm): number;
  stock(f: Firm, c: Commodity): number;
  moving(f: Firm, c: Commodity): number;
  lead(f: Firm): number;
  placeable(f: Firm, country: string): boolean;
  ownInput(f: Firm): number | undefined;
  tollShare(f: Firm): number;
  scrapSellers(): readonly { node: string; country: string; stock: number; made: number }[];
  deckRevision(): number;
  cellLearning(): number;
  credit(f: Firm): number;
  recNetback(f: Firm): number;
  forcedPrice(id: string, n: number): number | undefined;
}

const SELLS: Record<FirmClass, readonly Good[]> = { mine: ['ORE'], refiner: ['REFINED'], recycler: ['REFINED'], cellmaker: ['PRODUCT'], trader: ['ORE', 'REFINED'] };
const BUYS: Partial<Record<Good, readonly FirmClass[]>> = { ORE: ['refiner'], REFINED: ['cellmaker', 'trader'], SCRAP: ['recycler'] };
const OTHER: Partial<Record<Good, FirmClass>> = { ORE: 'refiner', REFINED: 'cellmaker' };
const INPUT: Partial<Record<FirmClass, Good>> = { refiner: 'ORE', cellmaker: 'REFINED', recycler: 'SCRAP' };
const inputOf = (f: Firm): Good | undefined => (f.feed ? undefined : INPUT[f.class]);
export const SWEEPS = 50;
const KMAX = 1e30;
const GROWTH_WEEKS = 52;

export interface Market { id: string; c: Good; P: number; P0: number; Pe: number; L: number; L0: number; U: number; Q: number; N: number; Cs: number; C: number; S: number; shelf: number; cm: number; guard: number; clamp: number; hist: number[] }

export interface Lane { r: RouteDef; col: number; m: string; nb: number; nb0: number; f0: number; inF0: boolean; nn?: boolean; open: boolean; w: number; cap: number }
export interface Row { node: string; cap: number; firms: Firm[]; offer: number[]; lanes: number[]; f: number[]; region?: boolean }
export interface Col { id: string; m: string; cap: number; parts: { f: Firm | null; q: number }[] }
export interface Solve { c: Good; kind: 'realised' | 'expected'; rows: Row[]; cols: Col[]; lanes: Lane[]; nodeCap: Map<string, number>; served: number; augments: number }

type StaticLane = { r: RouteDef; col: number; m: string; f0: number; inF0: boolean; nn?: boolean; nb0: number };
export type Bids = Map<Good, { total: number; parts: { f: Firm | null; q: number }[] }[]>;

export class Core {
  markets = new Map<string, Market>();
  private cols = new Map<Good, { id: string; m: string }[]>();
  private lanes = new Map<Good, StaticLane[]>();
  private recLanes: StaticLane[] = [];
  private meanF0 = new Map<Good, number>();
  private dhat = new Map<Good, number[]>();
  private useHist = new Map<string, number[]>();
  private useBase = new Map<string, number>();
  private nbBar = new Map<number, number>();
  private E = new Map<number, number>();
  private Em = new Map<number, Map<string, number>>();
  private m0 = new Map<number, number>();
  private u0 = new Map<number, number>();
  private n0 = new Map<string, number>();
  private inflow0 = 0;
  private q = new Map<number, number>();
  private tollShares = new Map<number, number>();
  private run = new Map<number, number>();
  sales = new Map<number, number>();
  private traderT = new Map<number, number>();
  private nodeFlow = new Map<string, number>();
  private banned = new Set<string>();
  private closures: { m: string; c: Good; q: number; at: number }[] = [];
  t0BelowCost: string[] = [];

  private v!: CoreView;
  private readonly K: WorldBible['marketCore'];
  constructor(v: CoreView) { this.K = v.bible.marketCore; this.attach(v); }

  attach(v: CoreView) { Object.defineProperty(this, 'v', { value: v, writable: true, configurable: true, enumerable: false }); }

  marketOf(c: Good, node: string): string {
    if (c === 'ORE') return 'ORE';
    if (c === 'REFINED') return this.v.nodeCountry(node) === 'CN' ? 'REFINED-CN' : 'REFINED-exCN';
    if (c === 'SCRAP') return 'SCRAP';
    return node;
  }

  marketAt(c: Commodity, node: string): Market | undefined {
    if (c !== 'ORE' && c !== 'REFINED' && c !== 'PRODUCT' && c !== 'SCRAP') return undefined;
    return this.markets.get(this.marketOf(c, node));
  }

  P(m: string): number { return this.markets.get(m)!.P; }

  inherit(from: number, to: number) {
    const move = <T>(m: Map<number, T>) => { if (m.has(from)) { m.set(to, m.get(from)!); m.delete(from); } };
    move(this.nbBar); move(this.E); move(this.Em); move(this.m0); move(this.u0); move(this.run);
  }

  expected(f: Firm): number { return this.E.get(f.id) ?? 0; }
  netback(f: Firm): number { this.seed(f); return this.nbBar.get(f.id) ?? 0; }
  plan(f: Firm): number { return this.q.get(f.id) ?? 0; }
  runRate(f: Firm): number {
    const Kc = this.v.capOf(f) * this.v.yieldOf(f.class);
    return Kc > 0 ? (this.q.get(f.id) ?? 0) / Kc : 0;
  }

  contract(m: string, tick: number): { share: number; price: number } | null {
    const mk = this.markets.get(m)!;
    if (mk.c === 'PRODUCT' || mk.c === 'SCRAP') return null;
    const b = this.v.bible, lag = b.contracts.lag[mk.c], d = b.contracts.discount, band = b.realContractShare[mk.c];
    const k = Math.floor((tick - 1) / lag), w = k > 0 ? mk.hist.slice((k - 1) * lag, k * lag) : mk.hist.slice(0, 1);
    let index = 0;
    for (const x of w) index += x / w.length;
    const dc = d[mk.c as 'ORE' | 'REFINED'];
    if (!dc) return { share: (band.low + band.high) / 2, price: index };
    const loose = Math.min(1, Math.max(0, (mk.C / mk.Cs - dc.tightCover) / (1 - dc.tightCover)));
    return { share: (band.low + band.high) / 2, price: index * (1 - dc.tight - (dc.loose - dc.tight) * loose) };
  }

  private startPrice(node: string, c: Commodity): number {
    const b = this.v.bible;
    return b.startPrice[this.v.nodeCountry(node)]?.[c] ?? b.initPrice[c];
  }

  private netbackOn(r: RouteDef, P: number): number {
    return (P - (r.parity ?? 0) - r.cost) / (1 + this.v.tariff(this.v.nodeCountry(r.to), this.v.nodeCountry(r.from)));
  }

  parityAt(c: Commodity, node: string): number {
    let k = this.parity.get(`${c}|${node}`);
    if (k === undefined) {
      k = Infinity;
      for (const r of this.v.bible.routes) if (r.to === node && this.v.carries(r, c)) k = Math.min(k, r.parity ?? 0);
      if (!Number.isFinite(k)) k = 0;
      this.parity.set(`${c}|${node}`, k);
    }
    return k;
  }
  private parity = new Map<string, number>();

  private sellsFrom(c: Good): string[] {
    const b = this.v.bible, nodes = new Set<string>();
    if (c === 'SCRAP') return b.regions.map((r) => r.id);
    for (const t of [...b.firms, ...b.dormantFirms]) if (SELLS[t.class].includes(c)) nodes.add(t.node);
    return [...nodes];
  }

  init(): { solves: Solve[]; P: Map<string, number> } {
    const v = this.v, t0 = v.t0;
    const recNodes = new Set([...v.bible.firms, ...v.bible.dormantFirms].filter((t) => t.class === 'recycler').map((t) => t.node));
    for (const c of GOODS) {
      const buyers = c === 'PRODUCT' ? v.regions.map((r) => r.id)
        : [...new Set([...v.bible.firms, ...v.bible.dormantFirms].filter((t) => BUYS[c]!.includes(t.class) && !t.feed).map((t) => t.node))];
      const cols = buyers.map((id) => ({ id, m: this.marketOf(c, id) }));
      this.cols.set(c, cols);
      const lanes: StaticLane[] = [];
      for (const n of this.sellsFrom(c)) for (const r of v.lanesFrom(n)) {
        const col = buyers.indexOf(r.to);
        if (col < 0 || !v.carries(r, c)) continue;
        const k = `${c}:${r.from}>${r.to}`;
        const f0 = t0.lanes.get(k) ?? 0;
        if (f0 > r.capacity * (1 + 1e-9)) throw new Error(`core t0: ${k} carries ${f0} t/wk above its capacity ${r.capacity}`);
        const l = { r, col, m: cols[col].m, f0, inF0: t0.lanes.has(k), nb0: 0 };
        if (c === 'REFINED' && recNodes.has(r.from)) {
          this.recLanes.push(l);
          if (v.nodeCountry(r.from) !== v.nodeCountry(r.to)) continue;
        }
        lanes.push(l);
      }
      this.lanes.set(c, lanes);
      const t0From = new Set(lanes.filter((l) => l.inF0).map((l) => l.r.from));
      const traders = new Set(v.bible.firms.filter((t) => t.class === 'trader').map((t) => t.node));
      for (const l of lanes) if (!t0From.has(l.r.from) || traders.has(l.r.to)) l.nn = true;
      const flowing = lanes.filter((l) => l.f0 > 0);
      this.meanF0.set(c, flowing.length ? flowing.reduce((a, l) => a + l.f0, 0) / flowing.length : 1);
      const vq = new Map<string, [number, number, number]>();
      for (const l of lanes) {
        if (!(l.f0 > 0)) continue;
        const a = vq.get(l.m) ?? [0, 0, 0];
        const p = this.startPrice(l.r.from, c) * (1 + v.tariff(v.nodeCountry(l.r.to), v.nodeCountry(l.r.from))) + l.r.cost + (l.r.parity ?? 0);
        vq.set(l.m, [a[0] + l.f0 * p, a[1] + l.f0, Math.max(a[2], p)]);
      }
      if (c === 'SCRAP') {
        let a = 0, w = 0;
        for (const { id } of cols) {
          const q = ((t0.out.get(`recycler|${id}`) ?? 0) - (t0.tolled.get(`recycler|${id}`) ?? 0)) / v.yieldOf('recycler');
          let best = Infinity;
          for (const l of lanes) if (l.r.to === id) best = Math.min(best, this.startPrice(l.r.from, 'SCRAP') + l.r.cost);
          if (q > 0 && best < Infinity) { a += q * best; w += q; }
        }
        if (!(w > 0)) throw new Error('core t0: no recycler runs at t0, so SCRAP has no t0 price');
        vq.set('SCRAP', [a, w, a / w]);
      }
      for (const { m } of cols) {
        if (this.markets.has(m)) continue;
        const x = vq.get(m);
        if (!x || !(x[1] > 0)) throw new Error(`core t0: market ${m} has no t0 flow`);
        const P0 = c === 'PRODUCT' ? x[2] : x[0] / x[1];
        this.markets.set(m, { id: m, c, P: P0, P0, Pe: P0, L: 0, L0: 0, U: 0, Q: 0, N: 0, Cs: 1, C: 1, S: 0, shelf: 0, cm: P0, guard: 0, clamp: 0, hist: [P0] });
      }
      for (const l of lanes) l.nb0 = this.netbackOn(l.r, this.markets.get(l.m)!.P0);
      const d = cols.map(() => 0);
      for (const l of lanes) d[l.col] += l.f0;
      if (c === 'SCRAP') cols.forEach((col, j) => { d[j] = ((t0.out.get(`recycler|${col.id}`) ?? 0) - (t0.tolled.get(`recycler|${col.id}`) ?? 0)) / v.yieldOf('recycler'); const mk = this.markets.get(col.m)!; mk.U += d[j]; mk.Q += d[j]; mk.N += d[j]; });
      this.dhat.set(c, d);
      for (const l of lanes) { const mk = this.markets.get(l.m)!; mk.U += l.f0; mk.Q += l.f0; mk.N += l.f0; }
    }
    for (const [id, m] of this.markets) this.n0.set(id, m.N);
    for (const f of v.firms) this.seed(f);
    if (this.t0BelowCost.length) throw new Error(`core t0: running founders below cost at their t0 netback: ${this.t0BelowCost.join('; ')}`);
    const solves = this.solveAll(this.t0Bids(), (_f, q) => q, true);
    this.noteSales(solves);
    const read = this.read(solves);
    const K = this.K;
    for (const [id, m] of this.markets) {
      const x = read.get(id)!;
      m.S = x.stock; m.shelf = x.shelf; m.cm = x.cm ?? m.P0;
      if (!(x.stock > 0)) throw new Error(`core t0: market ${id} holds no stock`);
      const cf = 1 + K.w[m.c] * (m.cm / m.P0 - 1);
      if (m.c === 'SCRAP') {
        m.U = m.N = x.use; m.Q = x.made;
        m.Cs = (x.stock - x.unmet + K.H.SCRAP * (x.made * (x.madeH > 0 ? x.fedH / x.madeH : 1) - x.use)) / x.use;
        continue;
      }
      m.Cs = (x.stock / m.N) * pow(cf, 1 / K.s);
      m.L = m.L0 = -ln(cf);
    }
    this.price(solves, read);
    const P = new Map([...this.markets].map(([id, m]) => [id, m.P]));
    return { solves, P };
  }

  private seed(f: Firm) {
    if (this.u0.has(f.id) || f.class === 'trader') return;
    const v = this.v, k = `${f.class}|${f.node}`, y = v.yieldOf(f.class), c = SELLS[f.class][0];
    const T = v.bible.t0Table, stage = c === 'ORE' ? 'ORE' : c === 'REFINED' ? 'REFINED' : 'PRODUCT';
    const util = T.utilisation[stage] ?? {};
    const u0 = v.t0.cap.has(k) ? (v.t0.out.get(k)! - (v.t0.tolled.get(k) ?? 0) * (f.class === 'recycler' ? 1 : 0)) / (v.t0.cap.get(k)! * y) : util[f.country] ?? (f.country !== 'CN' ? util.exCN : undefined) ?? util.world ?? 0;
    this.u0.set(f.id, u0);
    const nb0 = this.nodeNb0(c, f.node);
    const m0 = nb0 - this.cost(f, (m) => this.markets.get(m)!.P0);
    if (m0 <= 0 && !f.idle && f.alive && f.born === 0) this.t0BelowCost.push(`${k} #${f.id} margin ${Math.round(m0)}`);
    this.m0.set(f.id, m0);
    this.nbBar.set(f.id, nb0);
  }

  private nodeNb0(c: Good, node: string): number {
    let q = 0, s = 0, best = -Infinity;
    for (const l of this.lanes.get(c)!) {
      if (l.r.from !== node) continue;
      q += l.f0; s += l.f0 * l.nb0; best = Math.max(best, l.nb0);
    }
    return q > 0 ? s / q : best;
  }

  cost(f: Firm, P: (m: string) => number = (m) => this.P(m), refMean?: number, full = false): number {
    const v = this.v, opex = full ? v.opex(f) : v.varOpex(f), y = v.yieldOf(f.class);
    if (f.class === 'refiner') return opex + (f.feed ? 0 : (P(this.marketOf('ORE', f.node)) - this.parityAt('ORE', f.node)) / y);
    if (f.class === 'cellmaker') return opex + (refMean ?? P(this.marketOf('REFINED', f.node))) / y;
    if (f.class === 'recycler') return opex + P('SCRAP') / y;
    return f.class === 'mine' ? opex : 0;
  }

  private weight(l: StaticLane, nb: number, meanF0: number): number {
    const th = this.K.routingElasticity;
    if (l.inF0) return l.nb0 > 0 ? l.f0 * pow(Math.max(0, nb) / l.nb0, th) : l.f0;
    if (l.nn) return l.nb0 > 0 ? meanF0 * pow(Math.max(0, nb) / l.nb0, th) : meanF0;
    return l.nb0 > 0 ? this.K.newLaneWeight * meanF0 * Math.max(0, pow(Math.max(0, nb) / l.nb0, th) - 1) : 0;
  }

  private offer(f: Firm, vc: number): number {
    const v = this.v;
    if (!f.alive || f.idle || f.class === 'trader') return 0;
    this.seed(f);
    const Kc = v.capOf(f) * v.yieldOf(f.class), m = this.nbBar.get(f.id)! - vc + v.recNetback(f), m0 = this.m0.get(f.id)!;
    if (Kc <= 0) return 0;
    const inC = inputOf(f), band = f.class === 'refiner' && (inC === 'ORE' || inC === 'REFINED') ? v.bible.realContractShare[inC] : null;
    const floor = band ? (band.low + band.high) / 2 : 0, nr = this.normalRate(f);
    const fl = band && inC ? floor * Math.min(nr, this.contractedRun(inC, f.node)) : 0;
    if (m <= 0) return Kc * fl;
    const e = this.K.supplyElasticity, eps = f.class === 'refiner' ? (f.country === 'CN' ? e.refiner.CN : e.refiner.other) : e[f.class as 'mine' | 'cellmaker' | 'recycler'];
    const q = Kc * nr * (m0 > 0 ? pow(m / m0, eps) : 1);
    return Math.min(Kc, Math.max(Kc * fl, q)) + (f.class === 'mine' && q >= Kc ? this.dso(f).q : 0);
  }

  dso(f: Firm): { q: number; add: number } {
    const d = this.v.bible.dso, v = this.v;
    if (f.class !== 'mine' || !f.alive || f.idle || f.outage || !d.nodes.includes(f.node)) return { q: 0, add: 0 };
    this.seed(f);
    const P = this.markets.get(this.marketOf('ORE', f.node))!.P, nb = this.nbBar.get(f.id)!;
    const add = (1 - d.value) * P + (d.tonnage - 1) * Math.max(0, P - nb);
    return nb - add > v.varOpex(f) ? { q: d.share * v.capOf(f) * v.yieldOf('mine'), add } : { q: 0, add };
  }

  private contractedRun(inC: Good, node: string): number {
    const v = this.v, id = this.marketOf(inC, node);
    let K = 0;
    for (const g of v.firms) if (g.alive && !g.idle && g.class === 'refiner' && inputOf(g) === inC && this.marketOf(inC, g.node) === id) K += v.capOf(g) * v.yieldOf('refiner');
    return K > 0 ? (this.markets.get(id)!.N * v.yieldOf('refiner')) / K : 1;
  }

  private normalRate(f: Firm): number {
    const c = SELLS[f.class][0];
    let w = 0, g = 0;
    for (const l of this.lanes.get(c)!) if (l.r.from === f.node && l.f0 > 0) { w += l.f0; g += l.f0 * (this.markets.get(l.m)!.N / this.n0.get(l.m)!); }
    if (!(w > 0)) for (const [id, m] of this.markets) if (m.c === c) { w += this.n0.get(id)!; g += m.N; }
    const u0 = this.u0.get(f.id)!;
    let k = w > 0 ? g / w : 1;
    if (f.class === 'recycler' && this.inflow0 > 0) k = Math.max(k, 1 + (this.markets.get('SCRAP')!.Q - this.inflow0) / this.n0.get('SCRAP')!);
    return k > 1 ? Math.max(u0, Math.min(1, u0 * k)) : u0;
  }

  private planned(f: Firm, target: number, t0: boolean): number {
    if (!inputOf(f) || !f.alive || f.idle) { this.run.delete(f.id); return target; }
    const prev = t0 ? target : this.run.get(f.id) ?? 0;
    const q = prev + (target - prev) / this.K.tauShelf;
    this.run.set(f.id, t0 ? target : q);
    return t0 ? target : q;
  }

  private t0Bids(): Bids {
    const out: Bids = new Map();
    for (const c of GOODS) out.set(c, this.cols.get(c)!.map((col) => {
      if (c === 'PRODUCT') { const q = this.v.regions.find((r) => r.id === col.id)!.d0; return { total: q, parts: [{ f: null, q }] }; }
      const parts: { f: Firm | null; q: number }[] = [];
      const o = this.otherUse(c, col.id);
      if (o > 0) parts.push({ f: null, q: o });
      for (const f of this.v.firms) {
        if (f.node !== col.id || !BUYS[c]!.includes(f.class) || f.feed || !f.alive || f.idle || this.v.capOf(f) <= 0) continue;
        { const U = this.offer(f, this.cost(f)) / this.v.yieldOf(f.class); parts.push({ f, q: U - this.tollReturn(f, U) }); }
      }
      return { total: parts.reduce((a, p) => a + p.q, 0), parts };
    }));
    return out;
  }

  bids(): Bids {
    const v = this.v, K = this.K, out: Bids = new Map();
    this.tollShares.clear();
    const limits = new Map<string, number>();
    for (const f of v.firms) if (f.alive && f.class === 'trader') { const m = this.marketOf('REFINED', f.node); limits.set(m, (limits.get(m) ?? 0) + f.capacity); }
    for (const f of v.firms) if (f.alive && f.class === 'cellmaker') this.tollShares.set(f.id, v.tollShare(f));
    for (const c of GOODS) out.set(c, this.cols.get(c)!.map((col) => {
      const mk = this.markets.get(col.m)!;
      if (c === 'PRODUCT') { const q = v.regionBid(col.id, mk.P); return { total: q, parts: [{ f: null, q }] }; }
      const parts: { f: Firm | null; q: number }[] = [];
      const o = this.otherUse(c, col.id);
      if (o > 0) parts.push({ f: null, q: o });
      for (const f of v.firms) {
        if (f.node !== col.id || !BUYS[c]!.includes(f.class) || f.feed || !f.alive || f.idle || v.capOf(f) <= 0) continue;
        if (f.class === 'trader') { const q = this.traderBid(f, mk, limits.get(mk.id) ?? 0); if (q > 0) parts.push({ f, q }); continue; }
        const E = this.E.get(f.id) ?? 0, U = (f.class === 'recycler' ? Math.max(E, this.sales.get(f.id) ?? 0) : E) / v.yieldOf(f.class);
        const T = (f.genome.targetCover + v.lead(f)) * U, pos = v.stock(f, c) + v.moving(f, c);
        const out = SELLS[f.class][0] === 'REFINED' ? this.marketAt('REFINED', f.node)! : null;
        const gap = (T - pos) / K.tauS, keep = (mk.Pe / mk.P) / (out ? out.Pe / out.P : 1);
        const q = Math.min(Math.max(0, U - this.tollReturn(f, U) + (gap > 0 ? gap * Math.min(1, keep) : gap)), Math.max(0, f.cash) / mk.P);
        if (q > 0) parts.push({ f, q });
      }
      return { total: parts.reduce((a, p) => a + p.q, 0), parts };
    }));
    return out;
  }

  private traderBid(f: Firm, mk: Market, limit: number): number {
    const v = this.v, K = this.K, T0 = K.trader;
    if (!(limit > 0)) return 0;
    const U = (mk.U * f.capacity) / limit;
    const g = mk.Pe / mk.P - 1, c = (v.bible.finance.hurdleRate * T0.horizon) / 52 + 2 * T0.fee + T0.storage * T0.horizon;
    const cover = g > c ? T0.floorCover + ((T0.capCover - T0.floorCover) * (g - c)) / g : T0.floorCover;
    const T = Math.min(f.capacity, cover * U), cm = mk.c as Commodity;
    this.traderT.set(f.id, T);
    const gap = (T - v.stock(f, cm) - v.moving(f, cm)) / K.tauS;
    return Math.min(Math.max(0, gap * Math.min(1, mk.Pe / mk.P)), Math.max(0, f.cash) / mk.P);
  }

  private traderOffer(f: Firm, c: Good): number {
    const st = this.v.stock(f, c as Commodity), T = this.traderT.get(f.id);
    return T === undefined ? 0 : Math.min(st, Math.max(0, st + this.v.moving(f, c as Commodity) - T));
  }

  private tollReturn(f: Firm, U: number): number {
    if (f.class !== 'cellmaker') return 0;
    return U * (1 - this.v.yieldOf('cellmaker')) * this.v.yieldOf('recycler') * (this.tollShares.get(f.id) ?? this.v.tollShare(f));
  }

  trade(bids: Bids, spot: (f: Firm, bid: number) => number): Solve[] {
    for (const f of this.v.firms) this.seed(f);
    const solves = this.solveAll(bids, spot, false);
    this.noteSales(solves);
    return solves;
  }

  recSolve(bids: Map<Firm, number>, P: (node: string) => number): Solve {
    const v = this.v;
    const cols: Col[] = this.cols.get('REFINED')!.map((x) => {
      const parts: { f: Firm | null; q: number }[] = [];
      for (const [f, q] of bids) if (f.node === x.id && q > 0) parts.push({ f, q });
      return { id: x.id, m: 'REFINED-REC', cap: parts.reduce((a, p) => a + p.q, 0), parts };
    });
    const nodeCap = new Map<string, number>();
    const lanes: Lane[] = this.recLanes.map((l) => {
      const sc = v.nodeCountry(l.r.from), bc = v.nodeCountry(l.r.to);
      const room = v.exportRoom(sc, l.r.from, 'REFINED', bc);
      if (room < Infinity && room > 0 && sc !== bc) nodeCap.set(l.r.from, room);
      const nb = this.netbackOn(l.r, P(l.r.to));
      const open = v.routeOpen(l.r) && room > 0 && nb >= 0 && cols[l.col].cap > 0;
      return { r: l.r, col: l.col, m: 'REFINED-REC', nb, nb0: l.nb0, f0: 0, inF0: false, open, w: open ? 1 : 0, cap: Math.max(0, v.capLeft(l.r)) };
    });
    const groups = new Map<string, Row>();
    for (const f of v.firms) {
      if (!f.alive || f.class !== 'recycler') continue;
      const q = v.stock(f, 'REFINED');
      if (!(q > 0)) continue;
      let g = groups.get(f.node);
      if (!g) {
        const el: number[] = [];
        lanes.forEach((l, i) => { if (l.r.from === f.node && l.open) el.push(i); });
        if (!el.length) continue;
        groups.set(f.node, (g = { node: f.node, cap: 0, firms: [], offer: [], lanes: el, f: [] }));
      }
      g.firms.push(f); g.offer.push(q); g.cap += q;
    }
    const rows = [...groups.values()];
    for (const n of [...nodeCap.keys()]) if (!rows.some((r) => r.node === n)) nodeCap.delete(n);
    const s: Solve = { c: 'REFINED', kind: 'realised', rows, cols, lanes, nodeCap, served: 0, augments: 0 };
    transport(s);
    return s;
  }

  private solveAll(bids: Bids, spot: (f: Firm, bid: number) => number, t0: boolean): Solve[] {
    const left = { realised: new Map<RouteDef, number>(), expected: new Map<RouteDef, number>() };
    const exUsed = { realised: new Map<string, number>(), expected: new Map<string, number>() };
    const out: Solve[] = [];
    this.q.clear();
    for (const kind of ['realised', 'expected'] as const) for (const c of GOODS) out.push(this.solveOne(kind, c, bids, spot, t0, left, exUsed));
    return out;
  }

  private solveOne(kind: 'realised' | 'expected', c: Good, bids: Bids, spot: (f: Firm, bid: number) => number, t0: boolean,
    left: Record<'realised' | 'expected', Map<RouteDef, number>>, exUsed: Record<'realised' | 'expected', Map<string, number>>): Solve {
    const v = this.v, K = this.K;
    const capOf = (r: RouteDef) => left[kind].get(r) ?? (kind === 'realised' && !t0 ? v.capLeft(r) : v.laneCap(r));
    const cols = this.cols.get(c)!;
    const meanF0 = this.meanF0.get(c)!;
    const nodeCap = new Map<string, number>();
    const lanes: Lane[] = this.lanes.get(c)!.map((l) => {
      const sc = v.nodeCountry(l.r.from), bc = v.nodeCountry(l.r.to);
      const room = v.exportRoom(sc, l.r.from, c, bc);
      const nb = this.netbackOn(l.r, this.P(l.m));
      if (room < Infinity && room > 0 && sc !== bc) nodeCap.set(l.r.from, Math.max(0, room - (exUsed[kind].get(l.r.from) ?? 0)));
      const open = v.routeOpen(l.r) && room > 0 && nb >= 0;
      const w = this.weight(l, nb, meanF0);
      return { r: l.r, col: l.col, m: l.m, nb, nb0: l.nb0, f0: l.f0, inF0: l.inF0, nn: l.nn, open, w, cap: Math.max(0, capOf(l.r)) };
    });
    const b = bids.get(c)!;
    const d = this.dhat.get(c)!;
    if (kind === 'expected' && !t0) for (let j = 0; j < d.length; j++) d[j] += (b[j].parts.reduce((a, p) => a + (p.f?.class === 'trader' ? 0 : p.q), 0) - d[j]) / K.useSmooth;
    const solveCols: Col[] = cols.map((x, j) => {
      if (kind === 'expected') return { ...x, cap: d[j], parts: [] };
      const parts = b[j].parts.map((p) => ({ f: p.f, q: p.f ? spot(p.f, p.q) : p.q })).filter((p) => p.q > 0);
      return { ...x, cap: parts.reduce((a, p) => a + p.q, 0), parts };
    });
    const groups = new Map<string, Row>();
    for (const f of v.firms) {
      if (!f.alive || !SELLS[f.class].includes(c) || (f.capacity <= 0 && f.class !== 'trader')) continue;
      const vc = f.class === 'trader' ? 0 : this.cost(f);
      const qf = kind === 'expected' ? this.planned(f, this.offer(f, vc), t0) : 0;
      if (kind === 'expected') this.q.set(f.id, qf);
      const q = kind === 'realised' ? (f.class === 'trader' ? this.traderOffer(f, c) : v.stock(f, c)) : qf;
      if (!(q > 0)) continue;
      const eligible = (floor: number) => {
        const el: number[] = [];
        lanes.forEach((l, i) => {
          if (l.r.from !== f.node || !l.open) return;
          if (kind === 'expected' && !(l.nb > floor)) return;
          if (c === 'PRODUCT' && !v.placeable(f, v.nodeCountry(l.r.to))) return;
          el.push(i);
        });
        return el;
      };
      const el = kind === 'expected' && this.run.has(f.id) ? eligible(-1e-9) : eligible(vc);
      if (!el.length) continue;
      const key = `${f.node}|${el.join(',')}`;
      let g = groups.get(key);
      if (!g) groups.set(key, (g = { node: f.node, cap: 0, firms: [], offer: [], lanes: el, f: [] }));
      g.firms.push(f); g.offer.push(q); g.cap += q;
    }
    const rows = [...groups.values()];
    if (c === 'SCRAP') for (const r of v.scrapSellers()) {
      if (!(r.stock > 0)) continue;
      const el: number[] = [];
      lanes.forEach((l, i) => { if (l.r.from === r.node && l.open) el.push(i); });
      if (el.length) rows.push({ node: r.node, cap: r.stock, firms: [], offer: [r.stock], lanes: el, f: [], region: true });
    }
    for (const n of [...nodeCap.keys()]) if (!rows.some((r) => r.node === n)) nodeCap.delete(n);
    const s: Solve = { c, kind, rows, cols: solveCols, lanes, nodeCap, served: 0, augments: 0 };
    transport(s);
    for (const r of rows) r.lanes.forEach((li, k) => {
      const l = lanes[li];
      left[kind].set(l.r, capOf(l.r) - r.f[k]);
      if (nodeCap.has(r.node)) exUsed[kind].set(r.node, (exUsed[kind].get(r.node) ?? 0) + r.f[k]);
    });
    return s;
  }

  private noteSales(solves: Solve[]) {
    this.sales.clear();
    for (const s of solves.filter((x) => x.kind === 'realised')) for (const r of s.rows) {
      const tot = r.f.reduce((a, x) => a + x, 0);
      r.firms.forEach((f, i) => this.sales.set(f.id, (this.sales.get(f.id) ?? 0) + (tot * r.offer[i]) / r.cap));
    }
    this.E.clear(); this.Em.clear();
    for (const s of solves.filter((x) => x.kind === 'expected')) for (const r of s.rows) {
      const tot = r.f.reduce((a, x) => a + x, 0);
      r.firms.forEach((f, i) => {
        const sh = r.offer[i] / r.cap;
        this.E.set(f.id, (this.E.get(f.id) ?? 0) + tot * sh);
        let em = this.Em.get(f.id);
        if (!em) this.Em.set(f.id, (em = new Map()));
        r.lanes.forEach((li, k) => em!.set(s.lanes[li].m, (em!.get(s.lanes[li].m) ?? 0) + r.f[k] * sh));
        if (tot > 0) this.nbBar.set(f.id, r.lanes.reduce((a, li, k) => a + r.f[k] * s.lanes[li].nb, 0) / tot);
      });
    }
  }

  private shareOf(f: Firm, m: string, lanes: Lane[]): number {
    const E = this.E.get(f.id) ?? 0;
    if (E > 0) return (this.Em.get(f.id)?.get(m) ?? 0) / E;
    let a = 0, all = 0;
    for (const l of lanes) if (l.r.from === f.node && l.open) { all += l.w; if (l.m === m) a += l.w; }
    return all > 0 ? a / all : 0;
  }

  private refinedMean(): number {
    const h = this.markets.get('REFINED-CN')!.hist, n = Math.min(13, h.length);
    let s = 0;
    for (let i = h.length - n; i < h.length; i++) s += h[i] / n;
    return s;
  }

  private read(solves: Solve[]) {
    const v = this.v, K = this.K, refMean = this.refinedMean();
    type Reading = { stock: number; shelf: number; unmet: number; lost: number; use: number; made: number; fedH: number; madeH: number; cm: number | null; rows: [number, number][] };
    const out = new Map<string, Reading>();
    for (const id of this.markets.keys()) out.set(id, { stock: 0, shelf: 0, unmet: 0, lost: 0, use: 0, made: 0, fedH: 0, madeH: 0, cm: null, rows: [] });
    const goods = new Map(solves.filter((x) => x.kind === 'realised').map((s) => [s.c, s]));
    for (const s of goods.values()) {
      const got = s.cols.map(() => 0);
      for (const r of s.rows) r.lanes.forEach((li, k) => { got[s.lanes[li].col] += r.f[k]; });
      s.cols.forEach((col, j) => {
        const x = out.get(col.m)!;
        x.unmet += Math.max(0, col.cap - got[j]);
        if (s.c === 'PRODUCT') x.use += col.cap;
        else x.use += this.otherUse(s.c, col.id);
      });
    }
    const lost = new Map<string, number>();
    for (const f of v.firms) {
      const o = f.alive && f.class !== 'trader' && !f.idle ? v.outageOf(f) : null;
      if (!o) continue;
      const y = v.yieldOf(f.class), Kc = v.capOf(f) * y, c = SELLS[f.class][0], s = goods.get(c);
      const wk = (f.capacity * y - Kc) * (Kc > 0 ? (f.madeHist[f.madeHist.length - 1] ?? 0) / Kc : this.u0.get(f.id) ?? 0);
      const weeks = Math.max(0, Math.min(o.left, K.outageHorizon) - K.H[c]);
      if (!s || !(wk * weeks > 0)) continue;
      const ms = new Set<string>();
      for (const l of s.lanes) if (l.r.from === f.node) ms.add(l.m);
      for (const m of ms) { const sh = this.shareOf(f, m, s.lanes); if (sh > 0) lost.set(m, (lost.get(m) ?? 0) + wk * weeks * sh); }
    }
    for (const [m, q] of lost) out.get(m)!.lost += q;
    const now = this.markets.values().next().value!.hist.length, flow = new Map<string, number>(), shut = new Set<string>();
    for (const s of solves) if (s.kind === 'expected') for (const r of s.rows) r.lanes.forEach((li, k) => {
      const key = `${s.c}|${r.node}|${s.lanes[li].m}`;
      flow.set(key, (flow.get(key) ?? 0) + r.f[k]);
    });
    for (const c of GOODS) for (const l of this.lanes.get(c)!) {
      const id = `${c}|${l.r.from}|${l.r.to}`;
      const banned = v.routeOpen(l.r) && !(v.exportRoom(v.nodeCountry(l.r.from), l.r.from, c, v.nodeCountry(l.r.to), true) > 0);
      if (!banned) this.banned.delete(id);
      else if (!this.banned.has(id)) { this.banned.add(id); shut.add(`${c}|${l.r.from}|${l.m}`); }
    }
    for (const key of shut) {
      const q = (this.nodeFlow.get(key) ?? 0) - (flow.get(key) ?? 0), [c, , m] = key.split('|');
      if (q > 0) this.closures.push({ m, c: c as Good, q, at: now });
    }
    this.nodeFlow = flow;
    this.closures = this.closures.filter((x) => now - x.at < K.outageHorizon);
    const cut = new Map(lost);
    for (const x of this.closures) cut.set(x.m, (cut.get(x.m) ?? 0) + x.q * Math.max(0, K.outageHorizon - (now - x.at) - K.H[x.c]));
    const node = new Map<string, { m: string; shelf: number; full: number; rows: [number, number][] }>();
    for (const f of v.firms) {
      if (!f.alive) continue;
      const inC = inputOf(f) ?? null;
      const y = v.yieldOf(f.class), made = f.class === 'trader' || f.idle ? 0 : f.madeHist[f.madeHist.length - 1] ?? 0;
      if (inC && !f.idle) {
        const x = out.get(this.marketOf(inC, f.node))!;
        x.stock += v.stock(f, inC);
        const own = v.ownInput(f) ?? made / y;
        x.use += own - this.tollReturn(f, own);
      }
      const sold = f.class === 'recycler' && v.ownInput(f) !== undefined ? v.ownInput(f)! * y : made;
      const inLost = inC && !f.idle ? cut.get(this.marketOf(inC, f.node)) ?? 0 : 0, mIn = inLost > 0 ? this.markets.get(this.marketOf(inC!, f.node))! : null;
      const passLost = mIn && mIn.U > 0 ? (inLost * ((v.ownInput(f) ?? made / y) - this.tollReturn(f, v.ownInput(f) ?? made / y)) * y) / mIn.U : 0;
      for (const c of SELLS[f.class]) {
        const s = goods.get(c)!, shelf = f.class === 'trader' ? this.traderOffer(f, c) : v.stock(f, c);
        const Kc = f.class !== 'trader' && !f.outage && !f.idle && f.capacity > 0 ? v.capOf(f) * y : 0;
        let fed = 1;
        if (inC && made > 0) {
          const mi = this.markets.get(this.marketOf(inC, f.node))!;
          const pile = inC === 'SCRAP' ? mi.shelf : 0;
          fed = Math.min(1, (y * (v.stock(f, inC) + v.moving(f, inC) + (mi.U > 0 ? ((pile + K.reach * mi.Q) * made) / y / mi.U : 0))) / (K.reach * made));
        }
        const vc = Kc > 0 ? this.cost(f, (x) => { const mi = this.markets.get(x)!; return mi.P * exp(Math.min(0, mi.L0 - mi.L)); }, c === 'PRODUCT' ? refMean : undefined, true) : 0;
        const ms = new Set<string>();
        for (const l of s.lanes) if (l.r.from === f.node) ms.add(l.m);
        for (const m of ms) {
          const sh = this.shareOf(f, m, s.lanes);
          if (!(sh > 0)) continue;
          const x = out.get(m)!;
          x.made += sold * sh; x.madeH += sold * sh; x.fedH += sold * sh * fed; x.lost += passLost * sh;
          const key = `${c}|${f.node}|${m}`;
          let e = node.get(key);
          if (!e) {
            e = { m, shelf: 0, full: 0, rows: [] };
            for (const l of s.lanes) if (l.r.from === f.node && l.m === m && l.open) e.full += v.laneCap(l.r);
            node.set(key, e);
          }
          e.shelf += shelf * sh;
          if (Kc <= 0) continue;
          let mc = Infinity;
          for (const l of s.lanes) if (l.r.from === f.node && l.m === m && l.open) mc = Math.min(mc, vc * (1 + v.tariff(v.nodeCountry(l.r.to), f.country)) + l.r.cost);
          if (mc < Infinity) e.rows.push([Math.max(0, mc), Kc * sh]);
        }
      }
    }
    const scrap = goods.get('SCRAP');
    if (scrap) for (const r of v.scrapSellers()) {
      let full = 0;
      for (const l of scrap.lanes) {
        const intake = l.r.from === r.node && l.open ? this.scrapIntakeAt(l.r.to) : 0;
        if (intake > 0) full += l.r.pile ? Math.max(l.r.capacity, Math.min(v.laneCap(l.r), (intake * this.markets.get(l.m)!.Cs) / this.K.reach)) : v.laneCap(l.r);
      }
      if (!(full > 0)) continue;
      const x = out.get('SCRAP')!;
      x.made += r.made; x.madeH += r.made; x.fedH += r.made;
      node.set(`SCRAP|${r.node}|SCRAP`, { m: 'SCRAP', shelf: r.stock, full, rows: [] });
    }
    for (const e of node.values()) {
      const x = out.get(e.m)!, d = Math.min(e.shelf, e.full * K.reach);
      x.stock += d; x.shelf += d;
      const cap = e.rows.reduce((a, r) => a + r[1], 0), k = cap > 0 ? Math.min(1, e.full / cap) : 1;
      for (const [mc, q] of e.rows) x.rows.push([mc, q * k]);
    }
    for (const [id, x] of out) {
      x.rows.sort((a, b) => a[0] - b[0]);
      const need = this.markets.get(id)!.U;
      let acc = 0, prev: [number, number] | null = null;
      for (const [mc, q] of x.rows) {
        const end = acc + q;
        x.cm = mc;
        if (end >= need) { if (prev && end > prev[0]) x.cm = prev[1] + ((mc - prev[1]) * Math.max(0, need - prev[0])) / (end - prev[0]); break; }
        acc = end; prev = [end, mc];
      }
    }
    return out;
  }

  private otherUse(c: Good, node: string): number {
    const mk = this.markets.get(this.marketOf(c, node))!;
    const d0 = this.v.t0.other.get(`${OTHER[c]}|${node}`) ?? 0;
    return d0 > 0 ? d0 * pow(mk.P / mk.P0, -this.v.bible.t0Table.otherUseElasticity) : 0;
  }

  price(solves: Solve[], reading = this.read(solves)) {
    const K = this.K, rev = this.v.deckRevision(), dc = Math.min(K.deckClamp.high, Math.max(K.deckClamp.low, rev));
    for (const [id, m] of this.markets) {
      const x = reading.get(id)!;
      m.Pe = m.c === 'PRODUCT' ? this.cellP0(m) + (this.markets.get('REFINED-CN')!.P0 * (dc - 1)) / this.v.yieldOf('cellmaker') : m.P0 * dc;
      if (dc !== rev) m.clamp++;
      m.U += (x.use - m.U) / K.useSmooth;
      m.Q += (x.made - m.Q) / K.useSmooth;
      if (m.c === 'SCRAP' && !(this.inflow0 > 0) && x.made > 0) this.inflow0 = x.made;
      m.N += (x.use - m.N) / K.normalUse;
      let h = this.useHist.get(id);
      if (!h) this.useHist.set(id, (h = []));
      if (m.hist.length > GROWTH_WEEKS) h.push(x.use);
      if (h.length > 2 * GROWTH_WEEKS) h.shift();
      if (h.length === GROWTH_WEEKS && !this.useBase.has(id)) this.useBase.set(id, h.reduce((a, x) => a + x, 0));
      if (x.cm !== null) m.cm = x.cm;
      m.S = x.stock; m.shelf = x.shelf;
      const fed = x.madeH > 0 ? x.fedH / x.madeH : 1;
      const raw = m.N > 0 ? (x.stock - x.unmet - x.lost + K.H[m.c] * (m.Q * fed - m.U)) / m.N : Infinity;
      m.C = Math.min(10 * m.Cs, Math.max(m.Cs / 10, raw));
      if (m.C !== raw) m.guard++;
      m.L += (K.s * ln(m.C / m.Cs) - m.L) / K.tauP[m.c];
      const w = K.w[m.c];
      let lnP = ln((1 - w) * m.Pe + w * m.cm) + m.L;
      const forced = this.v.forcedPrice(id, m.hist.length);
      if (forced !== undefined) { m.L += ln(forced) - lnP; lnP = ln(forced); }
      m.P = exp(lnP);
      m.hist.push(m.P);
    }
  }

  private nodeNb(c: Good, node: string, country: string, P: (m: string) => number): number {
    const v = this.v;
    let ws = 0, s = 0;
    for (const l of this.lanes.get(c)!) {
      if (l.r.from !== node || !v.routeOpen(l.r) || !(v.exportRoom(country, node, c, v.nodeCountry(l.r.to), true) > 0)) continue;
      const nb = this.netbackOn(l.r, P(l.m));
      if (nb < 0) continue;
      const w = this.weight(l, nb, this.meanF0.get(c)!);
      ws += w; s += w * nb;
    }
    return ws > 0 ? s / ws : 0;
  }

  private scrapBuyerAt(node: string): boolean {
    return this.scrapIntakeAt(node) > 0;
  }

  private scrapIntakeAt(node: string): number {
    let q = 0;
    for (const f of this.v.firms) if (f.alive && f.class === 'recycler' && !f.idle && f.node === node) q += Math.max(0, this.v.capOf(f));
    return q;
  }

  bestNetback(c: Good, node: string, country: string): number | null {
    const v = this.v;
    let best = 0, buyer = false;
    for (const l of this.lanes.get(c)!) {
      if (l.r.from !== node || !v.routeOpen(l.r) || !(v.exportRoom(country, node, c, v.nodeCountry(l.r.to), true) > 0)) continue;
      if (c === 'SCRAP' && !this.scrapBuyerAt(l.r.to)) continue;
      buyer = true;
      best = Math.max(best, this.netbackOn(l.r, this.P(l.m)));
    }
    return buyer ? best : null;
  }

  peNetback(c: Good, node: string, country: string, k = 1): number {
    return this.nodeNb(c, node, country, (m) => this.sponsorPrice(m, k));
  }

  meanPrice(m: string, weeks: number): number {
    const h = this.markets.get(m)!.hist, w = h.slice(-weeks);
    return w.length ? w.reduce((a, x) => a + x, 0) / w.length : this.markets.get(m)!.P;
  }

  meanNetback(c: Good, node: string, country: string, weeks: number): number {
    return this.nodeNb(c, node, country, (m) => this.meanPrice(m, weeks));
  }

  private sponsorPrice(m: string, k: number): number {
    const mk = this.markets.get(m)!;
    if (mk.c !== 'PRODUCT') return mk.Pe;
    const ref = this.markets.get('REFINED-CN')!;
    return k * this.cellP0(mk) + (ref.Pe - ref.P0) / this.v.yieldOf('cellmaker');
  }

  cellP0(mk: Market): number {
    const lf = this.v.cellLearning(), li0 = this.markets.get('REFINED-CN')!.P0 / this.v.yieldOf('cellmaker');
    return lf === 1 ? mk.P0 : lf * (mk.P0 - li0) + li0;
  }

  useGrowth(ms: readonly string[], weeks: number): number {
    return this.useTrend(ms, weeks, GROWTH_WEEKS) ?? 1;
  }

  useTrend(ms: readonly string[], weeks: number, n: number): number | null {
    let now = 0, then = 0;
    for (const m of ms) {
      const h = this.useHist.get(m);
      if (!h || h.length < 2 * n) return null;
      const a = h.length - 2 * n;
      for (let k = 0; k < n; k++) { then += h[a + k]; now += h[a + n + k]; }
    }
    return weeks > 0 && then > 0 ? pow(now / then, weeks / n) : 1;
  }

  useRatio(m: string): number {
    const h = this.useHist.get(m), base = this.useBase.get(m);
    if (!h || !(base! > 0)) return 1;
    let now = 0;
    for (let k = h.length - GROWTH_WEEKS; k < h.length; k++) now += h[k];
    return now / base!;
  }

  u0Of(f: Firm): number { this.seed(f); return this.u0.get(f.id) ?? 0; }

  bandReading(f: Firm, h: number, tick: number): { X: number; lr: number } {
    this.seed(f);
    const c = SELLS[f.class][0], v = this.v;
    const mean = (m: string) => { const x = this.markets.get(m)!.hist, n = Math.min(Math.max(1, h), x.length); let s = 0; for (let i = x.length - n; i < x.length; i++) s += x[i] / n; return s; };
    const recent = (m: string) => { const k = this.contract(m, tick); return k ? k.share * k.price + (1 - k.share) * mean(m) : mean(m); };
    const pe = (m: string) => this.markets.get(m)!.Pe;
    const refY = v.yieldOf('cellmaker'), peRef = pe('REFINED-CN');
    const long = (m: string) => { const mk = this.markets.get(m)!; return mk.c === 'PRODUCT' ? mk.cm + (peRef - this.refinedMean()) / refY : mk.Pe; };
    const nbAt = (P: (m: string) => number) => this.nodeNb(c, f.node, f.country, P);
    const opex = v.opex(f);
    const inLeg = (P: (m: string) => number) => this.cost(f, P, f.class === 'cellmaker' ? P(this.marketOf('REFINED', f.node)) : undefined, true) - opex;
    const k = v.credit(f) + v.recNetback(f);
    return { X: nbAt(recent) - inLeg(mean) + k, lr: nbAt(long) - inLeg(pe) + k };
  }
}

export function transport(s: Solve): void {
  const { rows, cols, lanes, nodeCap } = s;
  const R = rows.length, J = cols.length, L = lanes.length;
  const x = new Array<number>(R).fill(1), y = new Array<number>(J).fill(1), z = new Array<number>(L).fill(1);
  const colSum = new Array<number>(J), laneSum = new Array<number>(L);
  const capped = rows.map((r) => nodeCap.has(r.node));
  const nodeScale = () => {
    if (!nodeCap.size) return;
    const sum = new Map<string, number>();
    rows.forEach((r, ri) => { if (capped[ri]) sum.set(r.node, (sum.get(r.node) ?? 0) + r.f.reduce((a, b) => a + b, 0)); });
    rows.forEach((r, ri) => { if (!capped[ri]) return; const t = sum.get(r.node)!, cap = nodeCap.get(r.node)!; if (t > cap) for (let k = 0; k < r.f.length; k++) r.f[k] *= cap / t; });
  };
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    for (let r = 0; r < R; r++) {
      let sr = 0;
      for (const li of rows[r].lanes) sr += lanes[li].w * y[lanes[li].col] * z[li];
      x[r] = sr > 0 ? Math.min(KMAX, rows[r].cap / sr) : 0;
    }
    if (nodeCap.size) {
      const sum = new Map<string, number>();
      for (let r = 0; r < R; r++) if (capped[r]) sum.set(rows[r].node, (sum.get(rows[r].node) ?? 0) + Math.min(rows[r].cap, x[r] * rows[r].lanes.reduce((a, li) => a + lanes[li].w * y[lanes[li].col] * z[li], 0)));
      for (let r = 0; r < R; r++) if (capped[r]) { const t = sum.get(rows[r].node)!, cap = nodeCap.get(rows[r].node)!; if (t > cap) x[r] *= cap / t; }
    }
    colSum.fill(0);
    for (let r = 0; r < R; r++) for (const li of rows[r].lanes) colSum[lanes[li].col] += lanes[li].w * x[r] * z[li];
    for (let j = 0; j < J; j++) y[j] = colSum[j] > 0 ? Math.min(KMAX, cols[j].cap / colSum[j]) : 0;
    laneSum.fill(0);
    for (let r = 0; r < R; r++) for (const li of rows[r].lanes) laneSum[li] += lanes[li].w * x[r] * y[lanes[li].col];
    for (let l = 0; l < L; l++) z[l] = laneSum[l] > lanes[l].cap ? lanes[l].cap / laneSum[l] : 1;
  }
  for (let r = 0; r < R; r++) {
    const row = rows[r];
    row.f = row.lanes.map((li) => lanes[li].w * x[r] * y[lanes[li].col] * z[li]);
    const sum = row.f.reduce((a, b) => a + b, 0);
    if (sum > row.cap) for (let k = 0; k < row.f.length; k++) row.f[k] *= row.cap / sum;
  }
  nodeScale();
  colSum.fill(0); laneSum.fill(0);
  for (const row of rows) row.lanes.forEach((li, k) => { colSum[lanes[li].col] += row.f[k]; });
  for (const row of rows) row.lanes.forEach((li, k) => { if (colSum[lanes[li].col] > cols[lanes[li].col].cap) row.f[k] *= cols[lanes[li].col].cap / colSum[lanes[li].col]; laneSum[li] += row.f[k]; });
  for (const row of rows) row.lanes.forEach((li, k) => { if (laneSum[li] > lanes[li].cap) row.f[k] *= lanes[li].cap / laneSum[li]; });
  s.augments = repair(s);
  s.served = rows.reduce((a, r) => a + r.f.reduce((b, q) => b + q, 0), 0);
}

function repair(s: Solve): number {
  const { rows, cols, lanes, nodeCap } = s;
  const scale = Math.max(1, rows.reduce((a, r) => a + r.cap, 0), cols.reduce((a, c) => a + c.cap, 0));
  const eps = 1e-12 * scale;
  const onLane: [number, number][][] = lanes.map(() => []);
  rows.forEach((r, ri) => r.lanes.forEach((li, k) => onLane[li].push([ri, k])));
  const into: number[][] = cols.map(() => []);
  lanes.forEach((l, li) => into[l.col].push(li));
  const laneFlow = lanes.map((_, li) => onLane[li].reduce((a, [ri, k]) => a + rows[ri].f[k], 0));
  const colIn = cols.map((_, j) => into[j].reduce((a, li) => a + laneFlow[li], 0));
  const rowOut = rows.map((r) => r.f.reduce((a, b) => a + b, 0));
  const nodeOut = new Map<string, number>();
  rows.forEach((r, ri) => { if (nodeCap.has(r.node)) nodeOut.set(r.node, (nodeOut.get(r.node) ?? 0) + rowOut[ri]); });
  const srcRoom = (ri: number) => Math.min(rows[ri].cap - rowOut[ri], nodeCap.has(rows[ri].node) ? nodeCap.get(rows[ri].node)! - nodeOut.get(rows[ri].node)! : Infinity);
  let augments = 0;
  for (;;) {
    const seenR = new Uint8Array(rows.length), seenL = new Uint8Array(lanes.length), seenC = new Uint8Array(cols.length);
    type Step = { ri: number; k: number; dir: 1 | -1 };
    const path: Step[] = [];
    let sinkCol = -1;
    const fromRow = (ri: number): boolean => {
      seenR[ri] = 1;
      const r = rows[ri];
      for (let k = 0; k < r.lanes.length; k++) {
        const li = r.lanes[k];
        if (seenL[li]) continue;
        path.push({ ri, k, dir: 1 });
        if (fromLane(li)) return true;
        path.pop();
      }
      return false;
    };
    const fromLane = (li: number): boolean => {
      seenL[li] = 1;
      const j = lanes[li].col;
      if (!seenC[j] && lanes[li].cap - laneFlow[li] > eps && fromCol(j)) return true;
      for (const [ri, k] of onLane[li]) {
        if (seenR[ri] || rows[ri].f[k] <= eps) continue;
        path.push({ ri, k, dir: -1 });
        if (fromRow(ri)) return true;
        path.pop();
      }
      return false;
    };
    const fromCol = (j: number): boolean => {
      seenC[j] = 1;
      if (cols[j].cap - colIn[j] > eps) { sinkCol = j; return true; }
      for (const li of into[j]) {
        if (seenL[li] || laneFlow[li] <= eps) continue;
        if (fromLaneBack(li)) return true;
      }
      return false;
    };
    const fromLaneBack = (li: number): boolean => {
      seenL[li] = 1;
      for (const [ri, k] of onLane[li]) {
        if (seenR[ri] || rows[ri].f[k] <= eps) continue;
        path.push({ ri, k, dir: -1 });
        if (fromRow(ri)) return true;
        path.pop();
      }
      return false;
    };
    let found = false;
    for (let ri = 0; ri < rows.length && !found; ri++) if (!seenR[ri] && srcRoom(ri) > eps) found = fromRow(ri);
    if (!found) return augments;
    const r0 = path[0].ri;
    let b = srcRoom(r0);
    for (let i = 0; i < path.length; i++) {
      const { ri, k, dir } = path[i], li = rows[ri].lanes[k];
      if (dir === -1) { b = Math.min(b, rows[ri].f[k]); continue; }
      const next = path[i + 1];
      if (!next || rows[next.ri].lanes[next.k] !== li) b = Math.min(b, lanes[li].cap - laneFlow[li]);
    }
    b = Math.min(b, cols[sinkCol].cap - colIn[sinkCol]);
    if (!(b > eps)) return augments;
    rowOut[r0] += b;
    if (nodeCap.has(rows[r0].node)) nodeOut.set(rows[r0].node, nodeOut.get(rows[r0].node)! + b);
    for (let i = 0; i < path.length; i++) {
      const { ri, k, dir } = path[i], li = rows[ri].lanes[k];
      rows[ri].f[k] += dir * b;
      const next = path[i + 1], prev = path[i - 1];
      if (dir === 1 && !(next && rows[next.ri].lanes[next.k] === li)) { laneFlow[li] += b; colIn[lanes[li].col] += b; }
      if (dir === -1 && !(prev && rows[prev.ri].lanes[prev.k] === li)) { laneFlow[li] -= b; colIn[lanes[li].col] -= b; }
    }
    augments++;
  }
}
