# Lithium 2026: plant permitting, build time and funding (research note for the world bible)

Research note R30. Research date: 2026-10-02. Scope: how long a new plant takes from decision to first output (permitting plus construction) per firm class, and how its capex is funded and repaid. **No engine or bible change here.** Credit instruments and working-capital terms are in `lithium-2026-credit-working-capital.md` and are not repeated.

**Result in one paragraph.** Real plants take 2 to 5 years from decision to first output, and the West is slower than China. Hard-rock mines took 109-160 weeks from FID, brine and clay mines 245-260 weeks from construction start, refiners 117-208 weeks, cell plants 113-178 weeks outside China and ~113 weeks in China, recyclers 52-156 weeks in China (plans) and 205+ weeks or failure in the US. The bible's China refiner lead time of "1-1.5 y" is not supported: the one China datapoint runs ~120 weeks. Permits cost 12-26 weeks between decision and construction start, and years before the decision for mines. Greenfield debt is 61-75% of capex where observed (Thacker Pass 67%, Kathleen Valley 67%, AESC Douai 75%/65%, Microvast 61.5%), interest is capitalised during construction, grace runs through construction plus 6-12 months, and tenors are 7-11 years commercial and 20-24 years state (DOE).

## 0. Conventions

- **Grades:** A = primary (filing, official release, contract), B = reputable secondary, C = derived with arithmetic shown.
- **"fetched"** = the page was opened. **"excerpt"** = the figure rests on a search-result excerpt, the page was not opened. Treat excerpt-only dates as possibly off by months.
- **UNVERIFIED** = could not be opened or found; never used as a sourced value.
- Weeks: 1 week = 7 days; 52 weeks = 1 year. Month-to-week conversions use 4.33 weeks per month.
- Base rates: SOFR was 3.87% at 31 Dec 2025 (`lithium-2026-credit-working-capital.md`, B); 1-year China LPR was 3.0% in Aug 2026 (B, TrendForce datatrack). Term SOFR was not obtained.

## 1. Table A: decision to first output, in weeks

