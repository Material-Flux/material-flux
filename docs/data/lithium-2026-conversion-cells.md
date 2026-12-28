# Lithium 2026 start state: chemical conversion and cell making (R-B)

Research report for calibrating the refiner and cellmaker nodes of `src/worldbible/lithium.ts`.
Reference year 2025 (latest full-year actuals). State at start-2026 is noted where it differs.
Written 2026-09-22.

**Confidence codes.** A = primary source read (fetched and read by the author). B = secondary
source, or a primary source seen only through a search-result excerpt. C = derived or estimated
(the arithmetic is shown). `UNVERIFIED (recall)` = a number from memory that could not be fetched.
Do not use it without checking it.

**Conversion factors** (used everywhere below): 1 t LCE = 0.1878 t Li; 1 t LiOH·H2O = 0.1655 t Li;
Li2O → Li ×0.4645; SC6 (6 % Li2O) = 2.79 % Li. 1 GWh at 0.10 kg Li/kWh = 100 t Li.
1 tick = 1 week, 52 ticks/year. So t Li/yr ÷ 52 = t Li/tick.

---

## 1 Summary tables

### 1a Chemical conversion (refining) by region, 2025

"Output" is first production of carbonate, hydroxide, sulphate or chloride (IEA definition).

| Region | 2025 output | t Li/yr | t Li/week | Status at start-2026 | Conf. |
|---|---|---|---|---|---|
| **World** | +32 % y/y (IEA). IEA GCMO 2026 annex p. 351: chemicals **319,000 t Li** (A) | ≈ 285,000 (range 260–300k) bottom-up; IEA 319,000 | ≈ 5,480 (IEA: 6,130) | — | C / A |
| **China** | 75 % of world (IEA). ≈ 780 kt LCE carbonate + 360 kt LiOH (Tianxia), or ≈ 970 kt carbonate (SMM) | ≈ 206,000 (146.5k carbonate + 59.6k hydroxide) | ≈ 3,960 | Output +~40 % y/y. Ganfeng Dazhou ramping. Jiangxi lepidolite permits tightened. | B / C |
| Chile | SQM (Nova Andino) 233.1 kt LCE sold. Albemarle La Negra. | ≈ 56,000 (mine output ≈ chemical output, brine converted locally) | ≈ 1,080 | Running | A (SQM, USGS) / C |
| Argentina | Mine output 23 kt Li, mostly carbonate made locally (some chloride exported) | ≈ 20,000 | ≈ 385 | Running, fastest growth | A (USGS) / C |
| Australia | Kwinana (Tianqi/IGO) T1: 6,782 t LiOH in FY25 (1.12 kt Li). Kemerton: operating constraints. Covalent: first product Jul-2025. | ≈ 2,000–4,000 | ≈ 40–75 | **Kemerton T1 idled 11-Feb-2026** (T2 idle since 2024, T3/T4 cancelled). Kwinana T1 at ~35–46 % of nameplate, T2 cancelled. Covalent (50 kt LiOH nameplate) ramping, odour fix by mid-2026. **Kalgoorlie: no refinery exists** (Neometals shelved it in 2019). | A |
| South Korea | POSCO Pilbara Lithium Solution, Gwangyang: 43 kt LiOH/yr nameplate (7.1 kt Li) | small | < 137 (nameplate) | Two hydroxide lines idled Dec-2025 | A (capacity) / B (idling) |
| USA | Tesla Robstown (≈ 20 kt LiOH, 3.3 kt Li). Albemarle Silver Peak (brine), Bessemer City. | small | ~64 (Tesla nameplate) | Tesla refinery operational Jan-2026 | B |
| EU | AMG Bitterfeld module 1: 20 kt LiOH/yr (3.3 kt Li). Keliber/Kokkola (FI) under way. Vulcan: pilot. | ≈ 0 (qualification samples only) | 0 now, 63 nameplate | AMG at design capacity expected in 2H-2026 | A |
| Indonesia, Zimbabwe | New capacity, small | small | — | Huayou Zimbabwe sulphate plant (6.5 kt Li, USD 400 M) ramping H1-2026 | A (IEA 2026) |

China share, cross-check: IEA GCMO 2026 says **75 % in 2025** (70 % in 2024). IEA GCMO 2025 says
70 % of lithium chemicals in 2024, and 95 % of hard-rock ore refining. My bottom-up estimate is
206 / (206 + 56 + 20 + ~6) ≈ **72 %** (C). Secondary sources give 60–70 % (Tianxia: "over 60 %",
SMM/others: 65–70 %). **Recommend 72–75 %, using IEA's 75 %** (annex: 235 / 319 kt = 74 %).

**Withdrawn:** an earlier version said the difference comes from Chinese double counting
(hydroxide made from carbonate). IEA defines chemicals as first production and excludes reprocessing
(annex p. 351), so that cannot be the explanation. The gap is open: IEA chemicals 319 kt exceed IEA
mined supply 302 kt (ratio 1.056), which a 0.85 refining yield cannot produce without concentrate
destocking; IEA and USGS mine bases differ (Australia 104 vs 92 kt, China 70 vs 62 kt); this report's
bottom-up world total (≈ 285 kt) is 11 % below IEA's 319 kt; and the world bible's battery-chain
refining (≈ 226 kt/yr, China 68 %) is below both. The bible anchors on USGS mine output (grade C).

### 1b Cell manufacturing by region, 2025

Li in cells = GWh × 0.10 kg Li/kWh (see §3).

