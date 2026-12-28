import { useEffect, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, type GeoProjection } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landTopo from 'world-atlas/land-110m.json';
import countriesTopo from 'world-atlas/countries-110m.json';
import { OUTPUT_OF, type Sim } from '../sim/engine';
import type { NodeDef, WorldBible } from '../sim/types';
import { compact, pct, tonnes, usd } from './format';
import { NodeSourceBadge } from './Sources';

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topo, topo.objects.land);

const ctopo = countriesTopo as unknown as Topology<{ countries: GeometryCollection }>;
const countries = feature(ctopo, ctopo.objects.countries);
const EU_NAMES = new Set([
  'Germany', 'France', 'Poland', 'Czechia', 'Austria', 'Italy', 'Spain',
  'Portugal', 'Netherlands', 'Belgium', 'Luxembourg', 'Denmark', 'Sweden',
  'Finland', 'Ireland', 'Estonia', 'Latvia', 'Lithuania', 'Slovakia',
  'Slovenia', 'Hungary', 'Romania', 'Bulgaria', 'Croatia', 'Greece',
]);
const marketCountries = countries.features.filter((f) => {
  const name = (f.properties as { name?: string })?.name ?? '';
  return name === 'China' || name === 'United States of America' || EU_NAMES.has(name);
});

const NODE_COLOR: Record<string, string> = {
  mine: '#8d6e63',
  refiner: '#4fc3f7',
  cellmaker: '#aed581',
  recycler: '#ffb74d',
  market: '#ffee58',
  hub: '#ce93d8',
};

const COMMODITY_COLOR: Record<string, string> = {
  ORE: '#a1887f',
  REFINED: '#4fc3f7',
  PRODUCT: '#aed581',
  SCRAP: '#ffb74d',
};

interface Props {
  sim: Sim;
  frame: number;
}

interface Hover { node: NodeDef; x: number; y: number }

export function MapView({ sim, frame }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [hover, setHover] = useState<Hover | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const roleOf = (id: string): string => {
    if (sim.bible.regions.some((r) => r.id === id)) return 'market';
    if (sim.bible.firms.some((f) => f.feed?.node === id)) return 'mine';
    const classes = sim.bible.firms.filter((f) => f.node === id).map((f) => f.class);
    if (classes.includes('trader')) return 'hub';
    if (!classes.length) {
      const dormant = sim.bible.dormantFirms.find((d) => d.node === id);
      if (dormant) return dormant.class;
    }
    return classes[0] ?? 'hub';
  };

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => drawMap(canvas, sim, roleOf);
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [sim, frame]);

  const onMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const proj = fitProjection(canvas.clientWidth, canvas.clientHeight);
    let best: Hover | null = null;
    let bestD = 12 * 12;
    for (const n of sim.bible.nodes) {
      const p = proj([n.lon, n.lat]);
      if (!p) continue;
      const d = (p[0] - mx) ** 2 + (p[1] - my) ** 2;
      if (d < bestD) { bestD = d; best = { node: n, x: p[0], y: p[1] }; }
    }
    setHover(best);
  };

  const onClick = () => setSelected(hover ? hover.node.id : null);

  const held = sim.heldCargo();
  const heldTotal = held.reduce((t, h) => t + h.qty, 0);
  const heldAt = [...new Set(held.flatMap((h) => h.corridors))].join(', ');

  return (
    <div className="map-wrap">
      {heldTotal > 0 && (
        <div className="map-held">⚠ {compact(heldTotal)} t Li held at closed {heldAt}</div>
      )}
      <canvas ref={ref} className="map-canvas" onMouseMove={onMove} onMouseLeave={() => setHover(null)} onClick={onClick} />
      {hover && (
        <div className="map-tooltip" style={{ left: hover.x + 12, top: hover.y - 10 }}>
          <strong>{hover.node.name}</strong> · {hover.node.country}
          <NodeDetail sim={sim} nodeId={hover.node.id} />
          <div className="map-tooltip-detail">click to inspect</div>
        </div>
      )}
      {selected && (
        <Inspector sim={sim} nodeId={selected} role={roleOf(selected)} onClose={() => setSelected(null)} />
      )}
      <div className="map-legend">
        <span className="legend-group">
          {Object.entries(COMMODITY_COLOR).map(([c, color]) => (
            <span key={c} style={{ color }}>▬ {c.toLowerCase()}</span>
          ))}
        </span>
        <span className="legend-group">
          {Object.entries(NODE_COLOR).filter(([r]) => r !== 'market').map(([role, color]) => (
            <span key={role} style={{ color }}>● {role}</span>
          ))}
          <span style={{ color: NODE_COLOR.market }}>◯ market (shaded land; rest = RoW)</span>
        </span>
        <span className="legend-group">
          <span style={{ color: '#f85149' }}>┄ closed (solid + label: cargo held)</span>
          <span style={{ color: '#ffb74d' }}>┄ embargo</span>
        </span>
      </div>
    </div>
  );
}

