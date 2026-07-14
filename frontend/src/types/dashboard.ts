export interface StatCard {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: string;
}

export interface Notice {
  id: string;
  title: string;
  time: string;
  type: 'system' | 'task' | 'message';
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
}

export interface ChartPoint {
  label: string;
  value: number;
}
