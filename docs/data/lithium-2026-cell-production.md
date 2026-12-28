# Lithium 2026: cell production against end use, and where the difference goes

Research note on the model's REFINED price at week 13, below 0.90 of its start.
Accessed 2026-10-16. Sections 1–3 are sourced or derived with the arithmetic shown; section 4
weighs the model options against them; section 5 is the measurement. The real sink for the cells
made beyond end use is a design fork (section 4); option D (section 3) is in the bible since
2026-10-16.

## Result

- **Production runs far ahead of end use, and the gap widened in 2026.** 2025: cells produced
  ≈ 2 075–2 300 GWh against end-use demand ≈ 1 590–1 600 GWh (ratio 1.30–1.45). H1 2026:
  "over 1.3TWh of cells produced", +56 % y/y, against +18 % for end-use demand [S1]; end use
  Jan–Jul 2026 > 1 TWh [S1], so H1 ≈ 0.86 TWh and production / end use ≈ **1.5** (C).
- **The difference sits mostly in the storage chain, not at the cell makers.** Storage cells
  shipped in H1 2026: 467.8 GWh (InfoLink, [S3]) – > 490 GWh (Benchmark, [S4]), against grid
  storage brought online 125.8 GWh [S4] and storage ≈ 21 % of end-use demand ≈ 180 GWh (C, [S1]).
  Cell makers' own storage-cell stock is small: ≈ 28 GWh, 0.36 months [S5]. The rest of the gap
  (≈ 0.14 TWh in H1, C) is the EV chain: China's domestic power-battery sales 538.6 GWh against
  domestic installations 335.6 GWh in H1 [S2] (vehicles exported, two-wheelers, industrial uses,
  channel stock; the residual is not split by any source [S6]).
- **A dated policy drives part of the 2026 build and ends at the model's t0.** China cut the
  export VAT rebate on batteries from 9 % to 6 % for 1 Apr–31 Dec 2026 and removes it on
  1 Jan 2027; exporters front-loaded overseas sales and storage projects due in 2027 were pulled
  into 2026 [S7]. The build is therefore neither a stationary cover nor a recurring flow the
  model can expect to continue after t0.
- **The bible's deployment figure is itself low, for a sourced reason.** `world.demand2026` grows
  the EV part of 2025 demand by H1 *unit* sales (+5.5 %); battery GWh grew much faster: EV battery
  demand +18 % against units +4 % (Benchmark, Jan–Jul [S1]), EV battery usage +19.7 % Jan–Aug
  (SNE [S8]). Re-basing the end-2026 run-rate on Benchmark's regional end-use growth (EV + BESS,
  GWh) raises it from 3 457.5 to **3 612.8 t Li/wk (+4.5 %)** and cuts the t0 REFINED surplus from
  ≈ 831 to ≈ 668 t Li/wk (section 3).

## Conventions

- Grades as in the sibling notes: A = primary text read; B = secondary source or a search digest
  of a primary one; C = derived here, arithmetic shown.
- 0.10 kg Li per kWh (100 t Li per GWh), as the bible (`lithium-2026-conversion-cells.md` §3).
- "End use" = Benchmark's battery demand (EVs of all kinds, storage installed, portables); "production"
  = cells made. CABIA's "installations" are domestic EV installations only.

## 1 Sourced figures

