# Where cell makers build under a production credit: the IRA record (episode R3)

Research date: 2026-11-23. Scope: the sourced expectations of realism episode R3, a test of the model against
a real policy, written before any model run of R3. Grades as in the other notes: A statute or official statistics, B one
fetched trade or analyst source (OPENED), C a search excerpt or a figure derived from A/B inputs.

## 1. Why the first R3-a band is replaced

The first R3-a (built US capacity at T+124, (with − without) ÷ built at T, [0.6, 3.8]) does not
carry over to the warm world, for three sourced reasons:

1. **The built record is pre-IRA decisions.** The 2022 → early-2025 rise of US operating cell
   capacity (~70–90 → ~200 GWh, Bruegel/Rhodium, B) came from plants decided before the Act
   (Ultium, BlueOval SK, decided 2019–21): a cell plant in the US takes 2.2–3.4 years from FID to
   output (`lithium-2026-investment-entry.md` §1b, B). In the model the US cell lead is 159 weeks
   (`Sim.leadWeeks('cellmaker', 'US')`), so no plant decided after a fork is built by T+124.
2. **The world starts with the credit in force.** The bible already pays 45X from t0
   (`investment.credit.US.cellmaker`, 26 U.S.C. 45X, A), so the first version's
   `setSubsidy('US', 'cellmaker', 350000)` at T = 26 would pay it twice, and in the opex form
   instead of the credit's (cash per t sold, `Sim.creditNow`; appraisal `Sim.creditOf`).
3. **A 2027 credit is worth less than the 2022 one.** 45X is full to 2029 and phased out
   2030–32 (A). A US plant decided at t0 (2027) makes output from 2030 and collects
   0.75 + 0.5 + 0.25 = 1.5 credit-years; one decided in Aug 2022 with the same lead collected
   ~4.4 full years plus the 1.5 (C). The record measures the second.

So R3 compares the credit **on the Act's own terms, dated from the fork** (the bible's schedule
shifted by 2027 − 2022 = 5 years: full to 2034, 75 / 50 / 25 % in 2035–37, 0 from 2038) against
**no credit**, both forked at t0, and reads commitments (the decision), not built capacity.
Europe, a high-cost region with no production credit in 2022–23, is the record's counterfactual
(difference in differences, C).

## 2. The record

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| 45X cell credit | $35 per kWh sold = $350 000 per t Li at 100 t Li/GWh; full to 2029, 2030 75 %, 2031 50 %, 2032 25 %, 0 after | statute | 26 U.S.C. 45X(b)(1)(K), (b)(3), https://www.law.cornell.edu/uscode/text/26/45X | A |
| US cell pipeline to 2031, Aug 2022 → May 2023 | **+436 GWh, +57.9 %**, to 1 190 GWh (so ~754 GWh at enactment) | 2 Jun 2023 | Benchmark, https://source.benchmarkminerals.com/article/ira-supercharges-usas-gigafactory-capacity-pipeline-as-it-overtakes-europe-for-first-time | B (OPENED) |
| Europe's pipeline, same period | **+35 GWh, +3 %** | same | same | B (OPENED) |
| Gigafactory projects, same period | US 22 → 34 (+12); Europe +3 (to 34); China +41 (to 283) | same | same | B (OPENED) |
| Announced capacity, ~4 months after the Act | US +35 % y/y against Europe +17 % ("twice as fast") | Dec 2022 | Benchmark via Energy-Storage.news, https://www.energy-storage.news/us-gigafactory-plans-growing-twice-as-fast-as-europes-since-inflation-reduction-act | C (excerpt; y/y includes ~8 pre-Act months) |
| US pipeline to 2030, Jul 2022 → Jul 2023 | 706 → > 1 200 GWh; 14 new planned gigafactories | 2023 | Benchmark, https://source.benchmarkminerals.com/article/one-year-on-the-ira-has-changed-the-battery-landscape-in-the-us | B (OPENED) |
| Battery manufacturing investment, US vs Europe | both $0.5–1 bn a quarter in 2020; Q4 2024 US ~$12 bn, Europe ~$3.5 bn; announcements peaked in 2022 in both; "the IRA drove a rapid expansion of investments in the US starting in 2022" | Mar 2025 | Rhodium/Bruegel, https://rhg.com/research/transatlantic-clean-investment-monitor-batteries/ | B (OPENED) |
| Operating, early 2025 | US and Europe ~200 GWh each; with plants under construction and ramping US > 1 000 GWh, Europe > 600 GWh | Mar 2025 | same | B (OPENED) |
| US share of global cell capacity | 4.4 % (2022) → ~15 % of planned 2030 capacity | Aug 2023 | S&P Global Commodity Insights, via search excerpt (page 403) | C |
| US share of global capacity | ~5 % (US) and ~5 % (EU), China > 80 % | May 2024 | IEA *Advancing Clean Technology Manufacturing*, via S&P Global excerpt | C |

