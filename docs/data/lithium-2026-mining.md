# Lithium mining supply at the 2026 start — sourced report (R-A)

Scope: real state of lithium **mining** (mine / brine output, before conversion to chemicals) as
of the simulation start (January 2026). Latest full-year actuals: **2025**. Researched
2026-09-22; sources fetched on that date (Section 7).

**Units and conventions (used throughout, stated once)**

| Quantity | Factor |
|---|---|
| 1 t LCE (Li2CO3) | 0.1878 t Li |
| 1 t LiOH·H2O | 0.1655 t Li |
| Li2O → Li | × 0.4645 |
| 1 t SCx concentrate (x % Li2O) | x/100 × 0.4645 t Li; SC6 = 2.79 % Li (0.02787 t Li/t) |
| 1 model tick | 1 week; 52 ticks/yr |
| AUD → USD | 0.6475 (implied by Argus: A$627/t = US$406/t, PLS FY25) — used for all A$ costs |
| CNY → USD | 7.2 (assumption, only for the lepidolite range) |

Confidence: **A** = primary source read (company filing, USGS, government report);
**B** = secondary source (trade press, analyst summary, search-engine summary of a source that
could not be opened); **C** = derived or estimated here (arithmetic shown).
`UNVERIFIED (recall)` = not fetched.

Mine-year caveat: Australian producers report fiscal years (July–June). "FY25" = Jul 2024–Jun
2025. USGS country figures are calendar 2025 estimates.

---

## 1 Summary table: mine production by country, 2025

Primary: USGS Mineral Commodity Summaries 2026 (lithium), published February 2026, t Li
content. The US figure is withheld; the world total excludes it.

| Country | 2024 t Li | 2025 t Li | Share of 2025 world | t Li / week | Reserves t Li | Conf. |
|---|---:|---:|---:|---:|---:|---|
| Australia | 82,700 | 92,000 | 31.7 % | 1,769 | 8,400,000 (JORC 5.1 Mt) | A |
| China | 41,400 | 62,000 | 21.4 % | 1,192 | 4,600,000 | A |
| Chile | 48,900 | 56,000 | 19.3 % | 1,077 | 9,200,000 | A |
| Zimbabwe | 20,000 | 28,000 | 9.7 % | 538 | 500,000 | A |
| Argentina | 13,800 | 23,000 | 7.9 % | 442 | 4,400,000 | A |
| Brazil | 10,200 | 12,000 | 4.1 % | 231 | 540,000 | A |
| Mali | 770 | 9,400 | 3.2 % | 181 | 370,000 | A |
| Canada | 4,820 | 5,600 | 1.9 % | 108 | 1,600,000 | A |
| Portugal | 380 | 380 | 0.1 % | 7 | 60,000 | A |
| United States | W | W | — | — | 4,400,000 | A |
| Other | — | — | — | — | 2,400,000 | A |
| **World (rounded, excl. US)** | **222,000** | **290,000** | 100 % | **5,577** | **37,000,000** | A |

Sum of the listed countries = 288,380 t (Cochilco cites exactly this total).
Resources (measured + indicated, not reserves): world ~150 Mt Li; Argentina 28 Mt, Bolivia
23 Mt, Chile 13 Mt, Australia 10 Mt, China 10 Mt, USA 30 Mt (A, USGS).

**Reserves caveat (USGS Appendix C: reserves, resources and mines are three different things):** reserves are
the part of a resource that is economic to extract *at the time of estimation*; they move with
price and technology. They are not a capacity and not a mine. They must not be used to size
mine templates, only as a ceiling on long-run expansion.

### Cross-check of the key totals

| Metric | USGS 2026 (A) | Second source | Third source | Verdict |
|---|---|---|---|---|
| World 2025 | 290,000 t Li | GlobalData (Jan 2026): **338,300 t**, +19.7 % y/y (B; unit not stated, Li content implied by Australia 113,500 t = 33.5 %). IEA GCMO 2026 annex p. 351: mined supply (raw materials) **302,000 t Li** (A) | Cochilco (Aug 2025 projection): demand 1.34 Mt LCE + surplus 0.103 Mt LCE = 1.443 Mt LCE = **271,000 t Li** (C) | Sources span 271–338 kt; IEA 302 kt is +4 % on USGS. The bases differ by country (IEA Australia 104 kt vs USGS 92 kt, China 70 kt vs 62 kt) and IEA does not state its conversion. **Recommend USGS 290 kt**: primary, calendar year, Li-content basis, per-country table. |
| World 2024 | 222,000 t Li | Argentine Secretariat of Mining (Jun 2025, citing S&P): 1.08 Mt LCE = 203,000 t Li (C) | Benchmark: supply passed 1 Mt LCE in 2024 (B) = >188,000 t Li | Consistent within ~10 %. |
| Australia 2025 | 92,000 | Bottom-up from company reports, 100 % basis (Section 2): **96,300 t** (C, fiscal-year and grade assumptions) | GlobalData: 113,500 t (B); IEA annex: 104,000 t (A) | Bottom-up confirms USGS. GlobalData and IEA high, basis unclear. **Recommend 92,000.** |
| Chile 2025 | 56,000 | Corfo via La Tercera (Feb 2026): sales 282,000 t LCE (SQM 230 kt, Albemarle 52 kt) = **53,000 t Li** (B) | SQM 4Q25 release: Nova Andino Litio sales 233.1 kt LCE (A) | Consistent (sales vs. production). **Recommend 56,000.** |
| China 2025 | 62,000 | Components: Yichun lepidolite (8 mines) 160 kt LCE = 30,000 t Li (CRU, B); salt-lake brine ~+30 % on 2024's ~124 kt LCE ≈ 160 kt LCE ≈ 30,000 t Li (SMM, B/C); Sichuan spodumene not quantified | — | The components (≥60 kt + Sichuan) exceed USGS. The CRU figure may be capacity, not output (Jianxiawo idle from Aug 2025). IEA annex: China raw materials 70,000 t (A). **Recommend USGS 62,000, low confidence on the internal split.** The world bible takes brine ≈ 30,000 (the SMM figure) and hard rock/lepidolite = 62,000 − 30,000 = 32,000. |
| Argentina 2025 | 23,000 | Press (national figure): ~116,000 t LCE = **21,800 t Li** (B) | Argentine gov. 2024: 71,000 t LCE = 13,300 t Li (A) vs USGS 2024 13,800 | Consistent. **Recommend 23,000.** |
| Zimbabwe 2025 | 28,000 | Exports 1.128 Mt concentrate (B); at an assumed 5 % Li2O = 26,200 t Li (C) | China customs: 1.204 Mt spodumene imported from Zimbabwe (Fastmarkets, B) | Consistent. **Recommend 28,000.** |

---

## 2 Operations table (status at simulation start, January 2026)

Output in t Li: 100 % basis, converted from reported concentrate at the stated grade or from
LCE. Costs converted to $/t Li **of product at the stated delivery point**. "Running" or "idle"
refers to January 2026.

### Australia — Western Australia south (SW + Goldfields) → model node `greenbushes`

| Operation | Owner | Status Jan 2026 | Output (period) | ≈ t Li | Capacity | Cost → $/t Li | Src |
|---|---|---|---|---:|---|---|---|
| Greenbushes | Talison: TLEA 51 % (Tianqi 51 / IGO 49), Albemarle 49 % | Running; CGP3 commissioning late 2025, full late 2026 | 1,479 kt spodumene FY25 (A) | 41,200 (C, SC6 assumed) | Plants 6.55 Mtpa ore → 8.95 Mtpa with CGP3 (A) | Cash cost A$325/t → US$210 → **7,550** (C); LoM FOB US$464/t → 16,650 (C) | [3][4][5] |
| Mt Marion | MinRes 50 % / Ganfeng 50 % | Running | 203 kt SC6 attributable FY25 ⇒ 406 kt 100 % (A) | 11,300 (C) | FY26 guidance 190–210 kt SC6 attributable (A) | FOB A$902/dmt SC6 → **20,960** (C); 1H26 A$805 → 18,700 | [6][7] |
| Kathleen Valley | Liontown | Running (underground from 21 Dec 2025) | ~202.7 kt conc. FY25 (B) | 4,900 (C, SC5.2) | — | H1 FY25 US$652/t SC6 → **23,390** (C) | [8][9] |
| Mt Holland | Covalent: SQM 50 % / Wesfarmers 50 % | Running | SQM sold 156.4 kt SC6 spodumene (its share) in 2025 (A: the 6-K states SC6) ⇒ ~313 kt 100 % (C) | 8,720 (C, SC6) | ~380 ktpa conc.; expansion to 760 ktpa, FID Jul 2026, first output 1H 2030 (B) | not found | [10][11] |
| Mt Cattlin | Rio Tinto 100 % (ex-Arcadium) | **Idle** — care & maintenance from 1 Jul 2025 (Rio, A; GlobalData says halted Mar 2025) | small, not quantified | — | — | — | [12][9] |
| Bald Hill | MinRes 100 % | **Idle** — C&M Nov 2024; restart announced 18–19 May 2026, first concentrate Jul 2026 | 0 | 0 | ~165 kdmt SC5.1 = 140 kdmt SC6 ⇒ **3,900 t Li/yr** (B→C) | — | [13][14] |

