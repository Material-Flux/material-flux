import { Rng } from './rng';
import { log, log2, pow } from './fdlibm';
import { checkT0Ladder, FOUNDER_COST_SPREAD, t0Basis, type T0Basis } from './t0';
import { Core, GOODS, type CoreView, type Good, type Solve } from './core';
import type {
  Commodity, ContractCommodity, Firm, FirmClass, FirmDef, Genome, Inventory, NodeDef, PlantTerms, Policy, RegionDef,
  RouteDef, ScheduledMeasure, SimAction, SimEvent, TickMetrics, WorldBible,
} from './types';

export interface SimOptions {
  adapt: boolean;
  frozenDrivers?: boolean;
  pricePath?: Record<string, number[]>;
}

const LEARN_PERIOD = 26;
const ENTRY_PERIOD = 13;
const LTM = 52;
const CRIT_MAX = 0.999;
function normQuantile(p: number): number {
  const t = Math.sqrt(-2 * log(p < 0.5 ? p : 1 - p));
  const z = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t ** 3);
  return p < 0.5 ? -z : z;
}
const COVENANT_TEST = 13;
const TREND_WINDOW = 13;
const HORIZON_MAX = 60;
const pushLtm = (xs: number[], x: number) => { xs.push(x); if (xs.length > LTM) xs.shift(); };
const pushWindow = (xs: number[], x: number) => { xs.push(x); if (xs.length > TREND_WINDOW) xs.shift(); };
function optionBand(sigma: number, rho: number, care: number, mothball: number, restart: number): { l: number; h: number } {
  const a = (sigma * sigma) / 2, d = Math.sqrt(a * a + 4 * a * rho);
  const b1 = (a + d) / (2 * a), b2 = (a - d) / (2 * a);
  const res = (l: number, h: number): [number, number] => {
    const det = -b1 * b2 * (pow(l, b1) * pow(h, b2) - pow(l, b2) * pow(h, b1));
    const A = ((-b2 * pow(h, b2) * l) / rho + (b2 * pow(l, b2) * h) / rho) / det;
    const B = ((b1 * pow(l, b1) * h) / rho - (b1 * pow(h, b1) * l) / rho) / det;
    return [B * pow(l, b2) + (l - 1) / rho - A * pow(l, b1) + care / rho + mothball, A * pow(h, b1) - care / rho - B * pow(h, b2) - (h - 1) / rho + restart];
  };
  let l = 0.8, h = 1.2;
  for (let i = 0; i < 50; i++) {
    const [f1, f2] = res(l, h), e = 1e-7;
    const [a1, a2] = res(l + e, h), [c1, c2] = res(l, h + e);
    const j11 = (a1 - f1) / e, j21 = (a2 - f2) / e, j12 = (c1 - f1) / e, j22 = (c2 - f2) / e;
    const det = j11 * j22 - j12 * j21;
    const dl = (f1 * j22 - f2 * j12) / det, dh = (j11 * f2 - j21 * f1) / det;
    l -= dl; h -= dh;
    if (Math.abs(dl) + Math.abs(dh) < 1e-12) break;
  }
  if (!(l > 0 && l < 1 && h > 1)) throw new Error(`world bible: the idling band did not solve (l ${l}, h ${h})`);
  return { l, h };
}
const backedAt = (i: number, count: number, backed: number): boolean => {
  for (let j = 0; j < backed; j++) if (Math.round(((j + 0.5) * count) / backed - 0.5) === i) return true;
  return false;
};
type PlantClass = Exclude<FirmClass, 'trader'>;

interface Cohort { amount: number; dieAt: number }

interface RegionState {
  def: RegionDef;
  country: string;
  fleetTarget: number;
  d0: number;
  p0: number;
  pSlow: number;
  refSlow: number;
  innovation: number;
  channel: { amount: number; life: number; lot?: QuotaLot }[];
  channelQ: number;
  deployedLast: number;
  lead: number;
  inUse: number;
  cohorts: Cohort[];
  scrapInv: number;
  scrapPrice: number;
  scrapIn: number;
  scrapInLog: number[];
  landfill: number;
  servedLast: number;
  wantedLast: number;
  bidLast: number;
  backlog: number;
  backlogPrice: number;
  priceRef: number;
  collectShareLast: number;
  collectPriceDrivenLast: number;
  collectedLast: number;
  salesNow: Map<Firm, number>;
  eprOwed: number;
  eprPaid: number;
}

interface Shipment {
  c: Commodity;
  qty: number;
  origin: string;
  from: string;
  firm: Firm | null;
  region: RegionState | null;
  life: number;
  unit: number;
  arriveAt: number;
  transit: number;
  cost: number;
  corridors: string[];
  toll?: { plant: Firm; owner: Firm; fee: number; basis: number; tariff: number };
  lot?: QuotaLot;
}

interface Offtake { start: number; q: number; vol: number; due: number; got: number; dueY: number; gotY: number }

interface QuotaLot { region: RegionState; origin: string; q: number; price: number; ship: Shipment | null; cohort: Cohort | null }

interface TollLot { owner: Firm; qty: number; origin: string; fee: number; basis: number; tariff: number }

interface Path { cost: number; transit: number; corridors: string[] }

interface Trade {
  commodity: Commodity;
  qty: number;
  price: number;
  from: string;
  to: string;
  sellerClass: FirmClass | 'region';
  offtake?: boolean;
  contract?: boolean;
}

const INPUT_OF: Record<FirmClass, Commodity | null> = {
  mine: null, refiner: 'ORE', cellmaker: 'REFINED', recycler: 'SCRAP', trader: null,
};
export const OUTPUT_OF: Record<FirmClass, Commodity | null> = {
  mine: 'ORE', refiner: 'REFINED', cellmaker: 'PRODUCT', recycler: 'REFINED', trader: null,
};

const MARKET_CAPPED: ReadonlySet<FirmClass> = new Set(['refiner', 'cellmaker']);

const TOLLERS: ReadonlySet<FirmClass> = new Set(['recycler']);

const TRADED: Commodity[] = ['ORE', 'REFINED'];
const routeKeys = new Map<string, Map<string, string>>();
const routeKey = (from: string, to: string) => {
  let m = routeKeys.get(from);
  if (!m) routeKeys.set(from, (m = new Map()));
  let k = m.get(to);
  if (k === undefined) m.set(to, (k = `${from}->${to}`));
  return k;
};
const firmKeys: Map<Commodity, string>[] = [];
const firmKey = (id: number, c: Commodity) => {
  const m = firmKeys[id] ?? (firmKeys[id] = new Map());
  let k = m.get(c);
  if (k === undefined) m.set(c, (k = `${id}:${c}`));
  return k;
};
const since = (log: readonly { tick: number }[], t: number) => {
  let i = log.length;
  while (i > 0 && log[i - 1].tick >= t) i--;
  return i;
};

type ClassIndex = { n: number; out: Map<Commodity, Firm[]>; inp: Map<Commodity, Firm[]>; inpAt: Map<string, Firm[]> };

export class Sim {
  readonly bible: WorldBible;
  readonly opts: SimOptions;
  tick = 0;
  readonly band: Record<PlantClass, { l: number; h: number; l0: number }>;
  firms: Firm[] = [];
  regions: RegionState[] = [];
  policy: Policy = {
    tariffs: {}, closedCorridors: new Set(), exportBans: new Map(),
    subsidies: {}, recycledQuota: {}, collectionSupport: {}, collectionMandate: {},
  };
  events: SimEvent[] = [];
  metrics: TickMetrics[] = [];
  narrations: { tick: number; text: string }[] = [];
  actionLog: SimAction[] = [];
  private replaying = false;
  private scheduleState = new Map<string, { status: 'pending' | 'applied' | 'ended' | 'cancelled'; at?: number }>();

  private outages = new Map<string, { factor: number; until: number; label: string }>();
  private unlocked = new Set<string>();
  private yields: { refine: number; make: number; recycle: number };
  private cumOutput: Record<FirmClass, number> = { mine: 0, refiner: 0, cellmaker: 0, recycler: 0, trader: 0 };

  private rng: Rng;
  private nextFirmId = 1;
  private nodeCountry = new Map<string, string>();
  private banExempt = new Map<string, NonNullable<NodeDef['exportBanExempt']>>();
  private exemptUsed = new Map<string, number>();
  private routes = new Map<string, RouteDef>();
  private detourOf = new Map<RouteDef, RouteDef>();
  private routeAt = new Map<string, Map<string, RouteDef>>();
  private tickOfDate = new Map<string, number>();
  private lanesFrom = new Map<string, RouteDef[]>();
  private lanesTo = new Map<string, RouteDef[]>();
  private shipments: Shipment[] = [];
  private moving = new Map<Firm | RegionState, Partial<Record<Commodity, number>>>();
  private closedAt = new Map<string, number>();
  private closureHistory: number[];
  private pathCache = new Map<string, Path | null>();
  private reroutedTick = 0;
  private laneGoods = new Map<RouteDef, Set<Commodity>>();
  private purchases = new Map<Firm, { tick: number; q: number; qk: number }[]>();
  private leadTime = new Map<Firm, number>();
  private saleLog = new Map<Firm, { tick: number; c: Commodity; q: number; v: number; to: Record<string, number> }[]>();
  private soldNow = new Map<string, { q: number; v: number; to: Record<string, number> }>();
  private routeCapLeft = new Map<string, number>();
  private nodeCap0 = new Map<string, number>(); private nodeCapNow = new Map<string, number>(); private nodeCapTick = -1; private useRatioNow = new Map<string, number>();
  private priceHist: Record<Commodity, number[]> = { ORE: [], REFINED: [], PRODUCT: [], SCRAP: [] };
  lenderDeck: Record<'ORE' | 'REFINED' | 'PRODUCT', number>;
  private deckMoved: Record<'ORE' | 'REFINED', 'up' | 'down' | null> = { ORE: null, REFINED: null };
  deckClampHits = 0;
  mineDecided = 0;
  private brownRoom = new Map<string, number>();
  private brownBeyond = new Map<string, number>();
  ownerPaidIn = 0;
  private ownerPaid = new Map<number, number>();
  private namedTaken = new Map<string, number>();
  private groupSpent: { t: number; g: string; x: number }[] = [];
  private cumExtracted = 0;
  private cumConversionLoss = 0;
  private cumDissipated = 0;
  readonly core!: Core;
  lastSolves: Solve[] = [];
  t0Pass: ReturnType<Core['init']> | null = null;
  private holdRoom = new Map<Firm, number>();
  private holdBroke = new Map<Firm, boolean>();
  private tickPrices = new Map<string, number>();
  private quotaYtd = new Map<Firm, { rec: number; all: number }>();
  private quotaLastShare = new Map<Firm, number>();
  private quotaPlacedMax = new Map<Firm, number>();
  private quotaLots = new Map<Firm, QuotaLot[]>();
  private recOwnRate = new Map<Firm, number>();
  private quotaPrep = new Map<Firm, { rec: number; all: number }>();
  readonly quotaAudit = new Map<number, Map<number, { rec: number; all: number; allowed: number; below: number; placed: number; placedQ: number; kept: number; fines: number; closing: number | null; qMax: number; withdrawn: number; fromStock: number; inFleet: number; retired: number; gone: boolean; fcLast: number | null; broke: boolean; excess: number; deliberate: boolean; chose: boolean }>>();
  readonly seed: number;
  private recIntake = new Map<Firm, { all: number; rec: number; slow: number }>();
  private wkIntake = new Map<Firm, { cur: number; prev: number; v: number; n: number }>();
  private recCovered = new Map<Firm, number>();
  private quotaFined = new Map<Firm, number>();
  private offtakes = new Map<Firm, Offtake>();
  private rec = { sigma: 0, cov: Infinity, D: 0, S: 0 };
  private recSales = new Map<Firm, { q: number; v: number }>();
  private art8 = new Map<string, number>();
  private accessValue = new Map<Firm, number>();
  private creditShort = new Map<Firm, number>();
  private paidNow: Record<ContractCommodity, { q: number; v: number }> = { ORE: { q: 0, v: 0 }, REFINED: { q: 0, v: 0 } };
  private signed = 0;
  get offtakesSigned(): number { return this.signed; }
  private classIdx: ClassIndex = { n: -1, out: new Map(), inp: new Map(), inpAt: new Map() };
  private edgeEma = new Map<string, number>();
  private scrapRegionOf = new Map<number, RegionState>();
  private tollFee = new Map<Firm, { fee: number; first: boolean }>();
  private tollStore = new Map<Firm, TollLot[]>();
  private tollShare = new Map<number, number>();
  private tolledTick = 0;
  private tolledTickEU = 0;
  private ownUse = new Map<Firm, number>();
  private templateScrap = new Map<object, RegionState>();
  private templates = new Map<string, FirmDef>();
  private cellCap0 = 0;
  private salarCap0 = new Map<string, number>();
  private t0: T0Basis;
  private classUtilTick = -1;
  private classUtilCache = new Map<FirmClass, number>();

  constructor(bible: WorldBible, seed: number, opts: Partial<SimOptions> = {}) {
    this.seed = seed;
    this.bible = bible;
    this.opts = { adapt: true, ...opts };
    this.rng = new Rng(seed);
    this.yields = { ...bible.yields };
    const id = bible.idling, rho = bible.finance.hurdleRate;
    const band = (c: PlantClass) => ({ ...optionBand(id.sigma, rho, id.care, id.mothball, id.restart[c]), l0: 1 - id.care - rho * id.mothball });
    this.band = { mine: band('mine'), refiner: band('refiner'), cellmaker: band('cellmaker'), recycler: band('recycler') };
    const d = bible.finance.lenderDeck;
    this.lenderDeck = { ...d, REFINED: d.ORE / this.yields.refine + bible.finance.conversionSpread.refiner };
    this.closureHistory = Object.values(bible.closureHistory).map((h) => h.ticks);

    for (const n of bible.nodes) {
      this.nodeCountry.set(n.id, n.country);
      if (n.exportBanExempt) this.banExempt.set(n.id, n.exportBanExempt);
    }
    for (const r of bible.routes) {
      const k = routeKey(r.from, r.to);
      if (!this.routes.has(k)) this.routes.set(k, r);
    }
    for (const r of this.routes.values()) if (r.detour) this.detourOf.set(r, { ...r, ...r.detour, detour: undefined });
    this.activateLanes();
    const sells = new Map<string, Set<Commodity>>(), buys = new Map<string, Set<Commodity>>();
    const add = (m: Map<string, Set<Commodity>>, node: string, cs: Commodity[]) => {
      if (!m.has(node)) m.set(node, new Set());
      for (const c of cs) m.get(node)!.add(c);
    };
    for (const t of [...bible.firms, ...bible.dormantFirms]) {
      add(sells, t.node, t.class === 'trader' ? TRADED : [OUTPUT_OF[t.class]!]);
      if (t.class === 'cellmaker' && t.scrapTo !== undefined) add(sells, t.node, ['SCRAP']);
      add(buys, t.node, t.class === 'trader' ? TRADED : INPUT_OF[t.class] && !t.feed ? [INPUT_OF[t.class]!] : []);
    }
    for (const rd of bible.regions) { add(sells, rd.id, ['SCRAP']); add(buys, rd.id, ['PRODUCT']); }
    for (const r of this.routes.values()) {
      const goods = new Set([...(sells.get(r.from) ?? [])].filter((c) => buys.get(r.to)?.has(c)));
      this.laneGoods.set(r, goods);
      const d = this.detourOf.get(r);
      if (d) this.laneGoods.set(d, goods);
    }

    for (const rd of bible.regions) {
      const startInUse = rd.fleetTarget * rd.initPenetration;
      const cohorts = this.warmStartCohorts(rd, startInUse);
      this.regions.push({
        def: rd, country: this.nodeCountry.get(rd.id)!, cohorts,
        fleetTarget: rd.fleetTarget, d0: 0, p0: 0, pSlow: 0, refSlow: 1, innovation: 0, channel: [], channelQ: 0, deployedLast: 0, lead: 0, inUse: startInUse,
        scrapInv: rd.initScrap, scrapPrice: this.startPriceOf(this.nodeCountry.get(rd.id)!, 'SCRAP'), scrapIn: 0, scrapInLog: [], landfill: 0,
        servedLast: 0, wantedLast: 0, bidLast: 0, backlog: 0, backlogPrice: 0, priceRef: 0, collectShareLast: 0, collectPriceDrivenLast: 0, collectedLast: 0,
        salesNow: new Map(), eprOwed: 0, eprPaid: 0,
      });
      this.cumExtracted += startInUse + rd.initScrap;
    }
    for (const t of [...bible.firms, ...bible.dormantFirms]) {
      const k = `${t.class}|${t.node}`, runs = (x: FirmDef) => !x.startsIdle && !x.initialOutage;
      if (!this.templates.has(k)) {
        const ts = [...bible.firms, ...bible.dormantFirms].filter((x) => `${x.class}|${x.node}` === k && runs(x));
        if (ts.length > 1) {
          const n = ts.reduce((a, x) => a + x.count, 0), cap = ts.reduce((a, x) => a + x.capacity * x.count, 0);
          this.templates.set(k, { ...ts[0], capacity: cap / n, count: n, unitCost: ts.reduce((a, x) => a + x.unitCost * x.capacity * x.count, 0) / cap, backed: ts.reduce((a, x) => a + (x.backed ?? 0), 0),  });
        } else this.templates.set(k, t);
      }
      if (t.class !== 'cellmaker' || t.scrapTo === undefined) continue;
      const rs = this.regions.find((r) => r.def.id === t.scrapTo);
      if (!rs) throw new Error(`world bible: scrapTo '${t.scrapTo}' of cellmaker at ${t.node} is not a region`);
      this.templateScrap.set(t, rs);
    }
    const table = (this.t0 = t0Basis(bible));
    checkT0Ladder(bible, table);
    const runs = (t: FirmDef) => !t.startsIdle && !t.initialOutage && table.cap.has(`${t.class}|${t.node}`);
    const segWeight = new Map<string, number>();
    for (const t of bible.firms) if (runs(t)) segWeight.set(`${t.class}|${t.node}`, (segWeight.get(`${t.class}|${t.node}`) ?? 0) + t.capacity * t.count);
    for (const t of bible.firms) {
      const k = `${t.class}|${t.node}`;
      const total = runs(t) ? (table.cap.get(k)! * t.capacity * t.count) / segWeight.get(k)! : t.capacity * t.count;
      const w: number[] = [];
      for (let i = 0; i < t.count; i++) w.push(0.4 + 1.8 * pow(this.rng.next(), 2));
      const wSum = w.reduce((a, b) => a + b, 0);
      for (let i = 0; i < t.count; i++) {
        const f = this.spawnFirm(t.class, t.node, (total * w[i]) / wSum, t.unitCost, true, undefined, this.templateScrap.get(t), 0, [i, t.count], t.feed);
        f.idle = !!t.startsIdle || !!t.initialOutage;
        f.backed = backedAt(i, t.count, t.backed ?? 0);
        f.owners = t.owners?.[i] ?? [];
        if (t.initialOutage) {
          f.outage = { ...t.initialOutage };
          this.log('idle', `${f.class} #${f.id} at ${f.node} starts shut: ${f.outage.reason}`);
        }
      }
    }
    for (const f of this.firms) if (f.class === 'cellmaker')     this.cellCap0 += f.capacity;
    for (const f of this.firms) if (f.class !== 'trader' && f.node) this.nodeCap0.set(f.node, (this.nodeCap0.get(f.node) ?? 0) + f.capacity);
    for (const f of this.firms) if (f.feed) this.salarCap0.set(f.feed.node, (this.salarCap0.get(f.feed.node) ?? 0) + f.capacity);
    this.runPolicyClock();
    this.warmStart();
    for (const [node, ps] of Object.entries(this.opts.frozenDrivers ? {} : bible.investment.underConstruction)) {
      for (const p of Object.values(ps)) {
        const cls = p.class ?? 'mine';
        let f = this.firms.filter((x) => x.class === cls && x.node === node && !x.building).reduce<Firm | null>((a, x) => (!a || x.capacity > a.capacity ? x : a), null);
        if (!f) {
          const t = this.templates.get(`${cls}|${node}`) ?? bible.dormantFirms.find((d) => d.class === cls && d.node === node);
          if (!t) throw new Error(`world bible: investment.underConstruction at ${node} has no ${cls} template`);
          f = this.spawnFirm(cls, node, p.capacity, t.unitCost, true, undefined, this.templateScrap.get(t), 0, undefined, t.feed);
          f.capacity = 0;
          f.backed = 2 * (t.backed ?? 0) > t.count;
          f.owners = t.owners?.[0] ?? [];
        }
        if (p.weeks <= 1) { f.capacity += p.capacity; f.capitalBase += p.capacity; continue; }
        f.building = { permitLeft: 0, ticksLeft: p.weeks - 1, cap: p.capacity, base: p.capacity, loan: 0, grant: 0, capex: p.capex ?? this.capexOfFirm(f) };
      }
    }
    this.mineDecided = this.committedMine();
    for (const cls of Object.keys(bible.capex) as PlantClass[]) {
      const res = bible.capex[cls].brownfieldResource ?? {};
      for (const [node, plan] of Object.entries(bible.capex[cls].brownfieldPlan ?? {})) {
        let used = 0;
        for (const f of this.firms) if (f.class === cls && f.node === node) used += f.capacity + (f.building?.cap ?? 0);
        this.brownRoom.set(`${cls}|${node}`, Math.max(0, plan - used));
        this.brownBeyond.set(`${cls}|${node}`, Math.max(0, Math.max(plan, res[node] ?? 0) - Math.max(plan, used)));
      }
    }
  }

  private committedMine(): number {
    const beyond = this.bible.investment.newMine.beyond;
    let q = 0;
    for (const [node, ps] of Object.entries(this.bible.investment.underConstruction)) {
      for (const p of Object.values(ps)) {
        const mineLike = (p.class ?? 'mine') === 'mine' || (p.class === 'refiner' && !!this.templates.get(`refiner|${node}`)?.feed);
        if (mineLike && !((p.capex ?? 0) >= beyond)) q += p.capacity;
      }
    }
    for (const ps of Object.values(this.bible.investment.namedMines)) for (const p of Object.values(ps)) q += p.capacity;
    return q;
  }

  private startPriceOf(country: string, c: Commodity): number {
    return this.bible.startPrice[country]?.[c] ?? this.bible.initPrice[c];
  }

