# Lithium 2026: how long-term price decks are revised (research note for the world bible)

Research date: 2026-10-07. Scope: dated series of long-term price decks for lithium from feasibility studies, reserve statements, impairment tests and forecasters, per product (spodumene SC6 = ORE; carbonate / hydroxide / LCE = REFINED), the conversion spread the decks imply, the lag of each revision behind spot and the size of the steps, and from them a deck-revision rule. **No engine or bible change here.** It extends R30b (`lithium-2026-lender-price-deck.md`, Table A and §1 reading 3) and R1 (`lithium-2026-conversion-spread.md`, §10 first open question). Spot history comes from the USGS summaries and R-D (`lithium-2026-prices-trade-finance.md`).

**Result in one paragraph.** The best revision series are the annual reserve statements in US 10-K/20-F filings, because the same assets are re-priced every 31 December by a qualified person. Albemarle's are the cleanest: Greenbushes SC6 **650 → 1,500 → 1,500 → 1,300 → 1,300** US$/t CIF (Dec 2021 → Dec 2025) and Salar de Atacama carbonate **10,000 → 20,000 → 20,000 → 17,000 → 16,000** US$/t (grade A). Ten further series (Pilbara, Liontown, Core, Piedmont/Sayona, Arcadium, Livent, SQM, Thacker Pass, Rhyolite Ridge, Cauchari) show the same shape. (1) **Decks move once a year at most, and only after spot has been on one side of the deck for a whole year.** No deck moved in the 2021 spot run-up (spot was above the old deck for less than 12 months); the up-steps came in the Dec 2022 / mid-2023 statements, **18-27 months after spot first crossed** the old deck. In the 2023 crash, no deck moved in Dec 2023, when spot had only just fallen through. The first down-steps came **12-18 months after spot fell below the deck** (Dec 2024 to mid-2025). (2) **The steps are a partial adjustment towards the trailing-year spot, and they are asymmetric.** Written as `deck' = deck × (spot mean of the last year / deck)^w`, the up-steps fit **w ≈ 0.40** (0.36-0.43 over five revisions; steps ×2.0-2.5) and the down-steps fit **w ≈ 0.15** (0-0.34 over eleven triggered reviews; steps 0 to -15 %). (3) **The conversion spread has no revision series of its own.** In the decks it is the difference of the two product decks (Albemarle pair 25,800 → 43,200 → 43,200 → 35,700 → 30,400 $/t Li, C), and it moves with them. The real tolling fee is flat across the cycle. Proposed rule, **grade C on A inputs**: review every 52 weeks; revise only if the weekly spot stayed on the same side of the deck for the whole 52 weeks; step `(mean52 / deck)^0.40` up and `^0.15` down. **One deck or two:** no lender deck for a cell plant has been published (R30b §5), and no sourced reason was found for a buyer's lender to hold a different deck. The decks dated 2024-2026 put REFINED at 15,000-24,000 $/t LCE, median **16,000**. The refiner's output deck (≈ 91,400 $/t Li = 17,170 $/t LCE) sits closer to that median than `lenderDeck.REFINED` (101,000 = 19,000 LCE), so the evidence supports **one REFINED deck equal to the refiner's output deck**.

## 0. Conventions

- **Grades:** A = primary (filing, ASX/SEC document, official release), B = reputable secondary, C = derived with arithmetic shown.
- **"fetched"** = the document was opened (curl + pdftotext or HTML-to-text) and the number read in it. **"excerpt"** = the figure rests on a search-result excerpt; the page was not opened.
- **UNVERIFIED** = could not be opened or found; never used as a sourced value.
- Conversions (R-D): SC6 = 0.0279 t Li per t; LCE = 0.1878. $/t Li = $/t product / factor. Bible refine yield 0.85, so feed per t Li of chemical = SC6 price / (0.0279 × 0.85) = SC6 × 42.167.
- **"Effective"** = the date the deck applies to (31 Dec for 10-K/20-F reserves, 30 Jun for ASX reserves). **"Published"** = the filing date. The lag is measured to the effective date. The lender sees the deck at publication, which is 1.5-4 months later.
- **Trigger window:** "spot on one side for 12 months" uses the USGS Jan and Nov spot points of each year (§1) plus R-D year-end prints. Monthly spot was not assembled, so a crossing date is known only to about ±3 months.
- **Step weight w:** `w = ln(new deck / old deck) / ln(trailing-year spot mean / old deck)`. w = 0 means no move, w = 1 means the deck jumps to the trailing-year spot.

## 1. Spot reference series

| Year | Li2CO3 annual average, US$/t (USGS) | China CIF carbonate, Jan → Nov | SC6, Jan → Nov | SC6 year mean, C (midpoint of Jan and Nov) | Source |
|---|---|---|---|---|---|
| 2020 | 8,600 nominal (MCS 2024) | n/a | n/a | n/a | [S1] |
| 2021 | 12,600 nominal (MCS 2024) | 7,000 → 26,200 | 450 → 2,300 (CIF China) | 1,375 | [S2] (MCS 2022), [S1] |
| 2022 | 68,100 nominal (MCS 2024) | 35,000 → 67,000 | 4,900 → 5,800 (CIF China) | 5,350 | [S3] (MCS 2023), [S1] |
| 2023 | 46,000 nominal (MCS 2024) | 76,000 → 23,000 | 6,000 → 2,500 (FOB Australia) | 4,250 | [S1] (MCS 2024) |
| 2024 | 11,800 real (MCS 2026) | 14,500 → 9,400 | 1,250 → 730 (FOB) | 990 | [S4] (MCS 2025), [S5] |
| 2025 | 9,000 real (MCS 2026) | 9,300 → 10,300; 31 Dec 2025 Platts DDP China 14,690 ex-VAT (R-D) | 800 → 970 (FOB); 2 Jan 2026 1,560-1,590 CIF (R-D) | 885 | [S5] (MCS 2026), R-D |
| 2026 to Sep | n/a | ≈ 14,700 (start) → 17,800-18,200 (Aug-Sep) (R-D, C) | 2,045 CIF (29 Jan) → 2,180 (15 Jul) → 1,900 (18 Sep) (R1 Table 3a) | ≈ 2,000 (C) | R-D, R1 |

All grade A (USGS, fetched) except the R-D/R1 rows, which carry the grades of those notes. USGS re-states the annual average from edition to edition: 2022 appears as 37,000 (MCS 2023), 68,100 (MCS 2024), 71,100 real (MCS 2025) and 63,700 real (MCS 2026), because the price source changed (Fastmarkets → Benchmark) and the deflator was added. The w values in §5 use the MCS 2024 nominal series for 2021-23 and MCS 2026 for 2024-25. A change of series moves w by ±0.02.

**Crossing dates used for the lags (C):** carbonate spot rose above 10,000-12,000 between Jan and Nov 2021 (taken as ≈ Apr 2021). It fell below 20,000 in Nov-Dec 2023 (23,000 in Nov, 14,500 in Jan 2024). SC6 rose above 600-750 between Jan and Nov 2021 (≈ Mar 2021). It fell below 1,450-1,500 in Dec 2023 (2,500 in Nov 2023, 1,250 in Jan 2024) and rose back above 1,300-1,350 in Dec 2025.

## 2. Table A: ORE (spodumene) deck revision series

"Step" is new / old. "Spot at effective date" is the nearest §1 point.

| Asset / deck (source type) | Effective → published | Deck, US$/t | Step | Spot at effective date | Trailing-year spot mean (C) | Source | Grade |
|---|---|---|---|---|---|---|---|
| **Greenbushes reserve (Albemarle 10-K)** | 31 Dec 2021 → 22 Feb 2022 | **650 CIF** (mine gate 577; resource 672 mine gate) | first S-K 1300 statement | ≈ 2,300 CIF | 1,375 | Albemarle 10-K FY2021 [S6] | A |
| | 31 Dec 2022 → Feb 2023 | **1,500 CIF** (mine gate 1,381; resource 1,650 CIF) | **×2.31** | ≈ 5,800 | 5,350 | 10-K FY2022 [S7] | A |
| | 31 Dec 2023 → 15 Feb 2024 | **1,500 CIF** (mine gate 1,383) | ×1.00 | ≈ 1,250-2,500 (crossing) | 4,250 | 10-K FY2023 [S8] | A |
| | 31 Dec 2024 → 12 Feb 2025 | **1,300 CIF CKJ** (resource 1,500 "over a timeline of 7 to 10 years ... above the current spot price ... selected based on the reasonable long-term prospect rather than the short-term viability (0.5 to 2 years)") | **×0.87** | ≈ 730-800 | 990 | 10-K FY2024 [S9] | A |
| | 31 Dec 2025 → 11 Feb 2026 | **1,300** (resource 1,500) | ×1.00 | ≈ 1,500 (just above the deck) | 885 | 10-K FY2025 [S10] | A |
| Wodgina resource (Albemarle 10-K) | Dec 2021 / Dec 2022 / Dec 2023 → Dec 2024 / Dec 2025 | **584** (resource, long-term) for three years → reserve **1,300** CIF, resource 1,500 | stale for three years, then ×2.2 | as Greenbushes | | [S6]-[S10] | A |
| **Pilgangoora reserve (Pilbara Minerals)** | Aug 2016 | cut-off price 460 | | | | Business News 22 Aug 2016 [S11] (fetched) | B |
| | Oct 2021 | **588** (basis not read) | | ≈ 1,800-2,300 | | Australian Resources & Investment, 6 Oct 2021 [S12] (excerpt; page 403) | B, weak |
| | 30 Jun 2023 → 24 Aug 2023 | **1,450 CIF SC6** ("updated spodumene price assumptions"; "price reflects historical outcomes achieved by Pilbara Minerals and third-party forecasts") | **×2.47** | ≈ 2,500-3,500 | ≈ 4,800 (mean of 2022 and 2023 means) | ASX 24 Aug 2023 [S13] (fetched) | A |
| | 21 Jun 2024 (P2000 PFS) | 1,450 reserve, 1,500 study deck | ×1.00 | 960 | | R30b Table A | A |
| **Kathleen Valley (Liontown)** | PFS Oct 2020 | Roskill forecast; value **UNVERIFIED** (an excerpt gives US$690 FOB, not confirmed in any opened document) | | | | | UNVERIFIED |
| | DFS 11 Nov 2021 | **1,392 FOB** (1,422 CIF) LOM weighted; reserve at 740 FOB; "Roskill have revised their long-term price 2024-2041 forecast following the rapid acceleration of near-term spot prices" | up (old value unverified) | 3-month average 1,822 FOB | | ASX 11 Nov 2021 [S14] (fetched) | A |
| | 30 Jun 2024 (FY24 annual report) | reserve **1,338 FOB** open pit, **1,446 FOB** long-term underground | ×0.96 / ×1.04 vs DFS | ≈ 1,000 | | Liontown FY24 annual report, ASX 27 Sep 2024 [S15] (fetched) | A |
| | 30 Jun 2025 → 25 Sep 2025 | **822.50 (FY2026), 898 (FY2027), 1,326 (FY2028 onward) FOB**, "based on Liontown internal projections and broker consensus"; "changes from June 2024 reflect updated ... spodumene pricing assumptions" | long-term **×0.92** (UG) / ×0.99 (OP); near-term years cut to ≈ spot | ≈ 600-650 | ≈ 800 | ASX 25 Sep 2025 [S16] (fetched) | A |
| **Finniss (Core Lithium)** | Stage 1 DFS 2021 (cited in the FY21 annual report, 21 Sep 2021) | **743 FOB** LOM average (5.8 % concentrate) | | ≈ 1,000-2,300 | | Core FY21 annual report [S17] (fetched) | A |
| | 30 Jun 2024 (reserve released 25 Sep 2024) | **1,450** long-term | **×1.95** | ≈ 1,000 | ≈ 1,800 | Core FY25 annual report, Table 9 [S18] (fetched) | A |
| | 30 Apr / 5 Sep 2025 (restart study) | **1,330** long-term SC6 | **×0.92** | ≈ 700-900 | ≈ 850 | Core FY25 annual report [S18] (fetched) | A |
| **North American Lithium (Piedmont 10-K, 25 % share)** | 31 Dec 2022 | resource 1,273 (SC5.4) | | ≈ 5,800 | | Piedmont 10-K FY2023 [S19] | A |
| | 31 Dec 2023 → 30 Jun 2024 | reserve **1,352**, unchanged at 30 Jun 2024 | ×1.00 | 1,250 → ≈ 1,000 | | 10-K FY2023 [S19], FY2024 [S20] (fetched) | A |
| | FY to 30 Jun 2025 (impairment, Sayona/Elevra) | **655 → 1,374** real (ramp from near-term to long-term) | long-term ×1.02 | ≈ 600-850 | | R30b Table A (Elevra 20-F R55) | A |
| Carolina Lithium (Piedmont) | 20 Oct 2021 → still quoted in the 10-K FY2024 (Feb 2025) | **1,893** | never revised (no new study) | | | [S20] | A |
| **Arcadium Lithium 10-K** (Mt Cattlin SC6; a Canadian asset with a 34-year LOM, SC5.5; a Canadian asset with a 19-year LOM, SC6; asset names not read) | 31 Dec 2023 | **1,500 / 1,264 / 1,500** | | ≈ 1,250 | 4,250 | Arcadium 10-K FY2023 [S21] (fetched) | A |
| | 31 Dec 2024 | **1,500 / 1,264 / 1,500** | ×1.00 | ≈ 750 | 990 | 10-K FY2024 [S22] (fetched) | A |
| Goulamina (Leo/Firefinch DFS) | 6 Dec 2021 | 1,250 years 1-5, 900 thereafter | | 2,000-2,300 | | R30b Table A | A |
| Manna DFS / PMET CV5 FS | Oct-Dec 2025 | 1,400 CIF / 1,332 SC6-eq. | | ≈ 1,000 | | R30b Table A | A/B |

**Reading.** (1) **No deck moved in the 2021 run-up.** Albemarle's Dec 2021 statement priced Greenbushes at 650 CIF with spot at ≈ 2,300, and Pilbara's Oct 2021 statement at 588. Only Roskill, a forecaster, revised in Nov 2021, roughly 8 months after spot crossed. (2) **The up-step came 18-27 months after the crossing and roughly doubled the deck:** Albemarle Dec 2022 ×2.31, Pilbara Jun 2023 ×2.47, Core Jun 2024 ×1.95. The new level (1,300-1,500) was still only 0.25-0.35 of the spot of the year before. (3) **Down-steps were small and late.** Albemarle held through Dec 2023 (spot had just crossed) and cut 13 % in Dec 2024, a full year after spot fell below the deck. Liontown and Core cut the long-term figure by 8 % in mid-2025, 18 months after the crossing. Arcadium (Dec 2024) and Pilbara (Jun 2024) did not cut at all. (4) **Decks that are not reviewed go stale.** Wodgina's resource price of 584 ran through three boom years, Carolina's 1,893 has not changed since 2021, and Core's 743 survived until its first new study. When such a deck finally moves, it moves to the current consensus level (≈ 1,300-1,500), wherever spot is at the time. (5) **Since 2024 the decks have split.** Liontown (2025) and Elevra (2025) price the near-term years close to spot (655-898) and keep a long-term anchor (1,326-1,374). Only the anchor is sticky.

## 3. Table B: REFINED (carbonate / hydroxide) deck revision series

| Asset / deck | Effective → published | Deck, US$/t | Step | Spot at effective date | Trailing-year mean (USGS) | Source | Grade |
|---|---|---|---|---|---|---|---|
| **Salar de Atacama reserve (Albemarle 10-K)**, technical-grade Li2CO3 CIF Asia | 31 Dec 2021 | **10,000** (resource 11,000) | first statement | ≈ 26,200+ | 12,600 | [S6] | A |
| | 31 Dec 2022 | **20,000** (resource 22,000) | **×2.00** | ≈ 67,000 | 68,100 | [S7] | A |
| | 31 Dec 2023 | **20,000** | ×1.00 | 23,000 → 14,500 (crossing) | 46,000 | [S8] | A |
| | 31 Dec 2024 | **17,000** (resource 20,000) | **×0.85** | ≈ 9,400 | 11,800 | [S9] | A |
| | 31 Dec 2025 | **16,000** (resource 18,000) | **×0.94** | ≈ 10,300-14,700 | 9,000 | [S10] | A |
| **Silver Peak reserve (Albemarle 10-K)**, Li2CO3 | Dec 2021 → Dec 2025 | **10,000 → 20,000 (C: resource 22,000 = reserve + 10 %) → 20,000 → 17,000 → 17,000** | ×2.00, ×1.00, ×0.85, ×1.00 | as above | as above | [S6]-[S10] | A (2022: C) |
| Salar de Atacama resource cut-off price (SQM 20-F) | Dec 2021 / 2022 / 2023 / 2024 / 2025 | **11,000 / 15,000 / 11,000 / 11,000 / 18,000** (2025: "approximately 20 % higher than the optimistic price scenario", so optimistic ≈ 15,000, C) | ×1.36, ×0.73, ×1.00, ×1.64 | | | SQM 20-F FY2021-FY2025 [S23] (fetched) | A; a non-binding cut-off price, see reading (4) |
| Mt Holland LiOH reserve (SQM 20-F) | effective 15 Dec 2021, repeated unchanged in the FY2021-FY2023 20-F | **11,000** | stale | | | [S23] | A |
| **Thacker Pass (Lithium Americas)** | PFS Jun 2018, still quoted in the AIF of 15 Mar 2022 | **12,000** | | | | LAC AIF FY2019-FY2021 [S24] (fetched) | A |
| | FS Nov 2022 ("Q3 2022 long-term lithium carbonate price outlook from a leading industry market consultant") | **24,000** | **×2.00** | ≈ 60,000-67,000 | 68,100 (2022) | R30b Table A | A |
| | 31 Dec 2024 → Jan 2025; 10-K FY2025 | **24,000** | ×1.00 (spot below the deck since late 2023) | ≈ 9,300 | 11,800 | R30b Table A | A |
| Cauchari-Olaroz (LAC technical reports 2019, 2020) | 2019 → AIF Mar 2022 | **12,000** | stale | | | [S24] | A |
| **Rhyolite Ridge (ioneer)** | FS Apr 2020: consensus (Roskill and Benchmark) technical-grade carbonate 9,474-13,004 $/short ton, mean 11,238/st | **≈ 12,390 $/t** (C: × 1.1023) | | ≈ 7,000 | 8,600 (2020) | ioneer TRS 2023 [S25] (fetched) | A |
| | TRS 2023 (filed with the 20-F, Sep 2023): "Although the Wood Mackenzie and Benchmark Minerals price forecast has been revised since 2020 FS, we continue to maintain the consensus price forecasts ... used in the economic analysis" | **≈ 12,390** | ×1.00 (refused to revise) | China 24,500, other Asia 35,155 (Sep 2023) | 46,000 | [S25] | A |
| | TRS dated 25 Apr 2026 (20-F 2026): technical-grade carbonate from Benchmark (Q1 2025) and Wood Mackenzie (Q2 2025) hydroxide forecasts, 8,491-21,810, **average 15,702** (2025-2040); resource price 19,351 | **15,702** | **×1.27** (an up-step while spot was below the deck) | ≈ 9,600 (Fastmarkets, 21 Aug 2025) | 9,000 | ioneer TRS 2026 [S26] (fetched) | A |
| Fénix (Livent 10-K) | 31 Dec 2022 | **20,000** LCE, battery-grade, flat over 40 years | first statement | ≈ 67,000 | 68,100 | Livent 10-K FY2022 [S27] (fetched) | A |
| **Olaroz, Sal de Vida, Cauchari, Hombre Muerto (Arcadium 10-K)** | 31 Dec 2023 | **20,000** LCE | | ≈ 14,500-23,000 | 46,000 | [S21] | A |
| | 31 Dec 2024 | **20,000** LCE | ×1.00 (spot below the deck all year) | ≈ 9,400 | 11,800 | [S22] | A |
| Bécancour (Lithium Universe) | PFS 30 Sep 2024 → DFS Feb 2025 → ASX 4 Feb 2026 | **20,970** throughout | ×1.00 | 9,400 → 14,700 | | R1 Table A | A |

**Reading.** (1) **The carbonate series repeat the spodumene shape.** No move in Dec 2021. A ×2.0 step in the second year of the boom (Albemarle Dec 2022, Thacker Nov 2022). No move at the turn (Dec 2023). Cuts of 15 % and 6 % in the first and second year of the bust. Albemarle re-priced both brine assets and its hard-rock asset in the same statement, so the review is a corporate annual event, not an asset-by-asset one. (2) **The plateau the decks settled on is 16,000-24,000.** It was set in late 2022 at 20,000-24,000 and has drifted down by ≤ 15 % a year since. (3) **Some decks move against spot.** ioneer moved up 27 % in 2025-26 with spot at 9,000-10,000, from a stale 2020 deck to the 2025 consensus. A revision is a re-anchoring to the forecasters' current long-term view, and that view moves less than spot. (4) **SQM's resource cut-off price is not a deck.** It sets the cut-off grade for resource reporting, not a project's revenue, and the series jumps both ways (11,000 → 15,000 → 11,000 → 18,000). The 2023 return to 11,000 may come from a different technical report being cited; this was not checked. It is recorded, not used for the fit.

## 4. Table C: forecaster and consultant long-term revisions

| Forecaster (via) | Date | Product | Long-term figure | Revision stated | Spot context | Source | Grade |
|---|---|---|---|---|---|---|---|
| Roskill (via Liontown DFS) | Nov 2021 | SC6 CIF real 2024-41 | weighted 1,422 CIF | "revised their long-term price ... following the rapid acceleration of near-term spot prices"; old value not given | 1,822 FOB (3-month average) | [S14] | A |
| Roskill/Benchmark consensus (via ioneer FS) | Apr 2020 | technical carbonate | 9,474-13,004 $/st (mean ≈ 12,390 $/t) | | ≈ 7,000 | [S25] | A |
| Wood Mackenzie Q2 2023 (via ioneer TRS 2023) | Q2 2023 | technical carbonate, 2023-2031 | **22,046-45,195 $/st, mean 25,140 $/st (≈ 27,710 $/t, C)**; hydroxide mean 40,017 $/st | ×2.2 above the 2020 consensus (C), 2-3 years after spot crossed | China 24,500 (Sep 2023) | [S25] | A (quoted in a filing) |
| Industry average of 10 forecasts (via Lithium Universe PFS) | Sep 2024 | SC6 / LCE | 1,234 / 21,933 | | 9,400-14,500 | R1 Table A | A/B |
| Goldman Sachs | before Sep 2024 → 11 Mar 2025 | SC6 / LCE | 1,150 / 15,500 → 1,185 / 15,965 | ×1.03 | 9,300 | R1 Table A, R30b Table B | B |
| Benchmark Q1 2025 + Wood Mackenzie Q2 2025 (via ioneer TRS 2026) | 2025 | technical carbonate 2025-2040 | 8,491-21,810, average 15,702 | | ≈ 9,600 | [S26] | A |
| Macquarie | Aug 2022 | SC6, carbonate, hydroxide | near-term and peak upgrades (peak SC6 +30 % to 6,500; 2024-26 +107-114 %); long-term not stated | | ≈ 6,000 | Stockhead / marketindex via search excerpt [S28] | B, excerpt |
| UBS | 18 Apr 2023 | all products | 2023-24 forecasts cut 10-30 %; long-term not stated | | carbonate "more than halve this year" | Stockhead 18 Apr 2023 [S29] (fetched) | B |
| UBS | Aug 2024 | chemicals and spodumene | CY25/26 cut up to 23 %; "downgraded their lithium price deck 10-50 % ... in sympathy with spot" | | ≈ 800-1,000 SC6 | search excerpts (investing.com, marketindex) [S30] | B, excerpt |

**Reading.** Forecasters revise faster than reserve statements: Roskill about 8 months after the crossing, Wood Mackenzie in Q2 2023 at ≈ 2.2× the 2020 consensus. Brokers move their near-term years with spot (Macquarie, UBS), but no broker long-term figure with an old → new pair was found. The Goldman pair moved 3 % in six months in a flat market. The lender's own case is built "off ... independent price forecasts" (Liontown facility, R30b Table C). A lender therefore sees the forecasters' revision once the study or reserve statement adopts it, and that is the lag in Tables A-B.

## 5. Lag, trigger and step: the fit

### 5a. Every review, with the trigger test and the fitted weight

The trigger is met when spot was on one side of the old deck through the whole year before the effective date (§1 points; C). `w = ln(step) / ln(trailing mean / old deck)`.

| Review | Old → new | Trigger met? | Trailing mean / old deck | Step | w |
|---|---|---|---|---|---|
| Albemarle Greenbushes Dec 2021 | 650 → (first) | no: SC6 was 450 in Jan 2021 | | | n/a |
| Albemarle Atacama / Silver Peak Dec 2021 | 10,000 (first) | no: carbonate was 7,000 in Jan 2021 | | | n/a |
| **Albemarle Greenbushes Dec 2022** | 650 → 1,500 | yes (4,900-5,800 all year) | 5,350 / 650 = 8.23 | 2.308 | **0.397** |
| **Albemarle Atacama / Silver Peak Dec 2022** | 10,000 → 20,000 | yes (35,000-67,000) | 68,100 / 10,000 = 6.81 | 2.000 | **0.361** |
| **Thacker Pass FS Nov 2022** | 12,000 → 24,000 | yes | 68,100 / 12,000 = 5.68 | 2.000 | **0.399** |
| **Pilbara reserve Jun 2023** | 588 → 1,450 | yes | ≈ 4,800 / 588 = 8.16 | 2.466 | **0.430** |
| Albemarle both, Dec 2023 | hold | no: spot crossed the deck in Nov-Dec 2023 | | 1.000 | n/a (hold, as predicted) |
| ioneer TRS 2023 | hold at ≈ 12,390 | yes (spot ≥ 24,500) | ≈ 46,000 / 12,390 = 3.7 | 1.000 | **0** (explicit refusal) |
| Core reserve Jun 2024 | 743 → 1,450 | yes (spot ≥ ≈ 1,000) | ≈ 1,800 / 743 = 2.4 | 1.952 | 0.76 (first study after a stale deck; outlier) |
| Pilbara P2000 Jun 2024 | hold 1,450 | no (≈ 3,000 in Jul 2023) | | 1.000 | n/a |
| **Albemarle Greenbushes Dec 2024** | 1,500 → 1,300 | yes (≤ 1,250 all year) | 990 / 1,500 = 0.66 | 0.867 | **0.344** |
| **Albemarle Atacama / Silver Peak Dec 2024** | 20,000 → 17,000 | yes (≤ 14,500) | 11,800 / 20,000 = 0.59 | 0.850 | **0.308** |
| Arcadium Dec 2024 (SC6 and LCE) | hold 1,500 / 20,000 | yes | 0.66 / 0.59 | 1.000 | **0** |
| Thacker Pass Dec 2024 | hold 24,000 | yes | 11,800 / 24,000 = 0.49 | 1.000 | **0** |
| Core restart 2025 | 1,450 → 1,330 | yes | ≈ 850 / 1,450 = 0.59 | 0.917 | **0.163** |
| Liontown Jun 2025, underground long-term | 1,446 → 1,326 | yes | ≈ 800 / 1,446 = 0.55 | 0.917 | **0.146** |
| Liontown Jun 2025, open-pit vs long-term | 1,338 → 1,326 | yes | ≈ 800 / 1,338 = 0.60 | 0.991 | **0.017** |
| Albemarle Greenbushes Dec 2025 | hold 1,300 | no: spot back above 1,300 in Dec 2025 | | 1.000 | n/a (hold, as predicted) |
| **Albemarle Atacama Dec 2025** | 17,000 → 16,000 | yes (≤ 14,700) | 9,000 / 17,000 = 0.53 | 0.941 | **0.095** |
| Albemarle Silver Peak Dec 2025 | hold 17,000 | yes | 0.53 | 1.000 | **0** |
| ioneer TRS 2026 | ≈ 12,390 → 15,702 | spot was **below** the deck: the rule predicts down, the deck went up | | 1.267 | n/a (re-anchoring to the 2025 consensus) |

### 5b. What the fit says

- **Trigger.** Every review in which the 52-week one-side test failed was a hold: Albemarle Dec 2021 (both products), Dec 2023 (both), Greenbushes Dec 2025, Pilbara Jun 2024. Every move came after the test passed, except two catch-ups of stale decks: ioneer 2026, which moved against spot, and Core 2024. A passed test does not guarantee a move: 4 of the 15 triggered rows in §5a held (ioneer 2023, Arcadium 2024, Thacker 2024, Silver Peak 2025). Those are study-cycle decks or second-year reviews. No clean threshold on the size of the gap was found: the Dec 2023 holds had a trailing ratio of 2.3-2.8, but the test had failed.
- **Lag (effective date minus crossing).** Up: forecaster ≈ 8 months (Roskill). Reserve and study decks 18-27 months: Thacker ≈ 18, Albemarle ≈ 20-21, Pilbara ≤ 27; Core ≈ 36 (study-driven). Down: Albemarle 12-13 months, Liontown and Core 16-18 months. Add 1.5-4 months from the effective date to publication for what a lender actually reads.
- **Step up.** w = 0.36-0.43 over four binding reviews (median **0.40**). Core's 0.76 is excluded as a stale-deck catch-up. The steps are ×2.0-2.5.
- **Step down.** Eleven triggered reviews give w = 0, 0, 0, 0, 0.017, 0.095, 0.146, 0.163, 0.308, 0.308, 0.344. The median of the eleven is **0.095** (mean 0.13); with the two spread pairs (0.23, 0.157; §9), thirteen values, it is **0.146**. The rule keeps **0.15**: it lies inside the sourced range 0-0.34, near the thirteen-value median, and a lower weight would widen the under-shoot the record check (§7) already shows against Albemarle's down-steps. The first year after the crossing is the largest (Albemarle 0.31-0.34); the second year and slow reviewers are near 0. The steps are 0 to -15 %, never more than -15 % in one review.
- **Asymmetry.** w_up / w_down ≈ 0.40 / 0.15 ≈ 2.7. On the evidence, a deck rises about twice as fast as it falls, in log terms, for the same trailing gap.

## 6. Table D: the conversion spread in the decks

| Deck pair (one source, one date) | SC6 | Li2CO3 | Spread @0.85, $/t Li (C) | Step | Grade |
|---|---|---|---|---|---|
| Albemarle 10-K Dec 2021 (Greenbushes / Atacama) | 650 | 10,000 | 53,248 − 27,409 = **25,839** | | A inputs, C (two assets; brine carbonate vs hard-rock feed) |
| Albemarle Dec 2022 | 1,500 | 20,000 | 106,496 − 63,251 = **43,245** | ×1.67 | A, C |
| Albemarle Dec 2023 | 1,500 | 20,000 | **43,245** | ×1.00 | A, C |
| Albemarle Dec 2024 | 1,300 | 17,000 | 90,522 − 54,818 = **35,704** | ×0.83 | A, C |
| Albemarle Dec 2025 | 1,300 | 16,000 | 85,197 − 54,818 = **30,379** | ×0.85 | A, C |
| Goldman before Sep 2024 → Mar 2025 | 1,150 → 1,185 | 15,500 → 15,965 | 34,042 → 35,042 | ×1.03 | B |
| Lithium Universe Sep 2024 → Feb 2026 | 1,170 | 20,970 | 62,300 throughout | ×1.00 | A |
| **Chinese tolling fee (the price of conversion)** | | | RMB 20-30k/t incl. VAT in 2021-22, 30k in 2024, 25k in 2025, 21k in Jul 2026 = **14,000-19,700**, flat across the cycle | none | A/B (R1 Table B) |
| Realised spot spread (R1 Table 3a) | | | 2024 points 21,500 and 16,300 (mean ≈ 18,900); 2025 points 12,800, 15,500, 11,900, 11,000 (mean ≈ 12,800) | | A/B inputs, C |

**Reading.** No source states a long-term conversion spread or tolling fee and revises it; the spread is not an object anyone revises. In each deck pair it is the difference of two separately revised product decks. In Albemarle's pair it rose 67 % with the 2022 up-step and fell 17 % and 15 % in 2024 and 2025. Measured against the realised spread of the trailing year, the 2024 and 2025 cuts fit w = ln(0.826) / ln(18,900 / 43,245) = **0.23** and ln(0.851) / ln(12,800 / 35,704) = **0.16**, the same down-weight as the product decks. The real conversion fee did not move at all. A lender's spread, revised by §7's rule on the realised spread history, therefore matches the evidence about as well as a spread derived from the two decks; the evidence cannot separate the two (open question 1).

## 7. Proposed rule (computable from the trailing price history)

**Grade C on A inputs.** Fitted on 20 reviews of 11 assets plus 4 forecasters; the trigger is exact on the Albemarle series; the weights are medians.

For each deck D_p (p = ORE, REFINED), with weekly spot s_p(t). The conversion spread is derived, D_REFINED − D_ORE / refine yield (option (a) of §11 Q1): no source revises a spread as its own series (§6), and in the model a spread revised on the realised spot spread followed a blockade's scarcity rent up four times after the shock (seed 1 malacca+scs: spread deck 51,000 → 202,000, REFINED spot max/start 27.8).

1. **Cadence.** Review once every 52 weeks. The real cadence is the annual reserve statement: 31 Dec (10-K/20-F) or 30 Jun (ASX).
2. **Trigger.** Revise only if all four 13-week means of s_p over the last 52 weeks are above D_p (up) or all four are below it (down). Otherwise hold. The record has two spot points a year, so the trigger was fitted at that resolution; on weekly spot a week or two across the deck in a boom would otherwise reset a year-long move, and lenders read quarterly averages, not weekly prints.
3. **Step.** In the model the ORE deck's factor applies to both decks of the pair (item 4). `D_p' = D_p × (mean(s_p over the last 52 weeks) / D_p)^w`, with **w_up = 0.40** (range 0.36-0.43) and **w_down = 0.15** (range 0-0.34). Implied bounds from the evidence: the up-step was ×2.0-2.5 at trailing ratios of 5.7-8.2; the down-step was never more than -15 %.
4. **One review for the pair; one step per crossing.** The ORE and REFINED decks move only together: when both are eligible (both trigger on the same side, and neither has already stepped for its crossing), each steps by its own mean; otherwise both hold. When the pair moves, both decks step by one factor, the ORE deck's `(mean52 ORE / D_ORE)^w`, so the derived spread scales with the deck level only: the record's pairs moved by near-equal factors (Albemarle Dec 2022 SC6 ×2.3 and carbonate ×2.0; FY2024 ×0.87 and ×0.85; Table D). Stepping REFINED on its own spot let the model's spot spread (100,000-150,000 against a real 13,000-19,000) into the deck: the spread rose above Table D's 62,300 and widened on down-steps (seed 2). A deck held after its step holds its partner: letting one deck step alone stepped ORE up 31 times after the malacca+scs closure against 3 REFINED steps and squeezed the derived spread to a median 5,169. The record's pairs moved together and in one direction in each statement (Albemarle FY2022 both up, FY2024 both down, holds in the same years; §3 reading 1; grade C for the same-direction reading). In the model, separate reviews let the ORE deck step down while the REFINED deck stepped up a year later, and the implied spread rose to 68,000 (seed 1, t520). A deck that has moved holds while spot stays on the side it moved towards; it moves again only after a review that finds spot on both sides of it. Every binding up-step in §5a was the only one of its boom, and the second reviews on the same side moved little or nothing (Silver Peak 2025 w 0, Atacama 2025 0.095, ioneer 2023 0). In the model, without this, a long boom stepped the REFINED deck up four reviews in a row (seed 1: 91,441 → 196,924, implied spread 89,000 against ≤ 62,300 in Table D).
5. **Event.** Each revision is logged with the old and new deck, the trailing mean and the reason (trigger side).