const firmsAt = (sim: Sim, nodeId: string) => sim.firms.filter((f) => f.alive && (f.node === nodeId || f.feed?.node === nodeId));

function NodeDetail({ sim, nodeId }: { sim: Sim; nodeId: string }) {
  const firms = firmsAt(sim, nodeId);
  const region = sim.regions.find((r) => r.def.id === nodeId);
  return (
    <div className="map-tooltip-detail">
      {firms.length > 0 && <div>{firms.length} firms · {tonnes(firms.reduce((s, f) => s + f.capacity, 0))} t Li/wk capacity</div>}
      {region && <div>fleet {compact(region.inUse)} t Li · scrap {compact(region.scrapInv)} t Li</div>}
    </div>
  );
}

function Inspector({ sim, nodeId, role, onClose }: { sim: Sim; nodeId: string; role: string; onClose: () => void }) {
  const node = sim.bible.nodes.find((n) => n.id === nodeId)!;
  const firms = firmsAt(sim, nodeId).sort((a, b) => b.capacity - a.capacity);
  const chain = firms.find((f) => f.feed);
  const nodeName = (id: string) => sim.bible.nodes.find((n) => n.id === id)?.name ?? id;
  const region = sim.regions.find((r) => r.def.id === nodeId);
  const totalCap = firms.reduce((s, f) => s + f.capacity, 0);
  const totalCash = firms.reduce((s, f) => s + f.cash, 0);
  const building = firms.filter((f) => f.building).length;
  const idle = firms.filter((f) => f.idle).length;
  const markets = new Set<string>();
  for (const f of firms) {
    if (f.class === 'mine' || (f.class === 'refiner' && !f.feed)) markets.add('ORE');
    if (f.class === 'refiner' || f.class === 'recycler') { markets.add('REFINED-CN'); markets.add('REFINED-exCN'); }
    if (f.class === 'cellmaker') markets.add(sim.core.marketOf('REFINED', nodeId));
  }
  const contracts = [...markets].flatMap((m) => { const k = sim.core.contract(m, sim.tick + 1); return k ? [{ m, ...k, P: sim.core.P(m) }] : []; });

  return (
    <div className="inspector">
      <div className="inspector-head">
        <strong>{node.name}</strong> <span className="dim2">· {node.country} · {role}</span>
        <NodeSourceBadge bible={sim.bible} nodeId={nodeId} />
        <button className="inspector-close" onClick={onClose}>✕</button>
      </div>
      {region && (
        <div className="inspector-body">
          <div>Fleet in use: <b>{compact(region.inUse)} t Li</b> of {compact(region.fleetTarget)} wanted ({pct(region.inUse / region.fleetTarget)} electrified)</div>
          <div title="Open orders: what the market still wants at the price it last paid, including orders left unfilled from earlier weeks. Served can exceed them when prices fall: at this week's lower price buyers take more than they ordered at last week's.">Demand last week: {tonnes(region.servedLast)} / {tonnes(region.wantedLast)} t Li of open orders served{region.backlog > 1 && <> · {tonnes(region.backlog)} t carried</>}</div>
          <div>Collected scrap pile: <b>{tonnes(region.scrapInv)} t Li</b> · price {usd(region.scrapPrice)}/t Li</div>
          <div>Collection quota: <b>{pct(sim.collectionMandateOf(region))}</b> ({sim.policy.collectionMandate[region.def.id] !== undefined ? 'your override' : 'law'}) · achieved last week {sim.tick > 0 ? pct(region.collectShareLast) : '—'}</div>
          <div>Lost to landfill so far: {compact(region.landfill)} t Li</div>
        </div>
      )}
      {firms.length > 0 && (
        <div className="inspector-body">
          <div>{firms.length} firms · {tonnes(totalCap)} t Li/wk capacity · {usd(totalCash)} cash{building > 0 && <> · {building} expanding</>}{idle > 0 && <> · {idle} idle</>}</div>
          {chain?.feed && (
            <div title="Integrated producer: the same firm pumps the brine and converts it to carbonate. No ore is sold in between; it decides on its whole chain's cost against the carbonate price, has one cash book, and builds only what its salar's permit admits.">
              Integrated: <b>refiner + brine ({nodeName(chain.feed.node)})</b> — converts at {nodeName(chain.node)}; capacity in t Li of brine/wk
            </div>
          )}
          {firms[0].class === 'recycler' && (
            <div>Technology: costs at <b>{Math.round(sim.learningFactor('recycler') * 100)} %</b> of 2026 (learning by doing)</div>
          )}
          <table className="inspector-table">
            <thead><tr><th>#</th><th>cap t Li/wk</th><th>cash $</th><th title="Run rate: the share of its capacity the plant offers to run at this week's prices (its marginal cost rises with its run rate)">run rate</th><th></th></tr></thead>
            <tbody>
              {firms.slice(0, 7).map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{f.capacity >= 10 ? tonnes(f.capacity) : f.capacity.toFixed(1)}</td>
                  <td>{usd(f.cash)}</td>
                  <td>{f.class === 'trader' ? '' : `${Math.round(sim.core.runRate(f) * 100)} %`}</td>
                  <td>{f.idle && <b>idle </b>}{f.building ? `+${tonnes(f.building.cap)} in ${Math.ceil((f.building.permitLeft + f.building.ticksLeft) / 52)}y${f.building.permitLeft > 0 ? ' (permitting)' : ''}` : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {firms.length > 7 && <div className="dim2">…and {firms.length - 7} smaller</div>}
        </div>
      )}
      {contracts.length > 0 && (
        <div className="inspector-body" title="Index-linked contracts: a sourced share of every ORE and REFINED flow (spodumene 75–91 %, chemicals 35–40 %; the engine takes the mid) pays the market's mean price over the previous month (ORE) or quarter (REFINED), less a buyer's discount of 7.5 % in a loose market down to 1 % in a tight one. The rest pays this week's market price. Contracts change the price paid, not who ships what.">
          {contracts.map((k) => (
            <div key={k.m}>Contracts {k.m}: <b>{Math.round(k.share * 1000) / 10} %</b> of each flow at {usd(k.price)}/t Li vs market {usd(k.P)} ({k.price >= k.P ? '+' : ''}{pct(k.price / k.P - 1)})</div>
          ))}
        </div>
      )}
      {firms.length === 0 && !region && (
        <div className="inspector-body">Undeveloped — a known deposit with no operating firms. Investors will move in when the price makes it pay.</div>
      )}
    </div>
  );
}

let landCache: { w: number; h: number; canvas: HTMLCanvasElement } | null = null;

const refFlowCache = new WeakMap<WorldBible, number>();
function referenceFlow(bible: WorldBible): number {
  let ref = refFlowCache.get(bible);
  if (ref === undefined) {
    ref = bible.routes.reduce((m, r) => Math.max(m, r.capacity), 0);
    refFlowCache.set(bible, ref);
  }
  return ref;
}

function fitProjection(w: number, h: number): GeoProjection {
  return geoNaturalEarth1().fitExtent([[8, 8], [w - 8, h - 8]], { type: 'Sphere' });
}

function landBackdrop(w: number, h: number): HTMLCanvasElement {
  if (landCache && landCache.w === w && landCache.h === h) return landCache.canvas;
  const off = document.createElement('canvas');
  const dpr = globalThis.devicePixelRatio || 1;
  off.width = w * dpr;
  off.height = h * dpr;
  const ctx = off.getContext('2d')!;
  ctx.scale(dpr, dpr);
  const proj = fitProjection(w, h);
  const path = geoPath(proj, ctx);
  ctx.beginPath();
  path({ type: 'Sphere' });
  ctx.fillStyle = '#0a0e14';
  ctx.fill();
  ctx.beginPath();
  path(land);
  ctx.fillStyle = '#1b2430';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 0.6;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 238, 88, 0.09)';
  ctx.strokeStyle = 'rgba(255, 238, 88, 0.18)';
  ctx.lineWidth = 0.5;
  for (const c of marketCountries) {
    ctx.beginPath();
    path(c);
    ctx.fill();
    ctx.stroke();
  }
  landCache = { w, h, canvas: off };
  return off;
}

function drawMap(canvas: HTMLCanvasElement, sim: Sim, roleOf: (id: string) => string) {
  const dpr = globalThis.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);

  ctx.drawImage(landBackdrop(w, h), 0, 0, w, h);

  const proj = fitProjection(w, h);
  const path = geoPath(proj, ctx);
  const nodeById = new Map(sim.bible.nodes.map((n) => [n.id, n]));
  const flows = sim.edgeFlows();
  const closed = sim.policy.closedCorridors;
  const heldByLane = new Map<string, number>();
  for (const h of sim.heldCargo()) {
    const k = `${h.from}->${h.to}`;
    heldByLane.set(k, (heldByLane.get(k) ?? 0) + h.qty);
  }
  let refFlow = referenceFlow(sim.bible);
  if (!(refFlow > 0)) for (const v of flows.values()) refFlow = Math.max(refFlow, v);

  const exportOf = new Map<string, string>();
  for (const f of sim.bible.firms.concat(sim.bible.dormantFirms)) {
    const out = OUTPUT_OF[f.class] ?? '';
    if (out && !exportOf.has(f.node)) exportOf.set(f.node, out);
  }
  for (const r of sim.bible.regions) exportOf.set(r.id, 'SCRAP');
  const isEmbargoed = (from: NodeDef, to: NodeDef): boolean => {
    if (from.country === to.country) return false;
    const bans = sim.policy.exportBans.get(from.country);
    if (!bans || bans.size === 0) return false;
    const c = exportOf.get(from.id);
    return bans.has('ALL') || (c !== undefined && bans.has(c as never));
  };

  for (const r of sim.bible.routes) {
    const a = nodeById.get(r.from);
    const b = nodeById.get(r.to);
    if (!a || !b) continue;
    const line: GeoJSON.LineString = {
      type: 'LineString',
      coordinates: [[a.lon, a.lat], ...(r.via ?? []), [b.lon, b.lat]],
    };
    const isClosed = r.corridors.some((c) => closed.has(c));
    const flow = flows.get(`${r.from}->${r.to}`) ?? 0;

    if (isClosed) {
      ctx.beginPath();
      path(line);
      ctx.strokeStyle = 'rgba(248, 81, 73, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      const held = heldByLane.get(`${r.from}->${r.to}`) ?? 0;
      if (held > 0) {
        ctx.beginPath();
        path(line);
        ctx.strokeStyle = 'rgba(248, 81, 73, 0.9)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        const pts = [[a.lon, a.lat], ...(r.via ?? []), [b.lon, b.lat]] as [number, number][];
        const mid = proj(pts[Math.floor(pts.length / 2)]);
        if (mid) {
          const text = `${compact(held)} t held`;
          ctx.font = '10px ui-monospace, monospace';
          const tw = ctx.measureText(text).width;
          ctx.fillStyle = 'rgba(13, 17, 23, 0.85)';
          ctx.fillRect(mid[0] - tw / 2 - 3, mid[1] - 15, tw + 6, 13);
          ctx.fillStyle = '#ff7b72';
          ctx.fillText(text, mid[0] - tw / 2, mid[1] - 5);
        }
      }
      continue;
    }
    if (isEmbargoed(a, b)) {
      ctx.beginPath();
      path(line);
      ctx.strokeStyle = 'rgba(255, 183, 77, 0.5)';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      continue;
    }

    ctx.beginPath();
    path(line);
    ctx.strokeStyle = 'rgba(120, 160, 200, 0.10)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    const rel = refFlow > 0 ? Math.min(1, flow / refFlow) : 0;
    if (rel > 1e-3) {
      const width = 0.6 + 4.4 * Math.sqrt(rel);
      const commodity = exportOf.get(r.from);
      const color = (commodity && COMMODITY_COLOR[commodity]) || NODE_COLOR.hub;
      ctx.beginPath();
      path(line);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.3 + 0.55 * Math.sqrt(rel);
      ctx.lineWidth = width;
      ctx.setLineDash([2 + width, 10]);
      ctx.lineDashOffset = -(sim.tick % 1000) * 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
  }

  if (import.meta.env.DEV) {
    const px: Record<string, [number, number]> = {};
    for (const n of sim.bible.nodes) {
      const p = proj([n.lon, n.lat]);
      if (p) px[n.id] = [p[0], p[1]];
    }
    (window as unknown as { __nodePx: typeof px }).__nodePx = px;
  }

  for (const n of sim.bible.nodes) {
    const p = proj([n.lon, n.lat]);
    if (!p) continue;
    const role = roleOf(n.id);
    if (role === 'market') {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 5, 0, Math.PI * 2);
      ctx.strokeStyle = NODE_COLOR.market;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      continue;
    }
    ctx.beginPath();
    ctx.arc(p[0], p[1], 3.5, 0, Math.PI * 2);
    ctx.fillStyle = NODE_COLOR[role] ?? '#ffffff';
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