  private warmStart() {
    const t0 = this.t0, T = this.bible.t0Table;
    const segCap = new Map<string, number>();
    for (const f of this.firms) if (!f.idle && f.class !== 'trader') segCap.set(`${f.class}|${f.node}`, (segCap.get(`${f.class}|${f.node}`) ?? 0) + f.capacity);
    const share = (f: Firm) => (f.idle || f.class === 'trader' ? 0 : f.capacity / segCap.get(`${f.class}|${f.node}`)!);
    const tolledOf = (f: Firm) => (f.class === 'recycler' ? (t0.tolled.get(`recycler|${f.node}`) ?? 0) * share(f) : 0);
    const flowOf = (f: Firm) => (t0.out.get(`${f.class}|${f.node}`) ?? 0) * share(f) - tolledOf(f);
    const from = new Map<string, [string, number][]>();
    for (const [k, q] of t0.lanes) {
      const [c, lane] = k.split(':') as [Commodity, string];
      const [a, b] = lane.split('>');
      from.set(`${a}:${c}`, [...(from.get(`${a}:${c}`) ?? []), [b, q]]);
    }
    for (const f of this.firms) {
      const out = OUTPUT_OF[f.class];
      if (!out) continue;
      const q = flowOf(f);
      f.soldHist = Array.from({ length: LTM }, () => ({ q: q + tolledOf(f), cap: f.capacity * this.outPerCap(f.class) }));
      if (f.idle) continue;
      f.madeHist = Array(TREND_WINDOW).fill(q);
      const lanes = from.get(`${f.node}:${out}`) ?? [];
      const sent = lanes.reduce((a, [, x]) => a + x, 0);
      if (q < 1e-9 || sent < 1e-9) continue;
      const to: Record<string, number> = {};
      for (const [b, x] of lanes) to[b] = (q * x) / sent;
      const v = q * this.startPriceOf(f.country, out);
      this.saleLog.set(f, Array.from({ length: HORIZON_MAX }, (_, i) => ({ tick: i + 1 - HORIZON_MAX, c: out, q, v, to: { ...to } })));
      const band = T.cover[T.shelfCover[f.class as PlantClass]];
      const shelf = q * ((band.low + band.high) / 2 + 1);
      this.invAdd(f.inv, out, f.country, shelf);
      this.cumExtracted += shelf;
    }
    const intakeOf = (f: Firm) => (this.inputOf(f) ? flowOf(f) / this.yieldOf(f.class) : 0);
    const boughtOf = (f: Firm) => intakeOf(f) - (f.class === 'cellmaker' ? (t0.tolled.get(`cellmaker|${f.node}`) ?? 0) * share(f) : 0);
    for (const [k, q] of t0.lanes) {
      const [c, lane] = k.split(':') as [Commodity, string];
      const [a, b] = lane.split('>');
      const r = this.route(a, b)!;
      if (r.transit <= 0) continue;
      const region = this.regionAt(b) ?? null;
      const buyers = region ? [] : this.firms.filter((f) => f.node === b && this.inputOf(f) === c && boughtOf(f) > 1e-9);
      const intake = buyers.reduce((x, f) => x + boughtOf(f), 0);
      const share = region ? 1 : intake / (intake + (t0.other.get(`${buyers[0].class}|${b}`) ?? 0));
      const owners = region ? [{ firm: null, share: 1 }] : buyers.map((f) => ({ firm: f, share: (share * boughtOf(f)) / intake }));
      const origin = this.nodeCountry.get(a)!;
      const unit = this.startPriceOf(origin, c) + r.cost;
      for (let j = 1; j <= r.transit; j++) {
        for (const o of owners) {
          this.shipments.push({
            c, qty: q * o.share, origin, from: a, firm: o.firm, region,
            life: region ? region.def.lifeMean : 0, unit,
            arriveAt: j, transit: r.transit, cost: r.cost, corridors: r.corridors,
          });
          this.cumExtracted += q * o.share;
        }
      }
    }
    this.tallyMoving();
    for (const f of this.firms) {
      const inC = this.inputOf(f);
      const u = intakeOf(f);
      if (!inC || u < 1e-9) continue;
      this.leadTime.set(f, this.movingOf(f, inC) / u);
      const q = u * f.genome.targetCover;
      this.invAdd(f.inv, inC, f.country, q);
      this.cumExtracted += q;
    }
    const cnOf = (node: string) => this.nodeCountry.get(node) === 'CN';
    const flow0 = { CN: 0, other: 0 }, limit = { CN: 0, other: 0 };
    for (const [k, q] of t0.lanes) if (k.startsWith('REFINED:')) flow0[cnOf(k.split('>')[1]) ? 'CN' : 'other'] += q;
    for (const f of this.firms) if (f.class === 'trader') limit[cnOf(f.node) ? 'CN' : 'other'] += f.capacity;
    for (const f of this.firms) {
      if (f.class !== 'trader') continue;
      const m = cnOf(f.node) ? 'CN' : 'other', q = Math.min(f.capacity, (this.bible.marketCore.trader.floorCover * flow0[m] * f.capacity) / limit[m]);
      this.invAdd(f.inv, 'REFINED', f.country, q);
      this.cumExtracted += q;
    }
    const { cover: cn, frontLoad } = T.channel;
    for (const rs of this.regions) {
      rs.d0 = t0.demand.get(rs.def.id) ?? 0;
      rs.lead = rs.d0 > 0 ? this.movingOf(rs, 'PRODUCT') / rs.d0 : 0;
      const q = (cn + (this.opts.frozenDrivers ? 0 : frontLoad * 52)) * rs.d0;
      if (q > 0) rs.channel.push({ amount: q, life: rs.def.lifeMean });
      rs.channelQ = q;
      this.cumExtracted += q;
    }
    const yr = this.yieldOf('recycler'), ym = this.yieldOf('cellmaker');
    for (const f of this.firms) {
      if (f.class !== 'cellmaker' || f.idle) continue;
      const k = `cellmaker|${f.node}`, back = t0.tolled.get(k) ?? 0, scrap = ((t0.out.get(k) ?? 0) / ym) * (1 - ym) * yr;
      this.tollShare.set(f.id, back > 0 && scrap > 0 ? Math.min(1, back / scrap) : 0);
    }
    (this as { core: Core }).core = new Core(this.view());
    this.t0Pass = this.core.init();
    for (const f of this.firms) if (f.class === 'recycler' && !f.idle) f.madeHist = Array(TREND_WINDOW).fill(flowOf(f) + tolledOf(f));
    this.notePrices();
    for (const c of GOODS) this.priceHist[c] = [this.tickPrice(c)];
    for (const f of this.firms) { f.cash = this.startCash(f, true); f.periodProfit = 0; f.periodCharge = 0; }
    this.postPrices(this.firms);
    for (const f of this.firms) {
      const sh = this.tollShare.get(f.id) ?? 0;
      if (!(sh > 0)) continue;
      const qf = (flowOf(f) / ym) * (1 - ym) * sh;
      const at = [...this.tollFee.keys()].filter((r) => this.route(f.node, r.node) && this.route(r.node, f.node));
      const capSum = at.reduce((a, r) => a + r.capacity, 0);
      for (const r of at) {
        const qty = (qf * r.capacity) / capSum;
        const lots = this.tollStore.get(r) ?? [];
        lots.push({ owner: f, qty, origin: f.country, fee: this.tollFee.get(r)!.fee, basis: this.route(f.node, r.node)!.cost, tariff: 0 });
        this.tollStore.set(r, lots);
        this.cumExtracted += qty;
      }
    }
    for (const rs of this.regions) {
      rs.p0 = rs.pSlow = rs.priceRef = rs.backlogPrice = this.core.P(rs.def.id);
      const target = rs.fleetTarget * this.growthOf(rs, 1);
      const gap = target - rs.inUse - this.movingOf(rs, 'PRODUCT') - rs.channelQ;
      rs.innovation = rs.d0 / (gap * this.priceFactor(rs, rs.p0)) - rs.def.imitation * (rs.inUse / target);
      if (!(rs.innovation >= 0)) throw new Error(`warm start: ${rs.def.id} cannot reach its t0 demand ${rs.d0.toFixed(0)} t/wk on its fleet gap (innovation ${rs.innovation})`);
    }
  }

  growthOf(rs: RegionState, tick: number): number {
    const year = this.yearAt(tick);
    let g = rs.def.economyGrowth[0][1];
    for (const [from, w] of rs.def.economyGrowth) if (from <= year) g = w;
    return g;
  }

  private demandCurve(rs: RegionState, target: number, ordered = 0): (delivered: number) => number {
    const d = rs.def;
    const gap = Math.max(0, target - rs.inUse - this.movingOf(rs, 'PRODUCT') - rs.channelQ - ordered);
    const penetration = rs.inUse / target;
    const base = gap * (rs.innovation + d.imitation * penetration);
    return (delivered: number) => base * this.priceFactor(rs, delivered);
  }

  private priceFactor(rs: RegionState, delivered: number): number {
    const plan = rs.pSlow;
    return pow(Math.max(0.2, plan / (rs.def.refPrice * rs.refSlow)), -rs.def.elasticity) * pow(delivered / plan, -this.bible.marketCore.demandSR);
  }

  private channelOrder(rs: RegionState, use: number): number {
    const { cover, adjust } = this.bible.t0Table.channel;
    return ((cover + rs.lead) * use - rs.channelQ - this.movingOf(rs, 'PRODUCT')) / adjust;
  }

  private deploy(rs: RegionState, use: number) {
    let left = Math.min(use, rs.channelQ);
    rs.deployedLast = left;
    while (left > 1e-12 && rs.channel.length) {
      const lot = rs.channel[0];
      const q = Math.min(left, lot.amount);
      const dieAt = this.tick + lot.life;
      let cohort = rs.cohorts[rs.cohorts.length - 1];
      if (cohort && cohort.dieAt === dieAt) cohort.amount += q;
      else rs.cohorts.push((cohort = { amount: q, dieAt }));
      if (lot.lot) lot.lot.cohort = cohort;
      rs.inUse += q;
      rs.channelQ -= q;
      lot.amount -= q;
      left -= q;
      if (lot.amount <= 1e-12) rs.channel.shift();
    }
  }

  private fundsInput(f: Firm, c: Commodity, u: number): boolean {
    const U = u * this.capOf(f);
    const want = (f.genome.targetCover + this.leadOf(f)) * U - this.invGet(f.inv, c) - this.movingOf(f, c);
    return f.cash >= Math.max(0, want) * this.askOf(f, c);
  }

  private notePurchase(f: Firm, q: number, transit: number) {
    let h = this.purchases.get(f);
    if (!h) this.purchases.set(f, (h = []));
    const last = h[h.length - 1];
    if (last && last.tick === this.tick) { last.q += q; last.qk += q * transit; }
    else h.push({ tick: this.tick, q, qk: q * transit });
  }

  private leadOf(f: Firm): number {
    const h = this.purchases.get(f);
    while (h?.length && h[0].tick <= this.tick - TREND_WINDOW) h.shift();
    if (h?.length) {
      let sq = 0, sqk = 0;
      for (const x of h) { sq += x.q; sqk += x.qk; }
      this.leadTime.set(f, sqk / sq);
    }
    return this.leadTime.get(f) ?? 0;
  }

  private warmStartCohorts(rd: RegionDef, startInUse: number): Cohort[] {
    const BANDS_PER_YEAR = 52;
    const years = Math.max(1, Math.round((rd.lifeMean + 3 * rd.lifeSd) / 52));
    const cohorts: Cohort[] = [];
    let wSum = 0;
    for (let y = 0; y < years; y++) {
      for (let k = 0; k < BANDS_PER_YEAR; k++) {
        const age = Math.round((y + (k + this.rng.next()) / BANDS_PER_YEAR) * 52);
        const life = Math.max(26, Math.round(this.rng.gauss(rd.lifeMean, rd.lifeSd)));
        const remaining = life - age;
        if (remaining < 1) continue;
        const w = pow(1 + rd.fleetGrowthHistory, -age / 52);
        cohorts.push({ amount: w, dieAt: remaining });
        wSum += w;
      }
    }
    if (wSum <= 0) return [{ amount: startInUse, dieAt: Math.max(1, rd.lifeMean) }];
    for (const c of cohorts) c.amount *= startInUse / wSum;
    return cohorts;
  }

  private recordAction(op: string, args: unknown[]) {
    if (!this.replaying) this.actionLog.push({ tick: this.tick, op, args });
  }

  static replay(bible: WorldBible, seed: number, actions: SimAction[], toTick: number, opts: Partial<SimOptions> = {}): Sim {
    const sim = new Sim(bible, seed, opts);
    sim.replaying = true;
    const sorted = [...actions].sort((a, b) => a.tick - b.tick);
    let i = 0;
    const applyAt = (tick: number) => {
      while (i < sorted.length && sorted[i].tick === tick) {
        const a = sorted[i++];
        (sim as unknown as Record<string, (...args: unknown[]) => void>)[a.op](...a.args);
        sim.actionLog.push(a);
      }
    };
    while (sim.tick < toTick) {
      applyAt(sim.tick);
      sim.step();
    }
    applyAt(sim.tick);
    sim.replaying = false;
    sim.actionLog = sorted;
    return sim;
  }

