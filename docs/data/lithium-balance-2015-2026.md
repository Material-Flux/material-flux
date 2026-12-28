# Lithium supply–use balance, 2015–2026

Research date: 2026-11-15. Scope: one internally consistent balance of the real lithium chain
for 2025 (actual) and 2026 (latest estimate), the stocks at the end of each year, prices
monthly from 2020-01, the 2025 cost curve, the annual history 2015–2026 for a hindcast, and
the dated behavioural episodes that are the realism yardstick. It builds on the sibling notes
(`lithium-2026-mining.md` = R-A, `-conversion-cells.md` = R-B, `-demand-recycling.md` = R-C,
`-prices-trade-finance.md` = R-D, `-inventory-cover.md`, `-cell-production.md`,
`-price-indices.md` = R32, `-end-2026-recalibration.md`, and
`docs/research/notes/real-world-2026.md` = R) and does not re-research their numbers; it cites
them. No engine or bible change here. The monthly price series are also in
`lithium-balance-2015-2026-prices.csv`.

## Result in one paragraph

The real chain does not balance "supply = deployed batteries"; it balances only with four
sinks the world bible does not have. In 2025 the mines produced **298 kt Li** (USGS 290 kt on its own basis, 288.4 kt in this note's country rows, plus
≈ 9.5 kt from Nigeria, Namibia, the US and others), the chemical stage made **275 kt Li**
(brine 110 + converted hard rock 155 + recycled 10; conversion lost 23), and only **159 kt Li**
(1 590 GWh at 0.10 kg/kWh, = 3 062 t Li/wk, the bible's t0 demand to the tonne) went into
batteries that were deployed that year. The other 116 kt Li of chemicals went to non-battery
uses (21 kt; another 10 kt of concentrate went to glass and ceramics without becoming a
chemical), production scrap (12 kt), cathode/material stock and losses (25 kt), and **cells
made but not yet in end use (61 kt Li ≈ 1 170 t Li/wk)**, less a 3 kt draw on Chinese carbonate
stocks. Half of the 61 kt is the storage chain (612 GWh of ESS cells shipped against 330 GWh
installed). That is why the bible, sized on deployment, sits at 159 / 275 = **58 %** of the real chemical scale,
and why a bible whose refiners are sized on production and whose demand is sized on deployment
shows a REFINED surplus at t0: the real world carries the same gap, and it is larger
(2 271 t Li/wk in 2026 against the bible's 668). For 2026 the estimate is mines **340 kt Li**
(+14 %), chemicals **310 kt** (+13 %), cells **300 kt** (≈ 3.0 TWh, +36 %), deployment **192 kt**
(+21 %), and a destocking year: Chinese carbonate stocks −12 kt Li and cathode/material stocks
−21 kt Li, which is what the 2026 price spike (GFEX monthly mean CNY 60 600 in Jun 2025 →
188 800 in May 2026) and its collapse (99 600 in Oct, 89 600 in early Nov 2026) bracket. The
behavioural record is consistent across three cycles: Western hard-rock mines cut 14–25 months
after the price peak, within 1–3 months of spot falling through their cash cost, and restart
2–6 months after the decision; Chinese and Chinese-owned African supply did **not** cut on
price in 2023–2025 (China's carbonate output +43 % in 2025 at CNY 60–75 k), and the one large
Chinese stop (Jianxiawo, Aug 2025) was a permit decision, not a price one.

## 0. Conventions

- **Units.** t Li content unless a column says otherwise. 1 t LCE = 0.1878 t Li (the bible's
  factor). kt LCE = kt Li ÷ 0.1878.
  t Li/wk = kt Li × 1 000 ÷ 52. SC6 = 6 % Li2O = 0.0279 t Li/t. 1 GWh = 100 t Li (0.10 kg/kWh,
  bible). Prices: CNY/t incl. 13 % VAT for Chinese domestic quotes; US$/t of product otherwise.
- **Grades** (as in the sibling notes): **A** primary source read (agency, company filing,
  exchange data); **B** secondary source, or a primary seen only through a search-engine digest
  (marked *digest*); **C** derived here, arithmetic shown or reproducible from the script
  described in §6; **D** not found, stated as a gap. `(recall)` = from memory, not fetched; not
  used as a load-bearing number.
- **"Mine output"** follows USGS: brine operations report chemical output (already net of
  plant losses), hard-rock operations report concentrate. So conversion losses apply to hard
  rock only.
- **Sources** are numbered [n] in §7; sibling-note references are given by note and section.

---

## 1. Balance 2025 (actual) and 2026 (latest estimate)

### 1.1 The chain in one table

Every row is a flow in kt Li (and kt LCE, t Li/wk). Each stage closes: what enters = what leaves
+ stock change + loss. The global check at the bottom closes to 0.0 in both years (script, §6).

| Stage / flow | 2025 kt Li | 2025 kt LCE | 2025 t Li/wk | 2026e kt Li | 2026e kt LCE | 2026e t Li/wk | Grade, basis |
|---|---:|---:|---:|---:|---:|---:|---|
| **Mine output** (§1.2) | **297.9** | 1 586 | 5 729 | **340.0** | 1 810 | 6 538 | A (USGS) + C (others; 2026 by country) |
| of which brine (CL, AR, CN brine, US) | 110.0 | 586 | 2 115 | 125.0 | 666 | 2 404 | A/C |
| of which hard rock (spodumene, lepidolite, petalite) | 187.9 | 1 001 | 3 613 | 215.0 | 1 145 | 4 135 | C |
| − mineral concentrate used directly (glass, ceramics) | 10.0 | 53 | 192 | 10.5 | 56 | 202 | C: R-B §4 (≈ 4 % of use takes ORE) |
| − concentrate stock change (mines, ports, traders) | 0.0 | 0 | 0 | +7.5 | 40 | 144 | D for 2025; C for 2026 (§2) |
| = hard rock into converters | 177.9 | 947 | 3 421 | 197.0 | 1 049 | 3 788 | C |
| − conversion loss (yield 0.87) | 23.1 | 123 | 445 | 25.6 | 136 | 493 | C: R-B §2 (0.80–0.96 by product; bible 0.85) |
| = converted hard rock | 154.8 | 824 | 2 976 | 171.4 | 913 | 3 296 | C |
| + recycled lithium (secondary) | 10.0 | 53 | 192 | 14.0 | 75 | 269 | A (IEA 2025) / C (+40 % 2026) |
| **= chemical output** (§1.3) | **274.8** | 1 463 | 5 284 | **310.4** | 1 653 | 5 969 | C (IEA 319 / S&P 297 in §1.7) |
| − non-battery chemical use | 21.0 | 112 | 404 | 22.0 | 117 | 423 | A (USGS 8 % of 263 kt) / C |
| − chemical stock change (China carbonate) | −2.8 | −15 | −54 | −12.0 | −64 | −231 | B (SMM 2025 −10–20 kt LCE) / C (§2) |
| = chemicals into battery materials | 256.6 | 1 366 | 4 934 | 300.4 | 1 600 | 5 777 | C |
| − material losses (2 %) | 5.1 | 27 | 99 | 6.0 | 32 | 116 | assumption |
| − cathode/precursor/electrolyte stock change (residual) | +19.9 | 106 | 382 | −21.4 | −114 | −412 | C, residual (§1.4) |
| = Li into cell plants | 231.6 | 1 233 | 4 454 | 315.8 | 1 682 | 6 073 | C |
| − production scrap (5 % of intake) | 11.6 | 62 | 223 | 15.8 | 84 | 304 | A (Fastmarkets 5 %, recalibration §2) |
| **= finished cells** (§1.4) | **220.0** | 1 171 | 4 231 | **300.0** | 1 597 | 5 769 | B (2.2 TWh) / C (3.0 TWh) |
| − cells not yet in end use (stock, pipeline, unallocated) | 60.8 | 324 | 1 169 | 107.7 | 573 | 2 071 | C, residual (§1.5) |
| **= deployed in end use** (§1.5) | **159.2** | 848 | 3 062 | **192.3** | 1 024 | 3 698 | A (IEA GWh) / C |
| − end-of-life arisings | 15.0 | 80 | 288 | 18.0 | 96 | 346 | C: R-C §5.1 (11–23 kt) |
| = addition to stock in use | 144.2 | 768 | 2 773 | 174.3 | 928 | 3 352 | C; stock end-2025 ≈ 539 kt (R-C §2.4), end-2026 ≈ 713 |
| Recycler feed (scrap + collected EoL) | 12.2 | 65 | 235 | 17.1 | 91 | 328 | C: output ÷ 0.82 |
| − recycling loss | 2.2 | 12 | 42 | 3.1 | 16 | 59 | C |
| EoL collected / not collected (50 %) | 7.5 / 7.5 | 40 / 40 | 144 / 144 | 9.0 / 9.0 | 48 / 48 | 173 / 173 | B (≈ 50 %, R-C §5.2) |
| Scrap + collected EoL stored, awaiting recycling | +6.9 | 37 | 132 | +7.7 | 41 | 148 | C, residual |
| **Global check**: mine + recycled = all sinks above | 307.9 = 307.9 | | | 354.0 = 354.0 | | | C |

The three residual rows (concentrate stock 2026, cathode/material stock, cells not yet in end
use) are where every intensity and coverage error lands. They are named, not hidden: §1.4 and
§1.5 split them as far as sources allow.

### 1.2 Mine output by country

| Country | Type | 2025 kt Li | 2025 kt LCE | 2025 t Li/wk | 2026e kt Li | 2026e t Li/wk | 2026 basis |
|---|---|---:|---:|---:|---:|---:|---|
| Australia | hard rock (spodumene) | 92.0 | 490 | 1 769 | 102.0 | 1 962 | C: exports to China Jan–Aug 2026 +8.4 % y/y (Comtrade, §3.1 CSV) + H2 restarts Bald Hill 3.9 and Ngungaju 4.5 kt/yr (R-A §2) |
| Chile | brine | 56.0 | 298 | 1 077 | 63.0 | 1 212 | C: SQM 2026 sales guidance +15 % (R §4b); Albemarle flat. Chilean carbonate exports Jan–Sep 2026 209 kt vs 160 kt (+30 %, Comtrade), partly SQM stock sales (Q2 sales +59 % y/y): 63 is the low end, 66 the high end |
| China, brine (Qinghai, Tibet) | brine | 30.0 | 160 | 577 | 33.0 | 635 | C: +10 % (R-A §2 China; new 40 kt LCE plant end-Sep 2025) |
| China, hard rock (Jiangxi lepidolite, Sichuan spodumene) | hard rock | 32.0 | 170 | 615 | 29.0 | 558 | C: Jianxiawo idle all 2026 except a brief July restart [13]; Benchmark cut its 2026 output 62.5 → 32 kt LCE (R §4b); Sichuan up |
| Zimbabwe | hard rock (spodumene, petalite) | 28.0 | 149 | 538 | 36.0 | 692 | C: MMCZ concentrate exports Jan–Sep 2026 1.0 Mt vs 0.785 Mt (+27 %) [11]; Q4 ≥ 0.5 Mt ahead of the 1 Jan 2027 ban (Mysteel) [11] |
| Argentina | brine | 23.0 | 122 | 442 | 28.0 | 538 | B: 2025 = 120 kt LCE (Secretaría de Minería *digest*) [12]; 2026 forecasts 130–173 kt LCE (Argus, SMM, CAEM) → 150 |
| Brazil | hard rock | 12.0 | 64 | 231 | 10.0 | 192 | C: Sigma idle to Jan 2026, paused 17 Jul, halted 30 Sep 2026 (recalibration §4) |
| Mali | hard rock | 9.4 | 50 | 181 | 16.0 | 308 | C: Mysteel 15.0–18.8 kt Li (R-A §2) |
| Canada | hard rock | 5.6 | 30 | 108 | 6.0 | 115 | C |
| Nigeria (not in USGS) | hard rock, artisanal | 5.0 | 27 | 96 | 12.0 | 231 | C: Benchmark ≈ 12 % of African mined Li in 2025 (R-A §2); China imported 606 kt of Nigerian ore in H1 2026 and 190 kt in Sep [10] at an unknown, low grade |
| Namibia, US (withheld), Portugal, others | mixed | 4.9 | 26 | 94 | 5.0 | 96 | C (USGS 2024 Namibia 2.7; Portugal 0.38) |
| **World** | | **297.9** | **1 586** | **5 729** | **340.0** | **6 538** | |
| USGS-basis world (excl. Nigeria, Namibia, US withheld and others; incl. Portugal 0.4) | | 288.4 (USGS: 290) | | | ≈ 323 | | |

Cross-checks. (i) China's ore imports 2025: 7.75 Mt (SMM [9]); SMM converts December's 788.5 kt
to ≈ 78.5 kt LCE, i.e. 0.0187 t Li per t of ore (C), so 2025 imports ≈ 145 kt Li, against
ex-China hard rock in the table of 156 kt less ≈ 6 kt converted outside China = 150 (B/C,
within 4 %). (ii) 2026: imports H1 4.434 Mt (+26.9 %), Aug 906.6 kt, Sep 970.1 kt [10] →
≈ 9.5–10 Mt for the year ≈ 180–187 kt Li at the 2025 grade (C), +25 %, more than the +14 %
in the table; the difference is the port and trader stock build (§2: 386 kt physical in
Aug 2026) and the Zimbabwean front-running before the ban.

### 1.3 Chemical conversion by country

| Country | 2025 kt Li | 2025 t Li/wk | 2026e kt Li | 2026e t Li/wk | Composition (C) |
|---|---:|---:|---:|---:|---|
| China | 189.0 (68.8 %) | 3 635 | 205.5 (66.2 %) | 3 952 | converted hard rock 150.0 / 159.9 + Qinghai brine 30 / 33 + recycling 9.0 / 12.6 |
| Chile | 56.0 | 1 077 | 63.0 | 1 212 | brine to carbonate/hydroxide at La Negra and Salar del Carmen |
| Argentina | 23.0 | 442 | 28.0 | 538 | carbonate and chloride at site |
| Australia | 2.5 | 48 | 3.0 | 58 | Kwinana T1 (35–46 % of nameplate), Covalent ramp; Kemerton idle (T1 from 11 Feb 2026) (R-B §1a) |
| Zimbabwe | 0.3 | 6 | 5.0 | 96 | Huayou sulphate plant from Oct 2025; 33.8 kt sulphate exported Jan–Sep 2026 (MMCZ via Mysteel) [11] |
| Korea | 2.1 | 40 | 1.8 | 35 | POSCO Gwangyang (lines idled Dec 2025) + recycling |
| USA | 1.5 | 29 | 3.0 | 58 | Silver Peak brine + Tesla Robstown from Jan 2026 |
| EU, Japan, others (mostly recycling) | 0.4 | 8 | 1.1 | 21 | AMG Bitterfeld ramp 2H 2026 |
| **World** | **274.8** | **5 284** | **310.4** | **5 969** | |
| of which conversion loss (not output) | 23.1 (China 22.4) | 445 | 25.6 | 493 | yield 0.87 on hard rock |

China's share here (66–69 %) is below IEA's 75 % (235 / 319 kt, R-B §1a) because Chile and
Argentina are counted at their own first production; Chinese statistics count a second time
the imported crude carbonate, chloride and Chilean sulphate (≈ 90 kt physical in 2025, SMM [8])
that Chinese plants refine. The same double count is why Chinese carbonate output can grow
+43 % (2025) and ≈ +45 % (2026: SMM H1 622 kt, H2 forecast 786 kt [14]) while world mine output
grows +31 % and +14 %: part of the growth is hydroxide lines switched to carbonate, reprocessed
imports and recycling (Mysteel's weekly route data put recycling at 11 % of Chinese carbonate in
Sep 2026, `lithium-2026-conversion-spread.md` §4).

### 1.4 Battery materials and cells by region

| Stage | 2025 | 2026e | Source, grade |
|---|---|---|---|
| China cathode output | LFP ≈ 3.75 Mt (+60 %) × 4.40 % Li = 165 kt Li; ternary ≈ 0.82 Mt (+20 %, plant utilisation 45 %) × 7.1 % = 58 kt Li | ternary makers "consuming existing raw material stocks" (Jun 2026); LFP Oct 2026 +0.76 % m/m (Mysteel) | A (SMM via R-B §3) / B |
| Li into battery materials, world | 256.6 kt; China cathode alone ≈ 223 kt (87 %) | 300.4 kt | C (§1.1) |
| Cathode/precursor/electrolyte stock change | **+19.9 kt** (build; cathode plants overproduced, ternary at 45 % utilisation) | **−21.4 kt** (draw) | C residual; it also absorbs the intensity error: at 0.105 instead of 0.10 kg/kWh, cells take +11 kt (2025) and the build falls to ≈ 9 kt |
| Cells produced, world | **2 200 GWh** (Benchmark, 86 % China) [15 *digest*]; EVTank shipments 2 280.5 GWh, China 1 888.6 (82.8 %) [16 *digest*] | **≈ 3 000 GWh** (C): China CABIA Jan–Aug 1 523.9 GWh (+57 %) (`lithium-2026-cell-production.md` [S9]) → China ≈ 2 600; ex-China ≈ 400 | B / C |
| Cells by region, GWh (t Li/wk at 0.10) | China 1 890 (3 635), Korea 55 (106), Japan 35 (67), EU 100 (192), US 110 (212), other 10 (19) | China 2 600 (5 000), Korea 60 (115), Japan 35 (67), EU 135 (260), US 140 (269), other 30 (58) | C; ex-China split is weak (R-B §1b) |
| Production scrap | 11.6 kt (5 %) | 15.8 kt | A (rate) / C |

Ownership differs from geography: Korean and Japanese firms make most of their cells in China,
Europe and the US (LGES, SK On, SDI, Panasonic 15–19 % of EV installs, R-B §1b). The table is
geography, as the model's nodes are.

### 1.5 End use by region and application, and the cells that are not yet in end use

Deployment (GWh) is end use by region of use: IEA EV battery deployment and storage additions,
Benchmark portables (R-C §1.2). 2026 grows each cell by the sourced year-to-date rate.

| End use | 2025 GWh | 2025 kt Li | 2025 t Li/wk | 2026e GWh | 2026e kt Li | 2026e t Li/wk | 2026 growth basis |
|---|---:|---:|---:|---:|---:|---:|---|
| EV, China | 733 | 73.3 | 1 410 | 857 | 85.7 | 1 648 | SNE Jan–Aug +16.9 % |
| EV, Europe | 251 | 25.1 | 483 | 324 | 32.4 | 623 | +29.2 % |
| EV, USA | 113 | 11.3 | 217 | 86 | 8.6 | 165 | North America −23.7 % (credit expiry 30 Sep 2025) |
| EV, rest of world | 85 | 8.5 | 163 | 150 | 15.0 | 288 | Asia ex-China +76 %, S. America +180 % |
| Storage, China | 189.5 | 18.9 | 364 | 246 | 24.6 | 473 | Benchmark BESS end use +30 % |
| Storage, USA | 57 | 5.7 | 110 | 62 | 6.2 | 119 | H1 2026 30.8 GWh installed (R §0) |
| Storage, Europe | 24 | 2.4 | 46 | 32.9 | 3.3 | 63 | Europe end use +37 % |
| Storage, rest of world | 59.5 | 6.0 | 114 | 83 | 8.3 | 160 | RoW end use +78 % (capped at +40 % for storage) |
| Portables (consumer electronics, tools) | 80 | 8.0 | 154 | 82 | 8.2 | 158 | +3 % (assumption) |
| **Deployed batteries** | **1 592** | **159.2** | **3 062** | **1 923** | **192.3** | **3 698** | +21 % = Benchmark end use Jan–Jul 2026 [`-cell-production` S1] |
| Non-battery, as chemicals (greases 2 %, air treatment 1 %, casting flux 1 %, medical 1 %, other 3 %) | | 21.0 | 404 | | 22.0 | 423 | A: USGS 2025 shares × 263 kt |
| Non-battery, as mineral concentrate (ceramics and glass 4 %) | | 10.0 | 192 | | 10.5 | 202 | A/C |

Sources of the 2026 growth rates: SNE Research and Benchmark via `lithium-2026-cell-production.md`
§1 (A/B). The 2026 total (192.3 kt) sits within 3 % of the bible's re-based end-2026 run-rate
(3 612.8 t Li/wk = 187.9 kt/yr).

**Cells made but not in end use** (2025: 60.8 kt Li = 608 GWh; 2026: 107.7 kt = 1 077 GWh):

| Component | 2025 | 2026e | Source, grade |
|---|---|---|---|
| Storage chain: ESS cells shipped − storage installed | 612.4 − 330 = **282 GWh = 28.2 kt Li** | 1 026 (InfoLink forecast) − 424 = **602 GWh = 60.2 kt** | B: InfoLink [17 *digest*]; IEA 330 GWh (R-C §1.1) |
| EV and other chain (vehicles and packs in the pipeline, exports in transit, two-wheelers and industrial uses outside "end use", category mismatch between production and demand statistics) | 32.6 kt (residual) | 47.5 kt (residual) | C; China Jan–Feb 2026: 35 % of cell output was "channel inventory builds, two-wheelers, industrial applications, and timing gaps" (`-cell-production` [S6], B) |
| Policy driver 2026 | — | China's battery export VAT rebate 9 → 6 % from 1 Apr 2026, 0 from 1 Jan 2027: exports and 2027 storage projects front-loaded into 2026 | B (`-cell-production` [S7]) |

### 1.6 Stock in use, end of life, collection, recycling

| Flow | 2025 | 2026e | Source, grade |
|---|---|---|---|
| Lithium in use, end of year | ≈ 539 kt (EV 436, storage 67, portables 36) | ≈ 713 kt (bible regions: 701) | C: R-C §2.4 (±25 %); recalibration §2 |
| End-of-life arisings | 15 kt (range 11–23) | 18 kt | C: R-C §5.1; +20 % (assumption) |
| Collected to a recycler | ≈ 50 % = 7.5 kt | 9.0 kt | B: R-C §5.2 |
| Production scrap arising | 11.6 kt | 15.8 kt | §1.4 |
| Recycler feed | 12.2 kt (≈ 73 % production scrap) | 17.1 kt | C: output ÷ 0.82; share from recalibration §2 |
| Recycled output | **10 kt** (IEA: 7 kt 2024, +> 40 %) | **14 kt** | A [IEA via R-C §6.2] / C |
| Recycling utilisation | 15–25 % of material-recovery capacity | Western black-mass volumes "peaked Q3/Q4 2025 and significantly declined in 2026" | A/B (R §4b) |

### 1.7 Where the published balances disagree, and the pick

| Quantity | Sources | Pick and reason |
|---|---|---|
| Mine output 2025 | USGS 290 kt (A); IEA 302 kt (A, annex); GlobalData 338 kt (B); Cochilco ≈ 271 kt (C) | **USGS by country + 9.5 kt unreported (Nigeria, Namibia, US) = 298 kt**: USGS is primary, per country and calendar year; the add-on brings it to IEA's total without IEA's higher Australia (104 vs 92) and China (70 vs 62) |
| Chemical output 2025 | IEA 319 kt (A); R-B bottom-up ≈ 285 kt (C); this note 275 kt (C); SMM China carbonate 970 kt LCE = 182 kt Li + imports 250 kt LCE (B) | **275 kt (mass-balance bound)**: chemicals cannot exceed brine + hard rock × yield + recycling + concentrate destock = 110 + 178 × 0.87 + 10 = 275 + destock. IEA's 319 would need ≈ 44 kt Li (≈ 2.4 Mt of ore at the import grade) drawn from concentrate stocks that no series shows. Uncertainty ±20 kt (yield 0.85–0.92, unreported ore) |
| Demand 2025 | IEA 275 kt (supply-chain basis, A); USGS 263 kt (A); UBS 1.70 Mt LCE = 319 kt (B); Cochilco 1.34 Mt LCE = 252 kt (B) | Not one number: "demand" means chemicals bought (IEA, USGS ≈ 263–275) or batteries deployed (159). The balance carries both and the stages between |
| Market balance 2025 | S&P +141 kt LCE surplus; Morgan Stanley +61; Macquarie +48 before recycling; SMM China net destock 10–20 kt LCE (all B) | **Chemical stage: −15 kt LCE (China destock, SMM)**; the analysts' "surplus" is mostly what this note books as cathode stock (+106 kt LCE) and cells not in end use (+324 kt LCE), i.e. stock downstream of the chemical market |
| Market balance 2026 | Morgan Stanley −80 kt LCE; UBS −22; Fastmarkets −1.5 (*digest*); S&P supply 1.58 vs use 1.48 Mt LCE = +100 (all B, mostly via Skillings) | **Chemical stage −64 kt LCE (destock)** plus cathode destock −114 kt LCE (C). S&P's supply 1.58 Mt LCE = 297 kt Li is within 5 % of this note's 310 |
| Cells 2025 | Benchmark 2.2 TWh; EVTank 2.28 TWh; CABIA China 1 755.6 GWh + ex-China ≈ 330 = 2.09 TWh (R-B) | **2.2 TWh** (middle; Benchmark also gives the demand series used) |
| Recycled output 2025 | IEA ≈ 10 kt (A); Mysteel route data imply Chinese recycled carbonate ≈ 2 975 t LCE/wk in Sep 2026 ≈ 29 kt Li/yr annualised (B/C) | **IEA 10 kt for 2025, 14 kt for 2026**; the Mysteel route probably includes reprocessed off-spec and production scrap re-entering as "recycling"; flagged in §6 |

### 1.8 What this means for the model's t0

- **The 58 %.** The bible's demand is deployment: 3 062 t Li/wk (2025) and 3 612.8 (end-2026),
  within 3 % of this note's 3 062 and 3 698. Real chemical output is 5 284 (2025) and 5 969
  (2026) t Li/wk. Deployment / chemicals = 58 % (2025) and 62 % (2026).
- **The REFINED surplus at t0 (≈ 670–830 t Li/wk) is real, and larger.** Real chemicals minus
  deployment is 2 222 t Li/wk in 2025 and 2 271 in 2026. In the real chain it is absorbed by
  non-battery use (404 / 423), production scrap (223 / 304), material stock and losses
  (+481 / −296), Chinese carbonate stock change (−54 / −231) and cells not yet in end use
  (1 169 / 2 071) (2025 / 2026). The bible has none of these sinks, so its
  refiners, sized on production (4 516 t Li/wk REFINED at t0: refiners 4 292 + recyclers 224, a model run, seed 1), face a
  demand sized on deployment.
- **Scale of the bible's refining.** 4 516 t Li/wk is 76 % of the 2026 real chemical output
  (5 969) and 85 % of 2025's (5 284); the mines' 6 110 t Li/wk at t0 (same run; 6 173 previously) is 93 %
  of this note's 2026 mine output (6 538).
- **Exit rate.** End-2026 runs above the 2026 average: Chinese carbonate 117.7 kt in Oct and
  121.8 kt planned for Nov 2026 (Mysteel [14]) against a Jan–Oct mean of ≈ 107 kt/month (SMM H1,
  Mysteel H2; the two samples differ); mines add
  the H2 restarts (Bald Hill, Ngungaju, Finniss) and lose Sigma (halted 30 Sep 2026).

---

## 2. Stocks at end 2025 and end 2026: weeks of cover by stage

Cover = stock ÷ the stage's weekly flow from §1.1 (t Li/wk) unless the row names another base.
The definitions differ between series by up to 2× (`lithium-2026-inventory-cover.md` §1); a
cover is comparable only inside one series.

| Stage | End 2025 | End 2026 (latest) | Cover (weeks) | Source, grade |
|---|---|---|---|---|
| Mine finished goods (Australia) | not published | PLS sold 35.6 kt concentrate more than it made in Q2 2026 (1.9 weeks of its sales drawn) | 1–3 (band) | A for the flow, D for the level ([14] of `-inventory-cover`) |
| Concentrate at Chinese ports + ore traders | "low levels" (May 2026); no 2025 tonnage | 236 kt port + 150 kt traders = 386 kt physical (Aug 2026) ≈ 7.2 kt Li at 0.0187 t Li/t | **1.9** on 2026 conversion input (3 788 t Li/wk); 2.2–2.5 on import flow | B (Mysteel) / C |
| Zimbabwean ore at Chinese ports before the ban | — | "only a one-quarter buffer" for the 2027 ban (Mysteel, Oct 2026) | ≈ 13 on Zimbabwe's flow | B [11] |
| Converters' carbonate, China | 33 kt LCE (Sep 2025, SMM) | 18.4 kt LCE (May 2026); converters −1.73 % w/w (4 Nov 2026, Mysteel) | 0.5–1.5 of output | B (`-inventory-cover` §2b) |
| Traders + GFEX receipts | GFEX receipts not reported for Dec 2025 | traders 47 kt LCE (end-Sep 2026, "yearly low"), +2.03 % w/w on 4 Nov; receipts > 47 000 lots (Sep) | 1–2; receipts 1.4–2.1 | B |
| Cathode and material plants | 15–16 days (Sep 2025, SMM) | −2.27 % w/w (4 Nov 2026) | 2.1–2.3 | B |
| **Total Chinese carbonate stock** | **111.5 kt LCE (12 Dec 2025, SMM old sample) = 20.9 kt Li**; SMM: "below one month"; 44 days H1 2025 → 26 days early Jan 2026 | **Mysteel 207-player sample: 203 kt LCE (early Jun) → 113.6 kt (end-Sep 2026), destocking slowed to −0.63 % w/w by 4 Nov; Mysteel's own projection ≈ 15 days in Nov 2026. SMM re-based sample: 52.1 kt LCE (22 Oct 2026)** | 2025: 5.6 on China's ≈ 3 700 t Li/wk use; 2026: 4.9 (113.6 kt = 21.3 kt Li on ≈ 4 330 t Li/wk, 75 % of §1.1) or 2.1 (Mysteel's own 15 days) | B ([3] and [14] of `-inventory-cover`); [8]; C |
| Hydroxide, all holders | — | "roughly one month" (H1 2026) | ≈ 4 | B (*digest*) |
| Benchmark China chemicals + cathode | — | 92.7 kt LCE end-Aug 2026, −10 % YTD; no H1 build | — | B (R §4b) |
| Ex-China converter (Albemarle, all segments, $) | finished goods $620.7 M (31 Dec 2025) | finished goods $832.9 M = 66 days of cost of sales; total inventory 109 days (30 Jun 2026) | 9.4 / 15.6 | A/C (`-inventory-cover` §2b) |
| Storage cells at cell makers | — | ≈ 28 GWh = 2.8 kt Li, 0.36 months of output (Jul 2026) | ≈ 1.6 | B (`-cell-production` [S5]) |
| Cells/systems shipped, not installed (stock building) | +28 kt Li in 2025 (storage chain alone) | +60 kt Li in 2026 | flow, not a level | C (§1.5) |
| In transit (ocean) | AU → CN ≈ 12 days; CL/AR → Asia ≈ 5 weeks | same | AU ore ≈ 1.7 weeks of its flow; Chilean chemicals ≈ 5 | C (R-D §3) |
| World, all stages | — | ≈ 350 kt LCE "frequently quoted" | — | B− (unverified aggregate, R §4b) |

**The destocking and restocking cycle, 2023–2026** (China carbonate unless stated):

| Period | Movement | Evidence, grade |
|---|---|---|
| 2023 | build: analysts' surplus ≈ 175 kt LCE | Fastmarkets via R §10 (B) |
| 2024 | build: surplus ≈ 154 kt LCE (Macquarie 58 kt); SMM stock "well above a month" | B |
| H1 2025 | build continues; 44 days of cover; upstream holds 45 % of stock | SMM via SunSirs (B) |
| H2 2025 | draw: 142.4 kt (7 Aug) → 111.5 kt (12 Dec); 2025 net −10–20 kt LCE; upstream share → 20 % | SMM (B) |
| Jan–Feb 2026 | draw: marketable stock −16.6 kt in one week (6 Feb, "largest weekly decline on record") | Mysteel (B) |
| Jun–Sep 2026 | draw: 203 → 113.6 kt LCE (207-player sample), 20 weeks of destocking by late Aug | Mysteel (B) |
| Oct–Nov 2026 | draw slows (−0.63 % w/w); traders rebuild from a yearly low; price −34 % Sep → Nov | Mysteel (B); GFEX (A) |

---

## 3. Prices

### 3.1 Monthly, 2020-01 to 2026-11

No free source publishes monthly spot assessments (Fastmarkets, Benchmark, SMM, Platts are
paywalled; `lithium-2026-price-indices.md` §2a). The table therefore combines four kinds of
series, each internally consistent, and the dated spot prints that anchor them:

- **GFEX** main continuous contract (碳酸锂主连), mean of daily closes per month, CNY/t incl. VAT,
  from Jul 2023 (A: exchange data through the Eastmoney kline API,
  `push2his.eastmoney.com/api/qt/stock/kline/get?secid=225.lcm&klt=101`, fetched 2026-11-15; last
  close 13 Nov 2026: 90 580). Futures track spot within days (R §2a).
- **Trade unit values** (A: UN Comtrade monthly, public preview API, fetched 2026-11-15):
  value ÷ net weight. They lag spot by 1–3 months (index-linked contracts, R32 §3) and mix grades:
  - *AU spod FOB*: Australia's exports of HS 2530.90 to China, FOB, US$/t of concentrate (mixed
    grade, ≈ 5 % Li2O on average in 2025, C; not SC6-adjusted);
  - *CL carb FOB*: Chile's exports of HS 2836.91 (lithium carbonate) to all destinations, US$/t;
  - *KR hyd CIF*: Korea's imports of HS 2825.20 (lithium oxide and hydroxide) from China, US$/t.
- **USGS** spot points (A, MCS 2021–2026): China carbonate CIF, hydroxide (CIF or FOB as
  stated by USGS), SC6 (CIF China to 2022, FOB Australia from 2023), January and November.
- **Spot prints** with their source in the last column (A/B as marked).

Conversion to the bible's units: China domestic CNY/t → $/t Li ex-VAT = CNY ÷ 1.13 ÷ FX ÷ 0.1878;
SC6 $/t → $/t Li = ÷ 0.0279.

| Month | GFEX mean, CNY/t | China carbonate spot print, CNY/t | USGS carbonate CIF China, $/t | CL carb FOB, $/t | USGS hydroxide, $/t | KR hyd CIF from CN, $/t | AU spod FOB to CN, $/t conc. | USGS SC6, $/t | SC6 print, $/t |
|---|---:|---|---:|---:|---:|---:|---:|---:|---|
| 2020-01 |  |  | 7 100 | 8 890 | 7 800 | 15 410 | 549 |  |  |
| 2020-02 |  |  |  | 6 511 |  | 14 635 | 455 |  |  |
| 2020-03 |  |  |  | 6 774 |  | 14 620 | 425 |  |  |
| 2020-04 |  |  |  | 5 850 |  | 13 137 | 455 |  |  |
| 2020-05 |  |  |  | 5 667 |  | 15 857 | 388 |  |  |
| 2020-06 |  |  |  | 7 070 |  | 11 719 | 340 |  |  |
| 2020-07 |  | ≈ 40 000 (mid-2020, CLS) |  | 8 703 |  | 11 959 | 348 |  |  |
| 2020-08 |  |  |  | 5 942 |  | 10 917 | 348 |  |  |
| 2020-09 |  |  |  | 5 903 |  | 11 749 | 413 |  |  |
| 2020-10 |  |  |  | 5 711 |  | 11 255 | 340 |  |  |
| 2020-11 |  |  | 6 200 | 5 175 | 7 000 | 10 802 | 382 |  |  |
| 2020-12 |  |  |  | 5 183 |  | 11 632 | 372 |  |  |
| 2021-01 |  | 56 800 (Mysteel, early Jan) | 7 000 | 5 214 | 9 000 CIF | 11 778 | 354 | 450 CIF |  |
| 2021-02 |  |  |  | 5 823 |  | 9 709 | 413 |  |  |
| 2021-03 |  |  |  | 5 168 |  | 10 197 | 358 |  |  |
| 2021-04 |  |  |  | 5 303 |  | 11 551 | 411 |  |  |
| 2021-05 |  |  |  | 6 138 |  | 11 484 | 432 |  |  |
| 2021-06 |  |  |  | 6 994 |  | 12 041 | 430 |  |  |
| 2021-07 |  |  |  | 6 275 |  | 12 033 | 555 |  |  |
| 2021-08 |  |  |  | 7 082 |  | 12 692 | 588 |  |  |
| 2021-09 |  |  |  | 7 409 |  | 12 355 | 754 |  |  |
| 2021-10 |  |  |  | 7 457 |  | 12 962 | 825 |  |  |
| 2021-11 |  | > 200 000 (25 Nov) | 26 200 | 7 989 | 27 400 CIF | 15 582 | 627 | 2 300 CIF |  |
| 2021-12 |  | 280 000 (31 Dec, Mysteel) |  | 8 476 |  | 18 254 | 1 157 |  |  |
| 2022-01 |  | 302 500 (6 Jan, Mysteel); 303 000 (Benchmark) | 35 000 | 15 445 | 35 300 FOB | 21 431 | 1 401 | 4 900 CIF |  |
| 2022-02 |  |  |  | 19 396 |  | 22 426 | 1 813 |  |  |
| 2022-03 |  | 501 000 (Benchmark) |  | 30 202 |  | 32 972 | 2 132 |  |  |
| 2022-04 |  |  |  | 47 998 |  | 42 672 | 2 050 |  | 5 650 FOB (Pilbara BMX auction) |
| 2022-05 |  |  |  | 57 838 |  | 61 928 | 2 938 |  |  |
| 2022-06 |  | 470 000–480 000 (mid-Jun to Aug, Mysteel) |  | 55 406 |  | 66 638 | 2 656 |  |  |
| 2022-07 |  |  |  | 49 448 |  | 63 663 | 2 958 |  |  |
| 2022-08 |  |  |  | 53 437 |  | 65 854 | 3 684 |  |  |
| 2022-09 |  | 500 000 (13 Sep, Mysteel) |  | 41 061 |  | 66 951 | 3 685 |  |  |
| 2022-10 |  | 531 500 (14 Oct, Mysteel) |  | 41 321 |  | 61 040 | 3 922 |  |  |
| 2022-11 |  | 604 000 (17 Nov, 100ppi; all-time high) | 67 000 | 42 677 | 78 000 FOB | 61 558 | 4 301 | 5 800 CIF |  |
| 2022-12 |  |  |  | 41 112 |  | 60 286 | 3 821 |  |  |
| 2023-01 |  | 485 313 (SMM monthly mean) | 76 000 | 38 994 | 81 500 CIF | 78 673 | 4 559 | 6 000 FOB |  |
| 2023-02 |  |  |  | 30 297 |  | 76 656 | 4 167 |  |  |
| 2023-03 |  |  |  | 32 747 |  | 74 312 | 4 900 |  |  |
| 2023-04 |  | 192 895 (SMM monthly mean) |  | 29 630 |  | 68 061 | 4 468 |  |  |
| 2023-05 |  |  |  | 24 929 |  | 55 326 | 4 950 |  |  |
| 2023-06 |  |  |  | 20 467 |  | 59 441 | 3 838 |  |  |
| 2023-07 | 223 007 |  |  | 16 620 |  | 47 732 | 2 995 |  |  |
| 2023-08 | 204 559 | 213 000–240 000 (17 Aug, SMM) |  | 15 816 |  | 45 873 | 2 860 |  |  |
| 2023-09 | 169 682 |  |  | 16 604 |  | 41 534 | 2 826 |  |  |
| 2023-10 | 157 812 | 171 000 (23 Oct, SMM) |  | 15 117 |  | 35 486 | 2 698 |  |  |
| 2023-11 | 135 480 | 147 642 (17 Nov, SMM index) | 23 000 | 14 664 | 22 500 CIF | 33 108 | 2 293 | 2 500 FOB |  |
| 2023-12 | 100 755 |  |  | 16 890 |  | 30 778 | 1 447 |  |  |
| 2024-01 | 101 618 |  | 14 500 | 20 191 | 17 000 FOB | 21 596 | 1 031 | 1 250 FOB | 955 FOB (Benchmark, 10 Jan) |
| 2024-02 | 100 757 |  |  | 14 715 |  | 17 576 | 903 |  |  |
| 2024-03 | 113 888 |  |  | 11 883 |  | 16 752 | 848 |  |  |
| 2024-04 | 111 202 |  |  | 10 630 |  | 16 014 | 820 |  |  |
| 2024-05 | 107 202 |  |  | 10 824 |  | 17 816 | 946 |  |  |
| 2024-06 | 96 055 |  |  | 8 034 |  | 14 756 | 919 |  |  |
| 2024-07 | 89 600 |  |  | 8 359 |  | 17 818 | 789 |  |  |
| 2024-08 | 76 811 |  |  | 7 084 |  | 13 417 | 746 |  |  |
| 2024-09 | 75 339 |  |  | 6 487 |  | 14 287 | 673 |  |  |
| 2024-10 | 73 783 |  |  | 7 055 |  | 13 010 | 702 |  |  |
| 2024-11 | 79 545 |  | 9 400 | 7 481 | 9 900 FOB | 13 569 | 637 | 730 FOB |  |
| 2024-12 | 76 742 |  |  | 8 093 |  | 16 057 | 722 |  |  |
| 2025-01 | 78 886 |  | 9 300 | 7 766 | 10 300 FOB | 13 369 | 721 | 800 FOB |  |
| 2025-02 | 77 051 |  |  | 7 700 |  | 14 076 | 731 |  |  |
| 2025-03 | 75 000 |  |  | 7 381 |  | 15 793 | 692 |  |  |
| 2025-04 | 69 855 |  |  | 8 533 |  | 17 948 | 711 |  |  |
| 2025-05 | 62 179 |  |  | 9 488 |  | 18 179 | 685 |  |  |
| 2025-06 | 60 566 | trough 59 000–62 000 (R-D) |  | 9 192 |  | 17 536 | 586 |  |  |
| 2025-07 | 68 068 |  |  | 8 160 |  | 17 947 | 572 |  |  |
| 2025-08 | 78 926 | 74 500 (11 Aug, SMM) |  | 8 795 |  | 16 622 | 627 |  |  |
| 2025-09 | 73 103 |  |  | 8 954 |  | 17 391 | 759 |  |  |
| 2025-10 | 77 252 |  |  | 9 133 |  | 16 371 | 732 |  |  |
| 2025-11 | 89 541 |  | 10 300 | 9 583 | 11 200 FOB | 17 006 | 866 | 970 FOB |  |
| 2025-12 | 106 807 | 117 000 (31 Dec, Platts DDP) |  | 10 735 |  | 16 534 | 1 029 |  |  |
| 2026-01 | 157 121 | 156 000 (SMM monthly mean) |  | 11 139 |  |  | 1 289 |  | 1 560–1 590 CIF (2 Jan, unconfirmed); 2 045 CIF (29 Jan) |
| 2026-02 | 150 030 | 149 600 (SMM monthly mean) |  | 15 207 |  |  | 1 894 |  | 1 875 CIF (early Feb, SMM) |
| 2026-03 | 156 509 |  |  | 16 657 |  |  | 1 775 |  |  |
| 2026-04 | 170 028 |  |  | 17 334 |  |  | 1 953 |  |  |
| 2026-05 | 188 796 |  |  | 18 451 |  |  | 2 135 |  |  |
| 2026-06 | 165 195 |  |  | 19 211 |  |  | 2 101 |  | 2 428 CIF (9 Jun, SMM) |
| 2026-07 | 151 319 | 165 250 (3 Jul, SMM) |  | 17 178 |  |  | 2 076 |  | 2 180 CIF (15 Jul); 2 113 CIF (Albemarle auction 30 Jul) |
| 2026-08 | 150 217 |  |  | 18 975 |  |  | 1 951 |  | 2 000 FOB (10 Aug, BMI); 2 020–2 120 CIF (Argus) |
| 2026-09 | 134 778 | 133 150 (24 Sep, TE) |  | 17 199 | 18 750 CIF Asia (2 Sep, BMI) |  |  |  | 2 254 FOB (2 Sep, BMI); 1 900 CIF (18 Sep) |
| 2026-10 | 99 627 | 99 350 (22 Oct, SMM) |  |  |  |  |  |  | ≈ 1 450 CIF (C: 0.01454 × GFEX mean) |
| 2026-11 | 89 586 |  |  |  |  |  |  |  | ≈ 1 300 CIF (C: 0.01454 × GFEX mean) |

Reading the table: the trade unit values damp and lag spot. Chilean FOB plateaued at
$41 000–42 700 in Sep–Dec 2022, about 60 % of the CIF spot ($67 000 in Nov 2022), and fell
≈ 30 % by Apr 2023 while spot fell ≈ 70 %; Korean hydroxide imports from China peaked in
Jan 2023 at $78 700, two months after spot; Australian FOB peaked in May 2023 at $4 950, six
months after spot, because Australian offtakes priced on lagged averages; the GFEX
series moved from CNY 223 k (Jul 2023) to 58.9 k (low close, 20 Jun 2025), 205 k (high close,
May 2026) and 86.5 k (Nov 2026). Annualised volatility of the weekly series is 48 % (R32 §2a).

### 3.2 Cost curve 2025

No primary 2025 cost curve with quartiles is public (Benchmark, Wood Mackenzie, S&P, CRU are
paywalled). The table assembles the published positions and company costs on one basis: US$
per t LCE of carbonate delivered China, with hard rock converted at 7.5 t SC6 per t LCE (CRU:
7.8 t; R-B §2: 7–8 t) plus a Chinese conversion cost of US$ 3 470/t LCE (S&P, R-B §2), so a
concentrate cost x $/dmt SC6 ≈ 7.5 x + 3 470 $/t LCE.

| Archetype (curve position) | Concentrate / product cost | ≈ US$/t LCE delivered China | Source, grade |
|---|---|---|---|
| Atacama brine, Albemarle (Q1) | LoM C1 US$6 742/t Li2CO3 CIF Asia incl. processing; Corfo royalty US$1 807 on top | 6 740 (8 550 with royalty) | A (Albemarle TRS, R-A §3) |
| Argentine brine (Q1) | C1 US$5 000–5 800/t LCE (2023) | 5 000–5 800 + freight | B (S&P via Argentine gov., R-A §3) |
| Qinghai brine, China (Q1) | full cost CNY 35 000–45 000/t | 4 300–5 500 ex-VAT | B (Tianxia, R-B §2) |
| Greenbushes, tier-1 spodumene (Q1) | cash cost A$325/t ≈ US$210/t | ≈ 5 050 | A/C (IGO FY25) |
| Australian mid-cost spodumene (Q2) | FOB US$406–600/dmt (PLS, Wodgina, Mt Marion 1H26) | 6 500–8 000 | A/C (R-A §3); CRU 2024: Australia US$400–600/dmt CIF [5] |
| Sigma, Brazil (Q2–Q3) | FOB guidance US$420/dmt (2024); AISC US$592 (2025) | 6 600–7 900 | A/B |
| Zimbabwe pegmatite (Q3) | average US$770/dmt (CRU 2024) + inland freight to Beira | ≈ 9 200–10 000 | B [5] |
| Lepidolite, Ta/Nb deposits, Jiangxi (Q2–Q3) | US$600–800/dmt SC6-equivalent, 50th–75th percentile | 8 000–9 500 | B [5] |
| Lepidolite, kaolinite-rich (Jianxiawo, Dagang, Huashan) (Q4) | > US$1 100/dmt, ≈ 90th percentile | > 11 700 | B [5] |
| Lepidolite, integrated to carbonate (2023) | CNY 60 000–80 000/t | 7 400–9 800 ex-VAT | B (SMM, R-A §3) |
| Kathleen Valley, NAL (Q4 hard rock) | US$652/t SC6; US$791/dmt | 8 400–9 400 | B/C (R-A §3) |
| Non-integrated Chinese converter on spot spodumene (marginal) | purchased-spodumene cash cost CNY 167 877/t > spot 165 250 (mid-2026) | the price itself (zero margin) | B (R §2c) |
| African DSO (Mali, Nigeria) | not found | — | D |
| **Curve summary** | 2026 average AISC, all chemicals: US$5 887/t LCE (S&P); 2025: 15.5 % of production cash-negative (S&P), 30 % of hard rock and 40 % of chemical producers below cost at mid-2025 prices (Benchmark, Aug 2025); 23 % of SC6 output above the 2025 average SC6 price US$787 (S&P) | | B [6][7]; R-A §3 |

**Where 2025 prices sat on it.** China spot carbonate was CNY 59 000–75 000 in H1 2025
(GFEX monthly means 60 566–78 886, §3.1) ≈ US$7 400–9 800/t LCE ex-VAT at 7.15–7.2 CNY/USD
(assumed FX): at or below the Q3 band (Zimbabwe, Ta/Nb lepidolite) and below the kaolinite
lepidolite and Western Q4 hard rock. SC6 at US$570–730/t FOB (Comtrade unit values Jan–Jul 2025) was below
the Australian mid-cost band's top. That is where curtailments happened (§5): the price sat
at the 70th–85th percentile of cash cost, not at the 90th–100th, and only part of the
underwater supply left.

---

## 4. Annual history 2015–2026: the hindcast targets

| Year | Mine output, kt Li (USGS, latest edition) | First USGS estimate | World consumption, kt Li (USGS) | Battery share of use (USGS) | Mine − consumption | Carbonate price, US$/t (USGS annual average, edition) | China spot carbonate, year notes | Electric car sales, M (IEA) | Cells produced, GWh | Analysts' balance, kt LCE |
|---|---:|---:|---:|---:|---:|---|---|---:|---:|---|
| 2015 | 31.5 (MCS 2017) | 31.5 | 33.3 | — | −1.8 | 6 500 (MCS 2020) | — | 0.57 (B) | D | — |
| 2016 | 38.0 (MCS 2018) | 35.0 | 36.7 | 39 % | +1.3 | 8 650 (MCS 2021) | spot "briefly exceeding $20 000" (MCS 2017) | 0.78 (B) | D | — |
| 2017 | 69.0 (MCS 2019; > 11 kt of it Australian DSO) | 43.0 | 41.5 | 46 % | +27.5 | 15 000 (MCS 2021) | $15 000–24 000 range | 1.22 (B) | D | — |
| 2018 | 95.0 (MCS 2020) | 85.0 | 49.1 | 56 % | +45.9 | 16 000 (MCS 2023, nominal) | $21 000 (Jan) → 12 000 (Q3) | 2.02 (B) | D | — |
| 2019 | 86.0 (MCS 2021) | 77.0 | 57.7 | 65 % | +28.3 | 12 100 (MCS 2024, nominal) | $11 600 → 7 300 (Dec) | 2.21 (B) | D | — |
| 2020 | 82.5 (MCS 2022) | 82.0 | 70.0 (MCS 2022; MCS 2021: 56) | 71 % | +12.5 | 8 600 (MCS 2024, nominal) | $7 100 → 6 200; ≈ CNY 40 000 mid-year | 3.0 (recall) | D | — |
| 2021 | 107 (MCS 2023) | 100 | 95 | 74 % | +12 | 12 600 (MCS 2024, nominal) | CNY 56 800 (Jan) → 280 000 (31 Dec) | 6.6 (recall) | D | — |
| 2022 | 146 (MCS 2024) | 130 | 142 | 80 % | +4 | 68 100 (MCS 2024, nominal) | CNY 303 000 (Jan) → 604 000 (17 Nov peak) | ≈ 10.5 (B) | D | — |
| 2023 | 204 (MCS 2025) | 180 | 170 | 87 % | +34 | 46 000 (MCS 2024, nominal) | CNY 485 000 (Jan mean) → 101 000 (Dec, GFEX) | 13.8 (A/B) | ≈ 1 200 (D, recall) | +175 (Fastmarkets) |
| 2024 | 222 (MCS 2026) | 240 | 220 | 87 % | +2 | 11 800 (MCS 2026, real) | GFEX mean 91 700; Dec 76 700 | > 17 (A/B) | ≈ 1 545 (C: EVTank 2025 ÷ 1.476) | +154 (Fastmarkets); +58 (Macquarie) |
| 2025 | 290 (MCS 2026) | 290 | 263 | 88 % | +27 | 9 000 (MCS 2026, real) | GFEX mean 76 700; low 58 900 (20 Jun) | ≈ 21 (A) | 2 200 (B) | +141 (S&P); +61 (MS); +48 (Macquarie) |
| 2026e | ≈ 323 (USGS basis; 340 incl. Nigeria etc.) | — | ≈ 300–330 (C: +15–25 %) | ≈ 89 % (C) | — | — | GFEX mean Jan–Oct 2026 152 900 (daily series; the plain mean of §3.1's monthly means is 152 362, and 76 436 / 91 879 for 2025 / 2024); peak month May 188 800 | ≈ 21–22 (C: H1 +2 %) | ≈ 3 000 (C) | −80 (MS) … +100 (S&P) |

Further series for the hindcast, by year where sourced:

| Series | Values | Source, grade |
|---|---|---|
| Mine capacity | 49.4 kt Li (2015, utilisation 64 %); 58 kt (2016, utilisation 71 %) | A (USGS MCS 2017, 2018) |
| Mine capacity 2017–2026 | no consistent public series; USGS stopped publishing it | D |
| Chinese basic lithium salt capacity utilisation | 0.66 (2022), 0.47 (2023), 0.55 (2024, CNIA: 113.9 output on 207 capacity, unit as reported); Sep 2026 0.52 all carbonate, 0.61 spodumene route | A/B (`lithium-2026-conversion-spread.md` §4, §7) |
| Chinese carbonate output | 2024 ≈ 680 kt LCE (C: 970 ÷ 1.43); 2025 970 kt (+43 %); 2026 H1 622 kt, Sep 114.7, Oct 117.7 kt/month | B (SMM [8][14]; Mysteel [14]) |
| Chinese lepidolite output | 29 kt LCE (2020) → 85 (2022) → 114.5–117.6 (2023) → 138 (2024); 8 Yichun mines 160 kt LCE (2025) | B (Project Blue, iLiMarket, Fastmarkets, CRU *digest*) [4] |
| Chinese ore imports | 7.75 Mt (2025, +9 % SC); 4.434 Mt H1 2026 (+26.9 %) | B [9][10] |
| Australian concentrate exports to China | 1.53 Mt (2020), 1.92 (2021), 2.59 (2022), 3.54 (2023), 3.74 (2024), 3.92 (2025); Jan–Aug 2026 2.61 (+8.4 %) | A (Comtrade, CSV) |
| Zimbabwe mine output | 0.42 (2020), 0.71 (2021), 1.03 (2022), 14.9 (2023), 22 (2024), 28 kt Li (2025) | A (USGS, latest editions) |
| Lithium demand by end use (IEA, kt Li) | 2024: EV 109, storage 19, other 77 (205); 2025: EV 171, storage 32, other 72 (275) | A (IEA GCMO 2025/2026 annex, R-C §1.1) |
| Recycled lithium | 2 kt (2021), 7 kt (2024), ≈ 10 kt (2025) | A/C (IEA, R-C §6.2) |

**Notes for the hindcast.** USGS revises heavily: 2017 rose from 43 to 69 kt (DSO counted),
2023 from 180 to 204, 2024 fell from 240 to 222. Use the latest edition. "Mine − consumption"
is not a stock change: it omits conversion losses (≈ 8 % of mine output) and USGS consumption
is chemicals bought, so a positive gap of up to ≈ 20 kt is no surplus. The large positive
gaps of 2017–2019 (+28 to +46 kt) are the DSO and concentrate stocks that preceded the
2018–2020 bust; 2023 (+34 kt) preceded the 2023–2025 bust. The USGS price series changed source
(Industrial Minerals/Fastmarkets → Benchmark) and from nominal to real in MCS 2025; the column
names the edition.

---

## 5. Behavioural episodes: who cut, how much, how fast, at what price

Prices: SC6 in US$/dmt; carbonate China spot in CNY/t incl. VAT. "Lag" is from the price peak
of the cycle to the decision.

### 5.1 The 2018–2020 bust

Price path: SC6 ≈ $1 000 in H1 2018 → "under $600" by Nov 2019 (Argus [1]); China carbonate
CIF $21 000 (Jan 2018) → $12 000 (Q3 2018) → $7 300 (Dec 2019) → $6 200 (Nov 2020) (USGS). World
mine output 95 → 86 → 82.5 kt Li (2018–2020, −13 %).

| Operator, asset | Decision (date) | What | Price at decision | Cash cost | Lag from peak | Source, grade |
|---|---|---|---|---|---|---|
| Wodgina (MinRes) | DSO exports stopped 2018 | ore stockpiled as feed for the trains | SC6 falling from ≈ $1 000 | — | < 12 months | A (Argus 4 Nov 2019) [1] |
| Alita, Bald Hill | voluntary administration Aug 2019; care and maintenance 2019; second administration Dec 2020 | full stop | SC6 ≈ $500–600 | not found | ≈ 15–18 months | B [2] |
| Galaxy, Mt Cattlin | announced 24 Oct 2019 for 2020 | mining −40 %, concentrate ≈ 75 % of rate from stockpiles (other reports: −60 % production) | SC6 < $600 | US$387–391/dmt | ≈ 18 months | B [3] |
| Wodgina (Albemarle/MinRes JV) | announced ≈ 4 Nov 2019 | care and maintenance of the 3 × 250 kt/yr trains | "under $600/t" | — | ≈ 18 months | A [1] |
| SQM, Mt Holland | Jan 2020 | final investment decision delayed to 2021 | — | — | ≈ 20 months | B (S&P headline) |
| Altura, Pilgangoora (Ngungaju plant) | administration/receivership Oct 2020 | full stop; plant bought by Pilbara Minerals Jan 2021 | SC6 ≈ $350–400 (Comtrade unit value $340–413 Jun–Oct 2020) | not found | ≈ 28 months | B (Fastmarkets [3b]); A (Comtrade) |

### 5.2 The 2021–2022 boom

Price path: China carbonate CNY 56 800 (Jan 2021) → 280 000 (31 Dec 2021) → 501 000 (Mar 2022)
→ 604 000 (17 Nov 2022 peak); SC6 CIF $450 (Jan 2021) → $2 300 (Nov 2021) → $5 650 FOB Pilbara
BMX auction (Apr 2022) → $5 800 CIF (Nov 2022) (USGS; Benchmark; S&P; Jiemian/Mysteel [18]).

| Response | Timing | Size | Source, grade |
|---|---|---|---|
| Ngungaju restart (Pilbara Minerals) | board approval Jun 2021 → first coarse concentrate Oct 2021 (< 4 months) | 180–200 kt/yr concentrate | B (Global Mining Review 29 Jun 2021; Motley Fool 13 Oct 2021) |
| Wodgina restart | announced 2021 → production 2022 | trains restarted in stages | B (mining.com headline); month (May 2022) is recall |
| Bald Hill restart | operations resumed Feb 2022 | — | B [2] |
| Chinese lepidolite expansion | 29 kt LCE (2020) → 85 (2022) → 114.5–117.6 (2023) | ×4 in three years | B [4] |
| African hard rock (mostly Chinese-owned) | Zimbabwe 0.71 → 1.03 → 14.9 kt Li (2021–2023); Mali first output Dec 2024 | ×20 in two years | A (USGS) |
| Mine output | 82.5 → 107 → 146 → 204 kt Li (2020–2023) | +33 % / +36 % / +40 % a year | A (USGS) |
| Earlier boom DSO (2017) | > 11 kt Li of Australian DSO in 2017 | 16 % of world output that year | A (USGS MCS 2019) |

### 5.3 The 2023–2025 bust

Price path: China carbonate CNY 485 000 (Jan 2023 mean) → 192 900 (Apr 2023 mean) → 101 000
(Dec 2023, GFEX) → 73 800 (Oct 2024) → 58 900 (20 Jun 2025 low close); SC6 FOB $6 000 (Jan 2023)
→ $2 500 (Nov 2023) → $955 (10 Jan 2024, Benchmark) → $730 (Nov 2024) → Comtrade unit value
$572 (Jul 2025).

| Operator, asset | Decision (date) | What | Price at decision | Cash cost / position | Lag from peak (Nov 2022) | Source, grade |
|---|---|---|---|---|---|---|
| Core Lithium, Finniss | mining halted 5 Jan 2024; stockpiles processed; care and maintenance 31 May 2024 | full stop | SC6 ≈ $955 | full-process cash cost ≈ $1 000/t | 14 months | B (Mining Weekly, NT compliance report *digest*) [6b] |
| Talison, Greenbushes | early 2024 | cut ≈ 100 kt concentrate | SC6 ≈ $900–1 000 | Q1 (A$325/t) | 14–15 months | A (OIES Feb 2024, Table 1) [5b] |
| Liontown, Kathleen Valley | early 2024 | ramp-up strategy revisited | SC6 < $1 000 | Q4 ($652/t SC6) | 14 months | A (OIES) [5b] |
| Albemarle/MinRes, Wodgina train 3 | 2024 | third train postponed | SC6 ≈ $1 000 | — | ≈ 18 months | B (CRU Aug 2024) [5] |
| CATL, Yichun lepidolite | ≈ 10 Sep 2024 | "adjust production arrangements" (cost) | carbonate CNY 71 800–75 000 | ≈ 90th percentile (> $1 100/dmt) | 22 months | B (SMM; CRU) [5][19] |
| Arcadium (Rio Tinto), Mt Cattlin | announced Sep 2024; care and maintenance 1 Jul 2025 (other reports: Mar 2025) | full stop after stage 3 | SC6 ≈ $750 | — | 22 months to decision, 31 to stop | B [20] |
| Sinomine, Bikita | Oct 2024 | scaled back | SC6 ≈ $700 | Zimbabwe ≈ $770/dmt (CRU) | 23 months | B (R-A §2) |
| Pilbara Minerals, Ngungaju | announced 29 Oct 2024; care and maintenance from Dec 2024 | −100 kt FY25 concentrate | SC6 ≈ $700–800 | higher-cost of the two PLS plants | 23–25 months | B (Fastmarkets) [20] |
| MinRes, Bald Hill | Nov 2024 | care and maintenance; FY25 guidance cut ≥ 50 % | SC6 ≈ $730 | — | 24 months | B (S&P headline; Wikipedia) |
| Albemarle, Kemerton T2 / T1 | T2 idle 2024; T1 idled 11 Feb 2026 | converter idling | — | conversion ≈ 4× China's (R-B §2) | — | A (R-B §1a, R §4a) |
| Sigma, Grota do Cirilo | demobilised early Oct 2025 | full stop, remobilised end Jan 2026 | SC6 ≈ $750–900 | AISC $592 | 35 months | A/B (R-A §2) |
| CATL, Jianxiawo | 9 Aug 2025 | full stop, **permit expiry** (≈ 65 kt LCE/yr) | carbonate CNY 74 500 (11 Aug) | — | policy, not price | A/B (R §10) |
| **Did not cut on price:** China carbonate output | 2024 ≈ 680 kt → 2025 970 kt LCE (+43 %) | — | carbonate CNY 60 000–80 000 all of H1 2025 | non-integrated converters at ≈ 0 margin on tolling (R-B §2) | — | B (SMM) [8] |
| **Did not cut on price:** Chinese lepidolite | 114.5–117.6 (2023) → 138 kt LCE (2024) | +18 % in the bust | — | 50th–90th percentile | — | B [4] |
| **Did not cut on price:** Zimbabwe (Chinese-owned) | 14.9 → 22 → 28 kt Li (2023–2025) | +88 % in the bust | — | ≈ $770/dmt, mid-curve | — | A (USGS) |

Reading: Western hard rock cut **14–25 months after the price peak**, typically **within 1–3
months of spot falling to or below its own cash cost** (Finniss at ≈ $1 000 against $955;
Ngungaju and Bald Hill at $700–800), and cut the **highest-cost unit first** while keeping
the low-cost plant running (Pilgangoora's Pilgan plant, Wodgina trains 1–2). Tier-1 assets
trimmed (Greenbushes −100 kt) but never stopped. Chinese integrated and Chinese-owned African
supply grew through the bust; the share of supply underwater at the trough stayed at 15–40 %
(§3.2) without leaving. Mine output still rose 204 → 222 → 290 kt Li (2023–2025).

### 5.4 The 2026 upswing and restarts

Price path: GFEX monthly mean CNY 106 800 (Dec 2025) → 157 100 (Jan 2026) → 188 800 (May) →
150 200 (Aug) → 134 800 (Sep) → 99 600 (Oct) → 89 600 (1–13 Nov 2026); SC6 CIF ≈ $2 000 (Jan),
$1 875 (early Feb), $2 428 (9 Jun), $2 000–2 254 (Aug–Sep) (§3.1).

| Response | Decision → first product | Price at decision | Source, grade |
|---|---|---|---|
| Sigma remobilised | end Jan 2026; paused 17 Jul (licence), resumed 21 Aug, halted 30 Sep 2026 (federal court, FEAM) | SC6 ≈ $2 000 | A (recalibration §4) |
| Ngungaju restart | decision Feb 2026 → production Jul 2026 (≈ 5 months) | SC6 ≈ $1 900–2 000 | B (Mining Weekly 19 Feb 2026) |
| Core Lithium, Finniss | FID Mar 2026 → restart cited as a price pressure Sep 2026 (≈ 6 months) | SC6 ≈ $2 000 | B [6b]; R §4b |
| MinRes, Bald Hill | announced 18–19 May 2026 → first concentrate Jul 2026 (≈ 2 months) | SC6 ≈ $2 300 | B (R-A §2) |
| Zimbabwe exports | suspended 25 Feb 2026 → quotas Apr 2026 → Jan–Sep exports +27 % y/y; ban from 1 Jan 2027 | policy | B [11] |
| Jianxiawo | permit reissued 29 Jun 2026; brief informal restart Jul; EIA revoked, back to care and maintenance | policy | B [13] |
| Chinese carbonate output | 97.9 kt (Jan) → 115.3 (Jun) → 114.7 (Sep) → 117.7 (Oct) → 121.8 planned (Nov 2026) | output kept rising through the Oct price fall (−26 % m/m) | B [14] |
| Price fall Oct 2026 | GFEX −15.6 % in the week to 15 Oct; spot < CNY 100 000 on 22 Oct (99 350); "supply growth outpaces declining demand", restart and 2027 glut fears | — | B (SMM, Mysteel) [14] |

Reading: the restart lag after a decision is **2–6 months**, the decision follows the price
by 2–5 months (SC6 crossed $1 300–1 500, the trade-press restart threshold, around Dec 2025 –
Jan 2026: Comtrade unit value $1 029 in Dec, $1 289 in Jan, spot $1 560–2 045 CIF in Jan;
decisions came Feb–May 2026), and Chinese conversion output does not respond within a quarter
to a 30–40 % price fall.

---

## 6. Gaps and assumptions

1. **Cells not yet in end use (61 / 107 kt Li)** is the largest number in the balance and a
   residual. Its storage part is sourced (InfoLink shipments vs IEA installs); the EV/other part
   (33 / 48 kt) is not split by any source and also carries the category mismatch between
   production and end-use statistics.
2. **Intensity 0.10 kg Li/kWh** is the bible's value. The 2025 mix (LFP ≈ 60 %) gives ≈ 0.105 in
   product (R-C); the difference (≈ 11 kt in 2025) lands in the cathode stock row.
3. **Chemical output 275 kt vs IEA 319 kt.** The pick rests on a conversion yield of 0.87 and on
   no concentrate destock in 2025 (D). At yield 0.92 and +10 kt of unreported ore the figure is
   ≈ 294 kt; IEA's 319 is not reachable from the reported ore.
4. **2026 mine output by country** is an estimate (C) from exports, company guidance and
   import data, not a statistic; USGS MCS 2027 (Feb 2027) will replace it. Nigeria's tonnage and
   grade are the weakest country entry.
5. **Non-battery split** follows USGS's percentages, applied to 2026 unchanged; the share of
   ceramics/glass that takes concentrate directly (all of the 4 %) is an assumption (R-B §4).
6. **Stocks.** No series covers ex-China chemical, cathode or cell stocks; concentrate stocks at
   mines are undisclosed; the Chinese carbonate series changed samples in May, Jul and Sep 2026
   (SMM re-based sample 52.1 kt vs Mysteel 113.6 kt at nearly the same date). The 2026 chemical
   destock (−12 kt Li) is set between Benchmark's −10 % YTD and Mysteel's −44 % (C).
7. **Monthly spot prices before Jul 2023** are anchors, not a series: China carbonate has dated
   prints for 18 of the 42 months; SC6 and hydroxide only USGS January/November points and a few
   prints. The Comtrade unit values fill every month but lag spot and mix grades. The latest
   Comtrade months are not yet reported: Australia Sep–Oct 2026, Chile Oct 2026, Korea all of 2026.
   Korea's hydroxide imports from China priced well above spot in 2025 ($16 000–17 400 against
   USGS FOB China $10 300–11 200), a contract and product-mix effect.
8. **Cost curve 2025** is assembled from company costs and CRU's 2024 positions, not a 2025
   quartile table; African DSO costs were not found.
9. **Capacity history** (mine and conversion, 2017–2026) has no consistent public series (D).
10. **Recycling 2026 (14 kt)** follows IEA's +40 % rate; Mysteel's Chinese route data would
    imply ≈ 29 kt Li/yr if "recycling" there meant only end-of-life and scrap feed (§1.7).
11. **EV sales 2020–2021** are recall (IEA GEVO: 3.0 M and 6.6 M), not fetched.
12. **Reproducing the arithmetic.** The balance is plain arithmetic on the inputs named in
    §1.1–1.6 (yield 0.87, scrap 5 %, material loss 2 %, collection 50 %, recycler yield 0.82);
    every residual row is stated as one. The Comtrade series were pulled month by month from
    `comtradeapi.un.org/public/v1/preview/C/M/HS` (reporter, partner, HS code and flow in §3.1).

---

## 7. Sources

Fetched = opened and read (A or B by publisher). *Digest* = search-engine summary of the page;
the page itself was not opened. Sibling-note sources are cited through those notes.

- USGS, *Mineral Commodity Summaries*, Lithium, editions 2017–2026, fetched as PDF:
  `https://pubs.usgs.gov/periodicals/mcs20NN/mcs20NN-lithium.pdf` (2020–2026);
  `https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/mineral-pubs/lithium/mcs-2017-lithi.pdf`,
  `…/mcs-2018-lithi.pdf`; `https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/mcs-2019-lithi.pdf` (A).
- GFEX lithium carbonate main continuous contract, daily and monthly klines, Eastmoney API
  `https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=225.lcm`, fetched 2026-11-15 (A, exchange data via aggregator).
- UN Comtrade, monthly trade, public preview API, HS 2530.90 (AU → CN), 2836.91 (CL → world),
  2825.20 (KR ← CN), fetched 2026-11-15 (A).
- [1] Argus, "Wodgina lithium mine suspended on weak demand", 4 Nov 2019, https://www.argusmedia.com/en/news-and-insights/latest-market-news/2007857-wodgina-lithium-mine-suspended-on-weak-demand (fetched, A for the report).
- [2] Argus / Engineering News, "Alita goes into administration", 29 Aug 2019, https://www.engineeringnews.co.za/article/alita-goes-into-administration-2019-08-29; Bald Hill restart Feb 2022 and later history (*digest* of SGX filings and Mining Weekly) (B).
- [3] Engineering News, "Galaxy plans to cut production in 2020", 24 Oct 2019, https://www.engineeringnews.co.za/article/galaxy-plans-to-cut-production-in-2020-2019-10-24; mining.com, "Galaxy Resources to slash output at flagship lithium mine in 2020" (*digest*, B). [3b] Fastmarkets, "Spodumene producer Altura Mining goes into receivership", Oct 2020, https://fastmarkets.com/?p=11159 (*digest*, B).
- [4] Project Blue, "China's anti-involution crackdown poses risk to lepidolite supply"; Fastmarkets, "Chinese lepidolite integral to global lithium supply"; iLiMarket via search; CRU 2025 (*digest*, B).
- [5] CRU, "Lithium prices: where is the highest risk of curtailment?", 6 Aug 2024, https://www.crugroup.com/en/communities/thought-leadership/2024/lithium-prices-where-is-the-highest-risk-of-curtailment/ (fetched, B). [5b] Oxford Institute for Energy Studies, *Lithium Price Volatility*, Insight 145, Feb 2024, Table 1, https://www.oxfordenergy.org/wpcms/wp-content/uploads/2024/02/Insight-145-Lithium-Price-Volatility.pdf (fetched, A for the table, which cites company reports).
- [6] Benchmark, 2025 cost curves (30 % of hard rock, 40 % of chemical producers underwater), via mining.com "Stubbornly resilient lithium supply remains hurdle to recovery" (*digest*, B). [6b] Core Lithium Finniss halt 5 Jan 2024 and FID Mar 2026 (Mining Weekly, NT compliance report 2025, *digest*, B).
- [7] S&P Global Market Intelligence, "Lithium price gains improve margins, prospects for unconventional supply", 13 Mar 2026 (15.5 % of 2025 production cash-negative) (*digest*; page 403, B).
- [8] SMM, "Lithium Carbonate Market 2025 Review & 2026 Outlook", 29 Dec 2025, https://news.metal.com/newscontent/103695828 (fetched, B): output ≈ 970 kt (+43 %), imports ≈ 250 kt, Chilean sulphate ≈ 90 kt, destock 10–20 kt, ESS cells > 550 GWh.
- [9] SMM, "China's lithium spodumene imports … 2025", https://news.metal.com/newscontent/103749193 (fetched, B): 7.75 Mt; Dec 2025 788.5 kt ≈ 78.5 kt LCE.
- [10] SMM, "China's spodumene imports rise 7 % MoM in September", https://news.metal.com/newscontent/104169112 and H1 2026 import data (*digest*, B).
- [11] Mining.com / Reuters, "Zimbabwe's spodumene exports jump 27 % despite weak lithium prices" (MMCZ, Jan–Sep 2026); Mysteel, "Zimbabwe's 2027 lithium ban: port stocks offer only a one-quarter buffer" (*digest*, B).
- [12] Argentine Secretaría de Minería, 2025 production 120 kt LCE; CAEM, Argus, SMM 2026 forecasts (*digest*, B).
- [13] CnEVPost, "CATL restarts Jiangxi lithium mine", 1 Jul 2026; Gasgoo, Yichun authorities 7 Aug 2026; Benchmark, "CATL's Jianxiawo lithium mine has EIA revoked" (*digest*, B).
- [14] Mysteel, "China lithium carbonate production to rise 3.5 % MoM in Nov", 3 Nov 2026, https://www.mysteel.net/news/5147156 (fetched, B): Oct 117.7 kt, Nov 121.8 kt; Mysteel, "China's lithium carbonate inventory destocking slows", 5 Nov 2026, https://www.mysteel.net/analysis/5147581 (fetched, B); SMM, "Lithium carbonate prices drop below 100 000 yuan/mt", 22 Oct 2026, https://news.metal.com/newscontent/104173875 (fetched, B): spot 99 350, sample inventory 52 093 t; SMM, "2026 H1 lithium carbonate market review", https://news.metal.com/newscontent/103999641 (fetched, B): monthly output and demand H1 2026, Jan avg 156 000, Feb 149 600.
- [15] Benchmark, "The top five battery producers: past, present and future" (2.2 TWh, 86 % China) (*digest*, B).
- [16] EVTank via ChinaEVHome, "Global lithium-ion battery shipments hit 2 280.5 GWh in 2025", 15 Jan 2026 (*digest*, B).
- [17] ESS News, "InfoLink: 2025 energy storage cell shipments jump 95 % to 612 GWh", 9 Feb 2026 (*digest*, B); H1 2026 467.84 GWh and 2026 forecast 1 026 GWh.
- [18] Jiemian / Mysteel, CLS, People's Daily (2021–2022 carbonate prints: 56 800 Jan 2021, 280 000 on 31 Dec 2021, 302 500 on 6 Jan 2022, 500 000 on 13 Sep 2022, 531 500 on 14 Oct 2022, 604 000 on 17 Nov 2022, 100ppi) (*digest*, B); SMM monthly reviews 2023 (Jan 485 313, Apr 192 895, 23 Oct 171 000, 17 Nov 147 642) (*digest*, B).
- [19] SMM, "Lithium carbonate prices embrace long-awaited surge; CATL plans to adjust production arrangements in Yichun", Sep 2024, https://news.metal.com/newscontent/102952508 (*digest*, B).
- [20] Fastmarkets, "Pilbara Minerals lowers FY25 production guidance as Ngungaju plant placed on care and maintenance", Oct 2024; Mining Weekly, "Arcadium to suspend operations at Western Australia lithium mine", 6 Sep 2024 (*digest*, B).
- IEA Global EV Outlook (2023–2026 editions) via iea.org news pages (*digest*, B); Wikipedia, "Electric car use by country" (2015–2019 global sales, fetched, B).
- Sites that did not serve the data: industry.gov.au (Resources and Energy Quarterly, Sep 2026: timeouts, not fetched); IEA EV Data API (`api.iea.org/evs` no longer answers); S&P, mining.com, Market Index, Mining Magazine (403).
