import { useEffect, useRef, useState } from 'react';
import { Sim } from './sim/engine';
import type { SimAction } from './sim/types';
import { lithium } from './worldbible/lithium';
import { Chart } from './ui/Chart';
import { MapView } from './ui/MapView';
import { SourcesPanel } from './ui/Sources';
import { Intro } from './ui/Intro';
import { RunDialog } from './ui/RunDialog';
import { downloadRawSave, downloadRun } from './ui/export';
import { compact, pct, usd } from './ui/format';
import './App.css';

declare const __APP_VERSION__: string;

const SEED = 42;
const SAVE_KEY = 'material-flux-save-v2';
const INTRO_KEY = 'material-flux-intro-seen-v1';

const US_CELL_SUBSIDY_SHARE = 0.15;
const EU_RECYCLER_SUBSIDY_SHARE = 0.20;
const EU_QUOTA = 0.12;
const subsidyOf = (refinedPrice: number, share: number) => Math.round((refinedPrice * share) / 10) * 10;

const DEMAND_SERVED_TIP = 'Deliveries as a share of open orders: what buyers still want at the price they last paid, including orders left unfilled from earlier weeks (the backlog). Below 100 % = rationing. Above 100 % = prices fell: open orders are counted at last week\'s price, and at this week\'s lower price buyers took more than that.';

function Kpi({ label, value, delta, deltaLabel, pp, invert, sub, title }: {
  label: string; value: string; delta: number | null; deltaLabel?: string;
  title?: string;
  sub?: string;
  pp?: boolean;
  invert?: boolean;
}) {
  let deltaEl = null;
  if (delta !== null && Number.isFinite(delta) && Math.abs(delta) > (pp ? 0.005 : 0.01)) {
    const up = delta > 0;
    const good = invert ? !up : up;
    const text = pp ? `${up ? '+' : ''}${(delta * 100).toFixed(0)}` : `${up ? '+' : ''}${(delta * 100).toFixed(0)} %`;
    deltaEl = <span className={good ? 'kpi-up' : 'kpi-down'}>{up ? '▲' : '▼'} {text} {deltaLabel ?? ''}</span>;
  }
  return (
    <div className="kpi" title={title}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {sub && <div className="kpi-delta" style={{ opacity: 0.7 }}>{sub}</div>}
      <div className="kpi-delta">{deltaEl ?? ' '}</div>
    </div>
  );
}

interface SaveGame {
  seed: number;
  tick: number;
  actions: SimAction[];
}

interface StoredRun {
  raw: string;
  save: SaveGame | null;
}

function loadSave(): StoredRun | null {
  let raw: string | null = null;
  try { raw = localStorage.getItem(SAVE_KEY); } catch {  }
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as SaveGame;
    if (!Number.isInteger(s.seed) || !Number.isInteger(s.tick) || !Array.isArray(s.actions)) return { raw, save: null };
    return s.tick > 0 || s.actions.length > 0 ? { raw, save: s } : null;
  } catch {
    return { raw, save: null };
  }
}

const describeRun = (tick: number, actions: number) =>
  `year ${lithium.startYear + Math.floor(tick / 52)}, ${actions} intervention${actions === 1 ? '' : 's'}`;

const MARKET_COLORS = ['#8d6e63', '#4fc3f7', '#0288d1', '#aed581', '#7cb342', '#c5e1a5', '#558b2f'];
const QUOTA_REGIONS: [string, string][] = [['cn-market', 'CN'], ['eu-market', 'EU'], ['us-market', 'US'], ['row-market', 'RoW']];

function QuotaLever({ sim, id, label, act }: { sim: Sim; id: string; label: string; act: (fn: () => void) => void }) {
  const [draft, setDraft] = useState<number | null>(null);
  const rs = sim.regions.find((r) => r.def.id === id)!;
  const overridden = sim.policy.collectionMandate[id] !== undefined;
  const value = draft ?? sim.collectionMandateOf(rs);
  const commit = () => { if (draft !== null) act(() => sim.setCollectionMandate(id, draft)); setDraft(null); };
  return (
    <span className="quota-lever" title={`Collection quota ${label}: the share of retiring batteries that must be collected in formal channels. Scrap is collected at the quota or the price-driven rate, whichever is higher, up to the physical ceiling of ${Math.round(rs.def.maxCollection * 100)} % (higher with a deposit scheme). Release the slider to apply.`}>
      {label} <input type="range" min={0} max={rs.def.maxCollection} step={0.01} value={value}
        onChange={(e) => setDraft(Number(e.target.value))} onPointerUp={commit} onKeyUp={commit} onBlur={commit} />
      <b>{Math.round(value * 100)} %</b> <span className="dim2">{overridden ? 'your override' : 'law'}</span>
      {overridden && <button onClick={() => { setDraft(null); act(() => sim.setCollectionMandate(id, null)); }}>reset to law</button>}
    </span>
  );
}