### Australia — Pilbara → model node `pilbara`

| Operation | Owner | Status Jan 2026 | Output | ≈ t Li | Capacity | Cost → $/t Li | Src |
|---|---|---|---|---:|---|---|---|
| Pilgangoora (Pilgan plant) | PLS | Running; P1000 | 754.6 kt conc. FY25, ~5.2 % Li2O (A/B) | 18,200 (C) | FY26 guidance 820–870 kt (B) | FOB A$627 = US$406/t SC5.2 → **16,810** (C) | [15] |
| Pilgangoora (Ngungaju plant) | PLS | **Idle** — C&M late 2024; restarted Jul 2026 | 0 | 0 | 180–200 ktpa conc. ⇒ ~4,500 t Li/yr (C, SC5.2) | — | [15][16] |
| Wodgina | MinRes 50 % / Albemarle 50 % | Running | 214 kt SC6 attributable FY25 ⇒ 428 kt 100 % (A) | 11,900 (C) | FY26 guidance 260–280 kt SC6 attributable (A) | FOB A$849/dmt SC6 → **19,730** (C); 1H26 A$726 → 16,870 | [6][7] |

Bottom-up Australia (running operations above) = **96,300 t Li** (C) against USGS 92,000.
Pilbara share = 31.3 % (C), WA south 68.7 %. (Previously: Mt Holland at an assumed SC5.5 gave 8,000 t, 95,600 in total and a Pilbara share of 31.6 %.)

### Chile — Salar de Atacama → model node `atacama`

| Operation | Owner | Status | 2025 | ≈ t Li | Capacity | Cost → $/t Li | Src |
|---|---|---|---|---:|---|---|---|
| Salar de Atacama (SQM) → Nova Andino Litio | SQM + Codelco JV, completed 26 Jan 2026; SQM manages to 2030, Codelco from 2031 | Running | Sales 233.1 kt LCE (A); Corfo: 230 kt LCE (B) | 43,800 (C) | Sales +10 % expected in 2026 (A) | S&P C1 incl. royalties >US$15,000/t LCE (2023, B) → >79,900 | [17][18][19] |
| Salar de Atacama / La Negra (Albemarle) | Albemarle 100 % (Corfo contract to 1 Jan 2044) | Running | Sales 52 kt LCE (Corfo, B) | 9,800 (C) | Remaining Corfo quota 295,906 t Li-metal-equivalent (A) | LoM C1 US$6,742/t Li2CO3 CIF Asia → **35,900** = salar US$2,293 (**12,210**) + processing US$3,490 (**18,580**) + shipping & G&A US$959 (5,110); the Corfo royalty US$1,807 (9,620) is listed separately, outside C1 (TRS Table 19-5) (A→C) | [19][20] |

USGS counts **two** brine operations in Chile.

### Argentina — Puna brines → proposed to join `atacama` ("Lithium Triangle")

Six projects in production in 1H 2025 (Argentine Secretariat of Mining, A). USGS 2025: "four brine
operations in Argentina" plus smaller ones.

| Operation | Owner | Status | 2025 | ≈ t Li | Capacity | Capex (A) | Src |
|---|---|---|---|---:|---|---|---|
| Cauchari-Olaroz | Ganfeng / Lithium Argentina / JEMSE | Running, 97 % of nameplate in Q4 | 34,100 t Li2CO3 (A) | 6,400 | 40 ktpa LCE; Stage 2 +45 ktpa (RIGI applied Dec 2025) | US$741 M | [21][22] |
| Fénix | Rio Tinto 100 % | Running; Phase 1B to ~40 kt in 2026 | 2024: 31.6 kt LCE (A); 2025 n/a | ~5,900 (2024) | 30 ktpa LCE after 1A | US$110 M | [12][22] |
| Olaroz | Rio Tinto 66.5 / Toyota Tsusho 25 / JEMSE 8.5 | Running | 2024: 15.6 kt LCE (A) | ~2,900 (2024) | 17.5 ktpa LCE; 42.5 ktpa by 2030 | US$229 M | [12][22] |
| Centenario-Ratones (DLE) | Eramet | Ramp-up, ~75 % of daily nameplate in Dec 2025 | 6.7 kt LCE (B) | 1,300 | 24 ktpa LCE, full by end-2026 | US$595 M | [22][23] |
| Sal de Oro | POSCO | Running (hydroxide plant) | n/a | — | 25 ktpa LiOH = 21,990 t LCE | US$830 M | [22] |
| Mariana | Ganfeng | Running since early 2025 (LiCl) | n/a | — | 17.5 ktpa LCE (est.) | US$243 M | [22] |
| Tres Quebradas | Zijin | Commissioning 2H 2025 | n/a | — | 35 kt LCE (S&P list) | — | [22] |
| Hombre Muerto Oeste | Galan | LiCl output 2026 | 0 | 0 | 12 ktpa (LiCl) | — | (search summary, B) |

Rio Tinto total lithium 2025 = 57 kt LCE, Rio share (A) — Fénix + Olaroz + Mt Cattlin.
Cost: S&P C1 for Sal de Oro, Hombre Muerto and Cauchari-Olaroz US$5,000–5,800/t LCE (2023 data,
cited by the Argentine government, B) → **26,600–30,900 $/t Li** (C), integrated to carbonate.

### Zimbabwe and Mali → model node `bikita` (proposed: "Africa")

| Operation | Owner | Status | Output | Capacity | Cost | Src |
|---|---|---|---|---|---|---|
| Bikita | Sinomine | Running (scaled back Oct 2024) | ~59 % of Zimbabwe's 2024 output (S&P via Argentine gov., B) | 480 ktpa petalite + 300 ktpa spodumene conc. plants (B) | — | [22][24] |
| Arcadia | Zhejiang Huayou (87 %) | Running; 50 ktpa lithium-sulphate plant commissioned Oct 2025 | ~24 % of 2024 output (B); Q1 2025 128.3 kt conc. (B) | — | DFS AISC US$405/t conc. (B, older study) → **14,530** at SC6 (C) | [22][24] |
| Sabi Star | Chengxin Lithium | Running | n/a | — | — | [25] |
| Kamativi | Yahua | Running; Phase II 2025 | n/a | Yahua target 500 kt conc. in 2025 (B) | — | [25] |
| Zulu | Premier African Minerals | Operating since Jul 2024; no data | n/a | — | — | [22] |
| Goulamina (Mali) | Ganfeng 65 % / State 35 % | Running since Dec 2024; shipping from Jun 2025 | — | 500 ktpa conc. (B) | — | [26] |
| Bougouni (Mali) | Kodal / Hainan Mining | Running; exports from Sep 2025 (>69 kt shipped) | — | 125 ktpa conc. (B) | — | [26] |

USGS 2025: five mineral operations in Zimbabwe, two in Mali. Zimbabwe exported 1.128 Mt
concentrate for US$513.8 M = US$455/t realized (B→C) → ~19,600 $/t Li at an assumed 5 % Li2O (C).
Namibia is removed from USGS production for legal uncertainty. Nigeria (Benchmark: ~12 % of
African mined Li in 2025, B) is not in the USGS table.

