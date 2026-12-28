# Lithium traders: dealing spread, stock held, share of spot, carry

Research date: 2026-11-22. Scope: what a China lithium-chemical trader earns per tonne, how much
it stocks, how much of the spot volume it handles, and what makes it stock up. Docs only; no
engine or bible change. Companion to `lithium-2026-inventory-cover.md` (§2c, stock by holder) and
`lithium-2026-credit-working-capital.md` (§3, trader finance).

**Result in one paragraph.** The engine has traders buy nothing because no dealing spread is sourced.
This search did not find one either: **no agency, exchange or filing publishes a trader's mark-up,
bid-ask or margin on carbonate, hydroxide or spodumene** (Fastmarkets, Benchmark, SMM and Mysteel
price pages are paywalled or give only a quote range). What is sourced: (1) the **stock** traders hold
in Nov 2026, 32.5-37.0 kt of carbonate, about **30-34 % of the visible stock**, **1.2-1.4 weeks** of
the flow (a 2.6-week peak of about 70 kt in June); (2) the **basis** a trader trades against, which
ranged from -1.5 % to +1.9 % of price (spot minus futures) on the 2026 days recorded, plus one peak of
futures 14 % over spot (LC2601); (3) the **costs** that carry has to beat: exchange fee 0.016-0.032 %
per side, margin 13-14 %, financing 3-6 % a year (grade C). Trader share of spot volume: not found;
only the statement that more than 95 % of carbonate trade is priced off the GFEX main contract.
2022-2025 trader stock: not found; SMM's trader series starts in 2026 (backdated to 30 Apr 2026).

## 0. Conventions

