const DASH = '–';

export function compact(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  const a = Math.abs(v);
  if (a >= 1e9) return (v / 1e9).toFixed(a >= 1e11 ? 0 : a >= 1e10 ? 1 : 2) + 'B';
  if (a >= 1e6) return (v / 1e6).toFixed(a >= 1e8 ? 0 : a >= 1e7 ? 1 : 2) + 'M';
  if (a >= 1e4) return (v / 1e3).toFixed(a >= 1e5 ? 0 : 1) + 'k';
  if (a >= 10) return Math.round(v).toLocaleString('en-US');
  return v.toFixed(2);
}

export function usd(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return (v < 0 ? '−$' : '$') + compact(Math.abs(v));
}

export function tonnes(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return Math.round(v).toLocaleString('en-US');
}

export function plain(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toLocaleString('en-US', { maximumFractionDigits: Math.abs(v) < 1 ? 4 : Math.abs(v) < 100 ? 2 : 0 });
}

export function pct(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return `${Math.round(v * 100)} %`;
}
