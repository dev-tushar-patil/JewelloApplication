import { useMemo, useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { priceTrend, trendRanges } from '../data/digitalMetals';
import { formatINR } from '../data/products';

const W = 320;
const H = 132;
const PAD = { t: 12, r: 8, b: 10, l: 8 };

const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

/** Lightweight SVG area chart of the (mock) price history for one metal. */
export default function PriceTrendChart({ metal }) {
  const [range, setRange] = useState('1M');
  const data = useMemo(() => priceTrend(metal, range), [metal, range]);

  const values = data.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => PAD.l + (i / (data.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v) => PAD.t + (1 - (v - min) / span) * (H - PAD.t - PAD.b);

  const line = data.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(data.length - 1).toFixed(1)} ${H} L${x(0).toFixed(1)} ${H} Z`;
  const first = values[0];
  const last = values[values.length - 1];
  const pct = ((last - first) / first) * 100;
  const up = pct >= 0;
  const gid = `trend-${metal.id}`;

  return (
    <section className={`trend-card trend-${metal.id}`} aria-label={`${metal.short} price trend`}>
      <div className="trend-head">
        <div>
          <span className="trend-label">{metal.short} price trend</span>
          <b className="trend-value">{formatINR(metal.rate)}<small>/g</small></b>
        </div>
        <span className={`trend-change ${up ? 'up' : 'down'}`}>
          {up ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
          {up ? '+' : ''}{pct.toFixed(2)}%
          <small>{range}</small>
        </span>
      </div>

      <svg className="trend-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label={`${metal.short} rate over ${range}: from ${formatINR(Math.round(first))} to ${formatINR(Math.round(last))} per gram`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="trend-stop-a" />
            <stop offset="100%" className="trend-stop-b" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={W} y1={PAD.t + g * (H - PAD.t - PAD.b)} y2={PAD.t + g * (H - PAD.t - PAD.b)} className="trend-grid" />
        ))}
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} className="trend-line" vectorEffect="non-scaling-stroke" />
        <circle cx={x(data.length - 1)} cy={y(last)} r="4" className="trend-dot" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="trend-axis">
        <span>{fmtDate(data[0].date)}</span>
        <span>High {formatINR(Math.round(max))} · Low {formatINR(Math.round(min))}</span>
        <span>Today</span>
      </div>

      <div className="trend-ranges" role="tablist" aria-label="Chart range">
        {trendRanges.map((r) => (
          <button key={r.id} type="button" role="tab" aria-selected={range === r.id}
            className={range === r.id ? 'active' : ''} onClick={() => setRange(r.id)}>
            {r.label}
          </button>
        ))}
      </div>
    </section>
  );
}
