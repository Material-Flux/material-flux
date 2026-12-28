# Malacca closure: the detour through Sunda and Lombok

Research date: 2026-11-24. Question: how much longer and dearer is the way round
a closed Malacca strait for the lanes the bible tags `malacca`? An earlier measurement found that a closure without a
detour cuts supply and demand and lowers REFINED.

Grades as in the other notes: **A** primary read directly; **B** secondary or search-engine
excerpt of a page; **C** derived (arithmetic shown). Nothing below is A: the primary studies
(Pratson 2022, *Communications in Transportation Research*; CSIS; Rimmer and Lee 2007, *J.
Intl. Logistics and Trade*) were located but their tables could not be opened.

## 1. What the sources say

| Claim | Source | Grade |
|---|---|---|
| Sunda or Lombok adds roughly 1 000-1 500 nm, about 3-5 days at sea, plus fuel and the loss of Singapore bunkering; avoiding all the Indonesian straits (round Australia) adds another 10-15 days | Asia Times, 2026-04 "Strait of Malacca could be next Hormuz-like flashpoint" (fetched); Jakarta Post, 2026-04-30 (search excerpt; the same text) | B (one figure, two outlets) |
| Sunda and Lombok-Makassar are the substitutes; nearly half the world fleet would reroute round the archipelago | EIA, World Oil Transit Chokepoints (fetched: names the substitutes, gives no distance); CSIS via Indo-Pacific Studies Center "Strait League Table" (excerpt) | B |
| Lombok-Makassar adds about 8 days per round trip for tankers | quoted analysis in the search excerpt (S&P Global, Hellenic Shipping News 2026-04) | B, round-trip, not used |
| Shipping cost +15-35 % in short-term closure studies | IDRW article (excerpt), original study not found | UNVERIFIED, not used; only a plausibility check on §3 |
| Malacca carries about 24 % of world seaborne trade by volume; Singapore handles over 40 M containers a year | Asia Times 2026-04 | B |
| Kyaukpyu-Yunnan pipeline 440 kb/d: no oil/product bypass relevant to lithium | same | B, not used |

The 1 000-1 500 nm figure is for cargo that has to call at Singapore or sail the Malacca
side (Singapore-bound, Persian Gulf-Japan oil). A lane that ends in the South China Sea
needs no return to Singapore, so the added distance is smaller: derived next.

## 2. Derived added distance (C)

Great circle through the bible's waypoints (`src/worldbible/lithium.ts`), Sri Lanka
(79.8 E, 5.5 N) to the South China Sea mid-point (111 E, 10 N):

- through Malacca (`SRI, MAL_W, SG, SCS`): 2 191 nm
- through Sunda (`SRI, SUNDA_W 95E 5S, SUNDA 105.8E 6S, KARIMATA 109E 1.5S, SCS`): 2 788 nm,
  **+598 nm**, 12 kn x 24 h = 288 nm/day, **+2.1 days**
- through Lombok-Makassar (via 116E 9S and the Makassar side): 3 858 nm, +1 667 nm, +5.8 days

So the Sunda route for a China-bound lane is +600 nm (about 27 %), under the sourced
Singapore-bound 1 000-1 500; Lombok is dearer than the sourced range and is the deep-draught
fallback only (the Sunda strait's draught limit keeps out very large vessels; lithium ore, salts and
cells travel in bulkers and boxes that pass). The Cape matters only if Suez is shut as well:
Jadar and the China-EU lanes already carry both `suez` and `malacca` tags, and the Cape
alternative for Suez is a separate question, not added here.

## 3. Derived values used in the bible (C)

`sundaDetour` in the bible gives every lane tagged `malacca` a `detour`:

- **path**: the lane's own `via` with `MAL_W, SG` replaced by `SUNDA_W, SUNDA, KARIMATA` (or the
  mirror for the westbound lanes; from Singapore itself `SUNDA, SUNDA_W`); corridor tag `malacca` becomes `sunda`.
- **freight**: lane cost x (1 + added nm / lane nm). Sea freight is time charter plus bunker,
  both per mile, so the sea share scales with distance. The factor is +5-6 % (China to Europe,
  lane 11 000+ nm) to +15 % (India to China, 4 000 nm); e.g. Bikita to Sichuan 3 890 -> 4 274
  $/t Li (+9.9 %), cn-cells to row-market 21 100 -> 24 178 (+14.6 %). Applied to the whole
  lane cost it slightly overstates inland legs. The IDRW +15-35 % lies above these; if it is
  right the detour is cheaper here than in reality (cost if wrong: a closure bites less).
- **transit**: lane transit + added days / 7, rounded to a tick. +2.1 days = +0.3 tick, so
  most lanes keep their tick count (rounding as for every lane, `routes.transit.rule`).
- **capacity and goods**: the lane's own. The straits are not the binding constraint: Sunda
  and Lombok are open-water straits used by ordinary tonnage, Malacca carries 24 % of world
  seaborne trade, and lithium on these lanes is a few ships a week; the bible's lane
  capacities (1.5x the sized flow) are what bind, not the strait.

## 4. How the engine uses it

At t0 and in every no-shock run the listed lane is used and the detour does not exist. While
a corridor of the lane is closed and the detour's tags are open, the engine uses the detour in
place of the lane: buyers and sellers see the dearer, same-capacity lane in the ordinary
trade solve, and cargo already held on a closed lane is re-routed by the existing owner
decision (freight against carry over the expected closure). No share is forced.

## 5. What is weak

- No primary study read: the one distance range is a news piece (two outlets) and is for a
  different origin than most lanes here; the derived 600 nm rests on the bible's waypoints.
- Detour freight is proportional to distance, with no congestion premium at Sunda/Lombok, no
  war-risk insurance, no loss of Singapore bunkering and transhipment; real closures would add
  them. The sourced peak (1.0-1.2x, an unpublished note on disruption premiums) is a market premium, not a
  freight rise, and is only printed beside the model's result, not tuned to.
- Cell and REFINED lanes carry cargo whose tags include `suez`; if Suez were closed too, the
  lane has no detour (as before).
