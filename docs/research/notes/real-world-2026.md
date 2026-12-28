# The real lithium chain at the end of 2026, by engine subsystem

Research note R. Written 2026-09-25. Purpose: the real world
beside each engine subsystem. The
engine is meant to simulate the world *continuing from its state at the end of 2026*; the
world bible (`src/worldbible/lithium.ts`) is calibrated to the *start* of 2026, so every section
ends with what moved during 2026.

## Conventions

- **Units.** Tonnes of lithium content (t Li) unless stated. 1 t LCE = 0.1878 t Li; 1 t
  LiOH·H2O = 0.1655 t Li; SC6 = 0.0279 t Li per t of concentrate (the factors of
  `docs/data/lithium-2026-prices-trade-finance.md` §0, "R-D" below). 1 GWh of cells = 100 t Li
  (bible convention, 0.10 kg Li/kWh). $/t Li = $/t goods ÷ factor.
- **FX.** USD/CNY 6.70 (R-D §0: 6.6964 on 22 Sep 2026). Chinese domestic quotes include 13 %
  VAT and are divided by 1.13 before conversion.
- **Confidence.** A = primary source read (company filing, regulator, index publisher's own
  page, IEA/USGS). B = secondary (trade press, or a primary source seen only through a search
  digest). C = derived here, arithmetic shown. `(estimate)` marks a number that no source
  states; the derivation follows it.
- **Reuse.** Four earlier reports in `docs/data/` are cited as `R-A` (mining), `R-B`
  (conversion + cells), `R-C` (demand + recycling), `R-D` (prices, trade, finance), with the
  section. They hold the 2025 actuals; this file adds the decision logic, the 2026 path and the
  end-2026 numbers, and only re-fetches where they are silent or stale.
- **Sources** are numbered `[S1]`… and listed at the end with URL, publisher and date.
- **Bible** = `src/worldbible/lithium.ts` (values of the start-2026 version).

## 0 The state of the chain at the end of 2026, in one table

| Quantity | Start 2026 (bible) | End 2026 (latest print) | Source, conf. |
|---|---|---|---|
| Battery-grade carbonate, China spot, CNY/t incl. VAT | 117 000 (31 Dec 2025, Platts; bible REFINED 78 000 $/t Li) | **133 150** (24 Sep 2026), −15 % m/m; 2026 peak ≈ 199 000 (mid-May); August range 135 600–162 500 | [S13] B, [S14] A, R-D §1a |
| Same in $/t Li ex-VAT | 78 000 | **≈ 93 800** (133 150 / 1.13 / 6.70 / 0.1878) | C |
| Carbonate CIF Asia, $/t LCE | ≈ 14 690 ex-VAT equivalent | **19 750** (2 Sep 2026); 18 160 (10 Aug 2026) | [S12] B, [S11] A |
| Hydroxide CIF Asia, $/t | — | 18 750 (2 Sep 2026) = 113 300 $/t Li; ≈ 5 % below carbonate per t of salt | [S12] B, C |
| Spodumene SC6 FOB Australia, $/t | bible ORE 50 000 $/t Li (= SC6 ≈ 1 395) | **2 254** (2 Sep 2026) = 80 800 $/t Li; 2 000 (10 Aug 2026) = 71 700 | [S12] B, [S11] A |
| ORE / REFINED (both $/t Li) | 0.64 | **0.77–0.86** (80 800 / 105 200 CIF; 80 800 / 93 800 China ex-VAT) | C |
| LFP black mass, CNY per % Li per t | 2 800–3 000 (20 Nov 2025) → bible SCRAP 38 000 $/t Li | **6 050–6 500** electrode grade, 5 250–5 700 battery grade (17 Sep 2026) | [S16] A, [S15] A |
| LFP black-mass Li value / carbonate Li value | 0.63 (Nov 2025, same-day basis, R-D §1a) | **≈ 0.85–0.90** (6 275 × 100 = CNY 627 500 per t Li vs carbonate 134 000 / 0.1878 = 713 500) | C |
| NCM black mass, Ni+Co payable, China | 70–73 % Li payable (Nov 2025) | 74–75.5 % Ni+Co (high-Ni 76–77 %), 17 Sep 2026; USA exw 104–109 % (10 Jun 2026) | [S15] A, [S17] A |
| China weekly carbonate inventory (SMM, revised sample) | ≈ 130–140 kt (old sample; R-D) | **136 800 t** late Sep 2026, 8 weeks of destocking; SMM's Sep-2026 sample revision added ≈ 90–100 kt to the measured stock | [S25] B, [S22] B, [S24] A |
| Lithium demand 2026, Mt LCE | IEA 2025: 1.46 (275 kt Li) | **≈ 2.0–2.1** (SQM > 2.1; Skillings ≈ 2.0; UBS 2025 = 1.70 → 2027 = 2.32); ESS ≈ 30 % of consumption | [S35] A, [S22] B, [S75] B |
| Market balance 2026 | 2025 surplus ≈ 141 kt LCE (S&P) | forecasts span **−80 kt (deficit) to +109 kt (surplus)** LCE | [S28] B, [S75] B |
| China cell output, H1 2026 | 2025: 1 755.6 GWh | **1 068.9 GWh** (+53 % y/y), of which power exports 122.7 GWh, ESS exports 58.6 GWh | [S9] A |
| Global EV sales, H1 2026 | 2025: 21 M | **≈ 9.6–9.9 M** (+2 %): Europe 2.5 M (+27 %), China 4.9 M (−14 %), North America −20 % | [S7] B |
| US BESS installed, H1 2026 | 2025 ≈ 57 GWh (R-C) | **30.8 GWh** (Q2 record 20.2 GWh) | [S8] A |

Reading: 2026 is the first year of the upturn after the 2023–25 bust. Prices doubled between
January 2025 and the May 2026 peak, then gave back a third by late September on restarts,
a resumed Chinese supply and an inventory data revision. Miners earn again; non-integrated
converters and recyclers are squeezed because the ore and the black mass they buy have risen
faster than the chemicals they sell.

---

## 1 Final demand

### (a) How real actors decide

- **EV buyers** respond to purchase price, model availability and subsidies, not to lithium.
  The two demand shocks of 2026 were both policy: the US federal credit ended for cars
  acquired after 30 Sep 2025 (US EV sales −20 % y/y in H1 2026 [S7] B; "sharp decline" [S6] A),
  and China halved its NEV purchase-tax exemption from 1 Jan 2026 (5 % tax, cap RMB 15 000,
  to end-2027 [S46] B) after a year-end 2025 rush (China H1 2026 −14 % [S7]; IEA: stagnant for
  the year while still >60 % of new cars [S6]). Europe +27 % on CO2 targets and cheap models
  [S7]; 90+ countries grew, with Australia, Brazil, India, Korea and Vietnam roughly doubling
  March–June [S6]. IEA's 2026 share forecast: 29 % of global car sales, overall car sales −5 %
  in H1 [S6].
- **Storage buyers** (utilities, IPPs) decide on $/kWh of the AC block and interconnection
  queues. Lithium is ≈ 7 % of the cost of an AC block [S5] B, so a doubling of carbonate adds
  ≈ 7 % to the block — noticeable, not decisive. 314 Ah ESS cell prices rose > 20 % in six
  months to April 2026 [S72] B, partly lithium, partly cell-plant utilisation (> 90 % for
  storage lines while the industry overall runs at 50–55 % [S77] B).
- **Cell makers** pass lithium through with a lag: lithium is 10–13 % of cell cost (R-B §3,
  Fastmarkets 2024); at $19 750/t LCE and 0.10 kg Li/kWh ≈ 0.53 kg LCE/kWh, the lithium
  in a cell costs ≈ $10.5/kWh against an average cell price of ≈ $74–84/kWh (BNEF 2025 [S71];
  2026 estimates ≈ $84 [B, trade blog]) — i.e. 12–14 % (estimate). Pack prices still fell 8 % in
  2025 to $108/kWh "despite rising metal prices" [S71] A.
- **Chemistry substitution is the real elasticity.** LFP took > 55 % of EV GWh in 2025 and
  83.3 % of Chinese installations in June 2026 [S10] B; LFP is 95 % of 2026 ESS deployments
  [S17]. In the 2022 spike, LFP pack prices rose 27 % and LFP cells were 20 % cheaper than
  NMC, which "could have" pushed prices higher had LFP not spread [S80 context, S71 series] B.
  Sodium-ion is the soft ceiling: CATL delivers its first Na-ion storage systems in September
  2026, aims at GWh-scale shipments in 2026 and has a 60 GWh supply agreement with HyperStrong
  [S73] B; it competes only when lithium is dear.

### (b) Key numbers

| Item | 2025 actual | 2026 run-rate / latest | Source, conf. |
|---|---|---|---|
| Lithium demand, world | 275 kt Li (IEA); 263 kt (USGS) | ≈ 2.0–2.1 Mt LCE = 376–394 kt Li (estimate: SQM > 2.1 Mt, Skillings ≈ 2.0 Mt; note these houses count 2025 at ≈ 1.7 Mt LCE = 320 kt Li, above IEA) | R-C §1.1 A; [S35] A; [S22] B; [S75] B |
| Demand growth | +23 % (IEA) | ≈ +20–25 % (estimate from the above) | C |
| Li-ion battery demand | 1.59 TWh (+29 %) | — | [S4] B |
| EV battery deployment | 1 182 GWh | H1 2026 EV sales +2 % → EV GWh growth ≈ +5–10 % (estimate: larger packs, Europe mix) | R-C; [S7] B; C |
| BESS installed, world | 315 GWh (+51 %) [Benchmark] / 330 GWh (IEA) | > 450 GWh forecast 2026; BESS share of Li-ion demand: China 19 %, N. America 26 %, Europe 8 % (2025) | [S5] B; R-C A |
| China battery production | 1 755.6 GWh | H1 2026: 1 068.9 GWh (+53 %); ESS sales 318.1 GWh (+83 %); domestic power installs 335.6 GWh (+12 %) | [S9] A (CABIA via Fastmarkets) |
| Regional demand split (consumption basis) | CN 57 %, EU 18 %, US 11 %, RoW 14 % | 2026 direction: Europe and RoW up, China flat, US down (EVs); storage up everywhere | R-C §1.2 C; [S6][S7] |
| Price elasticity of final demand to lithium | not measurable in 2022–26: EV sales grew 55 % in 2022 at peak prices; 2026 demand swings track subsidies | interpretation | IEA GEO 2023/2026 via R-C; [S6] |
| Contract vs spot, cells | cell prices are quarterly/annual with metal-index pass-through (industry practice, no single source) | — | — |

### (c) Where the bible differs

- `regions.*.elasticity` (0.8–1.2 on PRODUCT price) is unsourced (bible note) and the real
  mechanism is chemistry substitution plus policy, not price. PRODUCT should move ≈ 12–14 % ×
  the lithium move; the bible's refPrice/elasticity pair is the only channel and it is fine as a
  weak one.
- `regions.*.innovation` was fitted to 2025 sales; 2026 has China −14 %, US −20 %, Europe +27 %
  in EVs and storage +40–50 %. A continuation from end-2026 starts from a **different regional
  mix** than the 2025 fit.

---

## 2 Pricing

### (a) How real prices are formed

