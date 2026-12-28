# Lithium-ion battery collection: real rates and price response

Research question: does the engine's collection overshoot the mandate in CN, US and RoW because
real rates are higher, or because the price signal is too strong? Extends
`docs/data/lithium-2026-collection-mandates.md`, which holds the legal targets, the EU
portable rate, the US scenario table and who pays; those are cited here, not repeated. Searched
2026-11-22 from web-search excerpts only: **every new row below is an excerpt (digest), no page was
opened**, unless it says "fetched earlier" or "fetched 2026-11-23" (three China pages opened for
the bible change; the grades of those rows are raised or withdrawn accordingly). Grades: A primary read, B secondary, C derived
or assumed, `B-` single digest. Engine mechanism: `collectShare` = max(mandate, min(maxCollection,
collectionRate x ((scrapPrice + disposalCost) / collectCost)^collectElasticity)); bible values
collectionRate CN 0.50 / EU 0.50 / US 0.45 / RoW 0.20, maxCollection 0.92 / 0.95 / 0.90 / 0.60,
collectElasticity 0.4 everywhere (assumption, no source).

**Answer in one paragraph.** What is measured is *formal* collection, and it is low: China
0.25-0.49 of retired packs, US 0.02-0.15, EU portable 0.46-0.49. The engine's `collectShare`
counts material that reaches *any* recycler, and in China (and probably RoW) informal workshops,
which pay up to 30 % more than white-list firms, take much of what the formal channel does not.
So a model share above the mandate is not wrong per se for CN, but a total of 0.92 is unsourced;
for the US nothing supports a share above 0.15-0.35. The price response is real in direction
(2022 boom, 2023-24 bust) but no source gives an elasticity.

## 1. China

| Figure | Value | Year | Caveat | Source | Grade |
|---|---|---|---|---|---|
| Formal share of retired packs (R-C, Mysteel) | 0.37-0.49 (400 kt / 820 kt; 301.7 / 819) | 2025 | retired volume itself 450-1 040 kt | mandates note §2 | B (fetched earlier) |
| White-list firms' market share | "about 25 %" (Minmetals Lihuitong executive) | Dec 2023 | the linked page (fetched 2026-11-23) does not contain it: it gives 162 000 battery-recycling-related enterprises (Qichacha, Dec 2024) and MIIT's rule that cascade use be >= 60 % of a firm's recycling; the 25 % stands only via the white paper row below | https://news.metal.com/newscontent/103191063-concerning-over-160000-related-enterprises-china-to-strengthen-power-battery-recycling-and-utilization | withdrawn |
| Compliant recycling | "Compliant recycling remains below 50 percent and illegal workshops persist"; retired volume 820 kt in 2025 (China Electronics Energy Saving Technology Association); over 300 kt of power batteries recycled in 2024 (SAMR); Brunp 120 kt processed, 17.1 kt lithium salts (2024) | 2024-25 | no base stated for the 50 % | China Daily, 3 Nov 2025, https://www.chinadaily.com.cn/a/202511/03/WS690803c2a310f215074b8982.html | B (fetched 2026-11-23) |
| Unlicensed workshops | "non-'white list' entities, particularly small workshops, account for 75% of actual waste battery recycling" (2024 white paper); elsewhere "an estimated 75% of the nation's retired power battery packs"; pay "up to 30% more"; white-list firms "only processed 623,000 tons" (2024) of 3.8 Mt nominal capacity (< 18 % utilisation). Informal Li: good cells "re-filmed and resold" (two-wheelers, power banks, storage); damaged cells broken down into black powder "that still requires processing by larger, specialized facilities"; no tonnage for either, nothing on landfill | 2024 | base: actual recycling (white paper) or retired packs (article); the 270 kt figure is not on the page | CarNewsChina, 30 Jan 2026, citing the White Paper on China's Li-ion Battery Recycling, Disassembly and Cascade Utilization Industry (2024), https://carnewschina.com/2026/01/30/unlicensed-workshops-reportedly-dominate-chinas-ev-battery-recycling-posing-environmental-and-safety-risks/ | B (fetched 2026-11-23) |
| White-list recycled volume | 623 kt (2023); over 300 kt (2024); capacity 3.79 Mt/yr, 156 firms | 2023-24 | the two years disagree across sources; throughput includes production scrap | metal.com link above; China Daily link above | B-, excerpt |
| Total recycled, China | 415 kt of waste Li-ion batteries in 2022, +76 % on 2021 | 2022 | production scrap included | China Battery Industry Research Institute via https://news.metal.com/newscontent/102073901/More-Than-300000-mt-of-Lithium-Battery-Scrap-Was-Recycled-in-China-in-2022-Recycling-Market-to-Embrace-Both-Opportunities-and-Challenges-in-2023 | B-, excerpt |
| Retired batteries | 52.3 GWh (2022), 134.5 GWh forecast (2025), MEE estimate | 2022-25 | forecast | Fastmarkets, https://fastmarkets.com/insights/china-needs-clearer-standards-to-support-battery-recycling-industry | B-, excerpt |
| Legal channel | Order No. 73 (in force 1 Apr 2026): packs must go to approved channels, producer networks, digital ID; no numeric target | 2026 | | mandates note §1 | A |

