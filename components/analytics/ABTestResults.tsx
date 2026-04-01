'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Clock, Pause } from 'lucide-react';
import { ABTest } from '@/lib/types';

interface ABTestResultsProps {
  data: ABTest[];
  className?: string;
  delay?: number;
}

export function ABTestResults({ data, className, delay = 0 }: ABTestResultsProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'running':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'paused':
        return <Pause className="w-4 h-4 text-yellow-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'running':
        return 'bg-blue-100 text-blue-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getWinnerColor = (winner?: string) => {
    switch (winner) {
      case 'A':
        return 'bg-blue-100 text-blue-800';
      case 'B':
        return 'bg-green-100 text-green-800';
      case 'inconclusive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateStatisticalSignificance = (confidence: number) => {
    if (confidence >= 95) return 'High';
    if (confidence >= 90) return 'Medium';
    if (confidence >= 80) return 'Low';
    return 'Very Low';
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>A/B Test Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {data.map((test) => (
            <div key={test.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {test.name}
                </h3>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(test.status)}
                  <Badge className={getStatusColor(test.status)}>
                    {test.status}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Variant A */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-700">
                      {test.variantA.name}
                    </h4>
                    <Badge variant="outline">
                      {test.variantA.conversion}% conversion
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Users</span>
                      <span>{test.variantA.users.toLocaleString()}</span>
                    </div>
                    <Progress value={test.variantA.conversion} className="h-2" />
                  </div>
                </div>

                {/* Variant B */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-700">
                      {test.variantB.name}
                    </h4>
                    <Badge variant="outline">
                      {test.variantB.conversion}% conversion
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Users</span>
                      <span>{test.variantB.users.toLocaleString()}</span>
                    </div>
                    <Progress value={test.variantB.conversion} className="h-2" />
                  </div>
                </div>
              </div>

              {/* Test Results */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {test.confidence}%
                    </p>
                    <p className="text-xs text-gray-500">
                      {calculateStatisticalSignificance(test.confidence)} significance
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Winner</p>
                    <div className="flex items-center justify-center">
                      {test.winner && (
                        <Badge className={getWinnerColor(test.winner)}>
                          Variant {test.winner}
                        </Badge>
                      )}
                      {!test.winner && (
                        <Badge className="bg-gray-100 text-gray-800">
                          TBD
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Improvement</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {test.variantB.conversion > test.variantA.conversion
                        ? `+${(test.variantB.conversion - test.variantA.conversion).toFixed(1)}%`
                        : `${(test.variantB.conversion - test.variantA.conversion).toFixed(1)}%`
                      }
                    </p>
                    <p className="text-xs text-gray-500">
                      vs Variant A
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
