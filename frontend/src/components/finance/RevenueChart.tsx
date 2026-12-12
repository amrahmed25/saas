import { useState } from 'react';
import type { MonthlyRevenuePoint } from '@/types/finance';
import { formatArabicNumber } from '@/utils/formatters';

interface RevenueChartProps {
  series: MonthlyRevenuePoint[];
}

export function RevenueChart({ series }: RevenueChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const W = 620;
  const H = 250;
  const R = 60;
  const T = 24;
  const Bm = 34;
  const step = (W - R - 20) / Math.max(1, series.length);

  const getY = (value: number) => H - Bm - (value / 70000) * (H - Bm - T);
  const getX = (index: number) => W - R - step * (index + 0.5);

  const gridValues = [0, 20000, 40000, 60000];
  const polylinePoints = series
    .map((point, idx) => `${getX(idx)},${getY(point.previousYear)}`)
    .join(' ');

  const hoveredPoint = hoveredIndex !== null ? series[hoveredIndex] : null;

  return (
    <div className="dz-card" style={{ position: 'relative' }}>
      <div className="card-head">
        <div>
          <h3>الإيرادات الشهرية</h3>
          <p>آخر ٦ أشهر مقارنةً بنفس الفترة من العام السابق</p>
        </div>
        <div className="chart-legend">
          <span>
            <i style={{ background: 'var(--bar)' }} />
            ٢٠٢٦
          </span>
          <span>
            <i style={{ background: 'var(--or)' }} />
            الشهر الحالي
          </span>
          <span>
            <i style={{ background: '#A8BAD2' }} />
            ٢٠٢٥
          </span>
        </div>
      </div>

      {hoveredPoint && (
        <div
          className="revenue-chart-tooltip"
          style={{
            position: 'absolute',
            top: 56,
            insetInlineEnd: 20,
            background: 'var(--ink)',
            color: 'var(--card)',
            padding: '6px 12px',
            borderRadius: 10,
            fontSize: 12,
            fontWeight: 700,
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          {hoveredPoint.month}: {formatArabicNumber(hoveredPoint.currentYear)} ج.م (٢٠٢٥:{' '}
          {formatArabicNumber(hoveredPoint.previousYear)} ج.م)
        </div>
      )}

      <div>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="الإيرادات الشهرية">
          {gridValues.map((v) => (
            <g key={v}>
              <line x1={20} x2={W - R} y1={getY(v)} y2={getY(v)} stroke="var(--line)" />
              <text x={W - R + 10} y={getY(v) + 4} fontSize={11} fill="var(--mut)">
                {formatArabicNumber(v / 1000)}ألف
              </text>
            </g>
          ))}

          {series.map((point, index) => {
            const cx = getX(index);
            const barY = getY(point.currentYear);
            const barHeight = Math.max(0, H - Bm - barY);
            const fill = point.isCurrent ? '#F47B20' : 'var(--bar)';
            const labelColor = point.isCurrent ? '#F47B20' : 'var(--ink)';

            return (
              <g
                key={point.month}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={cx - 18}
                  y={barY}
                  width={36}
                  height={barHeight}
                  rx={7}
                  fill={fill}
                  opacity={hoveredIndex === null || hoveredIndex === index ? 1 : 0.72}
                >
                  <title>
                    {point.month}: {formatArabicNumber(point.currentYear)} ج.م
                  </title>
                </rect>
                <text
                  x={cx}
                  y={barY - 7}
                  fontSize={11}
                  fontWeight={700}
                  textAnchor="middle"
                  fill={labelColor}
                >
                  {formatArabicNumber(point.currentYear / 1000)}ألف
                </text>
                <text x={cx} y={H - 10} fontSize={12} textAnchor="middle" fill="var(--mut)">
                  {point.month}
                </text>
              </g>
            );
          })}

          <polyline
            fill="none"
            stroke="#A8BAD2"
            strokeWidth={2}
            strokeDasharray="5 4"
            points={polylinePoints}
          />

          {series.map((point, index) => (
            <circle
              key={`pt-${point.month}`}
              cx={getX(index)}
              cy={getY(point.previousYear)}
              r={4}
              fill="var(--card)"
              stroke="#A8BAD2"
              strokeWidth={2}
            >
              <title>
                {point.month} ٢٠٢٥: {formatArabicNumber(point.previousYear)} ج.م
              </title>
            </circle>
          ))}
        </svg>
      </div>
    </div>
  );
}
