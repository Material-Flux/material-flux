# Lithium 2025/26: prices, trade flows, transport and finance (sourced data for the world bible)

Research note R-D. Research date: 2026-09-22. Scope: data to set
`initPrice`, `routes`, trader hubs, `capex` and `finance` in `src/worldbible/lithium.ts`.
Sections 1–5 hold the sourced data. Section 6 is a **proposal** derived from it.

## 0. Conventions

**Confidence:**
- **A**: primary source read directly (USGS, UN Comtrade API records, company/regulator
  document, index publisher's own page).
- **B**: secondary source (trade press or aggregator quoting the primary one), or a
  search-engine extract of a page that could not be opened.
- **C**: derived or estimated. The arithmetic is shown.
- `UNVERIFIED (recall)` marks a number I could not fetch. It is never used as a sourced value.

**Conversion factors.** These are used everywhere below and never changed.

| Material | t Li per t goods | Note |
|---|---|---|
| Lithium carbonate (LCE), HS 2836.91 | 0.1878 | stoichiometric Li2CO3 |
| Lithium hydroxide monohydrate, HS 2825.20 | 0.1655 | LiOH·H2O. HS 2825.20 also covers anhydrous LiOH and Li2O; all of it is treated as monohydrate |
| Li2O → Li | 0.4645 | |
| Spodumene SC6 (6 % Li2O), HS 2530.90 | 0.0279 | used for **prices** |
| Australian concentrate exports, HS 2530.90, as actually shipped | **0.0206 (2024), 0.0220 (2025)** | C: implied grade = USGS Australian mine output ÷ Australian HS 2530.90 export tonnes (see §2). Exports mix SC6, SC5.x and low-grade/DSO product |
| Zimbabwe concentrate | 0.0231 (2024) | C: 20,000 t Li (USGS) ÷ 865,611 t exported (Comtrade qty) |
| Brazil concentrate | 0.0279 | assumed SC6-like (Sigma sells ~SC5.5–6) |
| Li-ion cells/packs, HS 8507.60 | ~0.008 (0.8 %) | C: 62 kWh per t goods (305 GWh ÷ 4.89 Mt China exports 2025) × 0.13 kg Li/kWh. **Uncertain by ×2–3**: the same records' trade values imply $285/kWh (CN→EU27, $29.27 bn ÷ 102.7 GWh) and $205/kWh (CN→US, $11.93 bn ÷ 58.3 GWh) at 62 kWh/t, against cells at $74 and China packs at $84; at ≈ $90/kWh they imply 2.3–3.2× the mass-based GWh. CABIA's 305 GWh of exports is evidently not the HS 8507.60 universe |
| Li per kWh in product | **0.13 kg Li/kWh** (range 0.10–0.16) | C: see the derivation under §1 |

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).* The 0.13 kg Li/kWh here, and every per-t-Li value derived from it below (cells/packs, §2a rows 6, 7, 17, 18; §2b ranks 5, 7; §3 cell freight; §4a cell capex), is not what the bible uses.

FX: USD/CNY 2025 average **7.188** (C: mean of the 12 monthly X-Rates averages, 7.047–7.301);
December 2025 **7.047**; 22 Sep 2026 **6.6964** (Trading Economics, B). Chinese domestic spot
prices include **13 % VAT**. They are divided by 1.13 before conversion.

Model time: 1 tick = 1 week, 52 ticks/yr.

---

## 1. Prices

### 1a. Price table

$/t Li = $/t goods ÷ factor. The factor is shown in each row.

| Product | 2022 peak (context) | 2024–25 trough | **2025 average** | **Start 2026** | **Latest (Aug–Sep 2026)** | Sources / conf. |
|---|---|---|---|---|---|---|
| **Spodumene SC6**, $/t conc. | Pilbara BMX auction Apr 2022: $5,650/dmt FOB (B) | Pilbara realised Jun-Q 2025: $599/t CIF (SC5.x) (B) | USGS FOB Australia **$800 (Jan) → $970 (Nov) 2025** (A); Pilbara Sep-Q-25 SC6-eq. $841 CIF (B). No sourced annual average: the earlier "≈ $850 CIF" leaned on a Q1-25 $851 CIF print (DiscoveryAlert [6]), which is **unconfirmed**; the cited page no longer carries it | $1,560–1,590 CIF, 2 Jan 2026 (Fastmarkets via DiscoveryAlert) — **unconfirmed** (AI-aggregated table per the page itself: "Perplexity-sourced data that has not been independently confirmed") | **$2,000 FOB Aus, 10 Aug 2026** (BMI, A); $2,254 FOB, 2 Sep 2026 (BMI via DiscoveryAlert, same unconfirmed table); peak $2,428, 9 Jun 2026 (SMM via DA, same unconfirmed table) | [1][2][3][4][5][6] |
| → $/t Li (÷0.0279) | ~$202,500 | ~$21,500 | **$28,700–34,800** (USGS FOB path); $30,100 (Pilbara $841 CIF) | ≈ $56,500 (unconfirmed) | **$71,700** (BMI, A); $80,800 (unconfirmed) | C |
| **Australian concentrate customs unit value** (FOB, mixed grade), $/t | – | – | $706 (2025); $807 (2024) | – | – | Comtrade AU-reported, A [7] |
| → $/t Li (÷0.0220 / 0.0206) | | | $32,100 (2025); $39,200 (2024) | | | C |
| **Li carbonate, battery grade**, $/t LCE | USGS annual average 2022: **$63,700** (A). China spot high Dec 2022 ≈ CNY 575,000 (TE, B) | CNY 59–62k (May 2025, B); CNY 73,550 (Oct 2025, B) | USGS: US contract average **$9,000** (A); China CIF spot $9,300 (Jan) → $10,300 (Nov) (A). China domestic spot average ≈ CNY 85,000 incl. VAT (B) → **$10,460** ex-VAT (C). Chile export FOB unit value **$8,735** (A) | Platts DDP China 31 Dec 2025: CNY 117,000 (B) → **$14,690** ex-VAT (C) | **CIF Asia $18,160, 10 Aug 2026** (BMI, A); China spot **CNY 134,450, 22 Sep 2026** (TE, B) → **$17,770** ex-VAT (C). 2026 peak ≈ CNY 199,000 mid-May (B) | [1][4][7][8][9][10][11] |
| → $/t Li (÷0.1878) | $339,000 (2022 avg) | ~$40,000 | **$47,900 (contract) – $55,700 (China spot)**; recommend **≈ $52,000** | **≈ $78,200** | **$94,600–96,700** | C |
| **Li hydroxide** (LiOH·H2O), $/t | UNVERIFIED | – | USGS China FOB spot $10,300 (Jan) → $11,200 (Nov) 2025 (A); midpoint **$10,750** (C) | – | **CIF Asia $18,510, 10 Aug 2026** (BMI, A) | [1][4] |
| → $/t Li (÷0.1655) | | | **≈ $65,000** | | **≈ $111,800** | C |
| **Black mass / scrap** | – | – | NCM black mass Li payable **70–73 % DDP China** (Fastmarkets assessment, Thu 20 Nov 2025, "unchanged week on week"; deals heard at 72–73 %; article 21 Nov 2025, A). LFP black mass **CNY 2,800–3,000 per Li-% point per t** (same article, A). Same-day reference on the same page: lithium carbonate 99.5 % battery grade, exw domestic China, **CNY 85,000–87,900/t ($11,979–12,388)** (A). LFP EoL battery scrap CNY 9,500–10,000/t goods; NCM scrap CNY 29,800–32,000/t goods (A) | – | – | [12][13] |
| → $/t Li | | | LFP black mass: CNY 2,900 × 100 = CNY 290,000/t Li ≈ **$40,800/t Li** (÷ 7.10, C). Against the same-day domestic carbonate on the same page (same currency, same VAT basis): 290,000 ÷ (86,450 ÷ 0.1878 = 460,330) = **0.63**; in USD 40,800 ÷ (12,180 ÷ 0.1878 = 64,860) = **0.63** (C). NCM: Li payable **0.70–0.73**. So SCRAP ≈ **0.63–0.73 × REFINED** | | | C |
| **Battery pack**, $/kWh | – | – | BNEF 2025: **$108** global avg; China **$84**; NA +44 %, EU +56 % vs China; LFP $81, NMC $128; BEV $99; stationary $70 (A) | – | 314 Ah LFP ESS cell **CNY 0.365/Wh** (20 Apr 2026), up from CNY 0.300/Wh = $42/kWh (Oct 2025) (B) | [14][15] |
| → $/t Li in product (÷ 0.13 kg Li/kWh; superseded, see §0) | | | **≈ $830,000** global ($675k–1,080k across 0.16–0.10 kg/kWh); China ≈ $646,000 | | | C |

