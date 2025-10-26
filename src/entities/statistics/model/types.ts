export interface StatisticItem {
  id: string;
  value: number;
  label: string;
  description: string;
  icon: string;
  color: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

export interface StatisticsState {
  items: StatisticItem[];
  loading: boolean;
  error: string | null;
}
