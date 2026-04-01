'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UserBehavior } from '@/lib/types';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { AnimatedChart } from '@/components/ui/AnimatedChart';
import { motion } from 'framer-motion';

interface UserBehaviorChartProps {
  data: UserBehavior[];
  className?: string;
  delay?: number;
}

export function UserBehaviorChart({ data, className, delay = 0 }: UserBehaviorChartProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg backdrop-blur-sm"
        >
          <p className="text-sm font-medium text-gray-900 mb-2">
            {formatDate(label)}
          </p>
          {payload.map((entry: any, index: number) => (
            <motion.p
              key={index}
              className="text-sm"
              style={{ color: entry.color }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {entry.name}: {entry.value.toLocaleString()}
            </motion.p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  return (
    <AnimatedCard
      delay={delay}
      hover={true}
      glow={true}
      className={className}
    >
      <CardHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.2, duration: 0.5 }}
        >
          <CardTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            User Behavior Trends
          </CardTitle>
        </motion.div>
      </CardHeader>
      <CardContent>
        <AnimatedChart delay={delay + 0.3} type="fade">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatDate}
                  className="text-xs"
                />
                <YAxis className="text-xs" />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="dau"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 5 }}
                  name="Daily Active Users"
                  strokeDasharray="0"
                  animationDuration={2000}
                />
                <Line
                  type="monotone"
                  dataKey="mau"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 5 }}
                  name="Monthly Active Users"
                  strokeDasharray="0"
                  animationDuration={2000}
                />
                <Line
                  type="monotone"
                  dataKey="retention"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  dot={{ fill: '#F59E0B', strokeWidth: 2, r: 5 }}
                  name="Retention %"
                  strokeDasharray="0"
                  animationDuration={2000}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </AnimatedChart>
      </CardContent>
    </AnimatedCard>
  );
}