| Class / region | Project | Permitting / approvals | Construction / commissioning (weeks) | Total | Source | Grade |
|---|---|---|---|---|---|---|
| Mine, AU hard rock | Kathleen Valley | before FID, not found (UNVERIFIED) | FID 29 Jun 2022 → first concentrate 31 Jul 2024 = **109** | 109 | Liontown ASX release 31 Jul 2024 (https://announcements.asx.com.au/asxpdf/20240731/pdf/0664knqjls21fc.pdf); FID date from Mining Weekly 21 Jul 2022 (https://www.miningweekly.com/article/liontown-moves-ahead-with-kathleen-valley-2022-07-21); excerpts | B/C |
| Mine, AU hard rock | Mt Holland (Covalent) | FID Feb 2021 → construction start Jul 2021 = **~21** (Kwinana refinery EPA approval still pending at FID) | construction start Jul 2021 → opening 7 Mar 2024 = **~139** | FID → output **~160** | Wesfarmers FID (https://www.wesfarmers.com.au/util/news-media/article/2021/02/17/mt-holland-lithium-project-final-investment-decision, fetched); Mining Weekly 16 Jul 2021 (https://www.miningweekly.com/article/construction-starts-on-mt-holland-2021-07-16); Wesfarmers first shipment page (https://www.wesfarmers.com.au/sustainability/fy2024/our-stories/first-spodumene-concentrate-shipment); excerpts | B/C |
| Mine, AU brownfield | Pilgangoora P1000 | n/a | FID 29 Mar 2023 → first ore Q1 2025 = ~100 (planned) | ~100 | Mining Weekly 29 Mar 2023 (https://www.miningweekly.com/article/pilbara-pulls-the-trigger-on-a560m-p1000-2023-03-29), excerpt | B (plan; brownfield) |
| Mine, US clay | Thacker Pass | Record of Decision Jan 2021 → construction Mar 2023 = **~113** (litigation upheld Feb 2023) | construction Mar 2023 → mechanical completion late 2027 = **~245** (about 4.7 y; matches `lithium-2026-mining.md` §4) | ROD → completion ~358 | Lithium Americas (https://lithiumamericas.com/news/news-details/2023/Lithium-Americas-Commences-Construction-at-Thacker-Pass/default.aspx), excerpt; `lithium-2026-mining.md` §4 | B |
| Mine, AR brine | Cauchari-Olaroz | n/a | construction 2018 → first lithium 12 Jun 2023 = **~260** (month of start unknown) | ~260 | Lithium Americas 40-F FY2023 (https://www.sec.gov/Archives/edgar/data/1440972/000095017024034767/laac-ex99_1.htm), excerpt | A/B |
| Mine, China | Jiangxi vs James Bay permitting | China ~2 y = **~104**; Canada ~6 y = **~312** | n/a | - | CRU via `lithium-2026-mining.md` §4 | B |
| Mine, China brine | Zangge Mamicuo | approval received | construction "two years" = **~104** (plan) | ~104 | Yicai (https://www2.yicaiglobal.com/news/zangge-hits-record-high-after-tibet-lithium-project-gets-green-light), excerpt | B (plan) |
| Mine, China brine | Zijin Lakkor Tso | start date UNVERIFIED | pilot Nov 2022 → phase 1 production Mar 2025 | - | Mining Weekly 10 Apr 2026 (https://www.miningweekly.com/article/lakkor-tso-salar-china-2026-04-10; fetch returned 403) | B, weak |
| Refiner, ex-China | Tianqi Kwinana | state approval 6 Sep 2016 | Sep 2016 → commissioning ceremony 18 Dec 2018 = **~117**; first product only 2022 (`lithium-2026-conversion-cells.md`) | ~117 to 330 | WA Government statement 6 Sep 2016 (https://www.wa.gov.au/government/media-statements/Barnett%20Liberal%20National%20Government/Green-light-for-lithium-plant-in-Kwinana-20160906); AsianMetal Dec 2018 (https://www.asianmetal.com/news/1463234/Tianqi-Lithium's-first-fully-owned-overseas-plant-under-commissioning); excerpts | B |
| Refiner, ex-China | Covalent Kwinana | FID Feb 2021 → construction ~Jul 2021 = ~21 | construction start → first product Jul 2025 = **~208** | FID → output ~231 | Wesfarmers FID (fetched); first product date from `lithium-2026-conversion-cells.md` | B/C |
| Refiner, ex-China | Tesla Robstown | not found (UNVERIFIED) | groundbreaking 8 May 2023 → operational 14 Jan 2026 = **~140** | ~140 | Texas Governor (https://gov.texas.gov/news/post/governor-abbott-celebrates-new-tesla-lithium-refinery-in-robstown); KXAN, excerpt | B |
| Refiner, ex-China | Albemarle Kemerton | n/a | construction Jan 2019, plan to Mar 2021 = ~115 (plan only; actual UNVERIFIED) | - | Albemarle 8-K (https://www.sec.gov/Archives/edgar/data/915913/000091591321000008/a2-2x20218xkexhibit993.htm), excerpt | B (plan) |
| Refiner, China | Tianqi Zhangjiagang 30 kt | n/a | announced ~May 2023 (page 404, UNVERIFIED) → completed 25 Sep 2025 = **~120** (28 months); phase 1 was planned at "two years" | ~120 | Mysteel (https://www.mysteel.net/news/5099832-flash-tianqi-lithiums-30-000-tonne-battery-grade-lithium-hydroxide-project-has-been-completed-and-put-into-operation, fetched: completion date and CNY 1.8 bn only) | B/C, weak |
| Refiner, China | Ganfeng 25 kt hydroxide | n/a | planned 18 months = ~78 | ~78 (plan) | AsianMetal (https://www.asianmetal.com/news/1447715/Ganfeng-Lithium-plans-to-construct-25,000tpy-battery-grade-lithium-hydroxide-project-, page errored, search excerpt only) | UNVERIFIED |
| Cell plant, ex-China | Northvolt Ett | environmental court permit < 6 months after the final application (~26) | construction 25 Oct 2019 → first cell 28 Dec 2021 = **~113** | ~113+ | Northvolt (https://northvolt.com/articles/construction-begins-at-northvolt-ett/ and https://northvolt.com/articles/first-cell/), excerpt | B |
| Cell plant, ex-China | CATL Erfurt | partial BImSchG permits, second one Apr 2022 (runs in parallel) | groundbreaking Oct 2019 → series production H2 2022 (Dec 2022) = **~165** | ~165 | electrive (https://electrive.com/2022/12/22/catl-kicks-off-cell-production-in-germany), excerpt | B |
| Cell plant, ex-China | PowerCo Salzgitter | - | groundbreaking Jul 2022 → first cells 17 Dec 2025 = **~178** | ~178 | `lithium-2026-conversion-cells.md` (VW press release) | A |
| Cell plant, China | CATL Yibin phase 1 | - | start Oct 2020 → full production 19 Dec 2022 = **~113** | ~113 | electrive (https://www.electrive.com/2020/01/02/catl-begins-building-battery-factory-in-china) and S&P Global, excerpt | B |
| Cell plant, China | Tesla Shanghai (vehicle plant, proxy) | - | 7 Jan 2019 → first cars Dec 2019 = ~48 | ~48 | Wikipedia/Xinhua (https://en.wikipedia.org/wiki/Gigafactory_Shanghai), excerpt | B, proxy only |
| Recycler, US | Li-Cycle Rochester | SEQRA Nov 2021, air permit Mar 2022 (~17 weeks) | construction Jan 2022, commissioning planned 2023, paused 2023, never finished | n/a (failed) | Li-Cycle POS AM (https://www.sec.gov/Archives/edgar/data/1828811/000119312522203628/d280815dposam.htm), excerpt; `lithium-2026-credit-working-capital.md` for the failure | A/B |
| Recycler, US | Ascend Apex 1 | - | groundbreaking 20 Oct 2022; planned late 2023 (~52); now Q3 2026 (**≥ 205**) and idled by a contractor dispute | ≥ 205 | Ascend Elements (https://ascendelements.com/ascend-elements-begins-construction-of-apex-1-in-southwestern-kentucky/), Kentucky New Era, excerpt | B |
| Recycler, China | GEM Wuhan | - | phase 1 (50 kt/y) "within a year" = ~52 (plan); whole project ≤ 3 y = ≤ 156 (plan) | 52-156 (plan) | Argus (https://www.argusmedia.com/en/news-and-insights/latest-market-news/2458422-china-s-gem-expands-battery-recycling-production), excerpt | B (plan) |
| Recycler, China | Brunp Yichang/Foshan 500 kt complexes | - | "four years" planned = ~208, much larger scale | - | Gasgoo (https://autonews.gasgoo.com/70018894.html), excerpt | B |
| Recycler, US | Redwood Materials | - | no usable timeline found | - | - | UNVERIFIED |

## 2. Table B: funding and repayment

| Class / project | Debt share | Rate / spread | Tenor and grace | Repayment | Source | Grade |
|---|---|---|---|---|---|---|
| Mine: Thacker Pass (DOE ATVM) | $1.97 bn principal / $2.93 bn Phase 1 capex = **67%** (C); GM contributes $625 m for 38% | US Treasury rate fixed at each draw, **0% spread**; ~5.2% assumed at close | ~23-24 y from first draw (first draw Oct 2025, $435 m) | interest capitalised during construction ($256-290 m); P&I from **20 Jan 2029**, about 3.25 y after first draw and ~1 y after planned first output (2027) | Lithium Americas closing release (https://www.silicon.co.uk/press-release/lithium-americas-closes-2-26-billion-u-s-doe-atvm-loan, fetched); first-draw release (https://www.businesswire.com/news/home/20251020292440/en/); capex $2.93 bn from search excerpt | A (loan), C (share) |
| Mine: Rhyolite Ridge (DOE ATVM) | not obtained (capex not fetched) | Treasury-based (fixed at each advance; spread not seen) | 20 y | $968 m principal + $28 m capitalised interest | ioneer 6-K Jan 2025 (https://www.sec.gov/Archives/edgar/data/1896084/000114036125001367/ef20041815_ex99-1.htm), excerpt | A |
| Mine: Kathleen Valley | A$760 m debt / (A$760 m + A$376 m equity) = **67%** (C); project cost A$545 m is not the denominator, because the package includes a buffer | spread not read (UNVERIFIED) | EFA 10 y, CEFC 7 y (excerpt). The A$550 m bridge/refinance of Ford's A$300 m loan (Mar 2024): **no scheduled repayments, interest capitalised, bullet at maturity 31 Oct 2025** | grace = whole term | Australian Mining (https://www.australianmining.com.au/liontown-secures-millions-for-kathleen-valley/); ASX 13 Mar 2024 (https://announcements.asx.com.au/asxpdf/20240313/pdf/061fpj6wfydmrg.pdf); excerpts | B |
| Mine: Cauchari-Olaroz (Ganfeng loan to LAC) | $125 m loan + $106 m equity (one partner's share) | fixed 8.0% (yrs 1-3), 8.5%, 9.0%, 9.5% (yr 6) | 6 y | - | Lithium Americas 40F-12B / 6-K (https://www.sec.gov/Archives/edgar/data/0001440972/000119312518012399/d478086dex9971.htm), excerpt | A/B |
| Mine: Mt Holland | 100% corporate ("existing cash and debt facilities") | - | - | - | Wesfarmers FID (fetched) | A |
| Refiner (all) | **no greenfield project debt found.** Funded from corporate cash and RCF: Albemarle SOFR + 1.20%, 5 y RCF (`lithium-2026-credit-working-capital.md`); Tesla self-funded | - | - | - | `lithium-2026-credit-working-capital.md` | A (corporate) |
| Cell plant: AESC Douai (EU) | €986 m debt package / €1.31 bn cost = **75%** (C); excluding the €100 m + €20 m + €19.5 m working-capital, VAT and LC lines, term debt is €846 m = **65%** (C) | **Euribor + 250-350 bp** | **11 y; grace 3.5 y** (covered loans); VAT line 4 y; Bpifrance and Sinosure (95%) cover €158.8 m + €165 m | grace then amortisation | PFI (https://www.pfie.com/pfi-awards/1491749/pfi-help, fetched); €1.31 bn from search excerpt | B |
| Cell plant: Northvolt Ett (EU) | total debt $5 bn, non-recourse, for the 60 GWh expansion; EIB $1.038 bn (SEK guarantee $500 m, InvestEU $400 m); tenor not stated | 2020 uncovered tranche Libor + 350 bp | secured Ett debt mostly matured Dec 2029 (`lithium-2026-credit-working-capital.md`) | - | EIB (http://www.eib.org/en/press/all/2024-011-eib-finances-northvolt-s-battery-factory-with-over-usd1-billion, fetched); PFI (fetched) | A/B |
| Cell plant: Ultium (US DOE) | $2.5 bn conditional, non-recourse to GM | term and rate not disclosed | - | - | electrive (https://www.electrive.com/2022/07/26/us-doe-to-loan-ultium-cells-2-5-billion, fetched) | A (existence only) |
| Cell plant: Microvast (China) | RMB 800 m loan + at least RMB 500 m equity = **61.5%** (C) | 1-y **LPR + 115 bp**; LPR 3.0% gives ~4.15% | ~5 y from first draw to Dec 2026 | grace not stated | China Banking Association syndicated loan contract (https://lawinsider.com/contracts/9uEnbeScPHu, fetched); LPR via TrendForce datatrack (https://datatrack.trendforce.com/blog/content/63477/chinas-1-year-lpr-held-at-historic-low-of-30-for-consecutive-months-as-pboc-observes-policy-effects, excerpt) | A/B |
| Battery material, China (analogue) | not stated | LPR + 70 bp, floating | **14 y** (26 Dec 2024-26 Dec 2038) | schedule blank | Sunrise (Guizhou) fixed-asset loan, CNY 467 m (https://sec.boardroomalpha.com/2025/QTR2/0001213900-25-044226/ea024004601ex4-26_sunrise.htm, fetched) | A |
| Recycler: Li-Cycle Rochester | DOE $445 m principal / $960 m capex = **46%** (C, planned only); loan never drawn because the equity condition was never met | Glencore SOFR + 5% cash / + 6% PIK (effective 20.6%) | DOE term not found (UNVERIFIED); Glencore note due 2029 | - | `lithium-2026-credit-working-capital.md` and `lithium-2026-prices-trade-finance.md` | A (`lithium-2026-credit-working-capital.md`) |
| Recycler: China | no data | - | - | - | - | UNVERIFIED |

## 3. Proposed bible values

The grace period runs from first draw (construction start) and does not include permitting.

| Class | permitWeeks | buildWeeks | debtShare | spread over base rate | tenorYears | graceWeeks |
|---|---|---|---|---|---|---|
| mine | 104 | 156 | 0.67 | 0.02 | 10 | 182 |
| refiner | 26 | 130 | 0.50 | 0.02 | 10 | 156 |
| cellmaker | 26 | 113 | 0.65 | 0.03 | 11 | 182 |
| recycler | 26 | 104 | 0.45 | 0.05 | 10 | 130 |

**Region note (China vs ex-China), where the data supports it:**
- Cells: China ≈ 113 weeks (CATL Yibin), ex-China 113-178.
- Refiner: China ≈ 120 weeks (Tianqi Zhangjiagang), ex-China 117-208.
- Mine permitting: China ~104 weeks, Canada ~312.
- Recycler: China plan 52-156, West ≥ 205 or a failure.
- Interest: China LPR + 0.7-1.15 pp (about 3.7-4.2% all-in) vs ex-China SOFR + 2-3 pp (about 6-7%).

## 4. Derivation

- **Mine build, 156 weeks.** Hard-rock FID-to-output was 109 and 160 weeks (mean 135). Brine and clay were 245 and 260 weeks from construction start (mean 253). I took 3 years as a compromise weighted toward hard rock, because the 2026 pipeline is mostly hard rock. This weighting is an assumption. The allowed range is 109-260.
- **Mine permit, 104 weeks.** Jiangxi takes about 104 and James Bay about 312. Thacker Pass took 113 weeks from ROD to construction start, after a NEPA process not sized here. The total of 260 weeks is above the current bible's 208; it stays inside the IEA 4-5 y construction figure the bible cites, plus permitting.
- **Refiner build, 130 weeks.** Tianqi Kwinana 117, Tianqi Zhangjiagang ~120, Tesla Robstown 140, Covalent Kwinana 208. The median is ~130, equal to the current bible value, so nothing changes.
- **Refiner permit, 26 weeks.** Covalent went from FID to construction start in about 21 weeks.
- **Cell plant build, 113 weeks.** Northvolt Ett and CATL Yibin are both 113; Erfurt is 165 and PowerCo 178. Kept China-weighted because the bible notes that more than 80% of new cell capacity is Chinese (`capex.cellmaker.leadTime` SourceNote). The current 104 is within about 9 weeks of this.
- **Cell plant permit, 26 weeks.** Northvolt Ett's court permit took under 6 months.
- **Recycler build, 104 weeks.** Bible value kept. The evidence is thin: GEM plans 52 weeks for phase 1, Ascend and Li-Cycle overran badly.
- **Grace weeks = build + 26.** Thacker Pass first repays about 1 year after first output, and AESC grants 3.5 years (182 weeks), close to the cell value. For mines, 182 = 156 + 26 and happens to match the AESC grace.
- **Debt shares.** Mine: mean of Kathleen Valley (66.9%) and Thacker Pass (67.2%). Cell plant: AESC term debt (65%) and Microvast (61.5%). Recycler: Li-Cycle's planned DOE share (46%). Refiner: assumption.
- **Spreads.** Cells use AESC's Euribor + 250-350 bp (midpoint 3.0%). State lenders charge 0% over Treasury, which pulls the mine blend down to 2%. Recycler 5% is the Glencore/Li-Cycle spread, the only recycler lender observed. Mine and refiner spreads are assumptions.
- **Tenor.** Commercial or ECA projects run 7-11 years (CEFC 7, EFA 10, AESC 11); state loans 20-24. Taken 10 for mines, refiners and recyclers and 11 for cells.
- **Repayment profile.** Interest is capitalised during grace, then principal and interest are paid from operating cash flow. DOE loans do this explicitly; the Kathleen Valley A$550 m bridge had no scheduled repayments and interest capitalised until a bullet at maturity.
- **Arithmetic.** Kathleen Valley 29 Jun 2022 → 31 Jul 2024 is 763 days = 109 weeks; AESC 986 / 1,310 = 75.3%; Thacker 1.97 / 2.93 = 67.2%; Kathleen Valley 760 / 1,136 = 66.9%; Microvast 800 / 1,300 = 61.5%.

## 5. What is weak

- **Mine and refiner `debtShare`, `spread`, `tenor`.** The refiner debt share (0.50) and the mine and refiner spreads (0.02) are assumptions. No greenfield project debt found for any refiner, no Kathleen Valley margin, no recycler debt tenor.
- **Recyclers.** Only failures or plans found; Redwood not found. China recycler lead times are plans, not actuals.
- **Mine decision dates.** The Kathleen Valley FID date, the Cauchari construction start month, Lakkor Tso's construction start and Tianqi Zhangjiagang's start date are excerpt-only or UNVERIFIED. These figures could be off by months.
- **Thacker Pass capex.** The $2.93 bn is a search excerpt, not opened, so the 67% share is C. The DOE loan was restructured in Oct 2025 (5% warrants plus 5% of the JV); the new terms were not read.
- **Source access.** About 14 pages were fetched; the rest rest on search excerpts, and several fetches failed (Mining Weekly 403, AsianMetal errors, Kallanish 404).
- **Cell plant sample.** Only 5 cell-plant datapoints, and the China low end (48 weeks) is a vehicle plant. The ex-China cell build of 113-178 weeks is a 3-case range.
- **Rates.** Base rates (SOFR, LPR) are dated 2025-26 and will drift.

## 6. Open questions

- Should the engine split `permitWeeks` and `buildWeeks` by region? The data supports roughly a 1.0 to 0.6 multiplier on permit and 1.0 to 0.85 on build for China, but the bible has one value today.
- Split mine into segments (hard rock ≈ 135 weeks vs brine/clay ≈ 253)? One blended value is proposed.

## 7. Brownfield mine expansions

Research date: 2026-11-22. Question: how long an operating mine takes from the decision to expand to first output of the
expansion. Table A's mine rows are greenfield (permits before FID, 109-160 weeks of build after it). An expansion is built
on the granted mining lease; every case below is dated from its FID or the owner's decision, with no permitting phase
before it.

**Table E: expansions of running hard-rock and lepidolite mines, decision to first output**

| Mine, expansion | Decision | First output | Weeks | Source | Grade |
|---|---|---|---|---|---|
| Bikita (Sinomine), 2 Mtpa spodumene plant + petalite upgrade | acquisition and build decision Jan 2022 | trial production 6 Jul 2023; full capacity Nov 2023 | **78** | AsianMetal "Sinomine announces trial production of 2Mtpa expansion project at Bikita" (https://www.asianmetal.com/news/1958298/), mining-technology (https://www.mining-technology.com/news/sinomine-bikita-lithium/), search excerpts | B |
| Kathleen Valley expansion (Liontown), 500 -> 780 ktpa | FID ~30 Sep 2026 | ~78 weeks + half the ramp | **98** | `lithium-2026-t0-pipeline.md` §1 (bible investment.underConstruction) | B |
| Pilgangoora P1000 (PLS), 680 -> 1 000 ktpa | FID 29 Mar 2023 | first ore Q1 2025 | **~100** | Table A (Mining Weekly 29 Mar 2023) | B (plan) |
| Jiangte Yifeng lepidolite mine + 3 Mtpa separation | announced Apr 2022 | "completed and put into production within 24 months" after approval | **104** | SMM (https://news.metal.com/newscontent/101800282), search excerpt | B- (plan) |
| Gotion Yifeng (Jiangxi) lithium complex, phase 1 | construction began mid-2021 | "scheduled for completion within two years" | **104** | EQ Mag Pro (https://www.eqmagpro.com/gotion-high-tech-begins-construction-on-new-lithium-production-complex-in-jiangxi-eq-mag-pro/), search excerpt | B- (plan) |
| Pilgangoora P680 (PLS), 580 -> 680 ktpa | FID late Jun 2022 (A$297.5 M) | primary rejection commissioning H2 2023; crushing and ore sorting opened 2 Aug 2024 | **110** | Kallanish (https://kallanish.com/en/news/power-materials/market-reports/article-details/pilbara-fids-pilgangoora-expansion-to-capitalise-on-strong-demand-0622); PLS (https://pls.com/news-stories/pilbara-minerals-commissions-the-worlds-largest-lithium-ore-sorter/), search excerpts | B |
| PLS P2000, +~0.95 Mt SC6 | FID 16 Oct 2026 | Q3 CY2029 | **144** | `lithium-2026-t0-pipeline.md` §1 | B (plan) |
| Mt Holland expansion, +380 kt SC6 | FID 22 Jul 2026 | 1H 2030 | **169** | `lithium-2026-t0-pipeline.md` §1 | A (plan) |

**Faster boom-time steps, not in the median (no decision date):** Mt Marion (MinRes / Ganfeng) went from 450 to 600 ktpa in
April 2022, with 900 ktpa planned by end-2022 for "less than $120 million" (pv magazine, 7 Apr 2022,
http://www.pv-magazine-australia.com/2022/04/07/mineral-resources-set-to-double-mount-marion-lithium-capacity-in-response-to-extraordinary-lithium-demand/,
fetched; a later Mining News headline reports expansion delays). Huayou's Arcadia concentrator (an undeveloped deposit, so
greenfield) was built in nine months, construction under way by May 2022, trial production Mar 2023 (mining.com, Reuters
via Kitco, excerpts).

**Proposed bible values (capex.mine.brownfield, both region groups):** permitWeeks 0; buildWeeks **104**, the median of
the eight (78, 98, 100, 104, 104, 110, 144, 169; grade C); graceWeeks = buildWeeks + 26 = 130 (§4's rule); spread as the
group's greenfield terms. The boom-time cases (Bikita 78, Mt Marion within a year) sit below the median and the 2026
plans above it, so two years is the conservative end for a boom. No region split: the Chinese-sponsored cases (Bikita,
Jiangte, Gotion: 78-104) fall inside the Australian range.

**What is weak.** Three of eight are plans (P1000, Jiangte, Gotion) and two are 2026 pipeline projects not yet built.
No Yichun lepidolite expansion with an actual start and first-output date was found (Yongxing's second 20 kt phase was
"in trial production" at a Sep 2022 SMM visit, start date not given). The record's Chinese lepidolite output tripled in
two years (29 -> 85 kt LCE, 2020-2022; `lithium-balance-2015-2026.md` §4), which implies leads at or below a year for
part of it.

**Table F: size of an expansion, over the capacity it adds to (concentrate, ktpa)**

| Mine, expansion | Before -> after | Step | Source |
|---|---|---|---|
| Pilgangoora P680 | 580 -> 680 | +17 % | Kallanish (Table E) |
| Mt Marion stage 1 | 450 -> 600 (Apr 2022) | +33 % | pv magazine 7 Apr 2022 (fetched) |
| Pilgangoora P1000 | 680 -> 1 000 | +47 % | Table A; `lithium-2026-high-cost-mines.md` (site ~1 150 incl. Ngungaju after P1000) |
| Mt Marion stage 2 | 600 -> 900 (planned end-2022) | +50 % | pv magazine 7 Apr 2022 (fetched) |
| Kathleen Valley expansion | 500 -> 780 | +56 % | `lithium-2026-t0-pipeline.md` §1 |
| PLS P2000 | ~1 000 -> ~1 950 | +95 % | `lithium-2026-t0-pipeline.md` §1 (+~0.95 Mt) |

**Proposed bible value (capex.mine.brownfieldShare):** 0.485, the median of the six steps (17, 33, 47, 50, 56, 95 %;
grade C). Mt Holland's +380 kt and Bikita's 2 Mtpa plant are left out: their base capacity was not read on the same basis.

**Table G: the announced full build-out per mine node, the ceiling on brownfield expansions**

Real expansions are sequential stages of a published plan (P680 -> P1000 -> P2000; CGP1 -> CGP2 -> CGP3 -> CGP4), each one
decided when the stage before it is built, and they stop at the orebody's planned nameplate. In the model each stage is
`brownfieldShare` of the firm's capacity, one in flight at a time, and the node's stages together stop at the plan below.
Capacity basis: t Li/yr x 0.88 / 52 (the t0 table's mine convention); SC6 = 2.787 % Li, SC5.2 = 2.415 %.

| Node | Operations and their announced nameplate | t Li/yr | t/wk | Source | Grade |
|---|---|---:|---:|---|---|
| greenbushes | Greenbushes 2.5 Mt/y SC6 with CGP3 and CGP4 | 69 680 | | Albemarle 10-K FY2023 exhibit 96.1 (https://www.sec.gov/Archives/edgar/data/915913/000091591324000016/exhibit9611231202310-k.htm), excerpt | A |
| | Mt Marion ~500 -> 600 ktpa SC6 (flotation plant and underground, FID late May 2026, ~US$490 M) | 16 720 | | MinRes (https://www.mineralresources.com.au/news/company-updates/mt-marion-flotation-plant-and-underground-development-fid/); Mining Weekly 25 Sep 2026, excerpts | B |
| | Kathleen Valley 780 ktpa; Mt Holland 760 ktpa (FID'd expansions) | 21 740 + 21 180 | | `lithium-2026-t0-pipeline.md` §1; `lithium-2026-mining.md` | B / A |
| | Bald Hill 165 kdmt SC5.1 | 3 900 | | `lithium-2026-mining.md` | C |
| | **node** | **133 220** | **2 254** | | C |
| pilbara | Pilgangoora ~1 150 ktpa SC5.2 after P1000 + P2000 (+26 500 t Li/yr, the bible's basis) | 27 780 + 26 500 | | `lithium-2026-high-cost-mines.md`; `lithium-2026-t0-pipeline.md` §1 | A / B |
| | Wodgina fourth train: beneficiation to 1.0 Mtpa SC6 | 27 870 | | WA DWER licence L4328 amendment, Sep 2024 (https://der.wa.gov.au/images/documents/our-work/licences-and-works-approvals/Decisions_/L4328/L4328_20240916_AR.pdf), excerpt | B |
| | **node** | **82 150** | **1 390** | | C |
| cn-mines | Yichun: official target, lithium carbonate output above 500 kt by 2025 ("到2025年，宜春碳酸锂产量将达到50万吨以上"; 2021 output 81 kt) | 93 900 | | Sina Finance, 21 Sep 2022 (https://finance.sina.com.cn/roll/2022-09-21/doc-imqqsmrn9892064.shtml), fetched | B- (plan; 2025 actual 160 kt LCE) |
| | Sichuan spodumene: no plan found; its t0 share kept (t0 capacity 37 760 t Li/yr less Yichun's 30 000) | 7 760 | | `lithium-2026-mining.md` | C |
| | **node** | **101 660** | **1 720** | | C |

The other mine nodes have no sourced plan beyond their t0 pipeline (Mali's Stage 2 projects are named entrant projects,
Manono's ramp and Thacker Pass Phase 1 are in the t0 pipeline, Zimbabwe's are under the export ban, Sigma is in its court
outage), so their incumbents take no brownfield expansion. Not used: Greenbushes' CGP4 "over 9.5 Mtpy" ore target
(Project Blue, excerpt), which is on an ore basis.

## 8. Idle mines at end-2026, and the leads of Chinese-sponsored African projects

Research date: 2026-11-22. Question: which mines are idle and restartable at t0 (1 Jan 2027), against the model's fleet.

**Table H: idle or missing mine capacity at end-2026, real vs model**

| Mine | Real status at t0 | t Li/yr | In the model before | Source | Grade |
|---|---|---:|---|---|---|
| Bald Hill (MinRes) | restarted Jul 2026, running | 3 900 | running (greenbushes) | `lithium-2026-mining.md`; outlook §2.2 | B |
| Ngungaju (PLS) | restarted Jul 2026, "full operational status by the end of October" | 4 500 | running (pilbara) | outlook §2.2 [6] | A |
| Finniss (Core) | restarted, first concentrate 8 Sep 2026, to nameplate mid-2028 | ≈ 2 100 | **missing** (no NT node) | `lithium-2026-t0-pipeline.md` §1 | B |
| Sigma, Grota do Cirilo | court-ordered halt since 30 Sep 2026 | 3 289 (2Q26 run-rate) | idle, open-ended outage | recalibration §4 | A/B |
| Mt Cattlin (Rio Tinto) | C&M from 1 Jul 2025 after Stage 3; Stage 4A stripping stopped, no restart plan | ≈ 3 200 (FY23 131 kdmt at 5.3 %) | **missing** | `lithium-2026-high-cost-mines.md` | A (status) / C (size) |
| Jianxiawo (CATL) | C&M since 9 Aug 2025; mining permit back 29 Jun 2026, EIA notice withdrawn 26 Aug, re-issued 22 Oct; restart expected late Nov–Dec 2026, or "into 2027" | 12 200 | **missing** | `lithium-2026-mining.md` [27]-[29]; outlook [18], [19] (fetched 11 Nov); Northern Miner | B |
| Zimbabwe's four ore mines | concentrate export ban from 1 Jan 2027; sulphate plants due H2 2027 | 18 929 x / 0.88 | idle under the ban (bikita) | outlook §2.2 [17] | B |

**Reading.** The 2019-20 bust's idle capacity (Wodgina's three trains, Bald Hill, Ngungaju, Mt Cattlin) restarted in
2021-22 and made much of the record's +33 / +36 %. The end-2026 world has spent most of that slack: its own 2024-25 C&M
wave restarted in H2 2026. The one large restartable mine left out of the fleet is Jianxiawo, 12 200 t Li/yr (≈ 4 % of
world mine output). It goes in as an idle cn-mines template of its own, 12 200 x 0.88 / 52 / 0.85 = 242.9 t/wk, in a
non-economic outage to week 13 (no approval confirmed at t0; the later of the two readings, one quarter), then on the
band's restart decision. Mt Cattlin stays out: its restart needs the Stage 4A pre-strip, a capital project with no plan.
Finniss stays out: it runs, so it belongs in the t0 table, which has no NT node (open).

**Chinese-sponsored African projects, decision to first output.** Arcadia (Huayou): construction from about May 2022,
trial production Mar 2023, about 44 weeks (Table E note). Bikita (Sinomine): 78 weeks (Table E). Bougouni Stage 1 (Kodal,
Hainan-funded): construction mid-2024, first concentrate Feb 2025, about 35 weeks (mining.com, "Kodal kicks off production
at Mali's Bougouni lithium mine", 2025; Kodal Q&A, Benchmark Source; B). Goulamina Stage 1 (Ganfeng): mechanical
construction from H2 2023, first concentrate 15 Dec 2024, about 70 weeks (Mining Weekly updates 2023-24; S&P Global 17 Dec
2024; B). Every one of them was built on a lease granted before the sponsor's decision, so they are expansions or
developments of licensed deposits, not new permits. Goulamina Stage 2 ("execution within 12 months from the Stage 1
operation reaching its nameplate", Mining Weekly 2 Sep 2022; capex US$70 M on the Stage 1 plant) and Bougouni Stage 2 (a
flotation plant funded from Stage 1 cash flow) are stages of running mines on their granted leases. **Rule:** a named
project (investment.namedMines) built by its node's running mine takes the brownfield terms (capex.mine.brownfield, 104
weeks, no permit), as every other expansion of a running mine; a new firm taking one where no incumbent is left keeps the
greenfield terms. No faster African lead is set: the sourced builds (35-78 weeks) sit below the brownfield median of 104,
but Table E's rule (no region split) stands until a decision-dated set of African cases is read. The decision-dated set is
§12: its median, 79 weeks, was measured and not taken (P5b fails); the bible keeps 160.

**Brine expansions, checked and not changed.** Qinghai Salt Lake's 40 kt LCE plant: construction from Jun 2023, trial
production 28 Sep 2025, about 117 weeks (SMM 103553059; Mysteel 5053385; B). Olaroz Stage 2: approved 2018 (Argus,
"Orocobre, Toyota to expand Olaroz Li plant"), first production Jul 2023, about five years (Kitco 18 Jul 2023; B).
Atacama is quota-bound to 2031 (bible salarLimit.atacama). The Puna's pace is the greenfield chain's, and only Qinghai's
reads near the brownfield lead; one case is not enough for a brine brownfield term (open).

## 9. Chinese converters in the 2021-23 boom, and a permitted West African project

Research date: 2026-11-24. Question: how fast Chinese lithium-salt capacity answered the 2021-22 boom, decision to output.
China's carbonate capacity went from about 600 kt LCE (2022) to about 1 100 kt (2023), hydroxide from about 360 to 740 kt
(2022-2024), and the basic salts ran at 0.66 in 2022 and 0.47 in 2023 (`lithium-2026-conversion-spread.md` §4): the boom's
plants came within one to two years.

**Table I: Chinese lithium-salt plants decided in the boom, decision to output**

| Plant | Decision | Output | Weeks | Source | Grade |
|---|---|---|---|---|---|
| Fengxin Shidai (Tianyi Lithium: Canmax 75 %, CATL 25 %), Yichun, 30 kt carbonate phase 1 | ground broken late Oct 2022 | basically complete early Jul 2023, commercial production Sep 2023 | **~45** | Asian Metal, 9 Oct 2023 (https://cdn.asianmetal.com/news/1988604/Fengxin-Shidai-begins-production-at-30ktpa-lithium-carbonate-project); Kallanish (CNY 2.53 bn), search excerpts | B |
| Gotion High-Tech, two Jiangxi carbonate plants, 20 kt first phases | announced Aug 2021 | "in production by the end of 2022" | **~73** (plan) | electrive, 5 Aug 2021 (https://www.electrive.com/2021/08/05/gotion-to-build-lithium-carbonate-plants-in-china), excerpt | B- |
| Sichuan Yahua, Ya'an phase 1, 30 kt line | Apr 2021 report | "construction time of 2 years" | **~104** (plan) | SMM (https://news.metal.com/newscontent/101463256), excerpt | B- |
| Albemarle Meishan, Sichuan, 50 kt hydroxide | investment agreement Oct 2021 (groundbreaking 8 Jul 2022) | put into operation 26 Apr 2024 | **~131** (94 from groundbreaking) | SMM (https://news.metal.com/newscontent/102731709); Asian Metal 1829395, excerpts | B |

Not in the median: Ganfeng Fengcheng 50 kt hydroxide (agreement 8 Jun 2021, groundbreaking 23 May 2022, "two phases over
three years", no output date found); Tianqi Suining Anju 20 kt carbonate (approved 2018, trial 26 Oct 2023: a bust-era
project); Tianqi Zhangjiagang (~120, Table A, the greenfield basis).

**Proposed bible value (capex.refiner.brownfield.CN):** permitWeeks 0 (every case is dated from the decision, approvals
included), buildWeeks **89**, the median of 45, 73, 104, 131 (grade C); graceWeeks 115. Two of four are plans.

**Ewoyaa (Atlantic Lithium, Ghana), a permitted pre-FID project.** DFS 29 Jun 2023: 3.6 Mt of spodumene concentrate over a
12-year life (about 300 000 t/yr on average, 350 000 at steady state), capex US$185 M, C1 US$377/t, AISC US$610/t (Mining
Weekly "Costs rise at Ewoyaa as DFS is delivered", 29 Jun 2023; Global Mining Review 6 Jul 2023; excerpts, B). Mining lease
ratified by Ghana's Parliament on 20 Mar 2026 (Mining Weekly, B); FID subject to final engineering, financing and offtake;
Huayou proposed to acquire Atlantic Lithium in May 2026 and to fund the remaining development (excerpts, B). Bible:
`investment.namedMines.mali.ewoyaa`, 141.5 t/wk, 1 150 600 $ per t/wk, 21 900 $/t Li. The other §6 rows of the t0-pipeline
note are left out: no node (Rhyolite Ridge's lithium-boron, NAL, Kings Mountain), not permitted (Bandeira: construction
licence applied Nov 2023, permits targeted end-2026), an owner in a court outage (Sigma Phase 2), or integrated brine
stages, which the named-project rule does not carry (Cauchari-Olaroz Stage 2, Sal de Vida Stage 2, HMW Phase 2).

## 10. Mine expansions decided in the 2021-22 boom, and expansion plans for the other mine nodes

Research date: 2026-11-24. Question (c): does the boom's own record give a faster brownfield mine term than Table E's 104
weeks? Question (d): which mine nodes without a `brownfieldPlan` have a published, permitted expansion plan at end-2026?

**Table J: expansions decided in the 2021-22 boom, decision to first output** (Table E's rows decided before 2023, plus
three boom cases read now)

| Expansion | Decision | First output | Weeks | Source | Grade |
|---|---|---|---|---|---|
| Mt Marion 450 -> 600 ktpa (MinRes / Ganfeng) | "earlier this year" (2022) | target April 2022; a 900 ktpa stage for end-2022 was later reported delayed | **≤ 26** (plan) | S&P Global 5 Apr 2022; pv magazine 7 Apr 2022; MinRes (excerpts) | B- |
| Bikita 2 Mtpa (Sinomine) | Jan 2022 | trial 6 Jul 2023 | **78** | Table E | B |
| Gotion Yifeng lepidolite, phase 1 | mid-2021 | "within two years" | **104** (plan) | Table E | B- |
| Jiangte Yifeng lepidolite + separation | Apr 2022 | "within 24 months" | **104** (plan) | Table E | B- |
| Pilgangoora P680 (PLS) | FID Jun 2022 | primary rejection planned Q3 2023 (not confirmed); project complete 2 Aug 2024 | **110** | Table E; Engineering News 16 Sep 2022; PLS (excerpts) | B |
| Greenbushes CGP3 (Talison), +500 kt SC | FID not found; construction from 2023 | first ore 18 Dec 2025 | **≥ 140** from construction | Mining Weekly 31 Oct 2024; IGO via RTTNews (excerpts) | B |

**Reading (c).** The boom cases' median is 104 weeks (≤ 26, 78, 104, 104, 110, ≥ 140); with Qinghai Salt Lake's brine
plant (117, §8, decided Jun 2023) still 104. The record shows no faster boom-time term than Table E's. The fast cases are
a plant upgrade (Mt Marion) and a Chinese-sponsored build (Bikita, and Arcadia's 44 greenfield weeks, §8). P680's
primary-rejection circuit, the one reading below 104 (~65 weeks), is a plan with no confirmed date. **Bible:
`capex.mine.brownfield` unchanged (104 weeks).**

**Reading (d), node by node** (the 2027 Zimbabwe ban and the 2024-25 C&M fleet, restarted in H2 2026, left out):

| Node | Published plan beyond the t0 pipeline and named projects | Taken? |
|---|---|---|
| mali | Goulamina to 1 000 kt SC, past Stage 2's 831 (t0-pipeline §6, Mysteel 5112006, B) | measured, **not taken**: as `capex.mine.brownfieldPlan.mali` 965.3 t/wk (t0 capacity and pipeline 885.6 + 169 kt x 0.02787 x 0.88 / 52 = 79.7) the step is taken in the base run before the R4 fork and delays the named Bougouni Stage 2 and Ewoyaa past the window; a check run on two seeds: 144 OK, R4 mine growth unchanged, P5a 0.62 / 0.80 M$/t (unchanged model 0.63 / 0.69), R3-a 1.085 / 1.125 (unchanged model 1.223 / 1.346): worse on checks that may not worsen |
| brazil | Sigma Phase 2 to ~580 kt SC (SMM 104020948, excerpt, B) | no: Sigma has been in a court-ordered halt since 30 Sep 2026. Its plan would go to the node's other operators |
| drc | Manono's ramp to 130 kt LCE by 2028 is already the t0 pipeline; no further stage found | no |
| thacker | Phases 2-5, 40 kt LCE each (LAC, Jan 2025 reserve update; Phase 2 capex US$2.33 bn) | no: their permitting starts only after Phase 1 construction (LAC), so they are not permitted pre-FID projects |
| bikita, arcadia | Zimbabwe expansions | no: the 2027 concentrate ban |
| argentina, atacama, qinghai | brine stages: their room is the salar permit (`salarLimit`), not a brownfield plan | n/a |

Sources: S&P Global, "Mineral Resources to boost spodumene production", 5 Apr 2022
(https://www.spglobal.com/market-intelligence/en/news-insights/articles/2022/4/mineral-resources-to-boost-spodumene-production-due-to-high-demand-for-lithium-69669161);
Engineering News, "P680 spodumene project, Australia", 16 Sep 2022
(https://www.engineeringnews.co.za/article/p680-spodumene-project-australia-2022-09-16); Mining Weekly, "Greenbushes chemical
plant capex jumps to A$880m", 31 Oct 2024 (https://www.miningweekly.com/article/greenbushes-chemical-plant-capex-jumps-to-a880m-2024-10-31);
Lithium Americas, "Increases Mineral Resource and Reserve for Thacker Pass", 7 Jan 2025
(https://www.businesswire.com/news/home/20250107373175/en/Lithium-Americas-Increases-Mineral-Resource-and-Reserve-for-Thacker-Pass);
excerpts, grade B unless noted.

## 11. Chinese-built lithium mines and concentrators: build weeks

Research date: 2026-11-24. Question: how long a Chinese sponsor takes to build a lithium mine and its concentrator, from
the licence or construction start to first concentrate. The bible's `capex.mine.terms.CN.buildWeeks` (133) was the ex-China
156 x 0.85, with no Chinese case behind it.

**Table K: Chinese-built mine + concentrator, licence or construction start to first output**

| Project | Start | First output | Weeks | Source | Grade |
|---|---|---|---|---|---|
| CATL Jianxiawo phase 1, 10 Mt/yr ore (Yichun lepidolite) | mining licence 9 Aug 2022 | planned built Jan 2023, trial Mar 2023; slipped (May 2023: trial plan adjusted); "2023年建成投产" | **~52-70** (midpoint 61) | Cailian Press Aug 2022 (https://www.cls.cn/detail/1108513); The Paper 2023 (https://www.thepaper.cn/newsDetail_forward_22180913, https://www.thepaper.cn/newsDetail_forward_23269174); inewsweek 19 Aug 2025 (http://www.inewsweek.cn/finance/2025-08-19/26351.shtml); search excerpts | C (completion month not found) |
| Yongxing Materials, 3 Mt/yr separation plant (Yichun lepidolite) | EIA approval and construction permit Q3 2023 (decided Jul 2022) | lines partly producing, ramping, 27 Nov 2024; phase 1 "built and producing", Mar 2025 | **~65** | Yongxing IR records 27 Nov 2024, 26 Mar 2025 (file.finance.qq.com); announcement 2022-055 (pdf.dfcfw.com); search excerpts | B- (built through the bust) |
| Huayou Arcadia concentrator (Zimbabwe, greenfield) | construction under way May 2022 | trial production Mar 2023 | **44** | §8 (mining.com, Reuters via Kitco, excerpts) | B- |
| Sinomine Bikita 2 Mtpa (Zimbabwe) | decision Jan 2022 | trial 6 Jul 2023 | **78** | Table E | B |

**Proposed bible value:** `capex.mine.terms.cn-mines` buildWeeks **62**, the median of 44, 61, 65 and 78 (grade C);
graceWeeks 62 + 26 = 88; permitWeeks 104 and spread 0.009 as `terms.CN`. No permit duration for a lepidolite greenfield
was found: Yongxing's 56 weeks from its decision to the EIA and construction permit is an expansion on its own licence, and
the Jiangxi ~104 weeks (CRU, Table A) stays. Keyed by node, so Qinghai's brine stage, which takes the mine terms of its
country, keeps CN's 133 (Qinghai Salt Lake's brine plant took 117, §8).

**What is weak.** Jianxiawo's first-output month and Yongxing's first-line date are not printed in the excerpts; two of the
four cases are Zimbabwe builds. No Sichuan spodumene greenfield was dated (Lijiagou and Dangba ran 2019-2024, slower).

**Measured, not taken.** A test run set `capex.mine.terms.cn-mines`
to 104 + 62 weeks. It changed nothing on R4, because the entrants decide in surge weeks 117-130 and still come online
after the window. It moved the long run's trajectory, and a check run failed: the us-market's stock cover reached its ceiling (seed 1,
t771-772), so the change was reverted. The value stands as sourced. **Re-applied later**:
with mine sponsors reading the realised ORE netback, the run passes every check (146 OK, 0 FAIL).

## 12. Chinese-sponsored African lithium mines, decision-dated

Research date: 2026-11-25. Question: §8 left the African builds (35-78 weeks) out of the terms because they were dated from
construction start, and "Table E's rule (no region split) stands until a decision-dated set of African cases is read".
This is that set: every Chinese-sponsored or Chinese-funded African lithium mine that reached first output in 2021-26, from
the sponsor's **build decision** (an FID, a board's build approval, or a binding acquisition or funding agreement that
carries the build) to first output. Each project was built on a licence the junior held, so the weeks are build only,
approvals of the build included.

**Table L: Chinese-sponsored African lithium mines, build decision to first output**

| Mine (sponsor) | Build decision | First output | Weeks | Sponsor's first commitment (weeks from it) | Source | Grade |
|---|---|---|---:|---|---|---|
| Arcadia, Zimbabwe (Huayou), greenfield, 4.5 Mtpa ore | project approved Feb 2022 (construction 16 May 2022) | trial production, first batch of products, announced 20 Mar 2023 | **57** | acquisition announced 22 Dec 2021 (65) | Huayou news release 26 Mar 2023 (https://www.huayou.com/en/news/corporate-news/19.html, fetched); Reuters via Kitco 22 Mar 2023 (https://www.kitco.com/news/off-the-wire/2023-03-22/huayou-starts-trial-production-zimbabwe-lithium-mine-invests-namibian, excerpt); acquisition: Cailian Press (https://www.cls.cn/detail/900910, excerpt) | A / B |
| Bikita, Zimbabwe (Sinomine), 2 Mtpa spodumene plant + petalite upgrade (expansion of a running mine) | 5th board, 22nd meeting: placement plan with the "Bikita 200万t/a 建设工程" (CNY 1 273 M), independent directors 23 May 2022; construction Jun 2022 | trial production 6 Jul 2023 | **58** | acquisition approved by the board 29 Jan 2022 (75; Table E's 78 is from 1 Jan 2022) | SZSE filings (https://disc.static.szse.cn/disc/disk03/finalpage/2022-05-24/0de3d010-07ae-435d-91af-ec185a1792d8.PDF; https://disc.static.szse.cn/disc/disk03/finalpage/2022-02-09/12196f03-bada-4999-9ded-c90b8e6353f5.PDF), excerpts; AsianMetal 1958298 (Table E) | A / B |
| Kamativi, Zimbabwe (Yahua), phase 1, 300 kt/yr ore, the old tin mine's plant rebuilt | "officially incorporated under Yahua Group in December 2022" | first shipment of concentrate left the mine 31 Jan 2024 (first output earlier, month not found) | **≤ 59** | the same | SMM 102611200, 2 Feb 2024 (https://news.metal.com/newscontent/102611200, fetched); SMM 102710636 (phase 1 opening, Apr 2024, fetched) | B / C |
| Sabi Star, Zimbabwe (Chengxin Lithium), greenfield | 7th board, 30th meeting, 3 Nov 2021: 51 % of Max Mind for US$76.5 M; the agreement binds both owners to fund the mine's construction pro rata ("矿山建设的资金来源") | commissioned, trial production, 7 May 2023 | **79** | the same | Chengxin announcement 3 Nov 2021 (https://pdf.dfcfw.com/pdf/H2_AN202111031526864656_1.pdf, fetched); SMM 102208829, 10 May 2023 (https://news.metal.com/newscontent/102208829, fetched) | A / B |
| Manono NE, DRC (Zijin), greenfield | no FID found; exploitation permit about Sep 2024 ("four months ago" in Jan 2025) | processing plant producing from May 2026 (Zijin notice 9 Jul 2026) | **~87** | exploration licence of the Zijin-Cominière JV 19 Oct 2023 (~134) | Reuters via mining.com, "Zijin starts Congo lithium exports to China", 16 Jul 2026 (https://www.mining.com/web/zijin-starts-congo-lithium-exports-to-china/); Reuters Jan 2025 (https://www.mining.com/web/zijin-expects-drc-lithium-project-to-start-production-in-first-quarter-of-2026/); excerpts | C |
| Bougouni Stage 1, Mali (Kodal; Hainan Mining funds and buys 51 %), DMS plant | funding agreement 19 Jan 2023: US$100 M from Hainan to fund the build (completed 15 Nov 2023 after the licence transfer; plant construction from mid-2024) | first spodumene concentrate, RNS 11 Feb 2025 | **108** (65 from completion) | the same | Kodal RNS "Major Funding Package for Bougouni Lithium Project", 19 Jan 2023; RNS "First Spodumene Concentrate Produced at Bougouni", 11 Feb 2025 (https://www.londonstockexchange.com/news-article/KOD/first-spodumene-concentrate-produced-at-bougouni/16893299); Mining Weekly 15 Nov 2023; excerpts | A |
| Goulamina Stage 1, Mali (Ganfeng with Firefinch / Leo), greenfield, 506 kt SC | FID approved by both boards, announced 4-6 Jan 2022 | first concentrate 15 Dec 2024 | **154** | binding term sheet 16 Jun 2021 (183) | Global Mining Review 6 Jan 2022 (https://www.globalminingreview.com/finance-business/06012022/fid-for-goulamina-lithium-project-announced/, fetched); Firefinch ASX 16 Jun 2021 (https://announcements.asx.com.au/asxpdf/20210616/pdf/44xf0by4x0f07q.pdf, excerpt); S&P Global 17 Dec 2024 (§8) | B |

Not in the set: Zulu (Premier African Minerals, not Chinese-sponsored, no steady output); Ewoyaa (no FID); Goulamina and
Bougouni Stage 2 (not built). Weeks are rounded days / 7; a month without a day is read at its 15th.

**Reading.** The median of the seven is **79 weeks** (57, 58, ≤ 59, 79, ~87, 108, 154). Dated from the sponsor's first
commitment instead (the acquisition or term sheet), the seven read 65, 75, ≤ 59, 79, ~134, 108, 183: median also 79.
Five of the seven are decision-dated at grade A or B (Arcadia, Bikita, Sabi Star, Bougouni, Goulamina); without the two
C cases the median is 69 (build decisions) or 77 (first commitments). Zimbabwe's four (57-79) are faster than Mali's
and the DRC's three (87-154): Goulamina's 154 includes 2023-24 Mali licence and tax disputes, Bougouni's 108 a 10-month
licence transfer before completion. The record's African sponsors built in about a year and a half from deciding, against
the bible's 160 weeks (the median of three sponsor-entry readings, Zimbabwe left out).

**Proposed bible value:** `capex.mine.terms` ML, CD and ZW buildWeeks **79** (grade C: the median of seven, two of them
C), graceWeeks 79 + 26 = 105; permitWeeks unchanged (a new entrant there still needs its mining permit: ML 104, CD 48, ZW
173; these cases bought licensed deposits). The country groups are the model's African mine nodes (mali, drc; bikita and
arcadia), so no per-node key is needed. `capex.mine.brownfield` stays 104 (Table E's rule): Bikita is
the set's one expansion and one case does not split it.

**What is weak.** Kamativi's first-output month is a shipment date (upper bound); Manono has no dated decision (the
permit month is derived); Arcadia's approval and Kamativi's decision are dated to the month; Bikita's build decision is
read from the placement plan, not a stand-alone resolution. Bikita and Kamativi were built on old mines' sites.

**Measured, not taken.** A test run set ML, CD and ZW buildWeeks to 79 (grace
105). A check run on two seeds: 145 OK, 1 FAIL. P5b failed: 48.7 [24.7-48.7] months (unchanged model 24.7). The DRC entrants decided in the
base run (t13-t26) now come online in surge year 2 instead of year 4. Seed 1 mine growth rises to +14.5 / +23.2 / +15.4 %/yr
(unchanged model +14.5 / +20.4 / +10.4), year-3 ORE falls 279 -> 139 k$/t, and the sponsors who read that netback commit
less. Years 4-5 then grow +5 / +9 % (unchanged model +9 / +14), and REFINED-CN tops later and higher: 515 k$ in month ~49, against
423 at the year-2 top (unchanged model 480 in month ~25). On seeds 1-5 the top falls after month 30 in three of five (unchanged model: none).
The bible keeps 160 (reverted); the set above stands as sourced.

## 13. Mine commitments and price decks in the 2021-23 boom, record vs R4

Research date: 2026-11-25. Question: did the record's sponsors keep committing mine capacity through 2023, and did the
lenders' decks rise and stay up, where R4 stops committing after its third half-year?

**Table M: mine capacity reaching a build decision, per half-year 2021-23** (the decisions dated in this note and in
Tables A, E, F, J and L; capacity in kt Li/yr at nameplate, C: SC6 2.79 %, SC5.2 2.42 %, LiOH·H2O 16.5 %, LCE 18.78 %)

| Half-year | Decisions (capacity, kt Li/yr) | Sum | / 2020 world output (82.5 kt, USGS) |
|---|---|---:|---:|
| 2021 H1 | Mt Holland FID Feb 2021, 50 kt LiOH (8.3; Table A) | 8.3 | 0.10 |
| 2021 H2 | Finniss FID 30 Sep 2021 (≈ 2.1 at nameplate, Table H); Sabi Star 3 Nov 2021, ≈ 200 kt/yr concentrate (≈ 4.8, Mysteel 5053473, B) | ≈ 6.9 | 0.08 |
| 2022 H1 | Goulamina FID Jan 2022, 506 kt SC6 (14.1); Arcadia approved Feb 2022, ≈ 50 kt LCE (9.4, AsianMetal); Bikita build May 2022, ≈ 300 kt SC (≈ 7.3); Mt Marion +150 kt SC6 Apr 2022 (4.2, Table F); Kathleen Valley FID Jun 2022, 500 kt SC6 (13.9); P680 FID Jun 2022, +100 kt SC5.2 (2.4) | 51.3 | 0.62 |
| 2022 H2 | Kamativi Dec 2022, 300 kt/yr ore (size of concentrate not read) | n/q | - |
| 2023 H1 | P1000 FID Mar 2023, +320 kt SC5.2 (7.7); Thacker Pass construction Mar 2023, 40 kt LCE (7.5; formal FID Apr 2025); Bougouni funding Jan 2023 (Stage 1 size not read) | ≥ 15.2 | ≥ 0.18 |
| 2023 H2 | Greenbushes CGP3 construction from 2023, +500 kt SC6 (13.9; FID date not found, Table J) | ≈ 13.9 | ≈ 0.17 |

Not counted (no dated decision with a size): the Yichun lepidolite rush (China's lepidolite output 29 -> 85 kt LCE,
2020-22, §7), the restarts (Ngungaju, Wodgina, Bald Hill, NAL) and Manono (Oct 2023 licence, no FID). The table is a lower
bound; the 2022 H2 and 2023 rows are the thinnest. **Reading.** Commitments peaked in 2022 H1 (0.62 of 2020 output) and
kept coming in 2023 at about 0.2 of it per half-year, while spot stayed far above the decks. IEA: spending by lithium
specialists +50 % in 2022 and +60 % in 2023 despite falling prices (Critical Minerals Market Review 2023; Global Critical
Minerals Outlook 2024; https://www.iea.org/reports/global-critical-minerals-outlook-2024/market-review; B).

**Decks.** `lithium-2026-deck-revisions.md` §2-§5 has the record: no deck moved in 2021, and decks stepped ×2.0-2.5
18-27 months after spot crossed them: Roskill Nov 2021, Albemarle Dec 2022 (SC6 650 -> 1 500, carbonate
10 000 -> 20 000), Thacker FS Nov 2022, Pilbara Jun 2023. They held through Dec 2023 and fell 13-15 % in the first year
of the bust. R4's ORE deck follows that rule: 48.4 -> 77-80 k$/t Li at surge week 104 (×1.6), then held to the window's
end. The decks match the record; they are not why commitments stop.

**R4, seed 1, mine capacity committed per half-year** (kt Li/yr; new projects and FIDs, from a test
run). The fork's world mines 448 kt/yr, so 0.1 of output
is ≈ 45 kt.

| Run | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| unchanged model | 20 | 172 | 186 | 52 | 28 | 1 | 13 | 0 | 0 |
| + African 79 weeks | 13 | 181 | 198 | 0 | 18 | 9 | 10 | 4 | 0 |
| + growing ORE lanes | 13 | 212 | 182 | 4 | 68 | 44 | 45 | 241 | 111 |

**Why R4 stops (seed 1, unchanged model, the entry appraisal by node at each half-year end).** From H3, every mine node's entrant
expects utilisation 0, while its sponsor's margin is 80-165 k$/t and its NPV / outlay is 1-4 at full use. The cut is the
outlet and the reachable demand (`Sim.outletShare`, `reachDeck`). The ORE lanes out of greenbushes (5 330 t/wk), pilbara
(2 310), brazil and cn-mines are fixed at 1.5 × the 2025 flow. Once the node's running mines and sanctioned projects fill
them, no new project can ship. The record's lanes did not bind: Australia's concentrate exports to China went from
1.53 Mt (2020) to 3.54 Mt (2023), ×2.3 in three years (Comtrade, `lithium-balance-2015-2026.md` §4; A), through the same
bulk ports. No source names a port as a limit on a 2021-23 FID. From H3 the new-mine cost curve's last step (15.2 M$ per
t/wk, past 564 kt decided) also binds, but it passes at the boom's netbacks once a project can ship.

**Measured, not taken.** A test run, on top of the 79-week African term,
marked the Australian, Brazilian and Chinese ORE lanes `grows: true` (as Mali's lanes) and made the outlet
test read the grown capacity. R4 then commits again in 2023's half-years, as the record did (Table M's last row above).
The check run: 145 OK, 1 FAIL. P5b is 44.5 [24.7-44.5] months, and P5a 0.49 [0.46-0.49] M$/t. The projects decided in H5-H7
are greenfields outside China (permit 173 + build 156 weeks) and land after the 57-month window, so REFINED-CN still tops
late on seed 1 (462 k$ in month ~52 vs 423 at the year-2 top). Without the recycled-content quota, mine entrants are 591 / 607 kt Li/yr against the
653 maximum (unchanged model 403 / 317). Both changes were reverted; the record above stands as sourced.

## 14. Staged expansion of the big incumbents beyond their announced plans: stage size, capex, lead and resource limit

Research date: 2026-11-25. Question: once a mine node's announced plan (Table G) is built, may its incumbents keep adding
stages, and up to what? Table G's ceiling is the operations' *announced* nameplate. Real operators keep adding stages on
their granted leases (P680 -> P1000 -> P2000; CGP1 -> CGP4) as long as the orebody carries them. The limit is the
resource, not the plan of the day.

**Table N: Mineral Resource per operation, and the nameplate it sustains at Taylor's rule** (100 % basis; t Li/yr)

| Node | Operation | Mineral Resource | Taylor life, ore rate | Sustains (t Li/yr) | Plan (Table G) | Source | Grade |
|---|---|---|---|---:|---:|---|---|
| greenbushes | Greenbushes | 457.0 Mt at 1.56 % Li2O (31 Dec 2025) | 29.2 y, 15.6 Mtpa | 84 930 | 69 680 | WA DMPE, "Lithium projects with resources ranked by contained Li2O (kt) as at September 2026" (MINEDEX; https://www.wa.gov.au/media/159133/download, fetched PDF); IGO CY24: 440 Mt at 1.5 %, Ore Reserve 172 Mt at 1.9 % (IGO 20 Feb 2025, excerpt) | A |
| | Mt Marion | 66.1 Mt at 1.34 % (31 Jan 2024) | 18.0 y, 3.7 Mtpa | 17 110 | 16 720 | WA DMPE (as above); MinRes 21 Feb 2024 (excerpt) | A |
| | Kathleen Valley | 146.3 Mt at 1.33 % (30 Jun 2026) | 22.0 y, 6.7 Mtpa | 30 820 | 21 740 | WA DMPE; Liontown 25 Sep 2025: 150 Mt at 1.33 % (excerpt) | A |
| | Mt Holland | 205.7 Mt at 1.36 % (31 Dec 2025; reserves + resources exclusive of reserves) | 24.0 y, 8.6 Mtpa | 40 690 | 21 180 | WA DMPE | A |
| | Bald Hill | 58.1 Mt at 0.94 % (30 Jun 2024) | 17.5 y, 3.3 Mtpa | 10 900 | 3 900 | WA DMPE; MinRes (excerpt) | A |
| | **node** | | | **184 450 = 3 121 t/wk** | 133 220 = 2 254 t/wk | | C |
| pilbara | Pilgangoora | 403 Mt at 1.33 % (Oct 2026); Ore Reserve 249.2 Mt at 1.24 % | 28.3 y, 14.2 Mtpa | 65 890 | 54 280 | PLS, Ore Reserve and Mineral Resource update with the P2000 FID, 16 Oct 2026 (ASX, excerpt; the WA list's 441 Mt at 1.28 % is the 30 Jun 2026 figure before it) | A |
| | Wodgina | 183.5 Mt at 1.24 % (30 Jun 2025) | 23.3 y, 7.9 Mtpa | 34 050 | 27 870 | WA DMPE; Albemarle TRS 2024 (SEC exhibit 96.2, not opened) | A |
| | **node** | | | **99 950 = 1 691 t/wk** | 82 150 = 1 390 t/wk | | C |
| cn-mines | Yichun: Jianxiawo (CATL) | ≈ 2.66 Mt Li2O at 0.27 % (≈ 985 Mt ore) | 35.4 y, 27.8 Mtpa | ≈ 26 200 | Yichun 93 900 | Cailian Press / The Paper 2023 (https://www.cls.cn/detail/1108531, excerpt) | C |
| | Yichun: 414 mine (Yichun Tantalum-Niobium) | 1.1 Mt Li2O (grade not read; at 0.27 %: 407 Mt) | 28.2 y, 14.4 Mtpa | ≈ 13 600 | (in Yichun's) | Orient Securities via Sina Finance 21 Sep 2022 (https://finance.sina.com.cn/roll/2022-09-21/doc-imqqsmrn9892064.shtml, excerpt) | C |
| | Yichun, city total | "探明可利用氧化锂储量逾258万吨" (2.58 Mt Li2O proven usable) | - | - | - | same (excerpt); it is smaller than the two mines above: the bases differ | C |

**Rule.** Taylor's rule (H. K. Taylor 1977, as cited by Long 2009, "A test and re-estimation of Taylor's empirical
capacity-reserve relationship", Natural Resources Research 18(1): 57-63, https://pubs.usgs.gov/publication/70032243,
excerpt): a mine's capacity is 0.014 × T^0.75 t/day (T the tonnage, 350 days), so its life is about 0.2 × T^0.25 years.
Applied to the Mineral Resource; the Ore Reserve alone gives less than the operators' own plans (Greenbushes' 172 Mt reserve
sustains about 50 kt Li/yr at Taylor's rate against CGP4's 69.7 kt), so operators plan on resource conversion, and the
resource is the ceiling. Li per year = ore rate × grade × 0.4645 (Li in Li2O) × 0.75 recovery (Greenbushes CGP1 75.4 %,
H1 2023, Albemarle TRS, excerpt; B). Each operation counts at the larger of its Taylor rate and its plan.

**Table O: stage sizes, capex and lead of the big incumbents' expansions** (capex US$ per t Li/yr of the stage; SC6
0.02787, SC5.2 0.02415 t Li/t)

| Expansion | Step (Table F) | Capex | $ per t Li/yr | Decision -> first output (weeks) | Source | Grade |
|---|---|---|---:|---:|---|---|
| Pilgangoora P680 | 580 -> 680 ktpa (+17 %) | A$297.5 M (Jun 2022, AUD 0.69) | ≈ 85 000 | 110 | Table E; Engineering News 29 Jun 2022 (excerpt) | B |
| Pilgangoora P1000 | 680 -> 1 000 (+47 %) | A$560 M = US$374 M | ≈ 48 400 | ~100 | Mining Weekly / Kitco 29 Mar 2023 (excerpts) | B |
| PLS P2000 (Jimmagunya) | ~1 000 -> ~2 000 (+95 %); 9.0 Mtpa dry, 6.3 Mtpa wet plant | A$1.9 bn | 46 400 | 144 (plan) | `lithium-2026-t0-pipeline.md` §1; SMM 104162375 (fetched) | B/C |
| Greenbushes CGP3 | +500 ktpa SC6 (2.4 Mtpa ore, as CGP2) | A$880 M (Oct 2024, AUD 0.65) | ≈ 41 000 | ≥ 140 from construction | Mining Weekly 31 Oct 2024 (excerpt); Table J | B |
| Greenbushes CGP4 | 2.4 Mtpa ore, as CGP2; construction from 2027 | not found | - | - | Albemarle TRS FY2023 (excerpt); SMM 103953083 (excerpt) | B |
| Kathleen Valley | 500 -> 780 (+56 %) | A$389 M | 32 200 | 98 | `lithium-2026-t0-pipeline.md` §1 | B excerpt |
| Mt Holland expansion | +380 ktpa SC6 | ~A$950 M | 58 100 | 169 (plan) | `lithium-2026-t0-pipeline.md` §1 | A/C |
| Mt Marion stages 1-2 (2022) | 450 -> 600 -> 900 (+33, +50 %) | < US$120 M for both | < 9 600 | ≤ 26 (stage 1) | Table F, J | B- |
| Mt Marion flotation + underground (FID May 2026) | ~500 -> 600 | ~US$490 M (includes the move underground) | ≈ 176 000 | - | Table G | B |
| Wodgina | three 250 ktpa trains (built 2019, restarted 2022-23); fourth train to 1.0 Mtpa licensed Sep 2024 | not found | - | not dated | Table G | B |
| Yichun lepidolite (Jiangte, Gotion) | - | - | (Jianxiawo 29 300, R-A) | 104 (plans) | Table E | B- |

**Reading.** Stage size: Table F's median 0.485 stands; the P1000 -> P2000 and CGP1 -> CGP4 sequences are 0.5-1.0 of the
capacity before. Lead: the stages here sit at 98-169 weeks; Table E's 104 stands. Capex: the median of the eight costed
stages is ≈ 47 000 $ per t Li/yr (9 600, 32 200, 41 000, 46 400, 48 400, 58 100, 85 000, 176 000), below the bible's
hard-rock 58 100 (`capex.mine.byNode`, the Mt Holland and NAL expansions), inside the spread; the bible is not changed
here. Resource: Greenbushes and Pilbara's operations sustain 1.38 and 1.22 × their announced plans. Yichun's official
plan (93.9 kt Li/yr) is already above what its two largest mines sustain at Taylor's rate (≈ 40 kt at 75 % recovery,
≤ 53 kt at 100 %), so cn-mines has no room past its plan.

**Proposed bible value (`capex.mine.brownfieldResource`):** greenbushes 3 121, pilbara 1 691 t/wk (× 0.88 / 52, the t0
convention); cn-mines none. Past `brownfieldPlan`, the engine lets the node's incumbents add stages up to this, at most one
in flight per operation (`capex.mine.brownfieldOperations`: greenbushes 5, pilbara 2; Table G's rule that each stage is
decided when the one before it is built).

**What is weak.** Taylor's rule is an empirical fit across metal mines (B-); Long (2009) re-estimates its exponent at 0.65
for open pits (intercept not read), which would give large deposits less capacity than 0.75. One recovery (Greenbushes')
stands for every hard-rock operation (Bald Hill's lower-grade ore recovers less). The Yichun rows rest on excerpts on
differing bases. Sichuan spodumene (Jiajika and others) was not read; it keeps Table G's t0 share. The ceiling is a
nameplate: output does not draw the resource down.

## 15. What paced the 2016-18 and 2021-23 mine waves

Research date: 2026-11-26. Question: when the ORE outlet opens, the model's mine entrants come as one burst
(16 greenbushes entrants in one review). What spread the record's commitments over time: how sponsors and
lenders counted the rivals' announced pipeline, contractor capacity and lead stretch, capex inflation, offtake and finance
rationing? Excerpt-only rows rest on search-result text; the pages were not opened (three fetches returned 403 or 504).

**Table N: the pacing mechanisms in the record**

| Mechanism | Finding | Number | Source | Grade |
|---|---|---|---|---|
| Pipeline counted by stage | Stage probabilities used by Benchmark, Fastmarkets, Wood Mackenzie, S&P or bank analysts for lithium | **not found** (subscription material; no published weights) | searches 2026-11-26 | UNVERIFIED |
| Pipeline counted by stage | SRK's market study in Albemarle's Silver Peak S-K 1300 report (30 Sep 2021): the supply forecast counts only projects "near production (producing, under construction, or at an advanced stage of development)", and assumes several advanced projects do not produce or not at full capacity | stage cut-off; no weights | https://www.sec.gov/Archives/edgar/data/915913/000091591322000025/exhibit9641231202110-k.htm (§16.1.3; excerpt, the section was beyond the fetched text) | B |
| Pipeline counted by stage | Roskill (2021, now Wood Mackenzie), quoted in a developer's SEC filing: 2024 deficit 104 kt LCE; "proposed projects vary considerably in probability of success" (not quantified) | 104 kt LCE | Lithium Americas 6-K FY2022 exhibit 99.1, https://www.sec.gov/Archives/edgar/data/1440972/000106299323002213/exhibit99-1.htm (excerpt) | B |
| Pipeline counted by stage | S&P (copper): committed / probable (≈ feasibility) / possible (≈ prefeasibility); the base case assumes not all probable and possible projects are built; no percentages | classes only | spglobal.com, "Copper project pipeline: project shortage to see supply lag demand post-2025" (excerpt) | B (copper) |
| Pipeline counted by stage | Buarque et al. 2024, Resources Policy 99, 105423: 397 lithium projects 2004-2022; the carbonate price is "essential" to a project's progress through the stages; elapsed lead time and project economics are not always relevant. Transition probabilities are in the paper, not the abstract | 397 projects | https://ideas.repec.org/a/eee/jrpoli/v99y2024ics0301420724007906.html (abstract, fetched) | A (abstract only) |
| The outlook turns, entry stops | 2016-18: Benchmark (Jan 2018) "downplayed investor fears of oversupply"; Morgan Stanley (Feb-Mar 2018): supply additions "swamp forecast demand", surplus from 2019, price −45 % by 2021. 2019: CRU, developers with early-stage projects "will struggle to secure financing"; Pilbara would not "blindly" expand into oversupply; Alita (Bald Hill) in administration Aug 2019; Wodgina suspended 2019 | output 38 → 69 → 95 kt Li (2016-18) against use 36.7 → 49.1 | lithium-2026-investment-entry.md §3b (A, B); fool.com 5 Mar 2018; crugroup.com 2019 "Lithium miners blink first"; miningnews.net 1368999; argusmedia.com 1967662, 2007857 (excerpts) | B |
| Contractor capacity | Albemarle Kemerton II slipped 3 months on WA labour (Kemerton I first); capex guidance US$ 850-950 M → 925-975 M; WA wage rates "more than double" pre-pandemic (Aug 2021) | +3 months; +8 % at the midpoints (C) | mining.com, "Albemarle sees inflation as speed bump"; miningnews.net 1415348 (excerpts) | B |
| Contractor capacity | Covalent Kwinana hydroxide first output slipped about 6 months to H1 CY2025 (labour, engineering, supply chain), Feb 2023 | +6 months | kitco.com, Reuters 14 Feb 2023 (excerpt) | B |
| Contractor capacity | WA resources project-labour shortfall at its early-2023 peak | 25 000-31 000 workers | spglobal.com 67709968; gtlaw.com.au (excerpts) | B |
| Capex inflation | Kathleen Valley: DFS A$ 473 M for 2.5 Mtpa (Nov 2021), FID Jun 2022, A$ 895 M for 3 Mtpa (Jan 2023), A$ 951 M (Sep 2023); per Mtpa 189 → 298 → 317 | +68 % per t of capacity in 22 months (C; part scope) | miningweekly.com 2023-01-20, 2023-09-29 (excerpts) | B / C |
| Capex inflation | Pilgangoora P1000 FID A$ 560 M (29 Mar 2023) against an earlier A$ 375 M headline (scope may differ) | +49 % (C, UNVERIFIED scope) | miningweekly.com 2023-03-29; mining.com (excerpts) | C |
| Offtake and finance | Liontown's FID (Jun 2022) came with Ford's A$ 300 M debt facility and 450 ktpa of binding offtake; its A$ 760 M syndicated debt (Oct 2023 plan) closed at A$ 550 M on 13 Mar 2024 | 21 months FID → debt close | smallcaps.com.au; miningweekly.com 2023-10-19, 2024-03-13 (excerpts) | B |
| Offtake and finance | Thacker Pass: GM 100 % of phase 1 offtake and US$ 650 M (Jan 2023); DOE US$ 2.26 bn conditional commitment 14 Mar 2024; capex US$ 2.93 bn | 14 months offtake → loan (C) | mining.com (excerpt) | B |

**Reading.**
- No published stage weights were found: the record does not give the "risked supply" factors the model could read.
  What it gives is the consensus balance itself, counted on the announced pipeline. The 2016-18 wave was decided while
  Benchmark saw no oversupply. Once Morgan Stanley's count of the same pipeline showed surplus (early 2018), early-stage
  projects could not be financed (CRU 2019), and incumbents stopped expanding into it (Pilbara 2019).
- The 2021-23 wave's commitments (Table M) were spread over 2021-23 while every consensus outlook showed deficit (Roskill:
  104 kt LCE short in 2024).
- Contractor capacity stretched leads by 3-6 months on 109-208-week builds (2-6 %). Capex rose 8-68 % in 2021-23. Both
  are real, but neither has a number per t of concurrent build that would turn into an elasticity: 2022-23 inflation was
  economy-wide, and part of Kathleen Valley's rise is scope.
- Offtake and debt came per project, months to two years after FID (Liontown 21 months, Thacker 14). They show finance
  following a contracted buyer, not a count of rival projects.
- The record most supports this pacing: sponsors and lenders read the consensus balance, which counts the announced
  pipeline. Announcements stop when it shows no room (2018-19), and continue while it shows deficit (2021-23).
- The model has that balance: the mine forecaster (`Sim.incentivePrice`) counts the whole supply line at weight 1
  against normal use grown on the IEA outlook. Mine entrants do not read it; only the deck does.

**Measured, not taken.** The rule was that a mine entrant appraises at its expected
utilisation × the share of its capacity that the forecasters' balance still has room for in the year of its first output
(`Sim.gapShare`, reading `incentivePrice`'s balance; no new parameter). It was measured with the four AU sea ORE lanes to
China growing.
- The long-run entry check passed. Without the recycled-content quota, entrants were 520 / 371 / 510 / 328 / 513 kt Li/yr on seeds 1-5, against the unchanged model's 403 / 317 / 394 /
  366 / 375 and lanes alone 393 / 540 / 961 / 353 / 371 (max 653).
- Two lines failed. Alone, the rule left seed 2's ORE at 3.93 × Pe. With the staged expansion of §14 the runs without the quota passed (ORE
  ≤ 2.83 × Pe, no week at the cover ceiling), but the check run failed P5b at 48.7 months.
- Cause of P5b: in R4's surge the balance caps the 2022 H1 entrants. Seed 1's H3 entrants fell from greenbushes 126 + cn-mines
  155 kt to 95 + 42, REFINED-CN topped in month 48.7 instead of 24.7, and mine growth in year 2 was 18.1 %/yr against 20.4.
- The record's boom sponsors, the Yichun lepidolite rush among them, decided on spot, not on the consensus balance
  (`investment.mineSpread`). Which sponsors read the balance is the open question.
The model stays unchanged.

## 16. Who financed the 2015-23 mine builds: project finance against group cash, per model node

Research date: 2026-11-26. Question: §15's test found that if every mine entrant reads the forecasters' balance, R4's 2022
surge entry is capped (P5b 48.7 months). The record's boom sponsors built on spot and group cash. Which builds were
project-financed, with debt and offtake that a lender sizes on the consensus market study? Which were built from a parent
group's cash? The split is per operation behind each model mine template (`firms`, `dormantFirms`). Excerpt-only rows rest
on search-result text; the pages were not opened.

**Table Q: how each operation's build was financed**

| Node (template) | Operation, build | Financing | Kind | Source | Grade |
|---|---|---|---|---|---|
| greenbushes (group-owned, 3) | Greenbushes CGP2 (2017-19) and CGP3 (from 2023), Talison (Tianqi / IGO 51 %, Albemarle 49 %) | the owners; no external project debt found | group | Mining Journal 1343188 "Talison approves Greenbushes expansion" (lead only); Albemarle S-K 1300 TRS, https://www.sec.gov/Archives/edgar/data/915913/000091591323000025/exhibit9611231202110-ka.htm (ownership) | C |
| greenbushes (group-owned) | Mt Marion (construction from Sep 2015, first output 2016) | "Mineral Resources is funding and operates the project from mine to port"; Ganfeng bought 25 % for $19.5 M with a life-of-mine offtake | group | https://www.miningweekly.com/article/construction-kicks-off-at-mt-marion-2015-09-28 ; engineeringnews.co.za 2016-02-03, 2016-06-01 (excerpts) | B |
| greenbushes (group-owned) | Mt Holland (Covalent, FID Feb 2021) | Wesfarmers and SQM 50:50 equity; Wesfarmers' share A$950 M | group | https://wesfarmers.com.au/util/news-media/article/2021/02/17/mt-holland-lithium-project-final-investment-decision (excerpt) | B |
| greenbushes (Kathleen Valley, 1) | Kathleen Valley (Liontown, FID Jun 2022) | Ford's A$300 M debt facility and 450 ktpa of binding offtake at FID; an A$550 M syndicate with EFA and CEFC, closed Mar 2024 | **project** | §15 Table N; lithium-2026-credit-working-capital.md [27] | B |
| greenbushes (Bald Hill, 1) | Bald Hill (Tawana / Alliance Mineral Assets 50:50, first concentrate 2018) | A$25 M offtake prepayment from Burwill (A$12.5 M to each partner) and a A$15 M equity raise; administration Aug 2019. MinRes has owned it since 2023: the kind is the build's | **project** (offtake) | links.sgx.com AMAL announcements 2017-18; businessnews.com.au "Tawana raises $15m"; lithium-balance-2015-2026.md [2] (excerpts) | B |
| pilbara (Wodgina, 1) | Wodgina (MinRes, built 2017-19) | MinRes built it; Albemarle bought 60 % for US$1.15 bn of cash and credit (Nov 2019) | group | https://www.miningweekly.com/article/australias-mineral-resources-gain-on-115bn-albemarle-deal-2018-11-22 (excerpt) | B |
| pilbara (Pilgangoora, 1) | Pilgangoora stage 1 (Pilbara Minerals, 2017-18) | US$100 M five-year senior secured Nordic bond on all project assets, 12 %, CEFC cornerstone; Ganfeng offtake and placement | **project** | https://www.miningweekly.com/article/100m-bond-issue-to-underpin-pilbara-financing-for-pilgangoora-project-2017-06-13 ; https://www.engineeringnews.co.za/article/pilbara-and-ganfeng-ink-long-term-offtake-agreement-2017-05-02 (excerpts) | B |
| pilbara (Pilgangoora) | Altura's Pilgangoora plant (2017-18; PLS's Ngungaju since 2021) | US$110 M senior secured loan notes at 14-15 % from Pala, CarVal and Magy, on two offtakes; receivership Oct 2020 | **project** | https://www.engineeringnews.co.za/article/altura-secures-110m-for-pilgangoora-2017-07-28 ; lithium-balance-2015-2026.md [3b] (excerpts) | B |
| brazil (running: Mibra, CBL; 2) | Mibra (AMG) | AMG, a metals group; CBL's finance not found | group | R-A §2 (owners) | C |
| brazil (Sigma, idle, 1) | Grota do Cirilo phase 1 (Sigma, 2022-23) | Synergy Capital US$100 M export prepayment (Dec 2022, SOFR + 6.95 %, secured on all assets); BNDES R$487 M for phase 2 (2024) | **project** | lithium-2026-credit-working-capital.md [21] (40-F FY2025, A); https://www.mining.com/sigma-lithium-secures-100-million-for-brazil-mine-expansion (excerpt) | A / B |
| cn-mines (9 + Jianxiawo) | the 2021-23 Yichun lepidolite and Sichuan spodumene builds (CATL, Ganfeng, Yahua, Sinomine, Tianqi) | group builds on spot and group cash; no project-debt deal found | group | `investment.mineSpread` (MINE_FID_SPOT); §7 | C |
| mali (2) | Goulamina (Leo Lithium / Ganfeng, 2021-24) | Ganfeng US$130 M equity for 50 % (2021) and Ganfeng's own expandable US$40 M debt facility (2022): the sponsor's money | group | https://www.miningweekly.com/article/ganfeng-makes-40m-payment-to-leo-2022-07-20 ; fastmarkets.com (excerpts) | B |
| mali | Bougouni (Kodal, 2023-25) | Hainan Mining US$117.75 M (US$17.75 M into Kodal and US$100 M for 51 % of the project company, closed Nov 2023), which "fully funds" the build | group | https://www.miningweekly.com/article/kodal-completes-118m-funding-transaction-2023-11-15 ; engineeringnews.co.za 2023-01-19 (excerpts) | B |
| arcadia, bikita (1, 4) | Arcadia (Huayou), Bikita (Sinomine), Sabi Star (Chengxin), Kamativi (Yahua), 2022-23 | Chinese group builds (AFRICA_LEADS); Zulu (Premier), a pilot, finance not sourced | group | AFRICA_LEADS | B |
| drc (dormant) | Manono Northeast (Zijin, 2023-26) | Zijin's Jinxiang Lithium (61 %) is "responsible for raising funds internally and externally"; about US$1 bn, Cominière contributing none | group | argusmedia.com 2502764; https://www.mining.com/web/zijin-to-launch-congos-first-lithium-output-in-june-from-disputed-manono-deposit (excerpts) | B |
| thacker (dormant) | Thacker Pass (Lithium Americas) | GM's 100 % phase 1 offtake and US$650 M (Jan 2023); DOE ATVM US$2.26 bn (Mar 2024) | **project** | §15 Table N | B |
| jadar (dormant) | Jadar (Rio Tinto) | a group sponsor; no project-debt plan found | group | `dormantFirms.jadar.count` | C |

**Reading.**
- Per template, the project-financed founders are: greenbushes 2 of 5 (Kathleen Valley, Bald Hill), pilbara 1 of 2
  (Pilgangoora), brazil's idle Sigma template 1 of 1, thacker 1 of 1. Every other mine template is 0: cn-mines, mali,
  arcadia, bikita, brazil's running template, drc and jadar.
- The split is not `backed` (who funds operating losses). Bougouni counts stand-alone there (Kodal operates it), but
  its build was Hainan Mining's cash. Manono and Jadar are group sponsors, while their dormant templates have no `backed`.
- Every project-financed build is Australian, Brazilian or US, by a junior or a stand-alone producer. Every Chinese and
  African build is group cash.
- Two of the project-financed juniors failed in the 2019-20 downturn (Alita at Bald Hill, Altura), as CRU's 2019 line in
  Table N has it: once the consensus balance showed surplus, early-stage projects could not be financed.

**Measured, not taken.** The data went into the bible as
`FirmDef.projectFinanced` per template, and `Sim.gapShare` gated only project-financed mine entrants. This was on top of §15's
gapShare and growing AU sea lanes.
- R4's 2022 H1 entrants came back to about the no-gapShare case: cn-mines 155, greenbushes 79-110, brazil 26 kt Li/yr.
  REFINED-CN topped in month 24.7.
- In the long run without the quota, group-funded entrants still came in bursts. With the sponsor kind copied from the parent, the
  group share drifted to 1 at pilbara (seed 1: 207 kt in one review, 734 kt in all, over the entry check). With the founders' split held
  fixed per node, seed 1 passed (535 kt). Seed 2's greenbushes review at t546 still took 111 kt (69 of it group-funded), and
  ORE then reached 3.18 × Pe, over the check's limit.
- Group-funded entrants paying their equity from the parent plant's cash capped R4's cn-mines surge at 17 kt (P5b 48.5
  months). A plant's cash is not the group's.

The model stays unchanged.

## 17. Owner groups of the mine founders, their cash flow and their leverage, 2021-23

Research date: 2026-11-26. Question: a group-funded mine build is paced by its
group's balance sheet. Who owns each mine founder in the model? Which other founders does the same group own? What
limits a group's spending: leverage, or capex against cash flow? Founders are
now named assets. The order within a template is not tied to its cost strata; `backedAt`'s order sets which index is
backed. Grades: A = primary filing fetched; B = trade press or a filing seen as an excerpt; C = inferred or excerpt only.

**Table R: owners of the mine founders (shares as of 2021-23; funding shares in the bible)**

| Template, founder | Mine | Owners 2021-23 | Bible `owners` (funding shares) | Source | Grade |
|---|---|---|---|---|---|
| greenbushes 0 | Greenbushes | Talison: Windfield = TLEA 51 % / Albemarle 49 %; TLEA = Tianqi 51 % / IGO 49 % (Jun 2021): Tianqi 26.01 %, IGO 24.99 % | Tianqi 0.2601, IGO 0.2499, Albemarle 0.49 | Tianqi 2022 results (HKEX); Albemarle S-K 1300 TRS | A |
| greenbushes 1 | Mt Marion | Ganfeng 50 / MinRes 50 (since 2019); MinRes takes 51 % of the concentrate under an offtake | MinRes 0.5, Ganfeng 0.5 | Ganfeng 2023 annual report; MinRes FY23, https://announcements.asx.com.au/asxpdf/20230828/pdf/05t5jp3v7k72ql.pdf | A |
| greenbushes 2 | Mt Holland | SQM 50 / Wesfarmers 50 (Covalent) | SQM 0.5, Wesfarmers 0.5 | SQM 20-F (excerpt); §16 | B |
| greenbushes (KV, Bald Hill) | Kathleen Valley, Bald Hill | Liontown; Alita (Bald Hill; MinRes from 2023) | none: project-financed (§16) | §16 | B |
| pilbara (Wodgina) | Wodgina | Albemarle 60 / MinRes 40; 50/50 from 18 Oct 2023 (effective 1 Apr 2022) | Albemarle 0.6, MinRes 0.4 | MinRes FY23 (A); mining.com JV restructuring (B) | A |
| pilbara (Pilgangoora) | Pilgangoora | PLS, stand-alone | none | §16 | B |
| arcadia | Arcadia | Huayou 87 % from 20 Apr 2022 (100 % in 2025) | Huayou 1 | stockhead.com.au (deal report) | B |
| bikita 0 / 1 / 2 / 3 | Bikita / Zulu / Sabi Star / Kamativi | Sinomine 74 % (Feb 2022), 100 % later in 2022 / Premier African Minerals / Chengxin 51 % of Max Mind (Nov 2021) / Sichuan Pude 85 %, of which Yahua 70.59 %: about 60 % | Sinomine 1 / Premier African Minerals 1 / Chengxin 1 / Yahua 1 | miningindex.co.zw 2022-02-14 (B/C); news.metal.com 101655234 (B); responsiblemining.net Kamativi audit, Kallanish excerpt (C) | B / C |
| mali 0 / 1 | Bougouni / Goulamina | LMLB = Kodal Mining UK 65 % / Mali 35 %, KMUK = Hainan 51 % / Kodal 49 % (date of Hainan's stake not verified) / Mali Lithium BV: Ganfeng 50 % / Leo 50 %; Ganfeng 100 % in 2024 | Hainan Mining 1 (it funds the build) / Ganfeng 1 (it funds it) | miningweekly.com Bougouni update 2025-02-14 (B); Ganfeng 2023 annual report (A) | A / B |
| brazil 0 / 1 | CBL / Mibra | CBL (private) / AMG Brazil 100 % | CBL 1 / AMG 1 | AMG 2023 ESEF filing (A) | A / C |
| brazil (Sigma, idle) | Grota do Cirilo | Sigma, stand-alone | none | §16 | A / B |
| cn-mines 0 | Jiajika No.134 vein | Rongda Lithium: Youngy 100 % | Youngy 1 | mysteel.net/analysis/5093210 | B |
| cn-mines 1 | Yelonggou | Jinchuan Aoyinuo: Chengxin (Shengxin Lithium Energy) 75 %; the rest not found | Chengxin 1 | same Mysteel page | B |
| cn-mines 2 | Dangba | Markam Jinxin: Guocheng Mining 48 %, indirect, from Sep 2022; the rest not found | Guocheng Mining 1 | SZSE notice 2022-09-23 (excerpt) | C |
| cn-mines 3 | Lijiagou | Dexin Mining: Neng-tou Lithium 75 % = Chuanneng Power 62.75 % (Jan 2021) / Yahua 37.25 %; under construction 2019-24 | Chuanneng 0.6275, Yahua 0.3725 | cls.cn 627392 (excerpt); news.metal.com 101159605 | B |
| cn-mines 4 | Huashan (Yichun) | Huaqiao Mining: Yongxing 70 %, indirect; the rest likely Yichun Mining (state) | Yongxing 1 | Yongxing 2023 annual report (SZSE) | A / C |
| cn-mines 5 | Baishuidong (Yichun) | Huali Mining: Yongxing 48.97 % (associate) | Yongxing 1 | same | A |
| cn-mines 6 | Shiziling (Yichun) | Jiangte, "controlled" (share not stated) | Jiangte 1 | Jiangte 1H2023 report (SZSE) | A |
| cn-mines 7 | Xinfang Ta-Nb (Yichun) | Jiangte 51 % via Jiangte Mining | Jiangte 1 | same | A |
| cn-mines 8 | 414 mine (Yichun Ta-Nb) | Jiangxi Tungsten Industry Holding; share not found | Jiangxi Tungsten 1 | news.metal.com 101592884 (2021) | B |
| cn-mines (Jianxiawo, idle) | Jianxiawo | CATL | CATL 1 | R-A §2 | B |
| drc (dormant) | Manono Northeast | Zijin (Jinxiang) 61 % / Cominière 39 % (2023); Zijin raises all the funding | Zijin 1 | §16; mining.com Zijin article | B |
| thacker, jadar (dormant) | Thacker Pass, Jadar | Lithium Americas (project-financed) / Rio Tinto 100 % | none / Rio Tinto 1 | §16 | B / C |
| refiner antofagasta 0 / 1 | Salar del Carmen / La Negra | SQM / Albemarle | SQM 1 / Albemarle 1 | R-A §2 | C |
| refiner argentina 0-5 | Cauchari-Olaroz, Fénix, Olaroz, Centenario-Ratones, Sal de Oro, Mariana | Ganfeng 46.7 / Lithium Argentina 44.8 / JEMSE 8.5; Livent; Allkem 66.5 / Toyota Tsusho 25 / JEMSE 8.5; Eramet 50.1 / Tsingshan 49.9; POSCO; Ganfeng | JEMSE's carried share left out | R-A §2 | C |

Not found: a ninth producing Chinese mine beyond these. Tianqi's Cuola is not producing, Ganfeng owns no producing Yichun
mine (2023 annual report, A), and Nanshi and Zhicun hold no mining rights. Jiuling's Dagang is a possible ninth; its
owners were not found. The Sichuan and Jiangxi converters (36 anonymous founders) are not mapped to groups.

Groups that own more than one founder pool them:
- Albemarle: Greenbushes 0.49, Wodgina 0.6, La Negra.
- Ganfeng: Mt Marion 0.5, Goulamina, Cauchari-Olaroz 0.51, Mariana.
- MinRes: Mt Marion, Wodgina.
- SQM: Mt Holland, Salar del Carmen.
- Yahua: Kamativi, Lijiagou 0.3725.
- Chengxin: Sabi Star, Yelonggou.
- Yongxing: Huashan, Baishuidong.
- Jiangte: Shiziling, Xinfang.

**Table S: what limits a group's spending, 2021-23**

| Group | Figure | Source | Grade |
|---|---|---|---|
| Albemarle | covenant net funded debt / EBITDA ≤ 4.00x (Q4 2021), ≤ 3.50x (2022 agreement, also end-2023); capex US$1.26 bn (2022), 2.15 bn (2023) against operating cash flow US$1.91 bn / 1.33 bn (after interest and tax): capex / OCF 0.66 / 1.62 | 10-K FY2021 (excerpt); 10-K FY2023, https://www.sec.gov/Archives/edgar/data/915913/000091591324000016/alb-20231231.htm (text), Yahoo cash flow | B / C |
| MinRes | FY23 net debt A$1 855 M = 1.1x underlying EBITDA; gearing 35 % (FY22 18 %); capex A$1.8 bn against underlying operating cash flow before interest and tax A$1.8 bn, "a conversion rate from Underlying EBITDA of 100 per cent" | https://announcements.asx.com.au/asxpdf/20230828/pdf/05t5jp3v7k72ql.pdf | A |
| Ganfeng | net debt / (equity + net debt) 11 % (2022), 28 % (2023), net debt CNY 18.26 bn; 2023 capex CNY 8.6 bn against operating cash flow CNY 0.15 bn (2022: 12.5 bn) | 2023 annual report (A); stockanalysis.com, Yahoo (B) | A / B |
| Tianqi | end-2021 net debt CNY 19.80 bn against equity 19.79 bn (≈ 1.0, after the SQM purchase); net cash at end-2022 | 2022 results (HKEX) | A |
| SQM | bond covenant net financial debt / equity ≤ 1.0; actual 0.06 (2021), −0.15 (2022) | 20-F (excerpt) | C |
| AMG | covenant net debt / EBITDA ≤ 3.5x; actual 0.6x (2022), 0.5x (2023) | AMG 2023 ESEF filing | A |
| Zijin | net debt / EBITDA 2.1x (2021), 2.8x (2022), Fitch's trigger above 3.0x; operating cash flow CNY 28.7 bn (2022) | Fitch release (excerpt); Macquarie conference deck, Stockopedia | B / C |
| Wesfarmers | debt / EBITDA (leases included, net of cash) 2.2x (FY22), 1.9x (FY23); operating cash flow A$2.3 bn (FY22) against its A$950 M Mt Holland share | https://announcements.asx.com.au/asxpdf/20230825/pdf/05t1hdvlf3ffg5.pdf | A |
| Rio Tinto | net debt US$4.2 bn against underlying EBITDA US$26.3 bn (2022): 0.16x; operating cash flow US$16.1 bn | 20-F 2022 | A |
| CATL | operating cash flow CNY 61.2 bn (2022) | gasgoo, 2022 annual report | B |
| IGO | net debt A$533 M (Jun 2022), net cash A$415 M (Jun 2023) | filing excerpts | B |
| Huayou | liabilities / assets 70.45 % (end-2022) | excerpts | C |
| Sinomine, Yahua, Chengxin, Hainan Mining | not found | | |

**Reading.**
- Leverage. Two covenants are at 3.5x net debt / EBITDA (Albemarle, AMG), and `finance.leverageCovenant` is Albemarle's.
  The groups' observed peaks were lower: MinRes 1.1x, Zijin 2.8x, Wesfarmers 2.2x. Tianqi's ≈ 1.0 net debt / equity
  after the SQM stake was the 2021 distress case.
- Cash flow. At the boom's peak, MinRes spent exactly its pre-tax operating cash flow on capex (A$1.8 bn = 100 % of
  EBITDA). Albemarle spent 1.6x its post-tax operating cash flow in 2023, drawing cash and debt. Ganfeng spent CNY 8.6 bn
  while its operating cash flow collapsed into working capital. Capex rose with each year's cash flow; it was not drawn at
  once from the covenant room.
- For four groups the lithium build was small against their other businesses' cash flow: CATL (CNY 61.2 bn operating cash
  flow, 2022), Zijin (CNY 28.7 bn against Manono's about US$1 bn), Rio Tinto (US$16.1 bn) and Wesfarmers (A$2.3 bn against
  A$950 M over three years). The model's pool counts only a group's lithium plants, so it would understate them.

**Bible.**
- `FirmDef.owners`: per founder, its funding groups and shares (Table R). An empty list marks a stand-alone,
  project-financed sponsor (§16); it replaces §16's `projectFinanced` count.
- `investment.groupsUnconstrained`: CATL, Zijin, Rio Tinto, Wesfarmers.
- `investment.groupCapexToEbitda` = 1.0, MinRes FY23's, the one figure measured on the model's own basis.
- `finance.leverageCovenant` (3.5x, Albemarle) is reused as the groups' debt limit.
- `backed` is unchanged. It covers a founder's operating losses, a different flow, and the record above shows no
  group that funded its builds without limit except the four unconstrained ones.

**Taken.** The pool and covenant room alone let one review spend a boom
year's room at once (pilbara, Albemarle + MinRes: 413 kt Li/yr at t819). With the yearly capex budget, the run without the quota
passes on five seeds (entrants ≤ 550 kt Li/yr, ORE ≤ 2.78 × Pe, no week at the cover ceiling), and the check run gives 146 OK, 0 FAIL, P5b 24.7
months.

## 18. World mine output growth 2021-23 by source, record vs R4

Research date: 2026-11-26. Question: R4's world mine output grows 14 / 20 / 10 %/yr in surge years 1-3; the record
(USGS) grew about 30 / 36 / 40 in 2021-23. Which sources made the record's growth, and which of them does R4's world have?

**Table S: the record, kt Li a year, by mine and source.** Li = 2.79 % x dmt of concentrate, the USGS convention. Checked
on Mt Marion 2022 (460 kdmt x 2.79 % = 12.84 = USGS) and Greenbushes CY2022 (1 348 kt x 2.79 % = 37.5 = USGS). The USGS
PDFs and the company PDFs were fetched and read, except where a row says S (search excerpt). ~ marks an estimate.

| Source | Mine / country | 2020 | 2021 | 2022 | 2023 | Δ21 | Δ22 | Δ23 | Grade | Source |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| Restart | Altura / Ngungaju (PLS) | 3.67 | ~0.3 | ~3.9 | ~5.6 | -3.4 | +3.6 | +1.7 | A 2020; C after (200 kt SC nameplate reached Q3 2022) | [MYB20], [MYBAU22] |
| Restart | Wodgina (MinRes / Albemarle) | 0 | 0 | 5.0 | ~12.2 | 0 | +5.0 | +7.2 | A 2022; C 2023 | [MYBAU22], [MIN23] |
| Restart | Bald Hill (restart Feb 2022) | 0 | 0 | in the residual | ~0.7 | 0 | n/q | n/q | C (S) | MinRes Q2 FY24 (S) |
| Restart | North American Lithium (Canada's total) | 0 | 0 | 0.52 | 3.24 | 0 | +0.5 | +2.7 | A (total; NAL not split) | [MCS24], [MCS25] |
| Running: ramp, brownfield | Greenbushes (Talison) | 16.5 | 22.2 | 37.5 | ~42.5 | +5.7 | +15.3 | +5.0 | A to 2022; C 2023 (CY23 1 522 kt SC) | [MYB20-22], [IGO24a], [IGO24b] |
| Running: ramp, brownfield | Mt Marion | 11.1 | 12.0 | 12.8 | ~15.2 | +0.9 | +0.9 | +2.4 | A to 2022; C 2023 | [MYB20-22], [MIN23] |
| Running: ramp, brownfield | Pilgangoora, Pilgan plant | 4.84 | ~8.75 | ~10.5 | ~12.0 | +3.9 | +1.8 | +1.5 | A 2020 (180 851 t SC); C split | [MYBAU21], [MYBAU22], [MYBAU23] |
| Running, curtailed in 2020 | Mt Cattlin | 2.99 | 6.4 | 3.0 | ~3.7 | +3.4 | -3.4 | +0.7 | A (2022 looks low: FY22 ~144 kt SC, B, S) | [MYB20], [MYB22] |
| Residual | Australia, USGS less the mine rows | 0.6 | 5.6 | 2.0 | -0.2 | +5.0 | -3.6 | -2.2 | C | [MCS22-25] |
| Greenfield | Zimbabwe (Arcadia, Bikita, Sabi Star, Kamativi) | 0.42 | 0.71 | 1.03 | 14.9 | +0.3 | +0.3 | +13.9 | A | [MCS22-25] |
| Greenfield | Namibia | 0 | 0 | 0 | 2.7 | 0 | 0 | +2.7 | A | [MCS25] |
| Greenfield | Brazil (Sigma from 2023; AMG, CBL) | 1.42 | 1.70 | 2.63 | 5.26 | +0.3 | +0.9 | +2.6 | A (total) | [MCS22-25] |
| China | brine, lepidolite and spodumene | 13.3 | 14.0 | 22.6 | 35.7 | +0.7 | +8.6 | +13.1 | A | [MCS22-25] |
| China | of which brine (Qinghai, Tibet) | 7.5 | ~7.0 | 12.4 | n/f | ~-0.5 | ~+5.4 | n/f | A/B | [MYB21], [MYB22] |
| Brine | Chile (SQM, Albemarle) | 21.5 | 28.3 | 38.0 | 41.4 | +6.8 | +9.7 | +3.4 | A | [MCS22-25] |
| Brine | of which SQM carbonate (72.2 / 108.4 / 153.0 kt LCE) | 13.6 | 20.4 | 28.7 | n/f | +6.8 | +8.3 | n/f | A | [MYB20-22] |
| Brine | Argentina (Cauchari-Olaroz from 2023, ~1.1) | 5.9 | 5.97 | 6.59 | 8.63 | +0.1 | +0.6 | +2.0 | A | [MCS22-25] |
| Other | Portugal | 0.35 | 0.9 | 0.38 | 0.38 | +0.55 | -0.5 | 0 | A | [MCS22-25] |
| **World** | sum of the USGS country rows | 82.6 | 106.9 | 146.5 | 203.9 | +24.3 | +39.6 | +57.4 | A | |

- The country rows reproduce the USGS world totals: 82.5 / 107 / 146 / 204, each year from its latest edition, MCS
  2022-25. MCS 2024 revised 2022 from 130 to 146, so Δ22 mixes editions.
- **82.5 -> 107 is +29.7 %, not the +33 % that R4's line prints**. 2022 is
  +36.4 % and 2023 +39.7 %.

**2020 was a trough, with over a third of hard-rock nameplate idle** (USGS Minerals Yearbook, Australia 2020-21,
structure table; A).
- WA concentrate nameplate of the running and idled plants, kt SC/yr: Altura 220, Bald Hill 150, Greenbushes 740,
  Mt Cattlin 180, Mt Marion 500, Pilgan 330. These sum to 2 120. Wodgina adds 750; it was idle from Nov 2019.
- 2020 output was 1.43-1.48 Mt SC: 67-70 % of the 2 120, or about 50 % with Wodgina.
- Wodgina, Bald Hill and Altura (stopped Oct 2020) held about 1.1 Mt, 38 % of the 2.87 Mt.
- The running mines under-ran: Pilgan at 55 %, Mt Marion at 83 %, Greenbushes at about 80 % of its old nameplate. Mt Cattlin
  had cut.
- 2021 output, 1.967 Mt, was 93 % of the 2 120. About three quarters of the 2020-21 Australian gain was utilisation of 2020
  nameplate.
- Chile's brine was not depressed in 2020: SQM ran 72.2 kt LCE on a 70 kt nameplate, then grew with its 120 kt
  expansion, decided before the boom.
- No world mine capacity series exists after 2016 (balance note §4, D).

**Table T: growth by source in percentage points of the year before's world output, record vs R4.** R4: test runs, seeds 1 / 2, on the model basis (t Li a week x 52, brine as pumped).

| Source | Record 2021 | 2022 | 2023 | R4 year 1 | year 2 | year 3 |
|---|---:|---:|---:|---:|---:|---:|
| Running hard rock: utilisation (record: Australia's ramp, Mt Cattlin, the Australian residual) | +22.9 | -6.5 | -1.0 | +12.8 / +13.0 | +5.3 / +5.3 | +0.2 / +0.2 |
| Restarts of idle mines (record: Ngungaju, Wodgina, Bald Hill, NAL, net of Altura's stop in 2021) | -4.1 | +8.5 | +8.4 | 0 / 0 | 0 / 0 | 0 / 0 |
| Brownfield of running hard rock (record: Greenbushes CGP2 and its tailings plant, Mt Marion, Pilgan; R4: projects in build at the fork) | ~0 | +16.8 | +6.1 | +0.9 / +0.9 | +11.6 / +10.0 | +8.1 / +7.3 |
| Brownfield decided on the surge arm | n/q | n/q | n/q | 0 / 0 | 0 / 0 | +1.2 / +1.2 |
| Greenfield (record: Zimbabwe, Namibia, Brazil; R4: Thacker Pass, in build at the fork) | +0.7 | +1.1 | +13.1 | 0 / 0 | +1.4 / +1.4 | 0 / 0 |
| China (record: brine, lepidolite, spodumene) | +0.8 | +8.0 | +8.9 | | | |
| Brine outside China (record: Chile, Argentina; R4: Atacama, Argentina) | +8.3 | +9.6 | +3.7 | +0.5 / +0.5 | +1.7 / +1.7 | +1.0 / +1.0 |
| Other (Portugal) | +0.7 | -0.5 | 0 | | | |
| **Total** (record: the country rows) | **+29.4** | **+37.0** | **+39.2** | **+14.3 / +14.4** | **+20.1 / +18.4** | **+10.4 / +9.8** |

- In R4, cn-mines sits inside the rows above. On seed 1 it gives +2.5 / +4.8 / +0.8 pp, and Qinghai's brine gives 0.
- Greenbushes' +15.3 in 2022 is about 4 of ramp on its 740 kt nameplate and 11 from CGP2 and the tailings plant (C/D). The
  whole row goes under brownfield.

**R4's fork (t52, seed 1): the slack it starts from.**
- Hard rock: 297.6 kt Li/yr nameplate, 223.8 output, utilisation 0.75. Zimbabwe runs at 0.50 under the 2027 ban; the rest
  at 0.79.
- Idle: Sigma alone, 3.4 kt in its court outage (1 % of hard rock).
- Brine: 167.8 kt at nameplate; Atacama is quota-bound (`salarLimit`).
- Mine projects in build, kt Li/yr: greenbushes 30, pilbara 30, cn-mines 22, mali 14, thacker 7, drc 42 (Manono: 22
  permit + 160 build weeks), argentina 15, qinghai 5.

**Table U: idle and curtailed mine capacity at end-2026, record vs the bible** (Table H, updated)

| Mine | Status at t0 (1 Jan 2027) | In the model | Source | Grade |
|---|---|---|---|---|
| Ngungaju (PLS) | restarted Jul 2026 | running (pilbara) | Table H | A |
| Bald Hill (MinRes) | restarted Jul 2026, ramping | running (greenbushes) | Table H; MinRes Q1 FY27 | B |
| Wodgina (MinRes / Albemarle) | all three trains running from Q1 FY27 (Jul-Sep 2026); a record 102 k dmt in the quarter; 140 k dmt full rate targeted for Q2 FY27 | running (pilbara, 226.5 t/wk) | MinRes, Q1 FY27 quarterly activity report, https://www.mineralresources.com.au/news/company-updates/q1-fy27-quarterly-activity-report/ (S) | B |
| Finniss (Core) | restarted; first concentrate 8 Sep 2026 | missing: running, but the t0 table has no NT node | Table H | B |
| Mt Cattlin (Rio Tinto) | care and maintenance since 2025; no restart announced; a restart needs the Stage 4A pre-strip | missing (end of life, bible R14 note) | Table H; mining.com, "Arcadium Lithium suspends Mt. Cattlin in Australia", https://www.mining.com/arcadium-lithium-suspends-mt-cattlin-in-australia/ (S) | A status, C size (~3.2 kt Li/yr) |
| Kathleen Valley (Liontown) | 100 % underground, ramping to 2.8 Mtpa ore by end FY27; FY27 guidance 390-440 k dmt SC5.1; no capacity idled | running (greenbushes, 97.6 t/wk); its expansion is in build | Kalkine, "Liontown Resources reaffirms FY26 guidance, targets 100% underground production by 1QFY27", https://kalkine.com.au/news/mining/liontown-resources-asxltr-reaffirms-fy26-guidance-targets-100-underground-production-by-1qfy27 (S) | B |
| North American Lithium (Sayona / Elevra) | running | missing: running, but there is no Canada node | `lithium-2026-mining.md` §2 | B |
| Sigma | court-ordered halt since 30 Sep 2026 | idle, in an open-ended outage | Table H | A/B |
| Jianxiawo (CATL) and the other Yichun mines | Jianxiawo idle, its EIA pending. The 2025 reserve verification of eight mines stopped no other mine | an idle template in an outage to week 13; it restarts on the band before the fork | Table H; Project Blue, https://projectblue.com/blue/news-analysis/1283/catl-halts-lithium-mineral-production-at-jianxiawo-lepidolite-mine (S) | B |
| Zimbabwe | concentrate export ban from 1 Jan 2027 | bikita and arcadia run at 0.50 | Table H | B |

**Reading.**
- **What R4's world lacks or holds back.** The record's growth had three parts that the end-2026 world lacks or holds back:
  - The 2020 trough's slack: utilisation +22.9 pp in 2021 and restarts +8.5 / +8.4 pp in 2022-23, from 38 % of hard-rock
    nameplate idle and the running mines at 55-83 %.
  - Chile's brine expansion, decided before the boom: +8.2 / +9.1 / +2.3 pp. Atacama is CORFO quota-bound to 2031.
  - Zimbabwe's 2023 builds: +9.5 pp. Zimbabwe bans concentrate exports from 2027.
- **The record without those parts** grows about +21 / +19 / +19 %/yr, against R4's +14 / +19 / +10.
- **R4's starting slack.** R4's world starts at 0.75-0.79 utilisation with 1 % of hard rock idle. Its incumbents ramp to
  nameplate: +12.8 pp, then +5.3. Australia did the same in 2021, from 67-70 % of its running nameplate.
- **Missing idle mines.** No end-2026 C&M mine is missing from the bible except Mt Cattlin. It is about 0.8 pp of the
  fork's 392 kt, and bringing it back is a capital project, not a restart.
- **Year 3.** R4's year 3 is about 9 pp short of the reduced record. The short sources:
  - China: +8.9 pp in 2023, against +0.8 in R4.
  - The record's short-lead greenfields (Namibia, Sigma): +3.6 pp.
- **What R4's growth comes from.** In R4, every source in years 1-3 except utilisation was already in build at the fork.
  The surge arm's own decisions add 0 / 0 / 1.2 pp. The leads behind that were measured in §11-§13.
- **No faster Chinese lepidolite lead was found.** Yongxing's 3 Mtpa beneficiation project was approved by its board in
  Jul 2022 and was still at feasibility in Oct 2022. Its mining licence was enlarged only in Jan 2024. Sources (SZSE
  filings, S; B):
  - https://disc.static.szse.cn/disc/disk03/finalpage/2022-07-26/6816b026-6f93-43d8-82f7-b2341f5126d0.PDF
  - https://disc.static.szse.cn/disc/disk03/finalpage/2024-01-08/6c936c17-71dd-4792-9824-05bdc3480262.PDF
- **The repo's Chinese lepidolite series is carbonate output, not mined content.** The series is 29 -> 85 -> 114.5-117.6
  kt LCE (balance note §4). Against it:
  - USGS puts all Chinese mineral lithium at 30.9 kt LCE in 2020.
  - Benchmark, via USGS, puts lepidolite at 32 % of 22.6 kt Li in 2022: 7.2 kt Li, about 38 kt LCE.
  - Fastmarkets' 2023 lepidolite, brine and spodumene (263 kt LCE, 49 kt Li) exceed the USGS China total (35.7 kt Li).

  For mine growth, use the USGS rows.

Sources (USGS PDFs fetched and read; company PDFs fetched unless marked S):
- [MCS22-25] USGS Mineral Commodity Summaries, lithium, 2022-2025:
  https://pubs.usgs.gov/periodicals/mcs2022/mcs2022-lithium.pdf (the same pattern for mcs2023, mcs2024 and mcs2025).
- [MYB20-22] USGS Minerals Yearbook, lithium, 2020-2022: https://pubs.usgs.gov/myb/vol1/2020/myb1-2020-lithium.pdf (the same
  pattern for /2021/ and /2022/).
- [MYBAU21], [MYBAU22], [MYBAU23] USGS Minerals Yearbook, Australia:
  - https://pubs.usgs.gov/myb/vol3/2020-21/myb3-2020-21-australia.pdf
  - https://pubs.usgs.gov/myb/vol3/2022/myb3-2022-australia.pdf
  - https://pubs.usgs.gov/myb/vol3/2023/myb3-2023-australia.pdf
- [MIN23] Mineral Resources, FY23 results: https://announcements.asx.com.au/asxpdf/20230828/pdf/05t5jp3v7k72ql.pdf
- [IGO24a], [IGO24b] IGO:
  - https://announcements.asx.com.au/asxpdf/20240829/pdf/0676qd3qbt8cbv.pdf
  - https://announcements.asx.com.au/asxpdf/20240222/pdf/060ngxrdg1hp4m.pdf
- SQM, 2023 sales of "over 170 kt" LCE (6-K, S):
  https://www.sec.gov/Archives/edgar/data/909037/000090903724000010/a6-k_4q2023earningsrelease.htm
- Cauchari-Olaroz, 2023 production (S):
  https://ca.marketscreener.com/quote/stock/LITHIUM-AMERICAS-ARGENTIN-160016888/news/Lithium-Argentina-Announces-2023-Production-Results-for-Cauchar-Olaroz-45717577/

Not found:
- mine-level 2023 output of Finniss, Mt Holland, Sigma and NAL;
- Bald Hill's 2022 output;
- Ngungaju's output separate from the Pilgan plant's (both estimated);
- China's 2021 and 2023 split by resource on the USGS basis;
- world mine capacity, 2020-23.

**Measured, not taken.** No sourced change was made. What falls short is the 2020
trough's slack and two sourced world differences: Atacama's quota and Zimbabwe's ban. It is not a decision rule or a
missing idle mine.
