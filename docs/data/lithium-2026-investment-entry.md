# Lithium 2026: what an investor sees when deciding to build (research note)

Research date: 2026-11-17. Scope: the numbers the model needs for investment on the long-run anchor. Five questions: ex-China cell pipeline, 2026 subsidies, investor behaviour, the price-cycle shape, and the marginal project cost of entrant mines. **No engine or bible change here.**

**Result in one paragraph.** Europe announced more than 2 TWh/yr of cell capacity for 2030, against 0.8-1.3 TWh of demand. More than 700 GWh of it is already delayed or cancelled, and Fraunhofer ISI models 54-75 % realisation. The US has a 392 GWh operating base (Rhodium, one source against others that count much lower) and a 443 GWh pipeline that is shrinking at the edges. A cell plant in the EU or US takes 2.2-3.4 years from FID to output (already sourced). Its capex is $65-130/kWh-yr, 2-4 times China's. US 45X pays $35/kWh sold, about $350 000 per t of Li content, falling to zero after 2032. The credit is worth more per GWh than the Li inside the cell. No published hurdle rates for cell plants or converters were found; the only hard anchor is the 8 % discount rate in project NPVs. The price cycle has a peak-to-peak period of about 4-5 years and a peak-to-trough of 8-9x (carbonate and spodumene). The rebound from trough to peak took 10-21 months. The entrant-mine price sits at SC6 about $1 350/dmt and carbonate about 16-18 k$/t LCE (hard-rock chain) to 24 k$/t LCE (clay).

## 0. Conventions

- **Grades** as in the other notes: A = primary (statute, regulator, filing, peer-reviewed), B = reputable secondary (trade press, consultant, newspaper quoting a primary), C = derived by me from A/B inputs (arithmetic shown), D = promoter claim, recall or weak source.
- **"fetched"** = page opened and the passage read. **"excerpt"** = rests on a search-result excerpt; page not opened. Anything not opened is marked **unverified**.
- 100 t Li per GWh of cells (`lithium-2026-conversion-cells.md` §3). 1 t LCE = 0.1878 t Li. So $ per kWh x 10 000 = $ per t Li, and $ per t LCE x 5.32 = $ per t Li. FX: EUR 1 = USD 1.15, USD 1 = JPY 150 (assumed, only for rough conversion).
- Already sourced elsewhere and not repeated: lead times by plant (`lithium-2026-plant-leadtime-finance.md`), cell capex per kWh and Li per GWh (`lithium-2026-conversion-cells.md` §3 and §6c), mine capex per t Li (`lithium-2026-mining.md` §4), the price deck and incentive logic (`lithium-2026-lender-price-deck.md`), the cost curve and bust and restart timing (`lithium-balance-2015-2026.md` §3.2, §5).

## 1. Cell capacity pipeline outside China

