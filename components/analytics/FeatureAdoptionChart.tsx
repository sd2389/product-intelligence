'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { FeatureAdoption } from '@/lib/types';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { AnimatedChart } from '@/components/ui/AnimatedChart';
import { motion } from 'framer-motion';

interface FeatureAdoptionChartProps {
  data: FeatureAdoption[];
  className?: string;
  delay?: number;
}

export function FeatureAdoptionChart({ data, className, delay = 0 }: FeatureAdoptionChartProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'bg-green-100 text-green-800';
      case 'down':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">
            {label}
          </p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="font-medium">Adoption Rate:</span> {data.adoptionRate}%
            </p>
            <p className="text-sm">
              <span className="font-medium">Adopted Users:</span> {data.adoptedUsers.toLocaleString()}
            </p>
            <p className="text-sm">
              <span className="font-medium">Total Users:</span> {data.totalUsers.toLocaleString()}
            </p>
            <div className="flex items-center space-x-1 mt-2">
              {getTrendIcon(data.trend)}
              <span className="text-xs capitalize">{data.trend} trend</span>
            </div>
          </div>
        </div>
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
          <CardTitle className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Feature Adoption Rates
          </CardTitle>
        </motion.div>
      </CardHeader>
      <CardContent>
        <AnimatedChart delay={delay + 0.3} type="fade">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="featureName" 
                  className="text-xs"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis className="text-xs" />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="adoptionRate" 
                  fill="#3B82F6"
                  radius={[4, 4, 0, 0]}
                  animationDuration={2000}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedChart>
        <motion.div
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5, duration: 0.5 }}
        >
          {data.map((feature, index) => (
            <motion.div
              key={feature.featureId}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.6 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {feature.featureName}
                </p>
                <p className="text-xs text-gray-500">
                  {feature.adoptedUsers.toLocaleString()} / {feature.totalUsers.toLocaleString()} users
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {feature.adoptionRate}%
                </Badge>
                <motion.div
                  className={getTrendColor(feature.trend)}
                  whileHover={{ scale: 1.1 }}
                >
                  {getTrendIcon(feature.trend)}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </AnimatedCard>
  );
}
