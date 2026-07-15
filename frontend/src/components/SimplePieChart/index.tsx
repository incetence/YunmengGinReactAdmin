interface PieItem {
  name: string;
  value: number;
}

interface SimplePieChartProps {
  data: PieItem[];
}

const colors = ['#0ea5e9', '#22c55e', '#f59e0b', '#f43f5e', '#8b5cf6'];
const colorsLight = ['#7dd3fc', '#86efac', '#fcd34d', '#fda4af', '#c4b5fd'];

export function SimplePieChart({ data }: SimplePieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cumulative = 0;

  return (
    <div className="flex items-center gap-8 h-full">
      <div className="relative w-40 h-40 flex-shrink-0 animate-pie-draw">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {data.map((item, index) => {
            const start = (cumulative / total) * 100;
            cumulative += item.value;
            const end = (cumulative / total) * 100;
            const [sx, sy] = getCoordinatesForPercent(start / 100);
            const [ex, ey] = getCoordinatesForPercent(end / 100);
            const largeArcFlag = end - start > 50 ? 1 : 0;
            const pathData = `M 50 50 L ${sx} ${sy} A 50 50 0 ${largeArcFlag} 1 ${ex} ${ey} Z`;

            return (
              <path
                key={item.name}
                d={pathData}
                fill={colors[index % colors.length]}
                stroke="white"
                strokeWidth="1.5"
                className="hover:opacity-80 transition-all cursor-pointer hover:scale-105"
                style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
              >
                <title>{item.name}: {item.value}</title>
              </path>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xl font-bold text-ink-800 tabular-nums">{total}</div>
            <div className="text-[10px] text-ink-400">总量</div>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-2.5">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center text-sm group">
            <span
              className="w-3 h-3 rounded-sm mr-2.5 group-hover:scale-125 transition-transform"
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span className="text-ink-600 flex-1">{item.name}</span>
            <span className="text-ink-400 mr-2 tabular-nums">{item.value}</span>
            <div className="w-16 h-1.5 rounded-full bg-ink-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(item.value / total) * 100}%`,
                  backgroundColor: colorsLight[index % colorsLight.length],
                }}
              />
            </div>
            <span className="text-ink-800 font-medium ml-2 w-10 text-right tabular-nums">
              {Math.round((item.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getCoordinatesForPercent(percent: number): [number, number] {
  const x = Math.cos(2 * Math.PI * percent) * 50 + 50;
  const y = Math.sin(2 * Math.PI * percent) * 50 + 50;
  return [x, y];
}
