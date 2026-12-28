# Cell plants' payback period

Purpose: source the payback tolerance of a cell plant's sponsor (`finance.paybackOf.cellmaker`),
which until now sat on the generic, unsourced `finance.paybackWindow` (520 weeks x investDrive,
counted from first output). A diagnosis found that tolerance fails 83 % of Chinese cell
decisions while the 8 % NPV passes.
Grades: A = primary filing read; B = a filing quoted by press or a stock exchange's news page,
or a primary filing whose basis (construction included or not) is not stated; C = derived here.

## 1. What the filings state

Chinese listed makers must publish a feasibility summary for every project they fund with a
placement or convertible bond. It states an after-tax IRR and a static payback period
(总投资回收期 or 静态投资回收期), normally "after tax, construction included" (税后, 含建设期),
i.e. from the start of construction, over a ramp to about 95 % utilisation.

| # | Maker, filing, date | Project | Capacity | Construction | IRR after tax | Payback after tax | Basis | Grade |
|---|---|---|---|---|---|---|---|---|
| 1 | CATL, placement prospectus (注册稿), Jan 2022 | Fuding Times, Fujian | 60 GWh | 48 months | 16.91 % | **7.01 y** | construction included (stated for the four projects together: "总投资回收期（税后，含建设期）为 6.16-7.01 年") | A |
| 2 | same | Guangdong Ruiqing Times, phase 1 | 30 GWh | 40 months | 16.14 % | **6.16 y** | same | A |
| 3 | same | Jiangsu Times, phase IV | 30 GWh | 24 months | 16.04 % | **6.65 y** | same | A |
| 4 | same | Ningde Jiaocheng Times (Cheliwan) | 15 GWh + packs | 42 months | 16.93 % | **6.82 y** | same | A |
| 5 | EVE Energy, placement prospectus (注册稿), Aug 2022 | passenger-car cells, Jingmen (46-series) | 20 GWh | 36 months | 18.03 % | **6.63 y** | "总投资回收期" (total payback); construction not stated | B |
| 6 | same | HBF passenger-car cells | 16 GWh | 36 months | 15.39 % | **6.92 y** | same | B |
| 7 | EVE Energy, convertible-bond inquiry reply (Rongcheng 容诚专字[2024]200Z0402), Sep 2024 | cylindrical LFP storage and EV cells | 23 GWh | 3 y, output from year 3 (30 / 62.5 / 90 / 95 %) | 12.14 % | **8.02 y** (pre-tax 7.78) | 含建设期 | A |
| 8 | same | large cylindrical (46-series) EV cells | 21 GWh | 3 y, output from year 3 | 20.19 % | **6.51 y** (pre-tax 6.36) | 含建设期 | A |
| 9 | Gotion High-Tech, 2020 placement, quoted in its change-of-use notice, 29 Apr 2022 | Hefei high-energy cells (original project) | 16 GWh | 3.5 y | 19.57 % | **8.15 y** | static, 含建设期 | B (China Securities Journal page) |
| 10 | same notice | VW standard cell, the project that replaced it | 20 GWh | n/a | 12.0 % | **8.2 y** | static, 含建设期 | B |

Range: **6.16–8.2 years** after tax, construction included; ten projects, three makers,
2020–24. The 2022 CATL filing also states the four projects' gross margin at full output,
17–22 %, and an IRR of 16–17 %. EVE's pre-tax paybacks are 0.15–0.25 y shorter than its after-tax
ones.

Sources (read on 2026-11-25):
- CATL, 向特定对象发行股票并在创业板上市募集说明书（注册稿）, January 2022, §"本次募集资金使用的可行性分析":
  https://pdf.dfcfw.com/pdf/H2_AN202201171540918273_1.pdf ; the same range in its reply to the SZSE review letter:
  https://pdf.dfcfw.com/pdf/H2_AN202201171540918276_1.pdf
- EVE Energy, 2022年度向特定对象发行A股股票募集说明书（注册稿）, August 2022:
  https://pdf.dfcfw.com/pdf/H2_AN202208111577132404_1.pdf
- EVE Energy, 申请创业板向不特定对象发行可转换公司债券的审核问询函的回复报告 (Rongcheng), September 2024:
  https://static.cninfo.com.cn/finalpage/2024-09-09/1221177412.PDF (the July 2024 version,
  https://static.cninfo.com.cn/finalpage/2024-07-04/1220534984.PDF, states 7.88 pre-tax and the same 8.02 after tax for project 7)
- Gotion High-Tech, 关于变更部分募集资金用途的公告, China Securities Journal, 29 April 2022, page B67:
  https://epaper.cs.com.cn/zgzqb/images/2022-04/29/B670/zqB67029.pdf