  tickOf(date: string): number {
    const had = this.tickOfDate.get(date);
    if (had !== undefined) return had;
    const [y, m, d] = date.split('-').map(Number);
    const day = (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86_400_000;
    const t = (y - this.bible.startYear) * 52 + Math.min(52, Math.floor(day / 7) + 1);
    this.tickOfDate.set(date, t);
    return t;
  }

  schedule(): { id: string; label: string; date: string; until?: string; tick: number; untilTick?: number; status: 'pending' | 'applied' | 'superseded' | 'ended' | 'cancelled'; at?: number }[] {
    return this.bible.policySchedule.map((e) => {
      const st = this.scheduleState.get(e.id) ?? { status: 'pending' as const };
      return {
        id: e.id, label: e.label, date: e.date, until: e.until,
        tick: Math.max(0, this.tickOf(e.date)), untilTick: e.until ? Math.max(0, this.tickOf(e.until)) : undefined,
        ...st, status: this.superseded(e) ? 'superseded' as const : st.status,
      };
    });
  }

  private static leverKey(op: string, args: unknown[]) { return JSON.stringify([op, ...args.slice(0, -1)]); }

  private superseded(e: ScheduledMeasure): boolean {
    const k = Sim.leverKey(e.op, e.args);
    return this.scheduleState.get(e.id)?.status === 'applied' && this.bible.policySchedule.some((x) =>
      x.date > e.date && Sim.leverKey(x.op, x.args) === k && this.scheduleState.get(x.id)?.status === 'applied');
  }

  private lawFloor<T extends number | boolean>(op: ScheduledMeasure['op'], args: unknown[], v: T): T {
    const k = Sim.leverKey(op, args);
    for (const e of this.bible.policySchedule) {
      if (Sim.leverKey(e.op, e.args) !== k || this.scheduleState.get(e.id)?.status !== 'applied') continue;
      const law = (e.op === 'setRecycledQuota' ? this.lawShare(e) : e.args.at(-1)) as T;
      v = (typeof v === 'boolean' ? v || law : Math.max(v as number, law as number)) as T;
    }
    return v;
  }

  private settle(e: ScheduledMeasure, label: string) {
    const k = Sim.leverKey(e.op, e.args);
    const mine = this.actionLog.findLast((a) => Sim.leverKey(a.op, a.args) === k);
    const set = mine ? mine.args.at(-1) : typeof e.args.at(-1) === 'boolean' ? false : 0;
    this.applyMeasure(e.op, [...e.args.slice(0, -1), set], label);
  }

  private applyMeasure(op: string, args: unknown[], label: string) {
    const was = this.replaying;
    this.replaying = true;
    try {
      (this as unknown as Record<string, (...a: unknown[]) => void>)[op](...args);
    } finally {
      this.replaying = was;
    }
    this.log('policy', `Scheduled real measure: ${label}`);
  }

  private runPolicyClock() {
    if (this.tick === this.tickOf(this.bible.policy.recycledContentReview.actBy)) this.reviewRecycledContent();
    for (const e of this.bible.policySchedule) {
      const st = this.scheduleState.get(e.id);
      if (!st && this.tickOf(e.date) <= this.tick) {
        this.scheduleState.set(e.id, { status: 'applied', at: this.tick });
        this.settle(e, e.label);
      }
      if (st?.status === 'applied' && e.until && this.tickOf(e.until) <= this.tick) {
        this.scheduleState.set(e.id, { status: 'ended', at: this.tick });
        this.settle(e, `${e.label} ends`);
      }
    }
  }

  cancelScheduled(id: string) {
    const e = this.bible.policySchedule.find((x) => x.id === id);
    const st = this.scheduleState.get(id);
    if (!e || (st && st.status !== 'applied') || this.superseded(e)) return;
    this.recordAction('cancelScheduled', [id]);
    this.scheduleState.set(id, { status: 'cancelled', at: this.tick });
    if (st) this.settle(e, `${e.label} cancelled`);
    else this.log('policy', `Scheduled real measure cancelled before it applied: ${e.label}`);
  }

  setTariff(importer: string, origin: string, rate: number) {
    this.recordAction('setTariff', [importer, origin, rate]);
    if (!this.policy.tariffs[importer]) this.policy.tariffs[importer] = {};
    this.policy.tariffs[importer][origin] = rate;
    this.log('policy', `Tariff ${importer} on ${origin}: ${Math.round(rate * 100)} %`);
  }

  private activateLanes() {
    this.routeAt.clear(); this.lanesFrom.clear(); this.lanesTo.clear();
    for (const p of this.routes.values()) {
      const d = this.detourOf.get(p);
      const r = d && !this.routeOpen(p) && this.routeOpen(d) ? d : p;
      if (!this.routeAt.has(r.from)) this.routeAt.set(r.from, new Map());
      this.routeAt.get(r.from)!.set(r.to, r);
      if (!this.lanesFrom.has(r.from)) this.lanesFrom.set(r.from, []);
      this.lanesFrom.get(r.from)!.push(r);
      if (!this.lanesTo.has(r.to)) this.lanesTo.set(r.to, []);
      this.lanesTo.get(r.to)!.push(r);
    }
  }

  setCorridorClosed(corridor: string, closed: boolean) {
    this.recordAction('setCorridorClosed', [corridor, closed]);
    if (closed) {
      if (!this.policy.closedCorridors.has(corridor)) this.closedAt.set(corridor, this.tick);
      this.policy.closedCorridors.add(corridor);
    } else {
      const at = this.closedAt.get(corridor);
      if (at !== undefined) this.closureHistory.push(this.tick - at);
      this.policy.closedCorridors.delete(corridor);
      this.closedAt.delete(corridor);
    }
    this.activateLanes();
    let cargo = 0;
    for (const s of this.shipments) if (s.corridors.includes(corridor)) cargo += s.qty;
    this.log('shock', `${corridor} ${closed ? 'CLOSED' : 'reopened'}${cargo > 0 ? ` — ${Math.round(cargo)} t Li in transit through it ${closed ? 'held' : 'released'}` : ''}`);
  }

  triggerOutage(nodeId: string, factor: number, ticks: number, label: string) {
    this.recordAction('triggerOutage', [nodeId, factor, ticks, label]);
    this.outages.set(nodeId, { factor, until: this.tick + ticks, label });
    this.log('shock', `${label}: ${nodeId} at ${Math.round(factor * 100)} % capacity for ${Math.round(ticks / 52 * 10) / 10} y`);
  }

  discoverDeposit(unlockId: string) {
    if (this.unlocked.has(unlockId)) return;
    const d = this.bible.dormantFirms.find((x) => x.unlockId === unlockId);
    if (!d) return;
    this.recordAction('discoverDeposit', [unlockId]);
    this.unlocked.add(unlockId);
    this.log('shock', `Deposit discovered: ${d.label}`);
  }

  techBreakthrough(kind: 'refine' | 'make' | 'recycle', newYield: number) {
    if (newYield <= this.yields[kind]) return;
    this.recordAction('techBreakthrough', [kind, newYield]);
    this.yields[kind] = Math.min(0.98, newYield);
    this.log('shock', `Technology breakthrough: ${kind} yield now ${Math.round(this.yields[kind] * 100)} %`);
  }

  setExportBan(country: string, commodity: Commodity | 'ALL', banned: boolean) {
    this.recordAction('setExportBan', [country, commodity, banned]);
    banned = this.lawFloor('setExportBan', [country, commodity, banned], banned);
    if (!this.policy.exportBans.has(country)) this.policy.exportBans.set(country, new Set());
    const set = this.policy.exportBans.get(country)!;
    if (banned) set.add(commodity); else set.delete(commodity);
    this.log('shock', `${country} ${banned ? 'BANS' : 'lifts ban on'} export of ${commodity}`);
  }

  setSubsidy(country: string, cls: FirmClass, perTon: number) {
    this.recordAction('setSubsidy', [country, cls, perTon]);
    if (!this.policy.subsidies[country]) this.policy.subsidies[country] = {};
    this.policy.subsidies[country][cls] = perTon;
    this.log('policy', `${country} subsidy for ${cls}s: $${perTon}/t`);
  }

  setRecycledQuota(country: string, share: number) {
    this.recordAction('setRecycledQuota', [country, share]);
    share = this.lawFloor('setRecycledQuota', [country, share], share);
    this.policy.recycledQuota[country] = share;
    this.log('policy', `${country} recycled-content quota: ${Math.round(share * 100)} %`);
  }

  setCollectionSupport(regionId: string, support: { costFactor: number; maxBonus: number } | null) {
    this.recordAction('setCollectionSupport', [regionId, support]);
    if (support) this.policy.collectionSupport[regionId] = support;
    else delete this.policy.collectionSupport[regionId];
    this.log('policy', `${regionId} deposit/EPR scheme ${support ? 'ON' : 'OFF'}`);
  }

  setCollectionMandate(regionId: string, rate: number | null) {
    if (rate !== null && !Number.isFinite(rate)) return;
    this.recordAction('setCollectionMandate', [regionId, rate]);
    if (rate === null) delete this.policy.collectionMandate[regionId];
    else this.policy.collectionMandate[regionId] = Math.min(1, Math.max(0, rate));
    this.log('policy', `${regionId} collection mandate: ${rate === null ? 'back to the law' : `${Math.round(this.policy.collectionMandate[regionId] * 100)} %`}`);
  }

  collectionMandateOf(rs: RegionState): number {
    const set = this.policy.collectionMandate[rs.def.id];
    if (set !== undefined) return set;
    const year = this.opts.frozenDrivers ? this.bible.startYear : this.bible.startYear + Math.floor(Math.max(0, this.tick - 1) / 52);
    let m = 0;
    for (const [from, rate] of rs.def.collectionMandate) if (from <= year) m = rate;
    return m;
  }

  private collectShare(rs: RegionState): { share: number; priceDriven: number } {
    const d = rs.def;
    const sup = this.policy.collectionSupport[d.id];
    const effCost = d.collectCost * (sup?.costFactor ?? 1);
    const effMax = Math.min(0.98, d.maxCollection + (sup?.maxBonus ?? 0));
    const priceDriven = Math.min(effMax,
      d.collectionRate * pow(Math.max(0, rs.scrapPrice + d.disposalCost) / effCost, d.collectElasticity));
    return { share: Math.min(effMax, Math.max(this.collectionMandateOf(rs), priceDriven)), priceDriven };
  }

  private chargeEprFee(rs: RegionState, mandated: number) {
    const fee = rs.def.eprFee;
    if (!fee) return;
    const mandate = this.collectionMandateOf(rs);
    if (mandate <= 0 && rs.eprOwed <= 0) return;
    let sold = 0;
    for (const [f, q] of rs.salesNow) if (f.alive) sold += q;
    const base = mandate <= 0 ? 0 : fee.basis === 'placed' ? sold : mandated * this.yields.recycle;
    const bill = rs.eprOwed + fee.perT * base;
    if (sold <= 1e-9) { rs.eprOwed = bill; return; }
    for (const [f, q] of rs.salesNow) {
      if (!f.alive) continue;
      const pay = bill * (q / sold);
      f.cash -= pay;
      f.periodProfit -= pay;
    }
    rs.eprPaid += bill;
    rs.eprOwed = 0;
  }

  price(c: Commodity, over = 1): number {
    const h = this.priceHist[c];
    if (over <= 1) return h[h.length - 1];
    const w = h.slice(-over);
    return w.reduce((x, y) => x + y, 0) / w.length;
  }

  outageRemaining(nodeId: string): number {
    const o = this.outages.get(nodeId);
    return o && this.tick < o.until ? o.until - this.tick : 0;
  }

  edgeFlows(): ReadonlyMap<string, number> {
    return this.edgeEma;
  }

  heldCargo(): { from: string; to: string; commodity: Commodity; qty: number; corridors: string[] }[] {
    const out = new Map<string, { from: string; to: string; commodity: Commodity; qty: number; corridors: string[] }>();
    for (const s of this.shipments) {
      if (this.routeOpen(s)) continue;
      const to = this.destOf(s);
      const k = `${routeKey(s.from, to)}:${s.c}`;
      const e = out.get(k);
      if (e) e.qty += s.qty;
      else out.set(k, { from: s.from, to, commodity: s.c, qty: s.qty, corridors: s.corridors.filter((c) => this.policy.closedCorridors.has(c)) });
    }
    return [...out.values()];
  }

  private view(): CoreView {
    return {
      bible: this.bible, t0: this.t0, firms: this.firms,
      regions: this.regions.map((rs) => ({ id: rs.def.id, country: rs.country, d0: rs.d0 })),
      regionBid: (id, P) => this.regionOrder(this.regionAt(id)!).at(P),
      nodeCountry: (node) => this.nodeCountry.get(node)!,
      lanesFrom: (node) => this.lanesFrom.get(node) ?? [],
      carries: (r, c) => this.laneGoods.get(r)?.has(c) ?? false,
      routeOpen: (r) => this.routeOpen(r),
      capLeft: (r) => this.routeCapLeft.get(routeKey(r.from, r.to)) ?? this.laneCap(r),
      laneCap: (r) => this.laneCap(r),
      exportRoom: (country, node, c, buyerCountry, full) => this.exportRoom({ country, node }, c, buyerCountry, full),
      tariff: (importer, origin) => this.tariffRate(importer, origin),
      yieldOf: (cls) => (INPUT_OF[cls] ? this.yieldOf(cls) : 1),
      capOf: (f) => this.capOf(f),
      outageOf: (f) => {
        let r: { factor: number; left: number } | null = null;
        for (const n of f.feed ? [f.node, f.feed.node] : [f.node]) {
          const o = this.outages.get(n);
          if (o && this.tick < o.until && (!r || o.factor < r.factor)) r = { factor: o.factor, left: o.until - this.tick };
        }
        return r;
      },
      opex: (f) => this.costOf(f),
      varOpex: (f) => this.varOpex(f),
      stock: (f, c) => this.invGet(f.inv, c),
      moving: (f, c) => this.movingOf(f, c),
      lead: (f) => this.leadOf(f),
      placeable: (f, country) => this.placeableIn(f, country),
      ownInput: (f) => (TOLLERS.has(f.class) ? this.ownUse.get(f) : undefined),
      tollShare: (f) => this.tollShare.get(f.id) ?? 0,
      scrapSellers: () => this.regions.map((rs) => ({ node: rs.def.id, country: rs.country, stock: rs.scrapInv, made: rs.scrapIn })),
      deckRevision: () => this.lenderDeck.ORE / this.bible.finance.lenderDeck.ORE,
      cellLearning: () => this.learningFactor('cellmaker'),
      credit: (f) => this.creditNow(f),
      recNetback: (f) => this.recNetback(f),
      forcedPrice: (id, n) => this.opts.pricePath?.[id]?.[n],
    };
  }

  private spotBid(f: Firm, bid: number, got: Map<number, number>): number {
    const q = Math.max(0, bid - (got.get(f.id) ?? 0));
    if (f.class !== 'cellmaker' || (!this.quotaLots.has(f) && !(this.placeQuota(f) > 0))) return q;
    let h = this.holdRoom.get(f);
    if (h === undefined) {
      const { room, broke } = this.quotaHold(f, q);
      this.holdRoom.set(f, room);
      this.holdBroke.set(f, broke);
      h = room;
    }
    return this.holdBroke.get(f) ? q : Math.min(q, h);
  }

  private regionOrder(rs: RegionState): { at: (P: number) => number; curve: (P: number) => number; kept: number; channel: number } {
    const g = (x: number) => this.priceFactor(rs, x);
    const frozen = this.opts.frozenDrivers;
    const room = frozen ? rs.d0 : Math.max(0, rs.fleetTarget - rs.inUse - this.movingOf(rs, 'PRODUCT') - rs.channelQ);
    const kept = Math.min(room, rs.backlog);
    const curve = frozen ? (x: number) => rs.d0 * g(x) / g(rs.p0) : this.demandCurve(rs, rs.fleetTarget, kept);
    const channel = this.channelOrder(rs, curve(rs.priceRef));
    const at = (P: number) => Math.max(0, curve(P) + kept * Math.min(1, g(P) / g(rs.backlogPrice)) + (channel > 0 ? channel * Math.min(1, g(P) / g(rs.priceRef)) : channel));
    return { at, curve, kept, channel };
  }

  private notePrices() {
    this.tickPrices = new Map([...this.core.markets].map(([id, m]) => [id, m.P]));
  }

  private tickPrice(c: Good): number {
    if (c === 'ORE') return this.tickPrices.get('ORE')!;
    if (c === 'REFINED') return this.tickPrices.get('REFINED-CN')!;
    if (c === 'SCRAP') return this.tickPrices.get('SCRAP')!;
    let v = 0, w = 0;
    for (const m of this.core.markets.values()) if (m.c === 'PRODUCT') { v += this.tickPrices.get(m.id)! * m.U; w += m.U; }
    return w > 0 ? v / w : this.priceHist.PRODUCT[this.priceHist.PRODUCT.length - 1];
  }

  private coverBand(cls: FirmClass): [number, number] {
    const T = this.bible.t0Table;
    const b = T.cover[T.coverGene[cls]];
    return [b.low, b.high];
  }

  private randomGenome(cls: FirmClass): Genome {
    const r = this.rng;
    return {
      targetCover: r.range(...this.coverBand(cls)),
      horizon: r.range(2, 25),
      investDrive: r.range(0.1, 0.9),
      supplyLine: r.range(this.bible.investment.supplyLine.low, this.bible.investment.supplyLine.high),
    };
  }

  private spawnFirm(cls: FirmClass, node: string, capacity: number, unitCost: number, initial: boolean, parent?: Firm, scrapRegion?: RegionState, loan = 0, stratum?: [number, number],
    feed: FirmDef['feed'] | null = parent?.feed ?? null, capex?: number, drawn?: Genome): Firm {
    const genome = drawn ?? (parent
      ? this.mutate(parent.genome)
      : this.randomGenome(cls));
    const trader = cls === 'trader';
    const cap = initial || !trader ? capacity
      : parent ? parent.capacity * this.rng.range(0.5, 0.9)
      : capacity * (0.4 + 1.8 * pow(this.rng.next(), 2));
    const s = FOUNDER_COST_SPREAD, [n, k] = stratum ?? [0, 1];
    const cost = parent
      ? unitCost * this.rng.range(0.95, 1.05)
      : unitCost * this.rng.range(1 - s + (2 * s * n) / k, 1 - s + (2 * s * (n + 1)) / k);
    const project = !initial && !trader;
    const f: Firm = {
      id: this.nextFirmId++, class: cls, node,
      country: this.nodeCountry.get(node)!,
      capacity: project ? 0 : cap,
      capitalBase: initial && !trader ? cap : 0,
      unitCost: cost,
      cash: 0,
      inv: new Map(), genome,
      lastProfit: 0, periodProfit: 0, periodCharge: 0, lastCharge: 0, periodDividend: 0, lastDividend: 0, trialKey: null, trialOld: 0,
      building: null, loans: [], idle: false, outage: null, madeHist: [], soldHist: [], zeroTicks: 0, restartLeft: 0, backed: parent?.backed ?? false, owners: parent?.owners ?? [], ltmEbitda: [], ltmInterest: [], frozen: null, amended: null,
      born: this.tick, alive: true,
      feed: feed && { node: feed.node, unitCost: (feed.unitCost * cost) / (parent ? parent.unitCost : unitCost) },
    };
    f.cash = this.startCash(f, initial, cap);
    if (project) {
      this.startProject(f, cap, cap * loan, capex);
      f.cash += cap * f.building!.capex - f.building!.loan! - f.building!.grant;
    }
    this.firms.push(f);
    const scrapTo = parent ? this.scrapRegionOf.get(parent.id) : scrapRegion;
    if (scrapTo) this.scrapRegionOf.set(f.id, scrapTo);
    if (!initial) this.log('entry', project ? `New ${cls} project announced at ${node} (#${f.id})` : `New ${cls} at ${node} (#${f.id})`);
    return f;
  }

  private startCash(f: Firm, founder: boolean, cap = f.capacity): number {
    const px = (c: Commodity) => (founder ? this.startPriceOf(f.country, c) : this.price(c));
    const inC = this.inputOf(f);
    if (f.class === 'trader') return cap * px('REFINED');
    return this.bible.finance.cashWeeks * cap * (this.outPerCap(f.class) * this.costOf(f) + (inC ? px(inC) : 0));
  }

  private termsOf(cls: PlantClass, country: string, chain = false, brown = false, node?: string): PlantTerms & { rate: number } {
    const c = this.bible.capex[chain ? 'mine' : cls], terms = brown && !chain && c.brownfield ? c.brownfield : c.terms;
    const group = country in terms ? country : 'other';
    const t = (node !== undefined && !chain && terms[node]) || terms[group];
    return { ...t, rate: (this.bible.finance.baseRate[group] ?? this.bible.finance.baseRate.other) + t.spread };
  }

  private capexOf(cls: PlantClass, node: string, feed?: string | null): number {
    const c = this.bible.capex[cls], m = this.bible.capex.mine;
    return (c.byNode?.[node] ?? c.costPerCap) * this.learningFactor(cls, true) + (feed ? (m.byNode?.[feed] ?? m.costPerCap) : 0);
  }

  private capexOfFirm(f: Pick<Firm, 'class' | 'node' | 'feed'>): number {
    return this.capexOf(f.class as PlantClass, f.node, f.feed?.node);
  }

  private mineCurve(node: string, skipFirst = false, done = this.mineDecided * 52): number {
    const n = this.bible.investment.newMine, own = this.capexOf('mine', node);
    if (done < n.first) return skipFirst ? Math.max(own, n.second.capex) : own;
    return Math.max(own, done < n.second.upTo ? n.second.capex : n.beyond);
  }

  private projectCapex(cls: PlantClass, node: string, feed?: string | null): number {
    if (cls === 'mine') return this.mineCurve(node);
    return this.capexOf(cls, node) + (feed ? this.mineCurve(feed) : 0);
  }

  private startProject(f: Firm, cap: number, loan: number | null, capex = this.projectCapex(f.class as PlantClass, f.node, f.feed?.node), brown = false) {
    const t = this.termsOf(f.class as PlantClass, f.country, !!f.feed, brown, f.node);
    f.building = { permitLeft: t.permitWeeks, ticksLeft: t.buildWeeks, cap, base: cap, loan, grant: cap * this.grantOf(f.class as PlantClass, f.country), capex };
    if (brown) f.building.brown = true;
    if (f.class === 'mine' || f.feed) this.mineDecided += cap;
    if (t.permitWeeks <= 0) this.startConstruction(f);
  }

  private equityOwed(f: Firm): number {
    if (!f.building || f.building.permitLeft <= 0) return 0;
    return f.building.cap * f.building.capex - (f.building.loan ?? 0) - f.building.grant;
  }

  private startConstruction(f: Firm) {
    const b = f.building!;
    const cls = f.class as PlantClass;
    const c = this.bible.capex[cls];
    const chain = !!f.feed;
    const t = this.termsOf(cls, f.country, chain, b.brown, f.node);
    if (b.loan === null) {
      const cp = this.classPipe(cls, f.node);
      cp.pipe -= b.cap;
      const r = this.reachDeck(cls, f.node, f.country, b.cap, f, f.genome.supplyLine);
      const util = Math.min(this.expectedUtil(cls, [f], cp, this.additionMarket(cls, f.node), b.ticksLeft), r.util);
      b.loan = b.cap * this.lenderLoan(cls, f.node, f.country, this.deckMcOf(f) + r.mcAdd, util, [f], f.feed?.node, undefined, b.brown).loan;
    }
    f.cash -= b.cap * b.capex - b.loan - b.grant;
    if (b.loan > 0) f.loans.push({ balance: b.loan, rate: t.rate, graceEnd: this.tick + t.graceWeeks, end: this.tick + c.tenorYears * 52, payment: 0, cap: b.cap });
    b.permitLeft = 0;
    b.base = Math.max(0, (b.cap * b.capex - b.loan - b.grant) / this.capexOfFirm(f));
  }

  private atFid = false;

  private fid(f: Firm): number | null {
    const b = f.building!, cls = f.class as PlantClass;
    if (f.frozen !== null) return null;
    this.atFid = true;
    const cp = this.classPipe(cls, f.node);
    cp.pipe -= this.pipeOf(f);
    const seg = f.soldHist.length ? [f] : this.firms.filter((h) => h.alive && h.class === cls && h.node === f.node && h.soldHist.length > 0 && !h.outage);
    const fs = seg.length ? seg : [f], w = this.supplyLineOf(fs);
    const util = this.expectedUtil(cls, fs, cp, f.capacity > 0 ? this.additionMarket(cls, f.node) : undefined, b.ticksLeft) * this.exportableShare(cls, f.node, b.cap, f);
    const loan = this.appraiseFed(cls, f.node, f.country, this.costOf(f), util, this.paybackTolerance(f.genome.investDrive, cls, f.country), b.cap, f.capacity > 0 ? [f] : [], w, f.feed?.node ?? null, b.capex, f, b.brown, f.owners);
    this.atFid = false;
    return loan;
  }

  private lenderLoan(cls: PlantClass, node: string, country: string, deckMc: number, util: number, fs: Firm[] = [], feed: string | null = null, capex = this.projectCapex(cls, node, feed), brown = false): { loan: number; service: number } {
    const c = this.bible.capex[cls], m = this.bible.capex.mine;
    const t = this.termsOf(cls, country, !!feed, brown, node);
    const r = t.rate / 52;
    const n = c.tenorYears * 52 - t.graceWeeks;
    const grown = pow(1 + r, t.graceWeeks);
    const annuity = (1 - pow(1 + r, -n)) / r;
    const cfads = util * this.outPerCap(cls) * (this.deckOut(cls, fs) - deckMc);
    const brine = feed ? this.mineCurve(feed) : 0;
    const geared = c.debtShare * (capex - brine) + m.debtShare * brine;
    const loan = Math.max(0, Math.min(geared, ((cfads / c.minDscr) * annuity) / grown));
    return { loan, service: (loan * grown) / annuity };
  }

  private serviceLoans(f: Firm): number {
    let paid = 0;
    for (const l of f.loans) {
      const r = l.rate / 52;
      const interest = l.balance * r;
      if (this.tick < l.graceEnd) { l.balance += interest; continue; }
      if (l.payment === 0) {
        const n = l.end - this.tick;
        l.payment = n > 0 ? (l.balance * r) / (1 - pow(1 + r, -n)) : l.balance + interest;
      }
      const pay = Math.min(l.payment, l.balance + interest);
      l.balance += interest - pay;
      f.cash -= pay;
      f.periodProfit -= interest;
      paid += interest;
    }
    f.loans = f.loans.filter((l) => l.balance > 1e-6);
    return paid;
  }

  private cashNeed(f: Firm): number {
    return this.startCash(f, false, f.capacity + (f.building?.cap ?? 0)) + this.equityOwed(f);
  }

  private pipeOf(f: Firm): number {
    return f.building && !(f.building.deferred && this.atFid) ? f.building.cap : 0;
  }

  private debtOf(f: Firm): number {
    return f.loans.reduce((a, l) => a + l.balance, 0);
  }

  private mutate(g: Genome): Genome {
    const m = { ...g };
    const keys = Object.keys(m) as (keyof Genome)[];
    const k = this.rng.pick(keys);
    this.stepGene(m, k, this.rng.range(0.85, 1.15));
    return this.clampGenome(m);
  }

  private stepGene(g: Genome, k: keyof Genome, factor: number) {
    const old = g[k];
    g[k] = old * factor;
    if (k === 'horizon' && factor !== 1 && Math.round(g[k]) === Math.round(old)) g[k] = Math.round(old) + Math.sign(factor - 1);
  }

  private clampGenome(g: Genome): Genome {
    g.targetCover = Math.min(20, Math.max(1, g.targetCover));
    g.horizon = Math.min(HORIZON_MAX, Math.max(0, g.horizon));
    g.investDrive = Math.min(1, Math.max(0.05, g.investDrive));
    g.supplyLine = Math.min(1, Math.max(0.05, g.supplyLine));
    return g;
  }

  private invGet(inv: Inventory, c: Commodity): number {
    const byOrigin = inv.get(c);
    if (!byOrigin) return 0;
    let s = 0;
    for (const v of byOrigin.values()) s += v;
    return s;
  }

  private invAdd(inv: Inventory, c: Commodity, origin: string, qty: number) {
    if (qty <= 0) return;
    if (!inv.get(c)) inv.set(c, new Map());
    const m = inv.get(c)!;
    m.set(origin, (m.get(origin) ?? 0) + qty);
  }

  private invTake(inv: Inventory, c: Commodity, qty: number): [string, number][] {
    const m = inv.get(c);
    if (!m || qty <= 0) return [];
    const taken: [string, number][] = [];
    const entries = [...m.entries()].sort((a, b) => b[1] - a[1]);
    let left = qty;
    for (const [origin, avail] of entries) {
      if (left <= 0) break;
      const take = Math.min(avail, left);
      m.set(origin, avail - take);
      taken.push([origin, take]);
      left -= take;
    }
    return taken;
  }

  private capOf(f: Firm): number {
    const cut = (node: string) => { const o = this.outages.get(node); return o && this.tick < o.until ? o.factor : 1; };
    return f.capacity * Math.min(cut(f.node), f.feed ? cut(f.feed.node) : 1);
  }

  private inputOf(f: Firm): Commodity | null {
    return f.feed ? null : INPUT_OF[f.class];
  }

  learningFactor(cls: FirmClass, capex = false): number {
    const l = this.bible.learning[cls], rate = capex ? l?.capexRate : l?.rate;
    if (!l || rate === undefined || this.opts.frozenDrivers) return 1;
    const doublings = log2(1 + this.cumOutput[cls] / l.q0);
    return pow(1 - rate, doublings);
  }

  private opexOf(cls: FirmClass, unitCost: number, country: string): number {
    const s = this.policy.subsidies[country]?.[cls] ?? 0;
    return Math.max(1, unitCost * this.learningFactor(cls) - s);
  }

  private costOf(f: Pick<Firm, 'class' | 'unitCost' | 'country' | 'feed'>): number {
    return this.opexOf(f.class, f.unitCost, f.country) + (f.feed ? this.opexOf('mine', f.feed.unitCost, f.country) / this.yieldOf(f.class) : 0);
  }

  private varOpex(f: Firm): number {
    return (1 - this.fixedShare(f)) * this.costOf(f);
  }

  private fixedShare(f: Firm): number {
    const x = this.bible.idling.fixedShare;
    return f.class === 'refiner' ? (f.country === 'CN' ? x.refiner.CN : x.refiner.other) : x[f.class as Exclude<PlantClass, 'refiner'>];
  }

  private fixedCost(f: Firm): number {
    return this.fixedShare(f) * this.costOf(f) * f.capacity * this.outPerCap(f.class) * this.core.u0Of(f);
  }

  private idleCost(f: Firm, share: number) {
    const x = share * 52 * f.capacity * this.outPerCap(f.class) * this.costOf(f);
    f.cash -= x;
    f.periodProfit -= x;
  }

  private goIdle(f: Firm, why: string) {
    pushWindow(f.madeHist, 0);
    this.idleCost(f, this.bible.idling.mothball);
    f.idle = true;
    f.restartLeft = 0;
    f.zeroTicks = 0;
    this.log('idle', `${f.class} #${f.id} at ${f.node} goes idle (care & maintenance: ${why})`);
  }

  private outPerCap(cls: FirmClass): number {
    return INPUT_OF[cls] ? this.yieldOf(cls) : 1;
  }

  private yieldOf(cls: FirmClass): number {
    return cls === 'refiner' ? this.yields.refine
      : cls === 'cellmaker' ? this.yields.make
      : this.yields.recycle;
  }

  private making(c: Commodity): readonly Firm[] {
    return this.classIndex().out.get(c) ?? [];
  }

  private using(c: Commodity, node?: string): readonly Firm[] {
    const x = this.classIndex();
    return (node === undefined ? x.inp.get(c) : x.inpAt.get(`${node}|${c}`)) ?? [];
  }

  private classIndex() {
    const x = this.classIdx;
    if (x.n === this.firms.length) return x;
    const out = new Map<Commodity, Firm[]>(), inp = new Map<Commodity, Firm[]>(), inpAt = new Map<string, Firm[]>();
    const add = <K,>(m: Map<K, Firm[]>, k: K, f: Firm) => { const l = m.get(k); if (l) l.push(f); else m.set(k, [f]); };
    for (const f of this.firms) {
      const o = OUTPUT_OF[f.class], i = this.inputOf(f);
      if (o) add(out, o, f);
      if (i) { add(inp, i, f); add(inpAt, `${f.node}|${i}`, f); }
    }
    this.classIdx = { n: this.firms.length, out, inp, inpAt };
    return this.classIdx;
  }

  private askOf(f: Firm, c: Commodity): number {
    if (OUTPUT_OF[f.class] === c) return this.core.netback(f);
    if (c === 'PRODUCT' && !this.regionAt(f.node)) return this.price(c);
    return this.core.marketAt(c, f.node)?.P ?? this.price(c);
  }

  private horizonOf(f: Firm): number {
    return Math.max(1, Math.round(f.genome.horizon));
  }

  private expectedOutput(f: Firm, cap: number): number {
    return Math.min(cap * this.outPerCap(f.class), this.core.expected(f));
  }

  private scrapReservation(f: Firm): number {
    return (this.core.netback(f) - this.costOf(f)) * this.yieldOf('recycler');
  }

  private capitalCharge(f: Firm): number {
    return (this.bible.finance.hurdleRate * this.capexOfFirm(f)) / 52;
  }

  private utilOf(fs: Firm[]): number {
    let made = 0, cap = 0;
    for (const f of fs) {
      if (!f.madeHist.length) continue;
      for (const x of f.madeHist) made += x;
      cap += f.madeHist.length * f.capacity * (INPUT_OF[f.class] ? this.yieldOf(f.class) : 1);
    }
    return cap > 0 ? made / cap : 1;
  }

  private regionAt(id: string): RegionState | undefined {
    return this.regions.find((r) => r.def.id === id);
  }

  laneCap(r: RouteDef): number {
    if (r.grows) {
      if (this.nodeCapTick !== this.tick) { this.nodeCapTick = this.tick; this.nodeCapNow.clear(); this.useRatioNow.clear(); for (const f of this.firms) if (f.alive && f.class !== 'trader' && f.node) this.nodeCapNow.set(f.node, (this.nodeCapNow.get(f.node) ?? 0) + f.capacity); }
      const g = (n: string) => n === r.to && this.regionAt(n) ? this.useRatioNow.get(n) ?? this.useRatioNow.set(n, this.core.useRatio(n)).get(n)! : (this.nodeCapNow.get(n) ?? 0) / (this.nodeCap0.get(n) || Infinity);
      const own = r.corridors.length === 0 ? this.nodeCapNow.get(r.from) ?? 0 : 0;
      return Math.max(own, r.capacity * Math.max(1, g(r.from), g(r.to)));
    }
    return r.pile ? Math.max(r.capacity, this.regionAt(r.from)!.scrapInv) : r.capacity;
  }

  private plantMc(f: Firm): number {
    const inC = this.inputOf(f);
    return this.costOf(f) + (inC ? this.askOf(f, inC) / this.yieldOf(f.class) : 0);
  }

  private plantValue(f: Firm, util: number, h: number): number {
    if (f.class === 'trader') return 0;
    const out = OUTPUT_OF[f.class]!;
    const unit = Math.max(0, this.price(out, TREND_WINDOW) - this.plantMc(f)) * util * (INPUT_OF[f.class] ? this.yieldOf(f.class) : 1);
    const r = this.bible.finance.hurdleRate;
    const value = (cap: number, wait: number) => Math.min((unit * cap * h) / (1 + (r * (wait + h)) / 52), cap * this.capexOfFirm(f));
    return value(f.capacity, 0) + (f.building && f.building.permitLeft <= 0 ? value(f.building.cap, f.building.ticksLeft) : 0);
  }

  private capitalHorizon(f: Firm): number {
    return f.genome.investDrive * this.bible.finance.paybackWindow;
  }

  private paybackTolerance(drive: number, cls: PlantClass, country: string): number {
    const p = this.bible.finance.paybackOf?.[cls];
    return p ? Math.max(0, (p.low + drive * (p.high - p.low)) * 52 - this.leadWeeks(cls, country)) : drive * this.bible.finance.paybackWindow;
  }

  private classUtil(cls: FirmClass): number {
    if (this.classUtilTick !== this.tick) { this.classUtilTick = this.tick; this.classUtilCache.clear(); }
    let u = this.classUtilCache.get(cls);
    if (u === undefined) {
      u = this.utilOf(this.firms.filter((x) => x.alive && !x.idle && x.class === cls));
      this.classUtilCache.set(cls, u);
    }
    return u;
  }

  private stockValue(f: Firm, inv = f.inv): number {
    let v = 0;
    for (const c of inv.keys()) v += this.invGet(inv, c) * this.askOf(f, c);
    for (const s of this.shipments) if (s.firm === f) v += s.qty * this.askOf(f, s.c);
    return v;
  }

  private stockTonnes(f: Firm, inv: Inventory): number {
    let t = 0;
    for (const c of inv.keys()) t += this.invGet(inv, c);
    for (const s of this.shipments) if (s.firm === f) t += s.qty;
    return t;
  }

  private moveCargo(f: Firm, to: Firm | null): number {
    let lost = 0;
    for (const s of this.shipments) {
      if (s.firm !== f) continue;
      if (!to) { lost += s.qty; this.cumDissipated += s.qty; s.qty = 0; continue; }
      s.firm = to;
    }
    if (lost > 0) this.shipments = this.shipments.filter((s) => s.qty > 0);
    this.tallyMoving();
    return lost;
  }

  private netWorth(f: Firm): number {
    return f.cash - this.debtOf(f) + this.stockValue(f) + this.plantValue(f, this.classUtil(f.class), this.capitalHorizon(f));
  }

  private operatingBooks(fs: Firm[]): Map<Firm, number> {
    const books = new Map<Firm, number>();
    for (const f of fs) {
      let v = f.periodProfit + f.periodCharge;
      for (const c of f.inv.keys()) v += this.invGet(f.inv, c) * this.price(c);
      books.set(f, v);
    }
    for (const s of this.shipments) if (s.firm && books.has(s.firm)) books.set(s.firm, books.get(s.firm)! + s.qty * s.unit);
    return books;
  }

  private covenantBreach(f: Firm): string | null {
    const debt = this.debtOf(f) - f.cash;
    const ebitda = f.ltmEbitda.reduce((a, b) => a + b, 0);
    const interest = f.ltmInterest.reduce((a, b) => a + b, 0);
    if (ebitda <= 0) return 'net debt, EBITDA ≤ 0';
    if (debt > this.leverageLimit(f) * ebitda) return `net debt ${(debt / ebitda).toFixed(1)}× EBITDA`;
    if (ebitda < this.interestCoverMin(f) * interest) return `EBITDA ${(ebitda / interest).toFixed(1)}× interest`;
    return null;
  }

  private amendedStep(f: Firm): number {
    const k = f.amended ? Math.round((this.tick - f.amended.at) / COVENANT_TEST) : 0;
    return k >= 1 && k <= this.bible.finance.covenantAmendment.schedule.length ? k : 0;
  }

  private interestCoverMin(f: Firm): number {
    const fin = this.bible.finance;
    return this.amendedStep(f) > 0 ? fin.covenantAmendment.interestCover : fin.interestCover;
  }

  private leverageLimit(f: Firm): number {
    const fin = this.bible.finance, k = this.amendedStep(f);
    return k > 0 ? fin.covenantAmendment.schedule[k - 1] : fin.leverageCovenant;
  }

  private deckCovers(f: Firm): boolean {
    if (f.class === 'trader') return false;
    const util = this.salesUtil([f]) ?? this.core.u0Of(f);
    const ebitda = 52 * util * f.capacity * this.outPerCap(f.class) * this.peMargin(f.class as PlantClass, f.node, f.country, this.costOf(f), !!f.feed);
    const interest = f.loans.reduce((a, l) => a + l.balance * l.rate, 0);
    return ebitda > 0 && ebitda >= this.bible.finance.covenantAmendment.forwardCover * interest;
  }

  private equityCure(f: Firm): number {
    if (!f.backed || f.class === 'trader') return 0;
    const debt = this.debtOf(f), ebitda = f.ltmEbitda.reduce((a, b) => a + b, 0);
    const x = Math.max(0, debt - f.cash - this.leverageLimit(f) * Math.max(0, ebitda));
    if (!(x > 0)) return 0;
    const cls = f.class as PlantClass, opex = this.costOf(f), out = (this.salesUtil([f]) ?? this.core.u0Of(f)) * f.capacity * this.outPerCap(cls);
    const netback = this.core.peNetback(OUTPUT_OF[cls] as Good, f.node, f.country), margin = this.peMargin(cls, f.node, f.country, opex, !!f.feed);
    const paid = this.ownerPaid.get(f.id) ?? 0, room = this.bible.finance.ownerLiquidityWeeks * out * netback;
    const week = margin + opex >= this.band[cls].l * opex ? out * margin : -this.bible.idling.care * f.capacity * this.outPerCap(cls) * opex;
    const a = this.bible.investment.appraisal, r = pow(1 + a.hurdleRate, 1 / 52) - 1, pv = (week * (1 - pow(1 + r, -a.lifeYears * 52))) / r;
    if (x > room || pv + f.cash + this.stockValue(f) < debt) return 0;
    const pre = Math.min(x, debt);
    for (const l of f.loans) {
      l.balance -= (pre * l.balance) / debt;
      if (this.tick >= l.graceEnd) l.payment = 0;
    }
    f.loans = f.loans.filter((l) => l.balance > 1e-6);
    f.cash += x - pre;
    this.ownerPaid.set(f.id, paid + x);
    this.ownerPaidIn += x;
    return x;
  }

  private lenderResponds(f: Firm, breach: string) {
    const am = this.bible.finance.covenantAmendment, n = f.amended?.n ?? 0;
    const at = `${f.class} #${f.id} at ${f.node} breached its covenant (${breach})`;
    if (n < am.max && this.deckCovers(f)) {
      f.amended = { at: this.tick, n: n + 1 };
      f.frozen = null;
      this.log('credit', `${at}: its lenders amend (${n + 1} of ${am.max}), leverage limit ${am.schedule.join(' / ')}x over its next quarters`, undefined, 'amend');
      return;
    }
    const x = this.equityCure(f);
    if (x > 0) {
      f.frozen = null;
      this.log('credit', `${at}: its owner cures it with $${(x / 1e6).toFixed(1)} M of equity`, undefined, 'equity');
      return;
    }
    if (f.frozen === null) {
      f.frozen = f.cash;
      this.log('credit', `${at}: lender freezes its credit`, undefined, 'freeze');
      return;
    }
    f.alive = false;
    this.sellEstate(f, this.netWorth(f), breach);
  }

  private sellEstate(f: Firm, worth: number, breach: string | null) {
    const stock = f.inv;
    f.inv = new Map();
    const stockPrice = this.stockValue(f, stock);
    const stockT = this.stockTonnes(f, stock);
    const trader = f.class === 'trader';
    const costPerCap = trader ? 0 : this.capexOfFirm(f);
    const capex = (f.capacity + (f.building?.cap ?? 0)) * costPerCap;
    const rivals = this.survivors(f);
    const free = (b: Firm) => Math.max(0, b.cash - this.cashNeed(b));
    const money = (x: number) => `$${(x / 1e6).toFixed(1)} M`;
    const cap = `${f.capacity.toFixed(f.capacity < 10 ? 1 : 0)} t/wk`;
    const cause = breach === null ? 'net worth' as const : 'covenant' as const;
    const head = `${f.class} #${f.id} at ${f.node} went bankrupt (${breach === null ? `negative net worth ${money(worth)}` : `covenant: lender called the loan after a quarter in breach (${breach}); net worth ${money(worth)}`})`;
    const parts: string[] = [];
    const sale: NonNullable<SimEvent['sale']> = {
      cls: f.class, cause, capacity: trader ? 0 : f.capacity, buyer: null, owner: null, stockBuyer: null,
      plantPrice: 0, stockPrice: 0, capex, stockT, stockLost: 0,
    };
    if (!rivals.length) sale.reason = 'no survivor';

    let keeper: Firm | undefined;
    if (!trader) {
      const sold = rivals.length ? this.salePlant(f, sale) : null;
      if (sold) { parts.push(sold); keeper = this.firms.find((h) => h.id === sale.owner); }
      else if (rivals.length) parts.push(`no survivor of its class can fund its working capital: ${cap} held idle by its lender as #${this.receive(f, sale).id} (receivership)`);
      else parts.push(`no survivor of its class: ${cap} destroyed`);
    }

    const what = trader ? `its book (${stockT.toFixed(0)} t)` : 'stock';
    if (keeper) {
      const b = this.firms.find((h) => h.id === sale.buyer)!, pay = Math.min(stockPrice, free(b));
      b.cash -= pay;
      for (const [c, m] of stock) for (const [o, q] of m) this.invAdd(keeper.inv, c, o, q);
      this.moveCargo(f, keeper);
      Object.assign(sale, { stockBuyer: b.id, stockPrice: pay });
      parts.push(`stock (${stockT.toFixed(0)} t) stays with the plant, paid by ${b.class} #${b.id} ${money(pay)}`);
    } else if (rivals.length) {
      let s = rivals[0], pay = -Infinity;
      for (const h of rivals) {
        const p = Math.min(stockPrice, free(h));
        if (p > pay) { s = h; pay = p; }
      }
      s.cash -= pay;
      for (const [c, m] of stock) for (const [o, q] of m) this.invAdd(s.inv, c, o, q);
      this.moveCargo(f, s);
      Object.assign(sale, { stockBuyer: s.id, stockPrice: pay });
      parts.push(`${what} sold to ${s.class} #${s.id} for ${money(pay)}`);
    } else {
      let lost = 0;
      for (const [, m] of stock) for (const [, q] of m) lost += q;
      this.cumDissipated += lost;
      lost += this.moveCargo(f, null);
      sale.stockLost = lost;
      parts.push(`${what} written off (${lost.toFixed(0)} t, no survivor of its class)`);
    }
    this.log('bankruptcy', `${head}; ${parts.join('; ')}`, sale);
  }

  private survivors(f: Firm): Firm[] {
    return this.firms.filter((h) => h.alive && h.class === f.class && !h.receivership);
  }

  private salePlant(f: Firm, sale: NonNullable<SimEvent['sale']>): string | null {
    const costPerCap = this.capexOfFirm(f);
    const free = (h: Firm) => Math.max(0, h.cash - this.cashNeed(h));
    const money = (x: number) => `$${(x / 1e6).toFixed(1)} M`;
    const cap = `${f.capacity.toFixed(f.capacity < 10 ? 1 : 0)} t/wk`;
    const inC = this.inputOf(f);
    const wcOf = (h: Firm) => Math.max(this.startCash(f, false, f.capacity + (f.building?.cap ?? 0)),
      inC ? (h.genome.targetCover + this.leadOf(f)) * f.capacity * this.askOf(f, inC) : 0);
    let b: Firm | null = null, offer = -Infinity, wc = 0;
    for (const h of this.survivors(f)) {
      const w = wcOf(h), room = free(h) - w;
      if (room < 0) continue;
      const o = Math.max(0, Math.min(this.plantValue(f, this.utilOf([h]), this.capitalHorizon(h)), room));
      if (o > offer) { b = h; offer = o; wc = w; }
    }
    if (!b) return null;
    b.cash -= offer;
    const base = offer / costPerCap;
    let owner = b;
    if (b.node === f.node && b.feed?.node === f.feed?.node && !f.building && !f.outage) {
      if (b.feed && f.feed) b.feed = { node: b.feed.node, unitCost: (b.feed.unitCost * b.capacity + f.feed.unitCost * f.capacity) / (b.capacity + f.capacity) };
      b.unitCost = (b.unitCost * b.capacity + f.unitCost * f.capacity) / (b.capacity + f.capacity);
      b.capacity += f.capacity;
      b.capitalBase += base;
    } else {
      b.cash -= wc;
      owner = this.heir(f, { genome: { ...b.genome }, cash: wc, capitalBase: base, idle: f.idle, receivership: null, backed: b.backed, owners: b.owners });
    }
    this.handOver(f, owner);
    Object.assign(sale, { buyer: b.id, owner: owner.id, plantPrice: offer });
    return `plant ${cap} sold to ${b.class} #${b.id} for ${money(offer)}${owner === b ? '' : `, run as #${owner.id} (working capital ${money(wc)})`}`;
  }

  private heir(f: Firm, x: Pick<Firm, 'genome' | 'cash' | 'capitalBase' | 'idle' | 'receivership'> & Partial<Pick<Firm, 'backed' | 'owners'>>): Firm {
    const h: Firm = {
      ...f, id: this.nextFirmId++, inv: new Map(), ...x,
      building: f.building && { ...f.building, base: 0, loan: f.building.permitLeft > 0 ? null : f.building.loan },
      lastProfit: 0, periodProfit: 0, periodCharge: 0, lastCharge: 0, periodDividend: 0, lastDividend: 0, trialKey: null, trialOld: 0,
      ltmEbitda: [...f.ltmEbitda], ltmInterest: [], frozen: null, amended: null, loans: [],
      madeHist: [...f.madeHist], soldHist: f.soldHist.map((y) => ({ ...y })), born: this.tick, alive: true,
    };
    this.firms.push(h);
    const scrapTo = this.scrapRegionOf.get(f.id);
    if (scrapTo) this.scrapRegionOf.set(h.id, scrapTo);
    const ts = this.tollShare.get(f.id);
    if (ts !== undefined) this.tollShare.set(h.id, ts);
    const bought = this.purchases.get(f);
    if (bought) this.purchases.set(h, bought.map((y) => ({ ...y })));
    const lead = this.leadTime.get(f);
    if (lead !== undefined) this.leadTime.set(h, lead);
    this.core.inherit(f.id, h.id);
    return h;
  }

  private handOver(f: Firm, owner: Firm) {
    const lots = this.tollStore.get(f);
    if (lots) { this.tollStore.delete(f); this.tollStore.set(owner, [...(this.tollStore.get(owner) ?? []), ...lots]); }
    for (const sh of this.shipments) if (sh.toll?.plant === f) sh.toll.plant = owner;
  }

  private receive(f: Firm, sale: NonNullable<SimEvent['sale']>): Firm {
    const h = this.heir(f, { genome: { ...f.genome }, cash: 0, capitalBase: 0, idle: true, receivership: { since: this.tick, sale } });
    h.restartLeft = 0;
    this.handOver(f, h);
    Object.assign(sale, { reason: 'receivership', owner: h.id });
    return h;
  }

  private reoffer() {
    for (const h of this.firms.filter((x) => x.alive && x.receivership)) {
      const k = h.receivership!;
      h.alive = false;
      const text = this.salePlant(h, k.sale);
      if (!text) { h.alive = true; continue; }
      k.sale.resoldAt = this.tick;
      this.log('credit', `receivership: ${h.class} #${h.id} at ${h.node} (held since t${k.since}): ${text}`);
    }
  }

  private segments(): Map<string, Firm[]> {
    const m = new Map<string, Firm[]>();
    for (const f of this.firms) {
      if (!f.alive) continue;
      const k = `${f.class}|${f.node}`;
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push(f);
    }
    return m;
  }

  private salesUtil(fs: Firm[]): number | null {
    let q = 0, capT = 0;
    for (const f of fs) for (const x of f.soldHist) { q += x.q; capT += x.cap; }
    return capT > 0 ? Math.min(1, q / capT) : null;
  }

  private expectedUtil(cls: PlantClass, fs: Firm[], cp = this.classPipe(cls), market?: number | null, lead = 0): number {
    if (!cp.n) return 1;
    if (cp.online <= 0) return 0;
    let u = this.salesUtil(fs) ?? this.classSalesUtil(cls) ?? 0;
    if (market != null) u = Math.min(u, market);
    const cv = this.bible.investment.cellVolume, outlook = this.opts.frozenDrivers ? 1 : this.outlookGrowth(lead, this.bible.investment.cellOutlook);
    const seen = this.opts.frozenDrivers || cls !== 'cellmaker' ? null : this.core.useTrend(this.outputMarkets(cls), lead, cv.weeks);
    const cellG = seen === null ? outlook : (1 - cv.weight) * outlook + cv.weight * seen;
    const w = this.supplyLineOf(fs), g = cls === 'cellmaker' ? cellG : this.core.useGrowth(this.outputMarkets(cls), lead);
    return Math.min(1, u * g * (cp.online / (cp.online + w * (cp.restart + cp.pipe))));
  }

  private supplyLineOf(fs: Firm[]): number {
    return fs.length ? fs.reduce((a, f) => a + f.genome.supplyLine, 0) / fs.length : 1;
  }

  private outputMarkets(cls: PlantClass): string[] {
    const c = OUTPUT_OF[cls]!;
    return [...this.core.markets.values()].filter((m) => m.c === c).map((m) => m.id);
  }

  private leadWeeks(cls: PlantClass, country: string, chain = false, brown = false, node?: string): number {
    const t = this.termsOf(cls, country, chain, brown, node);
    return t.permitWeeks + t.buildWeeks;
  }

  private classSalesUtil(cls: PlantClass): number | null {
    return this.salesUtil(this.firms.filter((f) => f.alive && f.class === cls && !f.outage));
  }

  private additionMarket(cls: PlantClass, node: string): number | null {
    if (!MARKET_CAPPED.has(cls)) return null;
    return cls === 'cellmaker' ? this.salesUtil(this.firms.filter((f) => f.alive && f.class === cls && f.node === node && !f.outage)) : this.classSalesUtil(cls);
  }

  private shipsOut(f: Firm): boolean {
    const c = OUTPUT_OF[f.class as PlantClass] as Commodity, bans = this.policy.exportBans.get(f.country);
    if (!bans || !(bans.has(c) || bans.has('ALL'))) return true;
    for (const l of this.lanesFrom.get(f.node) ?? []) if (this.routeOpen(l) && this.laneGoods.get(l)!.has(c) && this.exportRoom(f, c, this.nodeCountry.get(l.to)!, true) > 0) return true;
    return false;
  }

  private pipeNode(cls: PlantClass, node?: string): string | null {
    return cls === 'cellmaker' && node !== undefined ? node : null;
  }

  private classPipe(cls: PlantClass, node?: string): { online: number; restart: number; pipe: number; n: number } {
    const a = { online: 0, restart: 0, pipe: 0, n: 0 }, at = this.pipeNode(cls, node);
    for (const f of this.firms) {
      if (!f.alive || f.class !== cls || (at !== null && f.node !== at)) continue;
      a.n++;
      if (!f.idle) a.online += f.capacity;
      else if (f.outage?.endWeek !== null && this.shipsOut(f) && this.deckMcOf(f) < this.deckOut(cls, [f])) a.restart += f.capacity;
      a.pipe += this.pipeOf(f);
    }
    return a;
  }

  private feed(cls: PlantClass, node: string, country: string, cap: number, self?: Firm, w = 1): { q: number; cost: number } | null {
    const c = INPUT_OF[cls];
    if (c !== 'ORE' && c !== 'REFINED' && c !== 'SCRAP') return null;
    const util = this.classSalesUtil(cls) ?? 1;
    const supply = new Map<string, number>();
    if (c === 'SCRAP') for (const rs of this.regions) supply.set(rs.def.id, rs.scrapInLog.length ? rs.scrapInLog.reduce((a, x) => a + x, 0) / rs.scrapInLog.length : Infinity);
    for (const m of c === 'SCRAP' ? [] : this.making(c)) {
      if (!m.alive) continue;
      const mc = m.class as PlantClass;
      let q = this.pipeOf(m) * w;
      if (!m.outage && (!m.idle || this.deckMcOf(m) < this.deckOut(mc, [m]))) q += m.capacity;
      if (q > 0) supply.set(m.node, (supply.get(m.node) ?? 0) + q * this.outPerCap(mc));
    }
    const drawn = new Map<string, number>();
    const laneDrawn = new Map<RouteDef, number>();
    const exDrawn = new Map<string, number>();
    const offers = (to: string, buyer: string): { lane: RouteDef; banned: boolean; q: number }[] => {
      const out: { lane: RouteDef; banned: boolean; q: number }[] = [];
      for (const lane of this.lanesTo.get(to) ?? []) {
        const s = supply.get(lane.from);
        if (!s || !this.routeOpen(lane) || !this.laneGoods.get(lane)!.has(c)) continue;
        const room = this.exportRoom({ country: this.nodeCountry.get(lane.from)!, node: lane.from }, c, buyer, true);
        const banned = room !== Infinity;
        const q = Math.min(s - (drawn.get(lane.from) ?? 0), this.laneCap(lane) - (laneDrawn.get(lane) ?? 0), banned ? room - (exDrawn.get(lane.from) ?? 0) : Infinity);
        if (q > 1e-9) out.push({ lane, banned, q });
      }
      return out;
    };
    const add = <K>(m: Map<K, number>, k: K, q: number) => m.set(k, (m.get(k) ?? 0) + q);
    for (const r of this.using(c)) {
      if (!r.alive) continue;
      let need = r === self ? 0 : this.pipeOf(r);
      if (!r.idle && !r.outage && r.capacity > 0) {
        let bought = 0, first = this.tick;
        for (const x of this.purchases.get(r) ?? []) if (x.tick > this.tick - TREND_WINDOW) { bought += x.q; first = Math.min(first, x.tick); }
        need += bought > 0 ? bought / (this.tick - first + 1) : r.capacity * util;
      } else if (r.idle && !r.outage && r.capacity > 0 && this.deckMcOf(r) < this.deckOut(r.class as PlantClass, [r])) need += r.capacity * util;
      if (need <= 0) continue;
      const src = offers(r.node, r.country);
      const total = src.reduce((a, x) => a + x.q, 0);
      if (total <= 1e-9) continue;
      const k = Math.min(1, need / total);
      for (const x of src) {
        add(drawn, x.lane.from, x.q * k);
        add(laneDrawn, x.lane, x.q * k);
        if (x.banned) add(exDrawn, x.lane.from, x.q * k);
      }
    }
    const left = offers(node, country);
    const deck = this.deckOf(c);
    if (c === 'ORE') return { q: left.reduce((a, x) => a + x.q, 0), cost: deck };
    const lanes = left.map((x) => ({ q: x.q, cost: deck * (1 + this.tariffRate(country, this.nodeCountry.get(x.lane.from)!)) + x.lane.cost })).sort((a, b) => a.cost - b.cost);
    let got = 0, v = 0;
    for (const x of lanes) {
      const take = Math.min(x.q, cap - got);
      if (take > 1e-9) { got += take; v += take * x.cost; }
    }
    return { q: lanes.reduce((a, x) => a + x.q, 0), cost: got > 1e-9 ? v / got : deck };
  }

  private demand(cls: PlantClass, node: string, country: string, cap: number, self?: Firm, w = 1): { q: number; cut: number } {
    const c = OUTPUT_OF[cls]!;
    const want = new Map<string, number>();
    const add = <K>(m: Map<K, number>, k: K, q: number) => m.set(k, (m.get(k) ?? 0) + q);
    const deck = this.deckOf(c);
    if (c === 'PRODUCT') for (const rs of this.regions) { if (rs.wantedLast > 1e-9) want.set(rs.def.id, (rs.wantedLast * this.priceFactor(rs, deck)) / this.priceFactor(rs, rs.priceRef > 0 ? rs.priceRef : deck)); }
    else for (const b of this.using(c)) {
      if (!b.alive || b.outage) continue;
      const bc = b.class as PlantClass;
      let q = this.pipeOf(b);
      if (!b.idle || this.deckMcOf(b) < this.deckOut(bc, [b])) q += b.capacity;
      if (q > 0) add(want, b.node, q);
    }
    const taken = new Map<string, number>();
    const recAt = c === 'REFINED' ? new Set([...this.bible.firms, ...this.bible.dormantFirms].filter((t) => t.class === 'recycler').map((t) => t.node)) : null;
    const recAbroad = (lane: RouteDef) => !!recAt?.has(lane.from) && this.nodeCountry.get(lane.from) !== this.nodeCountry.get(lane.to);
    const laneTaken = new Map<RouteDef, number>();
    const exTaken = new Map<string, number>();
    const room = (from: string, seller: string): { lane: RouteDef; banned: boolean; q: number }[] => {
      const out: { lane: RouteDef; banned: boolean; q: number }[] = [];
      for (const lane of this.lanesFrom.get(from) ?? []) {
        const w = want.get(lane.to);
        if (!w || !this.routeOpen(lane) || !this.laneGoods.get(lane)!.has(c) || recAbroad(lane)) continue;
        const ex = this.exportRoom({ country: seller, node: from }, c, this.nodeCountry.get(lane.to)!, true);
        const banned = ex !== Infinity;
        const q = Math.min(w - (taken.get(lane.to) ?? 0), this.laneCap(lane) - (laneTaken.get(lane) ?? 0), banned ? ex - (exTaken.get(from) ?? 0) : Infinity);
        if (q > 1e-9) out.push({ lane, banned, q });
      }
      return out;
    };
    const sell = (g: Firm, x: { lane: RouteDef; banned: boolean; q: number }, q: number) => {
      q = Math.min(q, x.q);
      add(taken, x.lane.to, q);
      add(laneTaken, x.lane, q);
      if (x.banned) add(exTaken, g.node, q);
    };
    const spread = (g: Firm, q: number) => {
      const dst = room(g.node, g.country);
      const total = dst.reduce((a, x) => a + x.q, 0);
      if (q > 0 && total > 1e-9) for (const x of dst) sell(g, x, x.q * Math.min(1, q / total));
    };
    const perCapOf = new Map<FirmClass, number>();
    for (const k of ['mine', 'refiner', 'cellmaker', 'recycler'] as const) if (OUTPUT_OF[k] === c) perCapOf.set(k, this.outPerCap(k) * (this.classSalesUtil(k) ?? 1));
    for (const g of this.making(c)) {
      if (!g.alive || g.outage) continue;
      const gc = g.class as PlantClass;
      const perCap = perCapOf.get(gc)!;
      spread(g, g === self ? 0 : this.pipeOf(g) * perCap * w);
      if (g.capacity <= 0) continue;
      if (!g.idle) {
        let first = this.tick;
        const to = new Map<string, number>();
        const log = this.saleLog.get(g) ?? [];
        for (let i = since(log, this.tick - TREND_WINDOW + 1); i < log.length; i++) {
          const x = log[i];
          if (x.c !== c || x.q <= 0) continue;
          first = Math.min(first, x.tick);
          for (const m in x.to) add(to, m, x.to[m]);
        }
        if (to.size) {
          const n = this.tick - first + 1;
          for (const x of room(g.node, g.country)) { const q = (to.get(x.lane.to) ?? 0) / n; if (q > 0) sell(g, x, q); }
        } else spread(g, g.capacity * perCap);
      } else if (this.deckMcOf(g) < this.deckOut(gc, [g])) spread(g, g.capacity * perCap);
    }
    const cut = (lane: RouteDef) => deck - (deck - lane.cost) / (1 + this.tariffRate(this.nodeCountry.get(lane.to)!, country));
    const lanes = room(node, country).map((x) => ({ q: x.q, cut: cut(x.lane) })).sort((a, b) => a.cut - b.cut);
    const capOut = cap * this.outPerCap(cls);
    let q = 0, v = 0;
    for (const x of lanes) {
      const take = Math.min(x.q, capOut - q);
      if (take > 1e-9) { q += take; v += take * x.cut; }
    }
    if (q > 1e-9) return { q: lanes.reduce((a, x) => a + x.q, 0), cut: v / q };
    let least = Infinity;
    for (const lane of this.lanesFrom.get(node) ?? []) if (want.has(lane.to) && this.routeOpen(lane) && this.laneGoods.get(lane)!.has(c) && !recAbroad(lane)) least = Math.min(least, cut(lane));
    return { q: 0, cut: Number.isFinite(least) ? least : 0 };
  }

  private reachDeck(cls: PlantClass, node: string, country: string, cap: number, self?: Firm, w = 1, chain = !!self?.feed): { util: number; mcAdd: number; inAdd: number } {
    if (cap <= 0) return { util: Infinity, mcAdd: 0, inAdd: 0 };
    let util = Infinity, mcAdd = 0, inAdd = 0;
    const fd = chain ? null : this.feed(cls, node, country, cap, self, w);
    if (fd) {
      util = cls === 'refiner' ? (fd.q >= cap ? Infinity : 0) : fd.q / cap;
      inAdd = (fd.cost - this.deckOf(INPUT_OF[cls]!)) / this.yieldOf(cls);
      mcAdd += inAdd;
    }
    if (cls !== 'refiner' || chain) {
      const dm = this.demand(cls, node, country, cap, self, w);
      if (cls !== 'cellmaker') util = Math.min(util, dm.q / (cap * this.outPerCap(cls)));
      mcAdd += dm.cut;
    }
    return { util, mcAdd, inAdd };
  }

  private appraiseFed(cls: PlantClass, node: string, country: string, opex: number, util: number, maxPayback: number, cap: number, fs: Firm[] = [], w = 1, feed: string | null = null, capex?: number, self?: Firm, brown = false, owners: [string, number][] = []): number | null {
    const deckMc = this.deckMc(cls, opex, feed ? null : INPUT_OF[cls], node);
    let margin = this.peMargin(cls, node, country, opex, !!feed, util) + this.recPe(cls, node, cap * this.outPerCap(cls) * util);
    if (cls === 'refiner' && !feed && country === 'CN') {
      const s = this.bible.investment.converterSpread;
      const spot = this.core.meanNetback('REFINED', node, country, s.weeks) - (this.core.meanPrice(this.core.marketOf('ORE', node), s.weeks) - this.core.parityAt('ORE', node)) / this.yieldOf(cls) - opex;
      margin = (1 - s.weight) * margin + s.weight * spot;
    }
    if (cls === 'mine') {
      const s = this.bible.investment.mineSpread, x = this.mineSpotWeight(owners);
      if (x > 0) margin = (1 - x) * margin + x * (this.core.meanNetback('ORE', node, country, s.weeks) - opex);
    }
    const loan = this.appraise(cls, node, country, deckMc, margin, util, maxPayback, fs, feed, capex, brown);
    if (loan === null) return null;
    const r = this.reachDeck(cls, node, country, cap, self, w, !!feed);
    return r.util < util || r.mcAdd > 0 ? this.appraise(cls, node, country, deckMc + r.mcAdd, margin - r.inAdd, Math.min(util, r.util), maxPayback, fs, feed, capex, brown) : loan;
  }

  private appraise(cls: PlantClass, node: string, country: string, deckMc: number, margin: number, util: number, maxPayback: number, fs: Firm[] = [], feed: string | null = null, capex = this.projectCapex(cls, node, feed), brown = false): number | null {
    const { loan } = this.lenderLoan(cls, node, country, deckMc, util, fs, feed, capex, brown);
    const offtake = fs.length ? this.deckOut(cls, fs) - this.deckOut(cls) : 0;
    const perTick = util * this.outPerCap(cls) * (margin + offtake);
    if (!(perTick > 0)) return null;
    const outlay = capex - this.grantOf(cls, country), credit = this.creditOf(cls, country, util);
    const a = this.bible.investment.appraisal, r = pow(1 + a.hurdleRate, 1 / 52) - 1, n = a.lifeYears * 52;
    const pv = ((perTick * (1 - pow(1 + r, -n))) / r) * pow(1 + r, -this.leadWeeks(cls, country, !!feed, brown, node));
    if (pv + credit < outlay) return null;
    const pu = this.bible.finance.paybackOf?.[cls]?.util;
    if (pu === undefined) return (outlay - credit) / perTick < maxPayback ? loan : null;
    const pm = margin + this.peMargin(cls, node, country, 0, !!feed, pu) - this.peMargin(cls, node, country, 0, !!feed, util);
    const planTick = pu * this.outPerCap(cls) * (pm + offtake);
    return planTick > 0 && (outlay - this.creditOf(cls, country, pu)) / planTick < maxPayback ? loan : null;
  }

  private peMargin(cls: PlantClass, node: string, country: string, opex: number, chain = false, util?: number): number {
    const inC = chain ? null : INPUT_OF[cls];
    const pe = (c: Good) => this.core.markets.get(this.core.marketOf(c, node))!.Pe;
    const pin = !inC ? 0 : pe(inC as Good) - this.core.parityAt(inC, node);
    const k = cls === 'cellmaker' && util !== undefined ? this.cellMarginFactor(country, util) : 1;
    return this.core.peNetback(OUTPUT_OF[cls] as Good, node, country, k) - pin / this.yieldOf(cls) - opex;
  }

  private cellMarginFactor(country: string, util: number): number {
    const pts = this.bible.investment.cellMargin, u0 = this.bible.t0Table.utilisation.PRODUCT?.[country] ?? pts[0][0];
    const at = (u: number) => {
      if (u <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) return pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * (u - pts[i - 1][0])) / (pts[i][0] - pts[i - 1][0]);
      return pts[pts.length - 1][1];
    };
    return (1 - at(u0)) / (1 - at(util));
  }

