import { useEffect, useRef } from 'react';
import { compact as fmt } from './format';

export interface Series {
  label: string;
  color: string;
  data: number[];
}

export interface Marker {
  at: number;
  color: string;
}

const HEIGHT = 150;
const WINDOW = 520;

interface Props {
  title: string;
  desc?: string;
  series: Series[];
  markers?: Marker[];
  unit?: string;
}

export function Chart({ title, desc, series, markers, unit = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => drawChart(canvas, series, markers ?? []);
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [series, markers]);

  return (
    <div className="chart">
      <div className="chart-head">
        <span className="chart-title">{title}</span>
        <span className="chart-legend">
          {series.map((s) => (
            <span key={s.label} style={{ color: s.color }}>
              ● {s.label} {s.data.length ? fmt(s.data[s.data.length - 1]) : '–'}{unit}
            </span>
          ))}
        </span>
      </div>
      {desc && <div className="chart-desc">{desc}</div>}
      <canvas ref={ref} style={{ width: '100%', height: HEIGHT }} />
    </div>
  );
}

function drawChart(canvas: HTMLCanvasElement, series: Series[], markers: Marker[]) {
  const dpr = globalThis.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const views = series.map((s) => ({ ...s, view: s.data.slice(-WINDOW) }));
  let min = Infinity, max = -Infinity;
  for (const s of views) for (const v of s.view) { if (!Number.isFinite(v)) continue; if (v < min) min = v; if (v > max) max = v; }
  if (!Number.isFinite(min) || !Number.isFinite(max)) { min = 0; max = 1; }
  if (max - min < 1e-9) { max = min + 1; }
  const pad = (max - min) * 0.08;
  min -= pad; max += pad;

  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const y = (h * i) / 4;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  const total = Math.max(...series.map((s) => s.data.length));
  const start = Math.max(0, total - WINDOW);
  const shown = Math.min(WINDOW, total);
  for (const mk of markers) {
    if (mk.at < start || mk.at >= total || shown < 2) continue;
    const x = ((mk.at - start) / (shown - 1)) * w;
    ctx.strokeStyle = mk.color;
    ctx.globalAlpha = 0.5;
    ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }

  for (const s of views) {
    if (s.view.length < 2) continue;
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < s.view.length; i++) {
      const x = (i / (s.view.length - 1)) * w;
      const y = h - ((s.view[i] - min) / (max - min)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '10px ui-monospace, monospace';
  ctx.fillText(fmt(max - pad), 4, 12);
  ctx.fillText(fmt(min + pad), 4, h - 4);
}
