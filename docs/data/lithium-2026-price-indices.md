# Lithium: how index prices are formed and how sellers sell off them (R32)

Research date: 2026-10-05. Scope: data for a pricing layer in
which each commodity (ORE, REFINED, SCRAP, PRODUCT) has an **index** that moves on the whole
market's order gap, and every seller sells at index ± its own premium/discount (a model
choice, 2026-10-05). Nothing in `src/` or `src/worldbible/` is changed. §6 is a **proposal**
derived from §1–5.

**Result in one paragraph.** Real lithium indices are *assessments of a defined tradable
level*, not averages of everything that traded: Fastmarkets (daily CIF China/Japan/Korea
carbonate, hydroxide and spodumene; weekly Thursday for DDP Europe/US and technical grades;
monthly contract spodumene), SMM (daily, volume-weighted tradable prices, China ex-works incl.
13 % VAT), Platts (daily, CIF North Asia and DDP China), Benchmark (confirmed transactions,
weekly CIF Asia and FOB Australia), and the GFEX carbonate future (daily VWAP settlement).
In thin weeks Fastmarkets **keeps the price unchanged** or leans on inventory, shipment and
operating-rate fundamentals. The index is a near random walk at weekly step
(GFEX main contract, 164 weekly moves 2023–26: sd 6.8 %, median |move| 3.8 %, 90th percentile
11.7 %, max +24.2 % / −18.4 %, lag-1 autocorrelation −0.07). The relation of the move to the
physical balance is **strongly convex** (grade C): about 1.1 % of price per week for each 1 %
of weekly flow drawn from stocks when cover fell below a month (H2 2025), but only about
0.05 % per week per 1 % of weekly flow in surplus (2024). Sellers sell off the index with a
**lag and a discount**: Albemarle's long-term contracts price on the previous quarter, 75–80 %
of its book was index-referenced variable from 2023, and discounts to the index were 5–10 % in
the 2024 contract round and 0–2 % in 2025's. Spodumene grade adjustment is pro rata on Li2O to
within 1 %, so in $/t Li content (the bible's unit) it needs no premium at all.

## 0. Conventions

**Confidence:**
- **A**: primary source read directly (the publisher's methodology PDF, the company filing or
  release, the exchange's own page, an index publisher's own page).
- **B**: secondary source (trade press, aggregator) or a search-engine extract of a page that
  could not be opened (marked *excerpt*), or an exchange series read through an aggregator API.
- **C**: derived or estimated. The arithmetic is shown.
- `UNVERIFIED` marks a number I could not fetch. It is never used as a sourced value.

Each source below says **fetched** (I read the document) or **excerpt** (search-engine extract
only). Model time: 1 tick = 1 week. $/t Li = $/t goods ÷ factor (0.1878 LCE, 0.1655 LiOH·H2O,
0.0279 SC6), as in `docs/data/lithium-2026-prices-trade-finance.md` §0.

---

## 1. Who assesses what, and how

| Source | Product / basis | Frequency | Inputs and rules | Thin weeks | Grade |
|---|---|---|---|---|---|
| **Fastmarkets** (MB-LI-0029, -0033, -0012 …) | Carbonate 99.5 % and hydroxide monohydrate, battery grade, **CIF China/Japan/Korea**, min 18 t, delivery within 60 days, LC at sight; spodumene min 6 % Li2O **CIF China** spot, min 3 000 t, delivery 90 days. Same grades **EXW China incl. VAT** (CNY/t, min 30 t, 30 days), **DDP Europe, DDP US & Canada** (min 5 t) | CJK and China carbonate/hydroxide and spodumene spot: **daily** (1 pm London; China 7 pm Shanghai). DDP Europe/US, technical grades: **weekly, Thursday**. Spodumene **contract** CIF China: **monthly** (last Wednesday). Lithium contract prices (8 series, monthly) **discontinued 25 Sep 2024** | Concluded deals first, then "tight" bids/offers, then participants' own indications. Published as a **range** ("where the bulk of the business has been or is likely to have been concluded"). Normalises grade, Incoterm, payment terms, cargo size. Outliers and non-arm's-length data discarded; > 50 % of data from one source triggers use of the previous session | **No minimum number of deals.** "In pricing sessions with little or no data of sufficient quality … reporters may exercise their judgment to keep a price assessment unchanged as a fallback." In low liquidity it weighs "changes in inventory levels, shipments, operating rates and export volumes", the same product in other regions, and feedstock/derived-product prices | A, fetched (methodology PDF, Sep 2026) [1]; discontinuation notice A, fetched [2] |
| **SMM** (Shanghai Metals Market) | Battery-grade carbonate **index**, China delivered to factory, **13 % VAT included**, credit + bank acceptance, CNY/t; launched 6 Dec 2022 | **Daily**, collected 9:00–11:30 CST, published 11:45–12:00 | **Weighted average** of the most tradable prices submitted by chain participants; weights start from each firm's LCE volume in each trading segment and are reviewed; "a typical, repeatable transaction between unaffiliated market participants" | Not stated | A, fetched [3] |
| **S&P Global Platts** | Carbonate **CIF North Asia** (location basis CIF Shanghai since 7 Aug 2020), **DDP China** (launched 7 Sep 2018) | **Daily**, timestamp 4:30 pm Singapore | Firm bids, offers and reported trades up to close of business | Not stated | B, excerpt [4] (methodology page returned 403) |
| **Benchmark Mineral Intelligence** | Carbonate and hydroxide battery grade **CIF Asia**, SC6 spodumene **FOB Australia**, EXW China for comparison | Week-on-week changes published (weekly); methodology page says "confirmed transaction data collected first-hand" | Confirmed transactions only | Not stated | A, fetched (price page) [5] |
| **GFEX** (Guangzhou Futures Exchange) carbonate future `LC` | 1 t/lot, physical delivery, listed 21 Jul 2023; contracts LC2610–LC2709 trading in Oct 2026 | Continuous trading; **settlement = volume-weighted average of the day's trades** | Price limit 13 % (earlier 10 % and 9 %-limit-down events); min order 2 lots, fee 0.8 per 10 000, non-member daily open limit 800 lots (notice effective 22 Sep 2026) | A real exchange: no assessor discretion | B, excerpt (GFEX site headlines fetched over plain http; rule text via search) [6][7] |
| **CME** carbonate/hydroxide futures | Settle on Fastmarkets' CIF CJK price | Daily | – | – | B, excerpt [8] |

Observations that matter for the model:

1. **The index is the assessed tradable level, not a mean of all trades.** Deals dominate, bids
   and offers narrow the range, indications fill empty sessions. The model's "order gap moves
   the index" matches the thin-week fallback (inventories, shipments, operating rates) and the
   publisher's own rule that the index reflects "the prevailing level at which a commodity of
   stated specification has or could be expected to have transacted".
2. **Spot indices are daily; the weekly cadence is what the market actually quotes** (Thursday
   assessments, weekly "WoW" changes). One tick = one weekly index value is a faithful grain.
3. **Chinese and seaborne indices differ by VAT (13 %), tariff, freight and payment terms.**
   Fastmarkets assesses CIF China, Japan and Korea at parity in one price although CIF China
   trades lower than CIF Japan/Korea (consultation, B [9]). In the model these differences
   come from the routes (`posted × (1 + tariff) + freight`), so they must **not** be added
   again as a seller premium.

## 2. How fast the index moves

### 2a. Weekly moves of the GFEX main contract (the only long public price series I could pull)

Series: `225.lcm` (碳酸锂主连, main continuous contract), weekly close, 21 Jul 2023 – 30 Sep
2026, 165 closes, 164 moves (B: GFEX prices through the Eastmoney kline API, fetched
`https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=225.lcm&klt=102`). Moves are
close-to-close % changes. **Caveat:** the main contract rolls, so a few weeks contain a roll
gap; the largest 2026 moves are probably partly rolls (e.g. +12.4 % then −10.2 % in July
2026). Futures are also more volatile than physical assessments (speculative flow, 13 %
daily limit).

| Period | n weeks | mean % | sd % | median \|move\| % | 90th pct \|move\| % | max up % | max down % |
|---|---|---|---|---|---|---|---|
| All, Jul 2023 – Sep 2026 | 164 | −0.14 | **6.80** | **3.81** | **11.67** | +24.2 | −18.4 |
| Jul 2023 – Dec 2023 (fall from CNY 215 k) | 22 | −2.87 | 6.61 | 4.71 | 10.75 | +13.5 | −18.0 |
| 2024 (fall to CNY 76 k) | 51 | −0.56 | 4.71 | 2.78 | 7.34 | +17.3 | −9.8 |
| Jan – Jun 2025 (bottom, CNY 58.9 k on 20 Jun) | 26 | −0.70 | **2.44** | 1.59 | 3.96 | +7.5 | −4.5 |
| Jul – Dec 2025 (recovery to CNY 121.6 k) | 27 | +2.72 | 7.43 | 4.42 | 14.41 | +17.2 | −14.4 |
| Jan – Sep 2026 (peak CNY 181.5 k on 23 Jan; 118.4 k on 30 Sep) | 38 | +0.37 | **9.51** | 5.98 | 17.09 | +24.2 | −18.4 |

Multi-week spreads: 4-week change sd 13.0 % (range −33 to +47 %), 13-week sd 30.8 % (−48 to
+128 %), 26-week sd 51.9 % (−58 to +144 %). Autocorrelation of weekly moves: lag 1 −0.07,
lag 2 −0.02, lag 4 +0.13 (C; n = 164, so |ρ| < 0.15 is noise). **The weekly index is close to
a random walk with regime-dependent volatility.** Annualised log sd 48 % (C).

Physical assessments move less per week than the future. Direct evidence is thin: Benchmark
2 Sep 2026 WoW: hydroxide +2.7 %, carbonate −0.8 %, SC6 −0.8 % (A [5]); SMM described a
"weekly drop exceeding one thousand yuan" (about 1.5 % at CNY 70–80 k) in a weak week (B).
I could not pull a weekly physical series, so the physical-to-futures volatility ratio is
**not estimated** (open question 1).

### 2b. Larger episodes (physical, for context)

| Episode | Move | Weeks | Per week (C) | Source |
|---|---|---|---|---|
| Q1 2022 rally, China battery carbonate | +101.4 % (CNY 303 k, Jan, to 501 k, Mar) | 13 | ≈ +5.4 % (ln 0.70 ÷ 13) | Benchmark 2022 review (A, fetched [10]); SMM (B) |
| Jan–Nov 2022, spodumene | +113.7 % | 46 | ≈ +1.6 % | [10] |
| Jul–Dec 2022 carbonate | +20.8 % to over CNY 575 k | 26 | ≈ +0.7 % | [10] |
| 2024 fall (GFEX) | −22 % (CNY 98.7 k to 76.5 k) | 52 | −0.5 % | §2a (B) |
| H2 2025 recovery (GFEX) | +106 % (58.9 k, 20 Jun to 121.6 k, 31 Dec) | 28 | +2.6 % | §2a (B) |

### 2c. Price against balance: no published elasticity, a derived convex rule (grade C, weak)

I found **no published "price per % of surplus" estimate**. SMM and Mysteel describe the
direction only. What can be derived, from SMM's balance and inventory statements and the
GFEX series:

| Regime | Net balance (source) | As share of weekly flow | Price move | k = (weekly ln-move) ÷ (weekly net draw as share of weekly flow) |
|---|---|---|---|---|
| **Tight, H2 2025** | SMM: 2025 destocking "10,000–20,000 mt" for the year (annual net, so H2 gross draw is larger than this; B, fetched [11]); total industry inventory "below one month of supply" at year end. Supply 2025 ≈ 970 kt output + 250 kt imports − 5 kt exports = 1 215 kt, **23.4 kt/wk** | 15 kt over 28 weeks = 0.54 kt/wk = **2.3 %** of weekly flow per week (10 kt: 1.5 %; 20 kt: 3.1 %) | ln(121.6/58.9) = 0.725 over 28 weeks = **+2.6 %/wk** | **≈ 1.1** (range 0.8–1.7 for 20–10 kt) |
| **Slack, 2024** | Surplus "around 120,000 tons" on output "above 1.1 million tons" (forecast, B, excerpt [12]) = 21.2 kt/wk | 120 kt ÷ 52 = 2.3 kt/wk = **10.9 %** of weekly flow per week | ln(76.5/98.65) = −0.254 over 52 weeks = **−0.49 %/wk** | **≈ 0.045** |

Reading: the rule is **convex in cover**. With stocks above about one month a 10 % surplus
moved the price about half a percent a week (producers curtailed, high-cost supply left, the
cost curve is a floor). With cover below a month a 2 % draw moved it 2.6 % a week. A linear
k fitted to both would be wrong in both. The two ks are **an order of magnitude estimate from
two annual numbers**, not a fit; they differ by a factor of 25 and that ratio is the finding.

The slack-branch floor: the 2025 low (GFEX CNY 58.9–60 k) is ≈ $7.5–7.6/kg ex-VAT at
6.95 CNY/USD (C). That the cost curve sits near it is my reading of the 2024–25 curtailments,
not a fetched cost figure.

## 3. Index-linked share of volume and the reference lag

| Seller | Statement | Date | Grade |
|---|---|---|---|
| **Albemarle** | 2022: ~**20 % spot, 60 % variable index-referenced with a three-month lag, 20 % fixed multi-year**. Early 2023: **75–80 % long-term variable**, 20–25 % spot and short-term purchase orders; new long-term variable contracts run 2–5 years | 25 Jan 2023 | A, fetched (Fastmarkets article [13]) |
| Albemarle | FY2025 10-K: "increased exposure to **index-referenced and variable-priced contracts** for battery grade lithium sales"; "because many of our contracts are index-referenced and variable-priced, our business is generally aligned with changes in market and index pricing". Pricing change in Energy Storage: −$591.6 m "primarily in battery- and tech-grade lithium carbonate and hydroxide sold under index-referenced and variable-priced contracts" | FY2025 | A, fetched (SEC 10-K [14]) |
| Albemarle | Q1 2026 call: ~40 % of salts volume on long-term agreements (about one third of total volume); realised price ≈ $17/kg vs the market because of "a **one-quarter pricing lag** in long-term contracts" and spodumene sales that dilute the LCE price; Q2 guided up "due to … pricing lags in its long-term contracts" | Q1 2026 | B, fetched (Globe and Mail summary [15]) |
| **SQM** | "Sales of lithium carbonate and lithium hydroxide are made on the basis of spot purchase orders or under supply contracts. The contracts generally specify minimum and maximum annual purchase commitments, and **prices are adjusted periodically, according to the variation of price indexes established in the market**." No volume split given | FY2025 20-F | A, fetched (SEC [16]) |
| **PLS** (Pilbara) | Quarterly realised price is "estimated … the final adjusted price may be higher or lower": provisional pricing settles later. June Q 2026: US$2,107/t SC5.2 CIF = US$2,415/t SC6 equivalent | 30 Jul 2026 | A, fetched (ASX report [17]) |
| **Spodumene contracts, market practice** | Traditional **M−** quotational period (previous month's average); buyers push to **M+** (forward); Chinese buyers want **M+2**, Australian sellers resist because of 25–35 day shipping; formula pricing pegged to hydroxide/carbonate prices spreads | 2023–24 | A, fetched (Fastmarkets [18]) |
| **Market-wide** | Fixed-price multi-year contracts renegotiated yearly or biannually (2018); by 2022 "contracts for agreed durations and volumes are being linked directly to spot indices", specifically Fastmarkets CIF CJK carbonate and hydroxide; Fastmarkets discontinued its own contract assessments because of "long-term contract negotiations increasingly linked to spot price indexation" and low data liquidity | 2018, Dec 2022, Apr 2024 | A, fetched [2][19][20] |
| Offtakes | Formula on a SC6 index (Fastmarkets) with a floor in some (e.g. $1,000/t SC6) and full upside above | 2021–26 | B, excerpt [21] |

**Derivation: what share of Albemarle's book sat one quarter behind in Q1 2026 (C).** Realised
price ≈ $17/kg. GFEX main-contract quarterly means, converted ex-VAT at an assumed 6.95 CNY/USD
(FX is my assumption; the R-D note has 7.05 in Dec 2025 and 6.70 in Sep 2026): Q4 2025
mean CNY 93,786 → **$11.94/kg**; Q1 2026 mean CNY 154,680 → **$19.70/kg**. If a share x is
priced on the previous quarter and (1 − x) on the current one: 17 = 19.70 − x (19.70 − 11.94)
→ **x ≈ 0.35**, which matches the stated ~40 % of salts volume on long-term agreements. The
match is partly luck (spodumene dilution and the GFEX-vs-physical basis are ignored) but it
shows that the lag is **a full quarter of the whole index, on roughly a third to 40 % of the
book**, and that the rest sells at about the current index.

Checks on the rule "reference = previous quarter's mean":
`GFEX Q3 2025 mean CNY 73,716 → Q4 CNY 93,786` (+27 %); `Q1 2026 → Q2 2026 CNY 173,603` (+12 %);
`Q3 2026 CNY 143,681` (−17 %). At the Q2→Q3 2026 turn a lagged seller realises 21 % *more*
than a spot seller (22.11 vs 18.30 $/kg at the same FX, C): the lag is a transfer in both
directions and is what makes realised price diverge from the index.

## 4. Premiums and discounts

All as % of the relevant index. Where I have one point only, it is said.

| Item | Value | Basis / date | Grade |
|---|---|---|---|
| **Contract discount to index** (buyer-negotiated, annual round) | **5–10 %** for some 2024 deals; talks for 2025 at **0–2 %** off the index | Reuters via mining.com, Dec 2024 | B, excerpt [22] |
| **Technical vs battery grade**, China | Industrial 74,500 vs battery 76,700 CNY/t = **−2.9 %** (one date) | SMM via SunSirs, 5 Mar 2025 | B, fetched [23] |
| **Hydroxide vs carbonate**, CIF Asia | **+1.9 %** (18,510 vs 18,160 $/t, 10 Aug 2026) and **−5.1 %** (18,750 vs 19,750, 2 Sep 2026). Two dates in three weeks, opposite signs: the spread is a band of about ±5 %, carbonate-led when LFP demand is tight | BMI | A [5] (2 Sep), A [24] (10 Aug) |
| **Spodumene grade** (SC5.2 → SC6) | PLS: 2,415 / 2,107 = 1.146 vs 6.0 / 5.2 = 1.154, i.e. **−0.7 % off pro rata**; Dec Q 2025: 1,336 / 1,161 = 1.1507 vs 1.1538 = **−0.3 %** (both A, fetched [17] and the Dec-25 report in the PLS search extract). An SC5.5 cargo $2,350 FOB converted to $2,563.64 SC6 = × 6/5.5 exactly (B, excerpt [25]). Rule: **price is pro rata on contained Li2O**, 1.67 % of the SC6 index per 0.1 % Li2O (0.1 ÷ 6) | PLS reports, Fastmarkets spec (min 5.0 %, normalised to 6 %) | A / B |
| **Location**: CIF China vs CIF Japan/Korea; DDP Europe; China domestic | China domestic price includes **13 % VAT** (SMM, A [3]); CIF China < CIF Japan/Korea (Fastmarkets, magnitude not published [9]); ex-China hydroxide premium **$9,625/t** over China in Mar 2023 when imports were short (B, fetched [26]); one aggregator quotes Jan 2026 carbonate $13.12/kg NE Asia vs $11.92/kg Europe (−9 %) but it is a monthly aggregator figure and **I do not use it** (excerpt [27]) | – | mixed |
| **Term vs spot** | Contract at a discount to the spot index (row 1); spot is the index itself by construction | – | B |
| **Seller's own premium** (brand, qualification, Western/non-Chinese) | **No public number found.** Albemarle's realised $17/kg is 14 % below the Q1 2026 GFEX mean ($19.70) but that is the lag and spodumene dilution of §3, not a brand effect | – | – |
| **Black mass / scrap payable** | 0.63–0.73 of the refined value (R-D §1a, Fastmarkets 21 Nov 2025) | – | A [28] |

**Spot-index width.** Fastmarkets publishes ranges: CIF CJK carbonate June 2026 monthly
low/high/average $19.32 / $22.65 / $21.31/kg (B, excerpt [29]); the in-month range is about
±8 % around the average, which bounds how far an individual deal can sit from the midpoint
(the assessor's range, not a premium).

## 5. Derivation of the proposed values

1. **Update frequency.** Daily assessments exist, but regional and technical indices are
   weekly and the market quotes weekly changes. Tick = week → **one index value per tick**.
2. **Move size.** Empirical weekly sd of the only long series is 2.4 % in a calm regime and
   9.5 % in the stressed 2026 regime, 6.8 % overall; physical indices are smoother (no series).
   Target for the simulated physical index: sd **3–7 %**, median |move| **2–4 %**, 90th
   percentile **≤ 12 %**, max **≤ 25 %** (the observed max is 24.2 %).
3. **Move rule.** Observed behaviour is a gap-driven random walk with convex response (§2c).
   Rule form: weekly ln-move = k(cover) × (net gap ÷ weekly flow), clamped.
   `k_tight ≈ 1.1` (0.8–1.7) when the market cover is under about 4 weeks,
   `k_slack ≈ 0.045` (0.03–0.06) when it is above. Both are grade C from two annual
   numbers.
4. **Reference lag.** Albemarle: previous quarter's mean (13 ticks); spodumene: M−1 (4–5
   ticks), moving to M+1/M+2 (forward). Sourced.
5. **Index-linked share.** 75–80 % of Albemarle's volume was variable by 2023; the model's
   index is also the spot price, so the **index-referenced share (spot at index plus
   lagged contracts) is ≥ 0.9 of volume**; the lagged contract part is ≈ 0.35–0.4 (§3).
6. **Premiums.** Contract buyer discount 5–10 % in a loose market, 0–2 % in a balanced
   one (sourced, and it is a function of tightness); everything else (grade, location) is
   either pro rata (spodumene grade) or comes from the routes in the engine.

## 6. Proposed bible values (per commodity; for review, none sourced as a single number)

| Parameter | ORE (SC6) | REFINED (carbonate/hydroxide) | SCRAP | PRODUCT (cells) |
|---|---|---|---|---|
| **Index update frequency** | 1 tick (weekly) | 1 tick | none: SCRAP = payable × REFINED index (0.63–0.73, existing R-D value) | **no lithium index exists in the sources; open question 3** |
| **Index move rule** | ln-move = k × gap ÷ weekly flow, clamp ±0.25 | same | n/a | – |
| `k_tight` (cover < ~4 weeks) | 1.1 (0.8–1.7); spodumene beta to carbonate **≈ 1.2** in 2022 (Jan–Nov: spodumene +113.7 % vs carbonate ≈ +90 %, C) so use 1.3 (1.0–2.0) | 1.1 (0.8–1.7) | – | – |
| `k_slack` (cover > ~4 weeks) | 0.05 | 0.045 (0.03–0.06) | – | – |
| Weekly clamp | ±25 % | ±25 % | – | – |
| **Reference lag of contract price** | previous 4–5 ticks mean (M−1), range from M−1 to M+2 (forward) | previous 13 ticks mean (previous quarter), step-updated each 13 ticks | – | – |
| **Index-linked share of volume** | 1.0 of contract volume; the share of contract in a seller's book is the firm's choice | spot at index + contracts on lagged index: ≥ 0.9 of volume; lagged contract share **0.35–0.40** at start, fixed-price share 0–0.05 (Albemarle 2022: 0.20) | – | – |
| Seller premium/discount, spot | ± 3 % around the index (assumption: no public number; the in-month assessment range is about ±8 %, the technical-grade spread −3 %, the hydroxide–carbonate band ±5 %) | ± 3 % (same) | – | – |
| Contract discount to index | −10 % … 0 %, scaled by tightness: −5…−10 % when cover > 4 weeks, 0 … −2 % when < 4 weeks | −10 % … 0 % (same rule, sourced 2024/25) | – | – |
| Grade adjustment | none needed (prices per t Li content; pro rata within 1 %) | none | – | – |
| Location spread | none: comes from the routes | none | – | – |

Emergence targets for the model's checks that this note can support (pre-register, do not tune
to): weekly index move median |Δ| 2–4 %, sd 3–7 %, 90th percentile ≤ 12 %, max ≤ 25 %, lag-1
autocorrelation within ±0.15, a realised-price-over-index ratio for lagged sellers above 1
after an index fall and below 1 after a rise.

## 7. What is weak

- **No physical weekly series.** The only long series is the GFEX future, which is more
  volatile than the physical assessments; the sd range 3–7 % for the simulated index is an
  interpolation, not a measurement. Main-contract rolls add noise to the largest moves.
- **k values are order-of-magnitude** (two annual balance figures, one forecast for 2024,
  one net-of-H1 number for 2025). A 25× convexity is the robust finding, the absolute values
  are not.
- **The Albemarle lag-share check** uses an assumed FX, a futures price instead of the
  physical index, and ignores spodumene dilution.
- **Seller own premium has no source.** The ±3 % is an assumption.
- **Contract discount 5–10 % / 0–2 %** is from one Reuters story (excerpt, the page returned 403).
- **Platts methodology** read through excerpts only; Benchmark's frequency is inferred from
  the "WoW" columns.
- 2026 data (GFEX weekly closes to 30 Sep 2026) is from an aggregator API (grade B), and the
  GFEX closes differ from the Trading Economics headline (CNY 134,450 on 22 Sep, R-D) by about
  8 %: different contract month or series; not reconciled.

## 8. Open questions

1. Weekly physical index series (SMM or Fastmarkets history) to measure the physical-to-
   futures volatility ratio; both are paywalled. Without it the move-size target is a range.
2. Is the engine's "order gap" measured as a share of weekly flow (so that k is a pure number
   as here) or in tonnes? The rule above assumes a share of weekly flow; cover (stock ÷ weekly
   flow) must be known to the index to switch `k_tight`/`k_slack`.
