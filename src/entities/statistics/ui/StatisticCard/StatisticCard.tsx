import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../../shared/ui';
import { AnimatedCounter } from '../../../../shared/ui';
import { StatisticItem } from '../../model';
import { TrendingUp, TrendingDown, Store, Users, Calendar, CreditCard } from 'lucide-react';

interface StatisticCardProps {
  statistic: StatisticItem;
  index: number;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({ statistic, index }) => {
  const IconComponent = getIconComponent(statistic.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="p-6 text-center relative overflow-hidden group">
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${statistic.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
        
        {/* Icon */}
        <motion.div
          className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${statistic.color} flex items-center justify-center text-white shadow-lg`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          <IconComponent size={32} />
        </motion.div>

        {/* Value */}
        <div className="relative z-10">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            <AnimatedCounter
              end={statistic.value}
              suffix={statistic.id === 'transactions' ? '+' : statistic.id === 'years' ? '' : '+'}
              className="gradient-text"
            />
          </div>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-1">
            {statistic.label}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3">
            {statistic.description}
          </p>

          {/* Trend */}
          {statistic.trend && (
            <motion.div
              className="flex items-center justify-center gap-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {statistic.trend.direction === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              <span className={`font-medium ${
                statistic.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                +{statistic.trend.value}%
              </span>
              <span className="text-gray-500">за месяц</span>
            </motion.div>
          )}
        </div>

        {/* Shimmer effect */}
        <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Card>
    </motion.div>
  );
};

// Helper function to get icon component
function getIconComponent(iconName: string) {
  const icons: Record<string, React.ComponentType<any>> = {
    Store,
    Users,
    Calendar,
    CreditCard,
  };
  
  return icons[iconName] || Store;
}
