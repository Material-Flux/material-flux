# Lithium 2026: lender price deck and debt sizing (research note for the world bible)

Research note R30b. Research date: 2026-10-04. Scope: the long-term price a lender or a feasibility study uses to appraise a new lithium-chain plant (the "price deck" or "bank case"), per product, and how lenders size project debt against it. **No engine or bible change here.** Funding terms (debt share, tenor, grace, spread) are in `lithium-2026-plant-leadtime-finance.md` (R30) and are not repeated except where a new fact corrects them. Spot prices come from `lithium-2026-prices-trade-finance.md` (R-D).

**Result in one paragraph.** A lender's long-term price is **not a fraction of spot**. It is a roughly fixed real anchor that barely moved while spot moved by a factor of 6. Spodumene SC6 decks in studies from 2021 to 2025 sit at US$1,170-1,500/t (median ~1,330; US$1,392 in Nov 2021, US$1,500 in Jun 2024, US$1,400 in Dec 2025), while spot went 1,822 (Nov 2021) -> 960 (Jun 2024) -> ~1,000 (Nov 2025) -> 2,254 (Sep 2026). The deck/spot ratio therefore ran from **0.38-0.76** when spot was high (2021-22) to **1.4-2.6** when spot was at the trough (2024-25), and is ~0.6 today. Carbonate decks sit at US$16,000-24,000/t LCE (Thacker Pass fixed US$24,000 from a Q3 2022 consultant outlook through Jan 2025). Proposed bible values: **ORE (SC6) deck US$48,400 per t Li (= SC6 US$1,350/t); REFINED deck US$101,000 per t Li (= US$19,000/t LCE)**, both fixed in real terms, plus a minimum DSCR of **1.40 on the deck** (1.30 with contracted offtake, 1.50 for uncontracted recyclers), sizing as the lesser of the gearing cap and the DSCR-sculpted debt. China: base 5-year LPR **3.5 %** (1-year 3.0 %), spread 0.7-1.15 pp, all-in ~4.2-4.65 %. No lender deck has been published for cell plants or recyclers; the proxy is the contracted offtake price (§5). The weakest part is the DSCR number: no lithium loan discloses its covenant level; the 1.3-1.5x figure is secondary (§4).

## 0. Conventions

- **Grades:** A = primary (filing, ASX/SEC document, official release), B = reputable secondary, C = derived with arithmetic shown.
- **"fetched"** = the document was opened (page or PDF text for ASX/SEC files) and the number read in it. **"excerpt"** = the figure rests on a search-result excerpt; the page was not opened.
- **UNVERIFIED** = could not be opened or found; never used as a sourced value.
- Conversions (R-D): SC6 = 0.0279 t Li per t; LCE = 0.1878; LiOH·H2O = 0.1655. $/t Li = $/t product / factor.
- Real, not nominal: every deck below is stated "real" by its source, or a flat figure over the life of mine.

## 1. Table A: price decks in feasibility studies and reserve statements

Spot is the same-date or same-period market price for the same product, so a deck/spot ratio can be formed. FOB vs CIF differs by ~US$30/t and is ignored in ratios.

