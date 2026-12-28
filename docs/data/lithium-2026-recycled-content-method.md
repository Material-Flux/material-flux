# Lithium 2026 recycled content: how Art. 8 of Regulation (EU) 2023/1542 calculates it

Research note R37c (follows R37b, the recycled-quota lever).
The simulation follows the real rule. Written 2026-10-07. No engine or bible
change is made here.

**Result.** The regulation fixes the *scope and period* itself: the share of recovered
lithium (and Co, Ni; Pb separately) in **active materials**, **for each battery model per year
and per manufacturing plant** (Art. 8(1)-(3)); the minimum is 6 % Li from 18 Aug 2031 and
12 % from 18 Aug 2036, shown in the technical documentation (Annex VIII); "recovered" means
from battery-manufacturing waste or post-consumer waste. The *method* was left to a delegated
act due **18 Aug 2026** (Art. 8(1), 3rd subparagraph; the deadline is 2026, not 2025). The
Commission published the **draft delegated regulation on 12 Aug 2026** (feedback to 9 Sep
2026, adoption planned Q3 2026); I could not confirm adoption by 7 Oct. Per the trade-press
digests of the draft (the draft text itself was not opened), the method is **mass balance at
plant level with proportional allocation**: the plant tracks all recycled and primary inputs
against outputs over an accounting period of **at most 12 months**, adjusts for process
losses, and assigns **the same recycled share to everything the plant produced in that
period** (a "rolling average"; the NGO term is *controlled blending*). Free (credit)
allocation to chosen products, which NGOs feared in 2024, is **not** what the digests
describe. Extras: a **1.3 correction factor** for EU-recovered Li/Ni/Co until 31 Dec 2036
(once per chain, result capped at 100 %), "one step up, one step down" supplier data,
notified-body verification, digital records kept 10 years. The analogue SUPD decision
(EU) 2026/1425 goes the other way on allocation (free, "fuel-use excluded" within a
facility, 3-month period), but only for multi-output chemical-recycling processes, not for
a blend of virgin and recycled input.

## Conventions

- **Grade** as in R-C and `lithium-2026-recycling-fees-byproducts.md`: A = primary source read; B = secondary source read;
  B- = B with a known weakness; `UNVERIFIED` = not opened. **Fetched** = the page was opened; **excerpt** = read in a search result.
- Primary texts opened 2026-10-07 from the Publications Office (EUR-Lex returns 202):
  `curl -sL -H 'Accept: application/xhtml+xml' -H 'Accept-Language: eng' http://publications.europa.eu/resource/celex/<CELEX>`
  (works for 32023R1542 and 32026D1425; without `Accept-Language` it fails with "without language").

## 1 Findings

