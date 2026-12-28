# Research reports

The reports behind the starting numbers of Material Flux: every figure with its source, its grade
and the arithmetic. The world bible (`src/worldbible/`) and the app's *data & sources* panel cite
them by path, and by the short labels below.

| Label | Report |
|---|---|
| R | `docs/research/notes/real-world-2026.md`: the chain at the end of 2026 |
| R-A | `lithium-2026-mining.md`: mining |
| R-B | `lithium-2026-conversion-cells.md`: chemical conversion and cell making |
| R-C | `lithium-2026-demand-recycling.md`: demand, stock in use, end of life, recycling |
| R-D | `lithium-2026-prices-trade-finance.md`: prices, trade, transport, finance |
| R-E, credit note | `lithium-2026-credit-working-capital.md`: credit and working capital |
| R1 | `lithium-2026-conversion-spread.md`; inside the offtake note, R1 is that note itself |
| R30 | `lithium-2026-plant-leadtime-finance.md`: permits, build time, funding |
| R30b | `lithium-2026-lender-price-deck.md`: lenders' long-term prices |
| R32 | `lithium-2026-price-indices.md`: price indices and seller premiums |
| R37 | `lithium-2026-battery-penalties.md`: fines for recycled content |
| R37b, offtakes note | `lithium-2026-recycled-offtakes.md`: recycled-lithium contracts |
| R37c | `lithium-2026-recycled-content-method.md`: how the EU rule counts recycled content |
| R56 | `lithium-2026-collection-mandates.md`: collection rates and who pays |
| R75 | `lithium-2026-conversion-spread.md` |
| C, balance note | `lithium-balance-2015-2026.md`: supply and use, 2015–2026 (C alone as a grade means *derived*) |

`[S1]`, `[S2]` … are numbers in the source list of the report named beside them; without a report
name they are those of R.

**Grades.** A: a primary source was read. B: a secondary source, or a primary one seen through a
search excerpt. C: derived, with the arithmetic shown. *Assumption*: no source was found.

**Words.** *Bible* or *world bible*: the parameter files in `src/worldbible/`. *Engine*: the
simulation in `src/sim/`. *Deck*: a long-term price used to appraise a project. *t0*: the start of
the simulation, 1 January 2027. *Seed*: the number that fixes a run's random draws. R1 to R5 and P5
with a letter (P5a, P5b) name tests of the model against real episodes, such as R4, the 2021–23
price surge. A *check run* runs all such tests and the model's own consistency checks on one or two
seeds; "OK" and "FAIL" count the results. *Unchanged model*: the version before the change under test.

The reports are working notes. Several were written against earlier versions of the model, so a
proposal in a report is not always what the model uses today; the parameter files hold the current
values.