  private yearAt(tick: number): number {
    return this.bible.startYear + Math.floor(Math.max(0, tick - 1) / 52);
  }

  private grantOf(cls: PlantClass, country: string): number {
    const g = cls === 'cellmaker' ? this.bible.investment.grant[country]?.cellmaker : undefined;
    return g && this.yearAt(this.tick) <= g.until ? g.perTYear * 52 * this.outPerCap(cls) : 0;
  }

  private creditShare(share: Record<number, number>, y: number): number {
    let x = 1, at = -Infinity;
    for (const k in share) if (Number(k) <= y && Number(k) > at) { at = Number(k); x = share[k]; }
    return x;
  }

  private creditOf(cls: PlantClass, country: string, util: number): number {
    const k = cls === 'cellmaker' ? this.bible.investment.credit[country]?.cellmaker : undefined;
    if (!k || !(util > 0)) return 0;
    const last = Math.max(...Object.keys(k.share).map(Number)), r = pow(1 + this.bible.investment.appraisal.hurdleRate, 1 / 52) - 1;
    let weeks = 0;
    for (let t = this.tick + this.leadWeeks(cls, country) + 1; this.yearAt(t) <= last; t++) weeks += this.creditShare(k.share, this.yearAt(t)) * pow(1 + r, this.tick - t);
    return weeks * k.perT * util * this.outPerCap(cls);
  }

