# Lithium 2026 recycling: disposal fees and Ni/Co/Cu by-product payables

Research note (follow-up to R-C, `docs/data/lithium-2026-demand-recycling.md`).
Accessed 2026-10-01. Sections 1–4 are sourced or derived with the arithmetic shown. Section 5
is a **proposal** for `src/worldbible/lithium.ts` and a verdict on the values of an earlier
sensitivity run (E2 below). No engine or bible change is made here. Revised after two
independent checks.

## Conventions

- **Confidence** follows R-C: A = primary source read (the document, the price assessment or the
  agency page); B = secondary source read (press, trade media, a figure reported by a third
  party); C = derived here, arithmetic shown; B− = B with a known weakness (one origin repeated
  by many outlets, a search digest instead of the page, or undated); `UNVERIFIED` = not read.
  The bible's `SourceNote.grade` is `'A' | 'B' | 'C' | 'assumption'` (`src/sim/types.ts`), so a
  B− is written as `'B'` with "B−" and the weakness in the text (§5.1).
- **Units.** $/t Li = dollars per tonne of lithium *content*; "$/t battery" = per tonne of whole
  battery or pack. Battery → Li uses R-C §5.2: LFP ≈ **1.3 % Li**, NMC ≈ **1.6 % Li** (±20 %).
- **FX.** USD/CNY 6.70 (Sep 2026) and 7.10 (Nov 2025) as R-D / `real-world-2026.md`.
  **EUR/USD 1.1355** (ECB euro reference rate, 30 Sep 2026; September range 1.1355–1.1590) and
  **INR 108.8205 per EUR**, hence **95.84 INR per USD** (cross rate, C), both from the ECB pages [26].
- **Prices.** Carbonate = CNY 133 150/t (24 Sep 2026) ÷ 1.13 ÷ 6.70 ÷ 0.1878 = **93 650 $/t Li**
  ex-VAT (`real-world-2026.md` §0, C). Ni, Co, Cu: §3.1.

## 0 Where to look

1. Disposal cost: no single number; it depends on chemistry first, region second, and who pays
   whom. China holders are paid; ex-China LFP carries a gate fee of 115–154k $/t Li (§1).
2. By-product margin: a function of metal prices and the payable, not a constant; at
   China's Sep 2026 payable it is +30k $/t Li of NMC622 feed before processing, at the US
   June 2026 payable −17k (§3.3).
3. Cu is paid by no black-mass payable (≤ 2 % in the spec): 23–92k $/t Li gross, to the pre-treater (§3.5).

---

## 1 Disposal cost, gate fee, EPR fee, collection cost

### 1.1 Table (a): one row per region

"Who pays whom" says the direction; the amounts are unsigned.