export default function App() {
  const simRef = useRef<Sim>(null);
  if (!simRef.current) simRef.current = new Sim(lithium, SEED);
  const sim = simRef.current;
  if (import.meta.env.DEV) (window as unknown as { __sim: Sim }).__sim = sim;
  const [stored, setStored] = useState<StoredRun | null>(() => loadSave());
  const [rebuilding, setRebuilding] = useState(false);
  const [asking, setAsking] = useState<'new' | 'blocked' | null>(null);
  const lastSaveRef = useRef(0);

  const [speed, setSpeed] = useState(0);
  const running = asking ? 0 : speed;
  const [frame, setFrame] = useState(0);
  const [showSources, setShowSources] = useState(false);
  const [showIntro, setShowIntro] = useState(() => { try { return localStorage.getItem(INTRO_KEY) == null; } catch { return true; } });

  useEffect(() => {
    if (running === 0) return;
    let last = performance.now();
    let carry = 0;
    const id = setInterval(() => {
      if (simRef.current !== sim) return;
      const now = performance.now();
      const dt = Math.min(1.5, (now - last) / 1000);
      last = now;
      carry += dt * running;
      const steps = Math.floor(carry);
      carry -= steps;
      for (let i = 0; i < steps; i++) sim.step();
      if (steps > 0) {
        setFrame((f) => f + 1);
        if (now - lastSaveRef.current > 3000) {
          lastSaveRef.current = now;
          saveNow();
        }
      }
    }, 50);
    return () => clearInterval(id);
  }, [running, sim]);

  const m = sim.metrics;
  const pick = (f: (x: (typeof m)[number]) => number) => m.map(f);
  const last = m[m.length - 1];

  const week = sim.tick % 52;
  const year = lithium.startYear + Math.floor(sim.tick / 52);

  const schedule = sim.schedule();
  const markers = [
    ...sim.events
      .filter((e) => e.kind === 'shock' || e.kind === 'policy')
      .map((e) => ({ at: e.tick - 1, color: e.kind === 'shock' ? '#ffa657' : '#d2a8ff' })),
    ...schedule.filter((e) => e.status !== 'cancelled')
      .flatMap((e) => [e.tick, ...(e.untilTick ? [e.untilTick] : [])])
      .map((t) => ({ at: t - 1, color: '#e6edf3' })),
  ];

  const avgOf = (f: (x: (typeof m)[number]) => number, from: number, to: number) => {
    const w = m.slice(Math.max(0, from), Math.max(0, to));
    return w.length ? w.reduce((s, x) => s + f(x), 0) / w.length : 0;
  };
  const hasYear = m.length >= 65;
  const kpi = (f: (x: (typeof m)[number]) => number) => ({
    now: avgOf(f, m.length - 13, m.length),
    ago: hasYear ? avgOf(f, m.length - 65, m.length - 52) : NaN,
  });
  const kRefined = kpi((x) => x.price.REFINED);
  const kShare = kpi((x) => (x.refinedTotal > 1e-9 ? x.refinedFromRecycling / x.refinedTotal : 0));
  const w13 = m.slice(-13);
  const recW = w13.reduce((a, x) => a + x.refinedFromRecycling, 0);
  const tolledW = w13.reduce((a, x) => a + x.refinedTolled, 0);
  const tolledPct = recW > 1e-9 ? (tolledW / recW) * 100 : 0;
  const kShareSplit = recW > 1e-9 ? `tolled ${tolledPct.toFixed(0)} % · open market ${(100 - tolledPct).toFixed(0)} %` : undefined;
  const kEuShare = kpi((x) => x.euRecycledShare);
  const kServed = kpi((x) => x.demandServed / Math.max(1, x.demandWanted));
  const refinedStart = sim.bible.initPrice.REFINED;
  const refinedContract = (sim.bible.realContractShare.REFINED.low + sim.bible.realContractShare.REFINED.high) / 2;
  const usSubsidy = subsidyOf(refinedStart, US_CELL_SUBSIDY_SHARE);
  const euRecSubsidy = subsidyOf(refinedStart, EU_RECYCLER_SUBSIDY_SHARE);
  const recycleYield = Math.round(sim.bible.yields.recycle * 100);
  const recycleTarget = Math.min(0.95, sim.bible.yields.recycle + 0.1);
  const recycleTargetPct = Math.round(recycleTarget * 100);
  const firmsAlive = last ? Object.values(last.firmCount).reduce((a, b) => a + b, 0) : 0;

  const { policy } = sim;
  const on = {
    malacca: policy.closedCorridors.has('malacca'),
    euTariff: (policy.tariffs.EU?.CN ?? 0) > 0,
    zwBan: !!policy.exportBans.get('ZW')?.has('ORE'),
    cnBan: !!policy.exportBans.get('CN')?.has('REFINED'),
    deposit: policy.collectionSupport['eu-market'] != null,
    quota: (policy.recycledQuota.EU ?? 0) >= EU_QUOTA,
    usSub: (policy.subsidies.US?.cellmaker ?? 0) > 0,
    euRecSub: (policy.subsidies.EU?.recycler ?? 0) > 0,
  };
  const euQuota = policy.recycledQuota.EU ?? 0;
  const euQuotaLaw = Math.max(0, ...lithium.policySchedule
    .filter((m) => m.op === 'setRecycledQuota' && m.args[0] === 'EU')
    .filter((m) => schedule.some((e) => e.id === m.id && (e.status === 'applied' || e.status === 'superseded')))
    .map((m) => m.args[1] as number));
  const zwBanMeasure = (status: string) => schedule.find((e) => e.status === status && lithium.policySchedule.some((m) => m.id === e.id
    && m.op === 'setExportBan' && m.args[0] === 'ZW' && m.args[1] === 'ORE' && m.args[2] === true));
  const zwBanLaw = zwBanMeasure('applied');
  const zwBanPending = zwBanMeasure('pending');
  const fired = (op: string, id?: string) => sim.actionLog.some((a) => a.op === op && (id === undefined || a.args[0] === id));
  const thackerKnown = fired('discoverDeposit', 'thacker');
  const jadarKnown = fired('discoverDeposit', 'jadar');
  const techDone = fired('techBreakthrough');
  const act = (fn: () => void) => guard(() => { fn(); saveNow(); setFrame((f) => f + 1); });
  const guard = (fn: () => void) => {
    if (rebuilding) return;
    if (stored) setAsking('blocked'); else fn();
  };

  const outages = [
    { id: 'atacama', factor: 0.4, weeks: 104, label: 'Atacama water crisis', name: 'Atacama', idle: 'Atacama water crisis (−60 %, 2 y)',
      title: 'Event — fires now, wears off after the stated time; can be triggered again. Chilean brine operations lose 60 % of capacity for 2 years (water restrictions), then recover. Watch: ore price up, other mines expand, recyclers gain ground.' },
    { id: 'sichuan', factor: 0.5, weeks: 52, label: 'Sichuan power crisis', name: 'Sichuan', idle: 'Sichuan power crisis (−50 %, 1 y)',
      title: 'Event — fires now, wears off after the stated time; can be triggered again. Sichuan refineries run at half capacity for a year (the 2022 drought really did this). Watch: refined price up, Jiangxi and overseas refiners pick up the slack.' },
  ];

  const saveNow = () => {
    try {
      const save: SaveGame = { seed: sim.seed, tick: sim.tick, actions: sim.actionLog };
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {  }
  };

  const touched = sim.tick > 0 || sim.actionLog.length > 0;
  const pause = () => { if (touched && !stored) saveNow(); setSpeed(0); };

  const withStored = (use: (s: Sim) => void) => {
    const save = stored?.save;
    if (!save) return;
    setAsking(null);
    setRebuilding(true);
    setTimeout(() => {
      try {
        use(Sim.replay(lithium, save.seed, save.actions, save.tick));
      } catch (e) {
        console.error(e);
        setStored({ ...stored, save: null });
      }
      setRebuilding(false);
    }, 50);
  };

  const resume = () => withStored((s) => { simRef.current = s; setStored(null); });

  const newRun = () => {
    try { localStorage.removeItem(SAVE_KEY); } catch {  }
    simRef.current = new Sim(lithium, SEED);
    setStored(null);
    setAsking(null);
    setSpeed(0);
    setFrame((f) => f + 1);
  };

  const download = (after?: () => void) => {
    if (stored?.save) return withStored((s) => { downloadRun(s, __APP_VERSION__); after?.(); });
    if (stored) downloadRawSave(stored.raw); else downloadRun(sim, __APP_VERSION__);
    after?.();
  };

  const runAtStake = !stored ? describeRun(sim.tick, sim.actionLog.length)
    : stored.save ? describeRun(stored.save.tick, stored.save.actions.length) : null;

  return (
    <div className="app">
      <header>
        <h1>Material Flux <span className="sub">· lithium · seed {SEED}</span></h1>
        <div className="clock">{year} · week {week + 1}</div>
        <div className="run-buttons">
          <button className="sources-open intro-open" onClick={() => setShowIntro(true)}
            title="What this simulation is and how to control it.">
            How to play
          </button>
          <button className="sources-open" onClick={() => download()} disabled={rebuilding || (!stored && !touched)}
            title={stored && !stored.save ? 'The save file of your run: the seed and your interventions (JSON).'
              : `${stored ? 'Your saved run' : 'This run'} as one zip with two files. CSV: a table for Excel, one row per week with prices, flows and the other figures. JSON: the same figures plus every event and your interventions, with a description of each field.`}>
            {stored && !stored.save ? 'Download save file (JSON)' : 'Download run data (CSV + JSON)'}
          </button>
          <button className="sources-open" onClick={() => { if (stored || touched) setAsking('new'); else newRun(); }} disabled={rebuilding}
            title="Start again at the end of 2026. You can download the current run first.">
            New run
          </button>
        </div>
        <button className="sources-open" onClick={() => setShowSources(true)}
          title="Where every starting number comes from: real-world value, source, year and how solid it is.">
          Start world — data &amp; sources
        </button>
        <div className="controls">
          <button onClick={pause} className={speed === 0 ? 'on' : ''}>⏸ pause</button>
          {[
            { s: 2, label: '▶ 2 wk/s' },
            { s: 8, label: '▶ 8 wk/s' },
            { s: 26, label: '▶ ½ yr/s' },
            { s: 104, label: '▶ 2 yr/s' },
          ].map(({ s, label }) => (
            <button key={s} onClick={() => guard(() => setSpeed(s))} className={speed === s ? 'on' : ''}>{label}</button>
          ))}
        </div>
      </header>

      <div className="control-groups">
        <div className="control-row">
          <span className="control-label">Shocks · fate</span>
          <button onClick={() => act(() => sim.setCorridorClosed('malacca', !on.malacca))} className={on.malacca ? 'danger on' : 'danger'}
            title="Switch — click to impose, click again to lift. Closes every shipping lane through the Malacca strait — nothing physical is destroyed, ships must route around. Watch: red dashed lanes on the map, flows shifting to other corridors.">
            {on.malacca ? 'Reopen Malacca' : 'Close Malacca strait'}
          </button>
          {outages.map((o) => {
            const left = sim.outageRemaining(o.id);
            return (
              <button key={o.id} className={left ? 'danger on' : 'danger'} disabled={left > 0}
                onClick={() => act(() => sim.triggerOutage(o.id, o.factor, o.weeks, o.label))} title={o.title}>
                {left ? `${o.name} crisis running (${(left / 52).toFixed(1)} y left)` : o.idle}
              </button>
            );
          })}
          <button className={on.zwBan ? 'danger on' : 'danger'} onClick={() => act(() => (zwBanLaw ? sim.cancelScheduled(zwBanLaw.id) : sim.setExportBan('ZW', 'ORE', !on.zwBan)))}
            title={`${zwBanLaw ? 'The ban is the law in force (Zimbabwe\'s concentrate export ban from 1 Jan 2027, scheduled real measure). Click to cancel the law, the same as cancel under Scheduled (real): in this world it no longer holds, and the button becomes a plain switch.'
              : `Switch — click to impose, click again to lift.${zwBanPending ? ` The law takes effect on ${zwBanPending.date} (tick ${zwBanPending.tick}): Zimbabwe's concentrate export ban, a scheduled real measure; you can cancel it under Scheduled (real).` : ''}`} Zimbabwe stops exporting lithium ore: it leaves only as sulphate from its own plants (Huayou's at Arcadia, Sinomine's at Bikita from Aug 2027, Yahua's at Kamativi; more if sponsors build them), and the ore they cannot take is stranded. Watch: amber dashed lanes out of Arcadia and Bikita.`}>
            {zwBanLaw ? 'Cancel ZW ore ban (law)' : on.zwBan ? 'ZW lifts ore ban' : 'ZW bans ore export'}
          </button>
          <button className={on.cnBan ? 'danger on' : 'danger'} onClick={() => act(() => sim.setExportBan('CN', 'REFINED', !on.cnBan))}
            title="Switch — click to impose, click again to lift. China stops exporting battery-grade refined material (the 2023 graphite-controls pattern). Chinese refiners keep selling at home, and battery exports continue — only the material lanes abroad die. Watch: amber dashed lanes from Sichuan/Jiangxi; EU/US/KR cellmakers reroute to Chile and Australia, whose refined gets pricier.">
            {on.cnBan ? 'CN lifts export ban' : 'CN bans refined export'}
          </button>
          <button className="danger" disabled={thackerKnown} onClick={() => act(() => sim.discoverDeposit('thacker'))}
            title="Irreversible — once known, known forever. The Thacker Pass deposit (Nevada) becomes developable. Nobody is forced to mine it — investors enter only if the ore price makes it pay. Watch: new mine entries at the US dot when prices are high.">
            {thackerKnown ? 'Thacker Pass known' : 'Discover Thacker Pass (US)'}
          </button>
          <button className="danger" disabled={jadarKnown} onClick={() => act(() => sim.discoverDeposit('jadar'))}
            title="Irreversible — once known, known forever. The Jadar deposit (Serbia) becomes developable — Europe's shot at its own ore. Entry still has to pencil out for investors.">
            {jadarKnown ? 'Jadar known' : 'Discover Jadar (Serbia)'}
          </button>
          <button className="danger" disabled={techDone} onClick={() => act(() => sim.techBreakthrough('recycle', recycleTarget))}
            title={`Irreversible — once known, known forever. Recycling technology jump: ${recycleTargetPct} % of the lithium in scrap is recovered instead of ${recycleYield} % (the EU recovery-target trajectory). Watch: recycled share of refined climbs — in our experiments this single event beat every policy.`}>
            {techDone ? `Recycling at ${recycleTargetPct} %` : `Recycling breakthrough (${recycleYield}→${recycleTargetPct} %)`}
          </button>
        </div>
        <div className="control-row">
          <span className="control-label">Policies · regulator</span>
          <button onClick={() => act(() => sim.setTariff('EU', 'CN', on.euTariff ? 0 : 0.3))} className={on.euTariff ? 'policy on' : 'policy'}
            title="Switch — click to impose, click again to lift. EU buyers pay +30 % on anything of Chinese origin (rules of origin: where the material was last transformed). Watch: EU cellmakers shift to Chilean/Australian refined; trade routes divert rather than disappear.">
            {on.euTariff ? 'Drop EU tariff' : 'EU 30% tariff on CN'}
          </button>
          <button className={on.deposit ? 'policy on' : 'policy'}
            title="Switch — click to impose, click again to lift. Deposit-return/EPR scheme in the EU: collecting end-of-life batteries becomes 2x cheaper and the collectable ceiling rises 15 pp. Watch: collected scrap up, landfill growth slows, EU recyclers get cheaper feedstock."
            onClick={() => act(() => sim.setCollectionSupport('eu-market', on.deposit ? null : { costFactor: 0.5, maxBonus: 0.15 }))}>
            EU deposit scheme {on.deposit ? 'ON' : ''}
          </button>
          <button className={on.quota ? 'policy on' : 'policy'} disabled={euQuotaLaw >= EU_QUOTA}
            title={`${euQuotaLaw >= EU_QUOTA ? 'The 12 % is the law in force (EU Battery Regulation, scheduled real measure); to lift it, cancel it under Scheduled (real).'
              : on.quota ? `Click to lift your 12 % ${euQuotaLaw > 0 ? `back to the ${pct(euQuotaLaw)} the law in force requires (a dated law is a minimum; cancel it under Scheduled (real) to go lower)` : 'to 0'}.`
              : `Click to impose 12 %${euQuotaLaw > 0 ? ` (now ${pct(euQuotaLaw)}, the law in force)` : ''}; click again to lift.`} Any cell plant, wherever it sits, may sell into the EU only while its recycled share of the year's refined lithium intake is at the share in force (proportional mass balance, the Commission's draft method) (EU Battery Regulation: 6 % from 2031, 12 % from 2036); a cellmaker that tries to sell more is fined (${usd(lithium.policy.recycledQuotaFine)} a year, the member states' caps) and the cells stay out. Watch: cellmakers bid up recycled refined, and EU demand goes unserved while recyclers cannot supply.`}
            onClick={() => act(() => sim.setRecycledQuota('EU', on.quota ? euQuotaLaw : EU_QUOTA))}>
            EU recycled quota {pct(euQuota)}{euQuotaLaw >= EU_QUOTA ? ' · law' : on.quota ? ` ON → lift to ${pct(euQuotaLaw)}` : `${euQuotaLaw > 0 ? ' (law)' : ''} → impose 12 %`}
          </button>
          <button className={on.usSub ? 'policy on' : 'policy'}
            title={`Switch — click to impose, click again to lift. IRA-style production subsidy: US cellmakers' costs drop ${usd(usSubsidy)} per tonne of lithium (${Math.round(US_CELL_SUBSIDY_SHARE * 100)} % of the starting refined price, ${usd(refinedStart)}/t Li). Watch: US cell making gets competitive, attracts entry and investment — at taxpayer expense.`}
            onClick={() => act(() => sim.setSubsidy('US', 'cellmaker', on.usSub ? 0 : usSubsidy))}>
            US cellmaker subsidy {usd(usSubsidy)}/t Li {on.usSub ? 'ON' : ''}
          </button>
          <button className={on.euRecSub ? 'policy on' : 'policy'}
            title={`Switch — click to impose, click again to lift. EU recyclers' processing costs drop ${usd(euRecSubsidy)} per tonne of lithium (${Math.round(EU_RECYCLER_SUBSIDY_SHARE * 100)} % of the starting refined price, ${usd(refinedStart)}/t Li). Watch: recycled share up and landfill down — in our experiments the single most effective EU policy.`}
            onClick={() => act(() => sim.setSubsidy('EU', 'recycler', on.euRecSub ? 0 : euRecSubsidy))}>
            EU recycler subsidy {usd(euRecSubsidy)}/t Li {on.euRecSub ? 'ON' : ''}
          </button>
        </div>
        <div className="control-row">
          <span className="control-label">Collection quota</span>
          {QUOTA_REGIONS.map(([id, label]) => <QuotaLever key={id} sim={sim} id={id} label={label} act={act} />)}
        </div>
        <div className="control-row">
          <span className="control-label">Scheduled (real)</span>
          {schedule.map((e) => {
            const state = e.status === 'pending' ? 'scheduled (real)' : e.status === 'applied' ? 'in force'
              : e.status === 'superseded' ? 'superseded by the later step (holds beneath it)'
              : e.status === 'ended' ? 'ended' : 'cancelled by you';
            return (
              <span key={e.id} className={`sched ${e.status}`}>
                <b>{e.label}</b> · {e.date}{e.until ? ` → ${e.until}` : ''} · {state}
                {(e.status === 'pending' || e.status === 'applied') && (
                  <button className="danger" onClick={() => act(() => sim.cancelScheduled(e.id))}
                    title="This measure is real and dated; the engine applies it on its date. Cancelling it is your fate move: in this world it did not happen. A pending measure never applies; one in force is lifted. The cancel is saved and replayed with the run.">
                    cancel
                  </button>
                )}
              </span>
            );
          })}
        </div>
        <div className="control-hint">Hover any button for what it does and where to see the effect. A button always tells you what the NEXT click will do: switches impose and lift, events fire and wear off, discoveries are forever.</div>
      </div>

      {last && Math.abs(last.massError) > 1e-6 && (
        <div className="mass-alert">MASS BALANCE BROKEN: {last.massError.toExponential(2)}</div>
      )}

      {stored && !rebuilding && (
        <div className="hint resume">
          {runAtStake !== null ? `Saved run found: ${runAtStake}.`
            : 'Your saved run cannot be rebuilt by this version of the app. It is still stored: Download save file gives you the seed and your interventions.'}
          {stored.save && <button onClick={resume}>Resume run</button>}
          <button onClick={() => setAsking('new')}>New run</button>
        </div>
      )}
      {rebuilding && <div className="hint">Rebuilding your world — replaying the run deterministically…</div>}

      {sim.tick > 0 && last && (
        <div className="kpis">
          <Kpi label="Refined price · $/t Li" value={usd(kRefined.now)} delta={kRefined.now / Math.max(1, kRefined.ago) - 1} deltaLabel="y/y" invert />
          <Kpi label="Recycled share · world" value={`${(kShare.now * 100).toFixed(0)} %`} delta={kShare.now - kShare.ago} deltaLabel="pp y/y" pp sub={kShareSplit} />
          <Kpi label="Recycled share · EU" value={`${(kEuShare.now * 100).toFixed(0)} %`} delta={kEuShare.now - kEuShare.ago} deltaLabel="pp y/y" pp />
          <Kpi label="Demand served" value={`${(kServed.now * 100).toFixed(0)} %`} delta={kServed.now - kServed.ago} deltaLabel="pp y/y" pp
            title={DEMAND_SERVED_TIP} />
          <Kpi label="Recycler cost vs 2026" value={`${Math.round((last.recyclerCostFactor) * 100)} %`} delta={null} />
          <Kpi label="In transit · held t Li" value={`${compact(last.inTransit)} · ${compact(last.heldInTransit)}`} delta={null} />
          <Kpi label="Firms alive" value={`${firmsAlive}`} delta={null} />
        </div>
      )}

      {sim.tick === 0 && !stored && (
        <div className="hint">
          The world is paused at the end of 2026. Press a <b>▶</b> speed button to start time, then change the world
          with the shock and policy buttons and watch the market respond.{' '}
          <button className="sources-open" onClick={() => setShowIntro(true)}>How to play</button>
        </div>
      )}

      <MapView sim={sim} frame={frame} />

      <div className="events world-report">
        <div className="chart-title">World report</div>
        <div className="chart-desc">
          The world explaining itself: price moves and their likely drivers, recycling and
          technology milestones, shakeouts, shortages. Derived from the simulation's own data.
        </div>
        <ul>
          {sim.narrations.length === 0 && <li className="dim2">Nothing to report yet — let a few years pass.</li>}
          {sim.narrations.slice(-10).reverse().map((n, i) => (
            <li key={i} className="narration">{n.text}</li>
          ))}
        </ul>
      </div>

      <main>
        <Chart title="Prices ($/t Li, market price (assessed))" markers={markers}
          desc="What buyers actually paid this week at each step of the chain: ore (mined) → refined (battery-grade) → product (cells). Scrap is what recyclers pay for dead batteries. Rising price = scarcity, falling = glut."
          series={[
          { label: 'ore', color: '#8d6e63', data: pick((x) => x.price.ORE) },
          { label: 'refined', color: '#4fc3f7', data: pick((x) => x.price.REFINED) },
          { label: `refined, realised (${(refinedContract * 100).toFixed(1)} % on contract)`, color: '#0288d1', data: pick((x) => x.realisedPrice.REFINED) },
          { label: 'product', color: '#aed581', data: pick((x) => x.price.PRODUCT) },
          { label: 'scrap', color: '#ffb74d', data: pick((x) => x.price.SCRAP) },
        ]} />

        <Chart title="Market prices (assessed, × start price)" markers={markers}
          desc="Each market's assessed price against its start: ore, refined in China and outside it, and each region's cells. It rises when the market's stock, projected ahead, covers fewer weeks of its use than normal, and falls when stock piles up; it is anchored on the long-run price deck and the marginal plant's cost."
          series={[...sim.core.markets.values()].map((m, i) => ({
            label: m.c === 'PRODUCT' ? `${m.id.replace('-market', '')} cells` : m.id.toLowerCase(), color: MARKET_COLORS[i % MARKET_COLORS.length],
            data: pick((x) => (x.marketPrice[m.id] ?? m.P0) / m.P0),
          }))} />

        <Chart title="Flows by corridor (t Li/week)" markers={markers}
          desc="How much material travels through each shipping corridor. This is where shocks show: close Malacca and its line drops to zero — watch which corridors pick up the traffic."
          series={[
          { label: 'malacca', color: '#ef5350', data: pick((x) => x.flows['malacca'] ?? 0) },
          { label: 'south china sea', color: '#ab47bc', data: pick((x) => x.flows['scs'] ?? 0) },
          { label: 'pacific', color: '#42a5f5', data: pick((x) => x.flows['pacific'] ?? 0) },
          { label: 'atlantic', color: '#26a69a', data: pick((x) => x.flows['atlantic'] ?? 0) },
          { label: 'suez', color: '#ffee58', data: pick((x) => x.flows['suez'] ?? 0) },
        ]} />

        <Chart title="Firm population" markers={markers}
          desc="Living firms by type. A falling line means bankruptcies; a rising one means profits attracted new entrants (who copy a survivor's strategy, slightly mutated). This is the evolution layer."
          series={[
          { label: 'mines', color: '#8d6e63', data: pick((x) => x.firmCount.mine) },
          { label: 'refiners', color: '#4fc3f7', data: pick((x) => x.firmCount.refiner) },
          { label: 'cellmakers', color: '#aed581', data: pick((x) => x.firmCount.cellmaker) },
          { label: 'recyclers', color: '#ffb74d', data: pick((x) => x.firmCount.recycler) },
          { label: 'traders', color: '#ce93d8', data: pick((x) => x.firmCount.trader) },
        ]} />

        <Chart title="Circularity" markers={markers}
          desc="The story of recycling: its share of world and EU battery-grade supply, and its costs falling with every tonne processed (Wright's law — the learning curve is what lets it take off). Demand served counts open orders, including the backlog left unfilled from earlier weeks. Dashed verticals = your shocks (orange) and policies (purple)."
          series={[
          { label: 'world share', color: '#ffb74d', data: pick((x) => (x.refinedTotal > 1e-9 ? x.refinedFromRecycling / x.refinedTotal : 0)) },
          { label: 'EU share', color: '#d2a8ff', data: pick((x) => x.euRecycledShare) },
          { label: 'cost vs 2026', color: '#4fc3f7', data: pick((x) => x.recyclerCostFactor) },
          { label: 'demand served', color: '#aed581', data: pick((x) => x.demandServed / Math.max(1, x.demandWanted)) },
        ]} />

        <Chart title="Material stocks (t Li)" markers={markers}
          desc="Where the lithium already sold has ended up: inside products in use (tomorrow's feedstock), collected scrap piling up at markets waiting for a recycler, or lost forever to landfill because nobody collected it."
          series={[
          { label: 'in use', color: '#4fc3f7', data: pick((x) => x.stockInUse) },
          { label: 'collected scrap', color: '#ffb74d', data: pick((x) => x.scrapAtRegions) },
          { label: 'landfill / dissipated', color: '#ef5350', data: pick((x) => x.landfill) },
        ]} />

        <div className="events">
          <div className="chart-title">Event log</div>
          <div className="chart-desc">
            The simulation narrating itself, newest first. <span className="ev-bankruptcy">Red</span> = a firm
            went bankrupt, <span className="ev-entry">green</span> = a new firm entered,{' '}
            <span className="ev-capacity_online">blue</span> = new capacity finished building,{' '}
            <span className="ev-shock">orange</span> = your shocks, <span className="ev-policy">purple</span> = your
            policies. "w312" = week 312 of the simulation.
          </div>
          <ul>
            {sim.events.filter((e) => e.kind !== 'idle' && e.kind !== 'quota').slice(-14).reverse().map((e, i) => (
              <li key={i} className={`ev-${e.kind}`}>
                <span className="ev-tick">w{e.tick}</span> {e.text}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="credit">
        <img src="/jp-mark.svg" alt="Jenda Perla" width={56} height={40} />
        <div>
          <p>
            <strong>Material Flux</strong> — a personal fun project by{' '}
            <strong><a href="https://www.jendaperla.com" target="_blank" rel="noreferrer">Jenda Perla</a></strong>.
            A simulation of a world that runs on its own: global material flows emerge from hundreds of firms
            deciding for themselves, while you shape events only through the environment — policies, tariffs,
            shocks, discoveries — and watch the system respond. It is not a complete map of the material world:
            it follows one material, lithium, through the battery economy — from mines to cells to recycling.
            More materials may join over time.
          </p>
          <p>
            By day, Jenda works in consulting, strategy, facilitation, sustainability, startups and innovation: he is Strategic Ambassador at{' '}
            <strong><a href="https://www.klepsimu.cz" target="_blank" rel="noreferrer">Změna k lepšímu</a></strong>,
            the Czech business platform connecting companies that treat sustainability as a business opportunity.
            This simulation is his private playground, not a Změna k lepšímu product — the starting world
            is calibrated to real data, the dynamics are a model, and the mistakes are his own (and his AI&apos;s).
          </p>
          <p>
            If you enjoy Material Flux, you can support the work on it here:{' '}
            <a className="kofi" href="https://ko-fi.com/W3Q32DAINN" target="_blank" rel="noreferrer">Support me on Ko-fi</a>
          </p>
        </div>
      </footer>

      {showIntro && <Intro onClose={(start) => {
        try { localStorage.setItem(INTRO_KEY, '1'); } catch {  }
        if (start) guard(() => setSpeed((v) => v || 8));
        setShowIntro(false);
      }} />}
      {asking && <RunDialog run={runAtStake} onResume={asking === 'blocked' ? resume : undefined}
        onDownloadAndNew={() => download(newRun)} onNew={newRun} onCancel={() => setAsking(null)} />}
      {showSources && <SourcesPanel bible={sim.bible} onClose={() => setShowSources(false)} />}
    </div>
  );
}
