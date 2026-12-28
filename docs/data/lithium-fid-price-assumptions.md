# Lithium: the price a mine's study or FID assumed, against spot at its date (research note)

Research date: 2026-11-26. Question: when a sponsor decided on a mine, how much did its appraisal price weigh the
long-term deck against the spot price? (`investment.mineSpread.weight` is the share of the model's margin that is the
node's realised ORE netback, the remainder is the anchors' deck margin; the model set 0.5, "no source splits deck from
spot".) Ratios are study price / spot at the date. FOB vs CIF differs by about US$30/t and is ignored. All prices are
US$/t of SC6 unless the row says otherwise.

Grades: A = primary filing opened; B = company release or news report read, one hop from the filing; C = derived or
a customs unit value used as spot (lags the market by 1-3 months); UNVERIFIED = not found.

## 1. Table: the price assumed at a mine decision or its study, against spot

| # | Project, decision (date) | Price assumed | Spot at the date | Ratio | Source | Grade |
|---|---|---|---|---:|---|---|
| 1 | Mt Holland, FID (17 Feb 2021), LiOH per t | 14,074 first 10 years (2018 PFS, the last published; the FID release states no price) | 9,709 (KR CIF hydroxide unit value, Feb 2021) | 1.45 | Argus 1813257 (https://www.argusmedia.com/pt/news/1813257-ore-reserve-underpins-mt-holland-li-project); Wesfarmers FID release (https://www.wesfarmers.com.au/util/news-media/article/2021/02/17/mt-holland-lithium-project-final-investment-decision, fetched, no price); `lithium-balance-2015-2026-prices.csv` | C |
| 2 | Finniss, FID (30 Sep 2021) | 743 FOB LOM average (DFS cited in the FY21 report, 21 Sep 2021) | 754 (AU export unit value, Sep 2021, lags); about 1,000 market | 0.74-0.99 | Core FY21 annual report (https://www.asx.com.au/asxpdf/20210921/pdf/450pys2gmpjjy5.pdf, fetched); `lithium-2026-deck-revisions.md` Table A; CSV | A / C |
| 3 | Kathleen Valley, DFS (11 Nov 2021) | 1,392 FOB LOM weighted (Roskill 2024-41); reserve at 740 | 1,822 (Platts 3-month average) | 0.76 | ASX 11 Nov 2021 (https://announcements.asx.com.au/asxpdf/20211111/pdf/452v4dtgf2cs05.pdf, fetched) | A |
| 3b | Kathleen Valley, FID (29 Jun 2022) | no price stated in any release found (capex A$473 M -> 545 M; Ford offtake and A$300 M debt); the DFS deck is the last published | about 7,000 (PLS auction 29 Jun 2022, row 8) | 0.20 if the DFS deck stood | Argus 2884610; pv-magazine-australia 1 Jul 2022 (search results, not opened) | UNVERIFIED |
| 4 | Goulamina, DFS update (6 Dec 2021; FID Jan 2022) | 1,250 real years 1-5, 900 after; LOM 978 | 2,000-2,300 "at the time of writing" | 0.45 (years 1-5: 0.58) | ASX 6 Dec 2021 (see `lithium-2026-lender-price-deck.md` Table A) | A |
| 5 | Allkem James Bay, feasibility study (Dec 2021; not an FID) | 1,001 per t of 5.6 % concentrate | 2,000-2,300 (row 4's quote, same week) | 0.47 | Allkem December 2021 quarterly (https://www.yahoo.com/now/december-2021-quarterly-activities-report-070700569.html, search result); Yahoo Finance feasibility release (https://au.finance.yahoo.com/news/james-bay-lithium-project-feasibility-064700123.html) | B |
| 6 | Greenbushes, reserve statement (31 Dec 2021; CGP3 followed) | 650 CIF | about 2,300 | 0.28 | Albemarle 10-K FY2021 (`lithium-2026-deck-revisions.md` Table A) | A |
| 7 | North American Lithium, restart PFS (May 2022; restart approved 28 Jun 2022) | 1,242 (pre-tax IRR 140 %) | 6,625 (Fastmarkets, as quoted) | 0.19 | Stockhead (https://stockhead.com.au/resources/monsters-of-rock-sayona-and-piedmont-approve-110-million-plan-to-restart-canadian-lithium-mine-amid-price-boom, search result, one secondary report); Piedmont 8-K (https://www.sec.gov/Archives/edgar/data/1728205/000114036122024225/brhc10039107_ex99-1.htm, not opened); offtake collar US$500-900 | B |
| 8 | Pilgangoora P680, FID (29 Jun 2022) | no price in the release (A$297.5 M, funded from cash and debt); the last published reserve deck is 588 (Oct 2021) | 7,017 (the release's own BMX auction, SC6.0 CIF China) | 0.08 (588 / 7,017) | PLS release 29 Jun 2022 (https://minedocs.com/23/Pilbara_Minerals-PR-6292022.pdf, fetched); `lithium-2026-deck-revisions.md` | A (spot), UNVERIFIED (deck) |
| 9 | Greenbushes, reserve (31 Dec 2022) | 1,500 CIF | about 5,800 | 0.26 | Albemarle 10-K FY2022 (Table A of the deck-revisions note) | A |
| 10 | Thacker Pass, FS (Nov 2022) and GM investment (31 Jan 2023), Li2CO3 per t | 24,000 flat, "Q3 2022 long-term ... price outlook from a leading industry market consultant"; sensitivities 18,000 / 30,000 | 67,000 (China CIF, Nov 2022) | 0.36 | LAC FY2022 report (https://www.sec.gov/Archives/edgar/data/1440972/000119312523088471/d440457dex993.htm, fetched); LAC 31 Jan 2023 release (https://s203.q4cdn.com/835901927/files/doc_news/2023/01/nr_20230131b.pdf, search result); CSV | A |
| 11 | Pilgangoora P1000, FID (29 Mar 2023) | Benchmark 4Q22 "pricing linked" forecasts, AUD 0.74 / 0.75; no US$/t value in the release (payback within 12 months of first ore) | 4,900-5,800 (Fastmarkets SC6 CIF China, 16 Mar 2023) | n/a | Global Mining Review 30 Mar 2023 (https://www.globalminingreview.com/mining/30032023/pilbara-minerals-board-approves-fid-for-lithium-project-expansion/, fetched); Fastmarkets (https://fastmarkets.com/insights/australian-miner-completes-first-sale-spodumene-concentrate, search result) | A (deck is a forecast) |
| 12 | Pilgangoora, reserve (30 Jun 2023, "from the P1000 FID studies") | 1,450 CIF | 2,500-3,500 | 0.41-0.58 | ASX 24 Aug 2023 (Table A of the deck-revisions note) | A |
| 13 | P2000, PFS (21 Jun 2024) | 1,500 CIF real; NPV8 positive at 1,000 flat | 960 | 1.56 | ASX 21 Jun 2024 (`lithium-2026-lender-price-deck.md` Table A) | A |
| 14 | Thacker Pass, reserve (31 Dec 2024), Li2CO3 | 24,000 unchanged | about 9,300 | 2.6 | LAC 8-K (`lithium-2026-lender-price-deck.md` Table A) | A |
| (15) | Liontown Kathleen Valley expansion FID (2026; outside the window) | 1,495 long-term SC6, AUD 0.73 | about 1,900-2,180 (Jul-Sep 2026) | 0.69-0.79 | Business News Today / Mining Weekly 2026 (search results, not opened); R1 Table 3a for spot | B |

Rows 1-14 are 2016-2024 decisions or their study dates: 12 carry a numeric study price (rows 1-7, 9, 10, 12-14); rows 3b, 8
and 11 are FIDs that state none. Not found: Sigma Lithium's Grota do Cirilo phase 1 and 2 price deck (the
2019 FS used 733 CIF; the May 2022 phase 2-3 study quotes a "sustainable lithium" price I could not map to SC6;
the 2024 phase 2 FID release, US$100 M from cash, states none that I found); Mt Holland's FID price; Wodgina's 2022
restart (MinRes / Albemarle: no deck found); Arcadia's and Bikita's Chinese board approvals (no price in the filings).

## 2. Reading

1. **Studies price the deck, not the spot.** In the boom (rows 4-10) the study price was 0.08-0.47 of spot, while spot
   was 2-7 times it (Finniss and Kathleen Valley's DFS, written before spot ran away, 0.74-0.99); in the bust (rows 13-14) it was 1.6-2.6 times spot. The ratio moves with the cycle, which a
   price that averaged in spot would not allow: a study price that is `w` deck plus `(1 - w)` spot cannot fall below
   `(1 - w)` of spot.
2. **Bound on the spot weight.** Taking the deck as zero in the worst case, each boom row gives a lower bound
   `w_deck >= 1 - ratio`: NAL 0.81 (B), Greenbushes 2022 0.74, Greenbushes 2021 0.72 (A), Thacker 0.64 (A),
   Goulamina 0.55, James Bay 0.53, Kathleen Valley DFS 0.24. The tightest A-grade bound is 0.74 (spot weight
   <= 0.26), the tightest of all is 0.81 (spot weight <= 0.19, one secondary source). The test does not exclude a
   spot weight of 0.5: it **rejects** it: seven of the nine boom rows (rows 2-10) lie below the 0.5 of spot that a half-spot price
   would give at least.
3. **Point estimate.** The study price is itself the published deck (Roskill, Benchmark, a consultant's outlook), so
   `w_deck = 1`, spot weight 0, is the value the rows fit with no residual. No row shows a spot component.
4. **Do sponsors read a deck that lags spot?** Yes, for what they published. The decks stepped late (x2.0-2.5,
   18-27 months after spot crossed them: `lithium-2026-deck-revisions.md` §2) and the P1000 FID reads a forecast
   series, not a spot print. Table M of `lithium-2026-plant-leadtime-finance.md` (decisions kept coming in 2023 at
   about 0.2 of 2020 output per half-year while spot fell 70 %) is what a deck-only reading predicts.

## 3. What is weak

- A study price is what is published to lenders and the market. A board's internal case can differ (the Kathleen Valley
  DFS also ran a spot case, NPV much higher; Thacker published -25 % and +25 % only). No board paper was found.
- The row dates are the study or reserve date, not always the FID: Kathleen Valley's DFS is seven months before its
  FID, Finniss's DFS two years. Rows 3b, 8 and 11 have no stated deck at the FID itself.
- Spot differs by source: rows 1-2 use customs unit values (lag); the market quote for Sep 2021 is about 1,000.
- Row 7's spot (6,625) and price (1,242) come from one secondary article; the NAL bound 0.81 rests on it.
- Chinese group builds (Arcadia, Bikita, Sabi Star, Yichun lepidolite) are not in the table: no price assumption is
  published. They are the sponsors the 0.5 spot weight was meant for (group cash); this note does not cover them.