| Region | 2025 production (GWh) | End-2025 nameplate capacity (GWh) | Utilisation | t Li/yr in cells | t Li/week | Conf. |
|---|---|---|---|---|---|---|
| **World** | ≈ 2,050–2,100 (China ÷ 0.83–0.85) · demand 1,590 | > 4,000 | ≈ 50 % (end-year nameplate), ≈ 55–60 % on average-year capacity | ≈ 205,000–210,000 (production) · ≈ 159,000 (demand) | ≈ 3,950–4,040 · ≈ 3,060 | A (inputs) / C |
| **China** | **1,755.6** (CABIA, power + storage, +60 %) | > 3,200 (> 80 % of world) | ≈ 53 % (1,756 / ~3,300). CATL 97 % (748/772). Tier-2 far lower. | ≈ 175,600 | ≈ 3,380 | A / C |
| EU | ≈ 110 (C, weak basis) | ≈ 240–280 (6–7 % of world) | ≈ 40–45 % | ≈ 11,000 | ≈ 210 | C |
| USA | ≈ 120 (C, weak basis) | ≈ 240–280 (6–7 %); 202 GWh cells operating Q1-2025 (Rhodium) | ≈ 45–50 % | ≈ 12,000 | ≈ 230 | B / C |
| KR + JP (home plants) | ≈ 90 (C, weak basis) | ≈ 150–250 (remainder) | — | ≈ 9,000 | ≈ 175 | C |

Ex-China production ≈ 2,075 − 1,756 ≈ 320–350 GWh in total. The split across EU, US and KR/JP is
my estimate and is the weakest number in this report (see §8).

By firm (SNE Research, EV installations only, 1,187 GWh in 2025): CATL 464.7 (39.2 %), BYD 194.8
(16.4 %), LGES 108.8 (9.2 %), CALB 62.8, Gotion 53.5, SK On 44.5, Panasonic 44.2, EVE 31.3,
Samsung SDI 28.9, SVOLT 28.5, others 124.9. Korean three together 182.2 GWh (15.3 %). Japan
(Panasonic) 3.7 %. Korean and Japanese firms make most of their cells abroad (US, Poland, Hungary,
China). So "KR cells" by **ownership** is ≈ 2× "KR cells" by **geography**.

---

## 2 Conversion economics

| Item | Value | Unit / basis | Ref. yr | Source | Conf. |
|---|---|---|---|---|---|
| Conversion (refining) cost, China, spodumene → carbonate | ≈ 25,000 | RMB/t Li2CO3 incl. VAT (= ≈ USD 3,470/t LCE at 7.2 RMB/USD = **≈ USD 18,500/t Li**) | early 2025 | S&P Global Commodity Insights trade review, 16-Apr-2025 (page 403; seen via search excerpt) | B (C for USD) |
| Kwinana T1 (Tianqi/IGO) cash conversion cost | 22,748 (FY25), 17,215 (Jun-Q 2025); FY26 guidance 16,000–20,000 | A$/t LiOH, excl. spodumene | FY25 | IGO June-2025 Quarterly Activities Report (29-Jul-2025) | A |
| — same in model units | ≈ 89,000 (FY25), ≈ 68,000 (Jun-Q) | USD/t Li at 0.65 USD/AUD (≈ 0.6475 implied by Argus: PLS FY25 FOB A$627 = US$406; derived, C) | FY25 | derived: 22,748 × 0.65 / 0.1655 | C |
| Full cost of carbonate from imported spodumene, China | 60,000–80,000 | RMB/t (includes the ore) vs 30,000–40,000 for salt-lake brine | 2025 | SMM, via search excerpt | B |
| Qarhan (Qinghai) brine full cost | 35,000–45,000 | RMB/t Li2CO3 | 2025 | Tianxia Gongchang, 30-Jun-2026 | B |
| Converter margin on spot spodumene | ≈ 152 RMB/t (0.2 %) | margin | Mar-2025 | S&P, via search excerpt | B |
| Acid cost share (hard-rock chemicals) | 3 % → > 11 % of production cost | Jan → end-May 2026 (sulphuric-acid shock) | 2026 | IEA GCMO 2026 | A |
| **Yield, spodumene → hydroxide** | 80–85 % | % of Li | 2023 | IISD/OECD, *Transfer pricing framework for lithium* (Nov-2023), p. on refining | A |
| Yield, brine → carbonate plant | 75–80 % (10–20 % off-spec, reprocessed) | % | 2023 | same | A |
| Rule of thumb: t SC6 per t chemical | 7–8 | t/t | — | industry excerpt (Australian miners) | B |
| → implied yield | LCE: 0.96 (7 t) · 0.90 (7.5 t) · 0.84 (8 t). LiOH·H2O: 0.85 · 0.79 · 0.74 | t Li out / t Li in | — | 0.1878 / (n × 0.0279) and 0.1655 / (n × 0.0279) | C |
| Tech-grade → battery-grade upgrade | USD 1.5–2.5/kg + 3–5 % yield loss | — | 2023 | IISD/OECD | A |
| Capex, China converter (Ganfeng Mahong) | USD 45 M / 20 kt LiOH ≈ **USD 2,250/t LiOH/yr** (≈ 13.6 k per t Li/yr) | 2016–18 build | 2016–18 | BNEF, 17-Dec-2020 | B |
| Capex, ex-China | Kwinana ≈ **10×** Ganfeng per t LiOH. Piedmont Tennessee USD 809 M / 30 kt LiOH = USD 26,967/t (≈ 163 k per t Li/yr) | per t/yr | 2020–23 | BNEF 2020; search excerpt (Piedmont) | B |
| Capex, Africa (China-owned, sulphate only) | USD 400 M / 6.5 kt Li = **USD 61.5 k per t Li/yr** | — | 2026 | IEA GCMO 2026 (Huayou, Zimbabwe) | A |
| Capital intensity outside the top producer | on average +50 % (Ni, Cu, Li) | — | 2024 | IEA GCMO 2025 p. 194 | A |
| Lead time ex-China | Tesla Robstown: groundbreaking May-2023 → operating Jan-2026 (≈ 2.7 y). Covalent Kwinana: first product Jul-2025, then 18-month ramp. AMG Bitterfeld: opened Sep-2024, design capacity 2H-2026. Tianqi Kwinana: start 2016 → first product 2022. | years | — | electrek 15-Jan-2026; Covalent; AMG; BNEF | A/B |
| Lead time China | ≈ 1–1.5 y `UNVERIFIED (recall)` | — | — | — | — |