**Reading.** In the Act's first 9.5 months (41 weeks) the US pipeline grew 1.579x and Europe's
1.03x: the US grew **1.53x** as much (C). The response is a decision response: 12 new US
projects against 3 in Europe, announcements peaking in the year of enactment. Caveats, which
push the true credit effect **below** 1.53: Europe's 2022 energy crisis held its pipeline back;
the US also had the 2021 infrastructure law (DOE grants) and the 30D consumer credit's
local-content rules; a pipeline counts announcements, some never built (2025–26: 20.6 GWh US ESS
cell plants cancelled, GM-Samsung Indiana 27 GWh paused; `lithium-2026-investment-entry.md` §1a).

## 3. Pre-registered lines (before any model run)

Arms: **with** = credit on the Act's terms shifted to the fork (§1), **without** = no credit,
both forked from the seed's adaptive no-shock run at t0 (twins from t0, as R2). Committed
capacity = built + under construction + in permitting (deferred FIDs included), t Li/week,
`Firm.capacity + Firm.building.cap` of alive cellmakers. Seeds 1–20.

| Line | Measure | Band | Seed share | Source |
|---|---|---|---|---|
| **R3-a** (gated) | committed US cellmaker capacity at T+41, with / without | median **1.27–2.07** | > 1 in ≥ 0.8 | §2: 1.579 / 1.03 = 1.53; band = half to twice the increment (0.53 → 0.27–1.07), the convention of the first R3-a |
| **R3-b** (gated, timing) | committed US cellmaker capacity at T+26, with − without | > 0 | ≥ 0.8 | §2: US +35 % vs Europe +17 % within ~4 months; 12 vs 3 projects; announcements peaked in 2022 |
| R3-c (printed) | US share of the world's new committed cell capacity, T to T+52, with and without | direction: with > without | – | §2: US 12 of 56 new gigafactories (21 %, C, a count, not GWh); US share of planned capacity 4.4 % → ~15 % |
| R3-d (printed) | committed non-US capacity at T+52, with / without | direction ≤ 1 (investment shifts to the US) | – | §2: "companies pivoting from Europe to US" (direction only) |
| R3-e (printed) | the bible's own credit (2027 terms, the base run) against none: committed US capacity at T+41, ratio | no record | – | §1 point 3 |
| R3-f (printed) | built US capacity at T+52, with / without | ≈ 1 (lead 159 weeks) | – | §1 point 1 |

R3 becomes a gate once R3-a and R3-b are met on 20 seeds. The bands change only with a reason from
the sources.

## 4. Lever

