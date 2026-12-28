# Cell plants' learning curve

Purpose: source `learning.cellmaker` `{ rate, q0 }`, Wright's law on a cell plant's opex
(`Sim.learningFactor`, the mechanism the recyclers already use). Every doubling of the world's
cumulative cell output cuts the class's opex by `rate`; `q0` is the cumulative output to t0
(end-2026), in t Li at the model's 0.10 kg Li/kWh.
Grades: A = primary paper or statistics read; B = trade press or a source quoted by it; C =
derived here from A/B inputs.

## 1. What the model learns

`firms.cellmaker.*.unitCost` is all non-lithium cost per t Li in cells (option B, R-B §6b):
(regional cell price − lithium ≈ $6/kWh) x 0.9 / 0.0001 t Li/kWh, i.e. cathode and anode
materials other than lithium, electrolyte, separator, casing and conversion. The lithium the
cell holds is bought as REFINED and is not learned. `costOf` applies the factor to that whole
unitCost, so the merit curve's cell c_marg, the fixed cost F and every per-tonne decision
of a cell plant read it.

## 2. Rate: 0.19 (A source, B as applied)

| Item | Value | Source, grade |
|---|---|---|
| All Li-ion cell types, real price per kWh vs cumulative market size in energy (MWh), 1992–2016 | **18.9 %** per doubling (σ 0.013) | Ziegler & Trancik 2021, *Energy Environ. Sci.* 14, 1635, Table 1 (A, read) |
| Same, vs cumulative number of cells | 20.4 % (cylindrical 24.0 %) | same (A) |
| With energy density in the service measure | 27 % (cylindrical 31 %) | same, abstract (A) |
| Previously published Li-ion cell learning rates | 14–30 %, mean 20.7 %, median 19.0 % | same, §4 (A) |
| Pack prices | −93 % since 2010 ($1 474 → $108/kWh, real 2025 $); cells $74/kWh in 2025 | BNEF survey, Dec 2025 (B) |
| Learning per doubling of cumulative production | ≈ 19 % from 1998 on | Our World in Data (B, on the same data) |

The model's cumulative output is in t Li, proportional to kWh at the fixed 0.10 kg Li/kWh, so
the energy-basis 18.9 % is the matching estimate. The rate is measured on the cell price, the
model learns the non-lithium cost. Over 1992–2016 lithium was about 1–3 % of the cell price
(≈ 0.15 kg Li/kWh x 5.3 kg LCE per kg Li at ≈ 5 000 $/t LCE ≈ $4/kWh, against $200–2 000/kWh),
so the price rate is the non-lithium rate to within a point (C). Materials and conversion learn
together in that rate: conversion alone is ≈ 20–30 % of cell cost (BCG 2025, R-B §3), and most
of the materials' fall per kWh came from energy density (Ziegler, Song & Trancik 2021, R&D the
largest share of the cost change; search excerpt, B). No source separates a conversion-only rate; the model does
not need one, because its unitCost is the whole non-lithium cost.

**0.19**, range 0.15–0.24 (Kittner 15 %, cylindrical 24 %).

## 3. q0: 820 000 t Li (C)

| Item | Value | Source, grade |
|---|---|---|
| Cumulative Li-ion production by end-2023 | 27 million x the 130 kWh of 1991 ≈ **3.5 TWh** | Our World in Data, "Battery prices have fallen…" (B) |
| 2024 | EV batteries > 950 GWh (IEA GEVO 2025, A) + storage ≈ 194 GWh (R-C §2.2, C) + portables ≈ 80 → **≈ 1.2 TWh** | C |
| 2025 | deployed **1 592 GWh** (EV 1 182 + storage 330 + portables 80) | R-C, balance note (A/C) |
| 2026 | the model's own end-2026 deployment, world.demand2026 3 612.8 t/wk x 52 = **1 879 GWh** | bible (C) |
| **Sum to end-2026** | **≈ 8.2 TWh x 100 t Li/GWh ≈ 820 000 t Li** | C |
| Cross-check to end-2025 | EV 2015–25 4 343 GWh (IEA EV API, R-C §2.1) + storage ≈ 750 (R-C §2.2) + portables ≈ 1 000 (≈ 80 GWh/yr, 1991 on, D) ≈ 6.1 TWh, against 6.3 above | C |

Basis: deployment, not production. The model's cell output is calibrated on deployment
(world.demand2026; cells produced ran ≈ 1.5x end use in H1 2026, not carried), so the run's
cumulative output grows from a deployment-basis q0. A ± 10 % q0 moves the factor after 17 years
by about ± 3 %.

## 4. What the engine does with it (no new mechanism)

- `learningFactor('cellmaker')` = (1 − 0.19)^log2(1 + cumulative cell output in the run / q0);
  the frozen-driver P0 world holds it at 1.
