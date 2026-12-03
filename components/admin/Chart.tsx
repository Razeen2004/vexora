type Pt = { date: string; views: number; visitors: number };

// Server-rendered SVG bar chart: bars = page views, line = visitors.
export default function Chart({ data }: { data: Pt[] }) {
  const W = 800, H = 220, pad = { l: 34, r: 8, t: 10, b: 24 };
  const max = Math.max(4, ...data.map((d) => d.views));
  const nice = Math.ceil(max / 4) * 4;
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const bw = iw / data.length;
  const y = (v: number) => pad.t + ih - (v / nice) * ih;
  const line = data.map((d, i) => `${i ? "L" : "M"}${(pad.l + bw * i + bw / 2).toFixed(1)},${y(d.visitors).toFixed(1)}`).join(" ");
  const step = Math.ceil(data.length / 7);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="adm-chart" role="img" aria-label="Page views and visitors per day">
      {[0, 1, 2, 3, 4].map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y((nice / 4) * t)} y2={y((nice / 4) * t)} stroke="rgba(255,255,255,0.07)" />
          <text x={pad.l - 8} y={y((nice / 4) * t) + 4} textAnchor="end" fill="#6d6d77" fontSize="11">{(nice / 4) * t}</text>
        </g>
      ))}
      {data.map((d, i) => (
        <g key={d.date}>
          <rect x={pad.l + bw * i + bw * 0.18} y={y(d.views)} width={bw * 0.64} height={Math.max(0, pad.t + ih - y(d.views))} rx="2" fill="rgba(46,232,120,0.55)">
            <title>{`${d.date}: ${d.views} views, ${d.visitors} visitors`}</title>
          </rect>
          {i % step === 0 && (
            <text x={pad.l + bw * i + bw / 2} y={H - 6} textAnchor="middle" fill="#6d6d77" fontSize="11">{d.date.slice(5)}</text>
          )}
        </g>
      ))}
      <path d={line} fill="none" stroke="#9b5cff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