**Reading.** In China conversion costs ≈ USD 18–20 k/t Li. At Kwinana they are ≈ USD 70–90 k/t Li,
about 4×. Capex differs by ≈ 10×. That gap is why Kemerton idled, and why IGO wrote Kwinana down
by A$605 M and said there is "no pathway to acceptable long-term returns". The current world bible
has a 1.0 : 1.3 : 1.4 : 1.7 opex gap (CN : CL : AU : EU). The real gap is ≈ 1 : ~1.1 : ~4 : ~4–5.

---

## 3 Cell economics

### Chemistry mix, 2025

| Measure | Value | Source | Conf. |
|---|---|---|---|
| LFP share of EV batteries, global | > 55 % (≈ 50 % in 2024) | IEA GEVO 2026 | A |
| LFP share of storage | > 90 % | IEA commentary 13-Feb-2026 | A |
| China EV installs: LFP / ternary | 625.3 GWh (81.2 %) / 144.1 GWh (18.7 %) of 769.7 | CABIA via CnEVPost 16-Jan-2026 | A |
| EU / US LFP share in EV | > 10 % / "almost halved" from a low base | IEA GEVO 2026 | A |
| Outside China, Ni-based share | ≈ 80 % | IEA GEVO 2026 | A |
| **All-application LFP share, global GWh** | **≈ 57–60 %** (EV 1.2 TWh × 0.55 + storage ~0.27 TWh × 0.9 ≈ 0.90 of 1.59 TWh) | derived | C |
| Demand by use | EV 75 %, portables 5 %, rest storage (≈ 17–20 %) | Benchmark, 15-Jan-2026 | A |
| China cathode output | LFP ≈ 3.75 Mt (+60 %), ternary ≈ 0.82 Mt (+~20 %), ternary plant utilisation 45 % | SMM, 29-Dec-2025 | A |

**Recommend:** LFP 60 %, NMC/NCA 37 %, other 3 % of GWh in 2025. Direction of travel: LFP rising.

### Lithium intensity

| Chemistry | kg Li/kWh (cell) | kg LCE/kWh | Basis | Conf. |
|---|---|---|---|---|
| LFP | 0.089 cathode + ~0.005–0.01 electrolyte ≈ **0.10** | ≈ 0.53 | LiFePO4 = 4.40 % Li. 155 mAh/g × 3.2 V → 2.02 kg CAM/kWh. | C |
| NMC811 | 0.096 + electrolyte ≈ **0.10** | ≈ 0.55 | LiNi.8Mn.1Co.1O2 = 7.14 % Li. 200 mAh/g × 3.7 V → 1.35 kg CAM/kWh. | C |
| Vehicle check | Model 3 LR (NMC811) 7.3 kg Li; Model 3 RWD (LFP) 6.4; BYD Seal 8.8; Atto 3 6.5. With pack sizes of ~79 / 60 / 82.5 / 60.5 kWh `UNVERIFIED (recall)` → 0.092 / 0.107 / 0.107 / 0.107 kg/kWh | | Fastmarkets, 5-Nov-2024 | B / C |
| Macro check (gross, incl. losses and stock build) | USGS: 0.88 × 263 kt = 231 kt Li for batteries ÷ ≈ 2.05 TWh ≈ **0.113**. IEA: EV 170 kt ÷ 1.2 TWh ≈ 0.14. SMM cathode: 3.75 Mt LFP × 4.4 % ≈ 165 kt Li (cathode overproduction). | | derived | C |

**Recommend:** 0.10 kg Li/kWh in the finished cell (≈ 100 t Li per GWh). Gross lithium bought is
≈ 0.11–0.12 kg/kWh, and the gap is losses plus inventory.

### Yield of cell making (`yields.make`)

| Item | Value | Source | Conf. |
|---|---|---|---|
| Scrap during ramp-up | 15–30 % "common in the first few years" | Fraunhofer FFB, 17-Oct-2024 | A |
| Scrap after five years | "still high at around ten percent" (European context) | same | A |
| Mature Chinese Tier-1 plants | ≈ 2–5 % `UNVERIFIED (recall)` | — | — |
| Macro check | net 0.10 ÷ gross 0.113 ≈ 0.88 | derived | C |

**Recommend `yields.make` = 0.90** (range 0.85–0.95). In reality most cell scrap goes to recyclers
and is not lost; see §8, out of scope.

### Capex, opex, prices, lead time