China's formal share is 0.25-0.49 (B: the 0.25 from the white paper's 75 % informal, the 0.37-0.49
from Mysteel and R-C, China Daily's "below 50 percent" over both). No source gives the *any-channel* share; since packs carry
metal value (CNY 9 750 per t of pack, `lithium-2026-recycling-fees-byproducts.md`) and informal buyers outbid formal ones, little is
landfilled, so any-channel is plausibly 0.7-0.9 (C, my inference, no source).

## 2. United States

| Figure | Value | Year | Source | Grade |
|---|---|---|---|---|
| EPA: no accepted Li-ion recycling rate, "assumed to be low" | none | 2026 | mandates note, R56 | A (fetched earlier) |
| Consumer channel (Call2Recycle, Minnesota; national scaling) | 3.6-5.4 % of rechargeable sold; about 2.3-2.7 % national | 2023-25 | mandates note, R56 | C |
| All-channel Li-ion, Circular Energy Storage via Gaines (Argonne) | 54 % of US-generated cells "recycled" (9.5 % in the US, 44 % exported to China) | 2019 | mandates note, R56; Grist digest https://grist.org/energy/mining-is-an-environmental-and-human-rights-nightmare-battery-recycling-can-ease-that/ | B |
| Opinion piece "only 5 % recycled" | 5 % | old | https://www.yahoo.com/news/opinion-barely-recycle-ev-batteries-150000188.html (EPA: the 5 % is a decade-old European figure) | B-, withdrawn |
| EV packs | no rate; most recycled EV packs are factory scrap; Redwood processes about 70 % of recycled EV packs (company claim) | 2024-26 | mandates note, R56; https://www.designnews.com/automotive-engineering/ev-battery-recycling-faces-supply-gap-despite-strong-recovery-rates-for-critical-materials | B-, excerpt |
| Capacity | 35.5 kt reclaim capacity (2023); about 90 kt scrap (EOL + production) in 2024 | 2023-24 | DOE https://www.energy.gov/node/4842645; Fastmarkets | B |

No Li-Cycle or Redwood volume series and no Argonne EV collection rate found. US band 0.05-0.15
measured or portable-heavy; 0.30-0.48 only if EV packs are collected at an assumed 0.3-0.5.

## 3. EU

| Figure | Value | Source | Grade |
|---|---|---|---|
| Portable collection | 46.5 % (2022, EEA/Eurostat), 49 % (2023); EPBA 46.1 % (2022); 17 states at or above 45 % in 2023; rates falling in some states (ERP, 2025) | https://www.eea.europa.eu/en/european-zero-pollution-dashboards/indicators/collection-rate-for-portable-batteries-and-accumulators-indicator; https://www.epbaeurope.net/assets/Report-on-the-portable-battery-collection-rates---Short-Update-2022.pdf; https://erp-recycling.org/ie/news-and-events/2025/05/portable-batteries-collection-rates-decline/ | A (fetched earlier), B excerpt |
| Targets, Reg. 2023/1542 | portable 45 % (2023), 63 % (2027), 73 % (2030); LMT 51 % (2028), 61 % (2031); EV/industrial: take-back duty, no percentage | mandates note §1 | A |
| EV battery take-back | no collected-rate statistic; producer take-back by law, so near-full return is plausible but unmeasured | mandates note §2 | C |

EU band: portable 0.45-0.50 (A); EV 0.7-0.95 (C, from a legal duty, no measurement).

## 4. Rest of the world

| Country | Figure | Source | Grade |
|---|---|---|---|
| India | legal target 70 % of quantity placed on the market (BWMR 2022, 2024-25), EV recovery target 90 % by 2026-27; no collected tonnage found; national e-waste (not batteries) recovery 61.9 % (FY24), 70.7 % (FY25) per a compliance firm | https://www.iea.org/policies/25166-battery-waste-management-rules-2022; https://thechatter.zerodha.com/p/how-indias-e-waste-rules-found-their | B-, excerpt; certificates, not collection |
| Korea | none found; EV batteries from 100 000+ EVs accumulate by 2030; no EV-battery EPR yet; at least half of China and Korea recycling capacity idle for lack of black mass | https://www.koreatimes.co.kr/www/tech/2024/10/419_308436.html; S&P, https://www.spglobal.com/commodity-insights/en/news-research/latest-news/metals/043025-battery-recycling-assumes-strategic-role-as-countries-seek-to-strengthen-critical-mineral-supply | B-, excerpt |
| Japan | about 13 000 packs a year recovered (voluntary); 50 000 retiring FY2026 | mandates note §2 | B |
| Brazil | e-waste 3 % (2022) | mandates note | A (in R-C), not battery |

