# Lithium 2026 collection: mandatory targets, achieved rates, EPR fees

Research note (follow-up to R-C `docs/data/lithium-2026-demand-recycling.md` §5 and
the fees note, `docs/data/lithium-2026-recycling-fees-byproducts.md`). **Every page and primary text cited
was opened on 2026-10-03** unless the row says otherwise. Sections 1–4 are sourced; §5 is a
**proposal** for `src/worldbible/lithium.ts` and §6 a recommendation for the engine. No engine or
bible change is made here. Corrected from the primary texts (EU Regulation
2023/1542, China Order No. 73, India BWMR 2022 Schedule II). Content already in R-C and the fees note
(Eurostat 49 %, China 400/820 kt, IEA 45 %, Bebat and Ecosystem fees, India certificate band, US
gate fee) is cited, not repeated.

**Result.** Only the EU sets a *numeric, dated* collection target for Li-ion batteries, and only
for portable batteries (63 % by 31 Dec 2027, 73 % by 31 Dec 2030, "attain and maintain
durably") and light-means-of-transport (LMT) batteries (51 % by 31 Dec 2028, 61 % by 31 Dec
2031), measured against the average sales of the **three preceding calendar years** (Annex XI);
for EV, industrial and SLI batteries the EU imposes a **take-back and separate-collection duty
on producers with no percentage** (Art. 61). India sets numeric targets for every category
(Schedule II): 70 % of the quantity placed on the market N years earlier for EV, industrial and
portable batteries, met through certificates. China has binding **process** rules (Order No. 73:
producer networks, digital ID, fines of CNY 10 000–50 000, in force 1 Apr 2026) and **no numeric
collection target**. The US has no federal mandate; Colorado SB26-003 (June 2026) is the first
state EV-battery law and sets no collection percentage. Korea, Japan and Brazil have none (Japan
is drafting one). **Achieved rates are below the legal ones where a legal one exists** (EU
portable 49 % in 2023 against 63 % due), and the achieved Chinese rate is a range, 0.37–0.49
from two sources, not one number. The engine's floor should therefore be the *achieved* rate;
the legal schedule is the clock and the reference for a player lever (§6).

## Conventions

