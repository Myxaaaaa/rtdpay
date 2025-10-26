import { StatisticItem } from './types';

export const STATISTICS_DATA: StatisticItem[] = [
  {
    id: 'merchants',
    value: 267,
    label: 'Мерчантов',
    description: 'Активных партнеров',
    icon: 'Store',
    color: 'from-blue-500 to-blue-600',
    trend: {
      value: 15,
      direction: 'up',
    },
  },
  {
    id: 'users',
    value: 631,
    label: 'Пользователей',
    description: 'Из стран СНГ',
    icon: 'Users',
    color: 'from-green-500 to-green-600',
    trend: {
      value: 23,
      direction: 'up',
    },
  },
  {
    id: 'years',
    value: 3,
    label: 'Года работы',
    description: 'Надежного сервиса',
    icon: 'Calendar',
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 'transactions',
    value: 50000,
    label: 'Транзакций',
    description: 'Обработано в месяц',
    icon: 'CreditCard',
    color: 'from-orange-500 to-orange-600',
    trend: {
      value: 8,
      direction: 'up',
    },
  },
];
