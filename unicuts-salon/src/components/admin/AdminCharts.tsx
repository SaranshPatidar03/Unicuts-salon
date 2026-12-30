"use client";

import type { ChartDataPoint } from "@/types/admin";

interface BarChartProps {
  data: ChartDataPoint[];
  valueSuffix?: string;
}

/* Pure SVG responsive bar chart — zero external charting dependencies. */
export function GoldBarChart({ data, valueSuffix = "" }: BarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const width = 560;
  const height = 220;
  const padX = 24;
  const padTop = 26;
  const padBottom = 34;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;
  const slotW = innerW / data.length;
  const barW = Math.min(44, slotW * 0.56);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[320px]"
        role="img"
        aria-label="Weekly appointments bar chart"
      >
        <defs>
          <linearGradient id="goldBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0c383" />
            <stop offset="100%" stopColor="#9c7938" />
          </linearGradient>
        </defs>

        {/* Horizontal subtle guide lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padTop + innerH - t * innerH;
          return (
            <line
              key={t}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(201,164,92,0.12)"
              strokeDasharray={t === 0 ? undefined : "3 4"}
            />
          );
        })}

        {data.map((point, index) => {
          const ratio = point.value / maxVal;
          const barH = Math.max(ratio * innerH, 4);
          const x = padX + index * slotW + (slotW - barW) / 2;
          const y = padTop + innerH - barH;
          return (
            <g key={point.label}>
              <title>{`${point.label}: ${point.value}${valueSuffix}`}</title>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={6}
                fill="url(#goldBarGrad)"
              />
              <text
                x={x + barW / 2}
                y={y - 7}
                textAnchor="middle"
                fontSize="10"
                fill="#e0c383"
                fontWeight="600"
              >
                {point.value}
              </text>
              <text
                x={x + barW / 2}
                y={height - 12}
                textAnchor="middle"
                fontSize="11"
                fill="#b9ae9e"
              >
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface AreaChartProps {
  data: ChartDataPoint[];
  prefix?: string;
}

/* Pure SVG responsive revenue area/line chart. */
export function GoldAreaChart({ data, prefix = "₹" }: AreaChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const width = 560;
  const height = 220;
  const padX = 28;
  const padTop = 26;
  const padBottom = 34;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;
  const stepX = data.length > 1 ? innerW / (data.length - 1) : innerW;

  const coords = data.map((point, index) => ({
    x: padX + index * stepX,
    y: padTop + innerH - (point.value / maxVal) * innerH,
    ...point,
  }));

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
    padTop + innerH
  } L ${coords[0].x} ${padTop + innerH} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[320px]"
        role="img"
        aria-label="Revenue trend chart"
      >
        <defs>
          <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(201,164,92,0.38)" />
            <stop offset="100%" stopColor="rgba(201,164,92,0.02)" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((t) => {
          const y = padTop + innerH - t * innerH;
          return (
            <line
              key={t}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(201,164,92,0.12)"
              strokeDasharray={t === 0 ? undefined : "3 4"}
            />
          );
        })}

        <path d={areaPath} fill="url(#goldAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#e0c383"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {coords.map((c) => (
          <g key={c.label}>
            <title>{`${c.label}: ${prefix}${c.value.toLocaleString("en-IN")}`}</title>
            <circle cx={c.x} cy={c.y} r={4.5} fill="#0b0a09" stroke="#e0c383" strokeWidth={2} />
            <text
              x={c.x}
              y={c.y - 10}
              textAnchor="middle"
              fontSize="9.5"
              fill="#e0c383"
              fontWeight="600"
            >
              {c.value >= 1000
                ? `${prefix}${(c.value / 1000).toFixed(1)}k`
                : `${prefix}${c.value}`}
            </text>
            <text
              x={c.x}
              y={height - 12}
              textAnchor="middle"
              fontSize="11"
              fill="#b9ae9e"
            >
              {c.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