| Item | Value | Source | Conf. |
|---|---|---|---|
| Gigafactory capex, average of 40 projects | **USD 80/kWh-yr**. West "well over 2×" China. China trending down, West up. | Thunder Said Energy (2025) | A |
| CATL China projects | ≈ RMB 220–233 M/GWh (≈ USD 31–32/kWh) | search excerpt (Chongqing 25 GWh / RMB 5.5 bn; Luoyang 120 GWh / RMB 28 bn) | B |
| EVE China storage / power cell bases, announced 2026 | ≈ RMB 100 M/GWh (≈ USD 14/kWh): Qidong 50 GWh / ≈ RMB 5 bn and Shanghang (JV with Longking) 60 GWh / ≈ RMB 6 bn, announced 7 Apr 2026; Huizhou and Jingmen 60 GWh / ≈ RMB 6 bn each, earlier | cls.cn, https://www.cls.cn/detail/2337084 (fetched 2026-11-24) | B |
| → per t Li/yr (at 100 t Li/GWh) | China ≈ USD 310 k; average ≈ 800 k; West ≈ 700 k–1 M | derived | C |
| Conversion cost (excl. materials), NMC pouch | China ≈ USD 13/kWh, US ≈ 17, Germany ≈ 22. That is ≈ 20 % of cost for NMC and ≈ 30 % for LFP. | BCG, 30-Jan-2025 | A |
| → per t Li | China ≈ USD 130 k, US ≈ 170 k, DE ≈ 220 k | derived (÷ 0.0001 t Li/kWh) | C |
| Average cell price 2025 | **USD 74/kWh** ("Cell prices, meanwhile, fell by 5% to US$74/kWh", Energy-Storage.News on the BNEF survey, https://www.energy-storage.news/li-ion-battery-pack-prices-fell-8-since-last-year-despite-metals-prices-rising-bloombergnef-says/). Pack 108 (China pack 84; LFP pack 81; NMC pack 128). Lowest LFP storage cell 36. An earlier version gave USD 79 from a search digest; the BNEF release itself has no cell price, and 79 is most likely the BEV cell (0.8 × BEV pack 99). | BNEF survey, Dec-2025 | B (trade press on the BNEF survey; corrected) |
| Regional pack price gap | China −30 % vs North America, −35 % vs Europe | IEA GEVO 2026 | A |
| Lithium share of cell cost | 10–13 % | Fastmarkets, 5-Nov-2024 | B |
| Lead time, Europe | 18 months build + 15 months to full output. PowerCo Salzgitter: groundbreaking Jul-2022 → first cells 17-Dec-2025 (≈ 41 months) | industry excerpt; VW press release | B / A |
| Lead time, China | ≈ 7–12 months groundbreaking → production (Tesla Shanghai examples) | search excerpt | B |
| Labour | ≈ 70 FTE per GWh-yr | Thunder Said Energy | A |

---

## 4 Non-battery demand

| Source | Battery share | Non-battery | Ref. yr | Conf. |
|---|---|---|---|---|
| **USGS MCS 2026** (5-Feb-2026) | 88 % | ceramics and glass 4 %, greases 2 %, air treatment 1 %, casting mould flux 1 %, medical 1 %, other 3 % (12 % total). Consumption 263 kt Li (+20 %). | 2025 | A |
| IEA GCMO 2026 | EV 170 kt + storage 30 kt of > 275 kt | "other" ≈ 75 kt (27 %), which includes portable/other batteries | 2025 | A |
| IEA GCMO 2025 | cleantech 128 kt of 205 kt | other uses 77 kt (38 %) | 2024 | A |

**Reconciliation.** IEA's "other" includes consumer-electronics batteries (≈ 5 % of GWh ≈ 8–10 kt
Li). Even without them, IEA's non-battery ≈ 65 kt (24 %) is about twice USGS's ≈ 32 kt (12 %).
**Recommend the USGS 12 %** (≈ 32 kt Li/yr ≈ 600 t Li/week), because it is an explicit end-use
split. Note also that "lithium minerals were used directly as mineral concentrates in ceramics and
glass" (USGS). About a third of the non-battery sink (≈ 4 %) therefore takes **ORE**, not REFINED.
Today the model has no non-battery sink. Without one, about 12 % of real chemical output has
nowhere to go. See §8.

---

## 5 Policy facts in force or scheduled at start-2026