**How the kWh → Li factor is derived (C).** USGS: 2025 global Li consumption 263,000 t, of
which 88 % was batteries, so 231,400 t Li [1]. Benchmark: 2025 global Li-ion demand
1,590 GWh [16]. That gives 231,400 ÷ 1,590 GWh = **0.146 kg Li/kWh**. This is a gross
figure: it includes manufacturing scrap and pipeline stock build, so the Li actually inside
a kWh of product is lower. Literature: 0.07–0.08 kg/kWh theoretical minimum, 0.106–0.137
(+~10 % electrolyte) from composition, ~0.16 "best estimate" (LinkedIn/Paul Martin, B) [17].
**0.13 kg Li/kWh is used as the central value.** The factor drives the PRODUCT price per t
Li almost linearly, so it is an open parameter (§8).

### 1b. What the prices say about the model's price ladder

2025 average, in $/t Li: ORE ≈ 28,700–34,800 (USGS SC6 FOB path) → REFINED ≈ 52,000 → PRODUCT ≈ 830,000; SCRAP
(black mass) ≈ 0.63 (LFP) – 0.73 (NCM payable) × REFINED, i.e. ≈ 32,800–38,000 $/t Li at
the 2025 average.

| Ratio | 2025 average | Start 2026 | Latest (Aug–Sep 2026) | Current model |
|---|---|---|---|---|
| ORE / REFINED | **0.55–0.67** (USGS FOB path; 0.59 at the earlier ≈ $850 CIF, which leaned on the unconfirmed $851 print) | 0.72 (on the unconfirmed 2 Jan SC6 print) | **0.74** (10 Aug BMI pair: 71,700 / 96,700); **0.85** (Sep pair: SC6 2 Sep 80,800, unconfirmed / China spot 22 Sep 94,600) | 600 / 1,800 = **0.33** |
| PRODUCT / REFINED | ≈ 16 | ≈ 8–10 | – | 5,200 / 1,800 = **2.9** |

The real ladder is steep at the PRODUCT step because a cell's value is mostly non-lithium:
cathode metals, other materials, conversion and margin.

---

## 2. Trade flows 2024/2025

**Primary source: UN Comtrade public API**, `comtradeapi.un.org/public/v1/preview/C/A/HS`,
queried 2026-09-22. Filters: total flows only (partner2 = world, mode of transport = all,
customs procedure C00). "X" = exporter-reported (FOB), "M" = importer-reported (CIF).
Where both sides exist they are shown as **mirror** figures. That is the cross-check.

### 2a. Matrix (t goods → t Li)

