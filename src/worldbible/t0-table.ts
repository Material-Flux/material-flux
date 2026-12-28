import type { FirmClass, SourceNote } from '../sim/types';

export type Ref = Pick<SourceNote, 'source' | 'url' | 'year'>;
export const S = (grade: SourceNote['grade'], ref: Ref, value: string, note?: string): SourceNote =>
  ({ value, ...(note ? { note } : {}), ...ref, grade });

const C: Ref = { source: 'docs/data/lithium-balance-2015-2026.md (C): lithium supply–use balance 2015–2026', year: 2026 };
const KR_NOTE: Ref = { source: 'docs/data/lithium-2026-korea-recycling.md: Korean hydromet recyclers (SungEel company profile 2026, SMM, S&P via Platts)', year: 2026 };
const OUTLOOK: Ref = { source: 'docs/data/lithium-2027-outlook.md: the 2027 outlook, §2.3 the 2026 storage front-load and its 2027 unwind', year: 2026 };
const TRADERS: Ref = { source: 'docs/data/lithium-trader-economics.md: China\'s lithium traders\' stock by agency, Nov 2026 and the June 2026 peak (SMM, Mysteel via Sina Finance; Huajin Futures as a search excerpt)', year: 2026 };
const BIBLE: Ref = { source: 'world bible (src/worldbible/lithium.ts), its t0 shares', year: 2026 };
const ALB_TRS: Ref = { source: 'Albemarle / SRK Consulting, Technical Report Summary, Salar de Atacama, Rev03 (9 Feb 2026), exhibit 96.3 to the FY2025 10-K, Tables 16-3 and 16-4 (fetched 2026-11-16)', url: 'https://www.sec.gov/Archives/edgar/data/915913/000091591326000018/ex963salardeatacama2025t.htm', year: 2026 };
const LAR_6K: Ref = { source: 'Lithium Argentina, 6-K exhibit 99.2, Q1 2025 MD&A (fetched 2026-11-16)', url: 'https://www.sec.gov/Archives/edgar/data/1440972/000095017025071684/lar-ex99_2.htm', year: 2025 };
const QSL_IR: Ref = { source: 'Qinghai Salt Lake Industry (000792), investor-relations record of 18 Apr 2025 (fetched 2026-11-16)', url: 'https://static.cninfo.com.cn/finalpage/2025-04-18/1223157959.PDF', year: 2025 };

export type T0Stage = 'ORE' | 'REFINED' | 'PRODUCT' | 'SCRAP';
export const T0_KEYS = {
  production: ['brine', 'hardRock', 'productionScrap', 'endOfLife'],
  dStock: ['concentrate', 'chinaCarbonate', 'material', 'storageChain', 'otherChain', 'awaitingRecycling'],
  losses: ['conversion', 'material', 'productionScrap', 'recycling'],
} as const;
export type T0ProductionKind = (typeof T0_KEYS.production)[number];
export type T0Holder = (typeof T0_KEYS.dStock)[number];
export type T0Loss = (typeof T0_KEYS.losses)[number];
export interface T0Cell {
  production?: number | Partial<Record<T0ProductionKind, number>>;
  imports?: Record<string, number>;
  exports?: Record<string, number>;
  intermediateUse?: number;
  finalUse?: number;
  otherUse?: number;
  dStock?: Partial<Record<T0Holder, number>>;
  losses?: Partial<Record<T0Loss, number>>;
}
export interface T0Table {
  flows: Record<T0Stage, Record<string, T0Cell>>;
  cover: Record<string, { low: number; high: number }>;
  utilisation: Partial<Record<T0Stage, Record<string, number>>> & { integrated: Record<string, number> };
  coverGene: Record<FirmClass, string>;
  shelfCover: Record<Exclude<FirmClass, 'trader'>, string>;
  tolledShare: number;
  channel: { cover: number; adjust: number; frontLoad: number };
  otherUseElasticity: number;
  map: Record<'out' | 'demand' | 'build' | 'other', Record<string, string[]>>;
  prices: Record<string, Record<string, number>>;
  sourceTotals: Record<'mineOutput' | 'chemicalOutput' | 'chemicalUse' | 'cellProduction' | 'deployment', { value: number; low: number; high: number }>;
  sourceStocks: Record<T0Holder, number>;
}