| # | Finding | Source | Grade, fetched/excerpt |
|---|---|---|---|
| 1 | Art. 8(1): from 18 Aug 2028 (or 24 months after the delegated act, whichever is later) industrial >2 kWh (not exclusively external storage), EV and SLI batteries with Co, Pb, Li or Ni in active materials carry documentation of the recovered share "for each battery model per year and per manufacturing plant"; LMT from 18 Aug 2033. | Reg. 2023/1542 Art. 8(1), full text | A, fetched |
| 2 | Art. 8(2)/(3): minimum shares in technical documentation, same scope "per battery model per year and per manufacturing plant": from 18 Aug 2031 Co 16 %, Pb 85 %, Li 6 %, Ni 6 %; from 18 Aug 2036 Co 26 %, Pb 85 %, Li 12 %, Ni 15 %. LMT only in the 2036 tier. | same, Art. 8(2), (3) | A, fetched |
| 3 | Art. 8(1) 3rd subpara.: "By 18 August 2026, the Commission shall adopt a delegated act ... establishing the methodology for the calculation and verification" and the documentation format. Art. 8(4): batteries repurposed or remanufactured are exempt. Art. 8(5): Commission reviews the targets by 31 Dec 2028 (act by 18 Aug 2029). | same | A, fetched |
| 4 | Draft delegated regulation published 12 Aug 2026, feedback until 9 Sep 2026, adoption planned Q3 2026, entry into force 20 days after OJ publication. No adoption found by 7 Oct 2026. | Foresight; APA Engineering; LNB (LexisNexis) 12 Aug 2026 | B, fetched (3 pages, one origin: the Commission's Have-your-say page, not opened) |
| 5 | Method: "plant-level mass-balance approach" with a supply-chain traceability system; Li, Co, Ni, Pb per battery model, per year, per plant; "a rolling-average approach would be used to determine the recycled content assigned to output fractions during the accounting period". | gpcgateway.com digest; same text in search digests | B, fetched (one) |
| 6 | Period: accounting periods chosen by the manufacturer and other actors, "could not exceed the 12-month documentation period". Plant tracks all recycled and primary inputs against outputs, adjusts for process losses, and "recycled content will then be allocated proportionally across everything the plant produces during that period". A battery's declared share "may not correspond to the recycled material physically in it". | resourcemedia.eco (digest of draft + JRC study); gpcgateway | B, fetched |
| 7 | Recycled Co/Li/Ni must come from battery-manufacturing or post-consumer waste (lead from waste generally). Data shared "one step up, one step down"; digital calculation tools; records 10 years; notified bodies verify information, traceability and calculation, possibly up the chain. | gpcgateway; resourcemedia.eco; miningsee.eu | B, fetched |
| 8 | Correction factor: until 31 Dec 2036, Li/Ni/Co recovered by recycling operations in the EU count 1.3x (100 kg counts as 130 kg); not for lead; applied once in the chain; calculated content capped at 100 %. | gpcgateway | B-, fetched (one source) |
| 9 | JRC study "harmonised rules for the calculation and verification of recycled content in batteries" (JRC146717, DOI 10.2760/8978707, 13 Jul 2026): compares chain-of-custody models, gives calculation and verification "blueprints for two traceability options". The report body is restricted; the abstract does not name the options. S&P Global (14 Jul 2026) returned 403. | JRC repository | A for existence and abstract, fetched; the two options `UNVERIFIED` (the draft's design suggests segregation and plant-level mass balance) |
| 10 | NGO position (DUH, EEB, ECOS, T&E, 3 May 2024): objects to "mass balance with free allocation" and to book and claim; asks only for segregation or **controlled blending = mass balance with proportional allocation**. Their worry: an exporter labels exports 0 % and puts all recycled content on EU-bound batteries; a non-EU plant with a small EU share meets the target with little recycled material. A second NGO paper (9 May 2025) was fetched but could not be read. Industry feedback (Eurobat, RECHARGE, EBRA) on Art. 8 not found. | ECOS PDF | A for the position (`pdftotext`); a lobby view, not a rule |
| 11 | Analogue, SUPD: Implementing Decision (EU) 2026/1425 of 30 Jun 2026 (OJ 3.7.2026, repeals 2023/2683). Mass balance only where the share of eligible material in outputs is not known (chemical recycling); then **per facility**, **maximum period 3 months**, positive balance carried forward, **no negative balance**, no transfer of attributed amounts between facilities or companies (Art. 7(7)-(8)); "fuel-use excluded" allocation across multi-output processes; reallocation among outputs allowed under conditions (Art. 7(6)); where proportions are known, weight = share x batch (Art. 6(2)); declaration per batch, kept 5 years; third-party verification for chemical steps. Press reports give 3 Jul 2026 as adoption date; the OJ text says 30 Jun. | OJ text, celex 32026D1425 | A, fetched |
| 12 | PPWR Art. 7 recycled-content methodology: not opened. | | `UNVERIFIED` |

## 2 Proposal for the model

**Unit of account: the cell-plant year, proportional allocation** (the draft's rule; B grade).

1. **Scope.** One account per EU cell plant and calendar year. Under proportional allocation every model of the plant gets the same share, so "per model" adds nothing and is dropped (note it, no mechanism).
2. **Share.** `share = recycled Li in active materials / total Li in active materials`, both as lithium content bought into the plant in the year (the year is the 12-month cap; a plant may pick a shorter period, the model uses the year). Recycled Li = REFINED bought from a recycler and of recycled origin (the R37b attribute). Neither the cell plant nor a trader can assign it to a subset of output.
3. **No free allocation.** A plant cannot concentrate recycled input on EU-bound batteries and ship the rest at 0 %. In the engine the quota should bind the plant's **whole recycled-vs-total intake**, including output for export, not only EU sales. The rule supports the intake form.
4. **Quota levels** as in the bible: 6 % from 2031-08-18, 12 % from 2036-08-18, tested on the plant-year share. The penalty stays the existing `recycledQuotaFine` placeholder (the regulation leaves penalties to Member States).
5. **Correction factor** (optional lever, off by default). 1.3x on EU-recovered Li until 2036-12-31, capped at 100 %, once per chain. One digest only; model it after the adopted text is read. With it a 6 % share needs 4.6 % physical recycled Li.
6. **Not constrained by the rule**, so not modelled: physical segregation, batch-level proof.

## 3 What is weak

- The draft text was not opened. Every statement about the method comes from trade-press digests that derive from one Commission page (B). "Proportional across everything the plant produces" rests on two digests, the 1.3 factor on one.
- Adoption not confirmed; the adopted act may differ (feedback closed 9 Sep) and may allow other methods (the JRC study names two options).
- The draft's silence on credits is inferred from the digests, not from the text; the NGO paper is from 2024.
- Art. 8 covers *active materials*; the model's REFINED intake is lithium chemicals, a fair boundary, but the loss between refined chemical and cathode is not in the bible.
- The SUPD analogue concerns a different physical process and should not be read across.

## 4 Open questions

1. Read the draft (Have-your-say, 12 Aug 2026) or the adopted OJ text: proportional only or credit/free allocation in some case; 12-month cap; 1.3 factor; whether the recycler side must also keep a mass balance.
2. Does the engine test the quota on EU sales or on the plant's whole intake?
3. Correction factor: player lever or fixed schedule item (once the text is confirmed)?
4. Where do conversion losses (refined chemical to cathode active material) enter, so that "6 % of lithium in active materials" and "6 % of REFINED intake" are the same number?

## 5 Art. 8(5) review and the 2031 recycled supply (added 2026-11-18)

**Art. 8(5), the Commission's review (A, fetched 2026-11-18 with the Publications Office command above).** "After the
date of entry into force of the delegated act adopted under paragraph 1, and no later than 31 December 2028, the
Commission shall assess whether, due to the existing availability, and the forecasted availability for 2030 and 2035, of
cobalt, lead, lithium or nickel recovered from waste, or lack thereof, and in view of technical and scientific progress,
it is appropriate to revise the targets laid down in paragraphs 2 and 3. Where justified and appropriate on the basis of
the assessment made under the first subparagraph or due to other considerable changes in battery technology impacting the
type of materials recovered, the Commission shall adopt, by 18 August 2029, a delegated act in accordance with Article 89,
to amend the targets laid down in paragraphs 2 and 3."

- The text fixes the dates (assessment by 31 Dec 2028, act by 18 Aug 2029) and the forecast years (2030 for the 2031
  target, 2035 for the 2036 target). It allows a revision either way ("availability ... or lack thereof").
- It does not say by how much a target moves. No assessment has been published. The engine's rule (revise a target down
  to what the forecast availability supplies, never up) is grade D.

**The world's recycled lithium supply in 2031 (C).**

| Input | Value | Source | Grade |
|---|---|---|---|
| Secondary lithium supply 2024 | 7 kt Li | IEA GCMO 2025 (demand-recycling note §6.2) | A |
| Growth of recycled volumes 2025 | > 40 % y/y, ≈ 10 kt Li | IEA GCMO 2026 p.141 (§6.2) | A / C |
| Secondary lithium 2050, STEPS | ≈ 250 kt Li, "around 25 times higher than today" | IEA GCMO 2026 p.145 (§3.1) | A |
| China's recycled lithium by 2030 | 80–120 kt LCE = 15–23 kt Li | Tianxia Gongchang (§6.2) | B |
| China's share of material recovery | almost 90 % | IEA GCMO 2026 (§6.1) | A |

- World 2030 = China 15–23 kt / 0.9 = **16.7–25.6 kt Li**.
- The IEA path from ≈ 10 kt (2025) to 250 kt (2050) grows 25^(1/25) − 1 = **13.7 %/yr**.
- World 2031 = 16.7–25.6 x 1.137 = **19.0–29.1 kt Li**, rounded to the bible's `realRecycled2031` 19 000–29 000 t Li/yr.
- Weak: the China projection is one market study (B); the IEA path is a scenario, not a forecast for 2031; no 2031
  figure is published.

## Sources

- Reg. (EU) 2023/1542: http://publications.europa.eu/resource/celex/32023R1542
- Implementing Decision (EU) 2026/1425: http://publications.europa.eu/resource/celex/32026D1425
- JRC146717: https://publications.jrc.ec.europa.eu/repository/handle/JRC146717
- Draft summaries: https://gpcgateway.com/news/detail/eu-consults-on-recycled-content-calculation-and-verification-for-batteries/MjYyOA== ; https://resourcemedia.eco/article/eu-sets-out-how-battery-makers-must-prove-recycled-metal-content ; https://www.useforesight.io/news/eu-battery-recycled-content-methodology ; https://apaengineering.com/compliance-news/eu-sets-battery-recycle-calculation-rules ; https://www.miningsee.eu/eu-moves-toward-auditable-recycled-content-rules-for-batteries-reshaping-lithium-nickel-cobalt-and-lead-supply-chains/ ; https://www.lexisnexis.co.uk/legal/news/commission-seeks-views-on-draft-delegated-regulation-establishing-battery-recycled-content-methodology
- NGO joint position 2024: https://ecostandard.org/wp-content/uploads/2024/09/240503_DUH_EEB_ECOS_TE_Joint-position-recycled_content_calculation_verification.pdf