| # | Origin → destination | HS | Year | t goods (reporter side) | Mirror (other side) | Li factor | **t Li** | Conf. |
|---|---|---|---|---|---|---|---|---|
| 1 | **Australia → China** | 2530.90 | 2024 | 3,761,884 (AU-X) | 3,673,339 (CN-M), −2.4 % | 0.0206 | **77,700** | A/C |
| 1 | Australia → China | 2530.90 | 2025 | 3,955,745 (AU-X) | CN-M 1,040,478, **incomplete** (see note) | 0.0220 | **87,100** | A/C |
| 2 | **Chile → China** | 2836.91 | 2024 | 186,352 (CL-X) | 183,634 (CN-M), −1.5 % | 0.1878 | **35,000** | A |
| 2 | Chile → China | 2836.91 | 2025 | 158,960 (CL-X) | 152,551 (CN-M), −4.0 % | 0.1878 | **29,900** | A |
| 3 | **Zimbabwe → China** | 2530.90 | 2024 | 688,477 (ZW-X) | 1,259,180 (CN-M), **+83 %** | 0.0231 | **15,900** (ZW side) / 29,100 (CN side) | A/C |
| 3 | Zimbabwe → China | 2530.90 | 2025 | ZW not reported | 603,529 (CN-M, incomplete) | – | ≈ **26,000–28,000** (C: USGS ZW 2025 output 28,000 t Li, nearly all to China) | C |
| 4 | **Argentina → China** | 2836.91 | 2024 | 47,609 (AR-X) | 46,509 (CN-M) | 0.1878 | **8,900** | A |
| 4 | Argentina → China | 2836.91 | 2025 | 79,042 (AR-X) | 73,240 (CN-M) | 0.1878 | **14,800** | A |
| 5 | **China → Korea** (chemicals) | 2825.20 + 2836.91 | 2024 | 83,517 LiOH + 553 LC (CN-X) | 83,863 LiOH (KR-M) | 0.1655 / 0.1878 | **13,900** | A |
| 5 | China → Korea | 2825.20 + 2836.91 | 2025 | 35,575 LiOH + 1,211 LC (CN-X) | 35,968 LiOH (KR-M) | | **6,100** | A |
| 6 | **China → EU27** (cells/packs) | 8507.60 | 2025 | 1,655,915 t goods, $29.27 bn (CN-X) | – | 0.8 % (C) | **≈ 13,400** (C: 305 GWh × 33.9 % weight share × 0.13) | A/C |
| 6 | China → EU27 cells | 8507.60 | 2024 | 938,836 t, $20.51 bn | – | | ≈ 8,100 (C: 202 GWh × 30.8 % × 0.13) | A/C |
| 7 | **China → US** (cells/packs) | 8507.60 | 2025 | 940,999 t, $11.93 bn (CN-X) | US-M net weight is imputed (constant $/t), unusable | 0.8 % | **≈ 7,600** (C: 305 × 19.3 % × 0.13) | A/C |
| 7 | China → US cells | 8507.60 | 2024 | 924,297 t, $15.34 bn | | | ≈ 8,000 | A/C |
| 8 | **Chile → Korea** | 2836.91 + 2825.20 | 2024 | 22,888 LC + 14,268 LiOH (CL-X) | 20,471 LC + 13,400 LiOH (KR-M) | | **6,700** | A |
| 8 | Chile → Korea | | 2025 | 43,167 LC + 19,282 LiOH (CL-X) | 26,557 LC + 18,418 LiOH (KR-M), **−39 % on LC** | | **8,000 (KR) – 11,300 (CL)** | A |
| 9 | **Brazil → China** | 2530.90 | 2024 | 345,277 (BR-X) | 322,398 (CN-M) | 0.0279 | **9,600** | A/C |
| 9 | Brazil → China | 2530.90 | 2025 | 101,954 (BR-X) | 94,815 (CN-M) | 0.0279 | 2,800 (conflicts with USGS BR output 12,000 t Li, see §8) | A/C |
| 10 | **China → Japan** (chemicals) | 2825.20 + 2836.91 | 2024 | 32,264 LiOH + 2,075 LC (CN-X) | 32,354 LiOH (JP-M) | | **5,700** | A |
| 10 | China → Japan | | 2025 | 12,735 LiOH + 2,226 LC | 11,196 LiOH (JP-M) | | 2,500 | A |
| 11 | Chile → Japan | LC + LiOH | 2024 / 2025 | 6,986 + 1,730 / 6,682 + 6,541 (CL-X) | JP-M 2024: 5,143 + 1,872 | | 1,600 / 2,300 | A |
| 12 | Chile → US | LC + LiOH | 2024 / 2025 | 8,538 + 677 / 5,944 + 744 (CL-X) | US-M 2024: 8,484 LC + 621 LiOH | | 1,700 / 1,200 | A |
| 13 | Argentina → US | 2836.91 | 2024 / 2025 | US-M 6,779 / 8,412 | | | 1,300 / 1,600 | A |
| 14 | Argentina → Korea / Japan | 2836.91 | 2024 | KR-M 5,888; JP-M 4,432 | | | 1,100 / 800 | A |
| 15 | Chile → EU27 | LC + LiOH | 2024 / 2025 | 8,227 + 3,519 / 4,056 + 1,670 (CL-X; BE, DE, PL) | NL-M from CL: 7,801 LC (2024); CL reports none to NL | | **2,100 / 1,000** | A |
| 16 | China → EU27 (chemicals) | LiOH + LC | 2024 / 2025 | 2,344 + 93 / 2,177 + 211 (CN-X) | | | 400 / 400 | A |
| 17 | Korea → US (cells/packs) | 8507.60 | 2024 / 2025 | 129,478 t ($2.99 bn) / 110,309 t ($2.57 bn) (KR-X) | | 0.8 % | ≈ 1,000 / 900 | A/C |
| 18 | Korea → EU27 (cells/packs) | 8507.60 | 2024 / 2025 | 22,365 t / 19,744 t (KR-X) | | 0.8 % | ≈ 180 / 160 | A/C |
| 19 | Australia → China / Korea (hydroxide, Kwinana) | 2825.20 | 2024 | 1,317 / 937 (AU-X) | CN-M from AU 5,313 | 0.1655 | 200–900 / 160 | A |
| 20 | EU (HU, PL) → Korea (waste batteries) | 8549.19 | 2024 | KR-M 6,935 t (HU 4,278; PL 2,526) | | unknown | n/a: cell-plant scrap returning to Korean recyclers | A |
| 21 | Nigeria → China; Mali → China | 2530.90 | 2025 | CN-M 294,116; 150,251 | | ~1–2 % | UNVERIFIED Li content | A |

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).* Rows 6, 7, 17 and 18 (cells/packs) convert at 0.13 kg Li/kWh; at the bible's 0.10 they are ≈ 10,300 (CN→EU27), ≈ 5,900 (CN→US), ≈ 690 (KR→US) and ≈ 120 (KR→EU27) t Li in 2025. All four are mass-based (62 kWh per t goods) and **uncertain by ×2–3**: rows 6 and 7's own trade values imply $285/kWh (CN→EU27) and $205/kWh (CN→US), i.e. 3.2× and 2.3× the GWh at ≈ $90/kWh (§0).

Supporting totals, for context and scale:
- USGS world mine production (excluding the US): 222,000 t Li (2024), **290,000 t Li
  (2025)**. By country, 2025: AU 92,000; CN 62,000; CL 56,000; ZW 28,000; AR 23,000;
  BR 12,000; ML 9,400; CA 5,600 (A) [1].
- USGS world consumption: 220,000 t Li (2024) → 263,000 t Li (2025) [1].
- China battery exports 2025 (CABIA via CnEVPost, B): **305.0 GWh** (189.7 power + 115.3
  storage), +50.7 % y/y. That implies 2024 = 202.4 GWh (C). China battery output
  1,755.6 GWh [18].
- China total lithium-ore imports 2025 (SMM, B): **7.75 Mt** physical. SMM prints
  "77.506 million tons", an evident decimal slip. Spodumene concentrate imports +9 % y/y [19].

### 2b. Top-10 flows by Li content, latest full year

| Rank | Flow | Commodity (model) | t Li/yr | t Li/week |
|---|---|---|---|---|
| 1 | Australia → China | ORE | 87,100 (2025) | 1,675 |
| 2 | Chile → China | REFINED (carbonate) | 29,900 (2025) | 575 |
| 3 | Zimbabwe → China | ORE | ~27,000 (2025, C) | ~520 |
| 4 | Argentina → China | REFINED (carbonate) | 14,800 (2025) | 285 |
| 5 | China → EU27 | PRODUCT (cells/packs) | ~13,400 (2025, C) | ~258 |
| 6 | Chile → Korea | REFINED | 8,000–11,300 (2025) | 155–217 |
| 7 | China → US | PRODUCT | ~7,600 (2025, C) | ~147 |
| 8 | China → Korea | REFINED (hydroxide) | 6,100 (2025; 13,900 in 2024) | 118 |
| 9 | Brazil → China | ORE | 9,600 (2024); 2025 unclear | ~185 |
| 10 | China → Japan | REFINED | 2,500 (2025; 5,700 in 2024) | 48 |

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).* Ranks 5 and 7 are at 0.13 kg Li/kWh; at 0.10 they are ≈ 10,300 and ≈ 5,900 t Li/yr.

Not a trade flow, but larger than most of the rows above: **China's domestic mining,
62,000 t Li in 2025** (lepidolite in Jiangxi, brine in Qinghai/Tibet, spodumene in Sichuan)
[1]. **Chile's own brine → Chilean refining, 56,000 t Li** [1].

### 2c. Cross-checks and distortions

- **Mirror agreement is good on chemicals**: CL→CN carbonate −1.5 % (2024) and −4 % (2025);
  CN→KR hydroxide +0.4 %; CN→JP hydroxide +0.3 %; AR→CN −2 %. The exception is **CL→KR
  carbonate 2025**: Chile reports 43,167 t, Korea 26,557 t. The likely cause is destination
  vs. final-destination recording or cargo in transit at year end. Use the Korea side
  (importer, CIF) for a conservative capacity.