- **The reference is the GFEX carbonate future** (launched 21 Jul 2023; ± 8 % daily limit;
  position limit 3 000 lots/day for non-hedgers since 28 Jul 2025 [S18] A). In June 2026 it
  traded 347 300 lots/day with 464 800 lots of open interest (1 lot = 1 t; open interest ≈
  465 kt LCE ≈ a quarter of annual demand) and opened to overseas traders on 3 Jul 2026 [S19]
  B. Spot (SMM, Fastmarkets, Benchmark) tracks it within days [S18]. Fastmarkets assessments
  underpin the CME, SGX, ICE and LME contracts [S18]. The exchange steers the market: margin
  hikes at the end of January 2026 preceded a 30 % pullback [S23 digest] B; > 47 000 t sat in
  registered warehouse warrants at one point [S22] B.
- **Contracts are index-linked with a lag.** Albemarle sells ≈ 40 % of its 2026 salt volumes
  under 2–5-year agreements "index-referenced, variable priced", with a **three-month pricing
  lag**, floors on all and ceilings on some; the rest is spot or short-term; spodumene is sold
  "on a market basis" [S29] B. Junior miners use 3–6-month averaging windows, so realised prices
  lag spot by 3–6 months in both directions [S31] B. Example floors: PLS–Canmax 150 kt/yr from
  2026 with a $1 000/t SC6 minimum [S84] B.
- **Spodumene pricing** moved *away* from salts-linked formulas in 2025 (miners refused the
  "roll-back" formulas of 2024; auctions cleared above the implied price; CME spodumene futures
  since Sep 2024) [S83] A. The rule of thumb remains 7–8 t SC6 per t of salt [S83]; in an upturn
  spodumene rises faster than carbonate and the non-integrated converter's margin goes
  negative: mid-2026 purchased-spodumene cash cost ≈ CNY 167 900/t vs carbonate spot
  165 250 [S28] B; already in March 2025 the converter margin was ≈ 0.2 % (R-B §2).
- **Below cost, producers do not stop.** Cuts "did not truly emerge before September 2024",
  two years into the fall; first responses were deferred expansions, then mothballing of
  single plants (Ngungaju, Bald Hill) kept "ready to quickly restart"; Chinese lepidolite can
  resume "in weeks not months" [S78] A. Integrated Chinese cell makers "supported lithium
  production even at low or negative margins to secure feedstock" [S82 digest] B. The trough
  lasted until June 2025 (CNY 59–62 k, R-D); Ganfeng lost CNY 531 M in H1 2025 and Tianqi
  turned a small profit only for the full year [S76] B.
- **Prices react to information as much as to tonnes.** SMM's inventory-sample revision on
  4 Sep 2026 lifted the measured stock to ≈ 175 kt; the active contract fell > 14 % in three
  days [S23] B, [S24] A. Restart *speculation* about Jianxiawo in March 2026 cost ≈ 10 % in a
  day [S21] B (title only; page unreadable).

### (b) The 2022–2026 cycle

| Date | Carbonate, China, CNY/t (incl. VAT) | $/t Li ex-VAT (C) | Event | Source |
|---|---|---|---|---|
| mid-2020 | ≈ 40 000 | ≈ 26 000 | trough of the previous cycle | [S80] B |
| Nov–Dec 2022 | ≈ 575 000–600 000 (all-time high) | ≈ 375 000 | EV demand +65 % in 2022; pack prices +7 % (first rise ever) | [S13] B, [S80] B, [S71] |
| 2023 | fall to ≈ 100 000 by Dec | | lepidolite + African supply, destocking | R-D §1a |
| Nov 2024 | hydroxide $8–9/kg CIF, lowest since 2017 | | curtailments begin (Sep 2024) | [S78] A |
| May–Jun 2025 | ≈ 59 000–62 000 (trough) | ≈ 41 000 | 47 % of chemical capacity loss-making on 2026 cost curve at 2025 prices | R-D; [S27] B |
| 11 Aug 2025 | 80 560 (+8 % limit-up) | | Jianxiawo suspended 9 Aug | [S20] A |
| 31 Dec 2025 | 117 000 | 78 000 (bible REFINED) | | R-D [9] |
| late Jan 2026 | peak of the first leg, then −30 % | | GFEX margin hikes | [S23 digest] B |
| late Mar 2026 | 165 000 (+40 % YTD) | | Zimbabwe suspension (25 Feb), oil spike, NEV expectations | [S47] B |
| mid-May 2026 | ≈ 199 000 (2026 high) | ≈ 131 000 | | R-D §1a B |
| Aug 2026 | 135 600 → 162 500 (24–27 Aug) → 148 300 | | Jiangxi restarts "short of expectations", restocking; then restart hopes, profit-taking | [S14] A |
| 17 Sep 2026 | weekly low 128 000; broke 140 000 | | inventory revision; Bald Hill, Finniss restarts | [S15] A, [S13] B |
| 24 Sep 2026 | 133 150 | ≈ 93 800 | "lowest year-to-date", −15 % m/m | [S13] B |

Amplitude: peak/trough ≈ 10× (2022/2025); 2026 peak/2025 trough ≈ 3.3×; end-Sep 2026 is ≈ 2.2×
the trough and ≈ 1.14× the start of the year.

### (c) Cost curve and who is underwater

| Item | Value | Source, conf. |
|---|---|---|
| Average AISC, all lithium chemicals, 2026 | $5 887/t LCE (+0.8 % y/y) = 31 350 $/t Li | [S27] B |
| Share of chemical capacity loss-making on the 2026 curve at 2025 prices | ≈ 47 % | [S27] B |
| Share of concentrate above the 2025 average SC6 price ($787/t) | ≈ 23 % | [S27] B, R-A §3 |
| Cost archetypes (per t LCE) | brine < $5–8 k; mid hard rock mid-single to low-double-digit k; marginal > $12–15 k | [S28] B (archetypes, no names) |
| Restart threshold, Australian hard rock | SC6 ≈ $1 200–1 500/t "to justify reopening" (estimate quoted by trade press) vs PLS FY27 unit cost $575–625/t FOB | [S22] B, [S30] A |
| At end-Sep 2026 prices | SC6 $2 254 > every Australian operation's cost (R-A §3: 7 550–23 390 $/t Li vs 80 800); marginal loss-maker = non-integrated Chinese converter buying spot spodumene | C from R-A, [S28] |
| Non-integrated converter squeeze | purchased-spodumene cash cost CNY 167 877/t > spot 165 250 (mid-2026) | [S28] B |

### (d) Analysts' price decks (what firms plan on)

| House | Deck | Date | Source |
|---|---|---|---|
| Goldman Sachs | carbonate 2026 $8 900, 2027 $9 100, 2028 $9 500 (pre-rally, since overtaken) | late 2025 | [S75] B |
| UBS | hydroxide 2026 $30 314, 2027 $41 875, 2028 $34 000; demand 1.70 Mt LCE (2025) → 2.32 Mt (2027) | 2026 | [S75] B |
| Morgan Stanley / UBS | 2026 deficit 22–80 kt LCE | 2026 | [S75] B |
| Bank of America | surplus 2026, deficit 2027 | 2026 | [S75] B |
| DISR (Australia) | spodumene and hydroxide "elevated in the near term as inventories are rebuilt, moderating from 2027"; lithium export earnings A$9.9 bn (2025–26) → 13 bn (2026–27) → 10 bn (2030–31) | Jun 2026 | [S38] A (summary page) |
| Trade-press consensus | base $17 000–22 000/t LCE; bear 13 000–17 000; bull 23 000–30 000 | Sep 2026 | [S22] B |
| Trading Economics model | 134 788 CNY end-Q3 2026; 150 980 in 12 months | Sep 2026 | [S13] B |
| BMI forward curve | 3–12-month tenors repriced +$850–2 787/t between June and July 2026 | Aug 2026 | [S11] A |

The spread between houses (Goldman $9 k vs UBS $42 k for 2027) is the honest measure of how
firms "learn prices": they do not converge; investment committees use their own deck.

### (e) Where the bible differs

- REFINED 78 000 → ≈ 94 000–105 000 $/t Li at end-2026 (+20–35 %); ORE 50 000 → 72 000–81 000
  (+45–60 %); SCRAP 38 000 → LFP black mass ≈ 0.85–0.90 × carbonate Li value ≈ 80 000–90 000
  $/t Li (+110–140 %). The ladder's *shape* changed: ORE/REFINED from 0.64 to 0.77–0.86 and
  SCRAP/REFINED from 0.49 to ≈ 0.85. A continuation from end-2026 starts with converters and
  recyclers at zero or negative margin on spot inputs.
- The bible sets ORE and SCRAP "so the chain clears at t=0" (R20). The real chain does not
  clear for every actor at every moment: in September 2026 non-integrated converters run at a
  loss and keep running.

---

## 3 Procurement and routing

### (a) How real actors decide

- **Offtake** is the financing instrument: a bankable 3–10-year offtake (often with a
  prepayment or equity) is the condition for a project loan (Rhyolite Ridge: DOE $996 M loan
  plus Korean LOIs in June 2026 [S41] A; Thacker Pass: GM offtake + DOE $2.23 bn [S40] A;
  Sigma signed $146 M of offtakes on restart, R-A [33]). Volumes are committed; prices float
  on an index with floors/ceilings and a 3-month lag [S29].
