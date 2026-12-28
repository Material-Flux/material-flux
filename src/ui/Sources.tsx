import { useEffect, useMemo, useState } from 'react';
import type { SourceNote, WorldBible } from '../sim/types';
import { plain } from './format';

type Grade = SourceNote['grade'];

const GRADE: Record<Grade, { short: string; label: string; cls: string }> = {
  A: { short: 'A', label: 'primary source', cls: 'grade-a' },
  B: { short: 'B', label: 'secondary source', cls: 'grade-b' },
  C: { short: 'C', label: 'derived', cls: 'grade-c' },
  assumption: { short: '≈', label: 'model assumption — no source', cls: 'grade-x' },
};
const GRADE_ORDER: Grade[] = ['A', 'B', 'C', 'assumption'];

const HEADER_KEYS = ['world.units', 'world.batteryChainOnly', 'world.utilisation', 'world.omitted'];

const GROUPS: { key: string; title: string }[] = [
  { key: 'firms', title: 'Firms — capacity and costs' },
  { key: 'regions', title: 'Demand regions — fleets, lifetimes, collection' },
  { key: 'routes', title: 'Routes — freight and throughput' },
  { key: 'yields', title: 'Conversion yields' },
  { key: 'initPrice', title: 'Starting prices' },
  { key: 'capex', title: 'Capital expenditure and lead times' },
  { key: 'finance', title: 'Finance' },
  { key: 'learning', title: 'Learning curves' },
  { key: 'other', title: 'Other' },
];

function unitOf(head: string, field: string): string {
  if (head === 'initPrice' || head === 'startPrice') return ' $/t Li';
  switch (field) {
    case 'capacity': case 'tolerance': return ' t Li/wk';
    case 'unitCost': case 'cost': case 'collectCost': case 'disposalCost': case 'refPrice': return ' $/t Li';
    case 'fleetTarget': case 'initScrap': case 'q0': return ' t Li';
    case 'permitWeeks': case 'buildWeeks': case 'graceWeeks': case 'lifeMean': case 'lifeSd': case 'paybackWindow': return ' wk';
    case 'tenorYears': return ' y';
    case 'costPerCap': return ' $ per t Li/wk';
    default: return '';
  }
}

function modelValue(bible: WorldBible, path: string): string | null {
  const [head, ...rest] = path.split('.');
  let v: unknown;
  let field = rest[rest.length - 1] ?? head;
  if (head === 'firms' || head === 'dormantFirms') {
    const [cls, node, f] = rest;
    const list: unknown[] = head === 'firms' ? bible.firms : bible.dormantFirms;
    const def = (list as { class: string; node: string }[]).find((x) => x.class === cls && x.node === node);
    v = def && f ? (def as unknown as Record<string, unknown>)[f] : undefined;
  } else if (head === 'regions') {
    const [id, f] = rest;
    const def = bible.regions.find((r) => r.id === id);
    v = def && f ? (def as unknown as Record<string, unknown>)[f] : undefined;
  } else if (head === 'routes') {
    const [pair, f] = rest;
    const [from, to] = (pair ?? '').split('>');
    const def = bible.routes.find((r) => r.from === from && r.to === to);
    v = def && f ? (def as unknown as Record<string, unknown>)[f] : undefined;
  } else {
    v = (bible as unknown as Record<string, unknown>)[head];
    for (const s of rest) v = v && typeof v === 'object' ? (v as Record<string, unknown>)[s] : undefined;
    if (!rest.length) field = head;
  }
  if (typeof v === 'number') return /year/i.test(field) ? String(v) : plain(v) + unitOf(head, field);
  if (typeof v === 'string') return v;
  return null;
}

function prettyPath(bible: WorldBible, path: string): string {
  const nodeName = new Map(bible.nodes.map((n) => [n.id, n.name]));
  const words = (s: string) => s.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  const segs = path.split('.');
  const body = segs.length > 1 ? segs.slice(1) : segs;
  return body
    .map((s) => {
      if (nodeName.has(s)) return nodeName.get(s)!;
      if (s.includes('>')) return s.split('>').map((x) => nodeName.get(x) ?? x).join(' → ');
      return words(s);
    })
    .join(' · ');
}

function groupOf(path: string): string {
  const head = path.split('.')[0];
  if (head === 'dormantFirms') return 'firms';
  if (head === 'startPrice') return 'initPrice';
  return GROUPS.some((g) => g.key === head) ? head : 'other';
}

export function GradeBadge({ grade, title }: { grade: Grade; title?: string }) {
  const g = GRADE[grade] ?? GRADE.assumption;
  return (
    <span className={`grade ${g.cls}`} title={title ?? g.label}>
      {g.short} · {g.label}
    </span>
  );
}

function SourceLink({ note }: { note: SourceNote }) {
  return note.url
    ? <a href={note.url} target="_blank" rel="noreferrer">{note.source}</a>
    : <>{note.source}</>;
}

export function NodeSourceBadge({ bible, nodeId }: { bible: WorldBible; nodeId: string }) {
  const matches = Object.entries(bible.sources ?? {}).filter(([k]) => {
    const segs = k.split('.');
    return (segs[0] === 'firms' || segs[0] === 'dormantFirms' || segs[0] === 'regions') && segs.includes(nodeId);
  });
  if (!matches.length) return null;
  const [, head] = matches.find(([k]) => /\.(capacity|fleetTarget)$/.test(k)) ?? matches[0];
  const tip = matches
    .map(([k, n]) => `${k.split('.').pop()}: ${n.value} — ${n.source}${n.year ? ` (${n.year})` : ''} [${GRADE[n.grade]?.label ?? n.grade}]`)
    .join('\n');
  return (
    <span className="node-source">
      <GradeBadge grade={head.grade} title={`${tip}\n\nFull list: Start world — data & sources`} />
    </span>
  );
}