export const t0Table: T0Table = {
  flows: {
    ORE: {
      AU: { production: { hardRock: 1961.5 }, exports: { CN: 1874.0, KR: 21.2 }, intermediateUse: 57.7, losses: { conversion: 8.6 } },
      CL: { production: { brine: 1211.5 }, intermediateUse: 1211.5 },
      AR: { production: { brine: 538.5 }, intermediateUse: 538.5 },
      CN: { production: { brine: 634.6, hardRock: 557.7 }, imports: { AU: 1874.0, ZW: 581.8, BR: 180.4, ML: 307.7, RW: 378.9 },
        intermediateUse: 3709.6, otherUse: 201.9, dStock: { concentrate: 144.0 }, losses: { conversion: 459.5 } },
      ZW: { production: { hardRock: 692.3 }, exports: { CN: 581.8 }, intermediateUse: 96.2, losses: { conversion: 14.4 } },
      BR: { production: { hardRock: 192.3 }, exports: { CN: 180.4, EU: 11.9 } },
      ML: { production: { hardRock: 307.7 }, exports: { CN: 307.7 } },
      US: { production: { brine: 19.2 }, imports: { RW: 44.2 }, intermediateUse: 57.7, losses: { conversion: 5.7 } },
      RW: { production: { hardRock: 423.1 }, exports: { CN: 378.9, US: 44.2 } },
      KR: { imports: { AU: 21.2 }, intermediateUse: 18.5, losses: { conversion: 2.8 } },
      EU: { imports: { BR: 11.9 }, intermediateUse: 10.4, losses: { conversion: 1.6 } },
    },
    REFINED: {
      CN: { production: 3951.9, imports: { CL: 1023.4, AR: 469.9, ZW: 96.2, AU: 50.0 }, exports: { KR: 49.3, US: 154.9, EU: 318.5, RW: 64.2 },
        intermediateUse: 5000.0, otherUse: 228.5, dStock: { chinaCarbonate: -230.8, material: -356.5 }, losses: { material: 100.0, productionScrap: 263.2 } },
      CL: { production: 1211.5, exports: { CN: 1023.4, KR: 136.9, US: 40.9, EU: 10.3 } },
      AR: { production: 538.5, exports: { CN: 469.9, KR: 17.5, US: 51.1 } },
      AU: { production: 57.7, exports: { CN: 50.0, KR: 2.4, EU: 2.6, US: 2.7 } },
      ZW: { production: 96.2, exports: { CN: 96.2 } },
      KR: { production: 34.6, imports: { CL: 136.9, AR: 17.5, AU: 2.4, CN: 49.3 },
        intermediateUse: 240.4, dStock: { material: -17.1 }, losses: { material: 4.8, productionScrap: 12.7 } },
      EU: { production: 21.2, imports: { CL: 10.3, AU: 2.6, CN: 318.5 },
        intermediateUse: 259.6, otherUse: 92.6, dStock: { material: -18.5 }, losses: { material: 5.2, productionScrap: 13.7 } },
      US: { production: 57.7, imports: { CL: 40.9, AR: 51.1, AU: 2.7, CN: 154.9 },
        intermediateUse: 269.2, otherUse: 37.8, dStock: { material: -19.2 }, losses: { material: 5.4, productionScrap: 14.2 } },
      RW: { imports: { CN: 64.2 }, otherUse: 64.2 },
    },
    PRODUCT: {
      CN: { production: 5000.0, exports: { EU: 552.3, US: 112.9, RW: 333.4 }, finalUse: 2206.3, dStock: { storageChain: 1003.3, otherChain: 791.7 } },
      KR: { production: 240.4, exports: { EU: 2.3, US: 13.2, RW: 138.6 }, dStock: { storageChain: 48.2, otherChain: 38.1 } },
      EU: { production: 259.6, imports: { CN: 552.3, KR: 2.3 }, finalUse: 721.0, dStock: { storageChain: 52.1, otherChain: 41.1 } },
      US: { production: 269.2, imports: { CN: 112.9, KR: 13.2 }, finalUse: 298.7, dStock: { storageChain: 54.0, otherChain: 42.6 } },
      RW: { imports: { CN: 333.4, KR: 138.6 }, finalUse: 472.0 },
    },
    SCRAP: {
      CN: { production: { productionScrap: 263.2, endOfLife: 90.0 }, imports: { RW: 0.9 }, intermediateUse: 242.3, dStock: { awaitingRecycling: 58.5 }, losses: { recycling: 53.2 } },
      KR: { production: { productionScrap: 12.7 }, imports: { RW: 7.0 }, intermediateUse: 16.2, losses: { recycling: 3.5 } },
      EU: { production: { productionScrap: 13.7, endOfLife: 46.7 }, intermediateUse: 10.8, dStock: { awaitingRecycling: 47.3 }, losses: { recycling: 2.4 } },
      US: { production: { productionScrap: 14.2, endOfLife: 28.4 }, dStock: { awaitingRecycling: 42.6 } },
      RW: { production: { endOfLife: 7.9 }, exports: { CN: 0.9, KR: 7.0 } },
    },
  },
  cover: {
    mine: { low: 1, high: 3 },
    orePortChina: { low: 1.9, high: 2.5 },
    converterChina: { low: 0.5, high: 1.5 },
    converterExChina: { low: 9.4, high: 15.6 },
    traderRefined: { low: 0.9, high: 2.6 },
    materialPlant: { low: 2.1, high: 2.3 },
    chinaCarbonateTotal: { low: 2.1, high: 4.9 },
    hydroxideAll: { low: 4, high: 4 },
    cellMakerStorage: { low: 1.6, high: 1.6 },
    recycler: { low: 1.9, high: 2.5 },
  },
  utilisation: {
    ORE: { world: 0.85 },
    REFINED: { CN: 0.55, exCN: 0.40, ZW: 0.83 },
    PRODUCT: { CN: 0.53, KR: 0.53, EU: 0.42, US: 0.59 },
    SCRAP: { world: 0.20, KR: 0.53 },
    integrated: { CL: 0.95, AR: 0.85, CN: 0.95 },
  },
  coverGene: { mine: 'mine', refiner: 'orePortChina', cellmaker: 'materialPlant', recycler: 'recycler', trader: 'traderRefined' },
  shelfCover: { mine: 'mine', refiner: 'converterChina', cellmaker: 'cellMakerStorage', recycler: 'converterChina' },
  tolledShare: 0.73,
  channel: { cover: 4, adjust: 26, frontLoad: 0.025 },
  otherUseElasticity: 0.2,
  map: {
    out: {
      'mine.greenbushes': ['ORE.AU.production'], 'mine.pilbara': ['ORE.AU.production'],
      'mine.arcadia': ['ORE.ZW.intermediateUse', 'ORE.ZW.losses'], 'mine.bikita': ['ORE.ZW.exports'],
      'refiner.zw-sulphate': ['REFINED.ZW.production'],
      'mine.mali': ['ORE.ML.production', 'ORE.RW.production'], 'mine.brazil': ['ORE.BR.production'],
      'mine.cn-mines': ['ORE.CN.production.hardRock'],
      'refiner.antofagasta': ['REFINED.CL.production'], 'refiner.argentina': ['REFINED.AR.production'],
      'refiner.qinghai': ['ORE.CN.production.brine'],
      'recycler.cn-recycle': ['SCRAP.CN.intermediateUse'], 'recycler.kr-recycle': ['SCRAP.KR.intermediateUse'],
      'cellmaker.cn-cells': ['PRODUCT.CN.production'], 'cellmaker.kr-cells': ['PRODUCT.KR.production'],
      'cellmaker.eu-cells': ['PRODUCT.EU.production'], 'cellmaker.us-cells': ['PRODUCT.US.production'],
    },
    demand: {
      'cn-market': ['PRODUCT.CN.finalUse', 'PRODUCT.CN.dStock.otherChain'], 'eu-market': ['PRODUCT.EU.finalUse', 'PRODUCT.EU.dStock.otherChain'],
      'us-market': ['PRODUCT.US.finalUse', 'PRODUCT.US.dStock.otherChain'], 'row-market': ['PRODUCT.RW.finalUse', 'PRODUCT.KR.dStock.otherChain'],
    },
    build: {
      'cn-market': ['PRODUCT.CN.dStock.storageChain'], 'eu-market': ['PRODUCT.EU.dStock.storageChain'],
      'us-market': ['PRODUCT.US.dStock.storageChain'], 'row-market': ['PRODUCT.KR.dStock.storageChain'],
    },
    other: {
      'cellmaker.cn-cells': ['REFINED.CN.otherUse', 'REFINED.RW.otherUse'], 'cellmaker.eu-cells': ['REFINED.EU.otherUse'],
      'cellmaker.us-cells': ['REFINED.US.otherUse'],
      'refiner.sichuan': ['ORE.CN.otherUse'], 'refiner.jiangxi': ['ORE.CN.otherUse'],
    },
  },
  prices: {
    CN: { REFINED: 62_600, ORE: 41_100, SCRAP: 23_900, PRODUCT: 571_000 },
    KR: { PRODUCT: 712_000 },
    EU: { PRODUCT: 881_000 },
    US: { PRODUCT: 824_000 },
    CL: { REFINED: 59_100 },
    AR: { REFINED: 63_900 },
    AU: { ORE: 38_600 },
    ZW: { ORE: 35_000, REFINED: 61_600 },
    ML: { ORE: 35_000 },
    BR: { ORE: 37_800 },
    world: { ORE: 38_600, REFINED: 62_600, PRODUCT: 740_000, SCRAP: 20_100 },
  },
  sourceTotals: {
    mineOutput: { value: 6538.5, low: 6450.3, high: 6736.3 },
    chemicalOutput: { value: 5969.2, low: 5584.6, high: 6353.8 },
    chemicalUse: { value: 6200.0, low: 6139.2, high: 6673.1 },
    cellProduction: { value: 5769.2, low: 5480.8, high: 5979.0 },
    deployment: { value: 3698.1, low: 3513.2, high: 3883.0 },
  },
  sourceStocks: { concentrate: 144.2, chinaCarbonate: -230.8, material: -411.5, storageChain: 1157.7, otherChain: 913.5, awaitingRecycling: 148.1 },
};

