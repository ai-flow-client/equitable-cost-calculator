// Charts component — hand-rolled SVG bar + donut to avoid recharts dependency.
const { useMemo } = React;

window.HBarChart = function HBarChart({ data, height = 420 }) {
  const COLORS = window.COLORS;
  const max = Math.max(...data.map(d => d.value), 1);
  const rowH = 28;
  const labelW = 130;
  const padR = 70;
  const totalH = Math.max(height, data.length * rowH + 20);
  return (
    <svg width="100%" height={totalH} viewBox={`0 0 600 ${totalH}`} preserveAspectRatio="none" style={{ display: 'block' }}>
      {data.map((d, i) => {
        const y = i * rowH + 10;
        const w = ((600 - labelW - padR) * d.value) / max;
        return (
          <g key={d.name}>
            <text x={labelW - 8} y={y + rowH * 0.62} textAnchor="end"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fill: COLORS.ink }}>
              {d.name}
            </text>
            <rect x={labelW} y={y + 4} width={w} height={rowH - 10} fill={d.color} />
            <text x={labelW + w + 6} y={y + rowH * 0.62}
              style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '12px', fontWeight: 700, fill: COLORS.ink }}>
              ${Math.round(d.value).toLocaleString()}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

window.Donut = function Donut({ data, size = 320 }) {
  const COLORS = window.COLORS;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const cx = size / 2, cy = size / 2;
  const r = size * 0.42, ri = size * 0.24;
  let acc = 0;
  const arcs = data.map((d) => {
    const start = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += d.value;
    const end = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end),   y2 = cy + r * Math.sin(end);
    const xi1 = cx + ri * Math.cos(end), yi1 = cy + ri * Math.sin(end);
    const xi2 = cx + ri * Math.cos(start), yi2 = cy + ri * Math.sin(start);
    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi1} ${yi1} A ${ri} ${ri} 0 ${large} 0 ${xi2} ${yi2} Z`;
    return { path, color: d.color, name: d.name, pct: (d.value / total) * 100 };
  });
  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {arcs.map((a, i) => (
          <path key={i} d={a.path} fill={a.color} stroke={COLORS.paper} strokeWidth="1.5" />
        ))}
        <text x={cx} y={cy - 4} textAnchor="middle"
          style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '11px', fill: COLORS.ink, opacity: 0.55, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          Monthly
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle"
          style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '20px', fontWeight: 700, fill: COLORS.ink }}>
          ${Math.round(total).toLocaleString()}
        </text>
      </svg>
      <div style={{ flex: 1, minWidth: 160, fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>
        {arcs.map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '3px 0' }}>
            <span style={{ width: 12, height: 12, background: a.color, display: 'inline-block', flexShrink: 0 }}></span>
            <span style={{ flex: 1 }}>{a.name}</span>
            <span style={{ opacity: 0.6, fontVariantNumeric: 'tabular-nums' }}>{a.pct.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