- **Australia → China ore**: AU-X 3.76 Mt vs CN-M 3.67 Mt (2024), −2.4 %. The second
  source agrees. **China's 2025 Comtrade record is incomplete**: 4.0 Mt total vs SMM's
  7.75 Mt from China customs, so use the Australian export side for 2025. I could not reach
  DISR's *Resources and Energy Quarterly* (industry.gov.au timed out from this host); see §8.
- **HS 2530.90 is not lithium-specific.** China's imports under it include ~0.97 Mt from
  South Africa at $155/t and ~0.14–0.27 Mt from the UAE at ~$165/t. At those unit values
  this is not lithium concentrate (or it is transit cargo). **Filter by unit value
  (> ~$400/t) or by known lithium origin.**
- **Zimbabwe under-invoicing / transit**: ZW reports $321/t FOB to China; China reports
  $628/t CIF from ZW, and 83 % more tonnage. ZW also reports "exports" to South Africa,
  Mozambique and the UAE. Durban and Beira are transit ports, and the UAE flows are Dubai
  traders, so these are re-routing, not consumption. **Anchor Zimbabwe on USGS production,
  not on either customs side.**
- **Rotterdam effect**: the Netherlands records 7,801 t carbonate *imported from Chile*
  (2024) and re-exports 2,053 t to Germany and 2,536 t to the UK. Chile records no exports
  to the Netherlands; it names Belgium and Germany. Goods discharged at Rotterdam/Antwerp
  are counted as Dutch imports. **For EU totals use the Chilean (exporter) side and
  aggregate EU27.** Summing member-state imports would double-count NL re-exports.
- **Singapore is not a physical lithium hub.** SG imports of 2530.90/2836.91/2825.20 in
  2024 total ~1,800 t goods. Australian concentrate sails direct to Chinese ports.
  Singapore's role is paper/pricing (trading desks) and, for cells, a few $bn of re-exports
  (DE imports $43 m of 8507.60 from SG). **Hong Kong** is a paper hub too: GACC lists HK
  among the top destinations for battery exports ($2.2 bn in one period, B [20]), mostly
  re-export.
- **Cells to the US**: US-reported net weights for 8507.60 are imputed (identical $/t for
  every partner), so the US import side cannot be used for tonnage. Use China's export side.
  **CN→DE value cross-check**: Jan–Sep 2025 $10.27 bn (GACC via SPBESS, B [21]) vs
  full-year 2025 $13.34 bn (Comtrade) = 77 % in 9 months, consistent. **CN→US**: Jan–Sep
  $8.91 bn vs full-year $11.93 bn, also consistent.
- **Li embodied in vehicles is invisible here.** EVs (HS 8703) carry their packs. China's
  EV exports to the EU and elsewhere would add Li on top of the 8507.60 figures. Out of
  scope for this report; see §8.

---

## 3. Transport costs and chokepoints

| Lane | Mode | Cost per t goods | Source / conf. | Per t Li | Transit (ticks) |
|---|---|---|---|---|---|
| Australia (Port Hedland/Bunbury) → China, concentrate | Bulk (Panamax 46 %, Supramax 34 %, Handysize 20 %) | **≤ $72/t** (CIF–FOB spread, 2024) | Comtrade mirror, HS 2530.90, 2024: AU-X FOB unit value $807/t vs CN-M CIF unit value $879/t (A; both re-read from the API), spread $72 = freight + insurance, C upper bound. The 2025 gap ($106 on AU-X $706) rests on China's incomplete 2025 record (§2c) and is not used. History: Pilbara auctions assumed $60–90/dmt freight (2021–22, B). (The "$50–70/t" formerly cited here from DiscoveryAlert [6] is withdrawn: the page no longer carries it.) | **≤ $2,570/t Li** (at SC6) – **$3,500** (at the 2024 shipped mix, 0.0206) | ~12 days (C: ~3,600 nm at 12 kn) → **2** |
| Chile (Antofagasta/Mejillones) → China, carbonate | Container (1-t bags) | **UNVERIFIED**: no public SA-West-Coast → Asia index found. Mirror gap CL-FOB vs CN-CIF 2025: **$405/t**, upper bound incl. insurance/timing (C) | C | ≤ $2,160; freight-only estimate $370–750 (at $70–140/t goods, UNVERIFIED) | 25–42 days (China↔Chile forwarder data, B [23]) → **4–6** |
| China → Europe (Shanghai → Rotterdam), chemicals | Container | WCI **$3,997/FEU** (10 Sep 2026, A [24]); 2025 range $2,370 (late Mar) – $4,774 (early Jan) (B [25]) → at ~22 t per FEU: **$108–217/t** (C) | A/B/C | carbonate $575–1,155; hydroxide $650–1,310 | ~30–35 days via Suez, +10–14 via the Cape (UNVERIFIED recall) → **5–7** |
| China → Europe, cells | Container, dangerous goods class 9 | $3,997/FEU ÷ ~16 t per FEU = **~$250/t** (C; DG surcharge UNVERIFIED) | C | **$19,000–31,000** (at 1.3 %–0.8 % Li) ≈ 3–4 % of product value | 5–7 |
| China → US West Coast (Shanghai → LA), cells | Container | WCI **$7,352/FEU** (10 Sep 2026, A); Shanghai → NY $9,726 | A/C | ~$460/t goods → **$35,000–57,000/t Li** ≈ 5–7 % of product value | ~2–3 weeks (UNVERIFIED) → **2–3** |

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).* The cell rows' $/t Li are at 0.8–1.3 % Li in the goods (0.13 kg Li/kWh); at 0.10 kg Li/kWh and 62 kWh per t of cells (0.62 % Li) they are ≈ $40,300/t Li to Europe and ≈ $74,200 to the US west coast.

**Freight as a share of value (C, start-2026 prices):**
- ORE ≈ $72 on the start-2026 print $1,575 ≈ **4.6 %** (that print is **unconfirmed**, §1a); $72 on BMI's $2,000 FOB (Aug 2026, A) ≈ **3.6 %**; 2025: $72 on USGS FOB $800–970 ≈ **7–9 %**. Range ≈ 3.6–9 %.
- REFINED CN→EU ≈ $160 on $14,700 ≈ **1 %**.
- PRODUCT CN→EU ≈ **3–4 %**; CN→US ≈ **5–7 %** (at the $108 pack and 0.13 kg Li/kWh). At the $74
  cell and 0.10 kg Li/kWh: CN→EU $250 ÷ (62 kWh × $74) ≈ **5 %**; CN→US $460 ÷ (62 × 74) ≈ 10 %.
- Current model: ORE route 90/600 = 15 %; REFINED 120/1,800 = 6.7 %; PRODUCT 90/5,200 = 1.7 %.

**Chokepoints the chain really passes:**