Grades: **A** official (exchange notice, company filing, agency's own announcement read directly);
**B** reputable secondary (trade press, agency article, broker report, or a search-engine extract
of a page that could not be opened, marked *excerpt*); **C** estimate (arithmetic shown, or a proxy);
**D** not found. Units: tonnes of lithium carbonate (LCE); yuan (CNY) per tonne; price on a row is the
price of that day. Weeks of cover = stock / weekly flow; the flow denominators are the inventory-cover
note's: 2025 **23.4 kt/wk**, Sep 2026 carbonate output **26.5 kt/wk** (lower bound), 40 kt/wk
(Mysteel's 15-day projection, counts hydroxide and imports). `[n]` are §6.

## 1. Dealing margin and spread

| Item | Value | Date | Source | Grade |
|---|---|---|---|---|
| Trader mark-up / margin per tonne, carbonate or hydroxide | **not found** (no published series; only analyst comment) | | | D |
| Bid-ask of a trader on spot carbonate | **not found**; the nearest datum is the SMM daily quote range for battery-grade: 134 000-142 000 (avg 138 000) on 11 Feb 2026; 138 000-147 000 (avg 142 500) on 12 Feb. The range is 8-9 kt yuan = **5.8-6.3 % of the average**, but it is a range of quotes across sellers and grades, not a dealer's bid-ask | Feb 2026 | SMM daily reviews [1] | B (range), D (bid-ask) |
| Industrial-grade discount to battery-grade, GFEX deliverable | 25 000 yuan/t (alternative delivery product vs standard) | Dec 2023 | SMM [2] | B |
| How the trade is priced | "more than 95 %" of carbonate trade priced on the futures main contract plus a premium or discount (Zhonghui Futures, Yichun survey); the spot average is secondary | 2026 | news.10jqka.com.cn digest [3] | B (*excerpt*) |
| Spot-minus-futures basis, SMM electric-grade average vs the main contract | +3 400 (spot over futures; 181 000 vs 177 600, **+1.9 %**) | 21 May 2026 | Ruida via Tencent [4] | B |
| | -470 (**-0.3 %**) | 29 Jun 2026 | futures daily [5] | B (*excerpt*) |
| | -2 300 (**about -1.5 %** on LC2609 near 151 000) | 1 Jul 2026 | futures daily [5] | B (*excerpt*) |
| | +1 770 (**+1.9 %** on 92 350) | 13 Nov 2026 | Sina Finance [6] | B |
| Maximum futures premium over spot, LC2601 | about 20 000 (**about 14 %**; LC2601 near 145 000) | Dec 2025 - Jan 2026 | SMM [7] | B |
| Calendar spread | near month weak, spread widened to 240; spot at a discount to the screen | 1 Nov 2025 | CCB Futures digest [5] | B (*excerpt*) |
| GFEX transaction fee | **0.032 %** of value (LC2601) and **0.016 %** (LC2602-2605), per side, also for intraday closing; daily open-position limit 500 lots (LC2601), 2 000 lots (others) | from 24 Nov 2025 | Mysteel [8] | A (exchange notice via Mysteel) |
| GFEX margin | 14 % speculative, 13 % hedging; price limit 12 % (Sep 2024; current rate not found) | Sep 2024 | search digest of SMM [9] | B (*excerpt*) |
| GFEX tick size, storage and delivery fee per tonne per day | **not found** (an aggregator lists 3 CNY a contract and 1 CNY/t, unsourced; not used) | | | D |

Reading. The sourced "spread" a trader trades is the **basis**, not a dealing margin: between about
-2 % and +2 % of price on the days recorded, and a 14 % futures premium at its extreme. A trader that
holds stock earns the basis move plus carry. There is no published evidence for a fixed percentage
dealing mark-up, so any such number in the engine is an assumption (§5).

## 2. How much traders hold

| Series | Value | Date | Holders in the sample | Source | Grade |
|---|---|---|---|---|---|
| SMM new sample, traders | **37 020 t** (+260 w/w); total 122 644 t; so **30.2 %** of the total | 12 Nov 2026 | upstream 36 011, cathode makers 33 310, traders 37 020, cell makers 16 303 | Sina Finance [6] | B |
| Mysteel, traders | **32 460 t** (-2 290 w/w); total 94 290 t; so **34.4 %** | 13 Nov 2026 | salt plants 20 550, traders 32 460, material makers and end-users 41 280 | Sina Finance [6] | B |
| Mysteel, traders | 47 kt (end-Sep 2026) | 30 Sep 2026 | | inventory-cover note §2c [10] | B |
| Mysteel, traders + refiners marketable stock | 28.2 kt (-16.6 kt in a week, a record fall) | 6 Feb 2026 | 43 samples | inventory-cover note [10] | B |
| Trade link (broker view) | about 70 kt "being digested", traders short of capital, old and new stock mixed, warrants near a record | mid-Jun 2026 | Huajin Futures (search digest, PDF not readable) | [11] | B (*excerpt*) |
| SMM old large sample, "others" (traders + cell makers) | 76.2 kt on 21 May 2026 (55.5 % of 137.3 kt); 15.2 kt on 12 Nov 2026 on the older small sample | | | [12][6] | B |
| Inventory days, SMM "other channels" | **2.9 days** (upstream 2.1, downstream 6.8, total 11.8) | 12 Nov 2026 | | Sina Finance [6] | B |
| Ore held by domestic traders | 228 kt, of which 175 kt saleable | 13 Nov 2026 | | Sina Finance [6] | B |
| GFEX warrants | 20 285 lots, -3 011 on the week | 13 Nov 2026 | | Sina Finance [6] | B |
| Weeks of flow, derived | 37.0 kt / 26.5 = **1.4**; / 40 = **0.9**; / 23.4 = 1.6. Mysteel 32.5 / 26.5 = **1.2**. June peak 70 / 26.5 = **2.6** | | | | C |

The two agencies disagree by 4.6 kt (14 %) on the same week, and SMM changed its method on
4 Sep 2026: title-based counting, trader inventory added as its own category, history backdated only
to **30 Apr 2026**, "not directly comparable with previous classifications" [13]. **Movement 2022-2025:
not found.** No agency series for traders exists before 2026; the only pre-2026 anchor is the narrow
SMM sample's "others" at 42.4 kt in Sep 2025 (inventory-cover note, B), which mixes in cell makers.
Movement within 2026: 28.2 kt (Feb, Mysteel narrow) -> about 70 kt (Jun, Huajin) -> 47 kt (end-Sep) ->
32.5-37.0 kt (Nov); the samples differ, so only the direction is safe. SMM's comment on 19 Nov 2026:
traders built stock slightly, "mainly due to weak transaction conditions" (they bought and could not
sell), not by choice [14]. Commentators say the traders' "buffer", which absorbed the downturn, is now
almost drained [15].

## 3. Traders' share of spot volume

| Item | Value | Source | Grade |
|---|---|---|---|
| Traders' share of spot tonnes traded in China's carbonate market | **not found** | | D |
| Share of visible carbonate stock held by traders | 30-34 % (Nov 2026) | §2 | B / C |
| Share of trade priced off the futures main contract | more than 95 % (Yichun survey, 2026) | [3] | B (*excerpt*) |
| Upstream chemical plants' spot willingness | "consistently weak"; they ship mainly on long-term contracts, so spot is largely supplied by traders and by registered warrants | SMM comments, Jul-Sep 2026 [14] | B |
| Spot market structure | "tilts toward spot orders" as futures and spot converge (SMM, Jan 2026) | [7] | B |

The honest bound: traders hold about a third of the stock, but the spot flow they pass on per week is
not published. A plausible reading, flagged C, is that with upstream and downstream both on long-term
contracts, spot is a minority of consumption and traders are its main supplier.

## 4. What makes traders stock up

| Driver | Evidence | Grade |
|---|---|---|
| Futures over spot (contango) | The basis "opened an arbitrage window" in Aug 2026 that drew traders to convert spot into warrants (CITIC Futures); spot stock fell 17 straight weeks (-45 %) to 78.8 kt while warrants rose to 44 000 lots on 28 Aug [16]. LC2601's futures premium of up to 14 % (Dec 2025) is the extreme case [7] | B |
| Warrants cut capital tied up | A registered warrant can offset futures margin, so margin cash is released and turns faster [16]; the costs are inspection and warehouse fees (no amounts given) | B |
| Hedge against a price fall | Registered warrants of upstream plants exceeded 50 kt in May 2026; "invisible" old stock turned visible and began to trade [12] | B |
| Capital limit | Traders "short of capital" (Huajin, Jun 2026); trader capital pressure (SMM, Jul 2026) [11][14]; no advance rate on lithium stock is published (credit note: proxy 50-80 %, grade C) | B / C |
| Delivery rules | GFEX standard tightened from LC2612; old-standard stock cannot be registered after Oct 2026, so weaker stock was registered early [16] | B |
| Backwardation | when falling GFEX stock pushed the curve into backwardation (Argus, 2024) spot rose and the carry trade ended [17] | B (*excerpt*) |
| Storage fee, financing rate | **storage fee per tonne per day: not found.** Financing 3-6 % a year is a grade C proxy (bank loan rates for a Chinese trader; the credit note found no lithium-specific rate) | D / C |

Carry arithmetic (grade C), on the 13 Nov 2026 price of 92 350 yuan/t:

| Cost per tonne | Value |
|---|---|
| Interest at 3-6 % a year | 231-462 yuan/t per month (0.25-0.5 % of price) |
| GFEX fee both ways (0.016-0.032 % per side) | 30-60 yuan/t per round trip |
| Margin tied up (13-14 %), at the same rate | about 30-65 yuan/t per month on top, when not offset by warrants |
| Storage and inspection | unknown |
| Break-even futures premium for a 3-month hold | about 0.8-1.6 % of price, **about 750-1 500 yuan/t**, plus storage |

Against it, the recorded basis of +1.9 % (spot over futures) in Nov 2026 gave a trader no carry
(backwardation), while a 14 % futures premium in Dec 2025 paid several times its cost. The trade is
therefore a call on the curve's shape, not a steady margin.

## 5. What the engine needs

1. **A sourced dealing spread: none exists; use the basis, label the rest an assumption.** Grade-C
   choice: a trader's buy-sell spread of **0.5-1.5 % of price** (floor: 2 x exchange fee 0.03-0.06 %
   plus interest for a week or two of turnover, 0.06-0.12 %; ceiling: the 2026 basis swing of about
   2 %). Mark it `assumption`, not a fact, and say in the bible that no published trader margin exists
   (D). The SMM quote range of 6 % is a dispersion of sellers, not a spread to copy.
2. **A stock target in weeks.** Observed: **1.2-1.4 weeks** of carbonate flow in Nov 2026 (grade C from
   B tonnes), range **0.9-1.6** over denominators, **2.6** at the June 2026 peak. SMM's "other channels"
   hold 2.9 days. Use a target of about **1.5 weeks** of the node's weekly sales, rising with the
   curve's carry (below) up to about 2.5-3 weeks, and falling to about 1 week under backwardation.
   Nothing before 2026 is sourced (D), so 2022-2025 cannot be checked.
3. **A buy rule driven by carry.** A trader buys beyond its target when the forward price (futures, or
   the model's own expected price) exceeds spot by more than its **holding cost**: interest on the
   stock value at 3-6 % a year x the hold time, + exchange fee 0.03-0.06 % round trip, + storage
   (assumption: not found). Size the buy by free capital (equity + borrowing at the proxy advance rate
   50-80 %, credit note) and cap it at the 2.5-3 weeks above. It sells when the premium is gone or the
   curve inverts, and when it cannot finance the stock (the SMM Jul 2026 and Huajin Jun 2026 pattern).
   This keeps firm behaviour economic (a decision on return vs hurdle rate) and gives the June-2026 pile-up and
   the Nov-2026 drained buffer as outcomes that the checks can test as the difference between forked worlds.
4. **Open gaps, for a paid source:** trader mark-up (Fastmarkets, Benchmark, SMM price
   pages); trader share of spot tonnes; GFEX storage and delivery fee and tick size (exchange rulebook,
   gfex.com.cn); any 2022-2025 trader stock series.

## 6. Sources

1. SMM daily reviews, battery-grade carbonate quote ranges, 11-12 Feb 2026, https://news.metal.com/ko/newscontent/103767091-SMM-Daily-Review-February-11-Spot-Lithium-Carbonate-Prices-Fluctuate-Upward and https://news.metal.com/ru/newscontent/103769085-SMM-Daily-Review-February-12-Spot-Lithium-Carbonate-Prices-Continued-to-Rise (search extracts, B).
2. SMM, "Must-know for China's lithium carbonate futures market", 14 Dec 2023, https://news.metal.com/newscontent/102527873-must-know-for-china%E2%80%99s-lithium-carbonate-futures-market (fetched, B).
3. Zhonghui Futures Yichun survey, as digested in https://news.10jqka.com.cn/20260710/c678095461.shtml and neighbouring pages (search extract; not re-read; B).
4. Ruida Futures via Tencent News, 21 May 2026, https://news.qq.com/rain/a/20260522A072U100 (fetched, B).
5. Futures daily reports: basis -470 (29 Jun) and -2 300 (1 Jul 2026), CCB Futures 1 Nov 2025 spread 240; found through https://finance.sina.cn/futuremarket/qsyw/2026-06-22/detail-iniehfps9052179.d.html and https://notice.10jqka.com.cn/api/original/3312e9e10ea3e97e.pdf (search extracts, B).
6. Sina Finance, 16 Nov 2026, https://finance.sina.cn/futuremarket/qsyw/2026-11-16/detail-iniyxpxc5956683.d.html (fetched: SMM and Mysteel inventory by segment, inventory days, warrants, spot 92 350, LC2701 90 580). The +1 770 basis is the search digest's figure; the fetch tool derived +1 770 from the same prices.
7. SMM, "Spot lithium carbonate market structure shifts toward spot orders...", Jan 2026, https://news.metal.com/newscontent/103713439 (search extract, B).
8. Mysteel, GFEX fee and position limits, notice of 20 Nov 2025, https://www.mysteel.net/news/5105056-flash-gfex-adjusts-trading-fees-and-position-limits-for-lithium-carbonate-futures-contracts (fetched).
9. SMM, GFEX trading-rule revisions, https://news.metal.com/newscontent/103725514 and https://news.metal.com/newscontent/102969195 (search extract: margin 14 %/13 %, limit 12 %, Sep 2024, B).
10. `docs/data/lithium-2026-inventory-cover.md` §2c (Mysteel 47 kt, 28.2 kt, SMM "others").
11. Huajin Futures weekly, 12 Jun 2026, https://www.huajinqh.com/UserFiles/upload/file/20260615/华金期货碳酸锂周报（20260612）.pdf (image PDF; only the search digest used; B).
12. SMM, large-sample inventory launch, 21 May 2026, https://news.metal.com/newscontent/103914986-SMM-Analysis-Large-Sample-Lithium-Carbonate-Inventory-Officially-Launched-How-to-Interpret-the-Data (fetched, B).
13. SMM announcement, 4 Sep 2026 revision of the weekly inventory system, https://www.metal.com/announcements/104096229-smm-announcementannouncement-on-the-revision-and-optimization-of-the-smm-weekly-lithium-carbonate-inventory-data-system (fetched; A for the method statements).
14. SMM weekly comments Jul-Nov 2026 (trader receipts, destocking, "slight build" 19 Nov), e.g. https://news.metal.com/newscontent/104108429 and https://news.metal.com/newscontent/104207608-smm-analysis-market-sentiment-marginally-recovers-lithium-carbonate-destocking-accelerates (search extracts, B).
15. Futures Daily via Eastmoney on the drained trader buffer, https://finance.eastmoney.com/a/202608313859570194.html and https://finance.eastmoney.com/a/202606253783155233.html (fetched; the trader-buffer sentence is from a search digest only, B).
16. Eastmoney 31 Aug 2026 (spot stock 78.8 kt, 17 weeks, warrants 44 000 lots, CITIC and Chuangyuan comments), https://finance.eastmoney.com/a/202608313859570194.html (fetched, B).
17. Argus, "Falling GFEX lithium stocks drive up spot prices", https://www.argusmedia.com/metals-platform/newsandanalysis/article/2708126-Falling-GFEX-lithium-stocks-drive-up-spot-prices (search extract, B).

Search limits: about 12 searches and 9 fetches; Fastmarkets, Benchmark and SMM price pages are paywalled;
the Huajin PDF is image-only. A source marked *excerpt* was not opened in full.
