import { useMemo, useState } from 'react';
import type { Invoice } from '../lib/types';
import { formatPKR } from '../lib/format';

interface MonthBucket {
  label: string;
  total: number;
}

function lastSixMonths(invoices: Invoice[]): MonthBucket[] {
  const buckets: MonthBucket[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      label: date.toLocaleDateString('en-GB', { month: 'short' }),
      total: 0,
    });
  }
  for (const invoice of invoices) {
    if (invoice.status !== 'Paid' || !invoice.paidAt) continue;
    const paid = new Date(`${invoice.paidAt}T00:00:00`);
    const diff =
      (now.getFullYear() - paid.getFullYear()) * 12 + (now.getMonth() - paid.getMonth());
    if (diff >= 0 && diff < 6) buckets[5 - diff].total += invoice.amount;
  }
  return buckets;
}

export function RevenueChart({ invoices }: { invoices: Invoice[] }) {
  const data = useMemo(() => lastSixMonths(invoices), [invoices]);
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.total), 1);
  const total = data.reduce((sum, d) => sum + d.total, 0);

  const width = 640;
  const height = 220;
  const padTop = 18;
  const padBottom = 28;
  const chartHeight = height - padTop - padBottom;
  const slot = width / data.length;
  const barWidth = 44;

  return (
    <section className="rounded-xl border border-line bg-surface" aria-label="Revenue, last six months">
      <header className="flex items-baseline justify-between px-5 pt-4">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-ink">Revenue</h2>
          <p className="mt-0.5 text-[13px] text-muted">Paid invoices, last 6 months</p>
        </div>
        <p className="text-sm font-semibold tabular-nums text-ink">{formatPKR(total)}</p>
      </header>
      <div className="px-3 pb-2 pt-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={`Revenue total ${formatPKR(total)}`}>
          {[0.25, 0.5, 0.75, 1].map((fraction) => {
            const y = padTop + chartHeight * (1 - fraction);
            return (
              <g key={fraction}>
                <line x1={8} x2={width - 8} y1={y} y2={y} stroke="#e6e4df" strokeWidth={1} />
                <text x={8} y={y - 5} fontSize={10} fill="#9aa0a8">
                  {Math.round((max * fraction) / 1000)}k
                </text>
              </g>
            );
          })}
          {data.map((bucket, index) => {
            const barHeight = Math.max((bucket.total / max) * chartHeight, bucket.total > 0 ? 3 : 0);
            const x = slot * index + (slot - barWidth) / 2;
            const y = padTop + chartHeight - barHeight;
            const isCurrent = index === data.length - 1;
            return (
              <g
                key={bucket.label + index}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
              >
                <rect x={slot * index} y={padTop} width={slot} height={chartHeight} fill="transparent" />
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={5}
                  fill={isCurrent ? '#0b5d4e' : hovered === index ? '#3d7a6c' : '#b9cdc6'}
                  className="transition-all duration-300"
                />
                {hovered === index ? (
                  <text
                    x={x + barWidth / 2}
                    y={Math.max(y - 8, 12)}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={600}
                    fill="#1b1e23"
                  >
                    {formatPKR(bucket.total)}
                  </text>
                ) : null}
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize={11}
                  fill={isCurrent ? '#1b1e23' : '#9aa0a8'}
                  fontWeight={isCurrent ? 600 : 400}
                >
                  {bucket.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