  private creditNow(f: Firm): number {
    const k = f.class === 'cellmaker' ? this.bible.investment.credit[f.country]?.cellmaker : undefined;
    return k ? k.perT * this.creditShare(k.share, this.yearAt(this.tick)) : 0;
  }

  private deckOut(cls: PlantClass, fs: Firm[] = []): number {
    const deck = cls === 'refiner' ? Math.max(this.deckOf('REFINED'), this.deckOf('ORE') / this.yieldOf(cls)) : this.deckOf(OUTPUT_OF[cls]!);
    if (cls !== 'recycler') return deck;
    const loanWeeks = this.bible.capex.recycler.tenorYears * 52;
    const ends = this.bible.finance.recycledOfftake.tenorYears * 52;
    let sold = 0, credit = 0;
    for (const f of fs) {
      for (const x of f.soldHist) sold += x.q;
      const r = this.recSales.get(f);
      if (r) credit += (r.v - deck * r.q) * (Math.min(ends, loanWeeks) / loanWeeks);
    }
    return sold > 0 ? deck + credit / sold : deck;
  }

  private deckMc(cls: PlantClass, opex: number, inC = INPUT_OF[cls], node?: string): number {
    return opex + (inC ? (this.deckOf(inC) - (node ? this.core.parityAt(inC, node) : 0)) / this.yieldOf(cls) : 0);
  }

  private deckMcOf(f: Firm): number {
    return this.deckMc(f.class as PlantClass, this.costOf(f), this.inputOf(f), f.node);
  }

  deckOf(c: Commodity): number {
    return c === 'SCRAP' ? this.core.markets.get('SCRAP')!.Pe : this.lenderDeck[c];
  }

  private reviewDecks() {
    const r = this.bible.finance.deckReview;
    if (this.tick % r.weeks !== 0) return;
    this.spotReview(r);
    this.incentiveBound();
  }

  private spotReview(r: WorldBible['finance']['deckReview']) {
    const avg = (xs: number[]) => xs.reduce((a, x) => a + x, 0) / xs.length;
    const read = (['ORE', 'REFINED'] as const).map((name) => {
      const w = this.priceHist[name].slice(-r.weeks);
      const old = this.lenderDeck[name];
      const quarters: number[] = [];
      for (let i = 0; i < w.length; i += r.quarterWeeks) quarters.push(avg(w.slice(i, i + r.quarterWeeks)));
      const side = quarters.every((m) => m > old) ? 'up' as const : quarters.every((m) => m < old) ? 'down' as const : null;
      return { name, old, mean: avg(w), side };
    });
    for (const x of read) if (!x.side) this.deckMoved[x.name] = null;
    const side = read[0].side;
    if (!side || read[1].side !== side || read.some((x) => this.deckMoved[x.name] === side)) return;
    const d0 = this.bible.finance.lenderDeck.ORE, { low, high } = this.bible.marketCore.deckClamp;
    const next = read[0].old * pow(read[0].mean / read[0].old, side === 'up' ? r.wUp : r.wDown);
    const held = Math.min(high * d0, Math.max(low * d0, next));
    if (held !== next) this.deckClampHits++;
    const factor = held / read[0].old;
    for (const x of read) {
      this.deckMoved[x.name] = side;
      this.lenderDeck[x.name] = x.old * factor;
    }
    const spread = Math.max(0, this.lenderDeck.REFINED - this.lenderDeck.ORE / this.yields.refine);
    const k = (v: number) => Math.round(v).toLocaleString('en-US');
    for (const { name, old, mean } of read) {
      const next = this.lenderDeck[name];
      this.events.push({
        tick: this.tick, kind: 'deck',
        text: `Lender deck review: ${name} deck ${side} ${k(old)} -> ${k(next)} $/t Li (every quarterly spot mean of both products ${side === 'up' ? 'above' : 'below'} their decks for a year; ${name} mean ${k(mean)}); conversion spread now ${k(spread)}`,
        deck: { series: name, old, next, mean, side, spread },
      });
    }
  }
  private incentiveBound() {
    const inc = this.incentivePrice();
    if (!inc) return;
    const d0 = this.bible.finance.lenderDeck.ORE, high = this.bible.marketCore.deckClamp.high;
    const floor = (d0 * inc.price) / this.core.markets.get('ORE')!.P0, old = this.lenderDeck.ORE;
    if (old >= floor) return;
    const held = Math.min(high * d0, floor);
    if (held !== floor) this.deckClampHits++;
    if (held <= old) return;
    const factor = held / old, k = (v: number) => Math.round(v).toLocaleString('en-US');
    for (const name of ['ORE', 'REFINED'] as const) {
      const was = this.lenderDeck[name];
      this.lenderDeck[name] = was * factor;
      const spread = Math.max(0, this.lenderDeck.REFINED - this.lenderDeck.ORE / this.yields.refine);
      this.events.push({
        tick: this.tick, kind: 'deck',
        text: `Lender deck review: ${name} deck up ${k(was)} -> ${k(this.lenderDeck[name])} $/t Li to the incentive price (the forecast needs ${k(inc.need * 52)} t Li/yr more mine capacity; the marginal project at ${inc.node} needs ORE ${k(inc.price)}); conversion spread now ${k(spread)}`,
        deck: { series: name, old: was, next: this.lenderDeck[name], mean: inc.price, side: 'up', spread },
      });
    }
  }

  private outlookGrowth(weeks: number, o = this.bible.investment.demandOutlook): number {
    const y = this.bible.startYear + this.tick / 52;
    const at = (x: number) => {
      let i = 0;
      while (i < o.length - 2 && x > o[i + 1][0]) i++;
      const [y0, d0] = o[i], [y1, d1] = o[i + 1];
      return d0 * pow(d1 / d0, (x - y0) / (y1 - y0));
    };
    return at(y + weeks / 52) / at(y);
  }

  private incentivePrice(): { price: number; need: number; node: string } | null {
    const u = this.bible.t0Table.utilisation.ORE?.world ?? 1, a = this.bible.investment.appraisal;
    const r = pow(1 + a.hurdleRate, 1 / 52) - 1, life = (1 - pow(1 + r, -a.lifeYears * 52)) / r;
    const markets = this.outputMarkets('mine');
    const N = markets.reduce((a, m) => a + this.core.markets.get(m)!.N, 0);
    const cp = this.classPipe('mine'), supply = u * (cp.online + cp.restart + cp.pipe);
    const offers: { price: number; need: number; node: string; room: number }[] = [];
    for (const node of new Set(this.bible.firms.filter((x) => x.class === 'mine').map((x) => x.node))) {
      const t = this.templates.get(`mine|${node}`)!, country = this.nodeCountry.get(node)!;
      let lane = Infinity;
      for (const l of this.lanesFrom.get(t.node) ?? []) {
        if (!this.laneGoods.get(l)!.has('ORE') || !this.routeOpen(l)) continue;
        if (this.exportRoom({ country, node: t.node }, 'ORE', this.nodeCountry.get(l.to)!, true) > 0) lane = Math.min(lane, l.cost);
      }
      if (!Number.isFinite(lane)) continue;
      if (this.exportableShare('mine', node, t.capacity) <= 0) continue;
      const lead = this.leadWeeks('mine', country, false, false, node), need = this.mineGap(lead, N, supply);
      if (need <= 0) continue;
      const named = Object.keys(this.bible.investment.namedMines[t.node] ?? {}).length;
      const capex = this.mineCurve(t.node, named > 0 && (this.namedTaken.get(t.node) ?? 0) >= named, (this.mineDecided + need / u) * 52);
      const price = this.opexOf('mine', t.entrantUnitCost ?? t.unitCost, country) + lane + (capex * pow(1 + r, lead)) / (life * u * this.outPerCap('mine'));
      offers.push({ price, need, node: t.node, room: need * this.exportableShare('mine', node, need) });
    }
    offers.sort((x, y) => x.price - y.price);
    let met = 0;
    for (const o of offers) {
      met += o.room;
      if (met >= o.need - 1e-9) return { price: o.price, need: o.need, node: o.node };
    }
    const o = offers[offers.length - 1];
    return o ? { price: o.price, need: o.need, node: o.node } : null;
  }


  private mineGap(lead: number, N = this.outputMarkets('mine').reduce((a, m) => a + this.core.markets.get(m)!.N, 0), supply?: number): number {
    if (supply === undefined) {
      const cp = this.classPipe('mine');
      supply = (this.bible.t0Table.utilisation.ORE?.world ?? 1) * (cp.online + cp.restart + cp.pipe);
    }
    return N * this.outlookGrowth(lead) - supply;
  }

  private gapShare(cap: number, lead: number): number {
    const u = this.bible.t0Table.utilisation.ORE?.world ?? 1, cp = this.classPipe('mine');
    let due = 0;
    for (const f of this.firms) if (f.alive && f.class === 'mine' && f.building && f.building.permitLeft + f.building.ticksLeft <= lead) due += this.pipeOf(f);
    return Math.min(1, Math.max(0, this.mineGap(lead, undefined, u * (cp.online + cp.restart + due)) / u) / cap);
  }

  private enter(t: FirmDef, fs: Firm[], parents?: Firm[]) {
    const cls = t.class as PlantClass;
    const country = this.nodeCountry.get(t.node)!;
    const unitCost = t.entrantUnitCost ?? t.unitCost;
    const tf = t.feed && { node: t.feed.node, unitCost: t.feed.entrantUnitCost ?? t.feed.unitCost }, feed = tf?.node ?? null;
    const opex = this.costOf({ class: cls, unitCost, country, feed: tf ?? null });
    const drive = fs.length ? fs.reduce((a, f) => a + f.genome.investDrive, 0) / fs.length : 1;
    const w = this.supplyLineOf(fs), lead = this.leadWeeks(cls, country, !!feed, false, t.node);
    const namedAt = cls === 'mine' ? this.bible.investment.namedMines[t.node] ?? {} : {};
    const names = Object.keys(namedAt), named = Object.values(namedAt);
    const sponsors: ([string, number][] | null)[] = cls === 'mine' ? this.mineSponsors(t.node) : [null];
    for (const sp of sponsors) for (;;) {
      const taken = this.namedTaken.get(t.node) ?? 0, next = named[taken];
      const cap = next ? next.capacity : cls === 'recycler' ? this.bible.investment.newRecycler.tLiYr / this.bible.yields.recycle / 52 : t.feed ? Math.min(t.capacity, this.salarRoom(t.feed.node)) : t.capacity;
      if (cap <= 1e-9) return;
      const capex = next ? next.capex : named.length ? this.mineCurve(t.node, true) : undefined;
      const cost = next ? next.unitCost : unitCost, op = next ? this.costOf({ class: cls, unitCost: cost, country, feed: null }) : opex;
      const here = next ? fs.filter((f) => f.node === t.node && f.alive && f.class === 'mine') : [];
      const brown = here.length > 0 && !!this.bible.capex[cls].brownfield;
      const parent = parents && this.rng.pick(parents), genome = parent ? this.mutate(parent.genome) : this.randomGenome(cls);
      const maxPayback = this.paybackTolerance(here.length ? drive : genome.investDrive, cls, country);
      const lt = brown ? this.leadWeeks(cls, country, false, true, t.node) : lead;
      const gap = sp !== null && sp.length === 0 ? this.gapShare(cap, lt) : 1;
      const loan = this.appraiseFed(cls, t.node, country, op, this.expectedUtil(cls, fs, this.classPipe(cls, t.node), undefined, lt) * this.exportableShare(cls, t.node, cap) * gap, maxPayback, cap, [], w, feed, capex, undefined, brown, sp ?? []);
      if (loan === null) break;
      if (next) {
        const equity = cap * (capex! - loan);
        const owner = here.filter((f) => !f.building && !f.outage && f.frozen === null && !f.receivership && f.capacity > 0 && f.cash > equity * (2 - f.genome.investDrive))
          .reduce<Firm | null>((a, f) => (!a || f.capacity > a.capacity ? f : a), null);
        if (here.length && !owner) return;
        this.namedTaken.set(t.node, taken + 1);
        this.mineDecided -= cap;
        if (owner) {
          this.startProject(owner, cap, cap * loan, capex, brown);
          this.log('entry', `Named project ${names[taken]} started by mine #${owner.id} at ${t.node}`);
          continue;
        }
      }
      const equity = cap * ((capex ?? this.projectCapex(cls, t.node, feed)) - loan - this.grantOf(cls, country));
      const outlay = cap * (capex ?? this.projectCapex(cls, t.node, feed));
      if (sp?.some(([g, x]) => x * equity > this.groupRoom(g) || x * outlay > this.groupBudget(g))) break;
      const f = parent
        ? this.spawnFirm(cls, t.node, cap, next ? cost : t.entrantUnitCost ?? parent.unitCost, false, parent, undefined, loan, undefined, tf ?? null, capex, genome)
        : this.spawnFirm(cls, t.node, cap, cost, false, undefined, this.templateScrap.get(t), loan, undefined, tf, capex, genome);
      if (!parent) f.backed = 2 * (t.backed ?? 0) > t.count;
      if (sp === null) continue;
      f.owners = sp;
      for (const [g, x] of sp) {
        this.groupPays(g, x * (f.building!.cap * f.building!.capex - f.building!.loan! - f.building!.grant));
        this.groupSpent.push({ t: this.tick, g, x: x * outlay });
      }
    }
  }

  private mineSpotWeight(owners: [string, number][]): number {
    const s = this.bible.investment.mineSpread.weights, cn = this.bible.investment.groupsChinese;
    const n = owners.reduce((a, [, x]) => a + x, 0);
    return n > 0 ? owners.reduce((a, [g, x]) => a + x * (cn.includes(g) ? s.CN : s.other), 0) / n : s.other;
  }

  private mineSponsors(node: string): [string, number][][] {
    const all = [...this.bible.firms, ...this.bible.dormantFirms].filter((x) => x.class === 'mine' && x.node === node);
    const runs = all.filter((x) => !x.startsIdle && !x.initialOutage);
    return (runs.length ? runs : all).flatMap((x) => Array.from({ length: x.count }, (_, i) => x.owners?.[i] ?? []));
  }

  private groupRoom(g: string): number {
    if (this.bible.investment.groupsUnconstrained.includes(g)) return Infinity;
    let free = 0, ebitda = 0, debt = 0;
    for (const f of this.firms) {
      const x = f.alive ? f.owners.find(([n]) => n === g)?.[1] ?? 0 : 0;
      if (x <= 0) continue;
      free += x * Math.max(0, f.cash - this.cashNeed(f));
      ebitda += x * f.ltmEbitda.reduce((a, e) => a + e, 0);
      debt += x * this.debtOf(f);
    }
    return free + Math.max(0, this.bible.finance.leverageCovenant * ebitda - debt);
  }

  private groupBudget(g: string): number {
    if (this.bible.investment.groupsUnconstrained.includes(g)) return Infinity;
    this.groupSpent = this.groupSpent.filter((s) => s.t > this.tick - 52);
    let ebitda = 0;
    for (const f of this.firms) {
      const x = f.alive ? f.owners.find(([n]) => n === g)?.[1] ?? 0 : 0;
      if (x > 0) ebitda += x * f.ltmEbitda.reduce((a, e) => a + e, 0);
    }
    return this.bible.investment.groupCapexToEbitda * ebitda - this.groupSpent.reduce((a, s) => a + (s.g === g ? s.x : 0), 0);
  }

  private groupPays(g: string, amount: number) {
    if (this.bible.investment.groupsUnconstrained.includes(g) || amount <= 0) return;
    const fs = this.firms.filter((f) => f.alive && f.owners.some(([n]) => n === g));
    const share = (f: Firm) => f.owners.find(([n]) => n === g)![1];
    const free = fs.map((f) => share(f) * Math.max(0, f.cash - this.cashNeed(f))), F = free.reduce((a, x) => a + x, 0);
    const cash = Math.min(amount, F);
    fs.forEach((f, i) => { if (F > 0) f.cash -= (cash * free[i]) / F; });
    const rest = amount - cash;
    if (rest <= 0) return;
    const e = fs.map((f) => share(f) * Math.max(0, f.ltmEbitda.reduce((a, x) => a + x, 0))), E = e.reduce((a, x) => a + x, 0);
    fs.forEach((f, i) => {
      const a = E > 0 ? (rest * e[i]) / E : rest / fs.length;
      if (a <= 0) return;
      const r = this.termsOf(f.class as PlantClass, f.country, !!f.feed, false, f.node).rate;
      f.loans.push({ balance: a, rate: r, graceEnd: this.tick, end: this.tick + this.bible.capex[f.class as PlantClass].tenorYears * 52, payment: 0, cap: 0 });
    });
  }

  private salarRoom(salar: string): number {
    const l = this.bible.salarLimit[salar];
    if (!l) return Infinity;
    let used = 0;
    for (const f of this.firms) if (f.alive && f.feed?.node === salar) used += f.capacity + (f.building?.cap ?? 0);
    const opened = this.opts.frozenDrivers ? 0 : Math.min(1, this.tick / (52 * l.years));
    return (this.salarCap0.get(salar) ?? 0) + l.headroom * opened - used;
  }

  private tariffRate(importerCountry: string, origin: string): number {
    return this.policy.tariffs[importerCountry]?.[origin] ?? 0;
  }

  private route(from: string, to: string): RouteDef | undefined {
    return this.routeAt.get(from)?.get(to);
  }

  private routeOpen(r: { corridors: string[] }): boolean {
    const closed = this.policy.closedCorridors;
    if (closed.size === 0) return true;
    for (const c of r.corridors) if (closed.has(c)) return false;
    return true;
  }

  private exportBanned(seller: { country: string; node?: string }, c: Commodity, buyerCountry: string): boolean {
    return this.exportRoom(seller, c, buyerCountry) < 1e-9;
  }

  private exportRoom(seller: { country: string; node?: string }, c: Commodity, buyerCountry: string, full = false): number {
    const bans = this.policy.exportBans.get(seller.country);
    if (!bans || buyerCountry === seller.country) return Infinity;
    if (bans.has('ALL')) return 0;
    if (!bans.has(c)) return Infinity;
    if (this.bible.exportBanOpen?.some((o) => o.country === seller.country && o.commodity === c && o.to.includes(buyerCountry))) return Infinity;
    const ex = seller.node === undefined ? undefined : this.banExemptOf(seller.node);
    if (!ex || ex.country !== seller.country || ex.commodity !== c) return 0;
    return full ? ex.capacity : Math.max(0, ex.capacity - (this.exemptUsed.get(seller.node!) ?? 0));
  }

  private exportableShare(cls: PlantClass, node: string, add: number, self?: Firm): number {
    return this.outletShare(cls, node, add, self) * this.banShare(cls, node, add, self);
  }

  private outletShare(cls: PlantClass, node: string, add: number, self?: Firm): number {
    if (cls !== 'mine' || add <= 0) return 1;
    if (this.firms.some((f) => f.alive && f.node === node && this.inputOf(f) === 'ORE')) return 1;
    let lanes = 0, run = 0, made = 0, pipe = 0;
    for (const l of this.lanesFrom.get(node) ?? []) if (this.routeOpen(l) && this.laneGoods.get(l)!.has('ORE')) lanes += this.laneCap(l);
    for (const f of this.firms) {
      if (!f.alive || f.class !== 'mine' || f.node !== node) continue;
      if (!f.idle) { run += f.capacity; made += f.madeHist[f.madeHist.length - 1] ?? 0; }
      if (f !== self) pipe += this.pipeOf(f);
    }
    if (lanes <= 0) return 0;
    const u = run > 0 && made > 0 ? made / run : 1;
    return Math.min(1, Math.max(0, lanes - made - pipe * u) / (add * u));
  }

  banExemptOf(node: string): NonNullable<NodeDef['exportBanExempt']> | undefined {
    const ex = this.banExempt.get(node);
    return ex && (!ex.from || this.tick >= this.tickOf(ex.from)) ? ex : undefined;
  }

  private banShare(cls: PlantClass, node: string, add: number, self?: Firm): number {
    const ex = this.banExemptOf(node);
    const out = OUTPUT_OF[cls]!;
    const country = this.nodeCountry.get(node)!;
    const bans = this.policy.exportBans.get(country), inForce = !!bans && (bans.has(out) || bans.has('ALL'));
    const pending = !bans?.has(out) && this.scheduledBan(country, out);
    if ((pending || inForce) && (!ex || ex.commodity !== out)) return 0;
    if (!ex || ex.commodity !== out || add <= 0) return 1;
    if (!pending && (!bans || !bans.has(out) || bans.has('ALL'))) return 1;
    let taken = 0;
    for (const f of this.firms) if (f.alive && f.node === node && f.class === cls) taken += f.capacity + (f === self ? 0 : f.building?.cap ?? 0);
    return Math.min(1, Math.max(0, ex.capacity - taken) / add);
  }

