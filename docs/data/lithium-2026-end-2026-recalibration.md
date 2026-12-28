# The bible at the end of 2026: derivations

This step moved `src/worldbible/lithium.ts` from the start of 2026 to the end of 2026. This
note holds the derivations that are too long for a `SourceNote`. Each number here also has a
`sources` entry in the bible. Written 2026-10-04; updated the same day after
model choices of 2026-10-04: production scrap at 5 % (§2), Sigma idle (§4), Chile's start
price from its customs FOB unit value (§1.3). Conventions are those of
`docs/research/notes/real-world-2026.md` ("R"): t Li, $/t Li, grades A/B/C, `(estimate)`.
`[Sx]` refers to R's source list.

## 1 Prices: one start price per seller market

Rule: Chinese sellers are priced at the China domestic price ex-VAT. Other sellers are priced
FOB at their own port, with freight excluded. Each start price is a Q3-2026 average. The bible
has no CIF field: the delivered price emerges as posted × (1 + tariff) + lane cost, and
a check compares it with CIF Asia.

**FX.** USD/CNY 6.741 is the mean over the 66 ECB fixing days from 1 Jul to 30 Sep 2026 of (CNY/EUR) ÷ (USD/EUR).
The range is 6.695–6.800. Source: ECB data API, EXR. R and `lithium-2026-recycling-fees-byproducts.md` used 6.70, the print of 22 Sep 2026.

### 1.1 China, REFINED: GFEX carbonate, every trading day of Q3 (A)

The source is the GFEX daily quotes API (`http://www.gfex.com.cn/u/interfacesWebTiDayQuotes/loadList`,
`variety=lc`), plain http. The series is the settlement price of the
contract with the highest volume that day: 2609 until 7 Aug, 2701 from 10 Aug.

| ISO week | dates | mean settlement, CNY/t incl. VAT |
|---|---|---|
| 27 | 1–3 Jul | 165 873 |
| 28 | 6–10 Jul | 159 412 |
| 29 | 13–17 Jul | 151 484 |
| 30 | 20–24 Jul | 143 760 |
| 31 | 27–31 Jul | 144 500 |
| 32 | 3–7 Aug | 140 540 |
| 33 | 10–14 Aug | 148 496 |
| 34 | 17–21 Aug | 154 016 |
| 35 | 24–28 Aug | 154 904 |
| 36 | 31 Aug – 4 Sep | 155 292 |
| 37 | 7–11 Sep | 140 492 |
| 38 | 14–18 Sep | 129 632 |
| 39 | 21–24 Sep | 130 285 |
| 40 | 28–30 Sep | 119 727 |

Over the 65 days the mean is **CNY 146 009** (monthly means: Jul 151 887, Aug 150 013, Sep 135 567).
Converted: 146 009 ÷ 1.13 ÷ 6.741 ÷ 0.1878 = **102 064 → 102 100 $/t Li** ex-VAT.

Cross-checks against the spot prints R cites:
- SMM spot CNY 165 250 on 3 Jul ([SMM × SIFW]) against GFEX week 27 at 165 873.
- Trading Economics 133 150 on 24 Sep [S13] against GFEX week 39 at 130 285.

The futures settlement tracks spot within days (R §2a, [S18]).

### 1.2 Ore: SC6 (C)

Four SC6 prints fall in Q3. All are converted to CIF China using the bible's own AU → CN freight,
2 500 $/t Li × 0.0279 = $70 per t SC6.

| ISO week | print | CIF China $/t SC6 | GFEX week mean | SC6 CIF / carbonate |
|---|---|---|---|---|
| 27 | SMM, 3 Jul: SC6 CIF $2 428 | 2 428 | 165 873 | 0.014638 |
| 31 | Albemarle auction, 30 Jul: SC6 CIF $2 113 (SMM, A) | 2 113 | 144 500 | 0.014623 |
| 33 | BMI FOB $2 000 on 10 Aug ([S11], A) + 70; Argus $2 020–2 120 CIF on 11 Aug; mean of the two | 2 070 | 148 496 | 0.013939 |
| 36 | BMI FOB $2 254 on 2 Sep ([S12], B) + 70 | 2 324 | 155 292 | 0.014964 |

