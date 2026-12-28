import type { T0Table } from '../worldbible/t0-table';

export type Commodity = 'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP';

export type FirmClass = 'mine' | 'refiner' | 'cellmaker' | 'recycler' | 'trader';

export interface NodeDef {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  exportBanExempt?: { country: string; commodity: Commodity; capacity: number; from?: string; reason: string };
}

export interface RouteDef {
  from: string;
  to: string;
  cost: number;
  capacity: number;
  pile?: boolean;
  grows?: boolean;
  parity?: number;
  corridors: string[];
  transit: number;
  via?: [number, number][];
  detour?: { cost: number; transit: number; corridors: string[]; via: [number, number][] };
}

export interface FirmDef {
  class: FirmClass;
  node: string;
  capacity: number;
  unitCost: number;
  count: number;
  scrapTo?: string;
  startsIdle?: boolean;
  initialOutage?: Outage;
  backed?: number;
  owners?: [string, number][][];
  entrantUnitCost?: number;
  feed?: { node: string; unitCost: number; entrantUnitCost?: number };
}

export interface Outage {
  reason: string;
  endWeek: number | null;
}

export interface DormantFirmDef extends FirmDef {
  unlockId: string;
  label: string;
}

export interface RegionDef {
  id: string;
  fleetTarget: number;
  imitation: number;
  economyGrowth: [number, number][];
  refPrice: number;
  elasticity: number;
  collectionRate: number;
  collectionMandate: [number, number][];
  eprFee: { perT: number; basis: 'placed' | 'recovered' } | null;
  collectCost: number;
  disposalCost: number;
  collectElasticity: number;
  maxCollection: number;
  lifeMean: number;
  lifeSd: number;
  initPenetration: number;
  initScrap: number;
  fleetGrowthHistory: number;
}

export interface PlantTerms { permitWeeks: number; buildWeeks: number; graceWeeks: number; spread: number }

export interface WorldBible {
  name: string;
  startYear: number;
  nodes: NodeDef[];
  routes: RouteDef[];
  firms: FirmDef[];
  dormantFirms: DormantFirmDef[];
  salarLimit: Record<string, { headroom: number; years: number }>;
  regions: RegionDef[];
  recycleProcessCost: { low: number; high: number };
  yields: { refine: number; make: number; recycle: number };
  initPrice: Record<Commodity, number>;
  startPrice: Record<string, Partial<Record<Commodity, number>>>;
  t0Table: T0Table;
  capex: Record<'mine' | 'refiner' | 'recycler' | 'cellmaker', {
    costPerCap: number; debtShare: number; tenorYears: number; minDscr: number;
    terms: { other: PlantTerms } & Record<string, PlantTerms>;
    brownfield?: { other: PlantTerms } & Record<string, PlantTerms>;
    brownfieldShare?: number;
    brownfieldPlan?: Record<string, number>;
    brownfieldResource?: Record<string, number>;
    brownfieldOperations?: Record<string, number>;
    byNode?: Record<string, number>;
  }>;
  investment: {
    supplyLine: { low: number; high: number };
    credit: Record<string, Partial<Record<'cellmaker', { perT: number; share: Record<number, number> }>>>;
    grant: Record<string, Partial<Record<'cellmaker', { perTYear: number; until: number }>>>;
    newRecycler: { tLiYr: number };
    newMine: { first: number; second: { upTo: number; capex: number }; beyond: number };
    demandOutlook: [number, number][];
    cellOutlook: [number, number][];
    cellMargin: [number, number][];
    converterSpread: { weight: number; weeks: number };
    cellVolume: { weight: number; weeks: number };
    mineSpread: { weights: { CN: number; other: number }; weeks: number };
    groupsUnconstrained: string[];
    groupsChinese: string[];
    groupCapexToEbitda: number;
    namedMines: Record<string, Record<string, { capacity: number; capex: number; unitCost: number }>>;
    underConstruction: Record<string, Record<string, { class?: 'mine' | 'refiner' | 'cellmaker' | 'recycler'; capacity: number; weeks: number; capex?: number }>>;
    appraisal: { hurdleRate: number; lifeYears: number };
  };
  learning: Partial<Record<FirmClass, { rate: number; q0: number; capexRate?: number }>>;
  marketCore: {
    s: number;
    w: Record<'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP', number>;
    tauP: Record<'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP', number>;
    H: Record<'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP', number>;
    reach: number;
    outageHorizon: number;
    useSmooth: number;
    normalUse: number;
    tauS: number;
    tauShelf: number;
    supplyElasticity: Record<'mine' | 'cellmaker' | 'recycler', number> & { refiner: { CN: number; other: number } };
    routingElasticity: number;
    newLaneWeight: number;
    trader: { floorCover: number; capCover: number; horizon: number; fee: number; storage: number };
    deckClamp: { low: number; high: number };
    demandLag: number;
    demandSR: number;
  };
  dso: { nodes: string[]; share: number; value: number; tonnage: number };
  idling: {
    sigma: number;
    care: number;
    mothball: number;
    restart: Record<'mine' | 'refiner' | 'cellmaker' | 'recycler', number>;
    restartWeeks: Record<'mine' | 'refiner' | 'cellmaker' | 'recycler', number>;
    fixedShare: Record<'mine' | 'cellmaker' | 'recycler', number> & { refiner: { CN: number; other: number } };
  };
  finance: {
    hurdleRate: number;
    paybackWindow: number;
    paybackOf?: Partial<Record<FirmClass, { low: number; high: number; util?: number }>>;
    cashWeeks: number;
    leverageCovenant: number;
    interestCover: number;
    covenantAmendment: { schedule: number[]; max: number; interestCover: number; forwardCover: number };
    ownerLiquidityWeeks: number;
    baseRate: { other: number } & Record<string, number>;
    lenderDeck: Record<'ORE' | 'PRODUCT', number>;
    conversionSpread: { refiner: number };
    deckReview: { weeks: number; quarterWeeks: number; wUp: number; wDown: number };
    recycledOfftake: { share: number; tenorYears: number; coverageTight: number; coverageAmple: number; slackDiscount: number;
      quotaValue: number };
  };
  policy: {
    recycledQuotaFine: number;
    recycledContentReview: { country: string; assessBy: string; actBy: string };
  };
  closureHistory: Record<string, { ticks: number; censored: boolean }>;
  policySchedule: ScheduledMeasure[];
  exportBanOpen?: { country: string; commodity: Commodity; to: string[] }[];
  realConversionSpread: { low: number; high: number };
  realRecycled2031: { low: number; high: number };
  realDemandGrowth: { low: number; high: number };
  realContractShare: Record<ContractCommodity, { low: number; high: number }>;
  contracts: { lag: Record<ContractCommodity, number>; discount: Partial<Record<ContractCommodity, { loose: number; tight: number; tightCover: number }>> };
  sources: Record<string, SourceNote>;
}