| Region | Who pays whom | Fee or cost | Basis | $/t Li (conversion shown) | Grade | Source, date |
|---|---|---|---|---|---|---|
| **CN** | recycler → holder | CNY 9 500–10 000/t LFP prismatic EoL; CNY 29 800–32 000/t NCM prismatic EoL (EXW China) | scrap price, no gate fee | LFP 9 500…10 000 ÷ 7.10 ÷ 0.013 = **103k…108k**; NCM 29 800…32 000 ÷ 7.10 ÷ 0.016 = **262k…282k**. *Whole-battery price, not a Li price:* 1 t battery holds ≈ 13 kg Li, and as black mass (≈ 30–40 % of pack mass × 3.8 % Li = 11–15 kg Li) its Li is worth only CNY 3 300–4 400 at 290 CNY/kg Li (2 900 CNY/%Li); the rest of the CNY 9 750 is Cu, Al, casing and margin. Do not set the bible's SCRAP from this column | A | Fastmarkets, assessment 20 Nov 2025, article 21 Nov 2025 [1] |
| | collector's own cost (not paid by the holder) | > CNY 3 000/t compliant collection/dismantling; informal ≤ 1 500 | collection cost | 3 000 ÷ 6.70 ÷ 0.013 = **34k** (LFP), ÷ 0.016 = 28k (NMC); R-C at 0.14 USD/CNY (≈ 7.14): 32k / 26k | B (value), C (conversion) | Tianxia Gongchang via R-C §5.2 [2] |
| | landfill tariff | – | – | **no public source found** (§6) | – | – |
| **EU** | producer → EPR scheme | €2.89/kg Li-ion ESS ≤ 16 MWh (Belgium, Bebat, 2025 rate) | producer EPR fee (collection, transport, treatment, admin) | 2 890 × 1.1355 ÷ 0.013 = **252k** | B− (one page; solarmagazine.nl gives a different, older rate: €2.39/kg ex-VAT from 1 Jan 2022 [4]; Bebat PDF unreachable) | regsurance.com, 30 Jan 2026 [3] |
| | producer → EPR scheme | €0.47/kg Li-ion with cobalt, €0.50/kg without (France, Ecosystem 2025); €1.172/kg e-bike industrial Li-ion (NL, OPEN 2025) | producer EPR fee, portable / light batteries | 470 × 1.1355 ÷ 0.016 = 33k (NMC); 500 × 1.1355 ÷ 0.013 = 44k (LFP); EV not covered | B− (same single page) | [3] |
| | recycler's loss, i.e. the gap a gate fee would have to cover | €1.90/kg of pack at market prices after all costs (€0.13/kg profit after a 34 % cost cut) | implied break-even gate fee, Europe | 1 900 × 1.1355 ÷ 0.016 = **135k** (NMC) … ÷ 0.013 = **166k** (LFP) (chemistry not stated in the source) | B | HHL Leipzig / SAFELOOP, electrive and ess-news 28 Aug 2026 [5][6] |
| | recycler's own processing cost | ≈ £70 ($90)/t "to process" (CEO of Lithium Recycling Systems) | cost, not a fee | 90 ÷ 0.013 = 6.9k | B− (page "updated 29 Oct 2025"; quote undated) | The Eco Experts [7] |
| | landfill tariff; EU per-kWh EV EPR schedule | – | – | **no public source found** (§6); [S89] stays valid | – | – |
| **US** | holder → recycler | $1.50–2.00/kg ($0.68–0.91/lb) inbound, LFP, North America; a 2 200 lb LFP pack ≈ $1 500–2 000 before hazmat transport | gate fee | 1 500…2 000 ÷ 0.013 = **115k…154k** | B− (one origin: F. Bloomfield, Benchmark Mineral Intelligence, named in NPR [28]; Battery Design [8] carries the $/kg without attribution, ecoticias [9] carries the 68–91 ¢/lb) | NPR 13 Jul 2026 via NHPR copy [28]; Battery Design 22 Jul 2026 [8]; ecoticias 29 Jul 2026 [9] |
| | recycler → holder | ≈ $2/kg or more for NMC/NCA/LCO scrap in bulk | scrap price | 2 000 ÷ 0.016 = 125k (whole-battery, same caveat as CN) | B− | [28], [8] |
| | holder → recycler | $1 800 for one working Tesla pack (recycler quote "−$1 800", salvage yard would pay); two Chevy Volt packs accepted at $0 | single-pack gate fee incl. logistics | not convertible (mass and chemistry not given) | B− | [28], [8] |
| | producer → recycler / state | Colorado SB26-003: vehicle makers must pay for abandoned batteries; no fee schedule in the source | EPR | – | B | [9] |
| **RoW** | producer → recycler (EPR certificate) | **India**, CPCB EC Guidelines of 16 Sep 2024, Li-ion, INR per kg of *recovered metal*: Li 2 400 (certificate band 30–100 % = 720–2 400); Co, Ni, Mn 555 (166–555); Cu 270; Al, Fe 120 | producer EPR cost, not a holder fee | at 95.84 INR/USD: Li **7.5k–25.0k $/t Li** (2 400 = 25.0k); Co/Ni/Mn 1.7k–5.8k $/t metal. Per t Li recovered: NMC622 (Li + 5.07 Ni + 1.70 Co + 1.58 Mn) = 7 035 INR/kg Li = **22k (30 %) – 73k (100 %)**; LFP (Li + 8.05 Fe) = 3 366 INR/kg Li = **10.5k – 35.1k** | B (Lexplosion's summary of the CPCB guideline; the guideline itself not read) | Lexplosion [27]; band also in The Hindu via IAS Gyan, 29 Jun 2026 [10] |
| | – | **Korea, Japan, Brazil, Thailand: searched, no Li-ion holder fee found.** Korea: EEEV Act / KECO collection centres, no tariff; Japan: JBRC paid collection since 1 Apr 2024, ¥1 540 per pail (small cells, mass not stated, search snippet, not convertible); Brazil: "R$ 156.71 per t of scrap" reverse-logistics cost (search snippet, battery type unclear, `UNVERIFIED`, not used); Thailand: draft WEEE Act, no tariff | – | not convertible | – | §6 |

Reading the table:

- **China is the only region with a published, dated price on the holder's side**, and it flows to
  the holder: a disposal cost D > 0 for CN contradicts the source. The cost that exists there is the
  collector's, ≈ 28–34k $/t Li, which the bible already carries as `regions.cn-market.collectCost` = 30 000.
- **Ex-China LFP is the one sourced holder-pays gate fee**, 115–154k $/t Li, 23–31 × E2's D = 5 000
  and 6–8 × D = 20 000. How much it matters depends on the LFP share of ex-China scrap (small:
  R-C §2, LFP < 10–20 % of EU/US EV stock).
- **EU EPR fees are paid by producers per kg placed on the market**, not by the holder of an
  end-of-life pack; listed for completeness. The €1.90/kg loss is the better
  number for the gap a European holder or producer has to cover.
- **India's certificate band is the only regulated per-t-Li number found**; it is what a producer
  pays a recycler per tonne of Li recovered, and for Li alone (7.5–25k) it spans E2's D values.
  It is still not a holder's disposal fee.
- A US pack's total of $1 800 (single quote) is one data point and says nothing on the average.

---

## 2 Metal contents per t Li (stoichiometry, C)

Per t Li in the cathode: t metal = (x × M_metal) ÷ M_Li, with M(Li) 6.94, Ni 58.69, Co 58.93, Mn
54.94 g/mol; formulas LiNi_xCo_yMn_zO2, NCA = Ni0.8Co0.15Al0.05, LCO = LiCoO2.

| Chemistry | Ni, t per t Li | Co, t per t Li | Other |
|---|---|---|---|
| NMC622 | **5.07** | **1.70** | Mn 1.58 (matches E2) |
| NMC811 | **6.77** | **0.85** | Mn 0.79 |
| NMC111 | 2.82 | 2.83 | Mn 2.64 |
| NCA | 6.77 | 1.27 | Al 0.19 |
| LCO | 0 | **8.49** | – |
| LFP | 0 | 0 | Fe 8.05; phosphate ≈ 13.7 |

**Cu per t Li (C, weak).** BatPaC-based tables quoted in a search result give ≈ 43 lb Cu foil per
100 kWh NMC622 pack = **0.195 kg Cu/kWh** (foil only); the same result gives Cu = 11 % of NMC pack
mass, which for a ≈ 160 Wh/kg pack (6.25 kg per kWh) is ≈ 0.69 kg/kWh. The two are not consistent,
so the range **0.2–0.7 kg Cu/kWh** is carried. ÷ NMC in-product intensity 0.108–0.123 kg Li/kWh
(R-C) → **1.6–6.5 t Cu per t Li**. B−/C: search snippets (Argonne BatPaC pages, scienceinsights.org), not fetched.

---

## 3 By-product value per t Li

### 3.1 Metal prices (dated)

| Metal | Price | Date | Source | Grade |
|---|---|---|---|---|
| Ni, LME 3-month | $16 835/t | 4 Sep 2026 | critical-minerals-news.com quoting LME [13] | B |
| Ni | **$15 796/t** (9-month low, −6.5 % m/m) | 1 Oct 2026 | Trading Economics [14] | B |
| Ni, China SMM 1# cathode; battery-grade sulphate | $19 158/t; $4 491/t | 4 Sep 2026 | [13] quoting SMM | B |
| Co | **$39 140/t** (−30 % m/m; search snippets show $56 290 on 2 Sep 2026) | 30 Sep 2026 | Trading Economics [15] | B |
| Cu (COMEX) | $6.4675/lb = **$14 260/t** (+32 % y/y; all-time high $6.85 in Sep 2026) | 1 Oct 2026 | Trading Economics [16] | B |
| Li carbonate | 93 650 $/t Li ex-VAT | 24 Sep 2026 | `real-world-2026.md` §0 | C |

Co fell 30 % within September 2026; a Co-weighted value is only as good as its date. Ni was
≈ 15.5k in 2025 (E2) and ≈ 16–17k in Sep 2026.

Contained Ni+Co value V per t Li (Ni 15 796, Co 39 140, C); the last column is E2's 2025 basis (Ni 15 500, Co 33 000):

| Chemistry | Ni | Co | **V, $/t Li** | V at 2025 prices |
|---|---|---|---|---|
| NMC622 | 80 100 | 66 500 | **146 600** | 134 700 |
| NMC811 | 106 900 | 33 200 | **140 100** | 132 900 |
| NMC111 | 44 500 | 110 800 | 155 300 | 137 100 |
| NCA | 106 900 | 49 700 | 156 700 | 146 900 |
| LCO | 0 | 332 400 | 332 400 | 280 200 |
| LFP | 0 | 0 | **0** | 0 |

### 3.2 Payables (the share of contained value the recycler pays for black mass)

| Region | Ni+Co payable, NCM | Li payable, NCM | Date | Grade | Source |
|---|---|---|---|---|---|
| China | **74–75.5 %** (high-Ni 76–77 %); LCO electrode Co and Li 70–73 %, LCO battery 67–70 % | not stated on this page | 17 Sep 2026 | A | SMM weekly [17] |
| China | NCM cathode powder ≈ 78 %, battery powder ≈ 74 % | – | 13 Jul 2026 | A | Mysteel [18] |
| China | SMM *nickel-cobalt-lithium coefficient* of ternary electrode powder (a different series): H1 average 78–80 % (76.5–78.5 % at the open, 77–79 % end-June) | included in the coefficient | H1 2026 | A | SMM H1 report [19] |
| China | assessment 73–74 % (deals 73–74 %) | assessment **70–73 %**, deals heard at 72–73 % | 20 Nov 2025 | A | Fastmarkets [1] |
| USA | **104–109 %** (72–77 % a year earlier) | no public source found | 10 Jun 2026 | A | Fastmarkets [20] |
| Europe, ex-works | 55–62 % (Nov 2024); 55.8 % average May 2024; 57.5 % average Jul 2024; hazardous-waste classification capped it at 58 % | no public source found (indicators exist, unpublished) | 2024 | A | [S54]; Fastmarkets [21][22] |
| Europe 2026 | "all-time highs" ex-China Asia, North America and Europe; **figure behind a paywall** | – | 11 May 2026 | B | Benchmark [23] |
| Korea CIF | 65–70 % (Sep 2023); 70–73 % late Jul 2024 | 4–5 % | 2023–24 | A | [S64]; [22] |

Basis: Ni on the LME cash official price, Co on Fastmarkets standard-grade (low-end), Li on
Fastmarkets carbonate cif CJK (Fastmarkets decision effective 22 Apr 2026 [24], which lists the Li payable
as a separate indicator); black-mass spec 15–25 % Ni, 3–10 % Co, 3–4.5 % Li, **max 2 % Cu**, max 2 % Al.
The years are mixed because the only 2026 Europe and Korea payables are paywalled.

### 3.3 Recycler spread on Ni+Co per t Li of NMC feed (C)

Spread = (recovery − payable) × V, Ni/Co recovery **0.95** (hydromet 93–98 %, R-C §6.3); each ±0.03 of
recovery is ±4.4k $/t Li. The collector's side is payable × V (§4.1); the two sum to recovery × V.

| Payable (region, date of the payable; V at Sep 2026 prices) | NMC622 | NMC811 | NCA |
|---|---|---|---|
| 0.745 (China, 17 Sep 2026) | **+30 100** | +28 700 | +32 100 |
| 1.065 (USA, 10 Jun 2026, mid of 104–109 %) | **−16 900** | −16 100 | −18 000 |
| 0.585 (Europe, Nov 2024) | **+53 500** | +51 100 | +57 200 |
| 0.675 (Korea CIF, Sep 2023) | +40 300 | +38 500 | +43 100 |

LCO at 0.715 (China, 17 Sep 2026): (0.95 − 0.715) × 332 400 = **+78 100** $/t Li; LCO is ≈ 6 % of
Chinese recycled Li (§4.2). Above 100 % the recycler pays more than the metal is worth, so the US
by-product margin is negative.

### 3.4 Net of processing: what is public

| Item | Value | Date | Grade | Source |
|---|---|---|---|---|
| Net margin, externally bought **ternary** black mass, hydromet | **1–3 %** (base, revenue or cost, not stated) | H1 2026 | B− (search digest; not on the page when fetched) | SMM H1 report [19] |
| Net margin, LFP black mass → Li carbonate | −5 % to +6 % | H1 2026 | B− (same) | [19] |
| Net margin, LCO hydromet | ≈ 1–3 % | 2026 | B− (same) | [19] |
| Hydromet processing cost | $1 500–1 800 per t black mass (all metals) | Jun 2023 | A | Fastmarkets [S62] |
| LFP hydromet processing | CNY 28 000 per t Li2CO3 produced: reported margin −CNY 3 470/t black mass at carbonate CNY 109 000, black mass 4 800 CNY/%Li × 3.8 % Li, 90 % recovery | Apr 2024 | A inputs, C derivation | Mysteel [25] |
| China ternary hydromet, H1 2026 | ≈ 333 000 t black mass; ≈ 67 000 t Li carbonate, 9 000 t Co and 33 000 t Ni (as printed) | H1 2026 | B | [19] (the carbonate implies ≈ 25 kt Li/yr, above IEA's ≈ 10 kt: a basis difference, not pursued) |

Derivations (C):

- **LFP processing per t Li** = CNY 28 000 ÷ 0.1878 ÷ 6.70 = **22 300 $/t Li**, the only sourced number
  near the bible's `firms.recycler.cn-recycle.unitCost` = 25 000 (an assumption today).
- **NMC revenue per t Li of feed** at Sep 2026 prices, with the bible's Li yield 0.82 and Ni/Co 0.95:
  0.82 × 93 650 + 0.95 × 146 600 = 76.8k + 139.3k = **216k**; SMM's 1–3 % = **2.2–6.5k $/t Li** net of
  all costs (C on a B− margin with an undefined base: order of magnitude only).
- **Implied all-in processing cost**: gross spread (0.82 − 0.715) × 93 650 + 30 100 = 39.9k, minus the
  2.2–6.5k net = **33–38k $/t Li**. The Fastmarkets 2023 figure ($1 500–1 800/t black mass ÷ 3.5–4.5 % Li) is
  33–51k. The implied value is derived from the margin, so this is a consistency check, not a second
  source; it only says that processing absorbs almost all of the spread.
- **No public incremental cost of the Ni/Co circuit per t Li** was found (§6), so the by-product
  margin cannot be netted more precisely than the SMM aggregate.

### 3.5 Cu

| Item | Value | Grade | Source |
|---|---|---|---|
| Cu per t Li | 1.6–6.5 t (§2) | C / B− | BatPaC snippets |
| Gross Cu value per t Li | 1.6–6.5 × 14 260 = **23k–92k $/t Li** | C | [16] |
| Cu in black mass | spec max 2 %, not paid by the payables | A | [24] |
| Who earns it | the mechanical pre-treater, which sells Cu/Al foil fractions (qualitative) | – | **no public source found** for a recycler's Cu realisation |

### 3.6 LFP

LFP feed has no Ni, Co or Mn; iron phosphate is "applied to low-end products … usually brings
little profit" (Mysteel, Apr 2024 [25], B). LFP black mass is priced on Li only (CNY/%Li), so the
by-product margin per t Li of LFP feed is **≈ 0**.

---

## 4 Table (b): per chemistry, both sides, per t Li

### 4.1 Scrap-price side: what the black-mass price implies per t Li (C from A prices)

| Chemistry | Formula | China | Grade |
|---|---|---|---|
| **LFP**, 17 Sep 2026 | 6 050–6 500 electrode, 5 250–5 700 battery grade (CNY/%Li); 6 275 × 100 ÷ 6.70 | **93 700 $/t Li** = 1.00 × ex-VAT carbonate, or 0.88 of the VAT-inclusive CNY basis R used; the VAT basis of the quote is not stated | A quote, C |
| LFP, Nov 2025 | 2 800–3 000 CNY/%Li ÷ 7.10 | 39 400–42 300 (0.63 of carbonate, R-D) | A |
| **NMC622** | 0.745 × 146 600 + Li payable 0.715 × 93 650 | **≈ 176 000** (62 % Ni+Co) | C |
| **NMC811** | 0.745 × 140 100 + 0.715 × 93 650 | ≈ 171 000 | C |
| LCO | 0.715 × (332 400 + 93 650) (Co and Li payable) | ≈ 305 000 | C |

**Date mix.** The 0.715 Li payable is Fastmarkets' 20 Nov 2025 midpoint [1]; it is combined here
with Sep 2026 prices, while the Sep 2026 LFP black mass implies Li at 0.88–1.00 of carbonate. **No public Sep 2026 NMC
Li payable was found**: searched "NCM black mass lithium payable September 2026 Fastmarkets" and "China
DDP"; the SMM 17 Sep page gives Ni+Co only, and Fastmarkets' Li indicators (CIF Korea 4–5 %, CIF Southeast Asia) are
not the China DDP series. The NMC scrap-side values are therefore ± 10 % on the Li term.

**Against the bible.** `initPrice.SCRAP` = 38 000 $/t Li is graded `assumption` in the bible: a calibration
≈ 0.73 × the 2025-average carbonate 52 000 (the NCM Li-payable top), "a calibration choice, not a quoted
price" (`src/worldbible/lithium.ts`), Li only, no Ni+Co term. At Sep 2026 prices an NMC622 stream is worth
**≈ 1.9 × the Sep 2026 LFP black-mass value (93.7k) and ≈ 4.6 × 38 000** per t Li, nearly all of the gap
being Ni+Co. A single SCRAP price per t Li under-prices NMC and over-prices LFP unless the NMC share is carried in it.

### 4.2 Table per chemistry (rows that repeat §2 and §3 are referenced, not copied)

Metals per t Li: §2. V: §3.1. Payables: §3.2. Gross spread by region: §3.3. Cu: §3.5.
"Revenue" = recovered metal at market per t Li of feed, with Li yield 0.82 (bible) and Ni/Co 0.95.

| | **NMC622** | **NMC811** | **LFP** | LCO / NCA |
|---|---|---|---|---|
| Recycler revenue per t Li of feed, Sep 2026 | 76.8k Li + 139.3k Ni/Co = **216k** (C) | 76.8k + 133.1k = **210k** (C) | 76.8k Li only (C) | LCO 76.8k + 315.8k = **393k**; NCA 76.8k + 148.9k = **226k** (C) |
| Scrap-price side (§4.1) | ≈ 176k CN | ≈ 171k CN | 93.7k CN (Sep 2026) | LCO ≈ 305k CN |
| Net margin, all metals | **2.2–6.5k** (SMM 1–3 % × 216k; C on B−) | **2.1–6.3k** (1–3 % × 210k; C on B−) | H1 2026 average: −3.8k…+4.6k (SMM −5 %…+6 % × 76.8k, C on B−). **17 Sep 2026 spot: ≈ −32k to −39k** (C): Li recovered 0.90 × 93 650 or 0.82 × 93 650 less the black-mass cost 93 700 = −9.4k…−16.9k, less processing 22.3k; this matches `real-world-2026.md` L486, −$1 300/t black mass ÷ 3.5 % Li = −37k. The two LFP figures differ because the black mass price moved from ≈ 0.63 to ≈ 1.0 of carbonate between the H1 average and September, not because of an error | LCO 1–3 % × 393k = 3.9–11.8k (C on B−); NCA no public source found |
| Gaps | Li payable US/EU, Europe 2026 payable: no public source found (§3.2, §6) | same | LFP outside China (black-mass price, gate-fee share): no public source found; searched Fastmarkets/Benchmark/SMM for non-China LFP black mass quotes, only China imports (small) appear | NCA payable: no public source found (Fastmarkets removed NCA from its assessments on 22 Apr 2026 [24]) |

**NMC share of the feed.** China 2025, by Li content: ternary 140 342 t × 1.6 % = 2.25 kt Li ≈ 50 %;
LFP 150 732 t × 1.3 % = 1.96 kt ≈ 44 %; LCO 10 594 t × ≈ 2.7 % = 0.29 kt ≈ 6 % (Mysteel tonnes of recycled
batteries, 2025 [12], B; Li fractions R-C, the LCO 2.7 % is an assumption; C). **≈ 0.5**, against E2's 0.25–0.60.

### 4.3 The two sides moving together (for a follow-up engine change)

For feed with NMC share s of its Li content (per t Li of feed):

- **collector's price** = p_Li,LFP × V_Li × (1 − s) + s × (p_Li,NMC × V_Li + p_NiCo × V_NiCo);
- **recycler's by-product spread** = s × (rec_NiCo − p_NiCo) × V_NiCo − incremental Ni/Co circuit cost (unsourced);
- **sum** of price and spread = Li terms + s × rec_NiCo × V_NiCo.

Parameters: V_Li = carbonate value per t Li, ex-VAT, 93 650 $/t Li (24 Sep 2026; the VAT basis of
the black-mass quotes is not stated). p_Li,LFP = 0.88–1.00 (Sep 2026, §4.1); p_Li,NMC = 0.70–0.73
(Nov 2025, a different date; none found for Sep 2026). p_NiCo = §3.2. Li recovery: the engine already applies
`yields.recycle` = 0.82 (R-C's effective yield from collected to battery-grade Li incl.
pre-treatment losses), so use 0.82 for the Li term; the 0.90 sometimes used for a hydromet plant is a plant
recovery and would double-count. Ni/Co has no bible parameter: propose a new `nicoYield` = 0.95 (R-C §6.3, 93–98 %).

When Ni or Co moves by 10 % of V, the collector's price moves by p × 10 % × V and the recycler's spread by
(rec − p) × 10 % × V. These are shares of the *metal-value move*: at China's Sep 2026 payable, 74.5 % and 20.5 %
of the move, summing to rec = 95 %. At p > rec (US June 2026) the spread **falls** when metal prices rise. So B is
not a constant, and the scrap price should carry the matching p × V term.

---

## 5 What to paste, and E2

### 5.1 Proposed `SourceNote` texts

Field names are proposals. `S(grade, ref, value, note)`. **Grades:** the type
has no B−; B− is written as `'B'` with "B−" and the weakness in `note`. One `Ref` carries one URL, so each cited page gets its
own constant; the new `Ref`s (all `{ source, url, year }`) are listed after the notes. Existing `FM_BLACKMASS` is reused.

```ts
// regions.*.disposalCost  (holder's cost per t Li of battery; direction in the text)
'regions.cn-market.disposalCost': S('A', FM_BLACKMASS,
  'recycler pays the holder: LFP end-of-life prismatic batteries CNY 9 500–10 000/t, NCM CNY 29 800–32 000/t EXW China (assessment 20 Nov 2025); no gate fee, no landfill tariff found',
  'D = 0 for CN. Whole-battery prices include casing, Cu and Al, so they are not converted to a Li price (1 t holds 11–15 kg Li; its black mass is worth CNY 3 300–4 400 of the CNY 9 750). The collector bears CNY > 3 000/t (= regions.cn-market.collectCost)'),
'regions.eu-market.disposalCost': S('B', HHL_SAFELOOP,
  'recycler loses EUR 1.90 per kg of pack at market prices after all costs (HHL Leipzig / SAFELOOP, 28 Aug 2026); producer EPR fees EUR 0.47–0.50/kg portable (FR 2025), EUR 2.89/kg ESS (BE Bebat 2025, one page: B−); no EV gate-fee schedule published',
  '1.90 x 1.1355 EUR/USD (ECB 30 Sep 2026) / 0.016 = 135 000 $/t Li (NMC), / 0.013 = 166 000 (LFP): the gap a holder would have to cover, not a published fee. Li fractions 1.6 % / 1.3 % (R-C)'),
'regions.us-market.disposalCost': S('B', NPR_BATTERY,
  'holder pays the recycler USD 1.50–2.00/kg (0.68–0.91 USD/lb) inbound for LFP packs in North America; recyclers pay about USD 2/kg or more for NMC/NCA/LCO scrap in bulk (2026); holder would pay USD 1 800 for one working pack (single recycler quote, Jul 2026)',
  'B-: one origin, F. Bloomfield (Benchmark Mineral Intelligence) in NPR 13 Jul 2026, repeated by Battery Design (22 Jul 2026) and ecoticias (29 Jul 2026). LFP: 1 500–2 000 / 0.013 = 115 000–154 000 $/t Li; NMC feed: D < 0'),
'regions.row-market.disposalCost': S('assumption', MODEL,
  'no public Li-ion holder gate fee or landfill tariff found (India: producer EPR certificate for recovered Li INR 720–2 400/kg = 7.5–25.0k $/t Li at 95.84 INR/USD, a producer-to-recycler price, not a holder fee; Korea, Japan, Brazil, Thailand searched, none)',
  'keep as an assumption; do not import the US or EU figure. India (CPCB EC Guidelines 16 Sep 2024, via Lexplosion: B) is the only regulated per-t-Li number'),

// firms.recycler.*  (Ni/Co by-product, scrap side and net margin)
'firms.recycler.cn-recycle.byproductPayable': S('A', SMM_WEEKLY,
  'NCM black mass Ni+Co payable 74–75.5 % (high-Ni 76–77 %), SMM weekly 14–17 Sep 2026',
  'recycler keeps (0.95 recovery - 0.745) x V = 30 100 $/t Li of NMC622 feed before processing; V = 5.07 t Ni x 15 796 + 1.70 t Co x 39 140 = 146 600 $/t Li (Ni 1 Oct, Co 30 Sep 2026)'),
'firms.recycler.cn-recycle.liPayable': S('A', FM_BLACKMASS,
  'NCM black mass Li payable assessment 70–73 % DDP China, deals heard at 72–73 % (20 Nov 2025); Ni and Co 73–74 %',
  'different date from the Ni+Co payable above (17 Sep 2026); no Sep 2026 NMC Li payable found. LFP black mass in Sep 2026 implies Li at 0.88–1.00 of carbonate'),
'firms.recycler.cn-recycle.netMargin': S('B', SMM_H1,
  'B-: SMM H1 2026 black mass report, search digest of the page: net margin of externally bought ternary black mass 1–3 %, LFP black mass -5 % to +6 %, LCO ≈ 1–3 % (base not stated)',
  '1–3 % x 216k revenue per t Li of NMC feed (0.82 x 93 650 + 0.95 x 146 600) = 2.2–6.5k $/t Li net of all costs'),
'firms.recycler.eu-recycle.byproductPayable': S('A', FM_PAYABLES_2024,
  'Europe ex-works NCM Ni+Co payable 55.8 % average (May 2024), 55–62 % (Nov 2024, [S54]); 2026 value paywalled ("all-time highs", May 2026)',
  '(0.95 - 0.585) x 146 600 = 53 500 $/t Li of NMC feed at 2024 payables and Sep 2026 metal prices (hybrid; 2026 payables are higher)'),
'firms.recycler.us-recycle.byproductPayable': S('A', FM_TALKING_POINTS,
  'USA ex-works NCM Ni+Co payables 104–109 % (10 Jun 2026) vs 72–77 % a year earlier',
  '(0.95 - 1.065) x 146 600 = -16 900 $/t Li: above 100 % the by-product margin is negative'),
'firms.recycler.*.byproductMetals': S('C', TE_COBALT,
  'per t Li: NMC622 Ni 5.07 + Co 1.70; NMC811 Ni 6.77 + Co 0.85; Ni 15 796 $/t (1 Oct 2026, tradingeconomics.com/commodity/nickel) and Co 39 140 $/t (30 Sep 2026, this Ref); 2025: 15 500 and 33 000 (E2)',
  'x_metal x M_metal / M_Li, M = 58.69 Ni, 58.93 Co, 6.94 Li. NMC share of recycled Li in China 2025 ≈ 0.5 (Mysteel tonnes x R-C Li fractions)'),
'firms.recycler.*.byproductMetals.lcoNca': S('C', TE_COBALT,
  'per t Li: LCO Co 8.49 = 332 400 $/t Li at Co 39 140; NCA Ni 6.77 + Co 1.27 = 156 700; LCO ≈ 6 % of Chinese recycled Li (2025)',
  'same stoichiometry; LCO payable China 70–73 % (SMM 17 Sep 2026); no public NCA payable (Fastmarkets dropped NCA on 22 Apr 2026)'),
'firms.recycler.*.byproductCu': S('C', TE_COPPER,
  'Cu per t Li 1.6–6.5 t (0.2–0.7 kg Cu/kWh ÷ 0.108–0.123 kg Li/kWh) x COMEX 14 260 $/t (1 Oct 2026) = 23–92k $/t Li gross',
  'B-/C: Cu per kWh from BatPaC-based search snippets (0.195 kg foil only; 11 % of pack mass ≈ 0.69). Not in black-mass payables (spec max 2 % Cu): accrues to the pre-treater, no public realisation found'),
'firms.recycler.cn-recycle.unitCost': S('C', MYSTEEL_LFP_COST,
  'LFP hydromet processing CNY 28 000 per t Li2CO3 produced (Mysteel, 17 Apr 2024)',
  '28 000 / 0.1878 / 6.70 = 22 300 $/t Li, from the reported margin -CNY 3 470/t black mass at carbonate CNY 109 000, black mass 4 800 CNY/%Li x 3.8 % Li, 90 % recovery; bible value 25 000 (was an assumption)'),
'initPrice.SCRAP': S('assumption', SMM_WEEKLY,
  'keep 38 000 as a calibration (≈ 0.73 x 2025-average carbonate 52 000, Li only). Sep 2026 reference points: LFP black mass 93 700 $/t Li (6 275 CNY/%Li ÷ 6.70 x 100); NMC622 ≈ 176 000 and NMC811 ≈ 171 000 $/t Li incl. Ni+Co; LCO ≈ 305 000',
  'NMC: 0.745 x V_NiCo + 0.715 x 93 650 (Li payable from 20 Nov 2025, date mix); a single SCRAP price per t Li omits the Ni+Co term, which is ≈ 62 % of the NMC value'),
```

New `Ref`s (the year is that of the page):

```ts
const HHL_SAFELOOP: Ref = { source: 'electrive, "Study highlights potential solutions to economic barriers in battery recycling" (HHL Leipzig, SAFELOOP), 28 Aug 2026', url: 'https://electrive.com/2026/08/28/study-highlights-economic-barriers-in-battery-recycling', year: 2026 };
const NPR_BATTERY: Ref = { source: 'NPR, "EV battery recycling has a math problem", 13 Jul 2026 (NHPR copy)', url: 'https://www.nhpr.org/2026-07-13/ev-battery-recycling-has-a-math-problem', year: 2026 };
const SMM_WEEKLY: Ref = { source: 'SMM, "[SMM Weekly Review] Hydrometallurgical recycling market this week", 17 Sep 2026', url: 'https://news.metal.com/newscontent/104120803-smm-weekly-review-hydrometallurgical-recycling-market-this-week-black-mass-payables-for-pure-cobalt-and-ternary-fell-steadily-lfp-prices-fluctuated-2026914-2026917', year: 2026 };
const SMM_H1: Ref = { source: 'SMM, "2026 H1 Lithium Battery Black Mass Market Report"', url: 'https://news.metal.com/newscontent/104020905-smm-analysis-2026-h1-lithium-battery-black-mass-market-report', year: 2026 };
const FM_PAYABLES_2024: Ref = { source: 'Fastmarkets, "CIF Asia black mass payables firm in May amid strong demand", May 2024', url: 'https://fastmarkets.com/insights/cif-asia-black-mass-payables-firm-in-may-amid-strong-demand', year: 2024 };
const FM_TALKING_POINTS: Ref = { source: 'Fastmarkets, "Global talking points ahead of Fastmarkets\' Lithium, Battery & Critical Materials 2026 conference", Jun 2026', url: 'https://www.fastmarkets.com/insights/global-talking-points-ahead-of-lithium-conference-2026/', year: 2026 };
const TE_COBALT: Ref = { source: 'Trading Economics, cobalt, 30 Sep 2026', url: 'https://tradingeconomics.com/commodity/cobalt', year: 2026 };
const TE_COPPER: Ref = { source: 'Trading Economics, copper, 1 Oct 2026', url: 'https://tradingeconomics.com/commodity/copper', year: 2026 };
const MYSTEEL_LFP_COST: Ref = { source: 'Mysteel, "A complete guide through LFP battery hydrometallurgical recycling cost", 17 Apr 2024', url: 'https://www.mysteel.net/market-insights/5052497-a-complete-guide-through-lfp-battery-hydrometallurgical-recycling-cost', year: 2024 };
```

### 5.2 E2's four sensitivity values

E2 (an internal sensitivity experiment, not published): D is a cost per t Li of *collected scrap*; **B is per t of REFINED output**
(the run credits `use * yieldOf * byproductOf` and lowers the marginal cost by `byproductOf`).
On that basis B = s × spread per t Li of feed ÷ yield 0.82.

| Value | Verdict | Why, with source |
|---|---|---|
| **D = 5 000 $/t Li** | **contradicted** as a global value | CN holders are paid (A, [1]); NMC scrap is bought at ≈ $2/kg ex-China (B−, [28]); ex-China LFP pays 115–154k (B−, [28]), 23–31 × larger |
| **D = 20 000 $/t Li** | **open** | too low by 6–8 × for ex-China LFP (115–154k, B−) and for the EU gap ($135–166k, B, [5]); contradicted for CN and NMC (D ≤ 0). India's producer-paid certificate for Li alone, 7.5–25.0k $/t Li (B, [27]), spans it but is not a holder fee |
| **E2's D anchor** | **open conflict** | E2 cites NPR 13 Jul 2026 for "$0–150 per pack in mature markets" (→ 21 000 $/t Li). NPR as read here (NHPR copy [28]) has no such figure: it gives $1.50–2/kg for LFP in North America, ≥ $2/kg paid for NMC and one −$1 800 quote. The anchor cannot be reproduced from the cited page |
| **B = 10 000 $/t REFINED** | **supported as a gross spread; net open** | gross CN = s × 30.1k ÷ 0.82 = **9.2k** (s 0.25), **18.4k** (s 0.5, the sourced share), 22.0k (s 0.6); 10k needs s ≈ 0.27 (A prices, share C). Net of the incremental Ni/Co circuit cost it is **open**: that cost is unsourced (§3.4); the engine charges processing separately via `unitCost` |
| **B = 27 000 $/t REFINED** | **not reached in China; supported only at 2024 Europe or Korea payables** | needs s = 27k × 0.82 ÷ spread: **0.74** at the China payable (30.1k), 0.41 at Europe 0.585 (53.5k; A payable 2024, EU at s 0.5 gives 32.6k), 0.55 at Korea 0.675 (40.3k). The sourced China share is 0.5 (E2 max 0.6 gives 22.0k); at US June 2026 payables the spread is negative. China holds ≈ 90 % of recycling capacity, so the CN row governs. Net: open |

What E2 did and did not do: it deducted the payable (1 − p, with p 0.65–0.70) and kept the scrap price Li-only, so
the collector never receives p × V for Ni/Co (the coupling gap of §4.3). Its real omissions are (i) recovery below 1
(rec − p instead of 1 − p, ≈ 0.05 × V ≈ 7k $/t Li of NMC feed) and (ii) the incremental cost of the Ni/Co circuit. The SMM 1–3 %
margin is an all-in figure and is **not** a comparator for B (the engine charges processing through `unitCost`);
no net-B verdict is drawn from it.

---

## 6 What was not found, and where it was looked for

Searched on 2026-10-01 by web search and by opening pages.

| Wanted | Queries / pages tried | Result |
|---|---|---|
| EU EV-battery gate fee per t | "EU battery recycler gate fee per tonne end-of-life EV battery Europe 2025"; "EV battery pack recycler pays per tonne NMC pack Europe …"; Fastmarkets "Europe lagging behind on scrap battery feedstock" (listed, not opened); GRS Batterien Leistungsverzeichnis 17 Dec 2025 (PDF: container deposits and pick-up only) | none; best proxy the €1.90/kg loss [5] |
| EU per-kWh / per-kg EPR schedule for EV and industrial batteries | regsurance, ecopv-eu.com Belgium guide, calcmytariff.com (HTTP 429), Bebat Jan-2025 PDF (connection refused), solarmagazine.nl (2022 rate only) | Bebat ESS €2.89/kg (one page); EV rates unread |
| Landfill tariff, any region | all pages above; landfilling Li-ion is restricted | **no public source found** |
| US gate fee beyond one origin | "United States battery recycler charges fee per pound … Call2Recycle"; "Redwood Materials Cirba Solutions recycling fee"; NPR page (read via NHPR); Call2Recycle handouts (primary lithium and alkaline only) | one origin (Bloomfield); no Redwood / Cirba / Ascend schedule |
| India level | "India Battery Waste Management Rules EPR floor price …" (4 phrasings); IMPRI; IAS Gyan; Vision IAS; Mondaq; NITI Aayog PDF (403); **Lexplosion summary of CPCB EC Guidelines 16 Sep 2024 (read: Li 2 400 INR/kg, band 720–2 400)**; the CPCB guideline document itself not read | found (B); an older snippet "₹45/kg" per certificate is `UNVERIFIED`, not used |
| Korea, Japan, Brazil, Thailand | "South Korea EV battery recycling fee EPR … KECO"; "Japan lithium-ion battery recycling fee JBRC …"; "Brazil lithium battery reverse logistics … Thailand EV battery disposal fee" | no Li-ion holder fee; Japan JBRC ¥1 540 per pail (snippet), Brazil R$ 156.71/t (snippet, `UNVERIFIED`) |
| Europe and Korea NCM payables for 2026; NMC Li payable (any region, Sep 2026) | "black mass payables Europe 2026 …" (2 phrasings); "NCM black mass lithium payable September 2026 Fastmarkets"; Benchmark "all-time highs" (paywall); Fastmarkets May 2026 pages | only 2024 values readable; no Sep 2026 NMC Li payable |
| Incremental cost of the Ni/Co circuit per t Li | SMM "ternary hydrometallurgical processing cost"; Mysteel LFP cost guide; Green Chemistry 2025 TEA d5gc02987b (HTTP 403); CRU and Worley LFP pages | no public number |
| Cu realisation of a recycler; Cu per kWh | BatPaC search; no recycler price list | range only (§2) |
| Chinese recycler opex | not pursued (non-goal) | one derived LFP number (§3.4) |
| SMM / Mysteel scrap-battery prices after Nov 2025 | Mysteel weekly reviews 22 Jun, 29 Jun, 13 Jul 2026 (payables and powder only); metal.com Battery-Recycling page (no data); SMM Jan 2026 search snippet (LFP Al-shell pack $2 054–2 409/t, NCM pack $5 630–6 214/t; B−, not used) | Nov 2025 Fastmarkets quote is the latest read |
| E2's "$0–150 per pack" | NPR page read via NHPR [28] | not in the article (§5.2) |

Caveats not stated above: the **VAT basis of the LFP black-mass quote** is not stated (93.7k assumes ex-VAT);
**payables of different years** are combined with Sep 2026 metal prices (§3.3, §4.1).

---

## 7 Sources

Grades as in Conventions.

1. Fastmarkets, "LFP black mass and battery scrap prices surge in China", 21 Nov 2025 (assessments 20 Nov; read twice). https://www.fastmarkets.com/insights/lfp-black-mass-and-battery-scrap-prices-surge-in-china/ (A; = [S16])
2. Tianxia Gongchang Research, China power-battery recycling 2026, via R-C §5.2 [18] (B). https://faxiangongchang.com/en/reports/china-battery-recycling-2026
3. regsurance.com, "Battery EPR fees: what drives cost …", page dated 30 Jan 2026 (2025 rates for France Ecosystem, Bebat, OPEN; read). https://regsurance.com/battery-epr-fees-what-drives-cost-and-how-to-reduce-it-chemistry-weight-collection-obligations-with-real-country-examples-and-rates/ (B−: sole source of the €2.89/kg and the 2025 rates)
4. solarmagazine.nl, "België voert milieubijdrage in voor recycling van thuisbatterij", 12 Jan 2022 (read): **€2.39/kg ex-VAT** for Li-ion home batteries from 1 Jan 2022 (a different, older rate; it does not confirm €2.89). https://solarmagazine.nl/nieuws-zonne-energie/i26253/belgie-voert-milieubijdrage-in-voor-recycling-van-thuisbatterij (B)
5. electrive, "Study highlights potential solutions to economic barriers in battery recycling", 28 Aug 2026 (HHL Leipzig, SAFELOOP; read). https://electrive.com/2026/08/28/study-highlights-economic-barriers-in-battery-recycling (B)
6. ess-news, "Battery recycling remains uneconomic in Europe", 28 Aug 2026 (read). https://www.ess-news.com/2026/08/28/battery-recycling-remains-uneconomic-in-europe/ (B)
7. The Eco Experts, "What happens to dead EV batteries", page updated 29 Oct 2025 (£70/t quote by P. Curran, Lithium Recycling Systems; quote undated; read). https://www.theecoexperts.co.uk/electric-vehicles/what-happens-to-dead-batteries (B−)
8. Battery Design, "What's the value of an old battery pack?", 22 Jul 2026 (read): gives $1.50–2.00/kg without naming Bloomfield. https://www.batterydesign.net/whats-the-value-of-an-old-battery-pack/ (B−; = [S61])
9. ecoticias, "…Colorado passed a law to fix the math…", 29 Jul 2026 (read): carries Bloomfield's 68–91 ¢/lb. https://www.ecoticias.com/en/the-cheapest-and-longest-lasting-electric-car-battery-is-the-one-nobody-wants-to-recycle-and-colorado-passed-a-law-to-fix-the-math-before-those-packs-become-hazardous-waste/35018/ (B−)
10. The Hindu, "The missing link in India's battery waste management", via IAS Gyan, 29 Jun 2026 (read; EPR band 30–100 % of EC, no rates). https://www.iasgyan.in/daily-editorials/the-missing-link-in-indias-battery-waste-management (B)
11. Mondaq, "Navigating India's battery waste regulation" (CPCB EC guidelines Sep 2024; rates not given; read). https://www.mondaq.com/india/waste-management/1547088/navigating-indias-battery-waste-regulation (B)
12. Mysteel, "China lithium-ion battery recycling market 2026 outlook and 2025 review" (read). https://www.mysteel.net/analysis/5113049-china-lithium-ion-battery-recycling-market-2026-outlook-and-2025-review (B)
13. critical-minerals-news.com, nickel price page, 4 Sep 2026 (LME, SMM; read). https://critical-minerals-news.com/nickel-price/ (B)
14. Trading Economics, nickel, 1 Oct 2026 (read). https://tradingeconomics.com/commodity/nickel (B)
15. Trading Economics, cobalt, 30 Sep 2026 (read). https://tradingeconomics.com/commodity/cobalt (B)
16. Trading Economics, copper, 1 Oct 2026 (read). https://tradingeconomics.com/commodity/copper (B)
17. SMM, "[SMM Weekly Review] Hydrometallurgical recycling market this week …", 17 Sep 2026 (read). https://news.metal.com/newscontent/104120803-smm-weekly-review-hydrometallurgical-recycling-market-this-week-black-mass-payables-for-pure-cobalt-and-ternary-fell-steadily-lfp-prices-fluctuated-2026914-2026917 (A; = [S15])
18. Mysteel, "China battery recycling market price review weekly", 13 Jul 2026 and 29 Jun 2026 (read). https://www.mysteel.net/news/5131972-china-battery-recycling-market-price-review-weekly-20260713 ; https://www.mysteel.net/news/5129965-china-battery-recycling-market-price-review-weekly-20260629 (A)
19. SMM, "2026 H1 Lithium Battery Black Mass Market Report" (read; prices and coefficients on the fetched extract, the 1–3 % margins only in a search digest). https://news.metal.com/newscontent/104020905-smm-analysis-2026-h1-lithium-battery-black-mass-market-report (A for prices and coefficients; B− for margins)
20. Fastmarkets, "Global talking points ahead of … Lithium, Battery & Critical Materials 2026", Jun 2026 (read). https://www.fastmarkets.com/insights/global-talking-points-ahead-of-lithium-conference-2026/ (A; = [S17])
21. Fastmarkets, "CIF Asia black mass payables firm in May amid strong demand", May 2024 (read). https://fastmarkets.com/insights/cif-asia-black-mass-payables-firm-in-may-amid-strong-demand (A)
22. Fastmarkets, "Black mass market sentiment turns negative in July amid weaker battery metals prices", Jul 2024 (read). https://fastmarkets.com/insights/black-mass-market-sentiment-turns-negative-in-july-amid-weaker-battery-metals-prices (A)
23. Benchmark, "Seaborne Asia NCM black mass payables reach all-time highs", 11 May 2026 (paywalled; headline only). https://source.benchmarkminerals.com/article/seaborne-asia-ncm-black-mass-payables-reach-all-time-highs (B)
24. Fastmarkets, "Decision to change, clarify Fastmarkets' NCM black mass payables indicators", effective 22 Apr 2026 (read). https://www.fastmarkets.com/insights/decision-to-change-clarify-fastmarkets-ncm-black-mass-payables-indicators/ (A)
25. Mysteel, "A complete guide through LFP battery hydrometallurgical recycling cost", 17 Apr 2024 (read). https://www.mysteel.net/market-insights/5052497-a-complete-guide-through-lfp-battery-hydrometallurgical-recycling-cost (B)
26. ECB euro reference rates: USD 1.1355 per EUR and INR 108.8205 per EUR, 30 Sep 2026 (read). https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html ; https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-inr.en.html (A)
27. Lexplosion, "CPCB issues guidelines for environment compensation … Battery Waste Management Rules 2022" (guideline of 16 Sep 2024; Li-ion, INR/kg of recovered metal; read). https://lexplosion.in/cpcb-issues-guidelines-for-environment-compensation-to-be-levied-for-violation-of-various-provisions-of-battery-waste-management-rules-2022-prescribes-environmental-compensation-in-different-regimes/ (B)
28. NPR, "EV battery recycling has a math problem", 13 Jul 2026, read through the NHPR copy (npr.org page timed out): $1.50–2/kg LFP gate fee attributed to F. Bloomfield (Benchmark Mineral Intelligence); ≥ $2/kg paid for high-value scrap; −$1 800 single-pack quote; no "$0–150 per pack" figure. https://www.nhpr.org/2026-07-13/ev-battery-recycling-has-a-math-problem (B)
- Also used: R-C, R-D, `docs/research/notes/real-world-2026.md` ([S54], [S62], [S64], [S65], [S89]); Fastmarkets, "Six key trends in the battery recycling market", 19 Jun 2023 ($1 500–1 800/t black mass).

## Out of scope (noted, not done)

- The bible's `initPrice.SCRAP` has no Ni+Co term for NMC feed; §4.1 and §4.3 give the coupling for a follow-up engine change.
- A Europe/Korea 2026 payable needs a Fastmarkets or Benchmark subscription (paywalled).
- Reconciling SMM's H1-2026 recovered carbonate (67 kt) with IEA's ≈ 10 kt recycled Li.
- China EoL volumes 2025: Mysteel gives 819 000 t retired (+90.5 %) and 301 668 t recycled (ternary 140 342, LFP 150 732, LCO 10 594); R-C has 820 kt retired and > 400 kt formal; the "recycled" figure is below R-C's formal utilisation. Not reconciled.