No measured RoW rate exists. Band 0.05-0.30 (C); the bible's 0.20 sits inside it, `maxCollection`
0.60 has no support.

## 5. Price response

| Evidence | What it shows | Source | Grade |
|---|---|---|---|
| 2022 boom | scrap demand spiked early 2022; Ni/Co payable coefficient 160 %, then 240 % by late 2022; highest bid wins cargoes; smelters began pricing Li separately from Aug 2022; China recycled 415 kt (+76 %) | SMM via https://news.metal.com/newscontent/101914968/Lithium-Battery-Scrap-Recycling-Volume-at-29800-mt-in-July-Accompanied-by-Intensifying-Supply-and-Demand-Imbalance and the 102073901 link in §1 | B-, excerpt |
| Bust | boom ended mid-Nov 2022; LFP scrap CNY 26 000/t at carbonate CNY 600 000/t, about CNY 17 000/t by mid-2023 | Yicai, https://www.yicaiglobal.com/news/20230613-03-battery-recycling-company-says-that-it-loses-profits-earned-last-year-because-of-lithium-carbonate-price-fluctuate | B-, excerpt |
| Black mass | NCM/NCA inferred price peak about Aug 2023 $6 590/t (as reported), low $2 088 on 14 Feb 2024; payables 65.5-68 % through 2024; scrap battery prices and EU gate fees fell **less** than black mass | Fastmarkets, https://fastmarkets.com/?p=48166, https://fastmarkets.com/insights/eight-key-trends-2024-battery-recycling-market | B-, excerpt |
| Volume after the bust | no source shows collected *volume* falling in 2023-24; white-list throughput 623 kt in 2023; Asian recyclers short of feed, capacity idle | S&P link in §4 | B-, excerpt |

**Elasticity.** No source gives one. Crude bound (C, weak): China's recycled volume rose 76 % in
2022 while scrap prices rose roughly 2-3x, and part of that rise is more retirements and more
production scrap, so an elasticity above about 0.5-0.8 is not supported; the bible's 0.4 is inside
that bound and nothing here argues for raising or cutting it. The 2023-24 fall showed in margins
and utilisation, not in visible volumes, which points to *low* elasticity: holders of packs do
not stop supplying when prices fall.

## What the engine needs

Band per region for the collected share of EoL (share of retiring Li reaching any recycler):

| Region | Measured (formal) | Band for engine | Grade | Verdict on engine values |
|---|---|---|---|---|
| CN | 0.25-0.49 | formal 0.25-0.50; any-channel 0.70-0.90 | B formal, C any-channel | `collectionRate` 0.50 is the formal top; a price-driven share to about 0.9 is defensible only as formal + informal; the 0.92 cap is at the edge |
| US | 0.02-0.15 consumer/all-in; EV unmeasured | 0.10-0.35 | C | 0.45 start and 0.90 cap unsupported; overshoot above about 0.35 is the price signal, not real rates |
| EU | 0.46-0.49 portable; EV unmeasured | portable 0.45-0.50; EV 0.7-0.95 | A portable, C EV | 0.50 and 0.95 acceptable |
| RoW | none (JP 13 000 packs; Brazil 3 % e-waste) | 0.05-0.30 | C | 0.20 ok; `maxCollection` 0.60 unsupported, 0.30-0.40 is the most any source allows |

**Price elasticity:** none sourced; weak bound at most 0.5-0.8; bible 0.4 stands (assumption).

**Taken into the bible (2026-11-23):** `maxCollection` CN 0.49 (formal band; the modelled
cn-recycle firms are the white-list firms and informal channels are not counted), US 0.35, RoW
0.30, EU 0.95 kept; `collectionRate` CN 0.37, US 0.22, RoW 0.20 kept, EU 0.50 kept. The model's
week-52 collection check reads these bands instead of ±20 % of the mandate.

**Reading:** the US and RoW overshoot is mostly the price signal and the high caps
(`maxCollection`), not higher real rates. In CN part of it is real (informal channel), so CN
should be split into formal (white-list) and informal collection rather than one share. Open: a
real EV-pack collected-volume series for US, Korea, India (Circular Energy Storage paid data,
CPCB EPR portal).