  private scheduledBan(country: string, c: Commodity): boolean {
    return this.bible.policySchedule.some((e) => e.op === 'setExportBan' && e.args[0] === country && (e.args[1] === c || e.args[1] === 'ALL') && e.args[2] === true
      && (this.scheduleState.get(e.id)?.status ?? 'pending') === 'pending');
  }


  private noteSold(f: Firm, c: Commodity, q: number, price: number, to: string) {
    const credit = c === 'PRODUCT' ? this.creditNow(f) : 0;
    f.cash += (price + credit) * q;
    f.periodProfit += (price + credit) * q;
    const sk = firmKey(f.id, c);
    const sn = this.soldNow.get(sk);
    if (sn) { sn.q += q; sn.v += price * q; sn.to[to] = (sn.to[to] ?? 0) + q; } else this.soldNow.set(sk, { q, v: price * q, to: { [to]: q } });
  }

  step() {
    this.core.attach(this.view());
    this.tick++;
    if (!this.opts.frozenDrivers) this.runPolicyClock();
    this.soldNow.clear();
    this.exemptUsed.clear();
    this.holdRoom.clear();
    this.holdBroke.clear();
    if ((this.tick - 1) % 52 === 0) this.quotaYearEnd();
    const trades: Trade[] = [];
    this.routeCapLeft.clear();
    this.arrive();

    const alive = this.firms.filter((f) => f.alive);
    const pnlMark = this.operatingBooks(alive);
    this.notePrices();
    for (const rs of this.regions) rs.scrapPrice = this.core.bestNetback('SCRAP', rs.def.id, rs.country) ?? -rs.def.disposalCost;
    this.postPrices(alive);

    if (!this.opts.frozenDrivers) for (const rs of this.regions) rs.fleetTarget *= this.growthOf(rs, this.tick);
    const orders = new Map(this.regions.map((rs) => [rs, this.regionOrder(rs)]));
    const bids = this.core.bids();

    const got = new Map<number, number>();
    if (this.planCompliance(alive)) this.recWeek(trades, got);

    const spot = (f: Firm, bid: number) => this.spotBid(f, bid, got);
    const solves = this.core.trade(bids, spot);
    this.lastSolves = solves;
    for (const c of ['PRODUCT', 'REFINED', 'ORE', 'SCRAP'] as const) this.applySolve(solves.find((s) => s.kind === 'realised' && s.c === c)!, trades);
    for (const rs of this.regions) {
      const o = orders.get(rs)!, P = this.tickPrices.get(rs.def.id)!;
      rs.bidLast = o.at(P);
      rs.wantedLast = Math.max(0, o.kept + o.curve(P) + o.channel);
      rs.backlog = Math.max(0, rs.bidLast - rs.servedLast);
      rs.backlogPrice = rs.priceRef = P;
      rs.pSlow += (P - rs.pSlow) / this.bible.marketCore.demandLag;
      const mk = this.core.markets.get(rs.def.id)!;
      rs.refSlow += (this.core.cellP0(mk) / mk.P0 - rs.refSlow) / this.bible.marketCore.demandLag;
      this.deploy(rs, o.curve(P));
    }
    this.tolledTick = 0;
    this.tolledTickEU = 0;
    this.ownUse.clear();
    for (const f of alive) {
      const out = OUTPUT_OF[f.class];
      const sold = out ? this.soldNow.get(firmKey(f.id, out))?.q ?? 0 : 0;
      this.noteSales(f);
      this.produce(f);
      if (f.capacity <= 0) continue;
      if (TOLLERS.has(f.class)) this.processToll(f);
      if (out) this.noteRealised(f, sold);
    }
    for (const rs of this.regions) { rs.scrapInLog.push(rs.scrapIn); if (rs.scrapInLog.length > TREND_WINDOW) rs.scrapInLog.shift(); rs.scrapIn = 0; }
    this.tollOrSell();
    for (const [nodeId, o] of this.outages) {
      if (o.until === this.tick) this.log('shock', `${o.label}: ${nodeId} back to full capacity`);
    }

    for (const rs of this.regions) {
      let retired = 0;
      let mandated = 0;
      rs.collectedLast = 0;
      rs.cohorts = rs.cohorts.filter((c) => {
        if (c.dieAt <= this.tick) { retired += c.amount; return false; }
        return true;
      });
      if (retired > 0) {
        rs.inUse -= retired;
        const { share, priceDriven } = this.collectShare(rs);
        rs.collectShareLast = share;
        rs.collectPriceDrivenLast = priceDriven;
        const collected = retired * share;
        rs.collectedLast = collected;
        rs.scrapInv += collected;
        rs.scrapIn += collected;
        rs.landfill += retired - collected;
        this.cumDissipated += retired - collected;
        mandated = retired * Math.min(share, this.collectionMandateOf(rs));
      }
      this.chargeEprFee(rs, mandated);
    }

    for (const f of alive) {
      const b = f.building;
      if (!b || f.receivership) continue;
      if (b.permitLeft > 0) {
        if (b.permitLeft > 1) { --b.permitLeft; continue; }
        if (b.deferred && this.tick % ENTRY_PERIOD !== 0) continue;
        const fidLoan = this.fid(f), loan = fidLoan !== null && f.cash >= b.cap * (b.capex - fidLoan) - b.grant ? fidLoan : null;
        if (loan === null) {
          if (!b.deferred) this.log('entry', `${f.class} #${f.id} at ${f.node} defers its final investment decision (+${b.cap.toFixed(0)} t/wk permitted)`);
          b.deferred = true;
          continue;
        }
        if (b.deferred) this.log('entry', `${f.class} #${f.id} at ${f.node} takes its deferred final investment decision`);
        b.deferred = false;
        b.loan = b.cap * loan;
        this.startConstruction(f);
        continue;
      }
      if (--b.ticksLeft <= 0) {
        f.capacity += b.cap;
        f.capitalBase += b.base;
        this.log('capacity_online', `${f.class} #${f.id} at ${f.node}: +${b.cap.toFixed(0)} t/wk online`);
        f.building = null;
      }
    }
    {
      const pipes = new Map<string, ReturnType<Sim['classPipe']>>();
      const markets = new Map<string, number | null>();
      for (const f of alive) {
        if (f.class === 'trader' || f.building || f.capacity <= 0) continue;
        const cls = f.class;
        if (f.frozen !== null || f.receivership) continue;
        if (f.outage) continue;
        const step = f.feed ? 0.25 : this.bible.capex[cls].brownfieldShare ?? 0.25;
        const brown = !f.feed && !!this.bible.capex[cls].brownfield, plan = brown && !!this.bible.capex[cls].brownfieldPlan;
        const key = `${cls}|${f.node}`, ops = this.bible.capex[cls].brownfieldOperations?.[f.node] ?? 0;
        const beyond = plan && (this.brownRoom.get(key) ?? 0) <= 1e-9 && (this.brownBeyond.get(key) ?? 0) > 1e-9 &&
          this.firms.filter((g) => g.alive && g.class === cls && g.node === f.node && g.building?.brown).length < ops;
        const room = !plan ? Infinity : beyond ? this.brownBeyond.get(key)! : this.brownRoom.get(key) ?? 0;
        const addCap = f.feed ? Math.min(f.capacity * step, this.salarRoom(f.feed.node)) : Math.min(f.capacity * step, room);
        if (addCap <= 1e-9) continue;
        const mk = cls === 'cellmaker' ? `${cls}|${f.node}` : cls;
        if (!pipes.has(mk)) pipes.set(mk, this.classPipe(cls, f.node));
        const cp = pipes.get(mk)!;
        if (!markets.has(mk)) markets.set(mk, this.additionMarket(cls, f.node));
        const capex = f.feed ? this.projectCapex(cls, f.node, f.feed.node) : this.capexOf(cls, f.node);
        const loan = this.appraiseFed(cls, f.node, f.country, this.costOf(f), this.expectedUtil(cls, [f], cp, markets.get(mk), this.leadWeeks(cls, f.country, !!f.feed, true, f.node)) * this.exportableShare(cls, f.node, addCap), this.paybackTolerance(f.genome.investDrive, cls, f.country), addCap, [f], f.genome.supplyLine, f.feed?.node ?? null, capex, undefined, true, f.owners);
        if (loan === null) continue;
        const equity = addCap * (capex - loan - this.grantOf(cls, f.country));
        if (f.cash <= equity * (2 - f.genome.investDrive)) continue;
        this.startProject(f, addCap, addCap * loan, capex, true);
        if (plan) (beyond ? this.brownBeyond : this.brownRoom).set(key, room - addCap);
        cp.pipe += addCap;
      }
    }

    const pnlNow = this.operatingBooks(alive);
    for (const f of alive) {
      const running = f.capacity > 0;
      if (running) pushLtm(f.ltmEbitda, pnlNow.get(f)! - pnlMark.get(f)!);
      const loanInterest = this.serviceLoans(f);
      if (f.cash < 0 && f.backed) {
        const paid = this.ownerPaid.get(f.id) ?? 0, room = Math.max(0, f.capitalBase * this.capexOfFirm(f) - paid), x = Math.min(-f.cash, room);
        if (x > 0) { f.cash += x; this.ownerPaid.set(f.id, paid + x); this.ownerPaidIn += x; }
      }
      const interest = f.cash < 0 ? (-f.cash * this.bible.finance.hurdleRate) / 52 : 0;
      if (running) pushLtm(f.ltmInterest, interest + loanInterest);
      if (f.cash < 0) {
        f.cash -= interest;
        f.periodProfit -= interest;
        const worth = this.netWorth(f);
        if (worth < 0) { f.alive = false; this.sellEstate(f, worth, null); continue; }
      }
      if ((this.tick + f.id) % COVENANT_TEST !== 0) continue;
      const breach = this.debtOf(f) > 0 && this.debtOf(f) - f.cash > 0 && f.ltmEbitda.length >= LTM ? this.covenantBreach(f) : null;
      if (breach !== null) { this.lenderResponds(f, breach); continue; }
      if (f.amended && this.tick - f.amended.at > COVENANT_TEST * this.bible.finance.covenantAmendment.schedule.length) f.amended = null;
      if (f.frozen !== null) {
        f.frozen = null;
        this.log('credit', `${f.class} #${f.id} at ${f.node} cured its covenant breach: credit restored`, undefined, 'cure');
      }
    }

    if (this.tick % COVENANT_TEST === 0) this.reoffer();

    for (const f of alive) {
      if (!f.alive || f.frozen !== null) continue;
      const excess = f.cash - this.cashNeed(f);
      if (excess <= 0) continue;
      const dividend = (excess * this.bible.finance.hurdleRate) / 52;
      f.cash -= dividend;
      f.periodDividend += dividend;
    }

    if (this.tick % ENTRY_PERIOD === 0) {
      const segments = this.segments();
      for (const [k, all] of segments) {
        const fs = all.some((f) => f.outage) ? all.filter((f) => !f.outage) : all;
        if (fs.length === 0 || fs[0].class === 'trader') continue;
        this.enter(this.templates.get(k)!, fs, fs);
      }
      const templates = [
        ...this.bible.firms,
        ...this.bible.dormantFirms.filter((d) => this.unlocked.has(d.unlockId)),
      ];
      const seen = new Set<string>();
      for (const t0 of templates) {
        const k = `${t0.class}|${t0.node}`;
        if (segments.has(k) || t0.class === 'trader' || seen.has(k)) continue;
        seen.add(k);
        const t = this.templates.get(k) ?? t0;
        this.enter(t, this.firms.filter((x) => x.alive && x.class === t.class && !x.outage));
      }
    }

    if (this.tick % LEARN_PERIOD === 0) {
      for (const f of this.firms.filter((x) => x.alive)) {
        const prevProfit = f.lastProfit;
        f.lastProfit = f.periodProfit;
        f.periodProfit = 0;
        f.lastCharge = f.periodCharge;
        f.periodCharge = 0;
        f.lastDividend = f.periodDividend;
        f.periodDividend = 0;
        if (!this.opts.adapt) continue;
        if (f.trialKey !== null) {
          if (f.lastProfit < prevProfit) {
            f.genome[f.trialKey] = f.trialOld;
          }
          f.trialKey = null;
        }
        if (this.rng.next() < 0.6) {
          const keys = Object.keys(f.genome) as (keyof Genome)[];
          const k = this.rng.pick(keys);
          f.trialKey = k;
          f.trialOld = f.genome[k];
          this.stepGene(f.genome, k, this.rng.range(0.9, 1.1));
          this.clampGenome(f.genome);
        }
      }
    }

    this.core.price(solves);
    this.record(trades);
  }

  private applySolve(s: Solve, trades: Trade[]) {
    const c = s.c as Commodity;
    const into = s.cols.map(() => 0);
    for (const r of s.rows) r.lanes.forEach((li, k) => { into[s.lanes[li].col] += r.f[k]; });
    const life = new Map<string, number>(), contracts = new Map<string, ReturnType<Core['contract']>>();
    if (c === 'PRODUCT') {
      for (const rs of this.regions) {
        const j = s.cols.findIndex((x) => x.id === rs.def.id);
        rs.servedLast = into[j];
        rs.salesNow.clear();
        if (into[j] > 0) life.set(rs.def.id, Math.max(26, Math.round(this.rng.gauss(rs.def.lifeMean, rs.def.lifeSd))));
      }
    }
    for (const r of s.rows) r.lanes.forEach((li, k) => {
      const q = r.f[k];
      if (!(q > 1e-12)) return;
      const lane = s.lanes[li], route = lane.r, col = s.cols[lane.col], to = col.id;
      const buyerCountry = this.nodeCountry.get(to)!, P = this.tickPrices.get(col.m)!;
      const ck = routeKey(route.from, route.to), capWas = this.routeCapLeft.get(ck) ?? this.laneCap(route);
      if (!contracts.has(col.m)) contracts.set(col.m, this.core.contract(col.m, this.tick));
      const ct = contracts.get(col.m)!, Pd = ct ? ct.share * ct.price + (1 - ct.share) * P : P;
      const paid = (col.m === 'ORE' || col.m === 'REFINED-CN') ? this.paidNow[c as ContractCommodity] : null;
      const rs = c === 'PRODUCT' ? this.regionAt(to)! : null;
      const quota = rs ? this.policy.recycledQuota[rs.country] ?? 0 : 0;
      if (r.region) {
        const src = this.regionAt(r.node)!, tr = 1 + this.tariffRate(buyerCountry, src.country);
        src.scrapInv -= q;
        trades.push({ commodity: c, qty: q, price: (P - route.cost) / tr, from: r.node, to, sellerClass: 'region' });
        for (const p of col.parts) {
          const x = (q * p.q) / col.cap;
          if (!(x > 0) || !p.f) continue;
          p.f.cash -= P * x;
          p.f.periodProfit -= P * x;
          this.ship({ c, qty: x, origin: src.country, from: route.from, firm: p.f, region: null, life: 0, unit: P }, route);
          this.notePurchase(p.f, x, route.transit);
        }
      }
      r.firms.forEach((f, i) => {
        const qf = (q * r.offer[i]) / r.cap;
        if (!(qf > 1e-12)) return;
        let moved = 0;
        for (const [origin, qo] of this.invTake(f.inv, c, qf)) {
          const par = route.parity ?? 0, tr = 1 + this.tariffRate(buyerCountry, origin), netback = (P - par - route.cost) / tr;
          const qc = ct ? qo * ct.share : 0;
          if (ct) {
            const nc = (ct.price - par - route.cost) / tr;
            this.noteSold(f, c, qc, nc, to);
            trades.push({ commodity: c, qty: qc, price: nc, from: f.node, to, sellerClass: f.class, contract: true });
          }
          this.noteSold(f, c, qo - qc, netback, to);
          trades.push({ commodity: c, qty: qo - qc, price: netback, from: f.node, to, sellerClass: f.class });
          if (paid) { paid.q += qo; paid.v += Pd * qo; }
          moved += qo;
          if (rs) {
            let lot: QuotaLot | undefined;
            if (quota > 0) {
              this.quotaPlace(f, qo, quota);
              lot = { region: rs, origin, q: qo, price: netback, ship: null, cohort: null };
              const lots = this.quotaLots.get(f);
              if (lots) lots.push(lot); else this.quotaLots.set(f, [lot]);
            }
            rs.salesNow.set(f, (rs.salesNow.get(f) ?? 0) + qo);
            this.ship({ c, qty: qo, origin, from: route.from, firm: null, region: rs, life: life.get(to)!, unit: P, lot }, route);
            continue;
          }
          for (const p of col.parts) {
            const x = (qo * p.q) / col.cap;
            if (!(x > 0)) continue;
            if (!p.f) { this.cumDissipated += x; continue; }
            p.f.cash -= (Pd - par) * x;
            p.f.periodProfit -= (Pd - par) * x;
            this.ship({ c, qty: x, origin, from: route.from, firm: p.f, region: null, life: 0, unit: Pd - par }, route);
            if (p.f.class === 'cellmaker') {
              const rec = f.class === 'recycler';
              this.noteIntake(p.f, x, rec);
              if (!rec && this.holdRoom.has(p.f)) {
                const left = this.holdRoom.get(p.f)! - x;
                this.holdRoom.set(p.f, left);
                if (left < -1e-9) this.auditOf(p.f).excess += Math.min(x, -left);
              }
            }
            this.notePurchase(p.f, x, route.transit);
          }
        }
        if (Math.abs(moved - qf) > 1e-9 * Math.max(1, qf)) throw new Error(`core: ${f.class} #${f.id} shipped ${moved} of ${qf} t of ${c}`);
      });
      this.routeCapLeft.set(ck, capWas - q);
      if (this.exportRoom({ country: this.nodeCountry.get(route.from)!, node: route.from }, c, buyerCountry, true) !== Infinity) this.exemptUsed.set(route.from, (this.exemptUsed.get(route.from) ?? 0) + q);
    });
  }

  private postPrices(firms: Firm[]) {
    this.postTollFees(firms);
  }

  private postTollFees(firms: Firm[]) {
    this.tollFee.clear();
    for (const cls of TOLLERS) {
      const running = firms.filter((f) => f.alive && !f.idle && f.class === cls && f.capacity > 0);
      if (!running.length) continue;
      const inC = INPUT_OF[cls]!;
      for (const f of running) {
        const opex = this.costOf(f) * this.yieldOf(cls);
        const fee = opex * 1.01;
        const openGross = this.scrapReservation(f) + opex - this.askOf(f, inC);
        this.tollFee.set(f, { fee, first: fee > openGross });
      }
    }
  }

  private noteRealised(f: Firm, sold: number) {
    const tolled = TOLLERS.has(f.class) ? f.madeHist[f.madeHist.length - 1] - (this.ownUse.get(f) ?? 0) * this.yieldOf(f.class) : 0;
    const q = sold + tolled;
    f.soldHist.push({ q, cap: f.capacity * this.outPerCap(f.class) });
    if (f.soldHist.length > LTM) f.soldHist.shift();
  }

  private noteSales(f: Firm) {
    const out = OUTPUT_OF[f.class];
    let log = this.saleLog.get(f);
    for (const c of f.class === 'trader' ? TRADED : [out!]) {
      const sn = this.soldNow.get(firmKey(f.id, c));
      if (!sn) continue;
      if (!log) this.saleLog.set(f, (log = []));
      log.push({ tick: this.tick, c, q: sn.q, v: sn.v, to: sn.to });
    }
    while (log?.length && log[0].tick < this.tick + 1 - HORIZON_MAX) log.shift();
  }

  private produce(f: Firm) {
    if (f.class === 'trader') {
      let holdCost = 0;
      for (const c of TRADED) {
        const held = this.invGet(f.inv, c);
        if (held > 0) holdCost += (held * this.price(c) * this.bible.finance.hurdleRate) / 52;
      }
      f.periodProfit -= holdCost;
      f.periodCharge += holdCost;
      return;
    }
    const charge = this.capitalCharge(f) * f.capitalBase;
    f.periodProfit -= charge;
    f.periodCharge += charge;
    if (f.capacity <= 0) return;
    const inputC = this.inputOf(f);
    const outC = OUTPUT_OF[f.class]!;
    const yieldOf = this.outPerCap(f.class);
    const opex = this.costOf(f);
    if (f.receivership) { pushWindow(f.madeHist, 0); return; }
    const cls = f.class as PlantClass, id = this.bible.idling, band = this.band[cls];
    if (f.idle && f.outage) {
      if (f.outage.endWeek === null || this.tick < f.outage.endWeek || this.opts.frozenDrivers) {
        this.idleCost(f, id.care / 52);
        pushWindow(f.madeHist, 0);
        return;
      }
      this.log('idle', `${f.class} #${f.id} at ${f.node}: outage over (${f.outage.reason}), the restart decision resumes`);
      f.outage = null;
    }
    const r = this.core.bandReading(f, this.horizonOf(f), this.tick + 1);
    if (f.idle) {
      this.idleCost(f, id.care / 52);
      if (f.restartLeft === 0) {
        if (r.X > band.h * opex && r.lr > band.h * opex && (!inputC || this.fundsInput(f, inputC, this.core.u0Of(f)))) {
          this.idleCost(f, id.restart[cls]);
          f.restartLeft = Math.max(1, id.restartWeeks[cls]);
          this.log('idle', `${f.class} #${f.id} at ${f.node} decides to restart (output in ${f.restartLeft} weeks)`);
        }
        pushWindow(f.madeHist, 0);
        return;
      }
      if (--f.restartLeft > 0) { pushWindow(f.madeHist, 0); return; }
      f.idle = false;
      f.zeroTicks = 0;
      this.log('idle', `${f.class} #${f.id} at ${f.node} restarts`);
      pushWindow(f.madeHist, 0);
      return;
    }
    const tolling = TOLLERS.has(f.class) ? this.tollQueued(f) : 0;
    const trigger = (f.backed ? band.l : band.l0) * opex;
    const h = this.horizonOf(f), noBuyer = f.soldHist.length >= h && f.soldHist.slice(-h).every((x) => x.q < 1e-9);
    if (tolling < 1e-9 && r.X < trigger && (cls === 'mine' || noBuyer || r.lr < trigger)) { this.goIdle(f, 'expected margin below its idling trigger'); return; }
    const F = this.fixedCost(f);
    f.cash -= F;
    f.periodProfit -= F;
    const vOpex = this.varOpex(f);
    const T = this.bible.t0Table, cover = T.cover[T.shelfCover[cls]];
    const E = this.core.expected(f), shelf = this.invGet(f.inv, outC), tau = this.bible.marketCore.tauShelf;
    let plan = E + (((cover.low + cover.high) / 2) * E - shelf) / tau;
    if (cls === 'mine' || cls === 'refiner') {
      const Q = this.core.plan(f), base = cls === 'mine' ? Q : Math.min(Q, E);
      plan = Math.min(Math.max(Q, E + (cover.low * Q - shelf) / tau), E + (cover.high * base - shelf) / tau);
    }
    const dso = f.class === 'mine' ? this.core.dso(f) : null;
    let want = Math.min(Math.max(0, this.capOf(f) - tolling) * yieldOf + (dso?.q ?? 0), Math.max(0, plan));
    if (f.frozen !== null) want = Math.min(want, Math.max(0, f.cash - f.frozen) / vOpex);
    if (want < 1e-9) { pushWindow(f.madeHist, 0); return; }
    if (!inputC) {
      f.zeroTicks = 0;
      this.invAdd(f.inv, outC, f.country, want);
      this.cumExtracted += want / yieldOf;
      this.cumConversionLoss += want / yieldOf - want;
      this.cumOutput[f.class] += want;
      const shipped = dso ? Math.max(0, want - this.capOf(f) * yieldOf) * dso.add : 0;
      f.cash -= want * vOpex + shipped;
      f.periodProfit -= want * vOpex + shipped;
      pushWindow(f.madeHist, want);
      return;
    }
    const use = Math.min(this.invGet(f.inv, inputC), want / yieldOf);
    if (use < 1e-9) {
      pushWindow(f.madeHist, 0);
      const coming = this.movingOf(f, inputC);
      if (coming > 1e-9 && coming >= (this.expectedOutput(f, this.capOf(f)) / yieldOf) * f.genome.targetCover) return;
      if (tolling < 1e-9 && ++f.zeroTicks >= f.genome.targetCover) this.goIdle(f, 'starved of input');
      return;
    }
    f.zeroTicks = 0;
    const taken = this.invTake(f.inv, inputC, use);
    const ownsScrap = f.class === 'cellmaker' && this.scrapRegionOf.has(f.id);
    for (const [, q] of taken) {
      if (ownsScrap) this.invAdd(f.inv, 'SCRAP', f.country, q * (1 - yieldOf));
      else this.cumConversionLoss += q * (1 - yieldOf);
    }
    this.invAdd(f.inv, outC, f.country, use * yieldOf);
    this.cumOutput[f.class] += use * yieldOf;
    f.cash -= use * yieldOf * vOpex;
    f.periodProfit -= use * yieldOf * vOpex;
    pushWindow(f.madeHist, use * yieldOf);
  }

  private quotaInForce(): boolean {
    for (const k in this.policy.recycledQuota) if (this.policy.recycledQuota[k] > 0) return true;
    return false;
  }