**Split for the Zimbabwe concentrate ban (2026-10-06).** The bible now has three nodes
instead of `bikita`: `arcadia` (ZW, Huayou: 400 kt conc./yr = 50 kt LCE = **9,390 t Li**,
Mysteel 24 Apr 2025 and the mine manager in Jul 2026, C), `bikita` (ZW without Arcadia: Bikita,
Sabi Star, Kamativi, Zulu = 28,000 − 9,390 = **18,610 t Li**, C) and `mali` (ML, Goulamina and
Bougouni: USGS **9,400 t Li**, A; Mysteel's 2026 estimate of 15,000–18,800 t Li is not
adopted). Arcadia's 2025 share (34 %) is above the S&P 2024 share in the table above (~24 %)
because Arcadia ramped up in 2025. Arcadia is exempt from the 1 Jan 2027 ban: its
sulphate plant, the only one running, takes only its own concentrate.

*Revised (2026-10-06):* only what the plant converts is exempt. The plant makes
50,000–60,000 t sulphate/yr = 5,425 (monohydrate, 10.85 % Li) to 7,560 t Li (anhydrous,
12.6 % Li); no source gives the form, so the midpoint **6,490 t Li** sits on `arcadia`. The
rest of Arcadia's ore, 9,390 − 6,490 = 2,900 t Li, cannot be exported after 1 Jan 2027 and
moves to the banned `bikita` node: **21,510 t Li**. Zimbabwe stays 28,000. The exemption is a
quantity, not a node flag: the node's sellers together export at most the plant's 129.2 t Li/wk
of ORE capacity per tick under the ban, so an expansion or an entrant at Arcadia gets no more
(plant capacity per Reuters, 17 Oct 2025, via MarketScreener). Sinomine's Bikita
plant targets Q2 2027 and Yahua's Kamativi plant has no date, so neither gets a dated
exemption. *Revised (2026-11-23):* Arcadia's exemption is its 2026 run-rate, 6,830 t Li
(136.0 t/wk; `bikita` 21,170 t Li), and Bikita's plant gets a dated one from 16 Aug 2027
(completion moved from Mar to Jul 2027, SMM 2026, B; dated 1 Jul 2027 plus half a one-quarter
ramp, as Arcadia's, C). Mali ships via Abidjan or San-Pédro (Mysteel, Jan 2026). Sources and arithmetic
are in the bible's `firms.mine.{arcadia,bikita,mali}.*`, `nodes.*` and
`policySchedule.zw-concentrate-ban` notes.

### China (no mine node in the model today)

USGS 2025: **nine mineral and six brine operations**; 62,000 t Li (A).

| Basin | Status | Output / capacity | Src |
|---|---|---|---|
| Jiangxi (Yichun) lepidolite | 8 mines under licence review; **Jianxiawo (CATL) idle since 9 Aug 2025** (permit expiry); still idle Aug 2026 | 8 mines ≈ 160 kt LCE in 2025 (CRU, B) ≈ 30,000 t Li; Jianxiawo ~65 kt LCE/yr (Fastmarkets, B) ≈ 12,200 t Li/yr | [27][28][29] |
| Qinghai / Tibet brine | Running, expanding | Qinghai Salt Lake Industry capacity 80 kt LCE after a 40 kt plant commissioned end-Sep 2025; 2025 plan 43 kt (B). China salt-lake output 2024 ≈ 17.7 % of ~700 kt carbonate ≈ 124 kt LCE, +30 % in 2025 (B) | [30] |
| Sichuan spodumene | Ramping | 2025 concentrate capacity ≈ 524.5 ktpa (Jiajika 134, Yelonggou, Lijiagou 180 kt, Dangba 174.5 kt) (Mysteel, B) | [31] |

### Brazil and Canada (no node today)

| Operation | Owner | Status Jan 2026 | Output 2025 | Capacity | Cost → $/t Li | Src |
|---|---|---|---|---|---|---|
| Grota do Cirilo | Sigma Lithium | **Idle at start**: demobilized early Oct 2025, remobilized end Jan 2026 | Q1 68.3 + Q2 68.4 + Q3 44.0 kt conc. = ~180.7 kt (A/B) ⇒ ~4,600 t Li (C, 5.5 %) | 270 ktpa conc. (38–40 kt LCE) | AISC US$592/t → **23,170**; cash CIF US$440 → 17,220 (C, 5.5 % assumed) | [32][33] |
| Mibra | AMG | Running | — | 130 ktpa conc. (B) | US$461/t delivered China, net of by-products → 18,050 (C) | [34] |
| CBL | CBL | Running (underground) | 37.3 kt conc. (latest year, B) | 42 ktpa SC5.5 (B) | — | [34] |
| North American Lithium (Québec) | Elevra (Sayona + Piedmont, merged 29 Aug 2025) | Running | 204,858 dmt FY25 (B) ⇒ ~5,300 t Li (C, 5.6 %) | expansion PFS to 373 ktpa, C$366 M | US$791/dmt (Jun-25 qtr) → **28,380** at SC6 (C) | [35] |
| Tanco (Manitoba) | Sinomine | Running | n/a | 180 ktpa spodumene nameplate (B) | — | [35] |

### Idle capacity at the simulation start (important for the warm start)

| Unit | Idle since | Restart | Capacity ≈ t Li/yr (C) |
|---|---|---|---:|
| Bald Hill (AU) | Nov 2024 | first concentrate Jul 2026 | 3,900 |
| Ngungaju (AU) | late 2024 | Jul 2026 | 4,500 |
| Mt Cattlin (AU) | Mar or Jul 2025 | none announced | not quantified |
| Grota do Cirilo (BR) | Oct 2025 | end Jan 2026 | ~6,900 (270 kt × 5.5 % × 0.4645) |
| Jianxiawo (CN) | 9 Aug 2025 | not restarted by Aug 2026 (permits) | ~12,200 |

The restarts took ~2 months from announcement to first product (Bald Hill: announced 18–19 May
2026, product July 2026) — far shorter than greenfield lead times. A restart is a separate
economic decision from new-build capex.

**Operation counts, USGS vs the world bible's templates.** USGS 2025 counts 7 mineral
operations in Australia, 1 in Brazil and 4 brine operations in Argentina. The bible counts what ran in
January 2026 from company and government lists: Australia 4 + 2 = 6 (the likely 7th in USGS is
Mt Cattlin, which ran until mid-2025; not confirmed), Brazil 3 (Sigma, AMG Mibra, CBL), Argentina 6
producing projects (Secretaría de Minería). China (9 + 6), Chile (2) and Zimbabwe + Mali (5 + 2)
match USGS.

---

## 3 Costs by resource type

All figures are converted to $/t Li. The delivery point differs by type: concentrate FOB port for
hard rock, carbonate for brine/clay/lepidolite. **These are not directly comparable.**

| Type | Measure | Value | $/t Li | Conf. | Source |
|---|---|---|---:|---|---|
| Brine (Chile, Albemarle) | LoM C1, CIF Asia, per t Li2CO3 | US$6,742 | 35,900 | A→C | Albemarle SEC TRS, Feb 2026 [20], Table 19-5 |
| — salar (brine) part | per t Li2CO3 | US$2,293 | **12,210** | A→C | same |
| — processing (La Negra plant) | per t Li2CO3 | US$3,490 | **18,580** | A→C | same |
| — shipping and G&A | per t Li2CO3 | US$959 | 5,110 | A→C | same |
| Royalty (Corfo, price-linked), **outside C1** | per t Li2CO3 | US$1,807 | 9,620 | A→C | same, listed separately from C1 |
| Brine (Chile, S&P) | C1 incl. royalties, 2023 | >US$15,000/t LCE | >79,900 | B | S&P via Argentine gov. [22] |
| Brine (Argentina) | C1, 2023 | US$5,000–5,800/t LCE | 26,600–30,900 | B | S&P via Argentine gov. [22] |
| Brine DLE (Kachi DFS) | opex | US$5,895/t LCE | 31,390 | B | Lake Resources DFS addendum Aug 2025 |
| Clay (Thacker Pass FS) | opex yrs 1–25 / LoM | US$6,238 / 8,039 per t Li2CO3 | 33,220 / 42,810 | A | Lithium Americas, 7 Jan 2025 [36] |
| Hard rock, tier 1 (Greenbushes) | cash production cost, conc. | A$325/t | **7,550** | A→C | IGO FY25 [4] |
| Hard rock, AU mid-cost (PLS, Wodgina, Mt Marion) | FOB, conc. | US$406 (SC5.2); A$849; A$902 per t SC6 | 16,810; 19,730; 20,960 | A→C | [6][15] |
| Hard rock, AU high-cost (Kathleen Valley) | FOB | US$652/t SC6 | 23,390 | B→C | [8] |
| Hard rock, Brazil (Sigma, AMG) | AISC / delivered | US$592; US$461 | 23,170; 18,050 | A/B→C | [33][34] |
| Hard rock, Canada (NAL) | FOB | US$791/dmt | 28,380 | B→C | [35] |
| Hard rock, Zimbabwe (Arcadia DFS) | AISC | US$405/t conc. | 14,530 (+ inland freight to Beira, not quantified) | B→C | [24] |
| Hard rock AU/ZW (S&P) | C1, per t LCE | <US$4,700 | <25,000 | B | S&P via Argentine gov. [22] |
| Lepidolite (Yichun) | integrated to carbonate, 2023 | CNY 60,000–80,000/t | 44,400–59,200 | B→C | SMM (search summary) |
| Cost curve | share of SC6 output above the 2025 average price (US$787/t) on 2026 AISC | ~23 % | — | B | S&P (search summary) [37] |

**Price reference (for margins):** Platts SC6 FOB Australia 2025 average US$787/t (B) →
**28,240 $/t Li**; USGS 2025 US contract carbonate US$9,000/t → 47,920 $/t Li (A→C); China spot
carbonate rose from ~US$9,300 (Jan) to ~US$10,300 (Nov 2025) (A). IEA GCMO 2026: prices "more
than doubled" between Jan 2025 and Apr 2026 (A).

**Ranking** (consistent across sources): Atacama/Argentine brine and Greenbushes lowest; Australian
mid-tier and Zimbabwe middle; Kathleen Valley, NAL, Sigma and Chinese lepidolite highest.
Chilean brine is low-cost before royalties and among the highest after them, because the Corfo
royalty rises with price. The royalty is policy, not mining cost.

---

## 4 Projects, capex and lead times

### Projects (status at simulation start)

| Project | Type | Owner | Status Jan 2026 | Capacity | ≈ t Li/yr (C) | Capex | Expected first product | Src |
|---|---|---|---|---|---:|---|---|---|
| Thacker Pass (US) | clay → carbonate | Lithium Americas / GM; DOE loan US$2.26 bn | **Under construction** since early 2023; engineering 93 %, procurement 60 % at 31 Dec 2025 | Ph 1 40 ktpa Li2CO3; Ph 1–4 160 ktpa | 7,510 (Ph 1); 30,050 (Ph 1–4) | Ph 1 US$2.93 bn | mechanical completion late 2027 | [36][38] |
| Jadar (RS) | jadarite → carbonate | Rio Tinto 100 % | **Care & maintenance** Nov 2025 (no permit progress); ~€640 M spent; EU Strategic Project | 58 ktpa Li2CO3 | 10,890 | not found | none | [39] |
| Rhyolite Ridge (US) | Li-B claystone | ioneer; DOE loan US$996 M closed Jan 2025 | Pre-FID; FID targeted 2H 2026 | 27.8 ktpa LiOH | 4,600 | not found | 2029 | [40] |
| Rincon (AR) | brine DLE | Rio Tinto | Construction approved 2024 (US$2.5 bn); US$1.175 bn financing 2026 | 60 ktpa Li2CO3 (3 kt starter + 57 kt) | 11,270 | US$2.5 bn | 2028, then 3-year ramp | [41] |
| Sal de Vida (AR) | brine | Rio Tinto 100 % | Advanced development | 45 ktpa LCE (2 stages) | 8,450 | — | 2H 2026 | [12] |
| Kachi (AR) | brine DLE | Lake Resources | DFS addendum Aug 2025; unfunded | 25 ktpa Li2CO3 | 4,700 | US$1.16 bn | not set | [42] |
| Cauchari-Olaroz Stage 2 (AR) | brine | Ganfeng / LAR | Permit and RIGI applications Dec 2025 | +45 ktpa | 8,450 | — | "triple by 2029" (B) | [21] |
| Mt Holland expansion (AU) | hard rock | Covalent | FID 22 Jul 2026 | +380 ktpa conc. (SC6) | ~10,590 (C: 380,000 × 0.02787; SC6 per the SQM 6-K, §2) | Wesfarmers' 50 % share A$450–500 M ⇒ ~A$950 M total (C) | 1H 2030 | [10] |
| Greenbushes CGP3 (AU) | hard rock | Talison | Commissioning late 2025 | +2.4 Mtpa ore | not quantified | not isolated | full production late 2026 | [5] |
| NAL expansion (CA) | hard rock | Elevra | PFS Sep 2026 | to 373 ktpa conc. | +~4,200 | C$366 M | — | [35] |

### Capex intensity (C: capex ÷ annual capacity in t Li)

| Project | Scope | $ per (t Li/yr) |
|---|---|---:|
| Mt Holland expansion | concentrator, brownfield (A$950 M × 0.6475 ÷ 10,590 t) | ~58,100 |
| NAL expansion | concentrator, brownfield (C$366 M × 0.72 ÷ 4,210 t; CAD rate assumed) | ~62,500 |
| James Bay (CA) | hard rock, greenfield, US$10,500 per t LCE/yr (CRU, B) | 55,900 |
| Jianxiawo (CN) | lepidolite mine + smelter, US$5,500 per t LCE/yr (CRU, B) | 29,300 |
| Mariana | brine → LiCl | 73,900 |
| Cauchari-Olaroz | brine → carbonate | 98,600 |
| Centenario (DLE) | brine → carbonate | 132,000 |
| Sal de Oro | brine → hydroxide | 200,600 |
| Rincon (DLE) | brine → carbonate | 221,900 |
| Kachi (DLE) | brine → carbonate | 247,100 |
| Thacker Pass Ph 1 | clay → carbonate, incl. acid plant | 390,000 |

Brine and clay figures include the chemical plant. In the model that plant is the refiner.
Hard-rock figures are mine + concentrator only.

### Lead times

| Evidence | Lead time | Conf. |
|---|---|---|
| IEA (major mines online 2010–19, all minerals): discovery → production | >16 years; exploration + feasibility >12 y; construction 4–5 y | A [43] |
| Thacker Pass: construction start → mechanical completion | early 2023 → late 2027 ≈ 4.75 y | A |
| Rincon: approval → first production | 2024 → 2028 ≈ 3.5 y, + 3 y ramp | A |
| Mt Holland expansion: FID → first concentrate | Jul 2026 → 1H 2030 ≈ 3.5 y | B |
| Rhyolite Ridge: FID → production | 2H 2026 → 2029 ≈ 2.5–3 y | A/B |
| Goulamina, Bougouni, Centenario: first product Dec 2024 / Feb 2025 / Dec 2024 | construction durations not fetched | — |
| Permitting: Jiangxi ~2 y vs Canada (James Bay) ~6 y (CRU) | — | B |
| Restart of a care-and-maintenance mine (Bald Hill) | ~2 months | B |

Summary: decision → first product is **~2.5–4 years for hard rock** and **~3.5–5 years for brine,
DLE or clay**, followed by 1–3 years of ramp-up. Discovery → decision adds a decade or more; that
is the dormant-deposit stage in the model.

### 4.1 Salar expansion limits (end-2026; `salarLimit`)

Added 2026-11-16 from a web pass (many primary pages, CORFO and Chinese plans returned 403 or
were not found). Integrated brine producers are bounded by quotas, permits and resource plans,
not by plant capex. 1 kt LCE/yr = 187.8 t Li/yr = 4.249 t of brine Li per week at refine
yield 0.85.

| Salar | Fact | Value | Date | Source | Grade |
|---|---|---|---|---|---|
| Atacama | NovaAndino TRS: carbonate plant 210 kt/yr, hydroxide 40 → 100 kt/yr by end-2026; plan 260, 240, 220, 230, 220 kt LCE in 2026–30 (brine extraction cut 1 051 → 822 L/s) | | eff. 31 Dec 2025 | [S1] SQM 20-F Ex. 96.1 | A |
| Atacama | CORFO accumulated limit 405 914 t Li; remaining from the 2018 arbitration quantity 43 352 t Li | | 31 Dec 2025 | [S1] | A |
| Atacama | Codelco–SQM: +300 kt LCE 2025–30 (165 firm + 135 contingent); 280–300 kt LCE/yr 2031–60 | | 2024–25 | [S2] InvestChile; Argus snippet | B (not confirmed against the agreement text) |
| Atacama | Albemarle La Negra > 85 kt/yr carbonate; CORFO quota to 2044 (295 906 t Li remaining); the option to double extraction has no plant | | 2022–26 | [S3]; [20] | A / B |
| Puna | Argentina installed 201 kt LCE, output 115 kt (2025); 2035 projection 517 kt | | pub. 18 Jul 2026 | [S4] Panorama Minero (Secretaría, UIA, CAEM) | B |
| Puna | Permitted or approved additions: HMW Ph1 12 (Apr 2026), HMW Ph2 21, Fénix 1B 9.5, Sal de Oro Ph2 23, Rincon 57 (2028, 3-year ramp), Cauchari-Olaroz Stage 2 45 (applied Dec 2025, from end-2028) | kt LCE/yr | 2025–26 | [S4]; [41] Rio Tinto | B; Rincon A |
| Qinghai | Salt-lake lithium capacity built ≈ 160 kt LCE/yr, planned 220 | | 25 Dec 2025 | [30] SMM | B |
| Qinghai | 2021 provincial plan: 150 kt by 2025, 180 by 2030, 200 by 2035 (exceeded by the plan above); resource, water and Mg/Li limits not quantified | | May 2021 | SMM | B |

Derived limits (grade C) in model units, against the warm start's t0 nameplate (atacama 1 500,
argentina 745, qinghai 786 t of brine/wk):