None of the prints falls after the September fall. Each print is therefore divided by its week's
carbonate mean; ore tracks salt (R §2a, [S83]). The mean ratio is 0.014541. Multiplied by the Q3
carbonate mean of 146 009, it gives **SC6 CIF China $2 123/t = 76 100 $/t Li**. The plain mean of
the four prints, 80 100, leaves out the September fall.

The start prices that follow from this:
- **CN ORE: 76 100.** This is import parity: Australian ore sets China's ore price (R §10), and a CIF
  price in USD carries no Chinese VAT. Qinghai brine shares this price, because start prices are
  keyed by country (§3).
- **AU ORE: 76 100 − 2 500 = 73 600** (FOB $2 053). R §0's band is 71 700–80 800. This is also `initPrice.ORE`.
- **ZW ORE (estimate): 68 200.** No Zimbabwean FOB print was found. SMM priced Zimbabwe 6 % at
  ≈ $2 300 CIF on 3 Jul, against Australian SC6 at $2 428 the same day, a ratio of 0.947. Then
  0.947 × $2 123 = $2 011 CIF, less the bikita lane (3 890 $/t Li = $109) = $1 903 FOB Beira. The
  10 % export tax is policy and is not in the price.
- **BR ORE (estimate): 72 800.** No Q3 print was found. The value is the CIF China parity
  76 100 − the brazil lane 3 300. As a cross-check, Sigma realised $2 089 per t of SC5 in 2Q26,
  which is 90 000 $/t Li CIF. That was the quarter of the May peak. Sigma paused operations from
  the week of 17 Jul 2026 and starts idle (§4).

### 1.3 Chile and Argentina

**CL REFINED: 96 300 (B).** The basis is Chile's Q3 export price, not SQM's
lagged realised price.
- Source: Servicio Nacional de Aduanas, *Registro de exportación 2026* on datos.gob.cl: every
  export declaration (DUS) of the month, with net quantity and FOB value. August was published on
  30 Sep 2026; September is not out yet (about 30 days after the month ends).
- Lithium carbonate is HS 2836.91 (national lines 28369130, 28369140, 28369190). The unit value is
  the sum of FOB over the sum of the quantity, all destinations:

| month | t LCE | FOB, US$ M | US$/t LCE | $/t Li |
|---|---|---|---|---|
| June 2026 (for reference) | 20 970 | 402.8 | 19 211 | 102 293 |
| July 2026 | 22 704 | 390.0 | 17 178 | 91 471 |
| August 2026 | 23 428 | 444.6 | 18 975 | 101 040 |
| **Jul–Aug, volume-weighted** | 46 132 | 834.6 | **18 091** | **96 331 → 96 300** |

- Check: SMM, reading the same customs data, gives 24 100 t for August (this sum: 23 428).
- 99 % leaves through Puerto Angamos and Antofagasta, so this is FOB at the bible's antofagasta
  node. By destination the August unit values were Korea 19 800, China 18 294 and Japan 20 522
  US$/t LCE; the seller-market price is the all-destination average.
- Grade B: an official record, but two of the three Q3 months, and part of the declared FOB is
  provisional (the declarations carry the "aumento p. unitario" adjustment code).
- The first pass used SQM's 2Q26 realised US$21.8/kg LCE less the lane freight, 114 800. That price lags spot
  through index-linked contracts; it stays in the bible as `startPrice.prints.sqm-2q26`.

**AR REFINED: 104 200 (A for Q2).** Cauchari-Olaroz realised about US$19 563 per t of carbonate in
2Q26, "on a tonnes sold basis at FOB Buenos Aires port" (LAR 6-K, 11 Aug 2026). This print
is for Q2 and is used for Q3.