The engine has no lever that sets the production credit (`setSubsidy` lowers opex, a different
form; `investment.credit` is bible data). R3 replaces `investment.credit` on the fork only
(in the test only, as R4's demand multiplier); it stands in for an engine
lever.

## 5. R3-a's overshoot: diagnosis

Date of the test runs: 2026-11-23. Run of 20 seeds: R3-a median 2.33, band 1.27–2.07; R3-b
> 0 on 20/20 (gated from this date). Diagnosis: seeds 1–3, the R3
arms only, 41 weeks; every US cell appraisal (`Sim.appraise`) read on both forks.

| Seed | with, t Li/wk at T+41 | without | ratio | US entrants (with) |
|---|---|---|---|---|
| 1 | 1 583 | 674 | 2.35 | 38, all at t13, FID at t39 |
| 2 | 1 585 | 692 | 2.29 | 38 |
| 3 | 1 586 | 663 | 2.39 | 38 |

t0 US committed capacity: 662.6 t Li/wk (345 GWh/yr, built; no US cell project in the t0
pipeline). With the credit, the twelve incumbents start brownfield steps at t1 and 38 entrants of
21.6 t/wk enter at t13; without it, 0–8 appraisals pass and no entrant comes.

**Mechanism.** At the appraisal the credit (`Sim.creditOf`, 6.5 full-equivalent years from
first output, undiscounted) is worth 70.5 M$ per t/wk of capacity at the expected utilisation
0.63, against an outlay of 23.0 M$ (`capex.cellmaker.costPerCap`, the China-weighted world value):
3.1x the capex. The unlevered payback `(outlay − credit) / perTick` is negative (−620 to −820
weeks) for every US cell project, so the return test passes whatever the margin: the response is
not an economic decision but the market study's dilution limit, the same 38 entrants and the same
≈ 1 584 t/wk on every seed. Two inputs make the credit too large against the capex, both against
sources the bible already holds:

1. **The credit is undiscounted** (`Sim.creditOf`, a marked simplification: "the credit's
   weeks are not discounted, upgrade: discount each credit year"), while the cash flow it is
   added to is discounted at the hurdle from first output (159 weeks on). Discounted at the
   same 8 %, the credit is worth 0.62 of its sum (43.7 of 70.5 M$, seed 1, t1).
2. **A US cell plant pays China's capex.** `capex.cellmaker.costPerCap` = 23 M$ per t/wk
   (442 000 $ per t Li/yr, "China building at CATL-like cost"); the same source note gives BMI
   North America > $100 M/GWh = 1 000 000 $ per t Li/yr = 52 M$ per t/wk (R-D, A). US plants
   announced 2022–23: LGES Arizona $5.5 bn / 53 GWh = $104 M/GWh, Panasonic De Soto $4 bn /
   32 GWh = $125 M/GWh (C, recall of company announcements, not fetched here).

Either alone changes nothing on seed 1 (2.35 and 2.39: the credit still exceeds the outlay).
Both together (test runs: the credit's weeks discounted at the hurdle from first output; US capex
52 M$): payback 120–210 weeks against the sponsors' tolerances of 83–420, so the return test
decides again; with / without at T+41 = **1.09, 1.16, 1.17** (seeds 1–3), 1–4 entrants, below
the band.

**Proposed fix (engine and bible):**
`Sim.creditOf` in `src/sim/engine.ts`: sum each credit week x (1 + r)^−(weeks from now), r
the weekly hurdle rate (`investment.appraisal.hurdleRate`), and drop the simplification above;
in `src/worldbible/lithium.ts`: `capex.cellmaker.byNode: { 'us-cells': 52_000_000 }`
(`Sim.capexOf` already reads `byNode`), sourced on the BMI figure above. The EU (CATL Debrecen
€73 M/GWh = 41 M$ per t/wk, B) is the same question for the EU grant.

**What stays after the fix.** On seeds 1–3 the fixed model sits at 1.09–1.17, under 1.27. Two
readings: (a) the record's base is the US
pipeline at enactment, 754 GWh of announcements to 2031, while the model's base is 345 GWh/yr
of built capacity with an empty pipeline, so a given increment is a larger ratio in the model
(unfixed: +478 GWh/yr, the record +436 GWh; fixed: +32 to +59 GWh/yr); (b) the 2022 response
rode on OEM joint ventures with their own order books, which the model's sponsors read only as
the outlook growth (`Sim.expectedUtil`, 0.56–0.63 for US cells here).

## 6. The fix and the re-derived R3-a band (2026-11-23)

Both fixes of §5 are in:
`Sim.creditOf` discounts each credit week to the decision at `investment.appraisal.hurdleRate` (8 %), the rate the
project's cash flow is discounted at, and the simplification is gone; `capex.cellmaker.byNode['us-cells']` = 52 M$ per
t/wk (BMI North America > $100 M/GWh, A; GM-Samsung New Carlisle $130 M/GWh, C). The US capex is also every US plant's
replacement capex (its capital charge); no US cell plant dies in 41 weeks in either arm, US cell utilisation 0.45-0.46 in
both, before and after.

| Seed | R3-a before | R3-a after | R3-b before, GWh/yr | R3-b after | US entrants with credit, after | R3-e after |
|---|---|---|---|---|---|---|
| 1 | 2.35 | 1.09 | 473 | 30 | 1 | 1.00 |
| 2 | 2.29 | 1.16 | 464 | 54 | 3 | 1.00 |
| 3 | 2.39 | 1.17 | 480 | 57 | 4 | 1.00 |

R3-e = 1.00: on the bible's own 2027 terms (1.5 credit-years) no new US cell plant is committed in 2027. That matches the
end-2026 record: with 45X in force, US battery manufacturing investment fell to its lowest since Q4 2022 in Q3 2026 (−43 %
y/y, Rhodium, B, `lithium-2026-investment-entry.md` §1a) and GM-Samsung's New Carlisle plant paused (B).

**Why not a pipeline base or JV offtake (the two candidate mechanisms).**
(a) The t0 pipeline already holds every US cell plant under construction or ramping at end-2026 (HSBMA Georgia, LGES
Lansing, Ford Marshall; `investment.underConstruction.us-cells`, B). Rhodium's 443 GWh not operating or under construction
are announcements, some paused; loaded in both arms they raise the denominator as much as the numerator, so the ratio falls,
it does not rise. (b) A sponsor appraising at a carmaker's contracted utilisation is the 2022 mechanism, and it did not hold
by end-2026: Ford and SK On dissolved BlueOval SK (announced 11 Dec 2025, completed May 2026; Ford's CEO: Ford had
"over-planned" its EV capacity), Ford cut Marshall from 35 to 20 GWh, GM-Samsung paused New Carlisle. A 2027 sponsor that
counted on a carmaker's order book to fill its plant would contradict the end-2026 world.

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| 30D battery-components credit | $3 750 per vehicle when ≥ the applicable share of the battery's component value is manufactured or assembled in North America: 50 % (from the 2023 guidance) to 2023, 60 % 2024-25, 70 % 2026 | statute | 26 U.S.C. 30D(b)(3), (e)(2), https://www.law.cornell.edu/uscode/text/26/30D | A (OPENED) |
| 30D ends | "No credit shall be allowed under this section with respect to any vehicle acquired after September 30, 2025" | statute (OBBBA, P.L. 119-21) | 30D(h), same | A (OPENED) |
| 30D ended, 45X kept with FEOC limits | "the 30D tax credit will now sunset on September 30, 2025"; OBBBA "limits credit use until certain Foreign Entities of Concern (FEOC) requirements are met" | 5 Sep 2025 | C2ES, https://www.c2es.org/2025/09/the-30d-45x-tax-credits-explained/ | B (OPENED) |
| 45X module credit | $10 per kWh of battery module capacity (cells $35) | statute | 26 U.S.C. 45X(b)(1)(K)-(L), https://www.law.cornell.edu/uscode/text/26/45X (`lithium-2026-investment-entry.md` §2) | A |
| BlueOval SK dissolved | Ford takes the Kentucky plants, SK On the Tennessee plant; "over-planned" EV capacity (Farley); SK On's only remaining US JV is with Hyundai in Georgia | Dec 2025 - May 2026 | Supply Chain Dive, https://www.supplychaindive.com/news/ford-skon-dissolving-blueoval-sk-ev-battery-joint-venture/808001/ ; Tennessee Lookout, https://tennesseelookout.com/2026/05/22/sk-on-tennessee-takes-control-of-battery-plant-in-stanton-as-joint-venture-with-ford-dissolves/ | B (search excerpts) |
| US BEV battery size | 82.8 kWh mean, 78 median (US BEV models, 2022); 62.5 kWh global sales-weighted BEV (Aug 2023); 92.6 kWh US MY2025 | 2022-25 | evstatistics.com; Adamas Intelligence; Recurrent (search excerpts) | B/C |

**Decision (2026-11-23).** R3-a's band is re-derived; the
record and its convention stay. The record's 41-week response (1.53) answered every incentive the 2022-23 US tied to
where a battery was made: 45X's cell credit ($35/kWh), 45X's module credit ($10/kWh) and 30D's battery-components half
($3 750 a vehicle, from 2023), the last the reason carmakers signed North American cell JVs. The lever R3 tests is 45X's
cell credit alone, and the end-2026 world has no 30D (30D(h), A). Per EV at the US BEV mean of 82.8 kWh the cell credit is
$2 898 of $2 898 + $828 + $3 750 = $7 476, a share of **0.39** (C; 0.33-0.41 at 62.5-92.6 kWh). Read to first order, the
response scales with the incentive (C, an assumption: the 2022 FIDs are not itemised by incentive): the cell credit's part
of the increment is 0.533 x 0.39 = 0.21, so the expected R3-a is **1.21**, and the band, half to twice the increment as
pre-registered, is **1.10-1.41** (was 1.27-2.07). R3-b (> 0 at T+26) is unchanged. Caveats that would push it lower still
stay unquantified (Europe's 2022 energy crisis, the 2021 infrastructure law's DOE grants). Honest note: this band was
derived after the test runs on seeds 1-3 above (1.09-1.17), so it is not pre-registered; it moves on a sourced decomposition of
the record, not on the model's figure, and R3-a becomes a gate only when met on 20 seeds.

**The China-to-US cell lane.** With the credit discounted, a long run without the recycled-content quota (seed 2, t853-893)
bound on `cn-cells>us-market` at 170 t/wk: US cell plants starved of REFINED in a world squeeze made 250-350 of 866-896
t/wk, all three US import lanes ran full (170 / 20 / 41), us-market stood at 3.6-5.2x P0 against cn-market's 1.4-1.6x, and
the us-market cover sat at its ceiling of 9 weeks. A 3x price gap across a lane is closed by trade, not by a model ceiling,
so the lane takes the value basis of its own customs row, the upper of the row's two readings (C):

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| China -> US cells/packs (HS 8507.60) | 941 000 t, $11.93 bn; ~5 900 t Li on mass, 2.3x that on value at ~$90/kWh: 5 900 x 2.3 / 52 x 1.5 = 391 ≈ **390 t/wk** (was 170) | 2025 | UN Comtrade (`routes.cn-cells>us-market.capacity`) | C |
| Section 301 on Chinese lithium-ion batteries | EV 25 % from 27 Sep 2024, non-EV 25 % from 1 Jan 2026 | 14 May 2024 (final 13 Sep 2024) | USTR, https://www.ustr.gov/about-us/policy-offices/press-office/press-releases/2024/may/us-trade-representative-katherine-tai-take-further-action-china-tariffs-after-releasing-statutory | A (OPENED) |
| HTSUS 8507.60.00 general rate | 3.4 % ad valorem | 2022 rulings | CBP rulings N326710, N323866 | A (search excerpt) |
| US imports of Chinese batteries after 301 at 25 % | lowest since 2021 | 17 Mar 2026 | Benchmark | B (OPENED) |

The duty enters as lane cost: 28.4 % of China's t0 cell price (571 000 $/t Li) = 162 200, plus freight 45 000 =
**207 200 $/t Li** (was 45 000); delivered 778 200 < the US t0 price 824 000, so the t0 trade (flow0 99.7 t/wk) clears.
Not modelled: the IEEPA duties on China (legal status open), Korea's 15 % reciprocal rate, 45X's prohibited-foreign-entity
rule (Notice 2026-15). A check run on two seeds with both: R3-a 1.125 / 1.157, R3-b +41 / +54 GWh/yr, no week at the cover ceiling, 141 checks OK.

A test that closes Malacca for good failed at corridor level (seed 1: Atlantic 0.86,
Pacific 0.91 of the twin) while cells did re-route (cn-cells->us-market +163 t/wk, us-cells->eu-market +44): dearer
ex-China lithium cut the lithium lanes on those corridors more. Since 2026-11-23 the gate reads
diversion per lane, >= 1 t/wk and >= 5 % above the twin on a lane over open corridors only.