### 1a. Announced against realised

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| EU announced cell capacity for 2030 | > 2 000 GWh/yr, against demand 800-1 300 GWh (Europe = 25 % of world demand, 10 % of capacity) | study data 12/2024, published 28 Apr 2025 | Fraunhofer ISI, https://www.isi.fraunhofer.de/en/blog/themen/batterie-update/batterie-zell-produktion-europa-hochlauf-risiko-bewertung-gescheiterte-projekte.html | A/B (fetched) |
| EU delayed or cancelled | > 700 GWh: Germany ~240, Sweden 110 (excl. Skelleftea), Italy 85, Eastern Europe 80, Slovakia 60 (3-year delay), Finland 40 (uncertain), RO/NO/UK up to 30 | Apr 2025 | same (fetched) | A/B |
| Modelled share of announced that gets built | **54-75 %**; 1.2-1.7 TWh capacity and 0.8-1.1 TWh output by 2030; 66 % of projects still in planning | Feb 2025 model | same (fetched) | B (model) |
| Gap announced vs operational, EU | ~600 GWh | May 2026 | New AutoMotive via Reuters, as quoted in a TNW digest (https://thenextweb.com/news/europes-cumulative-ev-investment-passes-e200bn) | B (excerpt) |
| Capacity at medium or high risk of delay, downsizing or cancellation | 53 % | Aug 2025 | S&P Global Mobility, https://www.spglobal.com/automotive-insights/en/blogs/2025/08/why-europe-is-losing-the-gigafactory-race-to-china | B (excerpt) |
| Northvolt | bankrupt Mar 2025; Heide 60 GWh not expected as planned; ~100 GWh of 2030 plan removed (one estimate) | 2025 | Fraunhofer (fetched); estimate from search digest | B |
| ACC | Termoli (40 GWh) and Kaiserslautern (32 GWh) "definitively shelved" 7-9 Feb 2026; French plant runs (blocks of 13 and 15 GWh) | Feb 2026 | https://www.euronews.com/2026/02/07/stellantis-backed-acc-shelves-plans-to-open-battery-gigafactories-in-italy-and-germany ; GWh of the German and Italian sites from Fraunhofer | B (excerpt) |
| Others | CATL Erfurt 60 GWh expansion on hold; Italovolt 45 GWh failed; SVOLT cancelled its European plants | 2025 | Fraunhofer (fetched); https://www.motor1.com/news/740159/chinas-svolt-cancels-european-factory-plans/ | B |
| US operating cell capacity | **392 GWh** across 172 battery projects (cell + module); pipeline not yet operating or under construction **443 GWh** | Q3 2026 | Rhodium Clean Investment Monitor, https://rhg.com/research/clean-investment-monitor-us-clean-energy-supply-chains-2026/ | B (fetched) |
| US operating cell capacity, other counts | ~20 GWh (one report); 202 GWh Q1 2025 and 240-280 GWh nameplate end-2025 (existing note) | 2025-26 | `lithium-2026-conversion-cells.md` §2 | B/D (definitions differ: EV vs ESS, module vs cell) |
| US cancellations 2025 | ESS cells: Freyr 10.2, KORE 9.6, iM3NY 0.8 = 20.6 GWh cancelled for 2028; 5 delays (ABF 7.2, Gotion 4, Microvast 4, Kontrolmatik 3, ONE 1) | Jul 2025 | CEA via https://www.pv-magazine.com/2025/07/24/cea-records-21-gwh-of-us-battery-storage-factory-cancellations-in-2025/ | B (excerpt) |
| US pauses 2026 | GM-Samsung SDI New Carlisle, Indiana: 27 GWh (30 in another report), $3.5 bn, construction paused May 2026; LG ES Arizona 17 GWh ESS plant paused | May 2026 | https://www.carscoops.com/2026/05/gm-samsung-indiana-battery-plant-paused/ ; energy-storage.news (403, excerpt only) | B (excerpt) |
| US investment | battery manufacturing investment Q3 2026: -43 % y/y, -32 % q/q, lowest since Q4 2022; Rhodium gives no battery cancellation total | Q3 2026 | Rhodium (fetched) | B |
| KR/JP plants abroad | **no aggregate announced-vs-realised figure found.** Only single cases (BlueOval SK, StarPlus, GM-Samsung above) | | | gap |

**Reading.** Realised share is 54-75 % of announced for the EU by model; by 2026 outturn the gap to operation (~600 GWh) is about 30 % of the 2 TWh announced. A 2021-26 count of "built / delayed / cancelled" in GWh was not found for the US or for KR/JP.

### 1b. FID to output, capex per GWh, Li per GWh

| Item | Value | Source | Grade |
|---|---|---|---|
| Lead time EU, FID/groundbreaking to first output | 113-178 weeks (Northvolt Ett 113, Erfurt 165, PowerCo Salzgitter 178 = 41 months); China 7-12 months | `lithium-2026-plant-leadtime-finance.md` §1; `lithium-2026-conversion-cells.md` §3 | B/A |
| Ramp to full output, EU | +15 months after 18 months of build (industry excerpt); Panasonic Nevada took 4 years from line start to profit (Voltaiq, excerpt) | `lithium-2026-conversion-cells.md`; https://www.voltaiq.com/blog/how-to-make-money-manufacturing-batteries-and-why-its-so-hard-part-2 | B/C |
| Lead time US | **not found separately**; GM-Samsung Indiana planned production 2027 from a 2023 announcement | search excerpt | D |
| Capex, world average of 40 projects | $80/kWh-yr; West "well over 2x" China; China $31-32 | Thunder Said Energy 2025 (existing note) | A |
| Capex, US data point | GM-Samsung Indiana $3.5 bn / 27 GWh = **$130/kWh-yr** | excerpt | C |
| Capex per t Li/yr (100 t Li/GWh) | China ~$310 k; average ~$800 k; West $700 k-1.3 M | existing note, plus line above | C |
| Li content | 0.10 kg Li/kWh = 100 t Li per GWh (LFP and NMC alike at bible precision) | `lithium-2026-conversion-cells.md` §3 | B |

## 2. Subsidies and policy in a 2026 appraisal

| Instrument | Terms as of 2026 | $ per t Li content | Source | Grade |
|---|---|---|---|---|
| US 45X cells | **$35/kWh** of cell capacity sold (100:1 capacity-to-power cap); modules $10/kWh (or $45 with no cells) | **$350 000 per t Li, per year of sales** | 26 U.S.C. 45X(b)(1)(K)-(L), https://www.law.cornell.edu/uscode/text/26/45X | A (fetched) |
| 45X phase-down | components sold after 31 Dec 2029: 2030 75 %, 2031 50 %, 2032 25 %, after 2032 0 % | 2030 $262 k, 2031 $175 k, 2032 $88 k | same (fetched) | A |
| 45X value to a plant | a plant selling at full rate from 2029 collects 1 + 0.75 + 0.5 + 0.25 = 2.5 full years = **$87.5 M/GWh** (C), about 70-135 % of West capex ($65-130 M/GWh) | derived | C |
| FEOC / material assistance | no credit for a "specified foreign entity"; no credit for components with material assistance from a "prohibited foreign entity" for tax years from 4 Jul 2025. Notice 2026-15 (12 Feb 2026) is interim guidance on the material-assistance cost ratio; **non-PFE share required for battery components 60 % in 2026, +5 pp a year to 85 % in 2030** (digest figure, statute text not read) | binary: failing the test removes the whole credit | Notice 2026-15 via https://www.pillsburylaw.com/en/news-and-insights/irs-notice-2026-15-material-assistance.html ; threshold from a search digest | A (statute for the rule), B/unverified (thresholds) |
| US 30D consumer credit | ended for vehicles acquired after 30 Sep 2025 (demand side) | | existing note, OBBBA | B |
| DOE ATVM loans | Treasury rate, 0 % spread (Thacker Pass); BlueOval SK loan ~$9.6 bn (KRW 13.8 tn as printed in one Korean outlet) | cost of debt, not a grant | `lithium-2026-plant-leadtime-finance.md`; https://www.electrive.com/2024/12/17/blueoval-sk-secures-us-loan-to-construct-battery-plants/ | A/B |
| EU Innovation Fund IF24 Battery | grants EUR 852 M to six EU cell projects, ~56 GWh, all online before 2030; fell to EUR 643 M for five after Cellforce withdrew. EUR 15.2 M/GWh at the first award | EUR 152 k per t Li = **~$175 k** (one-off, not per year); the five-project GWh is not given | https://www.electrive.com/2025/07/07/eu-awards-funding-to-six-battery-production-projects ; https://www.electrive.com/2025/11/13/contracts-confirmed-eu-funds-five-battery-projects-with-640-million-euros | B (excerpt) |
| EU Battery Booster (Dec 2025; green light Jun 2026) | EUR 1.8 bn: EUR 1.5 bn interest-free loans for cell makers from the Innovation Fund (ETS revenue), max EUR 500 M per project, only a first industrial plant of >= 10 GWh, applications closed 30 Sep 2026; EUR 300 M for raw materials. Disbursement status reported conflicting | EUR 500 M / 10 GWh = EUR 50 M/GWh is a **cap**, not a rate. Interest-free value over a 10-year loan at 5 % about 20-25 % of principal (C) | https://electrive.com/2026/06/10/green-light-for-the-eus-battery-booster | B (excerpt) |
| EU IPCEI batteries | **not fetched.** From memory, EUR 2.9 bn state aid for the first IPCEI (2019) and EUR 2.9 bn for EuBatIn (2021) | | | D, unverified |
| Japan METI (domestic plants, 2023-24) | grants ~33-36 % of capex: Toyota 25 GWh, JPY 117.8 bn of 330 bn; Panasonic/Mazda 6.5 GWh, JPY 28.3 bn of 83.3 bn; Panasonic/Subaru 16 GWh, JPY 156.4 bn of 463 bn; 12 projects, JP capacity 80 to ~120 GWh. JPY 4.4-4.7 bn per GWh on the first two = **~$30 M/GWh = $300 k per t Li** (one-off); the Subaru figure (JPY 9.8 bn/GWh) probably includes more than cells | https://api.kallanish.com/en/news/power-materials/market-reports/article-details/japan-announces-billions-in-new-batteries-subsidies-0924 ; https://argusmedia.com/zh/news-and-insights/latest-market-news/2605605-japan-approves-2.4bn-for-ev-battery-projects | B (excerpt, dates unclear, figures differ between sources) |
| Japan support for overseas plants | **not found** | | | gap |
| Korea | KRW 38 tn ($29 bn) five-year finance package for battery makers (date unclear, 2023); KEXIM $0.8 bn loan + $0.7 bn guarantee for SK On-Hyundai US JV; KDB/KEXIM policy loans to overseas plants | financing, not grants; no per-GWh figure | https://www.mining.com/web/south-korea-offers-29-billion-in-aid-to-battery-makers-amid-metals-war/ ; proximoinfra.com | B/D (excerpt) |

**Reading.** In the US only 45X is a true per-GWh subsidy, and it is large against the Li content: $350 k per t Li against a Li price of ~$90-100 k per t Li (carbonate $17-19 k per t LCE x 5.32). It is binary on FEOC status, falls from 2030 and is zero after 2032, so a plant that starts late gets few full years. The EU instruments are one-off and per project, worth about $175 k per t Li (grant) or a loan subsidy of a few tens of $k.

## 3. Investor behaviour

### 3a. Hurdle rates and payback

| Item | Value | Source | Grade |
|---|---|---|---|
| Mine NPV discount rate | **8 %** (Thacker Pass reserve update: IRR 12.8 %, NPV8 $3.4 bn at the -25 % price case of $18 000/t) | `lithium-2026-lender-price-deck.md` (Lithium Americas, Jan 2025) | A |
| Lender price decks vs spot | decks anchored: SC6 1 392 (2021), 1 500 (2024), 1 400 (2025) while spot went 1 822, 960, ~1 000 | `lithium-2026-lender-price-deck.md` | B |
| Cell plant IRR | no sourced hurdle. Promoter claim: Magnis Townsville $3 bn at ~21 % IRR (excerpt, D); Panasonic Nevada 4 years from line start to profitable | https://reneweconomy.com.au/magnis-puts-cost-of-townsville-battery-gigafactory-at-3-billion-85691/ ; Voltaiq | D/C |
| Converter / refiner hurdle | **not found** (Albemarle language is "high-return projects", no figure; excerpt) | search excerpt | gap |
| Debt terms | Northvolt Ett debt $5 bn; EIB $1.04 bn; DOE loans at Treasury rate and ~67 % of capex (Thacker) | `lithium-2026-plant-leadtime-finance.md` | A/B |
| Capex cuts | IEA: lithium investment fell ~40 % in 2025; Albemarle cut 2026 capex guidance (one transcript says $300-350 M from ~$500 M; another source says $550-600 M, unresolved) | IEA via `lithium-2026-mining.md` row 43b; https://www.roic.ai/quote/ALB/transcripts/2026-year/3-quarter | B/D |

Working value for an engine appraisal at the long-run deck: use the 8 % project discount rate (A) as the lower bound and the IRR of the Thacker Pass downside case, 12.8 % (A), as a case a lender accepts; any higher "hurdle" is an assumption.

### 3b. Supply-line underweighting and committed counts

| Item | Value | Source | Grade |
|---|---|---|---|
| Theory | Sterman (1989) "Misperceptions of feedback in dynamic decision making", Management Science 35(3): people ignore the supply line. Arango and Moxnes (2012), JEBO 84(1): 321-334, "Commodity cycles, a function of market complexity? Extending the cobweb experiment": the basic cobweb design gives **no** cycle; added complexity and delay degrade rationality and give cyclicality | https://econpapers.repec.org/RePEc:eee:jeborg:v:84:y:2012:i:1:p:321-334 (abstract only); Sterman citation from memory | B / D (Sterman unverified) |
| 2016-18 wave, mine output | USGS mine output 38 (2016), 69 (2017), 95 (2018) kt Li; consumption 36.7, 41.5, 49.1 kt Li; stock build +27.5 (2017) and +45.9 kt Li (2018) | `lithium-balance-2015-2026.md` §4 (USGS) | A |
| 2016-18 wave, commitments | six Australian mines started since 2017 (July 2019); Orocobre, Pilbara, Altura, Alita, AMG ramped 2015-18; new projects 20-25 kt/yr each against ~200 kt LCE demand (2016). Benchmark in Jan 2018 "downplayed investor fears of oversupply". Prices halved from 4Q 2017; majors pulled back; CRU: postponements in 2019 | https://www.miningweekly.com/article/benchmark-downplays-investor-fears-of-looming-lithium-oversupply-subsequent-price-crash-2018-01-25 ; https://www.supplychainbrain.com/technology/all-technology/article/15868359/the-lithium-mine-buildup-is-outpacing-the-electric-car-boom ; https://fastmarkets.com/?p=27106 ; https://crugroup.com/knowledge-and-insights/insights/2019/lithium-miners-blink-first-in-face-of-falling-prices | B (excerpts) |
| 2021-23 wave | mine output 107 (2021), 146 (2022), 204 (2023), 222 (2024), 290 kt Li (2025); mine minus consumption +34 (2023), +27 (2025); Fastmarkets balance +175 kt LCE (2023), +154 (2024) | `lithium-balance-2015-2026.md` §4 | A/B |
| Count of projects reaching FID per year, against price | **not found** (no public FID database; company announcements not tallied). Existing evidence is decisions to cut, 14-25 months after the 2022 peak (`lithium-balance-2015-2026.md` §5) | | gap |
| Capex follow price, with lag | investment fell ~40 % in 2025, a year after prices bottomed in Sep 2024 (Chile FOB); then reversed on the 2026 rebound | IEA via existing mining note | B |

**Reading.** Two waves of output rises (2017-18: +57 kt Li in two years; 2021-24: +115 kt Li) came on after the price peak, with the surplus visible in USGS data only 1-2 years later. That is consistent with an investor who prices off the current price and sees too little of the capacity already coming. The count per year is a gap.

## 4. P5 cycle shape from the 2015-2026 price history

Series: `lithium-balance-2015-2026-prices.csv` (monthly from 2020-01; Chile carbonate FOB, Australia spodumene FOB, GFEX carbonate mean from Jul 2023) and `lithium-balance-2015-2026.md` §4-5 (USGS annual, China spot notes). All grade A/B, C for ratios.

| Cycle leg | Start (price) | End (price) | Months | Ratio |
|---|---|---|---|---|
| Carbonate 2018 peak to 2020 trough (USGS CIF China) | Jan 2018, $21 000 | Nov 2020, $6 200 | 34 | 0.30 (3.4x fall) |
| Spodumene 2018-20 (SC6 / AU FOB) | H1 2018, SC6 ~$1 000 (Argus) | AU FOB $340 in Jun 2020 (different series, rough) | ~24 | ~0.34 |
| Carbonate trough to 2022 peak (China spot) | mid-2020, CNY ~40 000 | 17 Nov 2022, CNY 604 000 | ~29 | **15x** |
| Carbonate, Chile FOB, peak to trough | May 2022, $57 838 | Sep 2024, $6 487 | 28 | 8.9x fall |
| Carbonate, China spot, peak to trough | Nov 2022, CNY 604 000 | Jun 2025, CNY 58 900 (daily low 20 Jun) | 31 | ~10x fall |
| Carbonate, GFEX monthly mean | Jul 2023, CNY 223 007 | Jun 2025, CNY 60 566 | 23 | 3.7x fall |
| Spodumene, AU FOB, peak to trough | May 2023, $4 950 | Jul 2025, $572 | 26 | 8.7x fall |
| Spodumene trough to 2026 peak | Jul 2025, $572 | May 2026, $2 135 | 10 | 3.7x rise |
| Carbonate, Chile FOB, trough to 2026 peak | Sep 2024, $6 487 | Jun 2026, $19 211 | 21 | 3.0x rise |
| Carbonate, GFEX, trough to 2026 peak | Jun 2025, CNY 60 566 | May 2026, CNY 188 796 | 11 | 3.1x rise |
| Carbonate, 2026 fall from peak | May 2026, GFEX 188 796 | Nov 2026, GFEX 89 586 (Oct 99 627) | 6 | 0.47 |

**Cycle statistics (C).**
- Peak-to-peak period: Jan 2018 to Nov 2022 = **58 months**; Nov 2022 to May 2026 (GFEX/spodumene peak) = **42 months**; mean about 4.2 years. The 2026 peak is 31 % of the 2022 peak in CNY (188.8 k vs 604 k).
- Peak-to-trough: **8.7-10x** (carbonate Chile FOB, China spot; spodumene), 23-31 months. The 2018-20 bust was milder, 3.4x over 34 months.
- Trough-to-peak: **10-21 months** in the 2024-26 rebound (3.0-3.7x); 29 months and 15x in 2020-22.
- A rise from trough takes about half as long as the fall from peak (2022-25: 28-31 months down; 2024-26: 10-21 months up).
- Annualised volatility of the weekly GFEX series: 48 % (existing note §3.1).
- 2016 spike: Chinese spot "briefly above $20 000" (USGS MCS 2017), then a plateau at $15 000-24 000 through 2017; the 2015-17 monthly data are not in the CSV (annual only).
- Series disagree on peak month: Chile FOB peaked May 2022, China spot Nov 2022, Chinese converters' spodumene May 2023. The lag is 6 months for each link in the chain.

## 5. Entrant mine marginal project cost (2026 dollars)

| Technology | Capex per t Li/yr | Price needed (C unless stated) | Source | Grade |
|---|---|---|---|---|
| Hard rock, brownfield expansion (Mt Holland, NAL) | $58 000-62 500 | SC6 ~$1 000-1 350/dmt | `lithium-2026-mining.md` §4 | C |
| Hard rock, greenfield (James Bay, CRU) | $55 900 ($10 500 per t LCE/yr) | SC6 $1 200-1 500 "to justify reopening/new" (trade press) | `lithium-2026-mining.md`; `lithium-2026-lender-price-deck.md` | B |
| Hard-rock chain to carbonate | | **$16-18 k per t LCE** (SC6 1 350 x 7.5 + conversion and margin 6-8 k) | `lithium-2026-lender-price-deck.md` | C |
| Brine, conventional (Mariana, Cauchari-Olaroz) | $74 000-98 600 | C1 $5 000-6 740 per t LCE; fully loaded higher | `lithium-2026-mining.md`; `lithium-balance-2015-2026.md` §3.2 | A/B |
| DLE brine (Centenario, Rincon, Kachi) | $132 000-247 000; Kachi $1.157 bn / 25 kt LCE = $46 000 per t LCE = $247 k per t Li; Smackover SWA $64 000 per t LCE (commentary); EnergyX self-reported $12-21 k per t LCE (D) | Opex $3 000-7 000 per t LCE (commentary) | `lithium-2026-mining.md`; search excerpts | B/D |
| Clay (Thacker Pass Ph 1) | $390 000 | deck **$24 000 per t LCE**; Rhyolite Ridge $19 351 | `lithium-2026-lender-price-deck.md` | A |
| Incentive price, independent consensus (Benchmark, WoodMac, CRU) | | **not found** (paywalled). Secondary commentary clusters at $15 000-25 000 per t LCE (Skillings blog, quoting Albemarle and Ganfeng; weak) | https://skillings.net/lithium-price-forecast-2026-drivers-risks-base-bull-bear-case-4 | D |
| RFF modelled US break-even | ~$16 000 per t for most US projects (one report) | https://www.rff.org/publications/reports/can-emerging-industrial-technologies-compete-scoping-the-market-viability-of-direct-lithium-extraction-in-the-united-states/ | B (excerpt) |

**How the point rises with volume.**
- Blended capex for all new supply to 2040: Benchmark ~$64 bn for "over 3 Mt LCE" of additional operating supply, which is **~$21 000 per t LCE/yr ($112 k per t Li)** on average (C, from a fetched headline; the process split is paywalled). Benchmark also expects DLE, sedimentary and mica to double to 40 % of supply by 2040, so the average capex per tonne rises as the cheaper conventional projects are used up. (https://source.benchmarkminerals.com/article/more-than-60-billion-in-capex-required-to-meet-2040-lithium-demand-benchmark-analysis-finds, fetched, 4 Sep 2026, B.)
- The step structure in the capex table is the curve: the first ~100 k t Li/yr of new supply sits in hard-rock expansions ($55-60 k per t Li) and brine ($75-100 k); the next step is DLE ($130-250 k), then clay ($390 k). Operating costs follow the same order. The incentive price of the marginal tonne goes from ~$16-18 k per t LCE (hard-rock chain) to ~$24 k (clay) across these steps; 2026 spot of ~$17-19 k Chile FOB sat at the first step.
- 2025 cost curve (Benchmark via mining.com, Jan 2025): 30 % of hard rock and 40 % of chemical producers underwater; S&P: ~23 % of SC6 output above the 2025 average price of $787/t (existing notes).
- Lead times for the marginal tonne: 109-160 weeks hard rock, 245-260 brine and clay (`lithium-2026-plant-leadtime-finance.md`).

## 6. Open gaps

1. Counts and GWh of cell projects built, delayed and cancelled 2021-26 for the **US** and for **KR/JP plants abroad**; and an operating-capacity figure for the EU in GWh (only the gap, ~600 GWh).
2. FID-to-output for US cell plants.
3. Published hurdle rates and paybacks for cell plants and converters; a Benchmark/WoodMac/CRU incentive price (paywalled); the process split of Benchmark's $64 bn.
4. Lithium projects reaching FID per year 2016-26 and capacity under construction at each peak (no database found).
5. EU IPCEI amounts, per-GWh EU grant for the five remaining IF24 projects, Battery Booster disbursement status, Japanese and Korean support for overseas plants, and the 45X material-assistance thresholds in the statute (digest only).
6. Sterman (1989) not fetched. Monthly price data for 2015-19 (CSV starts 2020-01); the 2018-20 trough rests on USGS annual notes.
7. Rhodium's 392 GWh operating US cells conflicts with other counts (20-280 GWh). The definition (EV vs ESS, cell vs module) was not resolved.

## 7. R4 cycle rows: the 2022 peak's level and timing

Research date: 2026-11-23. P5's peak / trough (§4) cannot be judged on episode R4 in the end-2026 world. These are the two measures of the same cycle that the window holds: how high refined lithium went on China's market, and how many months after the surge began. R4 forks the run at the start of Jan 2021, so month 0 is Jan 2021.

| Series | Peak print | Date | Source | Grade |
|---|---|---|---|---|
| China battery-grade carbonate, Platts | CNY 590 000/t, the highest since Platts began assessing in Sep 2018; 152 000 on 17 Apr 2023 | 11 Nov 2022 | https://www.spglobal.com/energy/en/news-research/latest-news/metals/112222-chinas-lithium-chemicals-prices-lack-momentum-for-further-increase ; https://www.spglobal.com/market-intelligence/en/news-insights/articles/2023/4/chinese-lithium-prices-slump-74-from-all-time-high-in-q4-2022-75201041 | B (excerpt; both pages 403) |
| China battery-grade carbonate spot, exw domestic, Fastmarkets | CNY 590 000-605 000/t, the highest since Fastmarkets began assessing in Oct 2017; 590 000-600 000 a week before | 17 Nov 2022 | https://fastmarkets.com/insights/buyer-caution-weakens-chinas-battery-grade-lithium-carbonate-price ; https://fastmarkets.com/insights/buyer-caution-depresses-chinese-lithium-prices | B (excerpt; pages 410 Gone) |
| China battery-grade carbonate, Mysteel | about CNY 590 000/t for nearly two weeks, then 586 500 (19-25 Nov); 517 500 in early Oct | Nov 2022 | https://www.mysteel.net/news/5034145-have-lithium-prices-hit-the-peak (1 Dec 2022) | B (fetched) |
| China battery-grade carbonate spot, Wuxi Stainless Steel Electronic Exchange | CNY 605 000/t (Caixin) | 11 Nov 2022 | https://www.caixinglobal.com/2022-11-12/lithium-price-climbs-to-record-on-tight-supply-101963906.html | B (fetched) |
| China carbonate, 100ppi | CNY 604 000/t | 17 Nov 2022 | `lithium-balance-2015-2026.md` §4 [18] | B |
| China battery-grade carbonate, SMM | CNY 556 000-575 000/t on 8 Nov; no SMM peak print found | Nov 2022 | https://news.metal.com/newscontent/101996263/Lithium-Salt-Prices-Extend-Gains-Cobalt-Prices-Remain-Stable | B (excerpt) |
| Carbonate CIF China, USGS | $67 000/t (Nov 2022), $76 000 (Jan 2023) | | `lithium-balance-2015-2026.md` §4 (MCS 2023, 2024) | A |
| Hydroxide, USGS | $78 000/t FOB (Nov 2022), $81 500 CIF (Jan 2023) | | same | A |
| Carbonate FOB Chile, Comtrade unit value | $57 838/t, the series' peak | May 2022 | `lithium-balance-2015-2026-prices.csv` | A |

**Peak level, $ per t Li (C).** The Chinese prints are CNY per t LCE incl. 13 % VAT. They convert as the bible converts its start price (`startPrice.q3.CN.REFINED`): / 1.13 / 6.741 (USD/CNY, `startPrice.fx`) / 0.1878. That gives 586 500 → 409 900, 590 000 → 412 400, 604 000 → 422 200, 605 000 → 422 900. The USD series carry no VAT and are taken nominal: carbonate CIF 76 000 / 0.1878 = 404 700; hydroxide CIF 81 500 / 0.1654 (Li in LiOH·H2O) = 492 700. They are not inflated to 2026; doing so would lift them by the 2022-26 US CPI rise, which is not sourced here. Chile's FOB unit value (57 838 / 0.1878 = 308 000) is a lagged contract price, below spot, and is left out of the band.

- **Band P5a: 0.40-0.50 M$ per t Li.** This is REFINED-CN's top weekly price on R4's surge arm. REFINED is one good per t Li, carbonate and hydroxide. The band therefore runs from the lowest refined spot peak (carbonate CIF, 0.405) to the highest (hydroxide CIF, 0.493), rounded outward. **Tolerance:** the band is the spread between the series, carbonate against hydroxide and domestic against seaborne, about ±10 % around its midpoint. Assessors of the same series differ by 3 % (586 500-605 000).
- **Band P5b: 16-25 months** from Jan 2021 to the first week REFINED-CN is within 3 % of its top. The 3 % is the assessors' spread. The months by series: Chile FOB May 2022 (16), China spot 11-17 Nov 2022 (22), the CIF carbonate and hydroxide points of Jan 2023 (24-25). China spot first came within 3 % of its peak on 11 Nov 2022 (Platts 590 000; SMM's 8 Nov range still topped at 575 000): month 22.3.

**Model runs (C, seeds 1-2, R4 arms only).** P5a 0.599 and 0.597 M$ per t Li. P5b 48.7 and 48.7 months. The 13-week centred mean tops at 0.571 and 0.552, in month 49. REFINED-CN stands at 0.30 in month 22, jumps to 0.47-0.51 in month 24, holds 0.33-0.60 for 2.5 years, then falls to 0.09-0.13 in 16 weeks and rebounds to 0.57-0.60 by the window's end. World mine output grows +12 / +18 / +10 %/yr (seed 1) and +11 / +16 / +9 % (seed 2), against USGS +33 / +36 / +40 %. Both rows fail on both seeds, so they print as known gaps.