| Flow | Chokepoint | Status 2026 |
|---|---|---|
| AU → CN ore | Lombok/Makassar or Sunda, then the South China Sea (not Malacca) | UNVERIFIED (recall). Matches the current `via` |
| ZW → CN ore | Beira/Durban → Indian Ocean → **Malacca** → South China Sea | |
| CL/AR → CN/KR/JP chemicals | Open Pacific, no chokepoint. Final approach to Shanghai/Busan may pass the **Taiwan Strait** | |
| CL → EU / US East Coast | **Panama** (container services) or Magellan/Cape Horn | Panama draft restrictions still in place (Drewry, Sep 2026, A [24]) |
| CN → EU cells/chemicals | **Malacca + Bab-el-Mandeb/Suez**, or the Cape of Good Hope diversion | Drewry, Sep 2026: "selective return of services to the Suez Canal" (A) |
| CN → US West Coast | No chokepoint | |
| CN → US East Coast | Panama or Suez | |
| Hormuz | Not on the lithium chain | Drewry: "Iran–US tensions continue to disrupt shipping through the Strait of Hormuz" (Sep 2026, A). Affects bunker cost and container rates generally, not lithium routing |

---

## 4. Finance

### 4a. Capex intensity (per t Li/yr of capacity)

| Segment | Project / datum | Capex, capacity | **$ per t Li/yr** | Conf. |
|---|---|---|---|---|
| Mine, hard rock, **brownfield concentrator** | Greenbushes CGP3 (IGO/Talison) | A$880 m, ~500 kt/yr concentrate (Mining Weekly, B [26]); first ore 18 Dec 2025, ~5 months ramp (B) | A$880 m × 0.65 USD/AUD (≈ 0.6475 implied by Argus, PLS FY25 A$627 = US$406: derived, C) ÷ (500 kt × 0.0279) = **≈ $41,000** | B/C |
| Mine + refinery, **greenfield, integrated** (clay → carbonate) | Thacker Pass Phase 1 (Lithium Americas) | **$2.93 bn, 40,000 t/yr LCE** (B [27]); mechanical completion late 2027, ramp 2028 (Mining Weekly, A [28]) | $2.93 bn ÷ (40,000 × 0.1878) = **≈ $390,000** | B/C |
| Converter (spodumene → hydroxide), West | Tesla Robstown, Texas | ">$1 bn", 50,000 t/yr LCE (Fastmarkets/Tesla, B [29]) | $1 bn ÷ (50,000 × 0.1878) = **≈ $106,500** | B/C |
| Converter, China | – | "Processing outside China 2–3× Chinese cost" (opex, B [30]). Capex not found | UNVERIFIED | – |
| Cell plant, China | BMI average | **$72 m/GWh** (some < $55 m) (Jan 2023, A [31]) | $72 m ÷ (1 GWh × 0.13 kg/kWh = 130 t Li) = **≈ $554,000**. *Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).* At 0.10 kg/kWh: $720,000 | A/C |
| Cell plant, North America | BMI | **> $100 m/GWh** (+46 % vs China) (A [31]) | **≈ $770,000** (at 0.13; ≈ $1,000,000 at 0.10) | A/C |
| Cell plant, EU | CATL Debrecen | €7.3 bn / 100 GWh (B [32]); trial production Sep 2026 (CnEVPost headline, B) | €73 m/GWh × 1.08 (UNVERIFIED FX) → **≈ $606,000** (at 0.13; ≈ $788,000 at 0.10) | B/C |
| Recycler (hydromet hub) | Li-Cycle Rochester Hub | **$960 m**, 35,000 t/yr black mass → ~8,250 t/yr LCE + 72,000 t MHP (B [33]); construction paused 2023 | $960 m ÷ (8,250 × 0.1878) = **≈ $620,000**. Overstated, because the capex also buys Ni/Co (MHP) output. Per t black mass/yr: $27,400 | B/C |

### 4b. Lead times

| Datum | Value | Conf. |
|---|---|---|
| IEA, major mines online 2010–19: discovery → first production | **16+ years**; > 12 years exploration/feasibility; **4–5 years construction** | A [34] |
| Thacker Pass | Construction start 2023 (UNVERIFIED recall) → mechanical completion late 2027: ~4.5–5 years | A/C |
| Greenbushes CGP3 (brownfield) | First ore Dec 2025 + ~5 months ramp. FID date UNVERIFIED | B |
| CATL Hungary | Announced 2022 (UNVERIFIED recall) → trial production Sep 2026: ~4 years | B |
| Covalent Kwinana refinery | First product 2025; 18-month ramp to 50 kt/yr nameplate (B [35]) | B |

### 4c. Discount / hurdle rates and returns

| Datum | Value | Conf. |
|---|---|---|
| Feasibility convention | After-tax **NPV at 8 %**. Thacker Pass: NPV8 $4.95 bn, **IRR 21.2 %** at $24,000/t LCE; an earlier PFS used NPV8 at $12,000/t | A [28], B |
| SQM (analyst valuation) | Discount rate **8.8 %** | B |
| Albemarle | WACC **~10 %** (Morningstar) | B |
| Albemarle behaviour at the trough | Stopped new growth projects in 2024; 2025 capex cut to ~$600 m | B [36] |
| Payback expectations | No public source found | UNVERIFIED |

### 4d. Royalties and terms

| Datum | Value | Conf. |
|---|---|---|
| Chile, CORFO–SQM Atacama lease | Progressive royalty up to **40 % of revenue** above $10,000/t LCE | B [37] |
| Chile, Codelco–SQM (NovaAndino) 2025–2060 | ~70 % of operating margin to the state 2025–30, ~85 % 2031–60 | B [37] |
| Argentina | Provincial royalty capped at **3 %** of pit-head value. RIGI: 25 % corporate income tax (vs 35 %), export-duty relief | B [38] |

---

## 5. Policy facts (in force or scheduled at start 2026)

| Measure | Scope | Dates | Conf. / source |
|---|---|---|---|
| **US Section 301** on Chinese Li-ion batteries | EV Li-ion batteries 7.5 % → **25 %** | effective **27 Sep 2024** | A [39] (USTR FRN, Sep 2024) |
| US Section 301 | Non-EV Li-ion batteries (ESS, consumer) 7.5 % → **25 %** | effective **1 Jan 2026** | A [39] |
| US IEEPA tariffs (fentanyl/reciprocal) | Struck down: Supreme Court held IEEPA does not authorise tariffs | **20 Feb 2026** | B [40] |
| US Section 122 | 10 % on almost all partners, stacks on top of Section 301 | from Feb 2026, expiring ~24 Jul 2026; status after expiry **UNVERIFIED** | B [40] |
| US MFN on 2825.20 / 2836.91 | 3.7 % ad valorem | 31 Dec 2025 | A [1] |
| **China export controls**, MOFCOM/GACC No. 58 | Li-ion batteries (high-performance), cathode materials, artificial graphite anode, equipment and technology | announced 9 Oct 2025, due 8 Nov 2025; **suspended by No. 70 (7 Nov 2025) until 10 Nov 2026** | B [41] (HSF Kramer, CIRS, SMM) |
| China technology export restrictions | Battery cathode and lithium extraction/refining technologies added to the restricted-export catalogue | July 2025; exact date **UNVERIFIED (recall)** | – |
| China black mass | National standard for black mass (July 2025) opens a path to legal black-mass imports | July/Aug 2025 | B [12] |
| **Zimbabwe** | Raw lithium ore export ban | since Dec 2022 | B [42] |
| Zimbabwe | **Lithium concentrate export ban from 1 Jan 2027** (announced 10 Jun 2025); producers lobbying for an extension | 2027 | B [42] |
| **EU Battery Regulation 2023/1542** | Carbon footprint declaration for EV/industrial batteries (2026, via QR from 18 Feb 2027); **Li recovery 50 % by end 2027, 80 % by end 2031**; recycled content from **18 Aug 2031**: 6 % Li, 16 % Co, 6 % Ni, 85 % Pb | 2026–2031 | B [43] |
| Chile / Argentina | Royalty terms in §4d | | B |