**CL and AR ORE (estimate): netback.** Captive brine never trades. The IISD/OECD transfer-pricing
framework takes the product price less the downstream cost as the reference:
- CL: (96 300 − 18 580) × 0.85 − 560 = **65 500** (81 200 at the first pass's 114 800)
- AR: (104 200 − 12 900) × 0.85 − 100 = **77 500**

The integrated pair clears: its refiner sits at zero margin and its mine earns the rent.

### 1.4 Scrap

- **CN SCRAP: 86 800 (C).** It is 0.85 × 102 100. LFP black mass traded at CNY 6 050–6 500 per Li-%
  (electrode grade) on 17 Sep ([S15]), which is ≈ 0.85–0.90 of the carbonate Li value (R §0; `lithium-2026-recycling-fees-byproducts.md`
  reads 0.88–1.00, depending on the VAT basis). A payable of 0.85 is used.
- **initPrice.SCRAP: 73 000 (C).** This is the fallback for EU, US and RoW, where the feed is mostly
  NMC. It is the NCM Li payable 0.715 (Fastmarkets, Nov 2025; no 2026 print) × 102 100.

### 1.5 Markets left to the fallback (`initPrice`)

- **AU, EU and US REFINED.** Kwinana and Leverkusen start idle, and the EU and US recyclers post at
  their cost floor.
- **PRODUCT** stays at 740 000. BNEF's 2026 survey is published in December. R §11's 840 000 rests
  on a trade blog (B−).

### 1.6 What the CIF Asia check reads

At t0 the delivered REFINED price at kr-cells from non-Chinese sellers is the flow0-weighted mean of
the two lanes (Chile 76.9 t/wk, Argentina 10.6 t/wk), each at the seller's posted price ×
(1 + tariff) + the lane cost. The tariff is keyed by the seller's dominant origin bucket, as the
engine keys an offer; no tariff is set at t0.

- First pass, with SQM's 114 800: 114 812, **+9.1 %** against 105 200.
- Now, with the customs FOB 96 300: **105 786, +0.6 %** (seed 1; t=0 check, part 4). The Chilean
  refiners post 103 964–105 520 after the warm-start pass, not their start price 96 300: the
  engine's posted-price rule lifts them. The cause is in the engine, which this note does not
  change.

## 2 Demand, fleet, cell plants

**Run-rate.** The end-2026 run-rate of deployed cells per region is the 2025 demand (the bible's t0:
CN 1 841, EU 577, US 336, RoW 308 t Li/wk) × ((1 − s) × g_EV + s × 1.45). Here s is the storage
share and g_EV the EV growth:

| region | storage share s | source | EV growth (H1 2026 units, SNE Research via iEVChina) | factor | end-2026 t Li/wk |
|---|---|---|---|---|---|
| CN | 0.19 | R-C §1.2 | 0.905 | 1.0086 | 1 856.7 |
| EU | 0.08 | R-C | 1.290 | 1.3028 | 751.7 |
| US | 0.26 | R-C (North America) | 0.795 | 0.9653 | 324.3 |
| RoW | 0.492 (C) | world storage 634.7 − CN − EU − US = 151.4 t/wk | (0.933 + 0.456) / (0.531 + 0.182) = 1.949 | 1.7037 | 524.7 |
| world | | | +4.6 % EV | | **3 457.5 (+12.9 %)** |

Storage growth of +45 % is the middle of +40–50 % (R §1: world BESS > 450 GWh forecast in 2026,
against 315–330 GWh in 2025).

R §11 printed 3 200–3 400 t/wk from the same inputs (+5–10 % EV on 78 %, +40 % storage on 22 %).
Those inputs add up to +12–16 %, so the band in R is an addition slip.

**Fleet.** The fleet target grows one year at `economyGrowth`. The stock in use moves to end-2026:
stock 2025 + 52 × (D2025 + D2026) ÷ 2 − 52 × year-1 retirement of the end-2025 fleet (CN 77,
EU 40, US 27, RoW 17).

| region | stock 2025 | stock end-2026 | fleetTarget | initPenetration | innovation |
|---|---|---|---|---|---|
| CN | 289 800 | 381 900 | 2 142 300 | 0.1783 | 0.0004307 |
| EU | 116 000 | 148 500 | 2 352 800 | 0.0631 | 0.0001517 |
| US | 78 000 | 93 800 | 2 610 400 | 0.0359 | 0.00002116 |
| RoW | 55 970 | 76 700 | 5 332 400 | 0.01439 | 0.00006386 |

**Innovation.** innovation = D ÷ (fleetTarget × (1 − p)) − imitation × p, so that t0 demand equals
the run-rate. The t=0 check prints it in part 1.

**Cell plants.** Each cell template's output is scaled by 3 457.5 ÷ 3 062 = 1.1292, keeping the
2025 production shares. Input capacity = output ÷ `yields.make` ÷ 0.85.

**Production scrap: `yields.make` 0.95 (A).** Fastmarkets [S62] puts a mature
plant's scrap at 5 % of output ("standard"), up to 30 % in ramp-up. The flow agrees: about 10 kt Li
was recycled in 2025, about 73 % of it production scrap, so 7–8 kt Li, which is about 5 % of the
~160 kt Li in cells. More than 80 % of cells come from mature Chinese plants. Fraunhofer FFB's
≈ 10 % after five years (B) is the European range (`yields.make.europe`). The first pass used 0.90.

| node | output, t Li/wk | capacity per plant at 0.95 | at 0.90 | intake at t0 | production scrap |
|---|---|---|---|---|---|
| CN | 2 925.8 | 120.78 | 127.48 | 3 079.9 | 154.0 |
| KR | 148.5 | 20.43 | 21.57 | 156.3 | 7.8 |
| EU | 183.5 | 18.94 | 19.99 | 193.2 | 9.7 |
| US | 200.1 | 20.65 | 21.79 | 210.6 | 10.5 |
| total | 3 457.9 | | | 3 640.0 | 182.0 |

Production scrap falls from 384 to 182 t Li/wk (≈ 9 500 t Li/yr). The cell intake falls from 3 842
to 3 640 t/wk, so the REFINED surplus at t0 (t=0 check, part 1) rises from 705 to 831 t/wk. Every
route sized on the cell intake or on production scrap was re-checked: no lane capacity changes
(lanes are raised, never cut), and two flow0 values do (§6).

**PRODUCT lanes.** The [balance] PRODUCT lanes, and their flow0, move to the end-2026 flows:

| lane | end-2026 flow0, t Li/wk | capacity |
|---|---|---|
| CN → EU | 565.9 | 850 |
| CN → US | 111.0 | 170 (unchanged) |
| CN → RoW | 392.1 | 590 |
| KR → RoW | 132.9 | 200 |

The other lanes the rules size are raised where the end-2026 flow × 1.5 exceeds their 2025
capacity (bible notes: `routes.*`). No lane is cut.

## 3 Recycling: installed capacity, idle

**Installed input capacity.** 10 000 t Li of 2025 output ÷ 0.20 utilisation (the middle of
15–25 %, R-C §6.1) ÷ 0.82 = 60 976 t Li/yr = 1 172.6 t/wk. Cross-check: IEA pre-treatment of
almost 4 Mt × 1.3–1.6 % Li gives 52 000–64 000 t Li/yr.

**Split by material-recovery share.** China takes 0.97, Korea included because the model has no KR
recycler node. EU takes 0.02 and US 0.01. The running templates keep the 2025 output at 0.85; the
remainder is a second template that starts idle:

| node | installed, t/wk | running, t/wk | idle, t/wk | idle capacity per firm (count) |
|---|---|---|---|---|
| CN | 1 137.4 | 264.0 | 873.4 | 29.11 (30) |
| EU | 23.5 | 5.76 | 17.69 | 1.474 (12) |
| US | 11.7 | 2.88 | 8.85 | 1.106 (8) |

At t0, 0.85 × running ÷ installed is 0.197 for CN and 0.209 for EU and US.

**Why a second template.** The warm start runs every working firm at nameplate. A single
template at installed size would therefore start at 0.85 of it, not at 0.20. An idle plant restarts
when the price clears its cost. On seed 1 the idle Chinese plants restart in week 2, once the regions' payable falls
to ≈ 0.65 (the real range is 0.63–0.90).

**Stored scrap (`initScrap`, estimate).** About 50 % of end-of-life batteries do not reach a
recycler in a year: they are stored, hoarded, reused or dumped (R-C [16]). The stock is taken as
0.5 × one year of the end-2026 fleet's arisings, at the model's year-1 retirement (t=0 check, part 2,
seed 1):

| region | year-1 retirement, t Li/wk | initScrap, t Li |
|---|---|---|
| CN | 101 | 2 626 |
| EU | 52 | 1 352 |
| US | 32 | 832 |
| RoW | 23 | 598 |
| total | | 5 408 |

Previously the total was 860.

**Disposal cost (estimate).** D = LFP share × LFP gate fee.

| region | LFP share | gate fee, $/t Li | basis of the fee | D, $/t Li |
|---|---|---|---|---|
| US | 0.10 ("low", IEA GEVO 2026 via R-C) | 134 500 | midpoint of the $1.50–2.00/kg fee, `lithium-2026-recycling-fees-byproducts.md` | 13 500 |
| EU | 0.15 ("> 10 %" of EU EV demand; < 10–20 % of the stock, `lithium-2026-recycling-fees-byproducts.md`) | 165 958 | HHL/SAFELOOP break-even gate fee: €1.90/kg × 1.1355 ÷ 0.013, a recycler's loss, not a published fee | 24 900 |

NMC enters with 0, not with its negative D. The holder of an NMC pack is paid for Ni and Co, but
the engine has no Ni/Co term on the recycler's side. Carrying it on the holder's side alone
would put the regions' asking price above any lithium-only bid. This is an open question.

## 4 Mines

- **Sigma Lithium starts idle.** Its 2Q26 release (14 Aug 2026) says: "Since
  the week started July 17, 2026, mining and plant operations have been temporarily paused as part
  of a partial suspension". One of the three brazil operations is Sigma (Grota do Cirilo; the
  others are AMG Mibra and CBL). It is now a template of its own, sized on its 2Q26 production:
  35 400 t SC5 × 5 % × 0.4645 = 822 t Li a quarter = 3 289 t Li/yr; × 0.88 ÷ 52 ÷ 0.85 = 65.5 t/wk.
  The two running operations keep the rest of the basin, (240 − 65.5) ÷ 2 = 87.25 each. The
  brazil lanes' flow0 carries only the running two (§6).