| Measure | What exactly | Dates | Source | Conf. |
|---|---|---|---|---|
| China technology export catalogue | **Restricted** (licence required, not banned): preparation technology for LFP and LMFP cathodes and phosphate precursors. Extraction of Li carbonate/hydroxide from spodumene; extraction from brine; purification of Li-bearing liquids; metallic Li preparation. | In force since 15-Jul-2025 (**not** suspended) | Geopolitechs 15-Jul-2025; Trivium | A / B |
| China dual-use export controls, MOFCOM/GAC Ann. No. 58 | Li-ion cells/packs ≥ 300 Wh/kg. Cathodes: LFP ≥ 156 mAh/g and ≥ 2.5 g/cm³, NCM/NCA hydroxide precursors, Li-rich Mn. Artificial/blended graphite anode. Equipment (winding, lamination, filling, formation cabinets; kilns, spray dryers) and technology. | Announced 9-Oct-2025, effective 8-Nov-2025, **suspended 7-Nov-2025 until 10-Nov-2026** (Decision No. 70) | ESS News 13-Oct-2025; Fastmarkets 14-Oct-2025; CIRS 12-Nov-2025 | A |
| IEA summary of the above | "In October 2025, China also announced export controls on ... cathode materials, cathode precursors and graphite anode materials, as well as on battery manufacturing equipment and technologies." | — | IEA GCMO 2026 | A |
| US OBBBA (P.L. 119-21, 4-Jul-2025) | 30D clean-vehicle credit ends for vehicles acquired after **30-Sep-2025**. 45X manufacturing credit continues, but no credit for a *specified foreign entity*, nor for components made with *material assistance from a prohibited foreign entity*, for tax years beginning after 4-Jul-2025 (so 2026 for calendar-year filers). | as stated | Kirkland; IRS guidance; C2ES | B |
| US Section 301 on China | Li-ion **EV** batteries 7.5 → 25 % from 27-Sep-2024. **Non-EV** Li-ion batteries 7.5 → 25 % from **1-Jan-2026**. Plus 3.4 % MFN. No exclusion process. Further IEEPA/reciprocal layers exist; one importer blog cites a 40.9 % stack for 2026. | as stated | USTR determination 12-Sep-2024 (via White & Case / Holland & Knight excerpts) | B |
| EU Battery Regulation 2023/1542 | Due-diligence obligations postponed from 18-Aug-2025 to **18-Aug-2027** (Reg. 2025/1561, OJ 30-Jul-2025). EV carbon-footprint declaration: the delegated act is still not adopted, so the date is 12 months after it enters into force. | as stated | Consilium 18-Jul-2025; Linklaters | B |
| EU customs duty on Li-ion cells (HS 8507.60) | Sources disagree: 1.8 % (dutiable.io) vs 2.7 % `UNVERIFIED (recall)`. No anti-dumping or countervailing duty on cells. The Oct-2024 countervailing duties hit Chinese BEVs, not cells `UNVERIFIED (recall)`. | — | — | — |
| Other supply-side facts | Zimbabwe suspended lithium-concentrate exports in Feb-2026 (possible ban in 2027). China: Jiangxi lepidolite permitting tightened. Early-2026 prices ≈ USD 20,000/t LCE (≈ 2× early 2025). | 2026 | IEA GCMO 2026 | A |

---

## 6 Conversion to model units — **PROPOSAL**

This section is a **proposal**. Nothing in `src/` has been changed. All values are in **t Li
content** and **real USD**, following the model's rule. The current `lithium.ts` header
says its units are "tonnes LCE-ish, abstract dollars", and its demand is ≈ 560 t/week, roughly
1/6–1/7 of the real ≈ 3,500–4,000 t Li/week. **Adopting these values requires rescaling every
node** (mines, regions `fleetTarget`, `initPrice`, route capacities). That is a separate
decision (§8).

### 6a Real 2025 flows per node (t Li/week)

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).*

| Node | Output 2025 | Nameplate (start-2026) | Notes |
|---|---|---|---|
| sichuan + jiangxi (+ Qinghai brine) | ≈ 3,960 | ≈ 4,550 at 87 % utilisation (true capacity unknown; IEA chart suggests higher) | Split C: sichuan 45 %, jiangxi 55 %. Jiangxi = Yichun lepidolite + Ganfeng Xinyu. Qinghai/Tibet brine (≈ 15–20 % of CN) has no node. |
| antofagasta (Chile) | ≈ 1,080 | ≈ 1,100–1,200 (SQM + Albemarle La Negra, capacities `UNVERIFIED (recall)`) | Argentina (≈ 385 t/wk) has no node. Proposal: fold it into antofagasta, or add a node. |
| kwinana (Australia) | ≈ 40–75 | ≈ 236 operating (Kwinana T1 76 + Covalent 160). Kemerton ≈ 160 idle. | Real utilisation ≈ 35–45 % |
| leverkusen (EU) | ≈ 0 | ≈ 63 (AMG) | ramping through 2026 |
| (none) KR / US / ID | small | POSCO ≈ 137 (partly idle), Tesla ≈ 64 | no node |
| cn-cells | ≈ 3,380 | ≈ 6,350 (3.3 TWh) | real utilisation ≈ 53 % |
| kr-cells | ≈ 175 (geography) / ≈ 350 (KR+JP ownership) | ≈ 300–480 | decide geography vs ownership |
| eu-cells | ≈ 210 | ≈ 500 | |
| us-cells | ≈ 230 | ≈ 500 | |
| non-battery sink (none today) | ≈ 600 (≈ 200 of it ORE) | — | USGS 12 % |

### 6b Proposed template values (`firms`, real units)

*Superseded by the world bible: real units, 0.10 kg Li/kWh, values in `src/worldbible/lithium.ts` and its `sources` map.*

Capacity is per firm, so node total = capacity × count. The totals are set so that start-2026
utilisation is ≈ 87 %, matching the model's warm-start convention. The real world is looser; see
note (i).

| class | node | capacity (t Li/tick/firm) | count | node total (t/tick) | unitCost ($/t Li, opex excl. input) | basis |
|---|---|---|---|---|---|---|
| refiner | sichuan | 45 | 45 | 2,025 | 18,500 | S&P RMB 25 k/t LCE (B/C) |
| refiner | jiangxi | 50 | 50 | 2,500 | 20,000 | lepidolite dearer (C) |
| refiner | antofagasta | 400 | 3 | 1,200 | 20,000 | no source; ≈ China (C) |
| refiner | kwinana | 80 | 3 | 240 | 75,000 | IGO FY25/Jun-Q (A/C) |
| refiner | leverkusen | 30 | 2 | 60 | 90,000 | ≈ Kwinana + EU energy (C) |
| cellmaker | cn-cells | 130 | 30 | 3,900 | 500,000 (option B) / 130,000 (option A) | BNEF, IEA, BCG (C) |
| cellmaker | kr-cells | 25 | 9 | 225 | 630,000 / 150,000 | C |
| cellmaker | eu-cells | 20 | 12 | 240 | 790,000 / 220,000 | C |
| cellmaker | us-cells | 22 | 12 | 264 | 740,000 / 170,000 | C |