- **Integration** is the Chinese answer to the cycle. Tianqi is "100 % self-sufficient"
  (Greenbushes, Zabuye) [S82 digest] B; CATL owns Jianxiawo and Brunp and in 2026 announced a
  CNY 30 bn mining platform ("Times Resource Group") [S82] B; BYD is integrated to LFP cathode
  and cells; Ganfeng runs mine → salt → cell → recycling. Integrated groups run mines at a loss
  to feed converters (see §2). Western integration is by offtake, not ownership (GM–Thacker,
  Tesla's own refinery at Robstown, R-B).
- **Tolling** exists (Chinese converters process Australian concentrate for a fee and return
  the salt) but no public fee series was found; the market's own view is that pricing moved
  from tolling-style "conversion cost + payable" formulas to market auctions in 2025 [S83].
  Gap: tolling fee per tonne.
- **Long-term vs spot.** ≈ 40 % LTAs for Albemarle salts [S29]; spodumene mostly market-based
  and short-term [S29][S83]. Cathode makers in China buy on GFEX-referenced monthly prices;
  downstream "long-term contracts and spot purchases" held inventory stable through the August
  2026 swing [S14] A. Working assumption for the chain as a whole: **roughly half of salt
  volume is under lagged index contracts, half is spot-like (estimate)**.

### (b) Flows and routes 2026 (2025 base in R-D §2)

| Lane | 2025 (R-D) | 2026 update | Source, conf. |
|---|---|---|---|
| Australia → China concentrate | 3.96 Mt = 87 100 t Li | Jun 2026 China spodumene imports 768 kt physical (+33 % y/y, ≈ 72 kt LCE); Australia > 370 kt of it; August "another record high" | [S26] B, [S14 companion] B |
| Africa → China | ZW ≈ 27 000 t Li; Mali 9 400 | Zimbabwe quota-limited from Apr 2026 (6 producers, 10 % export tax, sulphate plants required by 1 Jan 2027); Mali 600–800 kt concentrate ≈ 80–100 kt LCE in 2026, 100 % pre-sold to Chinese owners; Nigeria and South Africa (transit) > 110 kt each in June 2026 | [S47] B, [S37] B, [S26] B |
| Chile → China carbonate | 29 900 t Li | 14 261 t LCE in Aug 2026 (−5 % m/m) plus 16 300 t lithium sulphate (+112 % m/m: SQM's sulphate route) | [S14] A |
| Argentina → Asia | 14 800 t Li to China | exports +113 % in 2026 (June $179 M, +329 % y/y); 2026 output growth ≈ +124 % (BNamericas) | [S36] B |
| China → EU cells | ≈ 10 300 t Li (mass-based) | H1 2026 power-battery exports 122.7 GWh (+50 %), ESS exports 58.6 GWh (+29 %) | [S9] A |
| Black mass | US exports 100 667 t (+49 %); EU exports ≈ 2/3 of ≈ 40 kt tradeable | US export restriction from 27 Aug 2026 (BIS, one year); EU non-OECD export ban since Mar 2025; China imports ≈ 800 t/month Aug–Nov 2025, mostly Malaysia | [S52] B, [S53] B, [S50] B, [S51] A |

Chokepoints (R-D §3 table) unchanged. The Red Sea: container transits through Suez fell 90 %
between Dec 2023 and Mar 2024; Cape traffic +130 %; China–Europe transit +25 %; rates up to
$10 000/FEU [S48] B. 2026: carriers returned in steps (Gemini AE5/AE11/AE12/ME2 back via Suez;
CMA CGM, MSC, COSCO too), re-suspended for a while after US–Iran hostilities at the end of
February 2026; Suez container net tonnage Jan–Aug 2026 72.1 Mt, +54 % y/y, still below 2023
[S48] B. Lithium relevance: only CN → EU cells/chemicals and Zimbabwe → China ore touch it; the
tonnage-dominant lanes (AU → CN, CL/AR → Asia) do not.

### (c) Where the bible differs

- Bible traders hold 390/325 t per firm at Singapore/Rotterdam; the real "paper" market is the
  GFEX with ≈ 465 kt of open interest and 47 kt in warrants (§2). Speculative stock is not a
  hub feature; it is Chinese onshore inventory in the hands of traders, converters and cathode
  plants.
- The bible has no contract layer: every tonne is sold at the posted price of the tick.

---

## 4 Production

### (a) How real actors decide

- **Run, curtail, idle.** A mine runs while spot > cash cost; below it the owner first cuts
  capex and high-cost pits, then idles one plant (Ngungaju, Bald Hill) and keeps the other
  running; full closure only when cash cost cannot be covered (Mt Cattlin, end of mine life)
  [S78] A, R-A §2. A plant is put in care & maintenance, not scrapped: restart took ≈ 2 months
  from decision (Bald Hill, announced May 2026, first concentrate July 2026, R-A §2 [14]).
  **Restart requires more than spot > cost**: trade press quotes SC6 $1 200–1 500 as the
  threshold ([S22] B) against a $575–625 FOB unit cost — the gap is ramp cost, contract cover
  and the expectation that the price persists (interpretation).
- **Converters** schedule on margin per product: carbonate strong (LFP), hydroxide plants
  idled (Kemerton T1 idled 11 Feb 2026 "recent lithium price improvements alone are not enough
  to offset the challenges facing Western hard-rock lithium conversion"; feed redirected
  "through other production channels" [S33] A; POSCO lines idled Dec 2025, R-B §1a). Chinese
  converters take August maintenance and restart in September (+11 % m/m output planned [S14]).
- **Cell plants** run at ≈ 50–55 % overall but > 90 % on storage lines [S77] B; the MIIT met
  makers in January 2026 "to discuss optimizing capacity management" and China froze new
  factory approvals in 2026 [S77] B, [S80] A; the number of firms with meaningful installations
  fell to 30 in February 2026 and the top 10 hold 94 % [S77] B.

### (b) Utilisation, curtailments, restarts, inventories

| Stage | 2025 | 2026 | Source, conf. |
|---|---|---|---|
| Mines, Australia | idle at start: Bald Hill, Ngungaju, Mt Cattlin (≈ 8 400 t Li/yr idle + Mt Cattlin) | Bald Hill restarted Jul 2026; Ngungaju restarted Jul 2026; Core Finniss restarting (cited as a price pressure in Sep 2026); Mt Cattlin no lithium restart. Greenbushes FY26 1 410 kt (CGP3 fire June 2026, ≈ 7 weeks offline, guidance 1 375–1 425 kt held); PLS FY26 sales 891.6 kt (+17 %), FY27 guidance 1 030–1 100 kt; Kathleen Valley FY27 390–440 kt (100 % underground) | R-A §2 A; [S13] B; [S34] A/B; [S30] A |
| Mines, China (lepidolite) | Jianxiawo idle from 9 Aug 2025 (≈ 65 kt LCE/yr nameplate; 7–8 kt LCE/month); 8 Yichun projects = > 80 % of lepidolite | permit reissued 29 Jun 2026 (valid to 27 Feb 2028) but still idle 8 Aug 2026 pending environmental approval; Benchmark cut its 2026 output estimate 62.5 → 32 kt LCE; other Jiangxi restarts "short of expectations" in August | [S21] B, [S14] A |
| Mines, brine | CL 56 kt Li, AR 23 kt | SQM Q1 sales 69 kt LCE (+25 %), Q2 record > 84 kt, 2026 guidance +15 %; Argentina +124 % (Cauchari-Olaroz 9 660 t LCE in Q1 at ≈ nameplate) | [S35] A, [S36] B |
| Mines, Brazil | Sigma idle Oct 2025 | mining resumed Feb 2026, controlled ramp in Q1 | [S17] A |
| Mines, Africa | ZW 28 kt Li; ML 9.4 kt | ZW: exports suspended 25 Feb – Apr 2026, quotas after; Mali 600–800 kt concentrate | [S47] B, [S37] B |
| Hard-rock curtailments outstanding | — | ≈ 500 kt (concentrate) "across delayed/offline operations" | [S22] B |
| Converters, China | 75 % of world chemicals (IEA) | carbonate output Aug 2026 46 701 t (+3 % m/m, +56 % y/y; ≈ 560 kt LCE/yr annualised = 105 kt Li carbonate alone); Sep +11 % m/m | [S14] A/B |
| Converters, ex-China | Kwinana 35–46 % of nameplate; Kemerton T2 idle; Covalent ramping (R-B) | Kemerton T1 idled Feb 2026; POSCO Gwangyang lines idled Dec 2025; AMG Bitterfeld to design capacity 2H 2026; Tesla Robstown operating Jan 2026 | [S33] A; R-B |
| Cell plants | China ≈ 53 % (1 756 / ~3 300 GWh) | 50–55 % overall; storage > 90 %; planned ≈ 5 000 GWh implies < 40 % | [S77] B |
| Recyclers (material recovery) | 15–25 % (R-C §6.1) | feedstock-starved: Western black-mass volumes "peaked Q3/Q4 2025 and significantly declined in 2026" | [S17] A |
| Inventory, China carbonate (SMM weekly) | ≈ 130–140 kt (old sample) | 136 800 t late Sep 2026, −4 % vs 7 Aug (142 400), 8 weeks of destocking; Mysteel sample 162 450 t; Benchmark chemicals 92 700 t LCE end-Aug (−10 % YTD; the usual H1 build did not happen) | [S25] B, [S22] B, [S26] B |
| Days of stock | — | downstream material plants 15–16 days (was ≤ 14); China carbonate stock ≈ 7–8 weeks of Chinese carbonate consumption (estimate: 137 kt / ≈ 75–85 kt per month) | [S25] B; C |
| Global inventories | — | ≈ 350 kt LCE "frequently quoted" (unverified aggregate) | [S28] B− |

### (c) Where the bible differs

- The bible runs every segment at 0.85 of capacity and has no idle state (R14). At end-2026
  the real fleet has ≈ 3 kt Li/yr more Australian capacity running (Bald Hill, Ngungaju,
  Finniss), Jianxiawo still idle, Kemerton fully idle, and Chinese carbonate output ≈ 56 %
  above August 2025.
- No inventories in the bible (R15). The real chain carries ≈ 7–8 weeks of carbonate in China
  plus 15–16 days downstream, and prices move on the *change* of that stock.

---

## 5 Investment and entry

### (a) How real actors decide

- **Feasibility convention**: after-tax NPV at 8 % and an IRR well above WACC (Thacker Pass
  IRR 21 % at $24 000/t LCE; SQM 8.8 %; Albemarle WACC ≈ 10 %; R-D §4c). Boards approve at a
  long-term price deck (§2d), not at spot: Thacker's 2025 reserve update used $24 000/t while
  spot was $10 000 [R-D]; Goldman's $9 000 deck would sanction almost nothing.
- **Lead times**: decision → first product 2.5–4 y hard rock, 3.5–5 y brine/DLE/clay, + 1–3 y
  ramp; discovery → production > 16 y (R-A §4, IEA). Converters 1–1.5 y in China, 2.7–4 y in
  the West (Tesla Robstown May 2023 → Jan 2026; R-B §2). Cell plants 7–12 months in China,
  33–41 months in Europe (R-B §3). Recyclers 1–3 y in China (R-C §6.5).
- **The 2024–2026 cycle in capex**: critical-minerals investment −9 % in 2025, lithium
  companies −40 %, lithium exploration −45 % [S39] A (IEA). Deferrals: Albemarle stopped growth
  projects (2024), Liontown deferred the Kathleen Valley expansion, Umicore pushed its 150 kt
  recycling plant to ≥ 2032, BASF halted its Tarragona refinery [S56] B, [S78] A. 2026 FIDs
  and pre-FIDs on the upturn: Mt Holland +380 ktpa (FID 22 Jul 2026, first output 1H 2030,
  R-A §4), Rhyolite Ridge FID 2H 2026 (first production 2029) [S41] A, PLS P2000 pre-FID
  A$175 M [B, trade press], NAL expansion PFS Sep 2026 (R-A), Cauchari-Olaroz Stage 2 (RIGI
  filed Dec 2025, R-A), CATL CNY 30 bn mining platform [S82] B.
- **The state co-invests.** US: DOE loans Thacker $2.23 bn (first draw $435 M Oct 2025) plus a
  **5 % equity stake in Lithium Americas and 5 % of the JV** (warrants, announced 30 Sep 2025, first draw $435 M) [S40] A; ioneer
  $996 M (closed Jan 2025) [S41]; Glencore/Li-Cycle $475 M "near final approval" [S59] B;
  **Project Vault** (EO 2 Feb 2026): $12 bn stockpile, $10 bn EXIM direct loan + $2 bn private,
  all 60 USGS critical minerals, lithium among initial priorities; EXIM $400 M LOI for Arkansas
  lithium [S43] B. EU: CRMA first list 47 strategic projects (Mar 2025) + 13 abroad (Jun 2025);
  second call closed 15 Jan 2026 with 161 applications (95 EU, 66 outside; 75 battery-chain),
  selection still pending in Sep 2026 [S42] A/B; "EU Battery Booster" €1.5 bn [S17] A. China:
  policy steers the other way in 2026 — capacity-management talks (Jan 2026) and a freeze on
  new cell-factory approvals [S77][S80]; Yichun licence review (R-A §5).

### (b) Key numbers

| Item | Value | Source, conf. |
|---|---|---|
| Capex intensity, mine | hard rock 56–63 k $/(t Li/yr); brine 74–247 k; clay 390 k (bible blend 98.8 k → 5.2 M per t/wk) | R-A §4 C; bible |
| Capex, converter | China 13.6 k (2016–18); ex-China 61.5–302 k $/(t Li/yr) | R-B §2 B |
| Capex, cell plant | China $31–72 M/GWh; West > $100 M/GWh; world avg $80/kWh-yr | R-B §3, R-D §4a |
| Capex, recycler | China 41–160 k; West 300–650 k $/(t Li/yr) | R-C §6.5 |
| Hurdle | NPV8; IRR ≈ 20 %+ for greenfield sanction | R-D §4c |
| Lithium capex change 2025 | −40 % (lithium specialists); battery metals capex −20 %+; exploration −45 % | [S39] A |
| 2026 sanction price | SQM sells at $18/kg (Q1 2026) and raises volumes; Argentina projects at nameplate; decks $17–22 k base | [S35] A, [S22] B |

### (c) Where the bible differs

- The bible's `finance.hurdleRate` 0.09 and `paybackWindow` 520 (unsourced) are consistent
  with NPV8/IRR-20 practice only if entry is evaluated at a *long-term* price, not the spot of
  the tick. Real firms use a deck; the bible's founders use the current posted price.
- State co-investment (loans at sovereign cost, equity, stockpile purchases) is a lever that
  changes the hurdle for specific projects; the bible has subsidies per t only.

---

## 6 Exit

### (a) What real firms do when cash-negative

Order of moves, from the 2023–26 record: (1) cut capex and exploration (2024, −40 % [S39]);
(2) high-grade and defer expansions; (3) idle one plant, keep the other (Ngungaju late 2024,
Bald Hill Nov 2024, Kemerton T2 2024 → T1 Feb 2026); (4) care & maintenance of the whole
asset (Mt Cattlin Jul 2025, Sigma Oct 2025, Jadar Nov 2025 — the last for permits, not cash);
(5) sale or bankruptcy, in which the *asset survives*: Li-Cycle (Ch. 11 May 2025) → Glencore
(≈ $40 M for a $960 M hub, R-C §6.5; construction not yet resumed in early 2026 [S59]);
Northvolt (Mar 2025) → Lyten (Feb 2026, restart 2H 2026) and Revolt Ett recycling → Lyten
(Mar 2026) [S57] B; Lithion (Nov 2025), Ascend Elements (Apr 2026), Morrow, Viridian (2026)
[S17] A. Scrapping of lithium assets was not observed in the cycle; Umicore's plan was
delayed, not cancelled [S56].

### (b) Time horizons

| Asset | Idle from | Back | Duration | Source |
|---|---|---|---|---|
| Bald Hill (AU) | Nov 2024 | Jul 2026 | ≈ 20 months; ≈ 2 months decision → product | R-A §2, [S32] |
| Ngungaju (AU) | late 2024 | Jul 2026 | ≈ 20 months | R-A §2 [16] |
| Sigma Grota do Cirilo (BR) | Oct 2025 | Feb 2026 | ≈ 4 months | [S17] A |
| Jianxiawo (CN) | 9 Aug 2025 | not by Sep 2026 | > 13 months, permit-bound | [S21] B |
| Kemerton T2 / T1 (AU) | 2024 / Feb 2026 | none announced | "preserves optionality" | [S33] A |
| Mt Cattlin (AU) | Jul 2025 | none | end of life | R-A §2 |
| Jadar (RS) | Nov 2025 | none | permits | R-A §4 |
| Li-Cycle Rochester (US) | Oct 2023 (construction paused) | not by early 2026 | > 2.5 years, new owner | [S59] B |
| Lepidolite restart (CN) | — | — | "weeks not months" | [S78] A |
| Idled project restart, generic | — | — | 2–5 years for "heavily scaled-back projects" | [S28] B |

### (c) Where the bible differs

- Bankruptcy in the engine deletes capacity (a founder may later re-enter from the template).
  In reality capacity survives a bankruptcy at a lower capital base and restarts within
  months once prices recover; the *owner* changes, not the asset.
- The engine has no "idle" state with a cheap, fast restart; a firm either produces or dies.

---

## 7 Learning

### (a) Cost curves and experience rates

| Technology | Rate per doubling of cumulative output | Source, conf. |
|---|---|---|
| Li-ion cells / packs | 18 % (BNEF); 16 ± 3 % (Nykvist 2019); 20–25 % historical; one 2025 study 20–27 % (all cells), 24–31 % (cylindrical) | [S74] B (digests; primary papers not read) |
| Battery pack price path | $151/kWh (2022, first rise) → $108 (2025, −8 %) | [S71] A |
| Cell conversion cost (excl. materials) | China $13/kWh, US $17, Germany $22 | R-B §3 (BCG) A |
| Chinese conversion (spodumene → carbonate) | RMB 25 000/t LCE (early 2025); acid share of cost 3 % → > 11 % Jan–May 2026 (sulphuric-acid shock, IEA) | R-B §2 |
| DLE | adsorption DLE commercial in Argentina and China (Eramet Centenario, Rio Rincon under construction); capex high, sorbent-specific; "financing the biggest hurdle" — no published learning rate | [S-DLE] B (IDTechEx / RFF digests) |
| Recycling | no published learning rate (R-C §6.6); CRU: profitability hinges on > 94 % Li recovery and energy (≈ 30 % of opex) | R-C; [S60] B |

### (b) How firms learn prices

- They do not: the 2027 decks span $9 k (Goldman) to $42 k (UBS) [S75]. Firms buy price
  forecasts from Benchmark, Fastmarkets, SMM, Wood Mackenzie, CRU, S&P; the exchanges give a
  forward curve to 12 months that "repriced most sharply across the three-to-12-month tenors"
  when spot moved [S11] A. Realised contract prices lag spot 3–6 months [S29][S31], so a
  firm's P&L teaches it last quarter's price.
- Restart and sanction decisions cite a *threshold* (SC6 $1 200–1 500 [S22]; incentive
  carbonate $11–15/kg for LFP recycling [S60]) rather than a forecast.

---

## 8 Recycling and scrap

### (a) How real actors decide

- **Feedstock is the constraint, not capacity.** Pre-treatment capacity ≈ 4 Mt/yr and
  material recovery > 2 Mt/yr "considerably exceed available feedstock" (IEA, R-C §6.1);
  China's white-list plants ran at ≈ 15 % in 2024 (R-C §6.1). In 2026 the West's black-mass
  volume "probably peaked in Q3/Q4 2025 and has significantly declined … due to feedstock
  availability" [S17] A. Recyclers therefore compete on **payables**, the share of contained
  metal value they pay for black mass; payables went above 100 % of metal value in the US in
  June 2026 [S17] and Fastmarkets calls the highs "unprecedented" [S17 digest].
- **A recycler is a price-taker on both ends.** Revenue = metal prices × recovery; input =
  payable × metal prices (+ freight, + gate fee when negative). Margin = (1 − payable) × metal
  value − processing cost. Korean buyers "expect negative refining margin when buying above
  60 % payables for nickel and cobalt including lithium" (Sep 2023) [S64] A; sulphate output
  is discounted 10–20 % to index metals [S64]. For LFP there is little metal value: North
  American recyclers **charge a gate fee of ≈ $1.50–2.00/kg** for LFP scrap while paying ≈
  $2/kg for NMC/NCA/LCO scrap [S61] B−; CRU: open-market LFP recycling is unprofitable in
  Europe, closed-loop (feedstock at zero cost from an OEM) is viable; the incentive carbonate
  price is $11–15/kg [S60] B. Worley: European LFP recycling adds ≈ $3.9/kWh to a battery
  ($273 per 70 kWh pack; $16 per pack if only the 6 % mandate is met) [S60] B.
- **Where the scrap comes from.** Production scrap was 73 % of recyclable feedstock in 2023
  (EOL 27 %); 2033 forecast EOL 59 % [S62] A (Fastmarkets, 2023); "almost half" of North
  America's scrap pool and "a third" of Europe's is gigafactory waste (May 2025) [S63] A;
  IEA: production scrap still 2/3 of feedstock in 2030 (R-C §5.1). Gigafactory scrap rate 5 %
  standard, up to 30 % in ramp-up [S62]. Consequence: recycling volume follows *cell
  production* (China 1 069 GWh in H1 2026, +53 %), not the fleet.
- **Who survives.** China: Brunp (CATL; > 500 kt capacity; Foshan expanded to 120 kt incl.
  an LFP line Oct 2025; Yichang LFP project CNY 1.07 bn, R-C §6.5), GEM (300 kt), Huayou
  (≈ 65 kt input in China, JV with POSCO in Korea, CAM in Hungary [S54] A) — integrated into
  cathode groups that value the feedstock security. West: Redwood pivoted to storage systems
  from second-life packs and cut 10 % of staff (Apr 2026) because "input challenges" starve
  recycling; Series E $425 M at > $6 bn (Jan 2026) [S58] B; Li-Cycle → Glencore [S59];
  Ascend Elements bankrupt Apr 2026, Lithion Nov 2025 [S17]; Europe: Umicore delayed to
  ≥ 2032, BASF's 15 kt/yr Schwarzheide black-mass plant commercial since Jun 2025 [S56] B,
  SungEel (spokes in HU/PL, hubs in Korea) plans EU hydromet because exports are restricted
  [S54] A, Revolt Ett → Lyten [S57], Morrow and Viridian bankrupt 2026 [S17].

### (b) Key numbers

| Item | Value | Source, conf. |
|---|---|---|
| Recycled lithium output, world | ≈ 10 kt Li (2025, ≈ 3.5–5 % of supply); 2 kt (2021), 7 kt (2024) | R-C §6.2 A/C |
| Global black mass 2026 | LFP 256 kt = 30 % of global → total ≈ 850 kt (estimate: 256 / 0.30) | [S17 digest] B; C |
| EOL Li-ion batteries, world | ≈ 900 kt (2025), +25 %/yr (market-research digest) | [S-EOL] B− |
| China retired power batteries | 450–1 040 kt (2025; formal channel > 400 kt) | R-C §5.1 B |
| EOL share reaching recyclers, world | ≈ 50 % (stored, hoarded, reused, dumped) | R-C [16] B (2019) |
| Production scrap share of feedstock | 73 % (2023, world); ≈ 50 % NA, ≈ 33 % EU (2025) | [S62] A, [S63] A |
| Black mass payables, NCM Ni+Co | China 74–75.5 % (17 Sep 2026); China compliant 79–84 % vs non-compliant 70–75 % (Q3 2025); USA exw 104–109 % (Jun 2026) vs 72–77 % a year earlier; Europe exw 55–62 % (Nov 2024); Korea CIF 65–70 % (Sep 2023) | [S15] A, [S65] A, [S17] A, [S54] A, [S64] A |
| Black mass Li payable, NCM | 70–73 % DDP China (Nov 2025); Korea CIF 4–5 % (2023: lithium was hardly paid) | [S16] A, [S64] A |
| LFP black mass, China | 2 800–3 000 CNY/% Li (Nov 2025) → 6 050–6 500 (electrode) / 5 250–5 700 (battery) on 17 Sep 2026, −300 w/w with carbonate | [S16] A, [S15] A |
| LFP black mass as share of carbonate Li value | 0.63 (Nov 2025) → ≈ 0.85–0.90 (Sep 2026) | C (§0) |
| Hydromet processing cost | $1 500–1 800 per t black mass (2023) | [S62] A |
| LFP hydromet margin at Sep-2026 China quotes (estimate) | revenue ≈ $3 460/t black mass (3.5 % Li × 0.94 × $19 750 / 0.1878) − black mass ≈ $3 280/t (3.5 × 6 275 CNY / 6.70) − processing ≥ $1 500 → **negative ≈ −$1 300/t** unless processing < $200/t; consistent with "recyclers expecting negative margin above 60 % payables" | C from [S15][S12][S62][S64] |
| Recycler capacity, China / EU / US | ≈ 90 % / < 2 % / < 1 % of material recovery (2025) | R-C §6.1 A |
| Utilisation | China white-list ≈ 15 % (2024); world 15–25 % (2025); 2026 lower in the West (feedstock decline) | R-C; [S17] |
| EU black mass | ≈ 40 kt/yr tradeable vs 13 kt declared hydromet capacity; ≥ 2/3 exported (Korea, SE Asia), ≈ €150 M/yr; EU scrap 96 kt (2024) → 252 kt in five years | [S53] B, [S54] A |
| US black mass exports | 100 667 t (2025, +48.7 %); BIS export restriction from 27 Aug 2026 for one year (sales must go to US buyers unless excepted) | [S52] B |
| China black-mass imports | allowed from 1 Aug 2025 (standard: Ni+Co ≥ 25 %, Li ≥ 3.5 %, fluoride limits); ≈ 800 t/month Aug–Nov 2025; MFN 6.5 %, provisional 3 % in 2026; Malaysia the main origin | [S50] B, [S51] A |
| Collection cost, China | compliant > CNY 3 000/t of batteries ≈ $32 000/t Li; informal ≤ 1 500 | R-C §5.2 B/C |
| Disposal / processing cost, generic | ≈ £70 ($90) per t of batteries (industry quote); no landfill tariff series found | [S-EOL] B− |
| EPR fees, EU | producers finance collection, transport and treatment (Art. 56); per-kWh fee schedules not published; German register fee €16.40 per brand/type | [S89] B |
| Leakage | > 800 000 used cars/yr exported from the EU; ≈ 3.5 M vehicles/yr "disappear" from EU roads; Africa loses €295–409 M/yr of EPR fees | [S68] A/B |
| Recovery yield | hydromet up to 93–96.5 %; EU floor 50 % (end-2027), 80 % (end-2031) | R-C §6.3 |
| EU Battery Regulation | recycled Li content 6 % (18 Aug 2031), 12 % (2036); collection 63 % portables (2027), 73 % (2030); recycled-content calculation delegated act in consultation 12 Aug 2026, adoption planned Q3 2026 (plant-level mass balance) | R-C §7 A; [S66] B |
| Second life vs recycling | Redwood: retired EV packs with good state of health go to BESS, not to recycling [S58]; IEA: reuse ≈ 10 % of storage demand by 2050 (R-C §4) | B/A |

### (c) Where the bible differs

- Bible SCRAP 38 000 $/t Li was chosen so that recyclers clear (R20). End-2026 black mass
  costs ≈ 0.85–0.90 × the Li value of carbonate; a recycler at `unitCost` 25 000 + 0.88 ×
  94 000 / 0.82 ≈ 126 000 > REFINED 94 000 would not run in the engine — and in reality it
  runs at a thin or negative margin because the alternative is an idle plant and a lost
  feedstock relationship (integrated Brunp/GEM/Huayou), or it charges a gate fee (LFP, NA).
- The bible's recyclers buy scrap at a region's posted price that drifts on its own; real
  black mass is quoted as a **payable on the metal index**, so its price moves one-for-one
  with carbonate and the recycler's spread is what is negotiated.
- Production scrap: the bible routes 10 % of cell intake to scrap (R10). Real mature rate is
  ≈ 5 %, ramp-up up to 30 %; production scrap is ≈ half to three-quarters of feedstock — the
  order of magnitude is right, and it should scale with the +53 % cell output of 2026.
- Feedstock leakage: about half of EOL never reaches a recycler; used-car exports carry EU
  batteries to RoW. The bible has `collectionRate` 0.20–0.50 and a landfill sink; the
  cross-region leak (EU → RoW) is not represented.

---

## 9 Policy levers (in force or scheduled, 25 Sep 2026)

| Jurisdiction | Measure | Status / dates | Source, conf. |
|---|---|---|---|
| Zimbabwe | raw ore export ban (Dec 2022); concentrate export **suspension 25 Feb 2026** (all raw minerals and lithium concentrate, cargo in transit included); **quota regime from Apr 2026**: 6 approved producers, 10 % (reports: 10–16 %) export tax, written commitment to sulphate plants before 1 Jan 2027; **concentrate ban 1 Jan 2027** | in force | [S47] B, R-A §5 |
| China | technology export catalogue (Li extraction/refining, LFP/LMFP cathode tech) licence-required since 15 Jul 2025 (not suspended); MOFCOM/GAC No. 58 (cells ≥ 300 Wh/kg, cathode/anode materials, equipment) **suspended by No. 70 until 10 Nov 2026** — resumes inside the simulated horizon unless extended; black-mass import standard (Aug 2025) and 3 % provisional tariff (2026); NEV purchase tax 5 % from 1 Jan 2026; capacity-management pressure on cell makers; Yichun licence review | in force / scheduled | [S45] B, R-B §5, [S50] B, [S46] B, [S77] |
| USA | Section 301: 25 % on Chinese EV Li-ion (since 27 Sep 2024) and on non-EV Li-ion (since 1 Jan 2026) plus 3.4 % MFN; IEEPA tariffs struck down 20 Feb 2026; Section 122 10 % (24 Feb – 24 Jul 2026, critical minerals exempt) expired; Section 232 critical-minerals investigation open, tariffs possible late 2026; 30D credit ended 30 Sep 2025; 45X excludes prohibited foreign entities; **Project Vault** stockpile ($12 bn) and EXIM loans; DOE loans + equity (Thacker 5 %); **BIS black-mass export restriction from 27 Aug 2026** | in force | R-D §5, R-B §5, [S44] B, [S43] B, [S40] A, [S52] B |
| EU | Battery Regulation 2023/1542 (recovery floors 2027/2031; recycled content 2031/2036; due diligence postponed to 18 Aug 2027; carbon-footprint declaration after the delegated act; recycled-content methodology Q3 2026); black mass hazardous → no export to non-OECD (Mar 2025); CRMA strategic projects (47 + 13; second round pending); Battery Booster €1.5 bn; CBAM (indirect) | in force / scheduled | R-C §7 A, [S66] B, [S42] B, [S17] A |
| Chile / Argentina | Codelco–SQM Nova Andino (state 70 % of margin 2025–30, 85 % 2031–60); Corfo price-linked royalty (≈ 9 620 $/t Li at LoM prices); Argentina RIGI (25 % tax, export-duty relief) | in force | R-A §5, R-D §4d |
| Stockpiles | US Project Vault (all 60 critical minerals; lithium in the first priorities); China's state reserve buying not documented for lithium in 2026 | [S43] B | |

---

## 10 Market-wide shocks and documented responses (anchors for the model's checks)

| Shock | Immediate price response | Flow response (rerouted vs lost) | Recovery | Source, conf. |
|---|---|---|---|---|
| **2022 demand spike** (EV batteries +65 %) | carbonate ≈ 40 k (mid-2020) → 575–600 k CNY (Nov 2022), ≈ 14×; pack prices +7 % (first rise), LFP packs +27 % | no lost demand: EV sales +55 % in 2022; substitution to LFP (20 % cheaper cells), sodium-ion programmes, OEM equity in mines | price −80 % through 2023; trough Jun 2025, 2.5 years after the peak; supply response (lepidolite, Africa, Argentina) arrived 2023–25 and overshot (surplus 175 kt 2023, 154 kt 2024) | [S80] A, [S71], [S78] A, R-D |
| **Red Sea / Suez, Dec 2023 →** | container rates to $10 000/FEU (WCI Shanghai–Rotterdam $4 774 early Jan 2025, $3 997 Sep 2026, R-D §3) | ≈ 90 % of Suez container transits rerouted via the Cape (+130 % Cape traffic); China–Europe transit +25 %; nothing lost — freight is 3–5 % of cell value on CN → EU (R-D §3); AU/CL → Asia untouched | partial return 2026 (Suez container tonnage +54 % y/y Jan–Aug 2026, still below 2023); re-suspension after Feb 2026 US–Iran hostilities | [S48] B, R-D |
| **Jianxiawo suspension, 9 Aug 2025** (≈ 4 % of world supply; 8–10 % of Chinese carbonate) | +8 % limit-up on day one (80 560 CNY); spot +9 % in a week; → 117 000 by 31 Dec 2025 (+50 %); → ≈ 199 000 by mid-May 2026 (+150 %) with Zimbabwe and demand on top | supply lost, not rerouted: 7–8 kt LCE/month; Benchmark cut 2026 output 62.5 → 32 kt LCE; permit reissued 29 Jun 2026, still idle Aug 2026 | restart speculation alone cut ≈ 10 % (Mar 2026); other Jiangxi restarts "short of expectations" (Aug 2026); no full recovery after 13 months — the shock's *duration* was the unknown | [S20] A, [S21] B, [S14] A, R-D |
| **Zimbabwe export suspension, 25 Feb 2026** (≈ 10 % of world mine supply, all bound for China) | carbonate to 165 000 CNY by late March (+40 % YTD; attribution shared with oil and NEV expectations) | ≈ 7 weeks of lost shipments, cargo in transit seized; then quotas with a 10 % tax; concentrate ban from 1 Jan 2027 forces sulphate plants (Huayou's is running, R-B §1a) — a *routing* change from ore to intermediate, not a loss | prices fell from May on Chinese supply; Zimbabwe's flow resumed under quota | [S47] B, [S13] B |
| **GFEX margin hike, late Jan 2026** (information/rules shock) | −30 % from the January peak | none physical | prices re-rallied to May | [S23 digest] B |
| **Inventory sample revision, 4 Sep 2026** (information shock) | > −14 % in three days; broke 140 000 | none physical | not yet (25 Sep 2026) | [S23] B, [S24] A, [S15] A |
| **Greenbushes CGP3 fire, Jun 2026** (largest mine, new plant) | not separately priced (SMM: "Australian ore sets the floor and upside room") | ≈ 7 weeks of CGP3 output lost; CGP1/2 unaffected; FY26 guidance held | production resumed Aug 2026 | [S34] B |
| **US credit expiry, 30 Sep 2025** (demand shock) | none on lithium (China sets the price) | US EV sales −20 % H1 2026; cells redirected to ESS (LGES, SDI converting lines to ESS) | — | [S7] B, [S17] A |

What "emergent response" looks like in the data: (i) a physical supply shock of ≈ 4–10 % of
world supply moves the Chinese price 8 % in a day and 50–150 % over 4–9 months, with the
*duration* of the outage as the main driver; (ii) trade shocks reroute within weeks and lose
almost nothing; (iii) demand shocks are policy-driven and are absorbed by chemistry mix and
by ESS; (iv) information shocks move prices as much as physical ones; (v) recovery from a
supply shock takes 1–3 years because restarts and new supply overshoot.

---

## 11 Bible vs end-2026: the deltas in one place

| Bible field | Bible (start 2026) | End 2026 | Δ | Basis |
|---|---|---|---|---|
| initPrice.REFINED | 78 000 $/t Li | ≈ 94 000 (China ex-VAT) – 105 000 (CIF Asia) | +20–35 % | §0 |
| initPrice.ORE | 50 000 | 71 700–80 800 | +45–60 % | §0 |
| initPrice.SCRAP | 38 000 | LFP ≈ 80 000–90 000; NCM Li payable ≈ 0.70–0.75 × REFINED ≈ 66 000–79 000 | +75–140 % | §0, §8 |
| initPrice.PRODUCT | 740 000 (cell $74/kWh) | ≈ 840 000 if cells ≈ $84/kWh (B−, trade blog); ESS cells +20 % in H1 2026 | +0–15 % | §1 |
| ORE/REFINED | 0.64 | 0.77–0.86 | | §2 |
| SCRAP/REFINED | 0.49 | ≈ 0.85 (LFP) | | §8 |
| demand (t Li/wk, cells) | 3 062 | ≈ 3 200–3 400 (estimate: +5–10 % EV GWh, +40 % ESS on a 22 % share) | +5–10 % | §1 |
| mines running | idle: Bald Hill, Ngungaju, Mt Cattlin, Jianxiawo, Sigma | Bald Hill, Ngungaju, Sigma, Finniss back; Jianxiawo, Mt Cattlin, Kemerton (T1+T2) idle | | §4 |
| China carbonate output | ≈ 30 kt LCE/month (Aug 2025, implied by +56 %) | 46.7 kt/month (Aug 2026), +11 % in Sep | +56 % | §4 |
| inventories | none (R15) | ≈ 137 kt LCE China carbonate + 15–16 days downstream | | §4 |
| policy clock | — | China No. 58 resumes 10 Nov 2026; Zimbabwe concentrate ban 1 Jan 2027; EU recovery floor 31 Dec 2027; US BIS black-mass rule to 27 Aug 2027 | | §9 |

---

## Implications for the engine (candidate list)

Candidates only; the synthesis decides. One bullet per real mechanism the engine likely
lacks or mis-sizes, with the section that holds the evidence.

1. **Inventories as a state variable.** China holds ≈ 7–8 weeks of carbonate plus 15–16 days
   downstream; prices move on the change in stock and even on a revision of its measurement
   (§4, §10). The bible holds no inventory (R15).
2. **Contract layer with a lag.** ≈ 40 % of salt volume is index-linked with a 3-month lag and
   floors/ceilings; realised prices lag spot 3–6 months (§2a, §3a). All engine trades are
   spot at the posted price.
3. **Black mass priced as a payable on the metal index**, not as an independent posted
   price. The recycler's decision variable is the payable it bids for scarce feedstock; the
   scrap price then moves one-for-one with REFINED (§8). This is the mechanism most likely
   behind "recycled share collapses to 0 %": a scrap price that drifts away from the refined
   price makes recycling flip off instead of running at a thin margin.
4. **Feedstock competition and payables > 100 %.** Recyclers pay above metal value to keep
   plants fed; the binding constraint is scrap availability, not recycler capacity (§8a).
5. **Gate fees for low-value scrap.** LFP scrap has negative value in the West; the recycler
   is paid to take it (§8a). SCRAP price can be negative.
6. **Idle state with a cheap restart.** Care & maintenance costs little, restart takes ≈ 2
   months (mines) to weeks (lepidolite); firms use it before exit (§4, §6). The engine has only
   produce-or-die.
7. **Bankruptcy transfers assets; it does not scrap them.** Li-Cycle → Glencore, Northvolt →
   Lyten: capacity returns at a lower capital base (§6). Engine bankruptcy deletes capacity.
8. **Integrated groups cross-subsidise.** Tianqi/CATL/Ganfeng run mines below cost to feed
   converters and cells (§3a); single-class firms in the engine cannot.
9. **The price ladder is cyclical, not fixed.** ORE/REFINED went 0.55 (2025) → 0.86 (2026);
   converters' margins go negative in upturns while they keep running (§2). The bible fixes the
   ladder so that "the chain clears at t=0".
10. **Restart and sanction thresholds above marginal cost.** SC6 $1 200–1 500 to restart vs
    $575–625 cash cost; sanction at a long-term deck, not spot (§4a, §5a).
11. **Price decks diverge.** Firms plan on forecasts that differ 4× between houses; the
    engine's founders use the current posted price (§2d, §7b).
12. **Demand is policy- and chemistry-driven.** Lithium is 7 % of an ESS block and 12–14 % of
    a cell; final demand barely responds to lithium but responds hard to subsidies; LFP share
    and sodium-ion cap the upside (§1).
13. **ESS as a separate demand class** with its own growth (+50–80 %/yr), LFP-only intensity
    and > 90 % line utilisation while EV lines sit at 50 % (§1, §4).
14. **Production scrap scales with cell output**, ≈ 5 % mature / up to 30 % in ramp-up, and is
    half to three-quarters of recycling feedstock this decade (§8a). The bible's fixed 10 % is
    the right order; it should follow the +53 % of 2026.
15. **Policy-gated scrap trade.** EU non-OECD export ban, US BIS export restriction (Aug 2026),
    China's import standard: black mass moves only where rules allow (§3b, §9).
16. **Cross-region leakage of EOL stock.** Used-car exports and 3.5 M "disappearing" EU
    vehicles move batteries to RoW before end of life (§8b).
17. **Shock duration uncertainty.** Jianxiawo's price effect came from not knowing when it
    would restart; the engine's shocks have known recovery clocks (§10).
18. **Information shocks.** Data revisions and exchange rules moved prices 14–30 % without a
    tonne changing hands (§2a, §10). Expectations, not only balances, set the price.
19. **Speculative stock at the exchange.** GFEX open interest ≈ 465 kt LCE, warrants 47 kt;
    the bible's traders hold 715 t in total (§3c).
20. **Scheduled policy events inside the horizon.** China No. 58 (10 Nov 2026), Zimbabwe
    concentrate ban (1 Jan 2027), EU recovery floors (2027, 2031), recycled content (2031,
    2036), BIS rule expiry (Aug 2027) are dated facts a continuation should carry (§9).
21. **State co-investment** (loans, equity, stockpile purchases) as a lever distinct from
    per-tonne subsidies (§5a).
22. **Regional black-mass payables differ** (Europe 55–62 %, Korea 65–70 %, China 74–84 %,
    USA 104–109 %) because of rules and refining capacity, not chemistry (§8b) — a regional
    price for the same scrap.

## Open questions and gaps

1. Tolling fees per tonne for Chinese conversion of Australian concentrate: not found.
2. A 2026 series of NCM **lithium** payables (SMM reports Ni+Co; Fastmarkets' Li payable
   last read at 70–73 % in Nov 2025).
3. Global black mass tonnage 2025/2026 rests on a Fastmarkets digest (LFP 256 kt = 30 %);
   the full report was not accessible.
4. EPR fees per kWh for EV batteries in the EU and a landfill tariff series: not found.
5. Recycling learning rate: still no published estimate.
6. Regional split of 2026 lithium demand: houses publish totals only; the H1 EV and ESS
   figures are the best proxy.
7. The mid-2026 "purchased-spodumene cash cost above spot" figure comes from a trade blog
   (B−); S&P's converter-margin note (0.2 %, Mar 2025) is the firmer datum.
8. Several pages returned 403 (S&P, mining.com, Bloomberg, Livewire, MinRes); their numbers
   are used only as search digests and marked B.

## Sources

Accessed 2026-09-25 unless noted. R-A/R-B/R-C/R-D = the reports listed in `docs/data/README.md` (accessed
2026-09-22, their own source lists apply).

- [S4] Benchmark Mineral Intelligence, "Global lithium ion battery demand rose 29% in 2025", 15 Jan 2026. https://source.benchmarkminerals.com/article/global-lithium-ion-battery-demand-rose-29-in-2025
- [S5] Energy-Storage.News (Benchmark data), "Global BESS demand jumps 51% in 2025 as installations top 300 GWh", 20 Jan 2026. https://www.ess-news.com/2026/01/20/global-bess-demand-jumps-51-in-2025-as-installations-top-300-gwh/
- [S6] Electrek (IEA data), "IEA: Global EV sales jump 35% in Q2 and 50 countries set records", 29 Jul 2026. https://electrek.co/2026/07/29/477795/
- [S7] Benchmark, "Global EV sales reach 2.0 million units in June 2026", Jul 2026; EV Industry Report, "Global EV market review H1 2026"; iEVChina, "Global EV sales hit 9.9M in H1 2026" (search digests, figures 9.6–9.9 M). https://source.benchmarkminerals.com/article/global-ev-sales-reach-2-0-million-units-in-june-2026 ; https://www.evindustryreport.com/en/articles/ev-market-trends-h1-2026-review-forecast ; https://ievchina.com/data/global-ev-sales-h1-2026-9-9-million-china-us-slow-europe-emerging-grow/
- [S8] SEIA / Wood Mackenzie, "Energy Storage Market Outlook Q3 2026"; Electrek, "The US added a record 20.2 GWh of battery storage in just 3 months", 31 Aug 2026. https://seia.org/research-resources/energy-storage-market-outlook-q3-2026/ ; https://electrek.co/2026/08/31/the-us-added-a-record-20-2-gwh-of-battery-storage-in-just-3-months/
- [S9] Fastmarkets (CABIA data), "China battery production surges 53% in H1 as energy storage demand and exports drive growth beyond EV market", Jul 2026. https://www.fastmarkets.com/insights/china-battery-production-surges-53-in-h1-as-energy-storage-demand-and-exports-drive-growth-beyond-ev-market/
- [S10] CnEVPost, "China battery installations rise 32% in June, LFP share hits record 83.3%", 16 Jul 2026. https://cnevpost.com/2026/07/16/china-battery-installations-jun-2026/
- [S11] Benchmark, "Lithium Price Watch: what the forward curve is telling buyers right now", 11 Aug 2026 (read). https://source.benchmarkminerals.com/article/lithium-price-watch-what-the-forward-curve-is-telling-buyers-right-now
- [S12] Benchmark assessments of 2 Sep 2026 (carbonate $19 750, hydroxide $18 750, SC6 $2 254) as quoted by DiscoveryAlert, "Why lithium's price correction is less bearish than it looks", Sep 2026 (B). https://discoveryalert.com/analysis/lithium-price-correction-september-2026/
- [S13] Trading Economics, Lithium (carbonate 99.5 %, China), read 25 Sep 2026 (price of 24 Sep). https://tradingeconomics.com/commodity/lithium
- [S14] SMM, "[SMM Analysis] August 2026 lithium carbonate market: mid-month rally, end-month retreat amid supply recovery", Sep 2026 (read); SMM, "Spot prices for lithium carbonate rise amid volatility; September production plans up 11 % MoM", 31 Aug 2026 (read); SunSirs / SMM August output 46 701 t (search digest). https://news.metal.com/newscontent/104123733-smm-analysis-august-2026-lithium-carbonate-market-mid-month-rally-end-month-retreat-amid-supply-recovery ; https://news.metal.com/newscontent/104089133-smm-analysis-spot-prices-for-lithium-carbonate-rise-amid-volatility-september-production-plans-up-11-mom
- [S15] SMM, "[SMM Weekly Review] Hydrometallurgical recycling market this week … 2026.9.14–2026.9.17", 17 Sep 2026 (read). https://news.metal.com/newscontent/104120803-smm-weekly-review-hydrometallurgical-recycling-market-this-week-black-mass-payables-for-pure-cobalt-and-ternary-fell-steadily-lfp-prices-fluctuated-2026914-2026917
- [S16] Fastmarkets, "LFP black mass and battery scrap prices surge in China", 21 Nov 2025 (R-D [12]). https://www.fastmarkets.com/insights/lfp-black-mass-and-battery-scrap-prices-surge-in-china/
- [S17] Fastmarkets, "Global talking points ahead of Fastmarkets' Lithium, Battery & Critical Materials 2026 conference", Jun 2026 (read). https://www.fastmarkets.com/insights/global-talking-points-ahead-of-lithium-conference-2026/
- [S18] Fastmarkets, "Lithium carbonate futures contracts and GFEX updates", Jul 2025 (read). https://www.fastmarkets.com/insights/lithium-carbonate-futures-limit/
- [S19] Global Times, "China opens lithium carbonate futures to overseas traders", Jul 2026; Orient Futures, "GFEX lithium carbonate futures" (volume and open interest, June 2026). https://www.globaltimes.cn/page/202607/1365068.shtml ; https://www.orientfutures.com.sg/china-market-access/gfex-lithium-carbonate-futures/
- [S20] Fastmarkets, "China's CATL suspends lithium mining at Jianxiawo lepidolite mine", 11 Aug 2025; energynews, "CATL suspends lithium mine in China: prices surge 8%", Aug 2025; Benchmark, "CATL suspends operations at Jianxiawo". https://www.fastmarkets.com/insights/catl-lithium-mine-suspension/ ; https://energynews.pro/en/catl-suspends-lithium-mine-in-china-prices-surge-8/ ; https://source.benchmarkminerals.com/article/catl-suspends-operations-at-jianxiawo-mine-as-permit-expires
- [S21] Silmaril Media, "CATL's Jianxiawo mine remains idle as of August 8", Aug 2026; "Permit secured, mine still idle", 2026; "One mine, two sessions, 10%: how Jianxiawo restart speculation exposed lithium's single-asset fragility", Mar 2026 (titles and digests; pages not readable); Caixin, "CATL's Yichun lithium mine remains shut as restart awaits permits", 8 Aug 2026. https://silmarilmedia.com/article/catl-jianxiawo-mine-idle-august-2026-permit-saga-lithium-price ; https://www.silmarilmedia.com/article/jianxiawo-restart-speculation-lithium-price-plunge-catl-2026 ; https://www.caixinglobal.com/2026-08-08/catls-yichun-lithium-mine-remains-shut-as-restart-awaits-permits-102472441.html
- [S22] Skillings, "Lithium price forecast 2026: inventory, demand and supply", updated 16 Sep 2026 (read; compiles SMM, Mysteel, Benchmark, broker figures). https://www.skillings.net/lithium-price-forecast-2026-inventory-demand-and-supply/
- [S23] Bloomberg, "Lithium's inventory upheaval confounds industry, hits prices", 8 Sep 2026 (paywalled; search digest); Investing News, "Q1 2026 lithium market: prices double amid supply strain" (GFEX margin hikes, −30 %). https://www.bloomberg.com/news/articles/2026-09-08/lithium-s-inventory-upheaval-confounds-industry-hits-prices ; https://investingnews.com/daily/resource-investing/battery-metals-investing/lithium-investing/lithium-forecast/
- [S24] SMM announcements on the revision of the weekly lithium carbonate inventory data system (launch 4 Sep 2026). https://www.metal.com/announcements/104096229-smm-announcementannouncement-on-the-revision-and-optimization-of-the-smm-weekly-lithium-carbonate-inventory-data-system
- [S25] SunSirs, "Changes of 'lithium' sector after de-stocking for 8 consecutive weeks", Sep 2026 (search digest). https://www.sunsirs.com/commodity-news/petail-26906.html
- [S26] Crux Investor (Benchmark data), "What does China's 10% lithium inventory drop mean for future supply?", Sep 2026; Mysteel, "Africa emerges as a rising force in China's growing spodumene imports", 2026 (search digests). https://www.cruxinvestor.com/posts/what-does-chinas-10-lithium-inventory-drop-mean-for-future-supply ; https://www.mysteel.net/analysis/5101812-africa-emerges-as-a-rising-force-in-chinas-growing-spodumene-imports
- [S27] S&P Global Market Intelligence, "Mine cost outlook 2026", Jan 2026 (403; search digest). https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/01/mine-cost-outlook-2026-inflation-new-supply-reshape-global-mining-landscape
- [S28] Materials Dispatch, "Lithium price forecast 2026: who survives the oversupply?", 2026 (read; secondary compilation, B−). https://www.materialsdispatch.com/en/blog/lithium-price-forecast-2026-who-survives-the-oversupply
- [S29] Albemarle Q1 2026 presentation (7 May 2026) and Q2 2026 earnings call transcript (Sep 2026), via Investing.com / Benzinga digests. https://www.albemarle.com/sites/default/files/q4/attachments/Q12026_presentation.pdf ; https://www.benzinga.com/news/26/09/61838472/albemarle-q2-2026-earnings-call-transcript
- [S30] Pilbara Minerals FY26 results (Sep 2026) via Kalkine / Investing.com / Motley Fool AU digests. https://kalkine.com.au/news/announcements/pilbara-minerals-reports-fy26-record-revenue-of-193-billion-and-5-cent-final-dividend ; https://www.fool.com.au/2026/07/30/pilbara-minerals-posts-record-sales-and-robust-growth-guidance/
- [S31] DiscoveryAlert, "Elevra Lithium spodumene concentrate prices: 2026 market shift" (6-month averaging windows) (B). https://discoveryalert.com/elevra-lithium-spodumene-prices-spot-aligned-revenue-2026/
- [S32] Mineral Resources, "MinRes to restart Bald Hill lithium mine", May 2026 (redirect; R-A [14]). https://www.mineralresources.com.au/news/minres-to-restart-bald-hill-lithium-mine/
- [S33] Albemarle, "Albemarle announces plans to idle its Kemerton lithium hydroxide processing plant", 11 Feb 2026 (read). https://investors.albemarle.com/news-and-events/news/news-details/2026/Albemarle-Announces-Plans-to-Idle-its-Kemerton-Lithium-Hydroxide-Processing-Plant/default.aspx
- [S34] IGO, 4Q26 results presentation, 28 Jul 2026; Australian Mining, "Greenbushes maintains robust production"; SMM, "Fire incident at Greenbushes CGP3", Jun 2026. https://announcements.asx.com.au/asxpdf/20260728/pdf/0723kt2mn6mjyh.pdf ; https://www.australianmining.com.au/greenbushes-maintains-robust-production/ ; https://news.metal.com/newscontent/103946777-SMM-Flash-Fire-Incident-at-Greenbushes-CGP3-CGP1-and-CGP2-Unaffected-FY2026-Production-Guidance-Maintained
- [S35] SQM, 1Q2026 and 2Q2026 earnings releases (SEC 6-K), May and 19 Aug 2026. https://www.sec.gov/Archives/edgar/data/0000909037/000090903726000026/a6-k_1q2026earningsrelease.htm ; https://www.sec.gov/Archives/edgar/data/0000909037/000090903726000034/a6-k_2q2026earningsrelease.htm
- [S36] Lithium Argentina, Q1 2026 results, 12 May 2026; BNamericas, "Argentina's lithium boom set to top 120% growth in 2026"; Buenos Aires Herald on June 2026 exports. https://investors.lithium-argentina.com/news-releases/news-release-details/lithium-argentina-reports-first-quarter-2026-results ; https://www.bnamericas.com/en/analysis/argentinas-lithium-boom-set-to-top-120-growth-in-2026-putting-chiles-crown-on-the-line
- [S37] Mysteel, "Key lithium mining projects in Mali: Goulamina and Bougouni", 2026. https://www.mysteel.net/analysis/5112006-key-lithium-mining-projects-in-mali-goulamina-and-bougouni
- [S38] Australian Government DISR, Resources and Energy Quarterly, June 2026 (summary page read; PDF timed out). https://www.industry.gov.au/publications/resources-and-energy-quarterly-june-2026
- [S39] IEA, Global Critical Minerals Outlook 2026, executive summary and market overview (investment −9 %, lithium −40 %). https://www.iea.org/reports/global-critical-minerals-outlook-2026/executive-summary ; https://www.iea.org/reports/global-critical-minerals-outlook-2026/market-overview
- [S40] Lithium Americas, "Lithium Americas reaches agreement with GM and U.S. DOE regarding first draw on DOE loan", 30 Sep 2025 (first draw $435 M of the $2.26 bn loan; DOE warrants for 5 % of the company and 5 % of the JV; GM offtake extended to up to 100 % of Phase 1 for 20 years); U.S. DOE, "Department of Energy restructures Lithium Americas deal to protect taxpayers and onshore critical minerals", Sep 2025; Lithium Americas, "Unlocking Thacker Pass: GM to contribute $625 million to new JV", Oct 2024 (GM 38 % of the JV, offtake). Correction 2026-09-25 (synthesis S): the earlier entry dated the stake 30 Jan 2026 and cited the Feb-2026 capex-guidance page, which does not contain it. https://lithiumamericas.com/news/news-details/2025/Lithium-Americas-Reaches-Agreement-with-GM-and-U-S--DOE-Regarding-First-Draw-on-DOE-Loan/default.aspx ; https://www.energy.gov/articles/department-energy-restructures-lithium-americas-deal-protect-taxpayers-and-onshore ; https://lithiumamericas.com/news/news-details/2024/Unlocking-Thacker-Pass-General-Motors-to-Contribute-Combined-625-Million-in-Cash-and-Letters-of-Credit-to-New-Joint-Venture-with-Lithium-Americas/default.aspx
- [S41] Mining Weekly, "Rhyolite Ridge lithium/boron project, US – update", 26 Jun 2026; ioneer year-end 2025 release. https://www.miningweekly.com/article/rhyolite-ridge-lithiumboron-project-us-update-2026-06-26 ; https://www.ioneer.com/wp-content/uploads/2025/12/Ioneer_Year_End_2025_Release_FINAL.pdf
- [S42] European Commission, "Strategic projects on critical raw materials gain momentum in second selection round", 19 Jan 2026; Ecomondo, "EU backs 60 strategic projects"; Metalnomist, "EU CRMA strategic projects delay", Aug 2026. https://single-market-economy.ec.europa.eu/news/strategic-projects-critical-raw-materials-gain-momentum-second-selection-round-potential-funding-and-2026-01-19_en ; https://www.metalnomist.com/2026/08/eu-crma-strategic-projects-delay-raises.html
- [S43] PIIE, "Strengthening Project Vault", 2026; CNBC, 3 Feb 2026; Mayer Brown, Mar 2026; Bipartisan Policy Center. https://www.piie.com/publications/policy-briefs/2026/strengthening-project-vault-us-plan-stockpile-critical-minerals ; https://www.cnbc.com/2026/02/03/trump-stockpile-critical-minerals-reserve-project-vault.html
- [S44] Fennemore, "New U.S. tariffs replace expiring Section 122 tariffs"; TariffTax, "Section 122 expires in July" (2026). https://www.fennemorelaw.com/new-u-s-tariffs-replace-expiring-section-122-tariffs/ ; https://www.tarifftax.org/analysis/section-122-what-comes-next
- [S45] HSF Kramer, "China suspends export controls on lithium-batteries and artificial graphite anode materials", Nov 2025; CIRS, 12 Nov 2025. https://www.hsfkramer.com/notes/mining/2025-posts/china-suspends-export-controls-on-lithium-batteries-and-artificial-graphite-anode-materials ; https://www.cirs-group.com/en/chemicals/china-temporarily-suspends-export-controls-on-key-raw-materials-including-rare-earths-lithium-batteries-and-diamond
- [S46] Benchmark, "Purchase taxes on Chinese EVs to increase from 2026"; China Briefing, "China extends NEV tax reduction and exemption policy to 2027". https://source.benchmarkminerals.com/article/purchase-taxes-on-chinese-evs-to-increase-from-2026 ; https://www.china-briefing.com/news/china-extends-nev-tax-reduction-and-exemption-policy-to-2027/
- [S47] MINING.COM, "Zimbabwe to introduce lithium export quotas, sets conditions for resumption of shipments", Apr 2026 (403; digest); FurtherAfrica, "Zimbabwe lithium export ban lifts with strict rules", 14 Apr 2026; Fastmarkets, 25 Feb 2026 (R-A [45]). https://www.mining.com/web/zimbabwe-to-introduce-lithium-export-quotas-sets-conditions-for-resumption-of-shipments/ ; https://furtherafrica.com/2026/04/14/zimbabwe-lithium-export-ban-lifts-with-strict-rules/
- [S48] project44, "The Red Sea crisis"; Atlas Institute, "The Red Sea shipping crisis (2024–2025)"; GEP, "How rerouting is impacting shipping costs"; gCaptain, "Container shipping returns to Suez despite rising Red Sea risks", 2026; Seatrade, "Gemini brings four services back to Red Sea–Suez route", 2026; Maritime Executive, 2026. https://www.project44.com/supply-chain-insights/the-red-sea-crisis-ceasefire-collapse-leaves-red-sea-in-tumultuous-state/ ; https://gcaptain.com/container-shipping-returns-to-suez-despite-rising-red-sea-risks/ ; https://www.seatrade-maritime.com/containers/gemini-brings-four-services-back-to-red-sea-suez-route
- [S50] SMM, "How will the adjustment of import tariffs on black mass starting from New Year's Day affect the recycling market?", Jan 2026; SMM, "Implications of China's black mass import regulations", 2025. https://news.metal.com/newscontent/103748953-smm-analysishow-will-the-adjustment-of-import-tariffs-on-black-mass-starting-from-new-years-day-affect-the-recycling-market ; https://www.metal.com/en/newscontent/103382959
- [S51] SMM, "[SMM Analysis] One year after China reopened black mass imports: what's really changed?", 3 Jul 2026 (read). https://news.metal.com/newscontent/103987659-smm-analysis-one-year-after-china-reopened-black-mass-imports-whats-really-changed
- [S52] The Battery Chronicle (C. Chico), "The U.S. is blocking black mass exports", Aug 2026 (read; cites S&P for 2025 export volumes). https://christopherchico.substack.com/p/the-us-is-blocking-black-mass-exports
- [S53] IFRI, "Europe's black mass evasion", Dec 2024 (PDF not parseable; figures from search digests and dontwasteit.hu briefing). https://www.ifri.org/sites/default/files/2024-12/ifri_gherasim_et_michel_black_mass_december24.pdf ; https://dontwasteit.hu/en/black-mass-exports-eu-te-briefing/
- [S54] Fastmarkets, "Lithium battery recyclers plan new Europe expansions despite tough market conditions", 27 Nov 2024 (read). https://www.fastmarkets.com/insights/lithium-battery-recyclers-europe-expansions/
- [S56] SMM / C&EN, "Umicore and BASF pause battery recycling investments", 2024; BASF, "BASF starts commercial operation of Black Mass plant in Schwarzheide", Jun 2025; Fastmarkets, "BASF halts major recycling project". https://news.metal.com/newscontent/102886242/umicore-and-basf-pause-battery-recycling-investments-to-adapt-to-slower-growth-in-ev-market ; https://www.basf.com/global/en/media/news-releases/2025/06/p-25-112
- [S57] Tech.eu, "Europe's second chance: the rise of a new battery ecosystem", 8 May 2026 (Lyten / Northvolt / Revolt). https://tech.eu/2026/05/08/europes-second-chance-the-rise-of-a-new-battery-ecosystem/
- [S58] electrive, "Redwood Materials pivots to energy storage and cuts 10% of jobs", 22 Apr 2026; Latitude Media on the Google investment. https://www.electrive.com/2026/04/22/redwood-materials-pivots-to-energy-storage-and-cuts-10-of-jobs/
- [S59] Rochester Business Journal, "Onward with Li-Cycle's Rochester Hub, Glencore tells COMIDA", 19 Aug 2025; Waste Dive, Aug 2025; Glencore Li-Cycle page. https://rbj.net/2025/08/19/glencore-rochester-hub-battery-recycling/ ; https://www.glencore.com/what-we-do/recycling/li-cycle
- [S60] CRU, "How can LFP recycling be profitable?", 2025 (read); Worley, "Lithium-iron-phosphate battery recycling: economics & profitability", 12 Jan 2026 (read). https://www.crugroup.com/en/communities/thought-leadership/2025/how-can-lfp-recycling-be-profitable/ ; https://www.worley.com/en/insights/our-thinking/resources/lithium-iron-phosphate-battery-recycling
- [S61] Battery Design, "What's the value of an old battery pack?" (gate fees; B−). https://www.batterydesign.net/whats-the-value-of-an-old-battery-pack/
- [S62] Fastmarkets, "Six key trends in the battery recycling market", 19 Jun 2023 (read). https://www.fastmarkets.com/insights/six-key-trends-battery-recycling-market/
- [S63] Benchmark, "In charts: comparing the European and North American black mass markets", 7 May 2025 (read). https://source.benchmarkminerals.com/article/in-charts-comparing-the-european-and-north-american-black-mass-markets
- [S64] Fastmarkets, "Asia black mass payables under more pressure from thin battery metal margins", 22 Sep 2023 (read). https://www.fastmarkets.com/insights/asia-black-mass-payables-under-more-pressure-from-thin-battery-metal-margins/
- [S65] Benchmark, "Q3 2025 black mass price review: China lifts black mass import restrictions", 2025 (read). https://source.benchmarkminerals.com/article/q3-2025-black-mass-price-review-china-lifts-black-mass-import-restrictions
- [S66] Foresight / APA Engineering / Resource Media on the draft delegated regulation for recycled-content calculation (consultation 12 Aug 2026); JRC study JRC146717. https://www.useforesight.io/news/eu-battery-recycled-content-methodology ; https://publications.jrc.ec.europa.eu/repository/handle/JRC146717
- [S68] European Commission, End-of-life vehicles Regulation page (3.5 M vehicles/yr untraced); WEF, "Why used car exports to Africa are a development opportunity", Jan 2023; EEB / New Leaf on EPR fee losses (Aug 2025). https://environment.ec.europa.eu/topics/waste-and-recycling/end-life-vehicles/end-life-vehicles-regulation_en ; https://www.weforum.org/stories/2023/01/used-car-exports-to-africa-development-opportunity-davos-2023/
- [S71] BloombergNEF, "Lithium-ion battery pack prices fall to $108 per kilowatt-hour, despite rising metal prices", 9 Dec 2025; BNEF, "…rise for first time to an average of $151/kWh", Dec 2022. https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour-despite-rising-metal-prices-bloombergnef/ ; https://about.bnef.com/insights/commodities/lithium-ion-battery-pack-prices-rise-for-first-time-to-an-average-of-151-kwh/
- [S72] ESS News, "China's 314 Ah storage cell prices climb more than 20% in six months", 22 Apr 2026 (R-D [15]). https://www.ess-news.com/2026/04/22/chinas-314-ah-storage-cell-prices-climb-more-than-20-in-six-months/
- [S73] CarNewsChina, "CATL to deliver first sodium-ion storage systems in September as material costs halve", 5 Jun 2026; Electrek, 22 Apr 2026; S&P AutoTechInsight. https://carnewschina.com/2026/06/05/catl-to-deliver-first-sodium-ion-storage-systems-in-september-as-material-costs-halve/ ; https://electrek.co/2026/04/22/catl-launching-sodium-ion-batteries-evs-2026/
- [S74] Ziegler & Trancik, "Re-examining rates of lithium-ion battery technology improvement" (arXiv 2007.13920); Nykvist et al. 2019 (16 ± 3 %); BNEF 18 % (Full Stack Economics digest); ScienceDirect, "Variability of technology learning rates" (2025). https://arxiv.org/pdf/2007.13920 ; https://www.fullstackeconomics.com/p/untitled-2 ; https://www.sciencedirect.com/science/article/pii/S2666792425000460
- [S75] Reuters via TradingView, "Goldman Sachs sees lithium prices declining in 2026 to $8,900 per metric ton"; BigGo Finance, "UBS sharply upgrades lithium price outlook"; Proactive, "Lithium faces surplus but deficit likely by 2027, says Bank of America"; Skillings, "Critical minerals 2026 outlook" (MS/UBS deficit). https://www.tradingview.com/news/reuters.com,2025:newsml_FWN3V5149:0-goldman-sachs-sees-lithium-prices-declining-in-2026-to-8-900-per-metric-ton/ ; https://finance.biggo.com/news/rHWu2J0B-PfaobXfxygD ; https://www.proactiveinvestors.com/companies/news/1063610/lithium-faces-surplus-but-deficit-likely-by-2027-says-bank-of-america-1063610.html
- [S76] Gasgoo, "Tianqi Lithium swings to profit in 2025"; BigGo, "Ganfeng Lithium reports 2025 profit turnaround"; SCMP, "China's top lithium firms project up to 50-fold profit surge" (H1 2026 alerts); Bloomberg, 15 Jul 2025 (H1 2025 losses). https://autonews.gasgoo.com/articles/news/tianqi-lithium-swings-to-profit-in-2025-2039339687343210497 ; https://www.scmp.com/business/commodities/article/3360563/chinas-top-lithium-firms-project-50-fold-profit-surge-amid-energy-transition-boom
- [S77] Battery-Tech Network, "Why China froze battery factory approvals in the middle of a cell shortage", 2026; CRU, "China's overcapacity: will its battery industry consolidate?", Aug 2025; Metalnomist, Jun 2026; DiscoveryAlert, Sep 2026 (digests). https://battery-tech.net/why-china-froze-battery-factory-approvals-in-the-middle-of-a-cell-shortage/ ; https://www.crugroup.com/en/communities/thought-leadership/2025/chinas-overcapacity-will-its-battery-industry-consolidate/
- [S78] Fastmarkets, "Facing the tightening lithium supply challenge in 2025", Feb 2025 (read). https://www.fastmarkets.com/insights/facing-the-tightening-lithium-supply-challenge-in-2025/
- [S80] Caixin Global, "In depth: for China's battery giants, power comes with a price", 18 Mar 2026 (read). https://www.caixinglobal.com/2026-03-18/in-depth-for-chinas-battery-giants-power-comes-with-a-price-102424361.html
- [S82] BigGo Finance, "CATL invests CNY 30 billion to establish mining platform"; SMM, "Ganfeng chairman says Ganfeng is accelerating integrated battery layout"; Morningstar on Tianqi (digests). https://finance.biggo.com/news/8jIOsJ0BJouf4oEhCW67 ; https://www.metal.com/en/newscontent/103629935
- [S83] Fastmarkets, "Spodumene and lithium salts prices: exploring the connection", 2025 (read). https://www.fastmarkets.com/insights/relationship-spodumene-lithium-salts-prices/
- [S84] Yahoo Finance, "PLS signs two-year spodumene supply deal with Canmax" (150 ktpa from 2026, $1 000/t SC6 floor). https://finance.yahoo.com/news/pls-signs-two-spodumene-supply-133534449.html
- [S89] Deutsche Recycling, "A 2025 financial analysis of EPR compliance in Germany"; Lappa, "Battery EPR and the new EU battery regulation explained". https://deutsche-recycling.com/blog/cost-analysis-of-epr-compliance-in-germany/ ; https://lappa.org/blog/epr/battery-epr-and-the-new-eu-battery-regulation-explained/
- [S-DLE] IDTechEx, "Direct lithium extraction 2026–2036"; RFF, "Can emerging industrial technologies compete? … DLE in the United States"; Energy Intelligence, "Recovering lithium prices drive US projects forward" (digests). https://www.idtechex.com/en/research-report/direct-lithium-extraction/1140 ; https://www.rff.org/publications/reports/can-emerging-industrial-technologies-compete-scoping-the-market-viability-of-direct-lithium-extraction-in-the-united-states/
- [S-EOL] GM Insights / Straits Research black-mass market digests (EOL 900 kt 2025; manufacturing scrap 34 % share); The Eco Experts (£70/t processing quote); GBA/WEF baseline study 2019 (R-C [16]). https://www.gminsights.com/industry-analysis/black-mass-recycling-market ; https://www.theecoexperts.co.uk/electric-vehicles/what-happens-to-dead-batteries ; https://www3.weforum.org/docs/GBA_EOL_baseline_Circular_Energy_Storage.pdf