- **Sigma starts in a non-economic outage.** The July pause ended with the TAC signed with
  Minas Gerais (operations resumed 21 Aug 2026). Then a federal court suspended Grota do Cirilo's
  licences (4 Sep 2026), and Sigma halted mining and processing on 30 Sep 2026 after FEAM's notice.
  The restart waits on the appeals court (TRF-6); no date has been given. The template carries
  `initialOutage` (open-ended), which skips the economic restart decision until a sourced event
  ends it. Sources are in the bible's `firms.mine.brazil.initialOutage` note. Previously, the
  economic rule restarted Sigma in the warm-start pass (cost 14 300 against BR ORE 72 800).
- **Bald Hill restarted in July 2026** (R §4b). It adds 3 900 t Li/yr: × 0.88 ÷ 52 ÷ 0.85 = 77.6 t/wk
  of capacity at greenbushes, which now has 5 operations at 267.1 each.
- **Ngungaju restarted in July 2026.** It adds 4 500 t Li/yr = 89.6 t/wk at pilbara, which now has
  2 operations at 331.3 each.
- Finniss has no node. Jianxiawo, Mt Cattlin and Kemerton stay out of the running fleet.
- flow0 on the AU lanes keeps the 2025 trade.

## 5 Not moved, and why

1. **Chinese carbonate output (+56 % y/y in Aug 2026).** The base is Aug 2025, the month Jianxiawo
   stopped. No 2025 annual figure is sourced to scale from. Chinese refining is ORE-bound in the
   model, with input capacity of 6 030 against ORE of 5 247 t/wk.