Notes:
- (i) Real cell utilisation is ≈ 50 %. Real refiner utilisation is ≈ 35–45 % in Australia and the
  EU. Two ways to model this: nameplate totals (cn-cells ≈ 6,350 t/tick), or dormant idle capacity.
  The choice is open.
- (ii) `unitCost` for cellmakers is a choice between two options.
  - **Option A** = conversion cost only (BCG USD 13–22/kWh). This treats PRODUCT as "lithium plus
    processing", so PRODUCT ≈ USD 200 k/t Li.
  - **Option B** = all non-lithium cost of a cell. This is the 2025 cell price (CN ≈ USD 61/kWh,
    US ≈ 88, EU ≈ 94, from BNEF USD 79 average scaled by the IEA pack gap) minus lithium (≈ USD
    6/kWh), times 0.9 for margin. Then PRODUCT ≈ USD 790 k/t Li and lithium is ≈ 10 % of product
    cost, as in reality (Fastmarkets 10–13 %).
  - **Recommend B.** Only B keeps the real, weak pass-through from lithium prices to cell demand.
- (iii) Refiner counts. China has "a crowd of converters", but I found **no fetched count**. Eight
  large groups (Ganfeng, Tianqi, Yahua, Yongxing, Sinomine, Shengxin, Zangge, Salt Lake) dominate.
  95 firms is a guess that keeps the Zipf tail. Chile has 2–3 real operators (SQM/Nova Andino,
  Albemarle). Australia has 3 (Tianqi/IGO, Covalent, Albemarle, the last idle). The EU has 2 (AMG,
  Keliber). Firm counts change engine dynamics, so today's may be kept.
- (iv) Cell counts can stay as they are. Plants are a proxy for firms: EU ≈ 10–12 operating plants
  (LGES Wrocław, SDI Göd, SK Komárom/Iváncsa, CATL Erfurt, ACC, AESC, Verkor, PowerCo Salzgitter,
  Lyten ex-Northvolt; list `UNVERIFIED (recall)`). US: Rhodium tracks 123 battery manufacturing
  projects including modules.

### 6c Yields and capex (proposal)

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).*

| Parameter | Current | **Proposed** | Range | Basis |
|---|---|---|---|---|
| `yields.refine` | 0.75 | **0.85** | 0.75–0.92 | IISD/OECD 80–85 % (hydroxide), 75–80 % (brine carbonate); 7–8 t SC6/t → 0.74–0.96 |
| `yields.make` | 0.95 | **0.90** | 0.85–0.95 | Fraunhofer ≈ 10 % mature scrap (EU); macro 0.88 |
| `capex.refiner.leadTime` | 156 | **130** (≈ 2.5 y) | 52–260 | China ≈ 1–1.5 y (recall); ex-China 2.5–4 y + ramp |
| `capex.refiner.costPerCap` ($ per t Li/tick) | 140,000 | **1,000,000** (China-weighted) | 0.7 M (China 2016–18) – 8.5 M (ex-China) | Ganfeng USD 13.6 k per t Li/yr × 52 × ~1.4 inflation; Piedmont 163 k × 52 = 8.5 M |
| `capex.cellmaker.leadTime` | 130 | **78** (≈ 1.5 y) | 40–180 | CN 7–12 months; EU 33–41 months; > 80 % of new capacity is Chinese |
| `capex.cellmaker.costPerCap` ($ per t Li/tick) | 120,000 | **16,000,000** (China) / 41,600,000 (world average) | 16–52 M | USD 31–80/kWh-yr ÷ 0.0001 t Li/kWh × 52 |

The key structural fact is that per tonne of lithium, cell capacity costs **≈ 15–40× more** than
conversion capacity. The model today has them about equal. The model also has one capex per class,
but the real West/China capex gap is ≈ 2× for cells and ≈ 10× for refining. A regional capex
multiplier would need an engine change (§8).

### 6d Price anchors (not in this note's scope)

*Superseded by the world bible: real units, 0.10 kg Li/kWh; current values in `src/worldbible/lithium.ts` (`sources` map).*

| Commodity | 2025 real | $/t Li | Source |
|---|---|---|---|
| ORE (SC6) | USD 800 → 970/t FOB Australia (Jan → Nov) | ≈ 28,700–34,800 | USGS MCS 2026 |
| REFINED | carbonate ≈ USD 9,300–10,300/t CIF China; US contract average USD 9,000 | ≈ 48,000–55,000 | USGS MCS 2026 |
| PRODUCT (cell) | USD 74/kWh | ≈ 740,000 | BNEF survey via Energy-Storage.News (§3; the USD 79 printed here before came from a search digest, see §3) |

Real ratios are ORE 1 : REFINED 1.7 : PRODUCT 21–26 (PRODUCT 740 000 over ORE 28 700–34 800). The model had 1 : 3 : 8.7.

---

## 7 Sources (all fetched 2026-09-22 unless marked "excerpt")

