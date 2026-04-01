'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Progress } from '@/components/ui/progress';
import { ConversionFunnel } from '@/lib/types';

interface ConversionFunnelChartProps {
  data: ConversionFunnel[];
  className?: string;
  delay?: number;
}

export function ConversionFunnelChart({ data, className, delay = 0 }: ConversionFunnelChartProps) {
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
              <span className="font-medium">Users:</span> {data.users.toLocaleString()}
            </p>
            <p className="text-sm">
              <span className="font-medium">Conversion Rate:</span> {data.conversionRate}%
            </p>
            <p className="text-sm">
              <span className="font-medium">Dropoff Rate:</span> {data.dropoffRate}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Conversion Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis type="number" className="text-xs" />
              <YAxis 
                dataKey="stage" 
                type="category" 
                className="text-xs"
                width={100}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="users" 
                fill="#3B82F6"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-3">
          {data.map((stage, index) => (
            <div key={stage.stage} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  {stage.stage}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    {stage.users.toLocaleString()} users
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    {stage.conversionRate}%
                  </span>
                </div>
              </div>
              <Progress 
                value={stage.conversionRate} 
                className="h-2"
              />
              {index < data.length - 1 && (
                <div className="text-xs text-red-600">
                  {stage.dropoffRate}% dropoff
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
