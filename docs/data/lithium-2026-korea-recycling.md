# Korea: lithium hydromet recyclers, feed, rules

Researched 2026-11-19 for a possible KR recycler node (the OECD outlet for EU and US black mass).
Web search plus page fetches; the company deck was read as text (pdftotext), other pages through
a fetch summariser, so wording is paraphrase. No primary filing (DART, Korea Customs, Ministry of
Environment text) was read. Grades: A = company document or official statistics, B = specialist
trade press, C = secondary or search digest. Tonnes are t black mass (BM) unless marked.

## Plant table

Li conversion: Li2CO3 (LCE) x 0.1878 = t Li (the factor used in `lithium-2026-demand-recycling.md`).

| Plant | Operator, site | Capacity as stated | t Li/yr (basis) | Status | Source, date | Grade |
|---|---|---|---|---|---|---|
| Hydro Center 1 | SungEel HiTech, Gunsan | 4 000 t BM/yr, since 2011; Co 1 700 t, Ni 2 600 t metal | no Li product listed | running | SungEel company profile 2026 (irgo.co.kr PDF) | A |
| Hydro Center 2 | SungEel, Gunsan | 8 000 t BM/yr, since 2020 | no Li product listed | running | same | A |
| Hydro Center 3 phase 1 | SungEel, Saemangeum | 20 000 t BM/yr, since 2024 (completed Jun 2024); Li2CO3 6 000 t/yr, Ni 5 200 t, Co 600 t | 6 000 x 0.1878 = **1 127** (stated LCE) | running, utilisation "about 90 %" (Feb 2026, "industry insiders") | same; SMM 2026-02-26 | A / B |
| POSCO HY Clean Metal | POSCO-GS Eco Materials, Yulchon, Gwangyang | 12 000 t BM/yr; Li2CO3 2 500 t, NiSO4 12 000 t, CoSO4 3 800 t, MnSO4 2 000 t | 2 500 x 0.1878 = **470** (stated LCE) | running; utilisation not stated | MoneyToday 2026-10-19 (AI-translated) | B |
| Korea Zinc / KEMCO, Ulsan (Onsan) | Korea Zinc | 63 000 t/yr target by 2026 for MHP, matte and black mass combined (22 000 t existing); BM share not split | NOT FOUND | status not confirmed | koreazinc.co.kr product page (via search digest) | C |
| Ecopro CnG, Young Poong, LS MnM Onsan, SK tes, Sungil | various | Ecopro CnG: only a black-mass supply contract with Japan's Metaldo (Oct 2025) seen. LS MnM Onsan: a battery-material plant handling MHP and black mass completed (Herald, 10 Nov 2026), no capacity. Young Poong: European collection chain (2023), metal recovered in Korea, no capacity | NOT FOUND | | GTAI; Herald; search digests | C |

**Sum of the two plants with a stated Li product: 1 127 + 470 = about 1 600 t Li/yr** (3 Li-carrying
centres; SungEel total across centres 32 000 t BM/yr, POSCO 12 000, so 44 000 t BM/yr). The company-level
SungEel Li2CO3 line in the deck is 6 000 t/yr, which equals Hydro Center 3 phase 1; the deck does not
say whether centres 1 and 2 make Li. Cross-check: 44 kt BM x 3.0-4.5 % Li (the model's black-mass
spec, `lithium-2026-recycling-fees-byproducts.md`) = 1.3-2.0 kt Li contained, so 1.6 kt is the right order.
Other Korean plants (Korea Zinc, LS MnM, Ecopro CnG, Young Poong) are not in the total: no Li figure was found.

## Feed and imports

- **Korean black-mass imports:** average 2 116 t/month in H1 2025 (about 25 kt/yr annualised) and
  2 087 t/month in Jan-Aug 2025, both from S&P Global Market Intelligence Trade Analytics Suite, quoted in
  Platts subscriber notes of 19 Aug and 4 Sep 2025 (B; the underlying data not read). No origin split,
  no HS-code split, no 2024 or full-year 2025 figure found. SMM (7 Nov 2025) says Japan and Korea "maintained high import volumes, though growth slowed"; EU and
  North American retired batteries "flow into" SE Asia and Korea; its chart (Aug-Sep 2025, HS 38249999) was not readable (B).
- **Share from EU and US: NOT FOUND.** IFRI (see `lithium-2026-scrap-trade.md`) calls Korea the main OECD processor
  of EU and US black mass, volumes "not precisely documented". US black mass exports 2025: 100.7 kt, mostly to
  Korea and SE Asia before 27 Aug 2026 (Fastmarkets 2024, S&P via search; scrap-trade file). Korean imports of about 25 kt/yr are
  therefore a fraction of US exports alone; the rest went elsewhere or the two series differ in basis (not reconciled).