  private quotaPlace(f: Firm, q: number, quota: number) {
    const share = this.quotaShare(f, true), a = this.auditOf(f);
    a.allowed += q;
    if (!this.mayPlace(f, quota)) {
      if (this.mayBreak(f)) a.broke = a.chose = true;
      else a.below += q;
    }
    a.fcLast = this.mayPlace(f, quota) ? Math.max(share, quota) : share;
    this.quotaPlacedMax.set(f, Math.max(this.quotaPlacedMax.get(f) ?? 0, quota));
  }

  private quotaMc(f: Firm): number {
    return this.costOf(f) + this.askOf(f, 'REFINED') / this.yieldOf(f.class);
  }

  private quotaAtStake(f: Firm): number {
    const mc = this.quotaMc(f), left = this.weeksLeftInYear(), close = this.tick + left;
    let atStake = 0;
    for (const lot of this.quotaLots.get(f) ?? []) {
      const q = lot.ship ? (lot.ship.arriveAt >= close ? lot.q : 0) : this.channelLeft(lot, left);
      atStake += Math.max(0, lot.price - mc) * q;
    }
    return atStake;
  }

  private channelLeft(lot: QuotaLot, weeks: number): number {
    const rs = lot.region;
    let ahead = 0;
    for (const c of rs.channel) {
      if (c.lot === lot) return Math.max(0, Math.min(c.amount, ahead + c.amount - weeks * rs.deployedLast));
      ahead += c.amount;
    }
    return 0;
  }

  private quotaHold(f: Firm, want: number): { room: number; broke: boolean } {
    const quota = Math.max(this.quotaPlacedMax.get(f) ?? 0, this.placeQuota(f));
    if (quota <= 0) return { room: Infinity, broke: false };
    const y = this.quotaYtd.get(f) ?? { rec: 0, all: 0 };
    const room = Math.max(0, y.rec / quota - y.all);
    if (want <= room) return { room, broke: false };
    const perT = (this.core.netback(f) - this.costOf(f)) * this.yieldOf(f.class) - this.askOf(f, 'REFINED');
    const fine = this.quotaFined.get(f) === Math.floor((this.tick - 1) / 52) ? 0 : this.bible.policy.recycledQuotaFine;
    if ((want - room) * perT <= this.quotaAtStake(f) + fine) return { room, broke: false };
    this.auditOf(f).broke = true;
    return { room, broke: true };
  }

  private placeQuota(f: Firm): number {
    let quota = 0;
    for (const k in this.policy.recycledQuota) {
      const q = this.policy.recycledQuota[k];
      if (q > quota && this.mayPlace(f, q)) quota = q;
    }
    return quota;
  }

  private mayBreak(f: Firm): boolean {
    const V = this.accessValue.get(f) ?? 0;
    if (V <= 0) return false;
    const fine = this.quotaFined.get(f) === Math.floor((this.tick - 1) / 52) ? 0 : this.bible.policy.recycledQuotaFine;
    return V * this.weeksLeftInYear() > fine + this.quotaAtStake(f) + V * this.leadOf(f);
  }

  private placeableIn(f: Firm, country: string): boolean {
    const q = this.policy.recycledQuota[country] ?? 0;
    return q <= 0 || this.mayPlace(f, q) || this.mayBreak(f);
  }

  private mayPlace(f: Firm, q: number): boolean {
    if (this.quotaShare(f, true) >= q) return true;
    const y = this.quotaYtd.get(f), k = this.offtakes.get(f);
    return (!y || y.all - y.rec <= 1e-9) && (this.recCovered.get(f) ?? 0) >= q && (!k || k.gotY >= k.dueY - 1e-6);
  }

  private weeksLeftInYear(): number {
    return 52 - ((this.tick - 1) % 52);
  }

  private lawShare(e: ScheduledMeasure): number {
    return (e.args.at(-1) as number) * (this.art8.get(e.id) ?? 1);
  }

  private plannedQuota(country: string): number {
    let q = this.policy.recycledQuota[country] ?? 0;
    for (const e of this.bible.policySchedule) {
      if (e.op !== 'setRecycledQuota' || e.args[0] !== country || this.scheduleState.has(e.id)) continue;
      const at = this.tickOf(e.date);
      if (at > this.tick && at - this.tick <= 52) q = Math.max(q, this.lawShare(e));
    }
    return q;
  }

  private recPrice(node: string): number {
    const o = this.bible.finance.recycledOfftake, P = this.core.marketAt('REFINED', node)!.P;
    return P * (1 - o.slackDiscount) + this.rec.sigma * P * (o.slackDiscount + o.quotaValue);
  }

  private quotaNodes(markets: Map<string, [number, number]>, sales = (f: Firm) => this.core.expected(f)): Map<string, { w: number; wq: number; nb: number; q: number; qNow: number; E: number; Ec: number }> | null {
    const ex = this.lastSolves.find((s) => s.kind === 'expected' && s.c === 'PRODUCT');
    if (!ex) return null;
    const nodes = new Map<string, { w: number; wq: number; nb: number; q: number; qNow: number; E: number; Ec: number }>();
    for (const l of ex.lanes) {
      if (!l.open || !(l.w > 0)) continue;
      const x = nodes.get(l.r.from) ?? { w: 0, wq: 0, nb: 0, q: 0, qNow: 0, E: 0, Ec: 0 };
      x.w += l.w;
      const q = markets.get(l.r.to);
      if (q !== undefined) { x.wq += l.w; x.nb += l.w * l.nb; x.q = Math.max(x.q, q[0]); x.qNow = Math.max(x.qNow, q[1]); }
      nodes.set(l.r.from, x);
    }
    for (const f of this.firms) {
      const x = f.alive && f.class === 'cellmaker' ? nodes.get(f.node) : undefined;
      if (!x) continue;
      const E = sales(f);
      x.E += E;
      if (this.offtakes.has(f)) x.Ec += E;
    }
    return nodes;
  }

  private quotaBase(f: Firm, weeks: number): { base: number; T: number; cv: number } {
    const ym = this.yieldOf('cellmaker');
    const rate = (this.recIntake.get(f)?.all ?? 0) / LTM;
    let growth = this.core.useGrowth([this.core.marketOf('REFINED', f.node)], weeks);
    const x = this.recIntake.get(f);
    if (growth === 1 && x && x.all > 1e-12 && x.slow > 1e-12) {
      const fast = x.all / (LTM * (1 - (1 - 1 / LTM) ** this.tick)), slow = x.slow / (2 * LTM * (1 - (1 - 1 / (2 * LTM)) ** this.tick));
      growth = (fast / slow) ** (weeks / LTM);
    }
    const base = rate * growth;
    const cv = 2 * Math.sqrt(this.wkIntake.get(f)?.v ?? 0);
    return { base, T: base * (1 - ym) * this.yieldOf('recycler') * (this.tollShare.get(f.id) ?? 0), cv };
  }

  private recCommittable(alive: Firm[]): Map<Firm, number> {
    const out = new Map<Firm, number>(), atNode = new Map<string, number>();
    for (const r of alive) {
      if (r.class !== 'recycler') continue;
      const q = this.recOwnRate.get(r) ?? 0;
      out.set(r, q);
      atNode.set(r.node, (atNode.get(r.node) ?? 0) + q);
    }
    const flow = new Map<string, number>();
    for (const rs of this.regions) {
      if (!rs.scrapInLog.length) return out;
      const F = rs.scrapInLog.reduce((a, x) => a + x, 0) / rs.scrapInLog.length;
      const reach: { node: string; cap: number; w: number }[] = [];
      for (const [node, q] of atNode) {
        const lane = this.route(rs.def.id, node);
        if (!lane || !this.routeOpen(lane) || !this.laneGoods.get(lane)?.has('SCRAP')) continue;
        if (this.exportRoom({ country: rs.country, node: rs.def.id }, 'SCRAP', this.nodeCountry.get(node)!, true) <= 0) continue;
        reach.push({ node, cap: this.laneCap(lane), w: q });
      }
      const W = reach.reduce((a, x) => a + x.w, 0);
      for (const x of reach) flow.set(x.node, (flow.get(x.node) ?? 0) + Math.min(x.cap, F * (W > 0 ? x.w / W : 1 / reach.length)));
    }
    const y = this.yieldOf('recycler');
    for (const [r, q] of out) {
      const all = atNode.get(r.node)!, cap = (flow.get(r.node) ?? 0) * y;
      if (all > cap) out.set(r, (q * cap) / all);
    }
    return out;
  }

  private planCompliance(alive: Firm[]): boolean {
    const o = this.bible.finance.recycledOfftake, tenor = o.tenorYears * 52;
    for (const [f, k] of this.offtakes) if (!f.alive || k.start + tenor <= this.tick) this.offtakes.delete(f);
    const quotas = new Map<string, [number, number]>();
    for (const rs of this.regions) { const q = this.plannedQuota(rs.country); if (q > 0) quotas.set(rs.def.id, [q, this.policy.recycledQuota[rs.country] ?? 0]); }
    const planned = new Map<Firm, number>();
    const planSales = (f: Firm) => {
      let E = planned.get(f);
      if (E === undefined) planned.set(f, (E = Math.max(this.core.expected(f), this.quotaBase(f, LTM + 26).base * this.yieldOf('cellmaker'))));
      return E;
    };
    const nodes = quotas.size ? this.quotaNodes(quotas, planSales) : null;
    if (!nodes) { this.rec = { sigma: 0, cov: Infinity, D: 0, S: 0 }; return this.offtakes.size > 0; }
    this.recCovered.clear();
    this.accessValue.clear();
    this.creditShort.clear();
    type Cand = { f: Firm; x: { w: number; wq: number; nb: number; E: number; Ec: number }; E: number; m: number; V: number };
    const access = (c: Cand) => Math.min(c.E, ((c.x.wq / c.x.w) * c.x.E * c.E) / (c.x.Ec - (this.offtakes.has(c.f) ? c.E : 0) + c.E)) * c.m;
    const cands: Cand[] = [];
    const plans: (Cand & { need: number; at: { q: number; need: number; need0: number }[] })[] = [];
    for (const f of alive) {
      if (f.class !== 'cellmaker' || f.idle || f.capacity <= 0) continue;
      const x = nodes.get(f.node), E = planSales(f);
      if (!x || !(x.wq > 0) || !(E > 0)) continue;
      const c: Cand = { f, x, E, m: x.nb / x.wq - this.core.cost(f), V: 0 };
      const V = (c.V = access(c));
      if (!(V > 0)) continue;
      cands.push(c);
      const { base, T, cv } = this.quotaBase(f, LTM + 26);
      const need0 = Math.max(0, x.q * base - T);
      const P = this.core.marketAt('REFINED', f.node)!.P, prem = Math.max(0, this.recPrice(f.node) - P);
      const short = need0 > 1e-9 ? (V + this.bible.policy.recycledQuotaFine / 52) / need0 : 0;
      this.creditShort.set(f, short);
      const z = short > 0 ? normQuantile(Math.min(CRIT_MAX, short / (short + prem))) : 0;
      const at = [...new Set([x.q, x.qNow])].filter((q) => q > 0).map((q) => {
        const need = Math.max(0, q * base * (1 + z * cv) - T);
        return { q, need, need0: Math.max(0, q * base - T) };
      });
      if (!(at[0].need > 1e-9)) continue;
      plans.push({ ...c, need: at[0].need, at });
    }
    const own = this.recCommittable(alive);
    let S = 0, D = 0;
    for (const r of alive) if (r.class === 'recycler') S += own.get(r) ?? 0;
    for (const p of plans) D += p.need;
    const cov = D > 0 ? S / D : Infinity;
    this.rec = { sigma: o.share * Math.min(1, Math.max(0, (o.coverageAmple - cov) / (o.coverageAmple - o.coverageTight))), cov, D, S };
    const groups: string[] = [];
    const gOf = (node: string) => { let i = groups.indexOf(node); if (i < 0) i = groups.push(node) - 1; return i; };
    for (const p of plans) gOf(p.f.node);
    for (const f of this.offtakes.keys()) gOf(f.node);
    const supplyOf = new Float64Array(1 << groups.length);
    for (const r of alive) {
      if (r.class !== 'recycler') continue;
      let mask = 0;
      groups.forEach((node, i) => {
        const route = this.route(r.node, node);
        if (route && this.routeOpen(route) && !this.exportBanned(r, 'REFINED', this.nodeCountry.get(node)!)) mask |= 1 << i;
      });
      const q = own.get(r) ?? 0;
      for (let G = 1; G < supplyOf.length; G++) if (G & mask) supplyOf[G] += q;
    }
    const committedAt = new Float64Array(groups.length);
    for (const [f, k] of this.offtakes) committedAt[gOf(f.node)] += k.vol;
    const room = (g: number) => {
      let least = Infinity;
      for (let G = 1; G < supplyOf.length; G++) {
        if (!(G & (1 << g))) continue;
        let c = 0;
        for (let i = 0; i < groups.length; i++) if (G & (1 << i)) c += committedAt[i];
        least = Math.min(least, supplyOf[G] - c);
      }
      return least;
    };
    for (const pass of [0, 1]) for (const left = [...plans]; left.length; ) {
      let i = 0;
      for (let j = 1; j < left.length; j++) {
        const a = left[j].V / left[j].need, b = left[i].V / left[i].need;
        if (a > b || (a === b && left[j].f.id < left[i].f.id)) i = j;
      }
      const p = left.splice(i, 1)[0], had = this.offtakes.has(p.f);
      const P = this.core.marketAt('REFINED', p.f.node)!.P, prem = Math.max(0, this.recPrice(p.f.node) - P), g = gOf(p.f.node);
      for (const a of p.at) {
        const need = pass ? a.need : a.need0, want = need - (this.offtakes.get(p.f)?.vol ?? 0);
        if (want <= 1e-9) { this.recCovered.set(p.f, Math.max(this.recCovered.get(p.f) ?? 0, a.q)); break; }
        if (p.V < need * prem) continue;
        if (want > room(g) + 1e-9) continue;
        let k = this.offtakes.get(p.f);
        if (!k) {
          this.offtakes.set(p.f, (k = { start: this.tick, q: a.q, vol: 0, due: 0, got: 0, dueY: 0, gotY: 0 }));
          this.signed++;
        }
        k.vol += want;
        k.q = Math.max(k.q, a.q);
        this.recCovered.set(p.f, Math.max(this.recCovered.get(p.f) ?? 0, a.q));
        committedAt[g] += want;
        break;
      }
      const have = this.offtakes.get(p.f)?.vol;
      if (have !== undefined) for (const a of p.at) if (have >= a.need0 - 1e-9) this.recCovered.set(p.f, Math.max(this.recCovered.get(p.f) ?? 0, a.q));
      if (!had && have !== undefined) {
        p.x.Ec += p.E;
        for (const c of left) if (c.x === p.x) c.V = access(c);
      }
    }
    for (const c of cands) this.accessValue.set(c.f, access(c));
    return this.offtakes.size > 0;
  }

  private recPe(cls: PlantClass, node: string, out: number): number {
    if (cls !== 'recycler' || !(this.rec.D > 0) || !(out > 0)) return 0;
    const rv = this.bible.policy.recycledContentReview.country, now = this.plannedQuota(rv);
    let next = now;
    for (const e of this.bible.policySchedule) if (e.op === 'setRecycledQuota' && e.args[0] === rv && !this.scheduleState.has(e.id)) next = Math.max(next, this.lawShare(e));
    const unmet = Math.max(0, (now > 0 ? (this.rec.D * next) / now : this.rec.D) - this.rec.S);
    const o = this.bible.finance.recycledOfftake, Pe = this.core.markets.get(this.core.marketOf('REFINED', node))!.Pe;
    return Math.min(1, unmet / out) * Pe * (o.share * (o.slackDiscount + o.quotaValue) - o.slackDiscount);
  }

  private recNetback(f: Firm): number {
    if (f.class !== 'recycler' || !(this.rec.D > 0)) return 0;
    const share = this.rec.S > 0 ? Math.min(1, this.rec.D / this.rec.S) : 1;
    return share * (this.recPrice(f.node) - this.core.marketAt('REFINED', f.node)!.P);
  }

  private recWeek(trades: Trade[], got: Map<number, number>) {
    const bids = new Map<Firm, number>();
    for (const [f, k] of this.offtakes) {
      k.due += k.vol;
      k.dueY += k.vol;
      const q = Math.min(k.dueY - k.gotY, Math.max(0, f.cash) / this.recPrice(f.node));
      if (q > 1e-9) bids.set(f, q);
    }
    if (!bids.size) return;
    const s = this.core.recSolve(bids, (n) => this.recPrice(n));
    for (const r of s.rows) r.lanes.forEach((li, k) => {
      const q = r.f[k];
      if (!(q > 1e-12)) return;
      const route = s.lanes[li].r, col = s.cols[s.lanes[li].col], to = col.id;
      const buyerCountry = this.nodeCountry.get(to)!, P = this.recPrice(to);
      r.firms.forEach((f, i) => {
        const qf = (q * r.offer[i]) / r.cap;
        if (!(qf > 1e-12)) return;
        for (const [origin, qo] of this.invTake(f.inv, 'REFINED', qf)) {
          const netback = (P - route.cost) / (1 + this.tariffRate(buyerCountry, origin));
          this.noteSold(f, 'REFINED', qo, netback, to);
          const rs = this.recSales.get(f) ?? { q: 0, v: 0 };
          rs.q += qo; rs.v += netback * qo;
          this.recSales.set(f, rs);
          trades.push({ commodity: 'REFINED', qty: qo, price: netback, from: f.node, to, sellerClass: f.class, offtake: true });
          for (const p of col.parts) {
            const x = (qo * p.q) / col.cap;
            if (!(x > 0) || !p.f) continue;
            p.f.cash -= P * x;
            p.f.periodProfit -= P * x;
            this.ship({ c: 'REFINED', qty: x, origin, from: route.from, firm: p.f, region: null, life: 0, unit: P }, route);
            this.noteIntake(p.f, x, true);
            this.notePurchase(p.f, x, route.transit);
            got.set(p.f.id, (got.get(p.f.id) ?? 0) + x);
            const c = this.offtakes.get(p.f)!;
            c.got += x;
            c.gotY += x;
          }
        }
      });
      const ck = routeKey(route.from, route.to);
      this.routeCapLeft.set(ck, (this.routeCapLeft.get(ck) ?? this.laneCap(route)) - q);
      if (this.exportRoom({ country: this.nodeCountry.get(route.from)!, node: route.from }, 'REFINED', buyerCountry, true) !== Infinity) this.exemptUsed.set(route.from, (this.exemptUsed.get(route.from) ?? 0) + q);
    });
  }

  private reviewRecycledContent() {
    const rv = this.bible.policy.recycledContentReview;
    let own = 0, running = 0, pipeline = 0;
    const firstOn = Math.min(...this.bible.policySchedule.filter((e) => e.op === 'setRecycledQuota' && e.args[0] === rv.country && !this.scheduleState.has(e.id)).map((e) => this.tickOf(e.date)));
    for (const f of this.firms) {
      if (!f.alive || f.class !== 'recycler') continue;
      if (!f.idle) { running += f.capacity; own += this.recOwnRate.get(f) ?? 0; }
      if (this.pipeOf(f) > 0 && this.tick + f.building!.permitLeft + f.building!.ticksLeft <= firstOn) pipeline += f.building!.cap;
    }
    const open = (running > 0 ? own / running : this.yieldOf('recycler')) * (running + pipeline) * 52;
    const year = this.yearAt(this.tick);
    const ms = this.regions.filter((rs) => rs.country === rv.country).map((rs) => rs.def.id);
    const nodes = this.quotaNodes(new Map(ms.map((id) => [id, [1, 0] as [number, number]])));
    for (const e of this.bible.policySchedule) {
      if (e.op !== 'setRecycledQuota' || e.args[0] !== rv.country || this.scheduleState.has(e.id)) continue;
      const Y = this.yearAt(this.tickOf(e.date)), share = e.args.at(-1) as number;
      const plants: { base: number; T: number }[] = [];
      for (const f of this.firms) {
        const x = f.alive && f.class === 'cellmaker' && !f.idle && f.capacity > 0 ? nodes?.get(f.node) : undefined;
        if (x && x.wq > 0) plants.push(this.quotaBase(f, LTM + 52 * (Y - year) - 26));
      }
      const net = (s: number) => plants.reduce((a, p) => a + Math.max(0, s * p.base - p.T), 0) * 52;
      let s = share;
      if (net(share) > open) {
        let lo = 0;
        for (let i = 0; i < 60; i++) { const mid = (lo + s) / 2; if (net(mid) > open) s = mid; else lo = mid; }
        s = lo;
      }
      const k = s / share, gross = plants.reduce((a, p) => a + share * p.base, 0) * 52;
      this.log('policy', `Art. 8(5) review: recycled lithium forecast for ${Y - 1} ${(open / 1000).toFixed(1)} kt traded against ${(net(share) / 1000).toFixed(1)} kt the ${e.label} needs beyond the plants' toll returns (${(gross / 1000).toFixed(1)} kt in all): ${k < 1 ? `target revised to ${(s * 100).toFixed(1)} %` : 'target kept'}`);
      if (k < 1) this.art8.set(e.id, k);
    }
  }

  private quotaPrepWindow(): boolean {
    return this.quotaPrepYear() !== null;
  }

  private quotaPrepYear(): number | null {
    for (const e of this.bible.policySchedule) {
      if (e.op !== 'setRecycledQuota' || this.scheduleState.has(e.id)) continue;
      const at = this.tickOf(e.date);
      if (at > this.tick && at - this.tick <= 52) return this.bible.startYear + Math.floor((at - 1) / 52);
    }
    return null;
  }

  private quotaShare(f: Firm, place = false): number {
    const y = this.quotaYtd.get(f);
    if (y && y.all > 1e-9 && (!place || y.all - y.rec > 1e-9)) return y.rec / y.all;
    return place ? 0 : this.quotaLastShare.get(f) ?? 0;
  }

  private quotaYearEnd() {
    const year = this.bible.startYear + Math.floor((this.tick - 1) / 52);
    const closing = Math.floor((this.tick - 1) / 52) - 1;
    let fined = 0, plants = 0, back = 0, stock = 0, left = 0;
    for (const [f, q] of this.quotaPlacedMax) {
      const share = this.quotaShare(f);
      const a = this.auditOf(f, year - 1);
      a.closing = share;
      a.qMax = q;
      a.gone = !f.alive;
      const y = this.quotaYtd.get(f);
      a.deliberate = share < q && (a.chose || (a.excess > 1e-9 && !!y && y.rec / Math.max(1e-9, y.all - a.excess) >= q - 1e-9));
      if (share >= q || a.gone) continue;
      const w = this.quotaWithdraw(f);
      a.withdrawn = w.back + w.stock;
      a.fromStock = w.stock;
      a.inFleet = w.inFleet;
      a.retired = w.retired;
      back += w.back;
      stock += w.stock;
      left += w.inFleet;
      plants++;
      if (this.quotaFined.get(f) === closing) continue;
      this.quotaFined.set(f, closing);
      f.cash -= this.bible.policy.recycledQuotaFine;
      f.periodProfit -= this.bible.policy.recycledQuotaFine;
      a.fines += this.bible.policy.recycledQuotaFine;
      fined++;
    }
    if (fined) this.log('quota', `recycled quota, ${year - 1} closed: ${fined} cell plant${fined > 1 ? 's' : ''} below the quota for the year, fined $${this.bible.policy.recycledQuotaFine}`);
    if (plants) this.log('quota', `recycled quota, ${year - 1} closed: ${(back + stock).toFixed(0)} t of cells from ${plants} cell plant${plants > 1 ? 's' : ''} below the quota still in the supply chain withdrawn from the market (${back.toFixed(0)} t in transit, ${stock.toFixed(0)} t in the channel's stock), sales refunded; ${left.toFixed(0)} t already in use left in the fleet (no recall, fine only)`);
    let due = 0, got = 0;
    for (const k of this.offtakes.values()) { due += k.dueY; got += k.gotY; k.dueY = 0; k.gotY = 0; }
    if (due - got > 1e-6) this.log('quota', `recycled-content commitments, ${year - 1}: the REFINED-REC market delivered ${got.toFixed(0)} of ${due.toFixed(0)} t committed`);
    this.quotaPlacedMax.clear();
    this.quotaLots.clear();
    for (const [f, y] of this.quotaYtd) if (y.all > 1e-9) this.quotaLastShare.set(f, y.rec / y.all);
    const carry = this.quotaPrepYear() === year && !this.quotaInForce() ? this.quotaPrep : new Map<Firm, { rec: number; all: number }>();
    this.quotaYtd = new Map();
    this.quotaPrep = new Map();
    for (const [f, c] of carry) {
      if (!f.alive) continue;
      this.quotaYtd.set(f, { ...c });
      const a = this.auditOf(f);
      a.rec += c.rec;
      a.all += c.all;
    }
  }

