import type { ChartPoint } from '../../types/dashboard';

interface SimpleBarChartProps {
  data: ChartPoint[];
}

export function SimpleBarChart({ data }: SimpleBarChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const avg = Math.round(data.reduce((s, d) => s + d.value, 0) / data.length);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-between relative">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-t border-dashed border-ink-100 flex items-center">
            <span className="text-[10px] text-ink-300 -mt-2 -ml-1 w-8">
              {Math.round(max - (max / 3) * i)}
            </span>
          </div>
        ))}

        <div className="absolute inset-0 ml-10 flex items-end justify-between gap-3">
          {data.map((item, index) => {
            const heightPercent = (item.value / max) * 100;
            const isAboveAvg = item.value >= avg;
            return (
              <div key={item.label} className="flex-1 flex flex-col items-center justify-end group h-full">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-1 px-2 py-1 rounded-md bg-ink-800 text-white text-[10px] whitespace-nowrap">
                  {item.value.toLocaleString()}
                </div>
                <div
                  className={`w-full max-w-[36px] rounded-t-lg origin-bottom animate-bar-grow ${
                    isAboveAvg
                      ? 'bg-gradient-to-t from-ruyi-600 to-ruyi-400'
                      : 'bg-gradient-to-t from-ruyi-300 to-ruyi-200'
                  } group-hover:from-ruyi-500 group-hover:to-ruyi-300 transition-colors`}
                  style={{
                    height: `${heightPercent}%`,
                    animationDelay: `${index * 80}ms`,
                  }}
                />
                <div className="text-[11px] text-ink-500 mt-2">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end text-[10px] text-ink-400">
        <span className="inline-block w-3 h-0.5 bg-gold-400 mr-1" />
        日均: {avg.toLocaleString()}
      </div>
    </div>
  );
}
