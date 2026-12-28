# Lithium 2026: recycled-lithium offtakes, recycled-content premiums, surplus split, lender basis (research note for the world bible)

Research note R37b. Research date: 2026-10-06. Scope: how real recycled-lithium (and recycled-metal) offtakes are priced, whether a recycled-content premium exists, how the value of a quota/credit splits between seller and buyer, and what lenders lend against. **No engine or bible change here.** Context: a model choice of 2026-10-06 (recycled REFINED sold to recycled-content-quota buyers at a negotiated offtake price between the recycler's cost and the buyer's willingness to pay; the lender sizes recycler debt on that contract). Price conversions and lender basics are in `lithium-2026-lender-price-deck.md` (R30b, §5) and are not repeated.

**Result in one paragraph.** **No recycler-to-cell-maker offtake price, premium or floor has been published.** Every disclosed contract is either undisclosed in price (Redwood with Panasonic/Toyota, Ascend with Trafigura and a "major US customer"; Li-Cycle's allocation agreement is redacted) or priced as **index-linked on the contained metal, less a marketing fee** (Li-Cycle: Traxys 100 % of Rochester refined products, **7 years** from commercial production; Glencore MHP "on market terms"). The only measured price relation between recycled and primary lithium carbonate is a **discount, not a premium**: Platts, 13 Sep 2024, recycled CIF North Asia US$10,200/t vs primary US$10,500/t (**-2.9 %**; -US$500-1,000/t in June 2024; -CNY 1,500/t in China). Buyers say they will not pay a green premium unless quality and price match primary. The EU Battery Regulation (6 % recycled lithium from 2031, 12 % from 2036) sets no per-tonne penalty, so there is **no published quota value** to split; a 2026 academic model assumes at most a 6 % premium from 2030, and observed green premia in neighbouring metals are 3-8 % (Class 1 nickel 4-8 %, aluminium 3-5 %). The best-documented analogue where a quota has a price is rPET under the UK Plastic Packaging Tax: the tax avoided per tonne of recycled content is GBP 746/t (223.69 / 0.30) and the realised rPET premium over virgin was **about 40-90 % of it** depending on market tightness (C). Proposed bible values: offtake price = recycler's floor + **sigma x (ceiling - floor)** with the ceiling = primary refined price + the buyer's quota value, **sigma = 0 while the quota is slack (price = primary x 0.97), 0.65 when it binds** (rPET, tight years; 0.5 as the neutral fallback), tenor **5 years** (real range 5-7), no contractual price floor, lender sizing on the contract with DSCR 1.30 (R30b) and the contract credited only for its tenor. The weakest part: sigma and the quota value rest on analogues, not on any lithium contract.

## 0. Conventions

- **Grades:** A = primary (filing, official release), B = reputable secondary, C = derived with arithmetic shown.
- **"fetched"** = the document was opened and the number read in it. **"excerpt"** = the figure rests on a search-result excerpt; the page was not opened. **UNVERIFIED** = not found or not opened; never used as a sourced value.
- Li factors as in R30b: LCE = 0.1878 t Li per t. spglobal.com and mining.com refuse automated reading (so every S&P Global figure here is an excerpt).

## 1. Table A: signed offtakes and what is disclosed

| Seller | Buyer | Product | Date | Tenor / volume | Price basis | Premium / floor | Source | Grade |
|---|---|---|---|---|---|---|---|---|
| Li-Cycle | Traxys (marketing, logistics, working capital) | 100 % of Rochester Hub end products: Li2CO3, Ni and Co sulphate, Mn carbonate, graphite | 2021-22 | **7 years after commercial-production milestones** | Traxys earns a marketing fee "based on the final sales price"; for black mass "prices are based on index pricing for the nickel and cobalt contained" | none disclosed; no floor | Li-Cycle 10-K FY2023 (https://www.sec.gov/Archives/edgar/data/1828811/000162828024011518/licy-20231231.htm, fetched with curl) | A |
| Li-Cycle | Glencore (50 % of black mass and refined products under the allocation agreement; by-products agreement) | black mass, MHP | 2022-24 | MHP: 100 % of Rochester output (Oct 2024) | Glencore buys "on agreed commercial terms based on market prices for the nickel and cobalt contained"; contracts "predominantly indexed" | fee and price formula redacted ("[XXX]") | allocation agreement (https://www.lawinsider.com/contracts/cBfokPRTiCd, fetched); Fastmarkets Oct 2024 (https://fastmarkets.com/insights/glencore-to-buy-li-cycles-rochester-hub-mhp-production, fetched) | A / B |
| Redwood Materials | Panasonic Energy (Kansas, from 2025), Toyota (NC), others | cathode active material (CAM) and Cu foil with recycled Li (Panasonic: 25-30 % Ni and Li; Toyota: min 20 % Ni, 20 % Li, 50 % Co) | Nov 2022; Nov 2023 | "multi-billion"; no tenor | Straubel declined to specify amounts or price structure | undisclosed | CNBC 15 Nov 2022 (https://www.cnbc.com/2022/11/15/panasonic-redwood-materials-strike-battery-component-deal.html, excerpt); Electrek 16 Nov 2023 (https://electrek.co/2023/11/16/toyota-signs-deal-to-buy-recycled-battery-components-from-redwood-materials/, excerpt) | B |
| Ascend Elements | Trafigura | recycled, "low-carbon" Li2CO3 | 12 Nov 2025 | **15,000 t, deliveries 2027-2031** (5 years, ~3,000 t/yr) | not disclosed (Trafigura: "global marketing and logistics") | undisclosed | Trafigura (https://www.trafigura.com/news-and-insights/in-the-news/2025/ascend-trafigura-sign-offtake-agreement-for-lithium-carbonate/, fetched: no terms); volume and years from battery-tech.net (https://battery-tech.net/battery-markets-news/ascend-elements-trafigura-strike-15000-t-lithium-offtake/, excerpt) | A (existence) / B (volume) |
| Ascend Elements | "a major US customer" | pCAM from recycled material | 2023 | ~US$1 bn, option to US$5 bn, from Q4 2024 | undisclosed | undisclosed | Waste360 (https://www.waste360.com/waste-recycling/ascend-elements-to-supply-sustainable-cathode-precursor-made-from-recycled-battery-materials-to-major-u-s-customer, excerpt) | B |
| Cirba Solutions | EcoPro (cathode) | recycled raw materials | Feb 2024 | "preliminary" | undisclosed | undisclosed | Electrive (https://www.electrive.com/es/2024/02/02/ecopro-se-abastecera-de-materiales-reciclados-de-cirba-para-nuevos-catodos/, excerpt) | B |
| Hydrovolt (Norsk Hydro / Northvolt) | Fortum | black mass for hydrometallurgy | Feb 2024 | delivery agreement | undisclosed | undisclosed | Fortum (https://fortum.com/media/2024/02/fortum-battery-recycling-and-hydrovolt-join-forces-drive-nordic-battery-industry-forward, excerpt) | B |
| Cylib | Porsche and partners | recovered raw materials via a material account | 2025-26 | cell-making access from 2028 | undisclosed | undisclosed | VW Group (https://www.volkswagen-group.com/en/articles/from-porsche-to-porsche-next-milestone-in-battery-recycling-20700, excerpt) | B |
| Umicore, BASF, Brunp/CATL, GEM, Altilium | | | | | **no lithium offtake with disclosed terms found** (Brunp and GEM are integrated with their cell customers; internal transfer prices are not public) | | searches, no hit | UNVERIFIED |

**Reading.** (1) Where a recycler is financed, the offtaker is a **trader or integrated major (Traxys, Glencore, Trafigura)** that takes the market risk and earns a fee, not an OEM paying a negotiated recycled premium. (2) Pricing is the same index as virgin. (3) Tenors are 5-7 years, shorter than the 15-year debt tenor (Table D). (4) The OEM-facing contracts (Redwood, Ascend pCAM) are CAM/pCAM sales whose price is dominated by Ni/Co content and processing; no Li-only price can be separated.

## 2. Table B: recycled vs primary lithium, and green premia in neighbouring metals

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| Recycled Li2CO3 CIF North Asia (Platts) | US$10,200/t | 13 Sep 2024 | Auto Recycling World quoting S&P Platts (https://autorecyclingworld.com/hesitancy-over-green-premium-for-recycled-lithium/, fetched) | B |
| Primary battery-grade Li2CO3 CIF North Asia (Platts) | US$10,500/t | 13 Sep 2024 | same | B |
| Difference | -US$300/t = **-2.9 %**; per t Li: 10,200 / 0.1878 = 54,313 vs 10,500 / 0.1878 = 55,911, gap **US$1,598/t Li** | | arithmetic | C |
| Recycled vs primary, June 2024 | discount of **US$500-1,000/t** seaborne NE Asia and **~CNY 1,500/t** in China, 17-21 Jun | Jun 2024 | S&P Global, via search excerpt (https://www.spglobal.com/energy/en/pricing-benchmarks/our-methodology/subscriber-notes/062424-platts-launches-worlds-first-daily-recycled-lithium-carbonate-assessments, 403, excerpt) | B |
| Buyer attitude | AMG Lithium: "lithium recycling still competes with the costs of primary lithium production, and without competitive pricing, buyers are unlikely to opt for recycled lithium"; recycled salts have higher impurities; most European recycled carbonate falls short of battery grade | Sep 2024 | Auto Recycling World (fetched) | B |
| Green premium, Class 1 nickel | **4-8 %** | 2022-24 | cited in Fumany et al., Resources Policy 112 (2026) 105787 (https://researchonline.lse.ac.uk/id/eprint/130801; PDF read with pdftotext) from Coyne and Sims 2024, Su 2024 (LME) | B |
| Green premium, aluminium | **3-5 %** | 2022 | same, from CRU 2022 | B |
| Model assumption for recycled Li under the EU Regulation | 100 % of virgin price in the base case, **+6 % premium from 2030** (scenarios 1 and 3); scenario 3: 150 % of virgin; expert survey: "majority of industry experts expects a price premium" once the rules bite; consultants expect recycled prices to rise but not reach virgin; battery makers, recyclers and OEMs think they may exceed virgin | 2026 | Fumany et al. (read) | B (assumptions, not observations) |
| Recycler paid on non-battery-grade output | 40 % of LME price for Ni and Co (expert input, "same assumed for Li") | | Fumany et al. | B- |
| Recycler margins, China, Oct-Nov 2025 | LFP black mass to Li2CO3 **-5 to -6 %**; ternary hydromet **+1 to +3 %** | Q4 2025 | SMM (https://news.metal.com/en/newscontent/103700575, fetched) | B |

**Reading.** At the one moment when recycled carbonate was assessed daily, it traded **below** primary. The premium that models assume (6 %) is a 2030+ expectation. EU Battery Regulation Art. 8 compliance cost per tonne: not found; the Commission's impact assessment is criticised by industry as understating administrative cost (EUR 1-7 m total, search excerpt), and the Regulation penalises non-compliance by market access, with no EUR/t figure. US credits: the Section 45X critical-minerals credit is **10 % of production cost** and covers secondary (recycled) production (Utility Dive on Treasury guidance, https://www.utilitydive.com/news/us-treasury-irs-releases-detailed-guidance-on-45x-clean-energy-tax-credits/702691/, excerpt), but it goes to the producer, not through the price, and is phased out from 2031 (reported end years 2031-34 differ between bill versions; UNVERIFIED which text passed).

## 3. Table C: how the value of a quota splits (analogues)

Lithium has no priced quota. The one analogue with a statutory number is the UK Plastic Packaging Tax (PPT): packaging with less than 30 % recycled plastic pays GBP 200/t of the **whole package** (GBP 217.85 in 2024-25, **GBP 223.69 from 1 Apr 2025**; BDO / gov.uk, https://www.bdo.co.uk/en-gb/insights/tax/vat-and-indirect-taxes/plastic-packaging-tax-5-steps-to-get-your-business-ready, excerpt). Value of the quota per tonne of recycled content: tax avoided / 0.30.

| Year | Tax avoided per t of recycled content (C) | rPET premium over virgin PET | Premium / tax value (C) | Source | Grade |
|---|---|---|---|---|---|
| 2020 (before the tax) | 200 / 0.30 = GBP 667 | GBP 470/t (Platts) | **0.70** | S&P Platts 12 Mar 2020 (https://www.spglobal.com/energy/en/news-research/latest-news/chemicals/031220-uk-plastic-tax-levy-to-increase-pet-bottle-costs-platts-data, 403, excerpt); Platts put the blend cost rise at about GBP 107/t at 30 % rPET | B |
| 2025 (Europe, food-grade pellets) | 223.69 / 0.30 = GBP 746, about EUR 870 at 0.86 GBP/EUR | US$566/t (Jan), 836 (Oct), 723 (Dec); EUR 730/t peak in May; "close to EUR 600/t" in spring; US$ to EUR at 1.09: about EUR 520-770 | **0.60-0.90** | S&P Global / Argus excerpts (https://www.argusmedia.com/en/news-and-insights/latest-market-news/2798903-nwe-vpet-outstrips-rpet-for-first-time-in-2-years; https://www.recycling-magazine.com/2025/03/27/some-brands-focusing-on-cost-over-circularity/) | B |
| Mar 2026 | same | EUR 340/t | **0.39** | S&P (https://www.spglobal.com/energy/en/news-research/special-reports/chemicals/chemical-trends-h1-2026/sustainability-in-peril/recycled-polymers, 403, excerpt) | B |

Other points. When the premium reached about EUR 600/t "some brands" cut recycled content (recycling-magazine, March 2025, excerpt): the buyer walks away when the premium nears the avoided cost. Renewable power: a REC swap lowers a developer's offered VPPA price by US$5-10/MWh (PJM), US$20 (New York) and US$30 (New England) (Utility Dive via search excerpt), i.e. the certificate sells at a regional, scarcity-dependent price; no share of a statutory penalty can be computed. Reading: where a quota binds and supply is scarce the seller captured **0.6-0.9** of the buyer's avoided cost; when supply is ample the share fell to **0.4**, and for lithium in 2024 it was negative (a discount).

## 4. Table D: lender basis for recyclers

| Project | Instrument | Size and terms | What the lender looked at | Source | Grade |
|---|---|---|---|---|---|
| Li-Cycle Rochester Hub | DOE LPO ATVM loan, closed Nov 2024 | up to **US$475 m** (445 principal + 30 capitalised interest); **15 years to 15 Mar 2040**, grace until 15 Jun 2027; fixed at the long-dated Treasury rate, **0 % spread**; capex ~US$960 m, so **46 % of capex** (445 / 960, C); base equity: ~92 m existing commitments + ~173 m reserve accounts (97 m via letters of credit) | equity and reserves, not a price case; the Glencore MHP offtake was agreed because "payment terms and working capital facilities ... needed to align with the requirements of the proposed DOE loan" (Fastmarkets); no DSCR disclosed | 8-K Nov 2024 (https://www.sec.gov/Archives/edgar/data/1828811/000119312524253156/d794618dex991.htm, fetched); Fastmarkets (fetched) | A |
| Redwood Materials Nevada | DOE conditional commitment Feb 2023 | **US$2 bn** against a ~US$3.5 bn campus (57 %, C; campus cost from press excerpt); tranches, milestones; DOE page lists the Panasonic agreement among secured offtakes | final loan not confirmed in the sources found | DOE (https://www.energy.gov/node/4826230, fetched); Mining.com (https://www.mining.com/web/redwood-materials-wins-2bn-doe-loan-for-ev-materials-plant/, excerpt) | A / B |
| Ascend Elements Kentucky | DOE matching grants Oct 2022 | **US$480 m** in two grants (search result; the US$316 m sometimes quoted is UNVERIFIED) | grants, not debt | search excerpt (WKMS / Trafigura-era coverage) | B |
| Hydrovolt Fredrikstad | Norwegian grants (Enova) | NOK 43.5 m (2020), NOK 15.3 m (2023); JV equity NOK 120 m | grants | Mercom (https://mercomindia.com/battery-recycling-company-hydrovolt-secures-enova, excerpt) | B |
| This repo | R30b §5 | no recycler has closed commercial project debt; lender case = REFINED deck x payable on the input side | | `lithium-2026-lender-price-deck.md` | C |

**Reading.** Public recycler debt is **government-backed, long (15 years), cheap (Treasury flat), and sized on equity/reserve accounts plus the existence of a creditworthy offtake**, not on a premium price. The offtake is a **condition**, and its price is index-linked. No lender in these sources credits a recycled-content premium.

## 5. Derivation of proposed values

1. **Floor F (recycler's side).** The recycler's full cost per t Li including a hurdle margin. It comes from the engine (existing recycler unit cost plus hurdle), not from a source.
2. **Ceiling C (buyer's side).** C = P_ref + Q, where P_ref = the primary REFINED price in the same market (R-D / R30b) and Q = the buyer's quota value per t Li: the cost of the cheapest alternative way to meet the quota. No sourced EUR/t penalty exists for lithium, so Q must come from the engine's own shortfall mechanism. Sourced sanity band for Q if the engine has none: 3-8 % of P_ref (green premia in Ni/Al, Table B), at P_ref = 101,000 per t Li (R30b REFINED deck) **3,000-8,100 per t Li**.
3. **Split.** P = F + sigma x (C - F), clipped to [F, C]. Slack quota (recycled supply >= quota demand): the recycled tonne is not scarce, so the price is primary less the quality discount: **P = P_ref x 0.97** (Platts -2.9 %); if that is below F the recycler does not sell on contract. Binding quota: **sigma = 0.65** (rPET tight-year shares 0.60-0.90, 0.70 in 2020; 0.39 in 2026 when supply was ample). Neutral fallback 0.5 (symmetric bargaining). Optional rule: sigma = 0 at coverage (recycled supply / quota demand) >= 1.2, rising linearly to 0.65 at coverage <= 1.0; the 1.2 and 1.0 anchors are judgement, not data.
4. **Tenor.** Real contracts: 7 years (Traxys, A), 5 years of deliveries (Trafigura, B). **Proposed 5 years**, renegotiated at expiry by the same rule.
5. **Contract price floor.** No recycler contract with a floor was found (mine offtakes do have one: Goulamina, "floor price during the debt period", R30b Table A). **Proposed: none**; the lender protects itself through DSCR and by crediting the contract only for its tenor.
6. **Lender sizing.** Debt = lesser of gearing cap and DSCR-sculpted debt (R30b); revenue = contract price P x volume for the contract tenor, then REFINED deck (R30b: 101,000 per t Li) x payable for later years; **DSCR 1.30 with contracted offtake** (R30b; the figure is secondary). Observed DOE debt shares 46 % (Li-Cycle) and 57 % (Redwood, conditional); do not exceed the R30 gearing cap already in the bible.

Worked example (C, at the R30b deck): P_ref = 101,000 per t Li; F = 98,000 (illustrative); Q = 5,000 (5 % of P_ref); C = 106,000; binding quota, sigma = 0.65: P = 98,000 + 0.65 x 8,000 = **103,200**, a premium of 2,200 (2.2 %) over P_ref. Slack quota: P = 101,000 x 0.97 = 97,970, below F = 98,000, so no contract.

## 6. Proposed bible values

| Parameter | Value | Basis |
|---|---|---|
| Quality discount while quota is slack | **0.03** of P_ref | Platts Sep 2024, -2.9 % (B) |
| Surplus share sigma, quota binding | **0.65** (fallback 0.5) | rPET premium / tax value 0.60-0.90 (C) |
| Surplus share sigma, quota slack | **0** (price falls to P_ref x 0.97) | Platts 2024 (B) |
| Sigma coverage anchors | 1.2 (slack) and 1.0 (binding) | judgement |
| Quota value Q if the engine gives none | **3-8 %** of P_ref | Ni/Al green premia (B) |
| Offtake tenor | **5 years** (range 5-7) | Traxys 7, Trafigura 5 |
| Contract price floor | **none** | no recycler floor found |
| Lender: contract credited for | contract tenor only, then REFINED deck x payable | DOE loans 15 years vs offtake 5-7 |
| Lender: min DSCR with offtake | **1.30** | R30b |
| Offtaker type | trader or integrated buyer; marketing fee not disclosed (Li-Cycle's is redacted), no value proposed | Table A |

## 7. What is weak

- No lithium recycler contract with a disclosed price, premium or floor. Sigma and Q come from analogues (rPET, Ni/Al premia, one academic model), not from lithium.
- The rPET share rests on a **cliff** tax and on S&P/Argus excerpts that were not opened (403); the currency conversions are mine. The premium also moves with virgin PET prices, so "share of the tax" compares two partly unrelated quantities.
- The Platts discount is two data points in 2024; no later assessment was found, so the 2025-26 recycled-vs-primary spread is not collected.
- DOE loan terms come from a company 8-K; whether the Redwood commitment closed is not verified; the Ascend grant figure differs between sources.
- The Fumany et al. 6 % premium is an expert-survey assumption.

## 8. Open questions

1. Does the engine have a quota shortfall cost that can serve as Q (the buyer's willingness to pay)? If not, the 3-8 % band is the fallback.
2. Sigma as a function of coverage (rule in §5.3) or a constant 0.65 in the first version? The constant is simpler; the coverage rule reproduces the observed gap between tight and slack years.
3. The OEM-facing contracts (Redwood, Ascend pCAM) are CAM prices with Ni/Co pass-through; they do not inform a Li-only REFINED price and are not used for values.
4. A Platts or Fastmarkets subscription would give the daily recycled-vs-primary spread for 2025-26; not accessible here.

## 9. EU cell makers' recycled supply, 2022-26

Added 2026-11-26: how cell makers producing in the EU secure recycled lithium ahead of Art. 8. Web search only (mostly search excerpts; the Umicore release and the JRC page were opened). **No arrangement discloses tenor, volume or price**; lead times are from announcement to plant start. No engine parameter is taken from this section.

| Maker | Counterparty | Type | Signed / announced | Start | Lead (yr) | Processed where | Source | Grade |
|---|---|---|---|---|---|---|---|---|
| ACC | Umicore | own (pilot-line) production scrap to a merchant recycler | 11 Feb 2022 | not stated | UNVERIFIED | not stated (Umicore Hoboken named, not for ACC) | umicore.com/en/newsroom/new-generation-li-ion-battery-recycling-technologies-and-announces-award-with-acc (fetched) | A |
| Samsung SDI (Göd, HU) | SungEel HiTech (HU) | own production scrap and rejects to a recycler (SDI a shareholder) | operating 2021 | 2021 | - | pre-treatment in Hungary, refining at Gunsan, Korea | thelec.net/news/articleView.html?idxno=3065 (excerpt) | B |
| Northvolt | Revolt Ett (in house), Hydrovolt (JV with Hydro) | captive, own scrap and end of life | plan 2021 | Hydrovolt May 2022; Revolt Ett not confirmed (Northvolt bankrupt 2025) | UNVERIFIED | Sweden, Norway | northvolt.com/articles/revolt/ (excerpt) | A (excerpt) |
| CATL (Debrecen, HU) | Brunp (CATL subsidiary) | captive, planned | Brunp Recycling Hungary Kft registered Sep 2024 | not built | - | Hungary, planned | electrive.com/2024/11/20/catl-considers-recycling-factory-in-europe (excerpt) | B |
| Stellantis (ACC shareholder) | Orano | JV: end of life and gigafactory scrap | MoU 24 Oct 2023 | planned early 2026 | ~2.3 | Dunkirk, France | orano.group/en/news/news-group/2023/october/stellantis-and-orano-enter-electric-vehicle-battery-recycling-agreement (excerpt) | A (excerpt) |
| Mercedes-Benz | own plant (Primobius technology) | captive, end of life | 2023 | Oct 2024 | ~1-1.5 | Kuppenheim, Germany | electrek.co/2024/10/21/mercedes-benz-opens-new-battery-recycling-plant-that-recovers-96-of-battery-materials/ (excerpt) | B |
| BMW | SK tes; Northvolt/Umicore consortium | closed loop, end of life, materials back to BMW's suppliers | 2021-22 | UNVERIFIED | UNVERIFIED | Rotterdam pre-treatment (SK tes) | wardsauto.com (excerpt); press.bmwgroup.com T0285924EN (excerpt) | B |
| Panasonic (US analogue) | Redwood Materials | own Nevada production scrap, closed loop; cathode with recycled Li for Kansas | scrap 2019; cathode 15 Nov 2022 | scrap at once; cathode 2025 planned | ~2.5 (cathode) | US | redwoodmaterials.com/news/redwood-high-nickel-cathode-panasonic (excerpt) | A (excerpt) |

Not found: LGES Wrocław, PowerCo Salzgitter, Verkor (a 95 % recycling goal only), the Hydro-Northvolt terms. Art. 8(1) covers lithium "recovered from battery manufacturing waste or post-consumer waste" (JRC146717, opened, A); how own scrap counts is left to the delegated act.

**Reading.** (1) The record is the maker's **own production scrap** sent to a recycler it owns, part-owns or contracts (ACC-Umicore, SDI-SungEel, Northvolt, CATL-Brunp, Stellantis-Orano; Panasonic-Redwood in the US), not merchant offtakes of end-of-life lithium; no merchant recycled-lithium offtake to an EU cell maker was found. (2) Arrangements are set up **1-2.5 years ahead** of plant start, and scrap tolling starts at once. (3) Tenor, volume and price are undisclosed everywhere. (4) Refining often leaves the EU (SungEel: Korea). Engine reading: the model's closed loop is the toll, which an EU plant runs only at a running eu-recycle; none runs on seeds 1-2 to 2034, so the EU plants depend on the merchant REC pool alone (a known gap).

## 10. EU recycler cost and the EU -> Korea lane

Added 2026-11-26: to replace the unsourced EU recycler opex (45 000 $/t Li) and to test whether the record carries an EU closed loop through Korea. Web search only (mostly search excerpts). Rates: EUR 1 = $1.08; NOK 10 = $1 (2021). Li content assumed at 3.5 % of black mass and 1.5 % of packs (grade C).

| Item | Figure as stated | Conversion, $/t Li | Date | Source | Grade |
|---|---|---|---|---|---|
| EU vs China recycling capex and opex | "roughly 2.5-3 times higher than Chinese plants" (energy, reagents, labour); the P&L chart values did not extract | x CN 25 000 (an assumption) = 62 500-75 000 | 2025 | deloitte.com/fr/fr/services/consulting/perspectives/turning-end-of-life-ev-batteries-into-a-competitive-refining-industry.html (excerpt) | B |
| Hydromet processing cost, non-Korean plant | $1 500-1 800 per t black mass, all metals (already the bible's `recycleProcessCost`) | / 0.035 = 43 000-51 000 per t Li in the feed; / yield 0.82 = 52 400-62 700 per t Li of output | Jun 2023 | Fastmarkets (FM_TRENDS) | C |
| EU recycling economics | net loss about EUR 1.90 per kg of pack at market prices; profit EUR 0.13/kg only after a 34 % cost cut; hazmat transport about 16x normal freight | a loss, not an opex | 28 Aug 2026 | ess-news.com/2026/08/28/battery-recycling-remains-uneconomic-in-europe/; electrive.com 28 Aug 2026 | B |
| Scale threshold | cost-efficient hydromet needs about 20-60 kt/yr input; EU EV recycling not viable today (RWTH PEM); profitable only from 10 kt/yr feed (APC UK, Dec 2025) | none | 2025 | all-about-industries.com (paper not opened); apcuk.co.uk report (snippet) | B |
| CRU/Worley hydromet flowsheet, EU vs CN | Europe adds about $3.9/kWh; energy about 30 % of opex; EU capex higher than CN (chart values not extracted) | none | 24 Oct 2025 | crugroup.com thought leadership, "How can LFP recycling be profitable" | B |
| EU toll fee for cell-maker scrap | not found (a 2022 global gate-fee range $1 700-2 000 per t battery waste, Element Energy via Fastmarkets, not opened) | - | - | - | - |
| Capex: Cylib Dormagen | total project over EUR 180 M (first stage about EUR 52 M; EU grant 26.1 M, federal 63.4 M) for 20 000 t black mass/yr = 750 t contained Li/yr at full build-out (pipeline note) | 180 M x 1.08 / 750 = 259 000 per t Li/yr of input (432 000 if the 180 M covers only the first 30 000 t of batteries) | 2024-25 | heise.de/-9862813; autotechinsight.spglobal.com/news/5285833 | B/C |
| Capex: Hydrovolt Fredrikstad | NOK 120 M (43.5 M Enova grant) for 12 000 t packs/yr, mechanical pre-treatment only | $12 M / 180 t Li = 67 000 per t Li/yr (pre-treatment) | May 2022 | hydro.com news release (via search) | A (excerpt) |
| Capex: Li-Cycle Rochester (US reference) | about $960 M-1 bn for 35 000 t black mass/yr, over-run | / 1 225 t Li = 784 000 per t Li/yr, an upper bound | 2023-24 | mining.com | B |
| Black mass legal status | hazardous waste in the EU from 19 Jun 2025 (Delegated Decision of Mar 2025); export to non-OECD barred, to OECD (Korea) allowed with prior notification and consent | - | Mar-Jun 2025 | environment.ec.europa.eu news 2025-03-05; recyclinginternational.com | A / B |
| EU black mass flows | most European black mass goes to Asia, mainly South Korea; about 80 % exported (secondary); Korean payables above European (IFRI), Asian prices about 20 % higher (Arthur D. Little) | - | 2023-25 | fastmarkets.com/insights/european-battery-regulations-to-restrict-black-mass-exports; ifri.org black-mass note Dec 2024 | B |
| SungEel Hungary -> Gunsan | black mass "delivered to headquarters in Gunsan", origin not named; the Hungary plant takes 10 kt/yr of scrap (with §9: SDI Göd scrap pre-treated in Hungary, refined at Gunsan, B) | - | 2024-25 | hungarytoday.hu | C |

Not found: an absolute EU hydromet opex per t of black mass; any EU toll fee; the freight or notification cost of black mass Europe -> Korea; BASF Schwarzheide, Li-Cycle Magdeburg and Fortum capex per t; the Lander et al. (2021) per-kg supplement.

**Proposed bible values.** EU recycler opex **57 000 $/t Li of output**: the Fastmarkets range per t Li in the feed over the recycle yield (52 400-62 700), its mid; 2.3x the CN assumption, at the low edge of Deloitte's 2.5-3x (C). EU recycler capex **260 000 $ per t Li/yr of input** (Cylib, C; `capex.recycler.byNode`). The EU -> Korea toll lane (`routes.eu-cells>kr-recycle`): cost and capacity as the EU-market -> Korea black-mass lane (the cost an assumption; no freight found), grade B on the flow itself (SDI-SungEel, Fastmarkets, the EC's OECD rule). The return leg (`routes.kr-recycle>eu-cells`) as the Chinese recycled lane to the EU.

**Reading.** The record does not show an EU recycler that clears its cost on lithium at market prices (HHL, RWTH, Deloitte); it shows EU production scrap and black mass pre-treated in Europe and refined in Asia, mainly Korea, with the cell maker keeping the material (S&P, Deloitte: tolling is growing in Europe). The engine has no pre-treatment stage, so the EU closed loop in the record is the EU plants' toll at the Korean recyclers.

## 11. EU -> Korea black-mass freight and US recycler opex

Added 2026-11-26: two bible inputs that were assumptions. Web search only. Li content 3.5 % of black mass (the bible's, grade C).

**A. EU -> Korea freight** (`routes.eu-market>kr-recycle`, `routes.eu-cells>kr-recycle`; was 14 300 = the Europe -> China gate lane 13 800 + 500, and 13 800 was the v1 freight x 173, an assumption itself, `routes.SCRAP.cost`).

| Item | Figure | Source | Grade |
|---|---|---|---|
| Container rate, Rotterdam -> Shanghai (backhaul) | $633 per 40ft, 12 Nov 2026; the westbound Shanghai -> Rotterdam is $3 496-3 504 | Drewry WCI via ShipUniverse / Hellenic Shipping News, Nov 2026 | B |
| Rotterdam -> Busan | no published 40ft rate found; taken at $800 (above Shanghai: longer feeder leg) | assumption | D |
| IMO class 9 dangerous-goods premium | USD 200 per container (not lithium batteries) | Hapag-Lloyd, "Dangerous Good Premium charge December 2025" (hapag-lloyd.com/content/dam/website/downloads/pdf/Dangerous-Good-Premium-charge-December-2025.pdf) | A |
| Origin and destination handling, hazmat haulage, Basel/OECD notification, financial guarantee | no price found (Fastmarkets: documentation, payment procedures and freight are why some EU sellers do not export); taken at $1 500 per container | assumption | D |
| Payload | 20 t black mass per 40ft (drums or bags) | assumption | D |
| Cross-check | Fastmarkets inferred NCM/NCA black mass CIF South Korea $3 829.65/t vs EXW Europe $3 056.99/t, Sep 2024: spread $773/t = 22 100 per t Li, but it mixes freight with payable and specification differences (EXW 50 % vs CIF Korea 65-70 %), so it is an upper bound only | fastmarkets.com/insights/south-korean-black-mass-payables-drop-in-september-on-poor-metal-margins | B |

Derivation: ($800 + $200 + $1 500) = $2 500 per container / (20 t x 0.035 = 0.7 t Li) = **3 571, set 3 600 $/t Li** (= $126 per t black mass). Grade C: the ocean and DG parts are sourced, the handling, payload and Busan rate are not. Sensitivity: handling $1 000-3 000 and payload 15-20 t give 3 000-5 400; the Fastmarkets spread caps it at 22 100. The old 14 300 equalled $500 per t black mass, four times the all-in bottom-up. `routes.eu-market>cn-recycle` (13 800, a gate lane closed by the EU ban) and `routes.us-market>kr-recycle` (11 800) are not touched here and now sit well above the EU -> Korea lane; they are a follow-up.

**B. US recycler opex** (`firms.recycler.us-recycle.unitCost`; was 50 000, "no fetched value").

No US plant publishes opex per t Li: Ascend Elements, Redwood and Li-Cycle (10-K, F-1, Rochester) give capex and company-level opex only (Li-Cycle Rochester about $960 M for 35 000 t black mass/yr); Argonne EverBatt 2023 preliminary: lithium salt $4-6 per kg, system boundary pre-treatment to salt but excluding the Ni, Co, Mn upstream steps (techconnectworld.com/World2026/a.php?i=621, Chowdhury et al., B) = 21 300-32 000 per t Li, a lithium-chain-only figure (the same range as the CN 25 000). EverBatt labour: US $50/h vs China $7.50/h, hydromet profitable at about 8 000 t/yr in the US (leg.mt.gov, Argonne material, C). The EU basis (§10) is the one with a processing-cost range: Fastmarkets $1 500-1 800 per t black mass for a non-Korean plant (Jun 2023, C), mid 1 650 / 0.035 / yield 0.82 = 57 500 per t Li of output. A US plant has higher labour than the EU one and cheaper energy; no source separates them, so the same basis: **57 000 $/t Li of output**, grade C (was 50 000, an assumption). Not found: any US opex per t black mass.

## 12. Every SCRAP lane on the per-container basis

Added 2026-11-26. §11 priced EU -> Korea bottom-up; every other SCRAP lane still read `routes.SCRAP.cost` (v1 freight x 173, an assumption). All lanes now use one basis: **cost = USD per 40ft container / 0.7 t Li** (payload 20 t black mass x 3.5 % Li, the bible's; grade C). Web search only.

**Cross-border sea** = ocean rate + IMO class 9 premium $200 (Hapag-Lloyd, Dec 2025, A; hapag-lloyd.com/content/dam/website/downloads/pdf/Dangerous-Good-Premium-charge-December-2025.pdf) + $1 500 handling, hazmat haulage at both ends and Basel notification (assumption, §11). Ocean rates are Drewry WCI backhaul lanes of 12 Nov 2026 (via ShipUniverse, shipuniverse.com/?p=27702, B): Rotterdam -> Shanghai $633, New York -> Rotterdam $1 188, Los Angeles -> Shanghai $807 (cross-check: JOC, 15 Jan 2026, $732 per FEU, magazine.joc.com/february-2-2026/0928211001769107478/p51, B). The Drewry headhauls, Shanghai -> Rotterdam $3 504 and Shanghai -> Los Angeles $7 416, are 5-9x higher: the scrap travels against the main flow.

**India (row-market) ocean rates are not sourced.** No Nhava Sheva export rate to Shanghai, Busan or the US was found. Shanghai -> Nhava Sheva (the headhaul into India) is $1 667 (Drewry intra-Asia, 23 Jul 2026, B; later $3 100-3 300 after the Hormuz disruption, C); the outbound rate is taken at $1 000 (assumption, D). To the US: found quotes range $1 550 per FEU (Container News, undated) to $8 667 (Warp, 27 Oct 2026, a door-oriented quote), so $3 500 (assumption, D, below half the Shanghai -> Los Angeles headhaul).

**Domestic** = truck haulage of one container + $500 loading/unloading and hazmat paperwork (assumption, D; no Basel notification, no port) . Truck rates: US DAT dry van linehaul $2.20 per mile (mid-Oct 2026, B, dat.com/blog) + 25 % hazmat (15-30 % over dry van, freight-rate guides, C) = $2.75 per mile; EU Ti/Upply/IRU Q3 2026 lanes EUR 1.55-2.10 per km (trans.info/en/road-freight-rates-q3-2026-513960, B), taken at $2.5 per km with the hazmat loading; China and Korea no hazmat trucking rate found: $0.75 per km (China, a 40ft box at about $0.5 per km, +50 %) and $2.5 per km (Korea, as EU), assumptions (D). Typical distances (assumptions): EU 500 km, US 600 miles, CN 800 km, KR 300 km.

| Lane | Old | Ocean or truck | + class 9 | + handling | $ per container | New $/t Li |
|---|---|---|---|---|---|---|
| eu-market>kr-recycle, eu-cells>kr-recycle | 3 600 | 800 (Busan, above the Shanghai $633) | 200 | 1 500 | 2 500 | 3 600 (unchanged) |
| eu-market>cn-recycle | 13 800 | 633 (Rotterdam -> Shanghai) | 200 | 1 500 | 2 333 | 3 300 |
| us-market>eu-recycle | 10 400 | 1 188 (New York -> Rotterdam) | 200 | 1 500 | 2 888 | 4 100 |
| us-market>kr-recycle | 11 800 | 807 (Los Angeles -> Shanghai, Busan taken equal) | 200 | 1 500 | 2 507 | 3 600 |
| row-market>cn-recycle, row-market>kr-recycle | 8 650 | 1 000 (assumed) | 200 | 1 500 | 2 700 | 3 900 |
| row-market>us-recycle | 12 100 | 3 500 (assumed) | 200 | 1 500 | 5 200 | 7 400 |
| cn-market>cn-recycle, cn-cells>cn-recycle | 2 600 | 600 (800 km x $0.75) | | 500 | 1 100 | 1 600 |
| eu-market>eu-recycle, eu-cells>eu-recycle | 2 600 | 1 250 (500 km x $2.5) | | 500 | 1 750 | 2 500 |
| us-market>us-recycle, us-cells>us-recycle | 2 600 | 1 650 (600 mi x $2.75) | | 500 | 2 150 | 3 100 |
| kr-cells>kr-recycle | 2 600 | 750 (300 km x $2.5) | | 500 | 1 250 | 1 800 |

Rounded to the nearest 100. The cross-border lanes fall to 3 300-7 400 from 8 650-13 800 (v1 x 173 had them 3-4x too high against the container basis); the domestic lanes now differ by country (1 600-3 100 against a flat 2 600).

**Weak points.** (1) The payload: 3.5 % Li is black mass. The domestic cells lanes carry production scrap (electrode offcuts, rejected cells) before pre-treatment, at about 1.3-1.6 % Li (the bible's raw battery scrap, `firms.recycler` template note); on that content the domestic lanes would be 2.3x higher (3 700-7 200) and are still below the old cross-border values. It is not used: the recycler's price basis (the SCRAP payable) is black mass, and the EU -> Korea toll carries pre-treated Hungarian black mass. (2) The $1 500 handling stays an assumption. (3) The India rates and the Chinese and Korean trucking rates are assumptions; the sea lanes' ocean parts are spot (one week), not contract.