1. USGS, *Mineral Commodity Summaries 2026 — Lithium*, 5-Feb-2026. https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf (PDF read in full)
2. IEA, *Global Critical Minerals Outlook 2026* (PDF, lithium chapter pp. 139–146; export-control table p. 39), 2026. https://iea.blob.core.windows.net/assets/19c60aa0-ee07-4a20-a138-33c967ac5008/GlobalCriticalMineralsOutlook2026.pdf
3. IEA, *Global Critical Minerals Outlook 2025* (PDF, pp. 113–124, 194), May-2025. https://iea.blob.core.windows.net/assets/a33abe2e-f799-4787-b09b-2484a6f5a8e4/GlobalCriticalMineralsOutlook2025.pdf
4. IEA, *Global EV Outlook 2026 — Electric vehicle batteries*. https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries ; *Manufacturing and trade*. https://www.iea.org/reports/global-ev-outlook-2026/manufacturing-and-trade
5. IEA commentary, "Global battery markets are growing strongly…", 13-Feb-2026. https://www.iea.org/commentaries/global-battery-markets-are-growing-strongly-and-so-are-the-supply-risks
6. IEA commentary, "The battery industry has entered a new phase", 5-Mar-2025. https://www.iea.org/commentaries/the-battery-industry-has-entered-a-new-phase
7. Benchmark, "Global lithium ion battery demand rose 29% in 2025", 15-Jan-2026. https://source.benchmarkminerals.com/article/global-lithium-ion-battery-demand-rose-29-in-2025
8. CnEVPost (CABIA data), "China EV battery installations rise 40.4% to 769.7 GWh in 2025", 16-Jan-2026. https://cnevpost.com/2026/01/16/china-ev-battery-installations-in-2025/
9. CnEVPost (SNE Research), "Global EV battery market share in 2025", 4-Feb-2026. https://cnevpost.com/2026/02/04/global-ev-battery-market-share-2025/
10. C. Chico, "Only 22% of China's 310 GWh…" (CABIA, CATL capacity 772 / production 748), 6-Apr-2026. https://christopherchico.substack.com/p/only-22-of-chinas-310-gwh-lithium
11. ESS News, "CATL sold 661 GWh…", 9-Mar-2026. https://www.ess-news.com/2026/03/09/catl-sold-661-gwh-of-lithium-ion-batteries-in-2025-reports-profit-growth/
12. CRU, "China's overcapacity…", 6-Aug-2025. https://www.crugroup.com/en/communities/thought-leadership/2025/chinas-overcapacity-will-its-battery-industry-consolidate/
13. SMM, "Lithium Carbonate Market 2025 Review & 2026 Outlook", 29-Dec-2025. https://news.metal.com/newscontent/103695828-smm-analysis-lithium-carbonate-market-2025-review-2026-outlook-from-surplus-to-demand-driven-deficit-market-to-stabilize-via-price-supply-rebalancing
14. Tianxia Gongchang, "Tides of White Oil: 2026 deep-dive… China's lithium carbonate industry", 30-Jun-2026. https://faxiangongchang.com/en/reports/china-lithium-salt-2026
15. SQM, 4Q2025 earnings release (6-K), 27-Feb-2026. https://www.sec.gov/Archives/edgar/data/909037/000090903726000012/a6-k_4q2025earningsrelease.htm
16. IGO, June-2025 Quarterly Activities Report, 29-Jul-2025. https://www.igo.com.au/site/pdf/7aa9280a-4c3d-4d6a-a323-f59d9ef2425a/June-2025-Quarterly-Activities-Report.pdf
17. Albemarle, "Albemarle Announces Plans to Idle its Kemerton Lithium Hydroxide Processing Plant", 11-Feb-2026 (excerpt). https://investors.albemarle.com/news-and-events/news/news-details/2026/Albemarle-Announces-Plans-to-Idle-its-Kemerton-Lithium-Hydroxide-Processing-Plant/default.aspx
18. Fastmarkets, "Ex-China lithium hydroxide production ramp-ups face delays", 26-Feb-2026. https://www.fastmarkets.com/insights/ex-china-lithium-hydroxide-production-face-delays/
19. Covalent Lithium, "first product at Kwinana" (excerpt), 2025. https://www.covalentlithium.com/news/covalent-lithium-achieves-first-product-at-kwinana-lithium-hydroxide-refinery
20. POSCO newsroom / KED Global, Gwangyang 43 kt LiOH (excerpt). https://www.kedglobal.com/batteries/newsView/ked202411290011
21. AMG, FY2025 results / Bitterfeld (excerpt), 25-Feb-2026. https://amg-nv.com/investors/press-release/amg-reports-a-solid-set-of-full-year-2025-results/
22. Electrek, "Tesla … confirms production start" (lithium refinery), 15-Jan-2026 (excerpt). https://electrek.co/2026/01/15/tesla-rare-look-lithium-refinery-confirms-production-start/
23. BNEF, "Tianqi's Australian lithium plant costs double", 17-Dec-2020. https://about.bnef.com/insights/commodities/tianqis-australian-lithium-plant-costs-double/
24. IISD/OECD, *Determining the Price of Minerals: A transfer pricing framework for Lithium* (consultation draft), Nov-2023. https://www.oecd.org/content/dam/oecd/en/about/programmes/beps-in-mining/public-consultation-document-determining-the-price-of-minerals-a-transfer-pricing-framework-for-lithium.pdf
25. S&P Global Commodity Insights, trade review 16-Apr-2025 (403; excerpt only). https://www.spglobal.com/energy/en/news-research/latest-news/metals/041625-trade-review-asian-lithium-prices-may-drop-in-q2-2025-due-to-oversupply-concerns
26. Fraunhofer FFB, "The ramp-up of a gigafactory…", 17-Oct-2024. https://www.ffb.fraunhofer.de/en/press/news/the-ramp-up-of-a-gigafactory-in-battery-cell-production.html
27. Thunder Said Energy, "Battery gigafactory capex costs?", 2025. https://thundersaidenergy.com/downloads/battery-gigafactory-capex-costs/
28. BCG, "The Battery Cell Factory of the Future", 30-Jan-2025. https://www.bcg.com/publications/2025/battery-cell-factory-future
29. BNEF, "Lithium-ion battery pack prices fall to $108/kWh…", Dec-2025 (excerpt). https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour-despite-rising-metal-prices-bloombergnef/
30. Fastmarkets, "EV economics: how lithium-ion cell costs impact EV prices", 5-Nov-2024. https://www.fastmarkets.com/insights/electric-vehicle-economics-how-lithium-ion-battery-costs-impact-ev-prices/
31. Rhodium Group, Clean Investment Monitor (US Q1-2025, excerpt). https://rhg.com/research/clean-investment-monitor-us-clean-energy-supply-chains/
32. Volkswagen Group, "PowerCo commissions Salzgitter gigafactory", 17-Dec-2025. https://www.volkswagen-group.com/en/press-releases/start-of-european-battery-cell-production-powerco-commissions-salzgitter-gigafactory-20045
33. Geopolitechs, "MOFCOM tightens export controls on … battery cathode material technologies", 15-Jul-2025. https://www.geopolitechs.org/p/mofcom-tightens-export-controls-on
34. ESS News, "China imposes new export controls on lithium ion battery technology", 13-Oct-2025. https://www.ess-news.com/2025/10/13/china-imposes-new-export-controls-on-lithium-ion-battery-technology/
35. Fastmarkets, LME Week 2025 export controls, 14-Oct-2025. https://www.fastmarkets.com/insights/lithium-market-braces-for-new-chinese-export-controls-shifting-supply-picture-lme-week-2025/
36. CIRS, "China temporarily suspends export controls…", 12-Nov-2025. https://www.cirs-group.com/en/chemicals/china-temporarily-suspends-export-controls-on-key-raw-materials-including-rare-earths-lithium-batteries-and-diamond
37. Kirkland & Ellis, OBBBA alert, Aug-2025; IRS PFE guidance (excerpts). https://www.kirkland.com/publications/kirkland-alert/2025/08/one-big-beautiful-bill-act-brings-big-changes-to-green-energy-tax-credits
38. White & Case / Holland & Knight on USTR Section 301 final action, Sep-2024 (excerpts). https://www.whitecase.com/insight-alert/united-states-finalizes-section-301-tariff-increases-imports-china
39. Council of the EU, "stop-the-clock on due diligence rules for batteries", 18-Jul-2025 (excerpt). https://www.consilium.europa.eu/en/press/press-releases/2025/07/18/simplification-council-adopts-law-to-stop-the-clock-on-due-diligence-rules-for-batteries/
40. Mining.com, "IGO sees no path forward for WA lithium refinery" (excerpt). https://www.mining.com/igo-sees-no-path-forward-for-wa-lithium-refinery/