  private quotaWithdraw(f: Firm): { back: number; stock: number; inFleet: number; retired: number } {
    let back = 0, stock = 0, inFleet = 0, retired = 0;
    const dropped = new Set<Shipment>();
    for (const lot of this.quotaLots.get(f) ?? []) {
      if (!lot.ship) {
        const rs = lot.region, c = rs.channel.find((x) => x.lot === lot);
        const q = c ? c.amount : 0;
        if (c && q > 0) {
          rs.channel.splice(rs.channel.indexOf(c), 1);
          rs.channelQ -= q;
          this.invAdd(f.inv, 'PRODUCT', lot.origin, q);
          f.cash -= lot.price * q;
          f.periodProfit -= lot.price * q;
          stock += q;
        }
        if (!lot.cohort || lot.cohort.dieAt >= this.tick) inFleet += lot.q - q;
        else retired += lot.q - q;
        continue;
      }
      const q = lot.ship.qty;
      dropped.add(lot.ship);
      this.invAdd(f.inv, 'PRODUCT', lot.origin, q);
      f.cash -= lot.price * q;
      f.periodProfit -= lot.price * q;
      back += q;
    }
    if (dropped.size) this.shipments = this.shipments.filter((s) => !dropped.has(s));
    return { back, stock, inFleet, retired };
  }

  private auditOf(f: Firm, year = this.bible.startYear + Math.floor(Math.max(0, this.tick - 1) / 52)) {
    let y = this.quotaAudit.get(year);
    if (!y) this.quotaAudit.set(year, (y = new Map()));
    let a = y.get(f.id);
    if (!a) y.set(f.id, (a = { rec: 0, all: 0, allowed: 0, below: 0, placed: 0, placedQ: 0, kept: 0, fines: 0, closing: null, qMax: 0, withdrawn: 0, fromStock: 0, inFleet: 0, retired: 0, gone: false, fcLast: null, broke: false, excess: 0, deliberate: false, chose: false }));
    return a;
  }

  private noteIntake(f: Firm, q: number, recycled: boolean) {
    const r = recycled ? q : 0;
    const w = this.wkIntake.get(f) ?? { cur: 0, prev: 0, v: 0, n: 0 };
    w.cur += q;
    this.wkIntake.set(f, w);
    const x = this.recIntake.get(f) ?? { all: 0, rec: 0, slow: 0 };
    x.all += q;
    x.rec += r;
    x.slow += q;
    this.recIntake.set(f, x);
    const y = this.quotaYtd.get(f) ?? { rec: 0, all: 0 };
    y.all += q;
    y.rec += r;
    this.quotaYtd.set(f, y);
    if (this.quotaPrepWindow()) {
      const p = this.quotaPrep.get(f) ?? { rec: 0, all: 0 };
      p.all += q;
      p.rec += r;
      this.quotaPrep.set(f, p);
    }
    const a = this.auditOf(f);
    a.all += q;
    a.rec += r;
  }

  private tollQueued(f: Firm): number {
    let q = 0;
    for (const lot of this.tollStore.get(f) ?? []) q += lot.qty;
    return q;
  }

  private processToll(f: Firm) {
    const y = this.yieldOf(f.class);
    const opexOut = this.varOpex(f);
    this.ownUse.set(f, f.madeHist[f.madeHist.length - 1] / y);
    const own = f.madeHist[f.madeHist.length - 1];
    const r = this.recOwnRate.get(f);
    this.recOwnRate.set(f, r === undefined ? own : r + (own - r) / LTM);
    const lots = this.tollStore.get(f);
    if (!lots?.length) return;
    let cap = this.capOf(f);
    let made = 0;
    const keep: TollLot[] = [];
    for (const lot of lots) {
      const route = this.route(f.node, lot.owner.node);
      if (!lot.owner.alive || !route) { this.invAdd(f.inv, INPUT_OF[f.class]!, lot.origin, lot.qty); continue; }
      const q = Math.min(lot.qty, cap);
      if (q > 1e-9) {
        cap -= q;
        const opex = opexOut * q * y;
        f.cash += lot.fee * q - opex;
        f.periodProfit += lot.fee * q - opex;
        const tariff = lot.tariff * (lot.fee + lot.basis) * q;
        const back = route.cost * q * y;
        lot.owner.cash -= lot.fee * q + back + tariff;
        lot.owner.periodProfit -= lot.fee * q + back + tariff;
        const unit = ((lot.fee + lot.basis) / y) * (1 + lot.tariff) + route.cost;
        this.ship({ c: 'REFINED', qty: q * y, origin: f.country, from: f.node, firm: lot.owner, region: null, life: 0, unit }, route);
        this.noteIntake(lot.owner, q * y, true);
        this.cumConversionLoss += q * (1 - y);
        this.cumOutput[f.class] += q * y;
        made += q * y;
        if (lot.owner.country === 'EU') this.tolledTickEU += q * y;
        lot.qty -= q;
      }
      if (lot.qty > 1e-9) keep.push(lot);
    }
    this.tollStore.set(f, keep);
    this.tolledTick += made;
    f.madeHist[f.madeHist.length - 1] += made;
  }

  private tollOrSell() {
    const y = this.yieldOf('recycler');
    for (const [r, lots] of this.tollStore) {
      if (r.alive) continue;
      for (const lot of lots) {
        if (lot.owner.alive) this.invAdd(lot.owner.inv, INPUT_OF[r.class]!, lot.origin, lot.qty);
        else this.cumDissipated += lot.qty;
      }
      this.tollStore.delete(r);
    }
    const room = new Map<Firm, number>();
    if (this.tollFee.size) {
      const coming = new Map<Firm, number>();
      for (const sh of this.shipments) if (sh.toll) coming.set(sh.toll.plant, (coming.get(sh.toll.plant) ?? 0) + sh.qty);
      for (const [r, o] of this.tollFee) {
        if (!r.alive) continue;
        const y = this.yieldOf(r.class), inC = INPUT_OF[r.class]!;
        const own = o.first ? 0 : Math.max(this.ownUse.get(r) ?? 0, Math.min(this.invGet(r.inv, inC), this.core.expected(r) / y));
        room.set(r, Math.max(0, this.capOf(r) - this.tollQueued(r) - (coming.get(r) ?? 0) - own));
      }
    }
    for (const f of this.firms) {
      if (!f.alive || f.class !== 'cellmaker') continue;
      let left = this.invGet(f.inv, 'SCRAP');
      if (left < 1e-9) continue;
      const rs = this.scrapRegionOf.get(f.id);
      const sale = rs ? rs.scrapPrice : 0;
      const C = this.creditShort.get(f), fill = Math.min(1, this.rec.cov);
      const credit = C === undefined ? 0 : fill * Math.max(0, this.recPrice(f.node) - this.core.marketAt('REFINED', f.node)!.P) + (1 - fill) * C;
      const ask = this.askOf(f, 'REFINED') + credit;
      const offers: { r: Firm; fee: number; out: RouteDef; cost: number }[] = [];
      for (const [r, o] of this.tollFee) {
        if ((room.get(r) ?? 0) < 1e-9 || this.exportBanned(f, 'SCRAP', r.country)) continue;
        const out = this.route(f.node, r.node);
        const back = this.route(r.node, f.node);
        if (!out || !back || !this.routeOpen(out) || !this.routeOpen(back)) continue;
        offers.push({ r, fee: o.fee, out, cost: (o.fee + out.cost + sale) / y + back.cost });
      }
      offers.sort((a, b) => a.cost - b.cost);
      const s0 = this.tollShare.get(f.id) ?? 0, share = s0 + ((offers.length && offers[0].cost < ask ? 1 : 0) - s0) / this.bible.marketCore.tauShelf;
      this.tollShare.set(f.id, share);
      let toll = left * share;
      for (const o of offers) {
        if (toll < 1e-9) break;
        const capKey = routeKey(f.node, o.r.node);
        const capLeft = this.routeCapLeft.get(capKey) ?? this.laneCap(o.out);
        const q = Math.min(toll, room.get(o.r)!, capLeft, Math.max(0, f.cash) / Math.max(1, o.fee + o.out.cost));
        if (q < 1e-9) continue;
        room.set(o.r, room.get(o.r)! - q);
        this.routeCapLeft.set(capKey, capLeft - q);
        f.cash -= o.out.cost * q;
        f.periodProfit -= o.out.cost * q;
        for (const [origin, qo] of this.invTake(f.inv, 'SCRAP', q)) {
          this.ship({ c: 'SCRAP', qty: qo, origin, from: f.node, firm: f, region: null, life: 0, unit: sale, toll: { plant: o.r, owner: f, fee: o.fee, basis: o.out.cost, tariff: 0 } }, o.out);
        }
        left -= q;
        toll -= q;
      }
      if (left < 1e-9 || !rs) continue;
      this.invTake(f.inv, 'SCRAP', left);
      rs.scrapInv += left;
      rs.scrapIn += left;
      f.cash += rs.scrapPrice * left;
      f.periodProfit += rs.scrapPrice * left;
    }
  }

  private ship(s: Omit<Shipment, 'arriveAt' | 'transit' | 'cost' | 'corridors'>, route: RouteDef) {
    if (route.transit <= 0) { this.deliver(s); return; }
    const sh = { ...s, arriveAt: this.tick + route.transit, transit: route.transit, cost: route.cost, corridors: route.corridors };
    this.shipments.push(sh);
    if (s.lot) s.lot.ship = sh;
    this.addMoving(s, s.qty);
  }

  private deliver(s: Pick<Shipment, 'c' | 'qty' | 'origin' | 'firm' | 'region' | 'life' | 'toll' | 'lot'>) {
    if (s.toll) {
      const { plant, owner } = s.toll;
      if (plant.alive && owner.alive) {
        let lots = this.tollStore.get(plant);
        if (!lots) this.tollStore.set(plant, (lots = []));
        lots.push({ owner, qty: s.qty, origin: s.origin, fee: s.toll.fee, basis: s.toll.basis, tariff: s.toll.tariff });
      } else if (plant.alive) this.invAdd(plant.inv, s.c, s.origin, s.qty);
      else if (owner.alive) this.invAdd(owner.inv, s.c, s.origin, s.qty);
      else this.cumDissipated += s.qty;
      return;
    }
    if (s.firm) { this.invAdd(s.firm.inv, s.c, s.origin, s.qty); return; }
    const rs = s.region!;
    rs.channel.push({ amount: s.qty, life: s.life, lot: s.lot });
    rs.channelQ += s.qty;
    if (s.lot) s.lot.ship = null;
  }

  private destOf(s: Shipment): string {
    return s.toll ? s.toll.plant.node : s.firm ? s.firm.node : s.region!.def.id;
  }

  private arrive() {
    this.reroutedTick = 0;
    this.pathCache.clear();
    const keep: Shipment[] = [];
    for (const s of this.shipments) {
      if (!this.routeOpen(s) && !this.reroute(s)) { s.arriveAt++; keep.push(s); continue; }
      if (s.arriveAt <= this.tick) this.deliver(s);
      else keep.push(s);
    }
    this.shipments = keep;
    this.tallyMoving();
  }

  private reroute(s: Shipment): boolean {
    const to = this.destOf(s);
    const path = this.openPath(s.from, to, s.c);
    if (!path) return false;
    const remaining = Math.max(0, s.arriveAt - this.tick);
    const sailed = s.transit - remaining;
    let closedFor = 0;
    for (const c of s.corridors) {
      const at = this.closedAt.get(c);
      if (at !== undefined) closedFor = Math.max(closedFor, this.expectedClosure(this.tick - at));
    }
    const waitTicks = remaining + closedFor;
    const rerouteTicks = sailed + path.transit;
    const freight = (s.transit > 0 ? (s.cost * sailed) / s.transit : 0) + path.cost;
    const carry = (s.unit * this.bible.finance.hurdleRate) / 52;
    if (freight >= carry * (waitTicks - rerouteTicks)) return false;
    if (s.firm) {
      const pay = freight * s.qty;
      if (s.firm.cash < pay) return false;
      s.firm.cash -= pay;
      s.firm.periodProfit -= pay;
    }
    s.arriveAt = this.tick + rerouteTicks;
    s.transit = rerouteTicks;
    s.cost = path.cost;
    s.corridors = path.corridors;
    this.reroutedTick += s.qty;
    return true;
  }

  private expectedClosure(e: number): number {
    let n = 0, sum = 0;
    for (const d of this.closureHistory) if (d > e) { n++; sum += d - e; }
    return n > 0 ? sum / n : e;
  }

  private openPath(from: string, to: string, c: Commodity): Path | null {
    const key = `${routeKey(from, to)}:${c}`;
    const hit = this.pathCache.get(key);
    if (hit !== undefined) return hit;
    const best = new Map<string, Path>([[from, { cost: 0, transit: 0, corridors: [] }]]);
    const done = new Set<string>();
    for (;;) {
      let u: string | null = null;
      for (const [n, p] of best) if (!done.has(n) && (u === null || p.cost < best.get(u)!.cost)) u = n;
      if (u === null || u === to) break;
      done.add(u);
      const pu = best.get(u)!;
      for (const r of this.lanesFrom.get(u) ?? []) {
        if (!this.routeOpen(r) || !this.laneGoods.get(r)!.has(c)) continue;
        const prev = best.get(r.to);
        if (prev === undefined || pu.cost + r.cost < prev.cost) {
          best.set(r.to, { cost: pu.cost + r.cost, transit: pu.transit + r.transit, corridors: [...pu.corridors, ...r.corridors] });
        }
      }
    }
    const res = from === to ? null : best.get(to) ?? null;
    this.pathCache.set(key, res);
    return res;
  }

  private tallyMoving() {
    this.moving = new Map();
    for (const s of this.shipments) if (this.routeOpen(s)) this.addMoving(s, s.qty);
  }

  private addMoving(s: Pick<Shipment, 'firm' | 'region' | 'c'>, q: number) {
    const owner = s.firm ?? s.region!;
    let t = this.moving.get(owner);
    if (!t) this.moving.set(owner, (t = {}));
    t[s.c] = (t[s.c] ?? 0) + q;
  }

  private movingOf(owner: Firm | RegionState, c: Commodity): number {
    return this.moving.get(owner)?.[c] ?? 0;
  }

  private record(trades: Trade[]) {
    const price: Record<Commodity, number> = { ORE: 0, REFINED: 0, PRODUCT: 0, SCRAP: 0 };
    const vol: Record<Commodity, number> = { ORE: 0, REFINED: 0, PRODUCT: 0, SCRAP: 0 };
    const flows: Record<string, number> = {};
    let refinedFromRecycling = this.tolledTick;
    let refinedTotal = this.tolledTick;

    const edgeNow = new Map<string, number>();
    let euRefined = this.tolledTickEU, euRefinedRec = this.tolledTickEU;
    let offQ = 0, offV = 0;
    const conQ: Record<ContractCommodity, number> = { ORE: 0, REFINED: 0 }, allQ: Record<ContractCommodity, number> = { ORE: 0, REFINED: 0 };
    for (const t of trades) {
      if ((t.commodity === 'ORE' || t.commodity === 'REFINED') && !t.offtake) {
        allQ[t.commodity] += t.qty;
        if (t.contract) conQ[t.commodity] += t.qty;
      }
      if (t.offtake) { offQ += t.qty; offV += t.price * t.qty; } else if (!t.contract) {
        price[t.commodity] += t.price * t.qty;
        vol[t.commodity] += t.qty;
      }
      const route = this.route(t.from, t.to);
      const tags = route && route.corridors.length ? route.corridors : ['local'];
      for (const tag of tags) flows[tag] = (flows[tag] ?? 0) + t.qty;
      const ek = routeKey(t.from, t.to);
      edgeNow.set(ek, (edgeNow.get(ek) ?? 0) + t.qty);
      if (t.commodity === 'REFINED') {
        refinedTotal += t.qty;
        if (t.sellerClass === 'recycler') refinedFromRecycling += t.qty;
        if (this.nodeCountry.get(t.to) === 'EU') {
          euRefined += t.qty;
          if (t.sellerClass === 'recycler') euRefinedRec += t.qty;
        }
      }
    }
    for (const r of this.bible.routes) {
      const ek = routeKey(r.from, r.to);
      const prev = this.edgeEma.get(ek) ?? 0;
      this.edgeEma.set(ek, prev * 0.92 + (edgeNow.get(ek) ?? 0) * 0.08);
    }
    for (const c of GOODS) price[c] = this.tickPrice(c);
    for (const c of Object.keys(price) as Commodity[]) this.priceHist[c].push(price[c]);
    const marketPrice = Object.fromEntries(this.tickPrices);
    this.reviewDecks();
    const prev = this.metrics[this.metrics.length - 1];
    const realisedPrice = {} as Record<ContractCommodity, number>, contractShare = {} as Record<ContractCommodity, number>;
    for (const c of ['ORE', 'REFINED'] as const) {
      const x = this.paidNow[c];
      realisedPrice[c] = x.q > 1e-9 ? x.v / x.q : prev ? prev.realisedPrice[c] : this.priceHist[c][0];
      contractShare[c] = allQ[c] > 1e-9 ? conQ[c] / allQ[c] : 0;
      x.q = x.v = 0;
    }

    let inFirms = 0;
    for (const f of this.firms) if (f.alive) for (const [, m] of f.inv) for (const [, q] of m) inFirms += q;
    let inUse = 0;
    for (const rs of this.regions) for (const c of rs.cohorts) inUse += c.amount;
    let scrapAtRegions = 0, inChannel = 0;
    for (const rs of this.regions) { scrapAtRegions += rs.scrapInv; inChannel += rs.channelQ; }
    let inTransit = 0, heldInTransit = 0;
    for (const s of this.shipments) { inTransit += s.qty; if (!this.routeOpen(s)) heldInTransit += s.qty; }
    let inToll = 0;
    for (const lots of this.tollStore.values()) for (const lot of lots) inToll += lot.qty;
    const accounted = inFirms + inUse + inChannel + scrapAtRegions + inTransit + inToll + this.cumConversionLoss + this.cumDissipated;
    const massError = this.cumExtracted > 1 ? (this.cumExtracted - accounted) / this.cumExtracted : 0;

    const firmCount: Record<FirmClass, number> = { mine: 0, refiner: 0, cellmaker: 0, recycler: 0, trader: 0 };
    for (const f of this.firms) if (f.alive) firmCount[f.class]++;

    let demandServed = 0, demandWanted = 0, demandWantedPaid = 0, demandBacklog = 0;
    for (const rs of this.regions) { demandServed += rs.servedLast; demandWanted += rs.wantedLast; demandWantedPaid += rs.bidLast; demandBacklog += rs.backlog; }
    let euCells = 0, euCellsRec = 0;
    for (const rs of this.regions) {
      if (rs.country !== 'EU') continue;
      for (const [f, q] of rs.salesNow) {
        const x = this.recIntake.get(f);
        euCells += q;
        if (x && x.all > 1e-9) euCellsRec += (q * x.rec) / x.all;
      }
    }
    for (const x of this.recIntake.values()) { x.all *= 1 - 1 / LTM; x.rec *= 1 - 1 / LTM; x.slow *= 1 - 1 / (2 * LTM); }
    if (this.tick % 13 === 0) {
      for (const w of this.wkIntake.values()) {
        if (w.prev > 0 && w.cur > 0) { const d = (w.cur - w.prev) / ((w.cur + w.prev) / 2); w.v += (d * d - w.v) / Math.min(++w.n, 4); }
        w.prev = w.cur; w.cur = 0;
      }
    }
    for (const x of this.recSales.values()) { x.q *= 1 - 1 / LTM; x.v *= 1 - 1 / LTM; }
    for (const rs of this.regions) {
      const quota = this.policy.recycledQuota[rs.country] ?? 0;
      if (quota <= 0) continue;
      for (const [f, q] of rs.salesNow) {
        const a = this.auditOf(f);
        a.placed += q;
        a.placedQ += q * quota;
      }
    }

    this.metrics.push({
      tick: this.tick, price, marketPrice, flows, firmCount,
      refinedFromRecycling, refinedTotal, refinedTolled: this.tolledTick,
      demandServed, demandWanted, demandWantedPaid, demandBacklog,
      massError, stockInUse: inUse,
      scrapAtRegions,
      landfill: this.cumDissipated,
      euRecycledShare: euRefined > 1e-9 ? euRefinedRec / euRefined : 0,
      euCellsRecycledShare: euCells > 1e-9 ? euCellsRec / euCells : 0,
      offtakePrice: offQ > 1e-9 ? offV / offQ : null,
      recyclerCostFactor: this.learningFactor('recycler'),
      inTransit, heldInTransit, rerouted: this.reroutedTick,
      realisedPrice, contractShare,
    });
    if (this.tick % 26 === 0) this.narrate();
  }

  private log(kind: SimEvent['kind'], text: string, sale?: SimEvent['sale'], credit?: SimEvent['credit']) {
    this.events.push(sale ? { tick: this.tick, kind, text, sale } : credit ? { tick: this.tick, kind, text, credit } : { tick: this.tick, kind, text });
  }

  private narrated = new Set<string>();
  private narratedAt = new Map<string, number>();
  private narrate() {
    const say = (text: string) => this.narrations.push({ tick: this.tick, text });
    const once = (key: string, text: string) => {
      if (this.narrated.has(key)) return;
      this.narrated.add(key);
      say(text);
    };
    const cooled = (key: string, cooldown: number, text: string) => {
      const last = this.narratedAt.get(key) ?? -Infinity;
      if (this.tick - last < cooldown) return;
      this.narratedAt.set(key, this.tick);
      say(text);
    };
    const m = this.metrics;
    if (m.length < 53) return;
    const now = m[m.length - 1];
    const yearAgo = m[m.length - 53];
    const win = m.slice(-26);
    const avg = (f: (x: TickMetrics) => number) => win.reduce((s, x) => s + f(x), 0) / win.length;
    const year = this.bible.startYear + Math.floor(this.tick / 52);

    for (const c of ['ORE', 'REFINED', 'PRODUCT'] as Commodity[]) {
      const chg = now.price[c] / yearAgo.price[c] - 1;
      if (Math.abs(chg) > 0.3) {
        const drivers: string[] = [];
        for (const [node, o] of this.outages) if (this.tick < o.until) drivers.push(`${o.label} (${node})`);
        if (this.policy.closedCorridors.size) drivers.push(`closed: ${[...this.policy.closedCorridors].join(', ')}`);
        for (const [country, bans] of this.policy.exportBans) if (bans.size) drivers.push(`${country} export ban`);
        const why = drivers.length ? ` — likely driver: ${drivers.join('; ')}` : ' — no external shock active; this one grew out of the market itself';
        cooled(`price-${c}`, 104, `${year}: ${c} ${chg > 0 ? 'up' : 'down'} ${Math.round(Math.abs(chg) * 100)} % in a year ($${Math.round(now.price[c] / 1000)}k/t Li)${why}.`);
      }
    }

    const share = avg((x) => (x.refinedTotal > 1e-9 ? x.refinedFromRecycling / x.refinedTotal : 0));
    for (const th of [0.1, 0.2, 0.3, 0.4, 0.5]) {
      if (share >= th) once(`recyc-${th}`, `${year}: recycling now covers ${Math.round(th * 100)} % of the world's battery-grade supply. Recycler costs are at ${Math.round(now.recyclerCostFactor * 100)} % of their 2026 level — every tonne processed made the next one cheaper.`);
    }
    for (const th of [0.9, 0.75, 0.6, 0.5]) {
      if (now.recyclerCostFactor <= th) once(`learn-${th}`, `${year}: cumulative experience has cut recycling costs to ${Math.round(th * 100)} % of 2026 — Wright's law at work.`);
    }

    const served = avg((x) => x.demandServed / Math.max(1, x.demandWanted));
    if (served < 0.85) cooled('shortage', 156, `${year}: shortage — only ${Math.round(served * 100)} % of demand is being served; buyers are bidding prices up. Expect capacity investment to follow.`);

    const recent = this.events.filter((e) => e.tick > this.tick - 26);
    const deaths = recent.filter((e) => e.kind === 'bankruptcy');
    const births = recent.filter((e) => e.kind === 'entry');
    if (deaths.length >= 6) {
      const byClass = new Map<string, number>();
      for (const d of deaths) {
        const cls = d.text.split(' ')[0];
        byClass.set(cls, (byClass.get(cls) ?? 0) + 1);
      }
      const worst = [...byClass.entries()].sort((a, b) => b[1] - a[1])[0];
      cooled('shakeout', 104, `${year}: shakeout — ${deaths.length} firms went under in six months, mostly ${worst[0]}s. Their inventories moved to survivors.`);
    }
    if (births.length >= 6) cooled('goldrush', 104, `${year}: gold-rush mood — ${births.length} new firms entered in six months; returns are clearing the market's hurdle rate.`);

    const scrapCover = now.scrapAtRegions / Math.max(1, avg((x) => x.refinedFromRecycling) * 52);
    if (now.scrapAtRegions > 26 * this.cellCap0 && scrapCover > 4) {
      once(`scrap-${Math.floor(now.scrapAtRegions / (52 * this.cellCap0))}`,`${year}: ${Math.round(now.scrapAtRegions / 1000)}k t of collected scrap sit unprocessed — collection outruns recycling capacity ${scrapCover.toFixed(0)}x over. Feedstock is not the bottleneck; capacity and cost are.`);
    }

    for (const rs of this.regions) {
      const pen = rs.inUse / rs.fleetTarget;
      for (const th of [0.5, 0.8]) {
        if (pen >= th) once(`pen-${rs.def.id}-${th}`, `${year}: ${rs.def.id.replace('-market', '').toUpperCase()} fleet is ${Math.round(th * 100)} % electrified — growth demand fades there, replacement (and scrap) takes over.`);
      }
    }
  }
}
