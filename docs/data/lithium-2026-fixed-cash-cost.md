# Fixed cash cost of a running plant

Research date: 2026-11-17. Question: what share of a running plant's cash operating cost is fixed — paid every week
it runs whatever it makes (labour, G&A, site services, fixed maintenance, leases, camp) — against variable (reagents,
energy, consumables, contractor mining per tonne moved, freight, royalties)? The input material (ore for a converter,
refined lithium for a cell plant, scrap for a recycler) and depreciation are excluded: the share wanted is
phi = fixed / (fixed + variable) of cash opex excluding the input. It sets the bible's `idling.fixedShare`: a running
plant pays F = phi x opex x its output at its t0 run rate every week, and (1 − phi) x opex per t made; mothballing saves
F less care and maintenance. Grades: A primary document read in full; B secondary (search summary, trade press,
analyst) read; C derived by stated arithmetic or from generic (non-lithium) guidance; D assumption.

## Result

| Class | phi (bible) | Range | Grade | Basis |
|---|---:|---|---|---|
| Hard-rock mine (spodumene) | **0.30** | 0.20–0.45 | C | generic on-site split (SRK) with hard-rock fixed fractions, less variable freight and royalties |
| Converter, Chinese | **0.20** | 0.10–0.35 | C/D | labour 350 RMB/t plus maintenance and overhead (D) against ≈ 14 000 RMB/t cash conversion |
| Converter, other (Western) | **0.57** | 0.45–0.60 | A | Whabouchi/Shawinigan LiOH plant design table, fixed 47.3 of 83.6 M CAD/y |
| Cell plant | **0.14** | 0.10–0.20 | C/D | CATL per-Wh labour and overhead (B) with an assumed energy/maintenance split, over the whole non-lithium unit cost (0.55 before) |
| Recycler (hydromet) | **0.50** | 0.35–0.65 | C | Li-Cycle spoke network fixed vs variable (A), adjusted in direction only; Whabouchi 0.57 |

No lithium mine filing found labels fixed vs variable opex; every mine figure is derived. Converters take their value by
plant type: Chinese plants 0.20; the others 0.57 from Whabouchi, a Western design — Antofagasta and Argentina, which run
at t0, and Kwinana and the EU plants, which start idle (bible `idling.fixedShare.refiner`).
The Antofagasta, Puna and Qinghai converters are integrated brine producers (one firm pumps its salar's brine
and converts it): the plant's φ and ε cover the whole chain opex, brine stage included — Antofagasta (SQM / Nova Andino,
Albemarle) and the Puna (Ganfeng, Rio Tinto, Eramet, POSCO) take the other value, Qinghai (Qinghai Salt Lake Industry)
the Chinese. The one brine figure in this note, the Standard Lithium SWA DFS at 37 % fixed (§1, B), is not split by stage.

## 1. Hard-rock mine (grade C)

- SRK, "Operating Cost for Miners", CIM BC 2022 (G. Poxleitner; generic, not lithium): on-site opex mining 60 % /
  milling 25 % / G&A 15 %; personnel 40 % of opex; fixed = property taxes, camp, G&A and labour, leasing; milling about
  50/50 fixed/variable. https://cdn-web-content.srk.com/upload/user/image/Operating%20Cost%20for%20Miners_BC_CIM22_May_02_2022_GMP_vp_2022050520220510165012372.pdf (A, read)
- Fixed fractions: G&A 100 %, milling 50 % (SRK), contractor mining 15 % (D: mobilisation, supervision, minimum fleet;
  the rest per tonne moved). Fixed on-site = 15 + 0.5 x 25 + 0.15 x 60 = 36.5 %.
- Freight, port and royalties are variable and outside the on-site split. PLS Sep-2024 quarter: CIF A$717/t against FOB
  (excluding freight and royalties) A$606/t, a gap of 15.5 % of CIF (A).