---

## 6. Conversion to model units: PROPOSAL

*Superseded by the world bible: real units, 0.10 kg Li/kWh, values in `src/worldbible/lithium.ts` and its `sources` map.*

> **Proposal, not data.** It is derived from §1–5. Values are in real $/t Li content and
> t Li/week (1 tick = 1 week). The current world bible uses abstract dollars and is ~1/6 of
> real scale: total mine capacity 918 t/tick vs real ≈ 5,580 t Li/week. Option (a) below
> adopts real units; option (b) keeps abstract units and matches the real **ratios**.

### 6a. `initPrice` ($/t Li content)

| Commodity | (a) Real start-2026 | (a′) 2025 average | (b) Abstract, REFINED held at 1,800 | Basis |
|---|---|---|---|---|
| ORE | **56,000** | 28,700–34,800 | **1,300** | SC6 $1,575 CIF ÷ 0.0279 (unconfirmed print, §1a); 2025 from the USGS FOB path |
| REFINED | **78,000** | 52,000 | 1,800 | LCE $14,690 ex-VAT ÷ 0.1878 |
| PRODUCT | **650,000–830,000** | 830,000 | **15,000–19,000** | $84–108/kWh ÷ 0.13 kg Li/kWh |
| SCRAP | **49,100–56,900** | 32,800–38,000 | **1,130–1,310** | 0.63 (LFP) – 0.73 (NCM payable) × REFINED (black mass, Fastmarkets 20/21 Nov 2025, same-page carbonate basis, see §1a) |

Warning for (b): with ORE/REFINED = 0.72 and `yields.refine` = 0.75, one t of REFINED needs
ORE worth 0.96 × REFINED. That leaves almost no conversion margin, so `yields.refine`
needs review (see Out of scope).

### 6b. Routes (sourced relative sizes, real t Li/week, freight $/t Li)

| Route (model node → node) | Real flow | t Li/week | Rel. (AU→CN = 100) | Freight $/t Li (a) | % of value (b) |
|---|---|---|---|---|---|
| greenbushes + pilbara → sichuan/jiangxi (ORE) | AU→CN 87,100 t/yr | 1,675 | 100 | ≤ 2,570 (SC6) – 3,500 (2024 mix) | 3.6–9 % |
| bikita → sichuan/jiangxi (ORE) | ZW→CN ~27,000 | ~520 | 31 | UNVERIFIED (inland to Beira + ocean), likely > AU | ~8–12 % (UNVERIFIED) |
| atacama → antofagasta (ORE, domestic) | Chile brine → Chilean refining, 56,000 | 1,077 | 64 | inland, small | ~1 % |
| antofagasta → cn-cells (REFINED) | CL→CN 29,900 | 575 | 34 | 370–2,160 | 1–3 % |
| antofagasta → kr-cells (REFINED); **new route** | CL→KR 8,000–11,300 | 155–217 | 9–13 | ~ as CL→CN | 1–3 % |
| antofagasta → us-cells / eu-cells | CL→US 1,200; CL→EU 1,000 (+ via NL) | 24 / 20 | 1.4 / 1.2 | Panama leg; UNVERIFIED | ~2 % |
| sichuan/jiangxi → kr-cells (REFINED) | CN→KR 6,100 (13,900 in 2024) | 118 (267) | 7 (16) | ~200–500 (C, short sea) | < 1 % |
| sichuan/jiangxi → eu-cells (REFINED) | CN→EU 400 | 8 | 0.5 | 575–1,310 | ~1 % |
| cn-cells → eu-market (PRODUCT) | CN→EU27 ~13,400 | 258 | 15 | 19,000–31,000 | 3–4 % |
| cn-cells → us-market (PRODUCT) | CN→US ~7,600 | 147 | 9 | 35,000–57,000 | 5–7 % |
| kr-cells → us-market (PRODUCT) | KR→US ~900 | 17 | 1.0 | ~ as CN→US | 5–7 % |
| kr-cells → eu-market (PRODUCT) | KR→EU ~160 | 3 | 0.2 | ~ as CN→EU | 3–4 % |
| atacama → sichuan/jiangxi/leverkusen (ORE) | **no real flow**: Chile ships no brine/ore | 0 | 0 | – | – |
| * → singapore (ORE); singapore → * | **no physical flow** (SG imports ~1,800 t goods/yr of all Li chemicals + ore) | ~0 | ~0 | – | – |
| * → rotterdam → leverkusen/eu-cells | Real: CL carbonate discharged in NL/BE, re-exported to DE/GB (~7,800 t goods = 1,470 t Li/yr) | ~28 | ~1.7 | +$15–20/t goods handling (UNVERIFIED) | – |

### 6c. `capex` (costPerCap = $ per t Li/week of capacity = $/(t Li/yr) × 52)

| Class | $/(t Li/yr) (sourced range) | (a) costPerCap real | Revenue-weeks at (a) prices | Current model | leadTime proposal (ticks) |
|---|---|---|---|---|---|
| mine | 41,000 (brownfield) – 390,000 (greenfield integrated); central **150,000** (C) | **7.8 M** | 7.8 M / 56,000 = **139 wk** | 220,000 / 600 = 367 wk | **208–260** (4–5 y construction, IEA). Keep 260 |
| refiner | **106,500** (West); China ~½ (UNVERIFIED) | **5.5 M** (West), ~2.8 M (CN) | 5.5 M / 78,000 = **71 wk** | 140,000 / 1,800 = 78 wk ✓ | **104–156**. Keep 156 |
| cellmaker | 554,000 (CN) – 770,000 (NA); EU ~606,000 | **29–40 M** | 32 M / 740,000 = **~43 wk** | 120,000 / 5,200 = 23 wk | **156–208** (CATL HU ~4 y from announcement). Current 130 is short |
| recycler | ~620,000 (Li-Cycle, overstated by the Ni/Co output) | **~32 M** | 32 M / 78,000 = **~410 wk** (REFINED revenue only) | 90,000 / 1,800 = 50 wk | **104–156**. Evidence thin |

For option (b) (abstract units), scale costPerCap so that "revenue-weeks" matches the
middle column:
- **mine ≈ 139 × ORE price**
- **refiner ≈ 71 × REFINED**
- **cellmaker ≈ 43 × PRODUCT**
- **recycler**: somewhere between 50 and 410 × REFINED. Too uncertain to recommend a value.

### 6d. `finance`

- **`hurdleRate`: 0.08–0.10** (NPV8 feasibility convention; SQM 8.8 %; Albemarle WACC ~10 %).
  Keep 0.08, or use 0.09 as a compromise.
- **`paybackWindow`**: no source. Keep 520 and mark it as a free parameter.
- Context: greenfield projects are approved at IRR ≈ 20 %+ (Thacker Pass 21.2 %), well above
  WACC, which is consistent with a payback-tolerance model.

---

## 7. Sources