| Figure | Value | Source | Grade |
|---|---|---|---|
| World cells produced, H1 2026 | > 1.3 TWh, +56 % y/y; BESS 35 % of cell supply, 48 % of the increment | [S1] | A (fetched, Benchmark's own page data) |
| World end-use battery demand | Jan–Jul 2026 > 1 TWh, +21 %; EV +18 % (units +4 %), BESS +30 %, BESS 21 % share | [S1] | A |
| End-use demand by region, Jan–Jul 2026 y/y | China +6 %, North America −4 %, Europe +37 %, RoW +78 % | [S1] | A |
| EV battery usage, Jan–Aug 2026 | 844.2 GWh, +19.7 %; China +16.9 %, Europe +29.2 %, NA −23.7 % (73.1 GWh), Asia ex-China +76.0 %, S. America +179.9 % (BEV + PHEV + HEV) | [S8] | B |
| China production, H1 2026 | 1 068.9 GWh (+53.3 %); sales 979.4 (power 661.3, ESS 318.1); exports 181.3 (power 122.7, ESS 58.6); domestic power installs 335.6 (+12.0 %) | [S2] | A (fetched) |
| China production, Aug 2026 | 237.0 GWh (+69.8 %); Jan–Aug 1 523.9 GWh (+57.0 %); domestic installs 79.0 GWh | [S9] | B |
| ESS cell shipments, H1 2026 | 467.84 GWh (+94.8 %); 2026 forecast 1 026 GWh | [S3] | B |
| BESS cells shipped vs installed, H1 2026 | shipments > 490 GWh; grid BESS online 125.8 GWh (+27 %) | [S4] | B |
| ESS cell stock at cell makers | ≈ 28 GWh, 0.36 months of cover (Jul 2026); ESS cell output H1 437.8 GWh | [S5] | B (fetched digest) |
| China, Jan–Feb 2026 split | output 309.7 GWh: domestic EV 68.3, exports 48.0, storage sales 84.8, residual 108.6 (35 %) "channel inventory builds, two-wheelers, industrial applications, and timing gaps" | [S6] | B |
| China battery export VAT rebate | 9 % → 6 % from 1 Apr 2026, 0 from 1 Jan 2027; front-loading of exports, 2027 storage projects pulled into 2026 | [S7] | B (search digest of the wire copy; the pages answer 403) |
| 2025 production vs demand | production ≈ 2 075.6 GWh (bible R-B) – 2.3 TWh; demand ≈ 1.59–1.6 TWh; overcapacity ≈ 900 GWh (McKinsey) | `world.cells2025`, [S10] | B/C |

## 2 Where the cells beyond end use go (H1 2026, GWh)

| Item | GWh | Derivation |
|---|---|---|
| Cells produced, world | ≈ 1 300 | [S1] |
| End use, world | ≈ 860 | Jan–Jul > 1 000 x 6/7 (C; H1 is the weaker half, so a ceiling) |
| Gap | ≈ 440 | 1 300 − 860 |
| of which storage chain (shipped − installed) | ≈ 290–310 | 468–490 shipped [S3][S4] − ≈ 180 end use (21 % x 860) |
| of which cell-maker stock change | < 28 | the whole ESS stock is 28 GWh [S5] |
| of which EV chain and other uses (residual) | ≈ 110–150 | gap − storage chain; CABIA's domestic power sales − installs 203 GWh is the Chinese upper side [S2] |

At 0.10 kg Li/kWh the gap is ≈ 44 kt Li in a half year, ≈ 1 700 t Li/wk: 2.5x the model's
whole t0 REFINED surplus. China's August run-rate (237 GWh/month [S9], 84.6 % of world output,
`firms.cellmaker.cn-cells.capacity`) gives ≈ 280 GWh/month world, ≈ 6 460 t Li/wk of cells,
≈ 6 800 t/wk of REFINED intake at yield 0.95 — against the bible's REFINED supply of ≈ 4 471 t/wk
(4 281 from ore + 190 recycled, t=0 check, part 1). The bible's mines and refiners
are on the 2025 basis (`world.end2026`), which matches 2025 *production* within ≈ 7 %
(`world.balance2025`).

## 3 Derivation: deployment re-based on battery GWh (option D)

`world.demand2026` = 2025 demand per region x ((1 − storage share) x EV unit growth + storage
share x 1.45). Benchmark's regional end-use growth already holds EV and storage in GWh [S1], so:

| Region | 2025 t Li/wk | growth [S1] | end-2026 (D) | bible now |
|---|---|---|---|---|
| CN | 1 841 | 1.06 | 1 951.5 | 1 856.7 |
| EU | 577 | 1.37 | 790.5 | 751.7 |
| US | 336 | 0.96 | 322.6 | 324.3 |
| RoW | 308 | 1.78 | 548.2 | 524.7 |
| World | 3 062 | | **3 612.8** | 3 457.5 |

Cell intake at t0 = 3 612.8 / 0.95 = 3 802.9 t/wk (bible 3 639.5); REFINED surplus 4 471 − 3 803
≈ 668 t/wk (bible ≈ 831). The convention is the bible's: year-to-date growth applied to the 2025
average stands for the end-2026 run-rate. Benchmark's world total is +21 % on its own regional
weights; on the bible's 2025 weights the same regional rates give +18 %.

## 4 Options for the model

- **A (cell plants at production, with a real sink).** The real sink is a stage between
  shipment and use (storage systems awaiting commissioning, exported cells, vehicle and channel stock),
  i.e. a stock stage. Its 2026 build (≈ 1 700 t Li/wk) is not a cover the chain holds: it is
  policy-driven front-loading [S7] and storage cells shipped ≈ 2.6x installed, and the rebate
  ends at t0. No source gives a target cover that would size it; sizing it now would be a guess.
  Raising cell-plant capacity alone does nothing lasting: their produce decision reads sales, so
  the extra capacity idles (or its cells pile up and PRODUCT falls).