- phi = 0.365 x (1 − 0.155) = 0.31 → **0.30** (0.37 on an FOB basis).
- Cross-checks (B, snippets): Citi via the Quipus lithium primer, "spodumene cost curve at least 50 % variable"
  (phi ≤ 0.5, https://www.quipuscapital.com/p/lithium-primer); IRENA 2022, labour ≈ 30 % of hard-rock cost; Standard
  Lithium SWA brine DFS, fixed 37 %.
- PLS put Ngungaju into care and maintenance from 1 Dec 2024, "improving cash flow by ~A$200 M" in FY25 "through
  reduced operating and corporate costs and reduced capital expenditure" (PLS ASX release, 30 Oct 2024,
  https://announcements.asx.com.au/asxpdf/20241030/pdf/069rkcw2rn66my.pdf, A). Guidance midpoints: 820 kt at A$675/t
  FOB = A$553 M → 720 kt at A$630/t = A$454 M: opex −A$100 M for −12 % volume, capex −A$63 M, the rest corporate
  (derived). A plant-level saving, not a phi measurement.
- Care and maintenance is small against F: Core Lithium's Finniss site costs A$0.5 M in the Mar-2026 quarter (B) — the
  bible's `idling.care` 0.03 a year of annual cash cost.

## 2. Converter (grade C/D)

- Chinese conversion fee ≈ 20 000 RMB/t LCE, cash plus depreciation, tax-inclusive (Eastmoney, 15 Apr 2026,
  https://caifuhao.eastmoney.com/news/20260415142855473860210, B).
- Depreciation ≈ 6 000 RMB/t, labour ≈ 350 RMB/t; inputs per t Li2CO3 1.7 t soda ash, 2.4 t sulphuric acid, 7.2 t coal,
  3 000 kWh (Jinrui Futures primer, Sina Finance, 24 Feb 2023,
  https://finance.sina.com.cn/money/future/2023-02-24/doc-imyhuzct9072245.shtml, B).
- Cash conversion 20 000 − 6 000 = 14 000 RMB/t. Fixed = labour 350 + maintenance 1 800 (D: 3 % of ≈ 60 000 RMB of capex
  per t/yr) + site overhead and insurance 500 (D) = 2 650. phi = 0.19 → **0.20**; 0.10 at half the maintenance, 0.35
  with overhead and labour doubled.
- Western anchor: Nemaska Whabouchi/Shawinigan LiOH plant, NI 43-101 (DRA/Met-Chem, effective 31 May 2019), Table 21.26:
  variable CAD 36.3 M/y (reagents, consumables, residue disposal, electrolysis power, fuel), fixed CAD 47.3 M/y,
  concentrate excluded: phi = 0.57 (https://minedocs.com/22/Whabouchi-TR-05312019.pdf, A). Reagents and coal are
  cheap relative to labour and maintenance in the West, the reverse of a Chinese plant.

## 3. Cell plant (grade C/D)

- CATL 2023, per Wh: manufacturing overhead 0.08, direct labour 0.03 RMB/Wh (broker report, search summary, B), about
  USD 15/kWh of conversion, consistent with BCG's China USD 13/kWh (`lithium-2026-conversion-cells.md`, A).
- Depreciation about half of overhead (D) leaves 0.04, of which energy ≈ 0.025 (variable) and maintenance and other
  ≈ 0.015 (fixed) (D). phi = (0.03 + 0.015) / 0.07 = 0.64, taken down to 0.55 because shop-floor labour flexes
  with shifts (D).
- **Basis corrected (2026-11-23): phi = 0.14 (0.10–0.20).** The 0.55 above is a share of conversion cash cost
  (0.07 RMB/Wh ≈ 9.8 $/kWh), but the engine applies phi to the cell plant's unitCost, all non-lithium cost with
  materials (cn-cells 460 000 $/t Li = 46 $/kWh ≈ 0.33 RMB/Wh), so F came out at about 25 $/kWh, 4x the fixed cash
  cost derived here. On the engine's basis: fixed 0.045 RMB/Wh ≈ 6.3 $/kWh, 0.045 / 0.33 = **0.14**; low, half the
  labour flexing with shifts, (0.015 + 0.015) / 0.33 = 0.09; high, all overhead ex depreciation fixed,
  (0.03 + 0.04) / 0.33 = 0.21. KR, EU and US plants take the class value on their own unitCost (open whether their
  fixed cost is the same 6.3 $/kWh or scales with their cost).
- Conflict: 70 FTE per GWh-yr (Thunder Said Energy, in `lithium-2026-conversion-cells.md`) at ≈ USD 15 k loaded cost
  is ≈ USD 1/kWh, a third of CATL's per-Wh labour. Labour's share is uncertain by about 3x; the range is wide.

## 4. Recycler (grade C)

- Li-Cycle spoke network, nine months to 30 Sep 2023: variable costs US$24.9 M (raw materials, parts, consumables,
  repairs), fixed and other spoke costs US$22.2 M (labour, depreciation, leases, utilities): phi = 0.47; Q3 2023 alone
  0.59 (SEC 8-K recast MD&A,
  https://www.sec.gov/Archives/edgar/data/1828811/000162828024019073/q32023recastmda.htm, A). Variable includes
  purchased feed (excluding it raises phi), fixed includes depreciation (excluding it lowers phi); hydromet reagents are
  material. Net direction unknown: **0.50**, with Whabouchi's hydromet plant at 0.57 as a second anchor.

## 5. Searched, not found

- A lithium mine filing labelling fixed vs variable (Greenbushes, Mt Holland, Kathleen Valley, Bald Hill, Sigma, NAL,
  Bikita, Goulamina); Mt Cattlin's NI 43-101 (2021) gives per-unit costs only.
- Chinese annual-report cost-of-sales composition (直接材料/直接人工/制造费用/能源动力) for Tianqi, Ganfeng, Yahua,
  Shengxin, Gotion, EVE, GEM, Brunp; CATL stopped disclosing labour and overhead after 2017.
- Kwinana/Kemerton or Chinese converters' costs at low utilisation; Argonne EverBatt/BatPaC tables; Wood Mackenzie,
  BNEF and Benchmark cost models (paywalled).

## 6. The supply elasticity on the variable-cost basis

The run-rate curve u = u0 (m / m0)^ε reads a plant's margin over its variable cost
v = (1 − φ) x opex. ε was derived (bible note `marketCore.supplyElasticity`, grade C, source R75 Tables C and D) from China's
basic-salt utilisation 0.66 (2022) → 0.55 (2024) against the merchant margin over **full** opex ≈ 16 400 $/t Li, which fell
from ≈ 130 000 to ≈ 5 000. The same two-point fit, with each margin re-expressed over v (margins in units of opex:
0.305 and 7.927, each plus φ):

| Plant | φ | ε = ln(0.55 / 0.66) / ln((0.305 + φ) / (7.927 + φ)) | Grade |
|---|---:|---:|---|
| Chinese converter (the source's own plants) | 0.20 | **0.066** | C |
| Mine | 0.30 | 0.070 | C/D (the converter transform carried with the class's φ) |
| Other converter | 0.57 | 0.080 | C/D |
| Cell plant | 0.14 (0.55 previously) | 0.063 (0.079) | C/D |
| Recycler | 0.50 | 0.078 | C/D |

On the full-opex basis the same fit gave ln(0.55 / 0.66) / ln(5 000 / 130 000) = 0.056, the bible's 0.06 before phase 3.