| Salar | Ceiling basis | Headroom | Opens over |
|---|---|---|---|
| atacama | 290 (NovaAndino midpoint, 2031) + 85 (La Negra) = 375 kt LCE vs model 353.0 kt; before 2031 the sourced ceiling (260 + 85 = 345) is below the model's nameplate | 22.0 kt = 93.3 t/wk | 4 years (to 2031) |
| argentina | 201 + 12 + 21 + 9.5 + 23 + 57 + 45 = 368.5 kt LCE vs model 175.3 kt | 193.2 kt = 820.7 t/wk | 2 years (permits granted or applied for by end-2028) |
| qinghai | additions 220 − 160 = 60 kt LCE (the node also holds Tibet, whose capacity is not sourced) | 60 kt = 254.9 t/wk | 2 years (planned by about 2027–28) |

The chain's construction time (`capex.mine.terms`) comes on top of the opening.

[S1] https://www.sec.gov/Archives/edgar/data/909037/000090903726000020/exhibit961-technicalrepo.htm ·
[S2] https://blog.investchile.gob.cl/key-points-codelco-and-sqm ·
[S3] https://www.albemarle.com/cl/en/what-we-offer/reliable-supply/la-negra ·
[S4] https://www.panorama-minero.com/en/news/argentina-s-56-lithium-projects-set-to-drive-record-investment-and-production