Not found: a project payback from a Korean maker. LGES's plant announcements (Ochang 4680,
Arizona) state capex and capacity only; one 2021 Korean press item says rival makers "estimate
about 2 to 3 years to convert battery facility investments into profits" (Asia Economy,
https://www.asiae.co.kr/en/article/2021011411233237437; D: unnamed, basis unknown, not used).
SK On, Samsung SDI and Panasonic were not searched in depth. CALB and Sunwoda project disclosures
were not reached in this round; no 2025–26 filing with a payback was found. The Chinese range
therefore stands for every region (C).

## 2. How the model reads it

The engine's payback test (`Sim.appraise`) compares the project's unlevered payback at the
expected utilisation, counted **from first output**, with the sponsor's tolerance. The filings
count from the start of construction. So a cell sponsor with investDrive d accepts

    (low + d x (high − low)) x 52 − leadWeeks   weeks from first output,   low 6.16 y, high 8.2 y

(`Sim.paybackTolerance`), leadWeeks being the engine's own permitting and construction
(`capex.cellmaker.terms`: CN 16 + 113 = 129 weeks, elsewhere 26 + 133 = 159). In years from first
output: CN 3.9 (d 0.1) / 4.7 (0.5) / 5.5 (0.9); elsewhere 3.3 / 4.1 / 4.9.

Why the range and not investDrive x the longest: every disclosed project went ahead, so the record
shows makers accepting 6.16 y and 8.2 y, CATL as well as the smaller EVE and Gotion. A tolerance of
d x 8.2 y would put a sponsor at d 0.5 at 4.1 y from the decision, below every project in the table.
The range keeps investDrive as the spread between a cautious and an aggressive maker, inside what
was approved. Grade C (the mapping); the endpoints are A/B.

Against the diagnosis (CN): the engine's CN addition pays back in
2.05–2.28 y from first output at utilisation 1 and 3.5–3.8 y at 0.6, i.e. 4.5–4.8 and 6.0–6.3 y
from the decision; the filings' 6.16–8.2 y are at a ramp to 95 %. So at utilisation 0.6 the
engine's project is about as good as the projects makers disclosed. Under `paybackWindow`
(d x 520 weeks from first output) a sponsor at d 0.2 accepted only 2 y from first output.

Only the investment and entry tolerance moves. The capital horizon (`capitalHorizon`: the
net-worth test and a plant's value to a buyer) stays d x `paybackWindow`: it is a valuation
horizon, not a hurdle, and the filings say nothing about it.

## 3. The utilisation the payback is read at

The filings compute each payback on the plant's own plan: output from the end of construction
over a ramp to about 95 % (EVE 2024, projects 7 and 8: 30 / 62.5 / 90 / 95 % from year 3; CATL 2022: the
four projects' gross margin "at full output", 17–22 %). Their boards approved them while China's
cell industry ran at 41–52 % (lithium-cell-maker-margins.md §2: 45 % CRU / 52 % EV100 in 2022,
about 41 % in 2023, about 50 % in 2024); the leaders ran at 76–97 % (CATL) and kept building
(CATL, CALB, Gotion and EVE planned over 500 GWh of new capacity in 2025 with capex above
RMB 170 bn, while CATL and EVE ran near 90 % and tier-2 and tier-3 storage makers at 30–60 %:
China Industrial Association of Power Sources via Jiemian, 2025, B,
https://en.jiemian.com/article/13672538.html, read 2026-11-25). Industry-wide
utilisation stayed about 50 % into 2025 (BNEF via SunSirs; Caixin 18 Mar 2026, "50 % in 2024",
lithium-cell-maker-margins.md S17), so the 0.4–0.6 band stands (no 2025–26 figure above it
was found; GGII's and CBEA's own utilisation estimates were not reached).

So the tolerance (6.16–8.2 y) is a tolerance on the plan's payback, and the engine reads it there:
`finance.paybackOf.cellmaker.util` 0.95, the payback test on the project's cash flow at 0.95 (its
margin there by `investment.cellMargin`, the credit at 0.95), and the return test, the NPV at the
8 % hurdle, at the sponsor's expected utilisation. Previously both tests read the expected
utilisation, so a Chinese addition broke even at about 0.68–0.72 expected utilisation (a model run,
seed 1, 2027–29), above every year of the record's 41–53 % at which the disclosed
projects went ahead. Grade C (the mapping; the basis is stated in the filings, A/B).
Simplification: the plan is read at 0.95 from first output, not along the disclosed ramp.
