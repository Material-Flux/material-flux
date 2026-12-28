# How car and storage makers buy cells, 2020-23

Purpose: source `marketCore.demandLag`, the weeks over which a region's cell buyers smooth the delivered price they plan
their purchases on (Sim.priceFactor), and check the cell market's price formation against the record.
Grades: A = primary filing or statistics read; B = trade press or a filing quoted by it; C = derived here from A/B inputs.

## 1. Volumes are committed for a contract period, ahead of it

| Buyer, seller | Term | What is fixed | Source, grade |
|---|---|---|---|
| Tesla, Panasonic (Gigafactory Nevada 2170 cells) | 1 Apr 2020 - 31 Mar 2023 | pricing; Panasonic's production capacity commitments and Tesla's purchase volume commitments over the first two years | Tesla 8-K, 10 Jun 2020 (A) |
| Tesla, Panasonic (cells made in Japan) | 1 Oct 2020 - 31 Mar 2022 | pricing, production capacity commitments, purchase volume commitments, planned investments | Tesla 8-K, 29 Dec 2020 (A) |
| Tesla, CATL | Jan 2022 - Dec 2025 | pricing agreement for cell supply | Electrek, 28 Jun 2021, on the CATL filing (B) |
| Lion Electric, cell supplier | four years from 2023 | 39 M cells over calendar 2023-24 in escalating yearly volumes; 2025-26 volumes still to agree | Lion Electric 40-F FY2022, annual MD&A (A) |
| Ford | 2022 | "100 %" of the annual cell capacity for its end-2023 EV run rate secured in advance | S&P AutoTechInsight, 2022 (B) |
| GM | Jul 2022 | binding agreements for all battery raw material for 1 M units of annual North American EV capacity in 2025 | Fastmarkets, Jul 2022, quoting GM's CEO (B) |
| CATL's 2023 offer to Chinese carmakers | 2023-25 | half of the cells' lithium settled at 200 000 CNY/t LCE for three years, against a commitment of up to 80 % of their cells from CATL | Mysteel; pv magazine, Feb 2023 (B; terms reported, not confirmed by CATL) |

Reading (C): a carmaker buys cells on a volume plan fixed for one to two years or longer, signed before the period starts,
so the cells it takes in a given week were planned on prices of months to a year or more earlier. With commitments
renewed at staggered dates across buyers, the mean age of the plan a region buys on is half the term (26-52 weeks for
one- to two-year terms) plus the lead between signing and the period's start. Not found: a source that gives a
distribution of terms or of the lead; storage integrators' framework agreements (annual tenders in China) are reported,
their terms not read here.

## 2. Prices follow the lithium index by formula, about a quarter behind

- LG Energy Solution, Apr 2022: a cost pass-through mechanism on lithium, nickel and cobalt, to be widened to copper,
  aluminium and manganese; Q2 2022: profit dipped on "the time gap" between the materials cost rise and its application to
  selling prices (LGES releases; energy-storage.news, B).
- CATL raised cell prices about 40 % in 2022 on a about 40 % rise in material costs, passed on to carmakers (Yicai, B).
- BNEF battery price survey, Dec 2022: average pack price +7 % to 151 $/kWh, the first rise since 2010; LFP packs +27 %;
  EV cells 115 $/kWh (A for the survey's figures as published by BNEF).

The model's cell market already carries this: its anchor is the merit-order cost with lithium at the 13-week REFINED-CN
mean (w.PRODUCT = 1), so lithium reaches the cell price one quarter behind. What the record lacks is a scarcity
rent of several times that cost: in 2022 cell prices rose 20-40 % in the year (CATL, LFP packs), not 3x in a quarter.

## 3. Demand did not fall on the price

Global electric car sales 2022: about 10 million, +55 % on 2021 (IEA, Global EV Outlook 2023, A), in the year cell and
pack prices rose. A demand curve that re-plans on a quarter's price (`demandLag` 13 weeks, the earlier unsourced value)
gave on the R4 surge arm +34 % of the regions' demand in 16 weeks after a cell-price dip and -44 % in the
next 12 weeks; the record has no such swing in cell purchases.

## 4. Value: `marketCore.demandLag` = 52 weeks (C)

26-52 weeks from §1's terms, plus the lead before the period; the engine smooths exponentially (mean age = the lag). The
upper end: at 13 or 26 weeks the regions' plan follows the cell market's own 13-week price formation closely enough to
oscillate against it (R4 test runs, seeds 1 / 2: REFINED-CN 20-week max / min 4.4 / 6.3x at 13 weeks, 2.0 / 2.0x at 26,
2.1 / 2.2x at 52; cn-market 2.9 / 3.8x, 2.0 / 1.9x, 1.7 / 1.7x). `demandSR` 0.1, the short-run response around the plan,
is unchanged (§3: purchases follow the plan within it).