---

## 5 Policy facts on the supply side (in force or scheduled at the 2026 start)

| Jurisdiction | Measure | Dates | What exactly | Conf. | Src |
|---|---|---|---|---|---|
| Zimbabwe | Raw lithium ore export ban | 2022 | Ban on export of raw (unprocessed) lithium ore; concentrates still allowed | B | [22] |
| Zimbabwe | 1 % gross-revenue levy on lithium mining | 2024 budget | Revenue earmarked for infrastructure | B | [22] |
| Zimbabwe | Concentrate export ban announced | 10 Jun 2025 (Minister Chitando) | From **Jan 2027** only lithium sulphate (and higher) may be exported | B | [44] |
| Zimbabwe | Immediate suspension of exports | **25 Feb 2026** | "all raw minerals and lithium concentrates … until further notice", including cargo in transit | B (Fastmarkets) | [45] |
| Zimbabwe | Quota regime replaces the full ban | Apr 2026 | Per-producer concentrate quotas; 10 % export levy until Jan 2027; written commitment to build sulphate plants before 1 Jan 2027 | B | [44] |
| Chile | National Lithium Strategy | Apr 2023 | State majority in strategic salars; Codelco–SQM partnership | B | [18] |
| Chile | Nova Andino Litio (Codelco + SQM) | Completed **26 Jan 2026** (after Supreme Court rejected Tianqi's challenge) | SQM manages to 2030, Codelco from 2031 to 2060; state takes ~70 % of operating margin 2025–30, ~85 % 2031–60; Maricunga concessions to Codelco | A (date) / B (terms) | [17][18] |
| Chile | Albemarle Corfo contract | to 1 Jan 2044 | Remaining quota 295,906 t LME; price-linked royalty (~US$1,807/t LCE LoM) | A | [20] |
| Argentina | RIGI | 2024 → | Tax, customs and FX stability; export duties removed after 3 years for approved projects. Lithium export duty 4.5 % for non-RIGI (Decree 563/2025 removed duties on 225 mining products; status of lithium unclear) | B | (search summaries) |
| China | Mining law / Yichun licence review | New Mineral Resources Law 2025; lepidolite resource resubmission deadline **30 Sep 2025** | Mines on ceramic-clay permits must hold lithium licences; Jianxiawo stopped 9 Aug 2025 | B | [27][28] |
| China | Technology export catalogue | **15 Jul 2025** | Licence needed to export Li2CO3/LiOH preparation, lithium extraction and LFP/LMFP cathode technologies | B | [46] |
| China | MOFCOM/GAC No. 58/2025 | Issued 9 Oct 2025, effective 8 Nov 2025; **suspended to 10 Nov 2026** (No. 70/2025) | Export licensing for Li-ion cells ≥300 Wh/kg, cathode materials, graphite anode and equipment. Not a mining measure, but in force as a suspended threat at the start | B | [47] |
| Mali | 2023 mining code | 2023 | State stake (Goulamina 35 %); stricter rules (SCMP) | B | [26] |

No export ban on lithium raw materials by China, Chile, Argentina or Australia at the start.

---

## 6 Conversion to model units — **PROPOSAL**

*Superseded by the world bible: real units, 0.10 kg Li/kWh, values in `src/worldbible/lithium.ts` and its `sources` map.*

Everything in this section is a proposal derived from the sourced data above. It is not itself
sourced data.

### 6.1 Mapping real basins to model nodes

The model has four mine nodes. It has no Chinese, Brazilian or Canadian mine node, so 27 % of
2025 world supply (China 21.4 %, Brazil 4.1 %, Canada 1.9 %) has nowhere to go.

| Model node | Real scope proposed | 2025 t Li | t Li / week | Share of 4 nodes |
|---|---|---:|---:|---:|
| `atacama` | Chile + Argentina brine ("Lithium Triangle") | 79,000 | 1,519 | 37.9 % |
| `greenbushes` | WA south: Greenbushes, Mt Holland, Mt Marion, Kathleen Valley (+ idle Bald Hill, Mt Cattlin) | 63,200 (C: 92,000 × 68.7 %) | 1,215 | 30.3 % |
| `pilbara` | Pilgangoora, Wodgina (+ idle Ngungaju) | 28,800 (C: 92,000 × 31.3 %) | 554 | 13.8 % |
| `bikita` | Africa: Zimbabwe + Mali | 37,400 | 719 | 17.9 % |
| **4 nodes** | | **208,400** | **4,008** | 100 % |
| not modelled | China 62,000 · Brazil 12,000 · Canada 5,600 · Portugal 380 | 79,980 | 1,538 | — |

### 6.2 The scale question (see Open questions)

The current bible's mine capacity is Σ capacity × count = 24·12 + 28·12 + 13·15 + 11·9 =
**918 t/tick**. Real 2025 output of the same four basins is 4,008 t Li/week, or 4,607 t/week of
capacity at the bible's stated ~87 % utilization. So today **1 model t ≈ 0.2 real t Li**
(918 ÷ 4,607 = 0.199), and the ORE price of 600 compares with real SC6 at 28,240 $/t Li
(k = 0.02125 model $ per real $). Two options:

- **Option A — real units.** Capacity in real t Li/week. This requires rescaling demand, edge
  capacities and prices across the whole bible (outside R-A's scope).
- **Option B — keep the model scale (recommended as the next step).** Keep the 918 t/tick total
  and redistribute it by real shares; scale costs by k.

### 6.3 Proposed `firms` (mine templates)

`count` = real number of running operations in the basin (Section 2). Capacity = per firm
(total ÷ count).

| node | count (real ops) | Option A: capacity t Li/wk per firm (total) | Option B: capacity per firm (total 918 × share) | unitCost Option A $/t Li | unitCost Option B (× k) | current bible |
|---|---:|---|---|---:|---:|---|
| `atacama` | **8** (2 CL + 6 AR) | 218 (1,746) | 43.5 (348) | 12,210 salar-only; 21,830 incl. Corfo royalty | **260** (465 incl. royalty) | 24 × 12 = 288; 350 |
| `greenbushes` | **4** | 348 (1,392) | 69 (277) | 11,540 (C: production-weighted Greenbushes / Mt Marion / Kathleen Valley) | **245** | 28 × 12 = 336; 450 |
| `pilbara` | **2** | 321 (642) | 64 (128) | 17,960 (C: weighted PLS / Wodgina) | **382** | 13 × 15 = 195; 500 |
| `bikita` | **7** (5 ZW + 2 ML) | 118 (827) | 23.6 (165) | ~14,500 mine gate; ~21,700 incl. ~US$200/t inland freight (assumption) | **310–460** | 11 × 9 = 99; 650 |

Notes on the proposal:
- The data contradict the comment in `lithium.ts` ("mining has dozens of operations per
  basin"). The real count is **2–8 running operations per basin** and ~40–50 worldwide including
  China. If the engine needs a larger population for learning or selection, that is a modelling
  choice and should be recorded as one, not presented as the real shape.
- Atacama's unitCost is the salar-only cost, because the model refines at `antofagasta`. The Corfo
  royalty (~9,620 $/t Li at LoM prices, rising with price) belongs in the policy layer, not in
  unitCost.
- Idle units at the start (Bald Hill, Ngungaju, Mt Cattlin; Sigma and Jianxiawo if nodes are
  added) are candidates for firms that start with capacity and choose not to produce at the
  2025 price. A restart then costs ~2 months, not a greenfield lead time.

### 6.4 Proposed `dormantFirms`

| unlockId | Real status | Real capacity t Li/wk | Option B (× 0.199) total | unitCost | current bible total |
|---|---|---:|---:|---|---|
| `thacker` | **Under construction, not dormant**: in 2026 it should be modelled as capex in progress completing ~2027 (tick ~100), not as a deposit awaiting a shock | Ph 1: 144.5; Ph 1–4: 578 | Ph 1: **29**; Ph 1–4: 115 | 33,220–42,810 $/t Li, integrated to carbonate (does not fit the ORE-only mine; see Open questions) | 17 × 12 = 204 (~7× Ph 1) |
| `jadar` | Genuinely dormant (C&M, permit blocked) — fits the design | 209.5 | **42** | not found | 13 × 9 = 117 (~3×) |
| candidates | Rhyolite Ridge (88.5/wk), Kachi (90.3/wk), Rincon (216.7/wk; under construction) | — | 18 / 18 / 43 | Kachi 31,390 $/t Li | — |

`count` for dormant firms: real projects are **one operator each** (Thacker 1, Jadar 1). The
current 12 and 9 are a modelling choice.

### 6.5 Proposed `capex.mine`

- **leadTime:** decision → first product ≈ 2.5–4 y (hard rock) and 3.5–5 y (brine, DLE, clay).
  Proposal: **182 ticks (3.5 y)** as a single blended value (current: 260 = 5 y), or split by type
  if `types.ts` allows it (out of scope).
- **costPerCap:** compare as years of revenue at the reference price, which does not depend on
  the scale. Hard-rock mine + concentrator: 55,900–62,500 $/(t Li/yr) ÷ 28,240 $/t Li = **2.0–2.2
  years** of ore revenue at the 2025 trough price. Current bible: 220,000 ÷ (52 × 600) = **7.1
  years**. Proposal for hard-rock-like mines: costPerCap ≈ 2.2 × 52 × 600 ≈ **69,000**. Integrated
  brine is 2.1–5.2 years of *carbonate* revenue (Cauchari 2.1, Rincon 4.6, Kachi 5.2). Clay is 8.1
  (Thacker). If one value must serve all types, ~100,000 is a defensible middle.

---

### 6.6 African leads: Chinese-sponsored projects, sponsor entry to first output (added Nov 2026)

| Project | Node | Sponsor, entry | First output | Lead | Source | Grade |
|---|---|---|---|---|---|---|
| Goulamina | mali | Ganfeng, 50 % in 2021 | Phase I production Dec 2024 | ~3.5 y | Mysteel 30 Jan 2026, https://www.mysteel.net/analysis/5112006-key-lithium-mining-projects-in-mali-goulamina-and-bougouni (fetched) | B (entry year only) |
| Bougouni | mali | Hainan Mining, acquired Jan 2023 (51 %) | first concentrate Feb 2025; first vessel Dec 2025 | 2.1 y | Mysteel (above); mining.com, "Kodal kicks off production at Mali's Bougouni lithium mine" (search result) | B |
| Manono NE | drc | Zijin, 2023 (54.9 %) | processing plant producing May 2026 | ~3 y | Reuters via mining.com, "Zijin starts Congo lithium exports to China", Jul 2026 (search result) | B- (entry month not checked) |
| Arcadia | arcadia | Huayou, Apr 2022 | plant commissioned mid-2023 | ~1.2 y | no source recorded here; see the bible's Arcadia notes | C |
| Bikita | bikita | Sinomine, Jan 2022 | spodumene plant Jul 2023 | 1.5 y | no source recorded here | C |

**Reading.** Every lithium greenfield in Mali, the DRC and Zimbabwe is a Chinese converter's, bought into a project whose
licence the junior held; from the sponsor's entry to first output the three greenfields took 2.1-3.5 years (median 3.1 y,
160 weeks), the Zimbabwe builds 1.2-1.5 years. Western greenfield terms (permit 173 + build 156 weeks) do not describe
them. The bible keys `capex.mine.terms` by country: ML, CD, ZW get buildWeeks 160 (ZW binds no entrant while the 2027
concentrate ban holds).

**Permits.** Those sponsors bought licensed projects; a future greenfield entrant still needs its
mining permit, and the final investment decision (`Sim.fid`) is taken at its end. Bougouni: ESIA approved Nov 2019, mining
licence (Permis d'Exploitation 2021-0774/PM-RM) granted 8 Nov 2021, ~104 weeks (Kodal RNS 8 Nov 2021; lodging date not
found; grade C). Goulamina: application lodged Apr 2019, grant date not found. Manono NE: exploration licence 19 Oct 2023,
exploitation permit ~Sep 2024 (Bloomberg via mining.com, Jan 2025: "four months ago"), ~48 weeks, a state-backed carve-out
(C). Mali's 2023 code (Law 2023-040) grants a large-mine permit by presidential decree in the Council of Ministers; Mali
suspended new mining titles from Nov 2022 (not modelled). Bible: permitWeeks ML 104, CD 48, ZW 173 (ex-China, no ZW figure).

## 7 Sources (all fetched 2026-09-22 unless noted)

| # | Source | URL | Published | Used for |
|---|---|---|---|---|
| 1 | USGS, Mineral Commodity Summaries 2026 — Lithium (PDF, text extracted) | https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf | Feb 2026 | Country production, reserves, resources, operation counts, prices |
| 2 | GlobalData / Mining Technology, Australia lithium supply 2026 | https://www.mining-technology.com/analyst-comment/operational-optimisation-project-expansions-australia-lithium-supply-2026/ | 24 Mar 2026 | AU 113.5 kt, 33.5 %; Mt Cattlin halted Mar 2025; KV underground |
| 2b | GlobalData, Lithium mining market analysis | https://www.globaldata.com/store/report/lithium-mining-market-analysis/ | 27 Jan 2026 | World 338.3 kt |
| 3 | IGO, Greenbushes ownership | https://www.igo.com.au/site/operations/lithium-holdco-joint-venture | — | Ownership (search summary) |
| 4 | Australian Mining Review, IGO FY25 | https://australianminingreview.com.au/news/igo-posts-955m-loss-in-disappointing-fy25/ | Aug 2025 | Greenbushes 1,479 kt, A$325/t |
| 5 | Albemarle 10-K FY2025, Ex. 96.1 Greenbushes TRS | https://www.sec.gov/Archives/edgar/data/915913/000091591326000018/ex961greenbushes2025trs.htm | 11 Feb 2026 | Plant capacities, CGP3, LoM FOB US$464/t |
| 6 | MinRes Q4 FY25 quarterly | https://www.mineralresources.com.au/news/q4-fy25-quarterly-activity-report/ | Jul 2025 | Wodgina / Mt Marion FY25 volumes and costs |
| 7 | MinRes quarterly (ASX, PDF text extracted) | https://announcements.asx.com.au/asxpdf/20260129/pdf/06vp3fdhqjp5rf.pdf | 29 Jan 2026 | 50 % attributable basis; FY26 guidance; 1H26 costs; Bald Hill C&M |
| 8 | Liontown quarterly reports (search summary) | https://www.liontown.com/latest-news/june-2025-quarterly-activities-report/ | Jul 2025 | KV FY25 production, cost |
| 9 | = 2 | | | |
| 10 | International Mining, Mt Holland expansion | https://im-mining.com/2026/07/22/covalent-lithium-to-double-spodumene-output-from-mt-holland/ | 22 Jul 2026 | 380 → 760 ktpa, capex share, timing |
| 11 | = 17 | | | SQM Mt Holland spodumene sales |
| 12 | Rio Tinto, lithium supporting information (SEC 6-K) | https://www.sec.gov/Archives/edgar/data/863064/000086306426000002/ex05d04lithiumsupportinf.htm | early 2026 | Olaroz, Fénix, Sal de Vida, Mt Cattlin C&M 1 Jul 2025 |
| 12b | Rio Tinto full-year 2025 results (SEC 6-K) | https://www.sec.gov/Archives/edgar/data/863064/000162828026009503/fullyear2025_finalx18feb.htm | 18 Feb 2026 | 57 kt LCE 2025; Jadar C&M |
| 13 | Bald Hill capacity and C&M (search summaries of MinRes / Mining Weekly) | https://www.miningweekly.com/article/minres-shuts-bald-hill-lithium-mine-amid-market-slowdown-2024-11-13 | Nov 2024 | Capacity 165 kdmt SC5.1 |
| 14 | MinRes, Bald Hill restart (search summary) | https://www.mineralresources.com.au/news/minres-to-restart-bald-hill-lithium-mine/ | May 2026 | Restart timing |
| 15 | Argus, PLS FY25 | https://www.argusmedia.com/en/news-and-insights/latest-market-news/2715512-pilbara-minerals-lifts-spodumene-output-by-4pc-in-fy25 | Jul 2025 | 754.6 kt, A$627 = US$406, Ngungaju 180–200 ktpa |
| 16 | Australian Mining, Ngungaju restart | https://www.australianmining.com.au/ngungaju-restart-powers-pls-towards-one-million-tonne-fy27 | 2026 | Restart Jul 2026 (search summary) |
| 17 | SQM 4Q2025 earnings release (SEC 6-K) | https://www.sec.gov/Archives/edgar/data/909037/000090903726000012/a6-k_4q2025earningsrelease.htm | Mar 2026 | Nova Andino 233.1 kt LCE; spodumene 156.4 kt |
| 17b | SQM 6-K, completion of the Codelco partnership | https://www.sec.gov/Archives/edgar/data/909037/000090903726000010/a6-ksqmxprfullcompletionof.htm | Jan 2026 | Completion 26 Jan 2026 |
| 18 | Codelco–SQM partnership terms (search summary: Benchmark, NovaAndino site) | https://acuerdocodelcosqm.cl/en/codelco-sqm-partnership/ | — | 70 % / 85 % margin, 2031 handover |
| 19 | La Tercera / SoyChile, Corfo 2025 | https://www.soychile.cl/antofagasta/economia-y-negocios/2026/02/09/939458/salar-atacama-litio-sqm.html | 9 Feb 2026 | 282 kt LCE (SQM 230, ALB 52) — company split from search summary |
| 20 | Albemarle 10-K FY2025, Ex. 96.3 Salar de Atacama TRS | https://www.sec.gov/Archives/edgar/data/915913/000091591326000018/ex963salardeatacama2025t.htm | 9 Feb 2026 | C1 US$6,742, salar US$2,293, royalty US$1,807, quota to 2044 |
| 21 | Lithium Argentina, 2025 production results | https://investors.lithium-argentina.com/news-releases/news-release-details/lithium-argentina-announces-2025-production-results-cauchari | 6 Jan 2026 | 34.1 kt, Stage 2 (search summary) |
| 22 | Secretaría de Minería (Argentina), Informe Litio junio 2025 (PDF, text extracted) | https://www.argentina.gob.ar/sites/default/files/informe_litio_junio_2025.pdf | Jun 2025 | AR projects, capex, capacities; S&P C1 costs; ZW mines and policy; 2024 world LCE |
| 23 | Eramet Centenario (search summary) | https://www.eramet.com/en/activities/products/lithium/ | 2026 | 6.7 kt LCE 2025 |
| 24 | Arcadia / Bikita (search summaries: Stockhead, Mining Zimbabwe, Capmad) | https://miningzimbabwe.com/arcadia-lithium-achieves-record-q1-2025-production/ | 2025 | Q1 output, AISC, sulphate plant |
| 25 | Zimbabwe exports / Yahua (search summary) | https://discoveryalert.com.au/record-production-volumes-drive-export-growth-2025/ | 2026 | 1.128 Mt, US$513.8 M |
| 26 | Mali: Goulamina and Bougouni (search summaries: MINING.COM, Mining Technology) | https://www.mining-technology.com/news/kodal-starts-exports-from-bougouni/ | 2025 | Capacities, start dates |
| 27 | Fastmarkets, CATL Jianxiawo suspension | https://www.fastmarkets.com/insights/catl-lithium-mine-suspension/ | 11 Aug 2025 | 65 kt LCE/yr, 9 Aug 2025 |
| 28 | CRU, China domestic lithium supply reform | https://www.crugroup.com/en/communities/thought-leadership/2025/china-has-domestic-lithium-supply-reform-squarely-in-its-sights/ | 2025 | 8 Yichun mines 160 kt LCE; capex intensities; 30 Sep 2025 deadline |
| 29 | Caixin, Jianxiawo still shut | https://www.caixinglobal.com/2026-08-08/catls-yichun-lithium-mine-remains-shut-as-restart-awaits-permits-102472441.html | 8 Aug 2026 | Status (search summary) |
| 30 | SMM, salt-lake lithium (search summary) | https://news.metal.com/newscontent/103689825-lithium-carbonate-prices-soar-90-delivering-windfall-to-salt-lake-lithium-extraction | 2025/26 | Qinghai capacity, brine share |
| 31 | Mysteel, Sichuan lithium mine tracking (search summary) | https://www.mysteel.net/analysis/5093210-tracking-of-chinese-lithium-mine-projects-sichuan-province | 2025 | 524.5 ktpa concentrate capacity |
| 32 | Sigma Lithium quarterly 6-Ks (search summary) | https://www.sec.gov/Archives/edgar/data/1848309/000117184325005445/exh_991.htm | 2025 | Q1–Q3 2025 production |
| 33 | Sigma Lithium FY2025 results | https://www.newsfilecorp.com/release/290434/Sigma-Lithium-Announces-Full-Year-2025-Results-US31M-Cash-Flow-and-47-Cash-Margin-in-4Q25-Signed-US146M-in-Two-Offtake-Agreements | 30 Mar 2026 | Demobilization Oct 2025, remobilization Jan 2026; 270 ktpa; AISC |
| 34 | AMG Mibra / CBL (search summaries: Fastmarkets, Revista Minérios) | https://www.fastmarkets.com/insights/brazilian-lithium-producers-plan-expansions-amid-falling-prices/ | 2024/25 | Capacities, costs |
| 35 | Sayona FY2025 / Elevra NAL PFS (search summaries) | https://www.globenewswire.com/news-release/2026/09/08/3358137/0/en/elevra-lithium-announces-nal-expansion-pre-feasibility-study.html | 8 Sep 2026 | NAL FY25 204,858 dmt; cost; expansion |
| 36 | Lithium Americas, Thacker Pass reserve update | https://lithiumamericas.com/news/news-details/2025/Lithium-Americas-Increases-Mineral-Resource-and-Reserve-for-Thacker-Pass/default.aspx | 7 Jan 2025 | Opex, Ph 1 capex US$2.93 bn, timing |
| 37 | S&P Global, Mine cost outlook 2026 (403; search summary only) | https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/01/mine-cost-outlook-2026-inflation-new-supply-reshape-global-mining-landscape | Jan 2026 | SC6 2025 avg US$787; 23 % above price |
| 38 | Lithium Americas 2026 capex guidance (search summary) | https://s203.q4cdn.com/835901927/files/doc_news/Lithium-Americas-Provides-a-Project-Update-and-2026-Capex-Guidance-for-Thacker-Pass-2026.pdf | early 2026 | Engineering 93 %, procurement 60 %; DOE US$2.26 bn |
| 39 | electrive / Rio Tinto, Jadar on hold (search summary) | https://www.electrive.com/2025/11/17/rio-tinto-puts-jadar-lithium-project-in-serbia-on-hold/ | 17 Nov 2025 | C&M, 58 ktpa, €640 M |
| 40 | ioneer year-end 2025 release (search summary) | https://www.ioneer.com/wp-content/uploads/2025/12/Ioneer_Year_End_2025_Release_FINAL.pdf | Dec 2025 | FID 2H 2026, 27.8 ktpa LiOH, 2029 |
| 41 | Rio Tinto, Rincon US$2.5 bn / financing (search summary) | https://www.riotinto.com/en/news/releases/2024/rio-tinto-to-invest-2_5-billion-to-expand-rincon-lithium-project-capacity-to-60000-tonnes-per-year | 2024 | 60 ktpa, 2028, 3-year ramp |
| 42 | Lake Resources, Kachi DFS addendum (search summary) | https://minedocs.com/30/Kachi-DFS-08042025.pdf | 4 Aug 2025 | US$1.16 bn, 25 ktpa, US$5,895/t |
| 43 | IEA, The Role of Critical Minerals… — Reliable supply | https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions/reliable-supply-of-minerals | 2021 | Lead times >16 y; construction 4–5 y |
| 43b | IEA, Global Critical Minerals Outlook 2026 — executive summary | https://www.iea.org/reports/global-critical-minerals-outlook-2026/executive-summary | May 2026 | Prices doubled; lithium capex −40 % in 2025; ZW restrictions; China controls |
| 44 | S&P Global / allAfrica, Zimbabwe 2027 ban (403; search summaries) | https://www.spglobal.com/energy/en/news-research/latest-news/metals/061125-zimbabwe-to-ban-lithium-concentrate-exports-from-2027-to-boost-refining | 11 Jun 2025 | 10 Jun 2025 announcement; Apr 2026 quota regime |
| 45 | Fastmarkets, Zimbabwe immediate export ban | https://www.fastmarkets.com/insights/zimbabwe-imposes-immediate-ban-on-exports-of-raw-minerals-lithium-concentrates/ | 25 Feb 2026 | Scope, date |
| 46 | HSF Kramer, China technology export restrictions (search summary) | https://www.hsfkramer.com/notes/mining/2025-posts/china-battery-technology-export-restrictions-cathode-lithium-gallium | Jul 2025 | 15 Jul 2025 catalogue |
| 47 | HSF Kramer / CIRS, No. 58 and its suspension (search summary) | https://www.hsfkramer.com/notes/mining/2025-posts/china-suspends-export-controls-on-lithium-batteries-and-artificial-graphite-anode-materials | Nov 2025 | Effective 8 Nov 2025; suspended to 10 Nov 2026 |
| 48 | Cochilco, Mercado del litio 2025–2026 | https://www.cochilco.cl/web/se-preven-mejores-perspectivas-de-precio-de-litio-para-2025-y-2026/ | Aug 2025 | Demand 1.34 Mt LCE, surplus 103 kt |
| 49 | SMM, global lithium ore market 2025 review | https://news.metal.com/newscontent/103701129/%5BSMM-Analysis%5D-Global-Lithium-Ore-Market-2025-Review-2026-Outlook:-from-Divergence-to-Rebalancing | 31 Dec 2025 | Spodumene >850 kt LCE, lepidolite >180 kt LCE (2025) |

"Search summary" means the numbers came from a search engine's digest of the named page because
the page itself was not opened. These entries are confidence B at best.

---

## 8 Open questions and gaps

1. **Model scale (the blocking question).** Today 1 model t ≈ 0.2 real t Li, and the model's
   dollars are ~1/47 of real. Should calibration move the bible to real units (Option A: demand,
   edges and prices all change) or keep the scale and fix shares (Option B)? This is a
   model decision, not this report's.
2. **Missing mine nodes.** China (21 %), Brazil (4 %) and Canada (2 %) have no mine node. China's
   domestic mines feed Sichuan/Jiangxi refiners directly; without them, Chinese refining depends
   entirely on imports — a false network.
3. **Integrated brine and clay producers** (Atacama, Argentina, Thacker Pass) produce chemicals,
   not ore. The ORE → refiner split fits hard rock but not brine. The salar-only cost (12,210 $/t
   Li) is a workaround.
4. **China's internal split** (lepidolite / brine / spodumene) is inconsistent across sources.
   The components exceed the USGS total of 62 kt. No primary Chinese source was found. The world
   bible uses brine ≈ 30 kt (SMM, §1) and hard rock/lepidolite 32 kt, grade C.
5. **Missing per-operation figures:** Mt Cattlin 2025 output, and its C&M date (Mar vs Jul 2025);
   Fénix and Olaroz 2025 (only 2024 and Rio's 57 kt total); Mariana, Sal de Oro and Tres Quebradas
   2025; Zimbabwe per-mine output and 2025 costs; Mt Holland unit cost; Jadar capex and opex;
   Greenbushes concentrate grade (SC6 assumed).
6. **Concentrate grades assumed** where not reported (Kathleen Valley 5.2 %, Sigma 5.5 %, NAL 6 %,
   Zimbabwe 5 %). Each changes t Li by ±10 %. (Mt Holland was on this list at 5.5 %; the SQM 6-K
   states SC6, corrected.)
7. **Cost bases differ** (cash vs FOB vs AISC vs C1 incl. royalties; LCE vs concentrate) and some
   are from 2023. A single consistent cost curve (Benchmark, Wood Mackenzie, S&P) sits behind
   paywalls.
8. **Thacker Pass is under construction, not dormant.** Does the model support "capex in progress
   at t = 0" for a firm that exists but is not yet producing?
9. **Idle-at-start capacity** (Bald Hill 3.9 + Ngungaju 4.5 + Sigma 6.9 + Jianxiawo 12.2 ≈ 27.5 kt
   Li/yr, plus Mt Cattlin, not quantified) —
   should it be modelled as firms that choose not to produce at the start price? That fits
   commitment 1 better than leaving it out.
10. **Nigeria and Namibia** produce but are absent or removed in USGS. Artisanal African supply
    is not captured.
11. **FX rates.** AUD 0.6475 is derived (C) from Argus [15]: PLS FY25 FOB A$627 = US$406. CAD 0.72
    and CNY 7.2 are assumptions, not fetched.

### Out of scope (changes this report suggests elsewhere; not made)

- `src/worldbible/lithium.ts`: replace the mine templates and dormant firms with the Section 6
  proposal once question 1 is decided; correct the "dozens of operations per basin" comment;
  consider new mine nodes (Qinghai brine, Jiangxi lepidolite, Sichuan spodumene, Minas Gerais,
  Québec, Mali) and routes for them.
- `src/sim/types.ts`: a per-type `capex.mine` (hard rock vs brine/clay), and possibly an initial
  "under construction" state for firms such as Thacker Pass.
- Policy layer: Zimbabwe concentrate export ban (25 Feb 2026, quota from Apr 2026, full ban Jan
  2027) is the concrete scheduled shock at the start; the Chilean Corfo royalty as a price-linked
  policy take.
