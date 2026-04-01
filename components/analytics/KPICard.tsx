'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnalyticsMetric } from '@/lib/types';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { motion } from 'framer-motion';

interface KPICardProps {
  metric: AnalyticsMetric;
  className?: string;
  delay?: number;
  animated?: boolean;
}

export function KPICard({ metric, className, delay = 0, animated = true }: KPICardProps) {
  const getChangeIcon = () => {
    switch (metric.changeType) {
      case 'increase':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'decrease':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getChangeColor = () => {
    switch (metric.changeType) {
      case 'increase':
        return 'text-green-600';
      case 'decrease':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M';
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'K';
    }
    return value.toString();
  };

  return (
    <AnimatedCard
      delay={delay}
      hover={true}
      glow={metric.changeType === 'increase'}
      gradient={metric.changeType === 'increase'}
      className={cn('group', className)}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">
          {metric.name}
        </CardTitle>
        <motion.div
          className="flex items-center space-x-1"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.3, duration: 0.5 }}
        >
          <motion.div
            animate={metric.changeType === 'increase' ? { rotate: [0, -5, 0] } : {}}
            transition={{ duration: 0.5, delay: delay + 0.5 }}
          >
            {getChangeIcon()}
          </motion.div>
          <span className={cn('text-sm font-medium', getChangeColor())}>
            {metric.change > 0 ? '+' : ''}{metric.change}%
          </span>
        </motion.div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">
          {animated ? (
            <AnimatedCounter
              value={metric.value}
              duration={1.5}
              delay={delay + 0.2}
              className="text-2xl font-bold"
            />
          ) : (
            formatValue(metric.value)
          )}
        </div>
        <motion.p
          className="text-xs text-gray-500 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.7, duration: 0.5 }}
        >
          {metric.period}
        </motion.p>
      </CardContent>
    </AnimatedCard>
  );
}