- **Feed mix:** SungEel imports black powder from its overseas pre-treatment parks and post-treats it at Saemangeum
  (Asiae 1 Jul 2024, B); GTAI says most of its feed is industrial waste (cell-plant scrap), not old EVs, no percentage (B).
  New Japanese black-mass contract for Saemangeum 3 from Q1 2026 (Korean press, Dec 2025, C). POSCO HY gets black mass from
  POSCO's Polish pre-treatment site (PLSC) (MoneyToday, Oct 2026, B).
- **Utilisation:** S&P (Apr 2025) says an Asian black-mass shortage keeps "at least around half" of China's and Korea's recycling
  capacity idle (B, market participants). SungEel Saemangeum 3 about 90 % (Feb 2026, B). Others not stated.
- **Payables, cif Busan, NCM black mass:** Ni+Co 89-93 % (Aug-Oct 2025, SMM, B); Li payable assessed separately by Fastmarkets
  since 2023 (7-10 % for 3-4 % Li material, Jun 2023, B). Platts publishes weekly CIF South Korea black-mass prices from 2 Oct 2025.

## Cost

No Korean unit cost or margin per t Li **found**. Closest, all non-Korean: hydromet processing $1 500-1 800/t BM (Fastmarkets Jun 2023,
A in `lithium-2026-recycling-fees-byproducts.md`); ternary net margin 1-3 % (SMM H1 2026, B-, China). Korea pays Ni+Co
payables above 89 %, which compresses the margin further; no number.

## Rules

- Imports of hazardous-waste black mass need a Basel-type import permit under the Korean Act on the Transboundary Movement of
  Hazardous Wastes. One Korean report (via search digest, C) says the permit is valid for **one year**, a burden for importers.
  Lead time of the notification-consent procedure: **NOT FOUND**. Korea's Ministry of Environment text was not read.
- Waste Control Act amendment: black mass with >= 10 % Ni by weight becomes a raw material instead of waste; **LFP excluded**.
  First legislation in force "by the end of 2026", further rules "in the coming months" (Benchmark, B; IEA policy page notes
  the proposal, Nov 2025). Effect on imports: not stated; it removes waste handling costs for NCM black mass.
- Nothing found that caps Korean black-mass imports. EU side: export to OECD Korea allowed with prior notification (see scrap-trade file).
  The US licence rule (27 Aug 2026) now binds the US-to-Korea corridor.

## Plans to 2031

- SungEel Hydro Center 3 phase 2: +20 000 t BM/yr, Li2CO3 4 000 t/yr, start of production target **2028** (company deck 2026, A).
  Adds 4 000 x 0.1878 = 751 t Li/yr, lifting SungEel to about 1 880 t Li/yr. LFP pilot line (about 500 t, Gunsan) by end-2026 (SMM May 2026, C).
- SungEel Europe: Hungary and Poland running, Spain (with BeeCycle) 2026 per GTAI, deck shows Spain "planned for 2028"; Indiana park since Mar 2025.
  These sit outside Korea and compete for the EU black mass that the export rules push toward OECD sites.
- Korea Zinc 63 000 t/yr target by 2026 (all feeds); LG Energy Solution black-mass plant with Derichebourg in Europe by 2027 (GTAI).
- SungEel-SK Innovation joint project (2022) "indefinitely delayed"; SK Ecoplant Gyeongju plan stalled (Daum, Jun 2025, B).
- State goal: recycling rate of 10 strategic minerals 20 % by 2030 (GTAI, B).

## What is weak

- Capacity total rests on two plants and company-stated product capacities; Korea Zinc, LS MnM, Ecopro CnG, Young Poong, SK tes: no Li figure.
- SungEel deck does not say which centres make Li2CO3, and the Asiae 2024 piece states 40 000 t/yr for centre 3 (input basis unexplained); 20 000 t is used (deck, SMM).
- Korean imports: one source (S&P via Platts) for H1 2025 only; no origin, no EU/US share, no 2026 data, no HS code.
- Basel permit lead time, whether the one-year validity is binding, and any Korean quota: not found.
- No cost or margin for a Korean recycler.
- POSCO figures vary by source (Ni 2 500 vs 12 000 t, Co 800 vs 3 800-4 000 t); only Li2CO3 2 500 t is consistent.
