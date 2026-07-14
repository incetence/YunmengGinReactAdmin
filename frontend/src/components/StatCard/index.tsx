import { Icon } from '../Icon';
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
  const sparks = sparkData[data.icon] ?? sparkData.visibility;
  const max = Math.max(...sparks);

  return (
    <div className="bg-white rounded-xl p-5 border border-ink-200 shadow-sm hover:shadow-ruyi hover:border-ruyi-200 transition-all group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-500 mb-1">{data.title}</p>
          <p className="text-2xl font-bold text-ink-800 tracking-tight">{data.value}</p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBgMap[data.icon] || 'bg-ruyi-100 text-ruyi-600'}`}>
          <Icon name={data.icon} className="text-2xl" />
        </div>
      </div>

      {/* Sparkline */}
      <div className="mt-3 flex items-end gap-1 h-8">
        {sparks.map((v, i) => (
          <div
            key={i}
            className={`flex-1 rounded-sm transition-colors ${data.trendUp ? 'bg-emerald-200 group-hover:bg-emerald-300' : 'bg-rose-200 group-hover:bg-rose-300'}`}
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
  );
}