- **Grade** as in R-C and the fees note: A = primary source read (legal text, statistics office, agency
  page); B = secondary source read (law-firm or trade-press summary, a third party's figure);
  C = derived here, arithmetic shown; B− = B with a known weakness (search digest only, one
  origin, undated); `UNVERIFIED` = not opened. In the bible a B− is written `'B'` with the
  weakness in the text.
- **Fetched / excerpt.** *fetched* = the page was opened and the figure read in it; *excerpt* =
  the figure comes from a search-result digest and the page was not opened.
- **Primary texts** (access 2026-10-03):
  EU Regulation (EU) 2023/1542, full OJ text, XHTML from the Publications Office
  (`curl -H 'Accept: application/xhtml+xml' http://publications.europa.eu/resource/celex/32023R1542`;
  EUR-Lex itself answers 202 to scripted fetches; ELI:
  https://eur-lex.europa.eu/eli/reg/2023/1542/oj);
  China, Order No. 73 of the MIIT and five bodies, text on
  http://www.hunan.gov.cn/zqt/zcsd/202601/t20260119_33895488.html (a MOFCOM copy exists at
  https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=105536, not re-read by me);
  India, Battery Waste Management Rules 2022 as notified (Gazette, Schedule II),
  https://cpcb.nic.in/uploads/hwmd/Battery-WasteManagementRules-2022.pdf, read by `pdftotext`.
  **The 2023–2025 amendments to the Indian rules (e.g. the Second Amendment of 20 Jun 2024) were
  not checked**, so Schedule II is graded A *as notified in 2022*, with that caveat.
- **Units.** $/t Li = dollars per tonne of lithium content; Li content LFP ≈ 1.3 %, NMC ≈ 1.6 %
  (the fees note). FX EUR/USD 1.1355, INR 95.84 per USD (the fees note §Conventions). Rates are fractions of the
  *base named in the row*, which differs by regime; they are not comparable across rows.
- Model regions: cn-market, eu-market, us-market, row-market (IN, KR, JP, BR and the rest).

---

## 1 (a) Mandatory collection targets

"Binds" = a stated penalty or enforcement route exists in the source.

| Region | Category | Rate and base | Schedule | Binds? | Source (publisher, title, URL, date) | Grade, fetched/excerpt |
|---|---|---|---|---|---|---|
| **EU** | Portable (Art. 59(3)) | 45 %, 63 %, 73 %, "attain, and maintain durably". Base (Annex XI point 1): weight collected in a calendar year ÷ **average weight of such batteries made available to end-users in the three preceding calendar years**, i.e. CR4 = 3·C4/(S1+S2+S3); the current year's sales are not in the base | 45 % by 31 Dec 2023; **63 % by 31 Dec 2027; 73 % by 31 Dec 2030**; no later step, the rate is to be maintained. Art. 59(7): the Commission may, **by 18 Aug 2027**, amend the Annex XI method and the target by delegated act "while maintaining equivalent ambition and timelines" | Yes: Art. 93, Member States lay down penalties by 18 Aug 2025 (effective, proportionate, dissuasive); amounts national, not found | Regulation (EU) 2023/1542 (OJ L 191, 28.7.2023), Art. 59, Annex XI, Art. 93; http://publications.europa.eu/resource/celex/32023R1542 (12 Jul 2023) | **A**, fetched |
| | LMT (Art. 60(3)) | 51 %, 61 %, same base and wording | **51 % by 31 Dec 2028; 61 % by 31 Dec 2031** | as above | same | **A**, fetched |
| | EV, industrial, SLI (Art. 61(1), (3)) | **no percentage**: producers must take back, free of charge and without any duty on the end-user to buy a new battery, and ensure that **all** waste batteries of the category they placed on the market in that Member State are collected separately, regardless of chemistry, condition or origin, over the whole territory; they pay for infrastructure, collection and delivery to permitted treatment | Chapter VIII (EPR, Art. 56 ff.) applies from **18 Aug 2025** (Art. 96(2)(c)) | Yes: Art. 93 | same (Art. 61, Art. 96) | **A**, fetched |
| | Recovery (not collection) | Li recovery 50 % end-2027, 80 % end-2031; recycled Li content in new EV batteries 6 % from 2031, 12 % from 2036 | – | – | bible note `world.euBatteryRegulation` | A (bible) |
| **CN** | NEV traction (Order No. 73) | **No numeric collection target** (confirmed in the text). Duties: battery makers (Art. 14) set up recovery outlets **in each province where they sell**, matched to sales; carmakers (Art. 15) **in each prefecture-level city where they sell**, matched to sales, and must tell users the recovery procedure when the pack reaches the scrap condition; neither may refuse packs handed over by repairers, battery-swap operators or scrap-vehicle dismantlers; collected packs go only to licensed comprehensive-utilisation firms (Art. 19–20); digital ID and traceability (Art. 9–12, 24) | Order No. 73 dated **31 Dec 2025**, published 16 Jan 2026, **in force 1 Apr 2026**; Art. 50 repeals the 2018 Interim Measures (MIIT 2018 No. 43), the 2018 traceability rules, the 2019 outlet guide and the 2021 cascade-use measures | Yes. **Art. 32(4)**: failure to meet the collection duty (Art. 14–15): order to correct, then warning or fine **up to CNY 50 000**; **Art. 36**: handing packs to an unqualified party, **CNY 10 000–30 000**; **Art. 39**: refusing to report or obstructing inspection, up to CNY 30 000 plus up to CNY 10 000 on the responsible person | MIIT, NDRC, MEE, MOT, MOFCOM, SAMR, Order No. 73, Interim Measures on the Recycling and Comprehensive Utilisation of Retired NEV Power Batteries, http://www.hunan.gov.cn/zqt/zcsd/202601/t20260119_33895488.html (Hunan government site, 19 Jan 2026, official text) | **A**, fetched |
| **US** | all | **No federal mandate.** EPA (May 2026): "no widely accepted U.S. lithium-ion battery recycling rate, but the current rate is assumed to be low"; disposal bans for rechargeable batteries in more than 15 states | – | state by state | WasteDive on the EPA report, https://wastedive.com/news/epa-best-practices-battery-collection-recycling/820100 (13 May 2026) | B, fetched |
| | Portable and medium-format (4.4–25 lb) | State EPR laws with plan-based goals. Illinois: law effective 1 Jan 2026, collection points statewide by end-2028, labels from 2029; Vermont expanded 2026; Washington SB 5144: goals of at least 60 % rechargeable and 70 % primary (digest of the bill, no deadline), medium-format from 2029. The Illinois statute (415 ILCS 205/30) was unreachable | 2026–2029 | state enforcement; amounts not found | Facilities Dive, "New laws 2026: battery EPR…", https://www.facilitiesdive.com/news/new-laws-2026-battery-epr-waste-recycling-organics-landfill-policy/808856/ (2026, fetched); Washington goals: Resource Recycling, https://resource-recycling.com/e-scrap/2023/04/20/washington-state-lawmakers-pass-battery-epr-bill (20 Apr 2023, **excerpt, UNVERIFIED**) | B fetched / B− |
| | EV traction | **Colorado SB26-003** (signed 3 Jun 2026): automakers and propulsion-battery makers must collect unwanted batteries from dismantlers and solid-waste facilities at no cost to them; landfill ban 1 Jul 2029; first public report 2030; recycler recovery 90 % Co and Ni, Li 50 % from 2031, 80 % from 2035; **no collection percentage**. About 330 000 vehicles reach end of life in Colorado a year. California SB 615 (traction-battery recovery fund) was still a bill in July 2026 | 2029–2035 | state enforcement; amounts not found | Resource Recycling, https://resource-recycling.com/policy-now/2026/06/12/colorado-and-california-bills-take-aim-at-battery-recycling-gaps/ (12 Jun 2026, fetched); SB 615 status: https://www.autocare.org/detail-pages/blog/aina/2026/07/10/june-state-affairs-update (10 Jul 2026, **excerpt**) | B fetched; B− for SB 615 |
| | Covered electronics | California SB 1215 (2022) adds battery-embedded products to the e-waste law; California AB 2440, and the New Jersey and New York targets, **not found** | – | – | search digest (https://www.facilitiesdive.com/…, Resource Recycling) | B−, `UNVERIFIED` for AB 2440, NJ, NY |
| **RoW: India** | Portable rechargeable (consumer electronics) | Schedule II (vi): **50 % in FY2022-23, 60 % in FY2023-24, 70 % from FY2024-25**, of the quantity placed on the market **5 years earlier** (FY2017-18 …); 100 % collection and recycling by the end of each ten-year compliance cycle, carry-forward up to 60 % of the average annual quantity | FY2022-23 to FY2031-32 and later cycles | Yes: Rule 11(7) (suspension, cancellation or Environmental Compensation) and Rule 13; EPR met by certificates bought from registered recyclers or refurbishers; where no certificate exists the producer must collect itself | Government of India, MoEFCC, Battery Waste Management Rules 2022 (Gazette Extraordinary, Part II Sec. 3(ii)), Schedule II, https://cpcb.nic.in/uploads/hwmd/Battery-WasteManagementRules-2022.pdf | **A** (as notified 2022; 2023–2025 amendments not checked), fetched |
| | Portable, other | Schedule II (vii): **50 % FY2025-26, 60 % FY2026-27, 70 % from FY2027-28**, of the quantity placed on the market **3 years earlier** | from FY2025-26 | as above | same | **A** (same caveat) |
| | Industrial (incl. ESS) | Schedule II (ix): **40 % FY2022-23, 50 % FY2023-24, 60 % FY2024-25, 70 % from FY2025-26**, of the quantity placed on the market **3 years earlier**; 7-year compliance cycle | FY2022-23 to FY2028-29 and later | as above | same | **A** (same caveat) |
| | EV three-wheelers | Schedule II (x): **70 % from FY2024-25** of the quantity placed on the market 3 years earlier (FY2021-22 …) | FY2024-25 to FY2030-31 and later | as above | same | **A** (same caveat) |
| | EV two-wheelers | Schedule II (xi): **70 % from FY2026-27** of the FY2022-23 quantity (a 4-year lag); registration and reporting only before | FY2026-27 to FY2032-33 and later | as above | same | **A** (same caveat) |
| | EV four-wheelers | Schedule II (xii): **70 % from FY2029-30** of the FY2021-22 quantity (an 8-year lag) | FY2029-30 to FY2042-43 | as above | same | **A** (same caveat) |
| | Automotive (lead-acid, outside Li-ion) | 30 / 50 / 70 / 90 % FY2022-23 to FY2025-26 | – | – | same | A, not used |
| **RoW: Korea** | EV | no collection percentage found. The EEEV Act delegates collection-centre operation for used EV batteries to KECO (2021 amendment); one digest says the obligation to return EV batteries to local governments was abolished for EVs registered from 2021; EPR scope for electronics widened from 2026 | – | – | IEA policy page on the EEEV Act, https://www.iea.org/policies/16960-act-on-resource-circulation-of-electrical-and-electronic-equipment-and-vehicles-eeev-act (fetched); enviliance.com report 13900, https://enviliance.com/regions/east-asia/kr/report_13900 (**excerpt**) | B / B−, no target |
| **RoW: Japan** | EV | **voluntary**: salvage firms remove batteries; unfit ones go to a voluntary programme of the Japan Auto Recycling Partnership, makers pay. METI and the Environment Ministry reviewed a report on 16 Jun 2026 to make maker collection a legal duty (Automobile Recycling Law) and set up a working group in summer 2026; no rate or date | none yet | none today | just-auto.com, https://www.just-auto.com/?p=194348 (2026, fetched); SMM, https://news.metal.com/newscontent/103961740-japón-estudia-la-recogida-obligatoria-de-baterías-para-vehículos-eléctricos (fetched) | B, fetched |
| | Small rechargeable | JBRC voluntary take-back at retailers (paid collection since 1 Apr 2024, the fees note) | – | none | the fees note | see the fees note |
| **RoW: Brazil** | EV and all Li-ion | PNRS (Law 12.305/2010) assigns reverse logistics to the chain; CONAMA 401/2008 covers portable batteries; **no collection percentage found** (searched, no page read); Bill 753/2026 (take-back for PV panels, batteries, storage) is before three committees; a 2025 Senate bill for an EV-battery recycling policy is pending | none | none yet | pv magazine, https://www.pv-magazine.com/2026/08/06/brazil-proposes-mandatory-take-back-scheme-for-solar-panels-batteries/ (6 Aug 2026, fetched); Agência Senado, https://www12.senado.leg.br/noticias/materias/2025/06/16/projeto-institui-politica-para-reciclagem-de-baterias-de-veiculos-eletricos (16 Jun 2025, **excerpt**) | B fetched; CONAMA targets `UNVERIFIED` |

---

## 2 (b) Achieved collection (latest year)

| Region | Figure | Year | Base and caveat | Source | Grade, fetched/excerpt |
|---|---|---|---|---|---|
| **EU** | **49 %** portable (Eurostat, as in R-C). 17 member states at or above 45 %; Cyprus 40–45 %; Greece, Italy, Malta, Hungary, Portugal, Slovenia, Spain below 40 %; Romania and Sweden no data. EU 2020: 47.4 %, peak 51.3 % (2019). **No collected-rate figure for EV batteries** (unreported) | 2023 (next update Nov 2026) | base = 3-year average sales (Annex XI), so a growing market lowers the rate; portable, all chemistries | Eurostat Statistics Explained, "Waste statistics – recycling of batteries and accumulators", https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Waste_statistics_-_recycling_of_batteries_and_accumulators (data extracted Nov 2025); EEA, https://www.eea.europa.eu/en/circularity/thematic-metrics/materialsandwaste/batteries-collection-rate | A for the portable figure, fetched; **C as a proxy for the EV stream** |
| **CN** | **Plausible range 0.37–0.49** of retired NEV packs (2025): R-C 400 kt formal ÷ 820 kt = 0.49; Mysteel 301.7 kt recycled ÷ 819 kt retired = 0.37 (the fees note note). Both are "recycled by licensed firms" shares and include some non-traction material. The white-list firms (156 in five batches) **processed 623 000 t in 2024** of 3.8 Mt nominal capacity (utilisation under 18 %); 623 kt is *throughput*, production scrap included, so it is not a collection numerator. | 2024–2025 | **The "75 % unlicensed" figure (2024 white paper, via CarNewsChina) is the unlicensed workshops' share of all recycling throughput, production scrap included, not their share of retired packs; the 0.25 lower bound drawn from it in the first version of this note is withdrawn.** Retired volume 820 000 t is an estimate (R-C: 450–1 040 kt) | R-C §5; Mysteel via the fees note; CarNewsChina, https://carnewschina.com/2026/01/30/unlicensed-workshops-reportedly-dominate-chinas-ev-battery-recycling-posing-environmental-and-safety-risks/ (30 Jan 2026) | B− (range of two secondary sources; the white paper not opened) |
| **US** | **no figure**. EPA (13 May 2026): "assumed to be low". A search digest quotes "less than 15 %" for the EPA report, **not found on the fetched page: `UNVERIFIED`**. IEA's 45 % is a global modelling assumption (R-C) and **probably overstates the US** (§6.4) | 2026 | – | WasteDive, https://wastedive.com/news/epa-best-practices-battery-collection-recycling/820100 (13 May 2026) | B, fetched; 15 % `UNVERIFIED` |
| **RoW: India** | no collected-tonnage figure found. 4 022 producers and 487 recyclers registered on the CPCB portal (Dec 2025); certificate floor-price and audit gaps (2023 CPCB audit of plastic certificates, as digest) | 2025 | registration is not collection | gravitaindia.com, https://www.gravitaindia.com/blogs/battery-waste-management-rules-2025-compliance-guide-india (2 Mar 2026, **excerpt**) | B−, excerpt |
| **RoW: Korea** | not found | – | – | – | `UNVERIFIED` |
| **RoW: Japan** | EV: about **13 000 packs a year** recovered by the voluntary scheme; ministry projection ≈ 50 000 retired in FY2026, 130 000 in FY2030, 400 000 in FY2040. Small cells: about 10 % in 2002–2010 (old) | 2025–2026 | packs not tonnes; chemistry and mass not stated | just-auto, https://www.just-auto.com/?p=194348 (fetched); Kyoto University, https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/179792/1/j.resconrec.2013.09.011.pdf (**excerpt**) | B, fetched; 10 % B−, excerpt |
| **RoW: Brazil** | e-waste collection 3 % (2022), the R-C proxy | 2022 | not battery-specific | R-C [17] | A (in R-C) |

---

## 3 (c) Who pays, and how much

All fees in the EU and India are **producer-paid**, not holder-paid. The ones already found in
the fees note are cited and converted on the same basis; this note adds no new per-kg fee because **the EU
schedule for EV and industrial batteries was not found**.

| Region | Who pays | Fee | $/t Li (arithmetic) | Source | Grade, fetched/excerpt |
|---|---|---|---|---|---|
| **EU, portable** | producer → PRO | France, Ecosystem 2025: €0.47/kg Li-ion with Co, €0.50 without; an indicative 2026 range of €0.40–0.60/kg for the same scheme | NMC: 470 × 1.1355 ÷ 0.016 = 33 355 → **33k**; LFP: 500 × 1.1355 ÷ 0.013 = 43 673 → **44k** (per t Li *placed on the market*). Range €0.40–0.60: 28k to 52k. Per t Li **collected**: 33 355 ÷ 0.49 = 68 072 and 43 673 ÷ 0.49 = 89 128, i.e. **68k–89k**. *Caveats.* (1) The fee is charged on **this year's** sales, the collection rate is measured against the **average of the three preceding years**: at 10 % annual sales growth, this year's sales are about 1.21 times that average (1.1²), so the cost per collected tonne is about 1.2 × higher (82k–108k); at zero growth there is no correction. (2) Portable cells carry more Li per kg of product than a pack (less housing), so 1.3–1.6 % Li probably overstates the mass needed and the true $/t Li is lower; no portable Li content was sourced | the fees note [3] (regsurance.com, 30 Jan 2026, https://regsurance.com/battery-epr-fees-what-drives-cost-and-how-to-reduce-it-chemistry-weight-collection-obligations-with-real-country-examples-and-rates/); range: https://vatcompliance.co/?p=28868 (2026, **excerpt**) | B− / B−, excerpt |
| **EU, ESS** | producer → PRO | Belgium, Bebat 2025: €2.89/kg Li-ion ESS ≤ 16 MWh | 2 890 × 1.1355 ÷ 0.013 = 252 427 → **252k** per t Li placed (the fees note) | the fees note [3] | B− |
| **EU, EV** | producer → PRO | **not found**; national schemes choose per kg, per battery or hybrid (regsurance digest) | – | https://regsurance.com/?p=2880 (**excerpt**) | `UNVERIFIED` |
| **CN** | producers run their own networks (Order No. 73 Art. 14–15); **no fee schedule**. The collector is paid by the recycler (the fees note: CNY 9 500–32 000/t pack) and spends CNY 3 000/t on compliant collection | – | the fees note: collector cost 34k (LFP) / 28k (NMC) | the fees note; Order No. 73 (§1) | A / B |
| **US** | no federal EPR fee; Colorado makers must take batteries from dismantlers free of charge; **no fee schedule found**. Market gate fee $1.50–2.00/kg LFP (the fees note) | – | the fees note: 115k–154k | the fees note; Resource Recycling (§1) | B−, `UNVERIFIED` for fees |
| **RoW: India** | producer → recycler (EPR certificate, INR per kg of **recovered** metal; CPCB guideline of 16 Sep 2024) | Li INR 2 400/kg (band 720–2 400), Ni, Co, Mn 555, Cu 270, Al, Fe 120 | **Per t Li *recovered*, all metals included**: NMC622 = Li + 5.07 Ni + 1.70 Co + 1.58 Mn = 7 035 INR/kg Li ÷ 95.84 = 73.4k at 100 % band, **22.0k** at 30 %; LFP (Li + 8.05 Fe) 10.5k–35.1k (the fees note). **Li alone: 2 400 INR/kg ÷ 95.84 = 25.0k $/t Li** (30 %: 7.5k). *Per t Li placed on the market*, with Schedule II's 70 % collection and 100 % recycling of it and **full Li and metal recovery (assumption)**: Li alone 0.70 × 25.0k = **17.5k** (5.3k at 30 %); NMC622 all metals 0.70 × 73.4k = **51k** (15k at 30 %) | the fees note [27] (Lexplosion summary of the CPCB guideline, https://lexplosion.in/cpcb-issues-guidelines-for-environment-compensation-to-be-levied-for-violation-of-various-provisions-of-battery-waste-management-rules-2022-prescribes-environmental-compensation-in-different-regimes/); Schedule II (§1) for the 70 % | B (guideline itself not read) |
| **Korea, Japan, Brazil** | Korea: producers under EPR via KECO; Japan: makers pay JARP cost; Brazil: chain reverse logistics | none found | not convertible | §1 URLs | `UNVERIFIED` |

Reading the table. The one regulated Li-ion fee on the **EV-relevant** side with a published
level is India's certificate (per t Li recovered: 25k for Li alone, 22–73k with the other metals
of an NMC622 pack). The EU portable fee (≈ 68–89k $/t Li collected before the growth factor) is
a per-kg fee on small batteries; it is a proxy for what a producer pays to get a *low-value*
mixed stream collected, not an EV tariff.

---

## 4 (d) What happens to uncollected batteries

| Region | What happens | Source | Grade, fetched/excerpt |
|---|---|---|---|
| **EU** | **Art. 70(1): "Collected waste batteries shall not be disposed of or be the subject of an energy recovery operation."** This binds the *collected* stream only; **there is no landfill ban on uncollected batteries in the Regulation**, and the note's earlier memory of a Directive landfill ban is withdrawn. Portable batteries are stockpiled in households and mix with general waste (EEA: "mixing with other waste streams and household stockpiles"). Shredded black mass is now **hazardous waste** (Commission, adopted 5 Mar 2025; export to non-OECD countries banned; most black mass used to go to Asia; mandatory 9 Nov 2026 is from a digest) | Regulation (EU) 2023/1542, Art. 70(1), http://publications.europa.eu/resource/celex/32023R1542; EC, https://environment.ec.europa.eu/news/battery-related-waste-codes-update-set-boost-circular-economy-2025-03-05_en (5 Mar 2025); EEA (§2); Fastmarkets, https://fastmarkets.com/insights/european-battery-regulations-to-restrict-black-mass-exports (**excerpt**) | **A** for Art. 70(1) and the black-mass rule, fetched; digest for 9 Nov 2026 |
| **CN** | Unlicensed workshops re-film cells with over 50 % of capacity and resell them to two- and three-wheeler, power-bank and storage makers; the rest is stripped for metal; a workshop makes about CNY 10 000 per vehicle and can outbid licensed recyclers by up to 30 %. Since 1 Apr 2026: a scrapped NEV without its pack counts as an incomplete vehicle (Art. 21), retired packs may not be used in e-bikes (Art. 22), packs go only to licensed firms (Art. 19–20, fine CNY 10–30k, Art. 36) | CarNewsChina (§2); Order No. 73 (§1) | A for the Order; B− for the workshop economics |
| **US** | Landfill bans for rechargeable batteries in more than 15 states; Colorado ban from 1 Jul 2029; battery fires at waste facilities drive state action; low recycling rate assumed, the remainder goes to disposal or storage | WasteDive; Resource Recycling (§1) | B, fetched |
| **India** | informal recyclers and fake or unaudited EPR certificates (no floor price, weak audit) | gravitaindia (§2); IAS Gyan via the fees note, https://www.iasgyan.in/daily-editorials/the-missing-link-in-indias-battery-waste-management | B− |
| **Japan** | voluntary scheme; the ministry cites fire risk, illegal disposal and salvage-yard burden as reasons for the new rule | just-auto (§1) | B |
| **Korea, Brazil** | not found | – | `UNVERIFIED` |

Not found anywhere: informal **export** volumes of used EV batteries (EU or US to Africa, Asia)
and household stockpile sizes.

---

## 5 Proposed bible representation

Not adopted here. Per region: `achievedCollection` (the engine floor),
`mandatedCollection` (the policy clock's reference vector, 2026..2036) and `eprFee`. Fractions
(0–1). The EU "by 31 Dec" targets count for the calendar year they name and every later one;
India's financial years are shown by the calendar year they start (FY2026-27 = 2026).

**How the composite vector is built (fix 11).** The engine retires one composite stream, mostly
EV and ESS in Li mass. The reference vector is the legal rate per category weighted by the
2025 deployment split of `world.cells2025` (grade C): EV 1 182 / storage 330 / portables 80 GWh
of 1 592 = **74.2 / 20.7 / 5.0 %**, taken as 74 / 21 / 5 %. LMT is not in that split and is left
out of the composite (its own vector is in the EU note text). The EU duty for EV and industrial
batteries has no percentage; its **upper reference is `maxCollection` (EU 0.95, assumption)**.
EU composite = 0.74 × 0.95 + 0.21 × 0.95 + 0.05 × P(t) = 0.9025 + 0.05 × P(t), with the portable
rate P(t) = 0.45 (2026), 0.63 (2027–29), 0.73 (2030–36): **0.925, 0.934, 0.934, 0.934, 0.939 × 7**.
It follows that the schedule hardly moves the EU composite (0.925 to 0.939): its weight is the
EV take-back duty, not the portable step. India: every category is 0.70 throughout 2026–2036
(portable and industrial from FY2025-26 at the latest, EV three-wheelers from FY2024-25,
two-wheelers from FY2026-27, cars from FY2029-30), so the composite is **0.70 × 11** in India;
the RoW reference is capped at `maxCollection` 0.60 and India's share of the RoW stream was not
sourced, so no RoW-wide legal vector exists.

```ts
// Refs. EUROSTAT, IEA_RECYC, TIANXIA_RECYC, NPR_BATTERY already exist in lithium.ts; if the fees note
// merges first, reuse its REGSURANCE_EPR / LEXPLOSION instead of redefining them.
const EU_BATT_REG: Ref = { source: 'Regulation (EU) 2023/1542 concerning batteries and waste batteries, Art. 59-61, 70, 93, Annex XI (Publications Office XHTML)', url: 'http://publications.europa.eu/resource/celex/32023R1542', year: 2023 };
const CN_ORDER73: Ref = { source: 'MIIT and five bodies, Order No. 73, Interim Measures on the Recycling and Comprehensive Utilisation of Retired NEV Power Batteries (31 Dec 2025, in force 1 Apr 2026)', url: 'http://www.hunan.gov.cn/zqt/zcsd/202601/t20260119_33895488.html', year: 2026 };
const CARNEWSCHINA_BATT: Ref = { source: 'CarNewsChina, Unlicensed workshops reportedly dominate China EV battery recycling (30 Jan 2026), citing a 2024 white paper', url: 'https://carnewschina.com/2026/01/30/unlicensed-workshops-reportedly-dominate-chinas-ev-battery-recycling-posing-environmental-and-safety-risks/', year: 2026 };
const WASTEDIVE_EPA: Ref = { source: 'WasteDive, EPA best-practice report on battery collection and recycling (13 May 2026)', url: 'https://wastedive.com/news/epa-best-practices-battery-collection-recycling/820100', year: 2026 };
const RR_COLORADO: Ref = { source: 'Resource Recycling, Colorado and California bills take aim at battery recycling gaps (12 Jun 2026)', url: 'https://resource-recycling.com/policy-now/2026/06/12/colorado-and-california-bills-take-aim-at-battery-recycling-gaps/', year: 2026 };
const IN_BWMR: Ref = { source: 'India, Battery Waste Management Rules 2022, Gazette Extraordinary, Schedule II (as notified; later amendments not checked)', url: 'https://cpcb.nic.in/uploads/hwmd/Battery-WasteManagementRules-2022.pdf', year: 2022 };
const REGSURANCE_EPR: Ref = { source: 'regsurance.com, Battery EPR fees: what drives cost (30 Jan 2026; 2025 rates of Ecosystem, Bebat, OPEN)', url: 'https://regsurance.com/battery-epr-fees-what-drives-cost-and-how-to-reduce-it-chemistry-weight-collection-obligations-with-real-country-examples-and-rates/', year: 2026 };
const LEXPLOSION_EC: Ref = { source: 'Lexplosion, CPCB environment-compensation guidelines of 16 Sep 2024 under the Battery Waste Management Rules 2022', url: 'https://lexplosion.in/cpcb-issues-guidelines-for-environment-compensation-to-be-levied-for-violation-of-various-provisions-of-battery-waste-management-rules-2022-prescribes-environmental-compensation-in-different-regimes/', year: 2024 };
```

```ts
'regions.eu-market.mandatedCollection': S('A', EU_BATT_REG,
  'portable (Art. 59(3)): 45 % by 31 Dec 2023, 63 % by 31 Dec 2027, 73 % by 31 Dec 2030, attain and maintain durably; LMT (Art. 60(3)): 51 % by 31 Dec 2028, 61 % by 31 Dec 2031; EV, industrial, SLI (Art. 61): all waste batteries to be taken back and collected separately, no percentage; base (Annex XI) = collected weight / average sales of the three preceding calendar years; Art. 59(7): Commission may amend method and target by delegated act by 18 Aug 2027; penalties national (Art. 93)',
  'composite vector 2026..2036 = 0.74 x 0.95 + 0.21 x 0.95 + 0.05 x portable (EV and storage at maxCollection 0.95, assumption; weights 74/21/5 % from world.cells2025, grade C): 0.925, 0.934, 0.934, 0.934, 0.939, 0.939, 0.939, 0.939, 0.939, 0.939, 0.939. Portable alone: 0.45, 0.63, 0.63, 0.63, 0.73 x 7. LMT alone: none, none, 0.51, 0.51, 0.51, 0.61 x 6 (2026-27 none; 2028 on 0.51; 2031 on 0.61)'),
'regions.eu-market.achievedCollection': S('C', EUROSTAT,
  'EU portable batteries collected 49 % (2023, all chemistries); 17 member states at or above 45 %; no EV-battery collection figure',
  '0.50: a portable-battery proxy for the whole Li-ion stream (unchanged, R-C); the Annex XI base is a 3-year sales average, which understates the rate in a growing market'),
'regions.eu-market.eprFee': S('B', REGSURANCE_EPR,
  'Ecosystem (France) 2025: EUR 0.47/kg Li-ion with Co, 0.50/kg without; Bebat (Belgium) 2025 EUR 2.89/kg ESS; no EV schedule found',
  '470 x 1.1355 / 0.016 = 33 355 and 500 x 1.1355 / 0.013 = 43 673 $/t Li placed; / 0.49 collection = 68 072 and 89 128 $/t Li collected (x about 1.2 at 10 % sales growth: fee on this year sales, base the three preceding years); ESS 2 890 x 1.1355 / 0.013 = 252 427. Producer-paid per kg placed on the market; a portable proxy, not an EV tariff; portable cells hold more Li per kg than packs, so the true $/t Li is lower'),

'regions.cn-market.mandatedCollection': S('A', CN_ORDER73,
  'no numeric collection target; Order No. 73 (31 Dec 2025, in force 1 Apr 2026): battery makers must set up recovery outlets in each province of sale (Art. 14), carmakers in each prefecture-level city of sale (Art. 15), matched to sales; fines up to CNY 50 000 for failing the duty (Art. 32), CNY 10 000-30 000 for handing packs to an unqualified party (Art. 36)',
  'none for 2026..2036: the policy clock can move only an enforcement level, not a legal rate'),
'regions.cn-market.achievedCollection': S('B', CARNEWSCHINA_BATT,
  'licensed-channel share of retired NEV packs 0.37-0.49 (R-C: 400 kt of 820 kt = 0.49; Mysteel: 301.7 kt of 819 kt = 0.37); white-list firms processed 623 kt in 2024 of 3.8 Mt capacity (throughput incl. production scrap, not a collection numerator); the 75 % unlicensed figure is a share of all recycling throughput, not of retired packs',
  'B- (two secondary sources, no primary statistic). 0.43 = mid-range (0.37 + 0.49) / 2; informal collection is not a loss: workshops re-film and resell cells, so the pack stays in use before it reaches scrap'),
'regions.cn-market.eprFee': S('A', CN_ORDER73,
  'no fee schedule: producers fund their own recovery networks (Art. 14-15); the collector is paid by the recycler (the fees note) and spends CNY 3 000/t',
  '0 in the bible; the collector cost 28-34k $/t Li is collectCost (30 000)'),

'regions.us-market.mandatedCollection': S('B', RR_COLORADO,
  'no federal mandate; states: Illinois portable and medium-format programme (collection points by end-2028), Washington SB 5144 (goals 60 % rechargeable, 70 % primary, no deadline), Colorado SB26-003 EV batteries (take-back from dismantlers, landfill ban 1 Jul 2029, recyclers 90 % Ni and Co, Li 50 % 2031 and 80 % 2035, no collection percentage)',
  'none for 2026..2036 as a national rate: no US total was read, so a national schedule would be invented; California SB 615 pending'),
'regions.us-market.achievedCollection': S('assumption', WASTEDIVE_EPA,
  'EPA 13 May 2026: no widely accepted U.S. lithium-ion battery recycling rate, the current rate is assumed to be low; IEA 0.45 is a global modelling assumption',
  '0.30 proposed (assumption): below the IEA 0.45 because EPA calls the US rate low and no US figure exists; above the price-driven 0.14 at scrap price 0 (0.45 x 0.05^0.4). 0.45 stays as collectionRate (share at break-even price); the choice between 0.30 and 0.45 is open'),
'regions.us-market.eprFee': S('B', WASTEDIVE_EPA,
  'no fee schedule; market gate fee 1.50-2.00 USD/kg LFP (the fees note); Colorado: makers take batteries from dismantlers at no cost to them',
  '0 as an EPR fee; the holder-side gate fee is the fees note (115k-154k $/t Li LFP)'),

'regions.row-market.mandatedCollection': S('A', IN_BWMR,
  'India, Schedule II as notified 2022, EPR target = share of the quantity placed on the market N years earlier: portable rechargeable 50 % FY22-23, 60 % FY23-24, 70 % from FY24-25 (5 years earlier); other portable 50 / 60 / 70 % from FY25-26 (3 years); industrial 40 / 50 / 60 / 70 % FY22-23 to FY25-26 (3 years); EV three-wheelers 70 % from FY24-25 (3 years), two-wheelers 70 % from FY26-27 (on FY22-23), four-wheelers 70 % from FY29-30 (on FY21-22); 2023-2025 amendments not checked. Korea, Japan, Brazil: none (Japan drafting)',
  'India-only vector 2026..2036 (FY starting that year): 0.70 x 11, since every category is at 0.70 by 2026 (cars join in 2029). The RoW reference is min(0.70, maxCollection 0.60) = 0.60 x 11: India share of the RoW stream not sourced'),
'regions.row-market.achievedCollection': S('assumption', IEA_RECYC,
  'Brazil e-waste collection 3 % (2022); Japan voluntary EV scheme about 13 000 packs a year (2026); India, Korea: no figure',
  '0.20 (R-C proposal, unchanged); no Li-ion collection rate for India, Korea, Japan or Brazil was found'),
'regions.row-market.eprFee': S('B', LEXPLOSION_EC,
  'India EPR certificate (CPCB, 16 Sep 2024): Li INR 2 400/kg of recovered metal (band 720-2 400), Ni/Co/Mn 555, Cu 270, Al/Fe 120',
  'per t Li recovered: Li alone 2 400 / 95.84 = 25.0k; NMC622 with Ni, Co, Mn 22.0k (30 % band) to 73.4k; LFP 10.5k to 35.1k (the fees note). Per t Li placed with 70 % collected and full recovery (assumption): Li alone 17.5k, NMC622 51k. 0 outside India'),
```

---

## 6 Recommendation for the engine

**6.1 What the engine does today (corrected).** The collected share is
`min(effMax, collectionRate × max(0.05, (p + D) / effCost)^collectElasticity)` (`src/sim/engine.ts`), with `collectElasticity` 0.4. `collectionRate` is therefore *not a floor*: it is
the share at worth = cost. At p ≈ 0 and D = 0 the share is `collectionRate × 0.05^0.4` =
`collectionRate × 0.30`, i.e. **0.15 for CN and EU, 0.14 for US, 0.06 for RoW**. The text of
this note that scrap price is 0 holds for the US; for CN and RoW the cross-check reports
non-zero levels at week 52 (CN payable 0.07, RoW 0.25 of cost; not re-run by me), so the share
there is above those figures.

**6.2 The real change: `max(floor, priceDriven)`.**
`share = min(effMax, max(floor_r(t), priceDriven_r))`, where `priceDriven_r` is the formula
above and `floor_r(0) = achievedCollection`. With §5's values (CN 0.43, EU 0.50, US 0.30 or
0.45, RoW 0.20) the floor binds wherever price-driven collection is below it, so **the baseline
run changes at e = 0** (collected tonnes rise where scrap is cheap) and the collector works below
`collectCost` on those tonnes. Someone has to carry that loss (an EPR fee, or the firm); that
should be decided before coding, and checked on a seed ensemble.

**6.3 The mandate lever and `setCollectionSupport` are separate.** The existing
`setCollectionSupport(regionId, {costFactor, maxBonus})` (`src/sim/engine.ts`)
is the *funded* lever: it lowers `effCost` and raises `effMax` (a subsidy or deposit). The new
mandate lever is a *floor by law*, with no money attached. They act together: a mandate raises
the floor, a subsidy makes the price-driven part reach it at a lower scrap price.

**6.4 Lever definition (e ∈ [−1, 1]).** Let `A` = achievedCollection and `M(t)` the reference
vector of §5 (capped at `U`, the region's upper reference).

- `e ≥ 0`: `floor(t) = A + e × (min(M(t), U) − A)`; e = 0 is today, **e = 1 is the legal mandate**.
- `e < 0` (deregulation): `floor(t) = A × (1 + e)`; e = −1 gives a floor of 0 (the share falls to
  the price-driven part).

**6.5 Range per region.** Sourced bounds are the two laws; every other upper bound is an
**assumption**.

| Region | Floor today (A) | Lower end (e = −1) | Upper reference U at e = 1 | Status of U |
|---|---|---|---|---|
| EU | 0.50 | 0 | portable law 0.73 (sourced, Art. 59); composite reference 0.925–0.939 from §5, EV and storage at `maxCollection` 0.95 | 0.73 sourced; **0.90–0.95 for EV: assumption** (the duty has no percentage) |
| CN | 0.43 (range 0.37–0.49) | 0 | 0.85 | **assumption** (engine ceiling `maxCollection` 0.92); no legal rate exists |
| US | 0.30 (or 0.45) | 0 | 0.80 | **assumption**; 0.30–0.80 is the range, no federal law |
| RoW | 0.20 | 0 | 0.60 (= `maxCollection`) | **assumption**; India's law is 0.70 (sourced) but is only part of RoW, so 0.70 is not the region ceiling |

**6.6 US floor, said plainly.** The bible's 0.45 comes from the IEA's global modelling
assumption (R-C); EPA says the US rate is "assumed to be low" and no US figure exists. **0.45
probably overstates the US.** Proposed: `achievedCollection` 0.30, an assumption (between the
price-driven 0.14 at p ≈ 0 and the IEA 0.45), `collectionRate` left at 0.45. Alternatively keep
0.45 with this caveat; the note does not choose.

**6.7 Where no mandate exists** (US federal, Brazil, Korea EV, Japan EV before a rule, China's
numeric rate): keep the achieved assumption as the floor, add **no legal clock**, and let the
price-driven part and a funded lever (`setCollectionSupport`) move collection. A mandate with a
date but no source would be a constant, against commitment 1.

**6.8 Fees.** `eprFee` is a transfer *to the collector or recycler*, paid by producers
(India 25k per t Li recovered for Li alone, 22–73k with the other metals; EU portable
68–89k per t Li collected before the growth factor). It nets against `collectCost`, not against
`disposalCost`, and defaults to 0 outside India and the EU.

**6.9 No new t = 0 constant** is needed beyond the floors above.

---

## 7 What is weak; open questions

**Weak.**

- **Grades.** EU Art. 59–61, 70, 93, 96 and Annex XI, China Order No. 73 and India Schedule II
  (as notified in 2022) were read in the primary text (A). The rest is secondary.
- **India's amendments (2023–2025) not checked**; the Schedule II rates may have changed. The
  base is "quantity placed on the market N years earlier", so 70 % equals 70 % of current
  retirements only where N matches the battery life (Schedule II sets N from the assumed life);
  the engine's rate is an approximation.
- **China's achieved rate** is a range of two secondary sources (0.37–0.49); no primary
  statistic. The workshop share is of throughput, not of retired packs.
- **US:** no collection rate exists; 0.30 and 0.45 are both assumptions.
- **No EV fee schedule** anywhere; EU and India fees are for portable or ESS batteries, or per
  kg of recovered metal.
- **Informal export and stockpiles** are not quantified. EU "landfill ban" is withdrawn: Art. 70(1)
  covers collected batteries only.
- **Penalty amounts:** only China's are known (Art. 32, 36, 39); EU national, India's
  environmental compensation rate and US state amounts not found.
- **Composite weights** (74/21/5) are grade C from 2025 deployment; EV and storage at
  `maxCollection` is an assumption; the legal schedule barely moves the EU composite.
- **Korea, Japan, Brazil:** one search each; no collected rate for Korea and Brazil.

**Open questions.**

1. Does the engine's "collected" share include informal channels that resell cells for reuse
   (China)? If the pack stays in use, informal collection delays scrap rather than losing it.
2. Who carries the loss on floor-forced tonnes below `collectCost` (§6.2)? The baseline run changes.
3. US floor 0.30 or 0.45 (§6.6)?
4. Should the lever be a rate (this note) or a penalty on non-delivery (an enforcement cost, a
   decision for the firm)?

### Pages not reached

Pages that failed or could not be opened: EUR-Lex HTML, ELI and PDF (202 to
scripted fetches; **use the Publications Office URL above**); legislation.gov.uk article 61
(404); policycommons (403); HSF Kramer (403); energy-storage.news (403); lawrbit (403); EEA
waste-batteries-collection (404); Illinois ILCS 415/205/30 (connection refused); impriindia
(404); Gasgoo (403); dialogue.earth (403); EPA webinar PDF (binary).

## 8 Sources opened (all on 2026-10-03)

1. Regulation (EU) 2023/1542, full text, Publications Office. http://publications.europa.eu/resource/celex/32023R1542 (A)
2. China Order No. 73, full text, Hunan government site. http://www.hunan.gov.cn/zqt/zcsd/202601/t20260119_33895488.html (A)
3. India, Battery Waste Management Rules 2022, Gazette PDF. https://cpcb.nic.in/uploads/hwmd/Battery-WasteManagementRules-2022.pdf (A, as notified)
4. European Parliament Legislative Observatory summary. https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1754181 (B)
5. compliancegate, EU Batteries Regulation timeline. https://www.compliancegate.com/?p=31904 (B)
6. lexaris table of contents. https://lexaris.de/library/tableofcontents/4646140
7. Eurostat Statistics Explained, recycling of batteries and accumulators. https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Waste_statistics_-_recycling_of_batteries_and_accumulators (A)
8. EEA, Batteries collection rate. https://www.eea.europa.eu/en/circularity/thematic-metrics/materialsandwaste/batteries-collection-rate (A)
9. European Commission, battery waste codes, 5 Mar 2025. https://environment.ec.europa.eu/news/battery-related-waste-codes-update-set-boost-circular-economy-2025-03-05_en (A)
10. Mondaq, SESEC, gov.cn summaries of the China measures (superseded by 2). https://www.mondaq.com/china/rail-road-cycling/1772584/ ; https://sesec.eu/?p=7324 ; https://english.www.gov.cn/news/202601/16/content_WS6969df0cc6d00ca5f9a089c0.html (B)
11. CarNewsChina, 30 Jan 2026. https://carnewschina.com/2026/01/30/unlicensed-workshops-reportedly-dominate-chinas-ev-battery-recycling-posing-environmental-and-safety-risks/ (B−)
12. Facilities Dive. https://www.facilitiesdive.com/news/new-laws-2026-battery-epr-waste-recycling-organics-landfill-policy/808856/ (B)
13. Resource Recycling, 12 Jun 2026. https://resource-recycling.com/policy-now/2026/06/12/colorado-and-california-bills-take-aim-at-battery-recycling-gaps/ (B)
14. WasteDive on the EPA report. https://wastedive.com/news/epa-best-practices-battery-collection-recycling/820100 (B)
15. IEA policy pages (India BWMR, Korea EEEV). https://www.iea.org/policies/25166-battery-waste-management-rules-2022 ; https://www.iea.org/policies/16960-act-on-resource-circulation-of-electrical-and-electronic-equipment-and-vehicles-eeev-act (B)
16. Down To Earth; meraev.com (India, superseded by 3). https://www.downtoearth.org.in/energy/new-battery-waste-management-rules-make-producers-accountable-for-recycling-85115 ; https://www.meraev.com/blog/ev-battery-recycling-rules-india-explained (B)
17. SMM (metal.com) and just-auto, Japan. https://news.metal.com/newscontent/103961740-japón-estudia-la-recogida-obligatoria-de-baterías-para-vehículos-eléctricos ; https://www.just-auto.com/?p=194348 (B)
18. pv magazine, Brazil Bill 753/2026. https://www.pv-magazine.com/2026/08/06/brazil-proposes-mandatory-take-back-scheme-for-solar-panels-batteries/ (B)
- Search digests only (pages not opened): HSF Kramer; IMPRI; enviliance.com (Korea); vatcompliance.co; Fastmarkets (black mass); Resource Recycling 2023; autocare.org; gravitaindia.com; Agência Senado; Kyoto University.
- From R-C and the fees note: Eurostat 49 %; IEA 45 %; Brazil 3 %; Ecosystem and Bebat fees; India certificate; US gate fee; Mysteel 819/301.7 kt.

---

## R56 (2026-10-04): US collection rate and who pays for collection, per region

Research note extending §1-§6. Every page named below was opened on 2026-10-04
unless the row says **excerpt** (search digest only). Grades and conventions as in the
Conventions section above. Fetch notes: the EPA report PDF and the Swiss, Czech, Dutch and
Japanese fee PDFs were read with `pdftotext`; CalEPA (AB 2832 report), ICCT and several
others answered 403 or gave no figures (list at the end). No engine or bible change.

**Result.** **There is no measured US collection rate for lithium-ion batteries**, and the
EPA report itself (full text read, May 2026) says so: "There is no widely accepted U.S.
lithium-ion battery recycling rate, but the current rate is assumed to be low", and the 5 %
often quoted "originated in Europe and is close to a decade old". The "less than 15 %" that a
search digest attached to this report (§2) is **not in the EPA text and is withdrawn**. What
is measurable is the consumer channel: in Minnesota, Call2Recycle collected **3.6 % (2023) and
5.4 % (2024)** of the rechargeable-battery pounds estimated to be sold (grade C: one channel,
all chemistries, a "rough estimate" of sales); scaled to the nation, Call2Recycle's 5.4 Mlb
(2023) is about **2.3 %** of sales. The one all-channel figure, Circular Energy Storage for
2019 via Linda Gaines (Argonne), is **54 %** of US-generated Li-ion "recycled" (9.5 % in the
US, 44 % exported to China; global 59 %), a recycler-intake figure that counts exports and
scrap and which Gaines herself calls "very hard to estimate". EV packs have no figure: NPR
(13 Jul 2026) says most EV batteries recycled in the US today are **factory scrap**, because
few old EVs exist. A Li-weighted US rate is therefore a scenario, not a statistic (table
below): **0.11-0.14** if the retired stream is portable-heavy (US 2026 retirements, C),
**0.33-0.48** if it follows the engine's EV/ESS deployment weights with an assumed EV rate of
0.3-0.5. **0.45 has no US support**; 0.30 sits inside the range and stays an assumption.
**Who pays:** the EU, India, Japan and the US state portable laws put the cost on
**producers** (EU: battery makers and importers, automakers for EV, through producer
responsibility organisations; India: producers buy certificates from recyclers; Japan: JBRC
members; US portable: producers through stewardship organisations); US EV has **no payer by
law** except New Jersey and Colorado, in practice the holder for LFP and the recycler for NMC;
**China** puts the duty on battery makers and carmakers' own networks with **no fee
schedule**; Korea has no EV-battery EPR yet. EU fees per t Li *placed on the market* span
**22k to 128k $** for portable Li-ion (Czechia to the Netherlands) and **7k to 18k $** for EV
packs (Czechia, Belgium), against a recycler loss of about **135k-166k $/t Li** (SAFELOOP,
€1.90/kg), so the EU EV tariffs cover roughly **5-13 %** of the cost (C).

### R56.1 US collection rate

| Figure | Value | Base, year, caveat | Source | Grade, fetched/excerpt |
|---|---|---|---|---|
| EPA: "no widely accepted U.S. lithium-ion battery recycling rate... assumed to be low"; "5 %... originated in Europe and is close to a decade old"; alkaline 4 %, lead-acid 99.3 % | no number | EPA, *Battery Collection Best Practices* report to Congress, §2.2, May 2026, https://www.epa.gov/system/files/documents/2026-05/battery-collection-best-practices-report-to-congress_508.pdf | **A**, fetched (full text) |
| EPA: Vermont "achieved a 25 % collection rate for batteries" (2022) | 25 % | **primary (single-use) batteries only**, not Li-ion: Vermont's Call2Recycle report gives 25 % (149 884 lb) in 2022 and 22 % (117 501 lb) in 2023 for *primary* batteries; rechargeable collected 59 467 lb in 2023, no rate | Vermont DEC, Call2Recycle 2023 Vermont Annual Report, https://dec.vermont.gov/sites/dec/files/wmp/SolidWaste/Documents/2023Call2RecycleVermontAnnualReport.pdf | **A**, fetched; relevance to Li-ion nil |
| Minnesota, Call2Recycle rechargeable (all chemistries) | collected 143 401 lb (2023), 193 826 lb (2024); estimated sold 4 008 570 lb and 3 616 656 lb; **3.58 %, 5.36 %**. Li-ion share of pounds collected 62 000 / 143 401 = 43 % and 81 833 / 193 826 = 42 % | sales are a "rough estimate... total market research and state population"; Call2Recycle channel only (retail, municipal, business), not retailer e-waste, ITAD or other HHW, so a low bound for the channel mix, not the national rate | Call2Recycle, *2023 & 2024 Minnesota Battery Recycling Report*, https://www.lrl.mn.gov/docs/2025/mandated/251585.pdf | **A** for collected pounds; **C** for the rate |
| National scaling | Minnesota 5.74 M of 334.9 M people = 1.71 %; implied US rechargeable sales 4.01 Mlb ÷ 0.0171 = **234 Mlb**; Call2Recycle US rechargeable 5.4 Mlb (2023) ÷ 234 = **2.3 %**; 6.4 Mlb (2025) ÷ 234 = **2.7 %** (sales held at the 2023 level) | assumes Minnesota consumption per head is typical; the population numbers are my inputs | Battery Network (Call2Recycle's US name), https://batterynetwork.org/?p=89055 (2023) and https://www.wastedive.com/news/battery-network-progress-report-2025-collection-fire-prevention/825744/ (2025), both fetched | C |
| Illinois EPR, first year (Jan 2026 start) | goal 950 000 lb; just over 320 000 lb collected by mid-2026, 28 % of it primary | all household batteries, no sales base | Resource Recycling, https://resource-recycling.com/e-scrap/2026/08/26/panelists-reflect-on-illinois-battery-epr/ (26 Aug 2026) | B, fetched |
| US 2019, Circular Energy Storage via L. Gaines (Argonne) | US-generated Li-ion 62 kt (from lifetime distributions); recycled in the US 5.7 kt (9.5 %); exported to China and recycled 27 kt (44 %); **total 54 %**; global 59 % (196 of 332 kt) | tonnes of cells, all uses, not Li. The slide's own caveat: "Material recycled is very hard to estimate: capacity not fully utilised, material may be stored or reused, multiple steps may cause miscounting, discards unknown". The "5 to 59 %" range seen on the web is Europe's 5 % against this global 59 % | https://il-act.org/wp-content/uploads/2023/05/PP3-LindaGainesGREEN-DRIVES-2023.pdf | B, fetched |
| US EV packs | **no rate**. Redwood California pilot (Ford, Volvo, VW, Toyota, the state): 1 268 packs, 19 models, about 0.5 Mlb, 82 % Li-ion, in one year; less than 5 % damaged or recalled; no denominator | cannot become a rate | https://eepower.com/news/redwood-materials-recycles-500k-pounds-of-ev-batteries/ (digest) | B-, **excerpt** |
| US EOL feedstock | about 90 kt of scrap batteries (end-of-life plus manufacturing scrap) in 2024; shredding capacity 155 kt (2023) to 230 kt (2024); US share of global Li-ion scrap 6 % (11 % by 2034) | EOL and production scrap not split | Fastmarkets, https://www.fastmarkets.com/insights/expansions-in-us-li-battery-recycling-capacity-raise-concerns-over-feedstock/ | B, fetched |
| Where recycled EV packs come from | "most of the EV batteries that get recycled in the U.S. right now are scrap from factories"; few genuinely old EVs | qualitative | NPR/KPBS, https://www.kpbs.org/news/economy/2026/07/13/ev-battery-recycling-has-a-math-problem (13 Jul 2026) | B, fetched |
| EV take-back channel | dealers and manufacturers take back EV batteries under warranty (EPA Table 1); no EV collection system yet (EPA §3.1.4); NJ Electric and Hybrid Vehicle Battery Management Act (Jan 2024) makes manufacturers responsible by stewardship plan | legal channel, no volume | EPA report §3; NJ: law-firm digest | A for EPA; B-, **excerpt** for NJ |

**Weighted Li rate (scenario, C).** Rate = w_EV × r_EV + w_ESS × r_ESS + w_p × r_p, with
r_p = 0.08 (between the measured channel rate 0.04-0.05 and an assumed all-channel 0.10-0.15),
r_ESS = 0.50 (assumption: contracted commercial assets) and r_EV = 0.3 or 0.5 (assumption,
**no source**).

| Weights (EV / ESS / portable, share of retired Li) | r_EV 0.3 | r_EV 0.5 | Where the weights come from |
|---|---|---|---|
| 0.74 / 0.21 / 0.05 | 0.33 | 0.48 | the engine composite, 2025 *deployment* split of `world.cells2025` (§5), grade C |
| 0.15 / 0 / 0.85 | 0.11 | 0.14 | US 2026 *retirements*, derived here (C): portable Li-ion sold 234 Mlb × 70 % Li-ion = 74 kt × 2.2 % Li = **1.6 kt Li** a year, assuming retirements track sales; EV: about 50 000 retiring packs × 30 kWh × 0.11 kg Li/kWh = 0.17 kt Li. Both are guesses; the point is the order of magnitude: the US retired stream in 2026 is probably **portable-dominated in Li**, the opposite of the deployment split |

Li content used: NMC pack 1.6 %, LFP pack 1.3 % (the fees note; check: 0.108-0.123 and 0.095 kg Li/kWh
from R-C ÷ about 160 and 130 Wh/kg pack). **Portable 2.2 % is new**: 0.11 kg Li/kWh × about 200
Wh/kg at battery level (C, assumption, no source), used only for portable rows.

### R56.2 Who pays, per region

FX as in the Conventions (EUR/USD 1.1355, CNY 7.10, INR 95.84) plus **assumptions** CZK 24.5 per
EUR, CHF 1 = USD 1.25, JPY 150 per USD (none sourced). $/t Li = fee per kg ÷ Li fraction × 1000.
"Placed" = per t Li in batteries sold; "collected" = divided by the collection rate.

| Region | Category | Payer, to whom | Fee (source value) | $/t Li (arithmetic) | Source | Grade, fetched/excerpt |
|---|---|---|---|---|---|---|
| EU (law) | all categories | **Producers** (Art. 56 ff., EPR from 18 Aug 2025) through PROs; for EV, industrial: take-back free of charge, all waste batteries of the category (Art. 61) | no common tariff, each PRO sets its own | rows below | Regulation (EU) 2023/1542 (§1) | A |
| EU: Czechia (Ecobat) | portable Li-ion up to 5 kg | producer → PRO | **CZK 7.70/kg** (Rev. F, 1 Sep 2025) = €0.314 | $0.357/kg: NMC 22k, LFP 28k placed (portable 2.2 %: 16k); collected at 0.49: 45k (NMC) | https://www.ecobat.cz/wp-content/uploads/2026/02/ECO-F-014_EG_A2_Tariff_EBAT_producer_Rev.F_sample.pdf | **A**, fetched |
| | industrial and EV batteries from 25 kg | producer → PRO | **CZK 2.50/kg** Li-ion (section "Electric vehicle batteries"); lead CZK 0.28/kg; up to 25 kg CZK 7.70/kg | €0.102/kg = $0.116: NMC **7.2k**, LFP 8.9k placed; at EV collection 0.5 (assumption) 14k-18k collected | same | **A** |
| EU: Netherlands (Stichting OPEN 2026) | portable and industrial Li-ion up to 1 kg | producer → PRO | per battery: ≤50 g €0.038, 51-150 g €0.184, 151-250 g €0.368, 251-500 g €0.661, 501-750 g €1.103, 751-1000 g €1.690, i.e. **€1.5-1.9/kg** (my division at mid-weight); **e-bike Li-ion €1.268/kg** (in the fees note as the 2025 rate) | €1.8/kg: NMC 128k, LFP 157k placed; e-bike $1.44/kg: NMC 90k | https://www.stichting-open.org/wp-content/uploads/2025/10/Waste-management-fee-batteries-2026.pdf | **A**, fetched |
| EU: Austria (ERP) | portable Li device batteries | producer → PRO | €1.020/kg (2026) | $1.158/kg: NMC 72k placed | ERP Austria tariff, search digest | B-, **excerpt** |
| EU: Belgium, vehicle contribution from 1 Jan 2026 | new EV, hybrid, PHEV propulsion battery | **buyer of a new vehicle**, collected by Febelauto; funds collection, transport, treatment, traceability | ≤40 kg €5 (NiMH, NMC) or €10 (LFP); >40-100 kg €15 / €30; >100-350 kg €25 / €50; **>350-1000 kg €50 / €100**; >1000 kg €0.10 / €0.20 per kg | at 500 kg: €0.10/kg NMC, €0.20/kg LFP: NMC 7.1k, LFP 17.5k placed | https://motorsactu.com/vehicules-electriques-en-belgique-nouvelle-taxe-recyclage-de-5-a-100e-des-janvier-2026/ (24 Dec 2025, citing Febelauto) | B, fetched |
| EU: Belgium (Bebat), France (Ecosystem) | ESS ≤ 16 MWh; portable | producer → PRO | €2.89/kg; €0.47-0.50/kg (the fees note) | 252k; 33k-44k placed (the fees note); portable 68k-89k collected (§3) | the fees note | B- |
| EU: **true cost of EV treatment** | EV Li-ion | recyclers absorb the loss today; the Regulation moves it to producers | **€1.90/kg loss** now, €0.13/kg profit possible after a 34 % cost cut (dangerous-goods transport 16 times a normal freight) | $2.157/kg: **135k (NMC) to 166k (LFP) per t Li treated**; CZ and BE EV fees cover 5-13 % of it | HHL Leipzig, SAFELOOP interim report, via https://solarmagazine.nl/nieuws-zonne-energie/i44653/van-1-90-euro-verlies-naar-13-cent-winst-per-kilo-zo-moet-recycling-batterijen-veranderen (1 Sep 2026) | B-, fetched (the report itself not opened) |
| Switzerland (not EU; reference) | EV battery, advance disposal fee | importer, passed to the buyer | **CHF 1.60/kg** (e.g. CHF 496.80 for 310.5 kg); Li-ion portable CHF 1.60/kg, other CHF 3.20/kg | $2.00/kg: NMC 125k, LFP 154k placed | INOBAT tariffs 1 Jan 2026, https://www.inobat.ch/jwa/vfs/web/inobat.ch/media/recyclingpartner/hersteller-importeure/gebuehren-beitraege/Geb%C3%BChrentarif%20E-Fahrzeuge_01%2001%202026_DE.pdf | **A**, fetched |
| **China** | NEV traction | **battery makers** (each province of sale) and **carmakers** (each prefecture city of sale) fund their own networks (Order No. 73 Art. 14-15); **no fee, no national subsidy** (digest); the recycler pays the holder for NMC and about zero for LFP (the fees note) | Hefei, an old local scheme: **CNY 10 per kWh** to makers who recycle | CNY 10 ÷ 0.095-0.123 kg Li/kWh = 81-105 CNY/kg Li ÷ 7.10 = **11k-15k $/t Li** | Order No. 73 (§1); Dialogue Earth, via search digest | A for the duty; B-, **excerpt** for Hefei (undated) |
| **US: portable** | rechargeable, primary | **producers** through stewardship organisations (Battery Network/Call2Recycle) in about 16 states: Vermont (rechargeable from 2026), Illinois (Jan 2026), Washington (rule in force 16 Jan 2026), New York (2010 law), California (by 1 Apr 2027) | rechargeable per-pound fee **not found**; primary $0.70/lb alkaline, $4.05/lb lithium primary (digest); Washington local-government cost about **$0.80/lb** rechargeable (2011); a Vermont at-home mailer trial cost **$136.58/lb** and was dropped | $0.80/lb = $1.76/kg: per t Li *collected* 80k (2.2 %) to 110k (1.6 %) | Vermont DEC report (fetched); Washington Ecology and Call2Recycle fees via search digests | B-, **excerpt** |
| **US: EV** | traction | **no federal rule**; NJ (2024) and Colorado SB26-003 (2026) make **makers** responsible; California advisory group (2022) recommended deposit and take-back, makers paying for abandoned vehicles (EPA §3.1.3, report itself not opened). In practice the **holder** pays for LFP and is paid for NMC | LFP gate fee **$1.50-2.00/kg**; NMC scrap **$2/kg or more** paid by the recycler; one Tesla pack quoted at **minus $1 800**; hybrid packs accepted at no cost | LFP 115k-154k paid by the holder per t Li; NMC +125k received per t Li (1.6 %) | NPR/KPBS (above); EPA §3.1; the fees note | B, fetched |
| **Japan** | small rechargeable | **JBRC members** (makers, importers, sellers; 429 firms, Mar 2026) | member fee per kg **not published**; paid collection for members' batteries ¥1 540 per pail up to 20 kg = ¥77/kg | ¥77 ÷ 150 = $0.51/kg: **23k $/t Li** at 2.2 % (JPY assumed) | JBRC, https://www.jbrc.com/wp-content/themes/jbrc/assets/pdf/business_owner_cost02.pdf | **A** for the pail fee, fetched |
| | EV | makers fund a voluntary scheme (§1) | no fee found | - | §1 | B |
| **Korea** | EV | no EV-battery EPR: the Ministry of Environment said it was "reviewing" it (study, industry council; undated article, c. 2023); EPR for electronics widened to all items from 2026; KECO runs collection centres; Aug 2026 MOU of the trade and climate ministries on a shared tracking and trading platform | no fee found | - | https://www.etoday.co.kr/news/view/2220438; Korea Times, 7 Aug 2026 (no EPR content) | B-, `UNVERIFIED` for amounts |
| **India** | all categories | **producers**, buying EPR certificates from registered recyclers | the fees note: Li INR 2 400/kg of recovered Li (band 720-2 400); a consultant digest says certificates were "undervalued" in January 2026, no market price | the fees note: 25.0k $/t Li recovered (Li alone) | the fees note [27]; greensutra.in digest | B / B-, **excerpt** |

### R56.3 Proposed bible values

| Key | Proposal | Grade | Reason |
|---|---|---|---|
| `regions.us-market.achievedCollection` | **0.30 stays, assumption**; the bible text should say: no measured rate; consumer channel 0.04-0.05 (Minnesota); Li-weighted scenarios 0.11-0.14 (portable-heavy retirements) and 0.33-0.48 (EV/ESS-heavy); **if the engine's US retired stream is portable-heavy, use 0.15**. `collectionRate` 0.45 has no US support; it is an upper estimate for an EV-take-back-driven stream | assumption (C range) | no sourced US rate exists; the "less than 15 %" is withdrawn |
| `regions.cn-market.achievedCollection` | **0.43 stays**; range now **0.37-0.80**: MIIT says utilisation was **more than 400 kt in 2025 (+32.9 %)** and a China Resource Recycling Association report says retirement was "nearly 500 kt", i.e. 0.80, against 820 kt (0.49) and 819 kt (0.37) in the fees note; the 400 kt numerator is "comprehensive utilisation" and may include production scrap | B- | denominators disagree by 1.6 times, no primary statistic; https://news.10jqka.com.cn/20260721/c678323724.shtml and https://news.10jqka.com.cn/20260904/c679600079.shtml (both fetched, Chinese press) |
| `regions.eu-market.achievedCollection` | **0.50 stays** | C | no new EU evidence; no EV figure exists |
| `regions.row-market.achievedCollection` | **0.20 stays** | assumption | Japan: Li-ion collected 584.8 t in FY2025 (+15 %, JBRC), recycled share of it 52 % (legal 30 %), no sales base; Korea, India no figure |
| payer, EU | **producers** (battery makers and importers; automakers for EV), through PROs | A (law) | Art. 56-61 |
| payer, CN | **battery makers and carmakers** (own networks); no fee | A | Order No. 73 Art. 14-15 |
| payer, US | **producers** for portable in about 16 states; for EV the **holder** (LFP) or the recycler (NMC), makers only in NJ and Colorado | B | EPA, NPR |
| payer, RoW | India: producers (certificates); Japan: JBRC members; Korea: none for EV | A / B | §1, JBRC |
| `eprFee` EU | keep the portable proxy 68k-89k $/t Li collected (FR); **add an EV tariff 7k-18k $/t Li placed** (CZ NMC 7.2k to BE LFP 17.5k; 14k-35k per t Li collected at an assumed EV rate 0.5); observed portable range 22k-128k placed | B- | five national tariffs read, not an EU average |
| `eprFee` CN | 0; optional subsidy 11k-15k $/t Li (Hefei, old) | B- | excerpt |
| `eprFee` US | 0 for EV; portable producers about 80k-110k $/t Li collected (Washington 2011 cost per pound, C) | C | old and thin |
| `eprFee` RoW | India 25k $/t Li recovered (the fees note); Japan about 23k $/t Li (paid-collection pail price, C); Korea 0 | B- | FX assumed |

### R56.4 What is weak

- **The US figure is a scenario**: the Minnesota sales base is a "rough estimate" and may
  include batteries sold inside products; Call2Recycle is one of several channels. The EV and
  ESS rates (0.3-0.5, 0.5) and the 0.08 all-channel portable rate are assumptions without a
  source.
- **The retirement weights (0.15 / 0.85) rest on two guesses** (portable retirements equal
  sales; 50 000 retiring EV packs of 30 kWh). They are only an order-of-magnitude check on the
  engine's deployment weights.
- **The 54 % (2019)** is a recycler-intake figure from one slide set, secondary, counting
  exports to China and probably production scrap; it must not be read as a collection rate.
- The CalEPA AB 2832 final report, the NJ act text, the Illinois statute and Call2Recycle's
  rechargeable fee were not read (403, binary or absent): no US EV fee and no take-back share.
- **EU tariffs differ by a factor of six** between countries (CZ CZK 7.70/kg, FR €0.47-0.50,
  AT €1.02, NL €1.5-1.9) and are set per PRO; GRS (Germany) was **not found**. Fees are per
  kg *placed*; collection rates are against a 3-year sales average (§3 caveat applies).
- FX for CZK, CHF and JPY, and 2.2 % Li for portable, are assumptions.
- India: market price of certificates not found, amendments not checked. Korea: no fee, one
  undated Korean article. Japan: no collection rate (no sales base), member fee unpublished.
- China: the Hefei subsidy is from a digest, undated; the 400 and 500 kt figures come from
  Chinese press summaries of MIIT and of a CRRA report, not the reports themselves.

### R56.5 Open questions

1. **Which stream does the engine retire for the US**: the deployment split (EV/ESS 95 %) or a
   retirement-weighted one (portable-heavy in Li until the 2012-2018 EV cohort retires)? This
   alone moves the US floor from about 0.15 to about 0.30-0.45.
2. May the engine's US EV collection follow the **NMC/LFP value split** (NMC recyclers pay for
   packs, LFP holders pay a gate fee)? The sourced economics suggest NMC collection is high and
   LFP low, which a single `achievedCollection` hides.
3. Should the EU EV tariff (7k-18k per t Li placed) be used given it covers only 5-13 % of the
   treatment cost? The gap is carried today by recyclers and, from 2025 under Art. 61, in law
   by producers.
4. Follow-up if wanted: GRS Batterien and Stiftung EAR schedules (Germany), CalRecycle's
   battery EPR programme costs, MIIT's own 2025 retirement figure, India's certificate trading
   price.

### R56 sources opened (2026-10-04)

EPA report PDF (A); Call2Recycle Minnesota report PDF (A); Vermont DEC Call2Recycle 2023 report
PDF (A); Gaines slides PDF (B); Ecobat CZ tariff PDF (A); Stichting OPEN 2026 PDF (A); INOBAT
EV and all-battery tariffs 2026 PDFs (A); JBRC annual report 2025 and cost sheets (A); Bebat
contribution page (A); Mondaq and Exponent (EPA report digests, B); Battery Network 2023 and 2025
pages (B); Resource Recycling Illinois (B); Fastmarkets feedstock (B); KPBS/NPR (B); Rockefeller
Institute science notes (B, origin of the 5-59 % range); motorsactu (Febelauto, B);
solarmagazine.nl (SAFELOOP, B-); 10jqka, two pages (MIIT 2025 figures, B); etoday Korea (B-).
Failed or not read: CalEPA AB 2832 report (403), ICCT 2023 (403), MDPI EV end-of-life (403),
Dialogue Earth (403), theevreport (403), kukinews (403), enviliance (paywall), Yale CIE page
(no numbers), CT PSI presentation (no figures).