All accessed 2026-09-22 unless noted.

1. USGS, *Mineral Commodity Summaries 2026 – Lithium*, Feb 2026. https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf (A)
2. S&P Global Platts, Pilbara Minerals BMX auction $5,650/dmt FOB (Apr 2022). https://spglobal.com/commodityinsights/en/market-insights/latest-news/metals/042722-pilbara-minerals-spodumene-auction-concludes-at-5650dmt-fob-port-hedland (B, headline)
3. Argus / Pilbara Minerals FY25 and quarterly reports (realised $599/t Jun-Q 2025; SC6-eq. $841/t Sep-Q 2025). https://www.argusmedia.com/en/news-and-insights/latest-market-news/2715512-pilbara-minerals-lifts-spodumene-output-by-4pc-in-fy25 ; https://announcements.asx.com.au/asxpdf/20251024/pdf/06qz382w4nt85r.pdf (B)
4. Benchmark Mineral Intelligence, "Lithium Price Watch", 11 Aug 2026. https://source.benchmarkminerals.com/article/lithium-price-watch-what-the-forward-curve-is-telling-buyers-right-now (A)
5. DiscoveryAlert, "Why Lithium Equities Re-Rated Before the Spot Price Did", Sep 2026 (quotes Fastmarkets, FIS, SMM, BMI SC6 prices). https://discoveryalert.com/analysis/lithium-market-recovery-equities-september-2026/ (unconfirmed: the page labels its price table "Perplexity-sourced data that has not been independently confirmed")
6. DiscoveryAlert, spodumene CIF China 2025. https://discoveryalert.com.au/spodumene-spot-price-cif-china-2025/ (now 301 → https://discoveryalert.com/spodumene-spot-price-cif-china-2025/). **Withdrawn**: re-read on 2026-09-23, the page contains neither the Q1-25 $851/t print nor a "$50–70/t" CIF–FOB spread. Nothing in this report or the bible rests on it any more.
7. UN Comtrade public API (preview), HS 2530.90, 2836.91, 2825.20, 8507.60, 8549.1x; reporters CN, AU, CL, AR, ZW, BR, KR, JP, US, DE, BE, NL, PL, HU, SE, SG; 2024 and 2025. https://comtradeapi.un.org/public/v1/preview/C/A/HS (A)
8. Trading Economics, Lithium (carbonate, CNY/t), 22 Sep 2026. https://tradingeconomics.com/commodity/lithium (B); USD/CNY https://tradingeconomics.com/china/currency (B)
9. S&P Global, "COMMODITIES 2026: Lithium carbonate surplus to narrow", 9 Jan 2026 (Platts CNY 117,000/t DDP, 31 Dec 2025). https://www.spglobal.com/energy/en/news-research/latest-news/metals/010926-commodities-2026-lithium-carbonate-surplus-to-narrow-energy-storage-to-drive-growth (B; page returned 403, search extract)
10. Tianxia Gongchang Research, China lithium salt 2026 (2025 domestic spot average ≈ CNY 85,000). https://faxiangongchang.com/en/reports/china-lithium-salt-2026 (B, search extract)
11. EnergyX, "Lithium Prices in Q2 2025" (CNY 59–62k/t May 2025). https://energyx.com/blog/lithium-prices-in-q2-2025-market-snapshot/ (B)
12. Fastmarkets, "LFP black mass and battery scrap prices surge in China", 21 Nov 2025. https://www.fastmarkets.com/insights/lfp-black-mass-and-battery-scrap-prices-surge-in-china/ (A)
13. Fastmarkets, "Advancements in China lithium-ion battery recycling". https://www.fastmarkets.com/insights/china-lithium-ion-battery-recycling/ (B)
14. BloombergNEF, "Lithium-Ion Battery Pack Prices Fall to $108 per kWh", 9 Dec 2025. https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour-despite-rising-metal-prices-bloombergnef/ (A)
15. ESS News, "China's 314 Ah storage cell prices climb more than 20% in six months", 22 Apr 2026. https://www.ess-news.com/2026/04/22/chinas-314-ah-storage-cell-prices-climb-more-than-20-in-six-months/ (B)
16. Benchmark, "Global lithium ion battery demand rose 29% in 2025" (1.59 TWh). https://source.benchmarkminerals.com/article/global-lithium-ion-battery-demand-rose-29-in-2025 (B, search extract)
17. P. Martin, "How Much Lithium is in a Li-Ion Vehicle Battery?"; ResearchGate thread. https://www.linkedin.com/pulse/how-much-lithium-li-ion-vehicle-battery-paul-martin (B)
18. CnEVPost, "China EV battery installations rise 40.4% to 769.7 GWh in 2025", 16 Jan 2026 (CABIA). https://cnevpost.com/2026/01/16/china-ev-battery-installations-in-2025/ (B)
19. SMM, "China's Lithium Spodumene Imports Reach 77.506 Million Tons in 2025", 31 Jan 2026. https://news.metal.com/newscontent/103749193 (B)
20. Search extract citing GACC top destinations (HK $2.2 bn etc.). https://www.atlanticcouncil.org/blogs/energysource/what-us-tariffs-on-chinese-batteries-mean-for-decarbonization-and-taiwan/ (B)
21. SPBESS, "China's Lithium Battery Export Data Report: January–September 2025". https://spbess.com/news/chinas-lithium-battery-export-data-report-january-september-2025/ (B)
22. Vessel mix: Rare Earth Exchanges, "Spodumene Trade 2025". https://rareearthexchanges.com/news/spodumene-trade-china-lithium-bottleneck/ (B)
23. Sino-Shipping, "Shipping from China to Chile" (Nov 2025). https://www.sino-shipping.com/freight-china-chile/ (B)
24. Drewry WCI via DCN, "World Container Index – 10 September 2026". https://www.thedcn.com.au/news/world-container-index-10-september-2026 (A)
25. AJOT, Drewry WCI 2 Jan and 27 Mar 2025. https://www.ajot.com/news/drewry-world-container-index-02-jan ; https://www.ajot.com/news/drewry-world-container-index-27-march (B)
26. Mining Weekly, "Greenbushes chemical plant capex jumps to A$880m", 31 Oct 2024. https://www.miningweekly.com/article/greenbushes-chemical-plant-capex-jumps-to-a880m-2024-10-31 (B)
27. Construction Review Online / LAC releases (Thacker Pass $2.93 bn, 40 kt/yr). https://constructionreviewonline.com/emerson-joins-lithium-americas-to-advance-construction-at-thacker-pass-lithium-mine-nevada/ (B)
28. Mining Weekly, "Thacker Pass lithium project, US – update", 22 May 2026. https://www.miningweekly.com/article/thacker-pass-lithium-project-us-update-2026-05-22 (A)
29. Fastmarkets, "Tesla starts construction of US lithium hydroxide refinery"; Tesla blog. https://www.fastmarkets.com/insights/tesla-starts-construction-of-us-lithium-hydroxide-refinery/ (B)
30. DiscoveryAlert, "Ex-China lithium processing bottleneck 2026". https://discoveryalert.com/ex-china-lithium-processing-bottleneck-battery-supply-chain/ (B)
31. Benchmark, "Investment in battery gigafactories nears $300 billion since 2019", 4 Jan 2023. https://source.benchmarkminerals.com/article/investment-in-battery-gigafactories-nears-300-billion-since-2019-as-china-extends-battery-dominance (A)
32. S&P AutoTechInsight, CATL Hungary 100 GWh; CnEVPost 22 Sep 2026 trial production. https://autotechinsight.spglobal.com/news/5267319/ ; https://cnevpost.com/2026/09/22/catl-begins-trial-cell-production-hungary-plant/ (B)
33. Rochester Business Journal, "Future of Li-Cycle's $960M Rochester Hub…", 19 Mar 2024. https://rbj.net/2024/03/19/future-of-li-cycles-rochester-hub-dependent-on-significant-financing/ (B)
34. IEA, *The Role of Critical Minerals in Clean Energy Transitions* – Reliable supply of minerals. https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions/reliable-supply-of-minerals (B, search extract)
35. Covalent Lithium, "first product at Kwinana". https://www.covalentlithium.com/news/covalent-lithium-achieves-first-product-at-kwinana-lithium-hydroxide-refinery (B)
36. Morningstar on Albemarle (WACC ~10 %); Albemarle Q2-2025 release. https://www.morningstar.com/stocks/albemarle-earnings-cost-reductions-drove-profit-growth-despite-lower-lithium-prices (B)
37. SQM/Codelco partnership; CORFO lease terms (search extracts). https://acuerdocodelcosqm.cl/en/codelco-sqm-partnership/ (B)
38. CRU, "RIGI, Rio and DLE"; Lithium Argentina 20-F. https://www.crugroup.com/en/communities/thought-leadership/2024/rigi-rio-and-dle-what-will-shape-argentinas-lithium-future/ (B)
39. USTR, Section 301 Modifications Determination, Sep 2024. https://ustr.gov/sites/default/files/Section%20301%20Modifications%20Determination%20FRN%20(Sept%2012%202024)%20(FINAL).pdf ; Holland & Knight summary (A/B)
40. Battery Technology, "Supreme Court Ends Most Trump Battery Tariffs" (403; search extract); SEC 10-Q filings 2026 on Section 122. https://www.batterytechonline.com/industry-outlook/supreme-court-strikes-down-trump-ieepa-tariffs-battery-industry-seeks-billions-in-duty-refunds (B)
41. HSF Kramer, "China suspends export controls on lithium-batteries…"; CIRS; SMM. https://www.hsfkramer.com/notes/mining/2025-posts/china-suspends-export-controls-on-lithium-batteries-and-artificial-graphite-anode-materials (B)
42. Bloomberg / Ecofin, "Zimbabwe to ban lithium concentrate exports in 2027", 10 Jun 2025. https://www.ecofinagency.com/news/1206-47232-zimbabwe-to-ban-lithium-concentrate-exports-starting-in-2027 (B)
43. EUR-Lex summary of Regulation (EU) 2023/1542; trade.gov. https://eur-lex.europa.eu/EN/legal-content/summary/sustainability-rules-for-batteries-and-waste-batteries.html (B)
44. X-Rates, USD/CNY monthly averages 2025. https://www.x-rates.com/average/?from=USD&to=CNY&amount=1&year=2025 (A)