| Study (date) | Product | Deck | Spot at the date | Deck / spot | Lender "bank case" lower than deck? | Source | Grade |
|---|---|---|---|---|---|---|---|
| Liontown Kathleen Valley DFS (11 Nov 2021) | SC6, $/t | **1,392 FOB** (1,422 CIF) weighted LOM average; Roskill annual forecast 2024-41, 2041 price held to 2046. Ore Reserve priced at **740 FOB** | Platts SC6 3-month average **1,822 FOB** | **0.76** (reserve price: 0.41) | not published; the 2023/24 debt documents require a model "based off ... independent price forecasts" (Table C) | ASX 11 Nov 2021 (https://announcements.asx.com.au/asxpdf/20211111/pdf/452v4dtgf2cs05.pdf, fetched) | A |
| Firefinch/Leo Goulamina DFS update (6 Dec 2021) | SC6, $/t | **1,250 real, years 1-5; 900 real thereafter; LOM average 978**. Text: "Relative to spot pricing and recent price forecasts a conservative ... price"; "long term prices adopted by others range up to US$1,400" | "US$2,000 to US$2,300 at the time of writing" | **0.45** (978 / 2,150); 0.58 for years 1-5 | offtake carries a "floor price during the debt period" | ASX 6 Dec 2021 (https://announcements.asx.com.au/asxpdf/20211206/pdf/453thn0vcvj5l1.pdf, fetched) | A |
| Lithium Americas Thacker Pass FS (Nov 2022; MD&A FY2022) | Li2CO3, $/t | **24,000** flat, "Based on Q3 2022 long-term lithium carbonate price outlook from a leading industry market consultant" | USGS 2022 US average 63,700 (R-D) | **0.38** | sensitivities -25 % (18,000) and +25 % (30,000) only | LAC annual report FY2022 (https://www.sec.gov/Archives/edgar/data/1440972/000119312523088471/d440457dex993.htm, fetched) | A |
| Atlantic Lithium Ewoyaa DFS (Jul 2023) | SC, $/t | 1,587 FOB Ghana, LOM | not collected | n/a | n/a | Global Mining Review 6 Jul 2023 (https://www.globalminingreview.com/mining/06072023/atlantic-lithium-announces-dfs-for-ewoyaa-project-ghana/amp/, excerpt) | B |
| Pilbara Minerals P2000 PFS (21 Jun 2024) | SC6, $/t | **1,500 CIF real** (SC5.2: 1,300). Ore Reserve at **1,450**. NPV8 stays positive at 1,000 flat (A$0.9 bn vs A$2.6 bn at 1,500). Chart compares the deck with "consensus forecasts from 11 market experts" and the Benchmark Q1-24 forecast | June-quarter 2024 SC6.0 CIF-equivalent **960** | **1.56** | not applicable (funded from cash; EFA/CEFC letters of support up to A$400 m) | ASX 21 Jun 2024 (https://announcements.asx.com.au/asxpdf/20240621/pdf/064snjgd3c8grt.pdf, fetched); quarterly report ASX 24 Jul 2024 (https://announcements.asx.com.au/asxpdf/20240724/pdf/065w7ngdhy72v6.pdf, fetched) | A |
| Lithium Americas Thacker Pass reserve update (effective 31 Dec 2024; filed Jan 2025) | Li2CO3, $/t | **24,000** (unchanged from 2022); pit shell optimised at 29,000; -25 % case 18,000 (IRR 12.8 %, NPV8 US$3.4 bn) | China CIF spot ~9,300 (Jan 2025, USGS via R-D) | **2.6** | the DOE closed a loan at this deck; downside case shown at 18,000 | LAC 8-K Jan 2025 (https://www.sec.gov/Archives/edgar/data/1966983/000119312525002534/d909276dex991.htm, fetched); 10-K FY2025 (https://www.sec.gov/Archives/edgar/data/1966983/000119312526115081/lac-20251231.htm, fetched) | A |
| ioneer Rhyolite Ridge, reserve statement (20-F, filed 2026) | Li2CO3, $/t | **19,351** reserve sales price | date of the price basis not read | n/a | n/a | ioneer 20-F (https://www.sec.gov/Archives/edgar/data/0001896084/000114036126017853/ef20070398_20f.htm, fetched) | A |
| Sayona/Elevra North American Lithium impairment test (FY to 30 Jun 2025) | SC, $/t real | **655 to 1,374** | June-quarter 2025 about 600-850 | ~1-1.6 | n/a | Sayona 20-F XBRL R55 (https://www.sec.gov/Archives/edgar/data/1739016/000114036125040022/R55.htm, fetched) | A |
| PMET Shaakichiuwaanaan CV5 FS (20 Oct 2025) | SC5.5, $/t | **1,221** long-term (= SC6-equivalent 1,332, C) | USGS FOB Australia ~800 (Jan) to 970 (Nov 2025) | ~1.4 | n/a | AAP/Cision 20 Oct 2025 (https://prod-ss.aap.com.au/aapreleases/cision20251020ae02217, excerpt) | B |
| Global Lithium Resources Manna DFS (4 Dec 2025) | SC6, $/t | **1,400 CIF** (SC5.5: 1,253); breakeven (EBITDA = 0) 784; "consensus long term price scenarios"; pit shells at 1,500-2,000 | USGS FOB 970 (Nov 2025) + ~30 freight = ~1,000 CIF | **1.4** | n/a | ASX 4 Dec 2025 (https://bulletin.webull.com/qbd/announcement/20251204/499501510/63ce97c46b4f25e275323a3cea1c50bd.pdf, fetched) | A |
| Lithium Universe Bécancour refinery DFS (date UNVERIFIED, ~Dec 2025) | SC6 and LCE | **1,170** SC6 and **20,970** LCE | n/a | n/a | n/a | Stockhead (https://stockhead.com.au/resources/lithium-universe-enters-final-investment-decision-for-becancour-lithium-refinery, excerpt) | B |
| Kidman/SQM Mt Holland PFS (2018; context) | LiOH, $/t | 14,074 for the first 10 years, 15,115 LOM | n/a | n/a | n/a | Argus (https://www.argusmedia.com/pt/news/1813257-ore-reserve-underpins-mt-holland-li-project, excerpt) | B |

**Reading.** (1) The deck is anchored, not indexed: SC6 decks 1,392 (2021), 1,500 (2024), 1,400 (2025) while spot went 1,822 -> 960 -> ~1,000. The log change of the deck over 2021-25 is about 0; spot's is -0.6. (2) A deck below spot (0.4-0.8) appears in 2021-22, when spot was far above the cost curve; a deck above spot (1.4-2.6) appears in 2024-25, when spot was below the incentive level. A single fraction-of-spot rule fits neither. (3) The one study with a documented revision shows the lag: Roskill "revised their long-term price 2024-2041 forecast following the rapid acceleration of near-term spot prices" (Kathleen Valley DFS, Nov 2021). Decks move in steps, after spot has moved for a year or more. (4) Reserves are priced lower than the study deck in Kathleen Valley (0.53) and Pilgangoora (0.97) and higher in Thacker Pass (1.21, for pit optimisation); no consistent bank haircut can be read from reserve prices.

## 2. Table B: broker and consultant long-term decks

| Source | Date | Product | Long-term figure | Spot context | Grade |
|---|---|---|---|---|---|
| Roskill (Wood Mackenzie) via Liontown | Nov 2021 | SC6 CIF, real, 2024-41 | weighted average 1,422 CIF | spot 1,822 | A (via the DFS, fetched) |
| "Leading industry market consultant" via Lithium Americas | Q3 2022 | Li2CO3 | 24,000 | spot ~60,000+ | A (footnote, fetched) |
| Goldman Sachs | 11 Mar 2025 | SC6 / Li2CO3 / LiOH | **1,185 / 15,965 / 15,965** (2026: 969 / 13,250 / 14,275; 2028: 1,264 SC6) | spot ~9,300 carbonate | B (Motley Fool Australia, https://www.fool.com.au/2025/03/11/heres-the-lithium-price-forecast-through-to-2028/, search excerpt, date from the URL) |
| Goldman Sachs | 20 Nov 2025 | Li2CO3, 2026 average | 8,900 (range 10,000-12,500 near term) | spot rising from 99,250 CNY | B (iTiger, https://www.itiger.com/hans/news/1128840533, fetched); this is a 2026 forecast, not a long-term deck |
| Pilbara Minerals P2000 chart | Jun 2024 | SC6 | consensus of 11 experts and Benchmark Q1-24 plotted against the 1,500 deck; Benchmark scenario rises after 2028 then "moderat[es] to a stable long-term average"; NPV A$5.4 bn vs A$2.6 bn at 1,500 | | A (fetched; the numeric consensus line is a chart, not readable) |
| Macquarie | 2026 | SC6 2026 / LCE 2026 | 2,050 / 25,000 for CY26; long-term "largely unchanged" | | B (search excerpt, date and source page not opened) |
| UBS | 2026 | SC6 | 3,131 (2026), 3,469 (2027); no long-term figure | | B (excerpt) |
| Benchmark and Fastmarkets | Sep 2026 | spot only | Benchmark carbonate 19,750 (2 Sep 2026); Fastmarkets 2026 average ~23,800 | | B (excerpt) |
| Incentive price (Benchmark, WoodMac, CRU) | 2026 | LCE | **not found.** Only a trade-press line that the "incentive price required for Western brine and hard-rock projects to secure project financing" underpins today's prices | | UNVERIFIED |

No lender's own deck has been published. The only public statements on how a lender builds its case are the Liontown facility terms (Table C: model "based off ... independent price forecasts") and the Vulcan note that the lenders' technical adviser RPMGlobal reviewed the base case and recommended "immaterial adjustments ... to reach a robust business case including conservative production and cost assumptions" (ASX/EQS release via Global Mining Review, 28 May 2026, excerpt).

## 3. Why a fixed anchor, and what it relates to

- **Marginal-cost check.** SC6 at 1,350 is 2.3x the 575-625 FOB cash cost of Pilgangoora (R-D §4a) and above the 1,200-1,500 "to justify reopening" that trade press quotes (R-D S22). It is close to a long-run marginal cost of new Australian hard rock: Manna's breakeven is 784, Kathleen Valley's AISC ~452 in 2021 dollars before capex recovery. A deck near 1,350 means "the price at which a new hard-rock mine earns about its hurdle rate", which is also what an incentive price is.
- **Carbonate cross-check.** 7.5 t SC6 per t LCE x 1,350 = 10,125, plus conversion cost and margin of 6,000-8,000, gives 16,000-18,000 per t LCE for an integrated chain. Goldman's pair (SC6 1,185, LCE 15,965) is the same arithmetic. Standalone clay and brine projects need more (Thacker 24,000, Rhyolite 19,351), so the REFINED deck of 19,000 sits between the two groups.
- **Today's spot against the deck.** At 22 Sep 2026 spot, ORE 80,800 vs deck 48,400 = 0.60; REFINED 94,600-105,200 vs deck 101,000 = 0.96-1.07. Spodumene spot is far above its deck because Chinese converters are short of feed (R-D); carbonate spot has almost fallen back to the deck.

## 4. Table C: debt sizing

| Case | Sizing rule / coverage test | Debt share | Pricing and tenor | Source | Grade |
|---|---|---|---|---|---|
| Liontown Kathleen Valley A$760 m facilities (19 Oct 2023) | Covenants: **DSCR, loan life coverage ratio (LLCR) and reserve tail ratio**; levels not disclosed. Quarterly straight-line amortisation, balloon, cash sweep (EFA A$200 m 10 y; CEFC/commercial A$450 m 7 y; A$110 m 3 y revolver, cash sweep) | A$760 m / A$1,136 m = 67 % (R30) | "attractive margin" (not stated) | ASX 19 Oct 2023 (https://announcements.asx.com.au/asxpdf/20231019/pdf/05w84gt701nvdx.pdf, fetched) | A (structure), levels UNVERIFIED |
| Liontown A$550 m bridge (13 Mar 2024) | Drawdown needs a "Base Case Financial Model ... based off ... independent price forecasts ... which demonstrates compliance with financial ratios"; an updated model due by 31 Jul 2024 "approved by an independent technical expert" | n/a | BBSY + fixed margin, ratchets, **never more than 4 %**; capitalised interest; bullet 31 Oct 2025; senior secured | ASX 13 Mar 2024 (https://announcements.asx.com.au/asxpdf/20240313/pdf/061fpj6wfydmrg.pdf, fetched) | A |
| Thacker Pass DOE ATVM (closed Oct 2025) | no coverage ratio disclosed; the loan was restructured with **$184 m of debt service deferred** out of the first 5 repayment years; tenor ~23 y; Treasury + **0 %** spread | $1.97 bn / $2.93 bn = 67 % (R30, C) | Treasury rate fixed at each draw (~5.2 %) | LAC 10-K FY2025 (fetched) | A |
| ioneer Rhyolite Ridge DOE ATVM (Jan 2025) | first draw conditional on "a project finance model bring down"; 20 y, Treasury fixed at each advance | $968 m principal; share not obtained | | ioneer 6-K and 20-F (fetched) | A |
| Vulcan Lionheart (financial close 28 May 2026) | lenders' base case reviewed by RPMGlobal; "60:40 gearing" cited for contingent funding; 13 banks plus EFA and EIB | €1.185 bn debt / €2.2 bn = **54 %** (C) | tenor, margin and DSCR not disclosed | Global Mining Review (fetched, no terms); V-ER, 17 Dec 2024 (https://v-er.eu/blog/e879m-a1-45bn-conditional-debt-commitment-letter-signed-for-phase-one-lionheart-project/, fetched) | A/B |
| AESC Douai | term loans 11 y, **cash sweep** because the Renault offtake (100 % of phase 1) is shorter than the 11.5 y average tenor; Euribor + 250-350 bp | 65-75 % (R30) | | PFI (https://www.pfie.com/pfi-awards/1491749/pfi-help, fetched in R30) | B |
| Li-Cycle Rochester DOE ATVM (7 Nov 2024) | **15 y, maturity 15 Mar 2040, principal grace to 15 Jun 2027**, Treasury + 0 %; draw conditional on a **$173 m reserve account** (up to $97 m by letter of credit) | $445 m / $960 m = 46 % (R30) | | Li-Cycle release (https://www.silicon.co.uk/press-release/li-cycle-closes-upsized-475-million-loan-facility-with-u-s-department-of-energy-to-support-development-of-the-rochester-hub-project, fetched) | A |
| General mining project finance, secondary | minimum DSCR "around **1.2x to 1.4x**", with **1.5x to 1.7x** "increasingly relevant in downside cases"; senior debt 40-60 % of funding; margin 150-350 bp over benchmark; conservative price deck with base and downside cases | | | Skillings Mining Intelligence "Mining finance: 5 project metrics lenders are repricing" (https://www.skillings.net/mining-finance-5-project-metrics-lenders-are-repricing/, search excerpt; the page itself would not open) | B, weak |
| Textbook ranges | DSCR targets rise with risk: 1.20-1.50x contracted infrastructure, 1.50-2.00x less contracted, 2.00-2.50x resource assets, **2.50-3.50x+ "mining developments" exposed to commodity swings**; a 1.30x LLCR is used as an example for a lithium mine | | | Breaking Into Wall Street (https://breakingintowallstreet.com/kb/project-finance/debt-service-coverage-ratio/ and .../loan-life-coverage-ratio/, fetched) | B |

**Reading.** (1) Every lender instrument found tests debt against a modelled case built on an *independent price forecast*, with DSCR/LLCR covenants; the levels are never disclosed. (2) Sizing is the lesser of a gearing cap (54-75 %, central 65 %) and a coverage constraint; state lenders (DOE) pay no spread and defer debt service in the early years, commercial lenders use quarterly straight-line amortisation with a cash sweep. (3) The two DSCR statements agree on the order of magnitude when read together: ~1.3-1.5x on a *conservative* case, or 2-3x on an unconservative one. The lender price is the conservative part, so the 1.3-1.5x belongs on the deck, not on spot. (4) Illustration with public Thacker Pass numbers (C, not for fitting): Phase 1 40 kt/y LCE, operating cost 6,743/t (FS 2022), deck 24,000, so EBITDA = 40,000 x (24,000 - 6,743) = US$690 m per year; US$1.97 bn at 5.2 % over 23 years has an annuity factor of 13.24 and a payment of US$149 m, so DSCR (on EBITDA, before tax) = 4.6x. The DSCR constraint is slack; the binding limit is the 67 % gearing. At 1.4x the debt service would be covered down to a price of (149 x 1.4 / 40,000 = 5,215) + 6,743 = ~US$11,960/t. A DOE-style 0 %-spread 23-year loan is therefore far less demanding than a 7-10 year commercial tranche, where the same debt would cost ~US$294 m per year at 8 %/10 y and DSCR would be 2.3x on EBITDA at the deck.

## 5. Cells and black mass (recyclers)

No lender price deck exists in public for a cell plant or a recycler.

- **Cell plants.** The lender's revenue case is a *contract*, not a price forecast: AESC Douai debt rests on Renault's offtake of 100 % of phase 1, with a cash sweep for the period after the contract expires (PFI, B, fetched in R30). No $/kWh cell price assumption was found (Northvolt, PowerCo, ACC, Ultium: all undisclosed). Best proxy (C): the lender's cell price is the contracted price with metal pass-through, so the *spread* between cell price and lithium content cost is what is fixed, not the cell price itself. In the model this suggests deck_cell = realised cell price at the contract (spot with a 3-6 month lag, R-D §2a) rather than a long-term anchor.
- **Recyclers.** Li-Cycle's DOE loan was sized on equity plus a $173 m reserve account, not on a price case (A). Black mass trades at 70-73 % payable of Li content on NCM (R-D, Fastmarkets Nov 2025, A). Proxy (C): a recycler's lender case = REFINED deck x payable on the input side and REFINED deck on the output side; the margin at the deck is thin or negative (`docs/research/notes/real-world-2026.md`: recyclers at zero or negative margin on spot inputs). This is why no recycler has closed commercial project debt (R30 Table B).
- **Refiners.** Funded from corporate balance sheets (R30). Lithium Universe's Bécancour refinery DFS (SC6 1,170, LCE 20,970) is the only refiner deck found, with debt talks "at the funding stage" (B, excerpt).

## 6. China rates

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| 1-year LPR | **3.00 %** | unchanged since May 2025; held again 20 Aug 2026 (14th consecutive hold at the July fixing) | investinglive, 20 Aug 2026 (https://investinglive.com/central-banks/china-s-5-year-and-1-year-loan-prime-rate-lpr-remain-at-3-5-and-3-respectively/, fetched) | B |
| 5-year-plus LPR | **3.50 %** | same | same | B |
| 21 Sep 2026 fixing | not confirmed in any source | | UNVERIFIED |
| New corporate loans, weighted average | 3.04 % (June 2026), ~20 bp below a year earlier; **manufacturing 2.74 %**, wholesale and retail 3.24 % | PBoC Q2 2026 report and press conference of 15 Jul 2026 | https://wiki.private.law/en/china-lending.md (fetched; a secondary summary of the PBoC release) | B |
| Plant-loan spreads | Microvast **1-year LPR + 115 bp**, ~5 y; Sunrise (Guizhou) **LPR + 70 bp**, floating, **14 y** | 2024-25 | R30 Table B (A) | A |
| Ex-China comparator | 3-month SOFR **3.87 %** and 10-year Treasury **5.11 %** on 23 Sep 2026 (3.66 % and 4.79 % on 2 Sep) | Sep 2026 | search excerpt of a rates aggregator; the swing in three weeks is suspicious | B, weak. Dec 2025 SOFR 3.87 % (`lithium-2026-credit-working-capital.md`, B) |

**R30's 1-year LPR of 3.0 % is confirmed.** A plant loan of 5+ years normally prices off the 5-year-plus LPR (3.5 %), which is the base to use for a new plant; R30 used the 1-year rate (3.0 %), which understates the all-in rate by 0.5 pp for multi-year loans. All-in China = 3.5 % + 0.7 to 1.15 pp = **4.2-4.65 %**, with a below-LPR price (2.74 % average) possible for manufacturing borrowers with state support.

## 7. Proposed bible values

| Parameter | Value | Range in evidence | Basis |
|---|---|---|---|
| `leaderDeck.ORE` (SC6, real) | **US$48,400 per t Li** (= SC6 US$1,350/t) | 35,000-53,800 (SC6 978-1,500) | Median of post-2024 decks (1,170, 1,185, 1,332, 1,400, 1,500 = 1,332) plus the 2021 Roskill deck of 1,392, rounded up by US$18 and read as CIF; see §8 |
| `leaderDeck.REFINED` (carbonate / hydroxide, real) | **US$101,000 per t Li** (= US$19,000/t LCE; for hydroxide use the same value per t Li) | 85,000-127,800 (LCE 15,965-24,000) | Median of Goldman 15,965, Rhyolite 19,351, Lithium Universe 20,970, Thacker 24,000 = 20,160; shaded to 19,000 by the integrated-chain arithmetic in §3 |
| Deck rule | **Fixed real anchor, reviewed in steps**: deck_t = anchor, plus an optional lagged revision `anchor x (1 + 0.1 x (mean spot of the last 3 years / anchor - 1))` clipped to ±25 % | | Evidence for "fixed" is strong (Table A). Evidence for the size of the revision is a single case (Roskill 2021); the 0.1 weight is an **assumption (C)** and the simplest valid choice is the fixed anchor |
| Deck / spot rule | **Not proposed.** A fraction-of-spot rule is contradicted by Table A (0.38-2.6) | | |
| Cell plants and recyclers | deck = realised contract price (cells: spot with a 3-6 month lag); recycler deck = REFINED deck x payable 0.70 on the input side | | §5, C |
| Minimum DSCR on the deck | **1.40** mine and refiner; **1.30** cell plant with contracted offtake; **1.50** recycler | 1.2-1.4 traditional, 1.5-1.7 downside (B); covenant levels undisclosed | §4 |
| Sizing | **debt = min( debtShare x capex , DSCR-sculpted debt )**. DSCR-sculpted debt = PV at the loan rate over the tenor of CFADS(deck) / DSCR; for flat CFADS, `CFADS / DSCR x (1 - (1+r)^-n) / r` | | §4 |
| Gearing cap | R30's `debtShare` (mine 0.67, refiner 0.50, cell 0.65, recycler 0.45) is kept as the cap | 54-75 % observed (Vulcan 54 %, Thacker 67 %, KV 67 %, AESC 65-75 %) | R30 and §4 |
| Loan test | plant is financed only if the project at the **deck** pays back within the tenor and the DSCR-sculpted debt is at least a minimum share of the cap | | model choice, 2026-10-04 |
| China base rate | **3.5 %** (5-year LPR); sensitivity: 1-year LPR 3.0 % | | §6 |
| China spread | **0.9 pp** (range 0.7-1.15) | | Sunrise 0.70, Microvast 1.15 |
| China all-in | **4.4 %** | 4.2-4.65 % | |
| Ex-China base rate | **3.9 %** (SOFR); state lenders: 5.0 % long-dated Treasury, 0 % spread | 3.66-3.87 % SOFR; 4.8-5.1 % Treasury | §6, weak |
| Ex-China spread | 2.5-3.5 pp commercial (central 3.0 pp for cells, 2.0 pp blended mine/refiner per R30); 0 pp state | | R30 |
| Ex-China all-in | **~6-7 %** commercial; ~5 % state | | |

## 8. Derivation

- **ORE deck.** Decks in SC6 US$/t: Kathleen Valley 1,392 (FOB; 1,422 CIF), Goulamina 978 (LOM average), PLS P2000 1,500 (CIF), PMET 1,221 SC5.5 x 6/5.5 = 1,332 (C), Manna 1,400 (CIF), Goldman 1,185, Lithium Universe 1,170. Sorted: 978, 1,170, 1,185, 1,332, 1,392, 1,400, 1,500; median **1,332**; median of the post-2024 five = 1,332. I rounded to **1,350** (CIF; ~1,320 FOB). 1,350 / 0.0279 = **48,387 -> 48,400 per t Li**. Range 1,170-1,500 -> 41,900-53,800 (Goulamina's 978 -> 35,000 is a 2021 low outlier).
- **REFINED deck.** LCE decks: 15,965 (Goldman, Mar 2025), 19,351 (Rhyolite reserve), 20,970 (Lithium Universe), 24,000 (Thacker); median **20,160**. The integrated-chain arithmetic gives 16,000-18,000 (§3). I took **19,000**. 19,000 / 0.1878 = **101,171 -> 101,000 per t Li**. Range 15,965 -> 85,000 and 24,000 -> 127,800.
- **Ratios in Table A.** 1,392 / 1,822 = 0.764. 978 / 2,150 = 0.455. 24,000 / 63,700 = 0.377. 1,500 / 960 = 1.563. 24,000 / 9,300 = 2.58. 1,400 / (970 + 30) = 1.40.
- **Debt shares.** Vulcan 1,185 / 2,200 = 53.9 %. Others from R30.
- **Thacker illustration.** Payment = 1,970 / ((1 - 1.052^-23) / 0.052) = 1,970 / 13.24 = 149; 1.052^-23 = 0.3117. EBITDA 40,000 x 17,257 = US$690 m; 690 / 149 = 4.6. Commercial comparison: 1,970 x 0.08 / (1 - 1.08^-10) = 1,970 x 0.1490 = US$294 m; 690 / 294 = 2.3.
- **DSCR 1.40 / 1.30 / 1.50.** The midpoint of the 1.3-1.5x traditional band is 1.4 for an unhedged commodity project on a conservative price. Cells with a 100 % offtake (AESC) sit at the low end (contracted revenue: 1.20-1.50x in the textbook table). Recyclers have no contracts and thin margins, so the high end. **These three values are assumptions (C) anchored on a B-grade range**, not a covenant read from a loan.

## 9. What is weak

- **DSCR level.** No lithium or battery project discloses its covenant. The 1.3-1.5x and 1.2-1.4x figures come from a trade-press article (search excerpt) and a training site. The Kathleen Valley documents name DSCR, LLCR and reserve tail ratio but give no level.
- **No bank case.** No lender case that is lower than the study deck was published for any lithium project. Table A shows only the study deck and, in some cases, the reserve price. The statement "lenders use a lower bank case" rests on the Skillings excerpt and on the Thacker -25 % sensitivity.
- **Deck anchor sample.** Seven spodumene decks and four carbonate decks, mostly from companies promoting a project, with the date of three of them uncertain (Rhyolite basis, Lithium Universe, Ewoyaa). Consensus and incentive prices from Benchmark, Wood Mackenzie and CRU are not public and not found; Macquarie and UBS figures are excerpts without the source page.
- **Spot at the study date.** For Thacker Jan 2025, PMET, Manna and Goldman, spot is a monthly or quarterly figure, not the day, so ratios are good to ±0.2.
- **Cells and recyclers.** No lender-side data at all; §5 is a proxy.
- **Rates.** The 21 Sep 2026 LPR fixing was not found. SOFR and Treasury values are from an aggregator excerpt that moves 20-30 bp in three weeks.
- **Skillings page.** Could not be fetched (DNS failure); only the search excerpt was read.

## 10. Open questions

- Should the deck be per product (ORE, REFINED) only, or also per technology (clay/brine at 24,000 vs hard-rock chain at ~17,000 LCE)? The evidence shows a spread of ~7,000 per t LCE between the two groups.
- Should the DSCR test use tax-paid cash flow (CFADS) and the engine's own tax, or EBITDA? The illustration used EBITDA, which flatters DSCR.
- Does the engine want the optional lagged revision of the deck? It adds one parameter on thin evidence; the fixed anchor needs none.
- Should state-lender terms (0 % spread, 15-24 y, deferred early service) be a separate lender class from commercial banks? Thacker Pass, Rhyolite Ridge and Li-Cycle all used it, and it changes the DSCR constraint from binding to slack (§4).