3. PRODUCT (cells): no lithium index applies and I did not research cell price indices; if
   cells also get an index, it needs its own note (BNEF annual and ESS cell weekly prices
   exist in R-D).
4. Should hydroxide and carbonate be one REFINED index (as now) with the ±5 % spread folded
   into seller premium, or two indices? The data say the spread changes sign within weeks.

## Sources

1. Fastmarkets, *Lithium methodology and price specifications*, Sep 2026 edition. https://www.fastmarkets.com/uploads/2026/09/fm-mb-lithium.pdf (A, fetched, `pdftotext`)
2. Fastmarkets, "Decision to discontinue lithium contract price assessments", 24 Apr 2024. https://fastmarkets.com/insights/decision-to-discontinue-lithium-contract-price-assessments (A, fetched)
3. SMM, "Newly Launches Battery Grade Lithium Carbonate Price Index", Dec 2022. https://news.metal.com/newscontent/102016618/[SMM-Notice]-SMM-Newly-Launches-Battery-Grade-Lithium-Carbonate-Price-Index (A, fetched)
4. S&P Global Platts, lithium assessment pages and subscriber notes. https://www.spglobal.com/platts/en/our-methodology/price-assessments/metals/north-asia-lithium-assessment (B, excerpt: 403 on fetch)
5. Benchmark Mineral Intelligence, lithium price index, 2 Sep 2026. https://www.benchmarkminerals.com/lithium/prices/index (A, fetched)
6. GFEX, home and Tan-suan-li (lithium carbonate) pages, fetched over `http://www.gfex.com.cn/` 5 Oct 2026 (A for contracts listed and 22 Sep 2026 notice headline); rule text from search excerpts: https://paper.people.com.cn/zgnybwap/html/2023-07/31/content_26009850.htm (B)
7. GFEX weekly closes: Eastmoney kline API, `secid=225.lcm`, `klt=102`. https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=225.lcm&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&klt=102&fqt=0&beg=20230701&end=20261005 (B, fetched 5 Oct 2026)
8. Fastmarkets lithium carbonate prices page (CME settlement reference). https://www.fastmarkets.com/metals-and-mining/battery-raw-materials/lithium/lithium-carbonate-prices/ (B, excerpt)
9. Fastmarkets, "Fastmarkets consults market on CJK lithium methodology". https://www.fastmarkets.com/insights/fastmarkets-consults-market-on-its-cjk-lithium-methodology (B, excerpt)
10. Benchmark, "Lithium prices hit record high as market pricing takes hold – 2022 in review". https://source.benchmarkminerals.com/article/lithium-prices-hit-record-high-as-market-pricing-takes-hold-2022-in-review (A, fetched)
11. SMM, "From a Surplus Start to Demand Driven: A Review of the Changes in the Lithium Carbonate Market Landscape in 2025". https://news.metal.com/newscontent/103695828/From-a-Surplus-Start-to-Demand-Driven:-A-Review-of-the-Changes-in-the-Lithium-Carbonate-Market-Landscape-in-2025-[SMM-Analysis] (B, fetched)
12. EnergyTrend, 4 Sep 2024. https://m.energytrend.com/news/20240904-48346.html (B, excerpt; 120 kt surplus and 1.1 Mt output are forecasts)
13. Fastmarkets, "Albemarle says 75-80% of its contracts are now long-term variable", 25 Jan 2023. https://fastmarkets.com/insights/albemarle-says-75-80-of-its-contracts-long-term-variable (A, fetched)
14. Albemarle Form 10-K FY2025. https://www.sec.gov/Archives/edgar/data/915913/000091591326000018/alb-20251231.htm (A, fetched, grep)
15. Globe and Mail, "Albemarle Q1 earnings call highlights", 2026. https://www.theglobeandmail.com/investing/markets/stocks/ALB/pressreleases/1835338/albemarle-q1-earnings-call-highlights/ (B, fetched)
16. SQM Form 20-F FY2025. https://www.sec.gov/Archives/edgar/data/0000909037/000090903726000023/sqm-20251231.htm (A, fetched, grep)
17. PLS, June Quarter 2026 Activities Report, 30 Jul 2026. https://announcements.asx.com.au/asxpdf/20260730/pdf/07267r8njvdr70.pdf (A, fetched); December Quarter 2025 realised prices: https://pls.com/wp-content/uploads/2026/01/DecemberQuarterlyActivitiesReport.pdf (B, search excerpt: US$1,161/t SC5.2, US$1,336/t SC6)
18. Fastmarkets, "Market volatility drives changes to QPs in spodumene contracts | 2024 preview". https://fastmarkets.com/insights/market-volatility-drives-changes-to-qps-in-spodumene-contracts-2024-preview (A, fetched)
19. Fastmarkets, "Lithium pricing evolution and the role of price reporting agencies", 2018. https://www.fastmarkets.com/insights/lithium-pricing-evolution-and-the-role-of-price-reporting-agencies/ (A, fetched)
20. Fastmarkets, "Contract or spot, fixed or dynamic, hedge or not?", 2 Dec 2022. https://fastmarkets.com/insights/how-to-navigate-current-lithium-pricing-trends (A, fetched)
21. ASX offtake announcements via search (floor $1,000/t SC6, Fastmarkets reference). https://announcements.asx.com.au/asxpdf/20251209/pdf/06t3pwts7k9sq0.pdf (B, excerpt)
22. Reuters via mining.com, "Lithium suppliers seek to rein in price discounts in 2025 talks". https://mining.com/?p=1168590 (B, excerpt: 403 on fetch)
23. SunSirs (SMM prices), 5 Mar 2025. https://www.sunsirs.com/uk/detail_news-23173.html (B, fetched)
24. Benchmark, "Lithium Price Watch", 11 Aug 2026. https://source.benchmarkminerals.com/article/lithium-price-watch-what-the-forward-curve-is-telling-buyers-right-now (A, per R-D; carbonate $18,160, hydroxide $18,510 on 10 Aug 2026)
25. Spodumene auction conversions (SC5.5 to SC6): S&P Global, 29 Jul 2021 and Mysteel, Albemarle auction. https://www.spglobal.com/energy/en/news-research/latest-news/metals/073021-spodumene-concentrate-prices-surge-to-all-time-high (B, excerpt)
26. Benchmark, "Ex-China lithium premium highlights a market still short of supply", 15 Mar 2023. https://source.benchmarkminerals.com/article/ex-china-lithium-premium-highlights-a-market-still-short-of-supply (A, fetched)
27. Intratec/IMARC lithium carbonate price pages (Jan 2026 NE Asia $13.12 vs Europe $11.92). https://imarcgroup.com/lithium-carbonate-pricing-report (C, excerpt; not used)
28. Fastmarkets, "LFP black mass and battery scrap prices surge in China", 21 Nov 2025. https://www.fastmarkets.com/insights/lfp-black-mass-and-battery-scrap-prices-surge-in-china/ (A, per R-D)
29. Fastmarkets lithium carbonate price page, monthly CIF CJK $/kg (June 2026: 19.32 / 22.65 / 21.31). https://www.fastmarkets.com/metals-and-mining/battery-raw-materials/lithium/lithium-carbonate-prices/ (B, excerpt)