export interface ScheduledMeasure {
  id: string;
  date: string;
  until?: string;
  op: 'setExportBan' | 'setRecycledQuota';
  args: unknown[];
  label: string;
}

export interface SourceNote {
  value: string;
  note?: string;
  source: string;
  url?: string;
  year: number;
  grade: 'A' | 'B' | 'C' | 'assumption';
}

export type Inventory = Map<Commodity, Map<string, number>>;

export interface Genome {
  targetCover: number;
  horizon: number;
  investDrive: number;
  supplyLine: number;
}

export interface Firm {
  id: number;
  class: FirmClass;
  node: string;
  country: string;
  capacity: number;
  capitalBase: number;
  unitCost: number;
  cash: number;
  inv: Inventory;
  genome: Genome;
  lastProfit: number;
  periodProfit: number;
  periodCharge: number;
  lastCharge: number;
  periodDividend: number;
  lastDividend: number;
  trialKey: keyof Genome | null;
  trialOld: number;
  building: { permitLeft: number; ticksLeft: number; cap: number;  base: number; loan: number | null;  grant: number;  capex: number;  deferred?: boolean;  brown?: boolean } | null;
  loans: { balance: number; rate: number; graceEnd: number; end: number; payment: number; cap: number }[];
  idle: boolean;
  outage: Outage | null;
  receivership?: { since: number; sale: NonNullable<SimEvent['sale']> } | null;
  feed: { node: string; unitCost: number } | null;
  madeHist: number[];
  soldHist: { q: number; cap: number }[];
  zeroTicks: number;
  restartLeft: number;
  backed: boolean;
  owners: [string, number][];
  ltmEbitda: number[];
  ltmInterest: number[];
  frozen: number | null;
  amended: { at: number; n: number } | null;
  born: number;
  alive: boolean;
}

export type ContractCommodity = 'ORE' | 'REFINED';

export interface Policy {
  tariffs: Record<string, Record<string, number>>;
  closedCorridors: Set<string>;
  exportBans: Map<string, Set<Commodity | 'ALL'>>;
  subsidies: Record<string, Partial<Record<FirmClass, number>>>;
  recycledQuota: Record<string, number>;
  collectionSupport: Record<string, { costFactor: number; maxBonus: number }>;
  collectionMandate: Record<string, number>;
}

export interface SimEvent {
  tick: number;
  kind: 'bankruptcy' | 'entry' | 'capacity_online' | 'shock' | 'policy' | 'idle' | 'credit' | 'quota' | 'deck';
  deck?: { series: 'ORE' | 'REFINED'; old: number; next: number; mean: number; side: 'up' | 'down'; spread: number };
  credit?: 'freeze' | 'cure' | 'amend' | 'equity';
  text: string;
  sale?: {
    cls: FirmClass;
    capacity: number;
    buyer: number | null;
    cause: 'net worth' | 'covenant';
    owner: number | null;
    stockBuyer: number | null;
    stockT: number;
    reason?: 'no survivor' | 'receivership';
    resoldAt?: number;
    plantPrice: number;
    stockPrice: number;
    capex: number;
    stockLost: number;
  };
}

export interface TickMetrics {
  tick: number;
  price: Record<Commodity, number>;
  marketPrice: Record<string, number>;
  flows: Record<string, number>;
  firmCount: Record<FirmClass, number>;
  refinedFromRecycling: number;
  refinedTotal: number;
  refinedTolled: number;
  demandServed: number;
  demandWanted: number;
  demandWantedPaid: number;
  demandBacklog: number;
  massError: number;
  stockInUse: number;
  scrapAtRegions: number;
  landfill: number;
  euRecycledShare: number;
  euCellsRecycledShare: number;
  offtakePrice: number | null;
  recyclerCostFactor: number;
  inTransit: number;
  heldInTransit: number;
  rerouted: number;
  realisedPrice: Record<ContractCommodity, number>;
  contractShare: Record<ContractCommodity, number>;
}

export interface SimAction {
  tick: number;
  op: string;
  args: unknown[];
}