const CELL_SHARES = 'split by C §1.4\'s cells by country, CN 2 600 / KR (with Japan, other) 125 / EU 135 / US 140 of 3 000 GWh = 86.7 / 4.2 / 4.5 / 4.7 %, the basis of the cells rows: C gives only the world figure (grade C)';
const DEMAND_SHARES = 'split by the bible\'s t0 regional demand CN 1 951.5 / EU 790.5 / US 322.6 / RoW 548.2 t Li/wk (world.demand2026): C gives only the world figure (grade C)';

export const t0TableSources: Record<string, SourceNote> = {
  't0Table.flows.ORE.*.production': S('C', C, 'mine output 2026e by country, kt Li (C §1.2): Australia 102.0, Chile 63.0 (brine), China 62.0 (Qinghai/Tibet brine 33.0 + Jiangxi/Sichuan hard rock 29.0), Zimbabwe 36.0, Argentina 28.0 (brine), Mali 16.0, Brazil 10.0, Canada 6.0, Nigeria 12.0, Namibia/US/Portugal/others 5.0; world 340.0 (C §1.1: brine 125.0, hard rock 215.0)',
    'kt x 1 000 / 52. Brine at chemical content (USGS basis, no conversion loss). US = 1.0 kt (Silver Peak brine): the brine total 125.0 − Chile 63 − Argentina 28 − China 33 (C, derived); RW = Canada 6 + Nigeria 12 + the other 5.0 less the US 1.0 = 22.0 kt, mines with no bible template. KR and EU mine nothing'),
  't0Table.flows.ORE.*.exports': S('C', C, 'hard rock goes to the converters: China takes all ore it does not convert at home (C §1.2 cross-check: China\'s ore imports 2026 ≈ 180–187 kt Li at the 2025 grade, Sep 2026 970 kt of ore); Brazil\'s AMG Mibra feeds AMG Bitterfeld (EU); Australian spodumene feeds POSCO Gwangyang (KR); Tesla Robstown (US) runs on imported spodumene',
    'each exporter ships what its home converters do not take (home input = converted output / 0.87): AU 102 − Kwinana 3.45 − KR 1.10 = 97.45 kt to CN; ZW 36 − 5.75 (Huayou\'s sulphate plant) = 30.25 to CN; BR 10 − 0.62 to EU = 9.38 to CN; ML 16 to CN; RW 22 − 2.30 to US = 19.70 to CN. Which partner feeds KR, EU and US is the author\'s pick (assumption within C): AU -> KR, BR -> EU (AMG\'s own ore), RW (Canada) -> US. China\'s imports 172.8 kt Li sit 4–8 % under C\'s import-based 180–187 (the difference is C\'s grade spread)'),
  't0Table.flows.ORE.*.imports': S('C', C, 'the matching side of t0Table.flows.ORE.*.exports, keyed by origin', 'China 172.8 kt Li (3 322.8 t/wk); KR 1.10, EU 0.62, US 2.30 kt'),
  't0Table.flows.ORE.*.intermediateUse': S('C', C, 'converted output 2026e, kt Li (C §1.1, §1.3): hard rock 171.4 = China 159.9 + Zimbabwe 5.0 + Australia 3.0 + Korea 0.96 + US 2.0 + EU 0.54; brine 125.0 = Chile 63 + Argentina 28 + China 33 + US 1.0',
    'net of the conversion loss (booked in losses.conversion): what the REFINED stage makes from ORE in the same country. The non-Chinese hard-rock split follows C §1.3\'s country rows less brine and recycling: KR 1.8 − recycled 0.84 = 0.96; US 3.0 − Silver Peak 1.0 = 2.0 (C §1.3 names no US recycling); EU (with Japan, others) 1.1 − recycled 0.56 = 0.54'),
  't0Table.flows.ORE.*.losses.conversion': S('C', C, 'conversion loss 25.6 kt Li (C §1.1: yield 0.87 on hard rock, R-B §2 0.80–0.96 by product; bible yields.refine 0.85)',
    'per country: converted output / 0.87 − output (CN 23.89, ZW 0.75, AU 0.45, KR 0.14, US 0.30, EU 0.08 kt). Brine carries none (USGS reports it at chemical content)'),
  't0Table.flows.ORE.CN.otherUse': S('C', C, 'mineral concentrate used directly in glass and ceramics: 10.5 kt Li (C §1.1, §1.5: USGS 4 % of use; R-B §4)',
    'all in China: C gives only the world figure, and at the bible\'s t0 China\'s converters take all the hard-rock ORE that moves (Kwinana and EU refining start idle), so the t0 share of concentrate use is China\'s (grade C)'),
  't0Table.flows.ORE.CN.dStock.concentrate': S('C', C, 'concentrate stock build at Chinese ports and ore traders, +7.5 kt Li in 2026 (C §1.1, §2: 236 kt port + 150 kt traders = 386 kt physical in Aug 2026)',
    'residual of the China ORE cell (production 62.0 + imports 172.78 − converter input 216.79 − glass 10.5 = 7.49 kt = 144.0 t/wk), C\'s 7.5 to the rounding'),
  't0Table.flows.REFINED.*.production': S('C', C, 'chemical output 2026e by country, kt Li (C §1.3): China 205.5 (converted hard rock 159.9 + Qinghai brine 33 + recycling 12.6), Chile 63.0, Argentina 28.0, Zimbabwe 5.0 (Huayou sulphate), Australia 3.0, USA 3.0 (Silver Peak + Tesla Robstown), Korea 1.8 (POSCO + recycling), EU/Japan/others 1.1 (mostly recycling); world 310.4',
    'kt x 1 000 / 52. = ORE intermediateUse + SCRAP intermediateUse in the same country. Exit rate (C §1.8, a note only, not used): end-2026 runs above this annual figure — Chinese carbonate 117.7 kt LCE in Oct and 121.8 planned for Nov 2026 against a Jan–Oct mean ≈ 107 kt/month (+10–14 %); mines add the H2 restarts and lose Sigma (halted 30 Sep 2026). No bible refiner template exists in KR or US; Zimbabwe\'s is Huayou\'s sulphate plant (firms.refiner.zw-sulphate)'),
  't0Table.flows.REFINED.*.exports': S('C', BIBLE, 'Comtrade 2025 (world.routes): CL -> CN 29 900, CL -> KR 8 000–11 300, AR -> CN 14 800, CN -> KR 6 100 t Li; Zimbabwe exported 33.8 kt of sulphate Jan–Sep 2026 (MMCZ, C §1.3)',
    'balancing allocation, not a customs figure (grade C): Chile and Argentina split their output by the bible\'s t0 lane flows (routes.antofagasta>*-cells.flow0 575 / 76.9 / 23 / 5.8 to CN / KR / US / EU; routes.argentina>*-cells.flow0 285 / 10.6 / 31 to CN / KR / US; fields deleted); Zimbabwe\'s sulphate goes to China; Kwinana (no t0 flow0) by C §1.4\'s cell split (86.7 / 4.2 / 4.5 / 4.7 %); China then exports what KR, EU, US and RoW still need (cathode and chemicals). CN -> KR 2.6 kt sits under Comtrade\'s 6.1 because the bible counts Korean-owned plants abroad where they stand (firms.cellmaker.kr-cells.capacity)'),
  't0Table.flows.REFINED.*.imports': S('C', BIBLE, 'the matching side of t0Table.flows.REFINED.*.exports, keyed by origin', 'China imports 85.3 kt Li and exports 30.5 kt: a net import of 54.7 kt'),
  't0Table.flows.REFINED.*.intermediateUse': S('C', C, 'finished cells 2026e by where they are made (C §1.4): China 2 600 GWh, Korea 60 + Japan 35 + other 30, EU 135, US 140; world ≈ 3 000 GWh = 300 kt Li at 0.10 kg/kWh',
    'net of production scrap and material loss (booked in losses): = PRODUCT production. Japan and other Asia sit with KR, the bible\'s only Asian cell node outside China (firms.cellmaker.kr-cells.capacity: "KR + JP home plants")'),
  't0Table.flows.REFINED.*.otherUse': S('C', C, 'non-battery chemical use 22.0 kt Li (C §1.1, §1.5: greases 2 %, air treatment 1 %, casting flux 1 %, medical 1 %, other 3 %; USGS 2025 shares)', DEMAND_SHARES),
  't0Table.flows.REFINED.CN.dStock.chinaCarbonate': S('C', C, 'China carbonate stock change −12.0 kt Li in 2026 (C §1.1, §2: Mysteel 203 -> 113.6 kt LCE Jun–Sep 2026; set between Benchmark −10 % YTD and Mysteel −44 %, C §6.6)', 'kt x 1 000 / 52'),
  't0Table.flows.REFINED.*.dStock.material': S('C', C, 'cathode/precursor/electrolyte stock change −21.4 kt Li in 2026 (C §1.1, §1.4): residual — chemicals into battery materials 300.4 − material loss 6.0 − Li into cell plants 315.8',
    'residual (it also absorbs the intensity error, C §1.4); ' + CELL_SHARES),
  't0Table.flows.REFINED.*.losses.material': S('assumption', C, 'material losses 6.0 kt Li = 2 % of the 300.4 kt into battery materials (C §1.1, "assumption")', CELL_SHARES),
  't0Table.flows.REFINED.*.losses.productionScrap': S('A', C, 'production scrap 5 % of cell-plant intake (Fastmarkets 5 %, C §1.1): 15.8 kt Li in 2026',
    'per country: cells / 0.95 x 0.05 (CN 13.68, KR 0.66, EU 0.71, US 0.74 kt); it arises where the cells are made and becomes SCRAP production there (the bible sends KR\'s to the row-market pool, firms.cellmaker.kr-cells.scrapTo)'),
  't0Table.flows.PRODUCT.*.production': S('C', C, 'cells produced 2026e (C §1.4): China 2 600 GWh, Korea 60, Japan 35, EU 135, US 140, other 30; ≈ 3 000 GWh = 300 kt Li', 'GWh x 100 / 52; Japan and other with KR (see t0Table.flows.REFINED.*.intermediateUse)'),
  't0Table.flows.PRODUCT.*.finalUse': S('C', C, 'deployed in end use 2026e (C §1.5), GWh: EV China 857, Europe 324, USA 86, RoW 150; storage China 246, USA 62, Europe 32.9, RoW 83; portables 82; world 1 923 GWh = 192.3 kt Li',
    'by region of use, GWh x 100 / 52; portables ' + DEMAND_SHARES),
  't0Table.flows.PRODUCT.*.exports': S('C', BIBLE, 'Comtrade 2025 (world.routes): China cells -> EU ≈ 10 300, -> US ≈ 5 900 t Li (uncertain x2–3)',
    'balancing allocation (grade C): KR ships by the bible\'s t0 lane flows (routes.kr-cells>*.flow0 2.3 / 13.3 / 139.7 to EU / US / RoW; that field was deleted); China ships what EU, US and RoW still need after their own plants. CN -> EU 28.7 kt Li is ≈ 3x Comtrade\'s 2025 cells: C counts EV and storage end use, which Europe largely imports as vehicles and packs'),
  't0Table.flows.PRODUCT.*.imports': S('C', BIBLE, 'the matching side of t0Table.flows.PRODUCT.*.exports, keyed by origin'),
  't0Table.flows.PRODUCT.*.dStock.storageChain': S('B', C, 'storage cells shipped but not installed, 2026e: InfoLink ESS shipments 1 026 GWh (forecast) − storage installed 424 GWh = 602 GWh = 60.2 kt Li (C §1.5)',
    'held where the cells are made, ' + CELL_SHARES),
  't0Table.flows.PRODUCT.*.dStock.otherChain': S('C', C, 'EV and other chain, cells made but not in end use 2026e: 47.5 kt Li — residual (C §1.5: vehicles and packs in the pipeline, exports in transit, two-wheelers and industrial uses, category mismatch; China Jan–Feb 2026: 35 % of cell output was channel inventory, two-wheelers, industrial, timing gaps)',
    'residual: cells 300.0 − deployed 192.3 − storage chain 60.2; held where the cells are made, ' + CELL_SHARES),
  't0Table.flows.SCRAP.*.production': S('C', C, 'production scrap 15.8 kt Li (t0Table.flows.REFINED.*.losses.productionScrap) + end of life collected 9.0 kt (C §1.6: arisings 18 kt, range 11–23, ≈ 50 % collected)',
    'productionScrap where the cells are made; endOfLife split by the bible\'s t0 collected scrap, year-1 retirement x regions.*.collectionRate: CN 77 x 0.50, EU 40 x 0.50, US 27 x 0.45, RoW 17 x 0.20 t Li/wk (regions.*.initPenetration notes; grade C). The uncollected 9.0 kt goes to landfill from the stock in use, outside this table'),
  't0Table.flows.SCRAP.*.exports': S('C', C, 'RoW scrap goes to Asian recyclers (bible: routes.row-market>cn-recycle carries 11.2 t/wk at t0)', 'balancing (grade C): RoW ships the Korean recyclers\' shortfall to KR and the rest to China'),
  't0Table.flows.SCRAP.*.imports': S('C', C, 'the matching side of t0Table.flows.SCRAP.*.exports, keyed by origin'),
  't0Table.flows.SCRAP.*.intermediateUse': S('C', C, 'recycled output 2026e 14.0 kt Li (C §1.1, §1.6: IEA 10 kt 2025, +40 %); China 12.6 (C §1.3), the rest Korea and EU/Japan/others',
    'non-China 1.4 kt split by IEA\'s material-recovery shares (world.recycling2025: Korea 6 % of 14 = 0.84; the rest, EU < 2 % and others, 0.56 with EU); C §1.3 names no US recycling. The Korean node kr-recycle runs it (before, the bible counted Korea\'s with CN)'),
  't0Table.flows.SCRAP.*.losses.recycling': S('C', C, 'recycling loss 3.1 kt Li (C §1.1: recycler feed = output / 0.82)', 'per country: output / 0.82 − output'),
  't0Table.flows.SCRAP.*.dStock.awaitingRecycling': S('C', C, 'scrap and collected end of life stored, awaiting recycling, +7.7 kt Li in 2026 (C §1.1) — residual',
    'residual per region: supply − recycler feed. The US holds all of its scrap (C names no US recycled output; the US BIS black-mass export restriction holds it home since 27 Aug 2026, policySchedule.us-bis-blackmass)'),
  't0Table.cover.mine': S('B', C, 'mine finished goods (Australia): not published; PLS sold 35.6 kt concentrate more than it made in Q2 2026 (1.9 weeks of its sales drawn) (C §2)', 'band 1–3 weeks (C §2; A for the flow, D for the level)'),
  't0Table.cover.orePortChina': S('B', C, 'concentrate at Chinese ports 236 kt + ore traders 150 kt = 386 kt physical (Mysteel, Aug 2026) ≈ 7.2 kt Li (C §2)', '1.9 weeks on 2026 conversion input, 2.2–2.5 on the import flow (C). Zimbabwean ore at Chinese ports before the 1 Jan 2027 ban is ≈ 13 weeks of Zimbabwe\'s flow ("a one-quarter buffer", Mysteel Oct 2026), inside this holder'),
  't0Table.cover.converterChina': S('B', C, 'converters\' carbonate, China: 18.4 kt LCE (May 2026); −1.73 % w/w (4 Nov 2026, Mysteel) (C §2)', '0.5–1.5 weeks of output (C §2)'),
  't0Table.cover.converterExChina': S('A', C, 'Albemarle (all segments): finished goods $832.9 M = 66 days of cost of sales; total inventory 109 days (30 Jun 2026) (C §2)', 'low = finished goods 66 / 7 = 9.4 weeks, high = total inventory 109 / 7 = 15.6 (C)'),
  't0Table.cover.traderRefined': S('C', TRADERS, 'traders\' stock 32.5 kt (Mysteel) - 37.0 kt (SMM) LCE, 12-13 Nov 2026, B; about 70 kt at the June 2026 peak (Huajin, B excerpt); 47 kt end-Sep (C §2) (TRADERS §2)', '0.9–2.6 weeks of the Chinese carbonate flow: 37.0 / 40 = 0.9 (Mysteel\'s 15-day flow, hydroxide and imports in), 32.5-37.0 / 26.5 = 1.2-1.4 (Sep 2026 carbonate output), the June peak 70 / 26.5 = 2.6. Previously: 1–2 weeks on the 47 kt end-Sep figure. Weeks of the REFINED-CN market\'s flow U in the model'),
  't0Table.cover.materialPlant': S('B', C, 'cathode and material plants: 15–16 days (Sep 2025, SMM); −2.27 % w/w (4 Nov 2026) (C §2); bible startCover.cellmaker 2.2', '2.1–2.3 weeks of REFINED intake (C §2)'),
  't0Table.cover.chinaCarbonateTotal': S('B', C, 'total Chinese carbonate stock: Mysteel 207-player sample 113.6 kt LCE (end-Sep 2026), Mysteel\'s own projection ≈ 15 days in Nov 2026; SMM re-based sample 52.1 kt LCE (22 Oct 2026) (C §2)', 'low 2.1 (Mysteel\'s 15 days), high 4.9 (113.6 kt LCE = 21.3 kt Li on ≈ 4 330 t Li/wk of Chinese use) (C §2). A check total over the Chinese REFINED holders, not a holder of its own'),
  't0Table.cover.hydroxideAll': S('B', C, 'hydroxide, all holders: "roughly one month" (H1 2026, digest) (C §2)', 'one point, ≈ 4 weeks (low = high)'),
  't0Table.cover.cellMakerStorage': S('B', C, 'storage cells at cell makers ≈ 28 GWh = 2.8 kt Li, 0.36 months of output (Jul 2026) (C §2)', 'one point, ≈ 1.6 weeks (low = high)'),
  't0Table.utilisation.REFINED.CN': S('A', C, 'Chinese basic lithium salts 0.55 (2024, CNIA: 113.9 kt output on 207 kt capacity); 0.66 (2022), 0.47 (2023); Sep 2026 0.52 all carbonate, 0.61 spodumene route (C §4; bible realSalesUtil.refiner)', '0.55 (2024); the Sep 2026 reads 0.52–0.61 bracket it'),
  't0Table.utilisation.REFINED.ZW': S('C', C, 'Zimbabwe\'s 2026 chemical output 5.0 kt Li (Huayou\'s sulphate, first exports Apr 2026; t0Table.flows.REFINED.ZW.production) on its plant\'s run-rate capacity, ARCADIA_SULPHATE 136.0 t/wk of input (firms.refiner.zw-sulphate.capacity)',
    '96.2 / (136.0 x 0.85) = 0.832 -> 0.83: sizes the t0 plant at its run-rate (96.2 / 0.83 / 0.85 = 136.4 t/wk), not at the ex-China 0.40 (which would make it 283)'),
  't0Table.utilisation.REFINED.exCN': S('C', C, 'ex-China refining ≈ 35–45 % (2025, world.utilisation); Kwinana T1 at 35–46 % of nameplate (C §1.3)', 'midpoint 0.40. No mine utilisation is given: C §4 has no mine-capacity series after 2016 (D)'),
  't0Table.utilisation.PRODUCT.CN': S('C', C, 'Chinese cell plants ≈ 53 % (2025: 1 756 of ≈ 3 300 GWh; world.utilisation)', 'the 2025 figure; no 2026 capacity is sourced'),
  't0Table.utilisation.PRODUCT.EU': S('C', C, 'EU cells ≈ 110 GWh on 240–280 GWh nameplate (2025; firms.cellmaker.eu-cells.capacity)', '110 / 260 = 0.42 (2025)'),
  't0Table.utilisation.PRODUCT.US': S('C', C, 'US cells ≈ 120 GWh on 202 GWh operating (Q1 2025, Rhodium; firms.cellmaker.us-cells.capacity)', '120 / 202 = 0.59 (2025)'),
  't0Table.utilisation.integrated.CL': S('A', ALB_TRS, 'Albemarle La Negra: current capacity 80 000 t Li2CO3/yr (Table 16-4: 8 000 technical + 72 000 battery grade); production 2024 71 063 t, 2025 74 434 t (Table 16-3, 2025 an estimate) = 0.89 and 0.93 of it. SQM / Nova Andino (SQM 20-F FY2025, B: not re-opened in this pass): 204.9 kt sold in 2024 on 210 kt carbonate nameplate = 0.98; 2025 233.1 kt with ~50 kt leaving as sulphate for conversion in China (SQM 3Q25 earnings call)',
    'output-weighted, SQM ~76 % of the node (2025 sales 233.1 vs 74.4 kt): 0.76 x 0.98 + 0.24 x 0.93 = 0.97; 0.95 keeps the Albemarle side\'s 2025 0.93 and SQM\'s permit-capped brine (extraction cut to 822 L/s by 2027, SQM 20-F FY2025 Ex. 96.1) within reach. Grade A for Albemarle (read), B for SQM'),
  't0Table.utilisation.integrated.AR': S('B', LAR_6K, 'Cauchari-Olaroz: "Lithium carbonate production totaled 7,200 tonnes during the first quarter of 2025", 4Q24 8.5 kt, 2025 guidance 30 000–35 000 t on 40 000 tpa nameplate (read); 2025 34.1 kt = 0.85 (Lithium Argentina release, B). Eramet Centenario 0.85–0.90 of 24 kt in H1 2026 (Eramet H1 2026 release, B); Fénix 0.86–0.99 of 18 kt carbonate in 2021–23 (Livent/Arcadium 10-K FY2023, A); Olaroz Stage 2, Rincon and Sal de Oro Plant 2 ramping below nameplate (Rio Tinto 20-F 2025, POSCO releases)',
    'a basin of ramping and mature plants: Cauchari 0.85, Centenario 0.85–0.90, Fénix near 1, the Stage-2 and new plants 0.5–0.9 (ramping) -> 0.85'),
  't0Table.utilisation.integrated.CN': S('A', QSL_IR, 'Qinghai Salt Lake Industry: lithium carbonate capacity "4 万吨" (40 000 t/yr), 2024 output 4 万吨 (40 000 t), sales 4.16 万吨 (read in the record); Zangge 0.85 of 10 kt in 2025 after an 87-day regulatory halt (SMM / Asian Metal, C)',
    'QSL 1.00 (2024) and its Jan–Sep 2025 run rate ~1.05 (31.6 kt, QSL 3Q25 report, B), Zangge 0.85: 0.95. The node is Qinghai plus Tibet brine (firms.refiner.qinghai.capacity: 30 kt Li is more than the Qinghai plants found); the Tibetan lakes are unsourced'),
  't0Table.utilisation.SCRAP.KR': S('C', KR_NOTE, 'SungEel Hydro Center 3 about 90 % utilised (Feb 2026, B); S&P (Apr 2025): at least about half of China\'s and Korea\'s recycling capacity idle (B); POSCO not stated', '0.53 = the table\'s Korean recycled output 16.2 t/wk / the two plants\' nameplate output (1 127 + 470) / 52 = 30.7 t/wk, between the 0.5 idle share and SungEel\'s 0.9'),
  't0Table.utilisation.SCRAP.world': S('A', C, 'recycling utilisation 15–25 % of material-recovery capacity (C §1.6; world.recycling2025)', 'midpoint 0.20'),
  't0Table.prices.CN.PRODUCT': S('C', C, 'regional cell prices (R-B §6b): CN $61, US $88, EU $94/kWh at a $79 world average; BNEF 2025 average $74/kWh (the bible\'s initPrice.q3.PRODUCT, firms.cellmaker.*.unitCost)', 'R-B\'s China price rescaled x 74/79 = $57.1/kWh x 10 000 = 571 000 $/t Li (0.0001 t Li/kWh), the price the cell plants\' unitCost is derived from (firms.cellmaker.cn-cells.unitCost). One price per region on the PRODUCT market clears at its dearest t0 supplier (Core.init), so each region\'s own plants need their own price; at the world 740 000 the EU and US founders ran below their own cost at t0'),
  't0Table.prices.KR.PRODUCT': S('C', C, 'as t0Table.prices.CN.PRODUCT (R-B §6b: KR $76/kWh at the $79 average)', 'x 74/79 = $71.2/kWh = 712 000 $/t Li (firms.cellmaker.kr-cells.unitCost)'),
  't0Table.prices.EU.PRODUCT': S('C', C, 'as t0Table.prices.CN.PRODUCT (R-B §6b: EU $94/kWh at the $79 average; IEA GEVO 2026 pack gap)', 'x 74/79 = $88.1/kWh = 881 000 $/t Li (firms.cellmaker.eu-cells.unitCost)'),
  't0Table.prices.US.PRODUCT': S('C', C, 'as t0Table.prices.CN.PRODUCT (R-B §6b: US $88/kWh at the $79 average)', 'x 74/79 = $82.4/kWh = 824 000 $/t Li (firms.cellmaker.us-cells.unitCost)'),
  't0Table.prices.CN.REFINED': S('A', C, 'GFEX lithium carbonate, main continuous contract, mean of daily closes 1–13 Nov 2026: CNY 89 586/t incl. 13 % VAT (C §3.1)',
    'the startPrice.CN.REFINED basis: 89 586 / 1.13 (VAT) / 6.741 (USD/CNY, the ECB Q3 2026 mean of startPrice.fx, kept so the two price sets share one basis) / 0.1878 = 62 624 -> 62 600 $/t Li ex-VAT (C for the conversion). −39 % on the Q3 102 100'),
  't0Table.prices.CN.ORE': S('C', C, 'SC6 CIF China ≈ US$1 300/t (Nov 2026; C §3.1: 0.01454 x GFEX mean) = 46 700 $/t Li; realised spot carbonate − SC6 spread median 14 200 $/t Li of carbonate over 12 points Nov 2023 – Sep 2026, range 11 000–26 900 (docs/data/lithium-2026-conversion-spread.md Table C; realConversionSpread)', 'a netback at the realised spread (at the table\'s Nov 2026 SC6 (CN ORE 46 700) the spot spread 62 600 − 46 700 / 0.85 ≈ 7 700 $/t Li is below every sourced Chinese conversion cost and no converter clears; the ORE start prices are re-based on the realised spread): (CN REFINED 62 600 − 14 200) x yields.refine 0.85 = 41 140 -> 41 100 $/t Li, 0.88 of the SC6 print'),
  't0Table.prices.CN.SCRAP': S('assumption', C, 'LFP black mass ≈ 0.85 of the carbonate Li value (startPrice.q3.CN.SCRAP basis: 0.85 x 62 600 = 53 200); China\'s recyclers ran in 2026, recycled output 12.6 kt Li at ≈ 20 % utilisation (t0Table.flows.SCRAP, t0Table.utilisation.SCRAP.world)',
    'an LFP-basis netback (the recyclers\' analogue of the converters\' netback): real NCM recyclers are carried by their nickel and cobalt credits, which let them pay an ≈ 0.7–0.85 lithium payable; the model counts lithium only, so it prices that as a lower lithium payable at which a recycler earns what a Chinese converter earns at t0 — converters and recyclers sell the same REFINED, so their margins meet: yields.recycle 0.82 x (CN REFINED 62 600 − recycler cash opex 25 000 (firms.recycler.cn-recycle.unitCost) − m_conv 5 200) − freight cn-market -> cn-recycle 2 600 = 23 968 -> 23 900 $/t Li (payable 0.47). m_conv = the CN converters\' capacity-weighted t0 margin per t Li, REFINED − opex − their cheapest reachable ORE / 0.85: Sichuan 62 600 − 10 400 − (35 000 + 3 890) / 0.85 = 6 447, Jiangxi 5 647, Qinghai 62 600 − 11 700 − (42 300 + 100) / 0.85 = 1 018; weights their t0 output 1 498 / 1 829 / 635 t/wk -> 5 208. An assumption: the margin equality is a model choice, not a sourced price'),
  't0Table.prices.CL.REFINED': S('C', C, '(estimate) no Chilean customs FOB print after Sep 2026 (C §3.1: Sep US$17 199/t LCE)', 'the Q3 ratio of the start prices kept: 62 624 x 96 300 / 102 100 = 59 100 FOB'),
  't0Table.prices.AR.REFINED': S('C', C, '(estimate) no Argentine Q4 print', 'the Q3 ratio of the start prices kept: 62 624 x 104 200 / 102 100 = 63 900 FOB'),
  't0Table.prices.AU.ORE': S('C', C, 'SC6 CIF China (t0Table.prices.CN.ORE, re-based) less the freight to China: FOB = CIF − freight (startPrice.q3.AU.ORE basis: CIF $1 302.6 − $70 = $1 232.6 FOB)', '41 100 − the bible\'s AU -> CN freight 2 500 $/t Li (routes.greenbushes>sichuan.cost; = $70/t SC6) = 38 600 $/t Li FOB'),
  't0Table.prices.ZW.ORE': S('C', C, '(estimate) Zimbabwe 6 % at 0.947 of Australian SC6 CIF (SMM 3 Jul 2026; startPrice.q3.ZW.ORE basis)', 'on its own basis (as AU and BR): 0.947 x CIF China 41 100 (t0Table.prices.CN.ORE) − bikita lane freight 3 890 = 35 032 -> 35 000 $/t Li FOB Beira'),
  't0Table.prices.ZW.REFINED': S('C', C, 'no Zimbabwe sulphate price at t0 in the model\'s basis: Zimbabwe\'s sulphate is sold to China for final conversion',
    'its netback from the China price: t0Table.prices.CN.REFINED 62 600 − the sulphate lane\'s freight 955 (routes.zw-sulphate>cn-cells) = 61 645 -> 61 600 $/t Li'),
  't0Table.prices.ML.ORE': S('assumption', C, '(estimate) no Malian FOB print (startPrice.q3.ML.ORE basis)', 'the Zimbabwe price, 35 000: African spodumene at the same discount to Australian SC6, on lanes with the same freight (routes.mali>sichuan.cost)'),
  't0Table.prices.BR.ORE': S('C', C, '(estimate) no Brazilian FOB print: Brazilian ore sells into the same CIF China market (startPrice.q3.BR.ORE basis)', 'CIF China 41 100 (t0Table.prices.CN.ORE) − brazil lane freight 3 300 = 37 800 $/t Li FOB'),
  't0Table.prices.world.ORE': S('C', C, 'SC6 FOB Australia (initPrice.ORE basis)', '= t0Table.prices.AU.ORE, 38 600'),
  't0Table.prices.world.REFINED': S('A', C, 'China carbonate ex-VAT (initPrice.REFINED basis)', '= t0Table.prices.CN.REFINED, 62 600'),
  't0Table.prices.world.SCRAP': S('assumption', C, 'NCM black mass Li payable 0.715 of carbonate (initPrice.q3.SCRAP basis, Fastmarkets 70–73 %): 0.715 x 62 624 = 44 800', 'keeps its ratio to t0Table.prices.CN.SCRAP (re-based there as a lithium-only netback): 44 800 x 23 900 / 53 200 = 20 126 -> 20 100'),
  't0Table.prices.world.PRODUCT': S('B', C, 'no November 2026 cell price; BNEF\'s 2026 survey is published in December', 'initPrice.PRODUCT kept: US$74/kWh = 740 000 $/t Li'),
  't0Table.utilisation.ORE.world': S('assumption', BIBLE, 'no mine utilisation after 2016 is sourced (C §4: mine capacity 2017–2026 = D)', 'the bible\'s 0.85 kept for running mines: a mine segment\'s capacity = its t0 output / 0.85'),
  't0Table.utilisation.PRODUCT.KR': S('assumption', C, 'no Korean / Japanese cell-plant utilisation is sourced (C §1.4 gives production only)', '= China\'s 0.53'),
  't0Table.cover.recycler': S('assumption', C, 'no recycler input stock is sourced (C §2)', 'the band of t0Table.cover.orePortChina, a converter\'s input stock'),
  't0Table.coverGene': S('C', C, 'the class bands of t0Table.cover (C §2)', 'each class draws its genome targetCover uniformly over its band: a converter holds its targetCover weeks of planned use after the week\'s use: the warm start puts that stock on hand, tick 1\'s arrival adds a week and its use takes it. Previously every class drew 2–8 weeks (an unsourced prior) and cell plants were filled to 2.2'),
  't0Table.tolledShare': S('C', { source: 'Fastmarkets, "Six key trends in the battery recycling market", 19 Jun 2023 ([S62])', url: 'https://www.fastmarkets.com/insights/six-key-trends-battery-recycling-market/', year: 2023 },
    'production scrap is 73 % of recycling feedstock (2023, world), and the cell plant keeps it: it tolls it to a recycler for a fee or is the recycler (firms.recycler.*.tolling; ≈ half in North America and a third in Europe in 2025, [S63])',
    '0.73: of a running recycler segment\'s t0 output, the part made under tolling from the production scrap of the cell plants it reaches; the rest is its own open-market sales. The table\'s recycled output is own plus tolled output, so the tolled part comes out of it, not on top'),
  't0Table.shelfCover': S('B', C, 'finished goods by holder (C §2): mine finished goods (Australia) 1–3 weeks; Chinese converters\' carbonate 0.5–1.5 weeks of output (Mysteel, May–Nov 2026); storage cells at cell makers ≈ 1.6 weeks (Jul 2026). Ex-China converter finished goods 9.4 weeks (Albemarle, all segments, in $ of cost of sales, C §2) is not used',
    'each producer keeps the mid of its class\'s band x its expected sales on its shelf after the week\'s trade (model choice): mines 2, refiners and recyclers 1, cell plants 1.6 weeks. One band per commodity\'s sellers, so the warm start\'s shelves are one multiple of the t0 flows and the realised t0 solve reproduces them. A mine or converter runs at its planned rate and its shelf moves freely inside the whole band (the low read on its planned output, the note\'s basis for converters, "cover on weekly output"): it carries weak sales as producer stock up to the band\'s high (mines 3 weeks of planned output; converters 1.5 weeks of the lower of planned output and sales, since Chinese converters keep in-house stock low, C §2b) and cuts output only there; below the low it makes more than its plan. The band is the 2026 destocking year\'s; the H1 2025 glut put more in producer stock (upstream 45 % of 44 days = 2.8 weeks, SMM via SunSirs, balance note §2), so the high is the conservative bound'),
  't0Table.channel.cover': S('assumption', C, 'no stock of cells delivered to a region and not yet deployed is sourced outside the storage chain', '4 weeks of the region\'s demand: about a month between cell delivery and deployment (pack, vehicle, dealer); the channel stage'),
  't0Table.channel.adjust': S('assumption', C, 'no adjustment time of a region\'s channel stock is sourced; real Chinese destocking ran ≈ 20 weeks (C §2)', '26 weeks: a region closes the gap between its channel stock and its target over half a year, so the 2026 front-load it holds at t0 (channel.frontLoad) unwinds over 2027 — 87 % of it in 52 weeks — near the ≈ 20 weeks the Chinese destocking took; 4 weeks emptied the excess in a quarter of no purchases'),
  't0Table.channel.frontLoad': S('C', OUTLOOK, 'China\'s battery export VAT rebate 6 % → 0 on 1 Jan 2027 (MoF/STA, 9 Jan 2026): projects in Australia, Japan and Korea "originally scheduled for grid connection in 2027 are being brought forward to 2026", short-term demand "could slip 2–3 %" (Jiemian, Jan 2026, B; outlook §2.3); the size of the 2027 unwind is not published (D)',
    '0.025 (mid of 2–3 %): 2027 orders pulled into 2026 = 2.5 % of a year of each region\'s t0 demand, held as excess channel stock at t0 = 0.025 x 52 x 4 612 = 6.0 kt Li world, unwound by the region\'s own rule (channel.adjust): its orders start 5 % below demand and the slip averages ≈ 2.2 % over 2027. Cross-check, the 2026 storage gap above 2025\'s shipments / installations ratio (612.4 / 330 = 1.86, a year with no rebate step): MS/BNEF 887 − 460 x 1.86 = 33 GWh = 3.3 kt, InfoLink 1 026 − 424 x 1.86 = 239 GWh = 23.9 kt (C); 6.0 kt lies inside. Previously the whole 2026 storage build (a year of map.build, 60.2 kt) was held as excess; but the 2025 gap of 28.2 kt (no front-load) did not unwind in 2026, so the gap is mostly not stock to destock, and that unwind cut orders to half of demand at t1 (REFINED-CN 0.57 x P0 by t6, ORE mines near zero by t9 on seed 1; late-2026 reports have stock below a month and drawing down)'),
  't0Table.otherUseElasticity': S('assumption', C, 'non-battery lithium use (glass, ceramics, greases, air treatment, casting flux, medical) is a small cost share of its products (C §1.5; USGS end-use shares)', '0.2: a price-taking final demand, d0 x (index / start index)^-0.2'),
  't0Table.map': S('C', BIBLE, 'the bible\'s nodes and templates (nodes.*.country, firms.*)', 'where each table cell runs: AU ore at Greenbushes and Pilbara, Zimbabwe\'s home conversion at Huayou\'s sulphate plant (refiner.zw-sulphate, fed by Arcadia\'s ore) and its ore exports as Bikita\'s, the RoW mines with no template at Mali, China\'s brine at Qinghai\'s integrated producers (their chemical output; brine is no ORE flow); Chile\'s and Argentina\'s chemicals at their integrated producers; the conversion of every country with no running hard-rock refiner (Kwinana and Leverkusen idle, KR, US) by Sichuan and Jiangxi; Korea\'s other chain and storage build at the RoW market (no KR region); RoW\'s non-battery chemicals at cn-cells (it imports them from China); the stock changes and the material loss (folded into them) at the buyers of the stage'),
  't0Table.sourceStocks': S('C', C, 'world stock change 2026e per holder, kt Li (C §1.1): concentrate +7.5, China carbonate −12.0, cathode/material −21.4 (residual), cells not in end use +107.7 = storage chain 60.2 + EV/other 47.5 (residual), scrap awaiting recycling +7.7 (residual)', 'kt x 1 000 / 52; the table\'s holders must sum to these within 1 t Li/wk'),
  't0Table.sourceTotals.mineOutput': S('C', C, 'mine output 2026e 340.0 kt Li (C §1.1, §1.2)',
    'band from C §1.2\'s country ranges: Chile 63–66 kt, Argentina 130–173 kt LCE x 0.1878 = 24.4–32.5 kt, Mali 15.0–18.8 kt (Mysteel), the rest at C\'s pick: low 340 − (28 − 24.4) − (16 − 15.0) = 335.4 kt; high 340 + 3 + (32.5 − 28) + (18.8 − 16) = 350.3 kt; ÷ 52 = 6 450–6 736 t Li/wk'),
  't0Table.sourceTotals.chemicalOutput': S('C', C, 'chemical output 2026e 310.4 kt Li (C §1.1, §1.3); S&P 2026 supply 1.58 Mt LCE = 297 kt (C §1.7)', 'band ± 20 kt, C §1.7\'s uncertainty of the chemical-output pick (yield 0.85–0.92, unreported ore); ÷ 52'),
  't0Table.sourceTotals.chemicalUse': S('C', C, 'chemicals bought 2026e = output 310.4 − China carbonate stock change (−12.0) = 322.4 kt Li (C §1.1: into battery materials 300.4 + non-battery 22.0)', '"chemical use" = chemicals bought (C §1.7), not USGS consumption. Band = C\'s own 2025 chemicals bought, output 274.8 − China carbonate stock change (−2.8) = 277.6 kt (C §1.1), grown by C §4\'s 2026e consumption growth +15–25 %: 319.2–347.0 kt; ÷ 52 = 6 139–6 673 t Li/wk'),
  't0Table.sourceTotals.cellProduction': S('C', C, 'cells 2026e ≈ 3 000 GWh = 300 kt Li (C §1.4)', 'band = C §1.7\'s 2025 spread (CABIA-based 2.09 TWh to EVTank 2.28 TWh) x C\'s 2026 growth (3.0 / 2.2): 285.0–310.9 kt; ÷ 52'),
  't0Table.sourceTotals.deployment': S('assumption', C, 'deployed in end use 2026e 1 923 GWh = 192.3 kt Li (C §1.5); C grows each end use by one year-to-date rate (points, no ranges)', 'band ± 5 % about C\'s 192.3 = 182.7–201.9 kt; ÷ 52. An assumption: C gives no growth range. The one alternative inside C, RoW storage at its uncapped +78 % instead of the +40 % cap (C §1.5), adds 2.3 kt, inside the band'),
};
