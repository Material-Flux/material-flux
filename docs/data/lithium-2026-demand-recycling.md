# Lithium 2026 start state: demand, stock in use, end of life, recycling

Research task R-C. Reference year: 2025 actuals, unless a row says otherwise. Accessed 2026-09-22.
Everything in sections 1–7 is sourced or derived with the arithmetic shown. Section 8 is a
**proposal** for `src/worldbible/lithium.ts`.

## Conventions

- **Units.** Tonnes of lithium content (t Li), unless a row says otherwise. 1 t LCE = 0.1878 t Li;
  1 t LiOH·H2O = 0.1655 t Li. 1 model tick = 1 week; 52 ticks = 1 year. Weekly growth factor =
  (1 + g)^(1/52).
- **Confidence.** A = primary source read (the document or the official data API).
  B = secondary source read (press, trade media, or a company figure reported by a third party).
  C = derived or estimated here, with the arithmetic shown.
  `UNVERIFIED (recall)` = from memory, not fetched.
- **Regions.** `cn-market` = China. `eu-market` = IEA "Europe" aggregate (EU-27 + UK + EFTA and
  other European countries in IEA's definition). EU-27 figures are given alongside where they
  exist. `us-market` = USA. `row-market` = World − China − Europe − USA.
- **Two meanings of "demand" — data trap.** IEA's regional lithium demand is counted where
  battery materials are *produced*: "China accounted for about 90% of the increase in global
  lithium demand, followed by Korea … and Central Europe" (GCMO 2026 p.140). The model's
  regions are *consumption* markets, so demand in section 1 is re-allocated by where batteries
  are *deployed*.
- **Two lithium intensities — data trap.** Lithium *demand* per kWh deployed (supply-chain
  basis, ≈0.13–0.14 kg/kWh) is about 40 % higher than lithium *contained* per kWh in the
  installed product (≈0.09–0.11 kg/kWh). The gap is manufacturing scrap, process losses and
  inventory build-up (§2.1). Stock in use has to be counted with the in-product intensity.

### Lithium intensity per kWh, by chemistry (C: stoichiometry)

kg Li/kWh = (Li mass fraction of the cathode active material) ÷ (specific energy of the cathode
material). Specific energy = practical capacity × nominal voltage. The cathode specific
capacities and voltages are typical literature values (`UNVERIFIED (recall)` for the exact
mAh/g). The molar masses are exact.

| Chemistry | M (g/mol) | Li mass fraction | Practical capacity × voltage | Cathode material, kg/kWh | Li in the cathode, kg/kWh | Pack level (+~7 % usable-capacity buffer, +~3 % Li in electrolyte) |
|---|---|---|---|---|---|---|
| LFP (LiFePO4) | 157.76 | 4.40 % | 160 mAh/g × 3.2 V = 512 Wh/kg | 1.95 | 0.086 | **≈0.095** |
| NMC622 | 96.93 | 7.16 % | 175 mAh/g × 3.65 V = 639 Wh/kg | 1.57 | 0.112 | ≈0.123 |
| NMC811 | 97.28 | 7.13 % | 200 mAh/g × 3.65 V = 730 Wh/kg | 1.37 | 0.098 | ≈0.108 |
| NCA (Ni0.8Co0.15Al0.05) | 96.08 | 7.22 % | 200 mAh/g × 3.65 V = 730 Wh/kg | 1.37 | 0.099 | ≈0.109 |
| LCO (consumer electronics) | 97.87 | 7.09 % | 150 mAh/g × 3.8 V = 570 Wh/kg | 1.75 | 0.124 | ≈0.135 |

Cross-checks:

- IEA implies a supply-chain intensity. EV lithium demand 171 kt ÷ EV battery deployment
  1 182 GWh = **0.145 kg Li/kWh**. Storage lithium demand 32 kt ÷ 330 GWh = **0.097 kg Li/kWh**.
  (A inputs, C ratio; sources [1][2][3].) Storage is >90 % LFP [2], so the storage figure sits
  near the LFP in-product value. The EV figure also carries manufacturing scrap, losses and
  inventory.
- A secondary web source gives "approximately 160 grams of lithium per kWh" [22]. It traces to
  a LinkedIn review and reads as a gross supply-chain figure (B−).

**Values used below (in product):** LFP ≈0.09 kg/kWh, Ni-based ≈0.11 kg/kWh.
Regional stock mix: China ≈0.10; Europe and USA ≈0.11 (LFP only >10 % of EU EV demand, and low
in the US [2]); rest of world ≈0.10; stationary storage 0.09; portables (LCO-heavy) ≈0.12.

---

## 1 Demand 2025 by region and end use

### 1.1 Global totals (key total, cross-checked)

| Item | Value | Unit | Year | Source | Conf. |
|---|---|---|---|---|---|
| Total lithium demand | **275** | kt Li | 2025 | IEA GCMO 2026, Annex "Lithium demand" table (p.350) [1] | A |
| – Electric vehicles | 171 | kt Li | 2025 | [1] | A |
| – Battery storage | 32 | kt Li | 2025 | [1] | A |
| – Other uses (portables, industrial batteries, non-battery) | 72 | kt Li | 2025 | [1] | A |
| Growth 2024→2025 | +23 % | | 2025 | [1] p.140 ("reaching more than 275 kt … 23% year-on-year increase") | A |
| World consumption (cross-check) | **263** | kt Li | 2025e | USGS MCS 2026, Lithium [4] | A |
| World consumption (cross-check) | 220 | kt Li | 2024 | [4] | A |
| Battery share of end use | 88 % | | 2025e | [4]: batteries 88 %, ceramics/glass 4 %, greases 2 %, air treatment 1 %, casting flux 1 %, medical 1 %, other 3 % | A |
| IEA figure in the previous edition | 205 | kt Li | 2024 | IEA GCMO 2025 annex (EV 109, storage 19, other 77) [5] | A |
| Mined supply (raw materials) | 302 | kt Li | 2025 | [1] annex "Lithium supply" | A |
| Chemical output | 319 | kt Li | 2025 | [1] | A |
| Li-ion battery demand, all uses | 1.59 | TWh | 2025 | Benchmark (EVs 75 %, portables 5 %, BESS +51 % y/y) [6] | B |
| EV + storage battery deployment | >1.5 | TWh | 2025 | [1] p.70 | A |
| EV battery deployment | 1.2 (API: 1 182 GWh) | TWh | 2025 | IEA GEO 2026 [2]; IEA EV Data API [3] | A |
| Stationary storage deployment | 330 GWh (110 GW) | | 2025 | [1] p.70 | A |

**Disagreements.**

- 2025: IEA 275 kt vs USGS 263 kt, a 4.5 % gap.
- 2024: IEA's own series was revised upward. The 2025 edition said 205 kt. The 2026 edition
  implies ≈224 kt (275 ÷ 1.23), close to USGS's 220 kt.

- IEA "other uses" 72 kt vs portables. Portables are ≈ 5 % of 1.59 TWh ≈ 80 GWh × 0.12 kg/kWh
  (this report's LCO-heavy portables intensity, §Conventions) ≈ **9.6 kt Li**. IEA's 72 kt therefore
  holds ≈ 62 kt of non-battery use and inventories, about twice USGS's non-battery 12 % of 263 kt
  (≈ 32 kt). (An earlier version of §8.1 took portables = 72 − 33 = 39 kt; corrected.)

**Recommendation: use IEA 275 kt Li.** It is the latest, it carries the end-use split, and it
agrees with USGS within 5 %. Record USGS 263 kt as the low bound.

### 1.2 Regional split, consumption basis (C)

Method:

- EV demand (171 kt) is split by EV battery deployment per region, from the IEA EV Data API [3]:
  China 733 GWh, Europe 251, USA 113, RoW 85 (World 1 182 − the three).
- Storage demand (32 kt) is split by storage GWh:
  - China 189.5 GWh (CNESA [7]).
  - USA ≈57 GWh: storage was one-third of US battery deployment [1][2], so ½ × 113.
  - Europe ≈24 GWh: Benchmark says BESS was 8 % and EVs 85 % of European battery demand [6],
    so total ≈ 251 ÷ 0.85 = 295 GWh and BESS ≈ 0.08 × 295.
  - RoW = 330 − the rest ≈ 60 GWh.
- "Other uses" (72 kt) has no regional source. It is split by assumption: China 45 %, Europe
  15 %, USA 12 %, RoW 28 %.

| Region | EV, kt Li | Storage, kt Li | Other, kt Li (assumed) | **Total, kt Li** | Share | Total, t Li/week |
|---|---|---|---|---|---|---|
| China | 106.1 | 18.4 | 32.4 | **156.9** | 57 % | 3 017 |
| Europe | 36.3 | 2.3 | 10.8 | **49.4** | 18 % | 950 |
| USA | 16.4 | 5.5 | 8.6 | **30.5** | 11 % | 587 |
| Rest of world | 12.2 | 5.8 | 20.2 | **38.2** | 14 % | 735 |
| **World** | 171 | 32 | 72 | **275** | 100 % | 5 288 |

- EU-27 subset: EU EV battery deployment is "almost 15 %" of the world total (GEO 2026 [2]),
  ≈177 GWh, so ≈25 kt Li of EV demand.
- In-product equivalent (lithium that ends up in the installed batteries): ≈0.70 × the battery
  rows. See §2.1 for the ratio.

### 1.3 Vehicle sales 2025 (context; A, IEA API [3] and GEO 2026 [2])

| Region | Electric car sales | Sales share | BEV / PHEV |
|---|---|---|---|
| China | 13.0 M | 53 % | 8.2 M / 5.1 M |
| Europe | 4.2 M | 28 % | 2.9 M / 1.4 M |
| EU-27 | 2.9 M | just under 27 % | 1.9 M / 1.0 M |
| USA | 1.5 M | 10 % | 1.2 M / 0.33 M |
| World | 21 M (GEO: ">20 million") | 25 % | 14 M / 7.2 M |

Also in 2025 (world): electric trucks 440 k, electric buses 70 k, electric 2/3-wheelers 11 M.

---

## 2 Stock in use by region, end 2025 (arithmetic shown)

### 2.1 EV batteries in use

- **Input (A).** IEA EV Data API, parameter "Battery deployment" (GWh per year, 2015–2025, by
  mode: cars, vans, trucks, buses, 2/3-wheelers) for World, China, Europe and USA [3].
- **Survival (C, assumption).** Batteries deployed in year y count as deployed at mid-year. The
  share still in use at end-2025 follows a normal lifetime per mode: cars 15 ± 4 yr, vans
  12 ± 4, trucks 10 ± 3, buses 8 ± 2, 2/3-wheelers 5 ± 2. Pre-2015 deployment is ignored; it
  is ~15 GWh, mostly retired.
- **Script.** Not published; the result is reproducible from the API calls listed in [3].

| Region | Cumulative deployment 2015–25, GWh | In use end-2025, GWh | Of which cars | Implied kWh per car in stock | EoL during 2025, GWh |
|---|---|---|---|---|---|
| China | 2 558 | **2 447** | 2 017 | 2 017 GWh ÷ 44 M = 46 | 36.6 (buses 13.3, 2/3W 14.6) |
| Europe | 934 | **928** | 865 | 865 ÷ 17 M = 51 | 2.4 |
| USA | 509 | **505** | 493 | 493 ÷ 7.8 M = 63 | 1.4 |
| RoW (World − 3) | 342 | **334** | | | 3.1 |
| **World** | 4 343 | **4 215** | 3 662 | 3 662 ÷ 75 M = 49 | 43.5 |

The kWh per car values sit inside IEA's new-car averages (China BEV <60 kWh, EU ≈70 kWh, US
BEV 90 kWh [2]) once PHEVs and older, smaller packs are included. That is a plausibility check.

**EV fleet, key total cross-checked:**

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| World electric car stock | 75 M (BEV 51 M, PHEV 25 M), 5 % of the car stock | end-2025 | IEA API [3]; GEO 2026 ("about 5%") [2] | A |
| China electric car stock | 44 M (BEV 29 M, PHEV 15 M), 14 % of cars | end-2025 | IEA API [3] | A |
| China NEV stock (all vehicle types) | 43.97 M, 12.01 % of 366 M vehicles; pure EV 30.22 M | end-2025 | Ministry of Public Security via SMM [8] | B |
| Europe electric car stock | 17 M (BEV 11 M, PHEV 6.1 M), 5 % | end-2025 | IEA API [3] | A |
| EU-27 electric car stock | 12.0 M (BEV 7.3 M, PHEV 4.7 M) | end-2025 | IEA API [3] | A |
| EU-27 cross-check | 256 M cars; plug-in share 3.7 % → 9.5 M end-2024; + 2.9 M sold in 2025 ≈ 12.4 M | 2024 + 2025 | ACEA via electrive [9] | B/C |
| USA electric car stock | 7.8 M (BEV 5.9 M, PHEV 1.9 M), 3 % | end-2025 | IEA API [3] | A |
| Other stocks, world | 2/3W 89 M; buses 0.82 M; trucks 1.1 M; vans 1.5 M | end-2025 | IEA API [3] | A |

China: IEA 44 M cars against MPS 43.97 M NEVs of all types. EU-27: IEA 12.0 M against the ACEA-
based 12.4 M. Both agree within about 3 %. **Recommend the IEA values.**

**Ratio of in-product lithium to demand (C).** Battery lithium demand in 2025 was 171 + 32 =
203 kt for 1 512 GWh deployed. At in-product intensities (EV 0.10, storage 0.09),
1 182 × 0.10 + 330 × 0.09 = 148 kt was actually installed: **148 ÷ 203 ≈ 0.73**. The other
≈27 % is manufacturing scrap (Fraunhofer FFB: scrap rates of 15–30 % during ramp-up, ≈10 %
after five years [10]), process losses and inventory build-up.

### 2.2 Stationary storage in use (C)

Global cumulative storage is ≈750 GWh. It is rebuilt from IEA growth rates:

| Year | GWh added | Derivation |
|---|---|---|
| 2025 | 330 | [1] |
| 2024 | ≈194 | 2025 growth was "over 70%" [1] |
| 2023 | ≈105 | 2024 growth "around 85%" [5] |
| 2022 | ≈50 | 2023 "more than doubling" [5] |
| 2021–2020 | ≈40 | estimate |
| Pre-2020 | ≈30 | estimate |

Regional split:

- **China.** NEA reported 222 GWh at end-H1 2025, +29 % on end-2024, so end-2024 ≈ 172 GWh.
  Adding CNESA's 189.5 GWh for 2025 gives ≈**362 GWh** [7][11].
- **Others.** In 2024 IEA says China was half of global storage deployment, the US a quarter,
  and Europe >10 % [5]. Applying those shares: USA ≈185 GWh, Europe ≈90 GWh, RoW ≈110 GWh.
- **Cross-check.** GlobalData puts China + US at 74.6 % of installed BESS power capacity at
  end-2025 [12]. The split above gives (362 + 185) ÷ 750 = 73 %.

Lithium content: 0.09 kg/kWh (LFP is >90 % of storage [2]).

### 2.3 Portable electronics and other (C, low confidence)

- Portable batteries ≈5 % of 1.59 TWh ≈ 80 GWh/yr [6]. With a 3–5 year service life, the stock
  is ≈300 GWh (range 250–400).
- Lithium: 300 GWh × 0.12 kg/kWh ≈ 36 kt.
- Regional split by assumption: China 35 %, Europe 15 %, USA 15 %, RoW 35 %.
- Non-battery uses (≈12 % of demand [4]: glass, greases, pharma) are dissipative. They are not
  a recyclable stock.

### 2.4 Lithium in use, end 2025 (C)

| Region | EV GWh × kg/kWh = EV, kt Li | Storage, kt Li | Portables, kt Li | **Total in use, kt Li** | Electric share of the car stock (IEA) |
|---|---|---|---|---|---|
| China | 2 447 × 0.10 = 244.7 | 362 × 0.09 = 32.6 | 12.6 | **≈290** | 14 % |
| Europe | 928 × 0.11 = 102.1 | 90 × 0.09 = 8.1 | 5.4 | **≈116** | 5 % |
| USA | 505 × 0.11 = 55.6 | 185 × 0.09 = 16.7 | 5.4 | **≈78** | 3 % |
| RoW | 334 × 0.10 = 33.4 | 110 × 0.09 = 9.9 | 12.6 | **≈56** | ≈1.1 % (see §3.2) |
| **World** | 435.8 | 67.3 | 36 | **≈539** | 5 % |

**Uncertainty ±25 %.** The dominant terms are the kg/kWh intensity and the storage history.
Consistency check: cumulative battery lithium demand 2021–2025 (IEA series, EV + storage) is
roughly 600–650 kt. Multiplied by the 0.73 in-product ratio that gives ≈450–470 kt, against
≈503 kt EV + storage from the bottom-up count. The order of magnitude agrees.

---

## 3 Scenarios to 2040 and saturation

### 3.1 Lithium demand scenarios (A, IEA GCMO 2026 annex [1])

| kt Li | 2025 | CPS 2030 | CPS 2040 | STEPS 2030 | STEPS 2040 | STEPS 2050 | HDS 2030 | HDS 2040 |
|---|---|---|---|---|---|---|---|---|
| EVs | 171 | 333 | 594 | 365 | 765 | 911 | 416 | 1 037 |
| Battery storage | 32 | 35 | 57 | 42 | 71 | 90 | 54 | 94 |
| Other uses | 72 | 70 | 96 | 70 | 96 | 120 | 70 | 96 |
| **Total** | **275** | **438** | **748** | **476** | **932** | **1 122** | **540** | **1 227** |

- STEPS 2040 is 3.4× 2025. STEPS 2025–2040 CAGR = (932/275)^(1/15) − 1 = **8.5 %/yr**.
- STEPS primary supply requirement ≈850 kt Li in 2040. Secondary (recycled) lithium ≈250 kt in
  2050, "around 25 times higher than today"; HDS ≈560 kt in 2050 [1] p.145.

### 3.2 Regional fleet scenarios, 2035 (A, IEA EV Data API, Projection-STEPS/CPS [3])

| Region | EV car stock 2025 | 2035 STEPS | 2035 CPS | EV share of the car stock, 2035 STEPS | Battery deployment 2035 STEPS (all modes) |
|---|---|---|---|---|---|
| China | 44 M | 260 M | 260 M | 59 % | 2 093 GWh/yr |
| Europe | 17 M | 110 M | 120 M | 34 % (CPS 36 %) | 1 294 GWh/yr |
| USA | 7.8 M | 27 M | 19 M | 10 % (CPS 7 %) | 322 GWh/yr |
| World | 75 M | 470 M | 450 M | 28 % (CPS 27 %) | 4 740 GWh/yr |

Implied total car fleets (C) = EV stock ÷ EV share. IEA rounds the shares, so the 2025 values
are ±10–20 %.

| Region | Car fleet 2025 | Car fleet 2035 (STEPS) | Implied growth |
|---|---|---|---|
| China | 44 ÷ 0.14 = **314 M** | 260 ÷ 0.59 = 441 M | **+3.5 %/yr** |
| Europe | 17 ÷ 0.05 = **340 M** | 110 ÷ 0.34 = 324 M | ≈0 %/yr; the rounding dominates |
| EU-27 (ACEA) | 256 M in 2024 | | +1.4 % in 2024 [9] (B) |
| USA | 7.8 ÷ 0.03 = **260 M** | 27 ÷ 0.10 = 270 M | +0.4 %/yr |
| World | 75 ÷ 0.05 = 1.5 bn | 470 ÷ 0.28 = 1.68 bn | +1.1 %/yr |
| RoW | 1 500 − 314 − 340 − 260 ≈ **586 M**; EV 75 − 44 − 17 − 7.8 = 6.2 M, share ≈1.1 % | ≈645 M | ≈+1.0 %/yr |

### 3.3 Saturation (lithium in use when the whole car fleet is electric), C

**Method A** (used for the proposal): fleetTarget = today's lithium in use ÷ today's EV share of
the car stock. This scales the whole bundle (EV + storage + portables) by the same factor.

| Region | Method A | Method B cross-check: car fleet × 60 kWh × 0.10 kg/kWh = 6 kg Li per car |
|---|---|---|
| China | 290 ÷ 0.14 = **2.07 Mt** | 1.88 Mt |
| Europe | 116 ÷ 0.05 = **2.31 Mt** | 2.04 Mt |
| USA | 78 ÷ 0.03 = **2.59 Mt** | 1.56 Mt; US packs are larger (90 kWh BEV) |
| RoW | 56 ÷ 0.0106 = **5.3 Mt** | 3.5 Mt |
| **World** | **12.3 Mt** | ≈9 Mt from cars, + trucks + multi-TWh storage ≈ 11–12 Mt |

The two methods agree to within about 30 %.

---

## 4 Lifetimes

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| BEV vehicle lifespan (Great Britain, 300 M MOT records) | 18.4 yr; up to 124 000 miles; failure hazard −12 % per successive model year | pub. 27 Jan 2025 | LSE press release on the Nature Energy paper [13] | B |
| Battery warranty | 70 % capacity after 8–10 years or 160 000 km | 2026 | IEA GEO 2026 [2] | A |
| Battery degradation (22 700 EVs, 21 models) | 2.3 %/yr (1.8 % in the 2024 study); ≈81.6 % capacity after 8 yr; DC-fast-charge-heavy users up to 3.0 %/yr | pub. 28 Apr 2026 | Geotab [14] | B |
| Lag from deployment to end of life | "roughly 15 years"; "most … will operate until the mid-2030s"; IEA converts recycling capacity using the energy density of cells sold 15 years earlier | 2026 | IEA GEO 2026 [2] p.223 and Annex | A |
| Utility-scale battery storage | 15-year economic life ("on the lower end of published values") | ATB 2024/2025 | NREL ATB [15] | A |
| Storage (upper bound) | "can last for over 20 years" | 2019 | Circular Energy Storage for GBA/WEF [16] | B |
| Consumer electronics and power tools | shortest lived: months (professional tools) to a few years; dominated EoL volumes to date | 2019 | [16] | B |
| Consumer electronics life | 3–5 yr | — | `UNVERIFIED (recall)` | — |
| Reuse (second life) | reuse meets only ~10 % of storage demand by 2050 (APS); 40 GWh by 2040 | 2024 | IEA Recycling of Critical Minerals [17] | A |

**Composite lifetime per region (C).** Weight the lifetimes by 2025 lithium flows. For China:
EV cars ≈85 kt at 15 yr, trucks and buses ≈14 kt at 10 yr, 2/3-wheelers ≈7 kt at 6 yr,
storage 18 kt at 15 yr, portables ≈17 kt at 4 yr:

(85·15 + 14·10 + 7·6 + 18·15 + 17·4) ÷ 141 ≈ **12.7 yr**.

- Europe and USA: ≈13 yr (car-heavy).
- RoW: ≈12 yr (more 2/3-wheelers and portables).
- Spread of the mixture: the per-product spreads (±4 yr for cars) plus the spread of the means
  (4 to 15 yr) give σ ≈ **5 yr**.

---

## 5 End of life and collection

### 5.1 End-of-life volumes 2025

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| China: retired power batteries | 450–480 kt (SPIR); 820 kt (industry association); 1.04 Mt (others) — "gap … exceeds a factor of two" | 2025 | Tianxia Gongchang research, citing MIIT, NDRC, CCTV and company disclosures [18] | B |
| China: formal "comprehensive utilisation" of waste power batteries | >400 kt, +32.9 % y/y | 2025 | [18], citing the competent authorities | B |
| China: actual recycling throughput | ≈654 kt | 2024 | [18] | B |
| China: retired batteries by 2030 | >1 Mt/yr | 2030 | State Council / gov.cn [19] | A |
| EV + storage EoL (survival model, low bound) | 43.5 GWh (China 36.6) ≈ **4.4 kt Li** | 2025 | §2.1 | C |
| China EoL converted from mass | 450–1 040 kt × ~0.15 kWh/kg ≈ 70–155 GWh ≈ **7–16 kt Li** | 2025 | [18] × assumed pack energy density | C |
| Portables EoL | ≈ sales ~4 years earlier ≈ 60 GWh ≈ 7 kt Li | 2025 | §2.3 | C |
| **World EoL lithium, all Li-ion** | **≈11–23 kt Li** (≈4–8 % of demand) | 2025 | the sum above | C |
| Production scrap | "Currently, recycling plays an important role … primarily by recovering material from manufacturing scrap" | 2026 | IEA GCMO 2026 [1] p.73 | A |
| Production scrap share of recyclable feedstock | two-thirds in 2030; end-of-life takes over from 2035 and is >90 % by 2050 | 2024 | IEA Recycling [17] | A |
| Manufacturing scrap rate | 15–30 % in the first years; ≈10 % after five years | 2024 | Fraunhofer FFB / RWTH [10] | B |
| Europe: available feedstock (EoL + production scrap) | ≈100 kt/yr (mass), up to 270 kt/yr by 2030 | Q2 2025 | Fraunhofer ISI [20] | B |

**For the model.** The model has no production scrap. Production scrap is most of
today's recycling feedstock: the IEA qualitative statement plus the 2/3 projection for 2030
suggest ≥50 % in 2025. Without it, modelled recyclers will be feedstock-starved in 2026–2030,
and real recyclers are too, just less so. See Out of scope.

### 5.2 Collection

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| EU portable batteries collected (all chemistries) | **49 %**: 117 kt collected of 231 kt put on the market | 2023 | Eurostat [21] | A |
| EU portable, by Member State | 17 countries ≥45 %; 7 below 40 % (EL, IT, MT, HU, PT, SI, ES) | 2023 | Eurostat via search, same article [21] | B |
| IEA modelling assumption, battery collection | "around 45% in the early 2020s", rising to 80 % by 2040 (NZE) | 2025 | IEA GCMO 2025 methodology [5] | A |
| EoL batteries that reach recyclers, global | "only about 50 per cent" (the rest are stored, hoarded, disposed of or reused) | 2019 | CES for GBA/WEF [16] | B |
| China: formal channel share | 20–50 % (Greenpeace compilation); ≈49 % implied by >400 kt formal ÷ 820 kt retired | 2025 | [18] | B/C |
| China: white-list enterprises | 156 (five batches, to Oct 2025), against >170 000 firms associated with battery recycling | 2025 | [18], citing MIIT | B |
| China: collection/dismantling cost | compliant >3 000 CNY/t of batteries; informal workshops ≤1 500 CNY/t | 2025 | [18] | B |
| Collection cost per t Li (C) | 3 000 CNY × 0.14 USD/CNY [17] = $420 per t battery; ÷ ≈1.3 % Li in the pack (LFP ≈0.13 kWh/kg × 0.095 kg/kWh) ≈ **$32 000 per t Li** (NMC ≈1.6 % Li → ≈$26 000) | 2025 | C | C |
| Brazil e-waste collection (RoW proxy) | 3 % (0 % in 2010) | 2022 | IEA Recycling [17] | A |
| Lead-acid benchmark (US) | 99 % recycling rate despite low residual value | 2024 | [17] | A |

---

## 6 Recycling: capacity, output, yields, costs, learning

### 6.1 Capacity 2025

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| Global pre-treatment capacity | almost **4 Mt** of spent batteries | 2025 | IEA GCMO 2026 [1] p.73 | A |
| Global material recovery capacity | over **2 Mt** of black mass refining capacity, "considerably exceeding available feedstock" | 2025 | [1] | A |
| China | >¾ of pre-treatment; almost 90 % of material recovery | 2025 | [1] | A |
| Europe | almost 10 % of pre-treatment; <2 % of material recovery | 2025 | [1] | A |
| Korea | 6 % of material recovery (largest outside China) | 2025 | [1] | A |
| USA | <5 % of pre-treatment; <1 % of material recovery | 2025 | [1] | A |
| Planned by 2030 | pre-treatment ≈×4, material recovery >×3; China 85 % of pre-treatment; Europe material recovery ×6, US ×13 | 2030 | [1] | A |
| Europe (Fraunhofer ISI) | spokes (pre-treatment) ≈270 kt/yr; hubs reported as exceeding spokes by ≈290 kt/yr; 2030: spokes 520, hubs 820 kt/yr; European firms ≈70 % of spoke capacity | Q2 2025 | [20] | B |
| USA (Argonne) | 35 500 t/yr of battery materials reclaimable in 2023, +76 000 t planned; 175 000 t processed at intermediate facilities | 2023 | US DOE FOTW No. 1350 citing Argonne [23] | A |
| China white-list capacity (cascade use + dismantling) | 4.233 Mt/yr; utilisation ≈15 % (654 kt ÷ 4 233 kt) | end-2024 | [18] | B |
| Hydrometallurgy share of global capacity | >90 %; pyro + hydro ≈5 % | 2023 | IEA Recycling [17] | A |
| Leading firms | top 20 by capacity are all Chinese; GEM, Brunp (CATL) and Hunan Hongjie hold ≈15 % of pre-treatment and ≈20 % of material recovery | 2023 | [17] | A |

- **Conflict.** Fraunhofer's Europe "hub" figure and IEA's "<2 % of material recovery" cannot
  both be the same metric. Fraunhofer probably counts announced or partly commissioned hubs, in
  tonnes of battery input. **Prefer IEA** for operating material recovery.
- **Lithium basis (C).** Material recovery capacity >2 Mt. On a cell-equivalent basis at
  190 Wh/kg (IEA's own conversion [2]): 2 Mt × 190 kWh/t = 380 GWh × 0.10 kg/kWh ≈ **38 kt Li/yr
  contained**. On a black-mass basis at ~3.5 % Li (`UNVERIFIED (recall)`) it is ≈70 kt Li/yr.
- **Utilisation.** Output ≈10 kt (§6.2) against 38–70 kt capacity is ≈15–25 %, consistent with
  China's reported ≈15 %.

### 6.2 Output of recycled lithium (key total, cross-checked)

| Item | Value | Year | Source | Conf. |
|---|---|---|---|---|
| Secondary supply and reuse, lithium | 2 kt Li | 2021 | IEA GCMO 2025 [5] | A |
| Secondary supply and reuse, lithium | **7 kt Li** | 2024 | IEA GCMO 2025 [5] | A |
| Growth of recycled volumes 2025 | ">40% year-on-year"; "only around 5% of total supply" | 2025 | IEA GCMO 2026 [1] p.141 | A |
| Implied 2025 output | 7 × 1.4 ≈ **10 kt Li** (≈52 kt LCE) | 2025 | C | C |
| Consistency (same source) | 2050 STEPS 250 kt = "around 25 times higher than today" → ≈10 kt | 2026 | [1] p.145 | A |
| Independent order-of-magnitude check | China formal throughput >400 kt of batteries × ≈1.3 % Li × ≈0.85 recovery ≈ 4.4 kt Li from EoL alone; production scrap comes on top | 2025 | [18] × C | C |
| Lithium recycling rate from available feedstock (manufacturing scrap + EoL) | 20 % (nickel >50 %, cobalt >40 %) | 2023 | IEA Recycling [17] | A |
| Lithium recycling rate, end-use basis | "below 5%" | 2025 | IEA GCMO 2026 [1] p.123 | A |
| China, projection | recycled lithium 80–120 kt LCE (15–23 kt Li) by 2030 | 2030 | Tianxia Gongchang [24] | B |

**Share of supply.** 10 kt ÷ 275 kt demand = 3.6 %. 10 ÷ 319 kt chemicals = 3.1 %. IEA's text
says "around 5%". **Recommend ≈10 kt Li (3.5–5 %).** No independent non-IEA figure for 2025 was
found: SMM reports only month-on-month changes for scrap-derived carbonate. See gaps.

### 6.3 Recovery yield

| Item | Value | Source | Conf. |
|---|---|---|---|
| Hydrometallurgy | up to 93 % recovery for Li, Ni, Co | Nature Reviews Clean Technology 2025, via search snippet [25] | B |
| Hydrometallurgy, best case | "up to 98% for elements including nickel and lithium" | Benchmark glossary [26] | B |
| GEM (China) | lithium recovery >96.5 %; Ni and Co >99.5 % | company information via [18] | B |
| Pyrometallurgy | Li goes to the slag; yield lower than hydro unless recovered from the flue dust | IEA Recycling [17] | A |
| EU legal minimum (§7) | 50 % Li by end-2027; 80 % by end-2031 | Reg. 2023/1542 [27] | A |

A mandated 50 % floor in 2027 signals that part of today's capacity recovers well below 80 %:
the pyro routes, plus pre-treatment losses.

**Proposal: an effective yield of 0.80–0.85 from collected lithium to battery-grade lithium.**

### 6.4 Costs

| Item | Value | Source | Conf. |
|---|---|---|---|
| Economics driver | NMC811 hydromet recycling in the US "just profitable" at Aug-2024 prices; **LFP loss-making** at low lithium prices, profitable at 2022–23 prices. Reference plants: 10 kt/yr (US) and 50 kt/yr (CN) of packs. | IEA Recycling [17] | A |
| Scale threshold (EverBatt) | hydromet profitable at ≳8 000 t/yr in the US and ≳3 000 t/yr in China; labour $50/h (US) vs $7.50/h (CN) | via search snippet on EverBatt/Argonne [28] | B |
| Hydromet margin range | $0.4–3.3 per kg | Nature Rev. Clean Tech. 2025 via snippet [25] | B |
| Black mass payables | >100 % in recent months (2026); US Ni/Co payables 65–70 % (Sept 2024) | [1] p.74; [17] | A |
| Collection/dismantling (China) | see §5.2: ≈$26–32 k per t Li contained | C | C |
| Recycling cost per t Li recovered | **no fetched number**; see gaps | — | — |

### 6.5 Capital cost and lead time (C from project data)

| Project | Capex | Capacity | Lithium basis (C) | Capex per t Li/yr | Conf. |
|---|---|---|---|---|---|
| Brunp (CATL), Yichang, LFP recycling | CNY 1 065.5 M ≈ $149 M | 300 kt/yr of waste LFP packs | 300 kt × ≈1.2 % Li ≈ 3.6 kt Li contained; ×0.85 ≈ 3.1 kt Li recovered | ≈**$41–48 k** | B [29] + C |
| GEM, Wuhan | CNY 1.71 bn ($239 M) | 100 kt/yr of batteries and scrap; phase 1 within a year, full build ≤3 years | NMC/LFP mix ≈1.5 % Li → 1.5 kt Li | ≈**$160 k**; capex also buys Ni and Co recovery | B [30] + C |
| Li-Cycle Rochester Hub (US) | $960 M, up from a $485 M estimate; construction paused 2023; Li-Cycle bankrupt May 2025; assets bought by Glencore Aug 2025 (≈$40 M) | 35 kt/yr black mass ≈ 90 kt/yr batteries → 7 500–8 500 t/yr Li2CO3 | 8 000 t × 0.1878 = 1.5 kt Li | ≈**$640 k**; shared with Ni and Co | B [31][32] + C |

**Summary.**

- China ≈$40–160 k per t Li/yr of capacity.
- The West ≈$300–650 k, and the Western data point is a failed, over-run project.
- Lead time: 1–3 years in China (GEM). The Rochester Hub started construction in 2022 and was
  still unfinished in 2025.

### 6.6 Learning

| Item | Value | Source | Conf. |
|---|---|---|---|
| Recycling-specific learning rate | **none found** in a published source | — | gap |
| Li-ion battery cost learning (proxy) | ≈17–20 %/doubling (search results list "20% over 1992–2016", "17%", "16 ± 3%") | web search summary; primary papers not read | `UNVERIFIED` |
| Cumulative recycled lithium to date (C) | IEA 2021: 2 kt; 2024: 7 kt; 2025 ≈10 kt; 2022–23 interpolated at ≈3 and 5; 2016–2020 ≈1–2 kt/yr. Cumulative 2016–2025 ≈ **35 kt Li** | [1][5] + C | C |

---

## 7 Policy facts in force at the start of 2026

**EU Battery Regulation (EU) 2023/1542.** Primary text read on EUR-Lex [27].

- **Collection of portable batteries:** 45 % by 31 Dec 2023, 63 % by 31 Dec 2027, 73 % by
  31 Dec 2030.
- **LMT (light means of transport) batteries:** 51 % by 31 Dec 2028, 61 % by 31 Dec 2031.
- **EV, industrial and SLI batteries:** no percentage target. Producers must take back all
  waste batteries of their category free of charge, and distributors must offer free take-back.
- **Recycling efficiency, lithium-based batteries:** 65 % by weight by 31 Dec 2025; 70 % by
  31 Dec 2030.
- **Recovery of materials:** Li **50 % by 31 Dec 2027** and **80 % by 31 Dec 2031**. Co, Cu, Pb
  and Ni: 90 %, then 95 %.
- **Minimum recycled content** (applies to industrial >2 kWh, EV and SLI batteries):
  - from **18 Aug 2031**: Li **6 %**, Co 16 %, Ni 6 %, Pb 85 %;
  - from **18 Aug 2036**: Li **12 %**, Co 26 %, Ni 15 %, Pb 85 %.
- **Black mass.** Classified as hazardous waste in March 2025, so export to non-OECD countries
  is banned [1] p.74.

**China**

- **Interim Measures on recycling NEV power batteries**, effective 1 Apr 2026: a national
  traceability platform and a digital ID for every battery [19].
- **Imports of high-grade black mass** allowed from 1 Aug 2025 after a ten-year ban; import
  tariffs reduced at the start of 2026 [1][2].
- White-list ("standard conditions") system: 156 firms [18].

**Other jurisdictions** (IEA Recycling [17], 2024)

- US: IRA tax incentives for recycling critical minerals; 25 states have e-waste laws; DOE
  $15 M for consumer battery collection. The federal EV tax credit ended late 2025 [2].
- India: Battery Waste Management Rules 2022, with collection and recovery targets.
- Colombia: EV Li-ion collection 0.5 % (2024) rising to 65 % (2044).
- Korea: EPR with rewards and penalties.

---

## 8 Conversion to model units — PROPOSAL

*Superseded by the world bible: real units, 0.10 kg Li/kWh, values in `src/worldbible/lithium.ts` and its `sources` map.* **Exception:** the hazard h in §8.1 (row "Implied weekly adoption hazard h", with the "Target 2025 sales" row it is built from) is **not** superseded: it remains the live source of `regions.*.innovation` in the bible, which scales it × 3,062 / 2,985.

> Everything in this section is a **proposal**. The sourced data is in sections 1–7.

### 8.0 Scale decision first (open question)

- The model's rule is t Li content. The current world bible is about **1/10 of real
  scale**: warm-start product demand ≈560 t/wk ≈ 29 kt/yr, against real lithium in product
  ≈148–155 kt/yr (≈2 850–2 985 t/wk; EV + storage only, or including portables at 9.6 kt).
- The values below are **real t Li**. Adopting them means rescaling mine, refiner and cellmaker
  capacities and route capacities by the same ~×5–10 (tasks R-A/R-B), otherwise nothing
  balances.
- If the current scale is kept, multiply every tonnage below by
  s = 560/2 985 ≈ **0.19** (560/2 850 ≈ 0.20 on the EV + storage basis) and leave the ratios as they are.
- Prices and costs are in abstract $. Conversions use the model's REFINED 1 800 $/t. That is
  close to $80 000 per t Li (LCE ≈$15 000/t ÷ 0.1878), so 1 model-$ ≈ $44. This is a
  proposal; R-B owns prices.

### 8.1 `regions`

Warm-start stock is lithium in product (§2.4). `fleetTarget` = in use ÷ EV car-stock share
(§3.3, method A).

| Field | cn-market | eu-market (Europe) | us-market | row-market | Basis |
|---|---|---|---|---|---|
| fleetTarget (t Li) | **2 070 000** | **2 310 000** | **2 590 000** | **5 270 000** | §3.3 |
| initPenetration | **0.14** | **0.05** | **0.03** | **0.011** | IEA car-stock shares [3] |
| → stock in use at t=0 (t Li) | 290 000 | 116 000 | 78 000 | 56 000 | §2.4 |
| economyGrowth (weekly) | **1.00066** (3.5 %/yr) | **1.00027** (1.4 %/yr, ACEA EU-27; the IEA-derived Europe figure ≈0) | **1.000077** (0.4 %/yr) | **1.00019** (1.0 %/yr) | §3.2 |
| Target 2025 sales, in product (t Li/wk) | ≈1 795 | ≈562 | ≈328 | ≈300 | 0.73 × (EV + storage + portables share) ÷ 52. Portables = 80 GWh × 0.12 kg/kWh = 9.6 kt (§1.1), split 35/15/15/35 %. CN: 0.73 × (124.5 + 3.36) = 93.3 kt; EU: 0.73 × (38.6 + 1.44) = 29.2; US: 0.73 × (21.9 + 1.44) = 17.0; RoW: 0.73 × (18.0 + 3.36) = 15.6. Total ≈155 kt/yr ≈ 2 985 t/wk. (Previously: portables 39 kt, total ≈177 kt/yr ≈ 3 400 t/wk.) |
| Implied weekly adoption hazard h = sales ÷ (target − in use) = innovation + imitation × penetration | 0.00101 | 0.000255 | 0.000130 | 0.0000574 | C; replacement demand in 2025 is small and ignored (previously: 0.00109 / 0.00028 / 0.00016 / 0.000085) |
| lifeMean (ticks) | **660** (12.7 yr) | **676** (13 yr) | **676** | **624** (12 yr) | §4 |
| lifeSd (ticks) | **260** (5 yr) | 260 | 260 | 260 | §4 |
| collectionRate (at scrapPrice = collectCost) | **0.50** | **0.50** | **0.45** | **0.20** | §5.2: CN 400/820 kt; EU portables 49 %; IEA ≈45 %; RoW e-waste proxy |
| maxCollection | 0.92 (keep) | 0.95 (keep) | 0.90 (keep) | 0.60 (keep) | lead-acid 99 % shows the ceiling is high; no sourced Li-ion ceiling |
| collectCost (model $/t Li) | **≈700** | ≈900 | ≈900 | ≈400 | China compliant cost ≈$32 k/t Li ÷ 44 = 727; EU and US scaled by labour (`UNVERIFIED`); RoW informal ≈½ of China |
| initScrap (t Li) | **≈600** | ≈120 | ≈70 | ≈70 | ≈6 weeks of collected EoL: CN EoL ≈10 kt/yr × 0.5 ÷ 52 × 6; EU ≈2 kt × 0.5; US ≈1.5 kt × 0.45; RoW ≈3 kt × 0.2 |

**Notes on the regions proposal**

- **Lifetimes.** The proposed lifeMean (≈12–13 yr) is well above the current 440–500 ticks
  (8.5–9.6 yr). Real EoL flows in 2025 are small: ≈11–23 kt Li against ≈540 kt in use. IEA
  stresses a ~15-year lag. Keeping 9 yr would overstate EoL scrap in 2026–2035 by roughly ×2–3.
- **Innovation/imitation split.** Only the hazard h is sourced. A Bass fit on the 2015–2025 IEA
  deployment series would split it. For example, keep imitation and solve innovation. For China
  with imitation 0.006: innovation = 0.00101 − 0.14 × 0.006 ≈ 0.00017. This is not done here;
  see Open questions.
- **Parameters out of scope.** refPrice and elasticity are left to R-B (prices).

### 8.2 Recycler `firms` (real t Li per week)

Material recovery capacity ≈38 kt Li/yr contained (§6.1, cell-equivalent basis) ≈ 730 t Li/wk
of input. Regional shares are from IEA [1]. Counts are a proposal: one firm ≈ one plant. China's
156 white-list firms include cascade-use and dismantling-only firms; ≈60 is a guess at the
material-recovery subset, `UNVERIFIED`.

| Template | Total capacity (t Li/wk) | count | capacity per firm (template) | Basis |
|---|---|---|---|---|
| cn-recycle | ≈650 (89 %) | **60** | ≈11 | IEA: ~90 % of material recovery |
| eu-recycle | ≈15 (2 %), up to ≈70 if pre-treatment-bound hubs count | **12** | ≈1.2–6 | IEA <2 % recovery / ≈10 % pre-treatment; Fraunhofer counts more |
| us-recycle | ≈7 (1 %), up to ≈35 | **8** | ≈0.9–4 | IEA <1 % / <5 %; Argonne 35 kt/yr of materials (2023) |
| (Korea ≈6 % ≈45 t/wk) | — | — | — | the model has no KR recycler; add one or fold it into CN (out of scope) |

At the start of 2026 the model should show **≈15–25 % utilisation** (output ≈10 kt ≈ 190 t/wk
against ≈730 t/wk). That is the real state: overcapacity plus feedstock starvation.

- **unitCost.** Evidence supports the ordering CN < EU ≈ US and "LFP recycling loss-making at
  ~$10 k/t LCE outside China". It does not support precise values. **Keep the current
  1300/1500/1650**, or lower CN to ≈1 100 to reflect profitable operation at 2025 prices in
  China [18][17]. This is a gap.

### 8.3 `yields.recycle`

**0.82** (range 0.75–0.90), up from 0.70:

- hydromet >90 % of capacity [17];
- plant claims of 93–96.5 % [18][25];
- pre-treatment losses and the pyro share pull it down;
- the EU legal floor is 0.50 (2027), then 0.80 (2031).

### 8.4 `capex.recycler`

- **costPerCap.** Real ≈$40–160 k per t Li/yr (China) and ≈$300–650 k (West). Per t/tick that
  is ×52: $2.1–8.3 M (CN), $16–34 M (West). In model-$ (÷44): ≈47 000–190 000 (CN) and
  360 000–770 000 (West).
- **Proposal: costPerCap ≈ 150 000** (a China-weighted global average, 89 % of capacity), up
  from 90 000. The refiner is at 140 000, so recycler ≳ refiner. Better still: a regional
  multiplier if the engine allows it (out of scope).
- **leadTime: keep 104 ticks.** The evidence is 1–3 years in China; Western projects run
  longer or fail.

### 8.5 `learning.recycler`

- **rate: keep 0.14.** No recycling-specific learning rate was found. The battery-cost proxy is
  ≈17–20 % (unverified), and recycling is part hydromet chemistry (mature) and part
  logistics and dismantling (learning).
- **q0: 35 000 t Li** (cumulative recycled lithium 2016–2025, §6.6), up from 15 000.

---

## 9 Sources

1. IEA, *Global Critical Minerals Outlook 2026*, May 2026. PDF:
   https://iea.blob.core.windows.net/assets/19c60aa0-ee07-4a20-a138-33c967ac5008/GlobalCriticalMineralsOutlook2026.pdf
   (annex p.350–351; lithium chapter p.139–145; battery and recycling review p.69–74). Web:
   https://www.iea.org/reports/global-critical-minerals-outlook-2026
2. IEA, *Global EV Outlook 2026*, 2026. PDF:
   https://iea.blob.core.windows.net/assets/857aa690-2a43-453f-9f12-147cc8f0a1dd/GlobalEVOutlook2026.pdf ;
   chapters: https://www.iea.org/reports/global-ev-outlook-2026/trends-in-electric-cars ,
   https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries
3. IEA Global EV Data Explorer API (the data behind GEO 2026), queried 2026-09-22. Example
   calls:
   https://api.iea.org/evs?category=Historical&year=2025 ,
   https://api.iea.org/evs?category=Historical&region=China (also World, Europe, USA,
   European%20Union),
   https://api.iea.org/evs?region=China&category=Projection-STEPS
4. USGS, *Mineral Commodity Summaries 2026 — Lithium*, Feb 2026:
   https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf
5. IEA, *Global Critical Minerals Outlook 2025*, May 2025:
   https://iea.blob.core.windows.net/assets/ef5e9b70-3374-4caa-ba9d-19c72253bfc4/GlobalCriticalMineralsOutlook2025.pdf
6. Benchmark Mineral Intelligence, "Global lithium ion battery demand rose 29% in 2025":
   https://source.benchmarkminerals.com/article/global-lithium-ion-battery-demand-rose-29-in-2025
7. Energy-Storage.News, "At nearly 200GWh, China's new energy storage deployment rate hit
   record high in 2025" (CNESA DataLink), 30 Jan 2026:
   https://www.energy-storage.news/at-nearly-200gwh-chinas-new-energy-storage-deployment-rate-hit-record-high-in-2025/ ;
   pv magazine, 2 Feb 2026:
   https://www.pv-magazine.com/2026/02/02/china-added-66-43-gw-of-new-type-energy-storage-in-2025/
8. SMM, "Ministry of Public Security: NEV ownership hits 43.97 million by end of 2025",
   26 Jan 2026:
   https://news.metal.com/newscontent/103739089-ministry-of-public-security-nev-ownership-hits-4397-million-by-end-of-2025
9. electrive, "ACEA: battery-electric cars account for 2.3% of EU fleet in 2024", 15 Jan 2026:
   https://www.electrive.com/2026/01/15/acea-battery-electric-cars-account-for-2-3-of-eu-fleet-in-2024/
10. Fraunhofer FFB, "The ramp-up of a gigafactory in battery cell production" (white paper
    *Mastering Ramp-up of Battery Production*), 17 Oct 2024:
    https://www.ffb.fraunhofer.de/en/press/news/the-ramp-up-of-a-gigafactory-in-battery-cell-production.html
11. EnergyTrend, "NEA: New-Type Energy Storage … 94.91 GW / 222 GWh in H1 2025", 1 Aug 2025:
    https://www.energytrend.com/news/20250801-49967.html
    (search result; figure consistent with [7]; page not fetched, B)
12. GlobalData, "Global battery energy storage installed capacity to rise sixfold by 2030",
    Jul 2026:
    https://www.globaldata.com/media/power/global-battery-energy-storage-installed-capacity-to-rise-sixfold-by-2030-forecasts-globaldata/
13. LSE press release, 27 Jan 2025, on "The closing longevity gap between battery electric
    vehicles and internal combustion vehicles in Great Britain", *Nature Energy*
    (doi 10.1038/s41560-024-01698-1):
    https://www.lse.ac.uk/news/latest-news-from-lse/a-january-25/battery-powered-electric-vehicles-bevs-match-petrol-diesel-for-longevity
14. Geotab, "EV Battery Health: Key Findings from 22,700 Vehicle Data Analysis", 28 Apr 2026:
    https://www.geotab.com/blog/ev-battery-health/
15. NREL, Annual Technology Baseline, utility-scale battery storage:
    https://atb.nrel.gov/electricity/2024/utility-scale_battery%E2%80%8B_storage ; NREL,
    *Cost Projections for Utility-Scale Battery Storage: 2025 Update*:
    https://docs.nrel.gov/docs/fy25osti/93281.pdf (via search result, B)
16. Circular Energy Storage for Global Battery Alliance / WEF, *The lithium-ion battery
    end-of-life market – A baseline study*, 2019:
    https://www3.weforum.org/docs/GBA_EOL_baseline_Circular_Energy_Storage.pdf
17. IEA, *Recycling of Critical Minerals*, Nov 2024:
    https://iea.blob.core.windows.net/assets/d041f616-2f49-4694-861c-97d489ed1856/RecyclingofCriticalMinerals.pdf
18. Tianxia Gongchang Research, "China's Power-Battery Recycling 2026: The First Year of
    Binding Rules …" (compiles MIIT Order No. 73, NDRC, CCTV, company disclosures), 2026:
    https://faxiangongchang.com/en/reports/china-battery-recycling-2026
19. gov.cn, "China to strengthen recycling management of used power batteries from NEVs",
    16 Jan 2026:
    https://english.www.gov.cn/news/202601/16/content_WS6969df0cc6d00ca5f9a089c0.html
20. Fraunhofer ISI, "Recycling capacities for lithium-ion batteries will exceed demand in
    Europe for the time being", 24 Jul 2025:
    https://www.isi.fraunhofer.de/en/blog/themen/batterie-update/batterie-recycling_europa_kapazitaeten_bedarf_update_2025.html
21. Eurostat, *Waste statistics – recycling of batteries and accumulators* (data extracted
    Nov 2025):
    https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Waste_statistics_-_recycling_of_batteries_and_accumulators&stable=0
22. University of Washington Sustainable Transportation Lab, 30 Jun 2023:
    https://sites.uw.edu/stlab/2023/06/30/driving-the-transition-the-need-for-balancing-lithium-supply-and-the-rising-demand-for-electric-vehicles/
23. US DOE, FOTW No. 1350 (8 Jul 2024), citing Argonne, *Securing Materials for the U.S. EV
    Industry*, Feb 2024:
    https://www.energy.gov/cmei/vehicles/articles/fotw-1350-july-8-2024-2023-united-states-had-battery-recycling-facilities
24. Tianxia Gongchang Research, "Tides of White Oil: 2026 … China's Lithium Carbonate Industry":
    https://faxiangongchang.com/en/reports/china-lithium-salt-2026
25. *Nature Reviews Clean Technology*, "Cost modelling and key drivers in lithium-ion battery
    recycling", 2025: https://www.nature.com/articles/s44359-025-00095-5
    (paywalled; figures from the search snippet, B)
26. Benchmark Mineral Intelligence, glossary "What is lithium-ion battery recycling":
    https://www.benchmarkminerals.com/glossary/what-is-lithium-ion-battery-recycling
27. Regulation (EU) 2023/1542 on batteries and waste batteries, EUR-Lex:
    https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1542
28. Argonne, *EverBatt* model documentation (2019):
    https://publications.anl.gov/anlpubs/2019/07/153050.pdf
    (figures via search snippet, B)
29. SMM, "Brunp Recycling invests over 1 billion yuan in waste LFP battery recycling project",
    8 Jun 2026:
    https://news.metal.com/newscontent/103943554-Lithium-Battery-Brunp-Recycling-Invests-Over-1-Billion-Yuan-In-Waste-LFP-Battery-Recycling-Project
30. Argus Media, "China's GEM expands battery recycling production":
    https://www.argusmedia.com/en/news-and-insights/latest-market-news/2458422-china-s-gem-expands-battery-recycling-production
31. Hatch, Li-Cycle Rochester Hub project page, and Li-Cycle capital cost disclosures (via
    search): https://www.hatch.com/Projects/Metals-And-Minerals/Li-Cycle-Rochester-Hub (B)
32. Waste Dive, "Glencore completes takeover of Li-Cycle battery recycling assets", Aug 2025:
    https://www.wastedive.com/news/glencore-completes-takeover-of-li-cycle-battery-recycling-assets/757199/
    (via search, B)

---

## 10 Open questions and gaps

1. **Model scale** (§8.0): adopt real t Li (×~5–10) or keep the current scale with s ≈ 0.17–0.2.
   This affects R-A and R-B too.
2. **Production scrap.** It is the dominant recycling feedstock today and is absent from the
   model. Cellmaker losses (yields.make = 0.95, while the real in-product/demand ratio is
   ≈0.73) currently vanish as conversion losses. They could instead become SCRAP at the
   cellmaker node.
3. **Recycling cost per t Li recovered.** No fetched figure. The IEA chart (USD/kWh, US vs
   China, NMC811 vs LFP) was not machine-readable. Next step: read the EverBatt or
   Nature Rev. Clean Tech. tables.
4. **Recycling learning rate.** No published estimate. 14 % is a modelling choice.
5. **Bass split** (innovation vs imitation) per region. Only the hazard h is sourced. A fit on
   the IEA deployment series 2015–2025 is the next step.
6. **kg Li/kWh by chemistry.** Derived from stoichiometry with recalled specific capacities. A
   primary bill-of-materials table (Argonne BatPaC, or the Xu et al. 2020 supplement) was not
   accessible.
7. **Storage history** before 2025 is reconstructed from IEA growth rates, not a published
   cumulative series.
8. **Portables and "other uses"**: the regional split is an assumption.
9. **Recycled lithium 2025**: only IEA numbers. No independent 2025 tonnage (SMM, Benchmark,
   Fastmarkets) was accessible.
10. **Europe material recovery**: IEA (<2 %) and Fraunhofer ISI hub figures conflict. The
    metric definitions need to be reconciled.
11. **China's white-list subset** that does hydrometallurgical material recovery (count
    proposed as ≈60) is unknown.
12. **Car fleet growth** derived from rounded IEA shares carries ±10–20 % error. For Europe the
    derived value (~0 %/yr) conflicts with ACEA EU-27 (+1.4 % in 2024).

## Out of scope (suggested elsewhere, not done)

- A Korean recycler, or Korea as a destination for EU black mass (the EU exports most of its
  black mass to Korea [1]). The engine has no KR recycle node.
- Regional capex multipliers in `capex` (CN vs West differ by ×4–10). This needs a schema
  change in `src/sim/types.ts`.
- A production-scrap flow from cellmakers to recyclers (engine change).
- The EU recycled-content mandate (6 % Li from 2031) and the recovery floors as policy levers.
  They belong to the policy layer, not the world bible.