2. **Inventories (≈ 137 kt LCE in China + 15–16 days downstream).** The bible has no inventory field:
   t0 stock is each firm's own cover. The model's Chinese t0 ORE + REFINED is ≈ 202 kt LCE
   (t=0 check, part 4).
3. **PRODUCT** (§1.5).
4. **The 2025 trade basis of routes and flow0**, except the PRODUCT [balance] lanes (§2) and the
   flow0 values an end-2026 size breaks (§6).
5. **Policy dates.** These are on the policy clock (`policySchedule`).

## 6 The ladder at t0, and the flow0 checks

**The ladder holds at t0 only.** "Does not clear" is a statement about the start prices. Seed 1
(`world.ladder2026`):
- Warm-start pass: the mines produce 6 173 t/wk and the refiners take 5 049. Sichuan, Jiangxi and
  Antofagasta run at their full input capacity. Qinghai takes 0 of 703: it reads
  18 500 + 76 100 ÷ 0.85 = 108 029 against 102 100. Argentina takes 365 of 538 (zero margin by the
  netback). This, plus the mines' 247 t/wk above the working refiners' capacity, is the t0 ORE gap
  of 1 124 t/wk in the model's t0 flow balance (see `world.ladder2026`).
- SCRAP: the regions ask CN 86 800 (payable 1.04) and EU/US/RoW 73 000 at t0. On tick 2 the asks
  fall to CN 55 052 (0.67), EU 40 457, US 32 629, RoW 26 374, and the 30 idle Chinese recycler
  plants restart. The idle EU and US templates stay idle through week 13.

