# Lithium: capacity under construction, FID'd or ramping at end-2026 (t0 pipeline)

Research date: 2026-11-17. Scope: what stood committed on 1 Jan 2027 beyond the running fleet, per stage, so the
engine's `investment.underConstruction.<node>.<project>` (`{ capacity t Li/wk, weeks to first output,
capex $ per t/wk }`) can start warm. **No engine or bible change here.**

**Result in one paragraph.** The t0 world is not empty of supply growth. Counting only projects past FID or
physically under construction, committed mined supply adds about **+160 kt LCE of run-rate in 2027, +120 in 2028, +150
in 2029 and +150 in 2030** (year-end run-rate, C). On a year-average basis, which includes the full-year effect of the
2026 restarts, the step is about +185, +140, +115 and +190 kt LCE. Against Cochilco's +289 kt supply growth for 2027
(2.004 to 2.293 Mt LCE) the named pipeline explains roughly 60 % of 2027; the rest is unnamed Chinese, African and recycled
supply that no source itemises. 2027 and 2028 are carried by ramps already under way (Manono, Sal de Oro, Sal de Vida, Fénix 1B,
Keliber). 2028-31 by four large projects (Rincon, Thacker Pass, PLS P2000, Mt Holland expansion) whose first output
is 1-5 years away. The engine's single project (Mt Holland, first output 1H 2030) is real but is the **last** of the
big ones, not the only one. Two decisions that landed in the last six weeks (PLS P2000 on 16 Oct, Kathleen Valley on 30 Sep) are in no earlier note.

## 0. Conventions

- Factors as in `lithium-2027-outlook.md` §0: LCE 0.1878, LiOH·H2O 0.1655, SC6 0.0279 t Li/t; cells 100 t Li/GWh
  (`lithium-2026-conversion-cells.md` §3). 1 kt LCE = 187.8 t Li = 3.612 t Li/wk. FX AUD 0.6475, EUR 1.15 (assumed).
- Grades A primary (filing, company release), B trade press that quotes a primary, C derived here (arithmetic shown),
  D recall, promoter claim or a search digest. **fetched** = page opened. **excerpt** = rests on a search-result excerpt;
  page not opened (many publisher pages returned 403 or 410). Anything not opened is **UNVERIFIED** in the grade column.
- "Added" = nameplate above the end-2026 run-rate, in the unit the source uses, converted to t Li/yr.
- Inclusion: past FID, or physically under construction, or running below nameplate. Pre-FID is in §6.
- Nodes as in `src/worldbible/lithium.ts` (`id:`). **No node exists for the DRC, Canada, or US refining**; those rows say so.
- Ramp convention for the totals in §5: linear from first output over the stated ramp (the stated ramp is mine, C, where
  no source gives one).

## 1. ORE: hard rock and lepidolite

| Project | Owner | Node | Added nameplate | t Li/yr (C) | Status at end-2026 | First output | Ramp | Capex | Source | Grade |
|---|---|---|---|---:|---|---|---|---|---|---|
| Mt Holland expansion | Covalent (SQM/Wesfarmers) | greenbushes (WA south) | +380 kt SC6 = 56.5 kt LCE | 10,590 | **FID 22 Jul 2026** | 1H 2030 | 1 y (assumed) | ~A$950 M total; $58 100 per t Li/yr | `lithium-2026-mining.md` §4 [10] | A/C |
| PLS P2000 (Pilgangoora, new Jimmagunya plant) | PLS | pilbara | to ~2.0 Mtpa SC from ~1.0-1.1 Mtpa (PLS FY27 guidance 1 030-1 100 kt, A) = **+~0.95 Mt SC6 = 141 kt LCE**; the added figure is not stated in the source, derived | 26,500 | **FID 16 Oct 2026**; A$175 M pre-FID spend Jun 2026 | Q3 CY2029 | ~6 months to full | A$1.9 bn (A$0.5/0.9/0.5 bn FY27/28/29); $46 400 per t Li/yr (C) | SMM 104162375 (fetched, B); Mining Weekly 16 Oct 2026 (403) | B/C |
| Kathleen Valley expansion | Liontown | none (WA north); nearest greenbushes | 500 to 780 kt SC (+280 kt SC6 = 41.6 kt LCE); processing 2.8 to 4.2 Mtpa ore | 7,810 | **FID ~30 Sep 2026**, early works and 5.5 MW ball mill ordered before | **not stated; 2028 assumed (UNVERIFIED)** | 0.75 y (assumed) | A$389 M expansion; total A$435-495 M; $32 200 per t Li/yr (C) | fool.com.au 30 Sep 2026 (excerpt); Argus 2884610 (excerpt) | B excerpt/UNVERIFIED |
| Greenbushes CGP3 | Talison (Tianqi/IGO, Albemarle) | greenbushes | +500 kt SC = 74 kt LCE | 13,900 | First ore Dec 2025; **fire 9 Jun 2026**, damage assessment open; IGO FY26 guidance unchanged | ramp to nameplate was mid-2026 | 5 months (IGO) | not isolated | SMM 103953083 (excerpt); `lithium-2026-mining.md` | B excerpt |
| Greenbushes CGP4 | Talison | greenbushes | not found | - | construction to start 2027: **pre-FID** | - | - | - | same | B excerpt |
| Finniss restart | Core Lithium | (NT; no node) | nameplate 1.2 Mtpa ore; concentrate ≈ 11 kt LCE/yr (outlook note, B) | ≈ 2,100 | **FID Mar 2026** (A$290 M backing), first concentrate 8 Sep 2026 | first shipment Dec Q 2026 | to nameplate mid-2028 | restart capex not found | Mining Weekly 18 Mar, 18 Sep 2026 (excerpt); outlook [9] | B excerpt |
| Bald Hill, Ngungaju restarts | MinRes; PLS | greenbushes; pilbara | 165 kt SC; ~200 kt SC | 3 900; 5 700 (C) | **Running** (first cargo Jul 2026; "full status" end Oct): at t0 run-rate, not pipeline. Their full-year effect lifts 2027 year-average output | - | - | - | outlook §2.2 (A/B) | B |
| Manono Northeast (DRC) | Zijin (JV with Cominière/Jinxiang; ownership sources differ) | **none: no DRC node** | 130 kt LCE/yr at full capacity (2028); concentrate quoted 0.85-1.0 Mt/yr, sources conflict | 24,400 | Plant commissioned May-Jun 2026, first shipment to China Jun 2026; 2026 target 30 kt LCE | Jun 2026 | to full 2028 | US$1.4 bn; $57 400 per t Li/yr (C) | Engineering News 25 Mar 2026 (403); Mysteel 5120888; SMM 104037242 (excerpt) | B excerpt/D (conflicts) |
| Goulamina Phase 1 ramp | Ganfeng | mali | 506 kt SC nameplate; 2026 run-rate not found | - | Running since Dec 2024 (mining note) | - | - | - | Mysteel 5112006 (fetched) | B/gap |
| Bougouni Phase 1 ramp | Hainan Mining/Kodal | mali | 125 kt SC; Q1 2026 27 kt/quarter (108 kt/yr, excerpt) | +2.5 kt LCE to nameplate (C) | Running, record quarter Q1 2026 | - | - | US$65 M | Mysteel 5112006 (fetched); Northern Miner (excerpt) | B |
| Sigma Phase 1 ramp | Sigma Lithium | brazil | 270 kt SC5.5 nameplate; Q2 2026 35 kt (140 kt/yr); guidance 240 kt in 12 months | +13.6 kt LCE to 240 kt (C) | Running; labour-authority waste-pile order Jan 2026, suspension 8 Sep reversed on appeal Oct 2026 | - | ~1 y | - | Mining.com, Mining Weekly 7 Oct 2026, SMM 104020948 (excerpts) | B excerpt |
| Zijin other (Xiangyuan Hunan, Lakkor Tso, 3Q Ph 2) | Zijin | cn-mines, argentina | company 2026 target 120 kt LCE; 2028 target 270-320 kt; Manono +100 and 3Q Ph 2 +20 explain 120 of the +150-200; **remainder +30 (low end) not itemised** | 5,600 | Xiangyuan 5 Mtpa beneficiation and smelter "commissioned" mid-2026; design 130 kt LCE conflicts with the company total, not used | 2027-28 | - | - | SMM 104089313 (excerpt) | D |
| Zimbabwe mines (Bikita, Kamativi, Sabi Star) | Sinomine; Yahua; Chengxin | bikita | no mine expansion found; the constraint is the 2027 concentrate ban (see §3) | - | - | - | - | - | - | gap |

Reading. Hard-rock **committed** additions are lumpy: 2027 small (restarts' annualisation, Sigma, Bougouni), 2028 Kathleen
Valley, 2029 PLS, 2030 Mt Holland. Brownfield hard rock costs $32 000-58 000 per t Li/yr. Jianxiawo (CATL lepidolite, up to
46-60 kt LCE) is a **restart option**: safety permit late Jun 2026, environmental authorisation pending on 7 Aug (SMM, B).
It is not committed; Benchmark cut its 2026 output from 62.5 to 32 kt LCE. It is the swing item of the 2027 balance, not pipeline.

## 2. Brine and integrated producers (carbonate, hydroxide, LiCl from salar, DLE, clay, geothermal)

| Project | Owner | Node | Added | t Li/yr (C) | Status end-2026 | First output | Ramp | Capex | Source | Grade |
|---|---|---|---|---:|---|---|---|---|---|---|
| Rincon (starter 3 kt + expansion) | Rio Tinto | argentina | +57 kt LCE (60 total); a search excerpt gives 28 kt for the first stage, unresolved | 10,700 | Construction approved Dec 2024, US$1.175 bn financing; starter plant exported first 200 t Mar 2026 | Jan 2028 | 3 y (Rio) | US$2.5 bn (Rio 2024), US$3 bn in one trade article; $221 900 per t Li/yr | Rio release 2024 (mining note [41]); panorama-minero 56 projects (fetched) | A/B |
| Sal de Vida Stage 1 | Rio Tinto | argentina | 15 kt LCE | 2,800 | **First production Q2 2026**, ahead of plan; Oct operating review: slower ramp, equipment availability | Q2 2026 | ~2 y (assumed) | with Fénix 1B US$1.4 bn / 25 kt = $298 000 per t Li/yr (C) | Rio release 2026 (fetched, A) | A |
| Fénix Phase 1B | Rio Tinto | argentina | 10 kt LCE (Fénix to ~40 kt) | 1,900 | **First production Q2 2026**, ramping | Q2 2026 | ~2 y | in the US$1.4 bn above | same | A |
| Sal de Oro Phase 2 | POSCO | argentina | 23 kt LCE (site to 48 kt) | 4,300 | **Plant inaugurated 14 Oct 2026**, ramps "during 2027 toward nameplate" | Oct 2026 | ~1 y | US$547 M one source (excerpt); $127 000 per t Li/yr (C) | industrialinfo 363653 (fetched, B); capex excerpt | B/D |
| Hombre Muerto West Ph 1 (Galan) | Galan | argentina | 4 kt LCE (LiCl), to 5.2 kt | 1,000 | Construction complete 1 Apr 2026, commissioning; first shipment H2 2026 | H1 2026 | 1 y | ~US$217 M (one article) | smallcaps; panorama-minero (excerpts) | B excerpt |
| Centenario-Ratones (DLE) | Eramet | argentina | 24 kt; 90 % in Jun 2026, ~100 % target end-2026: +2.4 kt | 450 | Running | - | - | US$595 M | Cochilco bimonthly via panorama-minero (fetched, B) | B |
| Cauchari-Olaroz | Ganfeng/LAR | argentina | 40 kt; 97 % of nameplate | +1.2 kt LCE | Running | - | - | - | mining note | A/B |
| Mariana Phase 1 | Ganfeng | argentina | 20 kt LiCl, started 12 Feb 2025; ramp state not found | - | Running | - | - | $73 900 per t Li/yr | mining note | gap |
| Tres Quebradas (3Q) | Zijin-Liex | argentina | Ph 1 20 kt LCE (30 kt with modification) commissioned Sep 2025; **Ph 2 "underway"**, combined 40-60 kt (WoodMac: 50 kt) | Ph 2 +20 kt = 3,800 | Ph 2 state unclear; assumed FID'd | **2028 assumed (UNVERIFIED)** | 1 y | not found | Mysteel 5098601; SMM 104089313 (excerpts) | D |
| Thacker Pass Ph 1 | Lithium Americas/GM | thacker | 40 kt LCE (carbonate) | 7,510 | **Under construction** since early 2023; detailed engineering > 95 %, procurement > 80 % (Q2 2026); US$1.8 bn spent; DOE advances US$1.209 bn to 30 Jun; > 1 600 on site | mechanical completion late 2027, ramp 2028 | 2 y (assumed) | US$2.93 bn Ph 1 ($390 000 per t Li/yr); tariff exposure US$80-120 M, new definitive estimate due H2 2026 | LAC Q1/Q2 2026 (excerpts) | A/B |
| Vulcan Lionheart (Germany, geothermal DLE) | Vulcan Energy | leverkusen (EU refining) | 24 kt LiOH·H2O = 21.1 kt LCE | 3,970 | **FID Dec 2025 (EUR 2.2 bn package), financial close May 2026**, all three segments under construction | H2 2028 | 1.5 y (assumed) | EUR 1 476 M (investor deck summary) = $428 000 per t Li/yr (C) | Mining Weekly 28 May 2026 (403); Quartr (excerpt) | B/D |
| Keliber (Finland, mine + refinery) | Sibanye-Stillwater | leverkusen | 15 kt LiOH·H2O = 13.2 kt LCE | 2,480 | Concentrator hot commissioning Apr 2026; **conditional refinery hot commissioning Q4 2026** | Q4 2026-2027 | steady state 2028 | not found | SMM 104101588 (excerpt) | B excerpt |
| Qinghai / Tibet salt lakes | Zangge (Zijin-controlled), CITIC Guoan, Qinghai Salt Lake | qinghai | Dec 2025: 160 kt built, 220 kt planned; Zangge 50 kt "full capacity in 2026"; CITIC Guoan 20 kt line on 19 Jan 2026 | +60 kt LCE planned, undated | partly running | - | - | - | SMM 103749155 (excerpt); Dec 2025 digest | D |
| SQM / Codelco (Atacama), Albemarle | | atacama | **no committed project.** Cochilco: Chile 325 kt (2026) to 335 kt (2027) LCE. Salar Futuro: permit 2029, investment 2030. Albemarle cut capex | +10 kt LCE from debottlenecking | - | - | - | - | BNamericas; Cochilco (excerpts) | B |

Reading. Brine and clay add **~200 kt LCE by 2031 at $130 000-430 000 per t Li/yr**, about 3-6 times the hard-rock
cost per tonne, and 3.5-5 years from decision (Rincon Dec 2024 to Jan 2028; Thacker Pass early 2023 to late 2027). Rio's
published goal is 200 kt LCE of capacity by 2028 across Argentina (Rincon, Sal de Vida, Fénix, Olaroz).

## 3. REFINED: merchant converters, hydroxide and carbonate plants

| Project | Owner | Node | Added | t Li/yr (C) | Status end-2026 | First output | Capex | Source | Grade |
|---|---|---|---|---:|---|---|---|---|---|
| Arcadia sulphate plant | Huayou (Prospect Lithium Zimbabwe) | arcadia | design ~6.5 kt Li (IEA, via conversion note); sulphate 50-60 kt/yr quoted; **~60 % in Jul 2026**, remaining ramp ≈ 2.6 kt Li = 13.8 kt LCE (C) | 2,600 | Commissioned 20 Jul 2026; first export Apr 2026; processes own ore only, no third-party | done | US$400 M | Mining Weekly 17 Jul 2026; equityaxis (excerpts); conversion note | B |
| Bikita sulphate plant | Sinomine | bikita | **capacity not found** | - | Under construction; Reuters: unlikely to be ready by 1 Jan 2027 | 2027 (H2 per outlook §2.2) | US$500 M | SMM 104054172 (fetched) | B (capacity gap) |
| Kamativi sulphate plant | Yahua-linked | bikita | capacity not found | - | "Investment stage" | - | US$200 M+ | same | B |
| Fourth Zimbabwean plant | unnamed | bikita | not found | - | targeted end-2027 | end-2027 | - | same | B |
| Zimbabwe total plan | | | ≈ 344 kt sulphate by 2030 = ~37 kt Li (C, 10.85 % Li) | 37,000 | Only 1 of 7 producers has commissioned | - | $1.45 bn committed (SMM) | equityaxis digest | D |
| Covalent Kwinana ramp | Covalent (SQM/Wesfarmers) | kwinana | 160 t/wk (8,320 t Li/yr); first product Jul 2025, 18-month ramp, so full ≈ Jan 2027 | residual ≤ 3,000 (C) | Ramping | Jul 2025 | in Mt Holland capex | `lithium-2026-conversion-cells.md` | B/C |
| AMG Bitterfeld module 1 | AMG | leverkusen | 20 kt LiOH = 3.3 kt Li; design capacity expected 2H 2026 | residual ≤ 1,500 | Running | Sep 2024 | - | conversion note | A |
| Tesla Robstown (TX) | Tesla | no US refining node | 20 kt LiOH = 3.3 kt Li | 0 | Operating Jan 2026, "fully ramped" Jul 2026 (blogs); at t0 run-rate | Jan 2026 | - | evwire, basenor (excerpts) | D |
| Nemaska Bécancour (QC) | Rio Tinto 53.9 % / Québec | none (no Canada node) | capacity **not confirmed in a fetched source** (recall 34 kt LiOH, D); construction 60 % at end-2025 | - | Under construction; feedstock decision Whabouchi vs Galaxy open | 2028 | Rio > C$300 M in 2026 | Mining Weekly 19 Feb 2026 (excerpt) | D |
| Canmax Sichuan phase 1 carbonate | Canmax | sichuan | 60 kt carbonate (unit "mt", read as LCE) = 11.3 kt Li | 11,300 | Phase 1 due end-Mar 2027; Phase II (spodumene, sulphuric acid) due end-2026, on-spec Q1 2027 | Q1 2027 | - | SMM 103858315; Mysteel 5114969 (excerpts) | D |
| Sichuan Guocheng lithium salt base | Guocheng | sichuan | 200 kt total base; Ph 1 trial from Apr 2026; **Ph 2 start early 2027, trial Jul 2028**; Ph 1 capacity not stated | - | Phase 1 trial | Apr 2026 | - | Mysteel 5108135 (excerpt) | D |
| Huayou Guangxi expansion | Huayou | none (Guangxi); nearest jiangxi | 50 kt carbonate; environmental approval notice Mar 2026 only | - | **pre-FID** | - | - | SMM 103877338 (excerpt) | D |
| Dazhong Hunan carbonate line | Dazhong | jiangxi | 20 kt carbonate; trial Jun 2026 | 3,800 | Trial | Jun 2026 | - | headline only | D |

Reading. Conversion is **not** the constraint. China's nameplate is far above demand (`lithium-2026-conversion-cells.md`) and the
Chinese additions here are small against it. The Western plants are the live ones: Kemerton idled (11 Feb 2026), Kwinana T1
running, Covalent ramping, Tesla Robstown running, Keliber, Vulcan and Nemaska due 2027-28. For the engine the REFINED pipeline
is Zimbabwe (the ban turns the sulphate plants into the gate on 2027 ORE supply: 120-150 kt LCE reaches China if only sulphate
is exported, about 250 kt otherwise, Mysteel in outlook §2.2) plus Keliber and Vulcan as integrated EU capacity.

## 4. PRODUCT: cell plants by region

Li content 100 t per GWh. Utilisation is low everywhere (world nameplate > 4 000 GWh vs demand ~1 600 GWh), so cell capacity
does not bind; the rows say what is built or being built, not what is needed.

| Region node | Project | Owner | GWh | t Li/yr | Status end-2026 | Output | Source | Grade |
|---|---|---|---:|---:|---|---|---|---|
| cn-cells | Net additions 2026 | CATL, BYD, CALB, EVE, Gotion et al. | **> 700 GWh "effective" new capacity in 2026** (GGII); leading four plan > 500 GWh, capex > RMB 170 bn; > 600 GWh storage cells announced Jan-Feb 2026 | 70 000 | Built or building through 2026; top makers ~90 % utilised, tier 2-3 storage makers 30-60 % | 2026-27 | SCMP; Jiemian 13672538 (excerpts) | B excerpt |
| cn-cells | EVE 110 GWh programme (60 JV with Longking + 50) | EVE | 110 | 11 000 | announced, US$1.6 bn; FID not verified | - | pulse.bot (excerpt) | D |
| eu-cells | Debrecen (HU) | CATL | 34 on two lines (site 100) | 3 400 | **Trial production 22 Sep 2026**; no timetable for full output | Q4 2026-2027 | carnewschina 22 Sep 2026 (excerpt) | B excerpt |
| eu-cells | Zaragoza (ES) | CATL-Stellantis | 50 LFP | 5 000 | Construction began Nov 2025, completion Mar 2028 | 2028 | carboncredits (excerpt) | B excerpt |
| eu-cells | ACC Billy-Berclau; PowerCo Salzgitter | ACC; VW | blocks 13 + 15 GWh running (ACC); PowerCo **not found** | - | other EU announced capacity > 700 GWh delayed or cancelled (Fraunhofer) | - | `lithium-2026-investment-entry.md` §1 | B |
| us-cells (KR abroad) | Georgia (HSBMA) | Hyundai-SK On | 35 | 3 500 | **Commercial production Jun-Jul 2026**, ramping | 2026 | gcn.com; theevreport (excerpts) | B excerpt |
| us-cells (KR abroad) | Lansing, MI | LGES | > 35 at full scale | 3 500 | **Production from 18 Aug 2026** (LFP storage) | 2026 | chemanager 21 Aug 2026 (excerpt) | B excerpt |
| us-cells (KR abroad) | Queen Creek, AZ | LGES | 53 revised (36 cylindrical + 17 LFP pouch); an earlier note has the 17 GWh ESS plant paused | 5 300 | start not confirmed | 2026? | battery-tech.net (excerpt) | D |
| us-cells (CN licence) | Marshall, MI | Ford-CATL licence | 20 (cut from 35) | 2 000 | Production from Jun 2026 | 2026 | carnewschina 30 Jun 2026 (excerpt) | B excerpt |
| us-cells | GM-Samsung SDI Indiana | | 27-30 | - | **paused May 2026**: not under construction | - | `lithium-2026-investment-entry.md` | B |
| kr-cells, ROW | domestic KR/JP and India/Indonesia/other | | not searched | - | - | - | - | gap |

**Realised-share haircut** (`lithium-2026-investment-entry.md` §1a): EU 54-75 % of announced is built (Fraunhofer model);
applies to **pre-FID** EU capacity only. Plants shown above as running or in construction need none. For the US, Rhodium counts
392 GWh operating and a 443 GWh pipeline not yet operating or under construction, shrinking at the edges (definitions
disagree with 20-280 GWh in other counts).

## 5. Totals and the check against forecasts

### 5a. Mined supply committed (ORE + brine + integrated), kt LCE, from §1-2 (C)

Run-rate added in the year (end-of-year minus start-of-year, linear ramps as stated; excludes the three restarts at run-rate
and the Greenbushes CGP3 ramp, which I take as complete on the IGO guidance; if the fire delayed it, add ≤ 37 kt LCE to 2027):

| Item | 2027 | 2028 | 2029 | 2030 |
|---|---:|---:|---:|---:|
| Manono NE (130 kt, 41 at t0) | 74 | 15 | | |
| Sal de Oro Ph 2, Sal de Vida, Fénix 1B, HMW Ph 1 | 33 | 5 | | |
| Keliber | 9 | 4 | | |
| Zijin other (30), Finniss, Sigma, Bougouni, Centenario/Cauchari | 41 | 13 | | |
| Rincon (57) | | 19 | 19 | 19 |
| Thacker Pass Ph 1 (40) | | 20 | 20 | |
| 3Q Ph 2 (20, D) | | 10 | 10 | |
| Kathleen Valley exp. (41.6, date UNVERIFIED) | | 28 | 14 | |
| Vulcan Lionheart (21) | | 6 | 14 | 1 |
| PLS P2000 (141) | | | 70 | 70 |
| Mt Holland exp. (56.5) | | | | 56 |
| **Total, run-rate added** | **≈ 160** | **≈ 120** | **≈ 150** | **≈ 150** |
| Year-average change incl. 2026 restart carry-over (Ngungaju, Bald Hill) | ≈ +185 | ≈ +140 | ≈ +115 | ≈ +190 |

Cumulative committed run-rate by end-2030: ~580 kt LCE, about 29 % of Cochilco's 2026 supply of 2.0 Mt. Refined-only and cell
additions are not in this total (they convert, not extract). Zimbabwe's sulphate plants are the exception: they decide how much
of 2027 ORE leaves the country, not how much is mined.

### 5b. Published forecasts

| Source | Date | What it says | Grade |
|---|---|---|---|
| Cochilco, *Mercado del Litio: Desarrollo y Proyecciones* | 12 Nov 2026 | World supply 1.696 Mt (2025), **2.004 (2026), 2.293 Mt LCE (2027): +289 kt, +14.4 %**; demand 2.08 / 2.25 Mt; 2026 deficit 79 kt, 2027 surplus 42 kt; growth "from Africa, China and Australia"; Chile 325 to 335 kt | B (discoveryalert fetched; Cochilco PDF not opened) |
| Cochilco bimonthly, Jun-Jul 2026 (from CRU) | Aug 2026 | Surplus 2027 raised 9.3 to 18.9 kt; **2028 from 39.1 to 98.0 kt** | B (fetched) |
| Benchmark | Oct-Nov 2026 | Operating supply 2026 1.7 Mt LCE vs demand 2.11 Mt; deficit 2026, surplus 2027 "growing through 2030"; Jianxiawo 2026 cut to 32 kt | B excerpt |
| SMM | Nov 2026 | Optimistic case adds 558 kt LCE in 2027; project-level model still shows a 105 kt 2027 surplus | B excerpt |
| WoodMac | Mar 2026 | Deficits from 2028 under aggressive climate scenarios; base case supply short of demand beyond mid-2030s | B excerpt |
| IEA GCMO 2026 (Jul) | Jul 2026 | Lithium investment hit hardest in the 9 % fall of 2025; mine supply below requirement in 2035 in the base case. **No 2027-31 project table opened** | B excerpt |
| Fastmarkets | - | **no 2027-28 supply-growth figure found** | gap |

### 5c. Does the committed pipeline explain the forecast?

- **2027: mostly.** Cochilco's +289 kt needs about 185 kt from the named pipeline and restarts (this note) and ~100 kt from sources that
  are real but not itemised in any fetched source: Chinese lepidolite and salt-lake ramps, Goulamina Phase 1 and Zimbabwe's ramp, Chile's +10 kt, the
  Jianxiawo restart (0-46 kt, uncommitted) and recycling. Direction and size are consistent. Under Benchmark's 2026 base (1.7 Mt)
  the same pipeline is +11 % against Cochilco's +14 %.
- **2028: about 120-140 kt of added supply, against ~2.3 Mt base, +6 %.** This sits well under demand growth of ~8 % (Cochilco),
  so a 2028 surplus of 98 kt (CRU via Cochilco) needs the 2027 surplus and the Jianxiawo/uncommitted pieces to carry it. The committed
  pipeline alone does **not** produce the forecast surplus.
- **2029-30:** the pipeline is the PLS, Rincon, Thacker and Mt Holland blocks, 150 kt a year; beyond it the forecasts assume projects
  not yet past FID (§6).
- For the engine: starting with **one** project (Mt Holland, first output 1H 2030) leaves 2027-29 with essentially no
  growth beyond ramps. The 20-week ORE shortage seen in the model at the time is consistent with that. The fix is the 2027-29 block:
  Manono, Rincon, Thacker, Keliber, Vulcan, Kathleen Valley, plus the ramp states of §1-2.

## 6. Notable pre-FID projects (entry curve, not t0 pipeline)

| Project | Size | Last status found | Source | Grade |
|---|---|---|---|---|
| Goulamina Phase 2 (Ganfeng) | 506 to 831-1 000 kt SC (+73 kt LCE at 1 Mt) | no 2026 decision found | Mysteel 5112006 (fetched) | B |
| Bougouni Phase 2 | 200-300 kt SC (~37 kt LCE), US$175-200 M | feasibility by end-2026, construction early 2027, output early 2028 | SMM 104086478 (fetched) | B |
| Ewoyaa (Atlantic Lithium, Ghana) | not fetched | lease ratified 20 Mar 2026; ~US$185 M still to raise; no FID | newsghana; smallcaps (excerpts) | B excerpt |
| Rhyolite Ridge (ioneer) | 27.8 kt LiOH (4 600 t Li) | FID targeted 2H 2026, outcome **not found** | `lithium-2026-mining.md` | A/gap |
| Standard Lithium / Equinor SWA (Arkansas) | not fetched | FID "later this year"; offtake and financing open; output 2029 | Q2 2026 results (excerpt) | B excerpt |
| Sigma Phase 2 | to ~580 kt SC | restart planned 2027 | SMM 104020948 (excerpt) | B excerpt |
| Hombre Muerto West Ph 2 | 21 kt LCE (Ph 3 to 40 kt by 2028) | permits held, financing not found | smallcaps (excerpt) | B excerpt |
| Cauchari-Olaroz Stage 2; Sal de Vida Stage 2; Salar Futuro (NovaAndino) | +45 kt; 15 kt more; large | RIGI application / study / permit 2029 | mining note; BNamericas | B |
| Huayou Guangxi (50 kt carbonate), Greenbushes CGP4, NAL expansion (PFS Sep 2026), Kings Mountain, Kachi, Jadar (care and maintenance) | - | pre-FID or suspended | various above | B/D |

**2026-11-24: how the engine takes these rows.** Permitted pre-FID mines enter as named projects
(`investment.namedMines`: Goulamina Stage 2, Bougouni Stage 2, Ewoyaa) and take FID by the normal appraisal on build-only
terms. Goulamina's step from 831 to 1 000 kt SC was measured as the mali node's brownfield room and left out (§10 of the
plant-leadtime note). The other rows are left out with reasons in `lithium-2026-plant-leadtime-finance.md` §9-§10 (no node, no permit, an owner in a
court outage, Thacker's later phases unpermitted, brine stages under the salar permits).

## 7. Mapping to the engine field (suggested)

`capacity t Li/wk` = kt LCE × 3.612. Weeks to first output counted from 1 Jan 2027. Capex per t/wk = $ per t Li/yr × 52.

| Node | Project | t Li/wk | Weeks to first | Capex $ per t/wk | Note |
|---|---|---:|---:|---:|---|
| argentina | Rincon | 206 | ~52 | 11.5 M | ramp 3 y |
| thacker | Thacker Pass Ph 1 | 144 | ~52 | 20.3 M | |
| greenbushes | Kathleen Valley exp. | 150 | ~78 (UNVERIFIED) | 1.67 M | |
| pilbara | PLS P2000 | 509 | ~144 | 2.41 M | |
| leverkusen | Vulcan Lionheart | 76 | ~83 | 22.3 M | integrated, brine to hydroxide |
| leverkusen | Keliber | 48 | ~0-26 | not found | integrated |
| bikita/mali | Manono NE (no DRC node) | 361 residual | already ramping | 3.0 M | node choice open |

Argentina and EU brine/hydroxide projects are integrated (mine + converter): the bible's integrated-producer rule applies, so
their capex covers the chemical plant. Mt Holland is already in the engine.

## 8. Open gaps

1. **Cochilco's November PDF** and the supply tables of Benchmark, Fastmarkets, CRU, IEA 2026: not opened; world supply by year
   2028-31 not found, so the check in §5c stops at 2027 for supply and uses surpluses for 2028.
2. Kathleen Valley first-output date, Goulamina Phase 1 2026 run-rate, Mariana ramp state, Manono's real concentrate capacity (four
   conflicting figures) and ownership, Xiangyuan's capacity, 3Q Phase 2 status and date, Greenbushes CGP3 post-fire status.
3. Capacity of the Bikita and Kamativi sulphate plants; Nemaska's capacity; Keliber, Canmax and Guocheng capex.
4. Cells: PowerCo, Panasonic Kansas, Toyota NC, BlueOval SK, KR/JP domestic, India/ROW; the FID date of EVE's 110 GWh;
   whether LGES Arizona started. Chinese cell additions are announcement-based (GGII, SCMP), not FID-verified.
5. Rhyolite Ridge and Standard Lithium SWA: did FID happen after the dates found. Ewoyaa capacity.
6. Several publisher pages returned 403 or 410 (Mining Weekly, Engineering News, Skillings); their rows rest on search excerpts.
7. No lead-time or ramp source for most assumed ramps (1-2 y) beyond Rio's 3 y for Rincon and IGO's 5 months for CGP3.

## Sources

Fetched: SMM 104162375 (PLS FID), 104086478 (Hainan Mali), 104054172 (Zimbabwe), https://news.metal.com/newscontent/104162375-pls-approves-final-investment-decision-for-p2000-expansion-at-pilgangoora-smm-analysis ;
Rio Tinto 2026, https://www.riotinto.com/en/news/releases/2026/rio-tinto-celebrates-opening-of-1-4-billion-lithium-projects-in-argentina ;
Mysteel, https://www.mysteel.net/analysis/5112006-key-lithium-mining-projects-in-mali-goulamina-and-bougouni ;
industrialinfo, https://www.industrialinfo.com/iirenergy/industry-news/article/poscos-sal-de-oro-lithium-plant-adds-to-argentinas-growing-production--363653 ;
panorama-minero, https://www.panorama-minero.com/en/news/argentina-s-56-lithium-projects-set-to-drive-record-investment-and-production ;
https://www.panorama-minero.com/en/news/cochilco-projects-lithium-prices-to-rise-nearly-10-in-2027 ;
https://discoveryalert.com/analysis/lithium-price-outlook-cochilco-soft-landing-november-2026/ ;
https://www.redimin.cl/litio-corrige-12-2-desde-mayo-y-cochilco-advierte-mayor-superavit-global-para-2027-y-2028 (all fetched 2026-11-17).

Excerpts only (page not opened): https://www.fool.com.au/2026/09/30/liontown-resources-approves-389m-kathleen-valley-lithium-expansion/ ;
https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884610-australia-s-liontown-reaches-fid-on-li-plant-expansion ;
https://www.miningweekly.com/article/finniss-lithium-restart-project-australia-update-2026-09-18 ;
https://news.metal.com/newscontent/103953083-SMM-AnalysisGreenbushes-CGP3-Fire-How-Australian-Lithium-Mines-Shape-the-Lithium-Price-Cycle ;
https://www.mysteel.net/news/5120888-flash-zijin-mining-targets-june-2026-commissioning-for-manono-lithium-project-in-drc ;
https://news.metal.com/newscontent/104089313-smm-analysis-zijin-mining-h1-2026-profit-surges-68-lce-production-exceeds-2025-total ;
https://www.mysteel.net/news/5098601-flash-argentina-3q-lithium-project-officially-begins-operation ;
https://smallcaps.com.au/article/galan-lithium-targets-near-term-cash-flow-as-hombre-muerto-west-phase-1-construction-completed ;
https://news.metal.com/newscontent/104101588-smm-analysis-sibanye-stillwaters-keliber-lithium-project-in-finland-advances-to-staged-production ;
https://www.engineeringnews.co.za/article/vulcan-reaches-financial-close-on-39bn-lionheart-lithium-hydroxide-monohydrate-plant-2026-05-28 ;
https://www.miningweekly.com/article/rio-assumes-control-of-nemaska-lithium-after-lifting-stake-to-539-2026-02-19 ;
https://www.bnnbloomberg.ca/press-releases/2026/05/14/lithium-americas-reports-first-quarter-2026-results/ ;
https://www.miningweekly.com/article/zimbabwes-sole-lithium-salt-plant-unable-to-process-third-party-metal-official-says-2026-07-17 ;
https://news.metal.com/newscontent/104020948-sigma-lithium-limited-near-term-supply-impact-but-greater-uncertainty-around-phase-2-expansionsmm-analysis ;
https://news.metal.com/newscontent/103858315-Canmax-Invests-in-Sichuan-Lithium-Battery-Materials-Project-Aiming-for-60000-mt-Annual-Output-by-2027 ;
https://www.mysteel.net/news/5108135-flash-phase-i-of-china-largest-lithium-salt-production-base-to-commence-trial-production-in-april-2026 ;
https://www.scmp.com/business/china-business/article/3349550/china-throws-switch-battery-buildout-equal-10-times-us-capacity-2025 ;
https://m.jiemian.com/article/13672538.html ;
https://carnewschina.com/2026/09/22/catls-hungarian-plant-with-a-planned-100-gwh-capacity-begins-trial-production-today/ ;
https://gcn.com/hyundai-begin-commercial-battery-production-billion/19957/ ;
https://chemanager-online.com/en/news/lg-energy-solution-starts-production-at-us-battery-plant ;
https://carnewschina.com/2026/06/30/catl-ford-tech-licensing-battery-plant-commences-production-in-the-u-s/ ;
https://source.benchmarkminerals.com/article/lithium-market-faces-upstream-strain-despite-chemical-oversupply ;
https://www.iea.org/reports/global-critical-minerals-outlook-2026/executive-summary .