---

## 8. Open questions and gaps

**Data gaps:**
1. **DISR Resources and Energy Quarterly** (Australian export volumes/values) was
   unreachable from this host (timeouts on industry.gov.au). It is the recommended third
   check on AU→CN tonnage and grade.
2. **China 2025 Comtrade** for HS 2530.90 is incomplete (4.0 Mt vs 7.75 Mt from China
   customs via SMM). Re-query in a few months, or use GACC monthly data via SMM.
3. **Li per kWh (0.13 kg)** drives the PRODUCT price and all cell-flow tonnages. A primary
   source is needed (IEA GEVO methodology, or BNEF/Benchmark chemistry-weighted intensity).
   The gross figure from USGS/Benchmark is 0.146.
4. **Chile → Asia container freight** has no public index. Needs a forwarder quote or
   Xeneta access.
5. **Chinese converter capex**, **hard-rock greenfield mine capex** (e.g. a new Pilbara or
   Mali mine) and **recycler capex net of Ni/Co output**: no clean source found.
6. **Payback expectations**: no public number found. `paybackWindow` stays a free parameter.
7. **Brazil 2025**: exports of 101,954 t concentrate (BR-X, §2a row 9; CN-M 94,815 t) = ≈ 2,800 t Li
   vs USGS production of 12,000 t Li. Either a reclassification or a stock build. Unresolved. (An
   earlier version said 118 kt here; that figure is in no table of this report.)
8. **Zimbabwe**: the customs sides disagree by 83 %, so USGS production is used. The
   Li content of Nigerian and Malian ore is unknown.
9. **Li embodied in EV exports (HS 8703)** is not in any flow above. China's EV exports to
   the EU and RoW carry significant Li.
10. **US Section 122 tariff after July 2026**: status unknown.
11. **China technology export restrictions of July 2025**: exact date and scope unverified.
12. **FX**: USD/AUD 0.65 in §4 is ≈ 0.6475, implied by Argus (PLS FY25 FOB A$627 = US$406; derived,
    C). EUR/USD 1.08 is recalled, not fetched.

**Model questions (not decided here):**
- **Units**: adopt real $/t Li and t Li/week (option a), or keep abstract units and copy
  the real ratios (option b)?
- **Price date for `initPrice`**: start of 2026 or the 2025 average? This report recommends
  the start of 2026, because `startYear` is 2026.

### Out of scope: changes this data suggests elsewhere (not made)

- **Missing supply nodes**:
  - China domestic mining (62 kt Li, the second largest producer in 2025)
  - Argentina (23 kt Li, exported as carbonate)
  - Mali/Nigeria (~9–15 kt Li)
  - Japan as a refined-chemical consumer (~5–8 kt Li/yr imports)
- **Non-real routes**:
  - `atacama → sichuan/jiangxi/leverkusen/rotterdam` as ORE: Chile ships refined carbonate,
    not ore.
  - AU/ZW → `singapore` ORE: Singapore is not a physical lithium hub.
  - Suggested replacements: `antofagasta → cn-cells/kr-cells` as the main REFINED routes,
    and Rotterdam as a genuine (small) REFINED transit hub.
- **`yields.refine = 0.75`**: with the real ORE/REFINED ratio of 0.72, conversion is barely
  profitable. Real spodumene-conversion recovery is ~85–90 % (UNVERIFIED recall). Needs a
  source and a decision.
- **Price ladder**: PRODUCT/REFINED is 2.9 in the model vs ≈ 8–16 in reality. The
  cellmaker `unitCost`, `refPrice` and `capex` would need rescaling together.
- **2024→2025 shift in China→KR/JP hydroxide** (−56 % / −56 %) against Chile→KR growth
  shows Korea sourcing directly from South America. The model has no `antofagasta →
  kr-cells` route.
- **Scrap flows**: real evidence of EU (HU/PL) cell-plant scrap going to Korea (~7 kt goods,
  HS 8549.19), and of China's ban on waste-battery imports (no 8549 imports reported) until
  black-mass standards in 2025. The model's `eu-market → cn-recycle` route should be
  policy-gated.