**flow0 checks on the end-2026 sizes.** Check 1 (an origin's lanes ≤ its t0 output) and check 2
(a node's inflows ≤ its t0 intake):
- greenbushes 267.1 × 5 × 0.85 = 1 135.2 ≥ 1 071.0; pilbara 331.3 × 2 × 0.85 = 563.2 ≥ 487.9.
- brazil running 87.25 × 2 × 0.85 = 148.3 < 204 → the lanes are cut to 66.7 / 81.6.
- row-market scrap 3.4 + 0.05 × 156.3 = 11.2 < 18 → row-market → cn-recycle 11.2, and
  cn-market → cn-recycle 224.4 − 11.2 = 213.2 (cn-market scrap 244.5 ≥ 213.2).
- kr-cells intake 156.3 ≥ 146.1 (the inflows stay scaled to the 2025 intake).
- Pipeline in transit at t0: ORE 5 900, REFINED 6 954, PRODUCT 4 277, SCRAP 238 = 17 369 t Li.

## Sources read for this note (2026-10-04)

- GFEX daily quotes API; ECB data API (EXR); SMM × SIFW 2026 lithium report (cut-off 3 Jul 2026);
  SMM on the Albemarle auction of 30 Jul 2026; Argus, 13 Aug 2026; DiscoveryAlert on Benchmark,
  2 Sep 2026 ([S12]); Benchmark Lithium Price Watch, 11 Aug 2026 ([S11]).
- SQM 2Q2026 6-K; Lithium Argentina 2Q2026 6-K (Ex. 99.5); Sigma Lithium 2Q26 release (newsfile).
- Servicio Nacional de Aduanas, Registro de exportación 2026 (datos.gob.cl), June–August 2026;
  SMM on Chile's August 2026 carbonate exports (24 100 t).
- iEVChina on SNE Research, H1 2026.
- URLs are in the bible's `Ref` constants.
- Sites that did not serve the data:
  - CME (blocks scripts).
  - SunSirs (anti-bot page; one week only could be read).
  - SMM daily reviews (spot numbers behind the paywall).
  - Benchmark price briefings (sign-in).