export function SourcesPanel({ bible, onClose }: { bible: WorldBible; onClose: () => void }) {
  const [grade, setGrade] = useState<Grade | 'all'>('all');
  const [text, setText] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const all = useMemo(() => Object.entries(bible.sources ?? {}), [bible]);
  const header = HEADER_KEYS.map((k) => [k, bible.sources?.[k]] as const).filter(([, n]) => n);
  const sections = all.filter(([k]) => k.startsWith('world.') && !HEADER_KEYS.includes(k));
  const params = all.filter(([k]) => !k.startsWith('world.'));

  const counts = GRADE_ORDER.map((g) => ({ g, n: params.filter(([, n]) => n.grade === g).length }));

  const q = text.trim().toLowerCase();
  const shown = params.filter(([k, n]) =>
    (grade === 'all' || n.grade === grade) &&
    (!q || [k, prettyPath(bible, k), n.value, n.note ?? '', n.source].some((s) => s.toLowerCase().includes(q))));

  const grouped = GROUPS
    .map((g) => ({ ...g, rows: shown.filter(([k]) => groupOf(k) === g.key).sort(([a], [b]) => a.localeCompare(b)) }))
    .filter((g) => g.rows.length);

  return (
    <div className="sources-backdrop" onClick={onClose}>
      <aside className="sources" onClick={(e) => e.stopPropagation()} aria-label="World data and sources">
        <div className="sources-head">
          <h2>Start world — data &amp; sources</h2>
          <button className="inspector-close" onClick={onClose} title="Close (Esc)">✕</button>
        </div>

        <div className="sources-intro">
          <p>
            The simulation starts in the real, running world (the end-2026 state): {bible.name.toLowerCase()} flowing
            through the battery economy — mines, refiners, cell makers, markets, recyclers. Every
            quantity is in <b>tonnes of lithium content</b> (t Li), flows per week (one tick = one
            week), prices in <b>USD per tonne of lithium content</b> ($/t Li). The starting numbers
            are calibrated to published data; what happens after the first week is the model.
          </p>
          {header.map(([k, n]) => (
            <div key={k} className="sources-note">
              <span className="sources-note-key">{k.replace('world.', '')}</span>{' '}
              <b>{n!.value}</b>{n!.note && <> — {n!.note}</>}{' '}
              <span className="dim2">(<SourceLink note={n!} />{n!.year ? `, ${n!.year}` : ''})</span>{' '}
              <GradeBadge grade={n!.grade} />
            </div>
          ))}
          <div className="sources-legend">
            {GRADE_ORDER.map((g) => <GradeBadge key={g} grade={g} />)}
          </div>
        </div>

        {sections.length > 0 && (
          <div className="sources-cards">
            {sections.map(([k, n]) => (
              <div key={k} className="sources-card">
                <div className="sources-card-title">{prettyPath(bible, k)}</div>
                <div className="sources-card-value">{n.value}</div>
                {n.note && <div className="dim2">{n.note}</div>}
                <div className="sources-card-foot">
                  <span className="dim2"><SourceLink note={n} />{n.year ? `, ${n.year}` : ''}</span>
                  <GradeBadge grade={n.grade} />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="sources-filter">
          <span className="dim2">
            {params.length} parameter{params.length === 1 ? '' : 's'}:{' '}
            {counts.map(({ g, n }) => `${n} ${GRADE[g].label}`).join(' · ')}
          </span>
          <select value={grade} onChange={(e) => setGrade(e.target.value as Grade | 'all')}>
            <option value="all">all grades</option>
            {GRADE_ORDER.map((g) => <option key={g} value={g}>{GRADE[g].short} — {GRADE[g].label}</option>)}
          </select>
          <input type="search" placeholder="filter: atacama, price, USGS…" value={text} onChange={(e) => setText(e.target.value)} />
        </div>

        {grouped.length === 0 && <div className="dim2 sources-empty">No parameter matches the filter.</div>}
        {grouped.map((g) => (
          <section key={g.key} className="sources-group">
            <div className="chart-title">{g.title}</div>
            <div className="sources-table-wrap">
              <table className="sources-table">
                <thead>
                  <tr><th>parameter</th><th>real-world value</th><th>note</th><th>source</th><th>year</th><th>grade</th></tr>
                </thead>
                <tbody>
                  {g.rows.map(([k, n]) => {
                    const mv = modelValue(bible, k);
                    return (
                      <tr key={k} className={n.grade === 'assumption' ? 'row-assumption' : undefined}>
                        <td>
                          <div>{prettyPath(bible, k)}</div>
                          <div className="sources-path">{k}{mv !== null && <> · model {mv}</>}</div>
                        </td>
                        <td>{n.value}</td>
                        <td className="dim2">{n.note ?? ''}</td>
                        <td><SourceLink note={n} /></td>
                        <td>{n.year || ''}</td>
                        <td><GradeBadge grade={n.grade} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <div className="sources-foot dim2">
          The research behind these numbers — every figure, its source and the arithmetic — is in{' '}
          <code>docs/data/</code> in the repository. Short labels in the notes, such as R-B, R30 or C, name those
          reports; <code>docs/data/README.md</code> lists them.
        </div>
      </aside>
    </div>
  );
}