**What the rule leaves out (and why that is acceptable).**
- The forecasters' faster ≈ 8-month lag. The lender sees forecasts through the next study or reserve statement.
- Re-anchoring of stale decks to consensus against spot (ioneer 2026, Core 2024). In the model every lender reviews every year, so there are no stale decks.
- The near-term / long-term split (Liontown 2025, Elevra 2025). The model's deck is a single long-term number.
  *Tried and removed:* a sponsor priced the first two years after its decision on the split (the trailing 52-week mean, then 0.15 of the way to the anchor, from Liontown's FY2026–28 steps) and the anchor after. Every build lead in the model (120–329 weeks) ends after those two years, so no plant's output was ever priced on them: runs were bit-identical with and without it. It returns only if a class gets a build lead under two years.

**Check against the record (C).** Albemarle Greenbushes under the rule: Dec 2021 hold → Dec 2022 650 × 8.23^0.40 = **1,510** (actual 1,500) → Dec 2023 hold → Dec 2024 1,510 × (990 / 1,510)^0.15 = **1,418** (actual 1,300) → Dec 2025 hold (actual hold). Atacama: hold → 10,000 × 6.81^0.40 = **21,540** (20,000) → hold → 21,540 × (11,800 / 21,540)^0.15 = **19,680** (17,000) → 19,680 × (9,000 / 19,680)^0.15 = **17,500** (16,000). The rule gets every hold and every move right and the up-steps within 8 %. It under-shoots the down-steps by 9-16 %, because w_down = 0.15 sits near the middle of the range and Albemarle reviews at the top of the range (0.31-0.34).

**Today in the model (illustration, C).** SC6 spot has been above the ORE deck (1,350 SC6 = 48,400 $/t Li) since about Dec 2025, with a 2026 mean of ≈ 2,000. If it stays above, the trigger completes around Dec 2026 and the step is 48,400 × (2,000 / 1,350)^0.40 = **56,640 $/t Li** (SC6 ≈ 1,580). REFINED spot passed 17,000-19,000 LCE only in mid-2026, so no REFINED trigger before mid-2027. The real-world test: the Dec 2026 10-K and the Jun 2026 ASX reserve statements should show SC6 up-steps of +10-25 % for decks at 1,300-1,350.

## 8. One REFINED deck for refiner output and cell-plant input?

- **No lender deck exists for a cell plant** (R30b §5). The cell lender's revenue case is the offtake contract (AESC Douai, Renault 100 % of phase 1), and cell prices carry metal pass-through, so the lithium price largely cancels out of the cell plant's margin (R30b §5, B).
- **No sourced reason was found for a buyer's lender to use a different (higher) REFINED deck.** The general logic that a buyer's downside is a high input price belongs to a downside sensitivity, not to the base deck. No filing, facility document or textbook found in R30, R30b, R1 or this note states a buyer-side base deck.
- **The dispersion of sellers' decks on one date is ±20 %.** At Dec 2024 - Feb 2026: Albemarle 16,000-17,000, SQM optimistic ≈ 15,000, Goldman 15,965, ioneer 15,702 (2025-40 average), Lithium Universe 20,970, Thacker 24,000. The median of these seven is **16,000 LCE = 85,200 $/t Li**. The spread comes from who commissions the deck: promoters of standalone brine and clay projects sit high, producers' qualified persons and banks sit low. It does not come from buyer vs seller.
- **The refiner's output deck, 48,400 / 0.85 + 34,500 = 91,441 $/t Li = 17,170 LCE**, is 7 % above that median. `lenderDeck.REFINED` (101,000 = 19,000 LCE) is 19 % above it, because R30b's median leaned on Thacker (24,000) and Lithium Universe (20,970). R30b's own integrated-chain arithmetic gave 16,000-18,000 (R30b §3).
- **Answer:** one market, one deck. The evidence favours **REFINED = ORE deck / yield + conversion spread (≈ 91,400 today)** for both the refiner's output and the cell plant's input. Under §7, either both product decks are revised and the spread is derived, or ORE and the spread are revised and REFINED is derived (open question 1). Either way, one REFINED number serves both lenders.

## 9. Derivation (key arithmetic)

- **Spread @0.85.** 1 / (0.0279 × 0.85) = 42.167; 650 × 42.167 = 27,409; 1,500 × 42.167 = 63,251; 1,300 × 42.167 = 54,818. 10,000 / 0.1878 = 53,248; 20,000 / 0.1878 = 106,496; 17,000 / 0.1878 = 90,522; 16,000 / 0.1878 = 85,197.
- **w (selected).** Greenbushes 2022: ln(1,500 / 650) = 0.836; ln(5,350 / 650) = 2.108; w = 0.397. Atacama 2022: ln 2 = 0.693; ln 6.81 = 1.918; w = 0.361. Thacker: ln 5.675 = 1.736; w = 0.399. Pilbara: ln 2.466 = 0.903; ln 8.16 = 2.099; w = 0.430. Greenbushes 2024: ln 0.8667 = −0.143; ln 0.66 = −0.416; w = 0.344. Atacama 2024: ln 0.85 = −0.163; ln 0.59 = −0.528; w = 0.308. Atacama 2025: ln 0.941 = −0.061; ln 0.529 = −0.637; w = 0.095. Liontown UG: ln 0.917 = −0.087; ln 0.553 = −0.592; w = 0.146. Core 2025: ln 0.917 = −0.087; ln 0.586 = −0.534; w = 0.163.
- **Spread w.** 2024: ln(35,704 / 43,245) = −0.192; ln(18,900 / 43,245) = −0.828; w = 0.23. 2025: ln(30,379 / 35,704) = −0.162; ln(12,800 / 35,704) = −1.026; w = 0.157.
- **Short tons.** 1 metric t = 1.10231 short t; 11,238 $/st × 1.10231 = 12,388 $/t; 25,140 $/st = 27,712 $/t.
- **REFINED deck.** 48,400 / 0.85 = 56,941; + 34,500 = 91,441; × 0.1878 = 17,173 LCE. Median of {15,000, 15,702, 15,965, 16,000, 17,000, 20,970, 24,000} = 16,000; × (1 / 0.1878) = 85,197.
- **Rule check.** 8.23^0.40 = e^(0.40 × 2.108) = e^0.843 = 2.324 → 650 × 2.324 = 1,510. (990 / 1,510)^0.15 = e^(0.15 × −0.422) = 0.939 → 1,418. 6.81^0.40 = e^0.767 = 2.154 → 21,540. (11,800 / 21,540)^0.15 = e^(0.15 × −0.602) = 0.914 → 19,680. (9,000 / 19,680)^0.15 = e^(0.15 × −0.782) = 0.889 → 17,500. (2,000 / 1,350)^0.40 = e^(0.40 × 0.393) = 1.170 → 48,400 × 1.170 = 56,640 $/t Li; × 0.0279 = SC6 1,580.

## 10. What is weak

- **Trailing-year spot means are coarse.** SC6 means are midpoints of two USGS points (Jan, Nov), and the Pilbara and Liontown windows are mid-year, approximated from calendar years. A ±20 % error in the mean moves w by about ±0.1 for ratios near 0.6, and by ±0.05 for ratios of 6-8.
- **Sample.** Up-steps: four binding revisions, all from one boom (2021-22). Down-steps: eleven reviews, all from one bust (2023-25). The asymmetry could be specific to this cycle, which had a sharp spike and a long trough.
- **Reserve prices are not lender decks.** Every series here is a qualified person's reserve price, a study deck or a forecaster's figure. As in R30b, no lender has published its own case. The bridge is the facility term that the lender's model runs "off ... independent price forecasts" (R30b Table C, A).
- **Pilbara 2021 (588)** is a search excerpt (the page returned 403) with an unknown FOB/CIF basis; the Pilbara up-step w (0.43) rests on it. Liontown's 2020 PFS price is UNVERIFIED, so Roskill's own step size is unknown.
- **Mixed assets in the spread pairs.** Albemarle's pair combines brine carbonate (Atacama) with hard-rock feed (Greenbushes), so it is a deck pair, not a converter's case.
- **USGS re-statements** of the annual carbonate average (§1) change trailing ratios by up to 15 %.
- **Broker long-term revisions** (Macquarie, UBS) are excerpts without an old → new long-term pair.

## 11. Open questions

1. **Which two of the three are revised, and which is derived?** (a) ORE and REFINED by the rule, spread derived: closest to how the deck pairs are built (Table D), but the spread can swing (Albemarle +67 % / −17 %). (b) ORE and spread by the rule, REFINED derived: keeps the 34,500 as an explicit, logged parameter, and the spread's own down-weight (0.16-0.23) is sourced. The evidence fits both; *Resolved: (a), see §7.*
2. **One w_down or a decaying one?** The first year after the crossing has w ≈ 0.31-0.34 and later years ≈ 0-0.15. A single 0.15 is kept (median 0.095 of the eleven reviews, 0.146 of thirteen with the spread pairs); a decay adds a parameter on eleven points.
3. **Lags at the start of a run.** The rule needs 52 weeks of spot history at t0. The model starts in end-2026, so it needs the 2025-26 spot path seeded (R-D/R1 points) or a first review no earlier than week 52. *Resolved: first review at week 52.*
4. **Spread floor.** Under option (a), large ORE up-steps can push the derived spread below the tolling fee (14,000-19,700). No source shows a deck pair with a spread below 25,800 (Albemarle 2021), so a floor at the tolling fee is defensible but is an assumption. *Resolved: the engine floors the derived spread at 0, not at the tolling fee; below it a refiner's deck margin is simply negative.*
5. **Initial REFINED value.** If REFINED becomes 91,400 at t0, `lenderDeck.REFINED` and its SourceNote change: a bible change, not made here. *Resolved: 91,441 at t0, then revised on spot REFINED.*

## Sources

- [S1] USGS Mineral Commodity Summaries 2024, Lithium. https://pubs.usgs.gov/periodicals/mcs2024/mcs2024-lithium.pdf (fetched). A.
- [S2] USGS MCS 2022, Lithium. https://pubs.usgs.gov/periodicals/mcs2022/mcs2022-lithium.pdf (fetched). A.
- [S3] USGS MCS 2023, Lithium. https://pubs.usgs.gov/periodicals/mcs2023/mcs2023-lithium.pdf (fetched). A.
- [S4] USGS MCS 2025, Lithium. https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-lithium.pdf (fetched). A.
- [S5] USGS MCS 2026, Lithium. https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf (fetched). A.
- [S6] Albemarle 10-K FY2021, filed 22 Feb 2022, Item 2 (mineral resources and reserves). https://www.sec.gov/Archives/edgar/data/915913/000091591322000027/alb-20211231.htm (fetched). A.
- [S7] Albemarle 10-K FY2022, filed Feb 2023. https://www.sec.gov/Archives/edgar/data/915913/000091591323000039/alb-20221231.htm (fetched). A.
- [S8] Albemarle 10-K FY2023, filed 15 Feb 2024. https://www.sec.gov/Archives/edgar/data/915913/000091591324000016/alb-20231231.htm (fetched). A.
- [S9] Albemarle 10-K FY2024, filed 12 Feb 2025. https://www.sec.gov/Archives/edgar/data/915913/000091591325000026/alb-20241231.htm (fetched). A.
- [S10] Albemarle 10-K FY2025, filed 11 Feb 2026. https://www.sec.gov/Archives/edgar/data/915913/000091591326000018/alb-20251231.htm (fetched). A.
- [S11] Business News, "Pilbara Minerals more than doubles lithium reserves", 22 Aug 2016. https://www.businessnews.com.au/article/Pilbara-Minerals-more-than-doubles-lithium-reserves (fetched). B.
- [S12] Australian Resources & Investment, "Pilbara Minerals grows ore reserves ahead of expansion", 6 Oct 2021. https://www.australianresourcesandinvestment.com.au/2021/10/06/pilbara-minerals-grows-ore-reserves-ahead-of-expansion/ (search excerpt; HTTP 403). B, weak.
- [S13] Pilbara Minerals, "55Mt increase in Ore Reserves to 214Mt", ASX 24 Aug 2023. https://announcements.asx.com.au/asxpdf/20230825/pdf/05t1gfmwpl7xdz.pdf (fetched). A.
- [S14] Liontown, Kathleen Valley DFS, ASX 11 Nov 2021. https://announcements.asx.com.au/asxpdf/20211111/pdf/452v4dtgf2cs05.pdf (fetched). A.
- [S15] Liontown FY24 Annual Report, ASX 27 Sep 2024. https://announcements.asx.com.au/asxpdf/20240927/pdf/068f6tshlqzn6d.pdf (fetched). A.
- [S16] Liontown Mineral Resources and Ore Reserves update, ASX 25 Sep 2025. https://announcements.asx.com.au/asxpdf/20250925/pdf/06pn2bqcdx2f5j.pdf (fetched). A.
- [S17] Core Lithium 2021 Annual Report, ASX 21 Sep 2021. https://www.asx.com.au/asxpdf/20210921/pdf/450pys2gmpjjy5.pdf (fetched). A.
- [S18] Core Lithium 2025 Annual Report, ASX 26 Sep 2025 (Table 8 and Table 9, Ore Reserves 2025 and 2024). https://announcements.asx.com.au/asxpdf/20250926/pdf/06pq5syzlldfx8.pdf (fetched). A.
- [S19] Piedmont Lithium 10-K FY2023, filed 29 Feb 2024. https://www.sec.gov/Archives/edgar/data/1728205/000172820524000034/pll-20231231.htm (fetched). A.
- [S20] Piedmont Lithium 10-K FY2024, filed 26 Feb 2025. https://www.sec.gov/Archives/edgar/data/1728205/000172820525000047/pll-20241231.htm (fetched). A.
- [S21] Arcadium Lithium 10-K FY2023, filed 29 Feb 2024. https://www.sec.gov/Archives/edgar/data/1977303/000197730324000008/lthm-20231231.htm (fetched). A.
- [S22] Arcadium Lithium 10-K FY2024, filed 27 Feb 2025. https://www.sec.gov/Archives/edgar/data/1977303/000197730325000006/lthm-20241231.htm (fetched). A.
- [S23] SQM 20-F FY2021-FY2025 (filed 26 Apr 2022, 26 Apr 2023, 30 Apr 2024, 24 Apr 2025, 22 Apr 2026). https://www.sec.gov/Archives/edgar/data/909037/000157587222000320/sqm-20211231.htm, .../000155837023006738/sqm-20221231x20f.htm, .../000090903724000033/sqm-20231231.htm, .../000090903725000020/sqm-20241231.htm, .../000090903726000023/sqm-20251231.htm (all fetched). A.
- [S24] Lithium Americas Annual Information Forms FY2019 (13 Mar 2020), FY2020 (2 Mar 2021), FY2021 (15 Mar 2022), 40-F exhibits. https://www.sec.gov/Archives/edgar/data/1440972/000156459020010927/lac-ex991_13.htm, https://www.sec.gov/Archives/edgar/data/1440972/000156459021010388/lac-ex991_17.htm, https://www.sec.gov/Archives/edgar/data/1440972/000119312522079625/d281349dex991.htm (fetched). A.
- [S25] ioneer, Technical Report Summary of the Rhyolite Ridge Lithium-Boron Project (WSP), 20-F exhibit 15.4, 2023. https://www.sec.gov/Archives/edgar/data/1896084/000114036123049907/ef20011049_ex15-4.htm (fetched). A.
- [S26] ioneer, Rhyolite Ridge S-K 1300 Technical Report Summary dated 25 Apr 2026, 20-F exhibit 15.11. https://www.sec.gov/Archives/edgar/data/0001896084/000114036126017853/ef20070398_ex15-11.htm (fetched). A.
- [S27] Livent 10-K FY2022, filed 24 Feb 2023. https://www.sec.gov/Archives/edgar/data/1742924/000174292423000009/lthm-20221231.htm (fetched). A.
- [S28] Macquarie Aug 2022 upgrades: Stockhead (https://stockhead.com.au/?p=233916, 404 when fetched) and marketindex, via search excerpts. B, excerpt.
- [S29] Stockhead, "Eye on Lithium: UBS sticks knife into lithium earnings", 18 Apr 2023. https://stockhead.com.au/resources/eye-on-lithium-ubs-sticks-knife-into-lithium-earnings (fetched). B.
- [S30] UBS 2024 cuts: investing.com "UBS cuts lithium prices forecast on weak EV demand" and marketindex "Morgan Stanley, JPMorgan and UBS warn of more pain for lithium stocks" (403), via search excerpts. B, excerpt.
- Prior notes used as inputs: R30b `docs/data/lithium-2026-lender-price-deck.md` (Table A-C, §5), R1 `docs/data/lithium-2026-conversion-spread.md` (Tables A, B, 3a), R-D `docs/data/lithium-2026-prices-trade-finance.md` (§1 spot).