---

## 8 Open questions, gaps and out of scope

**Gaps (no fetched source found):**
1. **The EU / US / KR+JP split of ex-China cell production** (≈ 320–350 GWh in total). The split in
   §1b is my estimate. A Benchmark or SNE production-by-geography figure would fix it.
2. **Chinese conversion capacity** (nameplate) and the **number of Chinese converters**. The
   IEA 2026 chart (p. 142) shows China capacity and utilisation, but the values cannot be read from
   the text layer.
3. Chinese converter capex after 2020. The only fetched China figure is from 2016–18 (Ganfeng via
   BNEF).
4. Refining lead time in China. Mature Chinese cell scrap rate.
5. ~~Chilean conversion opex (brine → carbonate), separated from brine extraction.~~ **Resolved:**
   Albemarle's Salar de Atacama TRS (Table 19-5) gives processing US$3,490/t Li2CO3 =
   18,580 $/t Li, separate from the salar (2,293), shipping and G&A (959) and the Corfo royalty
   (1,807, outside C1). The source had already been fetched for R-A.
6. The EU MFN duty on Li-ion cells (1.8 % vs 2.7 %).
7. Sichuan / Jiangxi / Qinghai split of Chinese output.

**Decisions out of scope here:**
- **Model scale and units.** The model's rule says t Li content. `lithium.ts` says "LCE-ish, abstract $"
  and is ≈ 1/6 of real volume. Adopting §6 means rescaling mines, regions, routes and `initPrice`
  together, which touches other research tasks' nodes.
- **Missing nodes.** No Chinese mine node exists, yet China mined 62 kt Li in 2025 (USGS), fed
  mostly into its own converters. There is no Argentina, Qinghai-brine, Korea, US or Indonesia
  refiner.
- **Non-battery sink.** Real chemicals have a 12 % non-battery outlet (≈ 600 t Li/week), partly at
  the ORE level (ceramics/glass use concentrate). The model has none.
- **Regional capex/lead-time multipliers.** The real West/China gap is ≈ 2× for cells and ≈ 10× for
  refining capex. The engine supports only one value per class. This would be an engine change.
- **Cell manufacturing scrap → recycler.** In reality, production scrap is the main recycling
  feedstock this decade. In the model, `1 − yields.make` is a loss. A scrap stream to recyclers
  would be an engine change.
- **Geography vs ownership for `kr-cells`.** Korean and Japanese firms make most of their cells in
  the US, EU and China.
- **Hydroxide vs carbonate.** The model has one REFINED commodity. The real market split in 2025–26
  (hydroxide plants idled, carbonate strong) cannot be represented.
- **Utilisation.** Real 2025 capacity is loose (cells ≈ 50 %, ex-China refining ≈ 35–45 %). The
  model's warm start assumes 85–90 %.
- **Policies to model.** China's technology-export restriction (in force). Ann. 58 (suspended to
  10-Nov-2026, a scheduled event inside the simulated horizon). US 25 % Section 301 on non-EV
  batteries from 1-Jan-2026. 45X PFE rules.