- **D (sourced, small): deployment on battery GWh, not unit sales.** Fixes a real error in
  `world.demand2026` (units +5.5 % stood in for GWh +18–20 %). Moves demand, cell plants and the
  regions' innovation; mines and refiners unchanged. Section 5: the wk13 median comes into the band.
- **B: Chinese conversion run at its sourced utilisation** (`realSalesUtil.refiner` 0.55)
  with the rest idle — changes the supply side instead; not measured here.
- **C: change nothing and record the gap.**

## 5 Measurement (20 seeds x 13 weeks)

| Run | adaptive med (p10–p90) | null med (p10–p90) |
|---|---|---|
| bible as is | 0.893 (0.864–0.988) | 0.899 (0.851–0.995) |
| option D, cell plants scaled only | 0.944 (0.876–1.062) | 0.921 (0.890–1.056) |
| option D in the bible | 0.930 (0.892–1.063) | 0.933 (0.897–1.058) |

The bible change also moves `initPenetration`, the PRODUCT lanes' `flow0` and capacities
(their `sources` notes); t=0 check, part 1: cell intake 3 640 -> 3 803, REFINED surplus 831 -> 668 t/wk,
t0 demand 3 457 -> 3 613. The second row scales the cell plants by 3 612.8 / 3 457.5 and re-solves each region's innovation for
its new demand on the same fleet and stock; it does not move `initPenetration`, route capacities
or `flow0`, which a bible change would (section 3 of `lithium-2026-end-2026-recalibration.md`
lists them).

## 6 What is weak

- H1 end use is read off a Jan–Jul figure (> 1 TWh); the gap could be ±50 GWh.
- The EV-chain residual is not split by any source [S6].
- Benchmark's regional growth is Jan–Jul year to date, not an end-2026 run-rate (the bible's
  existing convention).

## Sources

- [S1] Benchmark Mineral Intelligence, "Battery demand surpasses 1TWh in the first seven months of the year", Aug 2026 (page data, `_payload.json`). https://source.benchmarkminerals.com/article/battery-demand-surpasses-1twh-in-the-first-seven-months-of-the-year
- [S2] Fastmarkets (CABIA data), "China battery production surges 53% in H1 as energy storage demand and exports drive growth beyond EV market", Jul 2026. https://www.fastmarkets.com/insights/china-battery-production-surges-53-in-h1-as-energy-storage-demand-and-exports-drive-growth-beyond-ev-market/
- [S3] pv magazine / ESS News (InfoLink), "Energy storage cell shipment data for H1 2026 reveal three structural shifts", 17 Aug 2026. https://www.ess-news.com/2026/08/17/energy-storage-cell-shipment-data-for-h1-2026-reveal-three-structural-shifts/
- [S4] Energy-Storage.News (Benchmark data), "Global BESS deployments soar 27% in H1 2026", 2026 (search digest; 403 to fetch). https://www.energy-storage.news/global-bess-deployments-soar-27-in-h1-2026-saudi-arabia-drives-figures-in-june/
- [S5] SMM, "2026 Energy Storage Battery Cell Semi-Annual Review and Outlook", 10 Jul 2026. https://news.metal.com/newscontent/103999667-smm-analysis-riding-the-winds-in-and-outside-china-breaking-the-iron-law-of-old-cycles-2026-energy-storage-battery-cell
- [S6] C. Chico, The Battery Chronicle, "Only 22% of China's 310 GWh lithium-ion output reached a domestic EV", 6 Apr 2026 (CABIA data). https://christopherchico.substack.com/p/only-22-of-chinas-310-gwh-lithium
- [S7] Mining Weekly / Engineering News (wire), "Lithium soars as China to revoke battery export tax rebates", 12 Jan 2026 (search digest; 403 to fetch). https://www.miningweekly.com/article/lithium-soars-as-china-to-revoke-battery-export-tax-rebates-2026-01-12
- [S8] CnEVPost (SNE Research), "Global EV battery market share Jan–Aug 2026", 2 Oct 2026. https://cnevpost.com/2026/10/02/global-ev-battery-market-share-jan-aug-2026/
- [S9] CnEVPost (CABIA), "China EV battery installations Aug 2026", 16 Sep 2026 (search digest). https://cnevpost.com/2026/09/16/china-ev-battery-installations-aug-2026/
- [S10] McKinsey, "Battery 2035: Building new advantages" (2025 demand ≈ 1.6 TWh, overcapacity ≈ 900 GWh; search digest). https://www.mckinsey.com/features/mckinsey-center-for-future-mobility/our-insights/battery-2035-building-new-advantages
