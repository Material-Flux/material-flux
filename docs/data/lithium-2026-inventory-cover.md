# Lithium: inventory cover by stage of the chain, 2025 to October 2026

Research date: 2026-10-24. Scope: how many weeks of its own
use or sales each stage of the lithium chain holds in stock (mines/concentrate, converters,
traders and exchange warehouses, cell/cathode makers, the whole industry), 2025 and 2026 to
date.

**Result in one paragraph.** No agency publishes cover by stage; what exists is stock in
tonnes (SMM, Mysteel, Benchmark) and a few "days of inventory" statements. Divided by the
flow, the picture is: the whole **carbonate** stock of China (smelters + traders + material
plants + cell makers, ex-ore, ex-in-transit) was about **4.8 weeks on the 2025 flow** in Dec
2025 (111.5 kt; SMM itself says "below one month" on its own, higher, consumption base), rose to
203 kt (Mysteel, new wider sample) in early June 2026 and fell to **113.6 kt at end-Sep 2026,
heading for about 15 days (2.1 weeks) in Nov 2026** (Mysteel's own projection). By holder the
stock is thin everywhere: smelters 0.7–1.4 weeks of output, traders 1.2–1.8 weeks (band 1–2), downstream
material plants 1.6–2.6 weeks (15–16 days), concentrate at Chinese ports plus ore traders about
2–3 weeks of import flow. Producers' own finished goods are not published as a stock; PLS sold
35.6 kt more than it made in the June 2026 quarter, i.e. it was running stock down. The
definitions differ by a factor of two in tonnes (§1), so a "cover" is only comparable inside one
series.

## 0. Conventions

**Confidence** (as in the R32, offtake-terms and battery-withdrawal notes):
- **A**: primary source read directly (company filing or release, exchange data, the agency's own notice).
- **B**: secondary source (trade press, agency page, aggregator) or a search-engine extract
  of a page that could not be opened (marked *excerpt*).
- **C**: derived or estimated; the arithmetic is shown.
- **D**: not found; stated as a gap with the reason.

Units: t = tonnes of **lithium carbonate** (LCE, "physical content" in SMM's wording) unless
the row says otherwise; concentrate in physical tonnes (dmt; SC6 = 6 % Li2O, 0.0279 t Li/t, R32 §0);
t Li = LCE x 0.1878 (the bible's UNITS). Weeks of cover = stock / the stage's weekly use or sales; the
denominator is shown on each row. **Flow denominators** (all LCE, all China unless stated):
2025 supply 970 kt output + 250 kt imports - 5 kt exports = 1 215 kt = **23.4 kt/wk** (SMM,
via R32 §2c, B); Sep 2026 carbonate output **114.7 kt/month = 26.5 kt/wk** (Mysteel, 8 Oct 2026,
B; carbonate only, no hydroxide and no imports, so a lower bound of use; Mysteel's own
15-day projection implies ~5.7 kt/day = 40 kt/wk, which counts hydroxide and imports, see the reconciliation paragraph after §2e).
`[n]` are this note's sources in §5.

## 1. Definitions: what "inventory" counts

| Series | Counts | Does not count | Comparable with |
|---|---|---|---|
| **SMM weekly (to 3 Sep 2026)** | Three segments: smelters ("upstream" lithium chemical plants), downstream (material plants), "others" (traders, battery cell makers; added to the monthly tables from May 2026, to the weekly series in an expanded "large sample" by 21 May 2026) [1][2] | Ore, in-transit; unclear whether registered warrants are inside the total (the 21 May article says warrants exceeded 50 kt and does not say) | only within the same sample: the wider sample added ~90–100 kt in "some comparisons" [6] |
| **SMM from 4 Sep 2026** | A re-based weekly series; SMM said the old data had lost representativeness [7] | | not with before |
| **Mysteel weekly (from Aug 2026)** | 207 sampled players: 74 converters, 61–62 traders (including stock held for others and warehouse receipts), 72 cathode makers and end-users [3] | ore | not with SMM |
| **Mysteel ore** | traders' ore stock (32 samples, 126 kt on 28 May 2026) and port stock [8][9] | converters' own ore | |
| **Benchmark** | monthly China stock of carbonate and hydroxide **and** cathode material [10] | | its own index only (-2.8 % Aug m/m, -10.0 % YTD 2026) |
| **GFEX warehouse receipts** | exchange-registered deliverable carbonate, in lots (1 lot = 1 t, GFEX contract size; not re-verified in this note, B) | all off-exchange stock | a subset of the traders/smelters stock; some of it is the same tonne SMM or Mysteel counts [1][3] |
| **SMM "total industry inventory" (year-end 2025)** | undefined: "days of inventories" with no stated base or consumption [4] | | |

The 2025 numbers (SMM) and the 2026 numbers (Mysteel, SMM large sample) are **not on one basis**.
The model's market cover (`priceIndex.coverWeeks`) counts sellers' shelves, buyers' input stock
and cargo in transit, so it is wider than every one of these series.

## 2. Figures by stage

### 2a. Mines and concentrate

| Figure | Value | Date | Holder, region | Source | Grade |
|---|---|---|---|---|---|
| Ore (concentrate) stock at Chinese ports | **236 kt** physical | Mysteel report of 25 Aug 2026 (week not given) | ports, China | Mysteel, "China lithium back to yuan 160,000/t after 20-week destocking" [9] | B (page fetched, ore survey itself paywalled) |
| Ore stock of traders | **150 kt** physical (126 kt on 28 May, 32-trader sample) | Aug 2026 (126 kt 28 May) | ore traders, China | [8][9] | B |
| Domestic ore stock | "remain at low levels" (25 May); "moved off their recent lows" (25 Aug) | May, Aug 2026 | China | [9][11] | B (qualitative) |
| China spodumene imports | 681 kt (May 2026), 768 kt (Jun 2026), ~66–72 kt LCE | monthly | China | SMM [12][13] | B |
| **Derived cover** | (236 + 150) kt = 386 kt / import flow 681–768 kt per month (157–177 kt/wk) = **2.2–2.5 weeks of imports**; 386 kt x 0.0279 = 10.8 kt Li = 57 kt LCE (0.1878) | Aug 2026 | ports + traders | | C (excludes ore at refiners and in transit; imports are not all of use: lepidolite and domestic spodumene add) |
| PLS (Pilbara), quarterly flow | production 214.3 kt vs sales 249.9 kt in the Jun 2026 quarter: **35.6 kt (1.9 weeks of the quarter's 19.2 kt/wk sales) drawn from stock**; stock level not disclosed; "finished utilising the lower-cost spodumene inventory secured in 2025" at POSCO Pilbara Lithium Solution (hydroxide) | Q2 2026 | mine, Western Australia | PLS June 2026 quarterly report [14] | A for the flow, D for the stock |
| Mine finished-goods stock (PLS, Greenbushes, Liontown, lepidolite mines) | not published as a number in the sources read | | | | D |

Mines sell on index-linked offtakes and ship in vessel lots (offtake-terms note); a mine's
stock is stockpile at site and port plus cargo, and nobody discloses it. The only evidence
is the production-sales gap.

### 2b. Converters and refiners

| Figure | Value | Date | Holder | Source | Grade |
|---|---|---|---|---|---|
| Smelter (upstream) carbonate stock, SMM | **51 kt** (7 Aug 2025) → **33 kt** (25 Sep 2025); upstream share of total 45 % in H1 2025 → ~20 % in H2 2025; **18.4 kt** (21 May 2026, large sample) | 2025–26 | China chemical plants | SMM via SunSirs [5], SMM Dec 2025 review [4], SMM 21 May 2026 [2] | B |
| Cover on weekly output | 33 kt / 23.4 kt/wk = **1.4 weeks** (Sep 2025); 18.4 kt / 26.5 kt/wk = **0.7 weeks** (May 2026) | | | | C (denominator = total supply 2025, carbonate output Sep 2026) |
| Converter share of the 2026 destocking | "industry destocking was concentrated at the converter level"; refinery stock "replenished to some extent, mostly from trader stocks" (25 May); lithium salt producers "kept in-house inventories low" and were reluctant to sell spot (SMM, Jul 2026) | 2026 | | [9][11][15] | B (qualitative) |
| Marketable stock, traders + refineries (43 samples) | **28.2 kt** on 6 Feb 2026, -16.6 kt in a week ("largest weekly decline on record"); marketable stock about half its end-Dec 2025 high | Feb 2026 | 43 traders/refiners | Mysteel [16] | B |
| Hydroxide, all holders | "days of inventory fell to roughly one month" (H1 2026); stock far below 2025; some converted to carbonate | H1 2026 | | SMM hydroxide mid-year report, search extract [17] | B (*excerpt*; the page was not opened) |
| **Raw-material (concentrate) stock of converters** | not found for any Chinese or ex-China converter; Albemarle: raw materials + work in process $395.6 M (30 Jun 2026) vs $414.2 M (31 Dec 2025), mixed with bromine and catalysts | | | [18] | D for lithium cover |
| Albemarle (the one listed converter with a split) | finished goods **$832.9 M** at 30 Jun 2026 (vs $620.7 M at 31 Dec 2025); total inventory $1 384.6 M; Q2 cost of goods sold $1 153.0 M, so inventory = 109 days and finished goods = 66 days of the quarter's cost of sales | 30 Jun 2026 | converter (also holds bromine/catalysts) | Albemarle 10-Q Q2 2026 [18] | A for the figures; C for the days (all segments, cost not tonnes; $143 M of the finished goods is profit-in-inventory eliminations on purchases from Windfield, i.e. stock bought in from the mine JV) |

Chinese converters hold a few days of carbonate (0.7–1.4 weeks of output); Albemarle holds
far more in dollars (66–109 days) because it ships by sea to customers on four continents and
carries a chemicals-and-bromine book. The two are not the same population.

### 2c. Traders, spot, exchange warehouses

| Figure | Value | Date | Source | Grade |
|---|---|---|---|---|
| Traders' carbonate stock, Mysteel | **47 kt** at end-Sep 2026, "from early-year highs"; traders "on the sidelines with low marketable stocks" (8 Oct) | 30 Sep 2026 | Mysteel [19][20] | B |
| Cover | 47 kt / 26.5 kt/wk = **1.8 weeks** (or 47 / 40 = 1.2 weeks on Mysteel's own implied use) | | | C |
| "Others" (traders + cell makers), SMM large sample | **76.2 kt** (21 May 2026), 56 % of the 137.3 kt total; 42.4 kt in the narrower Sep 2025 sample | 2025–26 | [2][5] | B |
| GFEX registered receipts | 55 215 lots (1 Jun 2026; +17 203 in May, a record), 38 418 (27 Jul), 41 290 (24 Aug, ~50 000 expected at month-end), "more than 47 000" (Sep) | 2026 | Mysteel [3][9][21], Skillings [22] | B |
| Receipt cover | 38–55 kt / 26.5 kt/wk = **1.4–2.1 weeks** of Chinese carbonate output held as deliverable receipts (a subset, mostly held by producers: "upstream producers registering more deliverable warrants" because of high margins) | | | C |

### 2d. Cell and cathode makers (downstream)

| Figure | Value | Date | Source | Grade |
|---|---|---|---|---|
| Material plants' lithium-salt stock | **"slightly increased" from under 14 days to 15–16 days** (SMM analyst Wang Zihan) | **late Sep 2025** (article 30 Sep 2025; **not Sep 2026**, see §4) | SunSirs / Futures Daily [5] | B (SunSirs page fetched, SMM statement quoted) |
| Downstream tonnes, SMM | 48 kt (7 Aug 2025) → **61 kt** (25 Sep 2025) (+27 %); **42.7 kt** (21 May 2026, material plants only) | | [2][5] | B |
| Cover | 61 kt / 23.4 kt/wk = **2.6 weeks** (Sep 2025, matches 15–16 days to within the rounding of the denominator: 16 days = 2.3 weeks); 42.7 kt / 26.5 = **1.6 weeks** (May 2026) | | | C |
| 2026 shift | "inventories shifted from upstream to downstream" in July 2026; ternary makers in June "reluctant to build additional inventories and consuming existing raw material stocks" | Jul 2026 | SMM [15][17] | B (qualitative) |
| Battery makers' (CATL, BYD) lithium-salt inventory days | not stated in the sources read; CATL/BYD report finished-goods and total inventory days, not a lithium-salt line | | | D |

**Buyers' stocking against the price, 2022–2026 (grade C):**

| Period | Behaviour | Source | Grade |
|---|---|---|---|
| Nov–Dec 2022, at the peak | cathode makers held 2–3 weeks of cover, refineries about 1 month; buyers "deterred from stocking", some CAM plants sold their carbonate stock | SMM, https://news.metal.com/newscontent/102019153/SMM-Insights-on-Recent-Hot-Topics-concerning-Lithium; Mysteel, https://www.mysteel.net/news/5034874-a-glance-of-china-lithium-ion-battery-materials-week-4-dec-2022 | C |
| H1 2023 | broad destocking, hand-to-mouth buying | Benchmark H1 2023; SMM 102322848 | C |
| 2025–26 | buying on dips at low prices | SMM 103914986 | C |

Reading (the engine's bid): a buyer restocks on its price expectation. Above the deck Pe it buys
near hand-to-mouth, below it restocks to its target. The model scales the restock by min(1, Pe / P), no parameter.

### 2e. Whole industry

| Figure | Value | Date | Source | Grade |
|---|---|---|---|---|
| SMM total, 2024 | "well above a month" in the 2024 surplus; 44 days (H1 2025) → 26 days (early Jan 2026) per SunSirs | 2025 | R32 §2c; SunSirs [23] | B (the 44/26 days are an *excerpt* of a SunSirs digest) |
| SMM weekly total | 142.4 kt (7 Aug 2025), 136.8 kt (26 Sep 2025), ~127 kt (early Nov 2025), **111.5 kt (12 Dec 2025)** | 2025 | SunSirs [5][24] | B |
| SMM year-end 2025 | "total industry days of inventories have now fallen to **below one month**"; 2025 net destocking "10 000–20 000 mt" | 29 Dec 2025 | SMM review [4] | B (fetched) |
| SMM large sample | **137.3 kt** (21 May 2026): smelters 18.4, downstream 42.7, others 76.2 | 21 May 2026 | [2] | B |
| SMM July 2026 | social inventory fell for 12 straight weeks; large sample -8 % in July; weekly draw widened from 2.68 % to 4.46 % | Jul 2026 | [15] | B |
| Mysteel total, 207 players | **~203 kt early June** → 169.4 kt → **162.45 kt** (29 Jul 2026, -6.95 kt) → **113.6 kt end-Sep 2026** (-44 %, ~5 kt/wk) | 2026 | [3][19] | B |
| Mysteel forecast | "inventory days could fall to about **15 days in November 2026**, a yearly low" | 9 Oct 2026 | [19] | B (projection) |
| Benchmark | China chemicals stock -2.8 % in Aug, **-10 % YTD**; no seasonal H1 build and H2 draw in 2026 | 4 Sep 2026 | [10] | B (excerpt of a paywalled article) |
| Cover, whole chain | 111.5 kt / 23.4 kt/wk = **4.8 weeks** (Dec 2025, on the R32 flow; SMM calls it "below a month" so its own use base is above 26 kt/wk); 113.6 kt / 26.5 kt/wk = **4.3 weeks**, but Mysteel's own **15 days (2.1 weeks) in Nov** | | | C |

Reconciling the two: Mysteel's 15 days at roughly 85 kt (113.6 kt less ~5 kt/wk for 5–6
weeks) implies use of ~5.7 kt/day (40 kt/wk, 170 kt/month). That is more than carbonate output
(114.7 kt) because it counts hydroxide, imports and recycled supply as use; the 29 kt monthly
deficit Mysteel quotes closes part of the gap. The two cover figures (4.3 vs 2.1 weeks)
differ by the denominator, not by the stock. **Take the cover from a series' own use, or from
the model's own flow (World demand), never mix.**

## 3. Bands for end-2026 (the model's world)

Stock / that stage's weekly use or sales. "Band" = what the evidence supports for Dec 2026,
given Mysteel's projection to Nov 2026 and the shift from upstream to downstream.

| Stage | Band (weeks) | Grade | Main evidence |
|---|---|---|---|
| Producers' finished goods (mine) | 1–3 (stock draw 1.9 weeks of sales in Q2 2026) | D | PLS Q2 flow only [14] |
| Concentrate at ports + ore traders (China) | 2–3 of import flow | C | Mysteel 236 + 150 kt, SMM imports [9][12][13] |
| Converters' finished goods (China, carbonate) | 0.5–1.5 of output | C | SMM smelters 18.4–33 kt [2][5] |
| Converters' raw-material stock | not published | D | none |
| Hydroxide, all holders | ~4 (one month) | B (*excerpt*) | SMM mid-year [17] |
| Traders and spot (excl. receipts overlap) | 1–2 | C | Mysteel 47 kt [19] |
| GFEX receipts (subset) | 1.4–2.1 | C | Mysteel/Skillings [3][9][22] |
| Cell/cathode makers' lithium salts | 1.5–2.5 (15–16 days = 2.1–2.3) | B/C | SMM 15–16 days [5]; 1.6 and 2.6 weeks from tonnes |
| Ex-China, converters (Albemarle, all segments) | finished goods 66 days = 9.4; total inventory 109 days = 15.6 (of the quarter's cost of sales) | C | Albemarle 10-Q Q2 2026 [18]; also holds bromine and catalysts, cost not tonnes, $143 M profit-in-inventory eliminations (§2b) |
| Ex-China, all other stages (Korea, Japan, EU, US cell makers, converters, traders) | no figure | D (assumption) | no public series found; the China bands are not carried over |
| **Total carbonate stock, China** | **2–3.5** (Mysteel 15 days = 2.1 in Nov; SMM <1 month = <4.3 at end 2025) | B/C | [4][19] |
| Chain incl. ore at ports/traders and hydroxide | ~5–7 | C | sum of rows; not a published figure |

The rows above are China only, except the Albemarle row. **Gap: ex-China cover has no band.**
Albemarle's 9.4 and 15.6 weeks are a one-company, all-segment, dollar figure and say that a
converter shipping by sea to four continents carries several times a Chinese smelter's
0.5–1.5 weeks; how far this carries to ex-China refiners and cell makers is an assumption (D).
The model's checks for ex-China cells print "no ex-CN band" rather than the China band.

## 4. Where the figures meet the world bible

1. **`startCover.cellmaker` 2.2 weeks (15.5 days / 7).** The 15–16 days is a **Sep 2025**
   statement (SunSirs article 30 Sep 2025, SMM's Wang Zihan), not Sep 2026 as the source note
   says. The value itself holds for end-2026: SMM's May 2026 tonnes give 1.6 weeks, Mysteel's
   whole-chain projection is 2.1 weeks in Nov 2026, so 2.2 is at the upper-middle of 1.5–2.5. The
   evidence does not contradict the number; the date in the note is wrong.
2. **`priceIndex.coverWeeks` 4 weeks.** SMM's threshold "below one month" is consistent with
   4. But the bible defines the stock as sellers' shelves + buyers' input + cargo in transit; the
   published carbonate series exclude ore, hydroxide and transit. On the narrow carbonate
   definition the world sits at 2–3.5 weeks at end-2026, **below** 4, which puts the index in
   the kTight branch at t0; on the model's wider definition (adding ore at ports, hydroxide, and
   transit) the chain holds ~5–7 weeks, above 4, which would be the kSlack branch. Which one the
   model's accounting gives at t0 is not decided by this note.
3. **Cover vs. real stocks of converters.** The model fills converters to targetCover x capacity
   at t0 (`firms.*` notes). Real Chinese carbonate smelters hold 0.5–1.5 weeks of output
   and traders 1–2; the model's own genome range (2–8 weeks) is above every observed stage
   except the whole-chain figure. Not changed here.

## 5. Sources

Fetched = opened and read. Excerpt = a search-engine extract of a page not opened.
1. SMM, "Notice: renaming of monthly lithium carbonate inventory indicator" (11 Jun 2026), https://www.metal.com/en/announcements/103950944-notice-renaming-of-monthly-lithium-carbonate-inventory-indicator-and-addition-of-new-indicators, fetched.
2. SMM, "Large-sample lithium carbonate inventory officially launched" (21 May 2026), https://news.metal.com/newscontent/103914986, fetched.
3. Mysteel, "Mysteel launches new weekly lithium carbonate inventory data based on 207 sampled players" (Aug 2026), https://www.mysteel.net/news/5134360-mysteel-launches-new-weekly-lithium-carbonate-inventory-data-based-on-207-sampled-players, fetched.
4. SMM, "From a surplus start to demand driven: lithium carbonate market 2025" (29 Dec 2025), https://news.metal.com/newscontent/103695828, fetched.
5. SunSirs / Futures Daily, "Changes of lithium sector after de-stocking for 8 consecutive weeks" (30 Sep 2025), https://www.sunsirs.com/uk/detail_news-26906.html, fetched.
6. Skillings, lithium supply outlook (16 Sep 2026), https://www.skillings.net/?p=101394, fetched (it cites SMM, Mysteel, Benchmark, GFEX; the ~90–100 kt methodology effect is its statement).
7. SMM, announcement on revising the weekly inventory system (3 Sep 2026), https://www.metal.com/announcements/104096229-, excerpt.
8. Mysteel, ore inventory overview 28 May 2026, https://www.mysteel.net/news/5125834-mysteel-lithium-ore-inventory-overview-as-of-may-28, excerpt (126 kt, 32 traders).
9. Mysteel, "China lithium back to yuan 160,000/t after 20-week destocking" (25 Aug 2026), https://www.mysteel.net/analysis/5138111-china-lithium-back-to-yuan-160-000t-after-20-week-destocking, fetched.
10. Benchmark Mineral Intelligence, "What is really going on with lithium inventory levels?" (4 Sep 2026), https://source.benchmarkminerals.com/article/what-is-really-going-on-with-lithium-inventory-levels-, fetched (paywalled after the excerpt).
11. Mysteel, China lithium inventory alert 25 May 2026, https://www.mysteel.net/news/5125087-china-lithium-inventory-alert-20260525, fetched.
12. SMM, China's May 2026 spodumene imports, https://news.metal.com/newscontent/103969976, excerpt.
13. SMM, June 2026 spodumene imports 768 kt, https://news.metal.com/newscontent/104016404, excerpt.
14. PLS, June 2026 Quarterly Activities Report (30 Jul 2026), https://announcements.asx.com.au/asxpdf/20260730/pdf/07267r8njvdr70.pdf, fetched (pdftotext).
15. SMM, "Monthly summary of the lithium carbonate market, July 2026", https://news.metal.com/newscontent/104049524, fetched.
16. Mysteel, "China's lithium carbonate to see inventory drawdown through Q1 2026" (11 Feb 2026), https://www.mysteel.net/analysis/5113169-chinas-lithium-carbonate-to-see-inventory-drawdown-through-q1-2026, fetched.
17. SMM, "Lithium hydroxide 2026 mid-year report", https://news.metal.com/newscontent/103999654, excerpt (the page returned 404 when opened).
18. Albemarle, Form 10-Q for Q2 2026, https://s201.q4cdn.com/960975307/files/doc_earnings/2026/q2/filing/Q22026_10-Q.pdf, fetched (pdftotext).
19. Mysteel, "Lithium likely to remain supported by demand beat, supply miss in Q4" (9 Oct 2026), https://www.mysteel.net/analysis/5143598-lithium-likely-to-remain-supported-by-demand-beat-supply-miss-in-q4, fetched.
20. Mysteel, China lithium inventory alert 8 Oct 2026, https://www.mysteel.net/news/5143297-china-lithium-inventory-alert-20261008, fetched.
21. Mysteel, GFEX warrants 55 215 lots on 1 Jun 2026, https://www.mysteel.net/analysis/5126415, excerpt.
22. Skillings, as [6] ("more than 47 000 lots at one point").
23. SunSirs, "Lithium carbonate supply and demand both expected to grow in 2026" (early Jan 2026: 44 → 26 days), https://www.sunsirs.com/uk/detail_news-28979.html (the page fetched gives only the 111.5 kt; the 44/26 days are an excerpt from the search digest).
24. SunSirs, 30 Dec 2025, https://www.sunsirs.com/uk/detail_news-29247.html, fetched (111.5 kt, week to 12 Dec, -1.88 %).

## 6. Gaps

- No Chinese carbonate or hydroxide converter discloses raw-material stock days; lepidolite and
  spodumene refiners' ore stock is invisible beyond ports and traders.
- Mysteel's ore survey and Benchmark's inventory tracker are paywalled; their absolute levels are
  not read. Port stock date within August 2026 is not stated.
- Ganfeng, Tianqi, SQM and CATL/BYD inventory days were searched and not found in the sources
  reached; Albemarle is the only listed producer with a finished-goods split.
- All Chinese series are Chinese stock only. Ex-China cover (Korea, Japan, EU, US cell makers,
  Kwinana, Rock Tech) has no public series found.