- It flows into the cell market's merit curve (Core c_marg reads `opex`, i.e. `costOf`), the
  band readings, the fixed cost F and the sponsor's opex in a new plant's appraisal.
- Also: the cell markets' Pe and the sponsor's price learn too, on the conversion part only,
  lf (P0 − Li0) + Li0, Li0 = REFINED-CN's P0 / make yield (`Core.cellP0`). Before it, a sponsor set its learned opex
  against the t0 margin and the cell Pe stayed P0 x the lithium deck on the whole cell (cn-market 52-week P / Pe 0.33).
- And: a cell plant's capex per t/tick learns too, `capexRate` 0.17 on the same cumulative
  output (§6), applied in `Sim.capexOf`.

## 5. Measured (check runs on two seeds: no learning / rate 0.19 / rate 0.15)

Checks 146 OK / 138 OK 8 FAIL / 142 OK 4 FAIL. Forward demand trend 2028–31 10.15 / 14.84 / 14.10 %/yr (IEA 10.3–15.2);
long-run max cell P / P0 cn 1.38 / 1.05 / 1.08, us 2.16 / 1.59 / 1.34. Checks failing at 0.19: CN cash margin,
utilisation, R3-a, weeks at the cover ceiling (row-market), cell price over anchor (P / Pe), P5b, long-run entry (recyclers), the zero-opex extreme
test; at 0.15 the first four less utilisation.
With learned prices (learned Pe and sponsor price, 0.19): 140 OK, 6 FAIL; trend 14.23 %/yr; cn 1.04, us 3.02 max P / P0;
failing the cash margin (26.0 %), utilisation (max 0.70), weeks at the cover ceiling, cell price over anchor (P / Pe), P5b, the zero-opex extreme test. Learned margins
against unlearned capex leave cell build behind demand.

## 6. Capex rate: 0.17 (B data, C rate)

| CATL China cell project | Date | RMB bn / GWh | RMB M per GWh | World cumulative Li-ion output then, GWh | Source, grade |
|---|---|---|---|---|---|
| Huxi (IPO prospectus) | Nov 2017 | 9.86 / 24 | 411 | 600 (end-2017) | MarkLines FY2018 report on the prospectus (B) |
| Luoyang, four phases | Sep 2022 | 28 / 120 (32 in a later report) | 233 (267) | 2 457 (end-2022) | Gasgoo; SMM; Bloomberg 28 Sep 2022 (B) |
| Times Changan, Chongqing | Jan 2026 | 5.5 / 25 | 220 | ≈ 6 300 (end-2025) | SMM, iChongqing (B) |
| Its expansion | Oct 2026 | 5.0 / 25 | 200 | ≈ 7 300 | electrive, 15 Oct 2026 (B) |

Cumulative output: OWID "Battery price vs cumulative production" (Way 2026 on Ziegler & Trancik, BNEF, Avicenne; read as
CSV), with 2024–25 as §3. Per doubling (C): 2017 -> Jan 2026 (220 / 411)^(1 / log2(6 300 / 600)) = 0.832; to Oct 2026
0.819; 2017 -> 2022 0.756. Nominal RMB; China's CPI adds about 2 points. **0.17**, range 0.17–0.24. One maker, one
country; Western plant capex rose 2023–25 (Thunder Said Energy, R-B §3). The model applies the factor to every region.
The same series confirms the price rate: cell price 259 -> 111 $/kWh (2024 $) over 468 -> 3 511 GWh, 2016–2023, ≈ 25 %
per doubling, above the 0.19 used.

## Sources

- Ziegler, M.S., Trancik, J.E., "Re-examining rates of lithium-ion battery technology
  improvement and cost decline", *Energy Environ. Sci.* 14, 1635–1651 (2021);
  https://arxiv.org/pdf/2007.13920 (read).
- Our World in Data, "Battery prices have fallen", https://ourworldindata.org/battery-price-decline (read).
- BloombergNEF, "Lithium-ion battery pack prices fall to $108 per kilowatt-hour…", 9 Dec 2025;
  Energy-Storage.News on the same survey (cells $74/kWh).
- IEA, Global EV Outlook 2025, Electric vehicle batteries,
  https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries (search excerpt).
- R-B `lithium-2026-conversion-cells.md`, R-C `lithium-2026-demand-recycling.md`,
  `lithium-balance-2015-2026.md`.
- Our World in Data, "Battery price vs cumulative production" (CSV), https://ourworldindata.org/grapher/battery-price-vs-cumulative-production.
- CATL project costs: MarkLines, CATL business report FY2018; Gasgoo and SMM on the Luoyang base; SMM / iChongqing (Jan 2026)
  and electrive (15 Oct 2026) on the Times Changan base (search excerpts, B).
