import { Icon } from '../Icon';
import { Tilt3DCard } from '../Tilt3DCard';
import { useCountUp, formatNumber } from '../../hooks/useCountUp';
import type { StatCard as StatCardType } from '../../types/dashboard';

interface StatCardProps {
  data: StatCardType;
}

const iconBgMap: Record<string, string> = {
  visibility: 'bg-ruyi-100 text-ruyi-600',
  people: 'bg-emerald-100 text-emerald-600',
  shopping_cart: 'bg-gold-100 text-gold-600',
  notifications: 'bg-rose-100 text-rose-600',
};

const sparkData: Record<string, number[]> = {
  visibility: [30, 45, 35, 55, 48, 70, 65],
  people: [50, 48, 52, 58, 55, 62, 60],
  shopping_cart: [40, 42, 38, 45, 43, 39, 35],
  notifications: [5, 8, 6, 12, 9, 11, 12],
};

export function StatCard({ data }: StatCardProps) {
  const numericValue = parseInt(data.value.replace(/[^\d]/g, ''), 10) || 0;
  const { count, ref } = useCountUp({ end: numericValue, duration: 1500, startOnView: true });
  const sparks = sparkData[data.icon] ?? sparkData.visibility;
  const max = Math.max(...sparks);

  return (
    <Tilt3DCard maxTilt={6} perspective={1200} className="h-full">
      <div
        ref={ref}
        className="glass-card rounded-xl p-5 h-full border border-ink-200/60"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-ink-500 mb-1">{data.title}</p>
            <p className="text-2xl font-bold text-ink-800 tracking-tight tabular-nums">
              {formatNumber(count)}
            </p>
          </div>
          <div className={`card-3d-float w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 ${iconBgMap[data.icon] || 'bg-ruyi-100 text-ruyi-600'}`}>
            <Icon name={data.icon} className="text-2xl" />
          </div>
        </div>

        {/* Sparkline */}
        <div className="mt-3 flex items-end gap-1 h-8">
          {sparks.map((v, i) => (
            <div
              key={i}
              className={`flex-1 rounded-sm transition-colors ${data.trendUp ? 'bg-emerald-200' : 'bg-rose-200'}`}
              style={{ height: `${(v / max) * 100}%` }}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center text-xs">
          <Icon
            name={data.trendUp ? 'trending_up' : 'trending_down'}
            className={`mr-1 text-sm ${data.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}
          />
          <span className={`font-medium ${data.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
            {data.trend}
          </span>
          <span className="text-ink-400 ml-2">较上周</span>
        </div>
      </div>
    </Tilt3DCard>
  );
}
