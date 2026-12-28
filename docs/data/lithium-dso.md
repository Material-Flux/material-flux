# Direct-shipping ore (DSO) in lithium booms

Purpose: size and price the DSO tranche the engine gives a Western Australian hard-rock mine whose concentrator runs at
nameplate (bible `dso`, Core.dso). Grades: A = primary filing or statistics read; B = trade press or a filing quoted by
it; C = derived here from A/B inputs.

## 1. What DSO is and when it ran

DSO is crushed spodumene ore shipped without beneficiation (about 1.2–1.5 % Li2O against 6 % for SC6). The buyer, a
Chinese converter, beneficiates it or feeds it to its kiln and pays less per tonne of lithium. It needs no concentrator,
only the mining fleet, the haul and a port, so a mine can start it within weeks.

| Case | When | Size | Price, grade | Source, grade |
|---|---|---|---|---|
| Wodgina (Mineral Resources), first DSO cargo | 17 Apr 2017 | 114 k wmt; 720 k wmt in the quarter | "around 1.5 %" Li2O expected | Engineering News 18 Apr 2017; MinRes quarterly (B) |
| Wodgina, FY2018 (Jul 2017 – Jun 2018) | full year | 3.5 Mt DSO, all to China via Port Hedland (+2.8 Mt on the year before) | not found | Argus, "Mineral Resources cements lithium position" (B) |
| Wodgina, suspended | Sep 2018 | DSO "suspended ... in favour of higher-value beneficiation" | — | MinRes (B, via search excerpt) |
| Australian DSO, 2017 | calendar year | > 11 kt Li, 16 % of world mine output (69 kt) | — | USGS MCS 2019 (A), docs/data/lithium-balance-2015-2026.md §4, §5.2 |
| Core Lithium, Finniss | tender Oct 2022, sailed Jan 2023 | 15 000 dmt | 1.4 % Li2O, US$951/dmt CIF China | Core Lithium ASX announcements 2022-10 and 2023-01-05 (A) |

Not found: a DSO price for Wodgina 2017–18; 2022–23 DSO volumes for Pilbara Minerals or Mineral Resources (a search on
Bald Hill 2023–24 found concentrate only); African DSO (Mali, Nigeria) costs (balance note §3.2).

## 2. Size: `dso.share` = 0.19 (C)

2017's Australian DSO was > 11 kt Li out of a world output of 69 kt (A). On the output that was not DSO, 11 / (69 − 11) =
0.19. The engine adds this share of a mine's nameplate as its DSO tranche. All of 2017's DSO came from Western Australia,
so as a share of WA output it was larger; 0.19 is the low end. One mine alone, Wodgina, shipped 3.5 Mt in FY2018
(≈ 20 kt Li at 1.2–1.5 % Li2O, C), more than its later concentrator's nameplate. The engine therefore takes the conservative
share and applies it only to the Western Australian nodes (greenbushes, pilbara), where the cases are.

## 3. Price and tonnes: `dso.value` = 0.70, `dso.tonnage` = 4.29 (C on A inputs)

- Finniss DSO: 951 / (0.014 x 0.4645) = 146 200 $/t Li CIF China.
- SC6 CIF China, Nov 2022 (USGS, A): 5 800 / (0.06 x 0.4645) = 208 100 $/t Li.
- Value per t Li: 146 200 / 208 100 = 0.70 of the concentrate price. The tender was set in early October 2022, so the
  November SC6 print is the nearest A-grade reference (C).
- Tonnes per t Li: 6 / 1.4 = 4.29 x a concentrate's. The seller pays the freight on all of it (CIF), so the engine charges
  the lane's freight per t Li 4.29 times.

## 4. The decision (engine)

A running mine at a `dso.nodes` node ships its DSO tranche in a week when (a) its concentrate offer would run past
nameplate, so the ore has no place in its own plant, and (b) the DSO netback covers its variable opex: netback − add >
variable opex, where add = (1 − value) x the ORE price + (tonnage − 1) x its lane freight. It books `add` per DSO tonne as a
cost and sells the lithium at the ORE price. Condition (a) keeps it out of the t0 world, where the fleet runs at 0.85 of
nameplate. Simplification: the tranche is not on the merit curve.

## Sources

- Core Lithium, ASX announcements, Oct 2022 – 5 Jan 2023 (first DSO tender and shipment): https://announcements.asx.com.au/asxpdf/20230105/pdf/45kdph2wyqdg04.pdf ; Proactive Investors, "Core Lithium buoyed by first DSO sale ... at US$951/dmt".
- Argus Media, "Mineral Resources cements lithium position": https://www.argusmedia.com/en/news-and-insights/latest-market-news/1735952-mineral-resources-cements-lithium-position
- Engineering News, "MinRes ships lithium from Wodgina", 18 Apr 2017: https://www.engineeringnews.co.za/article/minres-ships-lithium-from-wodgina-2017-04-18
- USGS Mineral Commodity Summaries 2019 (via docs/data/lithium-balance-2015-2026.md §4, §5.2).
